// Patitas Chase
(async function(){
  try {
    const urls=['pl0.txt','pl1.txt','pl2.txt','pl3.txt'];
    const texts=await Promise.all(urls.map(u=>fetch(u).then(r=>r.text())));
    const b64=texts.map(t=>t.trim()).join('');
    const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
    const ds=new DecompressionStream('gzip');
    const stream=new Blob([bin]).stream().pipeThrough(ds);
    const text=await new Response(stream).text();
    (0,eval)(text);
  } catch(e) {
    console.error(e);
    document.body.insertAdjacentHTML('beforeend','<p style="color:#f66;text-align:center">Error: '+e.message+'</p>');
  }
})();
