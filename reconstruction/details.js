function grain(cv,role){
 const z=cv.getContext('2d'),m=z.getImageData(0,0,cv.width,cv.height),a=m.data
 for(let i=0;i<a.length;i+=4){
 if(!a[i+3])continue
 let x=(i/4)%cv.width,y=Math.floor(i/4/cv.width),l=(a[i]*.3+a[i+1]*.55+a[i+2]*.15)
 if(l<26)continue
 let d=((x*31+y*53+x*y*13)%17-8)*.43 + (role==='person'?0:Math.sin(x*.32+y*52)*4)
 for(let n=0;n<3;n++)a[i+n]=a[i+n]*.78+l*.145+d+[3,2,7][n]
 }
 z.putImageData(m,0,0)
}
function decor(){
 let seed=mulberry32(816)
 for(let j=0;j<330;j++)R(10+seed()*284,55+seed()*125,1+seed()*8,1,j%3?'#dd99550b':'#180b191d')
 for(let j=0;j<180;j++)dot(96+seed()*111,85+seed()*49,'#e6b07510')
 for(let j of [91,208])for(let k of [80,136]){R(j-1,k-2,6,5,'#753b34');R(j,k-1,4,3,brass);dot(j+1,k,brown)}
 for(let j=0;j<4;j++){R(101+j*22,46,21,1,'#85624d');R(101+j*22,47,21,1,'#392a34')}
 for(let j=0;j<3;j++)R(119+j*2,12+j,1,3,'#7b92b35a')
 R(171,10,7,6,'#b6aa86');R(173,9,6,5,'#223453')
 if(now%11000<2700){let q=(now%11000)/2700;R(108+q*77,13+Math.sin(q*6)*2,2,1,'#bccadb')}
}
function finish(){
 let dark=g.createRadialGradient(158,94,56,158,94,197)
 dark.addColorStop(0,'#10112900');dark.addColorStop(1,'#090a1a88');R(0,0,320,192,dark)
 let h=cfg()
 if(h.fire)for(let k=0;k<7;k++){let p=(now/47+k*3)%17;dot(239+k*3+Math.sin(p/3),48-p*1.4,'#ffc478ae')}
 if(pet()===5&&mode==='fish'&&until>now)drawHeart(73,10)
 if(pet()>=0&&pet()!==5&&mode==='bath'&&until>now&&buddy.x<38)for(let j=0;j<6;j++)R(16+j*3,119-(now/160+j*5)%9,2,2,'#dbefe6')
}
function buttons(){
 const cash=document.querySelector('.ncRoom .pill')
 if(cash)cash.textContent='Кабинет · '+hCoin()
}
function dress(i,s,b,h,a){
 const ink='#221a27'
 if(i===0){R(-6,-6,3,1,cream);R(4,-6,3,1,cream);R(0,-12,1,2,b);dot(-2,-12,b);dot(2,-12,b)}
 if(i===1){R(-3,-7,7,3,h);R(-1,-7,3,2,ink);R(0,-5,2,2,'#e98d85')}
 if(i===2){R(-1,-6,3,1,'#d77974');R(0,-5,1,2,'#fff7db')}
 if(i===3){R(-2,-6,5,3,'#e87379');dot(-1,-5,b);dot(1,-5,b)}
 if(i===6){R(-5,-7,3,3,cream);R(3,-7,3,3,cream);R(-2,-6,5,3,cream);R(-1,-6,3,1,ink);dot(0,-5,ink)}
 if(i===7){R(-3,-6,7,1,b);dot(-4,-7,b);dot(4,-7,b);R(-5,-9,2,1,'#dc9a78');R(4,-9,2,1,'#dc9a78')}
 if(i===8){R(-4,-11,3,1,cream);R(2,-11,3,1,cream);R(-1,-7,3,1,'#ce8641');dot(0,-6,brass)}
 if(i===9){for(let k=0;k<5;k++){R(-5+k*2,-14-k%2,1,3,'#614033');dot(-5+k*2,-14-k%2,brass)}}
 if(i===11){R(-5,-5,11,4,'#315445');for(let k=-4;k<=4;k+=4)R(k,-5,2,2,'#7d9c56')}
 if(i===12){R(-5,-7,3,3,'#f6c890');R(3,-7,3,3,'#f6c890');R(-2,-6,5,3,cream);dot(0,-6,'#bd7561')}
 if(i===13){R(4,-5,4,3,'#7f4e32');R(5,-3,2,3,'#bf8651')}
 if(i===14){R(-2,-6,1,2,'#fff9db');R(2,-6,1,2,'#fff9db');R(0,-7,1,2,'#c4848d');R(-4,-15,1,2,'#c784a7');R(4,-15,1,2,'#c784a7')}
}
function swatches(){
 return '<div class="ncSwatches">'+dyes.map((c,i)=>'<button title="'+tones[i]+'" aria-label="'+tones[i]+'" class="'+((draft.tone||0)===i?'picked':'')+'" data-nc="dye'+i+'"><i style="background:'+(c||colors[ix])+'"></i></button>').join('')+'</div>'
}
function cards(){
 return '<div class="petTiles">'+names.map((n,i)=>'<button data-nc="id'+i+'" class="'+(ix===i?'picked':'')+'"><canvas width="54" height="32" data-animal="'+i+'"></canvas><span>'+n+'</span></button>').join('')+'</div>'
}
function paintCards(){
 for(let cv of document.querySelectorAll('[data-animal]')){
 let i=+cv.dataset.animal
 g=cv.getContext('2d');g.clearRect(0,0,54,32);animal(i,style(i),27,27,false,false)
 }
}
function radio(){
 UI.modal('<small>ВЕЧЕРНИЙ ЭФИР</small><h2>Радио</h2><div class="ncRadio"><canvas id="dial" width="238" height="48"></canvas></div>'+MUSIC_TRACKS.filter(t=>ownsMusic(t.id)).map(t=>'<button data-nc="track-'+t.id+'" class="btn ncEgg">'+(SAVE.settings.music&&MUSIC.currentId===t.id?'◉  ':'○  ')+t.name+'</button>').join('')+'<div class="ncTop">'+bt(SAVE.settings.music?'Выключить':'Включить','toggle')+bt('Назад','back')+'</div>')
}
function dial(){
 let cv=$('dial');if(!cv)return
 g=cv.getContext('2d');R(0,0,238,48,'#38282b');box(6,6,226,36,'#c49b63')
 for(let i=0;i<53;i++){R(15+i*4,12,1,i%5===0?11:5,'#493239');if(i%5===0){g.fillStyle=edge;g.font='7px monospace';g.fillText(87+i*.4,10+i*4,33)}}
 R(22+MUSIC_TRACKS.findIndex(t=>t.id===MUSIC.currentId)*16,8,2,32,'#aa3427')
 if(!SAVE.settings.music)R(6,6,226,36,'#090d1db0')
}
function souvenir(){
 let h=cfg()
 for(let j=0;j<5;j++){
 let x=223+j*7,y=139
 if(h.stamps['egg:'+STORIES[j].id]){box(x-3,y,7,6,'#895e36');R(x-1,y+1,3,3,cream)}
 }
}
function animateCare(){
 if(pet()<0||pet()===5)return
 let x=I(buddy.x),y=I(buddy.y)
 if(until>now&&(mode==='water'||mode==='feed')&&Math.abs(buddy.x-(mode==='water'?105:89))<9&&y>148){
  if(now%1800<850)drawHeart(x+7,y-18)
 }
 if(until>now&&mode==='play'&&dist(ball,buddy)<8){
   if(Math.abs(ball.vx)+Math.abs(ball.vy)<18){ball.vx=ball.x<150?70:-70;ball.vy=-28;patrol=now+450}
 }
 if(mode==='bath'&&now<until&&buddy.x<32&&Math.abs(buddy.y-126)<7){
 R(14,126,21,4,'#8c9e9e');R(13,124,24,2,'#d0c9b1')
 }
}
function chooseSignal(s){
 const m=missions[s.j],options=[
 [],['Фигурный край','Круглый край','Ровный край'],['У камина','У окна','У двери'],['Западный причал','Северный мол','Сухой док'],['4 — 7','7 — 4','7 — 7']][s.j]
 const note=[[],['На сургуче отпечаталась дуга.','Вторая дуга замыкает круг.'],['Карточка хозяина лежала у очага.','На ней нет сажи, зато осталась капля дождя с открытой створки.'],['В журнале отмечена разгрузка у причала.','Северный мол закрыт, а в доке нет воды.'],['На первой насечке выбито «7».','Следующая насечка похожа на цифру 4.']][s.j]
 if(!s.j)return ''
 if(s.done)return '<h3>Задание выполнено</h3>'
 return '<div class="ncNotes">'+note.map((txt,j)=>s.found[j]?'<p>'+txt+'</p>':'').join('')+'</div>'+(s.found.every(Boolean)?'<b>'+['','Какой формы печать?','Где сидел хозяин?','Куда отправить записку?','Какой код у сейфа?'][s.j]+'</b><div class="ncBuy">'+options.map((n,k)=>bt(n,'answer'+k)).join('')+'</div>':'<p>Отыщите предметы по списку.</p>')
}
function complete(s){
 if(s.done)return
 s.done=true;addScore(300,missions[s.j][0],true);SFX.good();UI.toast('+300 · '+missions[s.j][0],'gold')
}
