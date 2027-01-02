// Override drawDog / drawPom with 3D-rendered sprites (CC BY Sketchfab)
(function(){
  const SPRITES={};
  function load(){
    return Promise.all([
      fetch('corgi.b64').then(r=>r.text()).then(t=>{
        const img=new Image(); img.src='data:image/png;base64,'+t.trim();
        return new Promise(res=>{img.onload=()=>{SPRITES.corgi=img;res();};img.onerror=res;});
      }),
      fetch('pom.b64').then(r=>r.text()).then(t=>{
        const img=new Image(); img.src='data:image/png;base64,'+t.trim();
        return new Promise(res=>{img.onload=()=>{SPRITES.pom=img;res();};img.onerror=res;});
      })
    ]);
  }
  function boot(){
    load().then(()=>{
      if(typeof drawDog==='function'){
        const _dog=drawDog;
        drawDog=function(x,y,facing,frame,big,dogKey){
          const img=SPRITES.corgi;
          if(img&&img.complete&&img.naturalWidth){
            const ctx=document.getElementById('game').getContext('2d');
            ctx.save();
            ctx.translate(Math.floor(x),Math.floor(y));
            if(facing<0)ctx.scale(-1,1);
            const bounce=(frame%8<4)?0:1;
            const L=big?2.1:1.0;
            const h=36,w=Math.floor(34*L);
            if(dogKey==='corgi_dark')ctx.filter='brightness(0.55) saturate(0.7)';
            else if(dogKey==='golden')ctx.filter='sepia(0.25) saturate(1.2)';
            ctx.drawImage(img,-w/2,-h+bounce,w,h);
            ctx.filter='none';
            ctx.restore();
            return;
          }
          return _dog(x,y,facing,frame,big,dogKey);
        };
      }
      if(typeof drawPom==='function'){
        const _pom=drawPom;
        drawPom=function(x,y,facing,frame){
          const img=SPRITES.pom;
          if(img&&img.complete&&img.naturalWidth){
            const ctx=document.getElementById('game').getContext('2d');
            ctx.save();
            ctx.translate(Math.floor(x),Math.floor(y));
            if(facing<0)ctx.scale(-1,1);
            const bounce=(frame%8<4)?0:1;
            ctx.drawImage(img,-17,-32+bounce,34,32);
            ctx.restore();
            return;
          }
          return _pom(x,y,facing,frame);
        };
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(boot,50));
  else setTimeout(boot,50);
})();
