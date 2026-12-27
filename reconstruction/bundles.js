// Каждая вещь остаётся доступной отдельно. Скидка только на недостающие вещи.
const kits=[
 ['Час до рассвета','fedora_gray','coat_gray','face_clean',0,{skin:2,wear:1},'#434957'],
 ['Северный причал','fedora_black','coat_navy','face_beard',5,{tank:1,school:1},'#254456'],
 ['Чёрный ход','fedora_black','coat_black','face_glasses',10,{tone:3,skin:3,wear:2},'#36354b'],
 ['След на болоте','deerstalker','coat_green','face_mustache',1,{tone:1,skin:1,wear:3},'#384840'],
 ['Последний сеанс','tophat','coat_black','face_mustache',14,{tone:3,skin:2,hat:2},'#50344a'],
 ['Лисья тропа','fedora_brown','coat_brown','face_scarf',6,{tone:2,skin:1,wear:1},'#563735']
]
function kitInfo(n){
 let [title,hat,coat,face,i,styleKit,bg]=kits[n],h=cfg(),outfit={hat,coat,face}
 const garments=Object.values(outfit).map(id=>shopItem(id).it)
 const missing=garments.filter(a=>!isOwned(a[0]))
 const extras=petBill(i,styleKit,Object.keys(styleKit))
 let full=missing.reduce((v,it)=>v+it[2],0)+extras.reduce((v,it)=>v+it[1],0)
 let price=Math.floor(full*.8)
 let desc=garments.map(a=>a[1]).join(' · ')
 let petDesc=[names[i],...Object.entries(styleKit).map(([k,v])=>looks[k][v])].join(' · ')
 return {title,outfit,i,styleKit,bg,missing,extras,full,price,desc,petDesc}
}
function kitsPage(){
 return '<section class="kitPage"><p>Вещи можно носить отдельно. На всё, чего ещё нет в коллекции, действует скидка 20%.</p>'+kits.map((_,n)=>{
 const k=kitInfo(n)
 return '<article><canvas width="116" height="54" data-pair="'+n+'"></canvas><div><h3>'+k.title+'</h3><p>'+k.desc+'</p><p>'+k.petDesc+'</p></div><button class="btn sm" data-kit="'+n+'">'+(k.price?k.price+' монет':'Примерить')+'</button></article>'
 }).join('')+'</section>'
}
function drawKits(){
 for(let cv of document.querySelectorAll('canvas[data-pair]')){
 const {outfit,i,styleKit,bg}=kitInfo(+cv.dataset.pair),old=g
 g=cv.getContext('2d');g.imageSmoothingEnabled=false
 try{
 R(0,0,116,54,'#0b0e19');R(0,0,116,31,bg)
 const seed=mulberry32(1355)
 for(let u=0;u<116;u+=6){
 let h=I(seed()*16)+6
 R(u,31-h,6,h,'#151a28')
 for(let v=30-h;v<30;v+=4)if(seed()<.45)R(u+2,v,1,2,seed()>.5?'#97714a':'#36415a')
 }
 for(let x of [9,54,104])R(x,0,2,32,ink)
 R(0,31,116,2,'#6b4c3c')
 for(let y=34;y<54;y+=5)R(0,y,116,4,'#26202a')
 penumbra(44,30,44,32,'#eab47749')
 penumbra(39,43,14,3,'#070714b0')
 g.drawImage(figure(playerApp(outfit),'dr',0,true),31,14)
 if(i===5)tankArt(79,48,styleKit)
 else{
 penumbra(69,44,15,3,'#070714c0')
 if(i===0)tabby(styleKit,68,44,true,false,false)
 else animal(i,styleKit,69,i===14?35:44,true)
 }
 }finally{g=old}
 }
}
function showKit(n){
 const k=kitInfo(n),ids=residents(),swap=ids.length===2&&!ids.includes(k.i)
 const action=k.price?'Купить и надеть за '+k.price+' монет':'Надеть'
 const button=(label,slot)=>'<button class="btn block" data-wear="'+n+'" data-slot="'+slot+'" data-cost="'+k.price+'" '+(k.price>SAVE.coins?'disabled':'')+'>'+label+'</button>'
 UI.modal('<div class="kitView"><h2>'+k.title+'</h2><canvas width="116" height="54" data-pair="'+n+'"></canvas><p>'+k.desc+'</p><p>'+k.petDesc+'</p><p>'+(k.price?'За недостающие вещи со скидкой 20% · '+k.price+' монет':'Весь набор уже у вас')+'</p>'+(k.price>SAVE.coins?'<p>Не хватает '+(k.price-SAVE.coins)+' монет.</p>':swap?'<p>Кого заменить в кабинете? Вещи и дружба сохранятся.</p>'+ids.map((id,j)=>button('Заменить · '+esc(tag(id))+' — '+action.toLowerCase(),j)).join(''):button(action,-1))+'<button class="btn ghost block" data-act="closemodal">Назад</button></div>')
 drawKits()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-kit],[data-wear]')
 if(!el||STATE.screen!=='shop'||!el.isConnected)return
 if(el.dataset.kit!==undefined)return showKit(+el.dataset.kit)
 const n=+el.dataset.wear,k=kitInfo(n),slot=+el.dataset.slot,h=cfg(),ids=residents()
 if(k.price!==+el.dataset.cost||SAVE.coins<k.price)return showKit(n)
 if(!ids.includes(k.i)){
 if(ids.length===2){if(slot!==0&&slot!==1)return showKit(n);ids[slot]=k.i}
 else ids.push(k.i)
 }
 SAVE.coins-=k.price
 for(let [id] of k.missing)SAVE.owned.push(id)
 for(let [id] of k.extras)h.own[id]=true
 if(k.missing.length){SAVE.flags??={};SAVE.flags.boughtPaidSkin=true}
 Object.assign(SAVE.skin,k.outfit)
 h.styles[k.i]={...k.styleKit,name:style(k.i).name||''}
 setPair(h,ids);saveNow();UI.closeModal(true);UI.render();SFX.good();UI.toast('Надето · '+k.title);checkAch()
})
