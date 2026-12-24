const es=require('../../studio/node_modules/esbuild'),fs=require('fs')
es.buildSync({entryPoints:['scene.js'],nodePaths:[process.cwd()+'/../../studio/node_modules'],platform:'node',bundle:true,outfile:'/tmp/roomgeo.cjs'})
const {create}=require('/tmp/roomgeo.cjs'),T=require('../../studio/node_modules/three')
const s=create(()=>new T.MeshBasicMaterial());s.updateMatrixWorld(true)
let p=[],n=[],f=[]
s.traverse(m=>{if(!m.isMesh||m.userData.glass)return;const g=m.geometry.clone().applyMatrix4(m.matrixWorld),base=p.length/3;for(let x of g.attributes.position.array)p.push(x);for(let x of g.attributes.normal.array)n.push(x);if(g.index)for(let x of g.index.array)f.push(base+x);else for(let j=0;j<g.attributes.position.count;j++)f.push(base+j)})
fs.writeFileSync('/tmp/roomgeo.bin',Buffer.concat([new Int32Array([p.length/3]),new Float32Array(p),new Float32Array(n),new Int32Array(f)].map(a=>Buffer.from(a.buffer))))
