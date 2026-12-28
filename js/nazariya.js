/* To‘liq nazariya va qo‘shimcha amaliyotlar.
   Fayllar kurs ochilganda yuklanadi (bosh sahifani sekinlashtirmaydi):
   NAZARIYA('kurs', { 'mavzu-id': { n: [{ s, m }], tf: [[ifoda, true|false, izoh]], py: [masala], web: [masala] } })
   n — to‘liq nazariya bo‘limlari, tf — «To‘g‘ri yoki noto‘g‘ri», py — Python masalalari, web — HTML/CSS/JS masalalari. */
(function () {
'use strict';
var KUTISH = {}, KELDI = {};
/* Qaysi kurs qaysi faylda. To‘liq platformada yopiq/data dan, bepul saytda faqat bepul sinov mavzusi. */
var FAYL = {
  'python': ['nazariya-python', 'buyruq-python'], 'web': ['nazariya-web', 'buyruq-web'], 'kompyuter-savodxonligi': ['nazariya-ks1', 'nazariya-ks2', 'buyruq-ks', 'amal-umumiy', 'amal-ks'],
  'kompyuter-0dan': ['nazariya-k0', 'amal-umumiy', 'amal-k0'], 'excel': ['nazariya-excel'], 'tez-yozish': ['nazariya-ty'], 'suniy-intellekt': ['nazariya-si', 'si-amaliy', 'si-modul1', 'si-modul2', 'si-mashq', 'si-kurs', 'si-modul3', 'si-m04', 'si-m05', 'si-m06'],
  'scratch-logo': ['nazariya-scratch', 'buyruq-scratch', 'amal-umumiy', 'amal-scratch'], 'kichiklar': ['nazariya-kichiklar', 'amal-umumiy', 'amal-kichik']
};
var BEPUL = { 'kompyuter-0dan': ['data/nazariya-demo.js'], 'excel': ['data/nazariya-excel-demo.js'],
  'web': ['data/nazariya-web-demo.js'], 'python': ['data/nazariya-python-demo.js'], 'scratch-logo': ['data/nazariya-scratch-demo.js'] };
var V = '?v=1';

function mavzuTop(kurs, id) {
  var m = window.PLATFORMA && PLATFORMA.mazmun[kurs], r = null;
  if (!m) return null;
  (m.bolimlar || []).forEach(function (b) { (b.mavzular || []).forEach(function (t) { if (t.id === id) r = t; }); });
  return r;
}
window.NAZARIYA = function (kurs, obj) {
  Object.keys(obj).forEach(function (id) {
    var t = mavzuTop(kurs, id), q = obj[id];
    if (!t || t._nz) return;
    t._nz = true;
    if (q.n && q.n.length) t.nazariya = q.n;
    var am = t.amaliyotlar = t.amaliyotlar || [];
    var tfBor = am.some(function (a) { return a.tur === 'tf'; });
    if (q.tf && q.tf.length && !tfBor) am.push({ id: 'tf-nz', tur: 'tf', qoshimcha: true, nomi: 'To‘g‘ri yoki noto‘g‘ri', izoh: 'Har bir ifodani to‘g‘ri yoki noto‘g‘ri deb belgilang.', savollar: q.tf.map(function (f) { return { s: f[0], j: !!f[1], i: f[2] || '' }; }) });
    if (q.py && q.py.length) {
      var pk = null; am.forEach(function (a) { if (a.tur === 'pykod' && !pk) pk = a; });
      if (!pk) { pk = { id: 'dastur', tur: 'pykod', qoshimcha: true, nomi: 'Python dasturlari', izoh: 'Kod yozing, ishga tushiring va tekshiring.', vazifalar: [] }; am.unshift(pk); }
      pk.vazifalar.forEach(function (v, i) { if (!v.daraja) v.daraja = i < 2 ? 1 : i < 3 ? 2 : 3; });
      q.py.forEach(function (v) { pk.vazifalar.push({ nomi: v.nomi, daraja: v.daraja, s: v.s, boshi: v.boshi || '', sinov: v.sinov || [], shart: v.shart || [], maslahat: v.maslahat || '', i: v.i || '', yechim: v.yechim }); });
    }
    if (q.web && q.web.length) {
      var i = 0; while (am[i] && /^(pykod|webkod)$/.test(am[i].tur)) i++;
      am.splice(i, 0, { id: 'web-maydon', tur: 'webkod', qoshimcha: true, nomi: 'Web amaliyot maydoni', izoh: 'HTML, CSS va JS yozib vazifani bajaring.', vazifalar: q.web });
    }
  });
};
/* Har bir buyruq kartasi: { nom, nima, qiladi, yoz, misol, natija, xato } — oddiy matn */
window.BUYRUQ = function (kurs, obj) {
  Object.keys(obj).forEach(function (id) { var t = mavzuTop(kurs, id); if (t && obj[id] && obj[id].length) t.buyruqlar = obj[id]; });
};
/* Kurs fayllarini yuklash. tayyor() — bir marta chaqiriladi. */
window.NZ = {
  kerak: function (kurs) { return !!(FAYL[kurs] || BEPUL[kurs]) && !KELDI[kurs]; },
  yukla: function (kurs, tayyor) {
    if (KELDI[kurs]) return tayyor();
    if (KUTISH[kurs]) return KUTISH[kurs].push(tayyor);
    var ochiq = window.QULF && QULF.ochiq, l = ochiq ? (FAYL[kurs] || []).map(function (f) { return 'yopiq/data/' + f + '.js'; }) : (BEPUL[kurs] || []);
    if (!l.length) { KELDI[kurs] = 1; return tayyor(); }
    KUTISH[kurs] = [tayyor];
    var qoldi = l.length, tugadi = false;
    function bitdi() { if (--qoldi > 0 || tugadi) return; tugadi = true; KELDI[kurs] = 1; var f = KUTISH[kurs]; delete KUTISH[kurs]; f.forEach(function (x) { try { x(); } catch (e) { setTimeout(function () { throw e; }); } }); }
    l.forEach(function (f) { var s = document.createElement('script'); s.src = f + V; s.async = false; s.onload = s.onerror = bitdi; document.head.appendChild(s); });
    setTimeout(function () { if (!tugadi) { qoldi = 1; bitdi(); } }, 15000);
  }
};
})();
