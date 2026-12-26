window.NoirOK=(()=>{
 let ready=false,waiter=null;
 window.API_callback=(method,status,data)=>{
   const w=waiter;if(!w||method!==w.name)return
   if(status==='ok'&&data==='ad_shown')return
   w.done(status==='ok'&&data===(method==='loadAd'?'ready':'complete'))
 }
 function request(name){
   if(waiter||!ready)return Promise.resolve(false)
   return new Promise(resolve=>{
    const done=v=>{clearTimeout(timer);waiter=null;resolve(v)}
    const timer=setTimeout(()=>done(false),name==='loadAd'?10000:150000)
    waiter={name,done}
    try{FAPI.UI[name]()}catch{done(false)}
   })
 }
 function init(){
   if(!window.FAPI)return
   const q=FAPI.Util.getRequestParameters()
   if(q.api_server&&q.apiconnection)FAPI.init(q.api_server,q.apiconnection,()=>ready=true,()=>ready=false)
 }
 window.addEventListener('load',init,{once:true})
 return {reward:async()=>await request('loadAd')&&await request('showLoadedAd')}
})()
