/* «Texnika qanday yasaladi» o‘yinlari uchun umumiy chizmalar: haqiqiy surat kartasi, simlar, gradiyentlar.
   umumiy.js dan keyin ulanadi. */
(function () {
'use strict';
function n(k, f) { var s = ''; for (var i = 0; i < k; i++) s += f(i); return s; }
function R(x, y, w, h, f, r, q) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (r ? ' rx="' + r + '"' : '') + ' ' + (q || '') + '/>'; }
function C(x, y, r, f, q) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (q || '') + '/>'; }
function P(d, f, q) { return '<path d="' + d + '" fill="' + (f || 'none') + '" ' + (q || '') + '/>'; }
function T(x, y, m, s, f, q) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" fill="' + f + '" font-family="Segoe UI,Arial" text-anchor="middle" ' + (q || '') + '>' + m + '</text>'; }
/* Haqiqiy surat: oq karta ichida (papka sahifada TX.papka bilan beriladi) */
function F(nom, w, h, eski) { if (!nom || (TX.bor && TX.bor.indexOf(nom) < 0)) return eski || ''; TX.foto = true; return R(0, 0, w, h, '#fff', 8) + '<image href="' + TX.papka + nom + '.webp" x="3" y="3" width="' + (w - 6) + '" height="' + (h - 6) + '" preserveAspectRatio="xMidYMid meet"/>'; }
/* Sim: tekis egri chiziq, rangli, uchida ulagich */
function sim(d, r, q) { return '<g class="tush">' + P(d, '', 'stroke="#0b1220" stroke-width="' + ((q || 5) + 3) + '" stroke-linecap="round" opacity=".35"') + P(d, '', 'stroke="' + r + '" stroke-width="' + (q || 5) + '" stroke-linecap="round"') + '</g>'; }
var DEF = '<defs>' +
  '<linearGradient id="tx-met" x2="0" y2="1"><stop stop-color="#f1f5f9"/><stop offset=".45" stop-color="#94a3b8"/><stop offset="1" stop-color="#cbd5e1"/></linearGradient>' +
  '<linearGradient id="tx-metx" x2="1"><stop stop-color="#e2e8f0"/><stop offset=".5" stop-color="#8a99ab"/><stop offset="1" stop-color="#d5dde6"/></linearGradient>' +
  '<linearGradient id="tx-qora" x2="0" y2="1"><stop stop-color="#3b4452"/><stop offset="1" stop-color="#0b1018"/></linearGradient>' +
  '<linearGradient id="tx-sariq" x2="1" y2="1"><stop stop-color="#fcd34d"/><stop offset="1" stop-color="#d4a017"/></linearGradient>' +
  '<linearGradient id="tx-kok" x2="1" y2="1"><stop stop-color="#1b8fb0"/><stop offset="1" stop-color="#075a75"/></linearGradient>' +
  '<linearGradient id="tx-qizil" x2="1" y2="1"><stop stop-color="#d62828"/><stop offset="1" stop-color="#8c1414"/></linearGradient>' +
  '<linearGradient id="tx-yashil" x2="1" y2="1"><stop stop-color="#1f6f4a"/><stop offset="1" stop-color="#0d3b27"/></linearGradient>' +
  '<linearGradient id="tx-oyna" x2="1" y2="1"><stop stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#e2e8f0" stop-opacity=".25"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/></linearGradient>' +
  '<pattern id="tx-mat" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#24574a"/><path d="M40 0H0V40" fill="none" stroke="#3c7766" stroke-width="1"/><path d="M20 0V40M0 20H40" stroke="#2f6a5a" stroke-width=".5"/></pattern>' +
  '<filter id="tx-soya" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="2" dy="4" stdDeviation="3" flood-opacity=".35"/></filter>' +
  '</defs>';
/* Joy (bo‘sh o‘rin) — umumiy.css dagi .joy uslubi bilan */
function joy(id, x, y, w, h, m, rang) { return '<g data-joy="' + id + '">' + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" class="joy"/>' + (m ? T(x + w / 2, y + h / 2 + 5, m, 13, rang || '#d1fae5', 'font-weight="700" style="pointer-events:none"') : '') + '</g>'; }
/* Joyga chizma qo‘yish */
function qoy(svg, guruh, id, x, y, rasm, k) { var g = svg.querySelector('#' + guruh); g.insertAdjacentHTML('beforeend', '<g id="q-' + id + '" transform="translate(' + x + ' ' + y + ')' + (k ? ' scale(' + k + ')' : '') + '" filter="url(#tx-soya)"><g class="tush">' + rasm + '</g></g>'); }
window.TX = { n: n, R: R, C: C, P: P, T: T, F: F, sim: sim, DEF: DEF, joy: joy, qoy: qoy, papka: '', foto: false, bor: null };
})();
