/* Internetsiz ishlash uchun. Fayllar o‘zgarsa VERSIYA raqamini oshiring. */
var VERSIYA = 'platforma-v23';
/* Python (Pyodide) birinchi yuklangandan keyin shu yerda saqlanadi va internetsiz ham ishlaydi. */
var PYMANZIL = 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/', PYXOTIRA = 'pyodide-0.29.0';
var FAYLLAR = [
  './', 'index.html', 'manifest.json', 'css/uslub.css', 'css/kabinet.css', 'js/ilova.js', 'js/kabinet.js', 'js/qulf.js', 'js/til.js', 'data/xabarlar.js', 'shrift/inter-latin.woff2', 'shrift/inter-latin-ext.woff2', 'shrift/inter-cyrillic.woff2', 'shrift/noto-serif-latin.woff2', 'shrift/noto-serif-latin-ext.woff2', 'shrift/noto-serif-cyrillic.woff2',
  'js/logo.js', 'js/scratch.js', 'amaliyot/ixtirochi.html', 'data/katalog.js', 'data/kompyuter-savodxonligi.js', 'data/scratch-logo.js', 'data/web.js', 'data/python.js', 'data/tez-yozish.js',
  'data/kompyuter-qoshimcha.js', 'data/web-qoshimcha.js', 'data/python-qoshimcha.js', 'data/suniy-intellekt.js', 'data/kichiklar.js',
  'data/oyinlar.js', 'data/virtual-kompyuter.js', 'js/ofis.js', 'js/excel-oyna.js', 'js/vk.js', 'js/vk-vazifa.js', 'data/python-amaliy.js', 'js/python.js', 'js/python-ishchi.js', 'js/ekran-klav.js', 'js/muharrir.js', 'js/laboratoriya.js',
  'amaliyot/umumiy.css', 'amaliyot/umumiy.js', 'amaliyot/chizma.js', 'amaliyot/kompyuter-yigish.html', 'rasm/vk-kompyuter.webp', 'rasm/karta/oyin.jpg', 'rasm/karta/portlar.jpg', 'rasm/karta/tarmoq.jpg', 'rasm/karta/kirit-chiqar.jpg', 'rasm/karta/yozish.jpg', 'rasm/karta/ekran-tanishuv.jpg', 'rasm/karta/ekran-klaviatura.jpg', 'rasm/karta/ekran-fayllar.jpg', 'rasm/karta/ekran-kalk.jpg', 'rasm/karta/ekran-rassom.jpg', 'rasm/karta/ekran-python.jpg', 'rasm/karta/ekran-matn.jpg', 'rasm/karta/ekran-jadval.jpg', 'rasm/karta/ekran-kod.jpg', 'rasm/karta/ekran-cmd.jpg', 'rasm/karta/ekran-fishing.jpg', 'rasm/karta/ekran-parol.jpg', 'rasm/karta/ekran-yorliqlar.jpg', 'rasm/karta/ekran-kabel.jpg', 'amaliyot/klaviatura.js', 'rasm/belgi-192.png', 'rasm/belgi-512.png',
  'amaliyot/foto/korpus-bosh.jpg', 'amaliyot/foto/korpus-yigilgan.jpg', 'amaliyot/foto/batareya.jpg', 'amaliyot/foto/blok-pitaniya.jpg', 'amaliyot/foto/hdd.jpg', 'amaliyot/foto/kabel-24pin.jpg', 'amaliyot/foto/karnay.jpg', 'amaliyot/foto/klaviatura.jpg', 'amaliyot/foto/kommutator.jpg', 'amaliyot/foto/kompyuter.jpg', 'amaliyot/foto/kuler.jpg', 'amaliyot/foto/lan.jpg', 'amaliyot/foto/mikrofon.jpg', 'amaliyot/foto/modem.jpg', 'amaliyot/foto/monitor.jpg', 'amaliyot/foto/ona-plata.jpg', 'amaliyot/foto/printer.jpg', 'amaliyot/foto/protsessor.jpg', 'amaliyot/foto/quloqchin.jpg', 'amaliyot/foto/quvvat.jpg', 'amaliyot/foto/ram.jpg', 'amaliyot/foto/router.jpg', 'amaliyot/foto/sensorli.jpg', 'amaliyot/foto/sichqoncha.jpg', 'amaliyot/foto/skaner.jpg', 'amaliyot/foto/ssd-m2.jpg', 'amaliyot/foto/telefon.jpg', 'amaliyot/foto/termopasta.jpg', 'amaliyot/foto/videokarta.jpg'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSIYA).then(function (c) { return c.addAll(FAYLLAR); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf('platforma-') === 0 && x !== VERSIYA; /* shu manzildagi boshqa ilovalar xotirasiga tegilmaydi */ }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method === 'GET' && e.request.url.indexOf(PYMANZIL) === 0) {
    e.respondWith(caches.open(PYXOTIRA).then(function (c) { return c.match(e.request.url).then(function (m) { return m || fetch(e.request.url, { mode: 'cors', credentials: 'omit' }).then(function (r) { if (r.ok) c.put(e.request.url, r.clone()); return r; }); }); }));
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/(kirish|holat|sotib|chiqish)$|\/kabinet\/|\/s\/[^/]+$/.test(new URL(e.request.url).pathname) || /[?&]kod=/.test(e.request.url)) return; /* kirish — doim serverdan */
  /* Avval internetdan yangisini olishga harakat qiladi, bo‘lmasa saqlanganini beradi. */
  e.respondWith(fetch(e.request).then(function (r) {
    if (r && r.ok) { var nusxa = r.clone(); caches.open(VERSIYA).then(function (c) { c.put(e.request, nusxa); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()); }); }));
});
