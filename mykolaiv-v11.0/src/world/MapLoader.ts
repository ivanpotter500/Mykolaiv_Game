import type { CityData, OSMMap, Point2, MapWay, MapNode } from './types';

const DEFAULT_ORIGIN = { lat:46.975, lon:31.9946 };
function segmentsIntersect(a:Point2,b:Point2,c:Point2,d:Point2):boolean {
  const rx=b.x-a.x,ry=b.y-a.y,sx=d.x-c.x,sy=d.y-c.y,denominator=rx*sy-ry*sx;
  if(Math.abs(denominator)<1e-8)return false;
  const t=((c.x-a.x)*sy-(c.y-a.y)*sx)/denominator,u=((c.x-a.x)*ry-(c.y-a.y)*rx)/denominator;
  return t>=0&&t<=1&&u>=0&&u<=1;
}

export function parseCityMap(raw: unknown): CityData {
  const data = raw as OSMMap;
  if (!data || !Array.isArray(data.elements)) throw new Error('Файл не схожий на OSM JSON: немає масиву elements.');
  const origin = { lat:data.meta?.lat || DEFAULT_ORIGIN.lat, lon:data.meta?.lon || DEFAULT_ORIGIN.lon };
  const sx = 111320 * Math.cos(origin.lat * Math.PI / 180), sy = 110540;
  const project = (lat:number,lon:number):Point2 => ({x:(lon-origin.lon)*sx,y:-(lat-origin.lat)*sy});
  const buildings:CityData['buildings']=[], roads:CityData['roads']=[], water:CityData['water']=[], trees:Point2[]=[], land:CityData['land']=[];
  const trafficLights:CityData['trafficLights']=[], streetLights:CityData['streetLights']=[], pointsOfInterest:CityData['pointsOfInterest']=[];
  for (const element of data.elements) {
    const tags = element.tags || {};
    if (element.type === 'node') {
      const node=element as MapNode;
      if (tags.natural==='tree' || tags.natural==='tree_row') trees.push(project(node.lat,node.lon));
      if (tags.highway==='traffic_signals') trafficLights.push({point:project(node.lat,node.lon),name:'Світлофор'});
      if (tags.highway==='street_lamp' || tags.man_made==='street_lamp') streetLights.push({point:project(node.lat,node.lon)});
      if (tags.amenity || tags.tourism || tags.historic || tags.shop) {
        pointsOfInterest.push({point:project(node.lat,node.lon),name:tags['name:uk']||tags.name||tags.amenity||tags.tourism||tags.historic||tags.shop||'Цікаве місце',kind:tags.amenity||tags.tourism||tags.historic||tags.shop||'poi'});
      }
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
      const bridge=!!tags.bridge&&tags.bridge!=='no';
      const bridgeHeight=bridge?Math.max(3,Number.parseFloat(tags.height||'')||(highway==='footway'?3.8:5.2)):0;
      roads.push({id,points,width,highway,name:tags['name:uk']||tags.name||'',bridge,bridgeHeight,layer:Number(tags.layer)||0,lanes:Math.max(1,Number(tags.lanes)||1),surface:tags.surface||'unknown'});
    } else if (tags.natural==='water'||tags.waterway==='riverbank'||tags.landuse==='reservoir'||tags.waterway==='canal'||tags.waterway==='river') {
      const riverWidth=tags.name?.includes('Буг')?360:tags.name?.includes('Інгул')?230:240;
      const width=Number.parseFloat(tags.width||'')||(tags.waterway==='river'?riverWidth:tags.waterway==='canal'?24:tags.natural==='water'?140:120);
      const depth=tags.waterway==='river'?5.5:tags.waterway==='canal'?3.2:4;
      water.push({id,points,linear:!closed,name:tags.name||'',width,depth});
    } else if (closed && (tags.landuse || tags.leisure || tags.natural==='wood')) {
      const kind=tags.landuse||tags.leisure||tags.natural;
      land.push({id,points:points.slice(0,-1),kind});
    }
  }
  for(const road of roads){
    if(road.bridge)continue;
    for(const river of water){
      if(!river.linear)continue;
      let crosses=false;
      for(let i=1;i<road.points.length&&!crosses;i++)for(let j=1;j<river.points.length;j++){
        if(segmentsIntersect(road.points[i-1],road.points[i],river.points[j-1],river.points[j])){crosses=true;break;}
      }
      if(crosses){
        road.bridge=true;road.bridgeHeight=road.highway==='footway'?3.8:5.2;
        break;
      }
    }
  }
  const junctions=new Map<string,{point:Point2;roads:Map<string,{direction:Point2;width:number;elevation:number}>}>();
  for(const road of roads){
    for(let i=0;i<road.points.length;i++){
      const point=road.points[i],before=road.points[Math.max(0,i-1)],after=road.points[Math.min(road.points.length-1,i+1)];
      const dx=after.x-before.x,dy=after.y-before.y,len=Math.hypot(dx,dy);
      if(len<.1)continue;
      const key=`${point.x.toFixed(1)},${point.y.toFixed(1)}`;
      let junction=junctions.get(key);
      if(!junction){junction={point,roads:new Map()};junctions.set(key,junction);}
      junction.roads.set(road.id,{direction:{x:dx/len,y:dy/len},width:road.width,elevation:road.bridge?road.bridgeHeight:Math.max(0,(road.layer||0)*3)});
    }
  }
  const crossings:CityData['crossings']=[];
  for(const junction of junctions.values()){
    const connected=[...junction.roads.values()];
    let best:{road:{direction:Point2;width:number;elevation:number};score:number}|null=null;
    for(let i=0;i<connected.length;i++)for(let j=i+1;j<connected.length;j++){
      const a=connected[i],b=connected[j];
      const crossingAngle=Math.abs(a.direction.x*b.direction.y-a.direction.y*b.direction.x);
      if(crossingAngle<.3)continue;
      const main=a.width>=b.width?a:b,score=main.width*crossingAngle;
      if(!best||score>best.score)best={road:main,score};
    }
    if(best&&best.road.width>=6.5)crossings.push({point:junction.point,direction:best.road.direction,width:best.road.width,elevation:best.road.elevation});
  }
  return {origin,buildings,roads,water,trees,crossings,land,trafficLights,streetLights,pointsOfInterest};
}
