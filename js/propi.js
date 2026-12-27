/* Propi — platforma yordamchisi: ko‘k ekran-robot (ProPC rangi). Kod bilan chizilgan (SVG), rasm fayli yo‘q.
   PROPI.svg(kayfiyat) — personaj; PROPI.ayt(kayfiyat, matn) — personaj va gap pufagi.
   Kayfiyatlar: salom, xursand, dalda, oylayapti, eshityapti, gapiryapti */
(function () {
  'use strict';
  var N = 0;
  function kozlar(k) {
    if (k === 'xursand') return '<g class="pr-koz" fill="none" stroke="#5ff2ff" stroke-width="7" stroke-linecap="round"><path d="M64 84q11-14 22 0"/><path d="M114 84q11-14 22 0"/></g>';
    if (k === 'dalda') return '<g class="pr-koz"><ellipse cx="75" cy="82" rx="9" ry="11" fill="#5ff2ff"/><ellipse cx="125" cy="82" rx="9" ry="11" fill="#5ff2ff"/><circle cx="78" cy="78" r="3" fill="#fff"/><circle cx="128" cy="78" r="3" fill="#fff"/><path d="M62 65q10-7 22-6M138 65q-10-7-22-6" stroke="#5ff2ff" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
    if (k === 'oylayapti') return '<g class="pr-koz"><ellipse cx="78" cy="76" rx="9" ry="10" fill="#5ff2ff"/><ellipse cx="128" cy="76" rx="9" ry="10" fill="#5ff2ff"/><path d="M64 62h22M116 57l22 5" stroke="#5ff2ff" stroke-width="4" stroke-linecap="round"/></g>';
    var r = k === 'eshityapti' ? 13 : 12;
    return '<g class="pr-koz pr-ochiq"><ellipse cx="75" cy="80" rx="10" ry="' + r + '" fill="#5ff2ff"/><ellipse cx="125" cy="80" rx="10" ry="' + r + '" fill="#5ff2ff"/><circle cx="79" cy="75" r="3.5" fill="#fff"/><circle cx="129" cy="75" r="3.5" fill="#fff"/></g>';
  }
  function ogiz(k) {
    var s = 'fill="none" stroke="#5ff2ff" stroke-width="6" stroke-linecap="round"';
    if (k === 'xursand') return '<path d="M80 100q20 26 40 0z" fill="#5ff2ff" stroke="#5ff2ff" stroke-width="4" stroke-linejoin="round"/>';
    if (k === 'dalda') return '<path d="M86 107q14 10 28 0" ' + s + '/>';
    if (k === 'oylayapti') return '<path d="M90 110h22" ' + s + '/>';
    if (k === 'eshityapti') return '<circle cx="100" cy="108" r="7" ' + s + '/>';
    if (k === 'gapiryapti') return '<ellipse class="pr-ogiz" cx="100" cy="108" rx="13" ry="10" fill="#5ff2ff"/>';
    return '<path d="M82 102q18 18 36 0" ' + s + '/>';
  }
  function qollar(k) {
    var rang = 'stroke="#2a55f0" stroke-width="13" stroke-linecap="round" fill="none"';
    var chap = '<path d="M46 156q-22 8-24 30" ' + rang + '/><circle cx="21" cy="190" r="9" fill="#5b7dff"/>';
    if (k === 'salom') return chap + '<g class="pr-qol-silk"><path d="M154 154q26-6 30-34" ' + rang + '/><circle cx="186" cy="114" r="10" fill="#5b7dff"/></g>';
    if (k === 'xursand') return '<path d="M46 154q-26-6-30-34" ' + rang + '/><circle cx="14" cy="114" r="10" fill="#5b7dff"/><path d="M154 154q26-6 30-34" ' + rang + '/><circle cx="186" cy="114" r="10" fill="#5b7dff"/>';
    if (k === 'dalda') return chap + '<path d="M154 158q22 2 30-16" ' + rang + '/><g transform="translate(186 134)"><circle r="12" fill="#5b7dff"/><rect x="-4" y="-22" width="8" height="16" rx="4" fill="#5b7dff"/></g>';
    if (k === 'oylayapti') return chap + '<path d="M154 162q20 16-14 -2" ' + rang + '/><circle cx="136" cy="142" r="10" fill="#5b7dff"/>';
    return chap + '<path d="M154 156q22 8 24 30" ' + rang + '/><circle cx="179" cy="190" r="9" fill="#5b7dff"/>';
  }
  function bezak(k) {
    if (k === 'xursand') return '<g class="pr-uchqun" fill="#ffd24a"><path d="M22 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><path d="M182 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><circle cx="186" cy="74" r="4"/></g>';
    if (k === 'oylayapti') return '<g class="pr-nuqta" fill="#8fb0ff"><circle cx="170" cy="44" r="4"/><circle cx="182" cy="30" r="6"/><circle cx="194" cy="12" r="8"/></g>';
    if (k === 'eshityapti') return '<g class="pr-tolqin" fill="none" stroke="#39d5ff" stroke-width="5" stroke-linecap="round"><path d="M18 66q-10 20 0 40"/><path d="M4 54q-16 32 0 64"/><path d="M182 66q10 20 0 40"/><path d="M196 54q16 32 0 64"/></g>';
    return '';
  }
  function svg(k, cls) {
    var i = ++N;
    return '<svg class="propi ' + (cls || '') + ' pr-' + k + '" viewBox="-14 -6 228 236" role="img" aria-label="Propi">' +
      '<defs><linearGradient id="prg' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a74ff"/><stop offset="1" stop-color="#1730c4"/></linearGradient>' +
      '<radialGradient id="pre' + i + '" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#0c22a8"/><stop offset="1" stop-color="#00043c"/></radialGradient></defs>' +
      '<ellipse class="pr-soya" cx="100" cy="220" rx="52" ry="7" fill="#1730c4" opacity=".16"/>' +
      bezak(k) +
      '<g class="pr-tana">' + qollar(k) +
      '<path d="M56 142h88q12 0 12 14v14q0 34-56 34t-56-34v-14q0-14 12-14z" fill="url(#prg' + i + ')"/>' +
      '<path d="M100 158l24 10-24 10-24-10z" fill="#fff"/><path d="M86 174v9q14 9 28 0v-9M124 168v13" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<rect x="88" y="132" width="24" height="14" rx="4" fill="#1a35c9"/>' +
      '<path d="M100 36V16" stroke="#2a55f0" stroke-width="7" stroke-linecap="round"/><circle class="pr-antenna" cx="100" cy="12" r="10" fill="#39d5ff"/>' +
      '<rect x="24" y="34" width="152" height="106" rx="34" fill="url(#prg' + i + ')"/>' +
      '<rect x="38" y="48" width="124" height="78" rx="22" fill="url(#pre' + i + ')"/>' +
      '<path d="M50 58q14-8 32-6" stroke="#fff" stroke-width="5" opacity=".22" fill="none" stroke-linecap="round"/>' +
      '<rect x="12" y="70" width="16" height="36" rx="8" fill="#5b7dff"/><rect x="172" y="70" width="16" height="36" rx="8" fill="#5b7dff"/>' +
      kozlar(k) + ogiz(k) + '</g></svg>';
  }
  function ayt(k, matn, qoshimcha) {
    return '<div class="propi-qator">' + svg(k) + '<div class="propi-gap"><p>' + matn + '</p>' + (qoshimcha || '') + '</div></div>';
  }
  /* ---------- Ovoz ----------
     Bitta fayl (ovoz/propi.mp3), ichida tayyor jumlalar; har biri [boshi, oxiri (soniya), matn].
     Muallifning klon ovozi. Faqat o‘zbekcha interfeysda, faqat foydalanuvchi ekranga tekkanidan keyin chalinadi. */
  var FAYL = 'ovoz/propi.mp3?v=58', OCHIQ = 'platforma-propi-ovoz';
  var JUMLA = {
    salom: [0, 3.65, 'Salom! Men Propi. Bugungi rejani birga bajaramizmi?'],
    davom: [3.8, 6.1, 'Zo‘r boshlanish! Davom etamiz.'],
    bitta: [6.22, 8.45, 'Bitta qoldi, deyarli tayyor!'],
    bajarildi: [8.52, 11.05, 'Barakalla! Bugungi reja bajarildi.'],
    ajoyib: [11.17, 12.6, 'Ajoyib natija!'],
    yana: [12.7, 15.75, 'Xato ham o‘rganishning bir qismi. Yana urinib ko‘ring.'],
    imtihon: [15.88, 18.2, 'Imtihondan o‘tdingiz, tabriklayman!'],
    parol: [18.35, 21.32, 'Parol va SMS-kodni hech kimga aytmang.'],
    saqlash: [21.42, 24.62, 'Ishingizni Ctrl + S bilan tez-tez saqlang.'],
    qaytarish: [24.72, 27.79, 'Adashsangiz, Ctrl + Z orqaga qaytaradi.']
  };
  var ctx = null, bufer = null, manba = null, tegildi = false;
  document.addEventListener('pointerdown', function () { tegildi = true; }, true);
  document.addEventListener('keydown', function () { tegildi = true; }, true);
  function yoniq() { try { return localStorage.getItem(OCHIQ) !== '0'; } catch (e) { return true; } }
  function mumkin() { return (window.AudioContext || window.webkitAudioContext) && (!window.TIL || TIL.kod === 'uz'); }
  function toxta() { if (manba) { var m = manba; manba = null; try { m.stop(); } catch (e) {} if (m.tugadi) m.tugadi(); } }
  /* id — jumla; quti — ichida .propi bor element (gapirayotganda og‘zi qimirlaydi) */
  function gapir(id, quti) {
    var j = JUMLA[id], k = quti && quti.closest('.propi-qator, .bg-propi');
    if (j && k) k.setAttribute('data-jumla', id); /* karnay yoki Propi bosilsa, shu jumla qayta aytiladi */
    if (!j || !yoniq() || !mumkin() || !tegildi) return;
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    var tayyor = bufer || (bufer = fetch(FAYL).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (ok, xato) { ctx.decodeAudioData(a, ok, xato); }); })
      .catch(function (e) { bufer = null; throw e; }));
    var navbat = ++N, joy = location.hash; gapir.oxirgi = navbat;
    tayyor.then(function (b) {
      if (gapir.oxirgi !== navbat || location.hash !== joy || !yoniq()) return;
      toxta();
      var s = ctx.createBufferSource(), eski = quti && quti.querySelector('svg.propi'), yangi = null;
      s.buffer = b; s.connect(ctx.destination);
      if (eski) { var t = document.createElement('div'); t.innerHTML = svg('gapiryapti'); yangi = t.firstChild; eski.parentNode.replaceChild(yangi, eski); }
      s.tugadi = function () { if (yangi && yangi.parentNode) yangi.parentNode.replaceChild(eski, yangi); };
      s.onended = function () { if (manba === s) { manba = null; s.tugadi(); } };
      manba = s; s.start(0, j[0], Math.max(0.1, Math.min(j[1], b.duration) - j[0]));
      window.PROPI.chalindi = id;
    }).catch(function () {});
  }
  var KARNAY = { bor: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>', yoq: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>' };
  /* Ovozni yoqish/o‘chirish tugmasi */
  function tugma() {
    if (!mumkin()) return '';
    var y = yoniq();
    return '<button type="button" class="pr-ovoz" data-propi-ovoz aria-pressed="' + y + '" aria-label="Propi ovozi">' + (y ? KARNAY.bor : KARNAY.yoq) + '</button>';
  }
  /* Karnay: Propi gapirayotgan bo‘lsa — ovozni o‘chiradi; jim bo‘lsa — yoqadi va gapni aytadi. */
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var b = e.target.closest('[data-propi-ovoz]');
    if (!b) { /* natija ekranida Propining o‘zini bosish ham gapni qayta aytadi */
      var p = e.target.closest('svg.propi'), q = p && p.closest('.propi-qator[data-jumla]');
      if (q) gapir(q.getAttribute('data-jumla'), q);
      return;
    }
    var y = !(manba && yoniq()); try { localStorage.setItem(OCHIQ, y ? '1' : '0'); } catch (x) {}
    b.setAttribute('aria-pressed', y); b.innerHTML = y ? KARNAY.bor : KARNAY.yoq;
    if (!y) { toxta(); return; }
    var k = b.closest('.propi-qator, .bg-propi');
    if (!k) return;
    if (k.classList.contains('bg-propi')) k.querySelector('.bg-propi-tugma').click(); /* bosh sahifa: gap matni ham yangilanadi */
    else gapir(k.getAttribute('data-jumla'), k);
  });
  window.addEventListener('hashchange', toxta);
  window.PROPI = { svg: svg, ayt: ayt, gapir: gapir, tugma: tugma, matn: function (id) { return JUMLA[id][2]; } };
})();
