// Координаты отсчитываются от лап. Примерка и комната используют одинаковые позы.
function oval(x,y,rx,ry,c){
 for(let j=-ry;j<=ry;j++){let r=Math.floor(rx*Math.sqrt(1-(j/(ry+.24))**2));R(x-r,y+j,r*2+1,1,c)}
}
// Вид в покое. Начало координат у лап, шапка привязана к макушке.
function petPose(i,s,nap,walking){
 const bat=i===14,owl=i===8,frog=i===7,small=[9,11,12].includes(i)
 const a=dyes[s.tone]||colors[i],base=s.skin===3?'#494869':a
 const p={'#':edge,x:sh(base,-.43),d:sh(base,-.22),o:base,h:sh(base,.21),w:'#e7d4b0',v:'#be9e82',r:'#c47770',b:'#52363b',g:'#d09a54',m:'#363142'}
 function stamp(x,y,rows){
 rows.forEach((row,j)=>{for(let n=0;n<row.length;n++)if(p[row[n]])dot(x+n,y+j,p[row[n]])})
 }
 const t=now*.004+i,step=walking?I(Math.sin(now*.023)):0,bob=nap?2:walking?-Math.abs(step):Math.sin(t)>.72?-1:0
 const turn=walking?2:0
 const blink=nap||(now+277*i)%4250<130
 function pair(fn){for(let j of [1,-1]){g.save();g.scale(j,1);fn();g.restore()}}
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
 if(i===9)for(let n=-7;n<8;n++){let y=-14+Math.abs(n)*.55-(n%2?2:0);R(n,y,1,-y-1,ink);R(n,y+1,1,-y-3,n%2?p.b:p.d);dot(n,y+1,p.v)}
 if(i===11){oval(-2,-4,7,5,edge);oval(-2,-4,6,4,'#495539');for(let x of [-7,-4,-1])R(x,-6,2,3,'#828053')}
 if(frog)pair(()=>{oval(5,-3,3,2,edge);oval(5,-3,2,1,p.d)})
 const foot=owl?'g':i===3?'b':'w'
 stamp(-5,-7,['.#########.','#doohhhood#','#doowwwodd#','#doowwwodd#','#ddowwwodx#','#ddovvvodx#','.###xxx###.','..#######..'])
 for(let side of [-1,1]){
 const lift=Math.max(0,side*step)
 stamp(side===1?1+step:-4-step,-2-lift,['#dd#','#'+foot+foot+'#','####'])
 }
 if(walking)R(-5,-4,2,3,p.d)
 g.save();g.translate(turn,bob+(small?2:frog||i===3?1:0))
 if(i===2)pair(()=>stamp(1,-21,['..##.','.#hh#','.#wr#','#hwr#','#hwr#','#hwr#','#hov#','#ood#']))
 if([0,6,13,14,8].includes(i))pair(()=>stamp(2,-16,['...##','..#o#','.#hr#','#orr#','#odd#'].map(r=>owl?r.replaceAll('r','d'):r)))
 if([3,10,12].includes(i))pair(()=>stamp(2,-15,['.###.','#hho#','#orr#','#ddd#']))
 if(i===1)pair(()=>stamp(4,-13,['###..','#do#.','#doo#','#doo#','#xdd#','#xdd#','#xdd#','.###.']))
 if(!small)stamp(-6,-13,['..#########..','.#hhhoooood#.','#hoooooooood#','#ooooooooood#','#ooooooooood#','#doooooooood#','#dowwwwwwwod#','.#ddwwwwwdd#.','..#########..'])
 else stamp(-5,-13,['..#######..','.#hhhoood#.','#hoooooood#','#ooooooood#','#doooooood#','#wowwwwwow#','#wwwwwwwww#','.#ddwwwdd#.','..#######..'])
 if(i===0||s.skin===2)for(let x of [-2,0,2])R(x,-12,1,x===0?3:2,p.x)
 if(s.skin===1||i===1)oval(-3,-10,2,2,p.d)
 if(s.skin===3){dot(0,-11,cream);dot(-2,-10,cream);dot(2,-12,cream)}
 if(i===6||i===0)pair(()=>stamp(3,-8,['..ww','.ww#','ww#']))
 if(i===10)pair(()=>stamp(1,-11,['.www.','mmmmx','mmmmm','xmmm.']))
 if(owl)pair(()=>stamp(0,-11,['.wwww.','wwwwww','owwwww','oowwwv','ooovv.']))
 if(frog)pair(()=>{oval(3,-12,3,3,edge);oval(3,-12,2,2,p.h)})
 const ey=frog?-13:-10,u=small?2:3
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
 else if(frog){R(-3,-8,7,1,p.x);R(-2,-7,5,1,p.w)}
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
 const y=-13+bob+(small?2:frog?-1:i===3?1:0)
 if(s.hat===1)stamp(-5,y-2,['rr..rr','brrrrb','brggrb','rr..rr'])
 if(s.hat===2)stamp(-4,y-5,['.#######.','.#mmmmm#.','.#mmmmm#.','.#mmmmm#.','.#ggggg#.','#########'])
 if(s.hat===3)stamp(-5,y-3,['....b.....','..rrrrrr..','.rbbbbbbb.','bbbbbbbbbb'])
 g.restore()
}
