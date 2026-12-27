function telegram(s,k){
 if(s.done)return '<h3>Станция подтвердила приём</h3>'
 const notes=['Самописец оставил длинную черту.','В приёмнике слышны короткий и длинный сигналы.']
 const text=notes.map((n,j)=>s.found[j]?'<p>'+n+'</p>':'').join('')
 if(!s.found[0]||!s.found[1])return text+'<p>Для передачи нужны обе записи.</p>'
 if(k!==2)return text+'<p>Теперь передайте сигнал с телеграфа.</p>'
 return '<section class="morse"><div class="tape"><span>Образец　− · −</span><strong id="sent">'+s.signal.padEnd(3,'_').split('').join(' ')+'</strong></div><button id="wireKey" aria-label="Телеграфный ключ"><i></i><b></b></button><small>Нажми для точки. Для тире держи до вспышки.</small></section>'
}
function wireSignal(s,o,signal){
 const key=$('wireKey')
 if(!key)return
 let time=null,timer
 function down(){
 if(time!==null)return
 time=performance.now();key.classList.add('down')
 timer=setTimeout(()=>key.classList.add('lit'),320)
 }
 function reset(){
 clearTimeout(timer);time=null;key.classList.remove('lit','down')
 }
 function release(){
 if(time===null||!key.isConnected)return
 const dash=performance.now()-time>=320
 reset();beep(640,dash?.26:.08,'sine',.04,0)
 s.signal+=dash?'−':'·'
 if(s.signal===signal){complete(s);side(o);return}
 if(!signal.startsWith(s.signal)){s.signal='';UI.toast('Сигнал сбился. Начни заново.')}
 $('sent').textContent=s.signal.padEnd(3,'_').split('').join(' ')
 }
 key.onpointerdown=e=>{if(e.isPrimary&&e.button===0){key.setPointerCapture(e.pointerId);down()}}
 key.onpointerup=e=>{if(e.isPrimary)release()}
 key.onpointercancel=key.onblur=reset
 key.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();down()}}
 key.onkeyup=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();release()}}
}
