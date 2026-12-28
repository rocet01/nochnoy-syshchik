// Координаты отсчитываются от лап. Примерка и комната используют одинаковые позы.
function oval(x,y,rx,ry,c){
 for(let j=-ry;j<=ry;j++){let r=Math.floor(rx*Math.sqrt(1-(j/(ry+.24))**2));R(x-r,y+j,r*2+1,1,c)}
}
// Вид в покое. Начало координат у лап, шапка привязана к макушке.
function petPose(i,s,nap,walking){
 const bat=i===14,owl=i===8
 const a=furColor(i,s),base=a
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
 if(hedge&&s.skin){p.n=a;p.q=p.x;p.v=p.h}
 if(turtle&&s.skin){p.a=a;p.k=p.x;p.e=s.skin===3?gold:p.h}
 if(i===12&&s.skin){p.l=s.skin===3?'#ede7d7':p.h;p.c=s.skin===1?'#eec78d':p.w}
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
 if(frog&&s.skin){
 if(s.skin===1)for(let u of [-5,-2,2,5])oval(hx+u,eyeY+2,1,1,p.z)
 if(s.skin===2)R(hx-6,eyeY+2,13,1,'#36523e')
 if(s.skin===3)for(let u of [-6,-3,0,3,6])dot(hx+u,eyeY+2,cream)
 }
 if(turtle&&s.skin)for(let u of [-8,-4,0]){
 if(s.skin===1){oval(u,-6,1,2,p.h);dot(u,-6,p.x)}
 if(s.skin===2)R(u,-7,3,3,u===-4?'#a9533c':'#d7ad59')
 if(s.skin===3){R(u,-7,1,3,gold);R(u-1,-6,3,1,gold);dot(u,-6,ivory)}
 }
 if(hedge&&s.skin){
 for(let u of [-6,-3,0,3,6])R(u,-13+I(Math.abs(u)*.6),2,2,s.skin===1?ivory:s.skin===2?p.b:'#dd9139')
 if(s.skin===3){R(-6,-14,4,2,'#ab4328');R(-4,-15,2,4,gold)}
 }
 if(i===12){
 if(s.skin===1)R(hx-1,eyeY-3,3,2,ivory)
 if(s.skin===2)R(hx-1,eyeY-4,2,4,p.b)
 if(s.skin===3)for(let j of [-1,1]){oval(hx+3*j,eyeY,2,2,p.m);oval(hx+4*j,eyeY-4,1,1,p.m)}
 }
 for(let j of [-1,1]){
 const u=hx+j*sep
 if(frog)oval(u,eyeY,2,2,p.l)
 if(blink)R(u-1,eyeY,3,1,p.z)
 else{R(u-1,eyeY-1,2,3,p.z);dot(u-1,eyeY-1,'#fff8dd');if(frog)R(u+1,eyeY-1,1,2,p.z)}
 if(s.eyes===1){
 const rim=s.eyes===2?gold:'#403947'
 for(let q of [-2,2]){R(u+q,eyeY-1,1,3,rim);R(u-1,eyeY+q,3,1,rim)}
 dot(u+1,eyeY-1,ivory)
 }
 }
 if(s.eyes===2)monocle(hx+sep,eyeY)
 if(s.eyes===1)R(hx-sep+2,eyeY,sep*2-3,1,'#403947')
 if(s.wear){
 const cx=turtle?-3:0,cy=turtle?-4:-3,c=['','#b84339','#426184','#d39d48'][s.wear]
 R(cx-4,cy,9,2,c);R(cx-3,cy,6,1,sh(c,.27))
 if(s.wear===2)R(cx-3,cy-1,7,3,c)
 else R(cx+(s.wear===1?2:-1),cy+1,2,2,c)
 dot(cx,cy,brass)
 }
 if(s.hat===4)petCharm(i,hx+(hedge?-2:0),hatY)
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
 stamp(-6,-13,['..#########..','.#hhhoooood#.','#hoooooooood#','#ooooooooood#','#ooooooooood#','#doooooooood#','#dowwwwwwwod#','.#ddwwwwwdd#.','..#########..'])
 const k=s.skin||0
 if(i===0){
 if(!k)for(let x of [-2,0,2])R(x,-12,1,x===0?3:2,p.x)
 if(k===1){oval(-3,-10,2,2,p.b);R(1,-12,3,3,p.w)}
 if(k===2)oval(0,-9,4,3,'#68493d')
 if(k===3)for(let n=0;n<5;n++)R(-I(n/2),-11+n,1+2*I(n/2),1,p.w)
 }
 if(i===1){
 if(!k)oval(-3,-10,2,2,p.d)
 if(k===1){oval(-3,-10,2,2,p.m);R(1,-12,2,2,p.m);dot(4,-8,p.b);R(5,-11,2,4,p.m)}
 if(k===2){R(-1,-12,3,6,p.w);pair(()=>R(5,-12,2,6,p.b))}
 if(k===3){R(-3,-12,7,2,p.b);oval(0,-7,3,2,p.m)}
 }
 if(i===2&&k)pair(()=>{
 if(k===1){stamp(4,-10,['.w.','www','wwww','www','.ww']);R(2,-17,2,5,p.w)}
 if(k===2)R(0,-12,2,6,p.w)
 if(k===3){R(2,-20,2,5,p.m);R(0,-8,2,2,p.m)}
 })
 if(i===3&&k){
 if(k===1){oval(-3,-10,2,2,p.b);R(1,-12,3,2,p.b)}
 if(k===2)for(let j of [-3,0,3])R(j,-12,1,4,cream)
 if(k===3)pair(()=>{R(3,-9,2,2,'#dd9b86');dot(1,-11,brass)})
 }
 if(i===6&&k)pair(()=>{
 if(k===1)R(1,-11,4,4,p.w)
 if(k===2){R(4,-15,2,3,p.m);R(0,-12,1,4,gold)}
 if(k===3){R(1,-11,4,2,p.m);R(3,-13,2,2,ivory)}
 })
 if(i===8&&k)pair(()=>{
 if(k===1)for(let j=1;j<5;j+=2)dot(j,-12,p.x)
 if(k===2)R(0,-12,2,5,p.b)
 if(k===3)R(0,-11,2,5,p.w)
 })
 if(i===13&&k){
 for(let n=0;n<8;n++)R(-10+I(Math.sin(n*.6)),n-12,2,1,k===1?gold:k===2?p.x:ivory)
 if(k===2)pair(()=>R(2,-11,3,4,p.b))
 if(k===3)R(-3,-12,7,2,ivory)
 }
 if(bat&&k)pair(()=>{
 if(k===1)R(1,-11,4,4,'#a97c4c')
 if(k===2){R(2,-12,3,2,p.m);R(4,-14,1,3,'#d34242')}
 if(k===3){dot(3,-11,ivory);R(0,-12,1,3,gold);dot(1,-11,gold)}
 })
 if(i===6||i===0)pair(()=>stamp(3,-8,['..ww','.ww#','ww#']))
 if(i===10)pair(()=>stamp(1,-11,k===1?['.www.','vvvvd','vvvvv','dvvv.']:k===2?['.hhh.','bbbbx','bbbbb','xbbb.']:k===3?['xxxxx','#####','#####','####.']:['.www.','mmmmx','mmmmm','xmmm.']))
 if(owl&&k!==3)pair(()=>stamp(0,-11,['.wwww.','wwwwww','owwwww','oowwwv','ooovv.']))
 const ey=-10,u=3
 pair(()=>{
 if(blink)R(u-1,ey+1,2,1,edge)
 else{R(u-1,ey,2,3,edge);dot(u-1,ey,'#fff0c8');dot(u,ey+2,i===10?'#ae9280':'#46323b')}
 if(s.eyes===1){
 const rim=s.eyes===2?brass:'#383342'
 for(let n of [-2,2]){R(u-1+n,ey,1,3,rim);R(u-2,ey+1+n,3,1,rim)}
 dot(u-2,ey,ivory)
 }
 })
 if(s.eyes===2)monocle(3,ey+1)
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
 if(s.hat===4)petCharm(i,0,y)
 if(s.hat===1)stamp(-5,y-2,['rr..rr','brrrrb','brggrb','rr..rr'])
 if(s.hat===2)stamp(-4,y-5,['.#######.','.#mmmmm#.','.#mmmmm#.','.#mmmmm#.','.#ggggg#.','#########'])
 if(s.hat===3)stamp(-5,y-3,['....b.....','..rrrrrr..','.rbbbbbbb.','bbbbbbbbbb'])
 g.restore()
}
const coatsByPet=[
 ['Черепаховый','Сиамский','Смокинг'],
 ['Далматин','Бигль','Овчарка'],
 ['Ангорский','Голландец','Горностай'],
 ['Пегая','Кабанчик','Трюфель'],
 ['Мох','Наутилус','Опал'],[],
 ['Песец','Огненная','Чернобурка'],
 ['Древолаз','Квакша','Лазурная'],
 ['Полярная','Неясыть','Сипуха'],
 ['Иней','Каштан','Листопад'],
 ['Альбинос','Корица','Разбойник'],
 ['Малахит','Мозаика','Звёздная'],
 ['Сирийский','Джунгарик','Панда'],
 ['Рыжая','Летяга','Зимняя'],
 ['Крылан','Вампир','Звездочёт']
]
const furTones=['db9853 bfa180 514653','dfd4ba c28145 976637','e6dccb 8b7970 d7d1c2','ecb197 98623e 70414c','678650 a35b3e 7694ae','','d0d5d9 d55527 626477','e0a540 80ad5e 4094aa','e1ddd2 966539 b98b61','ae9a83 873f2a b27635','d4c6bf b1694c 545566','519578 ba904d 42516c','dc9a52 978574 d5cfc4','d16b32 988274 92949c','ad7343 753447 525681']
function coatName(i,k,v){if(k==='hat'&&v===4)return signature[i][0];return k==='skin'&&v?coatsByPet[i][v-1]:looks[k][v]}
function furColor(i,s){return dyes[s.tone]||(s.skin&&furTones[i]?'#'+furTones[i].split(' ')[s.skin-1]:colors[i])}
function monocle(x,y){
 const rows=['..###..','.#yyy#.','#yw..y#','#y...y#','#b..hy#','.#byy#.','..###..']
 const col={'#':'#30202a',y:'#ffcb59',b:'#b27536',w:'#fffbdf',h:'#75b6bf'}
 rows.forEach((row,v)=>{for(let u=0;u<7;u++)if(col[row[u]])dot(x+u-3,y+v-3,col[row[u]])})
 for(let j=0;j<5;j++)dot(x+3+I(Math.sin(j*.9)),y+2+j,j%2?'#aa722e':'#fbe193')
}
// Четвёртая шапка входит в комплект питомца.
const signature=[
 ['Федора',['..#####..','.xhhhhhx.','.xdddddx.','.x###ggx.','#########']],
 ['Фуражка',['..bbbbb..','.bbgggbb.','bbbgwgbbb','.bbbbbbb.','..#####..']],
 ['Ромашка',['..ww..','w.ww.w','wwggww','wwggww','..ww..']],
 ['Колпак',['.ww.www.','wwwwwwww','wwwwwwww','.wvvvvw.','.wwwwww.']],
 ['Грибок',['..rrr..','.rwwrr.','rrrrrwr','vvvvvvv','..www..']],
 null,
 ['Перо',['.....g.','....gw.','...grw.','..grr..','.gb....','gb.....']],
 ['Кувшинка',['...w...','.wrwrw.','..wrw..','ooooooo','.ddddd.']],
 ['Магистр',['...###...','.##mmm##.','########g','..mmm...g','..###...g']],
 ['Яблоко',['...booo','...bo..','.rrbrr.','rwwrrrr','rwrrrrr','.rrbrr.']],
 ['Кепка',['..hhdd...','.hooood..','hdddddd..','.xxxxxxdd']],
 ['Панама',['..wwwww..','.wwwwwww.','.ggggggg.','wwwwwwwww']],
 ['Жёлудь',['..b..','.bbb.','bbbbb','.ggg.','.ggg.','..g..']],
 ['Шишка',['..g..','.bgb.','bgbgb','gbgbg','.bgb.']],
 ['Полумесяц',['..ggg.','.gg...','gg....','gg...g','.gggg.']]
]
function petCharm(i,x,y){
 const rows=signature[i][1]
 const colors={x:'#33282a',h:'#818293',d:'#50526c',g:'#edb556',r:'#bd4842',w:'#f4e3bb',v:'#c7ac87',b:'#673d30',o:'#65995c',m:'#333861','#':edge}
 const px=x-Math.floor(rows[0].length/2),py=y-rows.length+1
 for(const pass of [0,1])rows.forEach((row,v)=>{for(let u=0;u<row.length;u++){
 const c=colors[row[u]]
 if(!c)continue
 if(pass)dot(px+u,py+v,c)
 else{R(px+u-1,py+v,3,1,edge);R(px+u,py+v-1,1,3,edge)}
 }})
}
