/* Bitta amaliy masala uchun kod muharriri oynasi (Python yoki HTML/CSS/JS).
   IDE.ochish(joy, { tur: 'py'|'web', v, raqam, kalit, orqaga, keyingi, otdi }) */
(function () {
'use strict';
function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function I(id) { return document.getElementById(id); }
function T(s, a, b) { return window.T ? window.T(s, a, b) : s; }
function daraja(d) { d = d || 1; return '<span class="ide-daraja d' + d + '"><i></i><i></i><i></i><b>' + T(['Oson', 'O‘rta', 'Qiyin'][d - 1]) + '</b></span>'; }
var BELGI = {
  py: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="12" fill="#1e3a5f"/><path d="M15 17l-6 7 6 7" fill="none" stroke="#7dd3fc" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 17l6 7-6 7" fill="none" stroke="#fcd34d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><text x="24" y="29" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="14" fill="#fff">py</text></svg>',
  prompt: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="12" fill="#4c1d95"/><path d="M11 13h26a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H22l-7 6v-6h-4a3 3 0 0 1-3-3V16a3 3 0 0 1 3-3z" fill="#ede9fe"/><path d="M15 20h18M15 25h12" stroke="#7c3aed" stroke-width="2.6" stroke-linecap="round"/></svg>',
  xato: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="12" fill="#78350f"/><rect x="10" y="11" width="28" height="26" rx="4" fill="#fffbeb"/><path d="M15 18h18M15 24h10M15 30h14" stroke="#d6a65a" stroke-width="2.4" stroke-linecap="round"/><circle cx="33" cy="31" r="7" fill="#dc2626"/><path d="M30.5 28.5l5 5M35.5 28.5l-5 5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  tartib: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="12" fill="#065f46"/><rect x="10" y="10" width="28" height="7" rx="3" fill="#d1fae5"/><rect x="10" y="20.5" width="22" height="7" rx="3" fill="#a7f3d0"/><rect x="10" y="31" width="16" height="7" rx="3" fill="#6ee7b7"/><path d="M34 26l4 4 4-4M38 22v8" stroke="#fde68a" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
  hisob: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="12" fill="#1e3a8a"/><rect x="12" y="9" width="24" height="30" rx="4" fill="#dbeafe"/><rect x="15" y="12" width="18" height="7" rx="2" fill="#1e40af"/><g fill="#1e40af"><circle cx="18" cy="25" r="2"/><circle cx="24" cy="25" r="2"/><circle cx="30" cy="25" r="2"/><circle cx="18" cy="32" r="2"/><circle cx="24" cy="32" r="2"/><circle cx="30" cy="32" r="2"/></g></svg>',
  web: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="12" fill="#7c2d12"/><rect x="9" y="11" width="30" height="26" rx="4" fill="#fff7ed"/><path d="M9 17h30" stroke="#fb923c" stroke-width="3"/><path d="M19 23l-4 4 4 4M29 23l4 4-4 4M25.5 21.5l-3 11" fill="none" stroke="#c2410c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
window.IDE = { belgi: BELGI, daraja: daraja };

IDE.ochish = function (joy, o) {
  var v = o.v, mt = /^(prompt|xato|tartib|hisob)$/.test(o.tur);
  if (mt) return IDE.matn(joy, o);
  var py = o.tur === 'py', testlar = py ? (v.sinov || []).map(function (s, i) { return { nom: s[0].length ? T('{0}-sinov: kiritish {1}', i + 1, s[0].join(', ')) : T('Natija to‘g‘ri chiqadi'), sinov: s }; }).concat((v.shart || []).map(function (s) { return { nom: s[0], shart: s }; })) : (v.testlar || []);
  var tablar = py ? ['py'] : ['html', 'css', 'js'];
  var nomi = { py: 'PYTHON', html: 'HTML', css: 'CSS', js: 'JS' };
  joy.innerHTML = '<div class="ide" id="ide">' +
    '<div class="ide-tepa"><button type="button" class="ide-tb" id="ideTop" aria-label="' + T('Topshiriqni yig‘ish') + '"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9 4v16M15 10l-2 2 2 2"/></svg></button><span class="ide-raqam">' + T('{0}-amaliyot', o.raqam) + '</span><b class="ide-nom">' + esc(o.nomi || v.nomi || '') + '</b><span class="ide-hisob" id="ideHisob"><i></i>0/' + testlar.length + '</span><button type="button" class="ide-tb" id="ideKeng" aria-label="' + T('Katta ekran') + '"><svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></button><a class="ide-tb" href="' + o.orqaga + '" aria-label="' + T('Yopish') + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></a></div>' +
    '<div class="ide-ich"><div class="ide-chap">' +
      '<section class="ide-topshiriq" id="ideTsh"><div class="ide-yorliq">' + T('Topshiriq') + daraja(v.daraja) + '</div><div class="ide-matn">' + v.s + '</div></section>' +
      '<div class="ide-tugmalar"><button type="button" class="ide-t ikki" id="ideQayta"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/></svg>' + T('Qayta') + '</button><button type="button" class="ide-t asos" id="ideTop2">' + T('Topshirish') + '</button></div>' +
      '<div class="ide-muh"><div class="ide-tablar">' + tablar.map(function (t, i) { return '<button type="button" class="ide-tab' + (i ? '' : ' faol') + '" data-tab="' + t + '">' + nomi[t] + '</button>'; }).join('') + '<span class="ide-joy"></span><button type="button" class="ide-ish" id="ideIsh"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg><span>' + T('Ishlatish') + '</span></button></div>' +
      tablar.map(function (t, i) { return '<div class="ide-mh" data-mh="' + t + '"' + (i ? ' hidden' : '') + '></div>'; }).join('') + '</div>' +
    '</div><div class="ide-ong">' +
      '<section class="ide-chiq"><div class="ide-chiq-bosh"><b>' + T('Chiqish') + '</b><span id="ideHolat"></span></div><div id="ideChiq" class="ide-chiq-ich"></div></section>' +
      '<section class="ide-testlar"><div class="ide-chiq-bosh"><b>' + T('Testlar') + '</b><span>' + T('{0} ta', testlar.length) + '</span></div><ol id="ideTl">' + testlar.map(function (t, i) { return '<li data-t="' + i + '"><i></i><span>' + esc(t.nom) + '</span></li>'; }).join('') + '</ol><div id="ideXabar" aria-live="polite"></div></section>' +
    '</div></div></div>';
  var ide = I('ide'), mh = {}, xab = I('ideXabar'), ks = null, fr = null, vaqt = null, otdi = false;
  function kod(t) { var x = LAB.ol(o.kalit + (py ? '' : ':' + t)); return x !== undefined ? x : (py ? v.boshi : v[t]) || ''; }
  tablar.forEach(function (t) {
    mh[t] = MUHARRIR(ide.querySelector('[data-mh="' + t + '"]'), { id: 'ideKod' + t, til: t, qiymat: kod(t), ozgardi: function (x) { LAB.saqla(o.kalit + (py ? '' : ':' + t), x); if (!py) { clearTimeout(vaqt); vaqt = setTimeout(korsat, 400); } }, ishga: ishla });
  });
  Array.prototype.forEach.call(ide.querySelectorAll('.ide-tab'), function (b) { b.addEventListener('click', function () { var t = b.getAttribute('data-tab'); Array.prototype.forEach.call(ide.querySelectorAll('.ide-tab'), function (x) { x.classList.toggle('faol', x === b); }); Array.prototype.forEach.call(ide.querySelectorAll('[data-mh]'), function (x) { x.hidden = x.getAttribute('data-mh') !== t; }); mh[t].maydon.focus(); }); });
  I('ideTop').addEventListener('click', function () { ide.classList.toggle('tsh-yopiq'); });
  I('ideKeng').addEventListener('click', function () { ide.classList.toggle('toliq'); document.body.classList.toggle('ide-toliq', ide.classList.contains('toliq')); });
  I('ideQayta').addEventListener('click', function () { tablar.forEach(function (t) { mh[t].qoy((py ? v.boshi : v[t]) || ''); }); xab.innerHTML = ''; belgila(-1); if (!py) korsat(); });
  I('ideTop2').addEventListener('click', topshir);
  I('ideIsh').addEventListener('click', ishla);
  function holat(t, k) { var h = I('ideHolat'); if (h) { h.textContent = t; h.className = k || ''; } }
  function belgila(n, natija) {
    var o2 = 0;
    Array.prototype.forEach.call(I('ideTl').children, function (li, i) { var r = natija ? natija[i] : undefined; li.className = r === true ? 'ok' : r === false ? 'yoq' : ''; if (r === true) o2++; });
    var h = I('ideHisob'); h.innerHTML = '<i></i>' + o2 + '/' + testlar.length; h.className = 'ide-hisob' + (natija ? o2 === testlar.length ? ' ok' : ' yoq' : '');
    return o2;
  }
  function yakun(natija, izoh) {
    var n = belgila(0, natija), hamma = n === testlar.length;
    if (hamma) {
      xab.innerHTML = '<div class="ide-ok"><b>' + T('100% — barcha testlardan o‘tdingiz!') + '</b>' + (v.i ? '<p>' + v.i + '</p>' : '') + '<div class="ide-ok-t">' + (o.keyingi ? '<a class="ide-t asos" href="' + o.keyingi + '">' + T('Keyingi amaliyot →') + '</a>' : '') + '<a class="ide-t ikki" href="' + o.orqaga + '">' + T('Amaliyotlar ro‘yxati') + '</a></div></div>';
      if (!otdi) { otdi = true; if (o.otdi) o.otdi(); }
    } else xab.innerHTML = '<div class="ide-yoq"><b>' + T('{0} ta testdan {1} tasi o‘tdi.', testlar.length, n) + '</b>' + (izoh || '') + (v.maslahat ? '<details><summary>' + T('Maslahat') + '</summary><p>' + v.maslahat + '</p></details>' : '') + '</div>';
    xab.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  /* ---------- Python ---------- */
  if (py) {
    ks = LAB.konsol(I('ideChiq'));
    ks.matn.innerHTML = '<span class="ks-bosh-izoh">' + T('«Ishlatish» tugmasini bosing — natija shu yerda chiqadi.') + '</span>';
    holat(PY.holat === 'tayyor' ? '' : T('Python muhiti yuklanmoqda…'), 'kut');
    PY.yukla().then(function () { holat(T('Tayyor'), 'ok'); }, function () { holat(T('Internet kerak'), 'yoq'); });
  }
  function ishla() {
    if (!py) { korsat(); return; }
    if (ks.ochiqmi()) { ks.toxtat(); return; }
    ks.ishga(mh.py.ol(), function (r) { if (r && r.qator) mh.py.xatoQator(r.qator); });
  }
  function topshir() {
    var b = I('ideTop2'); if (b.disabled) return;
    if (py) return pyTekshir(b);
    webTekshir(b);
  }
  function pyTekshir(b) {
    var k = mh.py.ol(), natija = [], i = 0, izoh = '';
    if (ks.ochiqmi()) ks.toxtat();
    testlar.forEach(function (t, j) { if (t.shart) natija[j] = LAB.shartOk(k, t.shart); });
    b.disabled = true; xab.innerHTML = '<div class="ide-kut">' + T(PY.holat === 'tayyor' ? 'Tekshirilmoqda…' : 'Python muhiti yuklanmoqda…') + '</div>';
    (function keyin() {
      while (i < testlar.length && !testlar[i].sinov) i++;
      if (i >= testlar.length) { b.disabled = false; return yakun(natija, izoh); }
      var q = testlar[i].sinov, kir = q[0].length ? '<p>' + T('Kiritildi') + ':</p><pre class="kod">' + esc(q[0].join('\n')) + '</pre>' : '';
      PY.ishla(k, q[0], { jim: true, urug: 1 }).then(function (r) {
        if (!xab.isConnected) return;
        var yaxshi = r.holat === 'tamom' && LAB.nz(r.chiq) === LAB.nz(q[1]);
        natija[i] = yaxshi;
        if (!yaxshi && !izoh) {
          if (r.holat === 'xato') { var x = PY.izoh(r); mh.py.xatoQator(r.qator); izoh = '<p><b>' + esc(x.joy) + '.</b> ' + esc(x.matn) + '</p>' + kir; }
          else if (r.holat === 'kirish') izoh = '<p>' + T('Dastur ortiqcha input() so‘rayapti.') + '</p>';
          else if (r.holat !== 'tamom') izoh = '<p>' + T('Dastur tugamadi. Sikl to‘xtaydimi?') + '</p>';
          else izoh = kir + '<div class="solish"><div><p>' + T('Kutilgan natija') + '</p><pre class="kod">' + esc(q[1]) + '</pre></div><div><p>' + T('Sizniki') + '</p><pre class="kod">' + (esc(r.chiq) || T('(bo‘sh)')) + '</pre></div></div>';
        }
        i++; keyin();
      }, function () { b.disabled = false; xab.innerHTML = '<div class="ide-yoq"><b>' + T('Internet kerak.') + '</b> ' + T('Python birinchi marta internetdan yuklanadi.') + '</div>'; });
    })();
  }
  /* ---------- Web ---------- */
  function sahifa(jim) {
    var css = mh.css.ol(), html = mh.html.ol(), js = mh.js.ol();
    var tut = jim ? '' : '<script>(function(){var p=parent;function y(t,a){try{p.postMessage({ideLog:1,t:t,m:[].map.call(a,function(x){try{return typeof x==="object"?JSON.stringify(x):String(x)}catch(e){return String(x)}}).join(" ")},"*")}catch(e){}}["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){y(k,arguments);o.apply(console,arguments)}});window.alert=function(x){y("log",["alert: "+x])};window.onerror=function(m,s,l){y("error",["Xato ("+l+"-qator): "+m])}})()<\/script>';
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui,sans-serif;margin:12px;color:#0f172a}' + '</style><style>' + css + '</style>' + tut + '</head><body>' + html + '<script>' + js.replace(/<\/script/gi, '<\\/script') + '\n<\/script></body></html>';
  }
  var log = null;
  function korsat() {
    var ch = I('ideChiq'); if (!ch) return;
    if (!fr) { ch.innerHTML = '<div class="ide-br"><div class="ide-br-bosh"><i></i><i></i><i></i><span>' + T('Sahifa') + '</span></div><iframe sandbox="allow-scripts allow-same-origin allow-forms" title="' + T('Natija') + '"></iframe></div><pre class="ide-log" id="ideLog" hidden></pre>'; fr = ch.querySelector('iframe'); log = I('ideLog'); }
    log.textContent = ''; log.hidden = true;
    fr.srcdoc = sahifa(false); holat(T('Yangilandi'), 'ok');
  }
  function logla(e) { if (!log || !e.data || !e.data.ideLog || !fr || e.source !== fr.contentWindow) return; log.hidden = false; var s = document.createElement('span'); s.className = 'l-' + e.data.t; s.textContent = e.data.m + '\n'; log.appendChild(s); }
  window.addEventListener('message', logla);
  function rangTeng(w, el, prop, kutil) {
    var d = w.document, x = d.createElement(el.tagName), cs = w.getComputedStyle(el);
    x.style.setProperty(prop, kutil); x.style.position = 'absolute'; x.style.visibility = 'hidden'; (el.parentNode || d.body).appendChild(x);
    var a = w.getComputedStyle(x).getPropertyValue(prop), b = cs.getPropertyValue(prop); x.remove();
    function n(t) { return String(t).replace(/\s+/g, '').toLowerCase(); }
    return n(a) === n(b) || n(kutil) === n(b);
  }
  function testIshla(w, t) {
    var d = w.document, el = t.sel ? d.querySelector(t.sel) : null, l, z;
    switch (t.t) {
      case 'el': return !!el;
      case 'soni': l = d.querySelectorAll(t.sel).length; return l >= (t.min || 1) && (t.max === undefined || l <= t.max);
      case 'matn': z = String(t.bor).toLowerCase().replace(/\s+/g, ' ').trim(); return Array.prototype.some.call(d.querySelectorAll(t.sel), function (e) { return e.textContent.toLowerCase().replace(/\s+/g, ' ').indexOf(z) >= 0; });
      case 'attr': return Array.prototype.some.call(d.querySelectorAll(t.sel), function (e) { var a = e.getAttribute(t.attr); return a !== null && a.trim() !== '' && (t.qiymat === undefined || a.toLowerCase().indexOf(String(t.qiymat).toLowerCase()) >= 0); });
      case 'css': return !!el && rangTeng(w, el, t.prop, t.qiymat);
      case 'js': return !!(new w.Function(t.kod)).call(w);
    }
    return false;
  }
  function webTekshir(b) {
    b.disabled = true; xab.innerHTML = '<div class="ide-kut">' + T('Tekshirilmoqda…') + '</div>'; korsat();
    var s = document.createElement('iframe'); s.setAttribute('sandbox', 'allow-scripts allow-same-origin'); s.className = 'ide-sinov'; s.setAttribute('aria-hidden', 'true'); s.tabIndex = -1;
    var natija = [];
    s.onload = function () {
      setTimeout(function () {
        var w = s.contentWindow, i = 0;
        (function keyin() {
          if (i >= testlar.length) { s.remove(); b.disabled = false; return yakun(natija); }
          try { natija[i] = !!testIshla(w, testlar[i]); } catch (e) { natija[i] = false; }
          i++; setTimeout(keyin, 30);
        })();
      }, 120);
    };
    s.srcdoc = sahifa(true); ide.appendChild(s);
  }
  if (!py) korsat();
  mh[tablar[0]].maydon.focus({ preventScroll: true });
  /* Sahifadan chiqqanda tinglovchini olib tashlash */
  var kuz = setInterval(function () { if (!document.body.contains(ide)) { clearInterval(kuz); window.removeEventListener('message', logla); document.body.classList.remove('ide-toliq'); } }, 1500);
};

/* Matnli amaliyot: matn yozish (qoidalar bilan), xato gapni topish, qadamlarni tartiblash, hisoblash */
function sozSoni(t) { return (String(t).trim().match(/[^\s]+/g) || []).length; }
function aralash(n, urug) { var r = [], i, x = urug || 7; for (i = 0; i < n; i++) r.push(i); for (i = n - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; var j = Math.floor(x / 233280 * (i + 1)), t = r[i]; r[i] = r[j]; r[j] = t; } if (n > 1 && r.every(function (q, k) { return q === k; })) r.push(r.shift()); return r; }
function sonOl(t) { var x = parseFloat(String(t).replace(/\s/g, '').replace(',', '.')); return isNaN(x) ? null : x; }
IDE.matn = function (joy, o) {
  var v = o.v, k = o.tur, pr = k === 'prompt', xt = k === 'xato', tr = k === 'tartib', hs = k === 'hisob';
  var testlar = pr ? [{ nom: T('Kamida {0} ta so‘z', v.min || 8) }].concat((v.qoidalar || []).map(function (q) { return { nom: q[0], q: q }; }))
    : xt ? v.xato.map(function (n, i) { return { nom: T('{0}-xato gap topildi', i + 1) }; }).concat([{ nom: T('To‘g‘ri gaplar belgilanmagan') }])
    : tr ? v.qadamlar.map(function (q, i) { return { nom: T('{0}-qadam to‘g‘ri joyda', i + 1) }; })
    : v.savollar.map(function (q, i) { return { nom: T('{0}-javob to‘g‘ri', i + 1) }; });
  var tart = tr ? aralash(v.qadamlar.length, v.qadamlar.join('').length) : null, tanlov = [];
  var ish = pr ? '<div class="ide-prompt"><label for="idePr">' + T(v.yorliq || 'So‘rovingiz (prompt)') + '</label><textarea id="idePr" rows="7" placeholder="' + esc(T(v.ph || 'Chatbotga yozadigan so‘rovingizni shu yerga yozing…')) + '"></textarea><div class="ide-soz" id="ideSoz">0 ' + T('so‘z') + '</div></div>'
    : xt ? '<ol class="ide-gaplar" id="ideGap">' + v.gaplar.map(function (g, i) { return '<li><button type="button" data-g="' + i + '" aria-pressed="false"><i></i><span>' + esc(g) + '</span></button></li>'; }).join('') + '</ol>'
    : tr ? '<div class="ide-tartib"><p class="ide-tz">' + T('Qadamlarni to‘g‘ri tartibda bosing. Adashsangiz — pastdagi qadamni bosib qaytaring.') + '</p><ol class="ide-tq" id="ideTq"></ol><div class="ide-tv" id="ideTv"></div></div>'
    : '<div class="ide-hs">' + v.savollar.map(function (q, i) { return '<label class="ide-hq"><span>' + q[0] + '</span><span class="ide-hk"><input id="ideH' + i + '" inputmode="decimal" autocomplete="off" placeholder="?">' + (q[2] ? '<b>' + esc(q[2]) + '</b>' : '') + '</span></label>'; }).join('') + '</div>';
  joy.innerHTML = '<div class="ide ide-matnli" id="ide">' +
    '<div class="ide-tepa"><span class="ide-raqam">' + T('{0}-amaliyot', o.raqam) + '</span><b class="ide-nom">' + esc(o.nomi || v.nomi || '') + '</b><span class="ide-hisob" id="ideHisob"><i></i>0/' + testlar.length + '</span><a class="ide-tb" href="' + o.orqaga + '" aria-label="' + T('Yopish') + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></a></div>' +
    '<div class="ide-ich"><div class="ide-chap">' +
      '<section class="ide-topshiriq"><div class="ide-yorliq">' + T('Topshiriq') + daraja(v.daraja) + '</div><div class="ide-matn">' + v.s + '</div></section>' +
      '<div class="ide-tugmalar"><button type="button" class="ide-t ikki" id="ideQayta"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/></svg>' + T('Qayta') + '</button><button type="button" class="ide-t asos" id="ideTop2">' + T('Topshirish') + '</button></div>' + ish +
    '</div><div class="ide-ong">' +
      '<section class="ide-testlar"><div class="ide-chiq-bosh"><b>' + T('Tekshiruv') + '</b><span>' + T('{0} ta', testlar.length) + '</span></div><ol id="ideTl">' + testlar.map(function (t, i) { return '<li data-t="' + i + '"><i></i><span>' + esc(t.nom) + '</span></li>'; }).join('') + '</ol>' +
      (pr ? '<p class="ide-halol">' + T(v.halol || 'Bu tekshiruv so‘rovingizda kerakli qismlar borligini qoidalar bo‘yicha tekshiradi. Ma’noni to‘liq baholay olmaydi, shuning uchun namunaga ham qarang.') + '</p>' : '') +
      '<div id="ideXabar" aria-live="polite"></div></section></div></div></div>';
  var ide = I('ide'), xab = I('ideXabar'), otdi = false, kalit = o.kalit;
  function belgila(natija) {
    var n = 0; Array.prototype.forEach.call(I('ideTl').children, function (li, i) { var r = natija ? natija[i] : undefined; li.className = r === true ? 'ok' : r === false ? 'yoq' : ''; if (r === true) n++; });
    var h = I('ideHisob'); h.innerHTML = '<i></i>' + n + '/' + testlar.length; h.className = 'ide-hisob' + (natija ? n === testlar.length ? ' ok' : ' yoq' : ''); return n;
  }
  function yakun(natija) {
    var n = belgila(natija), hamma = n === testlar.length;
    var nam = pr && v.namuna ? '<details' + (hamma ? ' open' : '') + '><summary>' + T(v.namunaNom || 'Namuna so‘rov') + '</summary><p class="ide-namuna">' + esc(v.namuna) + '</p></details>' : '';
    if (hamma) {
      xab.innerHTML = '<div class="ide-ok"><b>' + T('100% — barcha tekshiruvlardan o‘tdingiz!') + '</b>' + (v.i ? '<p>' + esc(v.i) + '</p>' : '') + nam + '<div class="ide-ok-t">' + (o.keyingi ? '<a class="ide-t asos" href="' + o.keyingi + '">' + T('Keyingi amaliyot →') + '</a>' : '') + '<a class="ide-t ikki" href="' + o.orqaga + '">' + T('Amaliyotlar ro‘yxati') + '</a></div></div>';
      if (!otdi) { otdi = true; if (o.otdi) o.otdi(); }
    } else xab.innerHTML = '<div class="ide-yoq"><b>' + T('{0} ta tekshiruvdan {1} tasi o‘tdi.', testlar.length, n) + '</b>' + (v.maslahat ? '<p>' + esc(v.maslahat) + '</p>' : '') + nam + '</div>';
    xab.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function tozala() { belgila(); xab.innerHTML = ''; }
  if (pr) {
    var ta = I('idePr'), s0 = LAB.ol(kalit); ta.value = s0 !== undefined ? s0 : '';
    var soz = function () { I('ideSoz').textContent = sozSoni(ta.value) + ' ' + T('so‘z'); };
    ta.addEventListener('input', function () { LAB.saqla(kalit, ta.value); soz(); }); soz();
    I('ideQayta').addEventListener('click', function () { ta.value = ''; LAB.saqla(kalit, ''); soz(); tozala(); ta.focus(); });
    I('ideTop2').addEventListener('click', function () {
      var t = ta.value, r = [sozSoni(t) >= (v.min || 8)];
      (v.qoidalar || []).forEach(function (q) { var x = false; try { x = new RegExp(q[1], 'i').test(t); } catch (e) {} r.push(q[2] === 'yoq' ? !x : x); });
      yakun(r);
    });
  } else if (xt) {
    var tan = {};
    I('ideGap').addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (!b) return; var i = +b.getAttribute('data-g'); tan[i] = !tan[i]; b.setAttribute('aria-pressed', !!tan[i]); b.parentNode.className = tan[i] ? 'tan' : ''; });
    I('ideQayta').addEventListener('click', function () { tan = {}; Array.prototype.forEach.call(ide.querySelectorAll('[data-g]'), function (b) { b.setAttribute('aria-pressed', 'false'); b.parentNode.className = ''; }); tozala(); });
    I('ideTop2').addEventListener('click', function () {
      var r = v.xato.map(function (n) { return !!tan[n]; }), ortiq = false;
      v.gaplar.forEach(function (_, i) { if (tan[i] && v.xato.indexOf(i) < 0) ortiq = true; });
      r.push(!ortiq);
      Array.prototype.forEach.call(ide.querySelectorAll('[data-g]'), function (b) { var i = +b.getAttribute('data-g'); b.parentNode.className = (tan[i] ? 'tan' : '') + (tan[i] && v.xato.indexOf(i) < 0 ? ' ortiq' : ''); });
      yakun(r);
    });
  } else if (tr) {
    var chiz = function (natija) {
      I('ideTq').innerHTML = tanlov.map(function (q, j) { return '<li class="' + (natija ? natija[j] ? 'ok' : 'yoq' : '') + '"><button type="button" data-q="' + j + '"><b>' + (j + 1) + '</b><span>' + esc(v.qadamlar[q]) + '</span></button></li>'; }).join('');
      I('ideTv').innerHTML = tart.filter(function (q) { return tanlov.indexOf(q) < 0; }).map(function (q) { return '<button type="button" data-v="' + q + '">' + esc(v.qadamlar[q]) + '</button>'; }).join('');
    };
    I('ideTv').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; tanlov.push(+b.getAttribute('data-v')); chiz(); });
    I('ideTq').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (!b) return; tanlov.splice(+b.getAttribute('data-q'), 1); chiz(); tozala(); });
    I('ideQayta').addEventListener('click', function () { tanlov = []; chiz(); tozala(); });
    I('ideTop2').addEventListener('click', function () { var r = v.qadamlar.map(function (q, i) { return tanlov[i] !== undefined && v.qadamlar[tanlov[i]] === q; }); chiz(r); yakun(r); });
    chiz();
  } else {
    I('ideQayta').addEventListener('click', function () { v.savollar.forEach(function (_, i) { var x = I('ideH' + i); x.value = ''; x.className = ''; }); tozala(); });
    I('ideTop2').addEventListener('click', function () {
      var r = v.savollar.map(function (q, i) { var x = I('ideH' + i), g = sonOl(x.value), ok = g !== null && Math.abs(g - q[1]) <= Math.max(Math.abs(q[1]) * 0.01, 0.001); x.className = x.value ? ok ? 'ok' : 'yoq' : 'yoq'; return ok; });
      yakun(r);
    });
  }
};
})();
