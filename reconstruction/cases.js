const missions=[
 ['Телеграф','Восстановите сигнал путевого обходчика и передайте его на станцию.','Самописец','Карманный приёмник','Телеграф','− · −'],
 ['Алый след','Разыщите два отпечатка и сравните их с оттиском на письме.','Печать','Конверт','Лупа','· · −'],
 ['Последний гость','Выясните, кто за ужином поменял местами карточки гостей.','Рассадка','Пустой бокал','Меню','− − ·'],
 ['Портовый шифр','Передайте в порт два фрагмента записки.','Бирка','Манифест','Передатчик','· − −'],
 ['Запертая дверь','Найдите две насечки и настройте механизм замка.','Запонка','Сломанный ключ','Сейф','· − ·']]
function eggList(){
 UI.modal('<small>КОЛЛЕКЦИЯ　 /　 '+Object.keys(cfg().stamps).filter(k=>k.startsWith('egg:')).length+' ИЗ 5</small><h2>Дела-пасхалки</h2>'+STORIES.map((s,j)=>'<button class="btn ncEgg" data-nc="egg-'+s.id+'"><canvas width="42" height="42" id="egg'+j+'"></canvas><span>'+s.name+(cfg().stamps['egg:'+s.id]?' ✓':'')+'<small>'+missions[j][0]+' · ×'+s.mult+'</small></span></button>').join('')+bt('Назад','back'))
 STORIES.forEach((s,j)=>{let z=$('egg'+j).getContext('2d');z.imageSmoothingEnabled=false;let im=SPR.get(['clock','desk','dining','lamp','safe'][j],{v:j},pal);let k=38/Math.max(im.width,im.height);z.drawImage(im,21-im.width*k/2,21-im.height*k/2,im.width*k,im.height*k)})
}
function attach(c){
 if(!c.story)return
 let j=STORIES.indexOf(c.story),list=c.map.objs.filter(o=>o.name&&!o.flat&&!o.item&&!o.target),taken=new Set(),objs=[]
 for(let kind of ['staffcar','compart','dcar']){
 let o=list.find(a=>!taken.has(a.room)&&c.map.rooms[a.room].kind===kind)||list.find(a=>!taken.has(a.room));if(!o)return
 taken.add(o.room);objs.push(o)}
 c.side={j,objs,found:[false,false,false],signal:''}
 objs.forEach((o,k)=>{o.side=k;o.name=missions[j][2+k]})
}
function side(o){
 let c=STATE.case,s=c?.side;if(!s||o.side==null)return false
 let m=missions[s.j],k=o.side;s.found[k]=true;o.insp=true
 let ready=s.found[0]&&s.found[1],signal=m[5].replaceAll(' ','')
 let desc=s.objs.map((a,n)=>'<p class="ncStep">'+(s.found[n]?'◆ ':'◇ ')+c.map.rooms[a.room].n+' · '+a.name+'</p>').join('')
 UI.modal('<small>'+c.story.name+'　 /　 +300 ОЧКОВ</small><h2>'+m[0]+'</h2><p>'+m[1]+'</p>'+desc+(s.j?chooseSignal(s):s.done?'<h3>Задание выполнено</h3>':k===2&&ready?'<p>Повторите комбинацию　 <b>'+m[5]+'</b></p><div class="ncSignal">'+(s.signal.padEnd(3,'▫').split('').join('　'))+'</div><div class="ncTop">'+bt('●  Короткий','short')+bt('━  Длинный','long')+'</div>':ready?'<p>Осталось найти предмет «'+m[4]+'».</p>':'<p>Сначала отыщите оба фрагмента.</p>')+bt('Вернуться','back'))
 if(s.j){
 document.querySelectorAll('[data-nc^="answer"]').forEach((el,i)=>el.onclick=()=>{
 if([0,1,1,0,1][s.j]===i){complete(s);side(o)}else UI.toast('Проверьте обе записи','red')
 });return true}
 for(let key of ['short','long']){let el=document.querySelector('[data-nc="'+key+'"]');if(el)el.onclick=()=>{
 SFX.click();s.signal+=key==='short'?'·':'−'
 if(signal===s.signal){complete(s)}
 else if(!signal.startsWith(s.signal)){s.signal='';UI.toast('Ещё раз с начала')}
 side(o)}}
 return true
}
function doors(ctx,M,cx,cy){
 for(let d of M.doors){
 const vertical=d.dir==='v',x=d.x*16-cx,y=d.y*16-cy+(d.dir==='d'?d.cells.length*8-32:0)
 if(x<-42||y<-42||x>ENG.VW+10||y>ENG.VH+10)continue
 const near=[ENG.player,...ENG.npcs].some(p=>Math.hypot(p.x-cx-x-(vertical?8:16),p.y-cy-y-16)<43)
 d.op=clamp((d.op||0)+(near?.14:-.095),0,1)
 ctx.save();ctx.translate(x,y)
 if(vertical){ctx.translate(8,0);ctx.rotate(Math.PI/2);ctx.translate(0,-16)}
 let w=I(14*(1-d.op))
 const paint=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 for(let n=0;n<2;n++){
 ctx.save();if(n){ctx.translate(32,0);ctx.scale(-1,1)}
 paint(-2,0,3,32,'#342329');paint(0,1,1,30,'#87644d')
 if(w){paint(1,4,w,25,'#271d23');paint(1,5,w-1,22,'#694134')
 if(w>5){paint(2,7,w-4,9,'#4d3030');paint(2,19,w-4,6,'#52332d');paint(w-3,16,2,2,brass)}}
 ctx.restore()}
 ctx.restore()
 }
}
function objective(c){
 if(!c.side)return ''
 let m=missions[c.side.j]
 return '<h3>'+m[0]+' · +300</h3><p>'+m[1]+'</p>'+c.side.objs.map(o=>'<div>◇ '+c.map.rooms[o.room].n+' · '+o.name+'</div>').join('')
}
return {objective,grain,pane,figure,interior,material,litter,start,home,open,exit,act,attach,side,doors,tap:(x,y)=>tap(x+cam,y),album,eggList}
})()
