/* Tez yozish: klaviatura ustida ikki qo‘l. Keyingi tugmani bosadigan barmoq yashil bo‘lib, o‘sha tugmaga cho‘ziladi.
   QOLLAR.ula(klavEl) → { korsat(tugma, shift) } */
(function () {
'use strict';
var NS = 'http://www.w3.org/2000/svg';
/* barmoq: [qo‘l, asosiy tugma, uzunlik (tugma eni ulushida), eni] — 1..8 ilova.js dagi BARMOQ raqamlari, 0 — bosh barmoq */
var BAR = { 1: ['c', 'a', 1.55, 0.62], 2: ['c', 's', 1.95, 0.68], 3: ['c', 'd', 2.15, 0.7], 4: ['c', 'f', 1.95, 0.7], 5: ['o', 'j', 1.95, 0.7], 6: ['o', 'k', 2.15, 0.7], 7: ['o', 'l', 1.95, 0.68], 8: ['o', ';', 1.55, 0.62] };
function el(n, a, ota) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (ota) ota.appendChild(e); return e; }
function q(kl, k) { return kl.querySelector('[data-k="' + (k === '\\' ? '\\\\' : k === '"' ? '\\"' : k) + '"]'); }
window.QOLLAR = {
  ula: function (kl, barmoqTop) {
    var quti = kl.parentNode, svg = el('svg', { class: 'qollar', 'aria-hidden': 'true' }), joriy = null, oxirgi = [null, false];
    quti.classList.add('qolli');
    var defs = el('defs', {}, svg);
    var g1 = el('linearGradient', { id: 'qTeri', x1: '0', x2: '1', y1: '0', y2: '0' }, defs);
    [['0', '#d99a74'], ['.22', '#f2c4a2'], ['.55', '#f8d6ba'], ['.82', '#eab48f'], ['1', '#c98863']].forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1] }, g1); });
    var g2 = el('linearGradient', { id: 'qFaol', x1: '0', x2: '1' }, defs);
    [['0', '#4d9a2c'], ['.3', '#8bd45a'], ['.6', '#a3e06f'], ['1', '#4f9b2f']].forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1] }, g2); });
    var g3 = el('radialGradient', { id: 'qKaft', cx: '.5', cy: '.25', r: '.8' }, defs);
    [['0', '#f8d7bd'], ['.6', '#efbf9c'], ['1', '#d79c78']].forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1] }, g3); });
    var g4 = el('linearGradient', { id: 'qTirnoq', x1: '0', x2: '0', y1: '0', y2: '1' }, defs);
    [['0', '#fff1ea'], ['1', '#f2c9b5']].forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1] }, g4); });
    var f = el('filter', { id: 'qSoya', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    el('feDropShadow', { dx: '0', dy: '2', stdDeviation: '2', 'flood-color': '#5b3a24', 'flood-opacity': '.35' }, f);
    quti.appendChild(svg);
    function markaz(b, r0) { var r = b.getBoundingClientRect(); return { x: r.left - r0.left + r.width / 2, y: r.top - r0.top + r.height / 2, w: r.width, h: r.height }; }
    function barmoq(ota, x0, y0, x1, y1, en, faol, bosh) {
      var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), a = Math.atan2(dy, dx) * 180 / Math.PI - 90;
      var g = el('g', { transform: 'translate(' + x0 + ',' + y0 + ') rotate(' + a + ')', filter: 'url(#qSoya)', class: 'q-b' + (faol ? ' faol' : '') }, ota);
      var r = en / 2, rb = r * (bosh ? 1.25 : 1.16);
      /* uchiga qarab ingichkalashadigan barmoq: asosi kaft ichida */
      el('path', { d: 'M' + (-rb) + ',' + (-r) + ' C' + (-rb) + ',' + (L * 0.45) + ' ' + (-r * 1.02) + ',' + (L * 0.6) + ' ' + (-r) + ',' + (L - r) + ' A' + r + ',' + r + ' 0 0 0 ' + r + ',' + (L - r) + ' C' + (r * 1.02) + ',' + (L * 0.6) + ' ' + rb + ',' + (L * 0.45) + ' ' + rb + ',' + (-r) + ' Z', fill: faol ? 'url(#qFaol)' : 'url(#qTeri)', stroke: faol ? '#3f7f22' : '#b9785a', 'stroke-width': '1' }, g);
      [bosh ? [0.5] : [0.42, 0.7]][0].forEach(function (k) { el('path', { d: 'M' + (-r * 0.5) + ',' + (L * k) + ' q' + (r * 0.5) + ',' + (r * 0.3) + ' ' + (r * 1) + ',0', fill: 'none', stroke: faol ? '#3f7f22' : '#a86b4f', 'stroke-width': '1.1', opacity: '.5', 'stroke-linecap': 'round' }, g); });
      el('rect', { x: -r * 0.6, y: L - r * 1.9, width: r * 1.2, height: r * 1.5, rx: r * 0.58, fill: faol ? '#e3f9cf' : 'url(#qTirnoq)', stroke: faol ? '#5a9c37' : '#d6a289', 'stroke-width': '.8' }, g);
      return g;
    }
    function chiz() {
      var a = q(kl, 'a'), sp = q(kl, ' '); if (!a || !sp) return;
      var kw0 = a.getBoundingClientRect().width;
      quti.style.paddingBottom = Math.round(kw0 * 1.7) + 'px';
      var r0 = quti.getBoundingClientRect();
      svg.setAttribute('width', r0.width); svg.setAttribute('height', r0.height); svg.setAttribute('viewBox', '0 0 ' + r0.width + ' ' + r0.height);
      while (svg.lastChild !== defs) svg.removeChild(svg.lastChild);
      var ka = markaz(a, r0), kw = ka.w, spc = markaz(sp, r0);
      var ASOS = { 1: 1.35, 2: 1.8, 3: 1.95, 4: 1.75, 5: 1.75, 6: 1.95, 7: 1.8, 8: 1.35 }, EN = { 1: .6, 2: .68, 3: .72, 4: .72, 5: .72, 6: .72, 7: .68, 8: .6 };
      ['c', 'o'].forEach(function (qol) {
        var g = el('g', { class: 'q-qol' }, svg), fl = qol === 'c' ? [1, 2, 3, 4] : [5, 6, 7, 8], uy = {}, asos = {}, uch = {}, cx = 0, hy = 0;
        fl.forEach(function (n) { uy[n] = markaz(q(kl, BAR[n][1]), r0); cx += uy[n].x / 4; hy += uy[n].y / 4; });
        var ichS = qol === 'c' ? 1 : -1; /* qo‘lning ichki tomoni (bosh barmoq tomoni) */
        cx += ichS * kw * 0.15;
        fl.forEach(function (n) {
          asos[n] = { x: cx + (uy[n].x - cx) * 0.8, y: hy + kw * ASOS[n] };
          var m = joriy && joriy.n === n && joriy.t ? markaz(joriy.t, r0) : uy[n];
          uch[n] = { x: m.x, y: m.y - m.h * 0.12 };
        });
        var chet = asos[fl[qol === 'c' ? 0 : 3]], ichi = asos[fl[qol === 'c' ? 3 : 0]], ts = -ichS;
        var pastY = r0.height + kw * 0.2, yon = chet.x + ts * kw * 0.55, ich2 = ichi.x + ichS * kw * 0.75;
        /* kaft va bilak */
        el('path', { d: 'M' + (chet.x + ts * kw * 0.2) + ',' + (chet.y - kw * 0.45) +
          ' C' + (yon + ts * kw * 0.15) + ',' + (chet.y + kw * 0.2) + ' ' + (yon + ts * kw * 0.05) + ',' + (chet.y + kw * 1.2) + ' ' + (yon - ts * kw * 0.2) + ',' + pastY +
          ' L' + (ich2 + ichS * kw * 0.1) + ',' + pastY +
          ' C' + (ich2 + ichS * kw * 0.25) + ',' + (ichi.y + kw * 1.1) + ' ' + (ichi.x + ichS * kw * 0.6) + ',' + (ichi.y + kw * 0.1) + ' ' + (ichi.x + ichS * kw * 0.35) + ',' + (ichi.y - kw * 0.55) +
          ' C' + (ichi.x) + ',' + (ichi.y - kw * 0.85) + ' ' + (chet.x) + ',' + (chet.y - kw * 0.95) + ' ' + (chet.x + ts * kw * 0.2) + ',' + (chet.y - kw * 0.45) + ' Z',
          fill: 'url(#qKaft)', stroke: '#c48461', 'stroke-width': '1', filter: 'url(#qSoya)', class: 'q-kaft' }, g);
        /* bosh barmoq probelga */
        var bf = !!(joriy && joriy.n === 0 && qol === 'o');
        barmoq(g, ichi.x + ichS * kw * 0.2, ichi.y + kw * 1.7, spc.x + (qol === 'c' ? -spc.w * 0.2 : spc.w * 0.2), spc.y - spc.h * 0.1, kw * 0.82, bf, true);
        fl.forEach(function (n) { barmoq(g, asos[n].x, asos[n].y, uch[n].x, uch[n].y, kw * EN[n], !!(joriy && joriy.n === n), false); });
      });
    }
    var ro = window.ResizeObserver ? new ResizeObserver(function () { chiz(); }) : null;
    if (ro) ro.observe(kl); else window.addEventListener('resize', chiz);
    setTimeout(chiz, 30);
    return {
      korsat: function (k, shift) {
        oxirgi = [k, shift];
        if (k === undefined || k === null) joriy = null;
        else {
          var n = k === ' ' ? 0 : barmoqTop(k);
          joriy = { n: n, t: n ? q(kl, k) : null };
          if (!n) joriy.qol = null;
        }
        chiz();
      },
      yangila: chiz
    };
  }
};
})();
