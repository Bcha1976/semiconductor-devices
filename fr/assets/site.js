// Semiconductor Devices Physics website v2: navigator, reading progress, section filter, interactives loader.
(function(){
  var side=document.getElementById('side'), menu=document.getElementById('menu'), veil=document.getElementById('veil');
  function close(){side.classList.remove('open');document.body.style.overflow='';}
  if(menu&&side){
    menu.onclick=function(){side.classList.add('open');document.body.style.overflow='hidden';};
    side.querySelector('.side-close').onclick=close;
    if(veil)veil.onclick=close;
    side.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hash&&a.pathname===location.pathname)close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  }
  // in a chapter button, the title follows the link and the arrow folds
  [].forEach.call(document.querySelectorAll('.nc summary .nc-a'),function(a){
    a.addEventListener('click',function(e){e.stopPropagation();});
  });

  var inner=side&&side.querySelector('.side-in'), on=side&&side.querySelector('.nc.on');
  if(inner&&on&&side.querySelectorAll('.chaps>.nc').length>1){inner.scrollTop=Math.max(0,on.offsetTop-110);}

  // reading progress + current section
  var bar=document.getElementById('readbar'), prog=document.getElementById('prog'), progtxt=document.getElementById('progtxt');
  var links=[].slice.call(document.querySelectorAll('.nc.on .toc a'));
  var map={};links.forEach(function(a){map[decodeURIComponent(a.hash.slice(1))]=a;});
  var heads=[].slice.call(document.querySelectorAll('.course h2[id], .course .coursepart[id]')).filter(function(h){return map[h.id];});
  var last=null;
  function upd(){
    var d=document.documentElement, max=d.scrollHeight-window.innerHeight, f=max>0?Math.min(1,window.scrollY/max):0;
    if(bar)bar.style.width=(f*100)+'%';
    if(prog)prog.style.width=(f*100)+'%';
    if(progtxt)progtxt.textContent=Math.round(f*100)+'%';
    if(!heads.length)return;
    var y=140,cur=null;
    for(var i=0;i<heads.length;i++){if(heads[i].getBoundingClientRect().top<=y)cur=heads[i];}
    if(cur!==last){
      links.forEach(function(a){a.classList.remove('cur');});
      if(cur){var a=map[cur.id];a.classList.add('cur');
        if(inner&&window.innerWidth>980){var r=a.getBoundingClientRect(),R=inner.getBoundingClientRect();
          if(r.top<R.top+60||r.bottom>R.bottom-20)inner.scrollTop+=r.top-R.top-R.height/3;}}
      last=cur;
    }
  }
  window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();

  // filter the navigator
  var filt=document.getElementById('filter');
  if(filt){
    var chaps=[].slice.call(side.querySelectorAll('.chaps>.nc'));
    var saved=chaps.map(function(li){var d=li.querySelector('details');return d?d.open:false;});
    var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');};
    filt.addEventListener('input',function(){
      var q=norm(filt.value.trim());
      chaps.forEach(function(li,k){
        var d=li.querySelector('details'), items=[].slice.call(li.querySelectorAll('.toc li'));
        if(!q){li.classList.remove('hide');items.forEach(function(x){x.classList.remove('hide');});if(d)d.open=saved[k];return;}
        var any=false;
        items.forEach(function(x){if(x.classList.contains('tp'))return;
          var ok=norm(x.textContent).indexOf(q)>=0;x.classList.toggle('hide',!ok);if(ok)any=true;});
        items.forEach(function(x){if(!x.classList.contains('tp'))return;
          var self=norm(x.querySelector('.tp-h').textContent).indexOf(q)>=0;
          if(self)[].forEach.call(x.querySelectorAll('li'),function(y){y.classList.remove('hide');});
          var vis=self||[].some.call(x.querySelectorAll('li'),function(y){return !y.classList.contains('hide');});
          x.classList.toggle('hide',!vis);if(vis)any=true;});
        var hit=any||norm(li.querySelector('.nc-t').textContent).indexOf(q)>=0;
        li.classList.toggle('hide',!hit);
        if(d)d.open=any;
      });
    });
  }

  // exercises: open / fold all
  [].forEach.call(document.querySelectorAll('.ex-tools .tbtn'),function(b){
    b.onclick=function(){var open=b.getAttribute('data-act')==='open';
      [].forEach.call(document.querySelectorAll('.exo details'),function(d){d.open=open;});};
  });
  // open a folded block when a link points inside it
  function reveal(){if(!location.hash)return;var t=null;try{t=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch(e){}
    while(t){if(t.tagName==='DETAILS')t.open=true;t=t.parentElement;}}
  window.addEventListener('hashchange',reveal);reveal();

  // long inline formulas: scroll sideways inside the column
  function fit(){[].forEach.call(document.querySelectorAll('.course .katex'),function(k){
    if(k.parentElement.classList.contains('katex-display'))return;
    k.classList.remove('wide');var c=k.closest('p,li,td,div');if(!c)return;
    if(k.getBoundingClientRect().width>c.getBoundingClientRect().width)k.classList.add('wide');});}
  window.addEventListener('load',fit);window.addEventListener('resize',fit);

  // interactives: mount when they come near the screen
  var boxes=[].slice.call(document.querySelectorAll('.ix[data-ix]'));
  function mount(el){
    if(el.getAttribute('data-mounted'))return;var id=el.getAttribute('data-ix');
    if(!(window.IX&&window.IX[id]))return;
    el.setAttribute('data-mounted','1');el.innerHTML='';
    var keep=anchorKeep();
    try{window.IX[id](el);}catch(e){el.innerHTML='<div class="ix-loading">Cette animation interactive n’a pas pu démarrer.</div>';if(window.console)console.error(e);}
  }
  boxes.forEach(function(el){el.innerHTML='<div class="ix-loading">Chargement de l’animation interactive…</div>';});
  // keep a #hash target in place while interactives above it grow (first seconds after load)
  var t0=Date.now(), userMoved=false;
  ['wheel','touchstart','keydown','mousedown'].forEach(function(ev){window.addEventListener(ev,function(){userMoved=true;},{passive:true});});
  function anchorKeep(){
    if(!location.hash||userMoved||Date.now()-t0>6000)return null;
    var t=null;try{t=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch(e){}
    if(!t)return null;
    setTimeout(function(){document.documentElement.style.scrollBehavior='auto';t.scrollIntoView();document.documentElement.style.scrollBehavior='';},60);
    return t;
  }
  function start(){
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){mount(e.target);io.unobserve(e.target);}});},{rootMargin:'600px 0px'});
      boxes.forEach(function(el){io.observe(el);});
    }else boxes.forEach(mount);
  }
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
// Bilingual site: the language switch (EN | FR) opens the same page in the other language,
// at the section (or problem, or interactive) being read: labels are the same in both languages.
(function(){
  var a=document.querySelector('a.lang'); if(!a) return;
  function here(){
    var els=document.querySelectorAll('.main [id*=":"], .main .coursepart[id], .main section.tryit[id]'), cur=null;
    var lim=(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)+40;
    var best=-1e9;
    for(var i=0;i<els.length;i++){ if(!els[i].getClientRects().length) continue; var r=els[i].getBoundingClientRect(); if(r.top<=lim&&r.top>=best){best=r.top;cur=els[i];} }
    return cur?cur.id:'';
  }
  a.addEventListener('click',function(){
    var id=here(), base=a.getAttribute('href').split('#')[0];
    a.setAttribute('href', id?base+'#'+encodeURIComponent(id):base);
  });
})();
// Installable app: register the service worker (sw.js at the site root, one level above fr/)
// and drive the "Install app" button of the home pages.
(function(){
  var me=document.currentScript, root=me&&me.src?new URL('../../',me.src).href:null;
  if(root&&'serviceWorker' in navigator&&location.protocol!=='file:'){
    window.addEventListener('load',function(){navigator.serviceWorker.register(root+'sw.js',{scope:root}).catch(function(){});});
  }
  var btn=document.getElementById('pwa-install'), hint=document.getElementById('pwa-hint');
  if(!btn) return;
  // the Downloads page wraps the button in a box: it shows only while there is something to show
  var box=btn.closest('.install-box');
  if(box){ box.hidden=true; var sync=function(){box.hidden=btn.hidden&&(!hint||hint.hidden);};
    if(window.MutationObserver) new MutationObserver(sync).observe(btn.parentNode,{attributes:true,subtree:true,attributeFilter:['hidden']}); }
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if(standalone) return;
  var deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;btn.hidden=false;});
  window.addEventListener('appinstalled',function(){deferred=null;btn.hidden=true;if(hint)hint.hidden=true;});
  // iPhone / iPad: no install prompt in Safari, so the button shows how to add the site to the home screen
  var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(ios&&hint) btn.hidden=false;
  btn.addEventListener('click',function(){
    if(deferred){deferred.prompt();deferred.userChoice.then(function(c){if(c.outcome==='accepted')btn.hidden=true;deferred=null;});}
    else if(hint){hint.hidden=!hint.hidden;}
  });
})();
// Installed app: save the whole course of this language for offline use, in the background,
// as soon as the app is installed (and at its launches, at most once a day, to pick up new files),
// with a progress note; on Android, open PDFs from the saved copy.
(function(){
  var me=document.currentScript; if(!me||!me.src||!('serviceWorker' in navigator)) return;
  var root=new URL('../../',me.src).href;
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  var fr=location.href.indexOf(root+'fr/')===0, langRoot=fr?root+'fr/':root;
  var key='sdp-offline-v3-'+(fr?'fr':'en'), DAY=864e5;
  var toast=null, hideT=0;
  function say(t,ms){
    if(!toast){toast=document.createElement('div');toast.setAttribute('role','status');
      toast.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:99;background:#0f3b45;color:#fff;padding:10px 16px;border-radius:8px;font:600 14px system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.25);max-width:90vw;text-align:center';
      document.body.appendChild(toast);}
    clearTimeout(hideT); toast.textContent=t; toast.hidden=!t;
    if(t&&ms) hideT=setTimeout(function(){toast.hidden=true;},ms);
  }
  function ask(force){
    navigator.serviceWorker.ready.then(function(reg){
      var c=navigator.serviceWorker.controller||reg.active; if(!c) return;
      var last=0; try{last=+localStorage.getItem(key)||0;}catch(e){}
      if(!force&&Date.now()-last<DAY) return;
      c.postMessage({type:'warm',root:langRoot});
    });
  }
  navigator.serviceWorker.addEventListener('message',function(e){
    var d=e.data||{}; if(d.root!==langRoot) return;
    if(d.type==='warm-progress'){
      var pc=Math.min(99,Math.round(100*d.files/Math.max(d.total,1)));
      say((fr?'Enregistrement du cours pour l’utilisation hors ligne… ':'Saving the course for offline use… ')+pc+' %');
    }else if(d.type==='warm-done'){
      try{localStorage.setItem(key,String(Date.now()));}catch(err){}
      if(d.fresh) say(fr?'Cours enregistré : il s’ouvre maintenant sans connexion.':'Course saved: it now opens without a connection.',5000);
    }
  });
  // right after installing (the page that installed the app saves the course at once)
  window.addEventListener('appinstalled',function(){ask(true);});
  if(!standalone) return;
  if(navigator.serviceWorker.controller) window.addEventListener('load',function(){setTimeout(function(){ask(false);},1000);});
  else navigator.serviceWorker.addEventListener('controllerchange',function(){ask(false);});

  // Android: Chrome hands PDFs to its download manager, which cannot see the saved copy.
  // Fetch the PDF through the app instead and hand the file to the phone's PDF viewer.
  if(!/Android/i.test(navigator.userAgent)) return;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
    var u=new URL(a.getAttribute('href'),location.href);
    if(u.origin!==location.origin||!/\.pdf$/i.test(u.pathname)) return;
    e.preventDefault();
    say(fr?'Ouverture du PDF…':'Opening the PDF…');
    fetch(u.href).then(function(r){if(!r.ok)throw 0;return r.blob();}).then(function(b){
      var x=document.createElement('a'), obj=URL.createObjectURL(new Blob([b],{type:'application/pdf'}));
      x.href=obj; x.download=decodeURIComponent(u.pathname.split('/').pop()); document.body.appendChild(x); x.click(); x.remove();
      setTimeout(function(){URL.revokeObjectURL(obj);},60000); say('');
    }).catch(function(){
      say(fr?'Ce PDF n’est pas encore enregistré : ouvrez-le une fois avec une connexion.':'This PDF is not saved yet: open it once while online.',4000);
    });
  });
})();
