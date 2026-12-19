const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;
const W=800,H=450,GROUND_Y=360,GRAVITY=.55,JUMP=-11.5,SPEED=4.2,WORLD_W=2000;
const SKY='#5c94fc',GRASS='#00a800',GRASS_DARK='#008800',DIRT='#c84c0c',BRICK='#c84c0c';
function pr(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),w,h)}
function drawCorgi(x,y,facing,frame,big,color){
const body=color||'#f0a030',ear='#e08020',leg='#c07020',belly='#fff8e0';
ctx.save();ctx.translate(Math.floor(x),Math.floor(y));if(facing<0)ctx.scale(-1,1);
if(big){
const s=2.8;
pr(-22*s,-9*s,36*s,9*s,body);
pr(-16*s,-6*s,26*s,6*s,belly);
pr(8*s,-16*s,12*s,9*s,body);
pr(10*s,-12*s,8*s,4*s,belly);
pr(15*s,-12*s,3*s,2*s,'#2a1a0a');
pr(10*s,-15*s,2*s,2*s,'#1a1a1a');
pr(14*s,-15*s,2*s,2*s,'#1a1a1a');
pr(8*s,-21*s,4*s,6*s,ear);
pr(15*s,-21*s,4*s,6*s,ear);
const legO=frame%2===0?0:1;
pr(-20*s,0,4*s,5*s+legO,leg);
pr(-10*s,0,4*s,5*s-legO,leg);
pr(0*s,0,4*s,5*s+legO,leg);
pr(10*s,0,4*s,5*s-legO,leg);
pr(-28*s,-7*s,8*s,3*s,belly);
pr(-30*s,-10*s,4*s,4*s,belly);
}else{
const s=3;
pr(-8*s,-10*s,16*s,10*s,body);pr(-5*s,-6*s,10*s,6*s,belly);pr(-6*s,-16*s,12*s,8*s,body);
pr(-2*s,-12*s,7*s,4*s,belly);pr(3*s,-12*s,3*s,2*s,'#2a1a0a');
pr(-3*s,-15*s,2*s,2*s,'#1a1a1a');pr(1*s,-15*s,2*s,2*s,'#1a1a1a');
pr(-7*s,-20*s,4*s,5*s,ear);pr(3*s,-20*s,4*s,5*s,ear);
const legO=frame%2===0?0:1;
pr(-7*s,0,3*s,5*s+legO,leg);pr(-2*s,0,3*s,5*s-legO,leg);pr(2*s,0,3*s,5*s+legO,leg);pr(6*s,0,3*s,5*s-legO,leg);
pr(-11*s,-8*s,4*s,3*s,belly);
}
ctx.restore();
}
function drawPom(x,y,facing,frame){
const s=2.6;
ctx.save();ctx.translate(Math.floor(x),Math.floor(y));if(facing<0)ctx.scale(-1,1);
pr(-9*s,-12*s,18*s,12*s,'#f8f4f0');pr(-11*s,-10*s,4*s,8*s,'#eee8e0');pr(7*s,-10*s,4*s,8*s,'#eee8e0');
pr(-7*s,-18*s,14*s,8*s,'#f8f4f0');pr(-8*s,-22*s,4*s,5*s,'#e8d8c8');pr(4*s,-22*s,4*s,5*s,'#e8d8c8');
pr(-2*s,-14*s,6*s,4*s,'#f0e8e0');pr(-3*s,-16*s,2*s,2*s,'#1a1a1a');pr(2*s,-16*s,2*s,2*s,'#1a1a1a');pr(0,-13*s,2*s,2*s,'#2a1a0a');
const leg=frame%2===0?0:1;
pr(-6*s,0,3*s,4*s+leg,'#d8d0c8');pr(-1*s,0,3*s,4*s-leg,'#d8d0c8');pr(3*s,0,3*s,4*s+leg,'#d8d0c8');
if(frame%8<4)pr(2*s,-11*s,2*s,2*s,'#ff8a9a');
ctx.restore();
}
function drawMushroom(x,y,bob){
const by=y+Math.sin(bob)*3;
pr(x-6,by-10,12,12,'#f5f0e0');
pr(x-14,by-22,28,14,'#e52521');pr(x-12,by-26,24,8,'#e52521');
pr(x-8,by-22,5,5,'#fff');pr(x+4,by-20,5,5,'#fff');pr(x-2,by-26,4,4,'#fff');
}
function drawCloud(x,y){ctx.fillStyle='#fff';ctx.fillRect(x,y+8,48,12);ctx.fillRect(x+8,y,32,12);ctx.fillRect(x+16,y-6,20,10)}
function drawHill(x,y,w,h,color){ctx.fillStyle=color;for(let i=0;i<h;i++){const ww=Math.floor(w*(1-i/h));ctx.fillRect(x+(w-ww)/2,y-i,ww,1)}}
function drawBrick(x,y,cols){const bw=20,bh=16;for(let c=0;c<cols;c++){const bx=x+c*bw;ctx.fillStyle=BRICK;ctx.fillRect(bx,y,bw,bh);ctx.fillStyle='#8b3a0a';ctx.fillRect(bx,y,bw,2);ctx.fillRect(bx,y,2,bh);ctx.fillStyle='#e07030';ctx.fillRect(bx+2,y+2,bw-4,3)}}
function drawPipe(x,y,h){ctx.fillStyle='#00a800';ctx.fillRect(x,y,40,h);ctx.fillStyle='#00c800';ctx.fillRect(x+4,y,8,h);ctx.fillStyle='#00a800';ctx.fillRect(x-4,y,48,16);ctx.fillStyle='#00c800';ctx.fillRect(x,y,10,16);ctx.fillStyle='#006800';ctx.fillRect(x+36,y,8,16)}
function drawGround(camX){ctx.fillStyle=DIRT;ctx.fillRect(0,GROUND_Y,W,H-GROUND_Y);ctx.fillStyle=GRASS;ctx.fillRect(0,GROUND_Y,W,14);ctx.fillStyle=GRASS_DARK;const start=-((camX*.5)%16);for(let gx=start;gx<W;gx+=16){ctx.fillRect(gx,GROUND_Y+4,8,4);ctx.fillRect(gx+8,GROUND_Y+8,8,4)}}
function makePlayer(x,color){return{x,y:GROUND_Y,vx:0,vy:0,onGround:true,facing:1,big:false,bigTimer:0,score:0,catches:0,color}}
let p1,p2,twoPlayer=false;
let pom={x:500,y:GROUND_Y,vx:2.2,facing:1,panic:0,vy:0};
let mushrooms=[],keys={},timeLeft=60,running=false,frame=0,animFrame=0,camX=0,particles=[],lastTime=0,timerAcc=0,touchX=null;
const platforms=[{x:280,y:280,w:100},{x:450,y:220,w:80},{x:620,y:280,w:100},{x:900,y:260,w:120},{x:1100,y:200,w:80},{x:1300,y:280,w:100},{x:1550,y:240,w:90},{x:1750,y:200,w:80}];
function spawnMushroom(x,y){mushrooms.push({x,y,vy:-4,active:true,bob:Math.random()*10})}
function resetGame(mode2p){
twoPlayer=!!mode2p;p1=makePlayer(120,'#f0a030');p2=twoPlayer?makePlayer(180,'#6ec6ff'):null;
pom={x:520,y:GROUND_Y,vx:2.4,facing:1,panic:0,vy:0};mushrooms=[];
spawnMushroom(320,GROUND_Y);spawnMushroom(500,200);spawnMushroom(950,240);spawnMushroom(1350,GROUND_Y);
timeLeft=60;running=true;frame=0;animFrame=0;camX=0;particles=[];timerAcc=0;
document.getElementById('overlay').classList.add('hidden');
document.getElementById('p2scoreWrap').style.display=twoPlayer?'':'none';
document.getElementById('ctrlText').innerHTML=twoPlayer
?'P1: <kbd>&larr;</kbd><kbd>&rarr;</kbd> <kbd>Z</kbd> jump | P2: <kbd>A</kbd><kbd>D</kbd> <kbd>W</kbd>/<kbd>Espacio</kbd> jump | <kbd>R</kbd>'
:'P1: <kbd>&larr;</kbd><kbd>&rarr;</kbd> <kbd>&uarr;</kbd>/<kbd>Z</kbd> saltar | <kbd>R</kbd> reiniciar';
updateHUD();
}
function updateHUD(){
document.getElementById('score').textContent=p1?p1.score:0;
document.getElementById('score2').textContent=p2?p2.score:0;
document.getElementById('time').textContent=Math.max(0,Math.ceil(timeLeft));
document.getElementById('catches').textContent=(p1?p1.catches:0)+(p2?p2.catches:0);
}
function spawnStars(x,y){for(let i=0;i<12;i++)particles.push({x,y,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8-2,life:30+Math.random()*20,color:['#ffe66d','#fff','#ff9ecd','#a8e6cf'][Math.floor(Math.random()*4)]})}
function solidAt(px,py,vy){if(py>=GROUND_Y)return GROUND_Y;for(const p of platforms){if(px>p.x-12&&px<p.x+p.w+12&&py>=p.y&&py<=p.y+14&&vy>=0)return p.y}return null}
function showEnd(){
const total=(p1?p1.catches:0)+(p2?p2.catches:0);
const o=document.getElementById('overlay');o.classList.remove('hidden');
let msg;
if(total>=5){
o.querySelector('h2').textContent='GANASTE!';
if(twoPlayer){const winner=p1.catches>p2.catches?'P1 (amarillo)':p2.catches>p1.catches?'P2 (azul)':'EMPATE';msg='Atrapes: '+total+'<br/>P1: '+p1.score+' ('+p1.catches+') — P2: '+p2.score+' ('+p2.catches+')<br/><br/>Ganador: <span style="color:#ffe66d">'+winner+'</span>'}
else{msg='Atrapaste '+p1.catches+' veces.<br/>Puntos: <span style="color:#ffe66d">'+p1.score+'</span>'}
}else{
o.querySelector('h2').textContent='TIEMPO!';
msg=twoPlayer?'P1: '+p1.score+' — P2: '+(p2?p2.score:0)+'<br/><br/>Intentalo de nuevo!':'Atrapes: '+p1.catches+' — Puntos: <span style="color:#ffe66d">'+p1.score+'</span>';
}
o.querySelector('p').innerHTML=msg;
o.querySelector('.btns').innerHTML='<button id="btn1p">1 JUGADOR</button><button id="btn2p" class="secondary">2 JUGADORES</button>';
document.getElementById('btn1p').onclick=()=>resetGame(false);
document.getElementById('btn2p').onclick=()=>resetGame(true);
}
function updatePlayer(pl,left,right,jump){
pl.vx=0;
if(left){pl.vx=-(pl.big?SPEED*1.15:SPEED);pl.facing=-1}
if(right){pl.vx=(pl.big?SPEED*1.15:SPEED);pl.facing=1}
if(jump&&pl.onGround){pl.vy=pl.big?JUMP*1.1:JUMP;pl.onGround=false}
pl.vy+=GRAVITY;pl.x+=pl.vx;pl.y+=pl.vy;
if(pl.x<20)pl.x=20;if(pl.x>WORLD_W-20)pl.x=WORLD_W-20;
let g=solidAt(pl.x,pl.y,pl.vy);
if(g!==null&&pl.vy>=0){pl.y=g;pl.vy=0;pl.onGround=true}else if(pl.y<GROUND_Y)pl.onGround=false;
if(pl.y>GROUND_Y){pl.y=GROUND_Y;pl.vy=0;pl.onGround=true}
if(pl.big){pl.bigTimer--;if(pl.bigTimer<=0)pl.big=false}
const hitR=pl.big?40:20;
for(const m of mushrooms){if(!m.active)continue;if(Math.abs(pl.x-m.x)<hitR&&Math.abs(pl.y-m.y)<hitR+10){m.active=false;pl.big=true;pl.bigTimer=400;spawnStars(m.x,m.y-20);pl.score+=50}}
const cr=pl.big?48:28;
if(Math.abs(pl.x-pom.x)<cr&&Math.abs(pl.y-pom.y)<cr+5){
pl.catches++;pl.score+=100+Math.floor(timeLeft*2)+(pl.big?50:0);spawnStars(pom.x,pom.y-20);
pom.x=pl.x+(Math.random()>.5?1:-1)*(280+Math.random()*320);
if(pom.x<50)pom.x=50;if(pom.x>WORLD_W-50)pom.x=WORLD_W-50;
pom.y=GROUND_Y;pom.vy=0;pom.panic=0;
if(Math.random()<.6){const plat=platforms[Math.floor(Math.random()*platforms.length)];spawnMushroom(plat.x+plat.w/2,plat.y)}
updateHUD();
if(p1.catches+(p2?p2.catches:0)>=5){running=false;showEnd()}
}
}
function update(dt){
if(!running)return;frame++;if(frame%6===0)animFrame++;
timerAcc+=dt;if(timerAcc>=1){timerAcc-=1;timeLeft-=1;updateHUD();if(timeLeft<=0){running=false;showEnd();return}}
updatePlayer(p1,keys['ArrowLeft'],keys['ArrowRight'],keys['ArrowUp']||keys['z']||keys['Z']);
if(twoPlayer&&p2)updatePlayer(p2,keys['a']||keys['A'],keys['d']||keys['D'],keys['w']||keys['W']||keys[' ']);
const focusX=twoPlayer&&p2?(p1.x+p2.x)/2:p1.x;
camX=focusX-W*.35;if(camX<0)camX=0;if(camX>WORLD_W-W)camX=WORLD_W-W;
const targets=[p1];if(twoPlayer&&p2)targets.push(p2);
let nearest=targets[0],nDist=Math.abs(p1.x-pom.x);
for(const t of targets){const d=Math.abs(t.x-pom.x);if(d<nDist){nDist=d;nearest=t}}
const dist=nearest.x-pom.x;
if(nDist<200){pom.panic=40;pom.vx=dist>0?-3.9:3.9;pom.facing=pom.vx>0?1:-1;if(pom.y>=GROUND_Y-1&&(Math.random()<.04||nDist<55))pom.vy=JUMP*.85}
else if(pom.panic>0)pom.panic--;else{if(Math.random()<.01)pom.facing*=-1;pom.vx=pom.facing*(1.5+Math.sin(frame*.05)*.5)}
pom.vy+=GRAVITY;pom.x+=pom.vx;pom.y+=pom.vy;
if(pom.x<30){pom.x=30;pom.facing=1;pom.vx=Math.abs(pom.vx)}
if(pom.x>WORLD_W-30){pom.x=WORLD_W-30;pom.facing=-1;pom.vx=-Math.abs(pom.vx)}
let g=solidAt(pom.x,pom.y,pom.vy);if(g!==null&&pom.vy>=0){pom.y=g;pom.vy=0}
if(pom.y>GROUND_Y){pom.y=GROUND_Y;pom.vy=0}
for(const m of mushrooms){if(!m.active)continue;m.bob+=.15;if(m.vy!==0){m.vy+=GRAVITY*.5;m.y+=m.vy;if(m.y>=GROUND_Y){m.y=GROUND_Y;m.vy=0}const sg=solidAt(m.x,m.y,m.vy);if(sg!==null&&m.vy>=0){m.y=sg;m.vy=0}}}
particles=particles.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.2;p.life--;return p.life>0});
}
function draw(){
ctx.fillStyle=SKY;ctx.fillRect(0,0,W,H);
drawCloud(80-camX*.3,50);drawCloud(350-camX*.25,80);drawCloud(600-camX*.35,40);drawCloud(950-camX*.3,70);drawCloud(1300-camX*.28,55);drawCloud(1700-camX*.3,60);
drawHill(100-camX*.4,GROUND_Y,120,50,'#5a9a4a');drawHill(400-camX*.4,GROUND_Y,160,70,'#4a8a3a');drawHill(800-camX*.4,GROUND_Y,100,40,'#5a9a4a');drawHill(1200-camX*.4,GROUND_Y,140,60,'#4a8a3a');drawHill(1600-camX*.4,GROUND_Y,110,45,'#5a9a4a');
drawGround(camX);
for(const p of platforms)drawBrick(p.x-camX,p.y,Math.ceil(p.w/20));
drawPipe(700-camX,GROUND_Y-64,64);drawPipe(1400-camX,GROUND_Y-80,80);
[[200,250],[1000,180],[1600,220]].forEach(([bx,by])=>{const sx=bx-camX;if(sx>-30&&sx<W+30){ctx.fillStyle='#f0c030';ctx.fillRect(sx,by,24,24);ctx.fillStyle='#c09020';ctx.fillRect(sx,by,24,3);ctx.fillRect(sx,by,3,24);ctx.fillStyle='#5c3a10';ctx.font='14px "Press Start 2P"';ctx.fillText('?',sx+5,by+18)}});
for(const m of mushrooms){if(m.active)drawMushroom(m.x-camX,m.y,m.bob)}
drawPom(pom.x-camX,pom.y,pom.facing,animFrame);
if(p1)drawCorgi(p1.x-camX,p1.y,p1.facing,animFrame,p1.big,p1.color);
if(twoPlayer&&p2)drawCorgi(p2.x-camX,p2.y,p2.facing,animFrame,p2.big,p2.color);
for(const p of particles){ctx.globalAlpha=Math.min(1,p.life/20);ctx.fillStyle=p.color;ctx.fillRect(p.x-camX,p.y,4,4);ctx.globalAlpha=1}
if(running){const total=(p1?p1.catches:0)+(p2?p2.catches:0);if(total<5){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(W/2-110,10,220,22);ctx.fillStyle='#fff';ctx.font='10px "Press Start 2P"';ctx.textAlign='center';ctx.fillText('Atrapa 5! ('+total+'/5)',W/2,26);ctx.textAlign='left'}if(p1&&p1.big){ctx.fillStyle='#e52521';ctx.font='8px "Press Start 2P"';ctx.fillText('P1 BIG!',12,20)}if(p2&&p2.big){ctx.fillStyle='#6ec6ff';ctx.font='8px "Press Start 2P"';ctx.fillText('P2 BIG!',12,34)}}
}
function loop(ts){const dt=Math.min(.05,(ts-lastTime)/1000||.016);lastTime=ts;update(dt);draw();requestAnimationFrame(loop)}
window.addEventListener('keydown',e=>{keys[e.key]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.key==='r'||e.key==='R')resetGame(twoPlayer)});
window.addEventListener('keyup',e=>{keys[e.key]=false});
canvas.addEventListener('touchstart',e=>{e.preventDefault();const t=e.touches[0],rect=canvas.getBoundingClientRect();touchX=(t.clientX-rect.left)/rect.width*W;const ty=(t.clientY-rect.top)/rect.height*H;if(ty<H*.45&&p1&&p1.onGround){p1.vy=JUMP;p1.onGround=false}},{passive:false});
canvas.addEventListener('touchmove',e=>{e.preventDefault();const t=e.touches[0],rect=canvas.getBoundingClientRect();touchX=(t.clientX-rect.left)/rect.width*W},{passive:false});
canvas.addEventListener('touchend',()=>{touchX=null;keys['ArrowLeft']=false;keys['ArrowRight']=false});
setInterval(()=>{if(touchX===null)return;if(touchX<W*.4){keys['ArrowLeft']=true;keys['ArrowRight']=false}else if(touchX>W*.6){keys['ArrowRight']=true;keys['ArrowLeft']=false}else{keys['ArrowLeft']=false;keys['ArrowRight']=false}},50);
document.getElementById('btn1p').onclick=()=>resetGame(false);
document.getElementById('btn2p').onclick=()=>resetGame(true);
draw();requestAnimationFrame(loop);
