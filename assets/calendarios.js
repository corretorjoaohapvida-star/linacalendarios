'use strict';
(() => {
  const config=window.OFERTA_CONFIG||{},notice=document.getElementById('purchase-notice');let noticeTimer;
  const https=value=>{if(typeof value!=='string'||!value.trim())return null;try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.href:null;}catch{return null;}};
  document.querySelectorAll('[data-destino]').forEach(link=>{
    const target=https(config[link.dataset.destino]);
    if(target){link.href=target;link.removeAttribute('aria-disabled');}
    link.addEventListener('click',event=>{
      if(https(config[link.dataset.destino]))return;
      event.preventDefault();if(!notice)return;clearTimeout(noticeTimer);notice.textContent='As compras serão liberadas em breve. ♡';notice.hidden=false;noticeTimer=setTimeout(()=>notice.hidden=true,4500);
    });
  });
  const tabs=[...document.querySelectorAll('[data-inside-tab]')];
  const activate=(tab,focus=false)=>{tabs.forEach(item=>{const selected=item===tab;item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1;document.getElementById(item.getAttribute('aria-controls')).hidden=!selected;});if(focus)tab.focus();};
  tabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',event=>{
      let next;if(event.key==='ArrowRight')next=(index+1)%tabs.length;if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;
      if(next!==undefined){event.preventDefault();activate(tabs[next],true);}
    });
  });
  const player=document.getElementById('tutorial-player'),video=document.getElementById('tutorial-preview');
  if(!player||!video)return;
  const start=document.getElementById('tutorial-start'),controls=document.getElementById('tutorial-controls'),play=document.getElementById('tutorial-play'),sound=document.getElementById('tutorial-sound'),progress=document.getElementById('tutorial-progress'),time=document.getElementById('tutorial-time'),unlock=document.getElementById('tutorial-unlock'),status=document.getElementById('tutorial-status'),error=document.getElementById('tutorial-error');
  const duration=38.55;let started=false;
  const format=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  const sync=()=>{const d=Number.isFinite(video.duration)?video.duration:duration;progress.value=Math.min(100,video.currentTime/d*100);time.textContent=`${format(video.currentTime)} / ${format(Math.ceil(d))}`;};
  const run=async()=>{
    error.hidden=true;
    if(!video.getAttribute('src')){video.src=video.dataset.src;video.load();}
    start.hidden=true;unlock.hidden=true;controls.hidden=false;player.dataset.state='loading';
    try{await video.play();started=true;status.textContent='Prévia do tutorial. A aula completa acompanha o plano de R$24,90.';}
    catch{player.dataset.state='paused';start.hidden=false;error.hidden=false;}
  };
  start.addEventListener('click',run);
  play.addEventListener('click',()=>video.paused?run():video.pause());
  video.addEventListener('play',()=>{player.dataset.state='playing';start.hidden=true;play.textContent='Ⅱ';play.setAttribute('aria-label','Pausar prévia');});
  video.addEventListener('pause',()=>{if(video.ended)return;player.dataset.state='paused';play.textContent='▶';play.setAttribute('aria-label','Retomar prévia');});
  video.addEventListener('timeupdate',sync);video.addEventListener('loadedmetadata',sync);
  video.addEventListener('ended',()=>{player.dataset.state='ended';progress.value=100;controls.hidden=true;unlock.hidden=false;status.textContent='A prévia terminou. O tutorial completo está incluído no pack de R$24,90.';});
  video.addEventListener('error',()=>{error.hidden=false;start.hidden=false;player.dataset.state='error';});
  document.getElementById('tutorial-replay').addEventListener('click',()=>{video.currentTime=0;sync();run();});
  sound.addEventListener('click',()=>{video.muted=!video.muted;sound.textContent=video.muted?'Som desligado':'Som ligado';sound.setAttribute('aria-label',video.muted?'Ativar som':'Silenciar vídeo');});
  const fullscreen=document.getElementById('tutorial-fullscreen');
  if(player.requestFullscreen)fullscreen.addEventListener('click',()=>{const op=document.fullscreenElement?document.exitFullscreen():player.requestFullscreen();if(op&&op.catch)op.catch(()=>{});});else fullscreen.hidden=true;
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!video.paused)video.pause();});
})();
