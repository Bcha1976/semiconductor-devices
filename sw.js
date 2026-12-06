// Semiconductor Devices Physics: service worker (installable app + offline reading).
// Pages and PDFs: network first, so changes pushed to GitHub show up whenever online;
// the last copy seen is kept for offline use. PDFs are cached the first time they are opened.
// CSS and JS: network first too (small files; the newest code runs as soon as it is online).
// Images and fonts: served from the cache at once and refreshed in the background.
// Every request asks the server (cache: 'no-cache'), so GitHub Pages' 10-minute browser cache never hides an update.
// In the installed app, the page asks the worker to save its whole language (pages, figures,
// quiz, slides and PDFs) in the background, so everything opens offline after the first launch.
// Bump VERSION when this file changes in a way that needs old caches cleared.
var VERSION = 'sdp-v3'; // if bumped, also change the sdp-offline key in both site.js (or the daily re-check waits a day)
var PAGES = VERSION + '-pages', ASSETS = VERSION + '-assets', PDFS = VERSION + '-pdf';
var SCOPE = self.registration.scope;
var PRECACHE = [
  'index.html', 'contents.html', 'fr/index.html', 'fr/contents.html',
  'assets/site.css', 'assets/site.js', 'assets/katex/katex.min.css', 'assets/favicon.svg',
  'fr/assets/site.css', 'fr/assets/site.js', 'fr/assets/katex/katex.min.css',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png',
  'manifest.webmanifest', 'fr/manifest.webmanifest',
  // quiz, slides and the other small hub pages, so they open offline even before a full save
  'quiz.html', 'practice.html', 'assessment.html', 'slides.html', 'exercises.html', 'interactives.html',
  'fr/quiz.html', 'fr/practice.html', 'fr/assessment.html', 'fr/diapositives.html', 'fr/exercises.html', 'fr/interactives.html',
  // menu pages added in December 2026 (Summary, Downloads) and the menu / slides viewer code
  'summary.html', 'downloads.html', 'fr/resume.html', 'fr/telechargements.html',
  'assets/menu3d.css', 'assets/menu3d.js', 'fr/assets/menu3d.css', 'fr/assets/menu3d.js', 'assets/deckview.js',
  'assets/quiz-engine.js', 'assets/quiz.css', 'assets/eval.css', 'assets/bank/fr/anchors.js'
].concat([0, 1, 2, 3, 4, 5, 6, 7, 8].reduce(function (a, n) {
  return a.concat(['assets/bank/ch' + n + '.js', 'assets/bank/fr/ch' + n + '.js']);
}, []));

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(PAGES).then(function (c) {
    return Promise.all(PRECACHE.map(function (p) {
      var url = new URL(p, SCOPE).href;
      return fetch(url, {cache: 'no-cache'}).then(function (r) {
        if (r.ok) return c.put(url, r);
      }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) {
      return k.indexOf('sdp-') === 0 && k.indexOf(VERSION + '-') !== 0;
    }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); })
    .then(function () { return self.clients.matchAll({type: 'window'}); })
    .then(function (list) { // keep the page(s) open when the app was first set up
      return caches.open(PAGES).then(function (c) {
        return Promise.all(list.map(function (w) {
          if (w.url.indexOf(SCOPE) !== 0) return;
          var u = w.url.split('#')[0];
          return fetch(u, {cache: 'no-cache'}).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
        }));
      });
    }));
});

function networkFirst(req, cacheName, fallbackHome) {
  return fetch(req, {cache: 'no-cache'}).then(function (r) {
    if (r.ok && r.type === 'basic') {
      var copy = r.clone();
      caches.open(cacheName).then(function (c) { c.put(req, copy); });
    }
    return r;
  }).catch(function () {
    return caches.match(req, {ignoreSearch: true}).then(function (hit) {
      if (hit || !fallbackHome) return hit || Response.error();
      var fr = new URL(req.url).href.indexOf(new URL('fr/', SCOPE).href) === 0;
      return caches.match(new URL(fr ? 'fr/index.html' : 'index.html', SCOPE).href);
    });
  });
}

function staleWhileRevalidate(e) {
  var req = e.request;
  return caches.open(ASSETS).then(function (c) {
    return c.match(req).then(function (hit) {
      var net = fetch(req, {cache: 'no-cache'}).then(function (r) {
        if (r.ok && r.type === 'basic') c.put(req, r.clone());
        return r;
      });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net.catch(function () { return caches.match(req); });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin || req.url.indexOf(SCOPE) !== 0) return; // analytics, other sites
  if (req.headers.has('range')) return; // partial PDF reads go straight to the network
  var path = url.pathname;
  if (/\.zip$/i.test(path)) return; // large bundles: plain download, not kept
  if (/\.pdf$/i.test(path)) { e.respondWith(networkFirst(req, PDFS, false)); return; }
  if (/\.(js|css)$/i.test(path)) { e.respondWith(networkFirst(req, ASSETS, false)); return; } // small: always the latest when online
  if (req.mode === 'navigate' || /\.html?$/i.test(path) || path.slice(-1) === '/' || /\.webmanifest$/.test(path)) {
    e.respondWith(networkFirst(req, PAGES, req.mode === 'navigate')); return;
  }
  e.respondWith(staleWhileRevalidate(e));
});

// ---- save a whole language for offline use (asked by the installed app) ----
var warming = {};
function cacheFor(url) {
  return /\.pdf$/i.test(url) ? PDFS : (/\.html?$/i.test(url) || /\/$/.test(url)) ? PAGES : ASSETS;
}
function inCaches(url) { return caches.match(url, {ignoreSearch: /\.html?$/i.test(url)}); }
function save(url, onNew) { // what is already saved is kept: pages refresh themselves when opened online
  return inCaches(url).then(function (hit) {
    if (hit) return hit;
    return fetch(url, {cache: 'no-cache'}).then(function (r) {
      if (r.ok && onNew) onNew();
      if (!r.ok) return null;
      var copy = r.clone();
      return caches.open(cacheFor(url)).then(function (c) { return c.put(url, copy); }).then(function () { return r; });
    }).catch(function () { return null; });
  });
}
function links(html, base, langRoot) {
  var out = [], re = /(?:href|src)\s*=\s*"([^"#]+)/g, m;
  while ((m = re.exec(html))) {
    var u;
    try { u = new URL(m[1].replace(/&amp;/g, '&'), base); } catch (e) { continue; }
    if (u.origin !== self.location.origin || u.href.indexOf(SCOPE) !== 0) continue;
    u.hash = '';
    var path = u.pathname;
    if (/\.zip$/i.test(path)) continue;
    if (/\.html?$/i.test(path)) {
      u.search = '';
      var rest = u.href.slice(langRoot.length);
      if (u.href.indexOf(langRoot) !== 0 || rest.indexOf('/') >= 0) continue; // pages of this language only
      out.push(u.href);
    } else if (/\.(pdf|svg|png|jpe?g|webp|gif|js|css|webmanifest|woff2)$/i.test(path)) {
      u.search = ''; out.push(u.href);
    }
  }
  return out;
}
function fonts(css, base) { // the KaTeX fonts named in a stylesheet (woff2 only: every browser that installs apps reads it)
  var out = [], re = /url\(\s*["']?([^"')]+\.woff2)/gi, m;
  while ((m = re.exec(css))) { try { out.push(new URL(m[1], base).href); } catch (e) {} }
  return out;
}
// Saved explicitly as well as found by following links: the chapters no longer link to the PDFs,
// and the slides viewer (PDF.js) is loaded by script, not by a link.
var SEEDS = {
  en: ['index.html', 'contents.html', 'summary.html', 'downloads.html', 'slides.html', 'quiz.html',
       'pdf/SemiconductorDevicesPhysics_Course_en.pdf', 'pdf/SemiconductorDevicesPhysics_Exercises_en.pdf',
       'pdf/SemiconductorDevicesPhysics_Solutions_en.pdf', 'pdf/SemiconductorDevicesPhysics_Summary_en.pdf'],
  fr: ['fr/index.html', 'fr/contents.html', 'fr/resume.html', 'fr/telechargements.html', 'fr/diapositives.html', 'fr/quiz.html',
       'fr/pdf/PhysiqueComposantsSemiconducteurs_Cours_fr.pdf', 'fr/pdf/PhysiqueComposantsSemiconducteurs_Exercices_fr.pdf',
       'fr/pdf/PhysiqueComposantsSemiconducteurs_Solutions_fr.pdf', 'fr/pdf/PhysiqueComposantsSemiconducteurs_Resume_fr.pdf'],
  both: ['assets/deckview.js', 'assets/pdfjs/pdf.min.js', 'assets/pdfjs/pdf.worker.min.js']
};
for (var n = 1; n <= 8; n++) {
  SEEDS.en.push('pdf/slides/SDP_Chapter' + n + '_slides.pdf', 'pdf/slides/SDP_Chapter' + n + '_answers.pdf');
  SEEDS.fr.push('fr/pdf/diapositives/SDP_Chapitre' + n + '_diapositives.pdf', 'fr/pdf/diapositives/SDP_Chapitre' + n + '_reponses.pdf');
}
function warm(langRoot) {
  if (warming[langRoot]) return warming[langRoot];
  var fr = langRoot === new URL('fr/', SCOPE).href;
  var seen = {}, queue = (fr ? SEEDS.fr : SEEDS.en).concat(SEEDS.both).map(function (p) { return new URL(p, SCOPE).href; }),
      active = 0, done = 0, fresh = 0, told = 0;
  function tell(type) { // progress for the page: only worth showing when something new was downloaded
    if (type === 'warm-progress' && (!fresh || Date.now() - told < 700)) return Promise.resolve();
    told = Date.now();
    var total = done + active + queue.length;
    return self.clients.matchAll({type: 'window'}).then(function (list) {
      list.forEach(function (w) { w.postMessage({type: type, root: langRoot, files: done, total: total, fresh: fresh}); });
    });
  }
  queue.forEach(function (u) { seen[u] = 1; });
  warming[langRoot] = new Promise(function (resolve) {
    function pump() {
      while (active < 4 && queue.length) run(queue.shift()); // 4 downloads at a time
      if (!active && !queue.length) resolve();
    }
    function run(url) {
      active++;
      save(url, function () { fresh++; }).then(function (r) {
        done++; tell('warm-progress');
        var css = /\.css$/i.test(url);
        if (!r || !(css || /\.html?$/i.test(url))) return;
        return r.clone().text().then(function (text) {
          var found = css ? fonts(text, url) : links(text, url, langRoot);
          found.forEach(function (u) { if (!seen[u]) { seen[u] = 1; queue.push(u); } });
        });
      }).catch(function () {}).then(function () { active--; pump(); });
    }
    pump();
  }).then(function () {
    delete warming[langRoot];
    return tell('warm-done');
  });
  return warming[langRoot];
}
self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type === 'warm' && typeof d.root === 'string' && d.root.indexOf(SCOPE) === 0) e.waitUntil(warm(d.root));
});
