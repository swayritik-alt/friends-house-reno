import * as T from 'three'
const {sin,cos,PI,abs,pow,sqrt,min,max,ceil}=Math,V=T.Vector3
export function create(mat){
const s=new T.Scene()
let seed=14;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const oak='oak',ink='#242320',iv='#eee7d9',linen='linen',led='led',cream='#e6dbca',br='#73604a'
function m(g,c,x=0,y=0,z=0){let a=new T.Mesh(g,mat(c));a.userData.glass=c==='glass';a.position.set(x,y,z);s.add(a);return a}
function edit(g,fn){let a=g.attributes.position;for(let i=0;i<a.count;i++){let u=g.attributes.uv;a.setXYZ(i,...fn(a.getX(i),a.getY(i),a.getZ(i),u.getX(i),u.getY(i)))}a.needsUpdate=true;g.computeVertexNormals();return g}
function b(x,y,z,w,h,d,c,r=0,step=2){
let dims=[w,h,d],g=new T.BoxGeometry(w,h,d,...dims.map(t=>ceil(t/step)+(r?4:0)))
if(r){r=min(r,w/2,h/2,d/2);edit(g,(a,k,l)=>{let q=new V(a,k,l),cl=q.clone().clamp(new V(-w/2+r,-h/2+r,-d/2+r),new V(w/2-r,h/2-r,d/2-r));return cl.add(q.sub(cl).normalize().multiplyScalar(r)).toArray()})}
return m(g,c,x,y,z)}
function ball(x,y,z,w,h,d,c){let o=m(new T.SphereGeometry(1,24,16),c,x,y,z);o.scale.set(w,h,d);return o}
function cyl(x,y,z,a,h,c,r=a){return m(new T.CylinderGeometry(a,r,h,28),c,x,y,z)}
function rod(a,k,r,c){let p=new V(...a),q=new V(...k),d=q.clone().sub(p),o=cyl(...p.lerp(q,.5).toArray(),r,d.length(),c);o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return o}
function cord(list,r,c){return m(new T.TubeGeometry(new T.CatmullRomCurve3(list.map(p=>new V(...p))),40,r,7,false),c)}
function plane(x,y,z,w,h,c,rot){let o=m(new T.PlaneGeometry(w,h,20,16),c,x,y,z);o.rotation.y=rot;return o}
// Shell and skirtings
b(75,-.68,62,152,1,126,br)
for(let i=0;i<6;i++)for(let j=0;j<6;j++)b(12+24*i,-.28,12+24*j,23.95,.56,23.95,'stone',.06,1)
// Single plane at 96 inches. Slab at 102. Perimeter channel outside the panel.
b(75,103,62,152,2,126,'plaster')
function outline(w,d,r){
 let pts=[]
 for(let i=0;i<4;i++){
 let a=i*PI/2
 for(let j=0;j<=24;j++){
 let t=a+j*PI/48
 pts.push([75+(i===0||i===3?1:-1)*(w-r)+r*cos(t),64.3+(i<2?1:-1)*(d-r)+r*sin(t)])}}
 return pts}

function strip(A,y,B,h,mat){
 let points=[],idx=[]
 for(let i=0;i<A.length;i++){
 points.push(A[i][0],y,A[i][1],B[i][0],h,B[i][1])
 let p=i*2,q=(p+2)%(2*A.length);idx.push(p,q,p+1,p+1,q,q+1)}
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(A.length*4),2))
 g.setIndex(idx);g.computeVertexNormals();m(g,mat)}
// Outside edges at x=2.5/147.5, z=7.5/121.1. The pelmet takes 5 extra inches.
const rim=outline(72.5,56.8,7.5),face=outline(70.5,54.8,5.5)
strip(face,96,rim,96.95,'plaster')
strip(rim,96.95,rim,101.6,'plaster')
for(let k=0;k<28;k++){
 const row=t=>outline(70.5*t,54.8*t,5.5*t)
 strip(row(1-k/28),96,row(1-(k+1)/28),96,'plaster')}
// Narrow magnetic inserts above the sight line. The exposed areas between runs are slab.
for(let x of [1.69,148.31]){
 b(x,101.55,64.3,1.05,.9,102,ink,.04)
 for(let z of [23.5,43.9,64.3,84.7,105.1])b(x,101.02,z,.64,.16,19.9,'diffuser',.03)}
for(let z of [6.78,121.95]){
 let end=z>100?41:141
 b((end+9)/2,101.55,z,end-9,.9,1.04,iv,.04)
 b((end+9)/2,101.02,z,end-9.5,.16,.62,'diffuser',.03)}
b(75,99.65,7.34,136,1.22,.32,iv,.04);b(75,101.4,3.2,149,1.2,1.2,br)
b(-1,51,62,2,102,124,'plaster');b(151,51,62,2,102,124,'plaster');b(96,51,124.6,108,102,2,'plaster');b(2,51,-1,4,102,2,cream);b(99,51,-1,102,102,2,cream);b(26,92,-1,44,20,2,cream)
for(let x of [3,49])b(x,41,0,2,82,1,oak)
b(26,83,0,48,2,1,oak)
b(26,-.5,-23,48,1,49.8,'stone');b(26,42,-47,48,86,2,iv)
for(let x of [3,49])b(x,42,-24,2,86,48,iv)
b(26,83,-24,48,2,48,iv)
let leaf=s.children.length
b(26,40.95,-.8,44,81.8,1.6,'woodV',.1)
b(45,39,.25,1.55,5,.5,ink,.12);b(45,39,1,.58,.58,1.5,ink);b(42.8,39,1.85,5,.56,.55,ink,.16)
for(let o of s.children.slice(leaf))o.userData.door=true
for(let x of [.24,149.76])b(x,1.8,62,.5,3.6,124,'stone',.1)
b(21,92,124.6,42,20,2,'plaster');b(20,-.5,159,44,1,72,'stone');b(21,43,192,44,86,2,cream);for(let x of [-1,43])b(x,43,159,2,86,72,'plaster');b(21,83,158,42,2,70,iv)
for(let x of [1,41])b(x,41,124,1.9,82,3.3,oak,.15)
b(21,81,124,42,2,3.3,oak,.15);b(21,40,190,36,80,2,oak);b(21,40,188.9,32,77,.4,'woodV');b(9,39,188,1,7,1,ink)
// Pleated curtain, ripple variation at hem
for(let j=0;j<2;j++){
let g=new T.PlaneGeometry(1,1,360,70)
edit(g,(a,k,l,u,v)=>{let x=75*u+75*j,t=x*1.11+.4*sin(x*.32)+.22*cos(v*5+x*.18)+.27*sin(x*.56+v*2)
return [x+(1-v)*.22*sin(t+v*4),.35+100.6*v+.2*sin(t*1.1)*(1-v),(3.25+1.45*Math.exp(-((x-43)**2)/52)+(1.5+.32*cos(x*.46+v))*(sin(t)+.235*sin(2*t+.8))+.075*sin(t*4)+.29*sin(x*.81+v*3)+.22*sin(x*.23+v*6))*(1-.86*T.MathUtils.smoothstep(x,43,58)*(1-T.MathUtils.smoothstep(v,0.28,.61)))]})
m(g,'curtain').userData.panel=j===0}
for(let j=0;j<6;j++)b(147,-.28,12+24*j,5.95,.56,23.95,'stone',.06,1)
// Entrance wall: 42-inch passage, 54-inch wardrobe, 54-inch return
b(69,47.8,112.8,54,95.6,21.6,'woodV',.1)
for(let i=0;i<2;i++){
 let x=55.75+i*26.5,z=101.45-i*1.1
 b(x,48,z,27.45,93.8,.9,iv,.11)
 b(x+(i?11:-11),46,z-.5,.54,23,.18,ink,.08)}
for(let y of [.5,95.35])b(69,y,100.85,54,.5,2.5,br)
const bedStart=s.children.length
// Oak platform, rounded padded mattress
b(104,3,36,69,6,48,oak,.8);b(103,6,36,73,.4,51,led);b(103,9,36,75,6,53,oak,.6)
b(103,16,36,75,9,54,linen,2.6,.85)
b(144,14.7,36,8,29.4,54,oak,.22);b(144,29.5,36,1.4,.3,54,led)
// cloth in material coordinates, curved over foot and both sides
function throwSheet(start,end,drop,c,up){
let g=new T.PlaneGeometry(1,1,218,238)
edit(g,(_,a,k,u,v)=>{
let xx=start+(end-start)*u,zz=36+(.5-v)*(54+2*drop)
let dx=max(0,70-xx),dz=max(0,abs(zz-36)-24.5),sx=Math.sign(zz-36)
function bend(t){let R=up?6.65:4.28;return R*sin(min(PI/2,t/R))+.095*max(0,t-R*1.57)}
function fall(t){return 4*(1-cos(min(PI/2,t/4)))+max(0,t-2*PI)}
let wrinkles=.28*sin(xx*.47+zz*.38+sin(zz*.55))+.21*cos(zz*.76+sin(xx*.4))+.13*sin(zz*1.35-xx*.5)+.09*sin(xx*1.9+.54*zz)
let quilt=c==='olive'? .57*pow(abs(sin(xx*PI/4.5+.09*sin(zz))*sin(zz*PI/4.5+.05*cos(xx))),.27):0
let x=xx+dx-bend(dx)+min(1,dx/7)*wrinkles*1.27+.7*pow(u,9)*sin(zz*.21)
let z=zz-sx*(dz-bend(dz))+min(1,dz/7)*wrinkles*1.27
let y=21.7+up-Math.hypot(fall(dx),fall(dz))+wrinkles*.7+quilt+.97*pow(u,16)+.55*sin(xx*.18+zz*.08)
return [x,max(1.1,y),z]})
let a=g.attributes.uv;for(let i=0;i<a.count;i++)a.setXY(i,a.getX(i)*(end-start),a.getY(i)*(54+2*drop))
m(g,c)}
throwSheet(102,139,5,linen,0);throwSheet(45,111,14,'olive',1.32)
function pillow(x,y,z,w,h,col,tilt){
let g=new T.SphereGeometry(1,86,48)
let f=(a,p)=>Math.sign(a)*pow(abs(a),p)
edit(g,(a,k,l)=>{let u=f(l,.52),v=f(k,.52),wr=.51*sin(30*u+7*v)*v**4+.43*cos(34*v+u*9)*u**4+.15*cos(12*u+4*v)
return [f(a,.7)*4.6+wr,v*(h/2+1.35*u**6),u*(w/2+1.3*v**6)]})
let rim=[]
for(let j=0;j<65;j++){let t=2*PI*j/64,u=f(cos(t),.52),v=f(sin(t),.52)
rim.push([x-v*h*.5*sin(tilt),y+v*(h/2+.95*u**6)*cos(tilt),z+u*(w/2+1.3*v**6)])}
cord(rim,.08,col);let o=m(g,col,x,y,z);o.rotation.z=tilt}
pillow(133,28,23.5,23,16,linen,-.35);pillow(132,28,48.8,23,16,linen,-.43);pillow(124,28,36,16,14,'oliveP',-.28)
b(143.42,56,36,1.1,26,42,br,.14);plane(142.85,56,36,41,25,'art',-PI/2)
for(let o of s.children.slice(bedStart)){
 o.position.z-=8
 if(o.position.y<42)o.position.x-=4.5
 if(o.material===undefined)continue
 if(o.geometry.attributes.position.count>40000)edit(o.geometry,(x,y,z)=>[x,y,Math.min(63.7,Math.max(9,z))])}
// One oak worktop with a clear knee bay
b(131,28.15,89.3,26,1.7,68.6,oak,.15)
b(104,28.15,114.6,28,1.7,18,oak,.15)
b(99,15.05,115.4,17.8,24.5,16,oak,.24)
b(99,1.4,116,16,2.8,14,br)
for(let y of [7,15,23]){b(99,y,107.25,17.3,7.76,.66,iv,.12);b(99,y+2.6,106.8,4,.23,.35,ink,.1)}
b(103,29.08,112,7,.16,4,ink,.08)
cyl(103,29.2,112,1.54,.1,br)
const lampStart=s.children.length
// Black mushroom lamp, opal diffuser
cyl(136.2,24.08,62.5,2.9,.56,ink,3.1)
cyl(136.2,29,62.5,.37,9.6,ink)
cyl(136.2,33.05,62.5,4.24,.72,'opal',3.96)
let profile=[[0,33.36],[4.55,33.36],[4.64,33.47],[4.64,33.9]]
for(let k=1;k<=36;k++){let a=k*PI/72;profile.push([4.64*cos(a),33.9+3.36*sin(a)])}
m(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),80),ink,136.2,0,62.5)
for(let o of s.children.slice(lampStart)){o.position.x-=11.5;o.position.z-=1.2;o.position.y+=5.2}
function turn(start,x,z){
for(let o of s.children.slice(start)){o.position.set(x-o.position.z,o.position.y,o.position.x+z);o.rotateOnWorldAxis(new V(0,1,0),-PI/2)}}
let upper=s.children.length
// Aligned oak boards with an uninterrupted open corner and a shared lighting channel
b(143.6,78.7,87,.8,33.4,52,'woodV')
for(let y of [62,78.7,95.4])b(137.4,y,87,12.6,.8,52,oak,.06)
for(let z of [61.35,84,103,112.6])b(137.4,78.7,z,12.6,32.6,.68,'woodV')
b(131,78.7,108,1,34,9.8,iv,.13)
for(let z of [84,103])b(131,78.7,z,.65,33.4,.42,ink)
for(let y of [78.7,95.4])b(133.5,y-.54,82,.65,.24,42,led)
b(136,61.44,87,.65,.24,51,led)
for(let i=0;i<7;i++){
let h=7+rand()*5,z=86+i*1.52
b(137,79.1+h/2,z,7,h,1.49,[br,iv,'#a6a183',cream,ink,iv,br][i])
for(let y of [80,81,77+h])b(133.45,y,z,.06,.12,1.37,'#cdaf7f')}
for(let [y,z] of [[79.1,74]]){ball(137,y+4,z,3.8,4,3.8,y===60?iv:ink);cyl(137,y+8,z,1.35,2,y===60?iv:ink);}
// Plant pots and folded leaves
function plant(x,y,z,size){
cyl(x,y+size*.48,z,size*.55,size,cream,size*.44);cyl(x,y+size,z,size*.51,.15,'#3e3324')
for(let i=0;i<15;i++){
let a=2.4*i,dx=cos(a),dz=sin(a),h=size*(.7+rand()*1.05),w=size*(.55+rand()*.98)
let g=new T.PlaneGeometry(1,1,6,12)
edit(g,(_,p,q,u,v)=>{let t=(u-.5)*sin(v*PI)*size*.58;return [dx*w*v-dz*t,h*(1.75*v-v*v*(1+rand()*.015))+.32*abs(t),dz*w*v+dx*t]})
m(g,['#627638','#465521','#7a8948'][i%3],x,y+size,z)}}
plant(137,62.4,74,4.7);turn(upper,203,-20.4);plant(135,29,115,5.6);let monitor=s.children.length
// Monitor, mouse pad, keys
b(142,35.7,82.5,1.5,13.4,1.5,ink,.2);b(142,29.3,82.5,3,.6,4,ink,.1)
for(let side of [-1,1]){
let z=82.5+side*10.78,angle=-side*.19
rod([142,41,82.5],[136,42,z],.58,ink)
let p=b(135,42,z,1.14,12.15,21.35,ink,.27);p.rotation.y=angle
let panel=plane(135-.605*cos(angle),42,z+.605*sin(angle),20.91,11.76,'screen',-PI/2+angle)
panel.userData.viewSide=side
}
let keys=s.children.length
b(125,29.1,87,11,.16,31,'#3a3832',.08);b(125,29.5,82,5.8,.62,16,ink,.24)
for(let i=0;i<6;i++)for(let j=0;j<16;j++)b(122.7+i*.92,30,74.9+j*.95,.79,.48,.82,(i+j)%7?'#353639':'#555657',.09)
ball(125,29.66,97,2.15,.92,1.32,ink)
let headphones=s.children.length
cyl(136,29.3,105,3.7,.55,ink);cyl(136,34.8,105,.29,11,ink)
cord([[136,35,101],[136,40,101],[136,42,105],[136,40,109],[136,35,109]],.57,ink)
for(let z of [101.4,108.6]){
ball(136,35,z,2.1,2.55,1.2,ink);let sign=z<105?-1:1
cyl(136,35,z+sign,1.8,.6,'#49443e').rotation.x=PI/2
cyl(136,35,z+sign*1.3,1.5,.22,ink).rotation.x=PI/2}
rod([136,40.9,103],[136,40.9,107],.52,ink)
for(let o of s.children.slice(headphones)){o.position.x-=20;o.position.z+=9};keys=s.children.length
for(let i=0;i<6;i++)for(let j=0;j<16;j++)b(122.7+i*.92,30.25,74.9+j*.95,.08,.02,.19,'#aaa398')
b(122.7,30.19,81.5,.82,.26,5.6,ink,.1)
b(125.66,30.57,97,.77,.1,.16,br)
upper=s.children.length
for(let i=0;i<9;i++){
let x=83+rand()*7,h=7+rand()*5,z=88+i*1.44
b(137,62.4+h/2,z,7,h,1.42,[br,iv,'#647464',ink][i%4])
b(133.45,63.7,z,.06,.11,1.3,'#cdaf7f')}
for(let j=0;j<3;j++)b(137,62.96+j*1.15,79,6,1.12,7,[ink,cream,br][j])

turn(upper,203,-20.4);let chair=s.children.length
// Task chair
cyl(103,10,84,1.2,13,br);cyl(103,6,84,1.66,7,ink)
for(let i=0;i<5;i++){let a=PI*2*i/5,x=103+11*cos(a),z=84+11*sin(a);rod([103,5,84],[x,2.9,z],.59,ink);cyl(x,1.44,z,1.37,1.8,ink).rotation.x=PI/2}
b(103,17.5,84,18,4,19,linen,1.96,.65)
cord([[102,15,84],[94,15,84],[92,21,84],[91,30,84]],.95,br)
let back=b(93,29,84,3,18,20,cream,1.49,.55)
edit(back.geometry,(x,y,z)=>[x+.023*z*z-.145*y,y,z*(1+.008*y)])
for(let z of [73.7,94.3]){cord([[104,16,84],[103,17,z],[102,24,z]],.54,br);b(103,25,z,11,1.3,2.3,cream,.64)}
for(let o of s.children.slice(chair))o.position.z-=2;for(let o of s.children.slice(bedStart))o.position.x+=6;return s}
