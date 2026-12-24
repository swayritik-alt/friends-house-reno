import * as T from 'three'
import {USDZExporter} from 'three/addons/exporters/USDZExporter.js'
import fs from 'node:fs'
const scene=new T.Group(),front=new T.Group(),left=new T.Group(),pantry=new T.Group()
scene.add(pantry,front,left)
const source=fs.readFileSync('model.js','utf8')
new Function('T','scene','front','left','pantry',source.slice(source.indexOf('const wall='),source.indexOf('let mode='))+';Object.assign(scene.userData,{roof,bands,panel})')(T,scene,front,left,pantry)
scene.traverse(m=>{if(m.isMesh)m.clear()})
scene.scale.setScalar(.0254)
scene.position.set(-69*.0254,0,-99*.0254)
const root=new T.Scene(); root.add(scene); root.updateMatrixWorld(true)
const {roof,bands,panel}=scene.userData
scene.userData={}
for(const name of ['Complete','SideView','Strips','Panel','StripsFull','PanelFull']){
front.visible=true
left.visible=name==='Complete'||name.endsWith('Full')
bands.visible=name.startsWith('Strips')
panel.visible=name.startsWith('Panel')
scene.rotation.y=left.visible?0:Math.PI/2; scene.position.set(left.visible?-69*.0254:-99*.0254,0,left.visible?-99*.0254:69*.0254)
root.updateMatrixWorld(true)
fs.writeFileSync('../V04/'+name+'.usdz',await new USDZExporter().parseAsync(root,{quickLookCompatible:true}))
}
