import type { CityData, OSMMap, Point2, MapWay, MapNode } from './types';

const DEFAULT_ORIGIN = { lat:46.975, lon:31.9946 };
export function parseCityMap(raw: unknown): CityData {
  const data = raw as OSMMap;
  if (!data || !Array.isArray(data.elements)) throw new Error('Файл не схожий на OSM JSON: немає масиву elements.');
  const origin = { lat:data.meta?.lat || DEFAULT_ORIGIN.lat, lon:data.meta?.lon || DEFAULT_ORIGIN.lon };
  const sx = 111320 * Math.cos(origin.lat * Math.PI / 180), sy = 110540;
  const project = (lat:number,lon:number):Point2 => ({x:(lon-origin.lon)*sx,y:-(lat-origin.lat)*sy});
  const buildings:CityData['buildings']=[], roads:CityData['roads']=[], water:CityData['water']=[], trees:Point2[]=[], land:CityData['land']=[];
  for (const element of data.elements) {
    const tags = element.tags || {};
    if (element.type === 'node') {
      const node=element as MapNode;
      if (tags.natural==='tree' || tags.natural==='tree_row') trees.push(project(node.lat,node.lon));
      continue;
    }
    const way=element as MapWay;
    if (!way.geometry || way.geometry.length<2) continue;
    const points=way.geometry.map(p=>project(p.lat,p.lon));
    const id=String(way.id ?? `${element.type}-${buildings.length+roads.length+water.length+land.length}`);
    const closed=points.length>3 && Math.hypot(points[0].x-points.at(-1)!.x,points[0].y-points.at(-1)!.y)<2.5;
    if (tags.building || tags['building:part']) {
      const levels=Math.max(1,Number(tags['building:levels']||2));
      const height=Math.max(3,Number(tags.height)||levels*3.1);
      buildings.push({id,points:closed?points.slice(0,-1):points,height,levels,name:tags['name:uk']||tags.name||'',tags});
    } else if (tags.highway) {
      const highway=tags.highway;
      const defaults:Record<string,number>={motorway:14,trunk:12,primary:10,secondary:8,tertiary:7,residential:6.2,unclassified:5.5,service:4,living_street:4,footway:1.8,path:1.5,pedestrian:4,steps:1.5};
      const width=Number(tags.width)||defaults[highway]||5.5;
      roads.push({id,points,width,highway,name:tags['name:uk']||tags.name||'',bridge:!!tags.bridge&&tags.bridge!=='no',lanes:Math.max(1,Number(tags.lanes)||1),surface:tags.surface||'unknown'});
    } else if (tags.natural==='water'||tags.waterway==='riverbank'||tags.landuse==='reservoir'||tags.waterway==='canal'||tags.waterway==='river') {
      water.push({id,points,linear:!closed,name:tags.name||''});
    } else if (closed && (tags.landuse || tags.leisure || tags.natural==='wood')) {
      const kind=tags.landuse||tags.leisure||tags.natural;
      land.push({id,points:points.slice(0,-1),kind});
    }
  }
  return {origin,buildings,roads,water,trees,land};
}
