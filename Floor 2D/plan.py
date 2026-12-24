from pathlib import Path
p=Path(__file__).parent
s=['<svg xmlns="http://www.w3.org/2000/svg" width="960" height="1350" viewBox="0 0 960 1350">']
add=s.append
ink='#203d3c'; dim='#476865'; paper='#faf9f4'; gold='#a45325'
def box(x,y,w,h,c):add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>')
def line(d,c=ink,w=2,dash='none'):add(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-dasharray="{dash}"/>')
def txt(x,y,t,n=17,c=ink,a='middle',b=400,r=0,f='Arial'):
 add(f'<text transform="translate({x} {y}) rotate({r})" fill="{c}" font-family="{f}" font-size="{n}" text-anchor="{a}" font-weight="{b}">{t}</text>')
box(0,0,960,1350,paper)
txt(53,49,'HOUSE RENO    /    FLOOR PLAN',15,dim,'start',700)
txt(906,49,'REVIEW DRAFT     01',15,gold,'end',700)
line('M53 71H906','#b4c4bc',1)
x=150; y=170
# 28 drawing units per foot
add(f'<g transform="translate({x} {y})">')
box(0,0,336,1016.4,'#f2ebdc')
box(0,288.4,98,406,'#e2ede3')
box(98,288.4,238,140,'#d4e8ec')
box(98,428.4,238,126,'#f6ddbd')
box(98,554.4,238,140,'#e5e6e3')
for i in range(1,11):line(f'M{98+i*238/11} 558v133','#afb9b4',1.6)
line('M0 0V1016.4H10 M94 1016.4H164 M280 1016.4H336V0H316 M204 0H112.667 M10 0H-5',ink,10)
line('M98 288.4H336 M98 344.4V428.4H336 M98 554.4H155 M281 554.4H336 M98 694.4H336',ink,7)
line('M98 288.4V694.4',dim,1.3,'4 6')
line('M10 0V102.67 M112.67 0 A102.67 102.67 0 0 1 10 102.67 M10 1016.4V932.4 M94 1016.4 A84 84 0 0 0 10 932.4 M98 288.4h56 M98 344.4 A56 56 0 0 0 154 288.4',dim,1.8)
line('M164 1012.4H280V1020.4H164Z M222 1012.4v8','#328093',3)
line('M204 0H316 M155 554.4H281',gold,4,'8 5')
txt(61,-15,'3′ 8″ door',15);txt(260,-15,'4 ft ?',16,gold, b=700)
txt(52,1046,'3 ft door',15);txt(222,1046,'Window',15)
def room(y,name,size,x=168):
 txt(x,y,name,23,b=700);txt(x,y+27,size,17,dim)
room(147,'Room 1','12 × 10.3 ft')
room(357,'Bathroom','8.5 × 5 ft',223)
room(478,'Kitchen','≈ 8.5 × 4.5 ft',217)
txt(218,545,'4.5 ft ?',15,gold,b=700)
box(166,602,102,45,'#e5e6e3');txt(217,633,'Stairs',23,b=700)
room(842,'Room 2','12 × 11.5 ft')
txt(43,502,'Passage',19,b=700,r=-90);txt(67,502,'≈ 3.5 ft',16,dim,r=-90)
txt(85,318,'2 ft',14,dim,r=-90)
line('M0 -41V-75 M336 -41V-75 M0 -62H336 M-5 -57l10 -10 M331 -57l10 -10',dim,1.4)
box(133,-77,70,27,paper);txt(168,-56,'12 ft',18,dim,b=700)
def measure(x,ys,labels):
 line(f'M{x} 0V1016.4',dim,1.2)
 for v in ys:line(f'M{x-10} {v}h20 M{x-4} {v+4}l8 -8',dim,1.2)
 for a,b,l in zip(ys,ys[1:],labels):
  m=(a+b)/2
  box(x-14,m-44,28,88,paper);txt(x+6,m,l,17,dim,r=-90)
measure(379,[0,288.4,428.4,554.4,694.4,1016.4],['10.3 ft','5 ft','4.5 ft','5 ft','11.5 ft'])
measure(-56,[0,1016.4],['≈ 36.3 ft'])
add('</g>')
def left(y,t,n=17,c=ink,b=400):txt(607,y,t,n,c,'start',b)
left(186,'Sketch key',25,ink,700)
for i,(c,w,d,t) in enumerate([(ink,7,'none','Wall'),('#328093',4,'none','Window'),(gold,4,'7 4','Unconfirmed opening')]):
 v=229+40*i;line(f'M607 {v}h43',c,w,d);txt(666,v+6,t,16,ink,'start')
def note(y,title,lines):
 line(f'M607 {y-31}H906','#b4c4bc',1)
 left(y,title,18,ink,700)
 for i,t in enumerate(lines):left(y+30+i*24,t,16,dim)
note(389,'Room 1',['The 4 ft opening may be a window.','I placed it near the right corner.'])
note(548,'Access',['The passage appears open to','both rooms and the kitchen.','The bathroom door faces it.'])
note(716,'Kitchen and stairs',['The 4.5 ft mark could be a slab,','window or open cutout. Stair','direction is still unclear.'])
note(906,'Room 2',['The window starts 2.5 ft from','the door. Its width is estimated.'])
note(1086,'Drawing assumptions',['Dimensions use decimal feet.','Door swings are illustrative.','Wall thickness is schematic.'])
line('M53 1260H906','#b4c4bc',1)
txt(53,1299,'Based on the Freeform sketch and site photos',16,dim,'start')
txt(906,1299,'For layout review only',16,gold,'end',700)
add('</svg>')
(p/'Floor-plan.svg').write_text('\n'.join(s))
