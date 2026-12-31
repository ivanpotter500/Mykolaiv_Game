import * as THREE from 'three';
import type {CityData, Point2} from '../world/types';

type RoadPosition = {x:number;y:number;angle:number};
type BuildingBounds = {points:Point2[];minX:number;maxX:number;minY:number;maxY:number};

function nearestRoadPoint(city:CityData,x:number,y:number):RoadPosition {
  let best:RoadPosition={x,y,angle:0},bestDistance=Infinity;
  for(const road of city.roads)for(let i=1;i<road.points.length;i++){
    const a=road.points[i-1],b=road.points[i],dx=b.x-a.x,dy=b.y-a.y,lenSq=dx*dx+dy*dy;
    const t=lenSq?THREE.MathUtils.clamp(((x-a.x)*dx+(y-a.y)*dy)/lenSq,0,1):0;
    const px=a.x+dx*t,py=a.y+dy*t,distance=(px-x)**2+(py-y)**2;
    if(distance<bestDistance){bestDistance=distance;best={x:px,y:py,angle:Math.atan2(dy,dx)};}
  }
  return best;
}

function pointInPolygon(x:number,y:number,points:Point2[]):boolean {
  let inside=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const a=points[i],b=points[j];
    if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;
  }
  return inside;
}

export class PlayerController {
  readonly group=new THREE.Group();
  private readonly car=new THREE.Group();
  private readonly person=new THREE.Group();
  private readonly keys=new Set<string>();
  private readonly collisionGrid=new Map<string,BuildingBounds[]>();
  private readonly activePositionValue=new THREE.Vector3();
  private city:CityData|null=null;
  private carX=0;private carZ=0;private carAngle=0;private carSpeed=0;
  private personX=0;private personZ=0;private personAngle=0;
  private inCar=true;
  private firstPerson=false;
  private readonly headlights:THREE.SpotLight[]=[];

  constructor(scene:THREE.Scene){
    this.group.name='player-and-vehicle';
    this.car.name='temporary-player-car';
    this.person.name='temporary-player-character';
    this.createCar();this.createPerson();
    this.group.add(this.car,this.person);scene.add(this.group);
    for(const lateral of [-.75,.75]){
      const headlight=new THREE.SpotLight('#ffe8bd',0,55,Math.PI/7,.55,1.4);
      headlight.position.set(2,.82,lateral);headlight.castShadow=false;
      const target=new THREE.Object3D();target.position.set(16,.2,lateral);
      this.car.add(headlight,target);headlight.target=target;this.headlights.push(headlight);
    }
  }

  private createCar(){
    const body=new THREE.Mesh(new THREE.BoxGeometry(4.2,1,2),new THREE.MeshStandardMaterial({color:'#d8a52c',roughness:.65}));
    body.position.y=.9;body.castShadow=true;body.receiveShadow=true;this.car.add(body);
    const cabin=new THREE.Mesh(new THREE.BoxGeometry(2.2,.85,1.72),new THREE.MeshStandardMaterial({color:'#37566a',roughness:.35,metalness:.12}));
    cabin.position.set(-.25,1.72,0);cabin.castShadow=true;this.car.add(cabin);
    const wheels=new THREE.CylinderGeometry(.42,.42,.3,12);
    const tireMaterial=new THREE.MeshStandardMaterial({color:'#202326',roughness:.95});
    for(const x of [-1.25,1.25])for(const z of [-1.08,1.08]){
      const wheel=new THREE.Mesh(wheels,tireMaterial);wheel.rotation.z=Math.PI/2;wheel.position.set(x,.43,z);wheel.castShadow=true;this.car.add(wheel);
    }
  }

  private createPerson(){
    const body=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.68,4,8),new THREE.MeshStandardMaterial({color:'#287db0',roughness:.8}));
    body.position.y=.86;body.castShadow=true;this.person.add(body);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.23,12,8),new THREE.MeshStandardMaterial({color:'#e4b996',roughness:.9}));
    head.position.y=1.57;head.castShadow=true;this.person.add(head);
  }

  setCity(city:CityData){
    this.city=city;
    this.collisionGrid.clear();
    for(const building of city.buildings){
      if(building.points.length<3)continue;
      let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
      for(const p of building.points){minX=Math.min(minX,p.x);maxX=Math.max(maxX,p.x);minY=Math.min(minY,p.y);maxY=Math.max(maxY,p.y);}
      const bounds:BuildingBounds={points:building.points,minX,maxX,minY,maxY};
      for(let x=Math.floor(bounds.minX/100);x<=Math.floor(bounds.maxX/100);x++)for(let y=Math.floor(bounds.minY/100);y<=Math.floor(bounds.maxY/100);y++){
        const key=`${x},${y}`,cell=this.collisionGrid.get(key)??[];
        cell.push(bounds);this.collisionGrid.set(key,cell);
      }
    }
    const spawn=nearestRoadPoint(city,0,0);
    this.carX=spawn.x;this.carZ=spawn.y;this.carAngle=spawn.angle;this.carSpeed=0;
    this.personX=spawn.x-Math.sin(spawn.angle)*2.5;
    this.personZ=spawn.y+Math.cos(spawn.angle)*2.5;this.personAngle=spawn.angle;
    this.inCar=true;this.syncVisuals();
  }

  setKey(code:string,pressed:boolean){if(pressed)this.keys.add(code);else this.keys.delete(code);}
  clearKeys(){this.keys.clear();}
  get isInCar(){return this.inCar;}
  get isFirstPerson(){return this.firstPerson;}
  setFirstPerson(value:boolean){this.firstPerson=value;this.syncVisuals();}
  setHeadlights(enabled:boolean){for(const headlight of this.headlights)headlight.intensity=enabled?180:0;}
  teleport(x:number,z:number){
    if(!this.city)return;
    if(this.inCar){this.carX=x;this.carZ=z;}else{this.personX=x;this.personZ=z;}
    this.syncVisuals();
  }
  get activePosition(){return this.activePositionValue.set(this.inCar?this.carX:this.personX,0,this.inCar?this.carZ:this.personZ);}
  get activeHeading(){return this.inCar?this.carAngle:this.personAngle;}

  toggleVehicle():boolean {
    if(!this.city)return false;
    if(this.inCar){
      if(Math.abs(this.carSpeed)>4)return false;
      this.inCar=false;
      this.personX=this.carX-Math.sin(this.carAngle)*2.5;
      this.personZ=this.carZ+Math.cos(this.carAngle)*2.5;
      this.personAngle=this.carAngle;
    }else if(Math.hypot(this.personX-this.carX,this.personZ-this.carZ)<6){
      this.inCar=true;
    }else return false;
    this.syncVisuals();return true;
  }

  recoverToRoad(){
    if(!this.city)return;
    const p=nearestRoadPoint(this.city,this.inCar?this.carX:this.personX,this.inCar?this.carZ:this.personZ);
    this.carX=p.x;this.carZ=p.y;this.carAngle=p.angle;this.carSpeed=0;
    this.personX=p.x-Math.sin(p.angle)*2.5;this.personZ=p.y+Math.cos(p.angle)*2.5;this.personAngle=p.angle;
    this.syncVisuals();
  }

  update(dt:number){
    if(!this.city)return;
    const up=this.keys.has('KeyW')||this.keys.has('ArrowUp');
    const down=this.keys.has('KeyS')||this.keys.has('ArrowDown');
    const left=this.keys.has('KeyA')||this.keys.has('ArrowLeft');
    const right=this.keys.has('KeyD')||this.keys.has('ArrowRight');
    const sprint=this.keys.has('ShiftLeft')||this.keys.has('ShiftRight');

    if(this.inCar){
      const maxSpeed=sprint?36:25,acceleration=sprint?28:19;
      if(up)this.carSpeed=Math.min(maxSpeed,this.carSpeed+acceleration*dt);
      else if(down)this.carSpeed=Math.max(-10,this.carSpeed-22*dt);
      else this.carSpeed*=Math.pow(.15,dt);
      if(Math.abs(this.carSpeed)>.3){
        const direction=this.carSpeed>0?1:-1;
        if(left)this.carAngle-=2.5*direction*dt;
        if(right)this.carAngle+=2.5*direction*dt;
      }
      const x=this.carX+Math.cos(this.carAngle)*this.carSpeed*dt;
      const z=this.carZ+Math.sin(this.carAngle)*this.carSpeed*dt;
      if(!this.collides(x,z,this.carAngle,true)){this.carX=x;this.carZ=z;}
      else this.carSpeed=-this.carSpeed*.25;
      this.personX=this.carX-Math.sin(this.carAngle)*2.5;
      this.personZ=this.carZ+Math.cos(this.carAngle)*2.5;this.personAngle=this.carAngle;
    }else{
      if(left)this.personAngle-=3.2*dt;
      if(right)this.personAngle+=3.2*dt;
      const move=(up?1:0)-(down?.6:0);
      const speed=sprint?12:6.5;
      if(move){
        const x=this.personX+Math.cos(this.personAngle)*move*speed*dt;
        const z=this.personZ+Math.sin(this.personAngle)*move*speed*dt;
        if(!this.collides(x,z,this.personAngle,false)){this.personX=x;this.personZ=z;}
      }
    }
    this.syncVisuals();
  }

  private collides(x:number,z:number,angle:number,vehicle:boolean):boolean {
    const samples=vehicle
      ? [[0,0],[1.7,.72],[1.7,-.72],[-1.7,.72],[-1.7,-.72]]
      : [[0,0],[.22,0],[-.22,0],[0,.22],[0,-.22]];
    const candidates=new Set<BuildingBounds>();
    for(let cellX=Math.floor((x-4)/100);cellX<=Math.floor((x+4)/100);cellX++)
      for(let cellY=Math.floor((z-4)/100);cellY<=Math.floor((z+4)/100);cellY++)
        for(const building of this.collisionGrid.get(`${cellX},${cellY}`)??[])candidates.add(building);
    for(const building of candidates){
      if(x<building.minX-3||x>building.maxX+3||z<building.minY-3||z>building.maxY+3)continue;
      for(const [forward,lateral] of samples){
        const px=x+Math.cos(angle)*forward-Math.sin(angle)*lateral;
        const pz=z+Math.sin(angle)*forward+Math.cos(angle)*lateral;
        if(px>=building.minX&&px<=building.maxX&&pz>=building.minY&&pz<=building.maxY&&pointInPolygon(px,pz,building.points))return true;
      }
    }
    return false;
  }

  private syncVisuals(){
    this.car.position.set(this.carX,0,this.carZ);this.car.rotation.y=-this.carAngle;
    this.person.position.set(this.personX,0,this.personZ);this.person.rotation.y=-this.personAngle;
    this.person.visible=!this.inCar&&!this.firstPerson;
    this.car.visible=true;
  }
}
