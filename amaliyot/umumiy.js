/* O‘yinlar uchun umumiy asos: sudrash yoki bosib qo‘yish, xatolar, yordam, yakun va natijani platformaga yuborish.
   Oyin({ nom, bosqichlar: [{ sarlavha, boshi, sahna, narsalar: [{ id, nom, izoh, rasm, w, h, joy: [...], kerak: { id: 'xabar' } }], aralash, birma, qoyildi(q, joyEl, svg), tamom: { matn, amal(tugat, svg) } }], xulosa }) */
(function () {
'use strict';
function $(s, e) { return (e || document).querySelector(s); }
function har(l, f) { Array.prototype.forEach.call(l, f); }
function aralash(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
/* Haqiqiy suratlar: amaliyot/foto/<nom>.jpg. Manba va litsenziyalar: amaliyot/foto/MUALLIFLIK.txt */
var FOTOPAPKA = ((document.currentScript || {}).src || '').replace(/[^\/]*$/, '') + 'foto/';
var fotoBor = false;
var FOTOLAR = ["batareya", "blok-pitaniya", "hdd", "kabel-24pin", "karnay", "klaviatura", "kommutator", "kompyuter", "kuler", "lan", "mikrofon", "modem", "monitor", "ona-plata", "printer", "protsessor", "quloqchin", "quvvat", "ram", "router", "sensorli", "sichqoncha", "skaner", "ssd-m2", "telefon", "termopasta", "videokarta"];  /* foto/ papkasidagi suratlar nomi; ro'yxatda yo'q bo'lsa, eski chizma qoladi */
window.FOTO = function (nom, w, h, eski) { if (FOTOLAR.indexOf(nom) < 0) return eski; fotoBor = true; w = w || 140; h = h || 100; return '<rect width="' + w + '" height="' + h + '" rx="8" fill="#fff"/><image href="' + FOTOPAPKA + nom + '.jpg" x="2" y="2" width="' + (w - 4) + '" height="' + (h - 4) + '" preserveAspectRatio="xMidYMid meet"/>'; };
var ovoz = null;
function tovush(f, d) { try { ovoz = ovoz || new (window.AudioContext || window.webkitAudioContext)(); var o = ovoz.createOscillator(), g = ovoz.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.06, ovoz.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ovoz.currentTime + d); o.connect(g); g.connect(ovoz.destination); o.start(); o.stop(ovoz.currentTime + d); } catch (e) {} }
function yubor(ball, xato, sek) { try { if (window.parent !== window) window.parent.postMessage({ platforma: 'amaliyot-tugadi', ball: ball, jami: ball + xato, xato: xato, soniya: sek }, '*'); } catch (e) {} }
function vaqt(s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
function yakun(o) {
  var y = o.ball / (o.ball + o.xato), n = o.yulduz !== undefined ? o.yulduz : y >= 0.9 ? 3 : y >= 0.7 ? 2 : 1, p = document.createElement('div'); p.className = 'parda';
  p.innerHTML = '<div role="dialog" aria-modal="true"><div class="yl">' + '★★★'.slice(0, n) + '<span style="color:#d5dee6">' + '★★★'.slice(n) + '</span></div><h2>' + (o.sarlavha || (o.xato ? 'Barakalla!' : 'Ajoyib, xatosiz!')) + '</h2><p>' + (o.xulosa || '') + '</p><p><b>' + o.ball + '</b> to‘g‘ri · <b>' + o.xato + '</b> xato · ' + vaqt(o.sek) + '</p>' + (o.tugmalar || []).map(function (t, i) { return '<button type="button" data-tg="' + i + '">' + t[0] + '</button> '; }).join('') + '<button type="button" id="yana">Yana o‘ynash</button>' + (fotoBor ? '<p style="font-size:11px;opacity:.65;margin:10px 0 0">Suratlar: Wikimedia Commons. <a href="' + FOTOPAPKA + 'MUALLIFLIK.txt" target="_blank" rel="noopener">Mualliflar va litsenziyalar</a></p>' : '') + '</div>';
  document.body.appendChild(p); $('#yana').addEventListener('click', function () { p.remove(); o.yana(); }); har(p.querySelectorAll('[data-tg]'), function (b) { b.addEventListener('click', function () { p.remove(); o.tugmalar[+b.getAttribute('data-tg')][1](); }); }); $('button', p).focus(); tovush(880, 0.5); yubor(o.ball, o.xato, o.sek);
}
window.OyinAsbob = { aralash: aralash, tovush: tovush, yakun: yakun, vaqt: vaqt };
window.Oyin = function (c) {
  var bi, B, qoldi, bor, xato, jami, ball, t0, soat, tan, yordam, tugadi;
  document.body.innerHTML = '<div class="o"><header class="o-tepa"><h1>' + c.nom + '<small></small></h1><i class="b"></i><span class="o-son"></span><span class="o-xato"></span><span class="o-vaqt"></span><button type="button" class="o-yor" aria-pressed="false">Yordam</button><button type="button" class="o-qay" aria-label="Boshidan boshlash">↻</button></header><div class="o-chiziq"><i></i></div><main class="o-ish"><div class="o-sahna"></div><div class="o-yon"><div class="o-izoh" aria-live="polite"></div><div class="o-tray"></div><button type="button" class="o-tamom" disabled hidden></button></div></main></div>';
  var sah = $('.o-sahna'), tray = $('.o-tray'), izoh = $('.o-izoh'), tm = $('.o-tamom');
  function ayt(b, m, k) { izoh.className = 'o-izoh ' + (k || ''); izoh.innerHTML = '<b>' + b + '</b><p>' + m + '</p>'; }
  function son() { $('.o-son').textContent = '✓ ' + ball + '/' + jami; $('.o-xato').textContent = '✗ ' + xato; $('.o-chiziq i').style.width = ball / jami * 100 + '%'; }
  function top(id) { return B.narsalar.filter(function (q) { return q.id === id; })[0]; }
  function joylar(q) { return q.joy.map(function (j) { return $('[data-joy="' + j + '"]', sah); }).filter(function (e) { return e && !e.hasAttribute('data-band'); }); }
  function belgila() {
    har(sah.querySelectorAll('.yordamda'), function (e) { e.classList.remove('yordamda'); }); sah.classList.toggle('tanlangan', !!tan);
    har(tray.children, function (e) { var x = e.getAttribute('data-id') === tan; e.classList.toggle('tan', x); e.setAttribute('aria-pressed', x); }); if (tan && yordam) joylar(top(tan)).forEach(function (e) { e.classList.add('yordamda'); });
  }
  function tanla(id) { tan = id; var q = top(id), z = B.zum && q && innerWidth <= 760 && B.zum(q, bor), v = sah.firstElementChild; if (B.zum) { if (!v._vb) v._vb = v.getAttribute('viewBox'); v.setAttribute('viewBox', z || v._vb); } if (q) ayt(q.nom, q.izoh); belgila(); }
  function chizTray() { tray.innerHTML = (B.birma ? qoldi.slice(0, 1) : qoldi).map(function (q) { return '<button type="button" class="q" data-id="' + q.id + '"><svg viewBox="0 0 ' + q.w + ' ' + q.h + '" aria-hidden="true">' + q.rasm + '</svg><span>' + q.nom + '</span></button>'; }).join(''); if (B.birma && qoldi.length) tanla(qoldi[0].id); }
  function notogri(m) { xato++; son(); ayt('Hali emas', m, 'yoq'); tovush(170, 0.25); if (navigator.vibrate) try { navigator.vibrate(60); } catch (e) {} }
  function qoy(id, el) {
    var q = top(id); if (!q || bor[id] || tugadi) return; tan = id; var j = el.getAttribute('data-joy');
    if (el.hasAttribute('data-band')) { ayt('Bu joy band', 'Boshqa joyni tanlang.', 'yoq'); return belgila(); }
    if (q.joy.indexOf(j) < 0) { notogri((q.xato && q.xato[j]) || (B.xato && B.xato(q, j)) || q.nom + ' bu yerga to‘g‘ri kelmaydi. ' + q.izoh); return belgila(); }
    for (var k in q.kerak || {}) if (!bor[k]) { notogri(q.kerak[k]); return belgila(); }
    bor[id] = j; ball++; qoldi = qoldi.filter(function (x) { return x.id !== id; }); tan = null; if (!B.kop) el.setAttribute('data-band', ''); tovush(620, 0.12); if (B.qoyildi) B.qoyildi(q, el, sah.firstElementChild, bor); chizTray(); son(); ayt(q.nom + ' ✓', q.togri || 'To‘g‘ri! ' + q.izoh, 'ok'); belgila();
    if (!qoldi.length) { if (B.tamom) { if (B.zum) { var v = sah.firstElementChild; if (v._vb) v.setAttribute('viewBox', v._vb); } tm.disabled = false; tm.focus({ preventScroll: true }); ayt('Hammasi joyida!', B.tamom.izoh, 'ok'); } else setTimeout(keyin, 1300); }
  }
  function keyin() {
    if (tugadi) return; if (bi < c.bosqichlar.length - 1) { bi++; return bosqich(); }
    tugadi = true; clearInterval(soat); yakun({ ball: ball, xato: xato, sek: Math.round((Date.now() - t0) / 1000), xulosa: c.xulosa, yana: boshla });
  }
  function bosqich() {
    B = c.bosqichlar[bi]; bor = {}; tan = null; qoldi = B.aralash === false ? B.narsalar.slice() : aralash(B.narsalar); $('.o-tepa small').textContent = (c.bosqichlar.length > 1 ? bi + 1 + '-bosqich: ' : '') + B.sarlavha; sah.innerHTML = B.sahna; sah.classList.remove('yoniq');
    tm.hidden = !B.tamom; tm.disabled = true; if (B.tamom) tm.textContent = B.tamom.matn; chizTray(); son(); tray.scrollLeft = 0; ayt(B.sarlavha, B.boshi); if (B.birma) { tan = qoldi[0].id; } belgila();
  }
  function boshla() { bi = 0; ball = 0; xato = 0; tugadi = false; jami = c.bosqichlar.reduce(function (s, b) { return s + b.narsalar.length; }, 0); t0 = Date.now(); clearInterval(soat); soat = setInterval(function () { $('.o-vaqt').textContent = vaqt(Math.round((Date.now() - t0) / 1000)); }, 1000); $('.o-vaqt').textContent = '0:00'; bosqich(); }
  function joyTop(x, y) { var e = null, eng = 1e9; har(sah.querySelectorAll('[data-joy]'), function (j) { var r = (j.querySelector('.joy') || j).getBoundingClientRect(), p = Math.max(10, 24 - Math.min(r.width, r.height) / 2); if (x < r.left - p || x > r.right + p || y < r.top - p || y > r.bottom + p) return; var d = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2) + (j.hasAttribute('data-band') ? 500 : 0) + (tan && top(tan).joy.indexOf(j.getAttribute('data-joy')) < 0 ? r.width * r.height / 3000 : 0); if (d < eng) { eng = d; e = j; } }); return e; }
  tray.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('.q'); if (!b || e.button || tugadi) return; var id = b.getAttribute('data-id'), x0 = e.clientX, y0 = e.clientY, u = null, q = top(id), barmoq = e.pointerType === 'touch', sur = null, sl = tray.scrollLeft, st = tray.scrollTop, tz = 0, ox = x0, oy = y0; tanla(id);
    function yur(m) {
      if (!u) {
        var dx = m.clientX - x0, dy = m.clientY - y0; if (Math.hypot(dx, dy) < 7) return;
        /* Barmoq qatordagi qismlar bo‘ylab yursa, qator suriladi; qatordan chiqsa, qism ko‘tariladi. */
        if (sur === null) sur = !barmoq ? '' : tray.scrollWidth > tray.clientWidth + 4 && Math.abs(dx) > Math.abs(dy) * 1.6 ? 'x' : tray.scrollHeight > tray.clientHeight + 4 && Math.abs(dy) > Math.abs(dx) * 1.6 ? 'y' : '';
        if (sur) { var r = tray.getBoundingClientRect(); if (sur === 'x' ? m.clientY < r.top - 4 : m.clientX < r.left - 4) sur = ''; else { m.preventDefault(); if (sur === 'x') { tray.scrollLeft = sl - dx; tz = m.clientX - ox; } else { tray.scrollTop = st - dy; tz = m.clientY - oy; } ox = m.clientX; oy = m.clientY; return; } }
        var k = Math.max(70, Math.min(170, q.w * (sah.getBoundingClientRect().width / 700))); u = document.createElement('div'); u.className = 'uchar'; u.style.width = k + 'px'; u.style.height = k * q.h / q.w + 'px'; u.innerHTML = '<svg viewBox="0 0 ' + q.w + ' ' + q.h + '">' + q.rasm + '</svg>'; document.body.appendChild(u); b.classList.add('sud');
      }
      m.preventDefault(); u.style.transform = 'translate(' + m.clientX + 'px,' + (m.clientY - (barmoq ? 34 : 0)) + 'px) translate(-50%,-50%)';
    }
    function tox(m) { b.removeEventListener('pointermove', yur); b.removeEventListener('pointerup', tox); b.removeEventListener('pointercancel', tox); b.classList.remove('sud'); if (!u && sur) (function sirpan() { tz *= 0.93; if (Math.abs(tz) < 0.6) return; if (sur === 'x') tray.scrollLeft -= tz; else tray.scrollTop -= tz; requestAnimationFrame(sirpan); })(); if (!u) return; u.remove(); if (m.type === 'pointercancel') return; var j = joyTop(m.clientX, m.clientY - (barmoq ? 34 : 0)); if (j) qoy(id, j); }
    try { b.setPointerCapture(e.pointerId); } catch (x) {} b.addEventListener('pointermove', yur); b.addEventListener('pointerup', tox); b.addEventListener('pointercancel', tox);
  });
  tray.addEventListener('click', function (e) { var b = e.target.closest('.q'); if (b) tanla(b.getAttribute('data-id')); });
  sah.addEventListener('click', function (e) { if (tugadi) return; var j = tan ? joyTop(e.clientX, e.clientY) || e.target.closest('[data-joy]') : e.target.closest('[data-joy]'); if (!j) return; if (tan) qoy(tan, j); else if (!j.hasAttribute('data-band')) ayt('Avval qismni tanlang', 'Qismni bosing, keyin joyini bosing. Yoki sudrab olib keling.'); });
  $('.o-yor').addEventListener('click', function () { yordam = !yordam; this.setAttribute('aria-pressed', !!yordam); if (yordam && !tan && qoldi.length) tanla(qoldi[0].id); belgila(); });
  $('.o-qay').addEventListener('click', boshla);
  tm.addEventListener('click', function () { tm.disabled = true; sah.classList.add('yoniq'); tovush(440, 0.2); B.tamom.amal(keyin, sah.firstElementChild); });
  boshla(); window.OYIN = { holat: function () { return { bi: bi, B: B, qoldi: qoldi, ball: ball, xato: xato, jami: jami, tugadi: tugadi }; } };
};
})();
