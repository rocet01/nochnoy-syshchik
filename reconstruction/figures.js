// Общий силуэт для улицы, кабинета и примерочной.
const frames=new WeakMap()
function figure(a,dir,f,detective=false){
 const base=CHAR.frame(a,dir,f)
 if(a.visor||a.anim||a.block||a.parrot||a.cane||a.tracksuit||a.lbeard||!a.coat)return base
 let set=frames.get(base)
 if(!set)frames.set(base,set={})
 if(set[+detective])return set[+detective]
 let cv=mkCanvas(18,32),ctx=cv.getContext('2d'),old=g
 g=ctx
 const left=['ul','dl','left'].includes(dir),side=['left','right'].includes(dir),rear=['up','ur','ul'].includes(dir),angle=dir.length===2
 const stride=[0,1,0,-1][f%4]||0,B=stride?-1:0
 const c=detective&&a.coat===COATS_SHOP.coat_trench?"#937450":a.coat,d=sh(c,-.29),l=sh(c,.12),s=sh(c,-.48),p=a.pants||'#34303c',hand=a.skinD||'#ae7858'
 if(left){ctx.translate(18,0);ctx.scale(-1,1)}
 for(let j of [-1,1]){
 let x=7+j*(side?1:2)+(angle||side?j*stride*2:0),y=j*stride===1&&!side?27:29
 R(x,y-7,4,7,ink);R(x+1,y-6,2,4,p);R(x+(side?1:0),y-2,4,2,ink);R(x+1,y-2,2,1,'#47363a')
 }
 ctx.translate(0,B)
 let w=side?4:5
 R(10-w,13,w*2-2,3,ink);R(9-w,15,w*2,10,ink);R(10-w,15,w*2-2,9,c)
 R(10-w,16,1,8,d);R(7+w,15,1,9,s);R(10-w,23,2*w-3,1,d)
 if(!rear&&!side){
 let x=8+Number(angle)
 R(x-1,14,4,4,a.shirt||ivory);R(x,15,2,6,a.tie?'#753434':d)
 for(let k=0;k<4;k++){R(x-4+I(k/2),14+k,2,1,l);R(x+3-I(k/2),14+k,2,1,d)}
 R(x+1,19,1,4,d);dot(x-1,19,ink);dot(x-1,22,s)
 }else if(rear){
 R(5,15,8,1,l);R(7,16,4,1,d);R(8,21,1,3,d)
 }else R(11,14,1,6,l)
 R(10-w,20,w*2-2,1,s);R(9+(side?2:0),20,2,1,gold)
 for(let j of side?[0]:[-1,1]){
 let x=7+j*5+(side?-2*stride:0),y=15+(j*stride>0?1:0)
 R(x,y,4,8,ink);R(x+1,y,2,6,j===1?d:c);R(x+1,y,2,1,l);R(x+1,y+4,2,1,s);R(x+1,y+6,2,1,hand)
 }
 R(5,14,8,2,d);R(5,14,7,1,l)
 if(a.scarf){R(5,13,8,2,'#8e3435');R(6,15,2,4,'#73343c')}
 ctx.resetTransform()
 if(!detective||a.hat?.k!=='fedora'){
 ctx.drawImage(base,0,0,18,15+B,0,0,18,15+B)
 }else{
 if(left){ctx.translate(18,0);ctx.scale(-1,1)}
 ctx.translate(0,B)
 const hat=sh(a.hat.c,-.22),hair=a.hair,x=side?2:+angle
 R(4,7,10,7,ink);R(5,8,8,5,hair)
 if(!rear){
 R(6+x,9,7-x,5,a.skin);R(6+x,9,7-x,1,hand);R(6+x,13,7-x,1,hand);R(7+x,14,5,1,'#5d392c');dot(9+x,13,'#84513d')
 R(5+x,11,1,2,hand);R(7+x,10,1,2,ink);dot(9+x,11,hand)
 if(!side)R(11+x,10,1,2,ink);else R(13,11,1,2,a.skin)
 if(a.glasses){R(6+x,10,7-x,1,ink);R(6+x,11,3,1,'#4c4956');dot(7+x,11,ivory)}
 if(a.beard||a.mustache)R(7+x,12,5,a.beard?2:1,hair)
 if(a.pipe){R(11,13,5,1,ink);R(15,12,2,2,'#673831')}
 }
 R(4,4,10,5,ink);R(5,3,8,2,ink);R(5,4,8,4,hat);R(6,4,3,1,sh(hat,.24));R(11,4,2,3,sh(hat,-.28))
 R(5,6,8,2,a.hat.b||ink);R(2,8,14,2,ink);R(3,8,12,1,sh(hat,.08));R(4,7,3,1,hat);dot(10,7,'#967951')
 if(!rear){
 R(6+x,10,7-x,1,'#201824a5');R(6+x,11,2,2,'#38232b80')
 R(8+x,13,3,1,'#3c26275a');dot(10+x,12,'#e8b57e')
 }
 R(4,15,2,6,'#0a0e2044');R(5,22,8,2,'#14122433')
 
 }
 g=old;set[+detective]=cv;return cv
}

// Кот в масштабе кабинета. Лапы шагают попарно, хвост двигается отдельно.
function tabby(s,x,y,flip,sleep,moving){
 let a=dyes[s.tone]||'#a96e42',b=sh(a,-.32),c=sh(a,.22),w='#c8b293'
 let t=now*.005,blink=now%3650<155
 g.save();g.translate(x,y);g.scale(flip?-1:1,1)
 if(sleep&&!moving){
 R(-6,-4,12,4,ink);R(-5,-6,9,5,ink);R(-4,-5,8,4,a);R(-5,-4,10,3,b)
 R(-6,-2,9,1,c);R(1,-5,5,3,a);R(1,-6,1,2,b);R(5,-6,1,2,b);R(2,-4,3,1,ink);R(4,-2,2,1,w)
 g.restore();return
 }
 const pace=moving?I(Math.sin(now*.025)):0
 for(let k=0;k<4;k++){
 let u=[-5,-3,1,3][k]+(k%3?-pace:pace)
 R(u,-4,2,4,ink);R(u,-3,1,2,b);dot(u,-1,w)
 }
 for(let j=0;j<8;j++){
 let u=-6-Math.min(2,j)+(j>4?I(Math.sin(t)*1.3):0)
 R(u-1,-6-j,3,3,ink);R(u,-5-j,1,2,j>5?w:j%3?a:b)
 }
 R(-6,-7,11,5,ink);R(-5,-8,9,4,ink);R(-5,-6,9,3,a);R(-4,-7,7,1,c)
 for(let j of [-4,-2,0])R(j,-7,1,j===-2?3:2,b)
 R(1,-5,3,3,w)
 let h=moving?Number(pace===0):Number(Math.sin(t*.48)>.92)
 g.translate(0,h)
 R(0,-11,8,6,ink)
 for(let u of [0,5]){R(u,-13,3,4,ink);R(u+1,-12,1,2,c)}
 R(1,-10,6,5,a);R(1,-11,6,1,c);R(3,-11,1,2,b)
 R(2,-7,5,2,w);dot(4,-7,'#814944')
 for(let u of [2,6]){R(u,-9,1,blink?1:2,ink);if(!blink)dot(u,-9,'#292129')}
 if(s.skin===1)R(0,-11,3,2,b)
 if(s.skin===2)for(let u of [-3,-1,1])R(u,-6,1,3,b)
 if(s.skin===3){R(1,-11,6,2,'#383752');dot(5,-10,cream)}
 if(s.wear){R(0,-5,5,1,['','#a73838','#395973','#bc8748'][s.wear]);dot(3,-4,brass)}
 if(s.eyes)for(let u of s.eyes===1?[1,5]:[5]){R(u,-9,3,1,'#483136');R(u,-8,3,1,ink);dot(u+1,-9,'#879790')}
 if(s.hat===1){R(0,-13,2,2,'#b83847');R(3,-13,2,2,'#b83847');dot(2,-12,brass)}
 if(s.hat===2){box(1,-16,6,5,'#484058');R(0,-12,8,1,ink);R(2,-13,4,1,brass)}
 if(s.hat===3){R(1,-13,6,2,'#a44040');R(2,-14,4,1,'#bf6047')}
 g.restore()
}
