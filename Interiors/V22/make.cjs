let s=require('fs').readFileSync('../V3/Plan.svg','utf8')
s=s.replace('One oak surface, from desk to bed','Sliding wardrobe and straight desk').replace(/<path d="M136 1[\s\S]*?(?=<rect x="1" y="48")/,`<g stroke="#83694e" stroke-width=".3">
<rect x="136" y="1" width="7.8" height="54" fill="#d5a46e"/>
<rect x="120" y="55" width="23.8" height="54" fill="#e1d6c6"/>
<path d="M121 56V82.6M122 81.4V108M123 82H125M139 82H143" stroke="#476865" stroke-width=".45"/>
<rect x="42" y="97.6" width="54" height="26" fill="#d5a46e"/>
<rect x="53" y="119" width="32" height="1.6" fill="#203d3c"/>
<rect x="60" y="100" width="18" height="5" rx=".6" fill="#665847"/>
<rect x="56" y="75" width="26" height="23" rx="5" fill="#a5a68a"/>
<path d="M60 78H78" stroke="#203d3c" stroke-width=".7"/>
<path d="M69 74V59l-4 4m4 -4 4 4" stroke="#476865" stroke-width=".5" fill="none"/>
<rect x="96" y="109" width="47.8" height="14.6" fill="#edc48c"/>
<path d="M120 122V123.6" />
<path d="M97 110H119M97 122.3H143" stroke="#fffbce" stroke-width="1.4"/>
</g>
<g fill="#203d3c" font-family="Arial" font-size="3.3" font-weight="700" text-anchor="middle">
<text transform="translate(141 28) rotate(-90)">8″ ledge</text>
<text transform="translate(130 82) rotate(-90)">Sliding wardrobe</text>
<text transform="translate(136 82) rotate(-90)">54 × 24″</text>
<text x="69" y="111">Straight desk</text><text x="69" y="116">54 × 26″</text>
<text x="82" y="67" font-size="2.9">Pull back</text>
<text x="108" y="116">Lit open</text><text x="108" y="120">shelves</text>
<text x="132" y="116">Lit end</text><text x="132" y="120">shelves</text>
</g>
`).replace('FACING THE RIGHT WALL','DESK AND WARDROBE').replace(/Keep the oak top.*?<\/text>/,'Keep the lit bookshelf and upper cabinets above the straight desk.</text>').replace(/The 18″ return.*?<\/text>/,'Set the oak desktop at 29″ and keep the space underneath open for legroom.</text>').replace(/Use the return.*?<\/text>/,'The 48″ × 14.6″ corner unit has continuous shelves with warm concealed LEDs.</text>').replace(/Set the lit display.*?<\/text>/,'Leave the centre divider out so the shelves extend behind the wardrobe end.</text>')
require('fs').writeFileSync('Plan.svg',s)
