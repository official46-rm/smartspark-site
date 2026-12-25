import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const host=document.getElementById('island'),canvas=host.querySelector('canvas');
const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);cam.position.set(0,6,13);cam.lookAt(0,.6,0);
scene.add(new THREE.HemisphereLight(0xfff1d0,0x1a2b66,1.8));const sun=new THREE.DirectionalLight(0xffd9a0,2.5);sun.position.set(6,8,4);scene.add(sun);
const world=new THREE.Group();scene.add(world);
function add(geo,color,x,y,z){const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,flatShading:true,roughness:.8}));m.position.set(x,y,z);world.add(m);return m}
const cyl=(a,b,h,n)=>new THREE.CylinderGeometry(a,b,h,n),cube=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
// floating island
add(cyl(4,3.6,.5,11),0x4f8a4b,0,-.25,0);add(cyl(3.6,.4,2.6,11),0x8a5a3c,0,-1.8,0);
// rock hill with fort wall
add(cyl(.8,2,2.2,7),0x8d8794,-1.6,1.1,-.8);
for(let i=0;i<14;i++){const a=i/14*Math.PI*2;add(cube(.3,i%2?.3:.45,.2),0xc9a36b,-1.6+Math.cos(a)*.8,2.35,-.8+Math.sin(a)*.8).rotation.y=-a+Math.PI/2}
// temple gopuram
add(cube(1.6,.9,1.2),0xd9b98a,1.4,.45,0);for(let i=0;i<5;i++)add(cube(1.4-i*.22,.35,1-i*.15),i%2?0xe4533b:0xf2c46b,1.4,1.07+i*.35,0);
add(new THREE.ConeGeometry(.16,.5,8),0xffd256,1.4,3,0);add(cube(.4,.6,.1),0x3a2416,1.4,.3,.62);
// trees and houses
for(const [x,z] of [[-.2,2.6],[-2.8,1.3],[3,1.1],[2.6,-1.8],[.2,-2.9],[-1,2.9]]){add(cyl(.08,.12,.6,5),0x6b4226,x,.3,z);add(new THREE.IcosahedronGeometry(.45,0),0x2f7d4f,x,.9,z)}
for(const [x,z] of [[-1.8,1.9],[.7,2.1],[.2,-1.6]]){add(cube(.7,.5,.6),0xfff0d0,x,.25,z);add(new THREE.ConeGeometry(.6,.45,4),0xb5432f,x,.72,z).rotation.y=Math.PI/4}
// gold spark above
const sh=new THREE.Shape();[[57,7],[23,57],[44,57],[37,94],[78,42],[55,42]].forEach(([x,y],i)=>sh[i?'lineTo':'moveTo']((x-50)/60,(50-y)/60));
const bolt=add(new THREE.ExtrudeGeometry(sh,{depth:.2,bevelSize:.04,bevelThickness:.04}),0xffc21a,0,3.9,0);bolt.material.emissive.set(0x805000);
let drag=false,last=0;host.onpointerdown=e=>{drag=true;last=e.clientX};addEventListener('pointerup',()=>drag=false);addEventListener('pointercancel',()=>drag=false);
addEventListener('pointermove',e=>{if(drag){world.rotation.y+=(e.clientX-last)*.01;last=e.clientX}});
new ResizeObserver(()=>{const w=canvas.clientWidth,h=canvas.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.zoom=Math.min(1,w/h);cam.updateProjectionMatrix()}).observe(canvas);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
r.setAnimationLoop(t=>{if(!still){if(!drag)world.rotation.y+=.0025;bolt.rotation.y=t*.0015;world.position.y=Math.sin(t*.001)*.1}r.render(scene,cam)});
