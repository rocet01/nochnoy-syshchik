const [castKeys,petAnchors,packedCast]=__CAST_DATA__,atlas=atob(packedCast),portraits3D=new Map(),animals3D=new Map()
function palette3D(c,skin,hair,shirt,pants,trim){
 return [c,skin||'#bba36f',hair||'#59372f',shirt||'#e4cfab','#191620','#dfaf64','#ad4441',pants||'#302c3a','#cd7971','#647d93',trim||sh(c,-.36)].map(v=>rgbOf(v))
}
function layer3D(buf,key,p,dx=0,dy=0,pattern=0){
 const start=castKeys[key]*1024
 if(!Number.isFinite(start))return
 const d=buf.data,W=buf.width
 for(let y=0;y<32;y++)for(let x=0;x<32;x++){
  const u=x+dx,v=y+dy
  if(u<0||u>=W||v<0||v>=32)continue
  let k=atlas.charCodeAt(start+x+32*y)
  if(!k)continue
  let id=(k>>4)-1,l=.49+I((k&15)*.36)*.122
  if(!id&&pattern){
   if(pattern===1&&((x%6-2)**2+(y%5-2)**2<3))id=10
   if(pattern===2&&(x+Math.floor(y/3))%4===0)id=10
   if(pattern===3){id=10;if((x*13+y*7)%29===2)id=5}
  }
  let col=p[id],j=(v*W+u)*4
  d[j]=col[0]*l;d[j+1]=col[1]*l;d[j+2]=col[2]*l+(1-l)*14;d[j+3]=255
 }
}
function remember3D(cache,key,cv){
 if(cache.size>=650)cache.delete(cache.keys().next().value)
 cache.set(key,cv);return cv
}
function castPet(i,s,x,y,flip,nap,moving){
 const tick=now/215
 if(i===5){
  for(let n=0;n<3;n++){
   const phase=tick*.23+n*3
   g.save();g.translate(I(x+Math.sin(phase)*10),I(y-2-6*n+Math.sin(phase*3)))
   g.scale(Math.cos(phase)>0?1:-1,1);g.drawImage(petFrame(i,s,(I(tick*2)+n)%4),-16,-32);g.restore()
  }
  return
 }
 const f=nap?5:moving||i===14?Math.floor(now/(i===14?94:105))%4:now%1800<490?4:0
 g.save();g.translate(I(x),I(y));g.scale(flip?-1:1,1)
 g.drawImage(petFrame(i,s,f),-16,-32)
 if(!nap&&!s.eyes&&i!==4&&(now+i*397)%3900<110){
  const [u,z]=petAnchors[i][f]
  for(const off of [7,8,14].includes(i)?[-2,2]:[1]){
   const y=-z-(i===7?3:1)
   R(u+off-1,y-1,2,2,dyes[s.tone]||colors[i]);R(u+off-1,y,2,1,ink)
  }
 }
 g.restore()
}
function petFrame(i,s,f){
 const key=[i,s.tone,s.school,s.hat,s.eyes,s.wear,s.skin,f].join('/')
 if(animals3D.has(key))return animals3D.get(key)
 const c=(i===5&&['','#5eb6bf','#d36a5c'][s.school])||dyes[s.tone]||colors[i]
 const cv=mkCanvas(32,32),ctx=cv.getContext('2d'),buf=ctx.createImageData(32,32)
 const p=palette3D(c,null,null,null,null,s.skin===3?'#424165':sh(c,-.37))
 layer3D(buf,'p'+i+'.'+f,p,0,0,s.skin)
 if(i!==5){
  const [x,z]=petAnchors[i][f]
  if(s.wear)layer3D(buf,'acc'+(3+s.wear),p,x-2,4-z+3)
  if(s.eyes)layer3D(buf,'acc'+(6+s.eyes),p,i===4?5:x+(i===8||i===14?0:1),i===4?-6:4-z-(i===7?2:1))
  if(s.hat)layer3D(buf,'acc'+s.hat,p,x,i===4?-7:-z-(i===7?1:0))
 }
 ctx.putImageData(buf,0,0)
 if(i!==5)outline(cv,'#171420')
 return remember3D(animals3D,key,cv)
}
function castPerson(a,dir,f,heroMode){
 const key=JSON.stringify([a,dir,f,heroMode])
 if(portraits3D.has(key))return portraits3D.get(key)
 const idx=({down:0,dr:1,dl:1,left:2,right:2,ur:3,ul:3,up:4})[dir]||0
 const flip=['left','ul','dl'].includes(dir),front=idx<2,side=idx===2
 const cv=mkCanvas(18,32),ctx=cv.getContext('2d'),buf=ctx.createImageData(18,32)
 const c=a.visor||a.coat||'#69564d',h=a.hat
 const kind=heroMode?Object.keys(COATS_SHOP).find(k=>COATS_SHOP[k]===c):''
 const shape=a.visor?'visor':a.block?'block':a.tracksuit||kind==='coat_tracksuit'?'sport':kind==='coat_space'?'suit':a.dress||kind==='coat_black_dress'?'dress':'coat'
 const p=palette3D(c,a.gloves?'#28242b':a.skin,a.hair,a.shirt,a.pants)
 const phase=f>=1&&f<=12?f:0,B=[1,4,5,8].includes(phase)?-1:0
 layer3D(buf,shape+idx+'.'+phase,p,-7)
 if(!a.visor){
  const hs=a.anim?a.anim:a.block?'block':castKeys[a.hs+idx]!==undefined?a.hs:HSM[a.hs]||'short'
  layer3D(buf,(castKeys[hs+idx]===undefined?'short':hs)+idx,palette3D(a.skin||c,a.skin,a.hair),-7,B)
  if(h)layer3D(buf,h.k+idx,palette3D(h.c||c,null,null,null,null,h.b),-7,B)
 }
 ctx.putImageData(buf,0,0)
 const r=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y+B,w,h)}
 if(!a.visor){
  const u=idx===0?9:idx===1?11:12,beard=a.hair||'#422a21'
  if(front||side){
   if(!a.anim&&h?.k!=='mask'){
    const shade=a.skinD||sh(a.skin||'#cc9261',-.26)
    if(side){
     r(10,9,3,1,beard);r(11,10,1,1,f===13?shade:ink)
     r(13,11,1,1,shade);r(11,12,2,1,a.lips?'#983646':beard)
     r(9,11,1,2,shade);r(8,10,1,1,shade)
    }else{
     r(u-3,9,2,1,beard);r(u+1,9,2,1,beard)
     r(u-2,10,1,1,ink);r(u+2,10,1,1,ink)
     r(u,10,1,2,shade);r(u-1,12,3,1,a.lips?'#953438':sh(shade,-.4))
     if(f===13)r(u-3,10,6,1,shade)
    }
   }
   if(a.glasses){r(u-4,9,side?5:7,1,ink);for(let dx of side?[-2]:[-3,1]){r(u+dx,10,3,1,'#443a3e');r(u+dx,10,1,1,'#c1bab0')}}
   if(a.eyepatch)r(u-3,9,3,3,ink)
   if(a.mustache||a.beard||a.lbeard)r(u-2,12,4,1,beard)
   if(a.beard||a.lbeard)r(u-3,13,5,a.lbeard?5:2,beard)
   if(a.pipe){r(u+1,12,4,1,ink);r(u+4,11,2,3,'#713c30');r(u+4,11,2,1,brass)}
   if(a.block&&a.we)r(u-2,10,4,1,'#e1ddc2')
   if(a.nose)r(u,10,2,3,a.skinD||'#a97754')
   if(a.tee||a.stripes){r(5,15,8,7,c);if(a.stripes)for(let j=0;j<4;j++)r(5,15+j*2,8,1,a.stripes)}
   if(a.qmark){r(8,16,2,1,ink);r(9,17,1,1,ink);r(8,18,1,1,ink);r(8,20,1,1,ink)}
   if(a.vest){r(5,16,3,6,a.vest);r(10,16,3,6,a.vest)}
   if(a.wscarf){r(5,14,8,2,ivory);r(6,15,2,6,ivory)}
   if(a.ring)r(14,21,1,1,brass)
   if(a.apron)r(5,18,8,6,a.apron)
   if(a.tie==='bow')r(7,15,4,2,ink)
   if(a.tie==='brooch')r(8,15,2,2,brass)
  }
  if(!side&&idx!==1&&idx!==3&&!a.dress&&shape!=='dress'){
   r(8,24,2,5,ink)
   if(phase===9){r(4,22,4,2,'#564e50');r(10,22,4,2,'#564e50')}
  }
  if(heroMode&&front&&shape==='coat'){
   r(5,16,1,7,sh(c,-.3));r(12,16,1,7,sh(c,-.43))
   r(8,18,1,1,ink);r(8,21,1,1,ink)
  }
  if(a.scarf){r(5,14,8,2,'#9b3b34');r(6,16,2,4,'#792e2f')}
  if(a.collar){r(5,14,3,2,a.collar);r(10,14,3,2,a.collar)}
  if(kind==='coat_tweed')for(let j=16;j<23;j++)for(let x=5+j%2;x<13;x+=3)r(x,j,1,1,'#cabf9b66')
  if(kind==='coat_red'){r(5,22,8,1,'#471c29');r(5,15,2,2,ink);r(11,15,2,2,ink)}
  if(kind==='coat_navy'){r(3,15,3,1,brass);r(12,15,3,1,brass);if(front)r(10,17,2,1,'#dfd7af')}
  if(front){
   if(kind==='coat_brown')for(let j=0;j<8;j++)r(11-I(j*.75),15+j,2,1,'#492d26')
   if(kind==='coat_green')for(let x of [5,10])r(x,18,3,2,'#35442c')
   if(kind==='coat_gray')r(10,17,2,1,'#e6d6ac')
   if(kind==='coat_black')for(let y of [17,19,22])for(let x of [7,10])r(x,y,1,1,brass)
  }
  if(a.cane)r(15,18,1,11,brass)
  if(a.parrot){r(14,11,3,5,'#4e8d54');r(13,12,2,1,brass);r(15,16,1,3,'#a0493b')}
 }
 outline(cv,'#16121c')
 if(!flip)return remember3D(portraits3D,key,cv)
 const mirror=mkCanvas(18,32),m=mirror.getContext('2d');m.translate(18,0);m.scale(-1,1);m.drawImage(cv,0,0)
 return remember3D(portraits3D,key,mirror)
}
