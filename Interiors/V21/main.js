import * as T from 'three'
import {create} from './scene.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'}),cam=new T.PerspectiveCamera(67,1,.35,450)
const vert=`
attribute float occlusion;
varying vec3 P,N;varying vec2 U;varying float A;
void main(){P=position;N=normal;U=uv;A=occlusion;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
`
const frag=`
uniform vec3 base;
uniform sampler2D tex,nor;
uniform samplerCube room;
uniform float level,curtain,work;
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
#elif KIND==10
gl_FragColor=vec4(vec3(1.,.885,.62)*(.5+.5*level),1.);return;
#endif
float amb=(.54+.53*A)*pow(max(A,.03),.85);
float brightness=.68+.17*n.y-.06*n.z-.045*n.x+.16*clamp(y/92.,0.,1.);
float L=0.;
float side= min(x,144.-x);
float wallA=band(z,6.,116.,13.)*(1.-smoothstep(30.,90.,x));
float wallB=band(z,10.,62.,10.)*smoothstep(54.,125.,x);
float up= smoothstep(84.6,87.,y);
L+= (wallA+wallB)*up*(.56*exp(-side/25.)+.52*exp(-side/5.)*bell((y-87.)/6.));
L+=.28*bell((y-92.)/17.);
float pel=curtain*(.65*exp(-abs(95.-y)/18.)*exp(-abs(z-5.)/16.)+.25*exp(-z/52.));
#if KIND==4
pel+=curtain*(.105+.116*sin(P.x*1.11+.4*sin(P.x*.32)+.22*cos(U.y/6.*5.+P.x*.18))+.22*exp(-abs(94.-y)/12.));
#endif
L+=pel;
L+=1.16*bell((x-143.)/5.)*band(z,8.,64.,3.)*smoothstep(29.,31.,y)*exp(-abs(y-30.)/8.);
L+=work*band(z,62.,125.,7.)*(1.37*bell((y-58.)/13.)*bell((x-144.)/10.)+.48*bell((y-28.)/28.)*bell((x-132.)/20.)*max(n.y,0.));
L+=work*band(z,64.,104.,1.)*band(x,130.,144.,2.)*band(y,60.,95.,1.)*(.36+1.65*exp(-mod(95.5-y,17.7)/6.));
float dt=length(max(abs(P.yz-vec2(45.,64.))-vec2(10.5,18.5),vec2(0.)));
L+=1.3*exp(-dt/5.)*bell(x/1.6);
float db=length(max(abs(P.xz-vec2(103.,36.))-vec2(37.,26.),vec2(0.)));
L+=1.7*exp(-db/6.)*bell(y/4.);
vec3 light=vec3(1.,.971,.92)*brightness*(.42+.58*level)*amb+vec3(1.,.705,.42)*L*(.46+.54*level)*(.23+.77*A)*.63;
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
gl_FragColor=vec4(rgb,.32);return;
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
let un={level:{value:1},work:{value:1},curtain:{value:1},room:{value:null}},mats=new Map()
function mat(c){
if(mats.has(c))return mats.get(c)
let [kind,col]=({oak:[1,'#dca674'],woodV:[2,'#dca674'],linen:[3,'#fff6e6'],oliveP:[3,'#8b885d'],curtain:[4,'#f2e4d3'],olive:[5,'#969167'],stone:[6,'#ebddce'],plaster:[7,'#fffaf3'],art:[8,'#ffffff'],screen:[9,'#ffffff'],led:[10,'#fff6e9'],tv:[11,'#222222'],glass:[12,'#ffffff']})[c]||[0,c]
let file=['','oak_veneer_01','oak_veneer_01','rough_linen','rough_linen','rough_linen','white_plaster_02','beige_wall_001'][kind]
let o=new T.ShaderMaterial({defines:{KIND:kind},vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,uniforms:{...un,tex:{value:maps[file+'diff']||maps.picture},nor:{value:maps[file+'nor_gl']},base:{value:new T.Color(col).convertLinearToSRGB()}},transparent:kind===12,depthWrite:kind!==12})
mats.set(c,o);return o}
let model=create(mat),s=new T.Scene(),parts=new Map(),i=0;model.updateMatrixWorld(true)
model.traverse(o=>{if(!o.isMesh)return;let g=o.geometry.applyMatrix4(o.matrixWorld),k=g.attributes.position.count;g.setAttribute('occlusion',new T.Uint8BufferAttribute(o.userData.glass?new Uint8Array(k).fill(255):ao.subarray(i,i+k),1,true));if(!o.userData.glass)i+=k
if(!parts.has(o.material))parts.set(o.material,[]);parts.get(o.material).push(g)})
if(i!==ao.length)throw Error('Bake mismatch')
for(let [material,gs] of parts){let obj=new T.Mesh(mergeGeometries(gs),material);s.add(obj)}
let target=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),probe=new T.CubeCamera(.1,400,target)
probe.position.set(5,45,64);probe.update(r,s);un.room.value=target.texture
controls(s,un)
}
function controls(scene,u){
const views=[['Entry',16,56,89,87,43,36],['Bed & desk',11,53,51,144,44,60],['Window',45,57,10,94,42,116],['Wardrobe',40,55,30,77,42,123],['Pillows',119,40,35,0,44,64],['Gaming chair',100,48,84,140,42,84],['Desk detail',73,54,78,132,42,86],['TV wall',73,55,74,1,43,60]]
let pos=cam.position,heading,pitch,down=new Set(),active=0,drag,dirty=true,stick=[0,0],sitting=false
function select(i){
 active=i;let [name,x,y,z,a,b,d]=views[i];pos.set(x,y,z);heading=Math.atan2(a-x,z-d);pitch=Math.atan2(b-y,Math.hypot(a-x,z-d));sitting=i===4||i===5;dirty=true;$('#place').textContent=name
 document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('sel',j===i))
}
views.forEach(([name],i)=>{let button=document.createElement('button');button.textContent=name;button.onclick=()=>select(i);$('nav').append(button)})
function resize(){r.setPixelRatio(Math.min(1.7,devicePixelRatio));r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=cam.aspect<1?82:67;cam.updateProjectionMatrix();dirty=true}
window.onresize=resize;resize();select(Math.min(7,parseInt(location.hash.slice(1))||0))
if(location.search.includes('clean')){document.body.classList.add('hide');$('#clean').style.display='none'}
function move(dx,dz){
 if(sitting){pos.set(...(active===4?[52,56,51]:[73,56,78]));sitting=false}
 function ok(x,z){return x>8&&x<110&&z>=10&&z<113&&!(x>55&&z<72)&&!(x>33&&z>91)&&!(x>80&&z>69)}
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
for(let k of ['level','curtain','work'])$('#'+k).oninput=e=>{u[k].value=e.target.value/100;dirty=true}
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
