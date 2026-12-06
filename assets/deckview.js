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
