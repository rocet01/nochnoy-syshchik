from pathlib import Path
import zipfile,re
read=lambda k:Path(k).read_text()
s=read('base.html')
def patch(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b,1)
patch('</head>','<style>'+read('style.css')+'</style></head>')
patch('(function boot(){','\n'.join(read(f+'.js') for f in ['pets','art','cast','study','noir','animals','interiors','figures','living','bundles','office','materials','details','cases'])+';\n(function boot(){')
patch('const v={menu:',"const v={home:'vHome',menu:")
patch("if(STATE.screen==='scene')this.mountScene();","if(STATE.screen==='scene')this.mountScene();if(STATE.screen==='home')NC.start();")
patch('  vMenu(){','  vHome(){return NC.home()},\n  vMenu(){')
patch('<div class="menu-btns">','<div class="menu-btns"><button class="btn" data-nc="home">Кабинет <span class="k">питомцы и коллекции</span></button>')
patch("if(STATE.screen!=='scene')return;\n  ENG.keys[k]=true;", """if(STATE.screen==='home'){
    ENG.keys[k]=true;unlockAudio();e.preventDefault()
    if(!e.repeat){if([' ','enter','e','у'].includes(k))NC.act();if(k==='escape')NC.exit()}
    return
  }
  if(STATE.screen!=='scene')return;
  ENG.keys[k]=true;""")
patch('ENG.tap((e.clientX',"(STATE.screen==='home'?NC.tap:ENG.tap.bind(ENG))((e.clientX")
patch('const ot=OT[type];if(!ot)return null;const tw=',"""if(type==='chest'&&M.objs.some(o=>o.type==='chest'&&o.room===r.idx&&Math.abs(o.tx-tx)<4&&Math.abs(o.ty-ty)<3))return null;
    const ot=OT[type];if(!ot)return null;const tw=""")
patch('x.drawImage(this.mapCv,-cx,-cy);','x.drawImage(this.mapCv,-cx,-cy);NC.doors(x,M,cx,cy);')
patch("const loc=locId==='tutorial'?", "const loc=mode==='story'&&locId==='orient'?LOCS.find(l=>l.id==='train'):locId==='tutorial'?")
patch("  Object.assign(STATE,{case:c,nbTab:", """  if(mode==='story')c.story=STORIES.find(s=>s.id===locId);
  NC.attach(c);
  Object.assign(STATE,{case:c,nbTab:""")
patch('  inspect(o){','  inspect(o){if(NC.side(o))return;')
patch("  if(tier==='ideal'&&STATE.usedSolution)", """  if(c.side?.done&&['ideal','solved'].includes(tier))SAVE.noirHome.stamps['egg:'+c.story.id]=Date.now()
  if(tier==='ideal'&&STATE.usedSolution)""")
a=s.index('function paintThumbs()');b=s.index('function bonusInfo(',a)
s=s[:a]+"""function paintThumbs(){
 const load=cv=>{if(cv.isConnected){const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(bonusThumb(BONUS_BY_ID[cv.dataset.thumb]),0,0)}}
 if(window.ncObserver)window.ncObserver.disconnect()
 const ob=window.ncObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){ob.unobserve(e.target);setTimeout(()=>load(e.target),15)}},{rootMargin:'120px'})
 document.querySelectorAll('canvas[data-thumb]').forEach(c=>ob.observe(c))
}
"""+s[b:]
patch("if(!t)return;unlockAudio();const a=t.dataset.act;", "if(!t)return;unlockAudio();const a=t.dataset.act;if(a==='ask'&&UI._tw)UI._twDone();")
exec(read("more.py"))
exec(read('pack.py'))
import json,base64
patch('__OFFICE_ASSETS__',json.dumps({f.stem:base64.b64encode(f.read_bytes()).decode() for f in sorted(Path('art').glob('*.png')) if f.stem!='cast'}))
out=Path('../live/restored');out.mkdir(exist_ok=True,parents=True)
def emit(k,body):
 p=out/k;p.mkdir(exist_ok=True);(p/'index.html').write_text(body)
 with zipfile.ZipFile(out/(k+'.zip'),'w',zipfile.ZIP_DEFLATED) as z:z.write(p/'index.html','index.html')
emit('vk',s)
web=s[:s.index('<!-- VK Games')]+s[s.index('<meta name="viewport"'):]
web=web.replace("const PLATFORM='vk';","const PLATFORM='web';")
emit('game',web)
emit('yandex',web.replace("PLATFORM='web'","PLATFORM='yandex'").replace('</head>','<script src="/sdk.js"></script></head>'))
exec(read("recover.py"))
emit("pikabu",s)
ok=web.replace("PLATFORM='web'","PLATFORM='ok'").replace('</head>','<script defer src="https://api.ok.ru/js/fapi5.js"></script><script>'+read('ok.js')+'</script></head>')
ok=re.sub('  placeholders:PLATFORM.*','  placeholders:false',ok)
ok=ok.replace('  SDK.init();','  // Инициализация FAPI при загрузке страницы')
ok=ok.replace('if(SDK.vk){this.pauseAll();ok=',"""if(PLATFORM==='ok'){
 SDK.pause();try{ok=await NoirOK.reward();if(ok){SAVE.adsWatched=(SAVE.adsWatched||0)+1;save()}else UI.toast('Реклама сейчас недоступна или прервана')}
 finally{this.busy=false;if(!document.hidden)SDK.resume()}
 }else if(SDK.vk){this.pauseAll();ok=""")
ok=ok.replace('if(document.hidden){MUSIC.stop();AMB.stop();','if(document.hidden){SDK.paused=true;MUSIC.stop();AMB.stop();').replace('else{if(AC)try{AC.resume()', 'else if(!ADS.busy){SDK.paused=false;if(AC)try{AC.resume()')
ok=re.sub('Таблица лидеров работает в Яндекс[^<]*','Рекорды на этом устройстве.',ok)
emit('ok',ok)
