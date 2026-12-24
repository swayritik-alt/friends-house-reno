import * as T from 'three'
import {create} from './scene.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'}),cam=new T.PerspectiveCamera(67,1,.35,450)
const vert=`
attribute float occlusion,part;uniform float opened;
varying vec3 P,N;varying vec2 U;varying float A;
void main(){P=position;N=normal;U=uv;A=occlusion;
if(part==1. && opened==0.)P.z-=.65; if(part==1. && opened>0.){float c=cos(.9424778),s=sin(.9424778);mat2 rot=mat2(c,s,-s,c);P.xz=rot*(P.xz-vec2(4.,0.))+vec2(4.,0.);N.xz=rot*N.xz;A=max(A,.87);}
if(part==2. && opened>0.)P.x=51.+P.x*21./72.;
if(part==3.)U.x=U.x*.5;
if(part==4.)U.x=.5+U.x*.5;
gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
`
const frag=`
uniform vec3 base;
uniform sampler2D tex,nor;
uniform samplerCube room;
uniform float level,curtain,work,lamp;
varying vec3 P,N;varying vec2 U;varying float A;
float band(float a,float start,float stop,float w){return smoothstep(start-w,start+w,a)*(1.-smoothstep(stop-w,stop+w,a));}
float sq(float x){return x*x;}
float bell(float x){return exp(-x*x);}
void main(){
vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
vec3 v=normalize(cameraPosition-P);
float x=P.x,y=P.y,z=P.z;
vec3 color=base;
float spec=0.;
vec3 h=abs(n);
vec2 uv=h.y>max(h.z,h.x)?P.xz:h.x>h.z?P.zy:P.xy;
#if KIND==1
uv=uv.yx/42.;
#elif KIND==2
uv=uv/54.;
#elif KIND==3
uv=uv/18.;
#elif KIND==4
uv=U*vec2(5.,6.);
#elif KIND==5
uv=U/17.;
#elif KIND==6
uv=uv/68.;
#elif KIND==7
uv=uv/44.;
#endif
#if KIND>0 && KIND<8
vec3 Tcol=texture2D(tex,uv).rgb;
vec3 nt=texture2D(nor,uv).rgb*2.-1.;
vec3 a=dFdx(P),b=dFdy(P),du=cross(b,n),dv=cross(n,a);
vec2 vu=dFdx(uv),vv=dFdy(uv);
vec3 tx=du*vu.x+dv*vv.x,ty=du*vu.y+dv*vv.y;
float sc=inversesqrt(max(1e-9,max(dot(tx,tx),dot(ty,ty))));
float strength=.31;
#if KIND==1 || KIND==2
color*=Tcol*vec3(1.53,1.96,2.54);
#elif KIND==3 || KIND==4 || KIND==5
color*=clamp((Tcol.g-.66)*1.6+1.,.61,1.35);
strength=.5;
#elif KIND==6
color*=1.+(Tcol.g-.51)*.37;
strength=.1;
#else
color*=1.+(Tcol.g-.56)*.22;strength=.17;
#endif
n=normalize(n+strength*(tx*nt.x+ty*nt.y)*sc);
#endif
#if KIND==8
color=texture2D(tex,vec2(.136,.511)+U*vec2(.261,.226)).rgb;
#elif KIND==9
gl_FragColor=vec4(texture2D(tex,vec2(.521,.413)+U*vec2(.18,.117)).rgb,1.);return;
#elif KIND==13
gl_FragColor=vec4(mix(vec3(.54,.50,.44),vec3(1.,.88,.61),lamp),1.);return;
#elif KIND==10
gl_FragColor=vec4(vec3(1.,.885,.62)*(.5+.5*level)*((z>108.&&x>41.)?min(1.,work):1.),1.);return;
#endif
float amb=(.54+.53*A)*pow(max(A,.03),.85);
float brightness=.68+.17*n.y-.06*n.z-.045*n.x+.16*clamp(y/92.,0.,1.);
float L=0.;
float side= min(x,144.-x);
float wallA=band(z,88.,121.,7.)*(1.-smoothstep(30.,90.,x));
float wallB=band(z,6.,105.,8.)*smoothstep(54.,125.,x);
float up= smoothstep(84.6,87.,y);
L+= (wallA+wallB)*up*(.56*exp(-side/25.)+.52*exp(-side/5.)*bell((y-87.)/6.));
L+=.28*bell((y-92.)/17.);
float pel=curtain*(.65*exp(-abs(95.-y)/18.)*exp(-abs(z-5.)/16.)+.25*exp(-z/52.));
#if KIND==4
pel+=curtain*(.105+.116*sin(P.x*1.11+.4*sin(P.x*.32)+.22*cos(U.y/6.*5.+P.x*.18))+.22*exp(-abs(94.-y)/12.));
#endif
L+=pel;
L+=1.16*bell((x-139.)/6.)*band(z,2.,55.,3.)*smoothstep(29.,31.,y)*exp(-abs(y-30.)/8.);
L+=work*band(x,80.,142.,2.)*(1.25*bell((y-61.)/12.)*bell((z-124.)/10.)+.6*bell((y-29.)/25.)*bell((z-116.)/15.)*max(n.y,0.))*(1.-smoothstep(61.,62.,y));
float shelfWash=.43+1.65*exp(-mod(95.4-y,16.7)/6.);
L+=work*band(x,100.,142.,1.)*band(z,110.,124.,1.)*band(y,62.,95.4,.55)*shelfWash;
vec3 toLamp=vec3(124.7,38.,61.3)-P;
float lampRange=dot(toLamp,toLamp);
float shade=1.-smoothstep(38.,43.,y);
float glow=lamp*shade*smoothstep(94.,118.,x)*185./(60.+lampRange)*(.22+.78*max(0.,dot(n,normalize(toLamp))));
float db=length(max(abs(P.xz-vec2(98.5,28.))-vec2(37.,26.),vec2(0.)));
L+=1.7*exp(-db/6.)*bell(y/4.);
vec3 light=vec3(1.,.971,.92)*brightness*(.42+.58*level)*amb+vec3(1.,.705,.42)*L*(.46+.54*level)*(.23+.77*A)*.63;
light+=vec3(1.,.63,.29)*glow*(.55+.45*A);
vec3 rgb=color*light;
#if KIND==5
float quiltX=abs(sin((U.x+45.)*.698132+.09*sin(77.-U.y)));
float quiltZ=abs(sin((77.-U.y)*.698132+.05*cos(U.x+45.)));
rgb*=.76+.24*smoothstep(.0,.16,min(quiltX,quiltZ));
#endif
float fres=pow(1.-abs(dot(n,v)),3.);
#if KIND==3 || KIND==4 || KIND==5
rgb+=vec3(.15,.128,.103)*fres*amb;
#endif
vec3 reflection=reflect(-v,n);
#if KIND==11
rgb=vec3(.038,.044,.052)+textureCube(room,reflection,2.).rgb*(.12+.24*fres);
#elif KIND==12
rgb=rgb*.025+textureCube(room,reflection,1.).rgb*(.12+.24*fres);
float ridge=pow(abs(sin(x*8.)),10.);
gl_FragColor=vec4(vec3(.205,.168,.133)+vec3(.16,.145,.12)*ridge+.1*rgb,.90-.03*ridge);return;
#elif KIND==6
if(y<.21)rgb+=textureCube(room,reflection,4.).rgb*(.045+.12*fres);
#elif KIND==1 || KIND==2
rgb+=vec3(.067)*pow(max(0.,reflection.y),6.);
#endif
rgb=min(rgb,vec3(.81))+.19*(1.-exp(-max(rgb-.81,vec3(0.))/.19));
gl_FragColor=vec4(rgb,1.);
}`
async function start(){
const loader=new T.TextureLoader(),maps={},ao=Uint8Array.from(atob(files.ao),a=>a.charCodeAt(0))
await Promise.all(Object.keys(files).filter(k=>k!='ao').map(async k=>{let tex=await loader.loadAsync(files[k]);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;maps[k]=tex}))
let un={opened:{value:0},level:{value:1},work:{value:1},lamp:{value:1},curtain:{value:1},room:{value:null}},mats=new Map()
function mat(c){
if(mats.has(c))return mats.get(c)
let [kind,col]=({oak:[1,'#dca674'],woodV:[2,'#dca674'],linen:[3,'#fff6e6'],oliveP:[3,'#8b885d'],curtain:[4,'#f2e4d3'],olive:[5,'#969167'],stone:[6,'#ebddce'],plaster:[7,'#fffaf3'],art:[8,'#ffffff'],screen:[9,'#ffffff'],led:[10,'#fff6e9'],tv:[11,'#222222'],opal:[13,'#fff3d1'],glass:[12,'#ffffff']})[c]||[0,c]
let file=['','oak_veneer_01','oak_veneer_01','rough_linen','rough_linen','rough_linen','white_plaster_02','beige_wall_001'][kind]
let o=new T.ShaderMaterial({defines:{KIND:kind},vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,uniforms:{...un,tex:{value:maps[file+'diff']||maps.picture},nor:{value:maps[file+'nor_gl']},base:{value:new T.Color(col).convertLinearToSRGB()}},transparent:kind===12,depthWrite:kind!==12})
mats.set(c,o);return o}
let model=create(mat),s=new T.Scene(),parts=new Map(),i=0;model.updateMatrixWorld(true)
model.traverse(o=>{if(!o.isMesh)return;let g=o.geometry.applyMatrix4(o.matrixWorld),k=g.attributes.position.count;g.setAttribute('part',new T.Float32BufferAttribute(new Float32Array(k).fill(o.userData.door?1:o.userData.panel?2:o.userData.viewSide===1?4:o.userData.viewSide===-1?3:0),1));g.setAttribute('occlusion',new T.Uint8BufferAttribute(o.userData.glass?new Uint8Array(k).fill(255):ao.subarray(i,i+k),1,true));if(!o.userData.glass)i+=k
if(!parts.has(o.material))parts.set(o.material,[]);parts.get(o.material).push(g)})
if(i!==ao.length)throw Error('Bake mismatch')
for(let [material,gs] of parts){let obj=new T.Mesh(mergeGeometries(gs),material);s.add(obj)}
let target=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),probe=new T.CubeCamera(.1,400,target)
probe.position.set(5,45,64);probe.update(r,s);un.room.value=target.texture
controls(s,un)
}
function controls(scene,u){
const views=[['Overview',32,56,92,119,43,60],['Entry',21,60,123,68,42,48],['Bed',36,53,55,130,39,28],['Window',43,58,10,107,43,110],['Pillows',117,38,26,12,46,59],['Gaming chair',102,47,82,139,42,82],['Workstation',59,53,63,132,45,91],['Wardrobe',110,51,51,11,46,59],['Return',49,55,84,120,48,116],['Side door · 54°',56,93,32,23,15,23],['Passage',101,56,58,31,42,127],['Bedside',96,43,39,128,35,67]]
let pos=cam.position,heading,pitch,down=new Set(),active=0,drag,dirty=true,stick=[0,0],sitting=false
function select(i){
 u.opened.value=+(i===9); active=i;let [name,x,y,z,a,b,d]=views[i];pos.set(x,y,z);heading=Math.atan2(a-x,z-d);pitch=Math.atan2(b-y,Math.hypot(a-x,z-d));sitting=i===4||i===5||i===11||i===10||i===9||i===7;dirty=true;$('#place').textContent=name
 document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('sel',j===i))
}
views.forEach(([name],i)=>{let button=document.createElement('button');button.textContent=name;button.onclick=()=>select(i);$('nav').append(button)})
function resize(){r.setPixelRatio(Math.min(1.7,devicePixelRatio));r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?82:67;cam.updateProjectionMatrix();dirty=true}
window.onresize=resize;resize();select(Math.max(0,Math.min(views.length-1,parseInt(location.hash.slice(1))||0)))
if(location.search.includes('clean')){document.body.classList.add('hide');$('#clean').style.display='none'}
function move(dx,dz){
 if(u.opened.value){u.opened.value=0}if(sitting){pos.set(...(active===4?[52,56,51]:[76,56,75]));sitting=false}
 function ok(x,z){if(z>=114)return x>10&&x<32&&z<174
return x>10&&x<109&&z>=10&&!(x<31&&z>24&&z<94)&&!(x>51&&z<65)&&!(x>68&&z>96)&&!(x>82&&z>60)&&!(u.opened.value&&x<40&&z<44)}
 if(ok(pos.x+dx,pos.z))pos.x+=dx;if(ok(pos.x,pos.z+dz))pos.z+=dz
 $('#place').textContent='Walk';document.querySelectorAll('.sel').forEach(b=>b.classList.remove('sel'));dirty=true
}
window.onkeydown=e=>{let k=e.key.toLowerCase();if(e.target.tagName==='INPUT'&&k.startsWith('arrow'))return;if(+k>0&&+k<=views.length)select(+k-1);if(k==='h')document.body.classList.toggle('hide');down.add(k)}
window.onkeyup=e=>down.delete(e.key.toLowerCase());window.onblur=()=>{down.clear();stick=[0,0]}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
canvas.onpointermove=e=>{if(!drag)return;heading-=(e.clientX-drag[0])*.004;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag[1])*.004,-1.4,1.4);drag=[e.clientX,e.clientY];dirty=true}
canvas.onlostpointercapture=()=>drag=null
canvas.onwheel=e=>{e.preventDefault();cam.fov=T.MathUtils.clamp(cam.fov+e.deltaY*.035,39,90);cam.updateProjectionMatrix();dirty=true}
let pad=$('#pad')
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{if(!pad.hasPointerCapture(e.pointerId))return;let b=pad.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,q=Math.max(28,Math.hypot(x,y));stick=[x/q,-y/q];$('#knob').style.transform='translate('+28*stick[0]+'px,'+(-28*stick[1])+'px)'}
pad.onlostpointercapture=()=>{stick=[0,0];$('#knob').style.transform=''}
for(let k of ['level','curtain','work','lamp'])$('#'+k).oninput=e=>{u[k].value=e.target.value/100;dirty=true}
$('#lights').onclick=()=>$('aside').toggleAttribute('hidden')
$('#clean').onclick=()=>document.body.classList.toggle('hide')
let last=performance.now()
function frame(t){
 let dt=Math.min(.05,(t-last)/1000);last=t
 let key=(a,b)=>+(down.has(a)||down.has(b)),x=key('d','arrowright')-key('a','arrowleft')+stick[0],f=key('w','arrowup')-key('s','arrowdown')+stick[1],speed=dt*38/Math.max(1,Math.hypot(x,f))
 if(x||f)move(speed*(f*Math.sin(heading)+x*Math.cos(heading)),speed*(-f*Math.cos(heading)+x*Math.sin(heading)))
 if(dirty){cam.rotation.set(pitch,-heading,0,'YXZ');r.render(scene,cam);dirty=false}
 requestAnimationFrame(frame)}
frame(last);$('#loading').remove()
}
start().catch(e=>{$('#loading').textContent=e.message;console.error(e)})
