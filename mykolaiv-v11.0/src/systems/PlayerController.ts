import * as THREE from 'three';
import type {CityData, Point2, WaterData} from '../world/types';

type RoadPosition = {x:number;y:number;height:number;angle:number};
type BuildingBounds = {points:Point2[];minX:number;maxX:number;minY:number;maxY:number};

function nearestRoadPoint(city:CityData,x:number,y:number):RoadPosition {
  let best:RoadPosition={x,y,height:0,angle:0},bestDistance=Infinity;
  for(const road of city.roads)for(let i=1;i<road.points.length;i++){
    const a=road.points[i-1],b=road.points[i],dx=b.x-a.x,dy=b.y-a.y,lenSq=dx*dx+dy*dy;
    const t=lenSq?THREE.MathUtils.clamp(((x-a.x)*dx+(y-a.y)*dy)/lenSq,0,1):0;
    const px=a.x+dx*t,py=a.y+dy*t,distance=(px-x)**2+(py-y)**2;
    if(distance<bestDistance){bestDistance=distance;best={x:px,y:py,height:road.bridge?(road.bridgeHeight||5.2):Math.max(0,(road.layer||0)*3),angle:Math.atan2(dy,dx)};}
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
  private elevatedRoads:CityData['roads']=[];
  private readonly activePositionValue=new THREE.Vector3();
  private city:CityData|null=null;
  private carX=0;private carZ=0;private carAngle=0;private carSpeed=0;
  private carY=0;
  private personX=0;private personZ=0;private personAngle=0;
  private reverseFacing=false;
  private previousDown=false;
  private previousUp=false;
  private personY=0;
  private swimming=false;
  private drowning=false;
  private breathSeconds=12;
  private swimClock=0;
  private walkClock=0;
  private inCar=true;
  private firstPerson=false;
  private readonly headlights:THREE.SpotLight[]=[];
  private readonly leftArm=new THREE.Group();
  private readonly rightArm=new THREE.Group();
  private readonly leftLeg=new THREE.Group();
  private readonly rightLeg=new THREE.Group();
  private readonly leftForearm=new THREE.Group();
  private readonly rightForearm=new THREE.Group();
  private readonly leftShin=new THREE.Group();
  private readonly rightShin=new THREE.Group();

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
    const skin=new THREE.MeshStandardMaterial({color:'#dba982',roughness:.86});
    const shirt=new THREE.MeshStandardMaterial({color:'#4f9a55',roughness:.82});
    const jacket=new THREE.MeshStandardMaterial({color:'#285d79',roughness:.78});
    const pants=new THREE.MeshStandardMaterial({color:'#1f3044',roughness:.88});
    const shoes=new THREE.MeshStandardMaterial({color:'#e8e6df',roughness:.72});
    const sole=new THREE.MeshStandardMaterial({color:'#c5c6bd',roughness:.78});
    const lace=new THREE.MeshStandardMaterial({color:'#f4f4eb',roughness:.7});
    const hair=new THREE.MeshStandardMaterial({color:'#2d241e',roughness:.95});

    const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.64,10,14),jacket);
    torso.position.y=1.02;torso.scale.set(1.08,.92,.68);torso.castShadow=true;this.person.add(torso);
    const shirtFront=new THREE.Mesh(new THREE.BoxGeometry(.39,.58,.035),shirt);
    shirtFront.position.set(0,.94,.215);shirtFront.castShadow=true;this.person.add(shirtFront);
    const shoulders=new THREE.Mesh(new THREE.CapsuleGeometry(.24,.42,8,12),jacket);
    shoulders.position.set(0,1.29,0);shoulders.rotation.z=Math.PI/2;shoulders.scale.set(.82,.72,.72);shoulders.castShadow=true;this.person.add(shoulders);
    const pelvis=new THREE.Mesh(new THREE.CapsuleGeometry(.27,.16,8,12),pants);
    pelvis.position.y=.68;pelvis.scale.set(1,.82,.68);pelvis.castShadow=true;this.person.add(pelvis);
    const collar=new THREE.Mesh(new THREE.BoxGeometry(.16,.055,.42),new THREE.MeshStandardMaterial({color:'#d5ebf3',roughness:.75}));
    collar.position.set(0,1.32,.19);collar.rotation.x=.12;collar.castShadow=true;this.person.add(collar);
    const belt=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.09,16),new THREE.MeshStandardMaterial({color:'#3b3028',roughness:.95}));
    belt.position.y=.62;belt.scale.z=.72;belt.castShadow=true;this.person.add(belt);
    const beltBuckle=new THREE.Mesh(new THREE.BoxGeometry(.09,.07,.06),new THREE.MeshStandardMaterial({color:'#b79a55',roughness:.55,metalness:.3}));
    beltBuckle.position.set(0,.62,.34);beltBuckle.castShadow=true;this.person.add(beltBuckle);
    for(const side of [-1,1]){
      const pocket=new THREE.Mesh(new THREE.BoxGeometry(.13,.14,.025),new THREE.MeshStandardMaterial({color:'#214c63',roughness:.82}));
      pocket.position.set(side*.22,1.05,.215);pocket.rotation.z=side*.04;pocket.castShadow=true;this.person.add(pocket);
    }
    const zipper=new THREE.Mesh(new THREE.BoxGeometry(.018,.62,.018),new THREE.MeshStandardMaterial({color:'#9db1b8',roughness:.45,metalness:.25}));
    zipper.position.set(0,.99,.225);zipper.castShadow=false;this.person.add(zipper);

    const neck=new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,.16,10),skin);
    neck.position.y=1.43;neck.castShadow=true;this.person.add(neck);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.23,16,12),skin);
    head.position.y=1.68;head.scale.set(.88,1.05,.9);head.castShadow=true;this.person.add(head);
    for(const side of [-1,1]){
      const ear=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),skin);
      ear.position.set(side*.215,1.68,.02);ear.scale.set(.55,1,.7);ear.castShadow=true;this.person.add(ear);
    }
    const hairCap=new THREE.Mesh(new THREE.SphereGeometry(.235,16,8,0,Math.PI*2,0,Math.PI*.48),hair);
    hairCap.position.set(0,1.76,.015);hairCap.scale.set(.9,1,.92);hairCap.castShadow=true;this.person.add(hairCap);
    const sideburnMaterial=new THREE.MeshStandardMaterial({color:'#2d241e',roughness:.95});
    for(const side of [-1,1]){
      const sideburn=new THREE.Mesh(new THREE.BoxGeometry(.055,.18,.08),sideburnMaterial);
      sideburn.position.set(side*.205,1.65,.02);sideburn.castShadow=true;this.person.add(sideburn);
    }
    for(const side of [-1,1]){
      const eye=new THREE.Mesh(new THREE.SphereGeometry(.025,8,6),new THREE.MeshStandardMaterial({color:'#25313b',roughness:.7}));
      eye.position.set(side*.082,1.70,.205);eye.scale.z=.45;eye.castShadow=false;this.person.add(eye);
      const brow=new THREE.Mesh(new THREE.BoxGeometry(.055,.012,.018),hair);
      brow.position.set(side*.082,1.755,.214);brow.rotation.y=side*.08;brow.castShadow=false;this.person.add(brow);
    }
    const nose=new THREE.Mesh(new THREE.ConeGeometry(.035,.09,6),skin);
    nose.position.set(0,1.67,.21);nose.rotation.x=Math.PI/2;nose.castShadow=true;this.person.add(nose);
    const mouth=new THREE.Mesh(new THREE.BoxGeometry(.075,.012,.018),new THREE.MeshStandardMaterial({color:'#8b554b',roughness:.9}));
    mouth.position.set(0,1.57,.217);mouth.castShadow=false;this.person.add(mouth);

    for(const [limb,side] of [[this.leftArm,-1],[this.rightArm,1]] as const){
      limb.position.set(side*.43,1.18,0);
      const sleeve=new THREE.Mesh(new THREE.CapsuleGeometry(.09,.18,3,6),jacket);
      sleeve.position.y=-.11;sleeve.castShadow=true;limb.add(sleeve);
      const elbow=new THREE.Mesh(new THREE.SphereGeometry(.095,8,6),jacket);
      elbow.position.y=-.36;elbow.castShadow=true;limb.add(elbow);
      const armGroup=side===-1?this.leftForearm:this.rightForearm;
      armGroup.position.y=-.38;
      const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.065,.26,3,7),skin);
      arm.position.y=-.16;arm.castShadow=true;armGroup.add(arm);
      const hand=new THREE.Mesh(new THREE.SphereGeometry(.09,10,7),skin);
      hand.position.y=-.38;hand.scale.set(.82,1.05,.8);hand.castShadow=true;armGroup.add(hand);
      limb.add(armGroup);
      this.person.add(limb);
    }
    for(const [limb,side] of [[this.leftLeg,-1],[this.rightLeg,1]] as const){
      limb.position.set(side*.19,.72,0);
      const thigh=new THREE.Mesh(new THREE.CapsuleGeometry(.135,.34,4,8),pants);
      thigh.position.y=-.16;thigh.castShadow=true;limb.add(thigh);
      const knee=new THREE.Mesh(new THREE.SphereGeometry(.115,10,8),pants);
      knee.position.y=-.42;knee.scale.set(.95,.78,.95);knee.castShadow=true;limb.add(knee);
      const shinGroup=side===-1?this.leftShin:this.rightShin;
      shinGroup.position.y=-.43;
      const shin=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.34,4,8),pants);
      shin.position.y=-.18;shin.castShadow=true;shinGroup.add(shin);
      const shoe=new THREE.Mesh(new THREE.BoxGeometry(.27,.16,.46),shoes);
      shoe.position.set(0,-.38,.12);shoe.castShadow=true;shinGroup.add(shoe);
      const shoeSole=new THREE.Mesh(new THREE.BoxGeometry(.29,.045,.48),sole);
      shoeSole.position.set(0,-.47,.12);shoeSole.castShadow=true;shinGroup.add(shoeSole);
      const heel=new THREE.Mesh(new THREE.BoxGeometry(.26,.07,.12),sole);
      heel.position.set(0,-.43,-.07);heel.castShadow=true;shinGroup.add(heel);
      for(const laceRow of [-.02,.035,.09]){
        const shoeLace=new THREE.Mesh(new THREE.BoxGeometry(.16,.018,.025),lace);
        shoeLace.position.set(0,-.29,.16+laceRow);shoeLace.castShadow=false;shinGroup.add(shoeLace);
      }
      limb.add(shinGroup);
      this.person.add(limb);
    }
  }

  setCity(city:CityData){
    this.city=city;
    this.elevatedRoads=city.roads.filter(road=>road.bridge||(road.layer||0)!==0);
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
    this.carY=spawn.height;
    this.personX=spawn.x-Math.sin(spawn.angle)*2.5;
    this.personZ=spawn.y+Math.cos(spawn.angle)*2.5;this.personAngle=spawn.angle;this.personY=spawn.height;
    this.swimming=false;this.drowning=false;this.breathSeconds=12;
    this.reverseFacing=false;this.previousDown=false;this.previousUp=false;
    this.inCar=true;this.syncVisuals();
  }

  setKey(code:string,pressed:boolean){if(pressed)this.keys.add(code);else this.keys.delete(code);}
  clearKeys(){this.keys.clear();}
  get isInCar(){return this.inCar;}
  get isFirstPerson(){return this.firstPerson;}
  get isSwimming(){return this.swimming;}
  get isDrowning(){return this.drowning;}
  setFirstPerson(value:boolean){this.firstPerson=value;this.syncVisuals();}
  setHeadlights(enabled:boolean){for(const headlight of this.headlights)headlight.intensity=enabled?180:0;}
  teleport(x:number,z:number){
    if(!this.city)return;
    if(this.inCar){this.carX=x;this.carZ=z;this.carY=this.roadHeightAt(x,z);}
    else{this.personX=x;this.personZ=z;this.personY=this.roadHeightAt(x,z);}
    this.syncVisuals();
  }
  get activePosition(){return this.activePositionValue.set(this.inCar?this.carX:this.personX,this.inCar?this.carY:this.personY,this.inCar?this.carZ:this.personZ);}
  get activeHeading(){return this.inCar?this.carAngle:this.personAngle+(this.reverseFacing?Math.PI:0);}

  toggleVehicle():boolean {
    if(!this.city)return false;
    if(this.swimming)return false;
    if(this.inCar){
      if(Math.abs(this.carSpeed)>4)return false;
      this.inCar=false;
      this.personX=this.carX-Math.sin(this.carAngle)*2.5;
      this.personZ=this.carZ+Math.cos(this.carAngle)*2.5;
      this.personAngle=this.carAngle;this.personY=this.carY;
    }else if(Math.hypot(this.personX-this.carX,this.personZ-this.carZ)<6){
      this.inCar=true;
    }else return false;
    this.syncVisuals();return true;
  }

  recoverToRoad(){
    if(!this.city)return;
    const p=nearestRoadPoint(this.city,this.inCar?this.carX:this.personX,this.inCar?this.carZ:this.personZ);
    this.carX=p.x;this.carZ=p.y;this.carAngle=p.angle;this.carSpeed=0;
    this.carY=p.height;
    this.personX=p.x-Math.sin(p.angle)*2.5;this.personZ=p.y+Math.cos(p.angle)*2.5;this.personAngle=p.angle;
    this.personY=p.height;this.swimming=false;this.drowning=false;this.breathSeconds=12;
    this.reverseFacing=false;this.previousDown=false;this.previousUp=false;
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
      this.carY=this.roadHeightAt(this.carX,this.carZ);
      this.personX=this.carX-Math.sin(this.carAngle)*2.5;
      this.personZ=this.carZ+Math.cos(this.carAngle)*2.5;this.personAngle=this.carAngle;
    }else{
      const inWater=this.findWaterAt(this.personX,this.personZ)!==null;
      if(left)this.personAngle-=(inWater?2.1:3.2)*dt;
      if(right)this.personAngle+=(inWater?2.1:3.2)*dt;
      if(down&&!this.previousDown)this.reverseFacing=true;
      if(up&&!this.previousUp)this.reverseFacing=false;
      this.previousDown=down;
      this.previousUp=up;
      const move=(up?1:0)-(down?.6:0);
      const speed=inWater?(sprint?5.8:3.4):(sprint?12:6.5);
      if(move){
        this.walkClock+=dt*speed*.65;
        const x=this.personX+Math.cos(this.personAngle)*move*speed*dt;
        const z=this.personZ+Math.sin(this.personAngle)*move*speed*dt;
        if(!this.collides(x,z,this.personAngle,false)){this.personX=x;this.personZ=z;}
      }
      this.updateSwimming(dt,this.keys.has('Space'));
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

  private findWaterAt(x:number,z:number):WaterData|null {
    if(!this.city)return null;
    for(const water of this.city.water){
      if(water.linear){
        const radius=Math.max(4,(water.width||85)*.44);
        for(let i=1;i<water.points.length;i++){
          const a=water.points[i-1],b=water.points[i],dx=b.x-a.x,dz=b.y-a.y,lenSq=dx*dx+dz*dz;
          const t=lenSq?THREE.MathUtils.clamp(((x-a.x)*dx+(z-a.y)*dz)/lenSq,0,1):0;
          if((x-a.x-dx*t)**2+(z-a.y-dz*t)**2<=radius*radius)return water;
        }
      }else if(water.points.length>=3&&pointInPolygon(x,z,water.points))return water;
    }
    return null;
  }

  private updateSwimming(dt:number,diving:boolean){
    const water=this.findWaterAt(this.personX,this.personZ);
    if(!water){
      this.swimming=false;this.drowning=false;this.breathSeconds=12;
      this.personY=THREE.MathUtils.damp(this.personY,this.roadHeightAt(this.personX,this.personZ),5,dt);
      return;
    }
    this.swimming=true;
    if(diving){
      this.personY=Math.max(-Math.max(1,water.depth||4)+.45,this.personY-2.8*dt);
    }else{
      this.swimClock+=dt;
      this.personY=THREE.MathUtils.damp(this.personY,-1.1+Math.sin(this.swimClock*2.2)*.035,4,dt);
    }
    const headFullySubmerged=this.personY+1.8<.08;
    if(headFullySubmerged){
      this.breathSeconds=Math.max(0,this.breathSeconds-dt);
      if(this.breathSeconds===0){
        this.drowning=true;
        if(diving)this.personY=Math.max(-Math.max(1,water.depth||4)+.45,this.personY-.4*dt);
      }
    }else{
      this.breathSeconds=Math.min(12,this.breathSeconds+dt*2);
      this.drowning=false;
    }
  }

  private roadHeightAt(x:number,z:number):number {
    if(!this.city)return 0;
    let height=0,bestDistance=Infinity;
    for(const road of this.elevatedRoads){
      const elevation=road.bridge?(road.bridgeHeight||5.2):Math.max(0,(road.layer||0)*3);
      if(elevation<=0)continue;
      for(let i=1;i<road.points.length;i++){
        const a=road.points[i-1],b=road.points[i],dx=b.x-a.x,dz=b.y-a.y,lenSq=dx*dx+dz*dz;
        const t=lenSq?THREE.MathUtils.clamp(((x-a.x)*dx+(z-a.y)*dz)/lenSq,0,1):0;
        const distance=(a.x+dx*t-x)**2+(a.y+dz*t-z)**2;
        if(distance<bestDistance&&distance<=(road.width/2+3)**2){bestDistance=distance;height=elevation;}
      }
    }
    return height;
  }

  private syncVisuals(){
    this.car.position.set(this.carX,this.carY,this.carZ);this.car.rotation.y=-this.carAngle;
    this.person.position.set(this.personX,this.personY,this.personZ);
    const visualHeading=this.personAngle+(this.reverseFacing?Math.PI:0);
    this.person.rotation.set(0,Math.PI/2-visualHeading,0);
    this.person.visible=!this.inCar&&!this.firstPerson;
    this.car.visible=true;
    const moving=!this.inCar&&(this.keys.has('KeyW')||this.keys.has('ArrowUp')||this.keys.has('KeyS')||this.keys.has('ArrowDown')||this.keys.has('KeyA')||this.keys.has('ArrowLeft')||this.keys.has('KeyD')||this.keys.has('ArrowRight'));
    const gait=moving?Math.sin(this.walkClock)*.62:0;
    const breathing=Math.sin(performance.now()*0.002)*.018;
    this.leftLeg.rotation.set(gait,0,0);
    this.rightLeg.rotation.set(-gait,0,0);
    this.leftArm.rotation.set(-gait*.72,0,0);
    this.rightArm.rotation.set(gait*.72,0,0);
    this.leftLeg.position.y=.72+breathing*.15;
    this.rightLeg.position.y=.72+breathing*.15;
    this.leftForearm.rotation.x=-Math.max(0,gait)*.38;
    this.rightForearm.rotation.x=-Math.max(0,-gait)*.38;
    this.leftShin.rotation.x=-Math.abs(gait)*.28;
    this.rightShin.rotation.x=-Math.abs(gait)*.28;
    if(this.swimming){
      this.leftArm.rotation.set(-1.15,0,0);this.rightArm.rotation.set(-1.15,0,0);
      this.leftLeg.rotation.set(.55,0,0);this.rightLeg.rotation.set(.55,0,0);
      this.leftForearm.rotation.set(-1.1,0,0);this.rightForearm.rotation.set(-1.1,0,0);
      this.leftShin.rotation.set(.25,0,0);this.rightShin.rotation.set(.25,0,0);
      this.person.rotation.z=-.12;
    }else{
      this.person.rotation.z=0;
    }
  }
}
