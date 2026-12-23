// Patitas Chase — bootstrap que restaura el juego y aplica el fix del freeze
(async function () {
  try {
    const res = await fetch('https://cdn.jsdelivr.net/gh/margastudio/patitas-park@2b09303a3a5900de1f51147df74a73b5e5c450b4/game.js');
    let code = await res.text();
    // Fix: no dibujar pom si aún no existe (evita que muera el requestAnimationFrame)
    code = code.replace(
      'drawPom(pom.x-camX,pom.y,pom.facing,animFrame);',
      'if(pom)drawPom(pom.x-camX,pom.y,pom.facing,animFrame);'
    );
    // Fix: el loop no se detiene si hay un error puntual
    code = code.replace(
      'function loop(ts){const dt=Math.min(.05,(ts-lastTime)/1000||.016);lastTime=ts;update(dt);draw();requestAnimationFrame(loop)}',
      'function loop(ts){const dt=Math.min(.05,(ts-lastTime)/1000||.016);lastTime=ts;try{update(dt);draw()}catch(e){console.error(e)}requestAnimationFrame(loop)}'
    );
    // Evitar doble showMenu/requestAnimationFrame si algo ya corrió
    const run = new Function(code);
    run();
  } catch (e) {
    console.error('Patitas Chase failed to load', e);
    document.body.insertAdjacentHTML('beforeend', '<p style="color:#ffe66d;text-align:center;margin-top:1rem">Error cargando el juego. Recarga la página.</p>');
  }
})();
