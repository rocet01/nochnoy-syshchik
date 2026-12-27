// Рисуем внутри габаритов OT. Состояния предметов и точки осмотра принадлежат движку.
const sourceSizes={bookshelf:[42,47],shelf:[46,47],wardrobe:[34,47],sofa:[49,27],lamp:[16,35],desk:[60,38],plant:[22,28],fireplace:[50,37],clock:[20,44]}
function interior(cv,type,o,v,pal){
 const size=sourceSizes[type],w=cv.width-2,h=cv.height-2
 if(!size&&!['chair','coffee','bench','barrel','trash','bar','counter','bed','chest','dresser','nightstand','armchair','table','filecab'].includes(type))return false
 const target=cv.getContext('2d'),prev=g
 target.clearRect(0,0,w+2,h+2)
 target.save();target.translate(1,1);target.imageSmoothingEnabled=false
 try{
 const wd=pal?.wood||'#714737',f=pal?.fab||'#5c3842'
 if(fittings(type,w,h,pal||PAL.study,o,v))return true
 if(size){
 const [sw,sh]=size,tmp=mkCanvas(sw,sh);g=tmp.getContext('2d')
 furnitureArt(type,Math.ceil(sw/2),sh,{lights:true,fire:false,plant:0,scene:true,variant:v,fab:f})
 target.drawImage(tmp,0,0,w,h)
 g=target
 if(type==='desk'&&o?.state==='type'){
 panel(14,4,17,12,ink,'#765748','#39353e')
 R(17,1,11,7,'#e4cea7');R(18,3,7,1,'#978477');R(18,5,5,1,'#978477')
 R(15,8,15,2,ink)
 for(let i=0;i<6;i++)for(let j=0;j<2;j++)dot(17+i*2,11+j*2,ivory)
 }
 if(type==='desk'&&o?.state==='papers'){R(14,9,11,7,'#d8c399');R(15,10,8,1,'#806251');R(15,12,6,1,'#a28c72')}
 }else{
 g=target
 if(type==='bed'){
 panel(0,0,w,14,ink,sh(wd,.34),wd)
 for(let x of [3,17])panel(x,3,12,8,sh(wd,-.4),sh(wd,.22),sh(wd,-.14))
 R(1,12,30,39,'#89736a')
 for(let x of [2,16]){
 panel(x,13,14,10,'#866f67','#f3e3c7','#d6c8b1')
 R(x+2,20,10,1,'#c2ad99');R(x+2,15,2,1,'#f9e9cf')
 }
 R(1,23,30,27,f);R(2,23,28,4,sh(f,.23));R(2,27,28,1,sh(f,-.35))
 for(let x=3;x<30;x+=5){R(x,29,1,17,'#e0daba24');R(x+1,29,1,17,'#11092122')}
 for(let y of [39,43,45])R(2,y,28,1,sh(f,.3))
 panel(0,49,32,5,ink,sh(wd,.24),wd)
 }else if(type==='chest'){
 panel(0,2,w,h-2,ink,sh(wd,.3),wd)
 panel(1,0,w-2,9,ink,sh(wd,.55),sh(wd,.22))
 R(2,3,w-4,2,sh(wd,.33));R(1,h-3,w-2,2,sh(wd,-.25))
 for(let x of [4,w-7]){
 R(x,1,3,h-2,'#282738');R(x,2,1,h-4,'#595665')
 for(let y of [4,11,h-4])dot(x+1,y,'#b19b72')
 }
 panel(13,5,6,6,ink,gold,'#986842');R(14,9,4,5,gold);R(15,10,2,2,'#56382c')
 }else if(type==='armchair'){
 panel(0,0,16,21,ink,sh(f,.45),f);panel(2,2,12,10,sh(f,-.4),sh(f,.28),f)
 for(let x of [0,12]){R(x,12,4,9,sh(f,-.28));R(x,11,4,2,sh(f,.28));R(x,21,3,3,wd)}
 R(4,13,8,5,sh(f,.13));dot(5,6,ink);dot(10,6,ink)
 }else if(type==='table'){
 for(let x of [2,w-6]){R(x,10,4,12,ink);R(x+1,13,2,7,wd)}
 panel(0,0,w,15,ink,sh(wd,.4),wd);R(1,12,w-2,2,sh(wd,-.3))
 for(let j=0;j<4;j++)R(2+(j*13+v)%17,2+j*3,10,1,'#ffcc9919')
 if(v%3===1){
 R(2,1,28,10,'#b8a88e');R(14,1,4,10,'#793e3c')
 for(let x of [8,23]){R(x-3,4,7,4,'#94806f');R(x-2,3,5,5,'#ebd9b5');R(x-3,4,7,3,'#d6c7ad');R(x-1,5,3,1,'#af9d8a')}
 }else if(v%3===2){
 R(5,3,12,7,'#392535');R(5,3,11,6,'#764238');R(6,3,1,6,'#bc8152');R(8,4,6,1,brass)
 R(22,3,5,6,'#304d43');R(23,0,3,5,'#3d6153');R(22,5,5,2,ivory)
 }else{
 R(4,4,9,6,'#c4b190');R(5,5,5,1,'#7a6153');R(5,7,6,1,'#907561')
 R(21,6,6,4,'#472b28');R(21,4,5,5,'#c7ae85');R(22,4,3,2,'#543137')}
 }else{
 const metal=type==='filecab'
 panel(0,5,w,h-5,ink,sh(wd,.3),metal?'#3c424a':wd)
 for(let j=h-9;j>=5;j-=8){
 if(metal){panel(1,j,w-2,8,'#232731','#727176','#484d54');R(5,j+2,6,2,ivory);R(6,j+5,4,1,ink)}
 else drawer(1,j,w-2,8)
 }
 R(0,4,w,2,metal?'#727379':sh(wd,.25))
 if(type==='nightstand'){R(3,3,9,2,brass);R(7,0,1,4,brass);R(4,0,7,2,'#f2c578')}
 }
 }
 return true
 }finally{target.restore();g=prev}
}
function floorDetail(r,x,y){
 if(r.ext)return
 let X=x*16,Y=y*16,seed=mulberry32((x*13331+y*47)>>>0)
 switch(r.fl){
 case 'planks':case 'deck':case 'stage':case 'parquet':
 for(let j=0;j<16;j+=8){
 const u=X+I(seed()*9)
 P(X,Y+j,16,1,'#f4c5811e');P(X,Y+j+7,16,1,'#15112332')
 P(u,Y+j+2,5,1,'#1f162630');P(u+1,Y+j+3,3,1,'#d2a1631e')
 if(r.fl!=='parquet'&&(x+y+j/8)%3===0){P(X,Y+j,1,8,'#241b284c');P(X+2,Y+j+5,1,1,'#21192777')}
 }break
 case 'carpet':
 for(let i of [4,12])for(let j of [4,12]){
 P(X+i-1,Y+j,3,1,'#ffd89b19');P(X+i,Y+j-1,1,3,'#cb98551d');P(X+i,Y+j,1,1,'#160f2580')
 }break
 case 'metal':case 'concrete':
 P(X+1,Y+1,14,1,'#cbeafe1f');P(X+15,Y,1,16,'#1e1b3140')
 for(let i of [2,13])for(let j of [3,13]){P(X+i,Y+j,1,1,'#131a2980');P(X+i,Y+j+1,1,1,'#bbddeb42')}break
 case 'checker':case 'marble':case 'smalltile':
 P(X,Y+15,16,1,'#22192645');P(X+15,Y,1,16,'#22192645')
 for(let j=0;j<6;j++)P(X+3+j,Y+9-j,4,1,'#f3e5d211')
 break
 default:return
 }
 for(let k=0;k<10;k++)P(X+I(seed()*13),Y+I(seed()*15),1+I(seed()*2),1,k%2?'#e3c1980e':'#1813211f')
}
function trimWall(X,Y,r){
 if(r.ext)return
 P(X,Y+1,16,2,'#110e204d');P(X,Y+3,16,1,'#f5bb8221')
 P(X,Y+19,16,1,'#fdd69440');P(X,Y+21,16,1,'#23192862')
 P(X+1,Y+22,1,7,'#24152670');P(X+2,Y+23,1,5,'#eca97130')
 P(X+2,Y+28,12,1,'#da956027');P(X+14,Y+22,1,7,'#08071a66')
 for(let u of [3,12])P(X+u,Y+24,1,1,'#e2ad7155')
}
function border(X,Y,w,h){
 for(let j=9;j<h-7;j+=9)for(let i=9;i<w-7;i+=9){
 P(X+i-2,Y+j,5,1,'#21152666');P(X+i,Y+j-2,1,5,'#21152666')
 for(let a of [-1,1])for(let b of [-1,1])P(X+i+a,Y+j+b,1,1,'#edb46933')
 }
 for(let i=2;i<w-2;i+=5)for(let j of [2,h-3])P(X+i,Y+j,2,1,'#ffc37d85')
 for(let i=2;i<h-2;i+=5)for(let j of [2,w-3])P(X+j,Y+i,1,2,'#ffc37d85')
}
function threshold(X,Y){
 P(X-2,Y,36,13,'#17131f')
 P(X-1,Y,34,2,'#a1744b')
 for(let x of [1,17]){
 P(X+x,Y+2,14,10,'#684134');P(X+x+2,Y+3,10,8,'#352128');P(X+x+3,Y+4,8,6,'#895440');P(X+x+3,Y+5,8,5,'#533029')
 P(X+x+(x===1?11:1),Y+6,2,2,'#dbac60')
 }
 P(X+3,Y-9,26,8,'#472129');P(X+4,Y-8,24,6,'#793640')
 for(let j=0;j<7;j++)P(X+6+3*j,Y-7,1,4,'#c586544f')
}
