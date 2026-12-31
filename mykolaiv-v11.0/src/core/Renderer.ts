import * as THREE from 'three';
export class GameRenderer {
  readonly renderer:THREE.WebGLRenderer;
  constructor(canvas:HTMLCanvasElement){
    this.renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));this.renderer.setSize(innerWidth,innerHeight,false);
    this.renderer.shadowMap.enabled=true;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1;
  }
  resize(){this.renderer.setSize(innerWidth,innerHeight,false);}
  render(scene:THREE.Scene,camera:THREE.Camera){this.renderer.render(scene,camera);}
}
