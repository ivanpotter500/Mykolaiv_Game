import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GameRenderer} from './core/Renderer';
import {Environment} from './world/Environment';
import {CityBuilder} from './world/CityBuilder';
import {parseCityMap} from './world/MapLoader';
import {PlayerController} from './systems/PlayerController';
import type {CityData} from './world/types';
import './style.css';

const canvas=document.querySelector<HTMLCanvasElement>('#scene')!;
const status=document.querySelector<HTMLParagraphElement>('#status')!;
const loading=document.querySelector<HTMLElement>('#loading')!;
const hud=document.querySelector<HTMLElement>('#hud')!;
const stats=document.querySelector<HTMLElement>('#stats')!;
const playToggle=document.querySelector<HTMLButtonElement>('#play-toggle')!;
const vehicleToggle=document.querySelector<HTMLButtonElement>('#vehicle-toggle')!;
const gameMessage=document.querySelector<HTMLElement>('#game-message')!;
const renderer=new GameRenderer(canvas);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,16000);camera.position.set(260,260,320);
const controls=new OrbitControls(camera,canvas);controls.target.set(0,0,0);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.48;
new Environment(scene);
const cityBuilder=new CityBuilder();scene.add(cityBuilder.group);
const player=new PlayerController(scene);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(12000,12000),new THREE.MeshStandardMaterial({color:'#71805d',roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.2;ground.receiveShadow=true;scene.add(ground);
// The debug grid is intentionally omitted from the normal city view.
let playing=false;
function showCity(data:CityData){cityBuilder.build(data);player.setCity(data);loading.hidden=true;hud.hidden=false;stats.textContent=`Three.js · ${data.buildings.length} будівель · ${data.roads.length} доріг · ${data.water.length} водойм · ${data.trees.length} дерев · ${data.land.length} зелених ділянок`;controls.target.set(0,0,0);camera.position.set(260,260,320);}
async function readFile(file:File){try{status.textContent='Читаю локальну карту…';const parsed=parseCityMap(JSON.parse(await file.text()));showCity(parsed);}catch(e){status.textContent=`Помилка карти: ${e instanceof Error?e.message:String(e)}`;}}
document.querySelector<HTMLInputElement>('#map-file')!.addEventListener('change',e=>{const file=(e.target as HTMLInputElement).files?.[0];if(file)void readFile(file);});
document.querySelector<HTMLButtonElement>('#demo')!.addEventListener('click',()=>{
  // Тестова сцена підтверджує окремі 3D-системи. Реальні дані завантажуються через mykolaiv-map.json.
  const demo=parseCityMap({meta:{lat:46.975,lon:31.9946},elements:[
    {type:'way',id:1,tags:{highway:'primary',name:'Проспект Центральний'},geometry:[{lat:46.975,lon:31.990},{lat:46.975,lon:31.999}]},
    {type:'way',id:2,tags:{building:'yes','building:levels':'5'},geometry:[{lat:46.9748,lon:31.992},{lat:46.9748,lon:31.993},{lat:46.9753,lon:31.993},{lat:46.9753,lon:31.992},{lat:46.9748,lon:31.992}]},
    {type:'way',id:3,tags:{building:'yes','building:levels':'9'},geometry:[{lat:46.9755,lon:31.995},{lat:46.9755,lon:31.996},{lat:46.9761,lon:31.996},{lat:46.9761,lon:31.995},{lat:46.9755,lon:31.995}]}
  ]});showCity(demo);
});
function updateVehicleButton(){vehicleToggle.textContent=player.isInCar?'Вийти з авто (F)':'Сісти в авто (F)';}
function setPlaying(value:boolean){
  playing=value;controls.enabled=!playing;
  if(!playing)player.clearKeys();
  playToggle.textContent=playing?'Повернутися до огляду':'Почати керування';
  if(playing){const p=player.activePosition;controls.target.copy(p);camera.position.set(p.x-10,p.y+6,p.z-10);}
}
playToggle.addEventListener('click',()=>setPlaying(!playing));
function toggleVehicle(){
  const changed=player.toggleVehicle();
  gameMessage.textContent=changed?'':'Зупини авто або підійди ближче, щоб сісти.';
  updateVehicleButton();
}
vehicleToggle.addEventListener('click',toggleVehicle);
document.querySelector<HTMLButtonElement>('#recover')!.addEventListener('click',()=>player.recoverToRoad());
window.addEventListener('keydown',e=>{
  player.setKey(e.code,true);
  if(playing&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();
  if(playing&&e.code==='KeyF'&&!e.repeat)toggleVehicle();
  if(playing&&e.code==='KeyR')player.recoverToRoad();
  if(playing&&e.code==='Escape')setPlaying(false);
});
window.addEventListener('keyup',e=>player.setKey(e.code,false));
window.addEventListener('blur',()=>player.clearKeys());
document.querySelector<HTMLButtonElement>('#reset-camera')!.addEventListener('click',()=>{camera.position.set(260,260,320);controls.target.set(0,0,0);});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.resize();});
const clock=new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt=Math.min(clock.getDelta(),.05);
  if(playing){
    player.update(dt);
    const p=player.activePosition,heading=player.activeHeading;
    const destination=new THREE.Vector3(p.x-Math.cos(heading)*10,p.y+6,p.z-Math.sin(heading)*10);
    camera.position.lerp(destination,1-Math.exp(-6*dt));
    camera.lookAt(p.x,p.y+1.1,p.z);
  }else controls.update();
  renderer.render(scene,camera);
}
frame();
