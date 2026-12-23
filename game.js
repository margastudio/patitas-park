// Patitas Chase — loads gzipped payload
(async function(){
  try {
    const [a,b] = await Promise.all([
      fetch('payload1.txt').then(r=>r.text()),
      fetch('payload2.txt').then(r=>r.text())
    ]);
    const b64 = a.trim()+b.trim();
    const bin = Uint8Array.from(atob(b64), c=>c.charCodeAt(0));
    const ds = new DecompressionStream('gzip');
    const stream = new Blob([bin]).stream().pipeThrough(ds);
    const text = await new Response(stream).text();
    (0,eval)(text);
  } catch(e) {
    console.error(e);
    document.body.insertAdjacentHTML('beforeend','<p style="color:#f66;text-align:center;margin-top:1rem">Error cargando el juego</p>');
  }
})();
