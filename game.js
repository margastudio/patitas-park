// Patitas Chase — bootstrap: carga juego + fixes
(async function () {
  try {
    const res = await fetch('https://cdn.jsdelivr.net/gh/margastudio/patitas-park@2b09303a3a5900de1f51147df74a73b5e5c450b4/game.js');
    let code = await res.text();
    // Fix freeze: no dibujar pom si no existe
    code = code.replace(
      'drawPom(pom.x-camX,pom.y,pom.facing,animFrame);',
      'if(pom)drawPom(pom.x-camX,pom.y,pom.facing,animFrame);'
    );
    // Fix: loop no muere con un error
    code = code.replace(
      'function loop(ts){const dt=Math.min(.05,(ts-lastTime)/1000||.016);lastTime=ts;try{update(dt);draw()}catch(e){console.error(e)}requestAnimationFrame(loop)}'.replace('try{update', 'update').replace('}catch(e){console.error(e)}', ';'),
      'function loop(ts){const dt=Math.min(.05,(ts-lastTime)/1000||.016);lastTime=ts;try{update(dt);draw()}catch(e){console.error(e)}requestAnimationFrame(loop)}'
    );
    // NEXT LEVEL verde
    code = code.replace(
      "o.querySelector('.btns').innerHTML='<button id=\"btnNext\">SIGUIENTE NIVEL</button>';",
      "o.querySelector('.btns').innerHTML='<button id=\"btnNext\" class=\"secondary\">NEXT LEVEL</button>';"
    );
    // TRY AGAIN rojo (botón primario) en game over / tiempo
    code = code.replace(
      "o.querySelector('.btns').innerHTML='<button id=\"btnAgain\">OTRA VEZ</button><button id=\"btnMenu\" class=\"secondary\">MENU</button>';",
      "o.querySelector('.btns').innerHTML='<button id=\"btnAgain\">TRY AGAIN</button><button id=\"btnMenu\" class=\"secondary\">MENU</button>';"
    );
    const run = new Function(code);
    run();
  } catch (e) {
    console.error('Patitas Chase failed to load', e);
    document.body.insertAdjacentHTML('beforeend', '<p style="color:#ffe66d;text-align:center;margin-top:1rem">Error cargando el juego. Recarga la página.</p>');
  }
})();
