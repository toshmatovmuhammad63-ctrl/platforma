/* Internetsiz ishlash uchun. Fayllar o‘zgarsa VERSIYA raqamini oshiring. */
var VERSIYA = 'platforma-v73';
/* Python (Pyodide) birinchi yuklangandan keyin shu yerda saqlanadi va internetsiz ham ishlaydi. */
var PYMANZIL = 'https://cdn.jsdelivr.net/pyodide/v0.29.0/full/', PYXOTIRA = 'pyodide-0.29.0';
var FAYLLAR = [
  './', 'data/qanday.js', 'js/qanday.js', 'css/qanday.css', 'index.html', 'manifest.json', 'css/uslub.css', 'css/kabinet.css', 'js/ilova.js', 'js/kabinet.js', 'js/qrcode.js', 'js/qulf.js', 'js/til.js', 'data/xabarlar.js', 'shrift/inter-latin.woff2', 'shrift/inter-latin-ext.woff2', 'shrift/inter-cyrillic.woff2', 'shrift/noto-serif-latin.woff2', 'shrift/noto-serif-latin-ext.woff2', 'shrift/noto-serif-cyrillic.woff2', 'js/logo.js', 'js/scratch.js', 'amaliyot/ixtirochi.html', 'amaliyot/texnika.js', 'data/texnika.js', 'data/katalog.js', 'data/kompyuter-0dan.js', 'data/kompyuter-savodxonligi.js', 'data/excel.js', 'data/videolar.js', 'data/nazariya-excel-demo.js', 'data/nazariya-web-demo.js', 'data/nazariya-python-demo.js', 'data/nazariya-scratch-demo.js', 'data/scratch-logo.js', 'data/web.js', 'data/python.js', 'data/tez-yozish.js', 'data/kompyuter-qoshimcha.js', 'data/web-qoshimcha.js', 'data/python-qoshimcha.js', 'data/suniy-intellekt.js', 'data/kichiklar.js', 'data/oyinlar.js', 'data/virtual-kompyuter.js', 'js/vk.js', 'js/vk-vazifa.js', 'data/python-amaliy.js', 'js/python.js', 'js/python-ishchi.js', 'js/ekran-klav.js', 'js/muharrir.js', 'js/laboratoriya.js', 'amaliyot/umumiy.css', 'amaliyot/umumiy.js', 'amaliyot/chizma.js', 'amaliyot/kompyuter-yigish.html', 'amaliyot/klaviatura.js', 'rasm/belgi-192.png', 'rasm/belgi-512.png', 'js/ofis.js', 'js/excel-oyna.js', 'oferta.html', 'css/amaliy.css', 'js/taklif.js', 'js/ide.js', 'js/qollar.js', 'js/nazariya.js', 'data/nazariya-demo.js', 'favicon.ico', 'rasm/belgi.svg', 'js/google.js', 'js/stat.js', 'css/yangi.css', 'js/propi.js', 'data/lugat.js', 'js/reja.js', 'js/lugat.js', 'js/imtihon.js', 'js/imlo.js', 'js/maqola.js', 'css/maqola.css', 'data/maqola.js', 'data/mavzular.js', 'js/ilmiy.js', 'js/tahlil.js', 'css/ilmiy.css', 'js/pdfdan.js', 'js/formatlash.js', 'js/yozamiz.js', 'js/materiallar.js', 'js/originallik.js', 'js/chiqarish.js', 'js/asboblar.js', 'js/asboblar2.js', 'css/asboblar.css'
];
/* Suratlar: birinchi kirishda mobil internetni yemasin — Wi-Fi (yoki tez internet) bo‘lsa orqa fonda saqlanadi,
   aks holda ochilganda saqlanadi. */
var KEYIN = [
  'ovoz/propi.mp3', 'rasm/vk-kompyuter.webp', 'rasm/karta/oyin.jpg', 'rasm/karta/portlar.jpg', 'rasm/karta/tarmoq.jpg', 'rasm/karta/kirit-chiqar.jpg', 'rasm/karta/yozish.jpg', 'rasm/karta/ekran-tanishuv.jpg', 'rasm/karta/ekran-klaviatura.jpg', 'rasm/karta/ekran-fayllar.jpg', 'rasm/karta/ekran-kalk.jpg', 'rasm/karta/ekran-rassom.jpg', 'rasm/karta/ekran-python.jpg', 'rasm/karta/ekran-matn.jpg', 'rasm/karta/ekran-jadval.jpg', 'rasm/karta/ekran-kod.jpg', 'rasm/karta/ekran-cmd.jpg', 'rasm/karta/ekran-fishing.jpg', 'rasm/karta/ekran-parol.jpg', 'rasm/karta/ekran-yorliqlar.jpg', 'rasm/karta/ekran-kabel.jpg', 'rasm/karta/ekran-qurilma.jpg', 'rasm/karta/ekran-xona.jpg', 'amaliyot/foto/korpus-bosh.jpg', 'amaliyot/foto/korpus-yigilgan.jpg', 'amaliyot/foto/batareya.jpg', 'amaliyot/foto/blok-pitaniya.jpg', 'amaliyot/foto/hdd.jpg', 'amaliyot/foto/kabel-24pin.jpg', 'amaliyot/foto/karnay.jpg', 'amaliyot/foto/klaviatura.jpg', 'amaliyot/foto/kommutator.jpg', 'amaliyot/foto/kompyuter.jpg', 'amaliyot/foto/kuler.jpg', 'amaliyot/foto/lan.jpg', 'amaliyot/foto/mikrofon.jpg', 'amaliyot/foto/modem.jpg', 'amaliyot/foto/monitor.jpg', 'amaliyot/foto/ona-plata.jpg', 'amaliyot/foto/printer.jpg', 'amaliyot/foto/protsessor.jpg', 'amaliyot/foto/quloqchin.jpg', 'amaliyot/foto/quvvat.jpg', 'amaliyot/foto/ram.jpg', 'amaliyot/foto/router.jpg', 'amaliyot/foto/sensorli.jpg', 'amaliyot/foto/sichqoncha.jpg', 'amaliyot/foto/skaner.jpg', 'amaliyot/foto/ssd-m2.jpg', 'amaliyot/foto/telefon.jpg', 'amaliyot/foto/termopasta.jpg', 'amaliyot/foto/videokarta.jpg', 'rasm/ekran-yigish-800.webp', 'rasm/ekran-yigish.webp', 'rasm/ekran-tarmoq-800.webp', 'rasm/ekran-tarmoq.webp', 'rasm/ekran-kompyuter-800.webp', 'rasm/ekran-kompyuter.webp', 'rasm/ekran-logo-800.webp', 'rasm/ekran-logo.webp'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSIYA).then(function (c) { return c.addAll(FAYLLAR.map(function (f) { return new Request(f, { cache: 'reload' }); })); /* brauzerning eski nusxasi yangi versiyaga aralashmasin */ }).then(function () { return self.skipWaiting(); }));
});
function tezInternet() {
  var c = self.navigator && self.navigator.connection;
  if (!c) return true;
  if (c.saveData) return false;
  if (c.type) return /wifi|ethernet/.test(c.type);
  return c.effectiveType === '4g';
}
self.addEventListener('activate', function (e) {
  if (tezInternet()) caches.open(VERSIYA).then(function (c) { KEYIN.reduce(function (p, f) { return p.then(function () { return c.match(f).then(function (m) { return m || c.add(f); }).catch(function () {}); }); }, Promise.resolve()); });
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf('platforma-') === 0 && x !== VERSIYA; /* shu manzildagi boshqa ilovalar xotirasiga tegilmaydi */ }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method === 'GET' && e.request.url.indexOf(PYMANZIL) === 0) {
    e.respondWith(caches.open(PYXOTIRA).then(function (c) { return c.match(e.request.url).then(function (m) { return m || fetch(e.request.url, { mode: 'cors', credentials: 'omit' }).then(function (r) { if (r.ok) c.put(e.request.url, r.clone()); return r; }); }); }));
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\.(mp4|webm)$/i.test(new URL(e.request.url).pathname)) return; /* video — to‘g‘ridan-to‘g‘ri serverdan (qismlab yuklanadi) */
  if (/\/(kirish|holat|sotib|chiqish|rejalar|xabarlar|ariza|google|statistika)$|\/kabinet\/|\/google\/|\/s\/[^/]+$/.test(new URL(e.request.url).pathname) || /[?&]kod=/.test(e.request.url)) return; /* kirish — doim serverdan */
  var u = new URL(e.request.url), vn = +VERSIYA.replace(/\D/g, ''), v = +(u.searchParams.get('v') || 0);
  function saqla(r) { if (r && r.ok && r.type === 'basic') { var n = r.clone(); caches.open(VERSIYA).then(function (c) { c.put(e.request, n); }); } return r; }
  if (e.request.mode !== 'navigate') {
    /* Fayllar (js, css, rasm, darslar): avval telefondagi nusxa — sahifa darhol ochiladi.
       Yangi versiya chiqqanda VERSIYA oshadi va eski nusxalar o‘chadi, shuning uchun eskirib qolmaydi.
       Sahifa bu xizmatchidan yangiroq bo‘lsa (?v= katta), fayl internetdan olinadi. */
    if (v > vn) { e.respondWith(fetch(e.request).then(saqla).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || Response.error(); }); })); return; }
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || fetch(e.request).then(saqla); }));
    return;
  }
  /* Sahifaning o‘zi: avval internetdan (yangi versiya bo‘lsa darhol ko‘rinsin). 3 soniyada javob bo‘lmasa — saqlangan nusxa.
     index.html faqat ilova sahifasi o‘rniga beriladi — o‘yin (iframe) yoki boshqa sahifa o‘rniga hech qachon. */
  var ilova = e.request.destination !== 'iframe' && /\/(index\.html)?$/.test(u.pathname);
  function saqlangan() { return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || (ilova ? caches.match('index.html') : null); }); }
  var tarmoq = fetch(e.request).then(saqla);
  e.respondWith(new Promise(function (ok) {
    var tugadi = false, t = setTimeout(function () { saqlangan().then(function (m) { if (m && !tugadi) { tugadi = true; ok(m); } }); }, 3000);
    tarmoq.then(function (r) { if (!tugadi) { tugadi = true; clearTimeout(t); ok(r); } }).catch(function () {
      clearTimeout(t); saqlangan().then(function (m) { if (!tugadi) { tugadi = true; ok(m || Response.error()); } });
    });
  }));
});
