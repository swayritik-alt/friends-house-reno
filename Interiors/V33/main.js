import * as T from 'three'
import {create} from './scene.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'}),cam=new T.PerspectiveCamera(67,1,.35,450)
const vert=`
attribute float occlusion,part;uniform float opened;
varying vec3 P,N;varying vec2 U;varying float A;
void main(){P=position;N=normal;U=uv;A=occlusion;
if(part==1. && opened==0.)P.z-=.65; if(part==1. && opened>0.){float c=cos(.9424778),s=sin(.9424778);mat2 rot=mat2(c,s,-s,c);P.xz=rot*(P.xz-vec2(4.,0.))+vec2(4.,0.);N.xz=rot*N.xz;A=max(A,.87);}
if(part==2. && opened>0.)P.x=51.+P.x*24./75.;
if(part==3.)U.x=U.x*.5;
if(part==4.)U.x=.5+U.x*.5;
gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
`
const frag=`
uniform vec3 base;
uniform sampler2D tex,nor;
uniform samplerCube room;
uniform float cove,level,curtain,work,lamp;
varying vec3 P,N;varying vec2 U;varying float A;
float band(float a,float start,float stop,float w){return smoothstep(start-w,start+w,a)*(1.-smoothstep(stop-w,stop+w,a));}
float beam(vec3 o,vec3 a,float w,vec3 normal){
vec3 d=P-o;
float t=dot(d,normalize(a-o));
float radius=max(1.,t*w);
return smoothstep(2.,10.,t)*exp(-dot(d-t*normalize(a-o),d-t*normalize(a-o))/(radius*radius))*max(0.,dot(normal,normalize(-d)));
}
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
#elif KIND==14
gl_FragColor=vec4(mix(vec3(.34,.30,.26),vec3(1.,.918,.73),min(1.,1.22*(z<8.?curtain:cove))),1.);return;
#elif KIND==13
gl_FragColor=vec4(mix(vec3(.54,.50,.44),vec3(1.,.88,.61),lamp),1.);return;
#elif KIND==10
gl_FragColor=vec4(vec3(1.,.885,.62)*(.5+.5*level)*((z>108.&&x>41.)?min(1.,work):1.),1.);return;
#endif
float amb=(.54+.53*A)*pow(max(A,.03),.85);
float brightness=.68+.17*n.y-.06*n.z-.045*n.x+.16*clamp(y/92.,0.,1.);
float L=0.;
// Downward grazing wash on the walls. Tall cabinets mask the back-wall run.
float wallDist=min(min(abs(x),abs(x-150.)),max(abs(z-123.6),smoothstep(40.,43.,x)*80.));
float wash=exp(-max(0.,99.-y)/23.)*(.92+.08*cos((x+z)*.29));
float grazing=bell(wallDist/(1.7+max(0.,98.-y)*.18))*(1.-abs(n.y));
float perimeter=cove*wash*grazing*smoothstep(-1.,4.,z);
#if KIND==4
perimeter=curtain*exp(-max(0.,99.-y)/22.)*(.8+.17*sin(x*1.11));
#else
perimeter+=curtain*bell(z/1.1)*exp(-max(0.,99.-y)/22.)*(1.-abs(n.y));
#endif
L+=1.16*bell((x-145.)/6.)*band(z,2.,55.,3.)*smoothstep(29.,31.,y)*exp(-abs(y-30.)/8.);
L+=work*band(x,97.,148.,2.)*(1.25*bell((y-61.)/12.)*bell((z-124.)/10.)+.6*bell((y-29.)/25.)*bell((z-116.)/15.)*max(n.y,0.))*(1.-smoothstep(61.,62.,y));
float shelfWash=.43+1.65*exp(-mod(95.4-y,16.7)/6.);
L+=work*band(x,106.,148.,1.)*band(z,110.,124.,1.)*band(y,62.,95.4,.55)*shelfWash;
vec3 toLamp=vec3(130.7,38.,61.3)-P;
float lampRange=dot(toLamp,toLamp);
float shade=1.-smoothstep(38.,43.,y);
float glow=lamp*shade*smoothstep(94.,118.,x)*185./(60.+lampRange)*(.22+.78*max(0.,dot(n,normalize(toLamp))));
float db=length(max(abs(P.xz-vec2(104.5,28.))-vec2(37.,26.),vec2(0.)));
L+=1.7*exp(-db/6.)*bell(y/4.);
vec3 light=vec3(1.,.971,.92)*brightness*(.42+.58*level)*amb+vec3(1.,.705,.42)*L*(.46+.54*level)*(.23+.77*A)*.63;
light+=vec3(1.,.63,.29)*glow*(.55+.45*A);
light*=.72+.24*cove+.04*curtain;
light+=vec3(1.,.845,.68)*cove*(.06+.09*max(0.,n.y))*(.25+.75*A);
light+=vec3(1.,.71,.39)*perimeter*(.51+.58*A);
#if KIND==7
if(y>95.98 && y<96.02 && abs(n.y)>.99){
 float border=min(min(x,150.-x),min(z-5.,123.6-z));
 light=vec3(.845,.817,.78)*(.59+.34*level+.07*cove)*(.91+.09*smoothstep(4.,53.,border));
}else if(y>96. && y<101.7 && abs(n.y)>.2){
 light=vec3(.73,.68,.60)*(.78+.22*cove);
}
#endif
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
let un={cove:{value:.82},opened:{value:0},level:{value:1},work:{value:1},lamp:{value:1},curtain:{value:1},room:{value:null}},mats=new Map()
function mat(c){
if(mats.has(c))return mats.get(c)
let [kind,col]=({diffuser:[14,"#ffffff"],oak:[1,'#dca674'],woodV:[2,'#dca674'],linen:[3,'#fff6e6'],oliveP:[3,'#8b885d'],curtain:[4,'#f2e4d3'],olive:[5,'#969167'],stone:[6,'#ebddce'],plaster:[7,'#fffaf3'],art:[8,'#ffffff'],screen:[9,'#ffffff'],led:[10,'#fff6e9'],tv:[11,'#222222'],opal:[13,'#fff3d1'],glass:[12,'#ffffff']})[c]||[0,c]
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
const views=[['Entrance wall',38,55,15,89,46,116],['Entry',17,58,108,64,42,43],['Bed',36,53,55,136,39,28],['Window',51,57,10,122,43,110],['Pillows',123,38,26,23,48,87],['Gaming chair',108,47,82,145,42,82],['Workstation',53,53,59,138,45,91],['Wardrobe',90,50,13,90,48,118],['Return',99,55,50,121,48,114],['Side door · 54°',56,93,32,23,15,23],['Passage',47,54,18,37,46,122],['Bedside',102,43,39,134,35,67],['Ceiling',14,32,87,105,78,35],['Full ceiling',75,29,62,75,100,61.99],['Bevel',22,40,11,101,74,89],['From bed',126,35,14,46,81,79],['Edge section',12,73,44,0,97,62]]
let pos=cam.position,heading,pitch,down=new Set(),active=0,drag,dirty=true,stick=[0,0],sitting=false
function select(i){
 u.opened.value=+(i===9); active=i;let [name,x,y,z,a,b,d]=views[i];pos.set(x,y,z);heading=Math.atan2(a-x,z-d);pitch=Math.atan2(b-y,Math.hypot(a-x,z-d));cam.fov=i===13?96:cam.aspect<1?82:67;cam.updateProjectionMatrix();sitting=i>=13||i===4||i===5||i===11||i===10||i===9||i===7||i===8;dirty=true;$('#place').textContent=name
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('sel',b.textContent===name))
}
[12,13,14,15,16,0,1,2,3,4,5,6,7,8,9,10,11].forEach(i=>{let button=document.createElement('button');button.textContent=views[i][0];button.onclick=()=>select(i);$('nav').append(button)})
function resize(){r.setPixelRatio(Math.min(1.7,devicePixelRatio));r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=active===13?96:cam.aspect<1?82:67;cam.updateProjectionMatrix();dirty=true}
window.onresize=resize;resize();select(Math.max(0,Math.min(views.length-1,location.hash?parseInt(location.hash.slice(1))||0:12)))
if(location.search.includes('clean')){document.body.classList.add('hide');$('#clean').style.display='none'}
function move(dx,dz){
 if(u.opened.value){u.opened.value=0}if(sitting){pos.set(...(active===4?[52,56,51]:[76,56,75]));sitting=false}
 function ok(x,z){if(z>=114)return x>10&&x<32&&z<174
return x>10&&x<115&&z>=10&&!(x>57&&z<65)&&!(x>32&&z>90)&&!(x>88&&z>60)&&!(u.opened.value&&x<40&&z<44)}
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
for(let k of ['level','curtain','work','lamp','cove'])$('#'+k).oninput=e=>{u[k].value=e.target.value/100;dirty=true}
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
