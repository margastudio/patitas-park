(async function(){
try{
const n=12;
const ts=await Promise.all(Array.from({length:n},(_,i)=>fetch('c'+i+'.txt').then(r=>r.text())));
const b64=ts.map(t=>t.trim()).join('');
const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
const text=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
(0,eval)(text);
}catch(e){console.error(e);document.body.innerHTML+='<p style="color:#f66">Error: '+e.message+'</p>';}
})();