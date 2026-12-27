// Освещение и архитектура в координатах комнаты. Свет не попадает поверх интерфейса.
function stairwell(){
 const open=hinge
 if(open>.01)penumbra(160,172,26,20,'#ef9b53'+Math.round(open*72).toString(16).padStart(2,'0'))
 R(136,177,48,15,ink)
 for(let n=0;n<4;n++){
 let w=18-n,y=177+4*n
 R(160-w,y,2*w,4,'#191821')
 R(160-w,y,2*w,1,['#977454','#665047','#493737','#2b2430'][n])
 R(161-w,y+1,2*w-2,1,'#40313a')
 }
 for(let sign of [-1,1]){
 g.save();g.translate(160+sign*20,178);g.scale(-sign,1)
 R(-4,-9,6,22,'#1c1720');R(-3,-8,3,20,'#644336');R(-3,-7,1,18,'#916444')
 R(-5,-9,7,3,ink);R(-4,-9,5,2,'#946144')
 for(let j=0;j<3;j++){R(-5+2*j,2+j*4,5,4,'#493338');R(-5+2*j,2+j*4,5,1,'#744d38')}
 // Створка поворачивается внутрь кабинета вокруг косяка.
 const angle=open*1.39
 for(let j=0;j<20;j++){
 let x=I(j*Math.cos(angle)),y=-I(Math.sin(angle)*j*.62)
 R(x,y-8,2,11,ink)
 R(x,y-7,1,9,j%5===0?'#472e2c':'#5e3d30')
 R(x,y-8,1,2,'#815340');R(x,y-8,1,1,'#b37e52')
 if(j===1||j===17)R(x,y-5,1,5,'#916047')
 if(j===15)R(x,y-4,2,2,gold)
 }
 g.restore()
 }
}
function cityDetail(){
 // Башня с часами, мост и несколько окон под самой крышей.
 R(166,19,10,26,'#10182d');R(167,17,8,2,'#17213a')
 for(let i=0;i<5;i++)R(167+i,17-i,9-2*i,1,'#10172b')
 R(171,9,1,5,'#10172b')
 R(168,21,6,4,'#917352');R(169,20,4,6,'#ad9063')
 R(171,21,1,3,'#493644');R(172,23,1,1,'#493644')
 R(166,26,10,1,'#31405a')
 for(let i=0;i<3;i++){R(167+3*i,29,1,6,'#293554');dot(167+3*i,37,'#bc894e')}
 for(let j=0;j<3;j++){
 let X=112+9*j
 R(X,36,2,10,'#0c1122')
 for(let k=0;k<9;k++)dot(X+k,37+I(Math.sin(k*.39)*2),'#0c1122')
 }
 R(108,41,33,2,'#0b1021')
 let car=I(now*.006)%44
 if(car<32){R(109+car,40,2,1,'#ddb878');dot(106+car,40,'#b05245')}
}
function lightOnBoards(h){
 const rng=mulberry32(444)
 if(h.fire){
 let k=I(2*Math.sin(now*.004)+Math.cos(now*.011))
 penumbra(255+k,59,38,25,'#f77c3126')
 for(let j=0;j<31;j++){
 let x=240+rng()*28,y=55+rng()*18
 R(x,y,1+rng()*6,1,j%2?'#ffb44d1f':'#e070391f')
 }
 }
 if(h.lights){
 penumbra(22,102,33,15,'#eba85d32')
 penumbra(131,105,24,10,'#ffc3611a')
 }
 for(let i=0;i<17;i++){
 let x=112+rng()*81,y=50+(i*47+now*.003)%30
 if(y<69)dot(x+Math.sin(now*.001+i)*2,y,'#b6c8ea46')
 }
}
function couch(fabric){
 const c=fabric||'#613941',l=sh(c,.17),d=sh(c,-.38)
 for(let x of [-21,17]){R(x,-5,4,5,ink);R(x+1,-3,2,2,'#623d32')}
 panel(-22,-25,44,22,ink,d,d)
 panel(-20,-27,40,15,ink,l,c)
 for(let y of [-23,-18])for(let x=-15+(y===-18?4:0);x<=17;x+=8){
 R(x-2,y,5,1,d);R(x,y-2,1,4,d)
 for(let k of [-1,1]){dot(x+k,y-1,d);dot(x+k,y+1,l)}
 dot(x,y,'#291923')
 }
 R(-18,-14,36,2,d)
 for(let x of [-18,0]){
 panel(x,-12,18,8,'#281c26',l,c);R(x+2,-10,14,2,'#dda5821a')
 R(x+1,-6,16,1,d)
 }
 for(let x of [-24,17]){
 R(x+1,-20,6,17,ink);R(x,-18,8,13,ink)
 R(x+1,-18,6,12,c);R(x+2,-19,4,2,l);R(x+2,-16,4,2,d)
 R(x+2,-12,4,6,d);R(x+3,-11,2,3,c);dot(x+4,-7,'#ad7f54')
 }
 for(let n=0;n<11;n++){
 let y=-16+I(n*.34)
 R(6+n,y,1,-5-y,n%3?'#3d444b':'#55626a')
 dot(6+n,-8,'#887164');if(n%2)R(6+n,-6,1,2,'#92836f')
 }
 for(let n=0;n<9;n++){
 let w=3+Math.min(n,8-n,2)
 R(-11-w,-19+n,w*2,1,'#3b2425');R(-10-w,-19+n,w*2-2,1,n<2?'#a16c4e':'#82513d')
 }
 dot(-11,-15,'#532c28')
}
function testimonyShelf(){
 panel(216,144,40,20,ink,'#95634b','#523630')
 R(218,148,36,13,'#1c1822')
 for(let i=0;i<7;i++){
 let x=220+5*i,y=150+i%3
 R(x,y,4,11-i%3,['#714341','#40595d','#866746','#594151'][i%4])
 R(x+1,y+1,2,3,'#baa279');R(x+1,159,2,1,'#3c2628')
 }
 R(215,144,42,3,'#593433');R(216,144,40,1,'#ab7550')
 // Проектор на полке дел-пасхалок.
 panel(222,137,14,7,ink,'#746354','#47434a')
 for(let x of [225,232]){
 R(x-3,131,7,5,ink);R(x-2,130,5,7,ink)
 R(x-2,131,5,5,'#75645a');R(x-1,132,3,3,'#312c37');dot(x,133,brass)
 }
 R(236,138,4,4,ink);R(239,137,2,6,'#937453');R(227,139,3,2,'#bd965f')
}
function fittings(type,w,h,p,o,v){
 const wd=p.wood||'#694639',f=p.fab||'#614547'
 if(type==='chair'){
 const back=o?.dir==='u'
 for(let x of [3,11]){R(x,11,2,11,ink);R(x,12,1,9,wd)}
 const seat=back?4:10,y=back?9:0
 panel(1,seat,14,7,ink,sh(f,.28),f)
 R(2,seat+5,12,1,sh(f,-.34));R(3,seat+1,9,1,sh(f,.18))
 panel(2,y,12,11,ink,sh(wd,.35),wd)
 panel(4,y+2,8,7,sh(wd,-.48),sh(wd,.22),back?wd:f)
 for(let x of [5,10])dot(x,y+5,brass)
 }else if(type==='coffee'||type==='bench'){
 const bench=type==='bench'
 for(let x of [2,w-5]){R(x,4,3,h-4,ink);R(x+1,6,1,h-7,wd)}
 panel(0,0,w,bench?8:12,ink,sh(wd,.34),wd)
 for(let i=0;i<3;i++){R(1,3+i*2,w-2,1,sh(wd,-.23));dot(3,2+i*2,gold);dot(w-4,2+i*2,gold)}
 if(bench)panel(0,9,w,5,ink,sh(wd,.2),wd)
 else{R(5,2,11,7,'#c7b497');R(6,3,9,1,'#646061');R(6,5,4,3,'#574746');R(11,6,4,1,'#947c62');oval(24,6,3,2,'#633c38');oval(24,5,2,1,ivory)}
 }else if(type==='barrel'){
 for(let j=2;j<h;j++){let u=j<=5||j>=h-4?1:0;R(u,j,16-u*2,1,ink);R(u+1,j,14-u*2,1,'#684535')}
 for(let u of [3,6,10,13])R(u,4,1,h-5,'#462c27')
 for(let y of [6,15]){R(0,y,16,3,ink);R(1,y,14,2,'#53505a');R(2,y,6,1,'#88827b');dot(11,y+1,brass)}
 oval(8,3,7,3,ink);oval(8,3,6,2,'#936649');R(4,3,9,1,'#684337');dot(10,2,ink)
 }else if(type==='trash'){
 panel(2,3,12,13,ink,'#78665a','#423d41');for(let j of [4,7,10])R(j,6,1,8,'#766253')
 R(1,3,14,2,'#9b876d');R(4,1,5,2,'#c2af8d');R(5,0,2,2,ivory);R(9,2,4,1,'#916253')
 }else if(type==='counter'||type==='bar'){
 panel(0,8,w,h-8,ink,sh(wd,.2),wd)
 for(let j=2;j<w-10;j+=14)panel(j,16,12,h-19,sh(wd,-.45),sh(wd,.16),sh(wd,-.12))
 panel(0,7,w,9,ink,'#b4845d','#85573f');R(1,12,w-2,2,'#54362e')
 for(let j=4;j<w-4;j+=8){
 let tall=5+(j+v)%4,col=['#3c5951','#663a2f','#916943'][(v+j)%3]
 R(j+1,9-tall,2,3,col);R(j,11-tall,4,tall,col);R(j,13-tall,4,2,'#c1ac89');dot(j+1,8-tall,gold)
 }
 R(1,h-4,w-2,1,gold)
 }else return false
 return true
}
function pane(w,p,v,train){
 const y=train?6:4,base=train?20:23,seed=mulberry32(541+v)
 P(1,y-2,w-2,base-y+4,'#604533')
 P(2,y-1,w-4,base-y+2,'#151826')
 for(let j=y;j<base;j++)P(3,j,w-6,1,['#15213c','#213351','#304569','#415478'][Math.floor((j-y)*4/(base-y))])
 if(train){
 for(let u=3;u<w-3;u++){
 const ht=I(4+Math.sin(v+u*.36)*1.6+Math.sin(u*.8))
 P(u,base-ht,1,ht,'#17243a')
 }
 for(let u=6;u<w-4;u+=6){let ht=4+I(seed()*5);for(let n=0;n<ht;n++){let r=Math.floor(n*.31);P(u-r,base-ht+n,1+r*2,1,'#111827')}}
 P(4,base-1,w-8,1,'#544448')
 }else{
 for(let u=3;u<w-6;u+=4){
 let ht=4+I(seed()*7)
 P(u,base-ht,4,ht,'#111828');P(u+1,base-ht-2,1,2,'#152033')
 for(let j=2;j<ht;j+=3)P(u+1,base-j,1,1,seed()<.35?'#d2a567':'#425677')
 }
 P(w/2-1,y,2,base-y,'#2a2430');P(3,y+6,w-6,1,'#221f2a')
 }
 for(let u of [0,w-4]){
 P(u,y-2,4,base-y+4,sh(p.fab,-.25));P(u+1,y-2,1,base-y+3,p.fab);P(u,base-6,4,1,'#987450')
 }
 P(0,base+1,w,2,'#67473b');P(1,base+1,w-2,1,'#a17856')
}
