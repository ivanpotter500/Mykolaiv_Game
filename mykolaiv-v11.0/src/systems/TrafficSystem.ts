import * as THREE from 'three';
import type {CityData,Point2,RoadData} from '../world/types';

type Route={points:Point2[];cumulative:number[];length:number;width:number;highway:string;elevation:number};
type MovingEntity={route:Route;distance:number;direction:1|-1;speed:number;side:number};

const VEHICLE_COUNT=120;
const PEDESTRIAN_COUNT=220;

function makeRoute(road:RoadData):Route|null {
  if(road.points.length<2)return null;
  const cumulative=[0];
  for(let i=1;i<road.points.length;i++)cumulative.push(cumulative[i-1]+Math.hypot(road.points[i].x-road.points[i-1].x,road.points[i].y-road.points[i-1].y));
  const length=cumulative[cumulative.length-1];
  const elevation=road.bridge?(road.bridgeHeight||5.2):Math.max(0,(road.layer||0)*3);
  return length>24?{points:road.points,cumulative,length,width:road.width,highway:road.highway,elevation}:null;
}

function sampleRoute(route:Route,entity:MovingEntity){
  let distance=entity.distance;
  if(entity.direction<0)distance=route.length-distance;
  let low=0,high=route.cumulative.length-1;
  while(low<high){const middle=(low+high)>>1;if(route.cumulative[middle]<distance)low=middle+1;else high=middle;}
  const segment=Math.max(1,low),a=route.points[segment-1],b=route.points[segment];
  const segmentStart=route.cumulative[segment-1],segmentLength=route.cumulative[segment]-segmentStart;
  const t=segmentLength?(distance-segmentStart)/segmentLength:0;
  const angle=Math.atan2(b.y-a.y,b.x-a.x)+(entity.direction<0?Math.PI:0);
  const nx=-Math.sin(angle),ny=Math.cos(angle);
  return {x:a.x+(b.x-a.x)*t+nx*entity.side,z:a.y+(b.y-a.y)*t+ny*entity.side,y:route.elevation,angle};
}

function chooseRoute(routes:Route[]):Route {
  const total=routes.reduce((sum,route)=>sum+route.length,0);
  let value=Math.random()*total;
  for(const route of routes){value-=route.length;if(value<=0)return route;}
  return routes[routes.length-1];
}

function makeEntities(routes:Route[],count:number,isVehicle:boolean):MovingEntity[] {
  if(!routes.length)return [];
  return Array.from({length:count},()=>{
    const route=chooseRoute(routes),direction:1|-1=Math.random()<.5?1:-1;
    return {
      route,distance:Math.random()*route.length,direction,speed:isVehicle?8+Math.random()*7:1+Math.random()*.7,
      side:isVehicle?Math.min(1.2,route.width*.17):(Math.random()<.5?-1:1)*(route.width/2+.9)
    };
  });
}

export class TrafficSystem {
  private readonly carBodies:THREE.InstancedMesh;
  private readonly carCabins:THREE.InstancedMesh;
  private readonly carWheels:THREE.InstancedMesh;
  private readonly pedestrianBodies:THREE.InstancedMesh;
  private readonly pedestrianHeads:THREE.InstancedMesh;
  private vehicles:MovingEntity[]=[];
  private pedestrians:MovingEntity[]=[];
  private readonly dummy=new THREE.Object3D();

  get vehicleCount(){return this.vehicles.length;}
  get pedestrianCount(){return this.pedestrians.length;}

  constructor(scene:THREE.Scene){
    const bodyMaterial=new THREE.MeshStandardMaterial({color:'#3c8d70',roughness:.65});
    const cabinMaterial=new THREE.MeshStandardMaterial({color:'#294453',roughness:.4,metalness:.1});
    const tireMaterial=new THREE.MeshStandardMaterial({color:'#202326',roughness:.95});
    const pedestrianMaterial=new THREE.MeshStandardMaterial({color:'#bd654a',roughness:.85});
    const skinMaterial=new THREE.MeshStandardMaterial({color:'#e4b996',roughness:.9});
    this.carBodies=this.makeMesh(scene,new THREE.BoxGeometry(3.2,.8,1.5),bodyMaterial,VEHICLE_COUNT);
    this.carCabins=this.makeMesh(scene,new THREE.BoxGeometry(1.7,.65,1.3),cabinMaterial,VEHICLE_COUNT);
    this.carWheels=this.makeMesh(scene,new THREE.CylinderGeometry(.3,.3,.22,8),tireMaterial,VEHICLE_COUNT*4);
    this.pedestrianBodies=this.makeMesh(scene,new THREE.CapsuleGeometry(.2,.52,3,6),pedestrianMaterial,PEDESTRIAN_COUNT);
    this.pedestrianHeads=this.makeMesh(scene,new THREE.SphereGeometry(.14,8,6),skinMaterial,PEDESTRIAN_COUNT);
  }

  private makeMesh(scene:THREE.Scene,geometry:THREE.BufferGeometry,material:THREE.Material,count:number){
    const mesh=new THREE.InstancedMesh(geometry,material,count);
    mesh.count=0;mesh.frustumCulled=false;scene.add(mesh);return mesh;
  }

  setCity(city:CityData){
    const routes=city.roads.map(makeRoute).filter((route):route is Route=>route!==null);
    const vehicleRoutes=routes.filter(route=>!['footway','path','steps','pedestrian','cycleway'].includes(route.highway));
    const pedestrianRoutes=routes.filter(route=>!['motorway','trunk','raceway'].includes(route.highway));
    const vehicleDistance=vehicleRoutes.reduce((sum,route)=>sum+route.length,0);
    const pedestrianDistance=pedestrianRoutes.reduce((sum,route)=>sum+route.length,0);
    this.vehicles=makeEntities(vehicleRoutes,Math.min(VEHICLE_COUNT,Math.max(1,Math.ceil(vehicleDistance/200))),true);
    this.pedestrians=makeEntities(pedestrianRoutes,Math.min(PEDESTRIAN_COUNT,Math.max(1,Math.ceil(pedestrianDistance/60))),false);
    this.carBodies.count=this.carCabins.count=this.vehicles.length;
    this.carWheels.count=this.vehicles.length*4;
    this.pedestrianBodies.count=this.pedestrianHeads.count=this.pedestrians.length;
    this.update(0);
  }

  update(dt:number){
    for(let i=0;i<this.vehicles.length;i++){
      const vehicle=this.vehicles[i];
      vehicle.distance+=vehicle.speed*dt*vehicle.direction;
      if(vehicle.distance>=vehicle.route.length){vehicle.distance=vehicle.route.length-(vehicle.distance-vehicle.route.length);vehicle.direction=-1;}
      else if(vehicle.distance<0){vehicle.distance=-vehicle.distance;vehicle.direction=1;}
      const p=sampleRoute(vehicle.route,vehicle),heading=-p.angle;
      this.dummy.position.set(p.x,p.y+.72,p.z);this.dummy.rotation.set(0,heading,0);this.dummy.scale.set(1,1,1);this.dummy.updateMatrix();
      this.carBodies.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.y=p.y+1.35;this.dummy.updateMatrix();this.carCabins.setMatrixAt(i,this.dummy.matrix);
      let wheel=0;
      for(const x of [-.95,.95])for(const z of [-.78,.78]){
        this.dummy.position.set(p.x+Math.cos(p.angle)*x-Math.sin(p.angle)*z,p.y+.3,p.z+Math.sin(p.angle)*x+Math.cos(p.angle)*z);
        this.dummy.rotation.set(0,heading,Math.PI/2);this.dummy.updateMatrix();this.carWheels.setMatrixAt(i*4+wheel++,this.dummy.matrix);
      }
    }
    for(let i=0;i<this.pedestrians.length;i++){
      const person=this.pedestrians[i];
      person.distance+=person.speed*dt*person.direction;
      if(person.distance>=person.route.length){person.distance=person.route.length-(person.distance-person.route.length);person.direction=-1;}
      else if(person.distance<0){person.distance=-person.distance;person.direction=1;}
      const p=sampleRoute(person.route,person),heading=-p.angle;
      this.dummy.position.set(p.x,p.y+.64,p.z);this.dummy.rotation.set(0,heading,0);this.dummy.scale.set(1,1,1);this.dummy.updateMatrix();
      this.pedestrianBodies.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.y=p.y+1.3;this.dummy.updateMatrix();this.pedestrianHeads.setMatrixAt(i,this.dummy.matrix);
    }
    this.carBodies.instanceMatrix.needsUpdate=this.carCabins.instanceMatrix.needsUpdate=this.carWheels.instanceMatrix.needsUpdate=true;
    this.pedestrianBodies.instanceMatrix.needsUpdate=this.pedestrianHeads.instanceMatrix.needsUpdate=true;
  }
}
