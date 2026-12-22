/* Virtual kompyuter topshiriqlari qaysi mavzuda ko‘rinishi. Topshiriqlarning o‘zi: js/vk-vazifa.js */
(function () {
var M = { 'operatsion-tizim': ['tanishuv'], klaviatura: ['klaviatura'], fayllar: ['papka', 'nusxa'], kengaytmalar: ['tartib', 'loyiha'], 'dastur-turlari': ['hisob', 'uycha', 'kvadratlar'], 'matn-muharriri': ['taklifnoma', 'bezash'], 'elektron-jadval': ['baholar', 'dokon', 'imtihon'] };
PLATFORMA.vk = {};
PLATFORMA.mazmun['kompyuter-savodxonligi'].bolimlar.forEach(function (b) { b.mavzular.forEach(function (t) {
  (M[t.id] || []).slice().reverse().forEach(function (id) { var v = VK.VAZIFALAR.filter(function (x) { return x.id === id; })[0]; if (!v) return; PLATFORMA.vk[id] = 'kompyuter-savodxonligi/' + t.id + '/vk-' + id; (t.amaliyotlar = t.amaliyotlar || []).unshift({ id: 'vk-' + id, tur: 'vk', qoshimcha: true, vazifa: id, nomi: v.nom, izoh: v.qisqa }); });
}); });
})();
