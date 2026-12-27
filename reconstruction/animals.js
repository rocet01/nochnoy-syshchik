// Координаты отсчитываются от лап. Примерка и комната используют одинаковые позы.
function oval(x,y,rx,ry,c){
 for(let j=-ry;j<=ry;j++){let r=Math.floor(rx*Math.sqrt(1-(j/(ry+.24))**2));R(x-r,y+j,r*2+1,1,c)}
}
function creature(i,s,walking,nap){
 const a=dyes[s.tone]||colors[i],b=sh(a,-.3),hi=sh(a,.18),iv='#d8c3a0'
 const t=now*.005,w=I(Math.sin(t+i)),stride=walking?I(Math.sin(now*.023)):0
 const blink=nap||(now+i*397)%3990<105
 const wing=i===14,owl=i===8,frog=i===7,small=i===12||i===13
 const headX=wing||owl?0:i===4?5:small?2:4
 const headY=wing?-9:owl?-11:frog?-6:i===11?-5:i===4?-7:small?-7:i===9?-5:-9
 function eye(u,v){
 if(blink){R(u-1,v,2,1,ink);return}
 R(u,v,1,2,ink);dot(u,v,'#231921');dot(u-1,v,hi)
 }
 if(nap&&!wing&&!owl&&i!==4)g.translate(0,1)
 if(i===4){
 R(-8,-2,16,2,b);R(-6,-3,14,2,'#ac956e')
 oval(-2,-6,5,5,ink);oval(-2,-6,4,4,a);oval(-2,-6,3,3,b);oval(-2,-6,2,2,hi)
 R(-3,-7,3,2,b);dot(-2,-6,a);R(-6,-8,2,2,hi)
 R(3,-7,4,6,'#a3946b');R(5,-7,2,5,'#c6af7c')
 for(let x of [4,7]){R(x,-9+w,1,4-w,'#a3946b');dot(x,-10+w,ink)}
 }else if(wing||owl){
 if(wing)for(let j of [-1,1]){
 g.save();g.scale(j,1)
 for(let n=0;n<10;n++){
 let y=nap?-9+n*.4:-9+n*(Math.sin(t*2.7)*.64-.34)
 let h=nap?6:6-n%4
 R(n+3,y,1,h,ink);R(n+3,y+1,1,h-2,b);dot(n+3,y,hi)
 }
 g.restore()
 }
 oval(0,-5,owl?5:3,5,ink);oval(0,-5,owl?4:2,4,b)
 oval(0,-5,2,3,iv)
 if(owl)for(let j of [-1,1]){R(j*2-1,-1,3,1,gold);R(j*4,-9,1,6,a);dot(j,-4,b)}
 }else{
 let leg=i===11||i===9||small||frog?2:4
 if(nap)leg=1
 if(i===1||i===6||i===10){
 for(let n=6;n>=0;n--){
 let v=-5-n*.65+w*n*.28,u=-5-n*.68,m=i===1?1:i===6?3:2
 R(u-m,v-m,2*m+1,2*m+1,ink)
 R(u-m+1,v-m+1,2*m-1,2*m-1,i===10?(n%4<2?ink:a):n>4?iv:a)
 }
 }
 if(i===13){oval(-6,-8+w,4,7,ink);oval(-6,-8+w,3,6,a);oval(-5,-7+w,2,4,b);R(-6,-13+w,3,2,hi)}
 if(i===3){R(-8,-8,3,1,b);R(-9,-7,2,2,a);dot(-8,-6,b)}
 for(let j of [-1,1])for(let n=0;n<2;n++){
 let u=j*(small?2:4)-1+n+(n?1:-1)*stride*j
 R(u,-leg-1,2,leg+1,ink);R(u,-leg,1,leg-1,n?a:b);dot(u+1,nap?-1:0,i===3?ink:iv)
 }
 let cx=-1,cy=-leg-2,rx=small?4:6
 oval(cx,cy,rx,4,ink);oval(cx,cy,rx-1,3,a);R(cx-3,cy-2,5,1,hi);R(cx-3,cy+2,6,1,i===3?b:iv)
 if(i===2){oval(-3,-5,4,4,b);oval(-3,-5,3,3,a);oval(-7,-5,1,1,iv);R(-5,-1,5,1,iv)}
 if(i===9)for(let j=-6;j<=1;j++){
 let y=-7+I(Math.abs(j+2)*.5)-Math.abs(j%2)
 R(j,y,1,5,j%2?b:'#594039');dot(j,y,hi)
 }
 if(i===11){
 oval(-2,-6,6,5,ink);oval(-2,-6,5,4,'#48543b')
 for(let n of [-5,-2,1]){R(n,-7,2,3,a);dot(n,-8,hi)}
 R(-7,-4,11,1,'#b1a370')
 }
 if(frog){oval(-4,-3,3,2,b);R(-6,-1,6,1,a);R(2,-3,2,3,b)}
 }
 g.translate(headX,headY+(nap?2:walking?Math.abs(stride):0))
 if(i!==4){
 const r=owl?6:wing?4:small||i===11||i===9?3:4
 if(i===2)for(let j of [-1,1]){
 let u=j*2-1
 R(u,-11,3,9,ink);R(u,-10,2,8,a);R(u+1,-9,1,6,'#bb857d')
 }
 if([3,6,10,13,14,8].includes(i))for(let j of [-1,1]){
 R(j*3-1,-5,3,4,b);R(j*3,-6,1,4,i===6?ink:hi)
 }
 if(i===12){oval(-2,-3,2,2,b);dot(-2,-4,'#c88c7b')}
 oval(0,0,r,4,ink);oval(0,0,r-1,3,a)
 if(i===1){oval(-3,0,2,4,ink);oval(-3,0,1,3,b);dot(-3,-2,hi)}
 if(i===10)R(-2,-1,6,2,'#282532')
 if(owl||wing){
 for(let j of [-1,1]){oval(j*2,0,2,2,owl?iv:b);eye(j*2,-1);if(wing)dot(j,2,iv)}
 R(0,1,1,2,owl?gold:'#cf8986')
 }else if(frog){
 for(let j of [-1,1]){oval(j*2,-3,2,2,b);eye(j*2,-4)}
 R(-2,1,5,1,iv)
 }else{
 let muzzle=i===6||i===9?5:4
 R(1,1,muzzle,2,i===3?'#b96562':iv);dot(muzzle,1,i===12?'#873f46':ink)
 if(i===3){R(3,0,3,3,'#c96e6c');dot(4,1,'#633738')}
 eye(1,-1)
 }
 if(s.skin===1)oval(-2,-2,1,1,b)
 if(s.skin===2)for(let n of [-2,0,2])R(n,-3,1,2,b)
 if(s.skin===3){R(-3,-3,6,2,'#373654');dot(-1,-3,iv)}
 if(s.wear){R(-4,3,6,2,['','#953638','#38576a','#b6884b'][s.wear]);dot(0,4,gold);if(s.wear!==2)R(-2,5,2,2,'#763c39')}
 if(s.eyes)for(let j of s.eyes===1?[-2,2]:[2]){R(j-1,-2,3,1,ink);R(j-1,-1,3,1,'#48505b');dot(j,-1,iv)}
 }
 const top=i===4?-3:frog?-5:-4
 if(s.hat===1){R(-4,top-1,2,3,'#ae4149');R(-1,top-1,2,3,'#ae4149');dot(-2,top,gold)}
 if(s.hat===2){panel(-3,top-4,6,5,ink,'#575161','#2a293b');R(-2,top-1,4,1,brass);R(-4,top,8,1,ink)}
 if(s.hat===3){oval(0,top,4,1,'#883741');R(-3,top-1,5,1,'#b75354');dot(-1,top-2,brass)}
}
