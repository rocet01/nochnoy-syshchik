const residents=()=>[pet(),cfg().second].filter((i,k,l)=>Number.isInteger(i)&&i>=0&&i<names.length&&l.indexOf(i)===k&&pet()>=0)
const active=()=>residents().filter(i=>i!==5)
const actors=new Map()
function friend(i){
 if(!actors.has(i))actors.set(i,{x:i%2?200:119,y:129,path:[],next:0,task:'',end:0,heart:0})
 return actors.get(i)
}
function tag(i){return style(i).name||names[i]}
function setPair(h,l){
 const before=residents()
 h.pet=l[0]??-1;h.second=l[1]??-1
 for(const i of before)if(!l.includes(i))actors.delete(i)
 if(active().length===2&&dist(...active().map(friend))<14)Object.assign(friend(active()[1]),{x:196,y:126})
}
function pairControls(price){
 let ids=residents(),inRoom=ids.includes(ix)
 let text='<div class="duo"><small>В кабинете · '+ids.length+' / 2</small>'+ids.map(i=>'<button data-nc="id'+i+'">'+esc(tag(i))+'</button>').join('')+'</div>'
 let suffix=price?' · '+price+' монет':''
 if(inRoom)return text+bt('Сохранить'+suffix,'save',true)+bt('Отпустить','remove')
 if(ids.length===2)return text+ids.map((i,j)=>bt('Заменить · '+esc(tag(i))+suffix,'swap'+j,j===1)).join('')
 return text+bt((ids.length?'Взять вторым':'Взять в кабинет')+suffix,'save',true)
}
const icons={
 ball:['...####...','..#wwwr#..','.#wwrrrd#.','#wwrrrddd#','#wrrrddww#','#rrrddwwg#','#rrddwwgg#','.#ddwwgg#.','..#wggg#..','...####...'],
 yarn:['...#####...','..#accca#..','.#caaccab#.','#cccaacbac#','#abccabacc#','#aabcbacbb#','#cabbacbbc#','.#baccbcc#.','..#cbccb#..','...#####...'],
 mouse:['...##.......','..#pp#..##..','..#gg#.#pp#.','.##llllgg#..','#llwlllgll#.','#gglllgg#lg#','#gggggggllp#','.##########.'],
 paper:['..###..','. #wlw##'.replace(' ',''),'#wlllg#','#glwwl#','.#glg#.','..###..'],
 cap:['.###.','#ttg#','#tbb#','.###.'],
 can:['.####.','#wwll#','#rdgg#','#rrdd#','#wwwg#','#rrdd#','#rdgg#','#llgg#','.####.'],
 duck:['..###....','.#yyyo#..','ooy#yy#..','..#yy#..#','.##yyyyy#','#yyyoyyy#','.#ooooo#.','..#####..'],
 leaf:['....##.','...#f#.','..#ffh#','.#hfh#.','#hhh#..','.#h#...','#......']
}
const colorsToy={'#':'#17141f',w:'#efdbb7',l:'#c0ab8e',g:'#746264',r:'#c24e3a',d:'#793539',a:'#64969b',b:'#335662',c:'#487987',p:'#d37e78',t:'#c5a060',y:'#e5aa47',o:'#ad6633',f:'#7e9a58',h:'#4d6646'}
const toy=(name,x,y,q=0)=>{
 let rows=icons[name];g.save();g.translate(I(x),I(y));penumbra(0,0,Math.max(4,rows[0].length*.72),2,'#0b0a15b0');g.translate(0,-I(rows.length/2));g.rotate(Math.PI*.5*q)
 rows.forEach((row,j)=>[...row].forEach((key,k)=>{if(colorsToy[key])dot(k-Math.floor(row.length/2),j-Math.floor(rows.length/2),colorsToy[key])}));g.restore()
}
function loose(name,x,y){return {name,x,y,vx:0,vy:0,roll:0,bump:0}}
const scraps=[loose('paper',53,122),loose('can',247,142),loose('cap',96,88),loose('leaf',272,106),loose('paper',193,69),loose('cap',125,161),loose('paper',268,74)]
const toys=[loose('ball',116,131),loose('yarn',205,83),loose('mouse',189,143)]
const dirty=()=>!cfg().clean||Date.now()-cfg().clean>86400000
function scatter(a,dt,x,y,dx,dy){
 const d=dist(a,{x,y}),m=Math.hypot(dx,dy),light=['leaf','paper'].includes(a.name)
 if(d<8&&m>0&&now>a.bump){
 let kick=(light?0.85:1.52)*Math.min(130,m)
 a.vx=dx/m*kick+(a.x-x)*3;a.vy=dy/m*kick+(a.y-y)*3;a.bump=now+160
 }
 let steps=Math.ceil(Math.max(Math.abs(a.vx),Math.abs(a.vy))*dt/2)||1
 for(let j=0;j<steps;j++)for(let k of ['x','y']){
 let v='v'+k,delta=a[v]*dt/steps;a[k]+=delta
 if(!free(a.x,a.y)){a[k]-=delta;a[v]*=light?-.16:-.58}
 }
 let speed=Math.hypot(a.vx,a.vy);a.roll+=speed*dt/7
 let drag=Math.exp(-dt*(light?5.3:a.name==='cap'?1.95:2.85))
 a.vx*=drag;a.vy*=drag;if(speed<1)a.vx=a.vy=0
}
function bowl(x,y,i,drink){
 let m=friend(i).meal,wet=drink&&m?.kind==='water',fed=!drink&&m?.kind==='feed'
 R(x-5,y-4,10,3,edge);R(x-4,y-2,8,3,edge);R(x-4,y-3,8,2,drink?'#577795':'#a05842');R(x-3,y-1,6,1,drink?'#45617a':'#813f35')
 R(x-3,y-3,6,1,wet?'#88bcd0':fed?'#cd9452':'#342934')
 if(fed)for(let n=0;n<(m.phase==="walk"?3:Math.ceil((m.until-now)/650));n++)R(x-3+2*n,y-4-n%2,2,2,['#c67c48','#aa4c38','#ec8634','#b24634','#71ae5f','#e8bf70','#8c4960'][i]||'#c89960')
}
function placePets(add){
 if(dirty())for(let a of scraps)add('scrap',a.x,a.y,7,6,'Пнуть',()=>toy(a.name,a.x,a.y,Math.floor(a.roll)%4),true,{a})
 if(!active().length)return
 for(let t of toys)add('play',t.x,t.y,11,10,['Мяч','Клубок','Мышка'][toys.indexOf(t)]+' · поиграть',()=>{
 let q=Math.floor(t.roll)%4
 if(t.name==='mouse'){R(t.x-10,t.y-4,5,1,'#a9807e');R(t.x-11,t.y-7,1,4,'#a9807e');q=0}
 if(t.name==='yarn')threadArt(t)
 toy(t.name,t.x,t.y,q)
 },true,{a:t})
 for(let [j,i] of active().entries()){
 let a=friend(i),x=75+j*29
 for(let n=0;n<2;n++)add(n?'water':'feed',x+n*12,157,10,6,(mealStatus(i,n?'water':'feed')||(n?'Вода':food[i]))+' · '+tag(i),()=>bowl(x+n*12,157,i,n),true,{i})
 add('pet',a.x,a.bath&&a.bath.phase!=='walk'?134:a.y,15,17,'Погладить · '+tag(i),()=>{
 let x=I(a.x),y=I(a.y),step=a.path.length>0,hover=i===14?I(2*Math.sin(now*.005))-4:0
 const washing=a.bath&&a.bath.phase!=='walk'
 if(washing){hover=0;g.save();if(a.bath.phase==='wash'||(x<34&&y>122)){g.beginPath();g.rect(10,82,34,41);g.clip()}}
 if(a.meal?.phase==='eat')y+=1+I(Math.sin(now*.017))
 penumbra(x,y,7,2,'#050712aa');if(i===0)tabby(style(i),x,y,a.left,a.nap,step);else animal(i,style(i),x,y+hover+(step&&i!==4?I(Math.sin(now*.018)):0),a.left,a.nap,step)
 if(washing){g.restore();splash(a)}
 if(now<a.heart)drawHeart(x-2,y-23+hover);else if(a.nap){g.fillStyle=cream;g.font='7px monospace';g.fillText('z',x+6,y-15)}
 },true,{i})
 }
 let b=active().slice().sort((a,b)=>dist(friend(a),hero)-dist(friend(b),hero))[0]
 add('bath',25,131,24,14,active().some(id=>friend(id).bath)?'Ванночка занята':active().length>1?'Искупать питомца':'Искупать · '+tag(b),()=>{bathArt()},true,{i:b})
}
function care(o){
 let k=o.k
 if(k==='clean'){cfg().clean=Date.now();UI.toast('В кабинете порядок');return}
 if(k==='scrap'||k==='play'){
 let v=o.a,d=Math.hypot(v.x-hero.x,v.y-hero.y)||1;v.vx=(v.x-hero.x)*125/d;v.vy=(v.y-hero.y)*125/d||-80;v.bump=now+260
 if(k==='scrap')return
 }
 let ids=k==='play'?active():[o.i]
 for(let i of ids){
 let a=friend(i)
 if(a.meal||a.bath)continue
 a.resting=false
 if(['feed','water','fish'].includes(k)){
 a.path=[];a.task='';a.end=0;a.nap=false
 a.meal={kind:k,phase:i===5?'eat':'walk',until:now+1600,deadline:now+35000}
 continue
 }
 a.task=k;a.end=now+(i===4?17000:6500);a.next=0;a.nap=false;a.toy=o.a
 if(k==='pet'){a.heart=now+1700;a.path=[]}
 bond(i,k)
 }
}
function simulation(dt,dx,dy){
 if(dirty())for(let a of scraps)scatter(a,dt,hero.x,hero.y,dx,dy)
 if(active().length)for(let a of toys){scatter(a,dt,hero.x,hero.y,dx,dy);if(a.name==='yarn')followThread(a)}
 if(residents().includes(5))approachBowl(5,0,friend(5))
 for(let [j,i] of active().entries()){
 let a=friend(i)
 if(a.bath&&bathe(a,i,dt))continue
 if(a.meal)approachBowl(i,j,a)
 if(!a.bath&&!a.meal&&now>a.next){
 let target=now<a.end?({play:[a.toy?.x+j*7,a.toy?.y],pet:[a.x,a.y]})[a.task]:null
 const sleepy=!target&&(now+i*3307)%32000>24700
 a.nap=false
 const bed=i===0&&cfg().fire?[246,63]:[48+j*21,117]
 let dest=target||(sleepy?bed:[90+Math.random()*135,73+Math.random()*68])
 a.resting=sleepy
 a.path=plot(a,...dest);a.next=now+(target?600:sleepy?12500:i===4?7300:3400)
 }
 if(a.resting&&!a.path.length&&!a.meal&&!a.bath){
 a.resting=false;a.nap=true;a.next=now+4900
 }
 let p=a.path.at(-1)
 if(p){let v=Math.min(1,(i===4?12:a.task==='play'&&a.end>now?73:39)*dt/Math.max(.01,dist(p,a)));if(Math.abs(p.x-a.x)>.1)a.left=p.x<a.x;a.x+=(p.x-a.x)*v;a.y+=(p.y-a.y)*v;if(v===1)a.path.pop()}
 if(a.task==='play'&&a.end>now&&dist(a,a.toy)<8&&a.toy.bump<now){a.toy.bump=now+750;let mate=friend(active()[1-j]??i)
 if(mate!==a&&mate.task==='play'&&mate.toy===a.toy&&mate.end>now&&dist(a,mate)>14){
 const speed=92/dist(a,mate);a.toy.vx=(mate.x-a.x)*speed;a.toy.vy=(mate.y-a.y)*speed
 mate.left=a.x<mate.x
 }else{a.toy.vx=a.x<156?66:-66;a.toy.vy=(a.y<100?1:-1)*36}
 a.next=now+300;a.heart=now+600}
 }
}

// Каждое звено хранит положение на полу, даже когда сам клубок поворачивается.
function followThread(t){
 const length=12
 if(!t.thread)t.thread=Array.from({length},(_,i)=>({x:t.x+i+1,y:t.y-1+Math.sin(i*.54)}))
 let p={x:t.x,y:t.y-1}
 for(let a of t.thread){
 let dx=a.x-p.x,dy=a.y-p.y,d=Math.hypot(dx,dy)||1
 let k=1/d
 a.x=p.x+dx*k;a.y=p.y+dy*k
 if(!free(a.x,a.y)){a.x=p.x;a.y=p.y}
 p=a
 }
}
function threadArt(t){
 if(!t.thread)return
 for(let a of t.thread)dot(a.x,a.y+1,'#15132380')
 for(let a of t.thread)dot(a.x,a.y,'#639597')
}

// Одна порция на питомца. Таймер сытости начинается с последнего кусочка.
function mealStatus(i,k){
 const a=friend(i)
 if(a.meal)return a.meal.phase==='walk'?'Идёт к миске':a.meal.kind==='water'?'Пьёт':'Ест'
 if((cfg().nextMeal?.[i+'-'+k]||0)>Date.now())return k==='water'?'Вода пока не нужна':i===5?'Рыбки сыты':'Уже сыт'
 return ''
}
function finishMeal(i,a,j){
 let k=a.meal.kind
 ;(cfg().nextMeal??={})[i+'-'+k]=Date.now()+(k==='water'?300000:600000)
 a.meal=null;a.task='';a.end=0;a.heart=now+1050
 a.path=i===5?[]:plot(a,84+j*35,125)
 a.next=now+(i===4?4400:1950)
 bond(i,k);saveNow()
}
function approachBowl(i,j,a){
 const m=a.meal
 if(!m)return
 if(m.phase==='eat'){
 if(now>=m.until)finishMeal(i,a,j)
 return
 }
 const x=75+j*29+(m.kind==='water'?12:0)
 if(Math.hypot(a.x-x,a.y-152)<4){
 a.path=[];a.left=false;m.phase='eat';m.until=now+1900
 }else if(now>=m.deadline){
 a.meal=null;a.path=[];a.next=0
 }else if(!a.path.length||m.x!==x){
 a.path=plot(a,x,152);m.x=x
 }
}
function startBath(i){
 if(!active().includes(i)||active().some(id=>friend(id).bath))return
 const a=friend(i)
 if(a.meal)return UI.toast('Пусть закончит у миски')
 a.task='';a.end=0;a.nap=false;a.resting=false;a.heart=0
 a.path=plot(a,44,128)
 a.bath={phase:'walk',elapsed:0}
}
function bathe(a,i,dt){
 const b=a.bath
 if(b.phase==='walk'){
 if(a.path.length)return false
 if(dist(a,{x:44,y:128})>4){a.path=plot(a,44,128);return true}
 b.phase='enter';b.from=a.x
 }
 b.elapsed+=dt
 const t=b.elapsed,slow=i===4,hop=slow?1.4:.58,arc=slow?6:13
 if(t<hop){
 let p=t/hop;a.x=b.from+(24-b.from)*p;a.y=128-1*p-arc*4*p*(1-p);a.left=true
 }else if(t<hop+3.1){
 b.phase='wash';a.x=24+Math.sin(t*4);a.y=127+Math.sin(t*7)*1.6;a.left=false
 }else if(t<2*hop+3.1){
 b.phase='leave';let p=(t-hop-3.1)/hop;a.x=24+21*p;a.y=127+6*p-arc*4*p*(1-p)
 }else if(t<2*hop+4.2){
 b.phase='shake';a.x=45+Math.sin(t*34)*(slow?.3:1.6);a.y=133
 }else{
 a.bath=null;a.heart=now+1000;a.next=now+2300;a.path=plot(a,65,124);bond(i,'bath')
 }
 return true
}
function splash(a){
 const b=a.bath,t=b.elapsed,inside=b.phase==='wash'
 if(inside){
 for(let j=0;j<8;j++){
 let y=122+Math.sin(j+t*7)*.8
 R(16+j*2,y,2,2,j%2?'#84aeb6':'#668c9c')
 if(j%3)R(16+j*2,y-1,2,1,'#d4dfda')
 }
 R(14,124,22,1,'#bfbeb1')
 }
 if(inside||b.phase==='shake')for(let j=0;j<10;j++){
 let u=(t*1.85+j*.37)%1,d=j%2?1:-1
 let x=a.x+d*(4+u*(inside?9:13)),y=(inside?121:127)-Math.sin(u*Math.PI)*(4+j%5)+u*4
 R(x,y,1,j%3?1:2,'#a5cbdc')
 }
}
