import * as THREE from 'three';
import type {CityData,Point2} from './types';
import {materials} from './Materials';

function shapeFrom(points:Point2[]):THREE.Shape {
  const s=new THREE.Shape(); points.forEach((p,i)=>i?s.lineTo(p.x,-p.y):s.moveTo(p.x,-p.y));s.closePath();return s;
}
function strip(points:Point2[],width:number,y=.035):THREE.BufferGeometry {
  const verts:number[]=[], indices:number[]=[];
  for(let i=0;i<points.length;i++){
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,nx=-dy/len*width/2,ny=dx/len*width/2,p=points[i];
    verts.push(p.x+nx,y,p.y+ny,p.x-nx,y,p.y-ny);
    if(i>0){const k=i*2;indices.push(k-2,k-1,k,k-1,k+1,k);}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();return g;
}
function lineDashes(points:Point2[],dash=3,gap=3):THREE.Group {
  const group=new THREE.Group();
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);if(len<.1)continue;
    const ux=dx/len,uy=dy/len;
    for(let d=0;d<len;d+=dash+gap){const end=Math.min(len,d+dash);const seg=[{x:a.x+ux*d,y:a.y+uy*d},{x:a.x+ux*end,y:a.y+uy*end}];const m=new THREE.Mesh(strip(seg,.13,.075),materials.roadMark);group.add(m);}
  }
  return group;
}
export class CityBuilder {
  readonly group=new THREE.Group();
  build(city:CityData):THREE.Group {
    this.clear();
    // Green areas, parks and gardens from actual OSM polygons.
    for(const area of city.land){if(area.points.length<3)continue;const geom=new THREE.ShapeGeometry(shapeFrom(area.points));geom.rotateX(-Math.PI/2);const mesh=new THREE.Mesh(geom,area.kind==='wood'?materials.wood:materials.grass);mesh.position.y=-.105;mesh.name=`land:${area.kind}:${area.id}`;mesh.receiveShadow=true;this.group.add(mesh);}
    // Road surfaces and restrained lane markings.
    for(const road of city.roads){
      if(road.points.length<2)continue;
      const mesh=new THREE.Mesh(strip(road.points,road.width),materials.roadFor(road.surface));mesh.name=`road:${road.id}`;mesh.receiveShadow=true;this.group.add(mesh);
      if(road.highway!=='footway'&&road.highway!=='path'&&road.highway!=='steps'&&road.width>=6){
        const edge=new THREE.Mesh(strip(road.points,.12,.068),materials.roadEdgeLine);this.group.add(edge);
        if(road.lanes>=2||['primary','secondary','trunk','motorway'].includes(road.highway))this.group.add(lineDashes(road.points));
      }
      if(road.bridge){const deck=new THREE.Mesh(strip(road.points,road.width+1.1,.09),materials.bridge);deck.name=`bridge-deck:${road.id}`;this.group.add(deck);}
    }
    // Building footprints become real extruded meshes; facade details are instanced for performance.
    const windowGeometry=new THREE.BoxGeometry(1.05,1.18,.075);const windows:THREE.Matrix4[]=[];const dummy=new THREE.Object3D();
    for(const b of city.buildings){
      if(b.points.length<3)continue;
      const geom=new THREE.ExtrudeGeometry(shapeFrom(b.points),{depth:b.height,bevelEnabled:false,curveSegments:1});geom.rotateX(-Math.PI/2);
      const kind=b.tags.building||'yes';const mesh=new THREE.Mesh(geom,materials.facadeFor(kind,b.id));
      mesh.position.y=.02;mesh.name=`building:${b.id}:${b.name}`;mesh.castShadow=true;mesh.receiveShadow=true;this.group.add(mesh);
      // Window bays follow each footprint edge and floor height instead of a repeated flat billboard texture.
      if(b.height>=5){for(let i=0;i<b.points.length;i++){
        const a=b.points[i],c=b.points[(i+1)%b.points.length],dx=c.x-a.x,dz=c.y-a.y,len=Math.hypot(dx,dz);if(len<4)continue;
        const count=Math.max(1,Math.floor(len/3.5));const floors=Math.min(24,Math.max(1,Math.floor(b.height/3.1)));
        for(let floor=0;floor<floors;floor++)for(let j=0;j<count;j++){
          const t=(j+.5)/count;dummy.position.set(a.x+dx*t,1.0+floor*3.1,a.y+dz*t);dummy.rotation.set(0,-Math.atan2(dz,dx),0);dummy.scale.set(Math.min(1.05,len/count*.42),1,1);dummy.updateMatrix();windows.push(dummy.matrix.clone());
        }
      }}
    }
    if(windows.length){const inst=new THREE.InstancedMesh(windowGeometry,materials.window,windows.length);windows.forEach((m,i)=>inst.setMatrixAt(i,m));inst.instanceMatrix.needsUpdate=true;inst.castShadow=false;inst.receiveShadow=true;inst.name='facade-window-bays';this.group.add(inst);}
    for(const w of city.water){
      if(w.points.length<2)continue;
      if(w.linear){const mesh=new THREE.Mesh(strip(w.points,85,-.08),materials.water);mesh.name=`waterway:${w.id}`;this.group.add(mesh);}
      else if(w.points.length>=3){const geom=new THREE.ShapeGeometry(shapeFrom(w.points));geom.rotateX(-Math.PI/2);const mesh=new THREE.Mesh(geom,materials.water);mesh.position.y=-.12;mesh.name=`water:${w.id}`;this.group.add(mesh);}
    }
    // OSM tree nodes become instanced trunks and crowns, not placeholder boxes.
    if(city.trees.length){const trunkGeo=new THREE.CylinderGeometry(.13,.2,2.7,7),crownGeo=new THREE.IcosahedronGeometry(1.65,2);const trunks=new THREE.InstancedMesh(trunkGeo,materials.treeTrunk,city.trees.length),crowns=new THREE.InstancedMesh(crownGeo,materials.treeLeaf,city.trees.length);const d=new THREE.Object3D();
      city.trees.forEach((p,i)=>{const s=.78+(i%7)*.075;d.position.set(p.x,1.25*s,p.y);d.scale.set(s,s,s);d.rotation.set(0,(i*2.399)%Math.PI,0);d.updateMatrix();trunks.setMatrixAt(i,d.matrix);d.position.set(p.x,3.15*s,p.y);d.scale.set(s,s*1.12,s);d.updateMatrix();crowns.setMatrixAt(i,d.matrix);});
      trunks.name='osm-tree-trunks';crowns.name='osm-tree-canopies';trunks.castShadow=true;crowns.castShadow=true;this.group.add(trunks,crowns);
    }
    return this.group;
  }
  clear(){this.group.clear();}
}
