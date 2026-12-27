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
