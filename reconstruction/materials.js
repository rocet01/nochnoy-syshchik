// Пиксельные детали наносятся один раз в момент построения спрайта.
function material(cv,type,v,pal){
 let x=cv.getContext('2d'),w=cv.width-2,h=cv.height-2
 x.save();x.translate(1,1);x.globalCompositeOperation='source-atop'
 let r=(a,b,c,d,e)=>{x.fillStyle=e;x.fillRect(I(a),I(b),I(c),I(d))}
 let hi='#efbc7b55',lo='#1a101b66',line='#311e24',trim='#b48154'
 function panel(a,b,c,d){
 r(a,b,c,d,lo);r(a+1,b+1,c-2,d-2,'#c392652c');r(a,b+d-1,c,1,hi);r(a+c-1,b,1,d,hi)
 }
 if(['desk','dresser','buffet','counter','table','bookshelf','wardrobe','chest','crate','filecab','clock','shelf'].includes(type)){
 let seed=mulberry32(v+28)
 for(let i=0;i<Math.floor(w*h/27);i++)r(seed()*(w-5),seed()*h,1+seed()*5,1,i%3?'#ffd3950f':'#17091720')
 }
 if(type==='chest'){
 for(let i of [4,w-7]){r(i,0,3,h,'#303141');r(i,1,1,h-2,'#454759');r(i+1,4,1,1,brass);r(i+1,h-4,1,1,brass)}
 r(w/2-3,5,6,5,line);r(w/2-2,6,4,2,trim);r(w/2-1,9,3,4,brass);r(w/2,10,1,2,line)
 }
 if(type==='wardrobe')for(let j=0;j<2;j++){panel(2+j*w/2,5,w/2-5,18);panel(2+j*w/2,26,w/2-5,13);r(w/2-3+j*5,22,2,4,brass);r(0,2,w,1,lo)}
 if(type==='desk'){
 for(let i of [2,w-14])for(let j of [15,21]){panel(i,j,12,5);r(i+4,j+2,4,1,trim)}
 r(0,13,w,1,hi);r(3,9,9,1,'#9a8f79');r(4,7,8,2,'#ddccaf');r(5,8,5,1,'#947764')
 r(w-13,11,8,1,trim);r(w-10,5,1,6,brass);r(w-14,3,10,2,'#255048');r(w-13,5,8,1,'#eec47f')
 }
 if(type==='sofa'){
 r(1,1,w-2,1,hi);r(5,10,w-10,1,lo)
 for(let i=5;i<w-4;i+=6){r(i,5,2,2,lo);r(i+1,6,1,1,hi);r(i,19,1,1,brass)}
 r(6,5,8,7,'#52333a');r(7,5,7,6,'#975853');r(8,6,5,1,hi);r(10,8,1,1,lo)
 for(let i of [0,w-5]){r(i,7,5,2,hi);r(i,15,5,1,lo);r(i+2,17,1,2,trim)}
 r(1,h-5,w-2,1,lo)
 }
 if(type==='lamp')for(let i=4;i<14;i+=3)r(i,1,1,7,'#66392038')
 if(type==='bookshelf'||type==='shelf'){for(let i=2;i<w-2;i+=5)for(let v=5;v<h;v+=12){r(i,v,2,1,'#fff1ac66');r(i,v+3,2,1,lo)}}
 if(type==='crate'){panel(1,4,w-2,h-6);for(let u=1;u<w-1;u++){r(u,h-3-Math.floor(u*(h-8)/w),1,2,'#856047');if(u===2||u===w-3)r(u,5,1,1,brass)}}
 if(type==='fireplace'){r(0,3,w,1,lo);r(1,5,w-2,1,hi);for(let i of [3,w-8])for(let j=10;j<h;j+=6){r(i,j,5,1,lo);r(i,j+1,5,1,hi)}}
 if(type==='bed'){r(2,21,w-4,1,lo);for(let y=25;y<h-4;y+=5)r(2,y,w-4,1,'#ebe2cb18');r(3,13,10,1,'#fff4eb6b');r(2,h-7,w-4,1,hi)}
 if(type==='person'){
 r(4,21,10,1,lo);r(6,20,3,1,'#ccaa6855')
 for(let j=17;j<24;j+=3)r(8,j,1,1,'#f4d29385')
 r(2,23,2,1,lo);r(14,23,2,1,lo)
 }
 x.restore()
}
function litter(x,M,cx,cy,t){
 if(!M.scraps){
 M.scraps=[];let seed=mulberry32(strHash(M.loc)+48)
 for(let room of M.rooms){
 if(room.ext||room.kind==='bedroom')continue
 let count=['baggage','staffcar','kitchen','storage'].includes(room.kind)?3:1
 for(let i=0;i<count;i++){let tx=room.x1+Math.floor(seed()*(room.x2-room.x1+1)),ty=room.y1+Math.floor(seed()*(room.y2-room.y1+1))
 if(!M.blocked[ty*M.w+tx]&&M.g[ty*M.w+tx]===2)M.scraps.push({x:tx*16+8,y:ty*16+8,vx:0,vy:0})}
 }}
 const dt=Math.min(2.3,Math.max(0,t-(M.scrapTime??t)));M.scrapTime=t
 for(let a of M.scraps){
 let p=ENG.player,d=dist(a,p)
 if(d<7&&dt>0&&p.f){a.vx=(a.x-p.x)*.35;a.vy=(a.y-p.y)*.35}
 for(let k of ['x','y']){let q='v'+k;a[k]+=a[q]*dt;if(!ENG.free(a.x,a.y)){a[k]-=a[q]*dt;a[q]*=-.5}a[q]*=.87**dt}
 let u=I(a.x-cx),v=I(a.y-cy)
 x.fillStyle='#271e28';x.fillRect(u-2,v,5,2);x.fillStyle='#af997e';x.fillRect(u-2,v-2,4,3);x.fillStyle='#e3d5b3';x.fillRect(u-1,v-3,3,2)
 }
}
function detailRoom(type,x,y){
 if(type==='desk'){box(x-14,y-31,14,6,'#544239');R(x-12,y-33,10,2,'#42303a');R(x-11,y-32,8,1,brass);R(x-13,y-29,12,1,'#caba9d');R(x-11,y-27,7,1,edge)}
 if(type==='fireplace'){box(x-11,y-47,23,8,'#8e5a3f');R(x-9,y-45,19,4,'#273448');R(x-7,y-44,2,1,cream);R(x-3,y-43,4,2,'#47626e');R(x+1,y-44,5,3,'#44566d')}
 if(type==='plant'||type==='palm'){R(x-5,y-10,10,2,'#ca8655');R(x-3,y-7,2,3,'#c68250');for(let j=0;j<5;j++)R(x-6+j*3,y-17-Math.sin(j)*4,2,2,'#6e8d65')}
 if(type==='wardrobe'){box(x-12,y-50,24,5,brown);R(x-9,y-49,2,3,brass);R(x+7,y-49,2,3,brass)}
}
