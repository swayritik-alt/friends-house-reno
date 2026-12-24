const fs=require('fs')
let s=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1330" viewBox="0 0 1080 1330">
<defs>
<pattern id="grain" width="29" height="4" patternUnits="userSpaceOnUse"><rect width="29" height="4" fill="#dfb27c"/><path d="M0 1Q8 0 17 1T32 1M0 3L29 3.5" stroke="#ae7947" stroke-width=".12" fill="none"/></pattern>
<pattern id="quilt" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#92976f"/><path d="M0 4V0H4" stroke="#77805b" stroke-width=".22" fill="none"/></pattern>
<radialGradient id="lamp"><stop stop-color="#fffad7"/><stop offset="1" stop-color="#ffd777" stop-opacity="0"/></radialGradient>
<style>text{font-family:Arial;fill:#203d3c} .cap{font-size:16px;font-weight:bold;letter-spacing:2px;fill:#51726c} .note{font-size:19px} .room text{font-size:3.1px;text-anchor:middle;font-weight:bold} .room .sm{font-size:2.6px} .room .dim{fill:#11675d;font-size:3px} .room .white{fill:white}</style>
</defs>
<rect width="1080" height="1330" fill="#faf9f4"/>
<text x="66" y="52" class="cap">ROOM 01   /   FURNITURE PLAN     29</text>
<text x="1014" y="52" text-anchor="end" class="cap">FOR APPROVAL</text>
<text x="64" y="115" font-size="48" font-weight="bold">More room at the entrance</text>
<text x="66" y="154" font-size="22">12 ft × 10.3 ft   ·   Top view   ·   Wardrobe shifted 14″ toward the side door</text>
<g class="room" transform="translate(85 249) scale(6.25)">
<rect width="144" height="123.6" fill="#f0e9dd"/>
<path d="M4 0H0V123.6 M48 0H87.4 M135.4 0H144V123.6H42" fill="none" stroke="#203d3c" stroke-width="1.55"/>
<path d="M4 0L29.86 35.60 M48 0 A44 44 0 0 1 29.86 35.60" fill="none" stroke="#647e77" stroke-width=".39"/>
<path d="M87.4 0h48" stroke="#538683" stroke-width="1.2" stroke-dasharray="2 1"/>
<text x="26" y="-5">44″ side door</text><text x="111" y="-5">48″ window</text>
<path d="M1 1.6${'q1 -1.25 2 0t2 0'.repeat(35)}" fill="none" stroke="#b49d7b" stroke-width=".32"/>
<text x="66" y="-5" class="sm">Curtain track</text>
<path d="M66 -4v5" stroke="#927757" stroke-width=".2"/>
<rect x="136" y="1" width="7.4" height="54" fill="url(#grain)" stroke="#976e47" stroke-width=".27"/>
<rect x="61" y="1" width="75" height="54" rx="2" fill="#fffefa" stroke="#886e52" stroke-width=".32"/>
<rect x="64" y="1.2" width="34" height="53.6" rx=".5" fill="url(#quilt)"/>
<path d="M94 1.2v53.6" stroke="#acb18a" stroke-width=".5"/>
${[4,30].map(y=>`<rect x="117" y="${y}" width="16" height="22" rx="3" fill="#f0e6d2" stroke="#b8a482" stroke-width=".26"/>`).join('')}
<text x="81" y="27" class="white">Double bed</text><text x="81" y="32" class="white">54 × 75″</text>
<text transform="translate(141 28) rotate(-90)" class="sm">8″ oak ledge</text>
<text x="30" y="10" class="dim">54° swing</text>
<path d="M4 0L29.86 35.60" stroke="#355d55" stroke-width=".65"/>
<circle cx="4" cy="0" r=".8" fill="#355d55"/>
<path d="M3 3V31m-1 -26 1 -2 1 2M2 29l1 2 1 -2" stroke="#647e77" stroke-width=".3" fill="none"/>
<text transform="translate(7 19) rotate(-90)" class="sm">32″</text>
<g transform="translate(0 -14)">
<rect x=".7" y="46" width="23.3" height="54" fill="#e1d6c6" stroke="#856f55" stroke-width=".34"/>
<path d="M22 46V73.4M23 72.6V100M1 73H4M18 73H21" stroke="#4a635d" fill="none" stroke-width=".45"/>
<path d="M21 48v5m1 40v5" stroke="#242d2a" stroke-width=".55"/>
<g transform="translate(10 73) rotate(-90)"><text>Sliding wardrobe</text><text y="5">54 × 24″</text></g>
<text transform="translate(-5 73) rotate(-90)" class="sm">FORMER TV WALL</text>
</g><path d="M24 37H61V55H24Z" fill="#dce8dd"/>
<path d="M21 125C21 108 42.5 105 42.5 82V39" stroke="#619380" stroke-width=".55" fill="none" stroke-dasharray="1.7 1.4"/>
<path d="M39.5 42L42.5 39L45.5 42" stroke="#619380" stroke-width=".55" fill="none"/>
<rect x="28" y="62" width="29" height="11" rx="2" fill="#f0e9dd"/>
<text x="42.5" y="66" class="dim">37″ clear</text><text x="42.5" y="70" class="sm">at bed foot</text>
<path d="M24 50.5H61m-34 -1.3 -3 1.3 3 1.3M58 49.2l3 1.3 -3 1.3" stroke="#11675d" stroke-width=".4" fill="none"/>
<path d="M24 86L42 123.6" stroke="#a36237" stroke-width=".42"/>
<g transform="translate(33 104.8) rotate(64.42)"><rect x="-7" y="-2.4" width="14" height="4.8" fill="#f0e9dd"/><text y="1" style="fill:#924d23">41.7″</text></g>
<text x="13" y="95" class="sm">Entry</text><text x="13" y="99" class="sm">diagonal</text>
<path d="M118 55H143.35V122.95H78V105.6H118Z" fill="url(#grain)" stroke="#916a43" stroke-width=".35"/>
<path d="M118 55V105.6H78" stroke="#a6713e" stroke-width=".45" fill="none"/>
<rect x="119.3" y="71" width="10" height="30" rx="1" fill="#5a5142"/>
<rect x="120.8" y="73" width="6.7" height="17.5" rx=".5" fill="#263431"/>
${Array.from({length:6},(_,j)=>`<path d="M${121.6+j} 74V89.6" stroke="#8f978f" stroke-width=".48" stroke-dasharray=".7 .3"/>`).join('')}
<ellipse cx="124" cy="96" rx="2.2" ry="1.4" fill="#242d2a"/>
<path d="M133 61L137 82M137 83L133 104" stroke="#24312e" stroke-width="1.3" stroke-linecap="round"/>
<path d="M135 72L139 82L135 94" stroke="#354741" fill="none" stroke-width=".7"/>
<text transform="translate(142 83) rotate(-90)" class="sm">Dual monitors</text>
<circle cx="124.7" cy="61.3" r="9" fill="url(#lamp)"/><circle cx="124.7" cy="61.3" r="4.3" fill="#252924" stroke="#ffe5a2" stroke-width=".4"/>
<path d="M121 61H110" stroke="#61553f" stroke-width=".25"/><text x="104" y="62" class="sm">Lamp</text>
<g transform="translate(103 82)"><rect x="-12" y="-12" width="24" height="24" rx="5" fill="#c4c3a8" stroke="#7d745f" stroke-width=".35"/>
<rect x="-12.5" y="-9.5" width="3.5" height="19" rx="1.5" fill="#898f70"/>
<path d="M-5 -10H6M-5 10H6" stroke="#626b56" stroke-width="1.4" stroke-linecap="round"/><text y="1" class="sm">Chair</text></g>
<path d="M88 82H65l3 -3m-3 3 3 3" stroke="#486d62" stroke-width=".5" fill="none"/>
<text x="76" y="78" class="sm">Pull back</text>
<rect x="79.5" y="107" width="16" height="14.7" rx=".6" fill="none" stroke="#755736" stroke-dasharray="1 .7" stroke-width=".3"/>
<text x="87.5" y="114" class="sm">Drawers</text><text x="87.5" y="118" class="sm">below</text>
<text x="111" y="114">Oak return</text><text x="111" y="118.5" class="sm">66 × 18″</text>
<path d="M101 121H141V107" stroke="#fff1ad" stroke-width=".75" fill="none"/>
<circle cx="134" cy="114" r="4.2" fill="#f4e7d2"/>
${Array.from({length:9},(_,j)=>`<ellipse cx="134" cy="110.7" rx="1.55" ry="3.8" fill="${['#526746','#758558','#394f37'][j%3]}" transform="rotate(${j*40} 134 114)"/>`).join('')}
<path d="M42 118V112M78 118V112M42 115H78" stroke="#11675d" stroke-width=".35"/>
<rect x="47" y="112" width="26" height="6" fill="#f0e9dd"/><text x="60" y="116" class="dim">36″ gap</text>
<path d="M147 55h5m-2.5 0v68.6m-2.5 0h5" stroke="#476865" stroke-width=".36" fill="none"/>
<text transform="translate(155 89) rotate(-90)">68.6 × 26″ desk</text>
<text x="21" y="132">42″ entrance</text><text x="110" y="132" class="sm">Warm-lit oak shelves above the return</text>
</g>
<path d="M66 1108H1014" stroke="#a9bbb2"/>
<text x="66" y="1151" class="cap">01   /   THE ENTRY TURN</text>
<text x="554" y="1151" class="cap">02   /   THE WORK CORNER</text>
<g class="note">
<text x="66" y="1188">The entry diagonal grows from 29.7″ to 41.7″.</text>
<text x="66" y="1217">Side door shown at 54°. Check the handle</text>
<text x="66" y="1246">and trim before fitting a doorstop.</text>
<text x="554" y="1188">Mount two 24″ screens on arms. Use the</text>
<text x="554" y="1217">return for charging, with a plant and lit oak</text>
<text x="554" y="1246">shelves above. Keep the knee space open.</text>
</g>
<text x="66" y="1299" font-size="16" style="fill:#51726c">Dimensions in inches   ·   Mattress footprint shown   ·   Verify curtain clearance and finished bed frame before fabrication.</text>
</svg>`
fs.writeFileSync('Plan.svg',s)
