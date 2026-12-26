function grain(cv,role){
 const z=cv.getContext('2d'),m=z.getImageData(0,0,cv.width,cv.height),a=m.data
 for(let i=0;i<a.length;i+=4){
 if(!a[i+3])continue
 let x=(i/4)%cv.width,y=Math.floor(i/4/cv.width),l=(a[i]*.3+a[i+1]*.55+a[i+2]*.15)
 if(l<26)continue
 let d=((x*31+y*53+x*y*13)%17-8)*.43 + (role==='person'?0:Math.sin(x*.32+y*52)*4)
 for(let n=0;n<3;n++)a[i+n]=a[i+n]*.78+l*.145+d+[3,2,7][n]
 }
 z.putImageData(m,0,0)
}
function decor(){
 let seed=mulberry32(816)
 for(let j=0;j<330;j++)R(10+seed()*284,55+seed()*125,1+seed()*8,1,j%3?'#dd99550b':'#180b191d')
 for(let j=0;j<180;j++)dot(96+seed()*111,85+seed()*49,'#e6b07510')
 for(let j of [91,208])for(let k of [80,136]){R(j-1,k-2,6,5,'#753b34');R(j,k-1,4,3,brass);dot(j+1,k,brown)}
 for(let j=0;j<4;j++){R(101+j*22,46,21,1,'#85624d');R(101+j*22,47,21,1,'#392a34')}
 for(let j=0;j<3;j++)R(119+j*2,12+j,1,3,'#7b92b35a')
 R(171,10,7,6,'#b6aa86');R(173,9,6,5,'#223453')
 if(now%11000<2700){let q=(now%11000)/2700;R(108+q*77,13+Math.sin(q*6)*2,2,1,'#bccadb')}
}
function finish(){
 let dark=g.createRadialGradient(158,94,56,158,94,197)
 dark.addColorStop(0,'#10112900');dark.addColorStop(1,'#090a1a88');R(0,0,320,192,dark)
 let h=cfg()
 if(h.fire)for(let k=0;k<7;k++){let p=(now/47+k*3)%17;dot(239+k*3+Math.sin(p/3),48-p*1.4,'#ffc478ae')}
 if(pet()===5&&mode==='fish'&&until>now)drawHeart(73,10)
 if(pet()>=0&&pet()!==5&&mode==='bath'&&until>now&&buddy.x<38)for(let j=0;j<6;j++)R(16+j*3,119-(now/160+j*5)%9,2,2,'#dbefe6')
}
function buttons(){
 const cash=document.querySelector('.ncRoom .pill')
 if(cash)cash.textContent='Кабинет · '+hCoin()
}
