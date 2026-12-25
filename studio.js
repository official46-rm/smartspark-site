import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const $=id=>document.getElementById(id),canvas=$('model');
const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,50);cam.position.set(0,5,9);cam.lookAt(0,.7,0);
scene.add(new THREE.HemisphereLight(0xfff1d0,0x1a2b66,2.2));const sun=new THREE.DirectionalLight(0xffd9a0,2);sun.position.set(4,6,5);scene.add(sun);
const table=new THREE.Group();scene.add(table);
const layer=()=>{const g=new THREE.Group();table.add(g);return g};
const base=layer(),main=layer(),place=layer(),life=layer(),spark=layer();
function add(g,geo,color,x,y,z){const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,flatShading:true}));m.position.set(x,y,z);g.add(m);return m}
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cone=(a,h,n)=>new THREE.ConeGeometry(a,h,n),ball=a=>new THREE.IcosahedronGeometry(a,0);
add(base,new THREE.CylinderGeometry(3,2.7,.4,12),0x4f8a4b,0,-.2,0);
const house=(x,z)=>{add(main,box(.9,.6,.8),0xfff0d0,x,.3,z);add(main,cone(.75,.5,4),0xb5432f,x,.85,z).rotation.y=Math.PI/4};
const build={
'ದೇವಸ್ಥಾನ':()=>{add(main,box(1.7,.9,1.2),0xd9b98a,0,.45,0);for(let i=0;i<5;i++)add(main,box(1.5-i*.24,.32,1-i*.15),i%2?0xe4533b:0xf2c46b,0,1.06+i*.32,0);add(main,cone(.15,.45,8),0xffd256,0,2.8,0)},
'ಊರು / ಹಳ್ಳಿ':()=>{house(-.9,0);house(.8,-.5);house(.3,.9)},
'Business / ಅಂಗಡಿ':()=>{add(main,box(2,1.2,1.2),0xfff0d0,0,.6,0);for(let i=0;i<6;i++)add(main,box(.34,.1,.7),i%2?0xffffff:0xe4533b,-.85+i*.34,1.15,.8).rotation.x=.35;add(main,box(1.6,.4,.1),0xf2a900,0,1.55,.5)},
'Event / ಜಾತ್ರೆ':()=>{for(let i=0;i<4;i++)add(main,box(1-i*.15,.35,1-i*.15),i%2?0xf2a900:0xe4533b,0,.55+i*.35,0);add(main,cone(.5,.9,8),0x7a2b4a,0,2.3,0);for(const x of[-.5,.5])add(main,new THREE.TorusGeometry(.3,.1,6,12),0x3a2416,x,.3,.6)},
'ಬೇರೆ':()=>add(main,ball(.9),0x2f5bd0,0,1,0)};
let shown='',sign='',fly=0;
function pop(g){g.scale.setScalar(.01)}
function update(){const t=$('type').value,p=$('place').value.trim(),d=$('details').value.trim();
if(t!==shown){shown=t;main.clear();build[t]();pop(main)}
if(p!==sign){sign=p;place.clear();if(p){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#f2a900';x.fillRect(0,0,512,128);x.fillStyle='#081230';x.font='bold 56px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(p,256,68,480);
const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(2,.5),new THREE.MeshBasicMaterial({map:tex}));m.position.set(0,.55,2.2);place.add(m)}}
const want=Math.min(8,Math.ceil(d.length/8));
while(life.children.length>want*2)life.remove(life.children.at(-1));
while(life.children.length<want*2){const a=life.children.length/2*2.4,x=Math.cos(a)*2.3,z=Math.sin(a)*2.1;add(life,box(.12,.5,.12),0x6b4226,x,.25,z);add(life,ball(.35),0x2f7d4f,x,.75,z)}}
add(spark,ball(.25),0xffd256,0,0,0).material.emissive.set(0xf2a900);spark.visible=false;
$('form').addEventListener('input',update);
$('form').addEventListener('submit',()=>{update();if($('next').textContent.includes('copy'))fly=1});
new ResizeObserver(()=>{const w=canvas.clientWidth,h=canvas.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.zoom=Math.min(1,w/h/1.1);cam.updateProjectionMatrix()}).observe(canvas);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
update();
r.setAnimationLoop(t=>{if(!still)table.rotation.y=Math.sin(t*.0004)*.5;
main.scale.lerp(new THREE.Vector3(1,1,1),still?1:.1);
if(fly){spark.visible=true;spark.position.set(Math.sin(fly*9),1+(fly-1)*4,0);fly+=.02;if(fly>2.2){fly=0;spark.visible=false}}
r.render(scene,cam)});
