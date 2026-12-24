const fs=require('fs'),js=require('esbuild').buildSync({entryPoints:['model.js'],bundle:true,minify:true,write:false}).outputFiles[0].text
fs.writeFileSync('../Studio.html',fs.readFileSync('index.html','utf8').replace('/*bundle*/',()=>js))
