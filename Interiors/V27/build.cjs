const fs=require('fs'),es=require('../../studio/node_modules/esbuild')
let data={}
for(let f of ['oak_veneer_01','rough_linen','white_plaster_02','beige_wall_001'])for(let map of ['diff','nor_gl']) data[f+map]='data:image/jpeg;base64,'+fs.readFileSync('assets/'+f+'_'+map+'.jpg').toString('base64')
data.picture='data:image/png;base64,'+fs.readFileSync('../V5/Room.png').toString('base64')
data.ao=fs.readFileSync('ao.bin').toString('base64')
let js=es.buildSync({entryPoints:['main.js'],bundle:true,write:false,minify:true,format:'iife',target:'es2022',nodePaths:[process.cwd()+'/../../studio/node_modules']}).outputFiles[0].text
fs.writeFileSync('Walkthrough.html',fs.readFileSync('index.html','utf8').replace('/*bundle*/',()=> 'const files='+JSON.stringify(data)+';'+js))
