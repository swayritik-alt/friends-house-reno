const fs=require('fs'),read=f=>fs.readFileSync('../V25/'+f,'utf8'),id=+process.argv[2]
let s=read('scene.js'),m=read('main.js').replace('71,66,69,96,70,116','79,57,47,105,61,110')
if(id<3){
s=s.replace(/ball\(112,66.4[\s\S]*?(?=function turn)/,'').replace('143.6,78.7,84,.8,33.4,78','143.6,78.7,94,.8,33.4,58').replace('137.4,y,84,12.6,.8,78','137.4,y,94,12.6,.8,58').replace('[84,103,123]','[65,84,103,123]').replace('[84,103]','[65,84,103]').replace('133.5,y-.54,74,.65,.24,58','133.5,y-.54,84,.65,.24,38').replace('136,61.44,84,.65,.24,77','136,61.44,94,.65,.24,57')
m=m.replace('42.,120.,3.','42.,100.,3.').replace('62.,144.,1.','62.,100.,1.')
s=s.replace(/b\(132,14.4[\s\S]*?(?=function turn)/,`
b(132.7,47.8,89.3,22.6,95.6,68.6,'woodV',.1)
b(120.8,47.9,116.3,1,95.5,14.5,iv,.08)
`).replace("b(132.7,47.8,82,22.6,95.6,54,'woodV',.1)","")
m=m.replace(/L\+=work\*band\(z,109.*\n/,'')
}
if(id===1){
s=s.replace('function turn',`b(110,78.7,116.9,19.8,33.8,12.8,oak)
b(110,78.7,110,19.55,33.6,.9,iv,.1)
b(110,61.44,115.6,19.5,.24,.65,led)
function turn`)
m=m.replace('42.,100.,3.','42.,120.,3.')
}
if(id===2){
s=s.replace('function turn',`b(110,62.4,123,20,66.8,1,'woodV')
b(110,63,121.5,3.6,31,1,ink,.48)
b(110,63,120.92,2.65,29,.16,led,.07)
b(110,63,120.5,1.95,30,.6,ink,.28)
function turn`)
m=m.replace('float dt=',`L+=work*band(x,100.,120.,1.)*bell((z-122.)/6.)*band(y,48.,78.,12.)*2.2*exp(-abs(x-110.)/5.);
float dt=`)
}
if(id===3){
s=s.replace('function turn',`for(let x of [100.4,119.45])b(x,78.7,110,.65,34,.8,ink,.08)
for(let y of [62,95.4])b(110,y,110,19,.65,.8,ink,.06)
plane(110,78.7,110,18.8,33,'glass',Math.PI)
b(118,70,109.4,.4,7,.65,ink,.13)
function turn`)
m=m.replace('gl_FragColor=vec4(rgb,.32);return;',`float ridge=pow(abs(sin(x*8.)),10.);
gl_FragColor=vec4(vec3(.205,.168,.133)+vec3(.16,.145,.12)*ridge+.1*rgb,.90-.03*ridge);return;`)
}
fs.writeFileSync('scene.js',s);fs.writeFileSync('main.js',m)
