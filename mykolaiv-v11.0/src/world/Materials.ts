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
export const materials={
  building:baseFacade,roof:new THREE.MeshStandardMaterial({color:'#77736b',roughness:.92}),
  road:new THREE.MeshStandardMaterial({color:'#343a3e',roughness:.96}),
  roadEdgeLine:new THREE.MeshStandardMaterial({color:'#d7d2c7',roughness:.9}),roadMark:new THREE.MeshStandardMaterial({color:'#e6dfc9',roughness:.85}),
  bridge:new THREE.MeshStandardMaterial({color:'#565c60',roughness:.9}),
  sidewalk:new THREE.MeshStandardMaterial({color:'#aaa69c',roughness:1}),
  water:new THREE.MeshPhysicalMaterial({color:'#267f9e',roughness:.2,metalness:.04,transparent:true,opacity:.94,clearcoat:.8,clearcoatRoughness:.16}),
  grass:new THREE.MeshStandardMaterial({color:'#637c4d',roughness:1}),wood:new THREE.MeshStandardMaterial({color:'#315a39',roughness:1}),
  treeTrunk:new THREE.MeshStandardMaterial({color:'#594332',roughness:1}),treeLeaf:new THREE.MeshStandardMaterial({color:'#3e7044',roughness:1}),
  window:new THREE.MeshPhysicalMaterial({color:'#9ab9c5',roughness:.22,metalness:.15,clearcoat:.9}),
  roadFor:(surface:string)=>new THREE.MeshStandardMaterial({color:surface==='concrete'?'#777875':surface==='paving_stones'?'#6f706d':'#343a3e',roughness:.94}),
  facadeFor:(kind:string,id:string)=>{const m=baseFacade.clone();const color=palette[seeded(id)%palette.length];m.color.set(color);if(kind==='industrial')m.color.set('#92938d');if(kind==='retail'||kind==='commercial')m.color.set('#c6b8a0');return m;}
};
