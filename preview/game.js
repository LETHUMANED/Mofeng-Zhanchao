'use strict';
const $=s=>document.querySelector(s), canvas=$('canvas'), g=canvas.getContext('2d',{alpha:false});
const A={},pi=Math.PI,tau=pi*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
const pixel=v=>Math.round(v/2)*2;
const mobile=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
if(mobile){$('main').classList.add('mobile');$('#help').textContent='左侧拖动移动，按住斩连续攻击，长按蓄或守后松开施展绝技。点击地图可换景。穿过山门进入连廊，走到右端挑战妖王。'}
function tile(im,x,y,w,h,opacity=1){
 g.save();g.globalAlpha*=opacity;g.drawImage(A[im],Math.round(x),Math.round(y),Math.round(w),Math.round(h));g.restore()
}
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function text(t,x,y,s,c='#f9efcc',align='center'){
 g.save();g.textBaseline='middle';g.textAlign=align;g.font=s+'px jh,monospace';g.fillStyle='#171510';g.fillText(t,x+2,y+2);g.fillStyle=c;g.fillText(t,x,y);g.restore()
}
function shade(x,y,w,h,c){g.save();g.translate(x,y);g.scale(w,h);const grad=g.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,c);grad.addColorStop(1,'transparent');g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()}
function shadow(x,y,w,h,a=.36){g.save();g.translate(pixel(x),pixel(y));g.globalAlpha*=a;for(let i=-5;i<5;i++){let r=Math.sqrt(1-((i+.5)/5)**2)*w;rect(-r,h*i/5,r*2,Math.ceil(h/5),'#191917')}g.restore()}
let scene=0,player,enemies=[],shots=[],bits=[],ghosts=[],keys=new Set(),stick=null,side=1,clock=0,cam=0,stop=0,shake=0,veil=0,hint='',hintTime=0,mode=0,grade=1,quality=2,paused=false,demo=false,dtDemo=0,beat=-1,active=false,spar=true,holdTime=0,aim=null,restart=0;
const factor=()=>[.34,.64,1][quality],distance=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.22);
const depth=y=>clamp(.91+(y-300)*.00069,.86,1.26);
function note(msg,dur=1.28){hint=msg;hintTime=dur}
function actor(x,y,kind,hp){
 return {x,y,kind,hp,max:hp,face:kind<2?1:-1,motion:'idle',phase:0,dur:0,step:0,walk:0,flash:0,inv:0,wait:0,kx:0,ky:0,dead:0,odd:0,hold:false,v:0};
}
function go(n,from=0,reset=true){
 scene=n;shots=[];bits=[];ghosts=[];enemies=[];holdTime=0;active=false;restart=stop=shake=0;aim=null;hintTime=0;
 const hp=reset?100:Math.max(1,player.hp);
 player=actor(n===1?(from<0?1950:290):from<0?765:610,n===1?588:from<0?349:570,mode,100);
 player.face=from<0?-1:1;player.hp=hp;player.energy=100;
 cam=scene===1?clamp(player.x-768,0,768):0;
 if(n===0)enemies=[actor(1053,474,2,86),actor(1230,572,3,71),actor(1096,716,2,86)];
 if(n===2)enemies=[actor(1080,558,4,390)];
 enemies.forEach((e,i)=>{e.wait=.52+i*.38});
 if(from)veil=.36;
}
function change(){
 mode=1-mode;player.kind=mode;player.motion='idle';player.phase=0;player.hold=false;holdTime=0;ghosts=[];
 $('#hold').textContent=mode?'守':'蓄';note(mode?'重锋  ·  玄铁重剑':'无影  ·  夜樱太刀',.86)
}
function setGrade(i){grade=i;note(['','一星  ·  素刃','二星  ·  染锋','三星  ·  微芒','四星  ·  '+(mode?'镇岳':'落樱'),'五星  ·  '+(mode?'开天诛神':'九霄樱雷')][i])}
function move(a,vx,vy){
 const x=a.x+vx,y=a.y+vy;
 if(scene===1){
  a.x=clamp(x,78,2226);a.y=clamp(y,495,692);
  if(a===player&&!demo){if(x<90)go(0,-1,false);if(x>2214)go(2,1,false)}
 }else{
  const north=x>704&&x<833;
  let ny=clamp(y,north&&a===player?215:338,778);
  const edge=ny<459?380:ny<655?133:175;
  if(ny<459&&(x<380||x>1156)&&a.y>=459)ny=459;
  a.y=ny;a.x=clamp(x,ny<338?698:edge,ny<338?838:1536-edge);
  if(a===player&&ny<234&&!demo)go(1,scene===2?-1:1,false)
 }
}
function pose(a,motion,duration){
 a.motion=motion;a.dur=duration;a.phase=0;a.connected=false;
}
function fx(x,y,n,colors,force=1,ink=false){
 for(let i=0;i<Math.ceil(n*factor());i++){
  const ang=rnd(-pi,pi),v=rnd(30,225)*force,life=rnd(.14,.43);
  bits.push({x,y,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v*.69-35,life,total:life,color:colors[i%colors.length],s:rnd(1,3.8),ink})
 }
}
function hit(a,power,dir,strong=false){
 if(a.dead||a.inv>0)return;
 const self=a===player;
 if(self&&(demo||!spar))return;
 if(self&&a.hold&&mode){a.inv=.17;fx(a.x+dir*22,a.y-52,12,['#ffecad','#edbf59']);return}
 if(a.kind===4&&a.motion==='attack'&&a.phase/a.dur>.54)power*=.85;
 else{pose(a,'hurt',.21);a.hold=false;a.kx=dir*(strong?195:90);a.ky=0}
 a.hp=Math.max(0,a.hp-power);a.flash=.095;a.inv=self ? .5:.09;
 shake=strong?6:3;stop=strong ? .047:.026;
 fx(a.x,a.y-47,9,['#fff3d0','#e7b164','#fff7cb'],1.15);
 fx(a.x,a.y-44,7,['#3b2926','#1d191b','#7f3023'],.76,true);
 if(a.hp<=0){
  a.dead=.001;
  if(self){restart=1.6;note('重整旗鼓',1.4)}
  else if(enemies.every(e=>e.dead))note(scene===0?'庭院已清  ·  穿过山门前往连廊':'妖王已伏  ·  按 R 再战',2.3);
 }
}
function attack(strong=false){
 const p=player;
 if(p.dead||p.motion!=='idle'||scene===1&&demo)return;
 const close=enemies.filter(e=>!e.dead).sort((a,b)=>distance(a,p)-distance(b,p))[0];
 if(close&&distance(close,p)<240&&!aim)p.face=close.x>p.x?1:-1;
 if(aim)p.face=aim.x+cam>=p.x?1:-1;
 p.strong=strong;p.hold=false;p.odd=(p.odd+1)%2;
 pose(p,'cut',(mode ? .72:.52)*(strong?1.23:1));
}
function dodge(dx=0,dy=0){
 const p=player;if(p.dead||p.energy<22||p.motion==='dash'||p.motion==='cut'&&p.phase/p.dur<.56)return;
 p.hold=false;p.energy-=22;p.inv=.32;
 const len=Math.hypot(dx,dy)||1;
 p.dx=dx||dy?dx/len:p.face;p.dy=dy/len;if(dx)p.face=Math.sign(dx);
 pose(p,'dash',.225)
}
function controls(){
 let dx=+keys.has('d')-keys.has('a'),dy=+keys.has('s')-keys.has('w');
 if(stick){dx+=stick.x;dy+=stick.y}
 const l=Math.max(1,Math.hypot(dx,dy));return [dx/l,dy/l]
}
function walk(a,dx,dy,dt,spd){
 if(Math.abs(dx)>.12)a.face=Math.sign(dx);
 a.walk=Math.hypot(dx,dy)>.09;
 if(!a.walk)return;
 const s=spd*dt*depth(a.y);
 move(a,dx*s,dy*s*.76);
 a.step+=s*Math.hypot(dx,dy)*.055;
 if(Math.floor(a.step/3)>Math.floor((a.step-s*.055)/3)&&quality===2)fx(a.x,a.y-2,2,['#d7c8a8','#72624b'],.22,true);
}
function playerStep(dt,dx,dy){
 const p=player;
 p.energy=Math.min(100,p.energy+dt*17);
 p.walk=false;
 if(p.motion==='idle'){
  if(keys.has('k')&&!demo){
   if(!p.hold){p.hold=true;holdTime=0}
   holdTime+=dt;
   if(holdTime<1&&holdTime+dt>=1)fx(p.x,p.y-58,14,['#fff1bb','#dbad5d'],.5)
  }else if(p.hold){attack(holdTime>=.55);holdTime=0}
  if(keys.has('j')&&!p.hold)attack();
  if(p.motion==='idle')walk(p,dx,dy,dt,p.hold?100:mode?275:325);
  if(aim&&p.motion==='idle')p.face=aim.x+cam>p.x?1:-1;
  return
 }
 const t=p.phase/p.dur;
 if(p.motion==='dash'){
  if(Math.floor(p.phase*30)!==Math.floor((p.phase-dt)*30))ghosts.push({...p,remain:.15});
  move(p,p.dx*dt*930*(1.4-t),p.dy*dt*739*(1.4-t))
 }
 if(p.motion==='cut'){
  if(t>.30&&t<.54){
   if(p.strong&&!mode)ghosts.push({...p,remain:.13});
   move(p,p.face*dt*(p.strong&&!mode?785:mode?191:227),dy*dt*76)
  }
  if(!p.connected&&t>=.46){
   p.connected=true;
   const reach=p.strong?mode?258:255:mode?211:192;
   for(const e of enemies){
    const d=(e.x-p.x)*p.face;
    if(!e.dead&&d>=-26&&d<reach&&Math.abs(e.y-p.y)<(mode?99:83)+e.kind*3)hit(e,(mode?41:29)*(p.strong?1.9:1),p.face,p.strong||!!mode)
   }
   if(p.strong)fx(p.x+p.face*128,p.y-23,16,['#ffeabe','#b48c5d','#eadbb6'],1.05,true);
  }
  if(t>.75)move(p,dx*dt*90,dy*dt*72)
 }
}
function enemyStep(e,dt,i){
 e.walk=false;
 if(!active||!spar||demo||player.dead||e.motion==='hurt')return;
 const p=player,dx=p.x-e.x,dy=p.y-e.y,len=Math.hypot(dx,dy)||1;
 const bow=e.kind===3,boss=e.kind===4;
 e.wait-=dt;
 if(e.motion==='attack'){
  if(!e.connected&&e.phase/e.dur>=.63){
   e.connected=true;
   if(bow)shots.push({x:e.x+e.face*30,y:e.y,dx:e.dx*450,dy:e.dy*450,life:3});
   else{
    move(e,e.face*(boss?44:19),0);
    if(Math.abs(dy)<(boss?118:66)&&dx*e.face>-24&&dx*e.face<(boss?228:167))hit(p,boss?21:9,e.face,boss)
   }
  }
  return
 }
 if(Math.abs(dx)>1)e.face=Math.sign(dx);
 if((bow?len<775:Math.abs(dx)<(boss?165:130)&&Math.abs(dy)<(boss?85:46))&&e.wait<=0){
  e.dx=dx/len;e.dy=dy/len;
  pose(e,'attack',bow ? .97:boss?1.13:.84);e.wait=bow?2.75:boss?1.65:2.05;return
 }
 if(bow&&len<615)return;
 if(Math.abs(dx)>(boss?147:102)||Math.abs(dy)>43){
  let vx=dx/len,vy=dy/len;
  for(const other of enemies)if(other!==e&&!other.dead&&distance(other,e)<81){
   vx+=(e.x-other.x)/88;vy+=(e.y-other.y)/66
  }
  const n=Math.max(1,Math.hypot(vx,vy));walk(e,vx/n,vy/n,dt,boss?137:105);
 }
}
function tick(dt){
 if(paused)return;
 if(stop>0){stop-=dt;return}
 clock+=dt;shake=Math.max(0,shake-dt*33);hintTime-=dt;veil-=dt;
 if(restart>0&&(restart-=dt)<=0){go(scene);return}
 const [dx,dy]=demo?demoStep(dt):controls();
 if(!demo&&(dx||dy||keys.has('j')))active=true;
 for(const a of [player,...enemies]){
  if(a.dead){a.dead+=dt;continue}
  a.inv-=dt;a.flash-=dt;
  if(a.motion!=='idle'){
   a.phase+=dt;
   if(a.motion==='hurt')move(a,a.kx*dt,0);
   if(a.phase>=a.dur){a.phase=0;a.motion='idle';a.strong=false}
  }
 }
 if(!player.dead)playerStep(dt,dx,dy);
 if(!demo && scene!==1 && !player.dead && player.motion!=='dash' && !player.strong){
  for(const e of enemies){
   if(e.dead)continue;
   const d=distance(e,player),radius=e.kind===4?64:46;
   if(d>0&&d<radius){
    move(player,(player.x-e.x)*(radius-d)/d,(player.y-e.y)*(radius-d)/d);
   }
  }
 }
 enemies.forEach((e,i)=>{if(!e.dead)enemyStep(e,dt,i)});
 for(const b of shots){
  b.x+=b.dx*dt;b.y+=b.dy*dt;b.life-=dt;
  if(distance(b,player)<34){hit(player,7,Math.sign(b.dx));b.life=0}
 }
 shots=shots.filter(b=>b.life>0);
 for(const q of bits){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=265*dt;q.life-=dt}
 bits=bits.filter(b=>b.life>0);
 ghosts=ghosts.filter(b=>(b.remain-=dt)>0);
 if(scene===1)cam+=(clamp(player.x-768,0,768)-cam)*Math.min(dt*8,1);
}


// Animation cells contain the hands, the grip and the blade as one silhouette.
const quick=[18,6,6,7,7,8,8,9,9,11,11,12,12,12,13,14,14,13,15,15,16,16,17,18];
const heavy=[6,6,7,7,8,8,8,9,9,9,11,12,12,13,14,14,14,14,15,16,16,17,17,18];
const runCycle=[[0,1,2,3,4,5],[0,2,3,5,4,1]];
function cell(a){
 const f=clamp(Math.floor(a.phase/a.dur*24)||0,0,23),hero=a.kind<2;
 if(a.dead)return hero?21:a.kind===2?11:a.kind===3?17:23;
 if(a.motion==='hurt')return hero?21:a.kind===2?10:a.kind===3?17:23;
 if(hero){
  if(a.motion==='cut')return (a.kind?heavy:quick)[f];
  if(a.motion==='dash')return 20;
  if(a.hold)return a.kind?19:6;
  // Vertical travel keeps the last horizontal facing and the same six-step gait.
  if(a.walk)return runCycle[a.kind][Math.floor(a.step)%6];
  return 18;
 }
 if(a.motion==='attack')return a.kind===2?(f<6?6:f<15?7:f<21?8:9):a.kind===3?(f<4?14:f<15?15:16):(f<6?20:f<15?21:22);
 if(!a.walk)return [6,14,20][a.kind-2];
 const foot=Math.floor(a.step*(a.kind===2?1.8:1.12));
 return a.kind===2?foot%6:(a.kind===3?12:18)+foot%2
}
function body(a,ghost=false){
 const hero=a.kind<2,kind=a.kind,im=A['unit'+(hero?kind+1:3)],i=cell(a);
 const s=depth(a.y)*[1.11,1.23,1.08,1.08,1.38][kind],f=Math.min(23,Math.floor(a.phase/a.dur*24)||0);
 const jog=a.walk&&a.motion==='idle'&&!a.hold;
 let lift=jog?[0,6,2,0,6,2][Math.floor(a.step)%6]:0;
 if(a.motion==='dash')lift=4+Math.round(9*Math.sin(f/23*pi));
 if(a.motion==='cut'&&a.strong&&f>6&&f<12)lift=Math.round(Math.sin((f-6)/6*pi)*14);
 const breathe=a.motion==='idle'&&!a.walk&&!a.dead?Math.round(Math.sin(clock*3.3+kind)*1.6):0;
 const fall=a.dead?clamp(a.dead/.35,0,1):0;
 g.save();
 if(ghost)g.globalAlpha*=a.remain*2.3;
 if(a.dead)g.globalAlpha*=1-clamp((a.dead-.3)*1.7,0,1);
 if(!ghost)shadow(a.x,a.y-2,49*s,8*s,.34);
 g.translate(pixel(a.x),pixel(a.y-lift));
 g.scale((hero?1:-1)*a.face,1);
 if(fall&&kind!==2)g.rotate(-fall*1.36);
 if(a.flash>0)g.filter='brightness(1.8) saturate(.66)';
 if(hero&&a.inv>.12&&a.motion==='hurt')g.globalAlpha*=.77;
 const width=Math.round(224*s),h=Math.round(144*s+breathe);
 g.drawImage(im,i%6*224,Math.floor(i/6)*144,224,144,-Math.floor(width/2),-h,width,h);
 g.restore();
 if(ghost||a.dead)return;
 if(a.motion==='cut')slash(a,f);
 if(!hero){
  const x=pixel(a.x),y=pixel(a.y-[0,0,114,114,184][kind]*depth(a.y));
  const w=kind===4?124:54;
  rect(x-w/2-2,y-2,w+4,9,'#191413');rect(x-w/2,y,w,5,'#59342c');rect(x-w/2,y,w*a.hp/a.max,5,'#be3427');rect(x-w/2,y,w*a.hp/a.max,2,'#f36d53');
  if(a.motion==='attack'&&!a.connected){
   const q=a.phase/a.dur/.63;
   rect(x-w/2,y+10,w*q,3,'#ffdc82');
   if(q>.63){rect(x-2,y-23,5,12,'#ffe59d');rect(x-2,y-8,5,4,'#ffe59d')}
  }
 }else if(a.hold){
  rect(a.x-35,a.y+12,70,7,'#312523');rect(a.x-33,a.y+14,Math.min(1,holdTime)*66,3,holdTime>=1?'#fffadc':'#f1bb5e');
 }
}
// Small stepped ink strokes. The inner and outer edges break up at different speeds.
function noise(i){const v=Math.sin(i*12.9898+78.233)*43758.545;return v-Math.floor(v)}
function dab(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x/2)*2,Math.round(y/2)*2,Math.max(2,Math.round(w/2)*2),Math.max(2,Math.round(h/2)*2))}
function slash(a,f){
 const steel=!!a.kind, big=a.strong,k=grade;
 const pigment=(steel?['','#fff4d7','#dbad60','#ec863e','#e3b664','#ffab28']:['','#fff4d7','#70d6f0','#ff9db2','#f56e99','#b580fb'])[k];
 const light=k===1?'#fff8df':steel?'#fff8d6':'#fff8fa';
 const s=depth(a.y)*(big?1.14:1),radius=steel?169:153;
 const strength=clamp((f-6)/5,0,1)*clamp((24-f)/7,0,1);
 g.save();g.translate(pixel(a.x),pixel(a.y-54*s));g.scale(a.face,1);
 if(f<7){
  for(let i=0;i<5;i++)dab((-9-i*4-f*2)*s,(49-noise(i)*f)*s,2+f,2,'#d1bf9977');
  g.restore();return
 }
 const t=(f-7)/16,lead=-1.43+2.98*(1-Math.pow(1-Math.min(1,t*1.99),1.76));
 const tail=-1.46+2.6*Math.pow(t,2.92);
 const thick=(steel?33:26)*strength;
 const arc=(q,d=0)=>{
  const theta=lead+(tail-lead)*q;
  return [(14+(radius+d+6*t)*Math.cos(theta))*s,((steel?85:69)+d*.47)*Math.sin(theta)*s]
 };
 function brush(offset,breadth,color,alpha,seed,fray){
  g.globalAlpha=alpha*clamp(strength*1.7,0,1);
  for(let i=0;i<212;i++){
   const q=i/211,u=Math.sin(q*pi)**.88*(1.38-q*.76);
   const rag=noise(Math.floor(i/5)+seed+f*.1);
   if(fray&&rag<.14+.15*q)continue;
   const span=u*breadth*(.95+.11*rag);
   for(let d=0;d<span;d+=1.45){
    const [x,y]=arc(q,offset-span*.83+d+(rag-.5)*(fray?5:1.8));
    dab(x,y,2,2,color)
   }
  }
 }
 if(k>=4)brush(-17,thick*.92,steel?'#824221':'#74374b',.68,31,true);
 brush(2,thick+5,k===1?'#dac9a6':pigment,.61,6,false);
 brush(0,thick,pigment,.98,9,false);
 brush(1,thick*.38,light,1,0,false);
 brush(-thick*.96,thick*.21,k===1?'#fff4d6':light,.87,13,true);
 brush(6,3.4,light,.82,16,true);
 if(k>=3){
  const n=Math.ceil([0,0,0,6,15,32][k]*factor());
  for(let i=0;i<n;i++){
   const q=(noise(i)+t*.53)%1,off=(noise(i+5)-.55)*(k===5?75:48);
   const [x,y]=arc(q,off),c=i%3?pigment:light;
   g.globalAlpha=strength*(1-q*.66);
   if(k>=4&&!steel){
    dab(x-4,y,8,4,'#f3889d');dab(x-2,y-2,4,8,'#f3889d');dab(x-4,y-2,4,2,'#fff0cf');
   }else{
    dab(x,y,4,4,c);dab(x+2,y+2,2,2,'#ffefd0');
    if(k>=4){dab(x-2,y+4,4,2,'#774126');dab(x-2,y+2,2,2,'#c58031')}
   }
  }
 }
 if(k===5){
  g.globalAlpha=strength;
  if(steel){
   for(let i=1;i<10;i++){
    const q=i/11,len=(18+noise(i+f*.03)*46)*strength;
    for(let j=0;j<len;j+=2){
     const [x,y]=arc(q,-j);dab(x,y,(len-j)*.15,3,j<len*.29?light:'#ffbc47');
    }
   }
  }else{
   for(let j=0;j<2;j++){
    let prev=arc(.08);
    for(let i=1;i<22;i++){
     const p=arc(.08+i*.04,(noise(i+f*3)-.5)*28-j*16);
     for(let r=0;r<1;r+=.055){
      const x=prev[0]+(p[0]-prev[0])*r,y=prev[1]+(p[1]-prev[1])*r;
      dab(x-1,y-1,4,4,'#a757f0');dab(x,y,2,2,light)
     }prev=p
    }
   }
  }
 }
 g.restore()
}
function cue(e){
 if(e.motion!=='attack'||e.connected||e.dead)return;
 const f=clamp(e.phase/e.dur/.63,0,1);
 g.save();g.translate(e.x,e.y);g.scale(e.face,1);
 if(e.kind===3){
  for(let i=0;i<650;i+=14)dab(e.dx*e.face*i,e.dy*i-45,9,3,'#ac362b96');
 }else{
  const r=e.kind===4?224:153;
  for(let i=0;i<60;i++){
   const a=(i/59-.5)*1.43;
   dab(Math.cos(a)*r,Math.sin(a)*r*.78,4,4,i<60*f?'#ffb68a':'#88352399')
  }
 }
 g.restore()
}
function bridge(){
 g.imageSmoothingEnabled=true;

 tile('bridge',0,0,2304,864);
 g.imageSmoothingEnabled=false;
}
function foreground(){
 const x=player.x;
 g.save();
 if(scene===1){
  // Darken the lip of the projecting roof, opening it above the passing player.
  const opacity=g.createLinearGradient(x-258,0,x+258,0);
  for(const [t,a] of [[0,.34],[.38,.04],[.62,.04],[1,.34]])opacity.addColorStop(t,'rgba(13,16,13,'+a+')');
  g.fillStyle=opacity;g.fillRect(0,0,2304,148);
  g.imageSmoothingEnabled=false;
  for(let i=0;i<6;i++){
   const px=62+i*436;
   const d=Math.abs(px-x),opacity=.17+.83*clamp((d-58)/130,0,1);
   tile('pillar',px-103,141,170,603,opacity);
   if(i!==5)tile('balcony',px+31,624,370,124,.14+.86*clamp((Math.abs(px+218-x)-74)/75+(655-player.y)/42,0,1))
  }
 }else if(player.y<332)tile('lintel',592,0,350,225,.32+.68*clamp((player.y-234)/90,0,1));
 g.restore()
}
function drawScene(){
 g.save();g.translate(-Math.round(cam)+Math.floor(rnd(-shake,shake)),Math.floor(rnd(-shake,shake)));
 if(scene===1)bridge();else{
  tile('court',0,0,1536,864);
  if(scene===2){
   rect(0,0,1536,864,'#491c2852');shade(769,410,850,700,'#ff96312d');
  }
  for(const x of [638,900])shade(x,166,68,70,'#ff78293e');
  if(player.y<400||!enemies.some(e=>!e.dead)){
   const y=272+Math.round(Math.sin(clock*4)*5);
   for(let i=-6;i<=6;i++)dab(768+3*i,y+Math.abs(i)*2,4,4,'#ffe9a8')
  }
 }
 for(let i=0;i<18*factor();i++){
  const x=(i*257+clock*27+Math.sin(clock+i)*30)%2050,y=(noise(i+91)*920+clock*29)%900;
  dab(x,y,4+2*Math.cos(i+clock),2,i%2?'#ded1a484':'#313e2086')
 }
 enemies.forEach(cue);ghosts.forEach(e=>body(e,true));
 for(const a of [...enemies,player].sort((a,b)=>a.y-b.y))if(a.dead<.9)body(a);
 for(const b of shots){
  for(let i=-23;i<10;i+=2)dab(b.x+b.dx*i/450,b.y-45+b.dy*i/450,4,3,i<5?'#2c1f19':'#ffd787');
  dab(b.x+b.dx*.021,b.y-45+b.dy*.021,5,5,'#b53e25')
 }
 for(const q of bits){
  g.globalAlpha=clamp(q.life/q.total*2,0,1);
  if(q.ink)dab(q.x,q.y,q.s,q.s,q.color);
  else for(let j=0;j<=5;j++)dab(q.x-q.vx*j*.009,q.y-q.vy*j*.009,3,3,q.color)
 }
 g.globalAlpha=1;foreground();g.restore()
}


function hud(){
 g.save();g.imageSmoothingEnabled=false;
 const hp=player.hp/100,energy=player.energy/100;
 function bar(x,y,w,h,p,cs){
  for(let j=0;j<3;j++){
   const m=j*3;
   rect(x,y+m,w+12-m*2,h-2*m,['#0f1211','#6d6052','#171a18'][j]);
  }
  rect(x+5,y+6,w-2,h-12,'#292723');
  const n=Math.max(0,Math.round((w-4)*p));
  if(n){rect(x+5,y+6,n,h-12,cs[0]);rect(x+5,y+7,n,4,cs[1]);rect(x+5,y+h-10,n,4,cs[2])}
  for(let i=0;i<5;i++)rect(x+w+5+i*3,y+i*3,4,h-i*6,'#131612')
 }
 bar(105,32,254,32,hp,['#b3372a','#d34a37','#862a24']);
 bar(105,67,232,27,energy,['#328677','#64aba1','#245749']);
 g.save();g.beginPath();g.arc(78,76,58,0,tau);g.clip();
 if(!mode)tile('portrait',11,12,131,124);
 else{
  rect(15,12,130,126,'#523926');
  tile('heavy',15,14,126,126)
 }
 g.restore();
 g.beginPath();g.arc(78,76,56,0,tau);g.lineWidth=6;g.strokeStyle='#191612';g.stroke();
 g.lineWidth=2;g.strokeStyle='#ac916a';g.stroke();
 for(let i=0;i<5;i++){
  const x=152+22*i,c=i<grade?'#f8d27f':'#544b3a';
  rect(x-2,103,12,12,'#251e16');rect(x,105,8,8,c)
 }
 const mx=1328,my=81;
 rect(mx,my,192,90,'#121611c7');g.strokeStyle='#9f926d';g.lineWidth=2;g.strokeRect(mx+3,my+3,186,84);
 rect(mx+31,my+43,121,7,'#928063');
 for(let i=0;i<3;i++){
  const x=mx+36+i*59,w=i===1?34:39,h=i===1?18:35;
  rect(x-w/2-2,my+45-h/2-2,w+4,h+4,i===scene?'#e2be74':'#171716');
  rect(x-w/2,my+45-h/2,w,h,i===scene?'#9a3d30':i===2?'#564735':'#ac996e');
  if(i===scene)rect(x-4,my+41,8,8,'#ffefd1')
 }
 if(hintTime>0){
  const width=Math.max(235,hint.length*23+48);
  g.globalAlpha=clamp(hintTime*5,0,1);
  rect(768-width/2,44,width,49,'#1d1a15db');rect(768-width/2,44,width,2,'#b4986a');text(hint,768,68,23);
 }
 if(mobile){
  g.globalAlpha=.63;const x=stick?.ox??157,y=stick?.oy??710;
  g.fillStyle='#1919178c';g.lineWidth=4;g.strokeStyle='#cfb990';g.beginPath();g.arc(x,y,82,0,tau);g.fill();g.stroke();
  g.beginPath();g.arc(x+(stick?.x||0)*62,y+(stick?.y||0)*62,35,0,tau);g.fillStyle='#e6d4af';g.fill()
 }
 g.restore();
 if(veil>0)rect(0,0,1536,864,'rgba(8,14,12,'+Math.min(1,veil*2.8)+')');
}
function paint(){rect(0,0,1536,864,'#141919');drawScene();hud()}
function inputClear(){keys.clear();stick=null;aim=null;if(player)player.hold=false;holdTime=0}
function toggleDemo(on){
 demo=on;inputClear();$('#demo').classList.toggle('on',on);$('#demo').textContent=on?'接管':'演武';
 if(on){dtDemo=0;beat=-1;mode=0;grade=1;go(0);player.x=535;player.y=487;$('#hold').textContent='蓄'}
}
function demoStep(dt){
 dtDemo+=dt;const t=dtDemo;
 let b=t<.98?0:t<1.79?1:t<2.6?2:t<3.42?3:t<4.18?4:t<5.36?5:t<6.1?6:t<11.65?7:t<12.55?8:t<13.64?9:10;
 if(b!==beat){
  beat=b;
  switch(b){
   case 1:case 2:attack();break;
   case 3:mode=1;go(0);player.x=875;player.y=487;$('#hold').textContent='守';break;
   case 4:attack();break;
   case 5:grade=5;attack(true);break;
   case 6:mode=0;grade=1;go(1,1);$('#hold').textContent='蓄';break;
   case 8:mode=0;go(2,1);player.x=813;grade=5;break;
   case 9:attack(true);break;
   case 10:toggleDemo(true);break;
  }
 }
 return b===0||b===7?[1,0]:[0,0]
}
function cancelAuto(){if(demo)toggleDemo(false);active=true}
function pause(next=!paused){
 paused=next;inputClear();$('#panel').hidden=!paused;
 if(paused){if(demo)toggleDemo(false);refresh()}
}
function refresh(){
 for(const [k,n] of Object.entries({scenes:scene,classes:mode,tiers:grade-1,quality,spar:+spar})){
  document.querySelectorAll('#'+k+' button').forEach((b,i)=>b.classList.toggle('on',i===n))
 }
}
for(const [id,fn] of Object.entries({scenes:i=>go(i),classes:i=>{if(mode!==i)change()},tiers:i=>setGrade(i+1),quality:i=>quality=i,spar:i=>{spar=!!i;shots=[];enemies.forEach(e=>{e.motion='idle';e.phase=0})}})){
 document.querySelectorAll('#'+id+' button').forEach((b,i)=>b.onclick=()=>{fn(i);refresh();paint()})
}
function act(name){
 if(paused)return;
 if(demo)toggleDemo(false);
 switch(name){
  case 'change':change();break;
  case 'scene':go((scene+1)%3);break;
  case 'reset':go(scene);break;
  case 'cut':active=true;attack();break;
  case 'dodge':active=true;dodge(...controls());break;
  case 'hold':active=true;attack(true);break
 }
}
$('#resume').onclick=()=>pause(false);$('#pause').onclick=()=>pause();
$('#demo').onclick=()=>toggleDemo(!demo);$('#swap').onclick=$('#portrait').onclick=()=>act('change');$('#map').onclick=()=>act('scene');
document.querySelectorAll('[data-act]').forEach(el=>el.onclick=()=>act(el.dataset.act));
function normalize(key){return ({arrowleft:'a',arrowright:'d',arrowup:'w',arrowdown:'s',shift:' '})[key]||key}
function press(key){
 if(key==='escape'){pause();return}
 if(paused)return;
 if(key==='p'){toggleDemo(!demo);return}
 if(key==='q'||key==='m'||key==='r'){act(({q:'change',m:'scene',r:'reset'})[key]);return}
 if(/^[1-5]$/.test(key)){if(demo)toggleDemo(false);setGrade(+key);return}
 if(!['w','a','s','d','j','k',' '].includes(key))return;
 cancelAuto();keys.add(key);
 if(key===' ')dodge(...controls());
 if(key==='j'&&!player.hold)attack();
}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if([' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault();
 if(!e.repeat)press(normalize(e.key.toLowerCase()))
});
window.addEventListener('keyup',e=>keys.delete(normalize(e.key.toLowerCase())));
window.addEventListener('blur',inputClear);
document.addEventListener('visibilitychange',()=>{if(document.hidden)inputClear()});
window.addEventListener('contextmenu',e=>e.preventDefault());
function xy(e){
 const r=canvas.getBoundingClientRect();
 return {x:(e.clientX-r.left)*1536/r.width,y:(e.clientY-r.top)*864/r.height}
}
for(const b of document.querySelectorAll('[data-key]')){
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(b.dataset.key)};
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.key)
}
const pressed=new Map();
canvas.onpointerdown=e=>{
 if(paused)return;
 e.preventDefault();cancelAuto();canvas.setPointerCapture(e.pointerId);
 const pos=xy(e);
 if(e.pointerType==='touch'&&pos.x<768){
  stick={id:e.pointerId,ox:pos.x,oy:pos.y,x:0,y:0}
 }else{
  aim=pos;const key=e.button===2?'k':'j';pressed.set(e.pointerId,key);press(key)
 }
};
canvas.onpointermove=e=>{
 const pos=xy(e);
 if(stick&&stick.id===e.pointerId){
  const x=pos.x-stick.ox,y=pos.y-stick.oy,l=Math.max(55,Math.hypot(x,y));
  stick.x=x/l;stick.y=y/l;
 }else if(pressed.has(e.pointerId))aim=pos
};
canvas.onpointercancel=canvas.onpointerup=canvas.onlostpointercapture=e=>{
 if(stick?.id===e.pointerId)stick=null;
 if(pressed.has(e.pointerId)){keys.delete(pressed.get(e.pointerId));pressed.delete(e.pointerId);aim=null}
};
let last=0;
function frame(stamp){
 let dt=clamp((stamp-last)/1000,0,.085);last=stamp;
 if(!paused){
  while(dt>0){const part=Math.min(1/90,dt);tick(part);dt-=part}
  paint();
 }
 requestAnimationFrame(frame)
}
const spriteNames=["unit1", "unit2", "unit3", "court", "portrait", "lintel", "pillar", "balcony", "bridge", "heavy"];
async function start(){
 await Promise.all(spriteNames.map(async name=>{const im=new Image();im.src='assets/'+name+'.webp?v=036p1';await im.decode();A[name]=im}));
 await document.fonts.ready;go(0);$('#load').hidden=true;paint();requestAnimationFrame(frame)
}
start().catch(e=>{$('#load').textContent='素材未能加载，请重新打开';console.error(e)});
