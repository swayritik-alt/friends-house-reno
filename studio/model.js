import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),scene=new T.Scene(),pantry=new T.Group(),front=new T.Group(),left=new T.Group()
scene.add(front,left,pantry)
const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true}),camera=new T.PerspectiveCamera(42,1,.2,2000),orbit=new OrbitControls(camera,canvas)
r.setPixelRatio(Math.min(devicePixelRatio,2))
const sun=new T.DirectionalLight(0xfff5dd,2.1)
sun.position.set(-55,230,135);scene.add(sun,new T.HemisphereLight(0xfffaf3,0xdedbda,2.15))
const wall=0xe6e2d9,metal=0x495653,wood=0xbc8154
function box(x,z,y,w,d,h,c=wall,g=scene){
 const geo=new T.BoxGeometry(w,h,d),m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c}))
 m.position.set(x+w/2,y+h/2,z+d/2);g.add(m)
 m.add(new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:0x263331,transparent:true,opacity:.19})))
}
box(-4,-4,-6,146,206,5.9,0xc3b8a9)
for(let x=0;x<138;x+=24)for(let z=0;z<198;z+=24)box(x,z,-.1,Math.min(24,138-x),Math.min(24,198-z),.1,0xe0d7c7)
box(138,-4,0,4,206,99)
box(-4,-4,0,4,206,8);box(-4,-4,8,4,206,91,wall,left)
box(0,198,0,6,4,8);box(42,198,0,96,4,8)
box(0,198,8,6,4,91,wall,front);box(42,198,8,96,4,91,wall,front);box(6,198,84,36,4,15,wall,front)
box(42,186,78,96,12,6,0xb5aca0,front)
box(0,-4,0,6,4,99);box(6,-4,92,62,4,7);box(41,-4,0,27,4,34)
box(68,-4,0,27,4,99);box(95,-4,0,24,4,74);box(95,-4,90,24,4,9);box(119,-4,0,19,4,99)
for(let x of [6,40,67])box(x,-3,x===67?34:0,1,3,x===67?58:92,metal)
for(let y of [76,91])box(6,-3,y,62,3,1,metal)
for(let y of [34,56])box(41,-3,y,27,3,1,metal)
box(78,0,0,4,12,99);box(78,40,0,4,4,99);box(78,12,82,4,28,17)
box(78,44,0,60,4,99,0xc6d4ce)
box(82,0,0,56,44,.3,0x9eb5bc)
// Inches. The outside face of the bathroom is at z = 48.
const depth=30, height=24, thickness=1, stone=0xc1bcb2
box(78,48,0,1,depth-.5,height-thickness,0x989690,pantry)
box(107.5,48,0,1,depth-.5,height-thickness,0x989690,pantry)
for(const x of [78,108]) box(x,48,height-thickness,30,depth,thickness,stone,pantry)
const roof=new T.Group(),bands=new T.Group(),panel=new T.Group()
scene.add(roof);roof.add(bands,panel)
box(-4,-4,99,146,206,2,0xf8f7f2,roof)
for (const x of [0,124]){
 box(x,52,96,14,130,3,0xe9e4da,bands)
 box(x+6,57,95.91,2,120,.09,0xffe3a1,bands)
}
box(39,68,96,60,98,3,0xe6ded1,panel)
for(const x of [43,93])box(x,72,95.91,2,90,.09,0xffe3a1,panel)
let mode=5
function render(){r.render(scene,camera)}
function view(i){
 mode=i;document.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('active',k===i))
 $('svg').style.display=i===3?'block':'none';canvas.hidden=i===3
 $('footer').textContent=i===3?'':i===0?'Drag to orbit · Scroll or pinch to zoom':'Drag to look around · Select Cutaway to reset'
 $('#roof').disabled=$('#walls').disabled=i!==0
 front.visible=true
 left.visible=i!==0||$('#walls').checked
 roof.visible=i!==0||$('#roof').checked
 bands.visible=$('#design').value==='bands'
 panel.visible=$('#design').value==='panel'
 orbit.enablePan=i===0;orbit.enableZoom=i===0
 camera.fov=i===0?42:Math.min(110,Math.max(68,2*Math.atan(.75/camera.aspect)*180/Math.PI))
 if(i===0){orbit.target.set(69,38,80);camera.position.set(-118,320,385).sub(orbit.target).multiplyScalar(Math.max(1,.85/camera.aspect)).add(orbit.target)}
 else if(i===5){camera.position.set(55,54,34);orbit.target.set(55.09,54.36,35)}
 else if(i===4){camera.position.set(96,51,132);orbit.target.set(96.15,50.67,131)}
 else if(i===1){camera.position.set(25,62,190);orbit.target.set(25.24,61.9,189)}
 else {camera.position.set(70,60,56);orbit.target.set(70,60.03,57)}
 camera.updateProjectionMatrix();orbit.update();render()
}
orbit.addEventListener('change',render)
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>view(i))
$('#pan').onchange=e=>{pantry.visible=e.target.checked;$('#counter').style.display=pantry.visible?'':'none';render()}

 for(const item of ['#walls','#roof','#design'])$(item).onchange=()=>view(mode)
new ResizeObserver(([entry])=>{let {width,height}=entry.contentRect;r.setSize(width,height,false);camera.aspect=width/height;view(mode)}).observe($('section'))
