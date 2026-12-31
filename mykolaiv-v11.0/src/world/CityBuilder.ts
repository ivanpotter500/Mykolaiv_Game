import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {CityData,Point2} from './types';
import {materials} from './Materials';

type GeometryBatch={geometries:THREE.BufferGeometry[];material:THREE.Material;name:string;castShadow:boolean;receiveShadow:boolean;limit:number;chunks:number};

function shapeFrom(points:Point2[]):THREE.Shape {
  const shape=new THREE.Shape();
  points.forEach((p,i)=>i?shape.lineTo(p.x,-p.y):shape.moveTo(p.x,-p.y));
  shape.closePath();return shape;
}

function strip(points:Point2[],width:number,y=.035):THREE.BufferGeometry {
  const vertices:number[]=[],indices:number[]=[];
  for(let i=0;i<points.length;i++){
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,nx=-dy/len*width/2,ny=dx/len*width/2,p=points[i];
    vertices.push(p.x+nx,y,p.y+ny,p.x-nx,y,p.y-ny);
    if(i>0){const k=i*2;indices.push(k-2,k,k-1,k-1,k,k+1);}
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}

function offsetPath(points:Point2[],offset:number):Point2[] {
  return points.map((point,i)=>{
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
    return {x:point.x-dy/len*offset,y:point.y+dx/len*offset};
  });
}

function dashGeometry(points:Point2[],dash=3,gap=3):THREE.BufferGeometry {
  const vertices:number[]=[],indices:number[]=[];
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
    if(len<.1)continue;
    const ux=dx/len,uy=dy/len,nx=-uy*.065,ny=ux*.065;
    for(let d=0;d<len;d+=dash+gap){
      const end=Math.min(len,d+dash),sx=a.x+ux*d,sy=a.y+uy*d,ex=a.x+ux*end,ey=a.y+uy*end,k=vertices.length/3;
      vertices.push(sx+nx,.075,sy+ny,sx-nx,.075,sy-ny,ex+nx,.075,ey+ny,ex-nx,.075,ey-ny);
      indices.push(k,k+2,k+1,k+1,k+2,k+3);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}

function spatialKey(points:Point2[]):string {
  let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
  for(const p of points){minX=Math.min(minX,p.x);maxX=Math.max(maxX,p.x);minY=Math.min(minY,p.y);maxY=Math.max(maxY,p.y);}
  return `${Math.floor((minX+maxX)/1000)},${Math.floor((minY+maxY)/1000)}`;
}

function flushBatchChunk(group:THREE.Group,batch:GeometryBatch){
  const chunk=batch.geometries.splice(0,batch.limit);
  if(!chunk.length)return;
  const parts=chunk.map(g=>g.index?g.toNonIndexed():g.clone());
  chunk.forEach(g=>g.dispose());
  const merged=mergeGeometries(parts,false);
  parts.forEach(g=>g.dispose());
  if(!merged)throw new Error(`Не вдалося об'єднати геометрію шару ${batch.name}.`);
  const mesh=new THREE.Mesh(merged,batch.material);
  mesh.name=`${batch.name}:${batch.chunks++}`;mesh.castShadow=batch.castShadow;mesh.receiveShadow=batch.receiveShadow;
  group.add(mesh);
}

function addBatch(group:THREE.Group,batches:Map<string,GeometryBatch>,key:string,geometry:THREE.BufferGeometry,material:THREE.Material,name:string,castShadow=false,receiveShadow=false){
  const batchKey=`${name}:${key}`;
  let batch=batches.get(batchKey);
  if(!batch){batch={geometries:[],material,name,castShadow,receiveShadow,limit:name==='buildings'?100:250,chunks:0};batches.set(batchKey,batch);}
  batch.geometries.push(geometry);
  if(batch.geometries.length>=batch.limit)flushBatchChunk(group,batch);
}

function flushBatches(group:THREE.Group,batches:Map<string,GeometryBatch>){
  for(const batch of batches.values())while(batch.geometries.length)flushBatchChunk(group,batch);
  batches.clear();
}

function crosswalkGeometry(city:CityData):THREE.BufferGeometry|null {
  const vertices:number[]=[],indices:number[]=[];
  for(const crossing of city.crossings){
    const ux=crossing.direction.x,uy=crossing.direction.y,nx=-uy,ny=ux,width=Math.min(crossing.width,12);
    for(let offset=-2;offset<=2;offset++){
      const cx=crossing.point.x+ux*offset,cy=crossing.point.y+uy*offset,halfLength=width*.42,halfWidth=.18,k=vertices.length/3;
      vertices.push(cx+nx*halfLength-ux*halfWidth,.078,cy+ny*halfLength-uy*halfWidth);
      vertices.push(cx-nx*halfLength-ux*halfWidth,.078,cy-ny*halfLength-uy*halfWidth);
      vertices.push(cx+nx*halfLength+ux*halfWidth,.078,cy+ny*halfLength+uy*halfWidth);
      vertices.push(cx-nx*halfLength+ux*halfWidth,.078,cy-ny*halfLength+uy*halfWidth);
      indices.push(k,k+2,k+1,k+1,k+2,k+3);
    }
  }
  if(!vertices.length)return null;
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}

export class CityBuilder {
  readonly group=new THREE.Group();

  build(city:CityData):THREE.Group {
    this.clear();
    const batches=new Map<string,GeometryBatch>();
    for(const area of city.land){
      if(area.points.length<3)continue;
      const geometry=new THREE.ShapeGeometry(shapeFrom(area.points));geometry.rotateX(-Math.PI/2);geometry.translate(0,-.105,0);
      addBatch(this.group,batches,spatialKey(area.points),geometry,area.kind==='wood'?materials.wood:materials.grass,`land:${area.kind}`,false,true);
    }

    for(const road of city.roads){
      if(road.points.length<2)continue;
      const key=spatialKey(road.points);
      addBatch(this.group,batches,key,strip(road.points,road.width),materials.roadFor(road.surface),`road:${road.surface}`,false,true);
      if(!['footway','path','steps','pedestrian','cycleway','bridleway'].includes(road.highway)){
        const offset=road.width/2+.55;
        addBatch(this.group,batches,key,strip(offsetPath(road.points,offset),1.1,.018),materials.sidewalk,'sidewalk',false,true);
        addBatch(this.group,batches,key,strip(offsetPath(road.points,-offset),1.1,.018),materials.sidewalk,'sidewalk',false,true);
      }
      if(!['footway','path','steps','pedestrian'].includes(road.highway)&&road.width>=6){
        const edgeOffset=Math.max(0,road.width/2-.2);
        addBatch(this.group,batches,key,strip(offsetPath(road.points,edgeOffset),.12,.068),materials.roadEdgeLine,'road-edge',false,false);
        addBatch(this.group,batches,key,strip(offsetPath(road.points,-edgeOffset),.12,.068),materials.roadEdgeLine,'road-edge',false,false);
        if(road.lanes>=2||['primary','secondary','trunk','motorway'].includes(road.highway))
          addBatch(this.group,batches,key,dashGeometry(road.points),materials.roadMark,'road-mark',false,false);
      }
      if(road.bridge)addBatch(this.group,batches,key,strip(road.points,road.width+1.1,.09),materials.bridge,'bridge',false,true);
    }
    flushBatches(this.group,batches);
    const crossings=crosswalkGeometry(city);
    if(crossings)this.group.add(new THREE.Mesh(crossings,materials.crosswalk));

    const windowGeometry=new THREE.BoxGeometry(1.05,1.18,.075),windows=new Map<string,THREE.Matrix4[]>(),dummy=new THREE.Object3D();
    for(const building of city.buildings){
      if(building.points.length<3)continue;
      const geometry=new THREE.ExtrudeGeometry(shapeFrom(building.points),{depth:building.height,bevelEnabled:false,curveSegments:1});
      geometry.rotateX(-Math.PI/2);geometry.translate(0,.02,0);
      const color=materials.facadeColorFor(building.tags.building||'yes',building.id);
      const colors=new Uint8Array(geometry.getAttribute('position').count*3);
      for(let i=0;i<colors.length;i+=3){colors[i]=Math.round(color.r*255);colors[i+1]=Math.round(color.g*255);colors[i+2]=Math.round(color.b*255);}
      geometry.setAttribute('color',new THREE.BufferAttribute(colors,3,true));
      addBatch(this.group,batches,spatialKey(building.points),geometry,materials.batchedFacade,'buildings',true,true);
      if(building.height<5)continue;
      for(let i=0;i<building.points.length;i++){
        const a=building.points[i],b=building.points[(i+1)%building.points.length],dx=b.x-a.x,dz=b.y-a.y,len=Math.hypot(dx,dz);
        if(len<4)continue;
        const count=Math.max(1,Math.floor(len/3.5)),floors=Math.min(24,Math.max(1,Math.floor(building.height/3.1)));
        for(let floor=0;floor<floors;floor++)for(let j=0;j<count;j++){
          const t=(j+.5)/count;
          dummy.position.set(a.x+dx*t,1+floor*3.1,a.y+dz*t);dummy.rotation.set(0,-Math.atan2(dz,dx),0);
          dummy.scale.set(Math.min(1.05,len/count*.42),1,1);dummy.updateMatrix();
          const key=`${Math.floor(dummy.position.x/1000)},${Math.floor(dummy.position.z/1000)}`;
          const tile=windows.get(key)??[];tile.push(dummy.matrix.clone());windows.set(key,tile);
        }
      }
    }
    flushBatches(this.group,batches);
    for(const [key,matrices] of windows){
      const mesh=new THREE.InstancedMesh(windowGeometry,materials.window,matrices.length);
      matrices.forEach((matrix,index)=>mesh.setMatrixAt(index,matrix));
      mesh.instanceMatrix.needsUpdate=true;mesh.name=`facade-window-bays:${key}`;mesh.receiveShadow=true;this.group.add(mesh);
    }
    for(const water of city.water){
      if(water.points.length<2)continue;
      const geometry=water.linear?strip(water.points,85,-.08):water.points.length>=3?new THREE.ShapeGeometry(shapeFrom(water.points)):null;
      if(!geometry)continue;
      if(!water.linear){geometry.rotateX(-Math.PI/2);geometry.translate(0,-.12,0);}
      addBatch(this.group,batches,spatialKey(water.points),geometry,materials.water,water.linear?'waterway':'water',false,false);
    }
    flushBatches(this.group,batches);

    if(city.trees.length){
      const trunkGeometry=new THREE.CylinderGeometry(.13,.2,2.7,7),crownGeometry=new THREE.IcosahedronGeometry(1.65,2);
      const trunks=new THREE.InstancedMesh(trunkGeometry,materials.treeTrunk,city.trees.length),crowns=new THREE.InstancedMesh(crownGeometry,materials.treeLeaf,city.trees.length),object=new THREE.Object3D();
      city.trees.forEach((point,index)=>{
        const scale=.78+(index%7)*.075;
        object.position.set(point.x,1.25*scale,point.y);object.scale.set(scale,scale,scale);object.rotation.set(0,(index*2.399)%Math.PI,0);object.updateMatrix();trunks.setMatrixAt(index,object.matrix);
        object.position.set(point.x,3.15*scale,point.y);object.scale.set(scale,scale*1.12,scale);object.updateMatrix();crowns.setMatrixAt(index,object.matrix);
      });
      trunks.name='osm-tree-trunks';crowns.name='osm-tree-canopies';trunks.castShadow=true;crowns.castShadow=true;
      trunks.instanceMatrix.needsUpdate=true;crowns.instanceMatrix.needsUpdate=true;this.group.add(trunks,crowns);
    }
    return this.group;
  }

  clear(){
    const geometries=new Set<THREE.BufferGeometry>();
    this.group.traverse(object=>{if(object instanceof THREE.Mesh)geometries.add(object.geometry);});
    geometries.forEach(geometry=>geometry.dispose());
    this.group.clear();
  }
}
