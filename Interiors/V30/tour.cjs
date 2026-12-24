const fs=require('fs'),http=require('http'),{spawn}=require('child_process'),os=require('os')
let code=fs.readFileSync('main.js','utf8').split('function controls(')[0]+ `
async function controls(scene,u){
r.setSize(1280,720);cam.aspect=16/9;cam.fov=62;cam.updateProjectionMatrix()
let shots=[
[120,[21,59,128,61,43,45],[27,56,101,102,42,52]],
[120,[34,53,86,126,43,54],[41,51,47,138,40,52]],
[96,[87,45,43,130,34,68],[101,43,49,128,36,77]],
[108,[70,53,75,139,43,84],[102,47,82,139,42,82]],
[108,[48,54,85,110,44,116],[71,54,70,127,52,104]],
[132,[44,55,11,111,46,110],[42,54,18,59,43,121]],
[120,[116,39,29,0,46,64],[91,45,39,14,44,80]],
[96,[92,55,62,30,44,130],[77,53,66,42,42,123]],
[120,[37,57,71,130,42,45],[33,57,94,119,42,64]]]
for(let [count,a,b] of shots)for(let j=0;j<count;j++){
let t=.5-.5*Math.cos(Math.PI*j/(count-1)),[x,y,z,l,m,n]=a.map((v,i)=>v+(b[i]-v)*t)
cam.position.set(x,y,z);cam.lookAt(l,m,n);r.render(scene,cam)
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
