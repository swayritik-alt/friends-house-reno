const fs=require('fs')
let s=fs.readFileSync('../V22/Plan.svg','utf8').replace(/<rect x="42" y="97.6"[\s\S]*?(?=<\/g>)/,`<rect x="42" y="109" width="78" height="14.6" fill="#d5a46e"/>
<rect x="53" y="121" width="32" height="1.6" fill="#203d3c"/>
<rect x="60" y="110" width="18" height="4.7" rx=".6" fill="#665847"/>
<rect x="56" y="86" width="26" height="23" rx="5" fill="#a5a68a"/>
<path d="M60 89H78" stroke="#203d3c" stroke-width=".7"/>
<path d="M69 84V63l-4 4m4 -4 4 4" stroke="#476865" stroke-width=".5" fill="none"/>
<path d="M120 109H143.8V123.6H120" fill="#edc48c"/>
<path d="M120 110V122.6" stroke="#ffbe4c" stroke-width="2.5"/>
<path d="M120 110V122.6" stroke="#fffbd9" stroke-width="1.1"/>
<path d="M118 115H102l3 -3m-3 3 3 3" stroke="#203d3c" stroke-width=".65" fill="none"/>
`).replace(/<text x="69" y="111"[\s\S]*?(?=<\/g>)/,`<text x="70" y="119.3">Straight desk · 78 × 14.6″</text>
<text x="82" y="75" font-size="2.9">Pull back</text>
<text x="109" y="121" font-size="2.6">Faces TV</text>
<text x="132" y="115">Lit open</text><text x="132" y="120">shelves</text>
`).replace(/The 48″.*?<\/text>/,'The corner shelves open toward the TV wall above the desktop. Use warm LEDs.</text>').replace(/Leave the centre.*?<\/text>/,'Wall-mount the monitor to keep the shallow desktop clear for the keyboard.</text>')
fs.writeFileSync('Plan.svg',s)
