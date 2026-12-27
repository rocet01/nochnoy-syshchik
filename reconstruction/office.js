const pal={...PAL.study,wood:'#654438',fab:'#743e44',acc:brass},hero={x:156,y:137},buddy={x:128,y:125},ball={x:104,y:134,vx:0,vy:0}
let face='down',frame=0,walking=false,seated=false,focus,route=[],pending,anim=null,nap=false,mode='',until=0,patrol=0,session=0,items=[],cam=0,vw=320,far=0
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),fx=(x,y,r,color)=>{let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,'#feaf5200');R(x-r,y-r,r*2,r*2,a)}
function objects(){
 let i=pet(),h=cfg()
 items=[]
 function add(k,x,y,w,z,title,draw,soft=false,data={}){items.push({k,x,y,w,z,title,draw,soft,...data})}
 function furniture(k,type,x,y,title){
 let [w,z]=({desk:[60,38],lamp:[16,35],sofa:[49,28],bookshelf:[40,47],shelf:[44,47],wardrobe:[34,47],clock:[19,44],fireplace:[50,47]})[type]||[18,31]
 add(k,x,y,w,z,title,()=>furnitureArt(type,x,y))}
 furniture('archive','bookshelf',29,54,'Архив')
 if(residents().includes(5))add('fish',75,54,46,40,mealStatus(5,'fish')||'Покормить рыбок',()=>tankArt(75,54,style(5)),false,{i:5})
 else furniture('bonus','shelf',72,54,'Бонусные дела')
 furniture('board','clock',222,54,'Рекорды')
 furniture('fire','fireplace',257,54,h.fire?'Потушить камин':'Зажечь камин')
 furniture('shop','wardrobe',300,54,'Гардероб')
 furniture('lamp','lamp',20,103,h.lights?'Погасить лампу':'Включить лампу')
 furniture('sit','sofa',59,105,'Сесть на диван')
 furniture('desk','desk',160,116,'Выбрать дело')
 furniture('plant',h.plant>=3?'palm':'plant',295,114,'Полить растение')
 add('radio',291,157,28,29,'Радио',wireless)
 add('egg',236,164,40,20,'Дела-пасхалки',()=>{
 box(216,144,40,20,brown);R(217,147,38,2,brass);for(let j=0;j<6;j++){box(219+6*j,151,5,10,['#5d3643','#3c5759','#8c6546'][j%3]);dot(221+6*j,153,cream)}
 box(225,137,14,8,'#c6a370');R(228,139,7,1,brown);R(228,141,5,1,brown)
 })
 add('door',160,181,40,18,'Выбрать дело',()=>{
 let u=I(clamp(1-Math.hypot(hero.x-160,hero.y-170)/31,0,1)*14)
 g.save();g.translate(9,0)
 R(130,166,42,20,ink);R(132,168,38,16,'#211924')
 for(let i=0;i<6;i++)R(133+i*6,169,5,13,'#392e35')
 R(129,165,44,3,'#825443');R(130,164,42,1,'#c28a54')
 for(let j of [-1,1]){g.save();g.translate(151+j*19,168);g.scale(-j,1);let w=19-u
 panel(0,0,w,16,ink,'#825643','#4d302c');if(w>8){panel(2,2,w-5,10,'#36212b','#835539','#55302a');R(w-4,8,2,2,gold)}g.restore()}
 g.restore()
 })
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
 let path=[];for(let z=best;z!==start;z=seen.get(z))path.push({x:z%80*4,y:Math.floor(z/80)*4});return path
}
function tap(x,y){
 if(seated){seated=false;return}
 let o=items.filter(o=>Math.abs(x-o.x)<o.w/2+3&&y>=o.y-o.z-3&&y<=o.y+4).sort((a,b)=>b.y-a.y)[0]
 pending=o
 if(o&&o.k==='desk'){
 let side=[{x:160,y:84},{x:124,y:103},{x:196,y:103},{x:160,y:122}].sort((a,b)=>dist(hero,a)-dist(hero,b))[0]
 route=plot(hero,side.x,side.y)
 }else if(o?.k==='bath')route=plot(hero,25,144)
 else route=plot(hero,o?o.x:x,o?o.y+7:y)
}
function use(o){
 if(seated){seated=false;return}
 if(!o||ADS.busy)return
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
 let h=cfg(),k=o.k;face=dir8(o.x-hero.x,o.y-hero.y)||face;anim={x:o.x,y:o.y,k,start:now};SFX.click()
 if(['archive','shop','bonus','board','bonus2'].includes(k)){STATE.screen=k==='bonus2'?'bonus':k;UI.render();return}
 if(k==='album')return album()
 if(k==='door')return caseFiles()
 if(k==='egg')return eggList()
 if(k==='desk')return caseFiles()
 if(k==='sit')seated=true
 if(k==='radio')return radio()
 if(k==='lamp')h.lights=!h.lights
 if(k==='fire')h.fire=!h.fire
 if(k==='plant'&&Date.now()-(h.watered||0)>60000){h.plant=Math.min(4,h.plant+1);h.watered=Date.now()}
 if(['clean','scrap','feed','water','bath','fish','pet','play'].includes(k))care(o)
 saveNow()
}
function update(dt){
 const keys=ENG.keys,j=ENG.joy
 let dx=j?j.x:(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=j?j.y:(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0),speed=(ENG.sprint||keys.shift?120:82)*dt
 if(dx||dy){route=[];pending=null;seated=false}
 else if(route.length){let p=route.at(-1);dx=p.x-hero.x;dy=p.y-hero.y;let n=Math.hypot(dx,dy);if(n<=speed){speed=n;route.pop()}}
 else if(pending){let o=pending;pending=null;walking=false;frame=0;if(o.k==='desk'||dist(hero,o)<33)use(o);return}
 walking=!!(dx||dy)
 if(walking){let sx=hero.x,sy=hero.y,n=Math.hypot(dx,dy);dx*=speed/n;dy*=speed/n;face=dir8(dx,dy)||face;if(free(hero.x+dx,hero.y))hero.x+=dx;if(free(hero.x,hero.y+dy))hero.y+=dy;dx=hero.x-sx;dy=hero.y-sy;let moved=Math.hypot(dx,dy);walking=moved>0;hero.gait=((hero.gait||0)+moved)%40;frame=1+Math.floor(hero.gait/5)}else{frame=0;hero.gait=0}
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
 let im=figure(playerApp(),seated?"down":face,seated?9:walking?frame:anim&&now-anim.start<930?9+Math.ceil(3*Math.sin(Math.PI*(now-anim.start)/930)):now%4100<115?13:0,true)
 if(seated){g.drawImage(im,50,72)}
 else{penumbra(hero.x,hero.y,7,2,'#1009169e');g.drawImage(im,I(hero.x)-9,I(hero.y)-29)}
 }}
 for(let o of [...items,player].sort((a,b)=>a.y-b.y))o.draw()
 if(h.plant>0)for(let j=0;j<h.plant;j++)R(288+(7*j)%14,92-j*3,3,3,'#d49b77')
 if(anim&&now-anim.start<930){
 let p=(now-anim.start)/930,{x,y,k}=anim
 if(['plant','water','feed','fish'].includes(k)){
 let end=k==='plant'?y-9:k==='fish'?y-26:y-4
 if(k==='water'||k==='plant'){box(x-12,end-13,8,6,'#507281');R(x-5,end-12,5,2,'#799396')}
 for(let j=0;j<6;j++){let t=(p*3+j*.17)%1;R(x-1+t*2,end-10+10*t,1,2,['feed','fish'].includes(k)?brass:'#7dcfdf')}
 }
 }
 if(h.lights)fx(22,77,64,'#ffb05a43');else R(0,0,320,192,'#070e2c46')
 if(h.fire){fx(257,44,46,'#fb862848');penumbra(257,55,45,29,'#ea7a2830')}
 if(h.lights)fx(141,86,46,'#d9964824')
 souvenir();midnight(h);finish()
 const metric=o=>o.k==='desk'?Math.hypot(Math.max(0,Math.abs(hero.x-160)-30),Math.max(0,Math.abs(hero.y-102)-14)):dist(hero,o)
 focus=items.filter(o=>metric(o)<(o.k==='desk'?15:o.soft?13:Math.max(22,o.w*.64))).sort((a,b)=>metric(a)-metric(b))[0]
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
 if(k==='toggle'||k.startsWith('track-')){
 SAVE.settings.music=k==='toggle'?!SAVE.settings.music:true
 if(k.startsWith('track-'))MUSIC.setTrack(k.slice(6))
 SAVE.settings.music?MUSIC.start():MUSIC.stop();saveNow();return radio()}
 if(k==='resume'){UI.closeModal(true);if(ENG.player)ENG.player.app=playerApp();STATE.screen='scene';UI.render();return}
 if(k==='exit')return exit()
 if(k==='act')return act()
 if(k==='friends')return album()
 if(k==="cases"){seated=false;return use(items.find(o=>o.k==="desk"))}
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
 UI.modal('<div class="bookHead"><h2>Дела</h2>'+bt('Назад','back')+'</div><div class="papers">'+opts.map(([k,n,note])=>'<button data-'+(k==='resume'?'nc':'act')+'="'+k+'"><i></i><span><b>'+n+'</b><small>'+note+'</small></span><em>›</em></button>').join('')+'</div>',{cls:'personalFile'})
}
