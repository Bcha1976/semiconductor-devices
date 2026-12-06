// Main menu (3D keys), phone "☰ Menu", Quiz pop, reference popups and "Back to where I was".
// Same file on the SDP and EA1 sites (EN and FR): texts follow <html lang>.
(function(){
  var fr=(document.documentElement.lang||'').slice(0,2)==='fr';
  var T=fr?{close:'Fermer',go:'Aller à cet endroit',back:'Revenir où j’étais',more:'… (suite dans le texte)',err:'Aperçu indisponible hors ligne.'}
          :{close:'Close',go:'Go there',back:'Back to where I was',more:'… (continues in the text)',err:'Preview not available offline.'};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hd=document.querySelector('.hd'), root=document.documentElement;

  // header height -> --topH (sticky side panel, anchor offsets)
  function topH(){ if(!hd) return; var h=hd.querySelector('.top'), n=hd.querySelector('.hd-nav');
    root.style.setProperty('--topH',((h?h.offsetHeight:0)+(n?n.offsetHeight:0))+'px'); }
  topH(); window.addEventListener('resize',topH); window.addEventListener('load',topH);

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
  var back=null, backY=null, backT=0, backAt=0;
  function showBack(y){
    backY=y;
    if(!back){back=document.createElement('button');back.type='button';back.className='backto';
      back.innerHTML='<span>↩ '+T.back+'</span><span class="bx" aria-label="'+T.close+'">×</span>';
      back.addEventListener('click',function(e){
        if(!e.target.closest('.bx')&&backY!=null){
          if(typeof backY==='string'){ // came from another page: go back there, at the same place
            try{sessionStorage.setItem('k3d-restore',JSON.stringify({u:backY.split('#')[0],y:backAt}));}catch(x){}
            location.href=backY.split('#')[0]; return; }
          root.style.scrollBehavior='auto';window.scrollTo(0,backY);root.style.scrollBehavior='';}
        back.hidden=true;backY=null;});
      document.body.appendChild(back);}
    back.hidden=false; backT=Date.now();
  }
  try{
    var j=JSON.parse(sessionStorage.getItem('k3d-jump')||'null'); sessionStorage.removeItem('k3d-jump');
    if(j&&j.to===location.href.split('#')[0]){backAt=j.y;showBack(j.from);}
    var r=JSON.parse(sessionStorage.getItem('k3d-restore')||'null'); sessionStorage.removeItem('k3d-restore');
    if(r&&r.u===location.href.split('#')[0]) window.addEventListener('load',function(){setTimeout(function(){window.scrollTo(0,r.y);},60);});
  }catch(x){}
  // same-page links that are not popups (side panel, lists of sections): remember where we were
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a||a.classList.contains('refpop')||a.closest('.dk-list,.dk-pn')) return;
    var u; try{u=new URL(a.getAttribute('href'),location.href);}catch(x){return;}
    if(u.pathname===location.pathname&&u.hash){var y=window.scrollY;setTimeout(function(){if(Math.abs(window.scrollY-y)>300)showBack(y);},450);}
  });

  // ---- reference popups ----
  var main=document.querySelector('.main'); if(!main) return;
  var coursePage=/(^|\/)(ch\d+|annex[A-Z]|chap\d+|chapitre\d+)\.html$/i;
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
        if(n.textContent.trim()||n.querySelector('img')){out.appendChild(n.cloneNode(true));len+=n.textContent.length;k++;}
        n=n.nextElementSibling;}
      if(n&&!/^H[1-6]$/.test(n.tagName)){var m=d.createElement('p');m.className='rp-more';m.textContent=T.more;out.appendChild(m);}
      return out;
    }
    out.appendChild(start.cloneNode(true)); return out;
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
      var kind=/^(?:[A-Z]:)?(eq|fig|tab|sec|ex)[:\-]/.exec(id), K=fr?{eq:'Équation',fig:'Figure',tab:'Tableau',sec:'Section',ex:'Exercice'}:{eq:'Equation',fig:'Figure',tab:'Table',sec:'Section',ex:'Exercise'};
      var h=c.querySelector('h2,h3,h4'), txt=function(n){var x=n.cloneNode(true);[].forEach.call(x.querySelectorAll('.katex-mathml,.secnum'),function(m){m.remove();});return x.textContent.replace(/\s+/g,' ').trim();};
      if(h) head=txt(h).slice(0,100);
      if(kind&&/^[\s(]*[\d.A-Z]+[a-z]?[\s)]*$/.test(head)) head=K[kind[1]]+' '+(kind[1]==='eq'?'('+head.replace(/[()\s]/g,'')+')':head.replace(/[()\s]/g,''));
      else if(h&&kind&&kind[1]==='sec'){var sn=h.querySelector('.secnum'); if(sn) head=sn.textContent.trim()+' · '+head;}
      absolutise(c,u.href.split('#')[0]);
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
        else{try{sessionStorage.setItem('k3d-jump',JSON.stringify({from:location.href,y:window.scrollY,to:u.href.split('#')[0]}));}catch(x){} location.href=u.href;}
      };
      box.hidden=false; place(a);
    });
  });
})();
