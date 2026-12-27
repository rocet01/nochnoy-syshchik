// Координаты отсчитываются от лап. Примерка и комната используют одинаковые позы.
function oval(x,y,rx,ry,c){
 for(let j=-ry;j<=ry;j++){let r=Math.floor(rx*Math.sqrt(1-(j/(ry+.24))**2));R(x-r,y+j,r*2+1,1,c)}
}
// Вид в покое. Начало координат у лап, шапка привязана к макушке.
function petPose(i,s,nap,walking){
 const bat=i===14,owl=i===8,small=false
 const a=dyes[s.tone]||colors[i],base=s.skin===3?'#494869':a
 const p={'#':edge,x:sh(base,-.43),d:sh(base,-.22),o:base,h:sh(base,.21),w:'#e7d4b0',v:'#be9e82',r:'#c47770',b:'#52363b',g:'#d09a54',m:'#363142'}
 function stamp(x,y,rows){
 rows.forEach((row,j)=>{for(let n=0;n<row.length;n++)if(p[row[n]])dot(x+n,y+j,p[row[n]])})
 }
 const t=now*.004+i,step=walking?I(Math.sin(now*.023)):0,bob=nap?2:walking?-Math.abs(step):Math.sin(t)>.72?-1:0
 const turn=walking?2:0
 const blink=nap||(now+277*i)%4250<130
 function pair(fn){for(let j of [1,-1]){g.save();g.scale(j,1);fn();g.restore()}}
 if([7,9,11,12].includes(i)){
 const frog=i===7,turtle=i===11,hedge=i===9
 const stride=walking?I(Math.sin(now*(turtle?.012:.022))):0
 const hop=frog&&walking?I(3*Math.max(0,Math.sin(now*.016))):0
 const nod=nap?1:walking?-Math.abs(stride):Math.sin(t)>.84?-1:0
 const hx=turtle?(nap?3:5):walking?1:0
 const eyeY=(frog?-10:turtle?-6:-8)+nod,sep=frog?4:turtle?2:3
 const hatY=(frog?-12:turtle?-9:hedge?-14:-13)+nod
 Object.assign(p,{c:'#f0d7af',l:'#ffeacc',q:'#493131',z:'#2b2023',n:'#906043',u:'#d79c7e',k:'#303524',a:'#686539',e:'#b2a25c'})
 g.save();g.translate(0,-hop)
 if(frog){
 for(const j of [-1,1]){
 g.save();g.scale(j,1);g.translate(0,hop?1:0)
 stamp(3,-6,['..###.','.#hho#','#hood#','#oodx#','#ddx#.','#oo###','##hoo#'])
 g.restore()
 }
 stamp(-5,-7,['.#########.','#odwwwwwdo#','#owlllllwo#','#owcccccwo#','#odwcccwdo#','#odxvvvxdo#','##dd###dd##','hooo#.#oooh'])
 stamp(hx-7,eyeY-3,['..###.....###..','.#hho#...#hho#.','#hhoo#####ohho#','#oooohhhhhoooo#','#ooooooooooooo#','.doooooooooood.','.#dxxxxxxxxxd#.','..#wwcccccww#..','...#########...'])
 for(let j of [-1,1]){dot(hx+j,eyeY+1,p.x);R(hx+j*5-1,eyeY+2,2,1,p.h)}
 }else if(turtle){
 for(let j of [-1,1]){
 const xx=-4+j*4+stride*j
 stamp(xx,-3,['####','#oo#','#od#','hho#'])
 }
 stamp(-11,-10+I(nod*.5),['.....######....','...##eeeeee##..','..#eaaaakaaae#.','.#eaakkaakaaak#','.#akkhaaaakkak#','#eakaaaaaaakkak#','#aakkaaaakkkaak#','##eeeeeeeeeeee##','..############..'])
 stamp(hx-4,eyeY-3,['..#####..','.#hhooo#.','#hoooooo#','#ooooooo#','#ooooood#','.#dxxxd#.','..#www#..','...###...'])
 }else{
 if(hedge)stamp(-9,-15+Math.min(0,nod),[
 '.......#..#........','....#.##n##.##.....','..#.#nnnqqnnn#.#...','..#nnqnvnnvqnqn#...','.#nqnvnnqqnnvnqn#..','.#vnqnnvnnvnqnqn##.','#nqnqnqnnnnnqnqnv#.','.#nvnnnnnnnnnnvnqn#','#nqqnnnnnnnnnnnqv#.','#vnqnnnnnnnnnnnqnq#','.#qnqnnnnnnnnnqnv#.','.#nvqqnnnnnnnnvnq#.','..#nqnnnnnnnnnnq#..','...#############...'])
 stamp(-6,-8,['..#########..','.#hoooooood#.','#hoowwwwwood#','#oowlllllwod#','#odwlllllwod#','#dowcccccwod#','.#ddvvvvvdd#.','..#########..'])
 for(let j of [-1,1]){
 const lift=Math.max(0,stride*j)
 stamp(j*3-1,-2-lift,['###','#uu#','####'])
 }
 g.save();g.translate(hx,nod)
 if(hedge){
 stamp(-6,-12,['.##.......##.','#un#.....#nu#','#nccnnnnnccn#','.cllccnccclc.','clllllclllllc','clllllllllllc','vccclllllcccv','.vccclllcccv.','..vvccccc vv..'.replace(' ',''),'....vvvvv....'])
 R(-1,-6,3,2,p.z);dot(-1,-6,'#856361');dot(0,-4,p.q)
 }else{
 stamp(-6,-14,['..##.....##..','.#hh#...#hh#.','#hruo###ourh#','#ouoooooooou#','.#oohhchhoo#.','.#ooocccooo#.','#hoocclccood#','#ccclllllccc#','#llclllllcll#','#llcccucccll#','.vcccccccccv.','..vvvvvvvvv..'])
 R(-1,-6,3,1,p.r);dot(0,-5,p.q)
 }
 for(let j of [-1,1]){R(j*2-1,-4,2,2,p.u);dot(j*2-1,-4,p.l)}
 g.restore()
 }
 if(s.skin===1){for(let j of [-1,1]){R(hx+j*2-1,eyeY-2,2,1,p.d);dot(hx+j,eyeY-1,p.x)}}
 if(s.skin===2)for(let j of [-2,0,2])R(hx+j,eyeY-2,1,2,p.x)
 if(s.skin===3){R(hx-2,eyeY-2,5,1,p.o);dot(hx,eyeY-2,ivory)}
 for(let j of [-1,1]){
 const u=hx+j*sep
 if(frog)oval(u,eyeY,2,2,p.l)
 if(blink)R(u-1,eyeY,3,1,p.z)
 else{R(u-1,eyeY-1,2,3,p.z);dot(u-1,eyeY-1,'#fff8dd');if(frog)R(u+1,eyeY-1,1,2,p.z)}
 if(s.eyes===1||s.eyes===2&&j===1){
 const rim=s.eyes===2?gold:'#403947'
 for(let q of [-2,2]){R(u+q,eyeY-1,1,3,rim);R(u-1,eyeY+q,3,1,rim)}
 dot(u+1,eyeY-1,ivory)
 }
 }
 if(s.eyes===1)R(hx-sep+2,eyeY,sep*2-3,1,'#403947')
 if(s.wear){
 const cx=turtle?-3:0,cy=turtle?-4:-3,c=['','#b84339','#426184','#d39d48'][s.wear]
 R(cx-4,cy,9,2,c);R(cx-3,cy,6,1,sh(c,.27))
 if(s.wear===2)R(cx-3,cy-1,7,3,c)
 else R(cx+(s.wear===1?2:-1),cy+1,2,2,c)
 dot(cx,cy,brass)
 }
 if(s.hat===1)stamp(hx-(frog?3:5),hatY-2,['rr..rr','brrrrb','brggrb','rr..rr'])
 if(s.hat===2)stamp(hx-4,hatY-5,['.#######.','.#mmmmm#.','.#mmmmm#.','.#mmmmm#.','.#ggggg#.','#########'])
 if(s.hat===3)stamp(hx-4,hatY-3,['....b....','..rrrrrr.','.rbbbbbbb','bbbbbbbbb'])
 g.restore();return
 }
 if([0,1,6,10,13].includes(i)){
 g.save();g.translate(-5,-3+I(Math.sin(t)*.85))
 if(i===13)stamp(-7,-12,['..####.','.#hhoo#','#hhooo#','#hoodd#','#hod##.','#hoo#..','#hoo#..','#hoood#','#doood#','.#dodd#','..#ddx#','...####'])
 else if(i===6||i===10)stamp(-6,-8,['##....','#ww#..','#www#.','#dooo#','#dhhoo#','.#oooo#','..#dddx#','...#xxx#'].map(row=>i===10?row.replaceAll('o','m').replaceAll('w','x'):row))
 else stamp(-4,-6,['.##..','#hh#.','#oo#.','#do#.','#doh#','.#dooo#','..#ddd#','...####'])
 g.restore()
 }
 if(bat)pair(()=>{
 for(let n=0;n<9;n++){
 const v=nap?-9+n:I(-9-n*(.46+.47*Math.sin(t*3))),h=nap?4:9-I(n/2)-n%3
 R(5+n,v,1,h,edge);R(5+n,v+1,1,h-2,n%4?p.x:p.d);dot(5+n,v+1,p.o)
 }
 })
 const foot=owl?'g':i===3?'b':'w'
 stamp(-5,-7,['.#########.','#doohhhood#','#doowwwodd#','#doowwwodd#','#ddowwwodx#','#ddovvvodx#','.###xxx###.','..#######..'])
 for(let side of [-1,1]){
 const lift=Math.max(0,side*step)
 stamp(side===1?1+step:-4-step,-2-lift,['#dd#','#'+foot+foot+'#','####'])
 }
 if(walking)R(-5,-4,2,3,p.d)
 g.save();g.translate(turn,bob+(i===3?1:0))
 if(i===2)pair(()=>stamp(1,-21,['..##.','.#hh#','.#wr#','#hwr#','#hwr#','#hwr#','#hov#','#ood#']))
 if([0,6,13,14,8].includes(i))pair(()=>stamp(2,-16,['...##','..#o#','.#hr#','#orr#','#odd#'].map(r=>owl?r.replaceAll('r','d'):r)))
 if([3,10].includes(i))pair(()=>stamp(2,-15,['.###.','#hho#','#orr#','#ddd#']))
 if(i===1)pair(()=>stamp(4,-13,['###..','#do#.','#doo#','#doo#','#xdd#','#xdd#','#xdd#','.###.']))
 if(!small)stamp(-6,-13,['..#########..','.#hhhoooood#.','#hoooooooood#','#ooooooooood#','#ooooooooood#','#doooooooood#','#dowwwwwwwod#','.#ddwwwwwdd#.','..#########..'])
 else stamp(-5,-13,['..#######..','.#hhhoood#.','#hoooooood#','#ooooooood#','#doooooood#','#wowwwwwow#','#wwwwwwwww#','.#ddwwwdd#.','..#######..'])
 if(i===0||s.skin===2)for(let x of [-2,0,2])R(x,-12,1,x===0?3:2,p.x)
 if(s.skin===1||i===1)oval(-3,-10,2,2,p.d)
 if(s.skin===3){dot(0,-11,cream);dot(-2,-10,cream);dot(2,-12,cream)}
 if(i===6||i===0)pair(()=>stamp(3,-8,['..ww','.ww#','ww#']))
 if(i===10)pair(()=>stamp(1,-11,['.www.','mmmmx','mmmmm','xmmm.']))
 if(owl)pair(()=>stamp(0,-11,['.wwww.','wwwwww','owwwww','oowwwv','ooovv.']))
 const ey=-10,u=3
 pair(()=>{
 if(blink)R(u-1,ey+1,2,1,edge)
 else{R(u-1,ey,2,3,edge);dot(u-1,ey,'#fff0c8');dot(u,ey+2,i===10?'#ae9280':'#46323b')}
 if(s.eyes===1||s.eyes===2&&g.getTransform().a>0){
 const rim=s.eyes===2?brass:'#383342'
 for(let n of [-2,2]){R(u-1+n,ey,1,3,rim);R(u-2,ey+1+n,3,1,rim)}
 dot(u-2,ey,ivory)
 }
 })
 if(s.eyes===1)R(-1,ey+1,3,1,edge)
 if(i===3)stamp(-3,-9,['.rrrrr.','rrbrbrr','rrbrbrr','.rrrrr.'])
 else if(owl)stamp(-1,-8,['ggg','.g.'])
 else if(bat)stamp(-2,-8,['.rrr.','wxxxw','wdddw'])
 else{R(-1,-8,3,1,[2,12].includes(i)?p.r:p.b);dot(0,-7,p.b);if(i===2)R(-1,-6,2,1,'#fff6de')}
 g.restore()
 if(s.wear){
 const c=['','#a83c39','#406077','#bf843d'][s.wear]
 R(-4,-5,9,2,c);R(-3,-5,6,1,sh(c,.25))
 if(s.wear===2){R(-3,-4,7,3,c);R(0,-4,1,3,edge)}
 else if(s.wear===3)R(-2,-3,5,1,c)
 else R(2,-4,2,3,c)
 dot(0,-4,brass)
 }
 g.save();g.translate(turn,0)
 const y=-13+bob+(i===3?1:0)
 if(s.hat===1)stamp(-5,y-2,['rr..rr','brrrrb','brggrb','rr..rr'])
 if(s.hat===2)stamp(-4,y-5,['.#######.','.#mmmmm#.','.#mmmmm#.','.#mmmmm#.','.#ggggg#.','#########'])
 if(s.hat===3)stamp(-5,y-3,['....b.....','..rrrrrr..','.rbbbbbbb.','bbbbbbbbbb'])
 g.restore()
}
