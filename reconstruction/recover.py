s=s[:s.index('<!-- VK Games')]+'''<script>'''+read('pikabu.js')+'''</script>
'''+s[s.index('<meta name="viewport"'):]
s=s.replace("const PLATFORM='vk';","const PLATFORM='pikabu';").replace("const SAVE_KEY='nochnoy_syshchik_v2';","const SAVE_KEY='noir_pikabu_reconstruction';")
s=re.sub(r'  placeholders:PLATFORM.*','  placeholders:false',s)
s=s.replace('window.__cloudPush=soon=>CLOUD.push(soon);','window.__cloudPush=()=>{};')
s=s.replace('if(SDK.vk){this.pauseAll();ok=',"""if(PLATFORM==='pikabu'){
      try{ok=await NoirPikabu.show('rewarded');if(ok){SAVE.adsWatched=(SAVE.adsWatched||0)+1;save()}else UI.toast('Просмотр не завершён или реклама недоступна','red')}
      finally{this.busy=false;if(!SDK.paused)SDK.resume()}
    }else if(SDK.vk){this.pauseAll();ok=""")
s=s.replace("if(SDK.vk){this.pauseAll();await VKP.show('interstitial');","if(PLATFORM==='pikabu'){try{await NoirPikabu.show('fullscreen')}finally{this.busy=false;if(!SDK.paused)SDK.resume()}}else if(SDK.vk){this.pauseAll();await VKP.show('interstitial');")
s=s.replace('(function boot(){\n  SDK.init();',"""(async function boot(){
  const online=await NoirPikabu.init({suspend:on=>on?SDK.pause():SDK.resume(),onError:code=>{
    console.warn('Pikabu',code);
    if(code==='REVISION_CONFLICT')UI.toast('Сохранение изменено на другом устройстве. Перезапустите игру.','red');
  }});
  if(online){
    const remote=NoirPikabu.read();
    if(remote&&typeof remote==='object'&&!Array.isArray(remote)){
      SAVE=deepMerge(clone(DEFAULT_SAVE),remote);
    }
    window.__cloudPush=()=>NoirPikabu.write(SAVE);
  }
""")
a=s.rindex("  document.addEventListener('visibilitychange'")
s=s[:a]+"""  requestAnimationFrame(()=>requestAnimationFrame(()=>NoirPikabu.ready()));
"""+s[s.index('  if(!SAVE.flags.tutorialDone)',a):]
s=re.sub(r'Таблица лидеров работает в Яндекс[^<]*','Общий рейтинг здесь недоступен.',s)
