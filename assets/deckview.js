// Slides page: a list of decks; a click shows the deck inside the page, with Previous / Next deck.
// Computers show the PDF in the browser's own viewer; phones and tablets (Android, iPhone, iPad) cannot
// embed a PDF, so the pages are drawn with PDF.js (bundled in assets/pdfjs, also works offline in the app).
(function(){
  var list=document.getElementById('dk-listwrap'), view=document.getElementById('dk-view'); if(!list||!view) return;
  var me=document.currentScript, base=me&&me.src?new URL('./',me.src).href:'assets/';
  var keys=[].slice.call(list.querySelectorAll('a[data-deck]'));
  var decks=keys.map(function(a){return {n:a.getAttribute('data-deck'),pdf:a.getAttribute('data-pdf'),
    k:a.querySelector('.n').textContent,t:a.querySelector('b').textContent};});
  var body=document.getElementById('dk-body'), title=document.getElementById('dk-title');
  var prev=document.getElementById('dk-prev'), next=document.getElementById('dk-next');
  var mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(navigator.pdfViewerEnabled===false) mobile=true; // no built-in PDF viewer: draw the pages ourselves
  var job=0, title0=document.title;

  function idx(){var m=/^#deck(\d+)$/.exec(location.hash);if(!m)return -1;
    for(var i=0;i<decks.length;i++)if(decks[i].n===m[1])return i;return -1;}
  function show(){
    var i=idx(); job++;
    if(i<0){view.hidden=true;list.hidden=false;document.body.classList.remove('dk-on');body.innerHTML='';document.title=title0;return;}
    var d=decks[i]; list.hidden=true; view.hidden=false; document.body.classList.add('dk-on');
    title.innerHTML='<small></small>';title.firstChild.textContent=d.k;title.appendChild(document.createTextNode(d.t));
    document.title=d.k+' · '+title0;
    side(prev,decks[i-1]); side(next,decks[i+1]);
    body.innerHTML='';
    if(mobile) draw(d.pdf); else {
      var f=document.createElement('iframe'); f.className='dk-frame'; f.title=d.k+' · '+d.t;
      f.src=d.pdf+'#view=FitH&pagemode=none'; body.appendChild(f);
    }
    window.scrollTo(0,0);
  }
  function side(a,d){ if(!d){a.classList.add('off');a.removeAttribute('href');return;}
    a.classList.remove('off'); a.href='#deck'+d.n; a.querySelector('b').textContent=d.k+' · '+d.t; }
  function msg(t){var p=document.createElement('div');p.className='dk-msg';p.textContent=t;return p;}

  // PDF.js, loaded only when needed
  var lib=null;
  function pdfjs(){
    if(lib) return lib;
    lib=new Promise(function(ok,ko){var s=document.createElement('script');s.src=base+'pdfjs/pdf.min.js';
      s.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc=base+'pdfjs/pdf.worker.min.js';ok(window.pdfjsLib);};
      s.onerror=ko;document.head.appendChild(s);});
    return lib;
  }
  function draw(url){
    var my=job, box=document.createElement('div'); box.className='dk-pages'; body.appendChild(box);
    var wait=msg(view.getAttribute('data-load')); box.appendChild(wait);
    pdfjs().then(function(L){return L.getDocument({url:url,isEvalSupported:false,disableRange:true,disableStream:true}).promise;}).then(function(doc){
      if(my!==job) return;
      box.removeChild(wait);
      var pending=[];
      for(var p=1;p<=doc.numPages;p++){var c=document.createElement('canvas');c.setAttribute('data-p',p);c.style.aspectRatio='16/9';box.appendChild(c);pending.push(c);}
      function render(c){ if(c.getAttribute('data-done')) return; c.setAttribute('data-done','1');
        doc.getPage(+c.getAttribute('data-p')).then(function(pg){
          if(my!==job) return;
          var w=box.clientWidth||window.innerWidth, v1=pg.getViewport({scale:1}), dpr=Math.min(window.devicePixelRatio||1,2);
          var v=pg.getViewport({scale:w*dpr/v1.width}); c.width=Math.round(v.width); c.height=Math.round(v.height); c.style.aspectRatio=v1.width+'/'+v1.height;
          return pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;
        }).catch(function(){});
      }
      if('IntersectionObserver' in window){
        var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){render(e.target);io.unobserve(e.target);}});},{rootMargin:'800px 0px'});
        pending.forEach(function(c){io.observe(c);});
      } else pending.forEach(render);
    }).catch(function(){ if(my!==job) return; box.innerHTML=''; box.appendChild(msg(view.getAttribute('data-fail'))); });
  }
  window.addEventListener('hashchange',show); show();
})();

// Full-screen slideshow: one slide at a time, filling the screen (computers, Android, iPad;
// on iPhone, where web pages cannot go full screen, it fills the browser window).
// Next: click or tap the right half, →, Space, Page Down, swipe left. Previous: left half, ←, swipe right. Esc or × closes.
(function(){
  var view=document.getElementById('dk-view'), head=view&&view.querySelector('.dk-head'); if(!head) return;
  var me=document.currentScript, base=me&&me.src?new URL('./',me.src).href:'assets/';
  var fr=(document.documentElement.lang||'').slice(0,2)==='fr';
  var L={play:fr?'Diaporama plein écran':'Full-screen slideshow',close:fr?'Fermer':'Close',load:view.getAttribute('data-load')||'…',fail:view.getAttribute('data-fail')||''};
  var btn=document.createElement('button'); btn.type='button'; btn.className='k3d wide go dk-play';
  btn.innerHTML='<span class="k3d-i"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/><path d="M10 9l5 3-5 3z"/></svg></span><span>'+L.play+'</span>';
  head.appendChild(btn);
  function pdfjs(){
    if(window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise(function(ok,ko){var s=document.createElement('script');s.src=base+'pdfjs/pdf.min.js';
      s.onload=function(){window.pdfjsLib.GlobalWorkerOptions.workerSrc=base+'pdfjs/pdf.worker.min.js';ok(window.pdfjsLib);};s.onerror=ko;document.head.appendChild(s);});
  }
  function current(){var m=/^#deck(\d+)$/.exec(location.hash); if(!m) return null;
    var a=document.querySelector('#dk-listwrap a[data-deck="'+m[1]+'"]'); return a&&a.getAttribute('data-pdf');}
  var ov=null, doc=null, page=1, job=0, cv, cnt, note;
  function build(){
    ov=document.createElement('div'); ov.className='dk-show'; ov.tabIndex=-1;
    ov.innerHTML='<canvas></canvas><div class="dk-show-n"></div><button type="button" class="dk-show-x" aria-label="'+L.close+'">×</button><div class="dk-show-msg"></div>';
    cv=ov.querySelector('canvas'); cnt=ov.querySelector('.dk-show-n'); note=ov.querySelector('.dk-show-msg');
    ov.querySelector('.dk-show-x').addEventListener('click',function(e){e.stopPropagation();close();});
    ov.addEventListener('click',function(e){ if(e.target.closest('.dk-show-x')) return; go(e.clientX<window.innerWidth/2?-1:1); });
    var x0=null; ov.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
    ov.addEventListener('touchend',function(e){ if(x0==null) return; var dx=e.changedTouches[0].clientX-x0; x0=null;
      if(Math.abs(dx)>40){e.preventDefault(); go(dx<0?1:-1);} });
    document.body.appendChild(ov);
  }
  function render(){
    if(!doc) return; var my=++job;
    doc.getPage(page).then(function(pg){ if(my!==job) return;
      var v1=pg.getViewport({scale:1}), W=window.innerWidth, H=window.innerHeight, s=Math.min(W/v1.width,H/v1.height), dpr=Math.min(window.devicePixelRatio||1,2);
      var v=pg.getViewport({scale:s*dpr}); cv.width=Math.round(v.width); cv.height=Math.round(v.height);
      cv.style.width=Math.round(v1.width*s)+'px'; cv.style.height=Math.round(v1.height*s)+'px';
      cnt.textContent=page+' / '+doc.numPages;
      return pg.render({canvasContext:cv.getContext('2d'),viewport:v}).promise;
    }).catch(function(){});
  }
  function go(d){ if(!doc) return; var p=Math.min(doc.numPages,Math.max(1,page+d)); if(p!==page){page=p;render();} }
  function key(e){ if(!ov||ov.hidden) return;
    if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '||e.key==='Enter'){e.preventDefault();go(1);}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'||e.key==='Backspace'){e.preventDefault();go(-1);}
    else if(e.key==='Home'){e.preventDefault();page=1;render();}
    else if(e.key==='End'&&doc){e.preventDefault();page=doc.numPages;render();}
    else if(e.key==='Escape') close(); }
  function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement;}
  function open(){
    var url=current(); if(!url) return;
    if(!ov) build(); ov.hidden=false; document.documentElement.classList.add('dk-showing');
    cv.width=0; cnt.textContent=''; note.textContent=L.load; page=1; doc=null;
    var rq=ov.requestFullscreen||ov.webkitRequestFullscreen; if(rq){try{var r=rq.call(ov); if(r&&r.catch) r.catch(function(){});}catch(x){}}
    ov.focus();
    pdfjs().then(function(Lb){return Lb.getDocument({url:url,isEvalSupported:false,disableRange:true,disableStream:true}).promise;})
      .then(function(d){doc=d; note.textContent=''; render();})
      .catch(function(){note.textContent=L.fail;});
  }
  function close(){
    if(!ov||ov.hidden) return; ov.hidden=true; doc=null; job++; document.documentElement.classList.remove('dk-showing');
    if(fsEl()){var ex=document.exitFullscreen||document.webkitExitFullscreen; try{var r=ex.call(document); if(r&&r.catch) r.catch(function(){});}catch(x){}}
  }
  btn.addEventListener('click',open);
  document.addEventListener('keydown',key);
  ['fullscreenchange','webkitfullscreenchange'].forEach(function(t){document.addEventListener(t,function(){ if(!fsEl()&&ov&&!ov.hidden&&(ov.requestFullscreen||ov.webkitRequestFullscreen)) close(); else render(); });});
  window.addEventListener('resize',function(){ if(ov&&!ov.hidden) render(); });
  window.addEventListener('hashchange',close);
})();
