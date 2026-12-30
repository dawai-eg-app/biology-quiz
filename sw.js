/* واحة الأحياء - service worker v9
   Offline-first for the whole app.
   - Cache names are namespaced "waha-ar-" so the English app on the same origin
     (dawai-eg-app.github.io/biology-quiz-en) never deletes this cache, and vice versa.
   - Rule: never store a response that was redirected, came from another host,
     or is not a clean same-origin 200.
   - Install caches the shell first, then warms the rest of the files; a file that
     fails to warm is retried on first online use by the fetch handler. */
var C = 'waha-ar-v135';
var A = ['./', 'index.html', 'app.js', 'data_q.js', 'data_qfix.js', 'ess3pe3.js', 'data_i1.js', 'data_i2.js', 'l4bank.js', 'l4img1.js', 'l4img2.js', 'l4img3.js', 'l4img4.js', 'l4img5.js', 'l4img6.js', 'l4img7.js', 'l4img8.js', 'l5img1.js', 'l5img2.js', 'l5img3.js', 'l5img4.js', 'l5img5.js', 'l5img6.js', 'l5img7.js', 'l5img8.js', 'l5img9.js', 'l5img10.js', 'l5img11.js', 'l5img12.js', 'l5img13.js', 'l5img14.js', 'l5img15.js', 'l5img16.js', 'l5img17.js', 'l5img18.js', 'l5img19.js', 'l5img20.js', 'l5bankx.js', 'l3pe1x.js', 'l3pe1bx.js', 'l3pe1ex.js', 'l3pe1eimg.js', 'l3pe1bimg1.js', 'l3pe1bimg2.js', 'l3pe1bimg3.js', 'l3pe2x.js', 'l3pe2img1.js', 'l3pe2img2.js', 'l3pe2img3.js', 'l3pe2img4.js','l3pe3img1.js','l3pe3img2.js','l3pe3x.js','l3pe3bimg1.js','l3pe3bimg2.js','l3pe3b.js','l3pe3cimg1.js','l3pe3cimg2.js','l3pe3c.js','l3pe3dimg1.js','l3pe3dimg2.js','l3pe3dimg3.js','l3pe3d.js','l3pe3eimg1.js','l3pe3e.js','l3note3.js','ch3timg1.js','ch3timg2.js','ch3tbank.js',,'ch3tbank.js','ch7i01.js','ch7i02.js','ch7i03.js','ch7i04.js','ch7i05.js','ch7i06.js','ch7i07.js','ch7i08.js','ch7i09.js','ch7i10.js','ch7i11.js','ch7i12.js','ch7i13.js','ch7i14.js','ch7i15.js','ch7i16.js','ch7i17.js','ch7i18.js','ch7i19.js','ch7i20.js','ch7i21.js','ch7i22.js','ch7i23.js','ch7i24.js','ch7i25.js','ch7i26.js','ch7i27.js','ch7i28.js','ch7i29.js','ch7i30.js','ch7i31.js','ch7i32.js','ch7i33.js','ch7b1.js','ch7b2.js','ch6i01.js','ch6i02.js','ch6i03.js','ch6i04.js','ch6i05.js','ch6i06.js','ch6i07.js','ch6i08.js','ch6i09.js','ch6i10.js','ch6i11.js','ch6i12.js','ch6bank.js','ch5i01.js','ch5i02.js','ch5i03.js','ch5i04.js','ch5i05.js','ch5i06.js','ch5i07.js','ch5i08.js','ch5i09.js','ch5i10.js','ch5i11.js','ch5i12.js','ch5i13.js','ch5i14.js','ch5b1.js','ch5c2.js','ch7ai01.js','ch7ai02.js','ch7ai03.js','ch7ai04.js','ch7ai05.js','ch7ai06.js','ch7ai07.js','ch7ai08.js','ch7ai09.js','ch7ai10.js','ch7ai11.js','ch7ai12.js','ch7ai13.js','ch7ai14.js','ch7ai15.js','ch7ai16.js','ch7abank.js','ch4i01.js','ch4i02.js','ch4i03.js','ch4i04.js','ch4i05.js','ch4i06.js','ch4i07.js','ch4i08.js','ch4i09.js','ch4i10.js','ch4i11.js','ch4i12.js','ch4i13.js','ch4i14.js','ch4i15.js','ch4c1.js','ch4c2.js','tests123img1.js','tests123img2.js','tests123img3.js','tests123img4.js','tests123img5.js','tests123img6.js','tests123img7.js','tests123img8.js','tests123img9.js','tests123img10.js','tests123bank.js', 'biomodels26.js', 'essmodels26.js', 'essl2.js', 'essl2img.js', 'biofigs26.js', 'modeltag.js', 'flagclean.js', 'figs44.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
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
