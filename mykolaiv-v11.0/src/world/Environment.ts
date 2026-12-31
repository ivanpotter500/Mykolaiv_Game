import * as THREE from 'three';
import {MarchingCubes} from 'three/addons/objects/MarchingCubes.js';
import {materials} from './Materials';

const seasons=[
  {name:'Весна',ground:'#75845f',grass:'#718151',wood:'#45684a',leaves:'#64904c'},
  {name:'Літо',ground:'#71805d',grass:'#637c4d',wood:'#315a39',leaves:'#3e7044'},
  {name:'Осінь',ground:'#88744f',grass:'#8d7948',wood:'#65503a',leaves:'#a66b35'},
  {name:'Зима',ground:'#a8b3b4',grass:'#9aa5a0',wood:'#68756f',leaves:'#aab9ae'}
] as const;

export class Environment {
  readonly group=new THREE.Group();
  readonly sun=new THREE.DirectionalLight(0xffe6bd,3.2);
  readonly hemi=new THREE.HemisphereLight(0xb9d8ff,0x645747,1.35);
  private readonly skyMaterial:THREE.ShaderMaterial;
  private readonly sunDisc:THREE.Mesh;
  private readonly moonDisc:THREE.Mesh;
  private seasonIndex=1;
  private night=false;
  private weatherIndex=0;
  private precipitation:THREE.Points|null=null;
  private readonly weatherNames=['Ясно','Дощ','Сніг'];
  private weatherPositions:Float32Array|null=null;
  private readonly clouds:MarchingCubes[]=[];

  constructor(scene:THREE.Scene,private readonly groundMaterial:THREE.MeshStandardMaterial){
    scene.add(this.group,this.hemi,this.sun);
    this.sun.position.set(-450,700,-300);this.sun.castShadow=true;
    this.sun.shadow.mapSize.set(1024,1024);this.sun.shadow.camera.left=-500;this.sun.shadow.camera.right=500;
    this.sun.shadow.camera.top=500;this.sun.shadow.camera.bottom=-500;
    this.skyMaterial=new THREE.ShaderMaterial({
      side:THREE.BackSide,depthWrite:false,uniforms:{uNight:{value:0}},
      vertexShader:`varying vec3 vWorld; void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:`uniform float uNight; varying vec3 vWorld; void main(){float h=normalize(vWorld).y;vec3 dayHorizon=vec3(0.78,0.84,0.91);vec3 dayZenith=vec3(0.12,0.34,0.62);vec3 nightHorizon=vec3(0.035,0.055,0.12);vec3 nightZenith=vec3(0.005,0.012,0.045);float f=smoothstep(-0.08,0.78,h);vec3 day=mix(dayHorizon,dayZenith,f);vec3 night=mix(nightHorizon,nightZenith,f);gl_FragColor=vec4(mix(day,night,uNight),1.0);}`
    });
    const sky=new THREE.Mesh(new THREE.SphereGeometry(12000,32,20),this.skyMaterial);
    sky.name='procedural-atmosphere';this.group.add(sky);
    this.sunDisc=new THREE.Mesh(new THREE.SphereGeometry(19,24,16),new THREE.MeshBasicMaterial({color:0xfff0c4}));
    this.moonDisc=new THREE.Mesh(new THREE.SphereGeometry(13,20,14),new THREE.MeshBasicMaterial({color:0xd9e6ff}));
    this.group.add(this.sunDisc,this.moonDisc);
    scene.background=new THREE.Color('#9abbd8');
    scene.fog=new THREE.FogExp2('#a9c5d8',.00022);
    this.createClouds();
    this.createPrecipitation();
    this.applySeason();
    this.setNight(false,scene);
  }

  get timeName(){return this.night?'Ніч':'День';}
  get seasonName(){return seasons[this.seasonIndex].name;}
  get weatherName(){return this.weatherNames[this.weatherIndex];}
  setSeason(index:number){this.seasonIndex=((index%seasons.length)+seasons.length)%seasons.length;this.applySeason();}
  setWeather(index:number){this.weatherIndex=((index%this.weatherNames.length)+this.weatherNames.length)%this.weatherNames.length;this.applyWeather();}
  setNightMode(night:boolean,scene:THREE.Scene){this.setNight(night,scene);}
  nextWeather(){this.weatherIndex=(this.weatherIndex+1)%this.weatherNames.length;this.applyWeather();}
  update(dt:number,player:THREE.Vector3){
    for(let i=0;i<this.clouds.length;i++){
      const cloud=this.clouds[i];cloud.position.x+=dt*(2.4+i*.12);
      if(cloud.position.x>player.x+1800)cloud.position.x=player.x-1800;
    }
    if(!this.precipitation||this.weatherIndex===0)return;
    this.precipitation.position.set(player.x,0,player.z);
    const positions=this.weatherPositions!;
    for(let i=1;i<positions.length;i+=3){
      positions[i]-=dt*(this.weatherIndex===1?18:5);
      positions[i-1]+=dt*(this.weatherIndex===1?1.5:.25);
      if(positions[i]<0){
        positions[i-1]=(Math.random()-.5)*700;
        positions[i]=Math.random()*220+120;
        positions[i+1]=(Math.random()-.5)*700;
      }
    }
    this.precipitation.geometry.attributes.position.needsUpdate=true;
  }
  private createClouds(){
    const cloudMaterial=new THREE.MeshPhysicalMaterial({color:'#f2f5f8',roughness:.98,metalness:0,clearcoat:.04});
    for(let i=0;i<12;i++){
      const cloud=new MarchingCubes(24,cloudMaterial,false,false,7000);
      cloud.isolation=80;
      const puffs=7+Math.floor(Math.random()*5);
      for(let puff=0;puff<puffs;puff++){
        const x=.18+Math.random()*.64,y=.38+Math.random()*.3,z=.2+Math.random()*.6;
        cloud.addBall(x,y,z,.42+Math.random()*.18,12);
      }
      cloud.update();
      cloud.scale.set(220+Math.random()*220,62+Math.random()*35,125+Math.random()*95);
      cloud.position.set((Math.random()-.5)*3000,510+Math.random()*220,(Math.random()-.5)*3000);
      cloud.rotation.y=(Math.random()-.5)*.2;
      cloud.castShadow=false;cloud.receiveShadow=false;this.clouds.push(cloud);this.group.add(cloud);
    }
  }
  private createPrecipitation(){
    const count=1600;this.weatherPositions=new Float32Array(count*3);
    for(let i=0;i<count;i++){
      this.weatherPositions[i*3]=(Math.random()-.5)*700;
      this.weatherPositions[i*3+1]=Math.random()*260;
      this.weatherPositions[i*3+2]=(Math.random()-.5)*700;
    }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(this.weatherPositions,3));
    const material=new THREE.PointsMaterial({color:'#dbeeff',size:.18,transparent:true,opacity:.78,depthWrite:false,sizeAttenuation:true});
    this.precipitation=new THREE.Points(geometry,material);this.precipitation.visible=false;this.group.add(this.precipitation);
  }
  private applyWeather(){
    if(!this.precipitation)return;
    this.precipitation.visible=this.weatherIndex!==0;
    const points=this.precipitation.material as THREE.PointsMaterial;
    points.color.set(this.weatherIndex===1?'#c9e6ff':'#f2f5f7');
    points.size=this.weatherIndex===1?.28:.55;
    points.opacity=this.weatherIndex===1?.62:.82;
  }

  toggleTime(scene:THREE.Scene){this.setNight(!this.night,scene);}
  nextSeason(){this.seasonIndex=(this.seasonIndex+1)%seasons.length;this.applySeason();}

  private applySeason(){
    const season=seasons[this.seasonIndex];
    this.groundMaterial.color.set(season.ground);
    materials.grass.color.set(season.grass);
    materials.wood.color.set(season.wood);
    materials.treeLeaf.color.set(season.leaves);
  }

  private setNight(night:boolean,scene:THREE.Scene){
    this.night=night;
    this.skyMaterial.uniforms.uNight.value=night?1:0;
    this.sun.intensity=night?.08:3.2;
    this.sun.position.set(night?450:-450,night?-700:700,night?300:-300);
    this.hemi.intensity=night?.28:1.35;
    this.hemi.color.set(night?'#263b68':'#b9d8ff');
    this.hemi.groundColor.set(night?'#121827':'#645747');
    this.sunDisc.visible=!night;this.moonDisc.visible=night;
    const direction=this.sun.position.clone().normalize().multiplyScalar(2600);
    this.sunDisc.position.copy(direction);
    this.moonDisc.position.copy(direction).negate();
    materials.window.emissive.set(night?'#ffbf68':'#000000');
    materials.window.emissiveIntensity=night?.75:0;
    scene.background=new THREE.Color(night?'#10182b':'#9abbd8');
    if(scene.fog instanceof THREE.FogExp2)scene.fog.color.set(night?'#1a2540':'#a9c5d8');
  }
}
