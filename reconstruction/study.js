// Координаты в пикселях исходного игрового холста 320 × 192.
const ink='#100f19',oak='#523535',gold='#be9356',ivory='#dec59a'
function panel(x,y,w,h,dark,top,fill){
 R(x,y,w,h,dark);R(x+1,y+1,w-2,h-2,fill);R(x+1,y+1,w-2,1,top);R(x+1,y+1,1,h-2,top)
}
function drawer(x,y,w,h){
 panel(x,y,w,h,'#291c23','#865640','#543433');R(x+2,y+2,w-4,1,'#674239')
 R(x+I(w/2)-2,y+I(h/2),5,2,'#231c24');R(x+I(w/2)-1,y+I(h/2),3,1,gold)
}
function skyline(){
 const seed=mulberry32(9827)
 R(97,0,116,51,ink)
 for(let k=0;k<5;k++)R(100,2+k*9,110,9,['#11172c','#1e2b4c','#2b4069','#2f4873','#35486a'][k])
 for(let d=0;d<2;d++){
 let x=100
 while(x<207){
 let w=I(seed()*9)+7,h=Math.min(32,I(seed()*14)+12-d*6),y=46-h
 R(x,y,w,h,d?'#101427':'#182340');R(x+2,y-2,3,2,d?'#101427':'#182340')
 if(seed()<.6)R(x+3,y-6,1,6,'#111a2c')
 for(let j=2;j<w-2;j+=3)for(let z=2;z<h-1;z+=4){let v=seed();if(v<.66)R(x+j,y+z,1,2,v<.145?'#b4814e':v<.21?'#dbb776':d?'#27314a':'#364568')}
 x+=w-1
 }}
 cityDetail()
 for(let j=0;j<56;j++)R(101+seed()*106,2+((seed()*42+now*(.026+seed()*.045))%41),1,2+j%3,'#889ac133')
 const slide=I(28*sash)
 if(slide)R(146-slide,16,7+2*slide,30,'#709fed18')
 for(let x of [99,144-slide,153+slide,204]){R(x,2,2,44,'#111629');R(x,3,1,39,'#202741')}
 for(let y of [4,8,11,14]){R(100,y,109,2,'#0a1022');R(100,y+2,109,1,'#29395b')}
 for(let x of [117,151,173,194])R(x,6,1,9,'#42547b')
 for(let x of [97,207]){R(x,3,7,45,'#392131');R(x+2,4,2,43,'#4b2c39');R(x+5,4,1,43,'#482536');R(x,32,7,2,'#a26e4c')}
 for(let k=0;k<19;k++){
 let x=106+I(seed()*98),v=((now*(.003+seed()*.008)+k*13)%39)
 R(x,5+v,1,1+I(seed()*4),'#88aacc3d');dot(x,6+v,'#a5bfd65c')
 }
 for(let side of [-1,1])for(let i=0;i<12;i++){
 let n=I(sash*i*(.33+.2*Math.sin(now/430+i*.12)))
 let x=(side===1?98:206)+side*n
 R(x,34+i,7,1,'#392131');R(x+2,34+i,2,1,'#57323e')
 }
 R(96,46,119,4,ink);R(96,46,118,1,'#835648');R(97,47,116,1,'#523335')
}
function roomBase(){
 R(0,0,320,192,'#0b0b13')
 R(5,1,310,185,'#211820')
 for(let x=7;x<312;x+=7){R(x,3,6,47,x%2?'#37242b':'#31212a');R(x+1,5,1,43,'#442b32')}
 R(7,2,306,2,'#5b3c36');R(7,5,306,1,'#120e18');R(7,46,306,2,'#593932');R(7,48,306,4,'#211720')
 floorArt()
 R(8,51,304,4,'#100e1866');R(8,55,304,3,'#110f1a33')
 skyline()
 penumbra(151,59,86,37,"#456b9245")
 g.save();g.beginPath();g.rect(10,50,300,132);g.clip()
 for(let x of [109,121,133,157,169,181,193]){
 let f=g.createLinearGradient(0,50,0,98);f.addColorStop(0,'#93b5df27');f.addColorStop(1,'#3c568200')
 g.fillStyle=f;g.beginPath();g.moveTo(x,50);g.lineTo(x+10,50);g.lineTo(x-15,107);g.lineTo(x-28,107);g.fill()
 }
 for(let n=0;n<5;n++)R(102-n*3,53+n*6,103,2,'#070c1e40')
 g.restore()
 lightOnBoards(cfg())
 castShadows()
}
function furnitureArt(type,x,y,scene=null){
 g.save();g.translate(x,y)
 let rng=mulberry32(484+x+(scene?.variant||0)*157),h=scene||cfg()
 if(type==='desk'){
 // Гнутые тумбы и сукно стола, зелёная лампа, телефон и открытое дело.
 // Тумбы отбрасывают тень, в проёме виден ковёр.
 R(-27,-15,54,3,ink)
 R(-10,-9,20,8,'#0b091449')
 for(let x of [-26,10]){
 panel(x,-14,16,13,ink,'#734632','#39232a')
 for(let y of [-13,-7]){
 panel(x+1,y,14,6,'#271923','#976248','#674133')
 R(x+3,y+2,10,2,'#50322b');R(x+6,y+2,4,2,ink);R(x+6,y+2,4,1,'#b5905c')
 }
 for(let u of [x+1,x+12])R(u,-2,3,2,ink)
 }
 panel(-10,-13,20,6,ink,'#91614b','#5c372f')
 R(-7,-11,14,2,'#492c28');R(-3,-11,6,2,'#2f1c20')
 R(-2,-11,4,1,'#b9905c');dot(0,-10,'#896335')
 for(let x of [-10,8]){R(x,-8,2,7,ink);R(x,-7,1,5,'#482c27')}
 panel(-30,-32,60,19,ink,'#90614c','#724535')
 R(-29,-15,58,2,'#4e2b27');R(-29,-17,58,1,'#a57452')
 panel(-16,-30,32,13,'#392629','#9b6d45','#284440')
 R(-14,-28,28,9,'#253c38');R(-12,-27,8,8,'#b39971');R(-8,-29,11,10,'#503432')
 R(-7,-28,9,8,'#d9c6a1');R(-6,-27,4,1,'#94534a')
 for(let i=0;i<3;i++)R(-6,-25+i*2,6-i%2,1,'#95826e')
 R(5,-26,6,5,'#b19b77');R(6,-25,4,3,'#4e4444');dot(8,-24,ivory)
 R(15,-27,10,8,'#2e1e24');R(16,-27,9,6,'#b19b7d');R(16,-26,9,4,'#803733')
 R(18,-30,7,5,ink);R(19,-30,5,3,'#514649');R(18,-28,8,1,'#9c744c')
 R(-25,-23,9,2,ink);R(-24,-24,7,2,'#a3764e');R(-22,-34,2,10,ink);R(-22,-35,1,10,brass)
 R(-25,-37,11,6,ink);R(-26,-35,13,4,ink);R(-24,-36,9,3,'#376052');R(-25,-34,11,2,'#33514a');R(-24,-32,9,1,'#ffd38a')
 accents();if(h.lights)fx(-20,-29,21,'#ffbb5740')
 }else if(type==='sofa'){
 couch(scene?.fab)
 }else if(type==='lamp'){
 if(!scene){R(-8,-2,16,2,'#171322');R(-6,-3,12,2,'#664a3a');R(4,-25,1,9,'#735c3e');R(4,-17,2,2,gold)}
 R(-5,-2,10,2,ink);R(-3,-3,6,2,'#88704e');R(-1,-28,3,25,ink);R(0,-26,1,23,'#94704b')
 for(let j=0;j<10;j++){let w=5+Math.floor(j/3);R(-w,-34+j,w*2,1,h.lights?['#bc7945','#d09355','#daa263'][j%3]:'#6c4d46')}
 R(-8,-25,16,2,'#684332');R(-6,-24,12,1,h.lights?'#ffe2a0':'#968376')
 for(let k=-2;k<=2;k++)for(let j=0;j<9;j++)dot(k*(2+j*.15),-34+j,k%2?'#f3ce7e45':'#50261b33')
 if(h.lights)R(-6,-25,12,1,'#f1c881')
 }else if(type==='clock'){
 panel(-7,-33,14,32,ink,'#715348','#412c30');panel(-5,-27,10,23,'#966344','#261b20','#161421')
 R(-8,-4,16,4,'#553931');R(-7,-4,14,1,'#856346')
 if(!scene){let t=I(Math.sin(now*.003)*2);for(let n=0;n<18;n++)dot(t*n/18,-27+n,brass);R(-2+t,-12,5,6,'#b68952');R(-1+t,-11,2,4,'#e3b771')}
 panel(-9,-43,18,16,ink,'#75554a','#422f34')
 for(let k=-5;k<6;k++){let w=I(Math.sqrt(32-k*k));R(-w,-35+k,2*w,1,'#cab698')}
 for(let j=0;j<12;j++)dot(Math.sin(j*Math.PI/6)*4.5,-35+Math.cos(j*Math.PI/6)*4.5,'#734d39');R(0,-39,1,5,'#473637');R(-2,-35,3,1,'#473637');R(-10,-44,20,2,'#684635')
 }else if(type==='fireplace'){
 panel(-23,-34,46,34,ink,'#9b7258','#734d3e')
 for(let j=0;j<6;j++)for(let i=0;i<4;i++){let u=-22+i*11;R(u,-30+j*5,10,4,j%2?'#5e403b':'#69463f');R(u,-30+j*5,10,1,'#815745')}
 panel(-18,-24,36,23,'#af7653','#392328','#180f18')
 R(-20,-26,40,3,'#43262a');R(-25,-36,50,4,ink);R(-24,-35,48,2,'#9f7452')
 for(let i=0;i<6;i++){R(i*5-15,-7,6,5,'#68392e');R(i*5-15,-6,5,2,'#301e22')}
 if(h.fire){
 for(let i=0;i<10;i++){let x=-14+i*3,t=now/217+i*3,ht=I(7+Math.sin(t)*3+Math.cos(i+t/2)*3)
 for(let n=0;n<ht;n++){
 let u=x+I(Math.sin(t+n*.42)*n*.15)
 R(u,-6-n,n<ht*.65?4:2,1,n<ht*.38?'#ef993c':n<ht*.72?'#cf662c':'#ac492a')
 if(n<ht*.38)R(u+1,-6-n,2,1,'#ffcf74')
 }}
 fx(0,-11,20,'#ff892947')}
 for(let i=-14;i<=14;i+=4)R(i,-12,1,10,'#332127')
 for(let j of [-1,1]){
 for(let y=0;y<4;y++)R(j===1?10+y*2:-18,-23+y,8-y*2,1,'#5c382c')
 let x=j===1?17:-23
 panel(x,-27,6,24,'#402727','#b37e5a','#865740')
 R(x+2,-24,1,17,'#ac6d49');R(x+4,-24,1,17,'#54342c')
 R(x-1,-7,8,3,'#482b28');R(x-1,-7,8,1,'#8e6246')
 }
 for(let k=0;k<4;k++){R(-4+k*2,-31,2,3,'#422528');dot(-4+k*2,-31,brass)}
 R(-17,-9,34,1,'#322129');R(-25,-3,50,3,'#39232c')
 panel(-11,-47,22,11,ink,'#966944','#1e2840');for(let j=0;j<5;j++){R(-9+j,-39-j,9-j*2,1,'#465676');R(-2+j,-39-j,10-j*2,1,'#35486a')}
 R(-9,-39,18,2,'#182233');R(3,-45,2,2,ivory)
 }else if(type==='bookshelf'||type==='shelf'){
 let w=type==='bookshelf'?20:22
 panel(-w,-46,2*w,46,ink,'#8b5943','#523333');R(-w+3,-42,w*2-6,39,'#1a1720')
 for(let j=0;j<3;j++){let left=-w+4,b=-31+j*13
 if((j===1&&w===20)||(j===0&&w===22)){
 for(let k=0;k<2;k++){let u=left+k*10;panel(u,b-7,10,7,'#312329','#957157','#765742');R(u+2,b-5,5,2,'#c6ae88');R(u+3,b-4,3,1,'#6c5349')}
 left+=21}
 if(j===2&&w===22){for(let k=0;k<3;k++){R(left+k%2,b-2-k*2,12,2,['#80473d','#37514e','#73533b'][k]);R(left+2,b-2-k*2,9,1,'#a8906b')}left+=14}
 for(let u=left;u<w-6;){let t=I(5+rng()*5),v=2+I(rng()*3)
 R(u,b-t,v,t,['#814540','#66536a','#385056','#817055','#455465','#646340'][I(rng()*5)])
 R(u,b-t+1,v,1,'#caa77a66');R(u,b-2,v,1,'#15132457');u+=v+1}
 R(-w+2,b,2*w-4,2,'#6a483e');R(-w+2,b,2*w-4,1,'#98664b')}
 R(-w-1,-47,2*w+2,3,'#734c3e');R(-w,-47,w*2,1,'#986e53')
 }else if(type==='wardrobe'){
 panel(-16,-46,32,46,ink,'#714635','#472831');R(-17,-47,34,3,'#815239')
 for(let i of [-14,0]){panel(i,-43,14,38,'#251925','#715044','#4d302e');panel(i+2,-40,10,22,'#30212a','#392630','#553330');panel(i+2,-16,10,9,'#30212a','#392630','#553330')}
 R(-3,-23,2,3,brass);R(1,-23,2,3,brass);R(-15,-3,30,2,'#754734')
 }else{
 fern(h)
 }
 g.restore()
}

// Нити по краям, выцветшие ромбы и кайма, запечённые вместе с паркетом.
function kilim(){
 const rng=mulberry32(712)
 const stitch=(x,y,w,h,c)=>R(x,y,w,h,c)
 for(let y=69;y<157;y+=2)for(let x of [94,222])stitch(x,y,3+I(rng()*2),1,'#8a685360')
 panel(97,69,126,88,'#251821','#885647','#47252c')
 for(let n of [2,7,9]){
 const c=n===7?'#2b222a':'#955d46'
 for(let y of [69+n,156-n])R(97+n,y,126-2*n,1,c)
 for(let x of [97+n,222-n])R(x,69+n,1,88-2*n,c)
 }
 function motif(x,y,w,c){
 for(let j=-w;j<=w;j++){
 let m=w-Math.abs(j)
 dot(x-m,y+j,c);dot(x+m,y+j,c)
 }
 }
 for(let n=0;n<=14;n++)for(let y of [74,151])motif(104+n*8,y,2,n%2?'#885c4c':'#826053')
 for(let n=0;n<9;n++)for(let x of [102,217])motif(x,81+n*8,2,n%2?'#885c4c':'#826053')
 R(107,79,106,68,'#39242b')
 for(let x=112;x<212;x+=12)for(let y=83;y<145;y+=10){
 motif(x,y,2,'#512d34');dot(x,y,'#6a403c')
 }
 for(let j=0;j<4;j++){
 g.save();g.translate(j%2?212:107,j>1?146:79);g.scale(j%2?-1:1,j>1?-1:1)
 for(let n=0;n<18;n++)R(0,n,18-n,1,n%5?'#352431':'#452d36')
 motif(5,5,4,'#94523f');motif(5,5,2,'#8e6653')
 for(let n=0;n<8;n++)R(2*n,15-2*n,2,2,'#8a5143')
 g.restore()
 }
 for(let j=0;j<1500;j++)stitch(98+rng()*122,70+rng()*84,1+I(rng()*3),1,j%2?'#dfa87912':'#150f2026')
}
let parquet
function floorArt(){
 if(!parquet){
 parquet=mkCanvas(320,192)
 let old=g;g=parquet.getContext('2d')
 let rng=mulberry32(413)
 for(let y=51;y<184;y+=8)for(let x=8;x<312;){
 let w=Math.min(312-x,I(30+rng()*44))
 R(x,y,w,8,'#211b24')
 R(x,y+1,w-1,7,['#393039','#352e34','#403237','#392e36','#3b3036'][I(rng()*4)])
 R(x+1,y+1,w-2,1,'#b28a7029')
 for(let k=0;k<12;k++){
 let u=I(rng()*(w-1)),v=y+2+I(rng()*5)
 R(x+u,v,Math.min(w-1-u,2+I(rng()*12)),1,k%3?'#28172238':'#c88d611b')
 }
 if(w>12){dot(x+2,y+3,'#251e29');dot(x+w-3,y+6,'#27202a')}
 x+=w
 }
 kilim();g=old
 }
 g.drawImage(parquet,0,0)
}
function penumbra(x,y,w,h,tint){
 g.save();g.translate(x,y);g.scale(w,h)
 let f=g.createRadialGradient(0,0,0,0,0,1)
 f.addColorStop(0,tint);f.addColorStop(1,tint.slice(0,7)+'00')
 g.fillStyle=f;g.fillRect(-1,-1,2,2);g.restore()
}
function accents(){
 // Абажур, зажимы, несколько листов разного формата и телефон с диском.
 R(-27,-37,14,6,'#312126');R(-26,-38,12,6,'#292327')
 R(-25,-37,10,5,'#2c5348');R(-26,-35,12,3,'#376250')
 R(-24,-37,6,1,'#5c8a6c');R(-26,-32,12,1,'#b48a51')
 if(cfg().lights){R(-25,-31,10,1,'#ffe3a2');penumbra(-20,-27,19,10,'#ffbb5054')}
 for(let j=0;j<3;j++){
 R(-13-j,-25+j,7,6,'#775339');R(-13-j,-25+j,6,5,'#c5a776')
 R(-12-j,-24+j,3,1,'#8a6c51')
 }
 R(-5,-29,8,11,'#463028');R(-6,-29,8,10,'#d9c599')
 R(-5,-28,5,1,'#a0533b');R(-5,-26,3,3,'#6c5846');dot(-4,-26,'#d3ad81')
 for(let j=0;j<4;j++)R(-5,-22+j,5-j%2,1,j%2?'#dbc69d':'#97836d')
 R(7,-28,4,1,'#c09254');R(6,-27,1,3,brass);R(11,-27,1,3,brass);R(7,-24,4,1,brass);R(7,-27,4,3,'#546159');dot(8,-27,'#b5b198')
 for(let k=0;k<4;k++)R(11+k,-24+k,2,2,'#34232a')
 R(16,-30,11,12,'#6c4030');R(16,-24,10,6,'#3e2524');R(17,-26,9,7,ink)
 R(18,-25,7,5,'#423639');R(19,-24,5,3,'#b68a54');R(20,-23,3,1,ink)
 R(16,-29,11,3,ink);R(17,-30,9,2,ink);R(18,-29,7,1,'#64534a')
 for(let x of [16,24])R(x,-27,3,2,'#241d26')
 for(let j=0;j<6;j++)dot(26+j%2,-25+j,'#271b22')
 for(let x of [-27,25]){R(x,-13,2,12,'#352025');R(x,-12,1,9,'#724633')}
}
function cabinet(x,y,w){
 panel(x,y-15,w,15,ink,'#98694d','#543331')
 R(x-1,y-15,w+2,3,'#88553f');R(x,y-15,w,1,'#af8055')
 R(x+1,y-12,w-2,1,'#261a22')
 drawer(x+2,y-11,w-4,8)
 for(let u of [x+1,x+w-4])R(u,y-3,3,3,'#291e24')
 R(x+5,y-4,w-10,1,'#40252b')
}
function wireless(){
 cabinet(277,157,28)
 panel(280,128,22,14,ink,'#82573a','#653934')
 R(282,130,18,10,'#39242a');R(283,131,8,8,'#b08253')
 for(let u=283;u<291;u+=2)R(u,131,1,8,'#52322e')
 R(292,131,7,4,'#83533e');R(293,132,5,2,SAVE.settings.music?'#edbb65':'#957454')
 dot(295,132,ink)
 for(let u of [292,297]){R(u,136,3,3,ink);R(u,136,2,2,'#a2744b');dot(u,136,'#dac49b')}
 for(let j=0;j<8;j++)R(296+I(j*.4),127-j,1,1,'#988476')
 if(SAVE.settings.music){let t=I(now/190)%8;R(286,125-t,1,4,brass);R(284,128-t,2,2,brass);R(287,125-t,2,1,brass)}
}
function fern(h){
 panel(-6,-9,12,9,ink,'#8e4939','#71332d')
 R(-5,-7,3,5,'#964e39');R(-7,-11,14,3,'#4e2a29');R(-6,-11,12,2,'#b26a49')
 for(let j=0;j<7+h.plant;j++){
 let u=(j%2?1:-1)*(3+j%7),v=-12-I(j*1.4)
 for(let k=0;k<9;k++)dot(u*k/9,-11+(v+11)*k/9,'#61724a')
 const wet=anim?.k==='plant'&&now-anim.start<1850
 g.save();g.translate(u+(wet?I(Math.sin(now*.016+j)):0),v);g.scale(u<0?-1:1,1)
 if(j>=7){R(0,-5,3,3,'#a45150');dot(1,-4,gold)}
 for(let k=0;k<6;k++){
 let y=I((k-2)*(k-2)/3)
 R(k-2,y-3,1,5,'#17282a');R(k-2,y-3,1,3,j%2?'#3e644d':'#355541');dot(k-2,y-3,'#617e57')
 }
 g.restore()
 }
}
function bathArt(){
 penumbra(25,131,15,3,'#130f1eb0')
 for(let x of [17,30]){R(x,128,3,4,ink);R(x+1,130,1,1,gold)}
 for(let j=0;j<9;j++){
 let w=11-I(j*j/25)
 R(25-w,121+j,2*w,1,ink);R(26-w,121+j,2*w-2,1,j<5?'#8c9ca1':'#667885')
 }
 R(13,120,24,4,'#d2c8b6');R(14,120,22,3,'#eee0c8');R(15,120,20,3,'#40586c');R(16,121,18,2,'#6698a8')
 R(18,125,2,2,'#b0bec0');R(15,115,1,6,gold);R(16,114,3,1,gold);R(18,115,1,2,brass)
 R(20+Math.sin(now*.003)*2,121,4,1,'#9fc2c6');toy('duck',31,122+I(Math.sin(now*.004)*.6))
}

// Холодный рассеянный свет и отдельные пятна света. Маска меняется только при переключении приборов.
const masks=new Map()
function midnight(h){
 const id=Number(!!h.fire)+2*Number(!!h.lights)
 if(!masks.has(id)){
 const mask=mkCanvas(320,192),old=g
 g=mask.getContext('2d')
 R(0,0,320,192,'#03091b8c')
 g.globalCompositeOperation='destination-out'
 penumbra(154,28,89,90,'#000000ba')
 penumbra(155,122,81,57,'#00000089')
 if(h.lights){
 penumbra(140,88,58,37,'#000000ff')
 penumbra(22,85,47,50,'#000000e0')
 }
 if(h.fire)penumbra(257,44,50,54,'#000000ff')
 g=old;masks.set(id,mask)
 }
 g.drawImage(masks.get(id),0,0)
}
function castShadows(){
 g.save()
 for(const o of items){
 if(o.soft||o.k==='door')continue
 const a=o.x-o.w*.46,b=o.x+o.w*.46,y=o.y,dx=(o.x-156)*.081,dy=o.k==='desk'?14:7
 g.beginPath();g.moveTo(a,y-4);g.lineTo(b,y-4);g.lineTo(b+dx,y+dy);g.lineTo(a+dx,y+dy);g.closePath()
 let grad=g.createLinearGradient(0,y-3,0,y+dy)
 grad.addColorStop(0,'#06061599');grad.addColorStop(1,'#090b1a16');g.fillStyle=grad;g.fill()
 }
 g.restore()
}
