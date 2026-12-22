/* O‘yinlar uchun SVG chizmalar: original, hammasi kod bilan chizilgan. */
(function () {
'use strict';
function n(k, f) { var s = ''; for (var i = 0; i < k; i++) s += f(i); return s; }
function R(x, y, w, h, f, r, q) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (r ? ' rx="' + r + '"' : '') + ' ' + (q || '') + '/>'; }
function C(x, y, r, f, q) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (q || '') + '/>'; }
function P(d, f, q) { return '<path d="' + d + '" fill="' + (f || 'none') + '" ' + (q || '') + '/>'; }
function T(x, y, m, s, f, q) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" fill="' + f + '" font-family="Segoe UI,Arial" text-anchor="middle" ' + (q || '') + '>' + m + '</text>'; }
function joy(id, x, y, w, h, m, f) { return '<g data-joy="' + id + '"><rect class="joy" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>' + (m ? T(x + w / 2, y + h / 2 + 5, m, 15, f || '#7f93a8', 'font-weight="700"') : '') + '</g>'; }
var K = 'stroke="#334155" stroke-width="2"', KQ = 'stroke="#334155" stroke-width="2" stroke-linejoin="round"';
/* Qurilmalar, hammasi 140×100 maydonda */
var Q = {
  klaviatura: R(4, 26, 132, 52, '#334155', 8) + n(3, function (r) { return n(10, function (i) { return R(11 + i * 12, 33 + r * 11, 10, 8.5, '#e2e8f0', 2); }); }) + R(40, 66, 62, 8, '#e2e8f0', 2) + R(11, 66, 24, 8, '#e2e8f0', 2) + R(107, 66, 22, 8, '#e2e8f0', 2),
  sichqoncha: P('M70 6C94 6 101 24 101 52S92 96 70 96 39 80 39 52 46 6 70 6Z', '#334155') + P('M70 8v38M40 48q30 10 60 0', '', 'stroke="#94a3b8" stroke-width="2"') + R(65, 18, 10, 20, '#cbd5e1', 5),
  monitor: R(14, 6, 112, 70, '#1e293b', 6) + R(20, 12, 100, 56, '#38bdf8', 2) + P('M20 60l26-22 20 14 22-26 32 30v12H20Z', '#0f766e') + C(100, 26, 7, '#fde047') + P('M60 76h20l4 14H56Z', '#475569') + R(44, 89, 52, 6, '#334155', 3),
  printer: R(38, 6, 64, 32, '#fff', 2, K) + R(16, 32, 108, 42, '#475569', 8) + C(108, 44, 4, '#4ade80') + R(30, 58, 80, 6, '#1e293b', 2) + P('M36 62h68l8 32H28Z', '#fff', KQ) + P('M42 72h54M41 80h52', '', 'stroke="#94a3b8" stroke-width="3"'),
  skaner: P('M16 44L34 10h92l-12 34Z', '#94a3b8', KQ) + R(12, 44, 116, 36, '#475569', 6) + R(22, 49, 96, 12, '#bae6fd', 2) + R(62, 49, 6, 12, '#22d3ee') + C(116, 71, 4, '#4ade80') + R(24, 80, 12, 6, '#1e293b') + R(104, 80, 12, 6, '#1e293b'),
  mikrofon: R(55, 6, 30, 48, '#64748b', 15, K) + n(5, function (i) { return P('M57 ' + (16 + i * 8) + 'h26', '', 'stroke="#334155" stroke-width="2"'); }) + P('M44 40v6a26 26 0 0 0 52 0v-6M70 72v16', '', 'stroke="#334155" stroke-width="5" stroke-linecap="round"') + R(48, 87, 44, 7, '#334155', 3),
  kamera: R(26, 22, 88, 46, '#334155', 20) + C(70, 45, 18, '#0f172a', 'stroke="#94a3b8" stroke-width="3"') + C(70, 45, 9, '#38bdf8') + C(66, 41, 3, '#fff') + C(98, 36, 3, '#4ade80') + P('M56 68h28l8 24H48Z', '#64748b'),
  karnay: R(22, 6, 40, 88, '#334155', 6) + R(78, 6, 40, 88, '#334155', 6) + [42, 98].map(function (x) { return C(x, 26, 9, '#94a3b8') + C(x, 26, 4, '#1e293b') + C(x, 64, 16, '#94a3b8') + C(x, 64, 7, '#1e293b'); }).join(''),
  proyektor: R(16, 34, 108, 42, '#e2e8f0', 8, K) + C(94, 55, 17, '#334155') + C(94, 55, 10, '#fde68a') + n(5, function (i) { return P('M' + (26 + i * 8) + ' 46v18', '', 'stroke="#94a3b8" stroke-width="3"'); }) + R(28, 76, 12, 8, '#334155') + R(100, 76, 12, 8, '#334155') + P('M104 40L134 14M110 50L138 38', '', 'stroke="#fbbf24" stroke-width="3" stroke-dasharray="5 4"'),
  quloqchin: P('M30 62V50a40 40 0 0 1 80 0v12', '', 'stroke="#334155" stroke-width="8"') + R(20, 52, 22, 38, '#dc2626', 9) + R(98, 52, 22, 38, '#dc2626', 9),
  garnitura: P('M30 58V48a40 38 0 0 1 80 0v10', '', 'stroke="#334155" stroke-width="7"') + R(20, 46, 22, 34, '#2563eb', 9) + R(98, 46, 22, 34, '#2563eb', 9) + P('M31 80q4 13 32 11', '', 'stroke="#334155" stroke-width="4"') + R(60, 85, 18, 11, '#0f172a', 5),
  sensorli: R(38, 3, 64, 94, '#1e293b', 9) + R(43, 11, 54, 76, '#38bdf8', 2) + n(9, function (i) { return R(48 + i % 3 * 16, 18 + Math.floor(i / 3) * 16, 11, 11, ['#fde047', '#fff', '#f87171'][i % 3], 3); }) + C(84, 74, 10, 'none', 'stroke="#fff" stroke-width="3"') + C(84, 74, 4, '#fff'),
  kopfunksiya: R(28, 10, 84, 14, '#94a3b8', 4, K) + R(16, 24, 108, 44, '#475569', 6) + R(26, 32, 34, 18, '#bae6fd', 2) + n(4, function (i) { return C(74 + i * 11, 40, 3.6, '#e2e8f0'); }) + R(28, 58, 84, 6, '#1e293b') + P('M34 62h72l6 30H28Z', '#fff', KQ),
  modem: R(20, 34, 100, 46, '#f8fafc', 8, K) + n(4, function (i) { return C(36 + i * 14, 48, 4, i < 3 ? '#22c55e' : '#f59e0b'); }) + T(70, 70, 'ONT / MODEM', 11, '#334155', 'font-weight="700"') + P('M104 34q8-18 26-18', '', 'stroke="#eab308" stroke-width="4"'),
  router: P('M34 46L28 8M106 46l6-38', '', 'stroke="#334155" stroke-width="6" stroke-linecap="round"') + R(14, 46, 112, 34, '#334155', 9) + n(5, function (i) { return C(30 + i * 12, 63, 3.5, '#4ade80'); }) + P('M58 34q12-10 24 0M64 40q6-5 12 0', '', 'stroke="#22d3ee" stroke-width="4" stroke-linecap="round"') + T(106, 67, 'Wi-Fi', 10, '#e2e8f0', 'font-weight="700"'),
  kommutator: R(8, 36, 124, 38, '#64748b', 5, K) + n(8, function (i) { return R(14 + i * 14.4, 48, 11, 14, '#0f172a', 1) + R(16 + i * 14.4, 41, 3, 3, '#4ade80'); }) + T(70, 72, '8 PORT', 8, '#f1f5f9'),
  kompyuter: R(4, 10, 86, 58, '#1e293b', 5) + R(9, 15, 76, 47, '#38bdf8', 2) + P('M40 68h14l4 14H36Z', '#475569') + R(98, 8, 36, 80, '#334155', 5) + C(116, 24, 5, '#22d3ee') + R(104, 38, 24, 4, '#94a3b8') + R(104, 47, 24, 4, '#94a3b8'),
  noutbuk: P('M28 10h84q5 0 5 5v53H23V15q0-5 5-5Z', '#1e293b') + R(30, 17, 80, 45, '#38bdf8', 2) + P('M10 72h120l6 12q0 4-5 4H9q-5 0-5-4Z', '#94a3b8') + R(56, 75, 28, 6, '#64748b', 2),
  telefon: R(46, 3, 48, 94, '#1e293b', 9) + R(50, 12, 40, 72, '#a5f3fc', 2) + C(70, 91, 3, '#64748b') + P('M58 42q12-11 24 0M63 49q7-6 14 0', '', 'stroke="#0f766e" stroke-width="4" stroke-linecap="round"') + C(70, 57, 3.5, '#0f766e')
};
window.CH = { n: n, R: R, C: C, P: P, T: T, joy: joy, Q: Q };
})();
