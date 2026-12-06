// Main menu (3D keys), phone "☰ Menu", Quiz pop, reference popups and "Back to where I was".
// Same file on the SDP and EA1 sites (EN and FR): texts follow <html lang>.
(function(){
  var fr=(document.documentElement.lang||'').slice(0,2)==='fr';
  var T=fr?{close:'Fermer',go:'Aller à cet endroit',back:'Retour où j’étais',more:'… (suite dans le texte)',err:'Aperçu indisponible hors ligne.'}
          :{close:'Close',go:'Go there',back:'Back to where I was',more:'… (continues in the text)',err:'Preview not available offline.'};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd=document.querySelector('.hd'), root=document.documentElement;

  // header height -> --topH (sticky side panel, anchor offsets)
  function topH(){ if(!hd) return; var h=hd.querySelector('.top'), n=hd.querySelector('.hd-nav');
    root.style.setProperty('--topH',((h?h.offsetHeight:0)+(n?n.offsetHeight:0))+'px'); }
  topH(); window.addEventListener('resize',topH); window.addEventListener('load',topH);

  // the language pill keeps the place in the page (same anchors in both languages)
  var lp=document.querySelector('.top a.lang');
  if(lp) lp.addEventListener('click',function(){if(location.hash&&lp.href.indexOf('#')<0)lp.href=lp.href+location.hash;});

  // phone: "☰ Menu" opens the 8 keys
  var mb=hd&&hd.querySelector('.mnav');
  if(mb){
    function setOpen(o){hd.classList.toggle('open',o);mb.setAttribute('aria-expanded',o?'true':'false');}
    mb.addEventListener('click',function(e){e.stopPropagation();setOpen(!hd.classList.contains('open'));});
    document.addEventListener('click',function(e){if(hd.classList.contains('open')&&!e.target.closest('.nav3d'))setOpen(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
    window.addEventListener('resize',function(){if(window.innerWidth>760)setOpen(false);});
  }
  // keys: visible press on touch (the :active state is too short on phones)
  document.addEventListener('pointerdown',function(e){var k=e.target.closest&&e.target.closest('.k3d');if(k)k.classList.add('press');});
  ['pointerup','pointercancel','pointerleave'].forEach(function(t){document.addEventListener(t,function(){
    [].forEach.call(document.querySelectorAll('.k3d.press'),function(k){k.classList.remove('press');});},true);});

  // Quiz: the ? icon pops once at load, then about every 30 s, and when the end of a chapter comes into view
  function pop(){ if(reduce) return;
    [].forEach.call(document.querySelectorAll('.k3d-i[data-pop]'),function(i){
      i.classList.remove('pop'); void i.offsetWidth; i.classList.add('pop'); }); }
  [].forEach.call(document.querySelectorAll('.k3d-i[data-pop]'),function(i){i.addEventListener('animationend',function(){i.classList.remove('pop');});});
  setTimeout(pop,900); setInterval(function(){if(!document.hidden)pop();},30000);
  var end=document.querySelector('.chap-end');
  if(end&&'IntersectionObserver' in window){var seen=false;
    new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen){seen=true;pop();}else if(!e.isIntersecting)seen=false;});},{threshold:.4}).observe(end);}

  // ---- "Back to where I was": shown after any jump inside the page ----
  var back=null, backY=null, backT=0, backUrl=null;
  function showBack(y){
    backY=y;
    if(!back){back=document.createElement('button');back.type='button';back.className='backto';
      back.innerHTML='<span>↩ '+T.back+'</span><span class="bx" aria-label="'+T.close+'">×</span>';
      back.addEventListener('click',function(e){
        if(!e.target.closest('.bx')&&backUrl){var b=backUrl;backUrl=null;back.hidden=true;
          try{sessionStorage.setItem('k3d-restore',JSON.stringify({u:b.u.split('#')[0],y:b.y,t:Date.now()}));}catch(x){}
          location.href=b.u;return;}
        if(!e.target.closest('.bx')&&backY!=null){root.style.scrollBehavior='auto';window.scrollTo(0,backY);root.style.scrollBehavior='';}
        back.hidden=true;backY=null;backUrl=null;});
      document.body.appendChild(back);}
    back.hidden=false; backT=Date.now();
  }
  // same-page links that are not popups (side panel, lists of sections): remember where we were;
  // a link to a precise place (#…) of another course page: that page offers the way back
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a||a.classList.contains('refpop')||a.closest('.dk-list,.dk-pn')) return;
    var u; try{u=new URL(a.getAttribute('href'),location.href);}catch(x){return;}
    if(u.pathname===location.pathname&&u.hash){var y=window.scrollY;setTimeout(function(){if(Math.abs(window.scrollY-y)>300)showBack(y);},450);}
    else if(u.origin===location.origin&&u.hash&&!a.closest('.hd,.chap-end')){try{sessionStorage.setItem('k3d-from',JSON.stringify({u:location.href,y:window.scrollY,t:Date.now()}));}catch(x){}}
  });
  try{
    var f=JSON.parse(sessionStorage.getItem('k3d-from')||'null'); sessionStorage.removeItem('k3d-from');
    if(f&&location.hash&&Date.now()-f.t<20000&&f.u.split('#')[0]!==location.href.split('#')[0]){showBack(null);backUrl=f;}
    var r=JSON.parse(sessionStorage.getItem('k3d-restore')||'null'); sessionStorage.removeItem('k3d-restore');
    if(r&&Date.now()-r.t<20000&&r.u===location.href.split('#')[0]){
      var go=function(){root.style.scrollBehavior='auto';window.scrollTo(0,r.y);root.style.scrollBehavior='';};
      go(); window.addEventListener('load',function(){setTimeout(go,60);});}
  }catch(x){}

  // ---- reference popups ----
  var main=document.querySelector('.main'); if(!main) return;
  var coursePage=/(^|\/)(ch\d+|annex[A-Z]|ann[A-Z]|chap\d+|chapitre\d+|bibliographie)\.html$/i;
  function isRef(a){
    if(a.closest('.side,.toc,.chap-end,.pn,.hd,nav,.btn,.chip,.k3d,.ev-list,.qz-modes,.dk-list,.dl-grid,.sum-toc,.cblock,.sets,.tiles')) return false;
    var h=a.getAttribute('href')||''; if(h.indexOf('#')<0) return false;
    var u; try{u=new URL(h,location.href);}catch(x){return false;}
    if(u.origin!==location.origin||!u.hash||u.hash.length<2) return false;
    return u.pathname===location.pathname||coursePage.test(u.pathname);
  }
  [].forEach.call(main.querySelectorAll('a[href*="#"]'),function(a){if(isRef(a))a.classList.add('refpop');});

  var box=null, cache={};
  function build(){
    box=document.createElement('div');box.className='rp';box.hidden=true;box.setAttribute('role','dialog');
    box.innerHTML='<div class="rp-h"><b></b><button type="button" class="rp-x" aria-label="'+T.close+'">×</button></div><div class="rp-b"></div><div class="rp-f"><button type="button" class="rp-go">'+T.go+' →</button></div>';
    document.body.appendChild(box);
    box.querySelector('.rp-x').onclick=closeBox;
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeBox();});
    document.addEventListener('click',function(e){if(!box.hidden&&!box.contains(e.target)&&!e.target.closest('a.refpop'))closeBox();});
  }
  function closeBox(){if(box)box.hidden=true;}
  function getDoc(u){
    var page=u.href.split('#')[0];
    if(page===location.href.split('#')[0]) return Promise.resolve(document);
    if(!cache[page]) cache[page]=fetch(page).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){
      var d=new DOMParser().parseFromString(t,'text/html'), b=d.createElement('base');b.href=page;d.head.appendChild(b);return d;});
    return cache[page];
  }
  function absolutise(n,page){ if(page===location.href.split('#')[0]) return;
    [].forEach.call(n.querySelectorAll('[src]'),function(x){x.setAttribute('src',new URL(x.getAttribute('src'),page).href);}); }
  // the piece of the target worth showing: the equation, the figure, the table, or a section's first lines
  function extract(d,id){
    var t=d.getElementById(id); if(!t) return null;
    var out=d.createElement('div'), x;
    if((x=t.closest('.eq'))||(x=t.closest('.katex-display'))||(x=t.closest('figure'))||(x=t.closest('table'))){out.appendChild(x.cloneNode(true));return out;}
    var start=t;
    if(!t.textContent.trim()&&!t.querySelector('img,svg')&&t.nextElementSibling&&t.nextElementSibling.matches('.math.display,mjx-container,.katex-display')){
      out.appendChild(t.nextElementSibling.cloneNode(true));return out;} // EA1: empty anchor just before the equation
    if(!t.textContent.trim()&&!t.querySelector('img,svg')){ // empty label anchor: look just before it
      var p=t.previousElementSibling;
      if(p&&/^(TABLE|FIGURE)$/.test(p.tagName)){out.appendChild(p.cloneNode(true));return out;}
      if(p&&p.querySelector&&p.querySelector('table')&&p.children.length===1){out.appendChild(p.cloneNode(true));return out;}
      if(p&&/^H[1-6]$/.test(p.tagName)) start=p; else if(t.parentElement&&/^H[1-6]$/.test(t.parentElement.tagName)) start=t.parentElement;
      else if(p) start=p;
    }
    if(/^H[1-6]$/.test(start.tagName)){
      out.appendChild(start.cloneNode(true));
      var n=start.nextElementSibling, len=0, k=0;
      while(n&&k<4&&len<700&&!/^H[1-6]$/.test(n.tagName)){
        if(n.tagName==='SECTION'){ // a sub-section: its title and first lines, only if nothing came before
          if(k===0){var sh=n.querySelector('h2,h3,h4,h5'),sp=sh&&sh.nextElementSibling; if(sh){out.appendChild(sh.cloneNode(true));k++;}
            while(sp&&!/^(H[1-6]|SECTION)$/.test(sp.tagName)&&k<3){if(sp.textContent.trim()){out.appendChild(sp.cloneNode(true));k++;} sp=sp.nextElementSibling;}}
          break;}
        if(n.textContent.trim()||n.querySelector('img')){out.appendChild(n.cloneNode(true));len+=n.textContent.length;k++;}
        n=n.nextElementSibling;}
      if(n){var m=d.createElement('p');m.className='rp-more';m.textContent=T.more;out.appendChild(m);}
      return out;
    }
    out.appendChild(start.cloneNode(true)); return out;
  }
  // EA1: MathJax SVG draws each glyph with <use href="#MJX-…"> into a cache of the page; an excerpt of another page brings its glyphs
  var defs=null;
  function glyphs(c,d){ if(d===document) return;
    [].forEach.call(c.querySelectorAll('use'),function(u){
      var h=u.getAttribute('xlink:href')||u.getAttribute('href'); if(!h||h.charAt(0)!=='#') return;
      var id=h.slice(1); if(document.getElementById(id)) return; var g=d.getElementById(id); if(!g) return;
      if(!defs){var sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('style','display:none');sv.setAttribute('aria-hidden','true');
        defs=document.createElementNS('http://www.w3.org/2000/svg','defs');sv.appendChild(defs);document.body.appendChild(sv);}
      defs.appendChild(document.importNode(g,true));});
  }
  function place(a){
    if(window.innerWidth<=760){box.style.left='';box.style.top='';return;}
    var r=a.getBoundingClientRect(), w=box.offsetWidth, h=box.offsetHeight;
    var left=Math.max(12,Math.min(window.innerWidth-w-12,r.left-20));
    var minTop=(hd?hd.getBoundingClientRect().bottom:0)+8;
    var top=r.bottom+10; if(top+h>window.innerHeight-12) top=Math.max(minTop,r.top-h-12);
    box.style.left=left+'px'; box.style.top=top+'px';
  }
  main.addEventListener('click',function(e){
    var a=e.target.closest('a.refpop'); if(!a||e.ctrlKey||e.metaKey||e.shiftKey) return;
    e.preventDefault();
    var u=new URL(a.getAttribute('href'),location.href), id=decodeURIComponent(u.hash.slice(1));
    if(!box) build();
    var head=a.textContent.trim().replace(/\s+/g,' ');
    getDoc(u).then(function(d){
      var c=extract(d,id); if(!c) throw 0;
      var kind=/^(?:[A-Z]:)?(?:c\d+-)?(eq|fig|tab|sec|ex)[:\-]/.exec(id), K=fr?{eq:'Équation',fig:'Figure',tab:'Tableau',sec:'Section',ex:'Exercice'}:{eq:'Equation',fig:'Figure',tab:'Table',sec:'Section',ex:'Exercise'};
      var h=c.querySelector('h2,h3,h4'), txt=function(n){var x=n.cloneNode(true);[].forEach.call(x.querySelectorAll('.katex-mathml,.secnum,.num'),function(m){m.remove();});return x.textContent.replace(/\s+/g,' ').trim();};
      if(h) head=txt(h).slice(0,100);
      if(kind&&/^[\s(]*[\d.A-Z]+[a-z]?[\s)]*$/.test(head)) head=K[kind[1]]+' '+(kind[1]==='eq'?'('+head.replace(/[()\s]/g,'')+')':head.replace(/[()\s]/g,''));
      else if(h&&kind&&kind[1]==='sec'){var sn=h.querySelector('.secnum,.num'); if(sn) head=sn.textContent.trim()+' · '+head;}
      if(/^bib-/.test(id)) head=(fr?'Référence':'Reference')+' ['+head.replace(/[\[\]\s]/g,'')+']';
      else if(/^fn\d/.test(id)) head='Note '+head;
      absolutise(c,u.href.split('#')[0]); glyphs(c,d);
      [].forEach.call(c.querySelectorAll('[id]'),function(n){n.removeAttribute('id');});
      [].forEach.call(c.querySelectorAll('img[loading]'),function(n){n.removeAttribute('loading');});
      [].forEach.call(c.querySelectorAll('a[href]'),function(n){n.removeAttribute('href');});
      return c;
    }).catch(function(){var p=document.createElement('p');p.textContent=T.err;var c=document.createElement('div');c.appendChild(p);return c;})
    .then(function(c){
      box.querySelector('.rp-h b').textContent=head;
      var b=box.querySelector('.rp-b'); b.innerHTML=''; b.appendChild(c); b.scrollTop=0;
      box.querySelector('.rp-go').onclick=function(){
        closeBox();
        if(u.pathname===location.pathname){var y=window.scrollY, t=document.getElementById(id);
          if(t){var dd=t;while(dd){if(dd.tagName==='DETAILS')dd.open=true;dd=dd.parentElement;}
            t.scrollIntoView({block:'start'}); history.replaceState(null,'','#'+encodeURIComponent(id)); showBack(y);}}
        else{try{sessionStorage.setItem('k3d-from',JSON.stringify({u:location.href,y:window.scrollY,t:Date.now()}));}catch(x){} location.href=u.href;}
      };
      box.hidden=false; place(a);
    });
  });
})();

// Install app: a button in the blue header (left of the language switch), on every page,
// shown only when the browser offers to install the site (or on iPhone/iPad, where it explains how).
(function(){
  var top=document.querySelector('.hd .top'); if(!top) return;
  if((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true) return;
  var fr=(document.documentElement.lang||'').slice(0,2)==='fr';
  var b=document.createElement('button'); b.type='button'; b.className='hd-inst'; b.hidden=true;
  b.title=fr?'Installer le cours comme une application (il fonctionne alors hors connexion)':'Install the course as an app (it then works offline)';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M12 7v7M9.2 11.5 12 14.3l2.8-2.8M11 18.5h2"/></svg><span>'+(fr?'Installer l’app':'Install app')+'</span>';
  top.insertBefore(b, top.querySelector('a.lang'));
  var d=null, ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();d=e;b.hidden=false;});
  window.addEventListener('appinstalled',function(){d=null;b.hidden=true;});
  b.hidden=false;   // always shown in the browser (not inside the installed app)
  b.addEventListener('click',function(){
    if(d){d.prompt();d.userChoice.then(function(c){if(c.outcome==='accepted')b.hidden=true;d=null;});return;}
    alert(ios?(fr?'Sur iPhone ou iPad : touchez Partager, puis « Sur l’écran d’accueil ».':'On iPhone or iPad: tap Share, then Add to Home Screen.')
      :(fr?'Pour installer le cours : ouvrez le menu du navigateur (⋮) et choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».\n\nSi l’application est déjà installée, ouvrez-la depuis vos applications.'
          :'To install the course: open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.\n\nIf the app is already installed, open it from your apps.'));
  });
})();

// Language switch: the knob slides to the other language, then the page opens in that language
(function(){
  var a=document.querySelector('.top a.lang'); if(!a) return;
  a.addEventListener('click',function(e){
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.button) return;
    e.preventDefault(); a.classList.add('sliding');
    setTimeout(function(){location.href=a.href;},230);   // read the href after the other handlers have added the place in the page
  });
})();

// Buttons shown together: all as wide as the widest label of the group (no wider)
(function(){
  var SEL='.dl-grid,.dk-list,.chap-end-k,.dk-pn,.dl-deck .row';
  function fit(){
    [].forEach.call(document.querySelectorAll(SEL),function(g){
      var ks=[].filter.call(g.querySelectorAll('.k3d'),function(k){return k.offsetParent!==null||g.classList.contains('dk-pn');});
      if(!ks.length) return;
      var m=0;
      ks.forEach(function(k){var w=k.style.width,f=k.style.flex;k.style.width='max-content';k.style.flex='none';
        m=Math.max(m,k.getBoundingClientRect().width);k.style.width=w;k.style.flex=f;});
      if(m>0) g.style.setProperty('--gw',Math.ceil(m)+1+'px');
    });
  }
  var t; function later(){clearTimeout(t);t=setTimeout(fit,120);}
  fit(); window.addEventListener('load',fit); window.addEventListener('resize',later);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fit);
  window.k3dFit=fit;
})();

// "Continue where I left off": course pages remember the page and the place being read (per language);
// the home page then shows a button that reopens it there.
(function(){
  var dir=location.pathname.replace(/[^\/]*$/,''), KEY='k3d-last:'+dir;
  var page=/(^|\/)(ch\d+|annex[A-Z]|ann[A-Z])\.html$/i.test(location.pathname);
  var fr=(document.documentElement.lang||'').slice(0,2)==='fr';
  if(page){
    var k=document.querySelector('.chap-head .chap-k'), lab=k?k.textContent.trim().toLowerCase():'';
    lab=lab.replace(/^./,function(c){return c.toUpperCase();});
    var t=0; function save(){try{localStorage.setItem(KEY,JSON.stringify({u:location.href.split('#')[0],y:Math.round(window.scrollY),k:lab}));}catch(x){}}
    window.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(save,400);},{passive:true});
    window.addEventListener('pagehide',save); setTimeout(save,1500);
    return;
  }
  var b=document.getElementById('k3d-continue'); if(!b) return;
  var r=null; try{r=JSON.parse(localStorage.getItem(KEY)||'null');}catch(x){}
  if(!r||!r.u) return;
  b.href=r.u; if(r.k) b.querySelector('span').textContent=(fr?'Reprendre : ':'Continue: ')+r.k;
  b.hidden=false;
  b.addEventListener('click',function(){try{sessionStorage.setItem('k3d-restore',JSON.stringify({u:r.u,y:r.y,t:Date.now()}));}catch(x){}});
})();
