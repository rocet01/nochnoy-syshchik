patch('outline(cv,OL);\n    this.cache.set(key,cv);return cv;',"""outline(cv,OL);NC.grain(cv,type);
    this.cache.set(key,cv);return cv;""")
patch('outline(cv,OL);this.cache.set(key,cv);return cv},\n  /* кадр',"""outline(cv,OL);NC.grain(cv,'person');this.cache.set(key,cv);return cv},
  /* кадр""")
patch("if(c.side?.done&&['ideal','solved'].includes(tier))SAVE.noirHome.stamps", "if(c.side?.done&&['ideal','solved'].includes(tier))(SAVE.noirHome??={stamps:{}}).stamps")
patch('function attach(c){','function attach(c){cfg();')
patch('function home(){','function home(){cfg();')
patch("STATE.screen=k==='bonus2'?", "STATE.backHome=true;STATE.screen=k==='bonus2'?")
patch("case 'menu':STATE.screen='menu';UI.render();break;", "case 'menu':STATE.screen=STATE.backHome?'home':'menu';STATE.backHome=false;UI.render();break;")
patch('async function startCase(diff,mode,locId){','async function startCase(diff,mode,locId){STATE.backHome=false;')
patch('  const fresh=clone(DEFAULT_SAVE);\n  const raw=lsGet(SAVE_KEY);',"""  const fresh=clone(DEFAULT_SAVE);
  const raw=lsGet(SAVE_KEY);
  if(raw&&!lsGet(SAVE_KEY+'_before_reconstruction'))lsSet(SAVE_KEY+'_before_reconstruction',raw);""")
patch('  adopt(cs){if(!cs||typeof cs!==\'object\')return;',"""  adopt(cs){if(!cs||typeof cs!=='object')return;
    const original=lsGet(SAVE_KEY+'_before_reconstruction')
    if(original&&JSON.stringify(cs)!==original&&(cs.score||cs.solved||cs.noirHome)){
       lsSet(SAVE_KEY+'_cloud_copy',JSON.stringify(cs))
    }""")
patch('app.innerHTML=this[v]();',"""app.innerHTML=this[v]();
    if(STATE.screen==='settings'){
      let area=app.querySelector('.page-body')
      if(area)for(let [key,title] of [['_cloud_copy','Облачная копия'],['_before_reconstruction','Копия при первом запуске']]){
        let raw=lsGet(SAVE_KEY+key);if(!raw)continue
        try{let copy=JSON.parse(raw),b=document.createElement('button');b.className='btn block';b.textContent=title+' · '+(copy.solved||0)+' дел · '+(copy.coins||0)+' монет'
        b.onclick=()=>{UI.modal('<h2>'+title+'</h2><p>Заменить текущий прогресс? Локальная копия сохранится отдельно.</p><button class="btn primary" id="useCopy">Загрузить</button> <button class="btn" data-act="closemodal">Отмена</button>');$('useCopy').onclick=()=>{lsSet(SAVE_KEY+'_previous',JSON.stringify(SAVE));SAVE=deepMerge(clone(DEFAULT_SAVE),copy);saveNow();UI.closeModal(true);UI.render()}}
        area.appendChild(b)}catch{}
      }
    }""")
patch('NC.grain(cv,type);','NC.material(cv,type,v,pal);NC.grain(cv,type);')
patch("NC.grain(cv,'person');","NC.material(cv,'person',0);NC.grain(cv,'person');")
patch('NC.doors(x,M,cx,cy);','NC.doors(x,M,cx,cy);NC.litter(x,M,cx,cy,t);')
patch("P(27,my,8,2,'#5a3a1e');P(33,my-5,5,6,'#3a2410');P(33,my-5,5,1,'#5a3a1e');P(34,my-8,1,3,'#8a92a0');P(36,my-11,1,3,'#8a92a0')","P(26,my+1,4,1,'#412b23');P(30,my+2,5,1,'#412b23');P(34,my-1,4,5,'#482e22');P(34,my-1,4,1,'#966042');P(36,my-4,1,2,'#9294a1')")
patch('setTimeout(()=>tutorialOffer(),700)',"setTimeout(()=>{if(STATE.screen==='menu'&&!$('modal').classList.contains('on'))tutorialOffer()},700)")
patch('${c.story.txt}</p>', '${c.story.txt}</p>${NC.objective(c)}')
import base64
font=base64.b64encode(Path('pixel.ttf').read_bytes()).decode()
s=re.sub(r'<link [^>]*fonts\.g[^>]+>', '',s)
patch('<style>', '<!--\n'+read('OFL.txt')+'\n-->\n<style>\n@font-face{font-family:"Press Start 2P";font-style:normal;font-weight:400;src:url(data:font/ttf;base64,'+font+') format("truetype");font-display:swap}')
patch('<h4>Сверка</h4>','${NC.objective(c)}<h4>Сверка</h4>')
patch("'<div>◇ '+c.map.rooms[o.room].n", "'<div>'+(c.side.found[o.side]?'◆ ':'◇ ')+c.map.rooms[o.room].n")
patch("if(ENG.touch)b.textContent=t.t==='npc'?(t.n.p.met?'Говорить':'Познакомиться'):(t.o.insp?'Ещё раз':'Осмотреть');","if(ENG.touch)b.textContent=t.t==='npc'?(t.n.p.met?'Говорить · '+t.n.p.first:'Познакомиться'):(t.o.insp?'Ещё раз: ':'Осмотреть: ')+t.o.name;")
# Не направляем данные запуска в сервис прежней версии приложения.
s=re.sub(r"const MISSION_API_URL=.*?;", "const MISSION_API_URL=window.MISSION_API_URL||'';",s)
patch('setTimeout(()=>{this.askNotifications(false).catch(()=>{})},1600);','return; // Только явное согласие из настроек')
patch("const STATE={screen:'menu'", "const STATE={screen:'home'")
patch("screen='menu';UI.render();break;\n    case 'pause'", "screen='home';UI.render();break;\n    case 'pause'")
patch("if(!this.cv)return;const wrap=this.cv.parentElement","if(!this.cv?.isConnected)return;const wrap=this.cv.parentElement")
patch("outline(cv,OL);NC.material(cv,type,v,pal);NC.grain(cv,type);","if(!NC.interior(cv,type,o,v,pal)){outline(cv,OL);NC.material(cv,type,v,pal)}NC.grain(cv,type);")
patch("x.drawImage(CHAR.frame(p.app,p.dir,p.f)","x.drawImage(NC.figure(p.app,p.dir,p.f,true)")
patch("x.drawImage(CHAR.frame(n.p.app,n.dir,n.f)","x.drawImage(NC.figure(n.p.app,n.dir,n.f)")
patch("CHAR.frame(playerApp(),dir,0)","NC.figure(playerApp(),dir,0,true)")
patch("CHAR.frame(a,'down',0),7,-1","NC.figure(a,'down',0,true),7,-1")
patch("desk:{tw:3,th:1,ph:30,light:{r:44,k:.65,c:'255,205,120',dx:15","desk:{tw:3,th:1,ph:30,light:{r:44,k:.65,c:'255,205,120',dx:-16")
patch('return {objective,grain,','return {floorDetail,trimWall,border,threshold,objective,grain,')
patch('else floorTile(r,x,y,M.path[i]);','else {floorTile(r,x,y,M.path[i]);if(!M.path[i])NC.floorDetail(r,x,y)}')
patch('faceColumn(r,x*TS,(y-row)*TS,M.own[i],r.ext);','faceColumn(r,x*TS,(y-row)*TS,M.own[i],r.ext);NC.trimWall(x*TS,(y-row)*TS,r);')
patch('for(let i=X;i<X+w;i+=3){P(i,Y-2','NC.border(X,Y,w,h);for(let i=X;i<X+w;i+=3){P(i,Y-2')
a=s.index("else{P(X,Y,32,12,'#3a2414')")
b=s.index('    /* декор на стенах',a)
s=s[:a]+"else NC.threshold(X,Y)}\n"+s[b:]
patch("const v=((o&&o.v)||0)%8;", "const v=type==='table'&&o?((o.tx||0)+3*(o.ty||0)+((o.v||0)%2))%7:((o&&o.v)||0)%8;")
patch('(M.yard?.72:.62)','(M.yard?.76:.705)')
patch("M.yard?'rgba(4,8,24,':'rgba(8,8,26,'","M.yard?'rgba(3,9,20,':'rgba(5,9,21,'")
patch('let k=L.k;', 'let k=L.k*(L.amb?.68:L.win?.83:1);')
patch('const R=122,spr=.5','const R=111,spr=.39')
patch('(k*.2)+','(k*.145)+')
patch('x.globalAlpha=.28+.14*Math.sin(t*.15)','x.globalAlpha=.21+.08*Math.sin(t*.11)')
patch("function playerApp(){\n  const s=SAVE.skin||{}", "function playerApp(outfit=SAVE.skin){\n  const s=outfit||{}")
patch("const tabs=[['hat','Шляпы']", "const tabs=[['kits','Наборы'],['hat','Шляпы']")
patch("if(tab==='music')body=", "if(tab==='kits')body=NC.kitsPage();else if(tab==='music')body=")
patch("paintShop(){document.", "paintShop(){NC.drawKits();document.")
patch("return {floorDetail,", "return {kitsPage,drawKits,floorDetail,")
