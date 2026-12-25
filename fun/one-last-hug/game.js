'use strict'
const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d')
const main=$('main'),go=$('#go'),mode=$('#mode'),home=$('#home'),pause=$('#pause'),pad=$('#pad')
const img=name=>{let a=new Image();a.src=name;return a}
const backgrounds=['178','b59','94e4','8b64','b05','cfba','c52']
const scenes=backgrounds.map(()=>new Image())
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
const tips=['方向 + 空格蓄力 · 松开空格斜跳','花盘随风摆动 · 金色花心能弹射','沿瓦片走上屋脊 · 屋脊起跳更高','看准转向 · 齿轮转动时会带动你','按 X 暂停升降台 · 趁机登顶','按 X 翻开记忆 · 让书页显形','在空中按 X · 牵手再跳一次']
const span=288, sections=[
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
// Each score describes a twelve-step contour. A turn reverses the horizontal run.
// The four passes through each area use different combinations of these contours.
const scores=[
 '>>>><<<>>><<','>><<>>><<<>>','><><<<>>><>>','>>>>>><<<<<<',
 '>><>>><<><<<','>><<<>>>>><<','><><><>>><<<','>>><<<>>>>><',
 '>>>><<><<><<','><<><>>>><<<','>><><<<><>>>','>>><><<<>><<']
const motifs=[
 ['.....b...b..','..b...bb....','...b.b..b.b.','..b..b..bb..'],
 ['..f....f..f.','.ff...f..f..','...f.f.f.f..','..ff..ff.ff.'],
 ['...k....k...','..k..k....k.','....kk...k..','..k.k..kk.k.'],
 ['..g..g.g.g..','.gg...gg..g.','..ggg...ggg.','.gg.ggg.ggg.'],
 ['...l...l.l..','..ll..ll..l.','.l.l.ll.ll..','..lll.l.lll.'],
 ['...p...p..p.','..pp..p..pp.','.p..pp.pp.p.','.ppp.pp.ppp.'],
 ['...s...s.s..','..ss..s..ss.','.s..ss.ss.s.','.sss.ss.sss.']]
const P=[],world=1960,total=span*7,interval=24
let seed=1221
function random(){seed=seed*16807%2147483647;return seed/2147483647}
let side=1
for(let i=0;i<=total;i++){
 const prev=P.at(-1),ch=Math.min(6,Math.floor(i/span)),n=i%12,zone=i===total?5:Math.floor(i%span/48)
 const pass=Math.floor(i/12)%4,cp=i%interval===0
 const pattern=(zone*5+pass*3+ch*7)%scores.length
 let kind=cp?'.':motifs[ch][(pass+zone+ch)%4][n]
 const star=kind==='k',spring=kind==='f',gear=kind==='g',lift=kind==='l',page=kind==='p'
 const high=prev?.kind==='b'||prev?.spring
 let w=cp?236:Math.floor(177-ch*7+random()*52-zone*5)
 if(gear)w=128
 if(page)w=125
 if(ch===2)w+=40
 const traverse=pattern===3||pattern===7,steep=pattern===2||pattern===6
 let gap=star||kind==='s'?345+random()*63:traverse?246+random()*33:steep?120+random()*40:176+random()*52
 let rise=star||kind==='s'?263:high?242+random()*19:traverse?85+random()*23:steep?146+random()*17:108+random()*39
 if(ch===2&&!star)rise=Math.min(135,rise)
 if(ch===3||ch===4)rise=Math.min(rise,128)
 if(gear||prev?.gear||lift||prev?.lift)gap=Math.min(gap,197)
 if(ch===1)gap=Math.min(gap,224)
 const sign=scores[pattern][n]==='>'?1:-1
 if(prev&&(prev.x+sign*side*gap<146||prev.x+sign*side*gap>world-146))side*=-1
 let x=i?Math.round(prev.x+sign*side*gap):280
 if(i===1){x=547;w=202}
 const p={x,i,ch,y:i?Math.round(prev.y+rise):0,w,cp,zone,kind,gear,lift,page,star,spring,
    omega:(i%2?1:-1)*(.54+zone*.055),radius:99+i%4*6}
 P.push(p)
}
// Search only the stretch near the camera or the player's feet.
function atHeight(z){
 let lo=0,hi=total
 while(lo<hi){let m=(lo+hi+1)>>1;if(P[m].y>z)hi=m-1;else lo=m}
 return lo
}
// Optional detours. A bird waits on the opposite side of the next jump.
const detours=[]
for(let base=0;base<total;base+=interval){
 let best=null
 for(let k=3;k<=16;k++){
  let p=P[base+k],n=P[p.i+1]
  if(p.spring||p.gear||p.lift||p.page||p.kind==='b')continue
  let bx=p.x+Math.sign(p.x-n.x)*(236+((base+k)*23%47))
  if(bx<96||bx>world-96)continue
  for(let skip=4;skip<=7&&k+skip<interval;skip++){
   const end=P[p.i+skip]
   if(end.spring||end.lift||end.page||end.gear)continue
   let cost=Math.abs(end.x-bx)+((base+k*29)%80)
   if(!best||cost<best.cost)best={from:p,to:end,x:bx,y:p.y+143,cost}
  }
 }
 if(best){detours.push(best);best.from.bird=best}
}

let ride=null
function glide(dt){
 ride.time+=dt
 const a=ride,b=a.to,h=Math.min(1,a.time/a.duration),ease=h*h*(3-2*h)
 x=a.startX+(pos(b)-a.startX)*ease+Math.sin(h*6.28)*36
 y=a.startY+(surface(b,x)-a.startY)*ease+Math.sin(h*Math.PI)*90
 cameraX+=(clamp(x-480,0,world-960)-cameraX)*(1-Math.exp(-7*dt))
 cam+=(y-cam)*(1-Math.exp(-8*dt))
 tail.unshift([x,y]);tail.length=Math.min(17,tail.length)
 if(h===1){ride=null;y+=1;v=-110;u=0;keys.j=false;burst(x,y,'#fff1af',24)}
}
let cameraX=0,origin=0,extra=false,freeze=0,liftTime=0,openTime=0
const pos=(p,time=t)=>p.x+(p.ch===1&&!p.cp?Math.sin(time*1.85+p.i)*23:0)
function altitude(p){
 if(p.lift)return p.y+Math.sin(liftTime*2.4+p.i)*28
 if(p===land&&p.kind==='b')return p.y-power()*16
 return p.y
}
function surface(p,a){
 const dx=Math.min(p.w/2,Math.abs(a-pos(p)))
 if(p.gear)return p.y+Math.sqrt(p.radius**2-dx**2)-p.radius
 if(p.ch===2)return p.y-dx*.185
 if(p.ch===1)return p.y-13*(dx*2/p.w)**2
 return altitude(p)
}
const wind=()=>chapter===3?Math.sin(t*2)*32:0
const available=p=>!p.page||openTime>0||p===land
function mechanicHint(p){
 const next=P[p.i+1]
 if(!next)return ''
 if(p.kind==='b')return '金叶枝 · 按满空格，借枝条反弹'
 if(next.spring)return '向日葵会自动弹射 · 看好下一跳方向'
 if(next.star)return '跳向风筝 · 在空中按 X 牵引'
 if(next.gear||p.gear)return '齿轮会带你转动 · 按住空格稳住脚步'
 if(next.lift||p.lift)return freeze>0?'升降台暂停中 · 抓紧起跳':'按 X 暂停升降台 2 秒'
 if(next.page)return openTime>0?'书页已展开 · 落在发光的字迹上':'按 X 展开虚线处的书页'
 if(next.kind==='s')return '跳到最高处时按 X · 和妈妈一起再跳一次'
 return ''
}
const summit=P.at(-1),abs=Math.abs,sin=Math.sin,clamp=(a,b,d)=>Math.min(d,Math.max(b,a))
let aim=0,aimTime=0,coast=0,flight=0,steered=false
let finger=null
const direction=()=>finger?finger.dir:Number(!!keys.r)-Number(!!keys.l)
const touchMode=()=>matchMedia('(any-pointer:coarse)').matches
function touchTip(tip){
 if(tip===tips[0])return '左半屏向左，右半屏向右 · 长按松手跳更高'
 return tip.replace('按满空格','按住屏幕蓄满力').replace('空格','屏幕').replace('按住跳跃','按住屏幕').replace('X','「灵」')
}
// A short tap has a stable minimum. Full charge preserves the original reach.
const power=()=>finger?.jump?clamp((charge-.04)/.58,0,1):Math.min(1,charge/.39)
function jumpSpeed(){
 const max=land?.kind==='b'?917:755
 if(!finger&&land&&land.kind!=='b'&&age<.19&&land.i)return 748
 const min=finger?.jump?515:556
 return min+(max-min)*power()
}
const diagonal=()=>direction()||(t-aimTime<.095?aim:0)
const sideways=()=>diagonal()*(finger?.jump?198+power()*140:239+power()*99)
let state='title',hard=false,t=0,age=0,cam=0,x,y,v,u,land,face=1,charge=0,combo=0,peak=0,check=0,chapter=0,spent=0,falls=0,fallT=0,buf=0,hook=null,dive=false,grace=0,story='',timer=0,shake=0,rope=0,lastY=0,keys={},dust=[],tail=[],best=0

function save(){if(!hard)try{localStorage.hugSave=JSON.stringify([check,spent,falls,best,3])}catch{}}
function read(){try{let [index,time,count,record,version]=JSON.parse(localStorage.hugSave)
 if(!version)index=Math.floor(index/7)*span
 if(version===2)index*=4
 if(!P[index]?.cp||P[index]===summit)throw Error()
 return [index,time,count,record]}catch{return [0,0,0,0]}}
function panel(title,body,label){
 finger=null;main.hidden=false;pad.hidden=pause.hidden=true
 $('h1').textContent=title;$('p').textContent=body;go.textContent=label
 mode.hidden=state!=='title';home.hidden=state==='title';keys={};charge=0
}
function title(){
 state='title';let n=read()[0]
 panel('再抱我一次','妈妈说，跳得够高，就能再见到她。\n'+(hard?'失足会一路坠落 · 不存档':n?'上次抵达　'+titles[P[n].ch]+' · '+sections[P[n].ch][P[n].zone]:'七章　·　四十二段旅途　·　2,016 段攀登'),n&&!hard?'继续旅程':'进入梦境')
 mode.textContent=hard?'模式 · 挑战':'模式 · 普通'
}
function resume(){state='play';main.hidden=true;pause.hidden=pad.hidden=false;play(music)}
function say(s){story=s;timer=4.2}
function spawn(){
 if(finger){finger=null;keys.j=false}
 land=P[check];x=land.x;y=cam=land.y;origin=peak=check;cameraX=clamp(x-480,0,world-960);freeze=openTime=0;extra=true;ride=null;chapter=land.ch
 aim=coast=flight=u=v=combo=charge=grace=buf=age=rope=0;dive=false;hook=null;tail=[];dust=[]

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
 panel('梦境暂停',touchMode()?'按左半屏向左跳，右半屏向右跳。松手起跳。\n按得越久跳得越高，空中按左右侧微调。\n「灵」章节能力　·　↓ 俯冲\n'+touchTip(tips[chapter]):'A / D 或 ← → 移动　·　方向 + 空格蓄力斜跳\nX 章节能力　·　↓ 俯冲　·　R '+(hard?'回到起点':'回到灯塔')+'\n'+tips[chapter]+'\n'+story,'继续攀登')
}}
home.onclick=title;go.onclick=begin;mode.onclick=()=>{hard=!hard;title()};pause.onclick=toggle
function burst(a,b,col,n=18){for(let i=0;i<n;i++)dust.push({x:a,y:b,u:Math.random()*330-165,v:Math.random()*260-65,life:.25+Math.random()*.5,col})}
function launch(speed){
 if(land){origin=land.i;extra=land.ch===6}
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
function anchor(){const p=P[origin+1];return p?.star&&abs((p.x+P[origin].x)/2-x)<235&&abs(p.y+50-y)<206?p:null}
function input(k,on){
 if(on&&keys[k])return
 if(!on&&(k==='r'||k==='l')&&charge){aim=direction();aimTime=t}
 keys[k]=on
 if(on&&(k==='r'||k==='l')){aim=direction();aimTime=t}
 if(!on&&k==='j'&&state==='release'){if(age<.55){state='play';say('按住跳跃，等围巾发光再松手');return}state='fall';fallT=0;x-=cameraX;cameraX=0;u=0;keys={};return}
 if(state!=='play'||ride)return
 if(k==='j'){
 if(on){if(land===summit){state='release';age=0;return}
 if(land||grace){charge=.01;u=0;aim=direction();aimTime=t}else if(v<0)buf=.18}
 else if(charge&&(land||grace))launch(jumpSpeed())
 }
 if(on&&k==='d'&&!land){v=-940;dive=true}
 if(on&&k==='x'&&chapter===4){freeze=2;burst(x,y,'#9beeff')}
 if(on&&k==='x'&&chapter===5){openTime=2.8;burst(x,y,'#d4baff')}
 if(on&&k==='x'&&!land&&chapter===6&&extra){extra=false;launch(678);burst(x,y,'#ffb75e')}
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
// Lock the jump direction at first contact, even if the finger drifts.
canvas.onpointerdown=e=>{
 if(e.pointerType==='mouse'||finger||ride||keys.j||!['play','fall'].includes(state))return
 e.preventDefault()
 canvas.setPointerCapture(e.pointerId)
 const dir=e.clientX<innerWidth/2?-1:1
 const jump=state==='play'&&!!(land||grace)
 finger={id:e.pointerId,dir,jump,start:e.timeStamp}
 face=dir
 if(jump)input('j',true)
}
function finishTouch(e,cancel=false){
 if(!finger||e&&finger.id!==e.pointerId)return
 if(finger.jump){
  if(cancel){
   keys.j=false;charge=0
   if(state==='release')state='play'
  }else{
   // Use elapsed touch time even when rendering slows down.
   if(charge)charge=Math.max(.01,(e.timeStamp-finger.start)/1000)
   input('j',false)
  }
 }
 finger=null
}
canvas.onpointerup=e=>finishTouch(e)
canvas.onpointercancel=canvas.onlostpointercapture=e=>finishTouch(e,true)
canvas.oncontextmenu=e=>e.preventDefault()
for(let b of pad.querySelectorAll('button')){
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);input(b.dataset.k,true)}
 b.onlostpointercapture=()=>input(b.dataset.k,false)
}
onblur=()=>{finishTouch(null,true);if(state==='play')toggle();keys={}}
function step(dt){
 if(!main.hidden){if(state!=='paused')t+=dt;return}t+=dt
 let dir=direction()
 if(dir)face=dir
 if(state==='fall'){
 for(let i=0;i<7;i++)loadScene(i)
 fallT+=dt;cameraX=0;y=cam=summit.y*(1-clamp((fallT-1)/15,0,1));x=clamp(x+dir*300*dt,25,935)
 chapter=P[atHeight(y)].ch
 if(fallT>20){
 state='end';if(!hard)try{localStorage.removeItem('hugSave')}catch{}
 panel('天亮了','妈妈拉开了久未打开的窗帘。\n她把围巾绕了两圈，最后一圈，留给了小熊。\n\n'+clock(spent)+'　·　重试 '+falls+' 次　·　最高 '+best+' 连跳','回到标题');home.hidden=true
 }return
 }
 age+=dt;if(state==='release')return
 spent+=dt;timer-=dt;rope-=dt;shake*=.92;buf=Math.max(0,buf-dt);grace=Math.max(0,grace-dt)
 if(charge)charge+=dt
 freeze-=dt;openTime-=dt
 if(freeze<=0)liftTime+=dt
 if(ride){glide(dt);return}
 if(land){
   x+=pos(land)-pos(land,t-dt)
   if(land.gear&&!charge)x+=land.omega*land.radius*dt
 }
 if(charge&&land)u=0
 else if(land)u+=((age<.075?0:dir*277)-u)*Math.min(1,dt*22)
 else if(rope<=0){
   flight+=dt
   if(dir&&(flight>.12||dir*u<0))steered=true
   if(steered||flight>coast||!coast)u+=(dir*(354+Math.min(50,combo*8))-u)*Math.min(1,dt*(finger?7:14))
 }
 x=clamp(x+(u+(!land?wind():0))*dt,14,world-14)
 if(land){y=lastY=surface(land,x);origin=land.i}
 if(land&&(abs(x-pos(land))>land.w/2+8)){land=null;grace=.1}
 if(!land){
 let prev=y;v-=1350*dt;y+=v*dt
 if(!grace)charge=0
 let bird=P[origin].bird
 if(bird&&abs(x-bird.x)<40&&abs(y-bird.y)<44&&v<0&&!dive){
  ride={...bird,startX:x,startY:y,time:0,duration:1.15+abs(bird.to.x-x)/820}
  u=v=buf=0;dust=[];burst(x,y,'#fff2a9',24);say('白鸟带你越过了这段路。');return
 }
 if(v<0)for(let i=atHeight(prev+55);i>=0&&P[i].y>=y-55;i--){
 const p=P[i],h=surface(p,x)
 if(h>prev+1.2||h<y||abs(x-pos(p))>p.w/2+5||!available(p))continue
 let impact=-v;if(p.y<=lastY)combo=0;land=p;origin=p.i;y=h;age=u=v=coast=0;burst(x,y,'#fff5c3',8)
 if(p.page)openTime=Math.max(openTime,1.5)
 chapter=p.ch
 if(p.i>peak){
 peak=p.i
 if(p!==summit){
 const cp=Math.floor(peak/interval)*interval
 if(!hard&&cp>check){check=cp;save()}
 if(p.i%48===0)say([memories[chapter][0],fragments[chapter][0],sections[chapter][2],memories[chapter][1],fragments[chapter][1],sections[chapter][5]][p.zone])
 }
 if(p===summit)say('“再抱我一次，好吗？”')
 }
 if(finger&&!finger.jump&&!p.spring)finger=null
 if(p.spring||buf&&p!==summit)launch(p.spring?930:dive?Math.min(960,impact*.84):748)
 else {combo=age===0&&p.y>lastY?combo:0;dive=false}
 break
 }
 if(y<(hard?-300:P[check].y-265)||(!hard&&land&&land.i<check)){falls++;spawn()}
 }else if(age>.19)combo=0
 cameraX+=(clamp(x-480+clamp(u*.18,-60,60),0,world-960)-cameraX)*(1-Math.exp(-6*dt))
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
// Terrain occupies world coordinates. Use the same surface function for feet, rims and lights.
const art={},sets=[['trunk','branch'],['sun'],['house'],['gear'],['hospital'],['shelf'],['bridge']]
function prepare(ch){
 for(let key of sets[ch]||[])if(!art[key])art[key]=img(key+'.webp')
}
prepare(0)
function sprite(key,left,top,w,h){
 const a=art[key]
 if(a?.naturalWidth){c.drawImage(a,left,top,w,h);return true}
 return false
}
function terrainBack(ch,sy){
 prepare(ch)
 if(scenes[ch].naturalWidth&&P[origin].zone>=4)prepare(ch+1)
 const bottom=630+offset
 if(ch===0){
  for(let i=0;i<5;i++){
   let x=44+468*i
   if(x<cameraX-150||x>cameraX+1110)continue
   let start=sy(0)%800-1600
   for(let y=start;y<bottom;y+=400){
    c.save();c.globalAlpha=i===0||i===4?.98:.78
    c.translate(x,y)
    if(Math.round((y-start)/400)%2){c.translate(0,400);c.scale(1,-1)}
    sprite('trunk',-98,0,196,401);c.restore()
   }
  }
 }
 if(ch===3){
  const shift=sy(0)%520
  for(let a=100;a<world;a+=457){
   line([[a,-offset],[a,bottom]],'#171829a3',15)
   line([[a-6,-offset],[a-6,bottom]],'#a7784955',2)
   for(let b=shift-540;b<bottom+130;b+=520){
    c.save();c.globalAlpha=.46;c.translate(a,b);c.rotate(t*.17)
    sprite('gear',-170,-170,340,340);c.restore()
   }
  }
 }
 if(ch===5){
   c.save();c.globalAlpha=.49
   for(let a=18;a<world;a+=605)for(let b=sy(0)%372-760;b<bottom;b+=372)sprite('shelf',a,b,172,373)
   c.restore()
 }
}
function birdAt(a,b){
 c.save();c.translate(a,b+sin(t*5)*5)
 glow(0,0,48,'#ffe99ac9')
 const wing=sin(t*11)*11
 for(let j of [-1,1]){
   c.save();c.scale(j,1);c.fillStyle='#ffffef'
   c.beginPath();c.moveTo(0,3);c.quadraticCurveTo(6,-12,28,wing-9);c.quadraticCurveTo(19,wing+1,4,6);c.fill()
   c.restore()
 }
 dot(0,1,4,'#ffe3a7',8);dot(2,-6,4,'#fffcee')
 for(let j=0;j<5;j++)dot(sin(t+j)*6,14+j*5,2-j*.3,'#ffefa2')
 c.restore()
}
function kite(a,b,p,sy){
 const prev=P[p.i-1]
 line([[prev.x,sy(prev.y)],[a,b]],'#ffebcc66',1)
 c.save();c.translate(a,b);c.rotate(.23*sin(t*3));glow(0,0,43,'#ffcc58ae')
 for(let j of [-1,1]){
  c.fillStyle=j===1?'#ff5141':'#ffca6c'
  c.beginPath();c.moveTo(0,-20);c.lineTo(j*16,-5);c.lineTo(0,23);c.fill()
 }
 line([[0,21],[sin(t)*6,31],[sin(t+2)*10,46]],'#ff6741',2)
 c.restore()
}
function facade(key,X,Y,w,top,ratio){
 // Continue the brickwork down behind the closer roofs, without repeating the roof.
 let h=w*ratio,artwork=art[key],bottom=670+offset
 if(!sprite(key,X-w/2,Y,w,h)){
  c.fillStyle='#13243e';c.fillRect(X-w*.42,Y,w*.84,bottom-Y);return
 }
 const sh=artwork.height*(1-top)
 for(let y=Y+h-1;y<bottom;y+=h*(1-top)-1)
  c.drawImage(artwork,0,artwork.height*top,artwork.width,sh,X-w/2,y,w,h*(1-top))
 const shade=c.createLinearGradient(0,Y,0,Y+270)
 shade.addColorStop(0,'#07132900');shade.addColorStop(1,'#07132aab')
 if(key!=='bridge'){c.fillStyle=shade;c.fillRect(X-w*.395,Y+h*top,w*.79,Math.max(0,bottom-Y-h*top))}
}
function terrain(p,sy){
 const X=pos(p),Y=sy(altitude(p)),w=p.w,L=X-w/2,R=X+w/2
 const lit=p.kind==='b'||p.spring, rim=lit?'#ffe176':p.gear?'#ffd38c':p.page?'#f6bcff':p.lift?'#8afffc':'#bdfff2'
 c.save();prepare(p.ch)
 if(p.ch===0){
   // Anchor the bough to the nearest old tree outside the landing interval.
   const left=44+468*Math.floor((L-44)/468),right=44+468*Math.ceil((R-44)/468)
   const root=left<0?right:right>world-30?left:X-left<right-X?left:right
   const side=root<X?1:-1,len=abs(X-root)+w*.5
   const h=Math.min(114,len*.28)
   c.save();c.translate(root,sy(p.y));c.scale(side,1)
   const bend=land===p&&p.kind==='b'?16*power():0
   c.transform(1,bend/abs(X-root),0,1,0,0)
   if(!sprite('branch',-32,-h*.405,len+57,h))line([[0,0],[len,0]],'#3f5341',18)
   c.restore()
   if(lit){
    glow(X,Y-10,66,'#ffba3699')
    for(let a=L+9;a<R;a+=18){c.save();c.translate(a,Y-6);c.rotate(.6*sin(a+t));dot(0,0,3.5,'#ffcb53',8);c.restore()}
   }
 }else if(p.ch===1){
   let dx=p.x-X
   c.beginPath();c.moveTo(X,Y+20);c.bezierCurveTo(X+dx*2,Y+160,p.x-40,Y+280,p.x,780+offset)
   c.strokeStyle='#21392c';c.lineWidth=15;c.stroke();c.strokeStyle='#637c35';c.lineWidth=5;c.stroke()

   sprite('sun',L-6,Y-12,w+12,w*.57)
   if(p.spring){glow(X,Y,57,'#ffd638ae');label('⇈',X,Y-7,27,'#fff7ab')}
 }else if(p.ch===2){
   facade('house',X,Y-2,w*1.04,.28,.49)
 }else if(p.ch===3){
   if(p.gear){
    const r=p.radius
    line([[X,Y+r],[X,-offset-55]],'#281b24aa',10)
    line([[X-4,Y+r],[X-4,-offset-55]],'#ffbc5555',2)
    c.save();c.translate(X,Y+r);c.rotate(p.omega*t)
    sprite('gear',-r-3,-r-3,2*r+6,2*r+6);c.restore()
    glow(X,Y+r,32,'#ffc05e88')
    label(p.omega>0?'↻':'↺',X,Y+r+8,25)
   }else{
    for(let a of [L+10,R-10]){
     line([[a,Y],[a,-offset-40]],'#281d23',5)
     for(let b=Y;b> -offset-40;b-=15)line([[a-2,b],[a+1,b-9]],'#bb9157',2)
     line([[a,Y],[a,Y+75],[X,Y+105]],'#51403b',7)
    }
    line([[L,Y+9],[R,Y+9]],'#3b2631',18)
    line([[L,Y+3],[R,Y+3]],'#c5924d',4)
    for(let a=L+8;a<R;a+=16)dot(a,Y+11,2,'#dea754')
    c.save();c.translate(X,Y+59);c.rotate(-t*.35);sprite('gear',-46,-46,92,92);c.restore()
   }
 }else if(p.ch===4){
   if(p.lift){
    for(let a of [L+8,R-8]){
     line([[a,-offset],[a,Y]],'#192846',4)
     line([[a+1,Y+35],[a+1,680+offset]],'#bdffff51',2)
    }
    c.fillStyle='#17283f';c.fillRect(L,Y,w,34)
    line([[L,Y+28],[R,Y+28]],'#8aa8c1',3)
    line([[L+14,Y+17],[X-19,Y+17],[X-9,Y+6],[X,Y+25],[X+7,Y+13],[R-14,Y+13]],freeze>0?'#ffd472':'#63ffde',2)
    label(freeze>0?'Ⅱ':'↕',X,Y-10,18)
   }else facade('hospital',X,Y-w*.049,w,.1,1.42)
 }else if(p.ch===5){
   if(!p.page)facade('shelf',X,Y-2,w,.12,1.28)
   else{
    if(!available(p)){c.globalAlpha=.55;c.setLineDash([6,5])}
    glow(X,Y,56,'#bd85ff80')
    for(let sign of [-1,1]){
     c.save();c.translate(X,Y);c.scale(sign,1)
     c.beginPath();c.moveTo(0,3);c.quadraticCurveTo(w*.17,-9,w*.5,0);c.lineTo(w*.48,14);c.lineTo(1,19);c.closePath()
     c.fillStyle=available(p)?'#ffecc0':'#9063df66';c.fill();c.strokeStyle='#ebb4ff';c.lineWidth=2;c.stroke()
     c.restore()
    }
    if(!available(p))label('X',X,Y-12,16)
   }
 }else{
   facade('bridge',X,Y-1,w,.33,1.5)
   if(p.kind==='s'){
    let prev=P[p.i-1]
    const ax=(p.x+prev.x)/2,ay=sy(prev.y+180)
    glow(ax,ay,38,'#ff948499');label('✦',ax,ay,23,'#ffd893')
   }
 }
 // Lit sections indicate the parts of the silhouette that can hold weight.
 const pts=[]
 for(let i=0;i<=16;i++){let a=L+w*i/16;pts.push([a,sy(surface(p,a))])}
 line(pts,rim+'55',3);line(pts,rim+'ca',1.2)
 for(let j of [0,16]){
  let [a,b]=pts[j];glow(a,b,16,rim+'b0');dot(a,b,2.5,'#fff5bb')
 }
 if(p.cp){
   let a=X-w*.31,b=sy(surface(p,a))
   line([[a,b],[a,b-41]],'#906c43',4)
   glow(a,b-29,54,'#ffc25099');dot(a,b-29,8,'#ffe491',11)
   line([[a-11,b-36],[a,b-44],[a+11,b-36]],'#6e4528',4)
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
 if(!cover&&scenes[ch].naturalWidth)loadScene(ch+1)
 let a=scenes[ch].naturalWidth?scenes[ch]:scenes.slice(0,ch+1).reverse().find(z=>z.naturalWidth)||scenes[0]
 if(a.naturalWidth){
 let z=Math.max(W/a.width,H/a.height)*1.13
 c.drawImage(a,(W-a.width*z)/2+W*.018*sin(t*.18),(H-a.height*z)/2+H*.046*sin((cam||0)/800),a.width*z,a.height*z)
 }
 c.fillStyle=cover?'#00213b17':['#00132d44','#12203e5c','#36194477','#0a133b55','#20344962','#1309328c','#21163355'][ch]
 c.fillRect(0,0,W,H)
 if(!cover&&!ending){
 const phases=['#04152a06','#ff92421f','#21125e35','#287b8d23','#721c5e27','#ffc06324']
 c.fillStyle=phases[P[origin].zone];c.fillRect(0,0,W,H)
 }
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
 if(ending){
    prepare(6);sprite('bridge',530,447,395,540)
   }else{
    sprite('trunk',885,-45,272,790)
    c.save();c.translate(1020,451);c.scale(-1,1)
    sprite('branch',0,-70,505,173);c.restore()
   }
   glow(721,437,115,'#ffed8e45')
   hero(720,448,2.35,-1,ending)
 return
 }
 let fall=state==='fall',base=fall?286:415,sy=b=>base+cam-b
 c.translate(shake*sin(t*98),shake*sin(t*147))
 if(ch===3)for(let i=0;i<80;i++){
 let a=i*113%960,b=(i*139+t*680)%700-50
 line([[a,b],[a-7,b+19]],'#bbedff55',1)
 }
 if(!fall){
 c.save();c.translate(-cameraX,0);terrainBack(ch,sy)
 for(let i=atHeight(cam+620+offset);i>=0&&P[i].y>=cam-350-offset;i--){
 const p=P[i]
 let b=sy(p.y)
 if(pos(p)<cameraX-330||pos(p)>cameraX+1290)continue
 terrain(p,sy)
 if(p.star){
 let ax=(p.x+P[p.i-1].x)/2,ay=b-50
 kite(ax,ay,p,sy)
 if(p.y>=y-140)label('X',ax,ay-25,15)
 if(rope>0&&hook===p)line([[x,sy(y)-20],[ax,ay]],'#ff4b4b',4)
 }
 }
 if(ride)birdAt(x,sy(y)-59)
 else for(let d of detours)if(abs(d.y-cam)<620+offset&&abs(d.x-cameraX-480)<535)birdAt(d.x,sy(d.y))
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
 if(peak<interval){
  let vx=sideways(),vy=jumpSpeed()
  for(let j=1;j<=13;j++){
    let h=j*.052,wind=chapter===3?16*(Math.cos(2*t)-Math.cos(2*t+2*h)):0
    let a=x+vx*h+wind,b=sy(y+h*(vy-675*h))
    if(a<12||a>world-12)break
    c.globalAlpha=1-j*.044
    glow(a,b,10,'#ffd486ad');dot(a,b,3-j*.1,'#fff6bd')
  }
  c.globalAlpha=1
 }
 if(q===1)glow(x,sy(y)-17,72,'#ffe59588')
 line([[x-25,sy(y)-64],[x+25,sy(y)-64]],'#122640',6)
 line([[x-25,sy(y)-64],[x-25+50*q,sy(y)-64]],q===1?'#ffcb76':'#89fff4',4)
 }
 }else{
 if(fallT<2)hero(x+45,255-fallT*220,1.5,-1,true)
 for(let i=0;i<30;i++){let b=(i*137-t*650)%700+600;line([[i*71%960,b],[i*71%960,b-67]],'#fff9dc50',1)}
 }
 hero(x,sy(y),1.1,face)
 if(!fall)c.restore()
 if(fall){
 label(fallT<6?'妈妈，这次换我送你回家。':fallT<12?'风里有雨水和向日葵的味道。':'谢谢你，陪我走了这么远。',480,410,24)
 return
 }
 let topY=35-offset
 const current=land||P[origin]
 let idx=current.i
 const next=P[idx+1]
 if(next&&!fall){
 const dx=pos(next)-cameraX
 if(dx<50||dx>910)label(dx<50?'◀':'▶',dx<50?34:926,210,25,'#ffd685')
 }
 line([[20,topY-25],[940,topY-25]],'#061425b3',4)
 if(idx)line([[20,topY-25],[20+920*idx/total,topY-25]],'#ffe4a7',3)
 for(let i=0;i<=7;i++)dot(20+920*i/7,topY-25,3.4,i*span<=idx?'#ffda88':'#a8cdd6')
 label(idx+' / '+total,480,topY,15,'#fff7de')
 label('0'+(chapter+1)+'   /   '+titles[chapter]+' · '+sections[chapter][current.zone],28,topY,19,'#fff6dd','left')
 label(Math.max(0,Math.floor(y/10))+' m   ·   '+clock(spent)+'   ·   ↻ '+falls,28,topY+26,14,'#cafff4','left')
 if(combo)label(combo+' × 连跳',480,topY+29,21,'#ffdc81')
 if(timer>0&&land!==summit){dot(480,topY+68,275,'#01152688',23);label(story,480,topY+74,19)}
 let tip=land===summit?(state==='release'?(age<.55?'继续按住，托起妈妈…':'松开围巾，送妈妈回家'):'按住跳跃，托起妈妈'):tips[chapter]
 if(land?.i===1)tip='沿发光边缘落脚 · 亮点之间都能站'
 else if(land?.cp&&land!==summit&&land.i&&age<1.7)tip=hard?'挑战模式 · 无存档':'灯塔已点亮 · 进度已保存'
 else if(land!==summit)tip=mechanicHint(current)||tip
 if(land?.bird)tip=(land.bird.x<x?'← ':'→ ')+'岔路 · 跳向白鸟，落下时靠近它搭乘'
 if(ride)tip='白鸟捷径 · 飞往第 '+ride.to.i+' 段'
 if(chapter===3)tip+=sin(t*2)>0?'   →':'   ←'
 const touch=touchMode()
 if(touch)tip=touchTip(tip)
 const compact=touch&&innerWidth<560
 const ty=touch?Math.min(550,590+offset-72*(H/innerHeight)/S):564+offset
 c.fillStyle='#02111ec9';c.beginPath();c.roundRect(compact?46:226,ty-(compact?37:25),compact?868:508,compact?56:39,20);c.fill()
 label(tip,480,ty,compact?31:touch?22:17)
}
title()
let last=performance.now(),acc=0
function frame(now){
 acc+=Math.min(.09,(now-last)/1000);last=now
 while(acc>=1/120){step(1/120);acc-=1/120}
 paint();requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
