#!/usr/bin/env python3
"""Build an optimized local game JSON (v9.1+) with full rivers from Geofabrik Ukraine OSM PBF."""
import argparse, json, math, sys, urllib.request
from pathlib import Path

VERSION = "9.1"
CENTER_LAT = 46.975
CENTER_LON = 31.9946
PBF_URL = "https://download." + "geofabrik.de/europe/ukraine-latest.osm.pbf"

p = argparse.ArgumentParser()
p.add_argument('--radius', type=int, choices=[500, 800, 1400, 2000, 3000], default=1400)
p.add_argument('--pbf', default='ukraine-latest.osm.pbf')
p.add_argument('--output', default='mykolaiv-map.json')
a = p.parse_args()

try:
    import osmium
except ImportError as e:
    sys.exit(f'Помилка імпорту osmium: {e}')

pbf = Path(a.pbf)
if not pbf.exists():
    print('Завантажую витяг Geofabrik (Україна)...')
    req = urllib.request.Request(PBF_URL, headers={'User-Agent': f'MykolaivDeliveryOfflineMap/{VERSION}'})
    with urllib.request.urlopen(req, timeout=180) as response, pbf.open('wb') as out:
        while True:
            chunk = response.read(1024 * 1024)
            if not chunk:
                break
            out.write(chunk)

lat_pad = (a.radius + 250) / 110540
lon_pad = (a.radius + 250) / (111320 * math.cos(math.radians(CENTER_LAT)))
minlat, maxlat = CENTER_LAT - lat_pad, CENTER_LAT + lat_pad
minlon, maxlon = CENTER_LON - lon_pad, CENTER_LON + lon_pad

wanted_way_keys = {'building', 'building:part', 'highway', 'natural', 'waterway', 'leisure', 'landuse'}
useful_tags = {
    'building', 'building:part', 'building:levels', 'height',
    'highway', 'oneway', 'lanes', 'surface', 'maxspeed',
    'name', 'name:uk', 'addr:street', 'addr:housenumber',
    'amenity', 'shop', 'office', 'tourism',
    'natural', 'waterway', 'leisure', 'landuse'
}

def clean_tags(raw_tags):
    return {k: v for k, v in raw_tags.items() if k in useful_tags}

elements = []
stats = {'ways': 0, 'buildings': 0, 'highways': 0, 'trees': 0, 'pois': 0, 'water': 0}

class Handler(osmium.SimpleHandler):
    def way(self, w):
        raw_tags = dict(w.tags)
        if not any(k in raw_tags for k in wanted_way_keys):
            return
        is_water = (raw_tags.get('natural') == 'water' or
                    raw_tags.get('waterway') in ('riverbank', 'river', 'canal') or
                    raw_tags.get('landuse') in ('reservoir', 'basin'))
        if not (raw_tags.get('building') or raw_tags.get('building:part') or raw_tags.get('highway') or
                is_water or raw_tags.get('leisure') in ('park', 'garden', 'pitch') or
                raw_tags.get('landuse') in ('grass', 'forest', 'cemetery')):
            return

        geom = []
        try:
            for n in w.nodes:
                if not n.location.valid():
                    return
                geom.append({'lat': round(n.location.lat, 6), 'lon': round(n.location.lon, 6)})
        except Exception:
            return

        if len(geom) < 2:
            return
        lats = [q['lat'] for q in geom]
        lons = [q['lon'] for q in geom]
        if max(lats) < minlat or min(lats) > maxlat or max(lons) < minlon or min(lons) > maxlon:
            return

        tags = clean_tags(raw_tags)
        elements.append({'type': 'way', 'id': int(w.id), 'tags': tags, 'geometry': geom})
        stats['ways'] += 1
        if is_water:
            stats['water'] += 1
        elif 'building' in tags or 'building:part' in tags:
            stats['buildings'] += 1
        elif 'highway' in tags:
            stats['highways'] += 1

    def area(self, ar):
        if ar.from_way():
            return
        raw_tags = dict(ar.tags)
        is_water = (raw_tags.get('natural') == 'water' or
                    raw_tags.get('waterway') in ('riverbank', 'river', 'canal') or
                    raw_tags.get('landuse') in ('reservoir', 'basin'))
        if not is_water:
            return
        try:
            for ring in ar.outer_rings():
                geom = []
                for n in ring:
                    if n.location.valid():
                        geom.append({'lat': round(n.location.lat, 6), 'lon': round(n.location.lon, 6)})
                if len(geom) < 3:
                    continue
                lats = [q['lat'] for q in geom]
                lons = [q['lon'] for q in geom]
                if max(lats) < minlat or min(lats) > maxlat or max(lons) < minlon or min(lons) > maxlon:
                    continue
                tags = clean_tags(raw_tags)
                tags['natural'] = 'water'
                elements.append({'type': 'way', 'id': int(ar.id), 'tags': tags, 'geometry': geom})
                stats['water'] += 1
        except Exception:
            return

    def node(self, n):
        if not n.location.valid():
            return
        lat, lon = n.location.lat, n.location.lon
        if not (minlat <= lat <= maxlat and minlon <= lon <= maxlon):
            return
        raw_tags = dict(n.tags)
        is_tree = raw_tags.get('natural') == 'tree'
        is_poi = any(k in raw_tags for k in ('amenity', 'shop', 'tourism')) and ('name' in raw_tags or 'name:uk' in raw_tags)
        if not (is_tree or is_poi):
            return
        elements.append({'type': 'node', 'id': int(n.id), 'lat': round(lat, 6), 'lon': round(lon, 6), 'tags': clean_tags(raw_tags)})
        if is_tree:
            stats['trees'] += 1
        if is_poi:
            stats['pois'] += 1

print(f'Обробляю PBF (радіус {a.radius} м)…')
Handler().apply_file(str(pbf), locations=True)

data = {
    'meta': {
        'version': VERSION, 'lat': CENTER_LAT, 'lon': CENTER_LON, 'r': a.radius,
        'stats': stats, 'source': 'OpenStreetMap via Geofabrik Ukraine extract', 'offline': True
    },
    'elements': elements
}
out = Path(a.output)
out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(f"Готово: {out.name} — {len(elements):,} об'єктів (водойм: {stats['water']}, будівель: {stats['buildings']}).")
