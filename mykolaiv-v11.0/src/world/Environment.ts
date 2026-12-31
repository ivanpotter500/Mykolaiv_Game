import * as THREE from 'three';
export class Environment {
  readonly group=new THREE.Group();
  readonly sun=new THREE.DirectionalLight(0xffe6bd,3.2);
  readonly hemi=new THREE.HemisphereLight(0xb9d8ff,0x645747,1.35);
  constructor(scene:THREE.Scene){
    scene.add(this.group,this.hemi,this.sun);this.sun.position.set(-450,700,-300);this.sun.castShadow=true;
    this.sun.shadow.mapSize.set(2048,2048);this.sun.shadow.camera.left=-500;this.sun.shadow.camera.right=500;this.sun.shadow.camera.top=500;this.sun.shadow.camera.bottom=-500;
    const sky=new THREE.Mesh(new THREE.SphereGeometry(12000,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,vertexShader:`varying vec3 vWorld; void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWorld; void main(){float h=normalize(vWorld).y;vec3 horizon=vec3(0.78,0.84,0.91);vec3 zenith=vec3(0.12,0.34,0.62);float f=smoothstep(-0.08,0.78,h);vec3 col=mix(horizon,zenith,f);gl_FragColor=vec4(col,1.0);}`}));
    sky.name='procedural-atmosphere';this.group.add(sky);
    const sunDisc=new THREE.Mesh(new THREE.SphereGeometry(19,24,16),new THREE.MeshBasicMaterial({color:0xfff0c4}));sunDisc.position.copy(this.sun.position).normalize().multiplyScalar(2600);this.group.add(sunDisc);
    scene.background=new THREE.Color('#9abbd8');scene.fog=new THREE.FogExp2('#a9c5d8',0.00022);
  }
}
