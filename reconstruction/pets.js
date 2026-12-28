const NC=(()=>{
const names=['Кот','Пёс','Кролик','Свинка','Улитка','Рыбки','Лиса','Лягушка','Сова','Ёж','Енот','Черепаха','Хомяк','Белка','Летучая мышь'],
colors=['#d68c53','#b88961','#eadaca','#ea9488','#bc7744','#ffb651','#db6836','#8fa952','#ac8876','#975f46','#8994a1','#79a561','#deab6c','#c47239','#8069a5'],
tones=['Родной','Мандарин','Снег','Черника','Мята','Сирень'], dyes=['','#cb723d','#cdd5cf','#545681','#499f8e','#a67db7'],
food=['Рыба','Мясо','Морковь','Яблоко','Салат','Хлопья','Ягоды','Мошки','Корм','Ягоды','Виноград','Зелень','Зёрна','Орехи','Фрукты'],
looks={tone:tones,skin:['Обычный','Пятнышки','Полоски','Ночной'],hat:['Нет','Бант','Цилиндр','Берет','Особый'],wear:['Нет','Шарф','Жилет','Косынка'],eyes:['Нет','Очки','Монокль'],tank:['Дуб','Морской','Янтарь'],school:['Золотые','Неоны','Коралловые']},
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
 const a=furColor(i,s),b=sh(a,-.28),h=sh(a,.24),tick=now/215,w=I(Math.sin(tick))
 if(i===4){
 R(-8,-3,17,3,ink);R(-7,-3,15,2,'#b69570');R(-5+w,-1,12,1,'#836454')
 oval(-2,-6,5,5,edge);oval(-2,-6,4,4,a);oval(-2,-6,3,3,b);oval(-2,-6,2,2,h)
 R(-3,-7,3,2,b);dot(-2,-6,a);R(-6,-8,2,2,h)
 R(3,-7,5,5,'#af906b');R(5,-7,3,4,'#dec090')
 for(let j of [4,7]){let v=nap?-7:-10+w;R(j,v,1,-v-5,'#d6b187');R(j-1,v-1,2,2,ink);if(!nap)dot(j-1,v-1,cream)}
 if(s.skin===1){for(let j of [-5,-3,-1,1])R(j,-11-j%3,2,2,'#93b358');dot(-3,-13,ivory)}
 if(s.skin===2)for(let n=0;n<6;n++)R(-6+n,-8+I(Math.sin(n)*2),2,1,cream)
 if(s.skin===3){for(let j=0;j<4;j++)R(-5+j,-7-j,2,2,['#7dbfb1','#8bb7dc','#d0b1ce',ivory][j])}
 if(s.hat===4)petCharm(i,-2,-11)
 if(s.hat===1){R(-6,-13,3,3,'#bb414a');R(-2,-13,3,3,'#bb414a');dot(-3,-12,gold)}
 if(s.hat===2){box(-6,-15,7,5,'#424152');R(-7,-11,9,1,edge);R(-5,-12,5,1,brass)}
 if(s.hat===3){oval(-2,-11,4,1,'#983c47');dot(-3,-13,brass)}
 }else if(i===5)schoolArt(s)
 else petPose(i,s,nap,walking)
 g.restore()
}
function schoolArt(s){
 const type=s.school||0,t=now/1000,c=dyes[s.tone]||['#ec9a42','#5ee2de','#ed6945'][type]
 for(let j=0;j<[3,6,2][type];j++){
 const phase=type===1?t*1.15+j*.24:type===2?t*.48+j*Math.PI:t*.73+j*2.7
 const x=type===1?10*Math.sin(phase)+(j%2?4:-4):Math.sin(phase)*10
 const y=type===1?-4-Math.floor(j/2)*6-(j%2)*2+Math.sin(phase*2):type===2?-6-9*j+2*Math.cos(phase*2):-5-j*6+Math.sin(phase*3)
 const fin=I(Math.sin(t*7+j))
 g.save();g.translate(I(x),I(y));g.scale(Math.cos(phase)>0?1:-1,1)
 if(type===1){
 R(-3,-1,6,3,'#223952');R(-3,0,6,1,c);R(-3,1,3,1,'#e56b6b')
 R(-4,-1,1,2,'#83a9bf');R(-5,fin-1,1,3,'#da6862');dot(-1,-2,'#8dc7d6');dot(2,-1,ivory);dot(2,0,edge)
 }else if(type===2){
 R(-5,-1,3,3,c);R(-6,-2+fin,2,4,c);R(-4,-2,9,5,ink);R(-2,-3,5,7,ink)
 R(-3,-2,7,5,c);R(-1,-3,3,7,c)
 R(-2,-2,1,5,ivory);R(1,-2,1,5,ivory);R(3,-1,2,2,c);dot(3,-1,ink);R(-1,1,2,1,'#943832')
 }else{
 const f=sh(c,-.25)
 for(let q=0;q<4;q++)R(-6+q,fin-I((4-q)/2),1,5-q,f)
 R(-3,-1,8,3,f);R(-2,-2,6,4,c);R(0,-3,2,1,f);R(-2,0,6,1,sh(c,.32))
 R(-1,1,3,1,'#f1cb85');dot(3,-1,ink);dot(4,0,c);dot(-5,fin-2,ivory)
 }
 g.restore()
 }
}
function tankArt(x,y,s){
 const n=s.tank||0
 const [wood,rim,top,deep,sand]=[
 ['#734435','#bf8856','#437e77','#173d39','#ae8860'],
 ['#2a465d','#94b0bb','#367c9c','#152749','#cbb69a'],
 ['#542c29','#dda052','#a76639','#422035','#d48b4f']][n]
 g.save();g.translate(x,y)
 panel(-23,-14,46,14,ink,rim,wood)
 panel(-16,-11,32,9,ink,rim,sh(wood,-.24))
 for(let i of [-1,1]){
 R(i*10-1,-7,3,1,rim)
 if(n===0)for(let k=-1;k<=1;k++)R(i*19+k,-10,1,8,k===0?rim:wood)
 if(n===1){oval(i*19,-7,2,2,rim);oval(i*19,-7,1,1,deep)}
 if(n===2)for(let k=-3;k<=3;k++)dot(i*(18+Math.abs(k)),-7+k,rim)
 }
 R(-5,-9,10,5,rim);R(-4,-8,8,3,ivory);R(-3,-7,6,1,wood)
 box(-23,-40,46,27,wood)
 const grad=g.createLinearGradient(0,-38,0,-16);grad.addColorStop(0,top);grad.addColorStop(1,deep)
 R(-20,-37,40,21,grad)
 R(-21,-39,42,1,rim);R(-21,-15,42,1,rim)
 for(let k=0;k<40;k++){
 let h=1+I(1+Math.sin(k*.4))
 R(k-20,-16-h,1,h,k%3===0?sh(sand,-.23):sand)
 if(k%3===0)R(k-20,-36+Math.sin(k+now*.002),3,1,'#ffffdd42')
 }
 if(n===0){
 for(let side of [-1,1])for(let u=0;u<4;u++){
 const len=[9,14,11,6][u]
 for(let j=0;j<len;j++){
 let a=side*(18-u*2)+Math.sin(j*.5+now*.002)
 R(a,-18-j,1,1,'#73935c');if(j%3===1)R(a+(j%2?-1:0),-19-j,2,2,j%2?'#9bae68':'#508351')
 }}
 for(let j=0;j<3;j++)oval(-14+j*3,-19,3,2-j%2,['#5a5552','#938066','#665f55'][j])
 }else if(n===1){
 R(-22,-41,44,2,wood);R(-16,-39,32,1,'#91d5ea')
 for(let j=0;j<3;j++)for(let v=0;v<16;v++)R(-17+j*13+v*.45,-37+v,4,1,'#99dbf219')
 for(let j=0;j<5;j++){
 const u=-18+j*2,h=6+j%3*3
 R(u,-18-h,2,h,j%2?'#ba5367':'#db7972');R(u-1,-16-h,4,2,'#dd8080');dot(u,-19-h,'#ffc397')
 }
 for(let j=0;j<4;j++)oval(11+j*2,-19-j%2*3,3,3,j%2?'#5e5788':'#856494')
 }else{
 R(-18,-41,36,2,wood);R(-12,-42,24,1,rim)
 for(let i of [-1,1]){
 R(i*17,-37,1,6,wood);box(i*17-2,-33,5,6,'#e98e39');R(i*17-1,-32,2,3,'#ffe899');fx(i*17,-30,8,'#ffb83b64')
 }
 for(let j=0;j<16;j++){R(-19+j,-19-j*.52,2,3,'#522e2a');if(j%5===0)R(-19+j,-22-j*.52,1,4,wood)}
 for(let j=0;j<4;j++)oval(11+j*2,-19,2,j%2?4:2,j%2?'#9a4933':'#e19855')
 }
 for(let j=0;j<7;j++){let v=(now/225+j*7.3)%17;dot((j%2?-1:1)*(11+j)+Math.sin(v*.4),-19-v,'#d7f0e78c')}
 animal(5,s,0,-16)
 R(-20,-36,1,17,'#eef5ef38');R(18,-35,1,15,'#eef5ef25')
 g.restore()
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
 for(let k of choices)if(draft[k]&&!(k==='hat'&&draft[k]===4))add(ix+'-'+k+draft[k],k==='tone'?15:30)
 return out
}
const bt=(txt,key,sel=false)=>'<button class="btn sm '+(sel?'primary':'')+'" data-nc="'+key+'">'+txt+'</button>'
function album(next=pet()<0?0:pet(),t=0,keep=false){
 ix=(next+names.length)%names.length;tab=t;if(!keep)draft={...style(ix)}
 choices=ix===5?['tone','tank','school']:ix===4?['tone','skin','hat']:Object.keys(looks).slice(0,5)
 let h=cfg(),cost=bill(),price=cost.reduce((a,v)=>a+v[1],0),id=cost[0]?.[0],need=id?.startsWith('pet')?2:1
 actionKey=id
 let html='<div class="ncTop"><div><small>ЗНАКОМСТВО　 '+(ix+1)+' / 15</small><h2>Мои питомцы</h2></div><div>'+bt('Без питомца','none')+bt('Назад','back')+'</div></div><div class="ncGrid"><div><div class="ncFrame"><canvas id="friendPic" width="144" height="94" data-nc="pet"></canvas>'+bt('‹','prev')+bt('›','next')+'</div><h2>'+esc(draft.name||names[ix])+(residents().includes(ix)?' ✓':'')+'</h2><span style="color:#ef997b">'+'♥ '.repeat(Math.min(4,Math.ceil(love(ix)/6)))+'♡ '.repeat(4-Math.ceil(love(ix)/6))+'</span> · '+hCoin()+'</div><div><div class="ncTop">'+['Питомцы','Стиль','Дружба','Досье'].map((n,j)=>bt(n,'tab'+j,j===tab)).join('')+'</div>'
 if(!tab)html+=cards()
 if(tab===1)html+='<input id="petName" placeholder="Имя питомца" maxlength="18" value="'+esc(draft.name||'')+'">'+choices.map(k=>k==='tone'?'<div class="colname">Окрас · '+tones[draft.tone||0]+'</div>'+swatches():'<div class="ncTop"><span>'+labels[k]+'</span><div>'+bt('‹','l'+k)+' '+coatName(ix,k,draft[k]||0)+' '+bt('›','r'+k)+'</div></div>').join('')+bt('Вернуть исходный вид','reset')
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
