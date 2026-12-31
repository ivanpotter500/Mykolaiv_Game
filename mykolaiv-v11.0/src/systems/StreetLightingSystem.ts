import * as THREE from 'three';
import type {CityData} from '../world/types';

type LampPosition={x:number;z:number;y:number;nx:number;nz:number;side:number};

export class StreetLightingSystem {
  readonly group=new THREE.Group();
  private readonly lamps:THREE.PointLight[]=[];
  private readonly positions:LampPosition[]=[];
  private bulbMaterial=new THREE.MeshStandardMaterial({color:'#ffe4a8',emissive:'#ffb84d',emissiveIntensity:0,roughness:.35});
  private refreshTimer=0;
  private readonly dummy=new THREE.Object3D();

  constructor(scene:THREE.Scene){
    this.group.name='street-light-fixtures';scene.add(this.group);
    for(let i=0;i<20;i++){
      const light=new THREE.PointLight('#ffd18a',52,58,2);
      light.visible=false;this.lamps.push(light);scene.add(light);
    }
  }

  setCity(city:CityData){
    this.group.clear();this.positions.length=0;this.refreshTimer=0;
    for(const lamp of city.streetLights??[])this.positions.push({x:lamp.point.x,z:lamp.point.y,y:0,nx:0,nz:0,side:0});
    const occupied=new Set(this.positions.map(lamp=>`${Math.round(lamp.x/18)},${Math.round(lamp.z/18)}`));
    for(const road of city.roads){
      if(this.positions.length>=1200)break;
      if(['motorway','raceway'].includes(road.highway)||road.points.length<2)continue;
      const spacing=road.highway==='primary'?48:road.highway==='secondary'?56:road.highway==='tertiary'?64:76;
      for(let i=1;i<road.points.length&&this.positions.length<1200;i++){
        const a=road.points[i-1],b=road.points[i],dx=b.x-a.x,dz=b.y-a.y,length=Math.hypot(dx,dz);
        if(length<20)continue;
        const nx=-dz/length,nz=dx/length;
        for(let distance=spacing*.5;distance<length&&this.positions.length<1200;distance+=spacing){
          const t=distance/length;
          const offset=road.width/2+3.5;
          for(const side of [-1,1]){
            if(this.positions.length>=1200)break;
            const x=a.x+dx*t+nx*offset*side,z=a.y+dz*t+nz*offset*side;
            const key=`${Math.round(x/18)},${Math.round(z/18)}`;
            if(occupied.has(key))continue;
            const y=road.bridge?(road.bridgeHeight||5.2):Math.max(0,(road.layer||0)*3);
            occupied.add(key);this.positions.push({x,z,y,nx,nz,side});
          }
        }
      }
    }
    const poleGeometry=new THREE.CylinderGeometry(.09,.14,5.8,8);
    const armGeometry=new THREE.BoxGeometry(.95,.13,.16);
    const headGeometry=new THREE.BoxGeometry(.55,.16,.32);
    const bulbGeometry=new THREE.SphereGeometry(.12,8,6);
    const poleMaterial=new THREE.MeshStandardMaterial({color:'#394247',roughness:.78,metalness:.36});
    const fixtureMaterial=new THREE.MeshStandardMaterial({color:'#566168',roughness:.45,metalness:.58});
    const poles=new THREE.InstancedMesh(poleGeometry,poleMaterial,this.positions.length);
    const arms=new THREE.InstancedMesh(armGeometry,fixtureMaterial,this.positions.length);
    const heads=new THREE.InstancedMesh(headGeometry,fixtureMaterial,this.positions.length);
    const bulbs=new THREE.InstancedMesh(bulbGeometry,this.bulbMaterial,this.positions.length);
    for(let i=0;i<this.positions.length;i++){
      const lamp=this.positions[i];
      this.dummy.position.set(lamp.x,lamp.y+2.9,lamp.z);this.dummy.scale.set(1,1,1);this.dummy.rotation.set(0,0,0);this.dummy.updateMatrix();poles.setMatrixAt(i,this.dummy.matrix);
      const hx=lamp.x-lamp.nx*lamp.side*.52,hz=lamp.z-lamp.nz*lamp.side*.52;
      this.dummy.position.set((lamp.x+hx)/2,lamp.y+5.55,(lamp.z+hz)/2);this.dummy.rotation.set(0,-Math.atan2(hz-lamp.z,hx-lamp.x),0);this.dummy.scale.set(1,1,1);this.dummy.updateMatrix();arms.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.set(hx,lamp.y+5.48,hz);this.dummy.rotation.y=0;this.dummy.updateMatrix();heads.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.set(hx,lamp.y+5.36,hz);this.dummy.updateMatrix();bulbs.setMatrixAt(i,this.dummy.matrix);
    }
    for(const mesh of [poles,arms,heads,bulbs]){mesh.instanceMatrix.needsUpdate=true;mesh.frustumCulled=false;this.group.add(mesh);}
    this.group.traverse(object=>{if(object instanceof THREE.Mesh)object.castShadow=true;});
  }

  update(position:THREE.Vector3,night:boolean,dt:number){
    this.bulbMaterial.emissiveIntensity=night?1.7:0;
    this.refreshTimer-=dt;
    if(this.refreshTimer>0)return;
    this.refreshTimer=.5;
    const nearest=this.positions
      .map(lamp=>({lamp,distance:(lamp.x-position.x)**2+(lamp.z-position.z)**2}))
      .sort((a,b)=>a.distance-b.distance);
    for(let i=0;i<this.lamps.length;i++){
      const light=this.lamps[i],candidate=nearest[i];
      light.visible=night&&candidate!==undefined&&candidate.distance<230**2;
      if(light.visible)light.position.set(candidate.lamp.x,candidate.lamp.y+5.3,candidate.lamp.z);
    }
  }
}
