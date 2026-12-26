// Ночной сыщик • адаптер SDK Пикабу Игр
// Подключается только в сборке Пикабу, до запуска игры.
window.NoirPikabu = (() => {
  const key = 'nochnoy_syshchik_v2';
  let sdk, initialization, started=false, busy=false, conflict=false, pending, timer;
  let lastWrite=-Infinity, lastAd=performance.now(), hold, report=console.warn;
  const reasons = new Set();
  function block(reason,on) {
    const before=reasons.size>0;
    if(on) reasons.add(reason); else reasons.delete(reason);
    if(before !== !!reasons.size) hold(!!reasons.size);
  }
  function load(){
    if(window.PkbSDK) return Promise.resolve();
    return new Promise((ok,fail)=>{
      const tag=document.createElement('script');
      tag.src='https://games.pikabu.ru/sdk/sdk.js';
      tag.async=true; tag.onload=ok; tag.onerror=()=>fail(Error('SDK_UNAVAILABLE'));
      document.head.append(tag);
    });
  }
  function error(reason){
    if(reason==='REVISION_CONFLICT') { conflict=true;clearTimeout(timer); }
    report(reason);
  }
  function init({suspend,onError=console.warn}){
    if(initialization)return initialization;
    if(typeof suspend!=='function')throw Error('Нужен обработчик паузы и звука');
    hold=suspend;report=onError;
    const hidden=()=>block('hidden',document.hidden);
    document.addEventListener('visibilitychange',hidden);
    window.addEventListener('pagehide',()=>{block('page',true);commit()});
    window.addEventListener('pageshow',()=>block('page',false));
    hidden();
    initialization=(async()=>{
      let timeout;
      try{
        const limit=new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error('SDK_TIMEOUT')),6500)});
        sdk=await Promise.race([load().then(()=>window.PkbSDK.init()),limit]);
        sdk.on('storageSaveError',error);
        return true;
      }catch(e){sdk=null;error(e.message);return false}
      finally{clearTimeout(timeout)}
    })();
    return initialization;
  }
  function ready(){
    if(sdk&&!started){sdk.gameStarted();started=true;}
  }
  function read(){return pending!==undefined?structuredClone(pending):sdk?.storage.get(key)}
  function commit(){
    clearTimeout(timer);
    if(!sdk||conflict||pending===undefined)return false;
    try{
      sdk.storage.set(key,pending);
      pending=undefined;lastWrite=performance.now();return true;
    }catch(e){error(e.message);return false}
  }
  function write(data){
    if(!sdk||conflict||data==null)return false;
    try{
      const snapshot=JSON.parse(JSON.stringify(data));
      const bytes=new TextEncoder().encode(JSON.stringify({...sdk.storage.getAll(),[key]:snapshot})).length;
      if(bytes>200000){error('QUOTA_EXCEEDED');return false}
      pending=snapshot;
      const wait=4000-(performance.now()-lastWrite);
      if(wait<=0)return commit();
      clearTimeout(timer);timer=setTimeout(commit,wait);return true;
    }catch(e){error(e.message);return false}
  }
  async function flush(){
    if(!sdk||conflict)return false;
    if(pending!==undefined&&!commit())return false;
    try{
      const r=await sdk.storage.flush();
      if(!r.success)error(r.reason);
      return r.success===true;
    }catch(e){error(e.message);return false}
  }
  async function available(kind){
    try{
      const ad=sdk?.ads[kind];
      return !!(started && !reasons.size && ad?.isSupported && await ad.canShow());
    }catch{return false}
  }
  async function show(kind){
    if(busy||!['rewarded','fullscreen'].includes(kind))return false;
    if(kind==='fullscreen'&&performance.now()-lastAd<180000)return false;
    busy=true;
    try{
      if(!await available(kind)||reasons.size)return false;
      block('ad',true);
      const result=await sdk.ads[kind].show();
      return kind==='rewarded'?result?.reward===true:result?.rendered===true;
    }catch(e){report(e.message);return false}
    finally{if(reasons.has('ad'))lastAd=performance.now();busy=false;block('ad',false)}
  }
  return {init,ready,read,write,flush,available,show,get online(){return !!sdk}};
})();
