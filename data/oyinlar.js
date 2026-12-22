/* O‘yinli amaliyotlar. Har biri mavzuning birinchi amaliyoti bo‘lib qo‘shiladi va kurs sahifasining tepasida ko‘rinadi. */
(function () {

/* «Kompyuterni yig‘» — mavzuning eng birinchi amaliyoti */
PLATFORMA.mazmun['kompyuter-savodxonligi'].bolimlar.forEach(function (b) { b.mavzular.forEach(function (t) {
  if (t.id !== 'apparat' || !t.amaliyotlar) return;
  for (var i = 0; i < t.amaliyotlar.length; i++) if (t.amaliyotlar[i].id === 'oyin') { var o = t.amaliyotlar.splice(i, 1)[0]; o.izoh = 'Ochiq korpusga 14 ta qismni joylang va kompyuterni yoqing.'; t.amaliyotlar.unshift(o); break; }
}); });
})();
