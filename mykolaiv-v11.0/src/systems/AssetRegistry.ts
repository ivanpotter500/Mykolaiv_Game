import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export type ModelId='courier-lanos'|'police-prius'|'ambulance'|'fire-engine'|'tram-tatra-t3'|'trolleybus-skoda-14tr'|'trolleybus-dnipro-t203'|'minibus-bogdan';
const manifest:Record<ModelId,string>={
 'courier-lanos':'/assets/models/courier-lanos.glb','police-prius':'/assets/models/police-prius.glb','ambulance':'/assets/models/ambulance.glb','fire-engine':'/assets/models/fire-engine.glb',
 'tram-tatra-t3':'/assets/models/tram-tatra-t3.glb','trolleybus-skoda-14tr':'/assets/models/trolleybus-skoda-14tr.glb','trolleybus-dnipro-t203':'/assets/models/trolleybus-dnipro-t203.glb','minibus-bogdan':'/assets/models/minibus-bogdan.glb'
};
export class AssetRegistry {
  private loader=new GLTFLoader();private cache=new Map<ModelId,THREE.Group>();
  async load(id:ModelId):Promise<THREE.Group>{
    const cached=this.cache.get(id);if(cached)return cached.clone(true);
    const gltf=await this.loader.loadAsync(manifest[id]);
    gltf.scene.traverse(o=>{if(o instanceof THREE.Mesh){o.castShadow=true;o.receiveShadow=true;}});
    this.cache.set(id,gltf.scene);return gltf.scene.clone(true);
  }
  async add(id:ModelId,parent:THREE.Object3D,position:THREE.Vector3,scale=1){const model=await this.load(id);model.position.copy(position);model.scale.setScalar(scale);parent.add(model);return model;}
}
