/* O‘yinli amaliyotlar. Har biri mavzuning birinchi amaliyoti bo‘lib qo‘shiladi va kurs sahifasining tepasida ko‘rinadi. */
(function () {
function qosh(kurs, mavzu, a) {
  a.tur = 'oyin'; a.qoshimcha = true;
  PLATFORMA.mazmun[kurs].bolimlar.forEach(function (b) { b.mavzular.forEach(function (t) { if (t.id === mavzu && t.amaliyotlar) t.amaliyotlar.unshift(a); }); });
}
qosh('kompyuter-savodxonligi', 'kompyuter-ishi', { id: 'ixtirochi', nomi: 'Kompyuter ixtirochisi', izoh: 'Narsalarni birlashtirib, 99 ta kashfiyot qiling: elektr va qumdan kompyuter, internet va sun’iy intellektgacha.', url: 'amaliyot/ixtirochi.html' });

PLATFORMA.mazmun['kompyuter-savodxonligi'].bolimlar.forEach(function (b) { b.mavzular.forEach(function (t) { if (t.id === 'tarmoqlar' && !t.amaliyotlar) t.amaliyotlar = []; }); });
qosh('kompyuter-savodxonligi', 'apparat', { id: 'qurilma-ulash', nomi: 'Qurilmalarni portlarga ulang', izoh: 'Smartfon, monitor, printer va boshqalarga mos kabelni tanlab, portga sudrang.', url: 'yopiq/amaliyot/qurilma-ulash.html' });
qosh('kompyuter-savodxonligi', 'tarmoqlar', { id: 'tarmoq-xona', nomi: 'Kompyuter xonasi tarmog‘i', izoh: 'Router, hub yoki switch bilan 6 ta kompyuterni ulang va tezlikni kuzating.', url: 'yopiq/amaliyot/tarmoq-xona.html' });
/* «Kompyuterni yig‘» — mavzuning eng birinchi amaliyoti */
PLATFORMA.mazmun['kompyuter-savodxonligi'].bolimlar.forEach(function (b) { b.mavzular.forEach(function (t) {
  if (t.id !== 'apparat' || !t.amaliyotlar) return;
  for (var i = 0; i < t.amaliyotlar.length; i++) if (t.amaliyotlar[i].id === 'oyin') { var o = t.amaliyotlar.splice(i, 1)[0]; o.izoh = 'Ochiq korpusga 14 ta qismni joylang va kompyuterni yoqing.'; t.amaliyotlar.unshift(o); break; }
}); });
})();
