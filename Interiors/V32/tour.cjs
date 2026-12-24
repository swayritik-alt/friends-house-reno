const fs=require('fs'),http=require('http'),{spawn}=require('child_process'),os=require('os')
let code=fs.readFileSync('main.js','utf8').split('function controls(')[0]+ `
async function controls(scene,u){
r.setSize(1280,720);cam.aspect=16/9;cam.fov=62;cam.updateProjectionMatrix()
let shots=[
[144,[18,34,84,114,70,34],[26,33,68,99,95,37]],
[144,[28,32,12,110,73,102],[35,39,18,104,91,95]],
[120,[123,34,16,47,81,76],[96,39,16,39,96,70]],
[132,[75,30,57,75,100,56.99],[75,30,57,75,100,56.99]],
[108,[46,56,25,40,98,49],[58,57,46,36,99,70]],
[132,[39,55,14,87,54,114],[62,53,22,93,46,116]],
[120,[26,52,86,132,45,54],[41,51,47,144,40,52]],
[120,[51,51,12,116,44,109],[32,35,13,113,79,103]]]
for(let [count,a,b] of shots)for(let j=0;j<count;j++){
cam.fov=count===132&&a[1]===30?86:69;cam.updateProjectionMatrix();let t=.5-.5*Math.cos(Math.PI*j/(count-1)),[x,y,z,l,m,n]=a.map((v,i)=>v+(b[i]-v)*t)
u.cove.value=count===132&&a[1]===30?.95-.75*Math.sin(Math.PI*t):.82;cam.position.set(x,y,z);cam.lookAt(l,m,n);r.render(scene,cam)
let blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.95))
await fetch('/frame',{method:'POST',body:blob})
}
await fetch('/done')}
start().catch(e=>fetch('/error',{method:'POST',body:String(e)}))`
fs.writeFileSync('tour-temp.js',code)
new Function('require','process',fs.readFileSync('build.cjs','utf8').replace('main.js','tour-temp.js').replace('Walkthrough.html','tour-temp.html'))(require,process)
let frames=0,chrome,enc=spawn('/opt/homebrew/bin/ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','Room-1.mp4'],{stdio:['pipe','inherit','inherit']})
let srv=http.createServer((req,res)=>{
if(req.url==='/'){res.setHeader('Content-Type','text/html');fs.createReadStream('tour-temp.html').pipe(res);return}
if(req.url==='/frame'){let a=[];req.on('data',v=>a.push(v));req.on('end',()=>{if(frames++%48===0)console.log(frames);enc.stdin.write(Buffer.concat(a),()=>res.end('ok'))});return}
if(req.url==='/done'||req.url==='/error'){req.on('data',v=>console.log(v.toString()));res.end();enc.stdin.end();srv.close();chrome.kill();for(let f of ['tour-temp.js','tour-temp.html'])fs.unlinkSync(f);return}res.end()
}).listen(0,'127.0.0.1',()=>{chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless','--no-first-run','--enable-unsafe-swiftshader','--user-data-dir='+fs.mkdtempSync(os.tmpdir()+'/room-'),'http://127.0.0.1:'+srv.address().port],{stdio:'ignore'})})
