patch('outline(cv,OL);\n    this.cache.set(key,cv);return cv;',"""outline(cv,OL);NC.grain(cv,type);
    this.cache.set(key,cv);return cv;""")
patch('outline(cv,OL);this.cache.set(key,cv);return cv},\n  /* кадр',"""outline(cv,OL);NC.grain(cv,'person');this.cache.set(key,cv);return cv},
  /* кадр""")
patch("const c=STATE.case,a=STATE.acc,K=c.killer","const c=STATE.case,a=STATE.acc,K=c.killer")
patch("if(c.side?.done&&['ideal','solved'].includes(tier))SAVE.noirHome.stamps", "if(c.side?.done&&['ideal','solved'].includes(tier))(SAVE.noirHome??={stamps:{}}).stamps")
patch('function attach(c){','function attach(c){cfg();')
patch('function home(){','function home(){cfg();')
patch('MUSIC.setContext(\'menu\')}','MUSIC.setContext(\'menu\')}')
patch('const v={home:',"""const v={home:""")
patch("if(k==='egg')return eggList()", "if(k==='egg')return eggList()")
patch("STATE.screen=k==='bonus2'?", "STATE.backHome=true;STATE.screen=k==='bonus2'?")
patch("case 'menu':STATE.screen='menu';UI.render();break;", "case 'menu':STATE.screen=STATE.backHome?'home':'menu';STATE.backHome=false;UI.render();break;")
patch('async function startCase(diff,mode,locId){','async function startCase(diff,mode,locId){STATE.backHome=false;')
patch('if(k===\'none\'){h.pet=-1;',"""if(k==='none'){mode='';h.pet=-1;""")
patch("let list=bill(),cost=", "let list=bill(),cost=")
patch("h.pet=ix;h.styles", "if(h.pet!==ix){patrol=0;mode='';until=0;heart=0}h.pet=ix;h.styles")
patch('const app=$(\'app\'),pb0=',"const app=$('app'),pb0=")
patch('const BTHUMB=new Map();','const BTHUMB=new Map();')
patch('  const fresh=clone(DEFAULT_SAVE);\n  const raw=lsGet(SAVE_KEY);',"""  const fresh=clone(DEFAULT_SAVE);
  const raw=lsGet(SAVE_KEY);
  if(raw&&!lsGet(SAVE_KEY+'_before_reconstruction'))lsSet(SAVE_KEY+'_before_reconstruction',raw);""")
patch('  adopt(cs){if(!cs||typeof cs!==\'object\')return;',"""  adopt(cs){if(!cs||typeof cs!=='object')return;
    const original=lsGet(SAVE_KEY+'_before_reconstruction')
    if(original&&JSON.stringify(cs)!==original&&(cs.score||cs.solved||cs.noirHome)){
       lsSet(SAVE_KEY+'_cloud_copy',JSON.stringify(cs))
    }""")
patch('  vSettings(){',"""  vSettings(){""")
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
