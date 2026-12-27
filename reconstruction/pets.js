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
function animal(i,s,x,y,flip=false,nap=false){
 if(i<0)return;g.save();g.translate(I(x),I(y));g.scale(flip?-1:1,1);
 const a=dyes[s.tone]||colors[i],b=sh(a,-.28),h=sh(a,.24),tick=now/215,w=I(Math.sin(tick)),blink=nap||now%3600<115;
 function eye(x,y){R(x,y,2,blink?1:2,edge);if(!blink)dot(x,y,'#b6986b')}
 if(i===5){
 let col=[a,'#5eb6bf','#d36a5c'][s.school||0];for(let j=0;j<3;j++){
 g.save();g.translate(I(Math.sin(tick*.23+j*3)*9),-5-j*6);g.scale(Math.cos(tick*.23+j*3)>0?1:-1,1);
 let fin=sh(col,-.28)
 R(-5,-1,3,3,fin);dot(-5,-2,col);dot(-5,2,col)
 R(-3,-1,8,3,fin);R(-2,-2,5,4,col);R(0,-3,2,1,fin)
 R(-2,0,6,1,sh(col,.32));R(-1,1,3,1,'#c9b599');dot(3,-1,ink);dot(4,0,col);g.restore()}
 }else if(i===4){
 box(-7,-4,15,4,h);box(-6,-10,10,9,a);R(-4,-8,6,5,b);R(-3,-7,4,2,h);R(4,-8,4,6,h);for(let k of [4,7]){R(k,-10,1,3,h);dot(k,-10,edge)}
 }else{
 if([0,1,6,10,13].includes(i)){box(-9,-8+w,5,7,a);box(-10,-12+w,5,7,b);R(-9,-11+w,3,2,i===10?edge:cream)}
 if(i===9)for(let n=0;n<6;n++)R(-8+n*2,-13+(n%2),2,9,'#69453c')
 if(i===14)for(let f of [-1,1]){g.save();g.scale(f,1);R(4,-11+w,6,7,b);R(8,-13+w,4,6,b);R(11,-14+w,2,5,edge);R(9,-7+w,2,2,b);R(6,-5+w,2,2,b);R(7,-8+w,1,4,h);g.restore()}
 box(-5,-8,11,8,i===11?'#486844':b);R(-2,-6,5,5,cream);R(-5,-2,3,2,b);R(3,-2,3,2,b)
 if(nap)g.translate(0,3);else g.translate(0,-Math.max(0,w));
 for(let f of [-1,1]){
 g.save();g.scale(f,1)
 if(i===2){box(1,-22,5,11,a);R(3,-20,1,7,'#ea9b8d')}
 else if(![7,11,9].includes(i)){box(3,-16,4,6,b);R(4,-14,2,3,i===1?b:'#efa495');if(i===1)box(5,-12,4,8,b)}
 g.restore()}
 R(-4,-13,9,10,edge);R(-6,-11,13,6,edge);R(-5,-12,11,8,edge)
 R(-4,-11,9,7,b);R(-5,-10,11,4,a);R(-4,-12,9,6,a);R(-3,-12,6,1,h);R(-3,-6,7,2,a);if(i===10||i===8)R(-5,-10,11,4,i===8?cream:'#504757')
 if(i===7){box(-6,-15,5,6,a);box(2,-15,5,6,a)}
 if(s.skin===1)R(-5,-12,4,4,b);if(s.skin===2)for(let n of [-3,0,3])R(n,-12,1,3,b)
 if(s.skin===3){R(-5,-12,11,3,'#41426a');dot(0,-11,cream)}
 const ey=i===7?-13:-10;eye(-4,ey);eye(3,ey);R(-2,-6,5,2,i===3?'#bc525a':'#ddc298');R(0,-7,1,2,edge);
 if(i===3){dot(-1,-5,edge);dot(1,-5,edge)}if(i===8)R(0,-7,2,2,'#e29a39')
 dress(i,s,b,h,a)
 if(s.wear){R(-5,-4,11,2,['','#b74039','#345d70','#c09041'][s.wear]);R(2,-3,2,3,'#914139')}
 if(s.eyes){g.strokeStyle=edge;for(let n of s.eyes===1?[-5,2]:[2])g.strokeRect(n+.5,ey-.5,3,4)}
 }
 let top=i===4?-11:i===7?-16:-14
 if(s.hat===1){g.translate(i===4?0:-2,0);R(-3,top-2,3,3,'#d74a5c');R(1,top-2,3,3,'#d74a5c');R(0,top-1,1,2,cream)}
 if(s.hat===2){box(-3,top-5,7,6,'#36354a');R(-5,top,11,1,edge);R(-2,top-1,5,1,brass)}
 if(s.hat===3){R(-5,top-2,9,3,'#923244');R(-1,top-3,2,1,'#cd6562')}
 g.restore()
}
function city(x,y,w,h){
 box(x,y,w,h,'#223453');for(let j=0;j<w-8;j+=9){let k=6+(j*13)%Math.max(7,h-13);R(x+3+j,y+h-k-2,8,k,'#10192e');for(let z=0;z<k-3;z+=4)R(x+5+j,y+h-k+z,2,2,(z+j)%5?'#3b4963':brass)}
 for(let j=0;j<37;j++)R(x+2+(j*41)%(w-5),y+1+(j*17+now*.046)%(h-5),1,3,'#91b2db55')
 for(let j=1;j<4;j++)R(x+w*j/4,y,2,h,edge);R(x,y+h*.4,w,2,edge);R(x-2,y+h,w+4,3,brown)
 for(let j of [x,x+w-7]){R(j,y,7,h,'#542c3c');R(j+2,y,2,h,'#79434b');R(j,y+h*.64,7,2,brass)}
}
function tankArt(x,y,s){
 let c=['#724534','#365565','#ae723a'][s.tank||0];box(x-23,y-14,46,14,c);R(x-22,y-13,44,2,brass);R(x-1,y-11,1,10,edge);R(x-4,y-7,2,1,cream);R(x+2,y-7,2,1,cream)
 box(x-22,y-39,44,26,'#1a4858');R(x-20,y-36,40,2,'#437482');R(x-20,y-17,40,2,'#ac875a')
 for(let k=0;k<6;k++){R(x+(k<3?-19:10)+k%3*3,y-18-(k*7)%9,2,2+(k*7)%9,'#498275');dot(x+15-k*6,y-18-(now/200+k*6)%15,'#8db7b7')}
 animal(5,s,x,y-16)
}
function portrait(){
 let cv=$('friendPic');if(!cv)return;paintCards();g=cv.getContext('2d');R(0,0,144,94,'#30252c');city(10,1,124,56)
 R(0,60,144,35,'#4c3536');
 box(104,5,10,10,'#dac495');R(107,4,8,8,'#223453')
 for(let n=0;n<4;n++)R(14+6*n,20,1,2,cream)
 R(15,44,12,2,brass);R(17,37,8,7,'#c08042');R(20,45,2,14,brass);fx(21,44,27,'#ffd27464')
 for(let j=61;j<95;j+=8)R(0,j,144,1,'#37252b')
 box(12,65,120,23,'#803c37');R(16,68,112,17,brass);R(17,69,110,15,'#663333')
 for(let k=0;k<12;k++)R(19+k*9,83,2,1,brass)
 R(112,75,11,2,edge);R(115,73,7,2,cream);R(114,72,5,1,cream)
 g.save();if(ix===5){g.scale(2,2);tankArt(36,43,draft)}else{g.translate(72,79-(heart>now?3:0));g.scale(2.65,2.65);animal(ix,draft,0,0)}g.restore()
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
