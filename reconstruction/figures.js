// Общий силуэт для улицы, кабинета и примерочной.
const frames=new WeakMap()
function figure(a,dir,f,detective=false){
 if(detective)return investigator(a,dir,f)
 const base=CHAR.frame(a,dir,f?Math.floor((f-1)/2):0)
 if(a.visor||a.anim||a.block||a.parrot||a.cane||a.tracksuit||a.lbeard||!a.coat)return base
 let set=frames.get(base)
 if(!set)frames.set(base,set={})
 if(set[f])return set[f]
 let cv=mkCanvas(18,32),ctx=cv.getContext('2d'),old=g
 g=ctx
 const left=['ul','dl','left'].includes(dir),side=['left','right'].includes(dir),rear=['up','ur','ul'].includes(dir),angle=dir.length===2
 const B=[0,-1,0,0,-1,-1,0,0,-1][f]||0
 const c=a.coat,d=sh(c,-.29),l=sh(c,.12),s=sh(c,-.48),p=a.pants||'#34303c',hand=a.skinD||'#ae7858'
 if(left){ctx.translate(18,0);ctx.scale(-1,1)}
 gait(f,side,angle,false,false,false,p)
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
 sleeves({side,angle,rear,step:f,c,d,light:l,dark:s,flesh:hand})
 if(a.apron){R(6,19,6,5,a.apron);R(6,19,6,1,sh(a.apron,.2))}
 if(a.collar){R(5,15,3,2,a.collar);R(10,15,3,2,a.collar)}
 R(5,14,8,2,d);R(5,14,7,1,l)
 if(a.scarf){R(5,13,8,2,'#8e3435');R(6,15,2,4,'#73343c')}
 ctx.resetTransform()
 let cut=15+([3,4,7,8].includes(f)?-1:0);ctx.drawImage(base,0,0,18,cut,0,15+B-cut,18,cut)
 g=old;set[f]=cv;return cv
}
