import * as THREE from 'three';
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
    this.applySeason();
    this.setNight(false,scene);
  }

  get timeName(){return this.night?'Ніч':'День';}
  get seasonName(){return seasons[this.seasonIndex].name;}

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
