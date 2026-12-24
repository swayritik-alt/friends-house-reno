const fs=require('fs')
let s=fs.readFileSync('../V28/plan.cjs','utf8').replace('PLAN     28','PLAN     29').replace('Wardrobe opposite the bed','More room at the entrance').replace('L-shaped workstation beside the bed','Wardrobe shifted 14″ toward the side door')
.replace('M4 0V44 M48 0 A44 44 0 0 1 4 44','M4 0L29.86 35.60 M48 0 A44 44 0 0 1 29.86 35.60')
.replace('44″ door','44″ side door')
.replace('<rect x=".7" y="46"',`<text x="30" y="10" class="dim">54° swing</text>
<path d="M4 0L29.86 35.60" stroke="#355d55" stroke-width=".65"/>
<circle cx="4" cy="0" r=".8" fill="#355d55"/>
<path d="M3 3V31m-1 -26 1 -2 1 2M2 29l1 2 1 -2" stroke="#647e77" stroke-width=".3" fill="none"/>
<text transform="translate(7 19) rotate(-90)" class="sm">32″</text>
<g transform="translate(0 -14)">
<rect x=".7" y="46"`).replace('M24 46H61','M24 32H61').replace('<path d="M24 32','</g><path d="M24 32')
.replace('M25 125 Q39 110 42.5 91V52Q42.5 36 32 20','M21 125C21 108 42.5 105 42.5 82V39').replace('M31 24L32 20L36 21','M39.5 42L42.5 39L45.5 42')
.replace('M24 100L42 123.6','M24 86L42 123.6').replace('33 111.8) rotate(52.67)','33 104.8) rotate(64.42)').replace('29.7″','41.7″').replace('y="110" class="sm">Tightest','y="95" class="sm">Entry').replace('y="114" class="sm">turn','y="99" class="sm">diagonal')
.replace('The open door clears the wardrobe by 2″.','The entry diagonal grows from 29.7″ to 41.7″.').replace('Check the 29.7″ diagonal from wardrobe to','Side door shown at 54°. Check the handle').replace('jamb on site, including trim and handles.','and trim before fitting a doorstop.')
fs.writeFileSync('plan.cjs',s)
