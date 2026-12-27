// 0 — покой, 1–8 — шаги, 9 — диван, 10–12 — движение руки, 13 — моргание.
const wardrobeFrames=new Map()
function investigator(a,dir,f){
 const key=[a.hat?.k,a.hat?.c,a.coat,a.glasses,a.beard,a.mustache,a.pipe,a.scarf,dir,f].join('/')
 if(wardrobeFrames.has(key))return wardrobeFrames.get(key)
 const old=g,cv=mkCanvas(18,32)
 g=cv.getContext('2d')
 try{
 const side=dir==='left'||dir==='right',rear=['up','ul','ur'].includes(dir),angle=dir.length===2
 if(['left','ul','dl'].includes(dir)){g.translate(18,0);g.scale(-1,1)}
 const sit=f===9,reach=f>=10&&f<=12?f-9:0,step=f>=1&&f<=8?f:0
 const stride=[0,0,2,3,1,0,-2,-3,-1][step],rise=[0,1,0,0,1,1,0,0,1][step]
 const c=a.coat==='#a8844e'?'#987856':sh(a.coat,-.08),d=sh(c,-.29),dark=sh(c,-.5),light=sh(c,.18)
 const kind=Object.keys(COATS_SHOP).find(k=>COATS_SHOP[k]===a.coat)
 const work=kind==='coat_space',sport=kind==='coat_tracksuit',goth=kind==='coat_black_dress'
 const flesh='#ce9b75',warm='#e3b68c',shade='#98634e',hair='#3a2727',p=work||sport?d:'#34313b'
 gait(step,side,angle,sit,work,sport,p)
 g.translate(0,-rise+(reach===3?1:0))
 const x=side?5:4,w=18-2*x,end=sit?23:sport?21:work?22:24
 R(x,14,w,end-13,ink);R(x+1,14,w-2,end-14,c)
 R(x+1,15,1,end-15,light);R(x+w-3,14,2,end-14,d);R(x+1,end-1,w-2,1,dark)
 let mid=side?11:angle?10:9
 if(rear){
 R(x+1,15,w-2,2,d);R(x+2,16,w-4,1,light);R(mid-1,18,1,end-18,d)
 }else if(!side){
 R(mid-2,14,4,4,'#d9c8a4');R(mid-1,15,2,5,'#673031')
 for(let j=0;j<4;j++){R(mid-4+I(j*.6),14+j,2,1,goth?'#bdb9ab':light);R(mid+2-I(j*.6),14+j,2,1,goth?'#dfd6c6':d)}
 R(mid,19,1,end-19,dark)
 }
 if(kind==='coat_tweed')for(let j=15;j<23;j++)for(let u=x+1+j%2;u<13;u+=3)dot(u,j,'#cdc39661')
 if(work||sport){
 R(x+1,15,w-2,6,c);R(mid,15,1,6,'#242633')
 if(!rear){R(x+1,16,3,2,'#b4c2b4');dot(x+2,17,ink)}
 if(work){R(x+1,19,w-2,2,'#52494a');R(mid-1,19,2,1,ivory)}
 }else{
 R(x+1,20,w-2,1,dark);R(mid-1,20,2,1,gold)
 for(let j of [18,22])dot(mid-2,j,'#392c2a')
 if(!side){R(5,21,2,1,d);R(11,21,2,1,d)}
 }
 if(!work&&!sport&&!sit){
 const wind=step?I(Math.abs(stride)*.55):0
 if(side){
 R(5-wind,21,6+wind,3,d);R(5-wind,23,5+wind,1,dark)
 R(6-wind,20,1,3,c);R(11,15,1,4,light)
 }else{
 for(let j of [-1,1]){
 let hem=20+Number(j*stride>0)
 R(4+(j+1)*4,hem,2,4,c);R(4+(j+1)*4,hem+3,2,1,d)
 }
 }
 }
 sleeves({side,angle,rear,step,reach,sit,work,sport,c,d,light,dark,flesh})
 if(!side&&!rear){
 if(kind==='coat_navy'){R(3,15,3,1,gold);R(12,15,3,1,gold);R(10,17,2,1,'#b9ab80')}
 if(kind==='coat_green'){R(5,18,3,2,d);R(10,18,3,2,d);dot(6,18,gold);dot(11,18,gold)}
 if(kind==='coat_black'){for(let y of [17,19,22]){dot(7,y,'#99867a');dot(10,y,'#99867a')}}
 if(kind==='coat_brown')for(let j=0;j<8;j++){R(11-I(j*.75),15+j,2,1,'#462a22');dot(11-I(j*.75),15+j,'#856448')}
 if(kind==='coat_red'){R(5,14,2,3,'#47202b');R(11,14,2,3,'#47202b');R(5,22,8,1,d)}
 if(kind==='coat_gray'){R(10,17,2,1,ivory);R(5,20,8,1,'#444654')}
 }
 if(a.scarf){R(5,14,8,2,'#963a36');R(6,16,2,4,'#68262b');dot(7,19,'#d39373')}
 const off=side?2:+angle
 R(4,7,10,6,ink);R(5,10,8,5,ink);R(5,7,8,6,hair);R(6,6,6,1,hair)
 if(!rear){
 const u=side?8:angle?6:5
 R(u,8,13-u,6,shade);R(u+1,9,12-u,4,flesh)
 R(u,8,13-u,1,'#734737')
 R(u-1,10,1,2,shade);dot(u-1,10,flesh)
 R(u+1,9,2,1,hair);dot(u+2,10,ink)
 if(side){
 R(12,10,2,2,warm);dot(13,11,'#b17954');R(10,12,3,1,'#773f33');R(10,13,3,1,'#b37952')
 R(6,8,2,2,hair);R(8,11,1,2,'#744534')
 }else{
 R(11,9,2,1,hair);dot(11+Number(angle),10,ink)
 R(9+Number(angle),10,1,2,'#ad6b48');dot(10+Number(angle),11,warm)
 R(8+Number(angle),12,3,1,'#784737');R(7+Number(angle),13,4,1,'#c58a65')
 }
 if(f===13)R(u+1,10,12-u,1,shade)
 if(a.glasses){R(u,9,13-u,1,ink);R(u+1,10,3,1,'#56535a');dot(u+1,10,'#a9aea5');if(!side)R(11,10,2,1,'#555461')}
 if(a.mustache||a.beard)R(u+2,12,4,1,hair)
 if(a.beard){R(u,12,2,2,hair);R(u+1,13,12-u,2,hair);dot(u+2,13,'#604139')}
 if(a.pipe){R(11,12,5,1,'#26141a');R(15,11,2,3,'#673831');R(15,11,2,1,brass)}
 }else{R(6,12,6,2,'#291e21');R(5,14,8,1,d)}
 if(!["tophat","wiz"].includes(a.hat?.k))g.translate(0,-1)
 headwear(a.hat,side,rear)
 wardrobeFrames.set(key,cv);return cv
 }finally{g=old}
}
function headwear(h,side,rear){
 if(!h){R(5,5,7,4,'#322324');R(6,4,5,1,ink);R(6,5,3,1,'#604135');R(4,7,2,4,'#261b20');return}
 const c=h.c,b=h.b||sh(c,-.36),hi=sh(c,.19),lo=sh(c,-.32)
 const brim=(u,y,w)=>{R(u,y,w,2,ink);R(u+1,y,w-2,1,c)}
 switch(h.k){
 case 'fedora':
 R(4,4,10,5,ink);R(5,3,8,2,ink);R(5,4,8,4,c);R(5,4,3,1,hi);R(8,4,3,1,lo);R(11,5,2,2,lo)
 R(5,6,8,2,b);dot(6,7,'#99815d');brim(side?3:2,8,14);R(5,9,8,1,'#241c2630');break
 case 'tophat':panel(4,0,10,9,ink,hi,c);R(5,6,8,2,b);brim(2,8,14);break
 case 'flat':R(4,6,10,3,ink);R(5,5,7,3,c);R(6,4,4,1,hi);R(11,6,3,2,lo);brim(side?9:4,8,side?8:10);break
 case 'beret':R(3,6,11,3,ink);R(3,5,10,3,c);R(5,4,6,1,hi);R(4,7,9,1,lo);dot(8,3,b);break
 case 'deer':R(4,6,10,3,ink);R(5,5,8,3,c);R(7,4,4,2,b);brim(2,8,14);for(let i of [5,8,11])R(i,5,1,3,b);R(4,8,2,3,lo);break
 case 'wiz':for(let j=0;j<8;j++){let w=1+I(j*.6);R(11-I(j*.3)-w,j,w*2,1,c)}brim(1,8,16);R(5,7,8,1,b);dot(10,4,b);dot(8,6,ivory);break
 case 'cap':R(3,5,12,3,c);R(5,4,8,1,hi);R(4,7,10,2,'#222634');R(8,6,2,2,b);R(5,9,8,1,ink);break
 case 'ushanka':R(3,5,12,4,c);R(4,4,10,2,c);R(5,5,8,3,b);R(3,7,2,5,lo);R(13,7,2,5,lo);dot(9,6,gold);break
 }
}

function gait(step,side,angle,sit,work,sport,p){
 // Колено остаётся под плащом. Смещается ступня, а не вся штанина.
 const legs=[]
 for(let j of [-1,1]){
 const hip=7+j*(side?1:2)
 if(sit){R(hip,22,4,6,ink);R(hip+1,22,2,4,p);R(hip,26,4,2,ink);R(hip,26,3,1,'#595055');continue}
 const phase=step?(step-1+(j<0?4:0))%8:0
 const lift=step?[1,1,0,0,0,0,0,1][phase]:0
 const offset=step?[0,2,3,2,0,-2,-3,-2][phase]:0
 const foot=side?7+offset+(step?0:2*j):hip+(angle?I(offset*.35):0)
 const knee=side?7+I(offset*.45)+lift+(step?0:j):hip
 const ankle=27-lift
 const rows=[]
 for(let y=20;y<=ankle;y++){
 const u=I(y<24?hip+(knee-hip)*(y-20)/4:knee+(foot-knee)*(y-24)/(ankle-24))
 rows.push([u,y])
 }
 legs.push({j,foot,ankle,rows})
 }
 for(const leg of legs){
 for(let [u,y] of leg.rows)R(u,y,4,1,ink)
 R(leg.foot,leg.ankle,side?5:4,2,ink)
 }
 for(const {j,foot,ankle,rows} of legs){
 const cloth=work||sport?p:sh(p,j===1?.13:.075)
 for(let [u,y] of rows){
 if(y===ankle)continue
 R(u+1,y,2,1,cloth)
 if(y===25)dot(u+1,y,sport?'#b5afa0':sh(cloth,.14))
 else if(sport)dot(u+1,y,'#b5afa0')
 }
 R(foot+1,ankle,side?3:2,1,'#735d50')
 dot(foot+(side?3:1),ankle,'#907461')
 }
}

function sleeves({side,angle,rear,step,reach=0,sit=false,work=false,sport=false,c,d,light,dark,flesh}){
 const swing=[0,0,-1,-3,-2,0,2,3,1][step]
 for(let j of side?[0]:[-1,1]){
 let u=side?7:7+j*5,rate=reach&&j>=0?reach:0
 let wrist=side?u+swing+rate:u+(sit?-j*2:angle?I(swing*j*.45):0)
 let lift=side?I(Math.abs(swing)*.45):Math.max(0,I(j*swing*.6))
 let end=21-lift-rate-(sit?1:0)
 let elbow=I((u+wrist)/2)-(side?1:0)
 for(let y=15;y<=end+1;y++){
 let px=y<=17?I(u+(elbow-u)*(y-15)/2):I(elbow+(wrist-elbow)*Math.min(1,(y-17)/Math.max(1,end-17)))
 let col=j>0?d:c
 R(px,y,4,1,side?dark:ink)
 if(y===end+1)continue
 if(y===end){R(px+1,y,2,1,rear?sh(flesh,-.2):flesh);continue}
 R(px+1,y,2,1,y===15?light:y===end-1?dark:col)
 if(y===17)dot(px+1,y,d)
 if(sport)dot(px+1,y,ivory)
 if(work&&y===16)R(px+1,y,2,1,ivory)
 }
 }
}
