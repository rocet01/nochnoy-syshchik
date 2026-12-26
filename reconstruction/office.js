const pal={...PAL.study,wood:'#654438',fab:'#743e44',acc:brass},hero={x:164,y:126},buddy={x:128,y:125},ball={x:104,y:134,vx:0,vy:0}
let face='down',frame=0,walking=false,seated=false,focus,route=[],pending,anim=null,nap=false,mode='',until=0,patrol=0,session=0,items=[],cam=0,vw=320,far=0
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),fx=(x,y,r,color)=>{let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,'#feaf5200');R(x-r,y-r,r*2,r*2,a)}
function objects(){
 let i=pet(),h=cfg()
 items=[]
 function add(k,x,y,w,z,title,draw,soft=false){items.push({k,x,y,w,z,title,draw,soft})}
 function furniture(k,type,x,y,title){let im=SPR.get(type,{v:4},pal);add(k,x,y,im.width,im.height,title,()=>{g.drawImage(im,x-im.width/2,y-im.height);detailRoom(type,x,y);if(ANIM[type]&&(type!=='fireplace'||h.fire))ANIM[type](g,x-im.width/2+1,y-im.height+1,im.width-2,im.height-2,now*.044)})}
 furniture('archive','bookshelf',29,54,'Архив')
 if(i===5)add('fish',75,54,46,40,'Покормить рыбок',()=>tankArt(75,54,style(5)))
 else furniture('bonus','shelf',72,54,'Бонусные дела')
 furniture('board','clock',211,54,'Рекорды')
 furniture('fire','fireplace',250,54,h.fire?'Потушить камин':'Зажечь камин')
 furniture('shop','wardrobe',293,54,'Гардероб')
 furniture('lamp','lamp',21,103,h.lights?'Погасить лампу':'Включить лампу')
 furniture('sit','sofa',59,105,'Сесть на диван')
 furniture('desk','desk',248,113,'Выбрать дело')
 furniture('plant',h.plant>=3?'palm':'plant',295,114,'Полить растение')
 add('radio',291,157,28,29,'Радио',()=>{
 box(277,142,28,15,brown);R(278,144,26,2,brass);R(289,150,4,1,cream);box(281,130,20,12,'#563330')
 for(let j=0;j<4;j++)R(283,133+j*2,7,1,edge);R(292,133,6,2,SAVE.settings.music?cream:edge);R(293,137,2,2,brass);R(297,137,2,2,brass)
 if(SAVE.settings.music){R(295,122+Math.sin(now*.004),1,5,brass);R(293,126+Math.sin(now*.004),2,2,brass)}
 })
 add('egg',236,164,40,20,'Дела-пасхалки',()=>{
 box(216,144,40,20,brown);R(217,147,38,2,brass);for(let j=0;j<6;j++){box(219+6*j,151,5,10,['#5d3643','#3c5759','#8c6546'][j%3]);dot(221+6*j,153,cream)}
 box(225,137,14,8,'#c6a370');R(228,139,7,1,brown);R(228,141,5,1,brown)
 })
 add('bonus2',151,166,38,20,'Бонусные дела',()=>{
 box(130,144,42,22,'#593831');R(131,145,40,3,'#93634a');R(132,150,38,14,'#36242a')
 for(let j=0;j<2;j++){box(134+j*18,151,16,12,'#714537');R(136+j*18,152,12,2,'#925f40');R(143+j*14,157,2,2,brass)}
 box(140,139,21,8,'#904e38');R(142,141,17,3,'#ecd6ad')
 })
 add('album',37,161,34,22,'Мои питомцы',()=>{
 box(20,148,34,13,brown);R(21,149,32,2,brass);R(35,154,4,2,cream)
 box(27,139,20,10,'#5e4242');R(29,141,16,6,'#ceb082');if(i>=0){R(36,144,3,2,brown);dot(35,143,brown);dot(37,142,brown);dot(39,143,brown)}else{R(33,143,8,1,brown);R(34,145,6,1,brown)}
 })
 if(i>=0&&i!==5){
 for(let j=0;j<2;j++)add(j?'water':'feed',89+j*16,158,10,6,j?'Налить воды':food[i]+' · в миску',()=>{
 let x=84+j*16;box(x,153,10,5,j?'#517389':'#a75a40');R(x+1,153,8,2,until>now&&mode===(j?'water':'feed')?(j?'#91cfd5':'#e6b575'):edge)
 },true)
 add('bath',25,131,23,12,'Искупать',()=>{box(14,120,22,10,'#75878a');R(13,120,24,2,'#dad8bf');R(16,122,18,3,'#67a6bc');R(17,130,3,2,edge);R(30,130,3,2,edge)},true)
 add('play',I(ball.x),I(ball.y),9,9,'Поиграть',()=>{box(ball.x-3,ball.y-7,7,7,'#ba5342');R(ball.x-2,ball.y-5,5,1,cream)},true)
 add('pet',I(buddy.x),I(buddy.y),16,18,'Погладить · '+(style(i).name||names[i]),()=>{animal(i,style(i),buddy.x,buddy.y,buddy.left,nap);if(now<heart)drawHeart(buddy.x-2,buddy.y-25);else if(nap){g.fillStyle=cream;g.font='7px monospace';g.fillText('z',buddy.x+6,buddy.y-15)}} ,true)
 }
 if(!h.clean||Date.now()-h.clean>86400000)for(let k=0;k<trash.length;k++){let a=trash[k];add('clean',a.x,a.y,6,5,'Прибраться',()=>{box(a.x-3,a.y-4,6,4,'#918171');R(a.x-1,a.y-4,3,2,'#cdbea1')},true)}
}
const trash=[{x:192,y:96,vx:0,vy:0},{x:63,y:127,vx:0,vy:0},{x:189,y:142,vx:0,vy:0}]
function free(x,y){return x>=13&&x<=307&&y>=58&&y<=173&&!items.some(o=>!o.soft&&Math.abs(x-o.x)<o.w/2+4&&y>o.y-14&&y<o.y+3)}
function plot(a,x,y){
 const idx=(x,y)=>I(y/4)*80+I(x/4),start=idx(a.x,a.y),q=[start],seen=new Map([[start,null]]);let best=start,n=Infinity
 for(let k=0;k<q.length;k++){
 let z=q[k],u=z%80*4,v=Math.floor(z/80)*4,d=(x-u)**2+(y-v)**2
 if(d<n){best=z;n=d;if(n<9)break}
 for(let l of [z-80,z+80,z-1,z+1])if(!seen.has(l)&&free((l%80)*4,Math.floor(l/80)*4)){seen.set(l,z);q.push(l)}
 }
 let path=[];for(let z=best;z!==start;z=seen.get(z))path.push({x:z%80*4,y:Math.floor(z/80)*4});return path
}
function tap(x,y){
 if(seated){seated=false;return}
 let o=items.filter(o=>Math.abs(x-o.x)<o.w/2+3&&y>=o.y-o.z-3&&y<=o.y+4).sort((a,b)=>b.y-a.y)[0]
 pending=o;route=plot(hero,o?o.x:x,o?o.y+7:y)
}
function use(o){
 if(seated){seated=false;return}
 if(!o||ADS.busy)return
 let h=cfg(),k=o.k;face='up';anim={x:o.x,y:o.y,k,start:now};SFX.click()
 if(['archive','shop','bonus','board','bonus2'].includes(k)){STATE.screen=k==='bonus2'?'bonus':k;UI.render();return}
 if(k==='album')return album()
 if(k==='egg')return eggList()
 if(k==='desk')return UI.modal('<h2>На столе</h2><div class="ncList"><button class="btn primary" data-act="newcase">Новое дело</button><button class="btn" data-act="bonus">Бонусные дела</button><button class="btn" data-nc="daily">Дело дня</button>'+bt('Назад','back')+'</div>')
 if(k==='sit')seated=true
 if(k==='radio')return radio()
 if(k==='lamp')h.lights=!h.lights
 if(k==='fire')h.fire=!h.fire
 if(k==='plant'&&Date.now()-(h.watered||0)>60000){h.plant=Math.min(4,h.plant+1);h.watered=Date.now()}
 if(k==='clean'){h.clean=Date.now();UI.toast('В кабинете порядок')}
 if(['feed','water','bath','fish','pet','play'].includes(k)){
 bond(pet(),k);mode=k;until=now+5500;nap=false;patrol=0
 if(k==='play'){ball.vx=95;ball.vy=-44}
 if(k==='fish')heart=now+1300
 }
 saveNow()
}
function update(dt){
 const keys=ENG.keys,j=ENG.joy
 let dx=j?j.x:(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=j?j.y:(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0),speed=(ENG.sprint||keys.shift?120:82)*dt
 if(dx||dy){route=[];pending=null;seated=false}
 else if(route.length){let p=route.at(-1);dx=p.x-hero.x;dy=p.y-hero.y;let n=Math.hypot(dx,dy);if(n<=speed){speed=n;route.pop()}}
 else if(pending){let o=pending;pending=null;if(dist(hero,o)<30)use(o);return}
 walking=!!(dx||dy)
 if(walking){let n=Math.hypot(dx,dy);dx*=speed/n;dy*=speed/n;face=Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up';if(free(hero.x+dx,hero.y))hero.x+=dx;if(free(hero.x,hero.y+dy))hero.y+=dy;frame=I(now/120)%4}else frame=0
 for(let a of [...trash,ball]){
 if(dist(a,hero)<8&&walking){a.vx=dx/dt*1.6;a.vy=dy/dt*1.6}
 for(let b of ['x','y']){let v='v'+b;a[b]+=a[v]*dt;if(!free(a.x,a.y)){a[b]-=a[v]*dt;a[v]*=-.65}a[v]*=Math.exp(-dt*3)}
 }
 if(pet()>=0&&pet()!==5){
 if(now>patrol){
 let target=until>now?({water:[105,157],feed:[89,157],bath:[25,127],play:[ball.x,ball.y],pet:[hero.x+7,hero.y]})[mode]:null
 nap=!target&&now%19000>15000
 let [x,y]=target||(nap?[58,119]:[100+Math.random()*108,84+Math.random()*51])
 buddy.path=plot(buddy,x,y);patrol=now+(target?700:3200)}
 let p=buddy.path?.at(-1);if(p){let v=Math.min(1,(pet()===4?10:48)*dt/Math.max(.01,dist(p,buddy)));buddy.left=p.x<buddy.x;buddy.x+=(p.x-buddy.x)*v;buddy.y+=(p.y-buddy.y)*v;if(v===1)buddy.path.pop()}
 }
}
function draw(){
 let h=cfg();g.save();g.translate(-cam,0)
 R(0,0,320,192,'#100f19');R(6,3,308,178,'#261d28')
 for(let j=0;j<18;j++){R(8+j*17,6,16,43,j%2?'#382631':'#422c33');R(9+j*17,6,1,43,'#50343b')}
 city(100,5,95,40)
 for(let j=0;j<17;j++){R(8,51+j*8,304,7,['#443339','#483537','#403039'][j%3]);for(let x=8+j*23%46;x<310;x+=46){R(x,51+j*8,1,7,'#29212b');R(x+2,52+j*8,12,1,'#503b3a')}}
 R(8,49,304,3,brown);R(8,52,304,2,edge)
 box(86,75,130,69,'#633338');R(89,78,124,63,'#9d6848');R(90,79,122,61,'#5e2e36');R(94,83,114,53,'#73363c')
 for(let j=0;j<14;j++)for(let k of [80,137])R(96+j*8,k,3,2,'#c48b5d')
 for(let j=0;j<16;j++){let d=Math.min(j,15-j);R(151-d*3,94+j*2,1+6*d,2,'#663039')}
 decor()
 for(let o of items)if(!o.soft)R(o.x-o.w/2,o.y-2,o.w,4,'#10091850')
 let player={y:seated?106:hero.y,draw(){
 let im=CHAR.frame(playerApp(),seated?'down':face,frame)
 if(seated){g.drawImage(im,0,0,18,24,50,72,18,23);for(let x of [54,60]){R(x,95,4,3,'#332936');R(x,98,4,2,edge);R(x+1,98,2,1,'#61505a')}}
 else{R(hero.x-5,hero.y,10,1,'#150f1d70');g.drawImage(im,I(hero.x)-9,I(hero.y)-29)}
 }}
 for(let o of [...items,player].sort((a,b)=>a.y-b.y))o.draw()
 if(h.plant>0)for(let j=0;j<h.plant;j++)R(288+(7*j)%14,92-j*3,3,3,'#d49b77')
 if(anim&&now-anim.start<930){
 let p=(now-anim.start)/930,{x,y,k}=anim
 if(['plant','water','feed','fish'].includes(k)){
 let end=k==='plant'?y-9:k==='fish'?y-26:y-4
 if(k==='water'||k==='plant'){box(x-12,end-13,8,6,'#507281');R(x-5,end-12,5,2,'#799396')}
 for(let j=0;j<6;j++){let t=(p*3+j*.17)%1;R(x-1+t*2,end-10+10*t,1,2,['feed','fish'].includes(k)?brass:'#7dcfdf')}
 }else if(!seated){R(hero.x+(x<hero.x?-8:5),hero.y-16-3*Math.sin(p*Math.PI),4,4,'#d2a37a')}
 }
 if(h.lights)fx(22,73,52,'#ffbd623d');else R(0,0,320,192,'#070e2c46')
 if(h.fire)fx(249,44,56,'#fb862839')
 fx(248,94,45,'#f9b66535')
 souvenir();animateCare();finish()
 focus=items.filter(o=>dist(hero,o)<(o.soft?15:Math.max(22,o.w*.64))).sort((a,b)=>dist(a,hero)-dist(b,hero))[0]
 if(focus&&!seated){let y=focus.y-focus.z-6+Math.sin(now/280);R(focus.x-2,y,5,2,cream);dot(focus.x,y+2,cream)}
 g.restore()
}
function start(){
 const cv=$('cv'),id=++session;ENG.keys={};ENG.joy=null;ENG.sprint=false;route=[];pending=null;seated=false
 UI.attachControls()
 const rect=cv.parentElement
 function resize(){
 let w=rect.clientWidth,h=rect.clientHeight;vw=Math.min(320,Math.max(181,I(w*192/Math.max(1,h-164))))
 cv.width=ENG.VW=vw;cv.height=ENG.VH=192
 let scale=Math.min(w/vw,h/192);cv.style.width=vw*scale+'px';cv.style.height=192*scale+'px'
 }
 resize();let last=performance.now(),width=innerWidth,height=innerHeight
 function step(t){
 if(id!==session||!cv.isConnected)return
 if(width!==innerWidth||height!==innerHeight){resize();width=innerWidth;height=innerHeight}
 now=t;let dt=Math.min(.04,(t-last)/1000);last=t
 if(!document.hidden&&!SDK.paused){
 objects();if(!$('modal').classList.contains('on')&&!ADS.busy)update(dt)
 if(!cv.isConnected)return
 cam=I(clamp(hero.x-vw/2,0,320-vw));g=cv.getContext('2d');g.imageSmoothingEnabled=false;draw();portrait();dial();buttons()
 let a=$('homeAct');a.hidden=!(seated||focus);a.textContent=seated?'Встать':focus?.title||''
 }
 requestAnimationFrame(step)
 }step(last)
}
function home(){
 return '<div class="scene ncRoom"><canvas id="cv"></canvas><div class="hud-top">'+bt('‹ Меню','exit')+'<div class="pill">Кабинет · '+hCoin()+'</div></div><div class="hud-bottom"><div class="hb-left">'+bt('Дела','cases')+bt('Питомцы','friends')+'</div><div class="keys">WASD · ходить　 E · действие　 Esc · меню</div><div class="joywrap"><button class="run" id="run">БЕГ</button><div class="joy" id="joy"><div class="joy-base"></div><div class="joy-knob" id="knob"></div></div></div><button class="btn primary act" data-nc="act" id="homeAct" hidden></button></div>'
}
function open(){UI.closeModal(true);STATE.screen='home';UI.render()}
function act(){route=[];pending=null;use(focus)}
function exit(){STATE.screen='menu';UI.render()}
document.addEventListener('click',e=>{
 let k=e.target.closest('[data-nc]')?.dataset.nc;if(!k)return;unlockAudio()
 if(k==='home')return open()
 if(k==='toggle'||k.startsWith('track-')){
 SAVE.settings.music=k==='toggle'?!SAVE.settings.music:true
 if(k.startsWith('track-'))MUSIC.setTrack(k.slice(6))
 SAVE.settings.music?MUSIC.start():MUSIC.stop();saveNow();return radio()}
 if(k==='exit')return exit()
 if(k==='act')return act()
 if(k==='friends')return album()
 if(k==="cases"){seated=false;return use(items.find(o=>o.k==="desk"))}
 if(k==="daily"){UI.closeModal(true);if(SAVE.lastDaily!==todayKey())startCase("detective","daily");else UI.toast("Дело дня уже раскрыто");return}
 if(k.startsWith('egg-')){UI.closeModal(true);return startCase("detective","story",k.slice(4))}
 if(k==="short"||k==="long")return
 choose(k)
})
