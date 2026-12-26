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
