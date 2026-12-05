// Semiconductor Devices Physics: service worker (installable app + offline reading).
// Pages and PDFs: network first, so changes pushed to GitHub show up whenever online;
// the last copy seen is kept for offline use. PDFs are cached the first time they are opened.
// CSS, JS, images and fonts: served from the cache at once and refreshed in the background.
// Bump VERSION when this file changes in a way that needs old caches cleared.
var VERSION = 'sdp-v1';
var PAGES = VERSION + '-pages', ASSETS = VERSION + '-assets', PDFS = VERSION + '-pdf';
var SCOPE = self.registration.scope;
var PRECACHE = [
  'index.html', 'contents.html', 'fr/index.html', 'fr/contents.html',
  'assets/site.css', 'assets/site.js', 'assets/katex/katex.min.css', 'assets/favicon.svg',
  'fr/assets/site.css', 'fr/assets/site.js', 'fr/assets/katex/katex.min.css',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png',
  'manifest.webmanifest', 'fr/manifest.webmanifest'
];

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
          return fetch(u).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
        }));
      });
    }));
});

function networkFirst(req, cacheName, fallbackHome) {
  return fetch(req).then(function (r) {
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
      var net = fetch(req).then(function (r) {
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
  if (req.mode === 'navigate' || /\.html?$/i.test(path) || path.slice(-1) === '/' || /\.webmanifest$/.test(path)) {
    e.respondWith(networkFirst(req, PAGES, req.mode === 'navigate')); return;
  }
  e.respondWith(staleWhileRevalidate(e));
});
