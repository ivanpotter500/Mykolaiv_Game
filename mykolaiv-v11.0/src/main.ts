import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GameRenderer} from './core/Renderer';
import {Environment} from './world/Environment';
import {CityBuilder,createTerrainGeometry} from './world/CityBuilder';
import {TrafficSystem} from './systems/TrafficSystem';
import {parseCityMap} from './world/MapLoader';
import {PlayerController} from './systems/PlayerController';
import {StreetLightingSystem} from './systems/StreetLightingSystem';
import type {CityData} from './world/types';
import {updateWaterTime} from './world/Materials';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './style.css';

const canvas=document.querySelector<HTMLCanvasElement>('#scene')!;
const status=document.querySelector<HTMLParagraphElement>('#status')!;
const loading=document.querySelector<HTMLElement>('#loading')!;
const hud=document.querySelector<HTMLElement>('#hud')!;
const stats=document.querySelector<HTMLElement>('#stats')!;
const fpsStat=document.querySelector<HTMLElement>('#fps-stat')!;
const playToggle=document.querySelector<HTMLButtonElement>('#play-toggle')!;
const vehicleToggle=document.querySelector<HTMLButtonElement>('#vehicle-toggle')!;
const timeToggle=document.querySelector<HTMLButtonElement>('#time-toggle')!;
const seasonToggle=document.querySelector<HTMLButtonElement>('#season-toggle')!;
const gameMessage=document.querySelector<HTMLElement>('#game-message')!;
const weatherToggle=document.querySelector<HTMLButtonElement>('#weather-toggle')!;
const menu=document.querySelector<HTMLElement>('#game-menu')!;
const mapPanel=document.querySelector<HTMLElement>('#game-map')!;
const osmMapElement=document.querySelector<HTMLElement>('#osm-map')!;
const renderer=new GameRenderer(canvas);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,16000);camera.position.set(260,260,320);
const controls=new OrbitControls(camera,canvas);controls.target.set(0,0,0);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.48;
const groundMaterial=new THREE.MeshStandardMaterial({color:'#71805d',roughness:1});
const environment=new Environment(scene,groundMaterial);
const cityBuilder=new CityBuilder();scene.add(cityBuilder.group);
const player=new PlayerController(scene);
const traffic=new TrafficSystem(scene);
const streetLights=new StreetLightingSystem(scene);
const ground=new THREE.Mesh<THREE.BufferGeometry>(new THREE.PlaneGeometry(12000,12000),groundMaterial);ground.rotation.x=-Math.PI/2;ground.position.y=-.2;ground.receiveShadow=true;scene.add(ground);
// The debug grid is intentionally omitted from the normal city view.
let playing=false;
let waterStatus:'dry'|'swimming'|'drowning'='dry';
let currentCity:CityData|null=null;
let ambientContext:AudioContext|null=null;
let ambientGain:GainNode|null=null;
let leafletMap:L.Map|null=null;
let playerMarker:L.Marker|null=null;
let mapOverlays:L.LayerGroup|null=null;
let mapCameraPosition:THREE.Vector3|null=null;
let mapCameraTarget:THREE.Vector3|null=null;
let baselineCity:CityData|null=null;
let baselineCityPromise:Promise<CityData>|null=null;
function startAmbient(){
  if(ambientContext)return;
  ambientContext=new AudioContext();
  ambientGain=ambientContext.createGain();ambientGain.gain.value=.025;ambientGain.connect(ambientContext.destination);
  const buffer=ambientContext.createBuffer(1,ambientContext.sampleRate*2,ambientContext.sampleRate);
  const data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.18;
  const source=ambientContext.createBufferSource();source.buffer=buffer;source.loop=true;
  const filter=ambientContext.createBiquadFilter();filter.type='lowpass';filter.frequency.value=900;
  source.connect(filter);filter.connect(ambientGain);source.start();
}
function showCity(data:CityData){
  currentCity=data;
  cityBuilder.build(data);
  ground.geometry.dispose();
  if(data.water.length){
    ground.geometry=createTerrainGeometry(data.water);
    ground.rotation.x=0;ground.position.y=0;
  }else{
    ground.geometry=new THREE.PlaneGeometry(12000,12000);
    ground.rotation.x=-Math.PI/2;ground.position.y=-.2;
  }
  player.setCity(data);traffic.setCity(data);streetLights.setCity(data);loading.hidden=true;hud.hidden=false;
  stats.textContent=`${data.buildings.length} будівель · ${data.roads.length} доріг · ${traffic.vehicleCount} авто · ${traffic.pedestrianCount} людей`;
  controls.target.set(0,0,0);camera.position.set(260,260,320);
}
async function readFile(file:File){try{status.textContent='Читаю локальну карту…';const parsed=parseCityMap(JSON.parse(await file.text()));showCity(parsed);}catch(e){status.textContent=`Помилка карти: ${e instanceof Error?e.message:String(e)}`;}}
document.querySelector<HTMLInputElement>('#map-file')!.addEventListener('change',e=>{const file=(e.target as HTMLInputElement).files?.[0];if(file)void readFile(file);});
function createDemoCity(){
  return parseCityMap({meta:{lat:46.975,lon:31.9946},elements:[
    {type:'way',id:1,tags:{highway:'primary',name:'Проспект Центральний'},geometry:[{lat:46.975,lon:31.990},{lat:46.975,lon:31.999}]},
    {type:'way',id:2,tags:{building:'yes','building:levels':'5'},geometry:[{lat:46.9748,lon:31.992},{lat:46.9748,lon:31.993},{lat:46.9753,lon:31.993},{lat:46.9753,lon:31.992},{lat:46.9748,lon:31.992}]},
    {type:'way',id:3,tags:{building:'yes','building:levels':'9'},geometry:[{lat:46.9755,lon:31.995},{lat:46.9755,lon:31.996},{lat:46.9761,lon:31.996},{lat:46.9761,lon:31.995},{lat:46.9755,lon:31.995}]}
  ]});
}
document.querySelector<HTMLButtonElement>('#demo')!.addEventListener('click',()=>showCity(createDemoCity()));
function updateVehicleButton(){vehicleToggle.textContent=player.isInCar?'Вийти з авто (F)':'Сісти в авто (F)';}
function setPlaying(value:boolean){
  playing=value;controls.enabled=!playing;
  if(playing)startAmbient();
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
timeToggle.addEventListener('click',()=>{environment.toggleTime(scene);timeToggle.textContent=`Час: ${environment.timeName}`;player.setHeadlights(environment.timeName==='Ніч');});
seasonToggle.addEventListener('click',()=>{environment.nextSeason();seasonToggle.textContent=`Пора року: ${environment.seasonName}`;});
weatherToggle.addEventListener('click',()=>{environment.nextWeather();weatherToggle.textContent=`Погода: ${environment.weatherName}`;startAmbient();if(ambientGain&&ambientContext)ambientGain.gain.setTargetAtTime(environment.weatherName==='Ясно'?.025:.055,ambientContext.currentTime,.2);});
document.querySelector<HTMLButtonElement>('#menu-toggle')!.addEventListener('click',()=>toggleMenu());
document.querySelector<HTMLButtonElement>('#close-menu')!.addEventListener('click',()=>toggleMenu(false));
document.querySelector<HTMLButtonElement>('#save-game')!.addEventListener('click',()=>{
  if(!currentCity){gameMessage.textContent='Спочатку завантаж світу.';return;}
  const save={city:currentCity,position:{x:player.activePosition.x,z:player.activePosition.z},inCar:player.isInCar,season:environment.seasonName,weather:environment.weatherName};
  try{localStorage.setItem('mykolaiv-world-v11',JSON.stringify(save));gameMessage.textContent='Світ збережено.';}catch{gameMessage.textContent='Не вдалося зберегти у браузері.';}
});
document.querySelector<HTMLButtonElement>('#load-game')!.addEventListener('click',()=>{
  const raw=localStorage.getItem('mykolaiv-world-v11');if(!raw){gameMessage.textContent='Збереження не знайдено.';return;}
  try{
    const save=JSON.parse(raw) as {city:CityData;position:{x:number;z:number}};
    showCity(save.city);player.teleport(save.position.x,save.position.z);toggleMenu(false);gameMessage.textContent='Світ завантажено.';
  }catch{gameMessage.textContent='Пошкоджене збереження.';}
});
async function loadBaselineCity():Promise<CityData>{
  if(baselineCity)return baselineCity;
  if(!baselineCityPromise){
    baselineCityPromise=(async()=>{
      try{
        const response=await fetch('./mykolaiv-map.json',{cache:'no-store'});
        if(!response.ok)throw new Error(`HTTP ${response.status}`);
        baselineCity=parseCityMap(await response.json());
        return baselineCity;
      }catch{
        baselineCity=createDemoCity();
        return baselineCity;
      }
    })();
  }
  return baselineCityPromise;
}
document.querySelector<HTMLButtonElement>('#new-world')!.addEventListener('click',async()=>{
  if(!confirm('Скинути світ до базової мапи Миколаєва та початкової точки гравця?'))return;
  const base=await loadBaselineCity();
  setPlaying(false);
  showCity(base);
  player.setFirstPerson(false);
  player.setHeadlights(false);
  player.clearKeys();
  environment.setNightMode(false,scene);
  environment.setSeason(1);
  environment.setWeather(0);
  timeToggle.textContent='Час: День';
  seasonToggle.textContent='Пора року: Літо';
  weatherToggle.textContent='Погода: Ясно';
  controls.enabled=true;
  controls.target.set(0,0,0);
  camera.position.set(260,260,320);
  waterStatus='dry';
  toggleMenu(false);
  gameMessage.textContent='Світу Миколаєва повернуто початковий стан.';
});

function toggleMenu(force?:boolean){
  const open=force??menu.hidden;
  menu.hidden=!open;
  if(open){setPlaying(false);mapPanel.hidden=true;}
}

function toggleMap(force?:boolean){
  const open=force??mapPanel.hidden;
  if(open){
    mapCameraPosition=camera.position.clone();
    mapCameraTarget=controls.target.clone();
    setPlaying(false);
  }
  mapPanel.hidden=!open;
  if(open){controls.enabled=false;requestAnimationFrame(drawMap);}
  else if(mapCameraPosition&&mapCameraTarget){
    controls.enabled=true;
    camera.position.copy(mapCameraPosition);
    controls.target.copy(mapCameraTarget);
  }
}
document.querySelector<HTMLButtonElement>('#close-map')!.addEventListener('click',()=>toggleMap(false));

let mapBounds:{minX:number;minY:number;maxX:number;maxY:number}|null=null;
function drawMap(){
  if(!currentCity)return;
  const origin=currentCity.origin;
  const sx=111320*Math.cos(origin.lat*Math.PI/180),sy=110540;
  const worldToLatLng=(x:number,z:number):L.LatLng=>L.latLng(origin.lat-z/sy,origin.lon+x/sx);
  const latLngToWorld=(lat:number,lng:number):[number,number]=>[(lng-origin.lon)*sx,-(lat-origin.lat)*sy];
  if(!leafletMap){
    leafletMap=L.map(osmMapElement,{zoomControl:true,attributionControl:true,renderer:L.canvas({padding:.5})}).setView([origin.lat,origin.lon],13);
    leafletMap.attributionControl.addAttribution('&copy; OpenStreetMap contributors · офлайн-дані');
    mapOverlays=L.layerGroup().addTo(leafletMap);
  }else leafletMap.invalidateSize();
  mapOverlays?.clearLayers();
  leafletMap.invalidateSize();
  const p=player.activePosition,latLng=worldToLatLng(p.x,p.z);
  if(playerMarker)playerMarker.remove();
  playerMarker=L.marker(latLng,{title:'Поточна позиція гравця'}).addTo(leafletMap).bindTooltip('Ви тут',{permanent:true,direction:'top'}).openTooltip();
  const cityBounds=L.latLngBounds([latLng]);
  for(const area of currentCity.land){
    if(area.points.length<3)continue;
    const points=area.points.map(point=>worldToLatLng(point.x,point.y));cityBounds.extend(L.latLngBounds(points));
    L.polygon(points,{color:'#8da57b',weight:.5,fillColor:area.kind==='wood'?'#668558':'#a8c38d',fillOpacity:.8}).addTo(mapOverlays!);
  }
  for(const water of currentCity.water){
    if(water.points.length<2)continue;
    const points=water.points.map(point=>worldToLatLng(point.x,point.y));cityBounds.extend(L.latLngBounds(points));
    if(water.linear)L.polyline(points,{color:'#58a8c1',weight:Math.max(6,Math.min(30,water.width*.12)),opacity:.9}).addTo(mapOverlays!);
    else L.polygon(points,{color:'#458fa7',weight:1,fillColor:'#68b8cf',fillOpacity:.85}).addTo(mapOverlays!);
  }
  for(const building of currentCity.buildings){
    if(building.points.length<3)continue;
    const points=building.points.map(point=>worldToLatLng(point.x,point.y));cityBounds.extend(L.latLngBounds(points));
    L.polygon(points,{color:'#ad9e8c',weight:.35,fillColor:'#d6c8b4',fillOpacity:.92}).addTo(mapOverlays!);
  }
  for(const road of currentCity.roads){
    if(road.points.length<2)continue;
    const roadLatLng=road.points.map(point=>worldToLatLng(point.x,point.y));
    cityBounds.extend(L.latLngBounds(roadLatLng));
    const line=L.polyline(roadLatLng,{
      color:road.highway==='footway'||road.highway==='path'?'#cdbf91':'#777',
      weight:Math.max(1.5,Math.min(7,road.width*.45)),
      opacity:.95
    }).addTo(mapOverlays!);
    if(road.name&&road.points.length>1&&['primary','secondary','tertiary'].includes(road.highway)){
      const mid=road.points[Math.floor(road.points.length/2)];
      const label=document.createElement('span');label.textContent=road.name;
      L.marker(worldToLatLng(mid.x,mid.y),{interactive:false,keyboard:false,icon:L.divIcon({className:'street-label',html:label,iconSize:[Math.max(50,road.name.length*7),18]})}).addTo(mapOverlays!);
    }
  }
  for(const poi of currentCity.pointsOfInterest){
    const poiLatLng=worldToLatLng(poi.point.x,poi.point.y);
    cityBounds.extend(poiLatLng);
    const popup=document.createElement('span');popup.textContent=poi.name;
    L.circleMarker(poiLatLng,{radius:5,color:'#fff',weight:1,fillColor:'#dc493b',fillOpacity:1}).addTo(mapOverlays!).bindPopup(popup);
  }
  if(cityBounds.isValid())leafletMap.fitBounds(cityBounds,{padding:[24,24],maxZoom:16,animate:false});
  leafletMap.off('click');
  leafletMap.on('click',(event:L.LeafletMouseEvent)=>{
    const [worldX,worldZ]=latLngToWorld(event.latlng.lat,event.latlng.lng);
    if(confirm('Перемістити гравця у вибрану точку на мапі?')){
      player.teleport(worldX,worldZ);
      toggleMap(false);
      gameMessage.textContent='Гравця переміщено.';
    }
  });
}
window.addEventListener('keydown',e=>{
  player.setKey(e.code,true);
  if(playing&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();
  if(playing&&e.code==='KeyF'&&!e.repeat)toggleVehicle();
  if(playing&&e.code==='KeyR')player.recoverToRoad();
  if(e.code==='KeyV'&&!e.repeat){player.setFirstPerson(!player.isFirstPerson);gameMessage.textContent=player.isFirstPerson?'Вид від першої особи':'Вид від третьої особи';}
  if(e.code==='KeyM'&&!e.repeat)toggleMap();
  if(e.code==='Escape'&&!e.repeat){if(!mapPanel.hidden)toggleMap(false);else if(!menu.hidden)toggleMenu(false);else toggleMenu(true);}
  if(playing&&e.code==='Escape')setPlaying(false);
});
window.addEventListener('keyup',e=>player.setKey(e.code,false));
window.addEventListener('blur',()=>player.clearKeys());
document.querySelector<HTMLButtonElement>('#reset-camera')!.addEventListener('click',()=>{camera.position.set(260,260,320);controls.target.set(0,0,0);});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.resize();});
const clock=new THREE.Clock();
let frameCount=0,fpsWindowStart=performance.now();
function frame(){
  requestAnimationFrame(frame);
  const dt=Math.min(clock.getDelta(),.05);
  traffic.update(dt);
  cityBuilder.updateTrafficLights(performance.now()/1000);
  cityBuilder.updateRiverFlow(performance.now()/1000);
  updateWaterTime(performance.now()/1000);
  environment.update(dt,player.activePosition);
  streetLights.update(player.activePosition,environment.timeName==='Ніч',dt);
  if(playing){
    player.update(dt);
    const nextWaterStatus=player.isDrowning?'drowning':player.isSwimming?'swimming':'dry';
    if(nextWaterStatus!==waterStatus){
      if(nextWaterStatus==='swimming')gameMessage.textContent='Плаваєш · WASD — рух · Space — пірнути, 12 с кисню';
      else if(nextWaterStatus==='drowning')gameMessage.textContent='Тонеш! Відпусти Space, щоб спливти.';
      else if(waterStatus!=='dry')gameMessage.textContent='';
      waterStatus=nextWaterStatus;
    }
    const p=player.activePosition,heading=player.activeHeading;
    if(player.isFirstPerson){
      const eye=new THREE.Vector3(p.x+Math.cos(heading)*(player.isInCar?1.1:.05),p.y+(player.isInCar?1.55:1.6),p.z+Math.sin(heading)*(player.isInCar?1.1:.05));
      camera.position.lerp(eye,1-Math.exp(-14*dt));
      camera.lookAt(p.x+Math.cos(heading)*30,p.y+(player.isInCar?1.35:1.45),p.z+Math.sin(heading)*30);
    }else{
      const distance=player.isInCar?10:6;
      const destination=new THREE.Vector3(p.x-Math.cos(heading)*distance,p.y+(player.isInCar?6:3.6),p.z-Math.sin(heading)*distance);
      camera.position.lerp(destination,1-Math.exp(-6*dt));
      camera.lookAt(p.x,p.y+(player.isInCar?1.1:1.3),p.z);
    }
  }else controls.update();
  renderer.render(scene,camera);
  frameCount++;
  const now=performance.now(),elapsed=now-fpsWindowStart;
  if(elapsed>=500){
    const fps=Math.round(frameCount*1000/elapsed),drawCalls=renderer.renderer.info.render.calls;
    fpsStat.textContent=`${fps} FPS · ${drawCalls.toLocaleString()} draw calls`;
    fpsStat.classList.toggle('fps-low',fps<30);
    fpsStat.classList.toggle('fps-good',fps>=50);
    frameCount=0;fpsWindowStart=now;
  }
}
frame();
