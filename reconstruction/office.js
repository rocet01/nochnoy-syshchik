const pal={...PAL.study,wood:'#654438',fab:'#743e44',acc:brass},hero={x:156,y:137},buddy={x:128,y:125},ball={x:104,y:134,vx:0,vy:0}
let sitAt=-1000,standingAt=-1000
function stand(){if(seated){standingAt=now;seated=false;face='down'}}
let face='down',frame=0,walking=false,seated=false,focus,route=[],pending,anim=null,nap=false,mode='',until=0,patrol=0,session=0,items=[],cam=0,vw=320,far=0
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),fx=(x,y,r,color)=>{let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,'#feaf5200');R(x-r,y-r,r*2,r*2,a)}
function objects(){
 let i=pet(),h=cfg()
 items=[]
 function add(k,x,y,w,z,title,draw,soft=false,data={}){items.push({k,x,y,w,z,title,draw,soft,...data})}
 function furniture(k,type,x,y,title){
 let [w,z]=({desk:[60,38],lamp:[16,35],sofa:[49,28],bookshelf:[40,47],shelf:[44,47],wardrobe:[34,47],clock:[19,44],fireplace:[50,47]})[type]||[18,31]
 add(k,x,y,w,z,title,()=>{furnitureArt(type,x,y);if((k==='archive'||k==='bonus')&&anim?.k===k){const d=I(4*clamp((now-anim.start)/300,0,1)),v=y-(k==='archive'?25:38),u=x-(k==='archive'?16:18);R(u,v,10,d,ink);R(u+1,v,8,d,ivory);panel(u,v+d,10,7,ink,'#a78059','#875d40');R(u+2,v+d+2,5,2,cream)}})}
 furniture('archive','bookshelf',29,54,'Архив')
 add('window',155,50,106,46,h.windowOpen?'Закрыть окно':'Открыть окно',()=>{},true)
 if(residents().includes(5)){
 add('fish',75,54,46,40,mealStatus(5,'fish')||'Покормить рыбок',()=>tankArt(75,54,style(5)),false,{i:5})
 add('bonus',75,55,43,11,'Бонусные дела',()=>{},true)
 }
 else furniture('bonus','shelf',72,54,'Бонусные дела')
 furniture('board','clock',222,54,'Рекорды')
 furniture('fire','fireplace',257,54,h.fire?'Потушить камин':'Зажечь камин')
 furniture('shop','wardrobe',300,54,'Гардероб')
 furniture('lamp','lamp',20,103,'Освещение')
 furniture('sit','sofa',59,105,'Сесть на диван')
 furniture('desk','desk',160,116,'Выбрать дело')
 furniture('plant',h.plant>=3?'palm':'plant',295,114,'Полить растение')
 add('radio',291,157,28,29,'Радио',wireless)
 add('egg',236,164,40,34,'Дела-пасхалки',testimonyShelf)
 add('door',160,181,42,16,STATE.case&&!STATE.solved?'Продолжить дело':'Выбрать дело',stairwell)
 add('clean',263,160,12,15,'Прибраться',()=>{panel(257,147,12,13,ink,'#8c7861','#554241');for(let k=0;k<3;k++)R(259+k*3,149,1,9,'#302635');R(256,146,14,2,'#97826b');if(!dirty())toy('paper',264,148)},true)
 add('album',37,161,34,22,'Мои питомцы',()=>{
 cabinet(20,162,34)
 panel(27,139,20,10,ink,gold,'#5e4242');R(29,141,16,6,'#ceb082');if(i>=0){R(36,144,3,2,brown);dot(35,143,brown);dot(37,142,brown);dot(39,143,brown)}else{R(33,143,8,1,brown);R(34,145,6,1,brown)}
 })
 placePets(add)
}
function free(x,y){return x>=13&&x<=307&&y>=58&&y<=173&&!items.some(o=>!o.soft&&Math.abs(x-o.x)<o.w/2+4&&y>o.y-(o.k==="desk"?29:14)&&y<o.y+3)}
function plot(a,x,y){
 const idx=(x,y)=>I(y/4)*80+I(x/4),start=idx(a.x,a.y),q=[start],seen=new Map([[start,null]]);let best=start,n=Infinity
 for(let k=0;k<q.length;k++){
 let z=q[k],u=z%80*4,v=Math.floor(z/80)*4,d=(x-u)**2+(y-v)**2
 if(d<n){best=z;n=d;if(n<9)break}
 for(let l of [z-80,z+80,z-1,z+1])if(!seen.has(l)&&free((l%80)*4,Math.floor(l/80)*4)){seen.set(l,z);q.push(l)}
 }
 let path=[];for(let z=best;z!==start;z=seen.get(z))path.push({x:z%80*4,y:Math.floor(z/80)*4});return a===hero?shorten(path,a):path
}
function tap(x,y){
 anim=null;stand()
 let o=items.filter(o=>Math.abs(x-o.x)<o.w/2+3&&y>=o.y-o.z-3&&y<=o.y+4).sort((a,b)=>b.y-a.y)[0]
 if(o?.k==='pet'){
 const a=friend(o.i)
 if(!a.meal&&!a.bath){a.path=[];a.next=now+4700;a.left=hero.x<a.x}
 }
 pending=o
 if(o?.k==='plant')route=plot(hero,272,112)
 else if(['water','feed'].includes(o?.k))route=plot(hero,o.x-16,160)
 else if(o?.k==='window')route=plot(hero,clamp(x,110,199),60)
 else if(o?.k==='door')route=plot(hero,160,172)
 else if(o?.k==='sit')route=plot(hero,60,112)
 else if(o&&o.k==='desk'){
 let side=[{x:160,y:84},{x:124,y:103},{x:196,y:103},{x:160,y:122}].sort((a,b)=>dist(hero,a)-dist(hero,b))[0]
 route=plot(hero,side.x,side.y)
 }else if(o?.k==='bath')route=plot(hero,25,144)
 else route=plot(hero,o?o.x:x,o?o.y+7:y)
}
function use(o){
 if(seated){stand();return}
 if(!o||ADS.busy)return
 if(['plant','feed','water'].includes(o.k)){
 const pos=o.k==='plant'?[272,112]:[o.x-16,160]
 if(Math.hypot(hero.x-pos[0],hero.y-pos[1])>3){pending=o;route=plot(hero,...pos);return}
 }
 if(o.k==='bath'){
 if(active().some(i=>friend(i).bath))return UI.toast('Ванночка занята')
 if(active().length===1)return startBath(o.i)
 return UI.modal('<h2>Кого искупать?</h2><div class="personal">'+active().map(i=>bt(esc(tag(i)),'bathe-'+i)).join('')+'</div>')
 }
 if(o.i!=null&&friend(o.i).bath)return UI.toast('Купание ещё идёт')
 if(['feed','water','fish'].includes(o.k)){
 let reason=mealStatus(o.i,o.k)
 if(reason){UI.toast(tag(o.i)+' · '+reason);return}
 }else if(['pet','bath'].includes(o.k)&&friend(o.i).meal)return UI.toast('Пусть закончит у миски')
 let h=cfg(),k=o.k;face=dir8(o.x-hero.x,o.y-hero.y)||face;anim={x:o.x,y:o.y,k,start:now,duration:['plant','water','feed','fish'].includes(k)?1480:720};SFX.click()
 if(['plant','water','feed'].includes(k))face='right'
 if(k==='radio')return radio()
 if(['desk','archive','shop','bonus','board','egg','lamp','album'].includes(k)){
 const token=anim
 setTimeout(()=>{if(anim===token&&STATE.screen==='home'&&!$('modal').classList.contains('on'))openFixture(k)},360)
 return
 }

 if(k==='window'){face='up';h.windowOpen=!h.windowOpen;noiseHit(.33,.05,1100,'lowpass',0)}
 if(k==='door')return STATE.case&&!STATE.solved?resumeCase():caseFiles()

 if(k==='sit'){
 if(Math.hypot(hero.x-60,hero.y-112)>5){pending=o;route=plot(hero,60,112);return}
 sitAt=now;seated=true
 }

 if(k==='fire')h.fire=!h.fire
 if(k==='plant'&&Date.now()-(h.watered||0)>60000){h.plant=Math.min(4,h.plant+1);h.watered=Date.now()}
 if(['clean','scrap','feed','water','bath','fish','pet','play'].includes(k))care(o)
 saveNow()
}
function update(dt){
 const keys=ENG.keys,j=ENG.joy
 let dx=j?j.x:(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=j?j.y:(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0),speed=(ENG.sprint||keys.shift?120:82)*dt
 if(dx||dy){anim=null;route=[];pending=null;stand()}
 else if(route.length){let p=route.at(-1);dx=p.x-hero.x;dy=p.y-hero.y;let n=Math.hypot(dx,dy);if(n<=speed){speed=n;route.pop()}}
 else if(pending){const target=pending;pending=null;walking=false;frame=0
 const o=items.find(v=>v.k===target.k&&v.i===target.i&&v.a===target.a)
 if(!o)return
 if(o.k==='desk'||o.k==='window'||dist(hero,o)<33)use(o);return}
 walking=!!(dx||dy)
 if(walking){let sx=hero.x,sy=hero.y,n=Math.hypot(dx,dy);dx*=speed/n;dy*=speed/n;face=dir8(dx,dy)||face;if(free(hero.x+dx,hero.y+dy)){hero.x+=dx;hero.y+=dy}else{if(free(hero.x+dx,hero.y))hero.x+=dx;if(free(hero.x,hero.y+dy))hero.y+=dy;}dx=hero.x-sx;dy=hero.y-sy;let moved=Math.hypot(dx,dy);walking=moved>0;hero.gait=((hero.gait||0)+moved)%40;frame=1+Math.floor(hero.gait/5)}else{frame=0;hero.gait=0}
 simulation(dt,dt?dx/dt:0,dt?dy/dt:0)
}
function draw(){
 let h=cfg();g.save();g.translate(-cam,0)
 roomBase()
 for(let o of items)if(!o.soft){
 penumbra(o.x+2,o.y,o.w*.78,9,'#0907159e')
 penumbra(o.x,o.y,o.w*.62,4,'#0c0916cc')
 }
 let player={y:seated?106:hero.y,draw(){
 let im=figure(playerApp(),seated?"down":face,seated?9:walking?frame:anim&&now-anim.start<anim.duration?10+I(2*Math.sin(Math.PI*(now-anim.start)/anim.duration)):now%4100<115?13:0,true)
 if(seated){
 const p=clamp((now-sitAt)/320,0,1)
 g.drawImage(im,50,I(83-11*p-2*Math.sin(Math.PI*p)))
 }
 else if(now-standingAt<240){let t=(now-standingAt)/240;g.drawImage(im,I(hero.x)-9,I(hero.y-29-(1-t)*11))}
 else{penumbra(hero.x,hero.y,7,2,'#1009169e');g.drawImage(im,I(hero.x)-9,I(hero.y)-29)}
 }}
 for(let o of [...items,player].sort((a,b)=>a.y-b.y))o.draw()

 if(anim&&now-anim.start<anim.duration)gesture(anim)
 if(h.lights)fx(22,77,64,'#ffb05a43');else R(0,0,320,192,'#070e2c46')
 if(h.fire){fx(257,44,46,'#fb862848');penumbra(257,55,45,29,'#ea7a2830')}
 if(h.lights)fx(141,86,46,'#d9964824')
 souvenir();midnight(h);finish()
 const metric=o=>o.k==='window'?Math.hypot(Math.max(0,Math.abs(hero.x-155)-45),hero.y-52):o.k==='fish'?Math.hypot(hero.x-75,hero.y-54)-(hero.x<75?3:0):o.k==='desk'?Math.hypot(Math.max(0,Math.abs(hero.x-160)-30),Math.max(0,Math.abs(hero.y-102)-14)):dist(hero,o)
 focus=items.filter(o=>metric(o)<(o.k==='desk'?15:o.k==='window'?18:o.k==='bonus'&&o.soft?22:o.soft?13:Math.max(22,o.w*.64))).sort((a,b)=>metric(a)-metric(b))[0]
 if(anim&&now-anim.start<anim.duration&&["plant","water","feed","fish"].includes(anim.k))focus=null
 if(focus&&focus.k!=='door'&&!seated){let y=focus.y-focus.z-6+Math.sin(now/280);if(Math.abs(hero.x-focus.x)>10||y<hero.y-30||y>hero.y+3){R(focus.x-2,y,5,2,cream);dot(focus.x,y+2,cream)}}
 g.restore()
}
function start(){
 const cv=$('cv'),id=++session;anim=null;ENG.keys={};ENG.joy=null;ENG.sprint=false;route=[];pending=null;seated=false
 UI.attachControls()
 const rect=cv.parentElement
 function resize(){
 let w=rect.clientWidth,h=rect.clientHeight;vw=Math.min(320,Math.max(181,I(w*192/Math.max(1,h-164))))
 cv.width=ENG.VW=vw;cv.height=ENG.VH=192
 let scale=Math.min(w/vw,h/192);cv.style.width=vw*scale+'px';cv.style.height=192*scale+'px'
 }
 sash=Number(!!cfg().windowOpen);let rainLevel=-1;resize();let last=performance.now(),width=innerWidth,height=innerHeight
 function step(t){
 if(id!==session||!cv.isConnected)return
 if(width!==innerWidth||height!==innerHeight){resize();width=innerWidth;height=innerHeight}
 now=t;let dt=Math.min(.04,(t-last)/1000);last=t
 if(!document.hidden&&!SDK.paused){
 const target=cfg().windowOpen?1:0
 sash+=(target-sash)*(1-Math.exp(-7*dt))
 const entering=Math.hypot(hero.x-160,hero.y-173)<24
 hinge+=((entering?1:0)-hinge)*(1-Math.exp(-9*dt))
 if(_audioUnlocked&&!ADS.busy&&SAVE.settings.rain&&SAVE.settings.sound&&(!AMB.src||rainLevel!==target)){
 rainLevel=target;AMB.start(target?.036:.006)
 }
 objects();if(!$('modal').classList.contains('on')&&!ADS.busy)update(dt)
 if(!cv.isConnected)return
 cam=I(clamp(hero.x-vw/2,0,320-vw));g=cv.getContext('2d');g.imageSmoothingEnabled=false;draw();portrait();buttons();cv.style.filter=lights[cfg().lightStyle||0][1]
 let a=$('homeAct');a.classList.toggle('lowHero',!seated&&hero.y>123);a.hidden=!(seated||focus);a.textContent=seated?'Встать':focus?.title||''
 }
 requestAnimationFrame(step)
 }step(last)
}
function home(){
 return '<div class="scene ncRoom"><canvas id="cv"></canvas><div class="hud-top">'+bt('Сыщик','exit')+'<div class="pill">Кабинет · '+hCoin()+'</div></div><div class="hud-bottom"><div class="hb-left">'+bt('Дела','cases')+bt('Питомцы','friends')+'</div><div class="keys">WASD · ходить　 E · действие　 Esc · сыщик</div><div class="joywrap"><button class="run" id="run">БЕГ</button><div class="joy" id="joy"><div class="joy-base"></div><div class="joy-knob" id="knob"></div></div></div><button class="btn primary act" data-nc="act" id="homeAct" hidden></button></div>'
}
function open(){UI.closeModal(true);STATE.screen='home';UI.render()}
function act(){route=[];pending=null;use(focus)}
function exit(){
 const stats=rankOf(SAVE.solved||0)+' · Раскрыто дел '+(SAVE.solved||0)+' · Очки '+(SAVE.score||0)

 UI.modal('<div class="bookHead"><h2>Сыщик</h2>'+bt('Назад','back')+'</div><div class="agentStamp"><canvas width="48" height="48" id="agentFace"></canvas><p>'+stats+'</p></div><div class="personal">'+['shop','ach','board','archive','settings','tutmenu'].map((a,i)=>'<button class="btn" data-act="'+a+'">'+['Гардероб','Награды','Рекорды','Архив','Настройки','Обучение'][i]+'</button>').join('')+'</div>',{cls:'personalFile'})
 drawPortrait($('agentFace'),playerApp(),null)
}
document.addEventListener('click',e=>{if(e.target.closest('.personal [data-act]'))UI.closeModal(true)},true)

document.addEventListener('click',e=>{
 let k=e.target.closest('[data-nc]')?.dataset.nc;if(!k)return;unlockAudio()
 if(k.startsWith('bathe-')){UI.closeModal(true);return startBath(+k.slice(6))}
 if(k==='home')return open()
 if(k==='lamps'||k.startsWith('light-')){const h=cfg();if(k==='lamps')h.lights=!h.lights;else h.lightStyle=+k.slice(6);saveNow();SFX.click();UI.closeModal(true);return}
 if(k==='resume')return resumeCase()
 if(k==='exit')return exit()
 if(k==='act')return act()
 if(k==='friends')return album()
 if(k==="cases"){route=[];pending=null;anim=null;return caseFiles()}
 if(k==="daily"){UI.closeModal(true);if(SAVE.lastDaily!==todayKey())startCase("detective","daily");else UI.toast("Дело дня уже раскрыто");return}
 if(k.startsWith('egg-')){UI.closeModal(true);return startCase("detective","story",k.slice(4))}
 if(k==="short"||k==="long")return
 choose(k)
})
function caseFiles(){
 const opts=[
 ['newcase','Новое дело','Выбрать сложность'],
 ['quick','Быстрое дело','На пять минут'],
 ['daily','Дело дня',SAVE.lastDaily===todayKey()?'Раскрыто сегодня':'Двойная награда'],
 ['bonus','Бонусные дела','Книги, фильмы, игры и сериалы'],
 ['tutcase','Учебное дело','Пройти с наставником']]
 if(STATE.case&&!STATE.solved)opts.unshift(['resume','Продолжить дело','№ '+STATE.case.num+' · '+esc(STATE.case.loc.name)])
 const featured=opts.shift()
 const card=([k,n,note],wide=false)=>'<button class="fileCard '+(wide?'leadFile':'')+'" data-'+(k==='resume'?'nc':'act')+'="'+k+'"><canvas aria-hidden="true" width="'+(wide?320:160)+'" height="76"></canvas><span><b>'+n+'</b><small>'+note+'</small></span></button>'
 UI.modal('<div class="bookHead"><h2>Дела</h2>'+bt('Назад','back')+'</div><div class="caseDeck">'+card(featured,true)+opts.map(o=>card(o)).join('')+'</div>',{cls:'personalFile dossierDeck'})
 document.querySelectorAll('.fileCard').forEach(el=>fileArt(el.firstChild,el.dataset.act||el.dataset.nc))
}
function fileArt(cv,k){
 const frame=cv.getBoundingClientRect()
 if(frame.height>0)cv.width=Math.max(124,Math.round(frame.width/frame.height*76))
 const old=g;g=cv.getContext('2d');g.imageSmoothingEnabled=false
 const w=cv.width,seed=mulberry32(1728),tone={quick:'#734542',daily:'#34515b',newcase:'#41405c',bonus:'#65485a',tutcase:'#63503e',resume:'#324057'}[k]
 const sky=g.createLinearGradient(0,0,0,76);sky.addColorStop(0,'#11172b');sky.addColorStop(.76,tone);sky.addColorStop(1,'#151326');R(0,0,w,76,sky)
 oval(w-36,19,10,10,'#d7bd93');fx(w-36,19,33,'#ffb85630')
 for(let x=0;x<w;){
 const y=25+I(seed()*25),a=6+I(seed()*15)
 R(x,y,a,76-y,'#1c2033');R(x+3,y-4,4,4,'#1c2033')
 for(let v=y+4;v<66;v+=5)for(let u=x+2;u<x+a-2;u+=4)if(seed()<.48)R(u,v,2,2,seed()<.42?'#c79360':'#49506a')
 x+=a+1
 }
 R(0,61,w,15,'#151624')
 if(k==='quick'){
 R(0,29,w,29,'#341d28');R(0,31,w,2,'#a76d4b')
 for(let x=1;x<w;x+=23){panel(x,35,19,14,ink,'#85533c','#e2ab6e');R(x+9,36,1,13,'#6a4330');R(x+1,36,17,3,'#ac6544');oval(x+6,44,2,3,'#50353a');R(x+3,46,7,3,'#50353a')}
 R(0,52,w,2,brass);for(let n=0;n<16;n++)R(seed()*w,54+seed()*15,18,1,'#b078574d')
 }else if(k==='daily'){
 R(w-65,17,27,51,'#29212c')
 for(let j=0;j<20;j++)R(w-52-I(j*.78),j,1+2*I(j*.78),1,'#171723')
 oval(w-52,34,11,11,'#805941');oval(w-52,34,9,9,'#ebc985')
 R(w-52,27,1,8,ink);R(w-57,34,6,1,ink);fx(w-52,34,26,'#ffbe5239')
 for(let j=0;j<3;j++)R(w-61+7*j,49,4,12,'#855137')
 }else if(k==='bonus'){
 R(0,38,w,32,'#1d3344')
 for(let j=0;j<95;j++)R(seed()*w,40+seed()*27,2+seed()*9,1,seed()<.24?'#bb825a':'#374960')
 R(41,32,104,19,'#101523');R(48,26,84,7,'#ebca8b')
 for(let x=50;x<130;x+=6)R(x,26,2,6,'#482f31')
 for(let j=0;j<3;j++){R(59+21*j,14,11,12,'#a35137');R(59+21*j,13,11,4,ink)}
 for(let j=0;j<2;j++)for(let x=49;x<140;x+=5)R(x,36+j*6,2,2,ivory)
 }else if(k==='tutcase'){
 for(let x=0;x<w;x+=41)furnitureArt('bookshelf',x,53)
 R(0,53,w,23,'#4c302b');furnitureArt('lamp',w-29,57);fx(w-29,31,44,'#ffb45372')
 for(let j=0;j<3;j++)panel(w-77+j*3,54-j*5,36,6,ink,'#904b37','#be9e72')
 }else{
 for(let x=26;x<w;x+=59)R(x,0,4,62,'#131625')
 R(0,52,w,3,'#131625');R(0,57,w,3,'#131625')
 for(let j=0;j<180;j++)R(seed()*w,seed()*60,1,seed()*5,'#97aed443')
 g.save();g.translate(w-86,6);g.scale(2,2);g.drawImage(figure(playerApp(),'left',0,true),0,0);g.restore()
 R(0,66,w,10,'#452e2c');furnitureArt('lamp',w-25,69);fx(w-25,41,46,'#ffad526e')
 }
 g=old
}
function caseIcon(k){
 const lines=[],dark='#13131f',gold='#d4a261',iv='#f2dab0',shade='#905739',red='#b94747',teal='#519591'
 function r(x,y,w,h,c){lines.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>')}
 function disc(x,y,d,c){for(let i=-d;i<=d;i++){let j=Math.floor(Math.sqrt((d+.23)**2-i*i));r(x-j,y+i,j*2+1,1,c)}}
 function gem(x,y){r(x,y-3,1,7,iv);r(x-2,y,5,1,iv);r(x-1,y-1,3,3,gold);r(x,y,1,1,'#ffecb4')}
 r(3,21,18,1,'#0c101b')
 if(k==='orient'){
 for(let j=0;j<4;j++){r(7-j,18+j,10+j*2,1,'#737881');r(8+j,18+j,8-j*2,1,dark)}
 r(4,4,16,14,dark);r(5,3,14,14,'#496773');r(6,2,12,2,teal);r(6,6,12,6,iv)
 for(let x of [7,13])r(x,7,4,4,'#1d3143')
 r(5,13,14,1,gold);r(7,15,2,2,iv);r(15,15,2,2,iv);r(10,4,4,1,iv)
 }else if(k==='baker'){
 r(3,6,13,13,shade);r(4,5,12,13,iv);r(6,8,7,1,gold);r(6,10,5,1,gold)
 for(let i=0;i<6;i++)r(14+i,14+i,3,3,shade)
 disc(13,11,6,dark);disc(13,11,5,gold);disc(13,11,4,'#552337');disc(13,12,2,red);r(13,8,1,4,red);r(10,9,2,1,iv)
 }else if(k==='clue'){
 r(2,6,20,14,shade);r(2,5,20,13,'#c7a375')
 for(let j=0;j<10;j++){r(2+j,6+Math.floor(j*.65),20-2*j,1,iv);r(2+j,6+Math.floor(j*.65),1,1,shade);r(21-j,6+Math.floor(j*.65),1,1,shade)}
 disc(12,13,3,'#812f38');disc(12,12,2,red);r(11,11,2,1,'#f09872')
 }else if(k==='falcon'){
 r(4,19,16,2,shade);r(5,18,14,1,gold);r(11,15,2,4,iv)
 for(let i=0;i<11;i++){let x=10-Math.floor(i*.63);r(x,7+i,Math.min(i+3,9),1,teal);r(x,7+i,2,1,'#8bc2b1');r(x+3,7+i,3,1,'#365567')}
 r(11,4,6,6,teal);r(12,3,5,2,'#8bc2b1');r(14,5,2,2,dark);r(17,5,3,2,gold);r(19,7,1,1,gold)
 }else if(k==='greycells'){
 for(let j=0;j<11;j++){r(8+j,14-j,3,3,shade);r(8+j,14-j,2,2,gold);r(8+j,14-j,1,1,iv)}
 for(let j of [14,18]){r(j,15-j+8,3,2,gold);r(j+2,16-j+8,2,2,gold)}
 disc(7,16,5,shade);disc(7,15,5,gold);disc(7,15,3,dark);r(5,11,4,1,iv)
 }else if(k==='newcase'){
 r(2,4,14,17,shade);r(3,3,13,16,'#bd8653');r(4,2,12,16,iv);r(5,3,10,1,'#fff0c8')
 for(let y of [5,7,11,13,15])r(6,y,y===7?5:8,1,'#97744e')
 r(11,1,3,4,'#657787');r(12,1,1,3,'#bfc4c1')
 for(let i=0;i<6;i++){r(15+i,14+i,3,3,shade);r(15+i,14+i,2,1,gold)}
 disc(13,12,6,dark);disc(13,12,5,gold);disc(13,12,4,'#3f5b69');disc(14,13,3,'#719797');r(10,10,2,2,iv);r(12,9,2,1,iv)
 }else if(k==='quick'){
 r(10,1,6,2,gold);r(12,3,2,3,shade);r(18,4,3,3,gold)
 disc(13,13,8,'#465369');disc(13,12,8,'#98b7bf');disc(13,12,7,'#354861');disc(13,12,6,'#223348')
 for(let i of [1,-1]){r(13+i*5,12,1,1,iv);r(13,12+i*5,1,1,iv)}
 for(let j=0;j<4;j++)r(13+j,12-j,1,2,'#ee9664')
 disc(13,12,1,gold);r(2,9,6,1,'#88a4bb');r(0,12,7,1,'#bbd5d9');r(3,15,4,1,'#88a4bb')
 }else if(k==='daily'){
 r(2,5,18,16,'#386064');r(2,4,18,15,iv);r(2,4,18,5,teal);r(3,4,16,1,'#8fc2b1')
 for(let x of [6,15]){r(x,2,2,5,dark);r(x,2,1,4,gold)}
 for(let x of [4,8,12,16])for(let y of [11,15])r(x,y,2,2,'#9b795a')
 disc(17,16,5,shade);disc(17,15,5,gold);disc(17,15,4,'#ae7439');gem(17,15)
 }else if(k==='bonus'){
 r(2,9,19,12,'#713748');r(2,8,19,11,'#aa4e54');r(3,11,17,7,'#3d2638')
 for(let j=0;j<4;j++){r(3+j*5,8,2,2,iv);r(2+j*5,9,2,1,iv);r(3+j*5,5-j,5,3,'#4e5266');r(4+j*5,5-j,2,2,iv)}
 r(2,6,2,4,gold);gem(11,14);gem(20,4)
 }else if(k==='tutcase'){
 r(1,6,22,14,'#754332');r(2,5,20,13,'#c48c53')
 for(let x of [3,13]){r(x,4,8,13,iv);r(x+1,3,6,1,'#fff0d3');for(let y of [7,10,13])r(x+1,y,5,1,'#b89469')}
 r(11,6,2,13,shade);r(15,13,3,8,red);r(16,20,1,1,dark)
 }else{
 r(2,6,20,15,shade);r(2,5,20,14,'#ad7045');r(3,6,18,11,'#764339')
 for(let x of [4,11]){r(x,4,6,9,iv);r(x+1,6,4,4,'#656273');r(x+2,3,2,2,red)}
 disc(17,15,6,'#264e53');disc(17,15,5,teal)
 for(let j=0;j<4;j++)r(15+j,12+j,1,7-j*2,iv)
 }
 return '<svg class="caseIcon" viewBox="0 0 24 24" aria-hidden="true" shape-rendering="crispEdges">'+lines.join('')+'</svg>'
}
function openFixture(k){
 anim=null
 if(k==='desk')return caseFiles()
 if(k==='egg')return eggList()
 if(k==="lamp")return lighting()
 if(k==='album')return album()
 STATE.backHome=true;STATE.screen=k;UI.render()
}
function gesture({k,x,y,start,duration}){
 const p=(now-start)/duration,rise=Math.sin(Math.PI*p),lift=clamp(rise*1.6,0,1)
 if(['plant','water','feed','fish'].includes(k)){
 const plant=k==='plant',wet=plant||k==='water',fish=k==='fish'
 const sx=I(hero.x+6),sy=I(hero.y-9-4*lift),end=plant?y-11:fish?y-27:y-4
 if(!fish){
 g.save();g.translate(sx,sy);g.rotate(rise*.52-.19)
 if(wet){
 box(-2,-3,5,6,'#769094');box(1,-4,8,8,'#465b63');R(2,-3,6,1,'#93b7b2');R(2,-2,2,4,'#708b91')
 for(let n=0;n<6;n++)R(7+n,-1-n*.8,1,3,n===5?brass:'#759396')
 }else{box(0,-3,7,8,'#a47643');R(1,-2,5,2,'#dbc487');R(2,1,3,2,'#603b28')}
 g.restore()
 const sleeve=playerApp().coat
 for(let j=0;j<5;j++){
 const v=I(hero.y-9+(sy-hero.y+9)*j/4)
 R(sx-5+j,v-1,2,4,ink);R(sx-5+j,v,2,2,sleeve)
 }
 R(sx-1,sy,2,2,'#d7a47c')
 }
 if(p>.22&&p<.89)for(let j=0;j<9;j++){
 const t=(p*3.4+j/9)%1
 if(t>(p-.22)*5||t<(p-.69)*5)continue
 const u=fish?x-4:sx+(wet?13:6),v=fish?end-9:sy+(wet?1:0)
 R(u+(x-u)*t+Math.sin(j)*t,v+(end-v)*t*t-1.6*Math.sin(t*Math.PI),1,wet?2:1,wet?(j%2?'#84b4c9':'#b0d5df'):brass)
 }
 if(wet&&p>.42&&p<.94)for(let n=0;n<3;n++)dot(x+n*2-2,end-I(Math.abs(Math.sin(now*.014+n))*2),'#87c4d2')
 }else if(k==='desk'){
 const depth=I(5*rise)
 R(x-9,y-13,18,depth+2,'#271a1c')
 R(x-6,y-12,12,depth,ivory);R(x-4,y-11,6,1,'#9b7955')
 panel(x-10,y-13+depth,20,6,ink,'#946549','#5c372f')
 R(x-2,y-11+depth,4,1,gold)
 }else if(k==='fire'){
 for(let j=0;j<7;j++)R(x-12+4*j+Math.sin(j+p*5)*2,y-12-p*(14+j%4*3),1,2,cfg().fire?'#f4b062':'#a9a0a076')
 }else if(k==='lamp'){R(x+4,y-22,1,6+rise*4,brass);R(x+4,y-16+rise*4,2,2,gold)}
 else if(k==='radio'){R(x+I(5*rise),y-25,1,2,'#ffc980');fx(x+4,y-25,9,'#ffb35a45')}
 else if(k==='board'){R(x-5,y-40,11,10,'#edc57629');fx(x,y-35,12,'#ffce7545')}
 else if(k==='shop'){R(x-3*rise,y-36,6*rise,29,'#1c151b');for(let j of [-1,1])R(x+j*3*rise,y-23,1,3,gold)}
 else if(k==='clean'){for(let n=0;n<6;n++)dot(x+Math.sin(n*2)*rise*9,y-p*18+n%2,'#aa9884')}
}
