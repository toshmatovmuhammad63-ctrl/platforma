/* PY.ishla(kod, kir, { jim, urug, chiq }) → Promise { holat: tamom | kirish | xato | kop | vaqt | toxtadi, chiq, xato, matn, qator } */
(function () {
'use strict';
var CHEGARA = 10000, ishchi = null, tayyor = null, raqam = 0, joriy = null, PY = window.PY = { holat: 'yoq' };
function yoqot() { if (ishchi) ishchi.terminate(); ishchi = null; tayyor = null; PY.holat = 'yoq'; }
PY.yukla = function () {
  if (tayyor) return tayyor; PY.holat = 'yuklanmoqda';
  tayyor = new Promise(function (ha, yoq) {
    function xato() { yoqot(); yoq(new Error('internet')); }
    if (!window.Worker) return xato();
    ishchi = new Worker('js/python-ishchi.js'); ishchi.onerror = function () { if (PY.holat === 'yuklanmoqda') xato(); };
    ishchi.onmessage = function (e) {
      var d = e.data; if (d.tur === 'tayyor') { PY.holat = 'tayyor'; return ha(); } if (d.tur === 'yuklanmadi') return xato();
      if (!joriy || d.id !== joriy.id) return;
      if (d.tur === 'chiq') { joriy.matn += d.matn; if (joriy.f) joriy.f(d.matn); }
      /* Dastur input() da to‘xtadi. «except:» uni ushlab qolsa ham, bir soniyadan keyin to‘xtatiladi. */
      if (d.tur === 'kerak' && !joriy.k) { joriy.k = 1; clearTimeout(joriy.v); joriy.v = setTimeout(function () { tugat({ holat: 'kirish' }, true); }, 1000); }
      if (d.tur === 'natija') tugat({ holat: d.holat, xato: d.xato, matn: d.matn, qator: d.qator });
    };
  });
  return tayyor;
};
function tugat(r, uz) { var j = joriy; if (!j) return; joriy = null; clearTimeout(j.v); if (uz) { yoqot(); PY.yukla().catch(function () {}); } r.chiq = j.matn; j.ha(r); }
PY.toxtat = function () { tugat({ holat: 'toxtadi' }, true); };
PY.ishla = function (kod, kir, o) {
  o = o || {}; return PY.yukla().then(function () { return new Promise(function (ha) {
    if (joriy) tugat({ holat: 'toxtadi' });
    joriy = { id: ++raqam, ha: ha, matn: '', f: o.chiq, v: setTimeout(function () { tugat({ holat: 'vaqt' }, true); }, CHEGARA) };
    ishchi.postMessage({ id: raqam, kod: String(kod).replace(/\u00a0/g, ' ').replace(/\r/g, ''), kir: kir || [], urug: o.urug || 1, jim: !!o.jim });
  }); });
};
/* Xatoni oddiy tilda tushuntirish */
PY.izoh = function (r) {
  var m = r.matn || '', n = (m.match(/'([^']+)'/) || [])[1], q = { IndentationError: 'Qator boshidagi bo‘sh joylar noto‘g‘ri. «:» dan keyingi qatorlar 4 ta bo‘sh joy ichkariga suriladi.', TabError: 'Tab va bo‘sh joy aralashib ketgan.', NameError: '«' + n + '» degan nom topilmadi. Imlosini tekshiring: matn bo‘lsa — qo‘shtirnoq kerak.', ZeroDivisionError: 'Nolga bo‘lish mumkin emas.', IndexError: 'Bunday tartib raqamli element yo‘q. Sanoq 0 dan boshlanadi.', KeyError: 'Lug‘atda bunday kalit yo‘q: ' + m, TypeError: 'Turlar mos emas. Masalan, matn bilan sonni qo‘shib bo‘lmaydi: int() yoki str() kerak bo‘lishi mumkin.', ValueError: 'Qiymat mos emas. Masalan, int() faqat butun songa o‘xshash matnni qabul qiladi.', AttributeError: 'Bu qiymatda bunday usul yo‘q. Usul nomini tekshiring.', ModuleNotFoundError: '«' + n + '» moduli bu yerda yo‘q.', RecursionError: 'Funksiya o‘zini to‘xtovsiz chaqiryapti.' }[r.xato];
  if (r.xato === 'SyntaxError') q = /expected ':'/.test(m) ? 'Qator oxirida ikki nuqta «:» yetishmayapti.' : /never closed/.test(m) ? 'Ochilgan qavs yopilmagan.' : /unterminated/.test(m) ? 'Qo‘shtirnoq yopilmagan.' : /invalid character/.test(m) ? 'Begona belgi bor. Kodda oddiy " yoki \' qo‘shtirnoq ishlating.' : /Maybe you meant '=='/.test(m) ? 'Taqqoslash uchun ikkita tenglik «==» yoziladi.' : 'Kod yozilishida xato bor. Qavs, qo‘shtirnoq va ikki nuqtani tekshiring.';
  return { joy: r.qator ? r.qator + '-qatorda xato' : 'Xato', matn: q || 'Dasturda xato bor.', asl: r.xato + ': ' + m };
};
})();
