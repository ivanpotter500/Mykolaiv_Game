import * as THREE from 'three';
import type {CityData,Point2,RoadData} from '../world/types';

type Route={points:Point2[];cumulative:number[];length:number;width:number;highway:string;elevation:number};
type MovingEntity={route:Route;distance:number;direction:1|-1;speed:number;side:number;scale:number;skin:number;outfit:number};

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

function personSkinIndex(index:number,length:number){return index%length;}

function makeEntities(routes:Route[],count:number,isVehicle:boolean):MovingEntity[] {
  if(!routes.length)return [];
  return Array.from({length:count},()=>{
    const route=chooseRoute(routes),direction:1|-1=Math.random()<.5?1:-1;
    return {
      route,distance:Math.random()*route.length,direction,speed:isVehicle?8+Math.random()*7:1+Math.random()*.7,
      side:isVehicle?Math.min(1.2,route.width*.17):(Math.random()<.5?-1:1)*(route.width/2+.9),
      scale:isVehicle?1:.88+Math.random()*0.22,
      skin:Math.floor(Math.random()*5),
      outfit:Math.floor(Math.random()*7)
    };
  });
}

export class TrafficSystem {
  private readonly carBodies:THREE.InstancedMesh;
  private readonly carCabins:THREE.InstancedMesh;
  private readonly carWheels:THREE.InstancedMesh;
  private readonly pedestrianBodies:THREE.InstancedMesh;
  private readonly pedestrianHeads:THREE.InstancedMesh;
  private readonly pedestrianHair:THREE.InstancedMesh;
  private readonly pedestrianPants:THREE.InstancedMesh;
  private readonly pedestrianShoes:THREE.InstancedMesh;
  private readonly pedestrianArms:THREE.InstancedMesh;
  private readonly pedestrianLegs:THREE.InstancedMesh;
  private readonly pedestrianHands:THREE.InstancedMesh;
  private readonly pedestrianEyes:THREE.InstancedMesh;
  private readonly pedestrianNoses:THREE.InstancedMesh;
  private readonly pedestrianNecks:THREE.InstancedMesh;
  private readonly pedestrianShoulders:THREE.InstancedMesh;
  private readonly pedestrianPelvis:THREE.InstancedMesh;
  private readonly pedestrianForearms:THREE.InstancedMesh;
  private readonly pedestrianShins:THREE.InstancedMesh;
  private readonly pedestrianKnees:THREE.InstancedMesh;
  private readonly pedestrianSleeves:THREE.InstancedMesh;
  private readonly pedestrianSoles:THREE.InstancedMesh;
  private readonly pedestrianLaces:THREE.InstancedMesh;
  private readonly pedestrianShirt:THREE.InstancedMesh;
  private vehicles:MovingEntity[]=[];
  private pedestrians:MovingEntity[]=[];
  private readonly dummy=new THREE.Object3D();

  get vehicleCount(){return this.vehicles.length;}
  get pedestrianCount(){return this.pedestrians.length;}

  constructor(scene:THREE.Scene){
    const bodyMaterial=new THREE.MeshStandardMaterial({color:'#3c8d70',roughness:.65});
    const cabinMaterial=new THREE.MeshStandardMaterial({color:'#294453',roughness:.4,metalness:.1});
    const tireMaterial=new THREE.MeshStandardMaterial({color:'#202326',roughness:.95});
    const pedestrianMaterial=new THREE.MeshStandardMaterial({color:'#bd654a',roughness:.82});
    const skinMaterial=new THREE.MeshStandardMaterial({color:'#e4b996',roughness:.88});
    const pantsMaterial=new THREE.MeshStandardMaterial({color:'#1f3044',roughness:.88});
    const shoeMaterial=new THREE.MeshStandardMaterial({color:'#e8e6df',roughness:.72});
    const soleMaterial=new THREE.MeshStandardMaterial({color:'#c5c6bd',roughness:.78});
    const laceMaterial=new THREE.MeshStandardMaterial({color:'#f4f4eb',roughness:.7});
    const jacketMaterial=new THREE.MeshStandardMaterial({color:'#285d79',roughness:.78});
    const shirtMaterial=new THREE.MeshStandardMaterial({color:'#4f9a55',roughness:.82});
    const hairMaterial=new THREE.MeshStandardMaterial({color:'#2b201c',roughness:.95});
    const eyeMaterial=new THREE.MeshStandardMaterial({color:'#3a3028',roughness:.75});
    this.carBodies=this.makeMesh(scene,new THREE.BoxGeometry(3.2,.8,1.5),bodyMaterial,VEHICLE_COUNT);
    this.carCabins=this.makeMesh(scene,new THREE.BoxGeometry(1.7,.65,1.3),cabinMaterial,VEHICLE_COUNT);
    this.carWheels=this.makeMesh(scene,new THREE.CylinderGeometry(.3,.3,.22,8),tireMaterial,VEHICLE_COUNT*4);
    this.pedestrianBodies=this.makeMesh(scene,new THREE.CapsuleGeometry(.29,.46,8,12),pedestrianMaterial,PEDESTRIAN_COUNT);
    this.pedestrianHeads=this.makeMesh(scene,new THREE.SphereGeometry(.19,16,12),skinMaterial,PEDESTRIAN_COUNT);
    this.pedestrianHair=this.makeMesh(scene,new THREE.SphereGeometry(.195,16,8,0,Math.PI*2,0,Math.PI*.48),hairMaterial,PEDESTRIAN_COUNT);
    this.pedestrianPants=this.makeMesh(scene,new THREE.CapsuleGeometry(.13,.31,4,8),pantsMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianShoes=this.makeMesh(scene,new THREE.BoxGeometry(.23,.12,.42),shoeMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianArms=this.makeMesh(scene,new THREE.CapsuleGeometry(.065,.26,4,8),skinMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianLegs=this.makeMesh(scene,new THREE.CapsuleGeometry(.105,.30,4,8),pantsMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianHands=this.makeMesh(scene,new THREE.SphereGeometry(.075,10,8),skinMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianEyes=this.makeMesh(scene,new THREE.SphereGeometry(.018,8,6),eyeMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianNoses=this.makeMesh(scene,new THREE.ConeGeometry(.028,.075,8),skinMaterial,PEDESTRIAN_COUNT);
    this.pedestrianNecks=this.makeMesh(scene,new THREE.CylinderGeometry(.065,.075,.12,8),skinMaterial,PEDESTRIAN_COUNT);
    this.pedestrianShoulders=this.makeMesh(scene,new THREE.CapsuleGeometry(.25,.38,6,10),pedestrianMaterial,PEDESTRIAN_COUNT);
    this.pedestrianPelvis=this.makeMesh(scene,new THREE.CapsuleGeometry(.27,.16,6,10),pantsMaterial,PEDESTRIAN_COUNT);
    this.pedestrianForearms=this.makeMesh(scene,new THREE.CapsuleGeometry(.055,.24,4,8),skinMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianShins=this.makeMesh(scene,new THREE.CapsuleGeometry(.085,.25,4,8),pantsMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianKnees=this.makeMesh(scene,new THREE.SphereGeometry(.105,8,6),pantsMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianSleeves=this.makeMesh(scene,new THREE.CapsuleGeometry(.09,.22,4,8),jacketMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianSoles=this.makeMesh(scene,new THREE.BoxGeometry(.25,.045,.44),soleMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianLaces=this.makeMesh(scene,new THREE.BoxGeometry(.14,.018,.025),laceMaterial,PEDESTRIAN_COUNT*2);
    this.pedestrianShirt=this.makeMesh(scene,new THREE.BoxGeometry(.39,.58,.035),shirtMaterial,PEDESTRIAN_COUNT);

    const skinColors=['#f1d2b4','#ddb48f','#c99067','#9d6848','#694331'];
    for(let i=0;i<PEDESTRIAN_COUNT;i++){
      this.pedestrianHeads.setColorAt(i,new THREE.Color(skinColors[i%skinColors.length]));
      this.pedestrianArms.setColorAt(i*2,new THREE.Color(skinColors[i%skinColors.length]));
      this.pedestrianArms.setColorAt(i*2+1,new THREE.Color(skinColors[i%skinColors.length]));
      this.pedestrianBodies.setColorAt(i,new THREE.Color('#285d79'));
      this.pedestrianHands.setColorAt(i*2,new THREE.Color(skinColors[personSkinIndex(i,skinColors.length)]));
      this.pedestrianHands.setColorAt(i*2+1,new THREE.Color(skinColors[personSkinIndex(i,skinColors.length)]));
      this.pedestrianNoses.setColorAt(i,new THREE.Color(skinColors[personSkinIndex(i,skinColors.length)]));
      this.pedestrianNecks.setColorAt(i,new THREE.Color(skinColors[personSkinIndex(i,skinColors.length)]));
      this.pedestrianShoulders.setColorAt(i,new THREE.Color('#285d79'));
      this.pedestrianPelvis.setColorAt(i,new THREE.Color('#1f3044'));
      this.pedestrianForearms.setColorAt(i*2,new THREE.Color(skinColors[personSkinIndex(i,skinColors.length)]));
      this.pedestrianForearms.setColorAt(i*2+1,new THREE.Color(skinColors[personSkinIndex(i,skinColors.length)]));
    }
    this.pedestrianHeads.instanceColor!.needsUpdate=true;
    this.pedestrianArms.instanceColor!.needsUpdate=true;
    this.pedestrianBodies.instanceColor!.needsUpdate=true;
    this.pedestrianHands.instanceColor!.needsUpdate=true;
    this.pedestrianNoses.instanceColor!.needsUpdate=true;
    this.pedestrianNecks.instanceColor!.needsUpdate=true;
    this.pedestrianShoulders.instanceColor!.needsUpdate=true;
    this.pedestrianPelvis.instanceColor!.needsUpdate=true;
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
    this.pedestrianBodies.count=this.pedestrianHeads.count=this.pedestrianHair.count=this.pedestrians.length;
    this.pedestrianPants.count=this.pedestrianShoes.count=this.pedestrianArms.count=this.pedestrianLegs.count=this.pedestrians.length*2;
    this.pedestrianHands.count=this.pedestrians.length*2;
    this.pedestrianEyes.count=this.pedestrians.length*2;
    this.pedestrianNoses.count=this.pedestrianNecks.count=this.pedestrians.length;
    this.pedestrianShoulders.count=this.pedestrians.length;
    this.pedestrianPelvis.count=this.pedestrians.length;
    this.pedestrianForearms.count=this.pedestrians.length*2;
    this.pedestrianShins.count=this.pedestrians.length*2;
    this.pedestrianKnees.count=this.pedestrians.length*2;
    this.pedestrianSleeves.count=this.pedestrians.length*2;
    this.pedestrianSoles.count=this.pedestrians.length*2;
    this.pedestrianLaces.count=this.pedestrians.length*2;
    this.pedestrianShirt.count=this.pedestrians.length;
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
      const gait=Math.sin(person.distance*.28)*.38;
      const bodyBob=Math.abs(Math.sin(person.distance*.28))*.035*person.scale;
      const forwardLean=Math.cos(person.distance*.28)*.018;
      const forwardX=Math.cos(p.angle),forwardZ=Math.sin(p.angle);
      const rightX=-forwardZ,rightZ=forwardX;
      this.dummy.position.set(p.x,p.y+(1.02*person.scale+bodyBob),p.z);this.dummy.rotation.set(forwardLean,heading,0);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
      this.pedestrianBodies.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.set(p.x+forwardX*.215*person.scale,p.y+(1.02*person.scale+bodyBob),p.z+forwardZ*.215*person.scale);
      this.dummy.rotation.set(forwardLean,heading,0);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
      this.pedestrianShirt.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.set(p.x,p.y+(1.27*person.scale+bodyBob),p.z);
      this.dummy.rotation.set(forwardLean,heading,Math.PI/2);
      this.dummy.scale.set(person.scale*.96,person.scale*.78,person.scale*.78);this.dummy.updateMatrix();
      this.pedestrianShoulders.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.set(p.x,p.y+(.66*person.scale),p.z);
      this.dummy.rotation.set(0,heading,0);this.dummy.scale.set(person.scale*.90,person.scale*.82,person.scale*.90);this.dummy.updateMatrix();
      this.pedestrianPelvis.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.set(p.x,p.y+(1.48*person.scale+bodyBob),p.z);this.dummy.updateMatrix();this.pedestrianHeads.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.set(p.x,p.y+(1.61*person.scale+bodyBob),p.z);this.dummy.updateMatrix();this.pedestrianHair.setMatrixAt(i,this.dummy.matrix);
      this.dummy.position.set(p.x,p.y+(1.39*person.scale+bodyBob),p.z);this.dummy.updateMatrix();this.pedestrianNecks.setMatrixAt(i,this.dummy.matrix);

      for(let side=-1;side<=1;side+=2){
        const eyeOffset=side*.065*person.scale;
        this.dummy.position.set(
          p.x+(forwardX*.135*person.scale)+(rightX*eyeOffset),
          p.y+(1.51*person.scale),
          p.z+(forwardZ*.135*person.scale)+(rightZ*eyeOffset)
        );
        this.dummy.rotation.set(0,heading,0);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
        this.pedestrianEyes.setMatrixAt(i*2+(side===-1?0:1),this.dummy.matrix);
      }
      this.dummy.position.set(p.x+forwardX*.175*person.scale,p.y+1.46*person.scale,p.z+forwardZ*.175*person.scale);
      this.dummy.rotation.set(0,heading,-Math.PI/2);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
      this.pedestrianNoses.setMatrixAt(i,this.dummy.matrix);

      for(let side=-1;side<=1;side+=2){
        const limb=(side===-1?0:1),stride=gait*side;
        const lx=rightX*side*.15,lz=rightZ*side*.15;
        const footLift=Math.max(0,stride)*.05*person.scale;
        this.dummy.position.set(p.x+lx,p.y+(0.48*person.scale+bodyBob*.35),p.z+lz);
        this.dummy.rotation.set(0,heading,stride*-.55);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
        this.pedestrianLegs.setMatrixAt(i*2+limb,this.dummy.matrix);
        this.pedestrianPants.setMatrixAt(i*2+limb,this.dummy.matrix);
        this.dummy.position.set(
          p.x+lx+forwardX*stride*.10,
          p.y+(0.30*person.scale),
          p.z+lz+forwardZ*stride*.10
        );
        this.dummy.rotation.set(0,heading,stride*-.30);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
        this.pedestrianShins.setMatrixAt(i*2+limb,this.dummy.matrix);
        this.dummy.position.set(p.x+lx,p.y+(0.58*person.scale),p.z+lz);
        this.dummy.rotation.set(0,heading,0);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
        this.pedestrianKnees.setMatrixAt(i*2+limb,this.dummy.matrix);

        const fx=rightX*(0.02*side),fz=rightZ*(0.02*side);
        this.dummy.position.set(p.x+lx+fx,p.y+(.14*person.scale+footLift),p.z+lz+fz);
        this.dummy.rotation.set(0,heading,stride*-.55);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
        this.pedestrianShoes.setMatrixAt(i*2+limb,this.dummy.matrix);
        this.dummy.position.set(p.x+lx+fx,p.y+(.095*person.scale+footLift),p.z+lz+fz);
        this.dummy.updateMatrix();this.pedestrianSoles.setMatrixAt(i*2+limb,this.dummy.matrix);
        this.dummy.position.set(p.x+lx+fx+forwardX*.08*person.scale,p.y+(.22*person.scale+footLift),p.z+lz+fz+forwardZ*.08*person.scale);
        this.dummy.updateMatrix();this.pedestrianLaces.setMatrixAt(i*2+limb,this.dummy.matrix);

        const armLX=rightX*side*.28,armLZ=rightZ*side*.28;
        this.dummy.position.set(p.x+armLX,p.y+(1.04*person.scale),p.z+armLZ);
        this.dummy.rotation.set(0,heading,-stride*.75);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
        this.pedestrianArms.setMatrixAt(i*2+limb,this.dummy.matrix);
        this.dummy.position.set(p.x+armLX,p.y+(1.10*person.scale),p.z+armLZ);
        this.dummy.updateMatrix();this.pedestrianSleeves.setMatrixAt(i*2+limb,this.dummy.matrix);
        this.dummy.position.set(p.x+armLX,p.y+(0.78*person.scale),p.z+armLZ);
        this.dummy.rotation.set(stride*.45,heading,0);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
        this.pedestrianForearms.setMatrixAt(i*2+limb,this.dummy.matrix);
        const handForward=stride*.12*side;
        this.dummy.position.set(p.x+armLX+forwardX*handForward,p.y+(.78*person.scale),p.z+armLZ+forwardZ*handForward);
        this.dummy.rotation.set(0,heading,0);this.dummy.scale.set(person.scale,person.scale,person.scale);this.dummy.updateMatrix();
        this.pedestrianHands.setMatrixAt(i*2+limb,this.dummy.matrix);
      }
    }
    this.carBodies.instanceMatrix.needsUpdate=this.carCabins.instanceMatrix.needsUpdate=this.carWheels.instanceMatrix.needsUpdate=true;
    this.pedestrianBodies.instanceMatrix.needsUpdate=this.pedestrianHeads.instanceMatrix.needsUpdate=this.pedestrianHair.instanceMatrix.needsUpdate=true;
    this.pedestrianPants.instanceMatrix.needsUpdate=this.pedestrianShoes.instanceMatrix.needsUpdate=true;
    this.pedestrianArms.instanceMatrix.needsUpdate=this.pedestrianLegs.instanceMatrix.needsUpdate=true;
    this.pedestrianHands.instanceMatrix.needsUpdate=this.pedestrianEyes.instanceMatrix.needsUpdate=true;
    this.pedestrianNoses.instanceMatrix.needsUpdate=this.pedestrianNecks.instanceMatrix.needsUpdate=true;
    this.pedestrianShoulders.instanceMatrix.needsUpdate=true;
    this.pedestrianPelvis.instanceMatrix.needsUpdate=this.pedestrianForearms.instanceMatrix.needsUpdate=true;
    this.pedestrianShins.instanceMatrix.needsUpdate=this.pedestrianKnees.instanceMatrix.needsUpdate=true;
    this.pedestrianSleeves.instanceMatrix.needsUpdate=this.pedestrianSoles.instanceMatrix.needsUpdate=true;
    this.pedestrianLaces.instanceMatrix.needsUpdate=this.pedestrianShirt.instanceMatrix.needsUpdate=true;
  }
}
