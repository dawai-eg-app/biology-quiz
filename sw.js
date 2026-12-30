/* واحة الأحياء - service worker v9
   Offline-first for the whole app.
   - Cache names are namespaced "waha-ar-" so the English app on the same origin
     (dawai-eg-app.github.io/biology-quiz-en) never deletes this cache, and vice versa.
   - Rule: never store a response that was redirected, came from another host,
     or is not a clean same-origin 200.
   - Install caches the shell first, then warms the rest of the files; a file that
     fails to warm is retried on first online use by the fetch handler. */
var C = 'waha-ar-v146';
var A = ['./', 'index.html', 'app.js', 'bundle1.js', 'bundle2.js', 'bundle3.js', 'bundle4.js', 'bundle5.js', 'bundle6.js', 'bundle7.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
var PREFIX = 'waha-ar-';
var LEGACY = 'waha-v';

function clean(res) {
  if (!res) return false;
  if (res.status !== 200) return false;
  if (res.redirected) return false;
  if (res.type && res.type !== 'basic') return false;
  try {
    if (new URL(res.url, self.location.href).origin !== self.location.origin) return false;
  } catch (e) { return false; }
  return true;
}

function keep(cache, key, res) {
  if (!clean(res)) return Promise.resolve(false);
  return cache.put(key, res.clone()).then(function () { return true; }).catch(function () { return false; });
}

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    var cache = await caches.open(C);
    var core = true;
    for (var i = 0; i < A.length; i++) {
      var url = A[i];
      var isCore = (url === './' || url === 'index.html');
      try {
        var res = await fetch(new Request(url, { cache: 'reload', credentials: 'same-origin' }));
        var ok = await keep(cache, url, res);
        if (!ok && isCore) core = false;
      } catch (err) {
        if (isCore) core = false;
      }
    }
    if (!core) throw new Error('waha: app shell not cacheable, keeping previous worker');
  })());
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) {
      if (k === C) return false;
      return k.indexOf(PREFIX) === 0 || k.indexOf(LEGACY) === 0;
    }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  var isNav = (req.mode === 'navigate') || url.pathname === '/' || url.pathname.slice(-11) === '/index.html';
  if (isNav) {
    /* network-first: a new publish must show up on the first open, not after a manual cache clear */
    e.respondWith((async function () {
      try {
        var net = await fetch(new Request(req, { cache: 'no-store', credentials: 'same-origin' }));
        if (clean(net)) {
          var cn = await caches.open(C);
          cn.put('index.html', net.clone()).catch(function () {});
          return net;
        }
      } catch (err) {}
      var shell = (await caches.match('index.html')) || (await caches.match('./'));
      if (shell) return shell;
      return new Response('', { status: 504, statusText: 'offline' });
    })());
    return;
  }

  e.respondWith((async function () {
    var cached = await caches.match(req);
    if (cached) return cached;
    try {
      var res = await fetch(req);
      if (clean(res)) {
        var cache = await caches.open(C);
        cache.put(req, res.clone()).catch(function () {});
      }
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        var shell = (await caches.match('./')) || (await caches.match('index.html'));
        if (shell) return shell;
      }
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});
