/* Scratch sahnasi: bloklardan skript yig‘ib, mushukni yurgizish va natijani tekshirish.
   SCRATCH.ishla(el, v, ok, saqlashKaliti) — v: { s, bloklar: [...], boshi: {x,y,dir,hajm}, skript: [...], maqsad: {x,y,dir,ayt,ozg,hajm,yashir,chiz}, kerak: ['repeat'], maslahat, i }
   Skript: [{ t: 'move', a: [10] }, { t: 'repeat', a: [4], ich: [...] }] */
(function () {
'use strict';
var K = { harakat: '#4c97ff', korinish: '#9966ff', boshqaruv: '#ffab19', hodisa: '#ffbf00', qalam: '#0fbd8c', ozgaruvchi: '#ff8c1a' };
/* t: [guruh, matn (_ — kiritish joyi), o‘zbekcha ma’no, boshlang‘ich qiymatlar] */
var B = {
  move: ['harakat', 'move _ steps', 'N qadam yur', [10]],
  right: ['harakat', 'turn ↻ _ degrees', 'soat yo‘nalishida buril (+)', [15]],
  left: ['harakat', 'turn ↺ _ degrees', 'soatga teskari buril (−)', [15]],
  goto: ['harakat', 'go to x: _ y: _', 'shu nuqtaga bor', [0, 0]],
  point: ['harakat', 'point in direction _', 'yo‘nalishni o‘rnat', [90]],
  chx: ['harakat', 'change x by _', 'x ni o‘zgartir (+)', [10]],
  setx: ['harakat', 'set x to _', 'x ni o‘rnat (=)', [0]],
  chy: ['harakat', 'change y by _', 'y ni o‘zgartir (+)', [10]],
  sety: ['harakat', 'set y to _', 'y ni o‘rnat (=)', [0]],
  say: ['korinish', 'say _', 'gapir', ['Salom!']],
  size: ['korinish', 'set size to _ %', 'o‘lchamni o‘rnat', [100]],
  chsize: ['korinish', 'change size by _', 'o‘lchamni o‘zgartir', [10]],
  show: ['korinish', 'show', 'ko‘rsat', []],
  hide: ['korinish', 'hide', 'yashir', []],
  wait: ['boshqaruv', 'wait _ seconds', 'kut', [1]],
  repeat: ['boshqaruv', 'repeat _', 'N marta takrorla', [4]],
  pendown: ['qalam', 'pen down', 'qalamni tushir', []],
  penup: ['qalam', 'pen up', 'qalamni ko‘tar', []],
  clear: ['qalam', 'erase all', 'hammasini o‘chir', []],
  setvar: ['ozgaruvchi', 'set {v} to _', '{v} ni o‘rnat (=)', [0]],
  chvar: ['ozgaruvchi', 'change {v} by _', '{v} ni o‘zgartir (+)', [1]]
};
var GURUH = [['harakat', 'Motion · Harakat'], ['korinish', 'Looks · Ko‘rinish'], ['boshqaruv', 'Control · Boshqaruv'], ['qalam', 'Pen · Qalam'], ['ozgaruvchi', 'Variables · O‘zgaruvchi']];
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function nusxa(x) { return JSON.parse(JSON.stringify(x)); }
function son(v) { var n = parseFloat(String(v).replace(',', '.').replace('−', '-')); return isFinite(n) ? n : 0; }
function yax(n) { return Math.round(n * 100) / 100; }
function dirN(d) { d = ((d + 180) % 360 + 360) % 360 - 180; return d === -180 ? 180 : d; }

/* ---------- Bajarish: holatlar ro‘yxati ---------- */
function bajar(skript, boshi, vnom) {
  var s = { x: boshi.x || 0, y: boshi.y || 0, dir: boshi.dir === undefined ? 90 : boshi.dir, hajm: boshi.hajm || 100, kor: boshi.yashir ? false : true, pero: false, ozg: {}, ayt: [], chiz: [] }, kadr = [], qadam = 0, xato = null;
  s.ozg[vnom] = boshi.ozg || 0;
  function yoz(tur, q) { kadr.push({ tur: tur, s: { x: s.x, y: s.y, dir: s.dir, hajm: s.hajm, kor: s.kor, ozg: s.ozg[vnom], ayt: s.ayt.length ? s.ayt[s.ayt.length - 1] : '' }, q: q || 0 }); }
  function bor(nx, ny) { var x0 = s.x, y0 = s.y; s.x = yax(nx); s.y = yax(ny); if (s.pero && (x0 !== s.x || y0 !== s.y)) s.chiz.push([x0, y0, s.x, s.y]); yoz('yur', Math.hypot(s.x - x0, s.y - y0)); }
  function yur(l, chuq) {
    for (var i = 0; i < l.length && !xato; i++) {
      var b = l[i], a = (b.a || []).map(function (v, j) { return b.t === 'say' ? String(v) : son(v); });
      if (++qadam > 3000) { xato = 'Skript juda uzun: takrorlash sonini kamaytiring.'; return; }
      if (b.t === 'move') { var r = (90 - s.dir) * Math.PI / 180; bor(s.x + a[0] * Math.cos(r), s.y + a[0] * Math.sin(r)); }
      else if (b.t === 'right') { s.dir = dirN(s.dir + a[0]); yoz('bur'); }
      else if (b.t === 'left') { s.dir = dirN(s.dir - a[0]); yoz('bur'); }
      else if (b.t === 'goto') bor(a[0], a[1]);
      else if (b.t === 'point') { s.dir = dirN(a[0]); yoz('bur'); }
      else if (b.t === 'chx') bor(s.x + a[0], s.y);
      else if (b.t === 'setx') bor(a[0], s.y);
      else if (b.t === 'chy') bor(s.x, s.y + a[0]);
      else if (b.t === 'sety') bor(s.x, a[0]);
      else if (b.t === 'say') { s.ayt.push(String(b.a[0])); yoz('ayt'); }
      else if (b.t === 'size') { s.hajm = a[0]; yoz('kor'); }
      else if (b.t === 'chsize') { s.hajm += a[0]; yoz('kor'); }
      else if (b.t === 'show') { s.kor = true; yoz('kor'); }
      else if (b.t === 'hide') { s.kor = false; yoz('kor'); }
      else if (b.t === 'wait') yoz('kut', Math.max(0, Math.min(a[0], 3)));
      else if (b.t === 'pendown') s.pero = true;
      else if (b.t === 'penup') s.pero = false;
      else if (b.t === 'clear') { s.chiz = []; yoz('tozala'); }
      else if (b.t === 'setvar') { s.ozg[vnom] = a[0]; yoz('ozg'); }
      else if (b.t === 'chvar') { s.ozg[vnom] = yax(s.ozg[vnom] + a[0]); yoz('ozg'); }
      else if (b.t === 'repeat') { var n = Math.round(a[0]); if (n > 200) { xato = 'Takrorlash soni 200 dan oshmasin.'; return; } for (var k = 0; k < n && !xato; k++) { yur(b.ich || [], chuq + 1); yoz('sikl'); } }
    }
  }
  yoz('bosh'); yur(skript, 0);
  return { s: s, kadr: kadr, xato: xato };
}
function sanash(l, t) { var n = 0; (l || []).forEach(function (b) { if (b.t === t) n++; n += sanash(b.ich, t); }); return n; }
function jami(l) { var n = 0; (l || []).forEach(function (b) { n += 1 + jami(b.ich); }); return n; }

/* ---------- Tekshirish: aniq xabar bilan ---------- */
function tekshir(v, r, skript) {
  var m = v.maqsad || {}, s = r.s, x = [], vn = v.ozgaruvchi || 'hisob';
  if (r.xato) return [r.xato];
  (v.kerak || []).forEach(function (t) { if (!sanash(skript, t)) x.push('Bu topshiriqda <b class="sb sb-' + B[t][0] + '">' + esc(B[t][1].replace(/_/g, '( )').replace('{v}', vn)) + '</b> blokini ishlating.'); });
  if (v.kopi && jami(skript) > v.kopi) x.push('Bloklar soni ' + v.kopi + ' tadan oshmasin. Takrorlash blokidan foydalaning.');
  if (m.x !== undefined && Math.abs(s.x - m.x) > 0.6 || m.y !== undefined && Math.abs(s.y - m.y) > 0.6) {
    var dx = m.x !== undefined ? yax(m.x - s.x) : 0, dy = m.y !== undefined ? yax(m.y - s.y) : 0;
    x.push('Mushuk <b>(x: ' + s.x + ', y: ' + s.y + ')</b> da to‘xtadi, kerak: <b>(x: ' + (m.x !== undefined ? m.x : s.x) + ', y: ' + (m.y !== undefined ? m.y : s.y) + ')</b>.' + (dx ? ' x yana <b>' + (dx > 0 ? '+' : '') + dx + '</b>.' : '') + (dy ? ' y yana <b>' + (dy > 0 ? '+' : '') + dy + '</b>.' : ''));
  }
  if (m.dir !== undefined && dirN(s.dir) !== dirN(m.dir)) x.push('Yo‘nalish <b>' + s.dir + '</b> bo‘lib qoldi, kerak: <b>' + m.dir + '</b>. Eslatma: 0 — yuqori, 90 — o‘ng, 180 — past, −90 — chap; ↻ qo‘shadi, ↺ ayiradi.');
  if (m.ayt !== undefined) { var bor = s.ayt.map(norm); [].concat(m.ayt).forEach(function (t) { if (bor.indexOf(norm(t)) < 0) x.push('Mushuk <b>«' + esc(t) + '»</b> deb aytmadi' + (s.ayt.length ? ' (aytgani: «' + esc(s.ayt.join('», «')) + '»)' : '') + '.'); }); if (m.oxirgi && norm(s.ayt[s.ayt.length - 1] || '') !== norm(m.oxirgi)) x.push('Oxirida <b>«' + esc(m.oxirgi) + '»</b> deyishi kerak.'); }
  if (m.ozg !== undefined && s.ozg[vn] !== m.ozg) x.push('<b>' + esc(vn) + '</b> = <b>' + s.ozg[vn] + '</b> bo‘ldi, kerak: <b>' + m.ozg + '</b>.');
  if (m.hajm !== undefined && s.hajm !== m.hajm) x.push('O‘lcham <b>' + s.hajm + '%</b>, kerak: <b>' + m.hajm + '%</b>.');
  if (m.yashir !== undefined && s.kor === m.yashir) x.push(m.yashir ? 'Oxirida mushuk <b>ko‘rinmasligi</b> kerak.' : 'Oxirida mushuk <b>ko‘rinib</b> turishi kerak.');
  if (m.chiz) { var namuna = bajar(m.chiz, v.boshi || {}, vn).s.chiz; if (!s.chiz.length) x.push('Hech narsa chizilmadi. Boshida <b class="sb sb-qalam">pen down</b> blokini qo‘ying.'); else if (!(window.LOGO && LOGO.tengmi(s.chiz.map(teskari), namuna.map(teskari)))) x.push('Chizilgan shakl kulrang namunaga mos emas. Tomonlar soni, uzunligi va burilish burchagini tekshiring.'); }
  return x;
}
function teskari(c) { return [c[0], -c[1], c[2], -c[3]]; }
function norm(t) { return String(t).toLowerCase().replace(/[‘’ʻʼ`']/g, "'").replace(/\s+/g, ' ').trim(); }

/* ---------- Ko‘rinish ---------- */
var CSS = '.sc{display:grid;grid-template-columns:minmax(220px,250px) minmax(0,1fr) minmax(300px,420px);gap:12px;align-items:start}' +
'.sc-pal,.sc-sk,.sc-sah{background:#fff;border-radius:16px;box-shadow:0 1px 2px rgba(15,23,42,.05),0 4px 16px rgba(15,23,42,.05);padding:10px}' +
'.sc-pal{max-height:560px;overflow:auto}.sc-pal h3{font-size:12px;letter-spacing:.02em;color:#64748b;margin:10px 4px 6px;font-weight:700}.sc-pal h3:first-child{margin-top:2px}' +
'.sb{display:inline-flex;align-items:center;flex-wrap:wrap;gap:5px;color:#fff;font:600 13.5px/1.2 "Helvetica Neue",Helvetica,Arial,sans-serif;border-radius:6px;padding:7px 10px;min-height:38px;border:1px solid rgba(0,0,0,.12);box-shadow:0 1px 0 rgba(0,0,0,.12)}' +
'b.sb{min-height:0;padding:2px 7px;font-size:12.5px;border-radius:5px;vertical-align:1px}' +
'.sb-harakat{background:#4c97ff}.sb-korinish{background:#9966ff}.sb-boshqaruv{background:#ffab19}.sb-hodisa{background:#ffbf00;color:#3f2d00}.sb-qalam{background:#0fbd8c}.sb-ozgaruvchi{background:#ff8c1a}' +
'.sb i{font-style:normal;background:#fff;color:#334155;border-radius:999px;padding:1px 9px;min-width:26px;text-align:center;font-weight:600}' +
'.sb .ov{background:rgba(0,0,0,.14);color:#fff;border-radius:4px;padding:1px 6px}' +
'.sc-pb{display:flex;flex-direction:column;align-items:flex-start;gap:2px;border:0;background:transparent;padding:2px 2px 6px;width:100%;text-align:left;cursor:pointer}' +
'.sc-pb small{font:12px/1.2 var(--shrift,system-ui);color:#64748b;padding-left:2px}.sc-pb:hover .sb{filter:brightness(1.06)}.sc-pb:active .sb{transform:translateY(1px)}' +
'.sc-sk{min-height:320px}.sc-sk-bosh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;font-size:13px;color:#64748b}' +
'.sc-hat{border-radius:16px 16px 6px 6px;padding-top:12px}' +
'.sc-ro{display:flex;flex-direction:column;align-items:flex-start;gap:2px}' +
'.sc-q{display:flex;flex-direction:column;align-items:flex-start;max-width:100%}.sc-q>.sb{cursor:pointer}' +
'.sc-q.tan>.sb,.sc-q.tan>.sc-c>.sb{outline:3px solid #0f172a;outline-offset:1px}' +
'.sc-q input{width:56px;border:0;border-radius:999px;padding:3px 8px;font:600 13.5px Helvetica,Arial,sans-serif;text-align:center;color:#1e293b;background:#fff}.sc-q input.matn{width:96px}' +
'.sc-c{display:flex;flex-direction:column;align-items:flex-start}.sc-c>.sb{border-radius:6px 6px 0 0}' +
'.sc-ich{border-left:16px solid #ffab19;padding:3px 0 3px 4px;min-height:30px;min-width:140px;display:flex;flex-direction:column;align-items:flex-start;gap:2px}' +
'.sc-ich:empty::after{content:"bloklar shu yerga";font:12px var(--shrift,system-ui);color:#b45309;padding:6px 4px}' +
'.sc-oyoq{height:16px;width:120px;background:#ffab19;border-radius:0 0 6px 6px;border:1px solid rgba(0,0,0,.12);border-top:0}' +
'.sc-q.tan>.sc-c>.sc-ich{background:#fff7ed}' +
'.sc-asb{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;padding-top:10px;border-top:1px solid #eef2f6}' +
'.sc-asb button{border:1px solid #e2e8f0;background:#f8fafc;border-radius:10px;min-height:38px;padding:4px 10px;font-weight:600;font-size:13px;color:#334155;cursor:pointer}.sc-asb button:disabled{opacity:.4;cursor:default}' +
'.sc-izoh{font-size:12.5px;color:#64748b;margin:8px 2px 0}' +
'.sc-sah #scSv{width:100%;height:auto;display:block;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1px #e2e8f0;touch-action:manipulation}' +
'.sc-boshq{display:flex;gap:8px;margin-bottom:8px}.sc-boshq button{border:0;border-radius:10px;min-height:44px;padding:0 14px;font-weight:700;cursor:pointer}' +
'.sc-bayroq{background:#16a34a;color:#fff;flex:1;font-size:15px}.sc-bayroq svg{width:18px;height:18px;vertical-align:-3px;margin-right:6px;display:inline}.sc-stop{background:#fee2e2;color:#b91c1c}.sc-qayta{background:#f1f5f9;color:#334155}' +
'.sc-hol{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px;font-size:13px}.sc-hol span{background:#f8fafc;border-radius:8px;padding:6px 8px;text-align:center;color:#475569}.sc-hol b{color:#0f172a;font-variant-numeric:tabular-nums}' +
'.sc-xab{margin-top:10px}.sc-xab ul{margin:6px 0 0;padding-left:18px}.sc-xab li{margin:4px 0}' +
'.sc-maqsad{font-size:13px;color:#475569;margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.sc-maqsad i{font-style:normal;width:14px;height:14px;border-radius:50%;display:inline-block}' +
'@media (max-width:1080px){.sc{grid-template-columns:minmax(0,1fr) minmax(280px,380px)}.sc-pal{grid-column:1/-1;max-height:none;display:flex;gap:8px;overflow-x:auto;padding:8px}.sc-pal h3{display:none}.sc-pb{width:auto;flex:none;padding:2px}}' +
'@media (max-width:720px){.sc{grid-template-columns:1fr}.sc-sah{order:-1}.sc-sah #scSv{max-height:40vh}.sc-pal{display:block;overflow:visible}.sc-pal h3{display:block;margin:10px 2px 4px}.sc-pal-ich{display:flex;flex-wrap:wrap;gap:6px 10px}.sc-pb{width:auto}.sc-pb small{display:block;font-size:11.5px}.sb{font-size:14.5px;min-height:42px}}' +
'.sc-sar{display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px;color:#0f172a;margin:2px 2px 8px}.sc-sar em{font-style:normal;width:24px;height:24px;border-radius:50%;background:#0f172a;color:#fff;display:grid;place-items:center;font-size:13px;flex:none}.sc-sar small{font-weight:500;color:#64748b;font-size:12.5px;margin-left:auto;text-align:right}' +
'.sc-yor{position:fixed;inset:0;z-index:300;background:rgba(15,23,42,.55);display:grid;place-items:center;padding:16px}.sc-yor>div{background:#fff;border-radius:18px;max-width:420px;width:100%;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,.35)}.sc-yor h3{margin:0 0 10px;font-size:19px}.sc-yor ol{margin:0;padding:0;list-style:none;display:grid;gap:10px}.sc-yor li{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.35}.sc-yor li em{font-style:normal;flex:none;width:28px;height:28px;border-radius:50%;background:#16a34a;color:#fff;display:grid;place-items:center;font-weight:800}.sc-yor button{margin-top:14px;width:100%;border:0;border-radius:12px;min-height:46px;background:#16a34a;color:#fff;font-weight:700;font-size:15px;cursor:pointer}' +
'.sc-yordam{background:#f1f5f9;color:#334155;min-width:44px}';
function cssQosh() { if (document.getElementById('scCss')) return; var st = document.createElement('style'); st.id = 'scCss'; st.textContent = CSS; document.head.appendChild(st); }

var BAYROQ = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2v16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 3c3-2 6 2 10 0v8c-4 2-7-2-10 0z" fill="currentColor"/></svg>';
/* O‘zimiz chizgan moviy mushuk (yon tomondan, o‘ngga qaraydi) */
var MUSHUK = '<g class="mk">' +
 '<defs><linearGradient id="mkT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b9cf5"/><stop offset=".55" stop-color="#2f6fe0"/><stop offset="1" stop-color="#1f4fb0"/></linearGradient>' +
 '<radialGradient id="mkB" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#7cb3fb"/><stop offset=".6" stop-color="#3a7be6"/><stop offset="1" stop-color="#2352b5"/></radialGradient>' +
 '<radialGradient id="mkK" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#d9f99d"/><stop offset=".7" stop-color="#a3c43a"/><stop offset="1" stop-color="#5b7a12"/></radialGradient></defs>' +
 /* dum */
 '<path d="M-26 0C-40 -2-44 -16-38 -30" stroke="#1e3a8a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-26 0C-40 -2-44 -16-38 -30" stroke="url(#mkT)" stroke-width="6.5" fill="none" stroke-linecap="round"/>' +
 /* orqa oyoqlar (uzoqdagi) */
 '<rect x="-25" y="6" width="8" height="20" rx="4" fill="#244fa8"/><rect x="9" y="6" width="8" height="20" rx="4" fill="#244fa8"/>' +
 /* tana */
 '<ellipse cx="-5" cy="3" rx="27" ry="15" fill="url(#mkB)" stroke="#1e3a8a" stroke-width="1.3"/>' +
 '<path d="M-20 -9q3 6 1 12M-11 -12q3 6 1 13M-2 -12q3 6 1 12" stroke="#2149a0" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>' +
 '<ellipse cx="-3" cy="12" rx="17" ry="5" fill="#dbeafe" opacity=".85"/>' +
 /* old oyoqlar (yaqindagi) */
 '<rect x="-18" y="8" width="8.5" height="21" rx="4.2" fill="url(#mkT)" stroke="#1e3a8a" stroke-width="1.1"/><rect x="14" y="8" width="8.5" height="21" rx="4.2" fill="url(#mkT)" stroke="#1e3a8a" stroke-width="1.1"/>' +
 '<ellipse cx="-13.5" cy="28" rx="5.6" ry="3" fill="#e0ecff" stroke="#1e3a8a" stroke-width="1"/><ellipse cx="18.5" cy="28" rx="5.6" ry="3" fill="#e0ecff" stroke="#1e3a8a" stroke-width="1"/>' +
 /* quloqlar */
 '<path d="M13 -21 15 -40 26 -27z" fill="#2a5fc9" stroke="#1e3a8a" stroke-width="1.3" stroke-linejoin="round"/><path d="M16 -24 17 -34 23 -27z" fill="#f9a8d4"/>' +
 '<path d="M26 -27 35 -40 37 -21z" fill="#3471dd" stroke="#1e3a8a" stroke-width="1.3" stroke-linejoin="round"/><path d="M29 -26 34 -34 35 -24z" fill="#f9a8d4"/>' +
 /* bosh */
 '<circle cx="25" cy="-14" r="15.5" fill="url(#mkB)" stroke="#1e3a8a" stroke-width="1.3"/>' +
 '<path d="M18 -27q2 4 0 7M24 -29q1.6 4 0 7" stroke="#2149a0" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>' +
 '<ellipse cx="32" cy="-7" rx="9" ry="6.5" fill="#e8f1ff"/>' +
 /* ko‘zlar */
 '<ellipse cx="22.5" cy="-16" rx="3.6" ry="4.4" fill="url(#mkK)" stroke="#1e293b" stroke-width=".9"/><ellipse cx="23" cy="-16" rx="1.2" ry="3.4" fill="#0f172a"/><circle cx="21.6" cy="-17.6" r="1" fill="#fff"/>' +
 '<ellipse cx="32.5" cy="-16" rx="3.4" ry="4.3" fill="url(#mkK)" stroke="#1e293b" stroke-width=".9"/><ellipse cx="33" cy="-16" rx="1.15" ry="3.3" fill="#0f172a"/><circle cx="31.7" cy="-17.6" r=".95" fill="#fff"/>' +
 /* burun, og‘iz, mo‘ylov */
 '<path d="M37.2 -10.4h4.2l-2.1 2.6z" fill="#ec4899" stroke="#9d174d" stroke-width=".6" stroke-linejoin="round"/>' +
 '<path d="M39.3 -7.8q-.4 3-3.4 3.2M39.3 -7.8q.6 3 3.2 3" stroke="#1e3a8a" stroke-width="1" fill="none" stroke-linecap="round"/>' +
 '<path d="M36 -6.5 50 -10M36.5 -5 51 -4.5M36 -3.6 49 1" stroke="#64748b" stroke-width=".9" stroke-linecap="round"/>' +
 '</g>';

function blokHtml(b, vn, ichida) {
  var d = B[b.t], j = 0, m = esc(d[1].replace('{v}', '\u0001')).replace('\u0001', '<span class="ov">' + esc(vn) + '</span>').replace(/_/g, function () { var i = j++; return '<input ' + (b.t === 'say' ? 'class="matn" type="text"' : 'type="text" inputmode="decimal"') + ' data-k="' + i + '" value="' + esc(b.a[i]) + '" aria-label="qiymat">'; });
  if (b.t === 'repeat') return '<div class="sc-c"><span class="sb sb-boshqaruv">' + m + '</span><div class="sc-ich">' + (b.ich || []).map(function (x, i) { return qatorHtml(x, ichida.concat([i]), vn); }).join('') + '</div><div class="sc-oyoq"></div></div>';
  return '<span class="sb sb-' + d[0] + '">' + m + '</span>';
}
function qatorHtml(b, yol, vn) { return '<div class="sc-q" data-y="' + yol.join('.') + '">' + blokHtml(b, vn, yol) + '</div>'; }

function ishla(el, v, ok, kalit) {
  cssQosh();
  var vn = v.ozgaruvchi || 'hisob', boshi = v.boshi || {}, sk, tan = null, ishlayapti = null, yechildi = false;
  try { sk = kalit && window.LAB && LAB.ol(kalit) ? JSON.parse(LAB.ol(kalit)) : null; } catch (e) { sk = null; }
  if (!Array.isArray(sk)) sk = nusxa(v.skript || []);
  var ruxsat = v.bloklar || Object.keys(B);
  var pal = GURUH.map(function (g) { var l = ruxsat.filter(function (t) { return B[t] && B[t][0] === g[0]; }); return l.length ? '<h3>' + g[1] + '</h3><div class="sc-pal-ich">' + l.map(function (t) { var d = B[t], vb = { t: t, a: d[3] }; return '<button type="button" class="sc-pb" data-t="' + t + '" title="' + esc(d[2].replace('{v}', vn)) + '">' + blokHtml(vb, vn, []).replace(/<input[^>]*value="([^"]*)"[^>]*>/g, '<i>$1</i>').replace(/<div class="sc-ich">[\s\S]*?<\/div>/, '<div class="sc-ich"></div>') + '<small>' + esc(d[2].replace('{v}', vn)) + '</small></button>'; }).join('') + '</div>' : ''; }).join('');
  el.innerHTML = '<div class="ish-topshiriq"><b>Vazifa</b><h2 class="savol">' + v.s + '</h2></div>' +
    '<div class="sc"><div class="sc-pal" aria-label="Bloklar"><div class="sc-sar"><em>1</em>Bloklar<small>keraklisini bosing</small></div>' + pal + '</div>' +
    '<div class="sc-sk"><div class="sc-sar"><em>2</em>Skriptingiz<small>blokni bosib tanlang, sonni o‘zgartiring</small></div><div class="sc-ro" id="scRo"></div>' +
    '<div class="sc-asb"><button type="button" data-a="tepa" title="Yuqoriga">↑</button><button type="button" data-a="past" title="Pastga">↓</button><button type="button" data-a="chiq" title="Takrorlashdan chiqarish">⇤ Chiqarish</button><button type="button" data-a="nus" title="Nusxa">⧉ Nusxa</button><button type="button" data-a="och" title="O‘chirish">🗑 O‘chirish</button><button type="button" data-a="toz">Hammasini o‘chirish</button></div>' +
    '<p class="sc-izoh" id="scIzoh">1-bo‘limdagi blokni bosing, u skript oxiriga qo‘shiladi. «repeat» tanlangan bo‘lsa, blok uning <b>ichiga</b> tushadi.</p></div>' +
    '<div class="sc-sah"><div class="sc-boshq"><button type="button" class="sc-bayroq" id="scBay">' + BAYROQ + '3. Ishga tushirish</button><button type="button" class="sc-stop" id="scStop" title="To‘xtatish">⏹</button><button type="button" class="sc-qayta" id="scMas">Maslahat</button><button type="button" class="sc-yordam" id="scYor" aria-label="Qanday bajariladi?">?</button></div>' +
    '<svg viewBox="-240 -180 480 360" id="scSv" role="img" aria-label="Sahna"></svg>' +
    '<div class="sc-hol"><span>x: <b id="scX">0</b></span><span>y: <b id="scY">0</b></span><span>yo‘nalish: <b id="scD">90</b></span></div><div class="sc-maqsad" id="scMq"></div></div></div>' +
    '<div class="sc-xab" id="scXab" aria-live="polite"></div>';
  var ro = el.querySelector('#scRo'), sv = el.querySelector('#scSv'), xab = el.querySelector('#scXab');
  function saqla() { if (kalit && window.LAB) LAB.saqla(kalit, JSON.stringify(sk)); }
  function top(yol) { if (!yol) return null; var p = yol.split('.').map(Number), l = sk, b = null, ota = null; for (var i = 0; i < p.length; i++) { b = l[p[i]]; if (!b) return null; if (i < p.length - 1) { ota = b; l = b.ich = b.ich || []; } } return { b: b, l: l, i: p[p.length - 1], ota: ota, yol: p }; }
  function chiz() {
    ro.innerHTML = '<span class="sb sb-hodisa sc-hat">when ' + BAYROQ.replace('<svg', '<svg style="width:16px;height:16px;color:#16a34a"') + ' clicked</span>' + sk.map(function (b, i) { return qatorHtml(b, [i], vn); }).join('');
    if (tan && !top(tan)) tan = null;
    if (tan) { var q = ro.querySelector('[data-y="' + tan + '"]'); if (q) q.classList.add('tan'); }
    var t = tan && top(tan);
    el.querySelector('[data-a="chiq"]').disabled = !(t && t.ota);
    ['tepa', 'past', 'nus', 'och'].forEach(function (a) { el.querySelector('[data-a="' + a + '"]').disabled = !t; });
    el.querySelector('#scIzoh').innerHTML = t && t.b.t === 'repeat' ? 'Tanlangan <b>repeat</b>: yangi bloklar uning <b>ichiga</b> tushadi. Tashqariga qo‘shish uchun bo‘sh joyni bosing.' : t ? 'Yangi blok tanlangan blokdan <b>keyin</b> qo‘shiladi.' : '1-bo‘limdagi blokni bosing, u skript oxiriga qo‘shiladi. «repeat» tanlangan bo‘lsa, blok uning <b>ichiga</b> tushadi.';
  }
  el.querySelector('.sc-pal').addEventListener('click', function (e) {
    var b = e.target.closest('[data-t]'); if (!b) return; var t = b.getAttribute('data-t'), yb = { t: t, a: nusxa(B[t][3]) }; if (t === 'repeat') yb.ich = [];
    var x = tan && top(tan);
    if (x && x.b.t === 'repeat') { x.b.ich = x.b.ich || []; x.b.ich.push(yb); }
    else if (x) { x.l.splice(x.i + 1, 0, yb); tan = x.yol.slice(0, -1).concat([x.i + 1]).join('.'); }
    else { sk.push(yb); }
    saqla(); chiz(); qayta(); 
  });
  ro.addEventListener('click', function (e) {
    if (e.target.tagName === 'INPUT') return;
    var q = e.target.closest('.sc-q'); var y = q ? q.getAttribute('data-y') : null;
    tan = y === tan ? null : y; chiz();
  });
  ro.addEventListener('input', function (e) { var i = e.target.closest('input'); if (!i) return; var x = top(i.closest('.sc-q').getAttribute('data-y')); if (!x) return; x.b.a[+i.getAttribute('data-k')] = x.b.t === 'say' ? i.value : i.value; saqla(); });
  ro.addEventListener('change', function () { qayta(); });
  el.querySelector('.sc-asb').addEventListener('click', function (e) {
    var a = e.target.closest('[data-a]'); if (!a) return; a = a.getAttribute('data-a'); var x = tan && top(tan);
    if (a === 'toz') { var tb = e.target.closest('[data-a]'); if (sk.length && !tb.dataset.ha) { tb.dataset.ha = 1; tb.textContent = 'Ha, hammasini o‘chirish'; setTimeout(function () { delete tb.dataset.ha; tb.textContent = 'Hammasini o‘chirish'; }, 3000); return; } delete tb.dataset.ha; tb.textContent = 'Hammasini o‘chirish'; sk = []; tan = null; }
    else if (!x) return;
    else if (a === 'och') { x.l.splice(x.i, 1); tan = null; }
    else if (a === 'nus') { x.l.splice(x.i + 1, 0, nusxa(x.b)); }
    else if (a === 'tepa' && x.i > 0) { x.l.splice(x.i - 1, 0, x.l.splice(x.i, 1)[0]); tan = x.yol.slice(0, -1).concat([x.i - 1]).join('.'); }
    else if (a === 'past' && x.i < x.l.length - 1) { x.l.splice(x.i + 1, 0, x.l.splice(x.i, 1)[0]); tan = x.yol.slice(0, -1).concat([x.i + 1]).join('.'); }
    else if (a === 'chiq' && x.ota) { var o = top(x.yol.slice(0, -1).join('.')); x.l.splice(x.i, 1); o.l.splice(o.i + 1, 0, x.b); tan = o.yol.slice(0, -1).concat([o.i + 1]).join('.'); }
    saqla(); chiz(); qayta();
  });

  /* Sahna */
  var m = v.maqsad || {};
  function sahna(s, chizL, ayt) {
    var h = '<defs><radialGradient id="scYal" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
    for (var gx = -200; gx <= 200; gx += 40) h += '<path d="M' + gx + ' -180V180" stroke="' + (gx ? '#f1f5f9' : '#cbd5e1') + '"/>';
    for (var gy = -160; gy <= 160; gy += 40) h += '<path d="M-240 ' + gy + 'H240" stroke="' + (gy ? '#f1f5f9' : '#cbd5e1') + '"/>';
    h += '<text x="232" y="-6" font-size="11" fill="#94a3b8" text-anchor="end">x</text><text x="6" y="-168" font-size="11" fill="#94a3b8">y</text><text x="4" y="13" font-size="10" fill="#94a3b8">0</text>';
    if (m.chiz) bajar(m.chiz, boshi, vn).s.chiz.forEach(function (c) { h += '<line x1="' + c[0] + '" y1="' + -c[1] + '" x2="' + c[2] + '" y2="' + -c[3] + '" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>'; });
    if (m.x !== undefined || m.y !== undefined) { var tx = m.x !== undefined ? m.x : 0, ty = m.y !== undefined ? m.y : 0; h += '<g transform="translate(' + tx + ',' + -ty + ')"><circle r="16" fill="#fef3c7" stroke="#f59e0b" stroke-dasharray="4 3" stroke-width="2"/><path d="M0 -9l2.6 5.6 6 .7-4.5 4.1 1.2 6L0 14.4l-5.3 3 1.2-6-4.5-4.1 6-.7z" transform="scale(.8) translate(0,-3)" fill="#f59e0b"/><text y="30" font-size="11" text-anchor="middle" fill="#b45309">(' + tx + '; ' + ty + ')</text></g>'; }
    (chizL || []).forEach(function (c) { h += '<line x1="' + c[0] + '" y1="' + -c[1] + '" x2="' + c[2] + '" y2="' + -c[3] + '" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>'; });
    if (s.kor) { var k = Math.max(0.15, Math.min(4, s.hajm / 100)); h += '<g transform="translate(' + s.x + ',' + -s.y + ') scale(' + k + ') rotate(' + (s.dir - 90) + ')">' + MUSHUK + '</g>'; }
    else h += '<g transform="translate(' + s.x + ',' + -s.y + ')" opacity=".35"><circle r="21" fill="none" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="2"/><text y="4" font-size="10" text-anchor="middle" fill="#64748b">yashirin</text></g>';
    if (ayt) { var w = Math.min(220, 18 + ayt.length * 7.2), bx = Math.max(-236, Math.min(236 - w, s.x + 18)), by = Math.max(-176, -s.y - 70); h += '<g><rect x="' + bx + '" y="' + by + '" width="' + w + '" height="34" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/><text x="' + (bx + w / 2) + '" y="' + (by + 22) + '" font-size="14" text-anchor="middle" fill="#0f172a" font-family="Helvetica,Arial">' + esc(ayt.length > 28 ? ayt.slice(0, 27) + '…' : ayt) + '</text></g>'; }
    sv.innerHTML = h;
    el.querySelector('#scX').textContent = yax(s.x); el.querySelector('#scY').textContent = yax(s.y); el.querySelector('#scD').textContent = s.dir;
  }
  var mq = []; if (m.x !== undefined || m.y !== undefined) mq.push('<span><i style="background:#f59e0b"></i> yulduz — borish kerak bo‘lgan joy</span>'); if (m.chiz) mq.push('<span><i style="background:#cbd5e1"></i> kulrang — chizish kerak bo‘lgan shakl</span>'); if (m.ozg !== undefined) mq.push('<span>kerakli natija: <b>' + esc(vn) + ' = ' + m.ozg + '</b></span>');
  el.querySelector('#scMq').innerHTML = mq.join('');
  function bosh() { var s = bajar([], boshi, vn).s; return s; }
  function qayta() { to(); sahna(bosh(), [], ''); }
  function to() { if (ishlayapti) { cancelAnimationFrame(ishlayapti.r); clearTimeout(ishlayapti.t); ishlayapti = null; } }
  function ishga() {
    to(); xab.innerHTML = '';
    var r = bajar(sk, boshi, vn), k = r.kadr, i = 0, chizL = [], hol = nusxa(k[0].s), oldin = nusxa(k[0].s);
    var tez = jami(sk) > 30 ? 3 : 1;
    ishlayapti = {};
    function keyingi() {
      if (!ishlayapti) return;
      if (++i >= k.length) { sahna(r.s, r.s.chiz, r.s.ayt[r.s.ayt.length - 1] || ''); yakun(r); return; }
      var f = k[i], a = nusxa(hol), b = f.s, dur = f.tur === 'yur' ? Math.min(900, 120 + f.q * 3) / tez : f.tur === 'kut' ? f.q * 1000 / tez : f.tur === 'bur' ? 160 / tez : f.tur === 'sikl' ? 0 : 140 / tez, t0 = performance.now();
      var pero = f.tur === 'yur' && r.s.chiz.length && chizL.length < r.s.chiz.length && segMos(r.s.chiz[chizL.length], a, b) ? r.s.chiz[chizL.length] : null;
      if (f.tur === 'tozala') chizL = [];
      function kadr(now) {
        if (!ishlayapti) return;
        var p = dur ? Math.min(1, (now - t0) / dur) : 1, q = { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, dir: p < 1 && f.tur === 'bur' ? a.dir : b.dir, hajm: b.hajm, kor: b.kor };
        var l = chizL.slice(); if (pero) l.push([pero[0], pero[1], q.x, q.y]);
        sahna(q, l, b.ayt);
        if (p < 1) { ishlayapti.r = requestAnimationFrame(kadr); return; }
        if (pero) chizL.push(pero); hol = b; ishlayapti.t = setTimeout(keyingi, 0);
      }
      ishlayapti.r = requestAnimationFrame(kadr); void oldin;
    }
    sahna(hol, [], ''); ishlayapti.t = setTimeout(keyingi, 150);
  }
  function segMos(c, a, b) { return Math.abs(c[0] - a.x) < 0.01 && Math.abs(c[1] - a.y) < 0.01 && Math.abs(c[2] - b.x) < 0.01 && Math.abs(c[3] - b.y) < 0.01; }
  function yakun(r) {
    ishlayapti = null;
    var x = tekshir(v, r, sk);
    if (!x.length) { xab.innerHTML = '<div class="izoh ok"><b>Zo‘r! Topshiriq bajarildi.</b> ' + (v.i || '') + '</div>'; if (!yechildi) { yechildi = true; ok(); } }
    else xab.innerHTML = '<div class="izoh yoq"><b>Hali to‘liq emas.</b><ul>' + x.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>';
  }
  function yoriq() {
    var o = document.createElement('div'); o.className = 'sc-yor'; o.setAttribute('role', 'dialog');
    o.innerHTML = '<div><h3>Qanday bajariladi?</h3><ol><li><em>1</em><span><b>Bloklar</b> bo‘limidagi rangli blokni bosing. U <b>Skriptingiz</b> ga qo‘shiladi.</span></li><li><em>2</em><span>Blokdagi oq joyga kerakli <b>sonni yozing</b>. Keraksiz blokni tanlab, 🗑 bilan o‘chiring.</span></li><li><em>3</em><span>Yashil <b>Ishga tushirish</b> tugmasini bosing. Mushuk skriptni bajaradi va natija tekshiriladi.</span></li></ol><button type="button">Tushunarli</button></div>';
    document.body.appendChild(o); function yop() { o.remove(); window.removeEventListener('hashchange', yop); }
    o.querySelector('button').addEventListener('click', yop); o.addEventListener('click', function (e) { if (e.target === o) yop(); });
    window.addEventListener('hashchange', yop); /* boshqa sahifaga o‘tilganda oyna qolib ketmasin */
  }
  el.querySelector('#scYor').addEventListener('click', yoriq);
  try { if (!localStorage.getItem('scratch-yoriq-v1')) { localStorage.setItem('scratch-yoriq-v1', '1'); yoriq(); } } catch (e) {}
  el.querySelector('#scBay').addEventListener('click', function () { var r = sv.getBoundingClientRect(); if (r.top < 0 && sv.scrollIntoView) sv.scrollIntoView({ block: 'center', behavior: 'smooth' }); ishga(); });
  el.querySelector('#scStop').addEventListener('click', function () { to(); xab.innerHTML = '<div class="izoh">To‘xtatildi.</div>'; });
  el.querySelector('#scMas').addEventListener('click', function () { xab.innerHTML = '<div class="izoh">' + (v.maslahat || 'Topshiriqni qadamlarga bo‘ling: avval qayerga borish kerak, keyin qaysi tomonga buriladi.') + '</div>'; });
  chiz(); qayta();
  return { ishga: ishga, sk: function () { return sk; }, bajar: function () { return bajar(sk, boshi, vn); }, tekshir: function () { return tekshir(v, bajar(sk, boshi, vn), sk); } };
}
window.SCRATCH = { ishla: ishla, bajar: bajar, tekshir: tekshir, B: B };
})();
