import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {CityData,Point2,WaterData} from './types';
import {materials} from './Materials';

type GeometryBatch={geometries:THREE.BufferGeometry[];material:THREE.Material;name:string;castShadow:boolean;receiveShadow:boolean;limit:number;chunks:number};

function shapeFrom(points:Point2[]):THREE.Shape {
  const shape=new THREE.Shape();
  points.forEach((p,i)=>i?shape.lineTo(p.x,-p.y):shape.moveTo(p.x,-p.y));
  shape.closePath();return shape;
}

function pathDirectionAt(points:Point2[],point:Point2):Point2 {
  let nearest={x:1,y:0},bestDistance=Infinity;
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],dx=b.x-a.x,dz=b.y-a.y,lengthSq=dx*dx+dz*dz;
    const t=lengthSq?THREE.MathUtils.clamp(((point.x-a.x)*dx+(point.y-a.y)*dz)/lengthSq,0,1):0;
    const distance=(point.x-a.x-dx*t)**2+(point.y-a.y-dz*t)**2;
    if(distance<bestDistance){bestDistance=distance;const length=Math.sqrt(lengthSq)||1;nearest={x:dx/length,y:dz/length};}
  }
  return nearest;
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

function waterSurface(points:Point2[],width:number,y=.08):THREE.BufferGeometry {
  const spacing=8,across=8,centerline:Point2[]=[],distances:number[]=[0];
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],length=Math.hypot(b.x-a.x,b.y-a.y);
    const steps=Math.max(1,Math.ceil(length/spacing));
    for(let step=1;step<=steps;step++){
      const t=step/steps;
      centerline.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
      const previous=centerline[centerline.length-2]??points[0];
      distances.push(distances[distances.length-1]+Math.hypot(centerline.at(-1)!.x-previous.x,centerline.at(-1)!.y-previous.y));
    }
  }
  centerline.unshift(points[0]);
  const vertices:number[]=[],uvs:number[]=[],indices:number[]=[];
  for(let row=0;row<centerline.length;row++){
    const point=centerline[row],before=centerline[Math.max(0,row-1)],after=centerline[Math.min(centerline.length-1,row+1)];
    const dx=after.x-before.x,dy=after.y-before.y,length=Math.hypot(dx,dy)||1,nx=-dy/length,ny=dx/length;
    for(let column=0;column<=across;column++){
      const acrossRatio=column/across*2-1;
      vertices.push(point.x+nx*width*.5*acrossRatio,y,point.y+ny*width*.5*acrossRatio);
      uvs.push(column/across,distances[row]/spacing);
      if(row>0&&column>0){
        const a=(row-1)*(across+1)+column-1,b=row*(across+1)+column-1,c=a+1,d=b+1;
        indices.push(a,c,b,c,d,b);
      }
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}

function riverBed(points:Point2[],width:number,depth:number):THREE.BufferGeometry {
  const geometry=waterSurface(points,width,-.15);
  const position=geometry.getAttribute('position');
  const across=8;
  for(let i=0;i<position.count;i++){
    const column=i%(across+1),t=Math.abs(column/across*2-1);
    position.setY(i,t<.68?-depth:-depth+(t-.68)/.32*(depth-.22));
  }
  position.needsUpdate=true;geometry.computeVertexNormals();return geometry;
}

export function createTerrainGeometry(waters:WaterData[],size=8000,segments=400):THREE.BufferGeometry {
  const vertices=new Float32Array((segments+1)*(segments+1)*3),indices:number[]=[];
  const half=size/2,step=size/segments;
  for(let row=0;row<=segments;row++)for(let column=0;column<=segments;column++){
    const index=(row*(segments+1)+column)*3;
    vertices[index]=-half+column*step;vertices[index+1]=-.2;vertices[index+2]=-half+row*step;
  }
  const channels=waters.filter(water=>water.linear&&water.points.length>1).flatMap(water=>{
    const radius=Math.max(8,(water.width||85)*.44+14);
    return water.points.slice(1).map((point,index)=>{
      const a=water.points[index],dx=point.x-a.x,dz=point.y-a.y;
      return {a,b:point,dx,dz,lengthSq:dx*dx+dz*dz,radius,minX:Math.min(a.x,point.x)-radius,maxX:Math.max(a.x,point.x)+radius,minZ:Math.min(a.y,point.y)-radius,maxZ:Math.max(a.y,point.y)+radius};
    });
  });
  const polygons=waters.filter(water=>!water.linear&&water.points.length>=3).map(water=>{
    const xs=water.points.map(point=>point.x),zs=water.points.map(point=>point.y);
    return {points:water.points,minX:Math.min(...xs),maxX:Math.max(...xs),minZ:Math.min(...zs),maxZ:Math.max(...zs)};
  });
  const insideWater=(x:number,z:number)=>{
    for(const segment of channels){
      if(x<segment.minX||x>segment.maxX||z<segment.minZ||z>segment.maxZ)continue;
      const t=segment.lengthSq?THREE.MathUtils.clamp(((x-segment.a.x)*segment.dx+(z-segment.a.y)*segment.dz)/segment.lengthSq,0,1):0;
      const dx=x-(segment.a.x+segment.dx*t),dz=z-(segment.a.y+segment.dz*t);
      if(dx*dx+dz*dz<segment.radius*segment.radius)return true;
    }
    for(const polygon of polygons){
      if(x<polygon.minX||x>polygon.maxX||z<polygon.minZ||z>polygon.maxZ)continue;
      let inside=false;
      for(let i=0,j=polygon.points.length-1;i<polygon.points.length;j=i++){
        const a=polygon.points[i],b=polygon.points[j];
        if((a.y>z)!==(b.y>z)&&x<(b.x-a.x)*(z-a.y)/(b.y-a.y)+a.x)inside=!inside;
      }
      if(inside)return true;
    }
    return false;
  };
  for(let row=0;row<segments;row++)for(let column=0;column<segments;column++){
    const x=-half+(column+.5)*step,z=-half+(row+.5)*step;
    if(insideWater(x,z))continue;
    const a=row*(segments+1)+column,b=a+1,c=a+segments+1,d=c+1;
    indices.push(a,c,b,c,d,b);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(vertices,3));
  geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}

function subdivideWater(geometry:THREE.BufferGeometry,subdivisions=8):THREE.BufferGeometry {
  const source=geometry.index?geometry.toNonIndexed():geometry;
  const positions=source.getAttribute('position'),vertices:number[]=[],uvs:number[]=[],indices:number[]=[];
  for(let triangle=0;triangle<positions.count;triangle+=3){
    const a=new THREE.Vector3().fromBufferAttribute(positions,triangle);
    const b=new THREE.Vector3().fromBufferAttribute(positions,triangle+1);
    const c=new THREE.Vector3().fromBufferAttribute(positions,triangle+2);
    const rows:number[][]=[];
    for(let i=0;i<=subdivisions;i++){
      const row:number[]=[];
      for(let j=0;j<=subdivisions-i;j++){
        const point=a.clone().multiplyScalar(1-(i+j)/subdivisions)
          .addScaledVector(b,i/subdivisions).addScaledVector(c,j/subdivisions);
        row.push(vertices.length/3);vertices.push(point.x,point.y,point.z);uvs.push(point.x/2,point.z/2);
      }
      rows.push(row);
    }
    for(let i=0;i<subdivisions;i++)for(let j=0;j<subdivisions-i;j++){
      const p=rows[i][j],q=rows[i+1][j],r=rows[i][j+1];
      indices.push(p,q,r);
      if(j<subdivisions-i-1)indices.push(q,rows[i+1][j+1],r);
    }
  }
  const result=new THREE.BufferGeometry();
  result.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  result.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  result.setIndex(indices);result.computeVertexNormals();source.dispose();return result;
}

function offsetPath(points:Point2[],offset:number):Point2[] {
  return points.map((point,i)=>{
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
    return {x:point.x-dy/len*offset,y:point.y+dx/len*offset};
  });
}

function samplePath(points:Point2[],spacing:number):Point2[] {
  const cumulative=[0];
  for(let i=1;i<points.length;i++)cumulative.push(cumulative[i-1]+Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y));
  const total=cumulative[cumulative.length-1]||0,result:Point2[]=[];
  for(let distance=0;distance<total;distance+=spacing){
    let segment=1;
    while(segment<cumulative.length-1&&cumulative[segment]<distance)segment++;
    const a=points[segment-1],b=points[segment],length=cumulative[segment]-cumulative[segment-1];
    const t=length?(distance-cumulative[segment-1])/length:0;
    result.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
  }
  if(points.length)result.push(points[points.length-1]);
  return result;
}

function crossingWater(road:CityData['roads'][number],waters:WaterData[]):WaterData|null {
  for(const water of waters){
    if(!water.linear)continue;
    for(let i=1;i<road.points.length;i++)for(let j=1;j<water.points.length;j++){
      const a=road.points[i-1],b=road.points[i],c=water.points[j-1],d=water.points[j];
      const rx=b.x-a.x,rz=b.y-a.y,sx=d.x-c.x,sz=d.y-c.y,denominator=rx*sz-rz*sx;
      if(Math.abs(denominator)<1e-8)continue;
      const t=((c.x-a.x)*sz-(c.y-a.y)*sx)/denominator,u=((c.x-a.x)*rz-(c.y-a.y)*rx)/denominator;
      if(t>=0&&t<=1&&u>=0&&u<=1)return water;
    }
  }
  return null;
}

function pointNearWater(point:Point2,water:WaterData):boolean {
  const radius=Math.max(5,(water.width||85)*.46);
  for(let i=1;i<water.points.length;i++){
    const a=water.points[i-1],b=water.points[i],dx=b.x-a.x,dz=b.y-a.y,lenSq=dx*dx+dz*dz;
    const t=lenSq?THREE.MathUtils.clamp(((point.x-a.x)*dx+(point.y-a.y)*dz)/lenSq,0,1):0;
    if((point.x-a.x-dx*t)**2+(point.y-a.y-dz*t)**2<=radius*radius)return true;
  }
  return false;
}

function pointInShape(point:Point2,points:Point2[]):boolean {
  let inside=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const a=points[i],b=points[j];
    if((a.y>point.y)!==(b.y>point.y)&&point.x<(b.x-a.x)*(point.y-a.y)/(b.y-a.y)+a.x)inside=!inside;
  }
  return inside;
}

function dashGeometry(points:Point2[],dash=3,gap=3,y=.075):THREE.BufferGeometry {
  const vertices:number[]=[],indices:number[]=[];
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
    if(len<.1)continue;
    const ux=dx/len,uy=dy/len,nx=-uy*.065,ny=ux*.065;
    for(let d=0;d<len;d+=dash+gap){
      const end=Math.min(len,d+dash),sx=a.x+ux*d,sy=a.y+uy*d,ex=a.x+ux*end,ey=a.y+uy*end,k=vertices.length/3;
      vertices.push(sx+nx,y,sy+ny,sx-nx,y,sy-ny,ex+nx,y,ey+ny,ex-nx,y,ey-ny);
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
      const y=(crossing.elevation||0)+.078;
      vertices.push(cx+nx*halfLength-ux*halfWidth,y,cy+ny*halfLength-uy*halfWidth);
      vertices.push(cx-nx*halfLength-ux*halfWidth,y,cy-ny*halfLength-uy*halfWidth);
      vertices.push(cx+nx*halfLength+ux*halfWidth,y,cy+ny*halfLength+uy*halfWidth);
      vertices.push(cx-nx*halfLength+ux*halfWidth,y,cy-ny*halfLength+uy*halfWidth);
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
  private readonly trafficLampMaterials:THREE.MeshStandardMaterial[]=[];
  private readonly riverFlowParticles:THREE.Points[]=[];
  updateTrafficLights(time:number){
    const cycle=(time%24)/24*3;
    for(let i=0;i<this.trafficLampMaterials.length;i++){
      const lampIndex=i%3,material=this.trafficLampMaterials[i];
      const active=((Math.floor(cycle)%2===0&&lampIndex===2)||((Math.floor(cycle)%2===1)&&lampIndex===0));
      material.emissive.set(active?(lampIndex===0?'#ff2e20':'#28dd67'):'#000000');
      material.emissiveIntensity=active?1.8:0;
    }
  }

  updateRiverFlow(time:number){
    for(const particles of this.riverFlowParticles){
      const state=particles.userData as {path:Point2[];width:number;speed:number;offsets:number[];initialDistances:number[];total:number};
      const positions=particles.geometry.getAttribute('position') as THREE.BufferAttribute;
      let cumulative:number[]=[],total=0;
      cumulative.push(0);
      for(let i=1;i<state.path.length;i++){
        total+=Math.hypot(state.path[i].x-state.path[i-1].x,state.path[i].y-state.path[i-1].y);
        cumulative.push(total);
      }
      for(let i=0;i<state.initialDistances.length;i++){
        const distance=(state.initialDistances[i]+time*state.speed)%Math.max(1,state.total);
        let segment=1;
        while(segment<cumulative.length-1&&cumulative[segment]<distance)segment++;
        const a=state.path[segment-1],b=state.path[Math.min(segment,state.path.length-1)];
        const segmentStart=cumulative[segment-1],segmentLength=Math.max(.001,cumulative[segment]-segmentStart);
        const t=(distance-segmentStart)/segmentLength;
        const dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy)||1,nx=-dy/length,ny=dx/length;
        positions.setXYZ(i,a.x+(b.x-a.x)*t+nx*state.offsets[i],.28,a.y+(b.y-a.y)*t+ny*state.offsets[i]);
      }
      positions.needsUpdate=true;
    }
  }

  build(city:CityData):THREE.Group {
    this.clear();
    const batches=new Map<string,GeometryBatch>();
    const bridgePostMatrices:THREE.Matrix4[]=[];
    const postTransform=new THREE.Object3D();
    for(const area of city.land){
      if(area.points.length<3)continue;
      const geometry=new THREE.ShapeGeometry(shapeFrom(area.points));geometry.rotateX(-Math.PI/2);geometry.translate(0,-.105,0);
      addBatch(this.group,batches,spatialKey(area.points),geometry,area.kind==='wood'?materials.wood:materials.grass,`land:${area.kind}`,false,true);
    }

    for(const road of city.roads){
      if(road.points.length<2)continue;
      const key=spatialKey(road.points);
      const elevation=road.bridge?(road.bridgeHeight||5.2):Math.max(0,(road.layer||0)*3);
      const surfaceY=elevation+.035;
      addBatch(this.group,batches,key,strip(road.points,road.width,surfaceY),materials.roadFor(road.surface),`road:${road.surface}`,false,true);
      if(!['footway','path','steps','pedestrian','cycleway','bridleway'].includes(road.highway)){
        const offset=road.width/2+.55;
        addBatch(this.group,batches,key,strip(offsetPath(road.points,offset),1.1,elevation+.018),materials.sidewalk,'sidewalk',false,true);
        addBatch(this.group,batches,key,strip(offsetPath(road.points,-offset),1.1,elevation+.018),materials.sidewalk,'sidewalk',false,true);
      }
      if(!['footway','path','steps','pedestrian'].includes(road.highway)&&road.width>=6){
        const edgeOffset=Math.max(0,road.width/2-.2);
        addBatch(this.group,batches,key,strip(offsetPath(road.points,edgeOffset),.12,elevation+.068),materials.roadEdgeLine,'road-edge',false,false);
        addBatch(this.group,batches,key,strip(offsetPath(road.points,-edgeOffset),.12,elevation+.068),materials.roadEdgeLine,'road-edge',false,false);
        if(road.lanes>=2||['primary','secondary','trunk','motorway'].includes(road.highway))
          addBatch(this.group,batches,key,dashGeometry(road.points,3,3,elevation+.075),materials.roadMark,'road-mark',false,false);
      }
      if(road.bridge){
        const bridgeHeight=road.bridgeHeight||5.2;
        addBatch(this.group,batches,key,strip(road.points,road.width+1.8,bridgeHeight-.24),materials.bridge,'bridge-deck',false,true);
        for(const side of [-1,1]){
          const offset=side*(road.width/2+.7);
          addBatch(this.group,batches,key,strip(offsetPath(road.points,offset),.16,bridgeHeight+1.15),materials.bridgeRail,'bridge-rail',false,false);
          addBatch(this.group,batches,key,strip(offsetPath(road.points,offset),.12,bridgeHeight+.65),materials.bridgeRail,'bridge-rail-mid',false,false);
          for(const point of samplePath(road.points,14)){
            const direction=pathDirectionAt(road.points,point);
            const x=point.x-direction.y*offset,z=point.y+direction.x*offset;
            postTransform.position.set(x,bridgeHeight+.55,z);postTransform.scale.set(.16,1.15,.16);
            postTransform.rotation.set(0,0,0);postTransform.updateMatrix();bridgePostMatrices.push(postTransform.matrix.clone());
          }
        }
        const river=crossingWater(road,city.water);
        if(river){
          const depth=Math.max(1,river.depth||4),height=bridgeHeight+depth-.35;
          const pierGeometry=new THREE.CylinderGeometry(1.8,2.4,height,10);
          const pierMaterial=new THREE.MeshStandardMaterial({color:'#777b79',roughness:.9});
          for(const point of samplePath(road.points,48)){
            if(!pointNearWater(point,river))continue;
            const pier=new THREE.Mesh(pierGeometry,pierMaterial);
            pier.position.set(point.x,(bridgeHeight-.35-depth)/2,point.y);pier.castShadow=true;pier.receiveShadow=true;
            pier.name=`bridge-pier:${road.id}`;this.group.add(pier);
          }
          addBatch(this.group,batches,key,strip(road.points,road.width+4,bridgeHeight-.36),materials.bridge,'bridge-support-cap',false,true);
        }
      }
    }
    flushBatches(this.group,batches);
    if(bridgePostMatrices.length){
      const posts=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),materials.bridgeRail,bridgePostMatrices.length);
      bridgePostMatrices.forEach((matrix,index)=>posts.setMatrixAt(index,matrix));
      posts.instanceMatrix.needsUpdate=true;posts.castShadow=true;this.group.add(posts);
    }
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
      if(water.linear){
        const width=Math.max(8,water.width||85);
        const bed=riverBed(water.points,width*.9,Math.max(1,water.depth||4));
        const bedMesh=new THREE.Mesh(bed,materials.waterBed);bedMesh.name=`river-bed:${water.id}`;bedMesh.receiveShadow=true;
        const surface=new THREE.Mesh(waterSurface(water.points,width*.88,.08),materials.water);
        surface.name=`river-surface:${water.id}`;surface.renderOrder=2;this.group.add(bedMesh,surface);
        let total=0;
        for(let i=1;i<water.points.length;i++)total+=Math.hypot(water.points[i].x-water.points[i-1].x,water.points[i].y-water.points[i-1].y);
        if(total>20){
          const count=Math.min(240,Math.max(40,Math.floor(total/18)));
          const positions=new Float32Array(count*3),offsets:number[]=[],initialDistances:number[]=[];
          for(let i=0;i<count;i++){
            offsets.push(((i*17)%100/100-.5)*width*.58);
            initialDistances.push(total*(i/count)+(i%7)*12);
            positions[i*3]=0;positions[i*3+1]=.28;positions[i*3+2]=0;
          }
          const flowGeometry=new THREE.BufferGeometry();
          flowGeometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
          const flowMaterial=new THREE.PointsMaterial({color:'#d9f4f6',size:5.8,sizeAttenuation:true,transparent:true,opacity:.72,depthWrite:false});
          const flow=new THREE.Points(flowGeometry,flowMaterial);
          flow.name=`river-flow:${water.id}`;
          flow.renderOrder=3;
          flow.userData={path:water.points,width,speed:water.name.includes('Буг')?38:32,offsets,initialDistances,total};
          this.riverFlowParticles.push(flow);this.group.add(flow);
        }
        for(const side of [-1,1]){
          const bankPoints=offsetPath(water.points,side*(width*.44+14));
          const bank=new THREE.Mesh(strip(bankPoints,28,-.11),materials.riverBank);
          bank.name=`river-bank:${water.id}:${side}`;bank.receiveShadow=true;this.group.add(bank);
        }
      }else if(water.points.length>=3){
        const bedGeometry=new THREE.ShapeGeometry(shapeFrom(water.points));
        bedGeometry.rotateX(-Math.PI/2);bedGeometry.translate(0,-Math.max(1,water.depth||4),0);
        const bedMesh=new THREE.Mesh(bedGeometry,materials.waterBed);bedMesh.name=`water-bed:${water.id}`;
        const surfaceGeometry=new THREE.ShapeGeometry(shapeFrom(water.points));
        surfaceGeometry.rotateX(-Math.PI/2);surfaceGeometry.translate(0,.08,0);
        const surface=new THREE.Mesh(subdivideWater(surfaceGeometry),materials.water);surface.name=`water-surface:${water.id}`;surface.renderOrder=2;
        this.group.add(bedMesh,surface);
      }
    }

    const vegetation=[...city.trees];
    if(vegetation.length<1800){
      let seed=17;
      const occupied=new Set(vegetation.map(point=>`${Math.round(point.x/22)},${Math.round(point.y/22)}`));
      for(const road of city.roads){
        if(!road.points.length||['motorway','trunk','raceway','steps'].includes(road.highway))continue;
        for(let i=1;i<road.points.length;i++){
          const a=road.points[i-1],b=road.points[i],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
          if(len<36)continue;
          const ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
          for(let along=28;along<len&&vegetation.length<1800;along+=58){
            seed=(seed*1664525+1013904223)>>>0;
            const t=along/len,side=(seed&1)?1:-1,distance=road.width/2+8+((seed>>>12)%12);
            const point={x:a.x+dx*t+nx*distance*side,y:a.y+dy*t+ny*distance*side};
            const cell=`${Math.round(point.x/22)},${Math.round(point.y/22)}`;
            if(occupied.has(cell)||city.water.some(water=>water.linear?pointNearWater(point,water):water.points.length>=3&&pointInShape(point,water.points)))continue;
            occupied.add(cell);vegetation.push(point);
          }
          if(vegetation.length>=1800)break;
        }
        if(vegetation.length>=1800)break;
      }
    }
    if(vegetation.length){
      const trunkGeometry=new THREE.CylinderGeometry(.13,.2,2.7,7),crownGeometry=new THREE.IcosahedronGeometry(1.65,2);
      const trunks=new THREE.InstancedMesh(trunkGeometry,materials.treeTrunk,vegetation.length),crowns=new THREE.InstancedMesh(crownGeometry,materials.treeLeaf,vegetation.length),object=new THREE.Object3D();
      vegetation.forEach((point,index)=>{
        const scale=.78+(index%7)*.075;
        object.position.set(point.x,1.25*scale,point.y);object.scale.set(scale,scale,scale);object.rotation.set(0,(index*2.399)%Math.PI,0);object.updateMatrix();trunks.setMatrixAt(index,object.matrix);
        object.position.set(point.x,3.15*scale,point.y);object.scale.set(scale,scale*1.12,scale);object.updateMatrix();crowns.setMatrixAt(index,object.matrix);
      });
      trunks.name='osm-tree-trunks';crowns.name='osm-tree-canopies';trunks.castShadow=true;crowns.castShadow=true;
      trunks.instanceMatrix.needsUpdate=true;crowns.instanceMatrix.needsUpdate=true;this.group.add(trunks,crowns);
    }
    if(city.trafficLights.length){
      const poleGeometry=new THREE.CylinderGeometry(.08,.12,3.4,8);
      const boxGeometry=new THREE.BoxGeometry(.55,.95,.35);
      for(const light of city.trafficLights){
        const signal=new THREE.Group();signal.position.set(light.point.x,0,light.point.y);
        const pole=new THREE.Mesh(poleGeometry,materials.wood);pole.position.y=1.7;pole.castShadow=true;signal.add(pole);
        const box=new THREE.Mesh(boxGeometry,new THREE.MeshStandardMaterial({color:'#1d2528',roughness:.7}));
        box.position.y=3.55;box.castShadow=true;signal.add(box);
        for(let i=0;i<3;i++){
          const lampMaterial=new THREE.MeshStandardMaterial({
            color:i===0?'#ff2e20':i===1?'#ffc400':'#28dd67',emissive:i===2?'#28dd67':'#000000',emissiveIntensity:i===2?1.2:0
          });
          const lamp=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),lampMaterial);
          this.trafficLampMaterials.push(lampMaterial);
          lamp.position.set(0,3.82-i*.28,.19);signal.add(lamp);
        }
        this.group.add(signal);
      }
    }
    return this.group;
  }

  clear(){
    this.trafficLampMaterials.length=0;
    this.riverFlowParticles.length=0;
    const geometries=new Set<THREE.BufferGeometry>();
    this.group.traverse(object=>{if(object instanceof THREE.Mesh)geometries.add(object.geometry);});
    geometries.forEach(geometry=>geometry.dispose());
    this.group.clear();
  }
}
