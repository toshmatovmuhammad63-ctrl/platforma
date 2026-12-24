/* Amaliy ish oynalari: Python, HTML/CSS/JS va LOGO. Masalali amaliyotlar ham, erkin laboratoriyalar ham shu yerda. */
(function () {
'use strict';
var LAB = window.LAB = {};
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function I(id) { return document.getElementById(id); }
/* Yozilgan kod qoralamasi shu qurilmada saqlanadi */
var QK = 'platforma-kod-v1';
function ol(k) { try { return (JSON.parse(localStorage.getItem(QK)) || {})[k]; } catch (e) { return undefined; } }
function saqla(k, v) { try { var d = JSON.parse(localStorage.getItem(QK)) || {}; d[k] = v; localStorage.setItem(QK, JSON.stringify(d)); } catch (e) {} }
LAB.ol = ol; LAB.saqla = saqla;
function nz(t) { return String(t).replace(/[‘’ʻʼ`]/g, "'").replace(/\s+$/, '').split('\n').map(function (q) { return q.replace(/\s+$/, ''); }).join('\n'); }

/* ---------- Konsol: natija va input() uchun kiritish qatori ---------- */
function konsol(joy) {
  joy.innerHTML = '<div class="ks"><div class="ks-bosh"><span>Natija</span><b class="ks-holat"></b></div><div class="ks-ich" tabindex="0"><pre class="ks-matn"></pre><form class="ks-kir" hidden><input id="ksKir" aria-label="Dasturga qiymat kiriting" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Shu yerga yozing, keyin Enter"><button type="submit" aria-label="Yuborish">↵</button></form></div></div>';
  var ich = joy.querySelector('.ks-ich'), m = joy.querySelector('.ks-matn'), f = joy.querySelector('.ks-kir'), h = joy.querySelector('.ks-holat'), kir = [], navbat = 0, ochiq = false;
  function holat(t, k) { h.textContent = t; h.className = 'ks-holat ' + (k || ''); }
  function yugur(kod, urug, tugadi) {
    var n = ++navbat, bosh = true, buf = '', ram = 0; ochiq = true; f.hidden = true; if (!kir.length) m.innerHTML = '';
    holat(PY.holat === 'tayyor' ? 'Ishlayapti…' : 'Python yuklanmoqda… (birinchi marta 5 MB atrofida)', 'kut');
    function kocir() { ram = 0; if (n !== navbat) return; if (bosh) { m.innerHTML = ''; bosh = false; } m.appendChild(document.createTextNode(buf)); buf = ''; ich.scrollTop = ich.scrollHeight; }
    return PY.ishla(kod, kir, { urug: urug, chiq: function (t) { buf += t; if (!ram) ram = setTimeout(kocir, 30); } }).then(function (r) {
      if (n !== navbat) return; clearTimeout(ram); ram = 0; buf = ''; m.textContent = r.chiq; bosh = false; ochiq = false;
      if (r.holat === 'kirish') { ochiq = true; f.hidden = false; f.reset(); holat('Qiymat kutyapti', 'kut'); f.firstElementChild.focus({ preventScroll: true }); f.onsubmit = function (e) { e.preventDefault(); kir.push(f.querySelector('input').value); yugur(kod, urug, tugadi); }; ich.scrollTop = ich.scrollHeight; return; }
      if (r.holat === 'xato') { var x = PY.izoh(r); m.insertAdjacentHTML('beforeend', '<span class="ks-xato"><b>' + esc(x.joy) + '.</b> ' + esc(x.matn) + '<small>' + esc(x.asl) + '</small></span>'); holat('Xato bor', 'yoq'); }
      else if (r.holat === 'vaqt') { m.insertAdjacentHTML('beforeend', '<span class="ks-xato"><b>10 soniyadan oshdi, dastur to‘xtatildi.</b> Balki sikl tugamayaptimi?</span>'); holat('To‘xtatildi', 'yoq'); }
      else if (r.holat === 'kop') { m.insertAdjacentHTML('beforeend', '<span class="ks-xato"><b>Natija juda ko‘p, dastur to‘xtatildi.</b> Balki sikl tugamayaptimi?</span>'); holat('To‘xtatildi', 'yoq'); }
      else if (r.holat === 'toxtadi') holat('To‘xtatildi', 'yoq');
      else { holat('Tugadi ✓', 'ok'); if (!r.chiq) m.innerHTML = '<span class="ks-bosh-izoh">Dastur ishladi, lekin hech narsa chiqarmadi. print() yozdingizmi?</span>'; }
      ich.scrollTop = ich.scrollHeight; tugadi(r);
    }, function () { if (n !== navbat) return; ochiq = false; internetYoq(m); holat('Internet kerak', 'yoq'); tugadi(null); });
  }
  return {
    ishga: function (kod, tugadi) { kir = []; return yugur(kod, Math.floor(Math.random() * 1e6) + 1, tugadi || function () {}); },
    toxtat: function () { if (!f.hidden) { navbat++; f.hidden = true; ochiq = false; holat('To‘xtatildi', 'yoq'); } else if (PY.holat === 'tayyor') PY.toxtat(); }, ochiqmi: function () { return ochiq; }, holat: holat, matn: m
  };
}
function internetYoq(el) { el.innerHTML = '<span class="ks-xato"><b>Internet kerak.</b> Python birinchi marta internetdan yuklanadi. Internetni yoqib, ▶ tugmasini yana bosing. Yozgan kodingiz saqlanib turibdi.</span>'; }
function sof(k) { return k.replace(/#[^\n]*/g, '').replace(/"""[\s\S]*?"""|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, '""'); }
function shartOk(kod, s) { var x = new RegExp(s[1]).test(s[2] === 'xom' ? kod : sof(kod)); return s[2] === 'yoq' ? !x : x; }
LAB.konsol = konsol; LAB.shartOk = shartOk; LAB.nz = nz;

/* ---------- Python masalasi ---------- */
LAB.python = function (el, v, ok, kalit) {
  el.innerHTML = '<div class="ish-oyna"><div class="ish-topshiriq"><b>Topshiriq</b><h2 class="savol">' + v.s + '</h2><ul class="shartlar" id="pySh">' + (v.shart || []).map(function (s) { return '<li>' + s[0] + '</li>'; }).join('') + '</ul></div>' +
    '<div class="ish-kod"><div class="ish-panel"><span>dastur.py</span><button type="button" id="pyQayta" title="Boshlang‘ich kod">↺</button><button type="button" id="pyMas">Maslahat</button><button type="button" class="p-ish" id="pyIsh">▶ Ishga tushirish</button></div><div id="pyMh"></div></div><div class="ish-natija"><div id="pyKs"></div></div></div>' +
    '<div id="pyXabar" aria-live="polite"></div><div class="ish-tek"><button type="button" class="tugma" id="pyTek">✓ Tekshirish</button></div>';
  var mh = MUHARRIR(I('pyMh'), { id: 'pyKod', til: 'py', qiymat: ol(kalit) !== undefined ? ol(kalit) : v.boshi, ozgardi: function (t) { saqla(kalit, t); }, ishga: ishga }), ks = konsol(I('pyKs')), xab = I('pyXabar');
  ks.matn.innerHTML = '<span class="ks-bosh-izoh">▶ tugmasini bosing — natija shu yerda chiqadi.</span>';
  if (!navigator.onLine && PY.holat !== 'tayyor') internetYoq(ks.matn); PY.yukla().catch(function () {});
  function tugma(y) { var b = I('pyIsh'); if (b) b.textContent = y ? '■ To‘xtatish' : '▶ Ishga tushirish'; }
  function ishga() { if (ks.ochiqmi()) { ks.toxtat(); return tugma(false); } tugma(true); ks.ishga(mh.ol(), function (r) { tugma(false); if (r && r.qator) mh.xatoQator(r.qator); }); }
  I('pyIsh').addEventListener('click', ishga);
  I('pyMas').addEventListener('click', function () { xab.innerHTML = '<div class="izoh">' + v.maslahat + '</div>'; });
  I('pyQayta').addEventListener('click', function () { mh.qoy(v.boshi); });
  I('pyTek').addEventListener('click', function () {
    var kod = mh.ol(), b = this, i = 0, sh = true; if (ks.ochiqmi()) { ks.toxtat(); tugma(false); }
    Array.prototype.forEach.call(I('pySh').children, function (li, j) { var x = shartOk(kod, v.shart[j]); li.className = x ? 'ok' : 'yoq'; if (!x) sh = false; });
    b.disabled = true; xab.innerHTML = '<div class="izoh">' + (PY.holat === 'tayyor' ? 'Tekshirilmoqda…' : 'Python yuklanmoqda…') + '</div>';
    function tamom(h) { if (!xab.isConnected) return; b.disabled = false; xab.innerHTML = h; }
    (function keyin() {
      if (i >= v.sinov.length) { if (!sh) return tamom('<div class="izoh yoq"><b>Natija to‘g‘ri,</b> lekin qizil belgilangan shart bajarilmagan.</div>'); tamom('<div class="izoh ok"><b>' + (v.sinov.length > 1 ? 'Ajoyib! ' + v.sinov.length + ' xil qiymat bilan sinaldi, hammasi to‘g‘ri.' : 'Ajoyib! Dastur to‘g‘ri ishladi.') + '</b> ' + (v.i || '') + '</div>'); return ok(); }
      var q = v.sinov[i], kir = q[0].length ? '<p>Kiritildi:</p><pre class="kod">' + esc(q[0].join('\n')) + '</pre>' : '';
      PY.ishla(kod, q[0], { jim: true, urug: 1 }).then(function (r) {
        if (!xab.isConnected) return;
        if (r.holat === 'xato') { var x = PY.izoh(r); mh.xatoQator(r.qator); return tamom('<div class="izoh yoq"><b>' + esc(x.joy) + '.</b> ' + esc(x.matn) + kir + '</div>'); }
        if (r.holat === 'kirish') return tamom('<div class="izoh yoq"><b>input() ortiqcha.</b> Bu topshiriqda ' + (q[0].length ? q[0].length + ' ta qiymat kiritiladi.' : 'hech narsa kiritilmaydi.') + '</div>');
        if (r.holat !== 'tamom') return tamom('<div class="izoh yoq"><b>Dastur tugamadi.</b> Sikl to‘xtaydimi?</div>');
        if (nz(r.chiq) !== nz(q[1])) return tamom('<div class="izoh yoq"><b>Hali mos emas.</b>' + kir + '<div class="solish"><div><p>Kutilgan natija</p><pre class="kod">' + esc(q[1]) + '</pre></div><div><p>Sizniki</p><pre class="kod">' + (esc(r.chiq) || '(bo‘sh)') + '</pre></div></div></div>');
        if (!q[0].length) { ks.matn.textContent = r.chiq; ks.holat('Tugadi ✓', 'ok'); }
        i++; keyin();
      }, function () { internetYoq(ks.matn); tamom('<div class="izoh yoq"><b>Internet kerak.</b> Python birinchi marta internetdan yuklanadi.</div>'); });
    })();
  });
};

/* ---------- Erkin Python ---------- */
var PYN = [['Salomlashish', 'ism = input("Ismingiz nima? ")\nprint("Salom,", ism + "!")\n'], ['Sonni top', 'import random\n\nson = random.randint(1, 20)\nurinish = 0\nwhile True:\n    t = int(input("1 dan 20 gacha son: "))\n    urinish += 1\n    if t == son:\n        print("Topdingiz! Urinishlar:", urinish)\n        break\n    elif t < son:\n        print("Kattaroq")\n    else:\n        print("Kichikroq")\n'], ['Archa', 'n = 6\nfor i in range(1, n + 1):\n    print(" " * (n - i) + "*" * (2 * i - 1))\nprint(" " * (n - 1) + "|")\n'], ['Ko‘paytirish jadvali', 'for i in range(1, 10):\n    for j in range(1, 10):\n        print(f"{i * j:3}", end="")\n    print()\n'], ['Diagramma', 'baholar = {"Matematika": 5, "Fizika": 4, "Tarix": 3}\nfor fan, b in baholar.items():\n    print(f"{fan:12}", "#" * b * 3, b)\n']];
LAB.pythonErkin = function (joy, boshi) {
  joy.innerHTML = '<div class="ish-oyna erkin"><div class="ish-kod"><div class="ish-panel"><span>dastur.py</span><select id="pyNam" aria-label="Namuna tanlash"><option value="">Namunalar…</option>' + PYN.map(function (q, i) { return '<option value="' + i + '">' + q[0] + '</option>'; }).join('') + '</select><button type="button" class="p-ish" id="pyIsh">▶ Ishga tushirish</button></div><div id="pyMh"></div></div><div class="ish-natija"><div id="pyKs"></div></div></div>';
  var mh = MUHARRIR(I('pyMh'), { id: 'pyKod', til: 'py', qiymat: boshi || ol('lab-py') || PYN[0][1], ozgardi: function (t) { saqla('lab-py', t); }, ishga: ishga }), ks = konsol(I('pyKs'));
  ks.matn.innerHTML = '<span class="ks-bosh-izoh">▶ tugmasini bosing yoki Ctrl + Enter.</span>'; if (!navigator.onLine && PY.holat !== 'tayyor') internetYoq(ks.matn); PY.yukla().catch(function () {});
  function tugma(y) { var b = I('pyIsh'); if (b) b.textContent = y ? '■ To‘xtatish' : '▶ Ishga tushirish'; }
  function ishga() { if (ks.ochiqmi()) { ks.toxtat(); return tugma(false); } tugma(true); ks.ishga(mh.ol(), function (r) { tugma(false); if (r && r.qator) mh.xatoQator(r.qator); }); }
  I('pyIsh').addEventListener('click', ishga);
  I('pyNam').addEventListener('change', function () { if (this.value !== '') mh.qoy(PYN[+this.value][1]); this.value = ''; });
  return { mh: mh, ishga: ishga };
};

/* ---------- Erkin web: HTML, CSS, JavaScript va jonli natija ---------- */
var WBN = {
  'Tashrifnoma': ['<div class="karta">\n  <h1>Lola Karimova</h1>\n  <p>Dasturlashni o‘rganyapman</p>\n  <a href="#">Bog‘lanish</a>\n</div>\n', 'body {\n  font-family: Arial, sans-serif;\n  background: #dbeafe;\n}\n.karta {\n  max-width: 300px;\n  margin: 30px auto;\n  padding: 24px;\n  background: white;\n  border-radius: 16px;\n  text-align: center;\n}\na {\n  color: white;\n  background: #2563eb;\n  padding: 8px 16px;\n  border-radius: 8px;\n  text-decoration: none;\n}\n', ''],
  'Hisoblagich': ['<h1 id="son">0</h1>\n<button onclick="qosh()">+1</button>\n<button onclick="nol()">Nol</button>\n', 'body { text-align: center; font-family: Arial; }\n#son { font-size: 80px; margin: 10px; }\nbutton { font-size: 22px; padding: 8px 22px; }\n', 'let n = 0;\nfunction korsat() {\n  document.getElementById("son").textContent = n;\n}\nfunction qosh() { n++; korsat(); }\nfunction nol() { n = 0; korsat(); }\n'],
  'Narxlar jadvali': ['<h2>Narxlar</h2>\n<table>\n  <tr><th>Mahsulot</th><th>Narxi</th></tr>\n  <tr><td>Daftar</td><td>5 000</td></tr>\n  <tr><td>Ruchka</td><td>3 000</td></tr>\n</table>\n', 'body { font-family: Arial; }\ntable { border-collapse: collapse; }\nth, td { border: 1px solid #94a3b8; padding: 8px 16px; }\nth { background: #0f766e; color: white; }\n', '']
};
LAB.webErkin = function (joy, boshi) {
  var N = Object.keys(WBN), h = boshi || ol('lab-web') || WBN[N[0]].slice(), T = ['html', 'css', 'js'], bet = boshi && !boshi[0] && boshi[1] ? 1 : 0, v = null, mh;
  if (boshi && !boshi[0]) h = ['<h1>Sarlavha</h1>\n<p class="matn">Birinchi xatboshi.</p>\n<p id="asosiy">Ikkinchi xatboshi.</p>\n<a href="#">Havola</a>\n', boshi[1], ''];
  joy.innerHTML = '<div class="ish-oyna erkin"><div class="ish-kod"><div class="ish-panel varaqli">' + ['HTML', 'CSS', 'JS'].map(function (t, i) { return '<button type="button" class="varaq" data-v="' + i + '">' + t + '</button>'; }).join('') + '<select id="wbNam" aria-label="Namuna tanlash"><option value="">Namunalar…</option>' + N.map(function (q) { return '<option>' + q + '</option>'; }).join('') + '</select><button type="button" id="wbSaq">⭳ .html</button></div><div id="wbMh"></div></div><div class="ish-natija"><div class="br"><div class="br-bosh"><i></i><i></i><i></i><span>mening-sahifam.html</span></div><iframe id="wbNat" sandbox="allow-scripts allow-modals" title="Natija"></iframe></div></div></div>';
  function hujjat() { return /<html[\s>]/i.test(h[0]) ? h[0] : '<!DOCTYPE html>\n<html lang="uz">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Mening sahifam</title>\n<style>\n' + h[1] + '</style>\n</head>\n<body>\n' + h[0] + (h[2] ? '<script>\n' + h[2] + '<\/script>\n' : '') + '</body>\n</html>\n'; }
  function yangila() { var f = I('wbNat'); if (f) f.srcdoc = hujjat(); }
  function och(i) { bet = i; Array.prototype.forEach.call(joy.querySelectorAll('.varaq'), function (b, j) { b.setAttribute('aria-pressed', j === i); }); mh = MUHARRIR(I('wbMh'), { id: 'wbKod', til: T[i], qiymat: h[i], ozgardi: function (t) { h[i] = t; saqla('lab-web', h); clearTimeout(v); v = setTimeout(yangila, 400); }, ishga: yangila }); }
  joy.querySelector('.varaqli').addEventListener('click', function (e) { var b = e.target.closest('.varaq'); if (b) och(+b.getAttribute('data-v')); });
  I('wbNam').addEventListener('change', function () { if (this.value) { h = WBN[this.value].slice(); saqla('lab-web', h); och(0); yangila(); } this.value = ''; });
  I('wbSaq').addEventListener('click', function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([hujjat()], { type: 'text/html' })); a.download = 'mening-sahifam.html'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); });
  och(bet); yangila();
};

/* ---------- LOGO: toshbaqa jonli yuradi ---------- */
var TUG = ['FD 50', 'BK 50', 'RT 90', 'LT 90', 'REPEAT 4 [ ]', 'PU', 'PD', 'HOME'];
LAB.logoTugmalar = function () { return '<div class="lg-tugma">' + TUG.map(function (t) { return '<button type="button" data-l="' + t + '">' + t + '</button>'; }).join('') + '</div>'; };
LAB.logoUla = function (joy, mh) { joy.querySelector('.lg-tugma').addEventListener('click', function (e) { var b = e.target.closest('[data-l]'); if (!b) return; var t = b.getAttribute('data-l'), m = mh.maydon, a = m.selectionStart, old = m.value.slice(0, a); mh.yoz((old && !/[\s\[]$/.test(old) ? ' ' : '') + t + (/\]$/.test(t) ? '' : ' '), /\]$/.test(t) ? 1 : 0); }); };
var LGN = [['Kvadrat', 'REPEAT 4 [FD 80 RT 90]'], ['Yulduz', 'SETPC 4\nREPEAT 5 [FD 120 RT 144]'], ['Gul', 'SETPC 13\nREPEAT 12 [REPEAT 36 [FD 7 RT 10] RT 30]'], ['Uycha', 'TO KVADRAT :N\n  REPEAT 4 [FD :N RT 90]\nEND\nSETPC 1\nKVADRAT 100\nFD 100\nSETPC 4\nRT 30 FD 100 RT 120 FD 100'], ['O‘sayotgan kvadratlar', 'TO KVADRAT :N\n  REPEAT 4 [FD :N RT 90]\nEND\nSETPC 2 KVADRAT 30\nSETPC 3 KVADRAT 60\nSETPC 14 KVADRAT 90\nSETPC 13 KVADRAT 120']];
LAB.logoErkin = function (joy, boshi) {
  joy.innerHTML = '<div class="ish-oyna erkin"><div class="ish-kod"><div class="ish-panel"><span>chizma.lgo</span><select id="lgNam" aria-label="Namuna tanlash"><option value="">Namunalar…</option>' + LGN.map(function (q, i) { return '<option value="' + i + '">' + q[0] + '</option>'; }).join('') + '</select><button type="button" class="p-ish" id="lgIsh">▶ Chizish</button></div>' + LAB.logoTugmalar() + '<div id="lgMh"></div><p class="lg-izoh"><b>SETPC</b> 0–15 — qalam rangi (1 ko‘k, 2 yashil, 4 qizil, 14 to‘q sariq). <b>TO nom :N … END</b> — o‘z buyrug‘ingiz.</p></div><div class="ish-natija"><div id="lgSahna" class="lg-sahna"></div><div id="lgXabar" aria-live="polite"></div></div></div>';
  var mh = MUHARRIR(I('lgMh'), { id: 'lgKod', til: 'logo', qiymat: boshi || ol('lab-logo') || LGN[1][1], ozgardi: function (t) { saqla('lab-logo', t); }, ishga: chiz });
  function chiz() { var r = LOGO.ishla(mh.ol()); LOGO.jonli(I('lgSahna'), r); I('lgXabar').innerHTML = r.xato ? '<div class="izoh yoq"><b>Kodda xato:</b> ' + esc(r.xato) + '</div>' : ''; }
  LAB.logoUla(joy, mh); I('lgIsh').addEventListener('click', chiz);
  I('lgNam').addEventListener('change', function () { if (this.value !== '') { mh.qoy(LGN[+this.value][1]); chiz(); } this.value = ''; }); chiz();
};
/* Darsdagi kod misolini laboratoriyada ochish */
LAB.temp = {};
LAB.darsUla = function (el, kid, yol) {
  var tur = { python: 'python', web: 'web', 'scratch-logo': 'logo' }[kid]; if (!tur) return;
  Array.prototype.forEach.call(el.querySelectorAll('pre.kod'), function (p) {
    if (p.classList.contains('nz-bq-yoz') || p.classList.contains('nz-bq-nat')) return;
    if (p.nextElementSibling && p.nextElementSibling.classList.contains('sinab')) return; var t = p.textContent, ok = tur === 'python' ? /print\s*\(|^\s*\w+\s*=[^=]|^(for|if|while|def|import) /m.test(t) : tur === 'web' ? /<[a-z!]/i.test(t) || /\{[^}]*:[^}]*\}/.test(t) : /\b(FD|REPEAT)\s+\d/i.test(t) && !LOGO.ishla(t).xato; if (!ok) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sinab'; b.textContent = '▶ Sinab ko‘rish';
    b.addEventListener('click', function () { LAB.temp = { kod: tur === 'web' ? (/<[a-z!]/i.test(t) ? [t, '', ''] : ['', t, '']) : t, yol: yol }; location.hash = '#/lab/' + tur; }); p.insertAdjacentElement('afterend', b);
  });
};
})();
