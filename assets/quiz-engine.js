/* Semiconductor Devices Physics — question bank, practice and assessment.
 * Same engine as the EA1 site (assets/eval.js there). English or French, from <html lang>.
 * French banks live in assets/bank/fr/ and write numbers with a decimal comma (R.dec).
 *
 * BANK FORMAT (assets/bank/chN.js):
 *   SDP.bank(N, { title, idea, minutes, draw, items:[ ... ] });
 *   Fixed question:
 *     { id:'1-01', t:'E'|'A'  (E = essential, A = going further),
 *       q:'question HTML', fig:'<svg>…</svg>' (optional),
 *       o:[ {tx:'choice HTML', ok:1|0, x:'explanation HTML'}, … 4 choices ],
 *       l:[ {h:'ch1.html#anchor', s:'§ 1.5 …'} ]  (links to the course: shown in practice and in the report),
 *       ext:1 (optional: the question needs the course open, so it is left out of the assessment) }
 *   Question with random values:
 *     { id, t, l, gen:function(R){ … return {q, fig, o:[…]}; } }
 *     R.pick(list), R.int(a,b), R.num(a,b,step), R.f(x,unit,digits) (engineering format),
 *     R.sci(x,digits) (scientific notation), R.shuf(list). Wrong choices come from typical mistakes.
 *   Math in strings: $…$ with _x, _{xy}, ^x, ^{xy}; single letters become italic.
 */
(function(){
  var SDP = window.SDP = window.SDP || {};
  SDP.banks = SDP.banks || {};
  SDP.bank = function(n, b){ b.title = typo(b.title); SDP.banks[n] = b; };
  var LAST = 8;   // chapters 0 … 8
  var FR = (document.documentElement.lang || '').slice(0,2) === 'fr';
  function T(en, fr){ return FR ? fr : en; }
  SDP.FR = FR;
  function typo(s){ // French spacing before ? ! ; : and inside « », written as plain spaces in the banks
    s = String(s); if(!FR) return s;
    return s.replace(/ ([?!;])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');
  }
  function dec(s){ s = String(s); return FR ? s.replace(/(\d)\.(\d)/g, '$1,$2') : s; }

  /* ---------- math in strings ---------- */
  var SYM = { mu:'μ', tau:'τ', sigma:'σ', varepsilon:'ε', epsilon:'ε', rho:'ρ', omega:'ω', pi:'π', alpha:'α',
    beta:'β', gamma:'γ', Delta:'Δ', delta:'δ', Phi:'Φ', phi:'φ', lambda:'λ', nu:'ν', eta:'η', theta:'θ', chi:'χ',
    times:'×', approx:'≈', ll:'≪', gg:'≫', le:'≤', ge:'≥', leq:'≤', geq:'≥', partial:'∂', infty:'∞', cdot:'·',
    propto:'∝', to:'→', pm:'±', neq:'≠', ln:'\u2009ln\u2009', exp:'\u2009exp', left:'', right:'', quad:' ' };
  function tex(t){ // the few LaTeX commands the banks use, turned into plain text
    var keep = [];
    t = t.replace(/\\text\{([^}]*)\}/g, function(_, a){ keep.push(a); return '@@K' + (keep.length-1) + '@@'; });
    for(var i=0;i<3;i++){
      t = t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, function(_, a, b){
        var w = function(x){ return /[+\-\s]/.test(x.trim()) ? '(' + x.trim() + ')' : x.trim(); }; return w(a) + '/' + w(b); });
      t = t.replace(/\\sqrt\{([^{}]*)\}/g, function(_, a){ return '√' + (a.length > 1 ? '(' + a + ')' : a); });
    }
    t = t.replace(/\\(ddot|dot)\s*\{?\\?([A-Za-z]+)\}?/g, function(_, d, x){ return (SYM[x] || x) + (d === 'dot' ? '̇' : '̈'); });
    t = t.replace(/\\,/g, ' ').replace(/\\ /g, ' ').replace(/\\!/g, '');
    t = t.replace(/\\([A-Za-z]+)/g, function(_, w){ return SYM.hasOwnProperty(w) ? SYM[w] : w; });
    return { t:t, keep:keep };
  }
  var FN = ['ln','exp','log','sin','cos','max','min'];
  function M(s){
    return typo(s).replace(/\$([^$]+)\$/g, function(_, t){
      var x = tex(t); t = x.t;
      t = t.replace(/(^|[^A-Za-z@])([A-Za-z]+)(?![A-Za-z])/g, function(_, p, w){
        if(FN.indexOf(w) >= 0) return p + w;
        return p + w.split('').map(function(c){ return '<i>' + c + '</i>'; }).join(''); });
      var one = '(<i>.</i>|[^{])';
      t = t.replace(new RegExp('\\^\\{([^}]*)\\}|\\^' + one, 'g'), function(_, a, b){ return '<sup>' + (a !== undefined ? a : b) + '</sup>'; })
           .replace(new RegExp('_\\{([^}]*)\\}|_' + one, 'g'), function(_, a, b){ return '<sub>' + (a !== undefined ? a : b) + '</sub>'; });
      t = t.replace(/@@K(\d+)@@/g, function(_, i){ return x.keep[+i]; });
      t = t.replace(/-/g, '−');
      return '<span class="qf">' + t + '</span>';
    });
  }
  SDP.M = M;
  function O(o){ return o.map(function(c){ return { tx:M(c[0]), ok:c[1], x:M(c[2]||'') }; }); }
  SDP.fix = function(it){ it.q = M(it.q); it.o = O(it.o); return it; };
  SDP.O = O;

  /* ---------- tools ---------- */
  var PFX = [[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p'],[1e-15,'f']];
  function f(x, u, d){
    d = d || 3; if(x === 0) return '0 ' + (u||'');
    var ax = Math.abs(x), p = PFX[PFX.length-1];
    for(var i=0;i<PFX.length;i++){ if(ax >= PFX[i][0]*0.9995){ p = PFX[i]; break; } }
    var v = x / p[0], s = v.toPrecision(d);
    if(s.indexOf('e') >= 0) s = String(+v.toFixed(2));
    s = dec(String(+s).replace('-', '−'));
    return s + ' ' + p[1] + (u||'');
  }
  function sci(x, d){
    d = d || 2; if(x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    var ms = String(+m.toPrecision(d));
    if(ms === '10'){ ms = '1'; e++; }
    return (ms === '1' ? '' : dec(ms) + ' × ') + '10<sup>' + String(e).replace('-', '−') + '</sup>';
  }
  var R = {
    pick:function(a){ return a[Math.floor(Math.random()*a.length)]; },
    int:function(a,b){ return a + Math.floor(Math.random()*(b-a+1)); },
    num:function(a,b,s){ var n = Math.round((b-a)/s); return +(a + s*Math.floor(Math.random()*(n+1))).toFixed(10); },
    shuf:function(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; },
    f:f, sci:sci, dec:dec
  };
  SDP.R = R;
  function inst(it){ // one concrete question (draws the values if needed)
    var g = it.gen ? it.gen(R) : it;
    if(it.gen){ g = { q:M(g.q), fig:g.fig||'', o:O(g.o) }; }
    return { id:it.id, t:it.t, l:it.l||[], q:g.q, fig:g.fig||'', o:R.shuf(g.o.map(function(o,i){ return {tx:o.tx, ok:+o.ok, x:o.x||'', i:i}; })) };
  }
  SDP.inst = inst;
  function grade(p){
    var s = [[90,'A+'],[85,'A'],[80,'A−'],[75,'B+'],[70,'B'],[65,'B−'],[60,'C+'],[55,'C'],[50,'C−']];
    for(var i=0;i<s.length;i++) if(p >= s[i][0]) return s[i][1];
    return 'D';
  }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function mmss(s){ s = Math.max(0, Math.round(s)); return Math.floor(s/60) + ' min ' + ('0'+(s%60)).slice(-2) + ' s'; }
  function links(l){ return (l||[]).map(function(x){ return '<a href="'+x.h+'">'+x.s+'</a>'; }).join(' · '); }
  function qparam(k){ var m = location.search.match(new RegExp('[?&]'+k+'=([^&]+)')); return m ? decodeURIComponent(m[1]) : null; }
  function chs(){ var a = []; for(var n=0;n<=LAST;n++) if(SDP.banks[n]) a.push(n); return a; }

  /* ---------- PRACTICE ---------- */
  SDP.practice = function(root){
    var n = +(qparam('ch') || 0), b = SDP.banks[n];
    if(!b){ root.innerHTML = '<p class="qz-empty">'+T('Unknown chapter.','Chapitre inconnu.')+'</p>'; return; }
    document.title = T('Practice · Chapter ','Entraînement · Chapitre ') + n + T(' · Semiconductor Devices Physics',' · Physique des composants semi-conducteurs');
    var sc = {ok:0, done:0}, all = chs(), k0 = all.indexOf(n);
    root.innerHTML =
      '<header class="chap-head"><div class="chap-k">'+T('PRACTICE · CHAPTER ','ENTRAÎNEMENT · CHAPITRE ')+n+'</div><h1>'+b.title+'</h1>'+
      '<p class="chap-kw">'+b.items.length+T(' questions · instant corrections · ',' questions · correction immédiate · ')+'<a href="ch'+n+'.html">'+T('Read Chapter ','Relire le chapitre ')+n+T(' again','')+'</a> · <a href="assessment.html?ch='+n+'">'+T('Take the assessment','Passer l’évaluation')+'</a></p></header>'+
      '<div class="qz-idee"><div class="qz-idee-k">'+T('The idea of the chapter','L’idée du chapitre')+'</div><p>'+M(b.idea)+'</p></div>'+
      '<div class="qz-bar"><div class="qz-score"><b class="qz-s-all">0 / 0</b> <span>'+T('correct answers','bonnes réponses')+'</span></div>'+
      '<div class="qz-filt"><button type="button" class="ix-btn qz-reset">'+T('Start again','Recommencer')+'</button></div></div><div class="qz-list"></div>'+
      '<p class="qz-pn">'+(k0>0?'<a href="practice.html?ch='+all[k0-1]+'">← '+T('Chapter ','Chapitre ')+all[k0-1]+'</a>':'<span></span>')+
      '<a href="quiz.html">'+T('All chapters','Tous les chapitres')+'</a>'+(k0<all.length-1?'<a href="practice.html?ch='+all[k0+1]+'">'+T('Chapter ','Chapitre ')+all[k0+1]+' →</a>':'<span></span>')+'</p>';
    var list = root.querySelector('.qz-list');
    function upd(){ root.querySelector('.qz-s-all').textContent = sc.ok + ' / ' + sc.done; }
    function card(it, k){
      var q = inst(it), a = document.createElement('article'); a.className = 'qz';
      a.innerHTML = '<div class="qz-h"><span class="qz-n">Question '+(k+1)+'</span>'+
        (it.t==='E'?'<span class="qz-tag essentiel">'+T('Essential','Essentiel')+'</span>':'<span class="qz-tag plus">'+T('Going further','Pour aller plus loin')+'</span>')+
        (it.gen?'<span class="qz-tag circ">'+T('Random values','Valeurs aléatoires')+'</span>':'')+'</div>'+
        '<p class="qz-q">'+q.q+'</p>'+(q.fig?'<div class="ev-fig">'+q.fig+'</div>':'')+
        '<ol class="qz-o">'+q.o.map(function(o){ return '<li data-ok="'+o.ok+'"><button type="button" class="qz-c"><span class="qz-m" aria-hidden="true"></span><span class="qz-tx">'+o.tx+'</span></button><div class="qz-x" hidden>'+o.x+'</div></li>'; }).join('')+'</ol>'+
        '<div class="qz-f" role="status" aria-live="polite"></div><button type="button" class="qz-all" hidden>'+T('Show the explanation of every choice','Voir l’explication de chaque choix')+'</button>'+
        (q.l.length?'<p class="qz-l">'+T('See the course: ','Voir le cours\u00a0: ')+links(q.l)+'</p>':'')+
        (it.gen?'<p class="qz-v"><button type="button" class="qz-all ev-new">'+T('New values','Nouvelles valeurs')+'</button></p>':'');
      a.querySelector('.qz-o').addEventListener('click', function(e){
        var bt = e.target.closest('.qz-c'); if(!bt || bt.disabled) return;
        var lis = [].slice.call(a.querySelectorAll('.qz-o li')), pick = bt.parentNode, good = a.querySelector('li[data-ok="1"]');
        lis.forEach(function(li){ li.querySelector('.qz-c').disabled = true; li.classList.add(li===good?'juste':(li===pick?'faux':'autre')); });
        pick.querySelector('.qz-x').hidden = false; good.querySelector('.qz-x').hidden = false;
        var ok = pick === good, fb = a.querySelector('.qz-f');
        fb.className = 'qz-f ' + (ok?'ok':'ko'); fb.textContent = ok ? T('Right.','Juste.') : T('Wrong. The right answer is in green, with its explanation.','Faux. La bonne réponse est en vert, avec son explication.');
        a.querySelector('.qz-all').hidden = false; sc.done++; if(ok) sc.ok++; upd();
      });
      a.querySelector('.qz-all').addEventListener('click', function(){ [].forEach.call(a.querySelectorAll('.qz-x'), function(x){ x.hidden=false; }); this.hidden = true; });
      var nv = a.querySelector('.ev-new'); if(nv) nv.addEventListener('click', function(){ list.replaceChild(card(it,k), a); });
      return a;
    }
    function build(){ list.innerHTML = ''; sc = {ok:0, done:0}; upd(); b.items.forEach(function(it,k){ list.appendChild(card(it,k)); }); }
    root.querySelector('.qz-reset').addEventListener('click', build);
    build();
  };

  /* ---------- ASSESSMENT ---------- */
  SDP.assessment = function(root){
    var S = { name:'', start:null, ch:{}, closed:false };   // ch[n] = {tries:[...], best:{...}}
    var cur = null, timer = null;
    window.addEventListener('beforeunload', function(e){
      if(!S.closed && Object.keys(S.ch).length){ e.preventDefault(); e.returnValue = ''; }
    });
    var GUIDE = FR ?
      '<div class="qz-idee"><div class="qz-idee-k">L’évaluation en bref</div><ul class="ev-guide">'+
      '<li>Saisissez votre nom, puis choisissez un ou plusieurs chapitres.</li>'+
      '<li>Chaque chapitre est minuté\u00a0; à la fin du temps, vos réponses sont envoyées.</li>'+
      '<li>Tout est dans la question\u00a0: le cours n’est pas nécessaire.</li>'+
      '<li>Une réponse par question, sans retour en arrière.</li>'+
      '<li>Une note par chapitre, de A+ à D. Vous pouvez repasser un chapitre\u00a0: nouveau tirage, et la meilleure note compte.</li>'+
      '<li><b>Terminer la session</b> donne votre rapport PDF. Fermer la page avant fait tout perdre.</li></ul></div>' :
      '<div class="qz-idee"><div class="qz-idee-k">The assessment in brief</div><ul class="ev-guide">'+
      '<li>Enter your name, then choose one or more chapters.</li>'+
      '<li>Each chapter is timed; when the time is up, your answers are submitted.</li>'+
      '<li>Everything is in the question: you do not need the course.</li>'+
      '<li>One answer per question, no going back.</li>'+
      '<li>One grade per chapter, from A+ to D. You may retake a chapter: a new draw, and the best grade counts.</li>'+
      '<li><b>End the session</b> gives your PDF report. Closing the page before that loses everything.</li></ul></div>';
    function head(k, t){ return '<header class="chap-head"><div class="chap-k">'+k+'</div><h1>'+t+'</h1></header>'; }
    function pool(n){ var b = SDP.banks[n]; return b ? b.items.filter(function(i){ return !i.ext; }) : []; }

    function welcome(){
      root.innerHTML = head(T('ASSESSMENT','ÉVALUATION'), T('Assessment','Évaluation')) + GUIDE +
        '<form class="ev-nom"><label>'+T('First name and surname','Prénom et nom')+' <input name="nom" required autocomplete="name" maxlength="80"></label>'+
        '<button class="btn" type="submit">'+T('Start the session','Commencer la session')+'</button></form>'+
        '<p class="qz-l">'+T('To practise with instant corrections and links to the course: ','Pour s’entraîner avec correction immédiate et liens vers le cours\u00a0: ')+'<a href="quiz.html">'+T('Practice mode','Mode entraînement')+'</a>.</p>';
      root.querySelector('form').addEventListener('submit', function(e){
        e.preventDefault(); S.name = this.nom.value.trim(); if(!S.name) return; S.start = new Date();
        var c = qparam('ch'); if(c !== null && SDP.banks[+c]) launch(+c); else chapters();
      });
    }
    function chapters(msg){
      var rows = chs().map(function(n){
        var b = SDP.banks[n], st = S.ch[n], p = pool(n), k = Math.min(b.draw, p.length);
        return '<li class="ev-ch"><div><span class="n">'+T('Chapter ','Chapitre ')+n+'</span><b>'+b.title+'</b>'+
          '<small>'+k+' questions · '+b.minutes+' min</small></div>'+
          '<div class="ev-ch-r">'+(st?'<span class="ev-gr">'+st.best.grade+'</span><small>'+st.tries.length+T(' attempt',' tentative')+(st.tries.length>1?'s':'')+'</small>':'')+
          '<button class="btn'+(st?' alt':'')+'" data-ch="'+n+'"'+(k?'':' disabled')+'>'+(st?T('Retake','Repasser'):T('Start','Commencer'))+'</button></div></li>';
      }).join('');
      var done = Object.keys(S.ch).length;
      root.innerHTML = head(T('ASSESSMENT · ','ÉVALUATION · ')+esc(S.name).toUpperCase(), T('Choose a chapter','Choisir un chapitre')) +
        (msg?'<div class="ev-msg">'+msg+'</div>':'') +
        '<ol class="ev-list">'+rows+'</ol>'+
        '<p class="ev-end"><button class="btn" id="fin"'+(done?'':' disabled')+'>'+T('End the session','Terminer la session')+'</button>'+
        (done?'':' <small>'+T('Take at least one chapter to get a report.','Passez au moins un chapitre pour obtenir un rapport.')+'</small>')+'</p>';
      root.querySelectorAll('[data-ch]').forEach(function(bt){ bt.addEventListener('click', function(){ launch(+bt.dataset.ch); }); });
      root.querySelector('#fin').addEventListener('click', function(){
        if(confirm(T('End the session? You will not be able to take another chapter under this name.','Terminer la session\u00a0? Vous ne pourrez plus passer de chapitre sous ce nom.'))) report();
      });
      window.scrollTo(0,0);
    }
    function launch(n){
      var b = SDP.banks[n], p = R.shuf(pool(n)).slice(0, b.draw);
      cur = { n:n, qs:p.map(inst), ans:[], k:0, t0:Date.now(), dur:b.minutes*60 };
      show();
      timer = setInterval(function(){
        var r = cur.dur - (Date.now()-cur.t0)/1000, el = root.querySelector('.ev-time');
        if(el){ el.textContent = mmss(r); el.classList.toggle('ev-late', r < 60); }
        if(r <= 0) finish(true);
      }, 500);
    }
    function show(){
      var q = cur.qs[cur.k];
      root.innerHTML = '<div class="ev-top"><span>'+T('Chapter ','Chapitre ')+cur.n+' · question '+(cur.k+1)+' / '+cur.qs.length+'</span>'+
        '<span class="ev-time">'+mmss(cur.dur-(Date.now()-cur.t0)/1000)+'</span></div>'+
        '<article class="qz ev-q"><p class="qz-q">'+q.q+'</p>'+(q.fig?'<div class="ev-fig">'+q.fig+'</div>':'')+
        '<ol class="qz-o">'+q.o.map(function(o,j){ return '<li><button type="button" class="qz-c" data-j="'+j+'"><span class="qz-m" aria-hidden="true"></span><span class="qz-tx">'+o.tx+'</span></button></li>'; }).join('')+
        '</ol><p class="ev-nav"><button class="btn" id="ok" disabled>'+T('Confirm and continue','Valider et continuer')+'</button></p></article>';
      var sel = null;
      root.querySelector('.qz-o').addEventListener('click', function(e){
        var bt = e.target.closest('.qz-c'); if(!bt) return; sel = +bt.dataset.j;
        root.querySelectorAll('.qz-o li').forEach(function(li,j){ li.classList.toggle('ev-sel', j===sel); });
        root.querySelector('#ok').disabled = false;
      });
      root.querySelector('#ok').addEventListener('click', function(){
        cur.ans[cur.k] = sel; cur.k++;
        if(cur.k >= cur.qs.length) finish(false); else show();
      });
      window.scrollTo(0,0);
    }
    function finish(auto){
      clearInterval(timer); timer = null;
      var ok = 0, det = cur.qs.map(function(q,k){
        var j = cur.ans[k], good = q.o.filter(function(o){ return o.ok; })[0];
        var right = j !== undefined && j !== null && q.o[j].ok === 1; if(right) ok++;
        return { q:q, ans:(j===undefined||j===null?null:q.o[j]), good:good, right:right };
      });
      var tot = cur.qs.length, pct = Math.round(100*ok/tot);
      var tr = { ok:ok, tot:tot, pct:pct, grade:grade(pct), time:Math.min(cur.dur,(Date.now()-cur.t0)/1000), auto:auto, det:det };
      var st = S.ch[cur.n] = S.ch[cur.n] || { tries:[], best:null };
      st.tries.push(tr);
      if(!st.best || tr.pct >= st.best.pct) st.best = tr;
      var n = cur.n; cur = null;
      chapters((auto?T('Time is up: your answers have been submitted. ','Temps écoulé\u00a0: vos réponses ont été envoyées. '):'')+T('Chapter ','Chapitre ')+n+T(': ','\u00a0: ')+'<b>'+tr.grade+'</b> ('+ok+' / '+tot+'). '+
        (st.tries.length>1?T('Best grade kept: ','Meilleure note retenue\u00a0: ')+'<b>'+st.best.grade+'</b>.':''));
    }
    function report(){
      S.closed = true;
      var d = new Date(), loc = T('en-GB','fr-FR'), ds = d.toLocaleDateString(loc,{day:'numeric',month:'long',year:'numeric'})+T(' at ',' à ')+d.toLocaleTimeString(loc,{hour:'2-digit',minute:'2-digit'});
      var ns = Object.keys(S.ch).map(Number).sort(function(a,b){ return a-b; });
      var tab = ns.map(function(n){ var b = S.ch[n].best; return '<tr><td>'+T('Chapter ','Chapitre ')+n+' · '+SDP.banks[n].title+'</td><td class="ev-gr">'+b.grade+'</td><td>'+b.ok+' / '+b.tot+' ('+b.pct+' %)</td><td>'+mmss(b.time)+'</td><td>'+S.ch[n].tries.length+'</td></tr>'; }).join('');
      var err = ns.map(function(n){
        var b = S.ch[n].best, f = b.det.filter(function(x){ return !x.right; });
        if(!f.length) return '<h3>'+T('Chapter ','Chapitre ')+n+'</h3><p>'+T('No mistakes.','Aucune erreur.')+'</p>';
        return '<h3>'+T('Chapter ','Chapitre ')+n+'</h3>'+f.map(function(x){
          return '<div class="ev-err"><p class="qz-q">'+x.q.q+'</p>'+(x.q.fig?'<div class="ev-fig">'+x.q.fig+'</div>':'')+
            '<p><span class="ev-ko">'+T('Your answer:','Votre réponse\u00a0:')+'</span> '+(x.ans?x.ans.tx:'<i>'+T('no answer','pas de réponse')+'</i>')+(x.ans&&x.ans.x?'<br><small>'+x.ans.x+'</small>':'')+'</p>'+
            '<p><span class="ev-okk">'+T('Right answer:','Bonne réponse\u00a0:')+'</span> '+x.good.tx+(x.good.x?'<br><small>'+x.good.x+'</small>':'')+'</p>'+
            (x.q.l.length?'<p class="qz-l">'+T('To review: ','À revoir\u00a0: ')+links(x.q.l)+'</p>':'')+'</div>';
        }).join('');
      }).join('');
      root.innerHTML = '<div class="ev-report">'+
        '<header class="ev-rh"><div class="chap-k">'+T('SEMICONDUCTOR DEVICES PHYSICS · ASSESSMENT REPORT','PHYSIQUE DES COMPOSANTS SEMI-CONDUCTEURS · RAPPORT D’ÉVALUATION')+'</div>'+'<h1>'+esc(S.name)+'</h1>'+
        '<p>'+T('Session of ','Session du ')+ds+' · ENISO 2026/2027 · Dr Bassem CHAABANE</p></header>'+
        '<table class="ev-tab"><thead><tr>'+(FR?'<th>Chapitre</th><th>Note</th><th>Bonnes réponses</th><th>Temps</th><th>Tentatives</th>':'<th>Chapter</th><th>Grade</th><th>Correct answers</th><th>Time</th><th>Attempts</th>')+'</tr></thead><tbody>'+tab+'</tbody></table>'+
        '<p class="ev-scale">'+T('Scale: ','Barème\u00a0: ')+'A+ ≥ 90 % · A ≥ 85 % · A− ≥ 80 % · B+ ≥ 75 % · B ≥ 70 % · B− ≥ 65 % · C+ ≥ 60 % · C ≥ 55 % · C− ≥ 50 % · D &lt; 50 %. '+T('For each chapter, the best attempt is kept.','Pour chaque chapitre, la meilleure tentative est retenue.')+'</p>'+
        '<h2>'+T('Mistakes and corrections','Erreurs et corrections')+'</h2>'+err+'</div>'+
        '<p class="ev-end noprint"><button class="btn" id="pdf">'+T('Download my report (PDF)','Télécharger mon rapport (PDF)')+'</button> <button class="btn alt" id="new">'+T('New session','Nouvelle session')+'</button></p>'+
        '<p class="qz-l noprint">'+T('In the print window, choose “Save as PDF”.','Dans la fenêtre d’impression, choisissez «\u00a0Enregistrer au format PDF\u00a0».')+'</p>';
      root.querySelector('#pdf').addEventListener('click', function(){ window.print(); });
      root.querySelector('#new').addEventListener('click', function(){ location.href = 'assessment.html'; });
      window.scrollTo(0,0);
    }
    welcome();
  };
})();
