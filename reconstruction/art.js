const furnitureImages={}
for(const [name,data] of Object.entries(__OFFICE_ASSETS__)){
 const im=new Image()
 im.onload=()=>{
  const canvas=document.createElement('canvas');canvas.width=64;canvas.height=56
  const ctx=canvas.getContext('2d')
  ctx.drawImage(im,0,0)
  const frame=ctx.getImageData(0,0,64,56),d=frame.data,src=d.slice()
  for(let i=0;i<d.length;i+=4){
   const edges=[i-256,i+256,i-4,i+4].filter(j=>src[j+3]>120)
   if(src[i+3]<120){
    if(edges.length)d.set([22,16,27,225],i)
    else d[i+3]=0
    continue
   }
   for(let c=0;c<3;c++){
    const v=src[i+c],avg=edges.reduce((a,j)=>a+src[j+c],v)/(1+edges.length)
    d[i+c]=Math.round((v*(name.includes('shelf')||name==='wardrobe'?1.32:1.04)+(v-avg)*.98)/12)*12
   }
   d[i+3]=255
  }
  ctx.putImageData(frame,0,0);furnitureImages[name]=canvas
 }
 im.src='data:image/png;base64,'+data
 furnitureImages[name]=im
}
function modelArt(type,x,y){
 const im=furnitureImages[type+(!cfg().lights&&['desk','lamp'].includes(type)?'_off':'')]
 if(!im?.width)return furnitureArt(type,x,y)
 g.drawImage(im,x-32,y-56)
}
let sash=0,hinge=0
function clearLine(a,b){
 const n=Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)*2)
 for(let i=1;i<=n;i++)if(!free(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false
 return true
}
function shorten(path,a){
 const out=[]
 for(let i=path.length-1;i>=0;){
  let j=0
  while(j<i&&!clearLine(a,path[j]))j++
  a=path[j];out.push(a);i=j-1
 }
 return out.reverse()
}
function resumeCase(){
 UI.closeModal(true)
 if(ENG.player)ENG.player.app=playerApp()
 STATE.screen='scene';UI.render()
}
