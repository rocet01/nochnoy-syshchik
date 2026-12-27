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
 dark.addColorStop(0,'#10112900');dark.addColorStop(1,'#07091665');R(0,0,320,192,dark)
 let h=cfg()
 if(h.fire)for(let k=0;k<7;k++){let p=(now/47+k*3)%17;dot(247+k*3+Math.sin(p/3),48-p*1.4,'#ffc478ae')}
 if(residents().includes(5)&&friend(5).heart>now)drawHeart(73,10)
}
function buttons(){
 const cash=document.querySelector('.ncRoom .pill')
 if(cash)cash.textContent='Кабинет · '+hCoin()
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
 const tracks=MUSIC_TRACKS.filter(t=>ownsMusic(t.id)),n=Math.max(0,tracks.findIndex(t=>t.id===MUSIC.currentId))
 const pick=i=>tracks[(i+tracks.length)%tracks.length].id
 UI.modal('<div class="bookHead"><h2>Вечерний эфир</h2>'+bt('Назад','back')+'</div><div class="receiver"><div class="speaker"></div><div class="dialFace"><small>'+(SAVE.settings.music?'В эфире':'Эфир выключен')+'　·　'+(n+1)+' / '+tracks.length+'</small><strong>'+esc(tracks[n].name)+'</strong><div class="ticks"><i style="left:'+((n+.5)*100/tracks.length)+'%"></i></div></div><div class="switches"><button aria-label="Предыдущая станция" data-nc="track-'+pick(n-1)+'">‹</button><button data-nc="toggle" aria-pressed="'+!!SAVE.settings.music+'">'+(SAVE.settings.music?'Выключить':'Включить')+'</button><button aria-label="Следующая станция" data-nc="track-'+pick(n+1)+'">›</button></div></div><div class="presets">'+tracks.map((t,i)=>'<button aria-pressed="'+(i===n)+'" data-nc="track-'+t.id+'">'+esc(t.name)+'</button>').join('')+'</div>',{cls:'personalFile'})
}
const lights=[['Ночной','none'],['Чёрно-белый','grayscale(1) contrast(1.12) brightness(1.14)'],['Сепия','sepia(.78) brightness(1.13)'],['Лунный','grayscale(.8) sepia(.42) hue-rotate(174deg) saturate(1.65) brightness(1.14)']]
function lighting(){
 const h=cfg()
 UI.modal('<div class="bookHead"><h2>Освещение</h2>'+bt('Готово','back')+'</div><div class="lightStyles">'+lights.map(([name,filter],j)=>'<button data-nc="light-'+j+'" aria-pressed="'+((h.lightStyle||0)===j)+'"><canvas width="96" height="64" style="filter:'+filter+'"></canvas>'+name+'</button>').join('')+'</div>'+bt(h.lights?'Погасить свет':'Включить свет','lamps'),{cls:'personalFile'})
 document.querySelectorAll('.lightStyles canvas').forEach(el=>{const c=el.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage($('cv'),Math.max(0,Math.min(vw-96,112-cam)),60,96,64,0,0,96,64)})
}
function souvenir(){
 let h=cfg()
 for(let j=0;j<5;j++){
 let x=223+j*7,y=139
 if(h.stamps['egg:'+STORIES[j].id]){box(x-3,y,7,6,'#895e36');R(x-1,y+1,3,3,cream)}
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
