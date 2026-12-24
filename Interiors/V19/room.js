import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const $=q=>document.querySelector(q),c=$('canvas'),r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.4,1700),ctl=new OrbitControls(cam,c)
r.setPixelRatio(Math.min(2,devicePixelRatio))
let wall='#ede0cd',oak='#bc8653',ink='#282725',cream='#fff5df',olive='#88855b',led='#ffda91'
function group(){let g=new T.Group;s.add(g);return g}
let N=group(),E=group(),S=group(),W=group(),C=group()
function b(x,y,z,w,h,d,color,g=s,radius=0){
let geo=radius?new RoundedBoxGeometry(w,h,d,3,radius):new T.BoxGeometry(w,h,d)
let m=new T.Mesh(geo,color===led?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.84}));m.position.set(x,y,z);g.add(m);return m}
function glow(x,y,z,p,dist){let l=new T.PointLight(0xffca85,p,dist,1.45);l.position.set(x,y,z);s.add(l)}
s.add(new T.HemisphereLight(0xfff7ed,0xffdfbf,1.76))
let sun=new T.DirectionalLight(0xffefd3,1.06);sun.position.set(50,120,76);s.add(sun)
b(72,-1,61.8,144,2,123.6,'#ac9984')
for(let i=0;i<6;i++)for(let j=0;j<5;j++) b(12+i*24,.01,12.36+j*24.72,23.85,.06,24.57,'#d5c4af')
b(72,97,62,146,2,126,cream,C);b(-1,48,62,2,96,124,wall,W);b(145,48,62,2,96,124,wall,E);b(93,48,124.6,102,96,2,wall,S);b(72,48,-1,144,96,2,wall,N)
for(let i=0;i<48;i++)b(1.5+3*i,48,3.4,3.6,95,4.4,'#efdfc6',N,1.7)
b(72,94,6,144,1,1,led,N)
for(let i=10;i<145;i+=21)glow(i,90,9,24,38)
for(let [x,z,d,g] of [[2,62,106,W],[142,35,54,E]]){
 b(x,85,z,4,1.3,d,cream,g);b(x,85.8,z,2,.4,d,led,g)
 for(let i=z-d/2+8;i<z+d/2;i+=18)glow(x===2?5:139,90,i,48,43)}
b(2,45,64,3,21,37,ink,W,.5);b(3.55,45,64,.12,20,36,'#15191e',W);glow(2,44,64,245,48)
b(103,4,36,69,8,48,oak);b(103,6,36,73,1,50,led)
b(103,11,36,77,9,55,oak,s,1);b(103,18,36,76,9,54,cream,s,3)
b(89,21,36,51,6,56,olive,s,2)
for(let z=10;z<64;z+=4)b(89,24,z,48,.12,.14,'#777650')
for(let x=68;x<114;x+=4)b(x,24,36,.15,.12,52,'#777650')
for(let z of [23,49])b(130,26,z,13,12,24,'#fff6df',s,3).rotation.z=-.4
b(122,27,36,9,11,17,olive,s,3).rotation.z=-.45
for(let x of [68,99,127])glow(x,4,61,38,24)
b(142.5,15,36,3,30,56,oak);b(142,30,36,3,1,56,led);glow(139,32,36,80,34)
b(131,28,93.8,26,2,59.6,oak);b(107,28,114.6,22,2,18,oak)
b(69,47,111.6,54,94,24,oak,S)
for(let x of [55.5,82.5]){b(x,47,99.5,26.8,92,1.2,'#ede4d4',S);b(x+(x<70?-11:11),43,98.7,.6,17,.5,ink,S)}
b(143,57,36,1,26,39,oak,E)
function landscape(x,y,z,w,h,g,color){
let cv=document.createElement('canvas');cv.width=600;cv.height=320;let a=cv.getContext('2d');a.fillStyle=color?'#bad4e9':'#f8e4bd';a.fillRect(0,0,600,320)
for(let j=0;j<7;j++){a.fillStyle='hsl('+(color?200:39+j*5)+',28%,'+(77-j*6)+'%)';a.beginPath();a.moveTo(0,320);for(let i=0;i<=600;i++)a.lineTo(i,120+24*j+25*Math.sin(i*.013+j)+9*Math.sin(i*.05-j));a.lineTo(600,320);a.fill()}
let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));m.rotation.y=-Math.PI/2;m.position.set(x,y,z);g.add(m)}
landscape(142.4,57,36,37,24,E,false)
b(138,42,84,1,16,28,ink);landscape(137.4,42,84,27,15,s,true)
b(138,32,84,1,6,2,ink);b(128,29.4,84,5,.7,16,ink);b(128,29.5,96,3,1,2,ink,s,.5)
b(143,78,94,2,36,58,oak,E)
for(let y of [60,78,95])b(137, y,94,12,1,58,oak,E)
for(let z of [65,84,103,123])b(137,78,z,12,36,.8,ink,E)
b(131,78,113,1,35,19,cream,E);b(137,59,94,10,.6,57,led,E);glow(133,55,87,150,43)
for(let y of [61,79])for(let z of [70,89]){for(let i=0;i<4;i++)b(137,y+5,z+i*2,7,9+i%3,1.9,[olive,cream,oak,ink][i],E);glow(133,y+13,z+4,28,21)}
b(103,18,84,19,4,20,cream,s,2);b(94,29,84,4,23,20,'#e3d6be',s,2);b(103,9,84,2,17,2,ink)
for(let z of [74,94])b(104,24,z,14,2,1.5,cream)
for(let i=0;i<5;i++){let a=i*2*Math.PI/5;b(103+5*Math.cos(a),2,84+5*Math.sin(a),12,1,1,ink).rotation.y=-a;b(103+10*Math.cos(a),1,84+10*Math.sin(a),2,2,2,ink,s,1)}
const views=[
['Orbit room',[ -120,230,10],[72,17,62]],['Overhead',[72,252,62],[72,0,61.8]],['From passage',[24,58,98],[97,39,41]],['From curtains',[46,59,9],[84,41,117]],['Bed and desk',[6,54,63],[144,43,64]],['From pillows',[118,38,35],[0,43,64]],['From chair',[99,48,84],[140,46,85]],['From wardrobe',[54,57,94],[113,37,29]],['From TV corner',[6,59,9],[119,39,102]]]
let inside=false,yaw,pitch,drag
function look(){cam.lookAt(cam.position.clone().add(new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch))));draw()}
function draw(){let p=cam.position;N.visible=inside||p.z>=0;W.visible=inside||p.x>=0;E.visible=inside||p.x<=144;S.visible=inside||p.z<=123.6;C.visible=inside;r.render(s,cam)}
function size(){r.setSize(c.clientWidth,c.clientHeight,false);cam.updateProjectionMatrix();cam.aspect=c.clientWidth/c.clientHeight;cam.updateProjectionMatrix();draw()}
function choose(i){let [name,pos,t]=views[i];inside=i>1;ctl.enabled=!inside;cam.position.set(...pos);cam.fov=inside?74:Math.min(110,Math.max(47,48*c.clientHeight/c.clientWidth));ctl.target.set(...t);cam.updateProjectionMatrix();let v=ctl.target.clone().sub(cam.position).normalize();yaw=Math.atan2(v.x,v.z);pitch=Math.asin(v.y);if(inside)look();else ctl.update();draw();$('footer').textContent=inside?'Drag to look around · Scroll to zoom':'Drag to orbit · Pinch or scroll to zoom';[...$('nav').children].forEach((b,j)=>b.classList.toggle('active',i===j))}
ctl.maxPolarAngle=Math.PI*.49;ctl.minDistance=90;ctl.maxDistance=600;ctl.addEventListener('change',draw)
views.forEach(([n],i)=>{let b=document.createElement('button');b.textContent=n;b.onclick=()=>choose(i);$('nav').append(b)})
c.onpointerdown=e=>{if(inside){drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)}}
c.onpointermove=e=>{if(inside&&drag){yaw+=(e.clientX-drag[0])*.006;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag[1])*.006,-1.48,1.48);drag=[e.clientX,e.clientY];look()}}
c.onlostpointercapture=()=>drag=null
c.onwheel=e=>{if(inside){e.preventDefault();cam.fov=T.MathUtils.clamp(cam.fov+e.deltaY*.04,35,105);size()}}
$('aside img').onclick=()=>{$('dialog img').src=$('aside img').src;$('dialog').showModal()};$('dialog').onclick=()=>$('dialog').close()
window.onresize=size;size();choose(Number(location.hash.slice(1))||0)
