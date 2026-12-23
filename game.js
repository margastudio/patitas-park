// Patitas Chase — patched runtime
(async function () {
  const res = await fetch('https://cdn.jsdelivr.net/gh/margastudio/patitas-park@2b09303a3a5900de1f51147df74a73b5e5c450b4/game.js');
  let code = await res.text();
  const R = (a, b) => { if (!code.includes(a)) console.warn('patch miss', a.slice(0, 60)); code = code.split(a).join(b); };

  // freeze fix
  R('drawPom(pom.x-camX,pom.y,pom.facing,animFrame);', 'if(pom)drawPom(pom.x-camX,pom.y,pom.facing,animFrame);');
  R('function loop(ts){const dt=Math.min(.05,(ts-lastTime)/1000||.016);lastTime=ts;update(dt);draw();requestAnimationFrame(loop)}',
    'function loop(ts){const dt=Math.min(.05,(ts-lastTime)/1000||.016);lastTime=ts;try{update(dt);draw()}catch(e){console.error(e)}requestAnimationFrame(loop)}');

  // state vars
  R("let selectedDog='corgi',screen='menu',audioCtx=null,musicOn=true,levelIdx=0,lives=3,invuln=0;",
    "let selectedDog='corgi',selectedDog2='corgi_dark',screen='menu',audioCtx=null,musicOn=true,levelIdx=0,lives=6,lives2=6,invuln=0,invuln2=0,selectStep=1;");

  // makePlayer
  R("function makePlayer(x,dogKey){return{x,y:GROUND_Y,vx:0,vy:0,onGround:true,facing:1,big:false,bigTimer:0,score:0,catches:0,dog:dogKey||selectedDog}}",
    "function makePlayer(x,dogKey){return{x,y:GROUND_Y,vx:0,vy:0,onGround:true,facing:1,big:false,bigTimer:0,score:0,catches:0,dog:dogKey||selectedDog,dead:false}}");

  // resetGame 6 lives
  R("function resetGame(mode2p){twoPlayer=!!mode2p;levelIdx=0;lives=3;totalCatches=0;startLevel(0,false)}",
    "function resetGame(mode2p){twoPlayer=!!mode2p;levelIdx=0;lives=6;lives2=6;totalCatches=0;startLevel(0,false)}");

  // startLevel — p2 dog + keep p2 score + invuln2
  R("p2=twoPlayer?makePlayer(140,'corgi_dark'):null;",
    "p2=twoPlayer?makePlayer(140,selectedDog2):null;if(keepScore&&p2){p2.score=typeof prevScore2==='number'?prevScore2:0;p2.catches=typeof prevCatches2==='number'?prevCatches2:0}");
  R("const prevScore=keepScore&&p1?p1.score:0,prevCatches=keepScore&&p1?p1.catches:0;",
    "const prevScore=keepScore&&p1?p1.score:0,prevCatches=keepScore&&p1?p1.catches:0,prevScore2=keepScore&&p2?p2.score:0,prevCatches2=keepScore&&p2?p2.catches:0;");
  R("invuln=0;screen='play';",
    "invuln=0;invuln2=0;screen='play';");
  R("document.getElementById('p2scoreWrap').style.display=twoPlayer?'':'none';",
    "document.getElementById('p2scoreWrap').style.display=twoPlayer?'':'none';const _l2=document.getElementById('lives2Wrap');if(_l2)_l2.style.display=twoPlayer?'':'none';");

  // hurtPlayer per-player
  R("function hurtPlayer(pl){if(invuln>0)return;if(pl.big){pl.big=false;pl.bigTimer=0;invuln=90;playHurtSfx();return}lives--;invuln=90;playHurtSfx();updateHUD();if(lives<=0){showEnd(false);return}pl.vy=-6;pl.vx=pl.facing*-3}",
    "function hurtPlayer(pl){if(!pl||pl.dead)return;const isP2=(p2&&pl===p2);if(isP2){if(invuln2>0)return;if(pl.big){pl.big=false;pl.bigTimer=0;invuln2=90;playHurtSfx();return}lives2--;invuln2=90;playHurtSfx();updateHUD();if(lives2<=0){pl.dead=true;if(!p1||p1.dead||lives<=0)showEnd(false);return}pl.vy=-6;pl.vx=pl.facing*-3}else{if(invuln>0)return;if(pl.big){pl.big=false;pl.bigTimer=0;invuln=90;playHurtSfx();return}lives--;invuln=90;playHurtSfx();updateHUD();if(lives<=0){pl.dead=true;if(!twoPlayer||!p2||p2.dead||lives2<=0)showEnd(false);return}pl.vy=-6;pl.vx=pl.facing*-3}}");

  // HUD
  R("const lf=document.getElementById('lives');if(lf)lf.textContent=lives}",
    "const lf=document.getElementById('lives');if(lf)lf.textContent=Math.max(0,lives);const lf2=document.getElementById('lives2');if(lf2)lf2.textContent=Math.max(0,lives2)}");

  // invuln2 tick
  R("if(invuln>0)invuln--;", "if(invuln>0)invuln--;if(invuln2>0)invuln2--;");

  // skip dead players
  R("updatePlayer(p1,keys['ArrowLeft'],keys['ArrowRight'],keys['ArrowUp']||keys['z']||keys['Z']);if(twoPlayer&&p2)updatePlayer(p2,keys['a']||keys['A'],keys['d']||keys['D'],keys['w']||keys['W']||keys[' ']);",
    "if(p1&&!p1.dead)updatePlayer(p1,keys['ArrowLeft'],keys['ArrowRight'],keys['ArrowUp']||keys['z']||keys['Z']);if(twoPlayer&&p2&&!p2.dead)updatePlayer(p2,keys['a']||keys['A'],keys['d']||keys['D'],keys['w']||keys['W']||keys[' ']);");

  R("if(p1&&(invuln<=0||frame%4<2))drawDog(p1.x-camX,p1.y,p1.facing,animFrame,p1.big,p1.dog);if(twoPlayer&&p2)drawDog(p2.x-camX,p2.y,p2.facing,animFrame,p2.big,p2.dog);",
    "if(p1&&!p1.dead&&(invuln<=0||frame%4<2))drawDog(p1.x-camX,p1.y,p1.facing,animFrame,p1.big,p1.dog);if(twoPlayer&&p2&&!p2.dead&&(invuln2<=0||frame%4<2))drawDog(p2.x-camX,p2.y,p2.facing,animFrame,p2.big,p2.dog);");

  // camera focus
  R("const focusX=twoPlayer&&p2?(p1.x+p2.x)/2:p1.x;",
    "const focusX=twoPlayer&&p2&&!p2.dead&&p1&&!p1.dead?(p1.x+p2.x)/2:(p1&&!p1.dead?p1.x:(p2?p2.x:camX));");

  // buttons
  R("o.querySelector('.btns').innerHTML='<button id=\"btnNext\">SIGUIENTE NIVEL</button>';",
    "o.querySelector('.btns').innerHTML='<button id=\"btnNext\" class=\"secondary\">NEXT LEVEL</button>';");
  R("o.querySelector('.btns').innerHTML='<button id=\"btnAgain\">OTRA VEZ</button><button id=\"btnMenu\" class=\"secondary\">MENU</button>';",
    "o.querySelector('.btns').innerHTML='<button id=\"btnAgain\">TRY AGAIN</button><button id=\"btnMenu\" class=\"secondary\">MENU</button>';");

  const run = new Function(code + `\n
    const _origShowSelect = showSelect;
    showSelect = function(){
      screen='select'; selectStep=1;
      document.getElementById('overlay').classList.add('hidden');
      document.getElementById('selectScreen').classList.remove('hidden');
      renderDogGridPatched();
    };
    function renderDogGridPatched(){
      const grid=document.getElementById('dogGrid'); grid.innerHTML='';
      const title=document.querySelector('#selectScreen h2');
      const current = selectStep===1 ? selectedDog : selectedDog2;
      title.textContent = twoPlayer ? (selectStep===1 ? 'P1 — ELEGIR PERRO' : 'P2 — ELEGIR PERRO') : 'ELEGIR PERRO';
      Object.keys(DOGS).forEach(key=>{
        const d=DOGS[key];
        const btn=document.createElement('button');
        btn.className='dog-btn'+(key===current?' selected':'');
        btn.innerHTML='<canvas width="64" height="56"></canvas><span>'+d.name+'</span>';
        btn.onclick=()=>{
          if(selectStep===1) selectedDog=key; else selectedDog2=key;
          document.querySelectorAll('.dog-btn').forEach(b=>b.classList.remove('selected'));
          btn.classList.add('selected');
        };
        grid.appendChild(btn);
        const c=btn.querySelector('canvas'), octx=c.getContext('2d');
        octx.imageSmoothingEnabled=false;
        const body=d.color,ear=d.ear,leg=d.leg,belly=d.belly,s=2.2,ox=32,oy=42;
        function rp(x,y,w,h,col){octx.fillStyle=col;octx.fillRect(Math.floor(ox+x),Math.floor(oy+y),w,h)}
        rp(-8*s,-10*s,16*s,10*s,body);rp(-5*s,-6*s,10*s,6*s,belly);rp(-6*s,-16*s,12*s,8*s,body);
        rp(-2*s,-12*s,7*s,4*s,belly);rp(3*s,-12*s,3*s,2*s,'#2a1a0a');rp(-3*s,-15*s,2*s,2*s,'#1a1a1a');rp(1*s,-15*s,2*s,2*s,'#1a1a1a');
        rp(-7*s,-20*s,4*s,5*s,ear);rp(3*s,-20*s,4*s,5*s,ear);
        rp(-7*s,0,3*s,5*s,leg);rp(-2*s,0,3*s,5*s,leg);rp(2*s,0,3*s,5*s,leg);rp(6*s,0,3*s,5*s,leg);
        if(d.spots){rp(-4*s,-8*s,2*s,2*s,'#1a1a1a');rp(2*s,-5*s,2*s,2*s,'#1a1a1a')}
      });
      const startBtn=document.getElementById('btnStart');
      if(twoPlayer && selectStep===1){
        startBtn.textContent='SIGUIENTE (P2)';
        startBtn.onclick=()=>{ selectStep=2; renderDogGridPatched(); };
      } else {
        startBtn.textContent='JUGAR!';
        startBtn.onclick=()=>{ initAudio(); if(audioCtx.state==='suspended') audioCtx.resume(); resetGame(twoPlayer); };
      }
      document.getElementById('btnBack').onclick=()=>{
        if(twoPlayer && selectStep===2){ selectStep=1; renderDogGridPatched(); }
        else showMenu();
      };
    }
  `);
  run();
})().catch(e => {
  console.error('Patitas Chase failed to load', e);
});
