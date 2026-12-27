const NC=(()=>{
const names=['Кот','Пёс','Кролик','Свинка','Улитка','Рыбки','Лиса','Лягушка','Сова','Ёж','Енот','Черепаха','Хомяк','Белка','Летучая мышь'],
colors=['#d68c53','#b88961','#eadaca','#ea9488','#bc7744','#ffb651','#db6836','#8fa952','#ac8876','#975f46','#8994a1','#79a561','#deab6c','#c47239','#8069a5'],
tones=['Родной','Мандарин','Снег','Черника','Мята','Сирень'], dyes=['','#cb723d','#cdd5cf','#545681','#499f8e','#a67db7'],
food=['Рыба','Мясо','Морковь','Яблоко','Салат','Хлопья','Ягоды','Мошки','Корм','Ягоды','Виноград','Зелень','Зёрна','Орехи','Фрукты'],
looks={tone:tones,skin:['Обычный','Пятнышки','Полоски','Ночной'],hat:['Нет','Бант','Цилиндр','Берет'],wear:['Нет','Шарф','Жилет','Косынка'],eyes:['Нет','Очки','Монокль'],tank:['Дуб','Морской','Янтарь'],school:['Золотые','Неоны','Коралловые']},
labels={tone:'Окрас',skin:'Скин',hat:'Головной убор',wear:'Одежда',eyes:'Очки',tank:'Аквариум',school:'Стайка'},
cfg=()=>SAVE.noirHome??={pet:0,styles:{},own:{},ads:{},love:{},plant:0,lights:true,fire:true,clean:0,stamps:{}},
pet=()=>cfg().pet,style=i=>cfg().styles[i]||{},love=i=>cfg().love[i]||0,
tank=i=>i===5,water=i=>[4,5,7,11].includes(i),
cream='#ffe5ac',edge='#161521',brown='#694139',brass='#ce9961';
let g,now=0,ix=0,tab=0,draft={},heart=0,locked=false;
const I=Math.round,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(I(x),I(y),I(w),I(h))},box=(x,y,w,h,c)=>{R(x,y,w,h,edge);R(x+1,y+1,w-2,h-2,c)},dot=(x,y,c)=>R(x,y,1,1,c);
function animal(i,s,x,y,flip=false,nap=false,walking=false){
 if(i<0)return
 g.save();g.translate(I(x),I(y));g.scale(flip?-1:1,1)
 const a=dyes[s.tone]||colors[i],b=sh(a,-.28),h=sh(a,.24),tick=now/215,w=I(Math.sin(tick))
 if(i===4){
 R(-8,-3,17,3,ink);R(-7,-3,15,2,'#b69570');R(-5+w,-1,12,1,'#836454')
 oval(-2,-6,5,5,edge);oval(-2,-6,4,4,a);oval(-2,-6,3,3,b);oval(-2,-6,2,2,h)
 R(-3,-7,3,2,b);dot(-2,-6,a);R(-6,-8,2,2,h)
 R(3,-7,5,5,'#af906b');R(5,-7,3,4,'#dec090')
 for(let j of [4,7]){let v=nap?-7:-10+w;R(j,v,1,-v-5,'#d6b187');R(j-1,v-1,2,2,ink);if(!nap)dot(j-1,v-1,cream)}
 if(s.hat===1){R(-6,-13,3,3,'#bb414a');R(-2,-13,3,3,'#bb414a');dot(-3,-12,gold)}
 if(s.hat===2){box(-6,-15,7,5,'#424152');R(-7,-11,9,1,edge);R(-5,-12,5,1,brass)}
 if(s.hat===3){oval(-2,-11,4,1,'#983c47');dot(-3,-13,brass)}
 }else if(i===5){
 const col=[a,'#5eb6bf','#d36a5c'][s.school||0]
 for(let j=0;j<3;j++){
 const t=tick*.23+j*2.7
 g.save();g.translate(I(Math.sin(t)*10),-5-j*6+I(Math.sin(2*t)));g.scale(Math.cos(t)>0?1:-1,1)
 const fin=sh(col,-.32)
 R(-5,-1,3,3,fin);dot(-5,-2+w,col);dot(-5,2+w,col)
 R(-3,-1,8,3,fin);R(-2,-2,5,4,col);R(0,-3,2,1,fin)
 R(-2,0,6,1,sh(col,.32));R(-1,1,3,1,'#c9b599');dot(3,-1,ink);dot(4,0,col);g.restore()
 }
 }else petPose(i,s,nap,walking)
 g.restore()
}
function tankArt(x,y,s){
 let c=['#724534','#365565','#ae723a'][s.tank||0];box(x-23,y-14,46,14,c);R(x-22,y-13,44,2,brass);R(x-1,y-11,1,10,edge);R(x-4,y-7,2,1,cream);R(x+2,y-7,2,1,cream)
 box(x-22,y-39,44,26,'#1a4858');R(x-20,y-36,40,2,'#437482');R(x-20,y-17,40,2,'#ac875a')
 for(let k=0;k<6;k++){R(x+(k<3?-19:10)+k%3*3,y-18-(k*7)%9,2,2+(k*7)%9,'#498275');dot(x+15-k*6,y-18-(now/200+k*6)%15,'#8db7b7')}
 animal(5,s,x,y-16)
}
function portrait(){
 let cv=$('friendPic');if(!cv)return;paintCards();g=cv.getContext('2d');g.imageSmoothingEnabled=false
 R(0,0,144,94,'#211921')
 g.save();g.translate(-83,0);skyline();g.restore()
 for(let y=50;y<94;y+=6){R(0,y,144,5,'#332932');R(0,y,144,1,'#45343a')}
 g.save();g.translate(1,0);furnitureArt('lamp',20,60);g.restore()
 penumbra(21,35,37,39,'#f2ac5052')
 panel(16,64,112,23,ink,'#916349','#40232b')
 for(let k=0;k<13;k++)for(let y of [67,83])R(21+k*8,y,3,1,'#906849')
 penumbra(74,78,33,5,'#0a0612cf')
 g.save();if(ix===5){g.scale(2,2);tankArt(36,43,draft)}else{g.translate(72,78-(heart>now?3:0)-(ix===14?9:0));const z=[4,7,9,11,12].includes(ix)?4:3;g.scale(z,z);animal(ix,draft,0,0)}g.restore()
  if(heart>now)drawHeart(89,22+I((heart-now)/100))
}
function drawHeart(x,y){R(x,y,5,2,'#ef8976');R(x+1,y+2,3,1,'#ef8976');dot(x+2,y+3,'#ef8976');dot(x+2,y,edge)}
function bond(i,kind){
 let h=cfg(),k=i+kind;if(Date.now()-(h.stamps[k]||0)>45000){h.stamps[k]=Date.now();h.love[i]=Math.min(24,love(i)+1);save()}
 heart=now+1400
}
let actionKey='',choices=[],pick=0
function bill(){return petBill(ix,draft,choices)}
function petBill(ix,draft,choices){
 let p=cfg(),out=[],add=(k,n)=>{if(!p.own[k])out.push([k,n])}
 if(ix>=3)add('pet'+ix,60+(ix%5)*15)
 for(let k of choices)if(draft[k])add(ix+'-'+k+draft[k],k==='tone'?15:30)
 return out
}
const bt=(txt,key,sel=false)=>'<button class="btn sm '+(sel?'primary':'')+'" data-nc="'+key+'">'+txt+'</button>'
function album(next=pet()<0?0:pet(),t=0,keep=false){
 ix=(next+names.length)%names.length;tab=t;if(!keep)draft={...style(ix)}
 choices=ix===5?['tone','tank','school']:ix===4?['tone','hat']:Object.keys(looks).slice(0,5)
 let h=cfg(),cost=bill(),price=cost.reduce((a,v)=>a+v[1],0),id=cost[0]?.[0],need=id?.startsWith('pet')?2:1
 actionKey=id
 let html='<div class="ncTop"><div><small>ЗНАКОМСТВО　 '+(ix+1)+' / 15</small><h2>Мои питомцы</h2></div><div>'+bt('Без питомца','none')+bt('Назад','back')+'</div></div><div class="ncGrid"><div><div class="ncFrame"><canvas id="friendPic" width="144" height="94" data-nc="pet"></canvas>'+bt('‹','prev')+bt('›','next')+'</div><h2>'+esc(draft.name||names[ix])+(residents().includes(ix)?' ✓':'')+'</h2><span style="color:#ef997b">'+'♥ '.repeat(Math.min(4,Math.ceil(love(ix)/6)))+'♡ '.repeat(4-Math.ceil(love(ix)/6))+'</span> · '+hCoin()+'</div><div><div class="ncTop">'+['Питомцы','Стиль','Дружба','Досье'].map((n,j)=>bt(n,'tab'+j,j===tab)).join('')+'</div>'
 if(!tab)html+=cards()
 if(tab===1)html+='<input id="petName" placeholder="Имя питомца" maxlength="18" value="'+esc(draft.name||'')+'">'+choices.map(k=>k==='tone'?'<div class="colname">Окрас · '+tones[draft.tone||0]+'</div>'+swatches():'<div class="ncTop"><span>'+labels[k]+'</span><div>'+bt('‹','l'+k)+' '+looks[k][draft[k]||0]+' '+bt('›','r'+k)+'</div></div>').join('')+bt('Вернуть исходный вид','reset')
 if(tab===2)html+='<h3>Доверие · '+love(ix)+' / 24</h3><p>Уход добровольный. Дружба не убывает, пока вас нет. '+(ix===5?'Покормите рыбок у аквариума.':'Погладьте друга в кабинете, наполните миски или поиграйте с ним. Он сам выберет время для отдыха.')+'</p>'
 if(tab===3)html+='<h3>'+names[ix]+'</h3><p>Любимое угощение — '+food[ix].toLowerCase()+'. '+['Греется у камина.','Бежит за мячом.','Прячет морковь.','Сопит во сне.','Изучает ковёр.','Танцуют у водорослей.','Любит охотиться за мячом.','Слушает дождь.','Просыпается к полуночи.','Любит прятаться.','Моет лапы.','Никуда не спешит.','Запасает еду.','Считает орешки.','Любит темноту.'][ix]+'</p>'
 html+='<div class="ncBuy">'+pairControls(price)+(price?bt((id.startsWith('pet')?'Питомец':'Предмет')+' · Реклама '+(h.ads[id]||0)+'/'+need,'ad'):'')+'</div></div></div>'
 UI.modal(html,{cls:'friends'});portrait();if($('petName'))$('petName').oninput=e=>draft.name=e.target.value
}
function hCoin(){return (SAVE.coins||0)+' монет'}
async function choose(k){
 if(locked)return
 let h=cfg()
 if(k==='pet'){heart=now+1100;return}
 if(k==='back'){UI.closeModal(true);return}
 if(k==='remove'){setPair(h,residents().filter(i=>i!==ix));saveNow();return album(ix,0)}
 if(k==='none'){setPair(h,[]);saveNow();UI.closeModal(true);return}
 if(k==='prev'||k==='next')return album(ix+(k==='prev'?-1:1),tab)
 if(k.startsWith('id'))return album(+k.slice(2),1)
 if(k.startsWith('tab'))return album(ix,+k.slice(3),true)
 if(k.startsWith('dye'))draft.tone=+k.slice(3)
 if(k==='reset')draft={name:draft.name}
 if(k==='save'||k==='swap0'||k==='swap1'){
 let list=bill(),cost=list.reduce((a,v)=>a+v[1],0)
 if(cost>SAVE.coins)return UI.toast('Не хватает монет','red')
 SAVE.coins-=cost;list.forEach(([k])=>h.own[k]=true);let ids=residents()
 if(!ids.includes(ix)){if(ids.length===2)ids[k==='swap0'?0:1]=ix;else ids.push(ix);setPair(h,ids)}
 h.styles[ix]={...draft};saveNow();UI.closeModal(true);SFX.good();return}
 if(k==='ad'){
 let id=actionKey;if(!id)return;locked=true;try{if(await ADS.rewarded('Питомцы · '+names[ix])){h.ads[id]=(h.ads[id]||0)+1;if(h.ads[id]>=(id.startsWith('pet')?2:1))h.own[id]=true;saveNow()}else UI.toast('Награда не получена')}finally{locked=false}}
 let f=k.slice(1);if(looks[f])draft[f]=((draft[f]||0)+(k[0]==='l'?-1:1)+looks[f].length)%looks[f].length
 album(ix,tab,true)
}
