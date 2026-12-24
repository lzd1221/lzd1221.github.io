'use strict'
const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d')
const main=$('main'),go=$('#go'),mode=$('#mode'),home=$('#home'),pause=$('#pause'),pad=$('#pad')
const img=name=>{let a=new Image();a.src=name;return a}
const backgrounds=['178','b59','94e4','8b64','b05','cfba','c52']
const scenes=backgrounds.map(()=>new Image()),rock=img('cefd.webp')
function loadScene(i){
 if(scenes[i]&&!scenes[i].src)scenes[i].src=backgrounds[i]+'.webp'
}
loadScene(0)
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
const tips=['方向 + 空格蓄力 · 松开空格斜跳','落地瞬间起跳可连跳 · 金色花台会弹起','空中按 X 牵住金星，借力飞跃','蓝色浮岛会移动 · 留意风向','白色浮岛会消散 · 迅速起跳','按 ↓ 俯冲，着地时按跳跃反弹','带妈妈一起，向晨光跳去']
// Each chapter comprises six twelve-jump passages. Keep routes stable across saves.
const span=72, sections=[
 ['苔岸','萤火渡','古树洞','垂藤涧','水灯街','树冠之上'],
 ['麦浪','风车丘','蜜蜂谷','向阳坡','金色花桥','夏末'],
 ['旧校门','风筝线','樱花巷','屋瓦间','天台','末班电车'],
 ['雨幕','避雷针','摆锤','上弦','逆风梯','十二点'],
 ['窗台','候诊厅','走廊尽头','脉搏','夜灯','空床'],
 ['旧书页','回声廊','碎镜','无字信','倒悬书架','月亮背面'],
 ['重逢','两个人','云上灯','星河桥','最后一夜','晨曦']]
const fragments=[
 ['每盏水灯上，都有妈妈写的字。','“愿我的小孩，做个好梦。”'],
 ['花田尽头，藏着我和妈妈的秘密。','一只饼干盒，里面装着我们互相写的信。'],
 ['书包里有张没送出去的画。','画上是两个人，在山顶等日出。'],
 ['钟停在了十二点。','那时，离我的生日只差一分钟。'],
 ['她握着我的手，一遍遍唱着生日歌。','蜡烛烧尽了，我也没能吹灭它。'],
 ['信纸上的铅笔字，已经淡得看不清了。','“等我长大，换我带你去看日出。”'],
 ['“这次，我一定能赶上。”','她把手放进我的手心。天边有了一点点红。']]
const P=[]
let seed=1221
function random(){seed=seed*16807%2147483647;return seed/2147483647}
let side=1
for(let i=0;i<=7*span;i++){
 const prev=P.at(-1),ch=Math.min(6,Math.floor(i/span)),n=i%12,zone=Math.floor(i%span/12)
 // Vary the rhythm in each passage. A launch flower always has a clear landing.
 const cp=!n,pattern=(zone+ch*2)%6
 const star=ch>=2&&[[6],[4,10],[7],[3,9],[5,9],[4,8,11]][pattern].includes(n)
 const spring=ch>=1&&[[3,8],[2,6],[4,9],[1,6],[2,7],[1,6,9]][pattern].includes(n)
 const move=ch>=2&&!cp&&!star&&!spring&&[[1,7],[1,5,8],[2,5,8,10],[4,7],[1,3,6,10],[2,5,7,10]][pattern].includes(n)
 const fade=ch>=4&&!cp&&!move&&!spring&&!star&&(n+pattern)%3!==0
 const narrow=zone===2||zone===5
 let w=cp?194:Math.round(148-10*ch-18*narrow+random()*17)
 let gap=star?370+random()*43:prev?.spring?205+random()*68:
   144+ch*6+random()*66+(zone===1?26:0)
 let rise=star?253:prev?.spring?242:
   Math.floor(104+ch*8+random()*24+(zone===3?10:0))
 if(i&&(zone===2&&n%3!==0||i%4===2&&random()<.54))side*=-1
 if(prev&&(prev.x+side*gap<111||prev.x+side*gap>849))side*=-1
 if(star)side=prev.x<480?1:-1
 let x=i?Math.round(Math.max(111,Math.min(849,prev.x+side*gap))):280
 if(i===1){x=547;w=188}
 P.push({x,i,ch,y:i?prev.y+rise:0,w,move,fade,spring,star,cp,zone})
}
const summit=P.at(-1),abs=Math.abs,sin=Math.sin,clamp=(a,b,d)=>Math.min(d,Math.max(b,a))
let aim=0,aimTime=0,coast=0,flight=0,steered=false
const direction=()=>Number(!!keys.r)-Number(!!keys.l)
const power=()=>Math.min(1,charge/.39)
const jumpSpeed=()=>land&&age<.19&&land.i?748:556+power()*199
const diagonal=()=>direction()||(t-aimTime<.095?aim:0)
const sideways=()=>diagonal()*(239+power()*99)
let state='title',hard=false,t=0,age=0,cam=0,x,y,v,u,land,face=1,charge=0,combo=0,peak=0,check=0,chapter=0,spent=0,falls=0,fallT=0,buf=0,hook=null,dive=false,grace=0,story='',timer=0,shake=0,rope=0,lastY=0,keys={},dust=[],tail=[],best=0
const pos=p=>p.x+(p.move?sin(t*2.3+p.i)*48:0)
function save(){if(!hard)try{localStorage.hugSave=JSON.stringify([check,spent,falls,best,2])}catch{}}
function read(){try{let [index,time,count,record,version]=JSON.parse(localStorage.hugSave)
 if(!version)index=Math.floor(index/7)*span
 if(!P[index]?.cp||P[index]===summit)throw Error()
 return [index,time,count,record]}catch{return [0,0,0,0]}}
function panel(title,body,label){
 main.hidden=false;pad.hidden=pause.hidden=true
 $('h1').textContent=title;$('p').textContent=body;go.textContent=label
 mode.hidden=state!=='title';home.hidden=state==='title';keys={};charge=0
}
function title(){
 state='title';let n=read()[0]
 panel('再抱我一次','妈妈说，跳得够高，就能再见到她。\n'+(hard?'失足会一路坠落 · 不存档':n?'上次抵达　'+titles[P[n].ch]+' · '+sections[P[n].ch][P[n].zone]:'七章　·　四十二段旅途　·　504 次起跳'),n&&!hard?'继续旅程':'进入梦境')
 mode.textContent=hard?'模式 · 挑战':'模式 · 普通'
}
function resume(){state='play';main.hidden=true;pause.hidden=pad.hidden=false;play(music)}
function say(s){story=s;timer=4.2}
function spawn(){
 land=P[check];x=land.x;y=cam=land.y;peak=check;chapter=land.ch
 aim=coast=flight=u=v=combo=charge=grace=buf=age=rope=0;dive=false;hook=null;tail=[];dust=[]
 for(let p of P)p.until=0
 say(check%span?sections[chapter][land.zone]:memories[chapter][0])
}
function begin(){
 if(state==='title'){
 ;[check,spent,falls,best]=hard?[0,0,0,0]:read();spawn()
 }else if(state==='end'){title();return}
 resume()
}
function toggle(){if(state==='paused')resume();else if(state==='play'){
 state='paused';music.pause()
 panel('梦境暂停','A / D 或 ← → 移动　·　方向 + 空格蓄力斜跳\nX 牵星　·　↓ 俯冲　·　R '+(hard?'回到起点':'回到灯塔')+'\n'+tips[chapter]+'\n'+story,'继续攀登')
}}
home.onclick=title;go.onclick=begin;mode.onclick=()=>{hard=!hard;title()};pause.onclick=toggle
function burst(a,b,col,n=18){for(let i=0;i<n;i++)dust.push({x:a,y:b,u:Math.random()*330-165,v:Math.random()*260-65,life:.25+Math.random()*.5,col})}
function launch(speed){
 flight=0;steered=false;coast=0
 if(charge||land){
   u=charge?sideways():direction()*330
   if(u){coast=.77;face=Math.sign(u)}
 }
 combo=land&&age<.19&&land.i>0?combo+1:0;best=Math.max(best,combo)
 v=speed+Math.min(70,combo*13);lastY=y;land=null;charge=buf=grace=0;dive=false
 burst(x,y,combo?'#ffc676':'#99fff7');shake=combo?4:1
 whoosh.currentTime=0;play(whoosh)
}
function anchor(){return P.find(p=>p.star&&p.i>0&&p.y>lastY&&p.y-lastY<290&&abs((p.x+P[p.i-1].x)/2-x)<220&&abs(p.y+50-y)<202)}
function input(k,on){
 if(on&&keys[k])return
 if(!on&&(k==='r'||k==='l')&&charge){aim=direction();aimTime=t}
 keys[k]=on
 if(on&&(k==='r'||k==='l')){aim=direction();aimTime=t}
 if(!on&&k==='j'&&state==='release'){if(age<.55){state='play';say('按住跳跃，等围巾发光再松手');return}state='fall';fallT=0;u=0;keys={};return}
 if(state!=='play')return
 if(k==='j'){
 if(on){if(land===summit){state='release';age=0;return}
 if(land||grace){charge=.01;u=0;aim=direction();aimTime=t}else if(v<0)buf=.18}
 else if(charge&&(land||grace))launch(jumpSpeed())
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
 if(!main.hidden){if(state!=='paused')t+=dt;return}t+=dt
 let dir=(+!!keys.r)-(+!!keys.l)
 if(dir)face=dir
 if(state==='fall'){
 for(let i=0;i<7;i++)loadScene(i)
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
 if(charge&&land)u=0
 else if(land)u+=((age<.075?0:dir*277)-u)*Math.min(1,dt*22)
 else if(rope<=0){
   flight+=dt
   if(dir&&(flight>.12||dir*u<0))steered=true
   if(steered||flight>coast||!coast)u+=(dir*(354+Math.min(50,combo*8))-u)*Math.min(1,dt*14)
 }
 x=clamp(x+(u+(!land&&chapter===3?sin(t*2)*54:0))*dt,14,946)
 if(land)lastY=land.y
 if(land&&(abs(x-pos(land))>land.w/2+8||land.until>t&&land.until-t<1.55)){land=null;grace=.1}
 if(!land){
 let prev=y;v-=1350*dt;y+=v*dt
 if(!grace)charge=0
 if(v<0)for(let p of P){
 if(p.y>prev||p.y<y||abs(x-pos(p))>p.w/2+8||p.until>t)continue
 let impact=-v;if(p.y<=lastY)combo=0;land=p;y=p.y;age=u=v=coast=0;burst(x,y,'#fff5c3',8)
 if(p.fade)p.until=t+2.55
 chapter=p.ch
 if(p.i>peak){
 peak=p.i
 if(p!==summit){
 const cp=Math.floor(peak/12)*12
 if(!hard&&cp>check){check=cp;save()}
 if(p.cp)say([memories[chapter][0],fragments[chapter][0],sections[chapter][2],memories[chapter][1],fragments[chapter][1],sections[chapter][5]][p.zone])
 }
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
 if(!mom&&charge){c.scale(1+power()*.15,1-power()*.27);c.transform(1,0,-.21*abs(diagonal()),1,0,0)}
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
 if(charge||combo)glow(-29,-20,31,'#ff655977')
 let pts=[]
 for(let i=0;i<38;i++){
 let h=i/37
 let a=[-4-i*1.55,-19+sin(h*6-t*5)*7*h-6*h+clamp((v||0)*.028,-25,19)*h]
 if(i)line([pts[i-1],a],i>29?'#ff6656':'#df0b3a',8-4*h)
 pts.push(a)
 }
 line(pts.map(([a,b])=>[a,b-1.35]),'#ff938780',1.1)
 line([[-10,-20],[0,-18],[10,-20]],'#fd3141',6)
 dot(-9,-20,3.7,'#bc1736')
 }
 c.restore()
}
function isle(X,Y,w,p={}){
 let hue=p.spring?'#ffda70':p.fade?'#f8f2ff':p.move?'#7ebaff':'#8affdf'
 c.save()
 if(p.until>t)c.globalAlpha=p.until-t<1.55?.15:.55+.35*sin(32*t)
 const tile=[0,0,1,2,3,3,3][p.ch||0]
 if(rock.naturalWidth){
   const sx=rock.width/2,sh=rock.height/2,dh=w*.55
   c.drawImage(rock,(tile%2)*sx,tile>1?sh:0,sx,sh,X-w*.52,Y-dh*(tile>1?.255:.345),w*1.04,dh)
 }else{dot(X,Y+9,w/2,'#13364d',12)}
 if(p.move){
   let reach=48,dy=Y+9
   for(let k of [-1,1]){
    let end=p.x+k*(w*.5+reach)
    line([[X+k*w/2,dy],[end,dy]],'#9edaff75',1.5)
    dot(end,dy,2.5,'#a2eaff')
   }
 }
 if(p.cp){
   let a=X-w*.38,b=Y-28
   line([[a,Y],[a,b-14]],'#8c6b46',4)
   glow(a,b,50,'#ffbf3fb0')
   dot(a,b,7,'#ffdb81',11);dot(a,b,3,'#fffcdc',8)
   for(let i of [-1,1])line([[a+i*9,b-7],[a,b-14],[a-i*9,b-7]],'#57322a',3)
 }
 if(p.ch===1)for(let j=0;j<3;j++){
   let a=X-w*.35+j*10,b=Y-14-j%2*10
   line([[a,Y],[a,b]],'#839439',2)
   for(let k=0;k<8;k++)dot(a+Math.cos(k*.785)*4,b+sin(k*.785)*4,2.4,'#ffcc3b')
   dot(a,b,3.5,'#7c341f')
 }
 line([[X-w/2,Y],[X+w/2,Y]],hue,2)
 for(let j=0;j<w/6;j++){
 let a=X-w/2+j*6,b=sin(j*143)*4
 line([[a,Y],[a+sin(t+j)*3,Y-5+b]],hue+'8c',1)
 if(j%4===0){glow(a,Y-5+b,13,hue+'aa');dot(a,Y-5+b,1.8,hue)}
 }
 if(p.cp){glow(X,Y-5,60,'#ffdc7890');line([[X-13,Y-2],[X,Y-9],[X+13,Y-2]],'#fff6b7',2)}
 if(p.spring)label('✿',X,Y-9,31,hue)
 if(p.fade){
   label('◇',X,Y+22,16)
   if(p.until>t+1.55)line([[X-w*.5,Y],[X-w*.5+w*(p.until-t-1.55),Y]],'#ffac79',4)
 }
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
 loadScene(ch)
 if(scenes[ch].naturalWidth)loadScene(ch+1)
 let a=scenes[ch].naturalWidth?scenes[ch]:scenes.slice(0,ch+1).reverse().find(z=>z.naturalWidth)||scenes[0]
 if(a.naturalWidth){
 let z=Math.max(W/a.width,H/a.height)*1.13
 c.drawImage(a,(W-a.width*z)/2+W*.018*sin(t*.18),(H-a.height*z)/2+H*.046*sin((cam||0)/800),a.width*z,a.height*z)
 }
 c.fillStyle=cover?'#00213b17':['#00132d44','#12203e5c','#36194477','#0a133b55','#20344962','#1309328c','#21163355'][ch]
 c.fillRect(0,0,W,H)
 let shade=c.createRadialGradient(W*.5,H*.43,H*.2,W*.5,H*.43,Math.max(H,W)*.7)
 shade.addColorStop(0,'#00001100');shade.addColorStop(1,'#01081be0')
 c.fillStyle=shade;c.fillRect(0,0,W,H)
 c.setTransform(S,0,0,S,0,offset*S)
 // Light shafts pass behind the playable silhouettes.
 c.save();c.globalCompositeOperation='screen'
 for(let i=0;i<5;i++){
  let a=620+i*85+sin(t*.24+i)*55
  let g=c.createLinearGradient(a,-offset,a-430,600+offset)
  g.addColorStop(0,ch===1?'#ffe29123':'#8edfff18');g.addColorStop(1,'#ffeaff00')
  c.fillStyle=g;c.beginPath();c.moveTo(a,-offset);c.lineTo(a+7+i*4,-offset);c.lineTo(a-380,620+offset);c.lineTo(a-530,620+offset);c.fill()
 }
 c.restore()
 if(ch===3&&sin(t*1.17)>.996){c.fillStyle='#deecff39';c.fillRect(0,-offset,960,600+2*offset)}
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
 // Near leaves, star fragments and lanterns move faster than the horizon.
 for(let i=0;i<23;i++){
  let a=i%2?955-(i*53%77):i*31%72,b=((i*163+(cover?0:cam)*.68)%1000+1000)%1000-210
  c.save();c.translate(a,b);c.rotate(i+sin(t*.75+i)*.2)
  if(ch<=2) {
   line([[-54,0],[36,0]],'#081b2ba8',3)
   for(let j=-2;j<3;j++){c.rotate(.16);dot(j*17,9*(j%2?1:-1),7,'#031c29ab',18)}
  }else if(ch>=4){
   glow(0,0,21,'#a998ff66')
   line([[-10,0],[10,0]],'#ffe8b7ae',1.5);line([[0,-6],[0,6]],'#fff4bfae',1)
  }
  c.restore()
 }
 if(cover||ending){
 isle(717,451,363);hero(720,448,2.35,-1,ending)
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
 if(!land&&tail.length>1){
  for(let i=1;i<tail.length;i++){
   let [a,b]=tail[i-1],[d,e]=tail[i]
   c.globalAlpha=(1-i/17)*.6
   line([[a,sy(b)-20],[d,sy(e)-20]],combo?'#ff8749':'#92fff7',12-i*.6)
  }
  c.globalAlpha=1
 }
 if(!land)tail.forEach(([a,b],i)=>dot(a,sy(b)-19,(17-i)*.48,combo?'#ff946655':'#98fffe40'))
 if(ch===6){
 let mx=state==='release'?x+32:x-42*face
 let lift=state==='release'?Math.min(1,age/.55)*64:0
 if(lift>=64)glow(mx,sy(y)-lift,120,'#ffdd80df')
 line([[x,sy(y)-18],[mx,sy(y)-30-lift]],'#ff4856',3)
 hero(mx,sy(y)-3-lift,1.5,-face,true)
 }
 if(charge){
 let q=power()
 let vx=sideways(),vy=jumpSpeed()
 for(let j=1;j<=13;j++){
   let h=j*.052,wind=chapter===3?27*(Math.cos(2*t)-Math.cos(2*t+2*h)):0
   let a=x+vx*h+wind,b=sy(y+h*(vy-675*h))
   if(a<12||a>948)break
   c.globalAlpha=1-j*.044
   glow(a,b,10,'#ffd486ad');dot(a,b,3-j*.1,'#fff6bd')
 }
 c.globalAlpha=1
 if(q===1)glow(x,sy(y)-17,72,'#ffe59588')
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
 const current=land||P.findLast(p=>p.y<=lastY)||P[0]
 let idx=current.i
 line([[20,topY-25],[940,topY-25]],'#061425b3',4)
 if(idx)line([[20,topY-25],[20+920*idx/504,topY-25]],'#ffe4a7',3)
 for(let i=0;i<=7;i++)dot(20+920*i/7,topY-25,3.4,i*span<=idx?'#ffda88':'#a8cdd6')
 label(idx+' / 504',480,topY,15,'#fff7de')
 label('0'+(chapter+1)+'   /   '+titles[chapter]+' · '+sections[chapter][current.zone],28,topY,19,'#fff6dd','left')
 label(Math.max(0,Math.floor(y/10))+' m   ·   '+clock(spent)+'   ·   ↻ '+falls,28,topY+26,14,'#cafff4','left')
 if(combo)label(combo+' × 连跳',480,topY+29,21,'#ffdc81')
 if(timer>0&&land!==summit){dot(480,topY+68,275,'#01152688',23);label(story,480,topY+74,19)}
 let tip=land===summit?(state==='release'?(age<.55?'继续按住，托起妈妈…':'松开围巾，送妈妈回家'):'按住跳跃，托起妈妈'):tips[chapter]
 if(land?.cp&&land!==summit&&land.i&&age<3)tip=hard?'挑战模式 · 无存档':'灯塔已点亮 · 进度已保存'
 else if(land&&P[land.i+1]?.star)tip='跳向金星 · 在空中按 X 牵引'
 else if(land?.fade)tip='浮岛即将消散，快起跳！'
 else if(land&&P[land.i+1]?.spring)tip='金色花台会自动弹起'
 if(chapter===3)tip+=sin(t*2)>0?'   →':'   ←'
 const touch=matchMedia('(pointer:coarse)').matches
 if(touch)tip=tip.replaceAll('空格','「跃」').replace('X','「牵」')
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


