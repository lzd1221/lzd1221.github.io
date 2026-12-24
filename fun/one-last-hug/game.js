'use strict'
const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d')
const main=$('main'),go=$('#go'),mode=$('#mode'),home=$('#home'),pause=$('#pause'),pad=$('#pad')
const img=name=>{let a=new Image();a.src=name;return a}
const scenes=['178','b59','b59','b05','b05','c52','c52'].map(x=>img(x+'.webp')),rock=img('isle.png')
const music=new Audio('dream.mp3'),whoosh=new Audio('jump.mp3')
music.loop=true;music.volume=.36;whoosh.volume=.38
let mute=false
function play(a){if(!mute)a.play().catch(()=>{})}
$('#sound').onclick=()=>{mute=!mute;$('#sound').textContent=mute?'♪ 关':'♪ 开';mute?music.pause():play(music)}
const titles=['沉睡的小镇','向日葵田','放学以后','暴雨钟楼','白色房间','遗忘','天亮之前']
const memories=[
['妈妈说，跳得够高，就能再见到她。','她把围巾绕了三圈。最后一圈，总要留给我的小熊。'],
['“你看，花都比你高了。”','我踮起脚尖。妈妈偷偷把尺子往下挪了一格。'],
['放学铃响了。门口那把歪向我的伞，还在等我。','“妈妈，你那边的肩膀都湿了。”'],
['那天的雨声里，混进了救护车的声音。','我想替她撑一次伞。手却穿了过去。'],
['“医生，他还能醒来吗？明天是他的生日。”','病床上是我。那天以后，妈妈再没拉开过窗帘。'],
['原来，是妈妈每晚都在梦里等我。','“我快记不起你的声音了。能再抱我一次吗？”'],
['我扑进她怀里。这一次，我摸到了她的手。','天快亮了。我们之间，只剩最后一圈围巾。']]
const tips=['左右移动 · 按住空格蓄力，松开跳跃','落地瞬间起跳可连跳 · 金色花台会弹起','空中按 X 牵住金星，借力飞跃','蓝色浮岛会移动 · 留意风向','白色浮岛会消散 · 迅速起跳','按 ↓ 俯冲，着地时按跳跃反弹','带妈妈一起，向晨光跳去']
const route=[280,468,675,522,314,155,353,575,790,615,413,188,355,596,804,620,235,460,704,527,308,118,345,600,802,560,171,412,652,450,216,407,795,579,332,141,380,601,805,569,177,405,608,817,601,360,142,370,583,480]
const P=route.map((x,i)=>{let ch=Math.min(6,Math.floor(i/7)),cp=i%7===0
return {x,i,ch,y:0,w:cp?206:148-ch*12,move:!cp&&ch>=2&&i%3===0,fade:!cp&&ch>=4&&i%3===1,spring:[8,11,18,34,44].includes(i),star:[16,26,32,40].includes(i),cp}})
for(let i=1;i<P.length;i++)P[i].y=P[i-1].y+(P[i-1].spring?236:P[i].star?184:104+P[i].ch*8+i%3*9)
const summit=P.at(-1),abs=Math.abs,sin=Math.sin,clamp=(a,b,d)=>Math.min(d,Math.max(b,a))
let state='title',hard=false,t=0,age=0,cam=0,x,y,v,u,land,face=1,charge=0,combo=0,peak=0,check=0,chapter=0,spent=0,falls=0,fallT=0,buf=0,hook=null,dive=false,grace=0,story='',timer=0,shake=0,rope=0,lastY=0,keys={},dust=[],tail=[],best=0
const pos=p=>p.x+(p.move?sin(t*2.3+p.i)*48:0)
function save(){if(!hard)try{localStorage.hugSave=JSON.stringify([check,spent,falls,best])}catch{}}
function read(){try{return JSON.parse(localStorage.hugSave)||[0,0,0,0]}catch{return [0,0,0,0]}}
function panel(title,body,label){
 main.hidden=false;pad.hidden=pause.hidden=true
 $('h1').textContent=title;$('p').textContent=body;go.textContent=label
 mode.hidden=state!=='title';home.hidden=state==='title';keys={};charge=0
}
function title(){
 state='title';let n=read()[0]
 panel('再抱我一次','妈妈说，跳得够高，就能再见到她。\n'+(hard?'失足会一路坠落 · 不存档':n?'上次抵达　'+titles[n/7]:'七段记忆，一条通往黎明的路。'),n&&!hard?'继续旅程':'进入梦境')
 mode.textContent=hard?'模式 · 挑战':'模式 · 普通'
}
function resume(){state='play';main.hidden=true;pause.hidden=pad.hidden=false;play(music)}
function say(s){story=s;timer=4.2}
function spawn(){
 land=P[check];x=land.x;y=cam=land.y;peak=check;chapter=land.ch
 u=v=combo=charge=grace=buf=age=rope=0;dive=false;hook=null;tail=[];dust=[]
 for(let p of P)p.until=0
 say(memories[chapter][0])
}
function begin(){
 if(state==='title'){
 ;[check,spent,falls,best]=hard?[0,0,0,0]:read();spawn()
 }else if(state==='end'){title();return}
 resume()
}
function toggle(){if(state==='paused')resume();else if(state==='play'){
 state='paused';music.pause()
 panel('梦境暂停','A / D 或 ← → 移动　·　空格蓄力，松开跳跃\nX 牵星　·　↓ 俯冲　·　R 回到存档点\n'+tips[chapter]+'\n'+story,'继续攀登')
}}
home.onclick=title;go.onclick=begin;mode.onclick=()=>{hard=!hard;title()};pause.onclick=toggle
function burst(a,b,col,n=18){for(let i=0;i<n;i++)dust.push({x:a,y:b,u:Math.random()*330-165,v:Math.random()*260-65,life:.25+Math.random()*.5,col})}
function launch(speed){
 combo=land&&age<.19&&land.i>0?combo+1:0;best=Math.max(best,combo)
 v=speed+Math.min(70,combo*13);lastY=y;land=null;charge=buf=grace=0;dive=false
 burst(x,y,combo?'#ffc676':'#99fff7');shake=combo?4:1
 whoosh.currentTime=0;play(whoosh)
}
function anchor(){return P.find(p=>p.star&&p.i>0&&p.y>lastY&&p.y-lastY<290&&abs((p.x+P[p.i-1].x)/2-x)<220&&abs(p.y+50-y)<202)}
function input(k,on){
 if(on&&keys[k])return
 keys[k]=on
 if(!on&&k==='j'&&state==='release'){if(age<.55){state='play';say('按住跳跃，等围巾发光再松手');return}state='fall';fallT=0;u=0;keys={};return}
 if(state!=='play')return
 if(k==='j'){
 if(on){if(land===summit){state='release';age=0;return}
 if(land||grace)charge=.01;else if(v<0)buf=.18}
 else if(charge&&(land||grace))launch(land&&age<.19&&land.i?748:592+Math.min(charge/.34,1)*155)
 }
 if(on&&k==='d'&&!land){v=-940;dive=true}
 if(on&&k==='x'&&!land){let p=anchor();if(p){hook=p;rope=.22;u=Math.sign(p.x-x)*355;launch(660)}}
 if(on&&k==='reset'){falls++;spawn()}
}
const map={ArrowLeft:'l',ArrowRight:'r',KeyA:'l',KeyD:'r',Space:'j',ArrowUp:'j',KeyX:'x',KeyS:'d',ArrowDown:'d',KeyR:'reset'}
onkeydown=e=>{
 if(e.code==='Escape'){if(!e.repeat)toggle();return}
 if(map[e.code]||e.code==='Enter'){
 e.preventDefault();if(e.repeat)return
 if(!main.hidden){if(['Space','Enter'].includes(e.code))begin();return}
 input(map[e.code],true)
 }}
onkeyup=e=>input(map[e.code],false)
for(let b of pad.querySelectorAll('button')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);input(b.dataset.k,true)}
 b.onlostpointercapture=()=>input(b.dataset.k,false)
}
onblur=()=>{if(state==='play')toggle();keys={}}
function step(dt){
 t+=dt;if(!main.hidden)return
 let dir=(+!!keys.r)-(+!!keys.l)
 if(dir)face=dir
 if(state==='fall'){
 fallT+=dt;y=cam=summit.y*(1-clamp((fallT-1)/15,0,1));x=clamp(x+dir*300*dt,25,935)
 chapter=P.findLast(p=>p.y<=y).ch
 if(fallT>20){
 state='end';if(!hard)try{localStorage.removeItem('hugSave')}catch{}
 panel('天亮了','妈妈拉开了久未打开的窗帘。\n她把围巾绕了两圈，最后一圈，留给了小熊。\n\n'+clock(spent)+'　·　重试 '+falls+' 次　·　最高 '+best+' 连跳','回到标题');home.hidden=true
 }return
 }
 age+=dt;if(state==='release')return
 spent+=dt;timer-=dt;rope-=dt;shake*=.92;buf=Math.max(0,buf-dt);grace=Math.max(0,grace-dt)
 if(charge)charge+=dt
 if(land&&land.move)x+=pos(land)-land.x-sin((t-dt)*2.3+land.i)*48
 if(rope<=0)u+=(dir*(335+Math.min(55,combo*9))-u)*Math.min(1,dt*(land?22:12))
 x=clamp(x+(u+(!land&&chapter===3?sin(t*2)*54:0))*dt,14,946)
 if(land)lastY=land.y
 if(land&&(abs(x-pos(land))>land.w/2+8||land.until>t&&land.until-t<1.55)){land=null;grace=.1}
 if(!land){
 let prev=y;v-=1350*dt;y+=v*dt
 if(!grace)charge=0
 if(v<0)for(let p of P){
 if(p.y>prev||p.y<y||abs(x-pos(p))>p.w/2+8||p.until>t)continue
 let impact=-v;if(p.y<=lastY)combo=0;land=p;y=p.y;age=v=0;burst(x,y,'#fff5c3',8)
 if(p.fade)p.until=t+2.35
 if(p.i>peak){
 peak=p.i
 if(p.cp&&p!==summit){chapter=p.ch;if(!hard){check=peak;save()}say(memories[chapter][0])}
 else if(p.i%7===4)say(memories[chapter][1])
 if(p===summit)say('“再抱我一次，好吗？”')
 }
 if(p.spring||buf&&p!==summit)launch(p.spring?910:dive?Math.min(960,impact*.84):748)
 else {combo=age===0&&p.y>lastY?combo:0;dive=false}
 break
 }
 if(y<(hard?-300:P[check].y-265)||(!hard&&land&&land.i<check)){falls++;spawn()}
 }else if(age>.19)combo=0
 cam+=(y-cam)*(1-Math.exp(-7*dt))
 for(let a of dust){a.life-=dt;a.x+=a.u*dt;a.y+=a.v*dt;a.v-=410*dt}
 dust=dust.filter(a=>a.life>0)
 tail.unshift([x,y]);tail.length=Math.min(17,tail.length)
}
function clock(s){return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
function dot(x,y,r,col,h=r){
 c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fillStyle=col;c.fill()
}
function glow(x,y,r,col){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');dot(x,y,r,g)
}
function line(points,col,w){
 c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath()
 for(let p of points)c.lineTo(...p)
 c.stroke()
}
function label(s,x,y,size=17,color='#fff6dd',align='center'){
 c.save();c.font=size+'px "Microsoft Yahei",sans-serif';c.textAlign=align;c.shadowColor='#011221';c.shadowBlur=6;c.fillStyle=color;c.fillText(s,x,y);c.restore()
}
function hero(X,Y,scale,f=1,mom=false){
 c.save();c.translate(X,Y);c.scale(f*scale,scale)
 glow(0,-22,55,mom?'#ffcf8499':'#71faff99')
 const body=c.createRadialGradient(5,-35,4,0,-27,33)
 body.addColorStop(0,'#ffffff');body.addColorStop(.55,mom?'#ffedc2':'#e1ffff');body.addColorStop(1,mom?'#ffa878':'#65cada')
 let float=sin(t*3)*1.5
 c.translate(0,float)
 if(!mom&&charge)c.scale(1.12,.84)
 if(mom){dot(-4,-27,17,'#593749',23);dot(-14,-39,7,'#593749')}
 else {
 for(let j of [-1,1]){
 let step=land?sin(t*18)*Math.min(1,abs(u||0)/300):.6
 dot(j*(5+step*3),-4+j*step*3,3.6,body,5)
 }}
 c.fillStyle=body;c.beginPath();c.moveTo(-6,-22);c.quadraticCurveTo(-8,-10,-14,-5);c.quadraticCurveTo(0,0,12,-6);c.lineTo(5,-21);c.fill()
 dot(0,-30,14,body,13)
 if(!mom){
 for(let j of [-1,1])dot(j*6,-41,2.6,body,5+j*2)
 }
 for(let a of [1,9]){
 dot(a,-30,1.65,'#063045',sin(t*2.2)>.992?.35:3.1)
 if(sin(t*2.2)<.992)dot(a+.4,-31,.55,'white')
 }
 dot(-4,-26,2.8,'#ff948a77',1.5)
 if(!mom){
 let pts=[]
 for(let i=0;i<38;i++){
 let h=i/37
 let a=[-4-i*1.55,-19+sin(h*6-t*5)*7*h-6*h+clamp((v||0)*.028,-25,19)*h]
 if(i)line([pts[i-1],a],i>29?'#ff7263':'#ff3545',7-4*h)
 pts.push(a)
 }
 line([[-10,-20],[0,-18],[10,-20]],'#fd3141',6)
 }
 c.restore()
}
function isle(X,Y,w,p={}){
 let hue=p.spring?'#ffda70':p.fade?'#f8f2ff':p.move?'#7ebaff':'#8affdf'
 c.save()
 if(p.until>t)c.globalAlpha=p.until-t<1.55?.15:.55+.35*sin(32*t)
 let h=Math.min(105,w*.51)
 if(rock.naturalWidth)c.drawImage(rock,X-w*.53,Y-h*.21,w*1.06,h)
 line([[X-w/2,Y],[X+w/2,Y]],hue,2)
 for(let j=0;j<w/6;j++){
 let a=X-w/2+j*6,b=sin(j*143)*4
 line([[a,Y],[a+sin(t+j)*3,Y-5+b]],hue+'8c',1)
 if(j%4===0){glow(a,Y-5+b,13,hue+'aa');dot(a,Y-5+b,1.8,hue)}
 }
 if(p.cp){glow(X,Y-5,60,'#ffdc7890');line([[X-13,Y-2],[X,Y-9],[X+13,Y-2]],'#fff6b7',2)}
 if(p.spring)label('✿',X,Y-9,31,hue)
 if(p.fade)label('◇',X,Y+22,16)
 c.restore()
}
let W,H,S,offset
function resize(){
 let d=Math.min(2,devicePixelRatio,2200/innerWidth)
 W=canvas.width=innerWidth*d;H=canvas.height=innerHeight*d
 S=Math.min(W/960,H/570);offset=(H/S-600)*.5
}
onresize=resize;resize()
function paint(){
 const cover=state==='title',ending=state==='end',ch=cover?0:ending?6:chapter
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#061628';c.fillRect(0,0,W,H)
 let a=scenes[ch]
 if(a.naturalWidth){
 let z=Math.max(W/a.width,H/a.height)*1.13
 c.drawImage(a,(W-a.width*z)/2+W*.018*sin(t*.18),(H-a.height*z)/2+H*.046*sin((cam||0)/800),a.width*z,a.height*z)
 }
 c.fillStyle=cover?'#00213b17':['#00132d44','#12203e5c','#36194477','#0a133b55','#20344962','#1309328c','#21163355'][ch]
 c.fillRect(0,0,W,H)
 c.setTransform(S,0,0,S,0,offset*S)
 for(let i=0;i<100;i++){
 let a=(i*353+10*sin(t+i))%960,b=((i*77-t*(5+i%14)+(cam||0)*.23)%980+980)%980-190
 c.globalAlpha=.55+.43*sin(t*2+i)
 if(i%4===0)glow(a,b,13,'#ffe093a0')
 dot(a,b,.7+i%3*.52,i%4?'#c1fff8':'#ffea86')
 }
 c.globalAlpha=1
 if(!cover&&!ending)for(let i=0;i<20;i++){
 let a=(i*263+t*13)%1040-40,b=((i*137+cam*.58+t*24)%970+970)%970-185
 c.save();c.translate(a,b);c.rotate(t+i)
 if(ch===1||ch===2)dot(0,0,6,ch===1?'#ffce57cc':'#ffa482bb',2.5)
 if(ch===4){c.fillStyle='#e3faff55';c.fillRect(-3,-8,6,16)}
 if(ch>=5)line([[-15,0],[0,0]],'#ffefe788',1)
 c.restore()
 }
 if(cover||ending){
 isle(717,451,363);hero(720,448,2.6,-1,ending)
 return
 }
 let fall=state==='fall',base=fall?286:415,sy=b=>base+cam-b
 c.translate(shake*sin(t*98),shake*sin(t*147))
 if(ch===3)for(let i=0;i<80;i++){
 let a=i*113%960,b=(i*139+t*680)%700-50
 line([[a,b],[a-7,b+19]],'#bbedff55',1)
 }
 if(!fall){
 for(let p of P){
 let b=sy(p.y)
 if(b< -offset-130||b>670+offset)continue
 isle(pos(p),b,p.w,p)
 if(p.star){
 let ax=(p.x+P[p.i-1].x)/2,ay=b-50
 glow(ax,ay,50,'#ffbd41f0');label('✦',ax,ay+10,32,'#fff3b5')
 if(p.y>=y-140)label('X · 牵',ax,ay-25,15)
 if(rope>0&&hook===p)line([[x,sy(y)-20],[ax,ay]],'#ff4b4b',4)
 }
 }
 for(let a of dust)dot(a.x,sy(a.y),a.life*4,a.col)
 if(!land)tail.forEach(([a,b],i)=>dot(a,sy(b)-19,(17-i)*.48,combo?'#ff946655':'#98fffe40'))
 if(ch===6){
 let mx=state==='release'?x+32:x-42*face
 let lift=state==='release'?Math.min(1,age/.55)*64:0
 if(lift>=64)glow(mx,sy(y)-lift,120,'#ffdd80df')
 line([[x,sy(y)-18],[mx,sy(y)-30-lift]],'#ff4856',3)
 hero(mx,sy(y)-3-lift,1.5,-face,true)
 }
 if(charge){
 let q=Math.min(1,charge/.34)
 line([[x-25,sy(y)-64],[x+25,sy(y)-64]],'#122640',6)
 line([[x-25,sy(y)-64],[x-25+50*q,sy(y)-64]],q===1?'#ffcb76':'#89fff4',4)
 }
 }else{
 if(fallT<2)hero(x+45,255-fallT*220,1.5,-1,true)
 for(let i=0;i<30;i++){let b=(i*137-t*650)%700+600;line([[i*71%960,b],[i*71%960,b-67]],'#fff9dc50',1)}
 }
 hero(x,sy(y),1.1,face)
 if(fall){
 label(fallT<6?'妈妈，这次换我送你回家。':fallT<12?'风里有雨水和向日葵的味道。':'谢谢你，陪我走了这么远。',480,410,24)
 return
 }
 let topY=35-offset
 label('0'+(chapter+1)+'   /   '+titles[chapter],28,topY,19,'#fff6dd','left')
 label(Math.max(0,Math.floor(y/10))+' m   ·   '+clock(spent)+'   ·   ↻ '+falls,28,topY+26,14,'#cafff4','left')
 if(combo)label(combo+' × 连跳',480,topY,21,'#ffdc81')
 if(timer>0&&land!==summit){dot(480,topY+68,275,'#01152688',23);label(story,480,topY+74,19)}
 let tip=land===summit?(state==='release'?(age<.55?'继续按住，托起妈妈…':'松开围巾，送妈妈回家'):'按住跳跃，托起妈妈'):tips[chapter]
 if(chapter===3)tip+=sin(t*2)>0?'   →':'   ←'
 const touch=matchMedia('(pointer:coarse)').matches
 if(touch)tip=tip.replace('空格','跃').replace('X','牵')
 const ty=touch?Math.min(550,590+offset-72*(H/innerHeight)/S):564+offset
 c.fillStyle='#02111ec9';c.beginPath();c.roundRect(226,ty-25,508,39,20);c.fill()
 label(tip,480,ty,touch?22:17)
}
title()
let last=performance.now(),acc=0
function frame(now){
 acc+=Math.min(.09,(now-last)/1000);last=now
 while(acc>=1/120){step(1/120);acc-=1/120}
 paint();requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
