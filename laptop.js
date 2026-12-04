import * as THREE from 'three';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';
const URL_='https://cdn.builder.io/o/assets%2Fe3415122ceb241e690e81a50e30434e1%2Fc93095facc134a7d92e88a5aae771c92?alt=media&token=d4b2a81f-dab6-4401-840c-83966b3a5da4&apiKey=e3415122ceb241e690e81a50e30434e1';
const box=document.getElementById('laptop'),canvas=box.querySelector('canvas');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(35,16/10,.1,5000);
scene.add(new THREE.HemisphereLight(0xffffff,0x4b2bd1,1.6));
const k=new THREE.DirectionalLight(0xffffff,2.2);k.position.set(3,5,4);scene.add(k);
const rim=new THREE.DirectionalLight(0xa78bfa,2);rim.position.set(-4,2,-3);scene.add(rim);
const pivot=new THREE.Group();scene.add(pivot);
function resize(){const w=box.clientWidth,h=box.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
new FBXLoader().load(URL_,obj=>{
  const b=new THREE.Box3().setFromObject(obj),c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3());
  obj.position.sub(c);
  const m=Math.max(sz.x,sz.y,sz.z);
  pivot.add(obj);
  cam.position.set(0,m*.35,m*2.1);cam.lookAt(0,0,0);cam.far=m*20;cam.updateProjectionMatrix();
  pivot.userData.loaded=true;
},undefined,e=>console.error('FBX load failed',e));
const t0=performance.now();
renderer.setAnimationLoop(()=>{
  const t=(performance.now()-t0)/1000;
  pivot.rotation.y+=((Math.sin(t*.5)*.5+mx*.8)-pivot.rotation.y)*.05;
  pivot.rotation.x+=((my*.3)-pivot.rotation.x)*.05;
  renderer.render(scene,cam);
});
