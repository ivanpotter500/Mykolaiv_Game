import * as THREE from 'three';
const palette=['#c9b9a2','#b9b2a5','#d0c8b8','#b6b9b4','#c7b5a5','#aeb6b4','#d4c9b4'];
function seeded(id:string){let n=0;for(let i=0;i<id.length;i++)n=(n*31+id.charCodeAt(i))>>>0;return n;}
function facadeTexture():THREE.CanvasTexture {
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;const ctx=canvas.getContext('2d')!;
  ctx.fillStyle='#b9b2a5';ctx.fillRect(0,0,512,512);
  for(let y=8;y<512;y+=54)for(let x=8;x<512;x+=48){ctx.fillStyle='#293d4d';ctx.fillRect(x,y,31,37);ctx.fillStyle='#a9c5cf';ctx.fillRect(x+3,y+3,25,30);ctx.fillStyle='rgba(255,255,255,.32)';ctx.fillRect(x+5,y+5,5,25);ctx.fillStyle='#786f62';ctx.fillRect(x-2,y+37,35,3);}
  const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,1.5);return t;
}
const facadeMap=facadeTexture();
const baseFacade=new THREE.MeshStandardMaterial({map:facadeMap,roughness:.86});
const roadSurfaces:Record<string,THREE.MeshStandardMaterial>={};
const waterMaterial=new THREE.MeshPhysicalMaterial({color:'#278aa5',roughness:.11,metalness:.035,transparent:true,opacity:.62,depthWrite:false,clearcoat:1,clearcoatRoughness:.06,side:THREE.DoubleSide});
let waterTime=0;
type WaterShaderState={uniforms:Record<string,{value:number}>};
waterMaterial.onBeforeCompile=(shader)=>{
  shader.uniforms.uWaterTime={value:0};
  shader.vertexShader=shader.vertexShader.replace('#include <common>',`#include <common>\nuniform float uWaterTime;\n#ifndef USE_UV\nattribute vec2 uv;\n#endif\nvarying vec2 vWaterUv;`);
  shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>\nfloat normalPhase=uv.y*.45-uWaterTime*1.7+sin(uv.x*6.283+uWaterTime*.35)*.45;\nobjectNormal=normalize(vec3(-cos(normalPhase)*.035,1.0,-cos(uv.x*6.283+uWaterTime*.35)*.09));`);
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\nvWaterUv=uv;\nfloat phase=vWaterUv.y*.45-uWaterTime*1.7+sin(vWaterUv.x*6.283+uWaterTime*.35)*.45;\n  float wave=sin(phase)*.28+sin(vWaterUv.y*.92-uWaterTime*2.2+vWaterUv.x*3.0)*.08;\ntransformed.y+=wave;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>\nuniform float uWaterTime;\nvarying vec2 vWaterUv;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>\nfloat caustic=max(0.0,sin(vWaterUv.x*22.0+vWaterUv.y*.04-uWaterTime)*sin(vWaterUv.y*.06+uWaterTime*.7));\ndiffuseColor.rgb+=vec3(.12,.16,.15)*pow(caustic,4.0);`);
  (waterMaterial.userData as {waterShader?:WaterShaderState}).waterShader=shader;
};
export function updateWaterTime(time:number){waterTime=time;const shader=(waterMaterial.userData as {waterShader?:WaterShaderState}).waterShader;if(shader)shader.uniforms.uWaterTime.value=waterTime;}
export const materials={
  building:baseFacade,roof:new THREE.MeshStandardMaterial({color:'#77736b',roughness:.92}),
  road:new THREE.MeshStandardMaterial({color:'#343a3e',roughness:.96}),
  roadEdgeLine:new THREE.MeshStandardMaterial({color:'#d7d2c7',roughness:.9}),roadMark:new THREE.MeshStandardMaterial({color:'#e6dfc9',roughness:.85}),
  crosswalk:new THREE.MeshStandardMaterial({color:'#f0eadc',roughness:.9}),
  bridge:new THREE.MeshStandardMaterial({color:'#565c60',roughness:.9}),
  bridgeRail:new THREE.MeshStandardMaterial({color:'#454d51',roughness:.62,metalness:.28}),
  sidewalk:new THREE.MeshStandardMaterial({color:'#aaa69c',roughness:1}),
  water:waterMaterial,
  waterBed:new THREE.MeshStandardMaterial({color:'#5b6a54',roughness:.92}),
  riverBank:new THREE.MeshStandardMaterial({color:'#85775c',roughness:.96}),
  grass:new THREE.MeshStandardMaterial({color:'#637c4d',roughness:1}),wood:new THREE.MeshStandardMaterial({color:'#315a39',roughness:1}),
  treeTrunk:new THREE.MeshStandardMaterial({color:'#594332',roughness:1}),treeLeaf:new THREE.MeshStandardMaterial({color:'#3e7044',roughness:1}),
  window:new THREE.MeshPhysicalMaterial({color:'#9ab9c5',roughness:.22,metalness:.15,clearcoat:.9}),
  batchedFacade:new THREE.MeshStandardMaterial({map:facadeMap,roughness:.86,vertexColors:true}),
  roadFor:(surface:string)=>{
    const key=surface==='concrete'?'concrete':surface==='paving_stones'?'paving_stones':'asphalt';
    return roadSurfaces[key]??=(new THREE.MeshStandardMaterial({color:key==='concrete'?'#777875':key==='paving_stones'?'#6f706d':'#343a3e',roughness:.94}));
  },
  facadeColorFor:(kind:string,id:string)=>{
    const color=new THREE.Color(palette[seeded(id)%palette.length]);
    if(kind==='industrial')color.set('#92938d');
    if(kind==='retail'||kind==='commercial')color.set('#c6b8a0');
    return color;
  }
};
