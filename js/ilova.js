/* Platforma ilovasi: sahifalar (hash orqali), darslar, amaliyotlar va natijalarni saqlash. */
(function () {
  'use strict';
  var P = window.PLATFORMA;
  var KALIT = 'platforma-natijalar-v1';
  var ilova = document.getElementById('ilova');

  /* ---------- Natijalarni saqlash (brauzer xotirasi, har o‘quvchiga alohida) ---------- */
  function yukla() {
    try {
      var d = JSON.parse(localStorage.getItem(KALIT));
      if (d && d.oq) return d;
    } catch (e) {}
    return { joriy: null, oq: {} };
  }
  var DB = yukla();
  var BOSH = { dars: {}, amal: {}, tekshir: {}, xp: 0 };
  var S = DB.joriy && DB.oq[DB.joriy] ? DB.oq[DB.joriy] : BOSH;
  function bugun() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function saqla() {
    if (S === BOSH) return;
    S.oxirgi = new Date().toISOString();
    S.kunlar = S.kunlar || {}; if (!(bugun() in S.kunlar)) S.kunlar[bugun()] = 0;   /* faol kunlar (kabinetdagi faollik) */
    try { localStorage.setItem(KALIT, JSON.stringify(DB)); } catch (e) {}
    tepaYangila();
    if (window.KABINET) KABINET.ozgardi();
  }
  function xpQosh(n) { if (n > 0) { S.xp = (S.xp || 0) + n; S.kunlar = S.kunlar || {}; S.kunlar[bugun()] = (S.kunlar[bugun()] || 0) + n; xpXabar(n); } }
  function amalNatija(kalit, ball, jami) {
    /* Eng yaxshi natija foiz bo‘yicha saqlanadi. XP: eng yaxshi natija oshgan qismi uchun, har amaliyot uchun ko‘pi bilan 100 XP. */
    var eski = S.amal[kalit];
    var eskiF = eski ? eski.eng / (eski.engJami || eski.jami) : 0, yangiF = jami ? ball / jami : 0;
    var yaxshi = !eski || yangiF > eskiF;
    S.amal[kalit] = { ball: ball, jami: yaxshi ? jami : eski.jami, eng: yaxshi ? ball : eski.eng, engJami: yaxshi ? jami : (eski.engJami || eski.jami), sana: new Date().toISOString().slice(0, 10), marta: (eski ? eski.marta : 0) + 1 };
    if (yaxshi) xpQosh(Math.round((yangiF - eskiF) * 100));
    saqla();
  }
  function yulduz(eng, jami) { var f = jami ? eng / jami : 0; return f >= 0.9 ? 3 : f >= 0.7 ? 2 : f >= 0.4 ? 1 : 0; }
  function yulduzHtml(n) { return '<span class="yulduz" aria-label="' + n + ' yulduz">' + [0, 1, 2].map(function (i) { return '<i class="' + (i < n ? 'bor' : '') + '">★</i>'; }).join('') + '</span>'; }
  function xpXabar(n) {
    var e = document.createElement('div'); e.className = 'xp-xabar'; e.textContent = '+' + n + ' XP';
    document.body.appendChild(e); setTimeout(function () { e.remove(); }, 1600);
  }
  function tepaYangila() {
    var e = document.getElementById('profilTugma'); if (!e) return;
    e.innerHTML = S === BOSH ? '<span class="matni">' + T('Kirish') + '</span>' : '<span class="xp-chip">' + (S.xp || 0) + ' XP</span><span class="matni">' + esc(S.ism) + '</span>';
  }

  /* ---------- Yordamchilar ---------- */
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function kursTop(id) { for (var i = 0; i < P.kurslar.length; i++) if (P.kurslar[i].id === id) return P.kurslar[i]; return null; }
  function mazmun(id) { return P.mazmun[id] || null; }
  function mavzular(kid) {
    var m = mazmun(kid), r = [], n = 0;
    if (!m) return r;
    m.bolimlar.forEach(function (b, bi) { b.mavzular.forEach(function (t) { n++; r.push({ t: t, raqam: n, bolim: b, bi: bi }); }); });
    return r;
  }
  function mavzuTop(kid, mid) { var l = mavzular(kid); for (var i = 0; i < l.length; i++) if (l[i].t.id === mid) return l[i]; return null; }
  function tayyor(t) { return !!(t.dars && t.dars.length); }
  function savolSoni(t) {
    var n = 0;
    (t.dars || []).forEach(function (q) { if (q.t) n++; });
    (t.amaliyotlar || []).forEach(function (a) { n += (a.savollar || a.juftlar || a.narsalar || a.vazifalar || a.matnlar || [1]).length; });
    return n;
  }
  function amalSoni(t) { return (t.amaliyotlar || []).length; }
  function mavzuTugadi(kid, t) {
    if (!tayyor(t)) return false;
    if (!S.dars[kid + '/' + t.id]) return false;
    return (t.amaliyotlar || []).every(function (a) { return a.qoshimcha || !!S.amal[kid + '/' + t.id + '/' + a.id]; });
  }
  function kursHisob(kid) {
    var l = mavzular(kid), tay = 0, tug = 0, am = 0, sv = 0, yo = 0;
    l.forEach(function (x) { if (qulfli(kid, x.t)) yo++; else if (tayyor(x.t)) { tay++; am += amalSoni(x.t); sv += savolSoni(x.t); if (mavzuTugadi(kid, x.t)) tug++; } });
    return { jami: l.length, yopiq: yo, tayyor: tay, tugadi: tug, amaliyot: am, savol: sv };
  }
  /* Eski qulf.js keshdan kelsa ham sahifa ochilsin */
  if (!QULF.bepul) QULF.bepul = function () { return true; };
  if (!QULF.boshYol) QULF.boshYol = '#/k/kompyuter-0dan';
  /* Bepul sinov: QULF.bepul() ro‘yxatidagi mavzu/amaliyotdan boshqasi to‘liq platformada */
  function qulfli(kid, t) { return !!t.yopiq || (tayyor(t) && !QULF.bepul(kid, t.id)); }
  function amalQulf(kid, t, a) { return !QULF.bepul(kid, t.id, a.id); }
  /* ---------- Navbat: keyingi mavzu oldingisining testidan kamida 80% olinganda ochiladi ---------- */
  var OTISH = 80;
  function royxatMavzu(kid) { return mavzular(kid).filter(function (x) { return tayyor(x.t) || x.t.yopiq; }); }
  /* Mavzuning asosiy testi (keyingisini ochadigan) */
  function asosiyTest(t) {
    var q = (t.amaliyotlar || []).filter(function (a) { return !a.qoshimcha && /^(test|tf|rasm|saralash|moslash)$/.test(a.tur); });
    return q.filter(function (a) { return a.tur === 'test'; })[0] || q[0] || null;
  }
  /* Testi bor mavzu: 80%. Testsiz mavzu (tez yozish, kichiklar): amaliy ishlari bajarilgan */
  function otdi(kid, t) {
    var a = asosiyTest(t), k = kid + '/' + t.id;
    if (a) { var n = S.amal[k + '/' + a.id]; return !!n && n.eng * 100 >= OTISH * (n.engJami || n.jami); }
    var am = (t.amaliyotlar || []).filter(function (x) { return !x.qoshimcha; });
    return am.length ? am.every(function (x) { return !!amalN(k, x); }) : !!S.dars[k];
  }
  /* Oldin ochib o‘tilgan mavzular yopilmaydi: har kursda natija bor eng oxirgi mavzugacha ochiq qoladi.
     qayta — bulutdan eski (belgisiz) natijalar qo‘shilganda */
  function eskiTekshir(qayta) {
    if (S === BOSH || (S.eskiOk && !qayta)) return;
    var eski = S.eski || {}, amal = Object.keys(S.amal || {}), tek = Object.keys(S.tekshir || {});
    function bor(l, pre) { return l.some(function (k) { return k.indexOf(pre) === 0; }); }
    P.kurslar.forEach(function (k) {
      var l = royxatMavzu(k.id), oxir = -1, i;
      l.forEach(function (x, n) { var y = k.id + '/' + x.t.id; if ((S.dars || {})[y] || S.oxirgiMavzu === y || bor(amal, y + '/') || bor(tek, y + '#')) oxir = n; });
      for (i = 0; i <= oxir; i++) eski[k.id + '/' + l[i].t.id] = 1;
    });
    S.eski = eski; S.eskiOk = 1; saqla();
  }
  /* Mavzu navbat bo‘yicha yopiq bo‘lsa — hozir o‘tilishi kerak bo‘lgan mavzuni qaytaradi, ochiq bo‘lsa null */
  function navbat(kid, t) {
    if (S.eski && S.eski[kid + '/' + t.id]) return null;
    var l = royxatMavzu(kid), i = 0;
    while (i < l.length && l[i].t !== t) i++;
    if (!i || i >= l.length || otdi(kid, l[i - 1].t)) return null;
    for (var j = i - 1; j > 0; j--) if ((S.eski && S.eski[kid + '/' + l[j].t.id]) || otdi(kid, l[j - 1].t)) break;
    return l[j];
  }
  function yopiqmi(kid, t) { return qulfli(kid, t) || !!navbat(kid, t); }
  function navbatMatn(p) {
    return asosiyTest(p.t) ? T('Avval {0}-mavzu testidan kamida 80% oling.', p.raqam) : T('Avval {0}-mavzudagi amaliy ishlarni bajaring.', p.raqam);
  }
  function navbatBlok(kid, p) {
    var test = !!asosiyTest(p.t);
    return '<div class="tez-blok navbat-blok"><strong>🔒 ' + T('Bu mavzu hali ochilmagan.') + '</strong><p>' + navbatMatn(p) + ' <b>«' + esc(p.t.nomi) + '»</b></p><a class="tugma" href="#/m/' + kid + '/' + p.t.id + (test ? '/test' : '') + '">' + (test ? T('Testga o‘tish →') : T('Mavzuga o‘tish →')) + '</a></div>';
  }
  /* Test yoki amaliy ish natijasidan keyin: keyingi mavzu ochildimi */
  function navbatXabar(kalit) {
    var q = kalit.split('/'), x = mavzuTop(q[0], q[1]);
    if (!x) return '';
    var a = asosiyTest(x.t);
    if (a ? a.id !== q[2] : !otdi(q[0], x.t)) return '';
    var l = royxatMavzu(q[0]), i = 0;
    while (i < l.length && l[i].t !== x.t) i++;
    var keyin = l[i + 1];
    if (!keyin) return '';
    if (!otdi(q[0], x.t)) return '<div class="izoh yoq navbat-izoh">🔒 ' + T('Keyingi mavzu ochilishi uchun kamida 80% kerak. Darsni yana bir ko‘ring va qayta urinib ko‘ring.') + '</div>';
    if (qulfli(q[0], keyin.t)) return '';
    return '<div class="izoh ok navbat-izoh"><b>' + T('Keyingi mavzu ochildi!') + '</b> <a class="tugma" href="#/m/' + q[0] + '/' + keyin.t.id + '">' + esc(keyin.t.nomi) + ' →</a></div>';
  }
  /* Mavzu videosi: dars ichidan olinib, sahifa tepasiga qo‘yiladi */
  var VIDEO_RE = /<div class="dars-video">[\s\S]*?<\/div>/g;
  function videoHtml(kid, t) {
    var r = [], vd = (P.videolar || {})[kid + '/' + t.id] || t.video;
    if (vd) r.push('<div class="dars-video"><video controls preload="none" playsinline' + (vd.poster ? ' poster="' + vd.poster + '"' : '') + ' src="' + vd.src + '"></video>' + (vd.izoh ? '<p class="dv-izoh">' + vd.izoh + '</p>' : '') + '</div>');
    (t.dars || []).concat(t.nazariya || []).forEach(function (q) { (String(q.m || '').match(VIDEO_RE) || []).forEach(function (v) { if (r.indexOf(v) < 0) r.push(v); }); });
    return r.join('');
  }
  function videosiz(h) { return String(h || '').replace(VIDEO_RE, ''); }
  function aralash(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function foiz(a, b) { return b ? Math.round(a * 100 / b) : 0; }

  var BELGI = {
    jadval: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9.5h18M3 14.7h18M9 9.5V20M15 9.5V20"/></svg>',
    kompyuter: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    bloklar: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="11" height="6" rx="2"/><rect x="8" y="12" width="13" height="7" rx="2"/></svg>',
    web: '<svg viewBox="0 0 24 24"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>',
    python: '<svg viewBox="0 0 24 24"><path d="M12 3c-4 0-4 2-4 3v2h4v1H6c-2 0-3 1.5-3 4s1 4 3 4h2v-3c0-1.5 1-2.5 2.5-2.5h3c1.5 0 2.5-1 2.5-2.5V6c0-1.5-1.5-3-4-3z"/><path d="M12 21c4 0 4-2 4-3v-2h-4v-1h6c2 0 3-1.5 3-4s-1-4-3-4h-2"/></svg>',
    mantiq: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 8l3.5 8M16.5 8L13 16M8.5 6h7"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 7V4M9 12h.01M15 12h.01M9.5 15h5"/></svg>',
    kichik: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><path d="M6 20l6-6 6 6"/></svg>',
    texnika: '<svg viewBox="0 0 24 24"><rect x="6" y="8" width="12" height="9" rx="2"/><path d="M12 8V5M9 12h.01M15 12h.01M4 12h2M18 12h2M8 17l-1 3M16 17l1 3"/><circle cx="12" cy="4" r="1"/></svg>',
    maqola: '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/></svg>',
    klaviatura: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>'
  };
  function belgi(k) { return '<span class="belgi" style="--r:' + k.rang + '">' + (BELGI[k.belgi] || BELGI.kompyuter) + '</span>'; }

  function sahifa(html, sarlavha) {
    ilova.innerHTML = html;
    document.title = (sarlavha ? sarlavha + ' — ' : '') + T(P.nomi);
    window.scrollTo(0, 0);
    var h = ilova.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  /* ---------- Yo‘l paneli: har sahifada tepada «Orqaga», «Bosh sahifa» va darsda «Chiqish» ----------
     Orqaga — telefonning «orqaga» tugmasidek oldingi sahifaga; platformada oldingi sahifa bo‘lmasa, bir pog‘ona yuqoriga.
     Chiqish — darsdan, amaliyotdan yoki o‘yindan chiqib, kurs xaritasiga. */
  var IKON = {
    orqa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    uy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h4.5v-5h3v5H18V9.5"/></svg>',
    chiq: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  function panelHtml(qismlar) {
    var ota = qismlar.length > 1 ? qismlar[qismlar.length - 2][1] || '#/' : '#/';
    var chiq = qismlar.length > 2 && /^#\/k\//.test(qismlar[1][1] || '') ? qismlar[1][1] : null;
    return '<a class="yp-t yp-orqa" href="' + ota + '" data-orqa>' + IKON.orqa + '<span>' + T('Orqaga') + '</span></a>' +
      '<a class="yp-t yp-uy" href="#/">' + IKON.uy + '<span>' + T('Bosh sahifa') + '</span></a>' +
      '<nav class="yp-yol" aria-label="' + T('Yo‘l') + '">' + qismlar.map(function (q, i) {
        return i < qismlar.length - 1 ? '<a href="' + q[1] + '">' + esc(q[0]) + '</a><span aria-hidden="true">›</span>' : '<b>' + esc(q[0]) + '</b>';
      }).join('') + '</nav>' +
      (chiq ? '<a class="yp-t yp-chiq" href="' + chiq + '" title="' + T('Darsdan chiqish — kurs xaritasiga') + '">' + IKON.chiq + '<span>' + (TIL.kod === 'en' ? 'Exit' : T('Chiqish')) + '</span></a>' : '');
  }
  var oxirgiYol = [];
  function yolak(qismlar) {
    oxirgiYol = qismlar;
    var p = document.getElementById('yolPanel');
    if (p) { p.innerHTML = '<div class="yp-ich">' + panelHtml(qismlar) + '</div>'; p.hidden = false; document.body.classList.add('panelli'); return ''; }
    return '<nav class="yolak" aria-label="' + T('Yo‘l') + '">' + qismlar.map(function (q, i) {
      return i < qismlar.length - 1 ? '<a href="' + q[1] + '">' + esc(q[0]) + '</a><span aria-hidden="true">›</span>' : '<span>' + esc(q[0]) + '</span>';
    }).join('') + '</nav>';
  }
  function panelYashir() { var p = document.getElementById('yolPanel'); if (p) { p.hidden = true; p.innerHTML = ''; } document.body.classList.remove('panelli'); }
  /* Platforma ichidagi sahifalar soni: history.state.ich > 0 bo‘lsa, oldingi sahifa ham shu platformada */
  var ichSon = -1;
  function tarixBelgila() {
    var st = history.state;
    if (!st || typeof st.ich !== 'number') { try { history.replaceState({ ich: ichSon + 1 }, ''); } catch (e) {} }
    ichSon = history.state && typeof history.state.ich === 'number' ? history.state.ich : 0;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-orqa]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (ichSon > 0) { e.preventDefault(); history.back(); }
  });


  /* ---------- Amaliy ishlar: kurs va bosh sahifa tepasida ko‘rinadigan katta kartalar ---------- */
  var AMALIY = { oyin: 'O‘ynash', kod: 'Kod yozish', pykod: 'Kod yozish', webkod: 'Kod yozish', siamal: 'Bajarish', logo: 'Chizish', yozish: 'Yozish', vk: 'Boshlash', scratch: 'Bloklarni yig‘ish' };
  function tk(k) { return T(k.nomi); }
  function kNomi(k) { return TIL.kurs(k, 'nomi'); }
  function kTavsif(k) { return TIL.kurs(k, 'tavsif'); }
  function amaliyKarta(kid, t, a) {
    var n = amalN(kid + '/' + t.id, a), ql = amalQulf(kid, t, a);
    return '<a class="ish-karta ish-' + a.tur + (ql ? ' qulfli' : '') + '" href="#/a/' + kid + '/' + t.id + '/' + a.id + '"><span class="ish-rasm" aria-hidden="true">' + (ISH_RASM[a.id] || ISH_RASM[a.tur] || '') + '</span><span class="ish-matn"><strong>' + esc(a.nomi) + '</strong><small>' + esc(/^(oyin|vk|scratch)$/.test(a.tur) && a.izoh || t.nomi) + '</small><b class="ish-tugma">' + (ql ? T('🔒 To‘liq platformada') : a.tur !== 'oyin' && navbat(kid, t) ? T('🔒 Avval oldingi mavzu') : n ? '✓ ' + n.eng + ' / ' + n.jami : '▶ ' + T(AMALIY[a.tur])) + '</b>' + (ql ? '' : bepulNishon(kid, t, a)) + '</span></a>';
  }
  function bepulNishon(kid, t, a) { return !QULF.ochiq && QULF.bepul(kid, t.id, a && a.id) ? '<span class="bepul-nishon">' + T('Bepul') + '</span>' : ''; }
  function amaliylar(kid, turlar) { var r = []; mavzular(kid).forEach(function (x) { (x.t.amaliyotlar || []).forEach(function (a) { if (turlar.indexOf(a.tur) >= 0) r.push(amaliyKarta(kid, x.t, a)); }); }); return r; }
  var ISH_RASM = (function () {
    function s(x) { return '<svg viewBox="0 0 96 72">' + x + '</svg>'; }
    var kl = ''; for (var i = 0; i < 21; i++) kl += '<rect x="' + (12 + i % 7 * 10.6) + '" y="' + (22 + Math.floor(i / 7) * 11) + '" width="8.4" height="8.4" rx="1.6" fill="' + ['#fecaca', '#fde68a', '#bbf7d0', '#bfdbfe', '#ddd6fe', '#fbcfe8', '#fed7aa'][i % 7] + '"/>';
    var kod = function (r) { return s('<rect x="8" y="8" width="80" height="56" rx="6" fill="#0f172a"/><circle cx="16" cy="16" r="2.4" fill="#f87171"/><circle cx="23" cy="16" r="2.4" fill="#fbbf24"/><circle cx="30" cy="16" r="2.4" fill="#4ade80"/><path d="M16 28h20M16 37h34M24 46h26M16 55h14" stroke="' + r + '" stroke-width="4" stroke-linecap="round"/><path d="M42 28h16M58 46h12" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>'); };
    var r = {
      oyin: s('<rect x="18" y="3" width="60" height="66" rx="5" fill="#0f172a"/><rect x="23" y="8" width="36" height="46" rx="2" fill="#0f5a52"/><circle cx="40" cy="22" r="10" fill="#334155" stroke="#cbd5e1" stroke-width="2"/><path d="M40 14v16M32 22h16" stroke="#cbd5e1" stroke-width="2"/><rect x="53" y="12" width="3" height="22" fill="#dc2626"/><rect x="21" y="38" width="34" height="8" rx="1" fill="#475569" stroke="#22d3ee"/><circle cx="69" cy="17" r="6" fill="#475569"/><circle cx="69" cy="32" r="6" fill="#475569"/><rect x="23" y="57" width="24" height="9" fill="#64748b"/>'),
      portlar: s('<rect x="30" y="4" width="54" height="64" rx="4" fill="#475569"/><rect x="38" y="12" width="16" height="8" fill="#2563eb"/><rect x="38" y="26" width="16" height="14" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/><circle cx="46" cy="50" r="5" fill="#4ade80"/><circle cx="68" cy="24" r="10" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><path d="M4 60C20 60 14 33 36 33" stroke="#2563eb" stroke-width="5" fill="none"/><path d="M4 68C28 70 24 50 40 50" stroke="#16a34a" stroke-width="4" fill="none"/>'),
      'kirit-chiqar': s('<rect x="4" y="38" width="27" height="28" rx="4" fill="#0f766e"/><rect x="35" y="38" width="27" height="28" rx="4" fill="#6d28d9"/><rect x="66" y="38" width="27" height="28" rx="4" fill="#b45309"/><path d="M10 52h14m-5-5l5 5-5 5M73 52h14m-5-5l5 5-5 5M42 48h13M55 56H42" stroke="#fde047" stroke-width="3" fill="none"/><rect x="30" y="8" width="36" height="20" rx="3" fill="#334155"/><path d="M35 14h26M35 20h26" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>'),
      tarmoq: s('<circle cx="48" cy="16" r="11" fill="#0f766e"/><rect x="8" y="46" width="22" height="16" rx="3" fill="#2563eb"/><rect x="37" y="46" width="22" height="16" rx="3" fill="#7c3aed"/><rect x="66" y="46" width="22" height="16" rx="3" fill="#b45309"/><path d="M48 27v19M48 36H19v10M48 36h29v10" stroke="#475569" stroke-width="3" fill="none"/><path d="M42 16q6-6 12 0" stroke="#fff" stroke-width="3" fill="none"/>'),
      'sahifa-qur': s('<rect x="12" y="5" width="72" height="62" rx="5" fill="#fff" stroke="#475569" stroke-width="2"/><rect x="17" y="11" width="62" height="10" fill="#0f766e"/><rect x="17" y="24" width="42" height="28" fill="#c4b5fd"/><rect x="62" y="24" width="17" height="28" fill="#fbbf24"/><rect x="17" y="55" width="62" height="7" fill="#334155"/>'),
      yomgir: s('<rect width="96" height="72" rx="8" fill="#17505c"/><path d="M28 8c4 9 12 13 12 21a12 11 0 0 1-24 0c0-8 8-12 12-21ZM66 24c4 9 12 13 12 21a12 11 0 0 1-24 0c0-8 8-12 12-21Z" fill="#bae6fd"/><text x="28" y="35" font-size="13" font-weight="800" text-anchor="middle" fill="#0b2b33">A</text><text x="66" y="51" font-size="13" font-weight="800" text-anchor="middle" fill="#0b2b33">J</text>'),
      kod: kod('#f87171'), pykod: kod('#60a5fa'), webkod: kod('#fb923c'),
      logo: s('<rect x="6" y="5" width="84" height="62" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="2"/><path d="M48 12L72 54H24Z" fill="none" stroke="#0f766e" stroke-width="3"/><path d="M48 5l7 14H41Z" fill="#f59e0b"/>'),
      scratch: s('<rect x="4" y="4" width="88" height="64" rx="7" fill="#fff" stroke="#e2e8f0"/><rect x="8" y="9" width="38" height="10" rx="5" fill="#ffbf00"/><rect x="8" y="21" width="34" height="9" rx="2" fill="#4c97ff"/><rect x="8" y="32" width="30" height="9" rx="2" fill="#ffab19"/><rect x="14" y="43" width="26" height="8" rx="2" fill="#4c97ff"/><rect x="8" y="53" width="30" height="5" rx="2" fill="#ffab19"/><rect x="50" y="9" width="38" height="52" rx="4" fill="#f8fafc" stroke="#e2e8f0"/><path d="M56 52h12V40h12" stroke="#2563eb" stroke-width="2.5" fill="none"/><circle cx="80" cy="34" r="6" fill="#0d9488"/><circle cx="80" cy="26" r="1.8" fill="#f59e0b"/>'),
      ixtirochi: s('<rect x="4" y="4" width="88" height="64" rx="7" fill="#fbfaf6" stroke="#e7e2d6"/><rect x="12" y="14" width="22" height="22" rx="6" fill="#fff" stroke="#e2e8f0"/><text x="23" y="30" font-size="14" text-anchor="middle">⚡</text><text x="41" y="30" font-size="13" text-anchor="middle" fill="#64748b">+</text><rect x="48" y="14" width="22" height="22" rx="6" fill="#fff" stroke="#e2e8f0"/><text x="59" y="30" font-size="14" text-anchor="middle">🔩</text><rect x="30" y="42" width="36" height="20" rx="7" fill="#fff" stroke="#14b8a6" stroke-width="2"/><text x="48" y="56" font-size="12" text-anchor="middle">〰️</text><circle cx="78" cy="18" r="6" fill="#fde68a"/>'),
      vk: s('<rect x="8" y="4" width="80" height="52" rx="5" fill="#0f172a"/><rect x="12" y="8" width="72" height="44" fill="#2f8f9d"/><rect x="30" y="14" width="46" height="30" rx="2" fill="#fff"/><rect x="30" y="14" width="46" height="7" fill="#0f766e"/><path d="M17 14h8v7h-8ZM17 26h8v7h-8Z" fill="#fbbf24"/><path d="M40 56h16l3 10H37Z" fill="#475569"/>'),
      yozish: s('<rect x="6" y="14" width="84" height="50" rx="6" fill="#334155"/>' + kl)
    };
    /* haqiqiy suratlar (kompyuter qurilmalari) */
    var R = { oyin: 'oyin', portlar: 'portlar', tarmoq: 'tarmoq', 'kirit-chiqar': 'kirit-chiqar', yozish: 'yozish' };
    Object.keys(R).forEach(function (k) { r[k] = '<img src="rasm/karta/' + R[k] + '.jpg" alt="" loading="lazy" width="96" height="72">'; });
    /* haqiqiy ekran suratlari: virtual kompyuter va laboratoriyalardagi dasturlar */
    var E = { 'qurilma-ulash': 'qurilma', 'tarmoq-xona': 'xona', vk: 'tanishuv', kod: 'kod', pykod: 'python', 'vk-tanishuv': 'tanishuv', 'vk-klaviatura': 'klaviatura', 'vk-papka': 'fayllar', 'vk-nusxa': 'fayllar', 'vk-tartib': 'fayllar', 'vk-loyiha': 'cmd', 'vk-hisob': 'kalk', 'vk-uycha': 'rassom', 'vk-kvadratlar': 'python', 'vk-taklifnoma': 'matn', 'vk-bezash': 'matn', 'vk-baholar': 'jadval', 'vk-dokon': 'jadval', 'vk-imtihon': 'jadval', kabel: 'kabel', fishing: 'fishing', parol: 'parol', yorliqlar: 'yorliqlar' };
    Object.keys(E).forEach(function (k) { r[k] = '<img src="rasm/karta/ekran-' + E[k] + '.jpg" alt="" loading="lazy" width="96" height="72">'; });
    return r;
  })();

  /* ---------- Bosh sahifa ---------- */
  function kursKarta(k) {
    var x = kursHisob(k.id), bor = x.tayyor + x.yopiq > 0, f = foiz(x.tugadi, x.tayyor);
    return '<a class="kurs-karta' + (bor ? '' : ' tez') + '" href="#/k/' + k.id + '" style="--r:' + k.rang + '">' + belgi(k) +
      '<span class="kk-matn"><small class="kk-yorliq">' + (bor ? (x.yopiq ? (x.tayyor ? T('{0} ta mavzu, {1} tasi bepul', x.tayyor + x.yopiq, x.tayyor) : T('{0} ta mavzu · 🔒 to‘liq platformada', x.yopiq)) : T('{0} ta mavzu', x.tayyor)) : T('Tez kunda')) + '</small>' +
      '<strong>' + esc(kNomi(k)) + '</strong><small>' + esc(kTavsif(k)) + '</small>' + (k.id === 'kompyuter-savodxonligi' ? '<small class="kk-ichida">' + T('Ichida: Word va Excel darslari (video bilan)') + '</small>' : '') +
      (bor && x.amaliyot ? '<span class="kk-son">' + T('{0} ta amaliyot', x.amaliyot) + ' · ' + T('{0} ta savol', x.savol) + '</span>' +
        (f ? '<span class="chiziq" aria-label="' + T('{0}% bajarildi', f) + '"><i style="width:' + f + '%"></i></span>' : '') : '') +
      '<span class="kk-och">' + T('Ochish') + ' <span aria-hidden="true">→</span></span></span></a>';
  }
  /* Bosh sahifadagi e’lon: eng yangi, hali ochilmagan bildirishnoma (masalan onlayn dars taklifi) */
  function eLonChiz() {
    var joy = document.getElementById('elon'); if (!joy) return;
    var oq = oqilgan(), x = xabarlar().filter(function (y) { return oq.indexOf(y.id) < 0; })[0];
    if (!x) { joy.innerHTML = ''; return; }
    var tugma = xabarHavola(x, (/^https?:/.test(x.havola) ? T('Qo‘shilish') : T('Batafsil')) + ' <span aria-hidden="true">→</span>', 'tugma');
    joy.innerHTML = '<section class="elon"><span class="elon-belgi" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 10v4h3l6 4V6L7 10H4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg></span><div class="elon-matn"><span class="elon-yorliq">' + T('E’lon') + (x.sana ? ' · ' + sanaYoz(x.sana) : '') + '</span><strong>' + esc(TIL.matn(x.sarlavha)) + '</strong>' + (TIL.matn(x.matn) ? '<p>' + esc(TIL.matn(x.matn)) + '</p>' : '') + '</div><div class="elon-tugma">' + tugma + '<button type="button" class="elon-yop" aria-label="' + T('Yopish') + '">×</button></div></section>';
    joy.querySelector('.elon-yop').addEventListener('click', function () { var o = oqilgan(); o.push(x.id); try { localStorage.setItem(OQILGAN, JSON.stringify(o)); } catch (e) {} eLonChiz(); qongiroqYangila(); });
    var a = joy.querySelector('a'); if (a) a.addEventListener('click', function () { var o = oqilgan(); o.push(x.id); try { localStorage.setItem(OQILGAN, JSON.stringify(o)); } catch (e) {} qongiroqYangila(); });
  }
  function davomTugma() {
    var q = (S.oxirgiMavzu || '').split('/'), x = q.length === 2 ? mavzuTop(q[0], q[1]) : null;
    if (x) return '<a class="tugma davom" href="#/m/' + q[0] + '/' + q[1] + '"><span class="davom-ich"><small>' + T('Davom etish') + '</small>' + esc(x.t.nomi) + '</span> <span aria-hidden="true">→</span></a>';
    return '<a class="tugma davom" href="' + QULF.boshYol + '"><span class="davom-ich"><small>' + T('Yangi boshlovchimisiz?') + '</small>' + T('1-kundan boshlash') + '</span> <span aria-hidden="true">→</span></a>';
  }
  /* Yangiliklar: bildirishnomalar va e’lonlar sahifasi */
  function yangilikKarta(x) {
    var ich = '<span class="yk-sana">' + sanaYoz(x.sana) + '</span><strong>' + esc(TIL.matn(x.sarlavha)) + '</strong>' + (TIL.matn(x.matn) ? '<span class="yk-matn">' + esc(TIL.matn(x.matn)) + '</span>' : '');
    return '<li class="yangilik">' + (xabarHavola(x, ich + '<span class="yk-och">' + (/^https?:/.test(x.havola) ? T('Qo‘shilish') : T('Batafsil')) + ' →</span>', 'yk-ich') || '<div class="yk-ich">' + ich + '</div>') + '</li>';
  }
  function yangiliklarSahifa() {
    var l = xabarlar();
    var h = yolak([[T('Kurslar'), '#/kurslar'], [T('Yangiliklar')]]) + '<header class="mavzu-bosh"><h1>' + T('Yangiliklar') + '</h1><p>' + T('Platformadagi yangiliklar, yangi darslar va onlayn darslarga takliflar.') + '</p></header>' +
      (l.length ? '<ul class="yangiliklar">' + l.map(yangilikKarta).join('') + '</ul>' : '<div class="tez-blok"><p>' + T('Yangi bildirishnoma yo‘q') + '</p></div>');
    sahifa(h, T('Yangiliklar'));
    try { localStorage.setItem(OQILGAN, JSON.stringify(l.map(function (x) { return x.id; }))); } catch (e) {}
    qongiroqYangila();
  }
  /* Kompyuterda qahramon blokining o‘ng tomoni: platformaning kichik ko‘rinishi (bezak) */
  function qKorinish() {
    return '<div class="q-korinish" aria-hidden="true"><div class="qk-karta"><span class="qk-yorliq">' + T('Dars') + ' · 1 / 4</span><span class="qk-nuqta"><i class="f"></i><i></i><i></i><i></i></span>' +
      '<b class="qk-sarlavha">' + T('Kompyuter qanday ishlaydi?') + '</b><span class="qk-chiziq"></span><span class="qk-chiziq q2"></span><span class="qk-chiziq q3"></span>' +
      '<span class="qk-amal"><span class="qk-tile">' + turBelgi('oyin') + '</span><span><b>' + T('Kompyuter ixtirochisi') + '</b><small>' + T('{0}-amaliyot', 1) + '</small></span><span class="qk-och">▶</span></span></div>' +
      '<span class="qk-chip qk-xp">+20 XP</span><span class="qk-chip qk-ok">✓ ' + T('To‘g‘ri!') + '</span><span class="qk-chip qk-til">UZ · RU · EN</span></div>';
  }
  /* «Qayerdan boshlayman?» — yangi o‘rganuvchiga aniq yo‘l: 3 qadam */
  var YOL = [
    ['kompyuter-0dan', 'Kompyuterni umuman bilmasangiz', 'Sichqoncha va klaviaturadan boshlab Gmail, Word, Excel va davlat xizmatlarigacha. Har kuni bitta dars.'],
    ['kompyuter-savodxonligi', 'Asoslarini bilsangiz', 'Kompyuter qanday ishlaydi, fayllar, Word, Excel, PowerPoint, internet va xavfsizlik.'],
    ['', 'Yo‘nalish tanlang', 'Web sahifa, Python dasturlash, Scratch va LOGO, sun’iy intellekt yoki tez yozish.']
  ];
  function boshlashYoli() {
    return '<section class="boshlash" id="boshlash"><div class="bolim-sarlavha"><h2 class="bolim-yorliq">' + T('Qayerdan boshlayman?') + '</h2></div><ol class="bsh-qadamlar">' + YOL.map(function (y, i) {
      var k = y[0] ? kursTop(y[0]) : null, x = k ? kursHisob(k.id) : null, f = x ? foiz(x.tugadi, x.tayyor + x.yopiq) : 0;
      var href = i === 0 ? (S.oxirgiMavzu && S.oxirgiMavzu.indexOf('kompyuter-0dan/') === 0 ? '#/m/' + S.oxirgiMavzu : QULF.boshYol) : k ? '#/k/' + k.id : '#/' + '#kurslar';
      return '<li class="bsh-q' + (i === 0 ? ' asosiy' : '') + '"><a href="' + (k || i === 0 ? href : '#/') + '"' + (k || i === 0 ? '' : ' data-bor="kurslar"') + '><span class="bsh-raqam">' + (i + 1) + '</span><span class="bsh-matn"><small>' + T(y[1]) + '</small><strong>' + (k ? esc(kNomi(k)) : T('Yo‘nalishlar')) + '</strong><span>' + T(y[2]) + '</span>' +
        (k && f ? '<span class="chiziq" aria-label="' + T('{0}% bajarildi', f) + '"><i style="width:' + f + '%"></i></span>' : '') + '</span><b class="bsh-tugma">' + (i === 0 ? (QULF.ochiq ? T('Boshlash') : T('1-kun bepul')) : k ? T('Ochish') : T('Tanlash')) + ' <span aria-hidden="true">→</span></b></a></li>';
    }).join('') + '</ol></section>';
  }
  /* Bosh sahifa: bitta menyu — har imkoniyatga bitta kirish joyi */
  /* Bosh menyu: har bo‘limning o‘z rangi va chizma belgisi bor */
  var BOLIMLAR = [
    ['kurslar', 'Kurslar', 'Darslar va testlar', '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13"/>'],
    ['amaliyot', 'Amaliyot', 'Virtual kompyuter, laboratoriya, lug‘at, imtihon', ''],
    ['oyinlar', 'O‘yinlar', 'O‘yin bilan o‘rganish', '<path d="M7 7h10a5 5 0 0 1 5 5v1.5a3.8 3.8 0 0 1-6.8 2.3L14 14.5h-4l-1.2 1.3A3.8 3.8 0 0 1 2 13.5V12a5 5 0 0 1 5-5zM7 9.5v4M5 11.5h4M15.5 11h.01M18 13h.01"/>'],
    ['ilmiy', 'Ilmiy ish va hujjatlar', 'Maqola, kurs ishi, tayyor faylni qolipga solish', '<path d="M12 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v3M14 3v5h5M8 12h5M8 16h3M18 13.5a1.8 1.8 0 0 1 2.5 2.5L16 20.5l-3 .8.8-3z"/>'],
    ['qanday', 'Qanday qilaman?', 'Kompyuterda ishlar, qadam-baqadam', '<circle cx="12" cy="12" r="9"/><path d="M9.2 9.3a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.4-2.8 4M12 17.5h.01"/>'],
    ['asboblar', 'Vositalar', 'PDF, skaner, rasmdan matn, Excel, rezyume, test, QR kod', '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.2L3.5 17.4a1.9 1.9 0 0 0 2.7 2.7l5.7-5.7a4 4 0 0 0 5.2-5.3l-2.6 2.6-2.5-.6-.6-2.5z"/>'],
    ['profil', 'Shaxsiy kabinet', 'Natijalar, sertifikat, loyihalar', '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1-4 4.2-6 7.5-6s6.5 2 7.5 6"/>']
  ];
  function menyu() {
    return '<nav class="bo-menyu" aria-label="' + T('Bo‘limlar') + '">' + BOLIMLAR.filter(function (b) { return (b[0] !== 'ilmiy' || window.ILMIY) && (b[0] !== 'qanday' || window.QANDAYSAHIFA); }).map(function (b) {
      var chizma = '<svg viewBox="0 0 24 24" aria-hidden="true">' + b[3] + '</svg>';
      /* Amaliyot: chizma o‘rniga haqiqiy monitor surati */
      var belgi = b[3] ? '<span class="bo-ikon">' + chizma + '</span>' : '<img class="bo-rasm" src="rasm/vk-kompyuter.webp" alt="" width="456" height="408">';
      return '<a class="bo-karta bo-' + b[0] + '" href="#/' + b[0] + '">' + belgi + '<span class="bo-matn"><strong>' + T(b[1]) + '</strong><small>' + T(b[2]) + '</small></span>' + (b[3] ? '<span class="bo-fon" aria-hidden="true">' + chizma + '</span>' : '') + '</a>';
    }).join('') + '</nav>';
  }
  function boshSahifa() {
    var h = '<section class="bo-bosh"><span class="q-yorliq">' + (QULF.ochiq ? T('To‘liq platforma ochiq') : T('Bepul sinov: 1-darslar va o‘yin ochiq')) + '</span>' +
      (S !== BOSH ? '<p class="salom">' + T('Salom, <b>{0}</b>! Sizda <b>{1} XP</b>.', esc(S.ism), S.xp || 0) + '</p>' : '') +
      '<h1 class="vh">' + T('Kompyuterni qiziqarli o‘rganing') + '</h1><div class="q-tugmalar">' + davomTugma() +
      (QULF.ochiq ? '' : '<a class="tugma ikkinchi" data-sotib href="' + QULF.havola + '"' + (QULF.server ? '' : ' target="_blank" rel="noopener"') + '>' + T('To‘liq versiya') + '</a>') + '</div>' +
      '<label class="qidiruv"><span class="vh">' + T('Mavzu qidirish') + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="qidir" type="search" placeholder="' + T('Mavzu qidirish, masalan: protsessor') + '" autocomplete="off"></label><div id="topildi"></div></section>';
    h += menyu() + '<div id="elon"></div>' + (window.REJA ? REJA.html() : '') + QULF.karta();
    sahifa(h, '');
    eLonChiz();
    if (window.REJA) REJA.ula();
    var inp = document.getElementById('qidir'), out = document.getElementById('topildi');
    inp.addEventListener('input', function () {
      var q = inp.value.trim().toLowerCase();
      if (q.length < 2) { out.innerHTML = ''; return; }
      var r = [];
      P.kurslar.forEach(function (k) { mavzular(k.id).forEach(function (x) { if ((tayyor(x.t) || x.t.yopiq) && (x.t.nomi + ' ' + (x.t.qisqa || '')).toLowerCase().indexOf(q) >= 0) r.push('<a href="#/m/' + k.id + '/' + x.t.id + '">' + (yopiqmi(k.id, x.t) ? '🔒 ' : '') + esc(x.t.nomi) + ' <small>' + esc(kNomi(k)) + '</small></a>'); }); });
      out.innerHTML = r.length ? '<div class="topildi">' + r.slice(0, 12).join('') + '</div>' : '<p class="bosh">' + T('Hech narsa topilmadi.') + '</p>';
    });
  }
  function kurslarSahifa() {
    var mv = 0, am = 0;
    P.kurslar.forEach(function (k) { var x = kursHisob(k.id); mv += x.tayyor + x.yopiq; am += x.amaliyot; });
    am = Math.max(am, QULF.amalJami || 0);
    sahifa(yolak([[T('Bosh sahifa'), '#/'], [T('Kurslar')]]) + '<header class="mavzu-bosh"><h1>' + T('Kurslar') + '</h1><p>' + T('{0} ta kurs · {1} ta mavzu · {2}+ amaliyot', P.kurslar.filter(function (k) { return !ICHKI[k.id]; }).length, mv, am) + '</p></header>' +
      boshlashYoli() + '<h2 class="bolim-yorliq" id="kurslar">' + T('Barcha kurslar') + '</h2><section class="kurslar" aria-label="' + T('Kurslar') + '">' + P.kurslar.filter(function (k) { return !ICHKI[k.id]; }).map(kursKarta).join('') + '</section>' + QULF.karta(), T('Kurslar'));
    Array.prototype.forEach.call(ilova.querySelectorAll('[data-bor="kurslar"]'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var k = document.getElementById('kurslar'); if (k) k.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); });
  }
  function amaliyotBolimi() {
    sahifa(yolak([[T('Bosh sahifa'), '#/'], [T('Amaliyot')]]) + '<header class="mavzu-bosh"><h1>' + T('Amaliyot') + '</h1></header>' + (window.REJA && REJA.mashq ? REJA.mashq() : '') + vkKarta() +
      '<section class="ishlar" id="lablar"><h2 class="bolim-yorliq">' + T('Laboratoriyalar') + '</h2><div class="ish-royxat">' + Object.keys(LABLAR).map(labKarta).join('') + '</div></section>', T('Amaliyot'));
  }
  function oyinlarSahifa() {
    var oy = [];
    P.kurslar.forEach(function (k) { oy = oy.concat(amaliylar(k.id, ['oyin'])); });
    sahifa(yolak([[T('Bosh sahifa'), '#/'], [T('O‘yinlar')]]) + '<header class="mavzu-bosh"><h1>' + T('O‘yinlar') + '</h1></header>' +
      '<section class="ishlar" id="oyinlar"><div class="ish-royxat">' + oy.join('') + '</div></section>' + QULF.karta(), T('O‘yinlar'));
  }
  /* Excel video kursi «Kompyuter savodxonligi» ichida ko‘rsatiladi. Mavzu manzillari va natijalar o‘zgarmaydi. */
  var ICHKI = { excel: 'kompyuter-savodxonligi' };
  /* bitta «Word» va bitta «Excel» bo‘limi: mavzular o‘z kursidan olinadi, hech biri ikki marta chiqmaydi */
  function ofisBolimlar(sec) {
    var word = [], excel = [], ppt = [], boshqa = [], r = [], joy = -1;
    var mashq = [];
    sec.forEach(function (b) {
      var qol = [];
      if (/^Excel/.test(b.nomi)) { if (joy < 0) joy = r.length; b.l.forEach(function (x) { mashq.push({ k: x.k, t: x.t, old: T('Amaliy mashq') }); }); return; }
      b.l.forEach(function (x) {
        var n = x.t.nomi;
        if (/^(Word|Matn muharriri)/.test(n)) word.push(x);
        else if (/^Elektron jadval/.test(n)) excel.push(x);
        else if (/^Taqdimot/.test(n)) ppt.push(x);
        else qol.push(x);
      });
      if (qol.length !== b.l.length) { if (joy < 0) joy = r.length; boshqa = boshqa.concat(qol); }
      else r.push(b);
    });
    mavzular('excel').forEach(function (x) { excel.push({ k: 'excel', t: x.t }); });
    excel = excel.concat(mashq);
    var yangi = [{ nomi: 'Word', id: 'word', l: word }, { nomi: 'Excel', id: 'excel', l: excel }, { nomi: T('PowerPoint va boshqa dasturlar'), id: 'dasturlar', l: ppt.concat(boshqa) }].filter(function (b) { return b.l.length; });
    if (joy < 0) joy = r.length;
    return r.slice(0, joy).concat(yangi, r.slice(joy));
  }

  /* ---------- Laboratoriyalar: erkin ishlash ---------- */
  var LABLAR = { python: ['Python laboratoriyasi', 'Istalgan dasturni yozing va ishga tushiring.', 'pythonErkin', 'pykod', 'python'], web: ['Web laboratoriyasi', 'HTML, CSS va JavaScript yozing — sahifa yonida jonli ko‘rinadi.', 'webErkin', 'kod', 'web'], logo: ['LOGO laboratoriyasi', 'Toshbaqaga buyruq bering — u chizib ko‘rsatadi.', 'logoErkin', 'logo', 'scratch-logo'] };
  function labKarta(l) { var q = LABLAR[l], ql = !QULF.ochiq; return '<a class="ish-karta lab-karta' + (ql ? ' qulfli' : '') + '" href="#/lab/' + l + '"><span class="ish-rasm" aria-hidden="true">' + ISH_RASM[q[3]] + '</span><span class="ish-matn"><strong>' + T(q[0]) + '</strong><small>' + T(q[1]) + '</small><b class="ish-tugma">' + (ql ? T('🔒 To‘liq platformada') : T('▶ Ochish')) + '</b></span></a>'; }
  /* ---------- Virtual kompyuter: butun ekranni egallaydi ---------- */
  function vkKarta() { var b = VK.VAZIFALAR.filter(function (v) { return S.amal[P.vk[v.id]]; }).length, ql = !QULF.ochiq; return '<a class="vk-karta' + (ql ? ' qulfli' : '') + '" href="#/kompyuter"><span class="vk-kr" aria-hidden="true"><img src="rasm/vk-kompyuter.webp" alt="" width="456" height="408" loading="lazy"></span><span><strong>' + T('Virtual kompyuter') + '</strong><small>' + T('Papkalar, matn, elektron jadval, Python, rasm va kalkulyator. {0} ta topshiriq o‘zi tekshiriladi.', VK.VAZIFALAR.length) + (b ? ' ' + T('Bajarildi: {0}.', b) : '') + '</small><b>' + (ql ? T('🔒 To‘liq platformada') : T('▶ Kompyuterni yoqish')) + '</b></span></a>'; }
  function vkSahifa(id, orqaga) {
    if (!QULF.ochiq) return sahifa(yolak([[T('Bosh sahifa'), '#/'], [T('Virtual kompyuter')]]) + '<header class="mavzu-bosh"><h1>' + T('Virtual kompyuter') + '</h1></header>' + QULF.blok(), T('Virtual kompyuter'));
    document.body.classList.add('vkda'); sahifa('<h1 class="vh">' + T('Virtual kompyuter') + '</h1><div id="vk"><p class="vk-yuklan">' + T('Yuklanmoqda…') + '</p></div>', T('Virtual kompyuter'));
    ofisYukla(function () { var j = document.getElementById('vk'); if (!j || !document.body.classList.contains('vkda')) return; j.innerHTML = ''; vkOch(id, orqaga); });
  }
  /* Jadval (Excel) dvigateli og‘ir — faqat virtual kompyuter ochilganda bir marta yuklanadi */
  var ofisNav = null;
  function ofisYukla(tayyor) {
    if (window.OFIS && window.OFIS.excelOyna) return tayyor();
    if (!ofisNav) { ofisNav = []; var f = ['js/ofis.js', 'js/excel-oyna.js'], n = f.length; f.forEach(function (x) { var s = document.createElement('script'); s.src = x; s.async = false; s.onload = s.onerror = function () { if (--n === 0) { var l = ofisNav; ofisNav = null; l.forEach(function (t) { t(); }); } }; document.head.appendChild(s); }); }
    ofisNav.push(tayyor);
  }
  /* Bitta virtual kompyuter topshirig‘i bir necha mavzuda bo‘lishi mumkin: natija ikkala joyda ham ko‘rinadi */
  function amalN(mk, a) { return S.amal[mk + '/' + a.id] || (a.tur === 'vk' && P.vk && P.vk[a.vazifa] ? S.amal[P.vk[a.vazifa]] : undefined); }
  var vkQosh = null;
  function vkOch(id, orqaga) {
    VK.och(document.getElementById('vk'), { profil: DB.joriy, vazifa: P.vk[id] ? id : null, natija: function (v) { return !!S.amal[P.vk[v]]; }, tugadi: function (v, n) { amalNatija(P.vk[v], n, n); if (vkQosh && vkQosh.v === v && vkQosh.k !== P.vk[v]) amalNatija(vkQosh.k, n, n); }, chiq: function () { if (document.fullscreenElement) document.exitFullscreen(); location.hash = orqaga; } });
  }
  function labSahifa(l) {
    var q = LABLAR[l], k = kursTop(q[4]), t = LAB.temp; LAB.temp = {};
    if (!QULF.ochiq) return sahifa(yolak([[T('Kurslar'), '#/kurslar'], [kNomi(k), '#/k/' + q[4]], [T(q[0])]]) + '<header class="mavzu-bosh"><h1>' + T(q[0]) + '</h1></header>' + QULF.blok(), T(q[0]));
    document.body.classList.add('keng', 'ishda');
    sahifa(yolak([[T('Kurslar'), '#/kurslar'], [kNomi(k), '#/k/' + q[4]], [T(q[0])]]) + '<header class="mavzu-bosh"><h1>' + T(q[0]) + '</h1></header>' + (t.yol ? '<p><a class="tugma ikkinchi" href="' + t.yol + '">← Darsga qaytish</a></p>' : '') + '<div id="lab"></div>', T(q[0]));
    LAB[q[2]](document.getElementById('lab'), t.kod);
  }

  /* ---------- Kurs sahifasi ---------- */
  function kursSahifa(kid, joyiga) {
    var k = kursTop(kid);
    if (!k) return topilmadi();
    var m = mazmun(kid), x = kursHisob(kid);
    var h = yolak([[T('Kurslar'), '#/kurslar']].concat(ICHKI[kid] ? [[kNomi(kursTop(ICHKI[kid])), '#/k/' + ICHKI[kid]]] : [], [[kNomi(k)]])) + '<header class="kurs-bosh">' + belgi(k) + '<div><h1>' + esc(kNomi(k)) + '</h1><p>' + esc(kTavsif(k)) + '</p></div></header>';
    if (!m || !(x.tayyor + x.yopiq)) {
      h += '<div class="tez-blok"><strong>' + T('Bu kurs tayyorlanmoqda.') + '</strong><p>' + T('Darslar tez orada qo‘shiladi. Hozircha boshqa kurslarni o‘qib turing.') + '</p><a class="tugma" href="#/kurslar">' + T('Kurslarga qaytish') + '</a></div>';
      return sahifa(h, kNomi(k));
    }
    /* Keyingi qadam: oxirgi ochilgan mavzu yoki birinchi tugallanmagan ochiq mavzu */
    var l = mavzular(kid), keyingi = null, birQulf = null, jami = x.tayyor + x.yopiq;
    var oxirgi = (S.oxirgiMavzu || '').indexOf(kid + '/') === 0 ? mavzuTop(kid, S.oxirgiMavzu.slice(kid.length + 1)) : null;
    l.forEach(function (y) { if (qulfli(kid, y.t)) { if (!birQulf) birQulf = y; } else if (!keyingi && tayyor(y.t) && !mavzuTugadi(kid, y.t) && !navbat(kid, y.t)) keyingi = y; });
    if (oxirgi && !yopiqmi(kid, oxirgi.t) && !mavzuTugadi(kid, oxirgi.t)) keyingi = oxirgi;
    /* Kompyuter savodxonligi sahifasida Excel darsi oxirgi ochilgan bo‘lsa, «Davom etish» o‘shanga olib boradi */
    var kk = kid;
    if (kid === 'kompyuter-savodxonligi' && (S.oxirgiMavzu || '').indexOf('excel/') === 0) {
      var ex = mavzuTop('excel', S.oxirgiMavzu.slice(6));
      if (ex && !yopiqmi('excel', ex.t) && !mavzuTugadi('excel', ex.t)) { keyingi = ex; kk = 'excel'; }
    }
    var ek = kid === 'kompyuter-savodxonligi' && mazmun('excel') ? kursHisob('excel') : null;
    var f = foiz(x.tugadi, jami);
    h += '<section class="kurs-qadam"><div class="kq-holat"><span>' + T('Bajarildi: <b>{0}</b> / {1} mavzu', x.tugadi, jami) + (ek ? ' · Excel: <b>' + ek.tugadi + '</b> / ' + (ek.tayyor + ek.yopiq) : '') + '</span><span class="chiziq"><i style="width:' + f + '%"></i></span></div>' +
      (keyingi ? '<a class="tugma katta" href="#/m/' + kk + '/' + keyingi.t.id + '"><span class="davom-ich"><small>' + (x.tugadi || oxirgi || kk !== kid ? T('Davom etish') : T('Shu yerdan boshlang')) + '</small>' + (kk === kid ? keyingi.raqam + '. ' : 'Excel: ') + esc(keyingi.t.nomi) + '</span> <span aria-hidden="true">→</span></a>'
        : birQulf ? '<a class="tugma katta qulf-tugma" href="#/m/' + kid + '/' + birQulf.t.id + '"><span class="davom-ich"><small>' + T('Keyingi darslar') + '</small>' + T('🔒 To‘liq platformada ochiladi') + '</span> <span aria-hidden="true">→</span></a>'
        : '<span class="kq-tayyor">✓ ' + T('Kurs tugallandi!') + '</span>') + '</section>';
    if (kid === 'maqola' && window.MAQOLA) h += MAQOLA.karta();
    h += '<h2 class="bolim-yorliq">' + T('Kurs xaritasi') + '</h2><ol class="xarita">';
    var n = 0, bn = 0, bitta = m.bolimlar.every(function (b) { return b.mavzular.length === 1; });
    var sec = m.bolimlar.map(function (b) { return { nomi: b.nomi, l: b.mavzular.map(function (t) { return { k: kid, t: t }; }) }; });
    if (kid === 'kompyuter-savodxonligi') sec = ofisBolimlar(sec);
    var ox = S.oxirgiMavzu || '';
    sec.forEach(function (b) {
      bn++;
      if (!bitta) h += '<li class="xr-bob"' + (b.id ? ' id="xr-' + b.id + '"' : '') + '><span>' + T('{0}-bob', bn) + '</span>' + esc(b.nomi) + '</li>';
      b.l.forEach(function (x) {
        var t = x.t, mk = x.k;
        n++;
        var tug = mavzuTugadi(mk, t), ql = qulfli(mk, t), nv = !ql && !!navbat(mk, t), ty = tayyor(t) && !ql && !nv, joriy = (keyingi && keyingi.t === t) || (mk !== kid && ox === mk + '/' + t.id);
        var nom = bitta ? String(b.nomi) : (x.old ? x.old + ': ' : '') + t.nomi, ost = bitta ? t.nomi : '';
        h += '<li class="xr-m' + (tug ? ' tugagan' : '') + (ql || nv ? ' qulf' : '') + (joriy ? ' joriy' : '') + (!ty && !ql && !nv ? ' tez' : '') + '"><a href="#/m/' + mk + '/' + t.id + '"><span class="xr-nuqta">' + (tug ? '✓' : ql || nv ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>' : n) + '</span><span class="xr-matn"><strong>' + esc(nom) + '</strong>' +
          '<small>' + (ost ? esc(ost) + ' · ' : '') + (ty ? T('{0} ta amaliyot', amalSoni(t)) + (QULF.ochiq ? '' : ' · <b class="bepul-yozuv">' + T('Bepul') + '</b>') : ql ? T('🔒 To‘liq platformada') : nv ? T('🔒 Oldingi mavzu testidan o‘ting') : T('Tez kunda')) + '</small></span>' +
          (joriy ? '<span class="xr-shu">' + T('Siz shu yerdasiz') + '</span>' : '<span class="mn-strelka" aria-hidden="true">›</span>') + '</a></li>';
      });
    });
    h += '</ol>';
    var turlar = ['pykod', 'webkod', 'siamal', 'kod', 'logo', 'yozish', 'vk'];
    var ish = amaliylar(kid, ['oyin']).concat(amaliylar(kid, turlar), kid === 'kompyuter-savodxonligi' ? amaliylar('excel', ['oyin'].concat(turlar)) : []);
    Object.keys(LABLAR).forEach(function (l) { if (LABLAR[l][4] === kid) ish.unshift(labKarta(l)); });
    if (kid === 'kompyuter-savodxonligi') h += vkKarta();
    if (ish.length) h += '<section class="ishlar" id="ishlar"><h2 class="bolim-yorliq">' + T('Amaliy ishlar va o‘yinlar') + '</h2><div class="ish-royxat">' + ish.map(function (z, i) { return i < 6 ? z : z.replace('class="ish-karta', 'hidden class="ish-karta'); }).join('') + '</div>' + (ish.length > 6 ? '<button type="button" class="tugma ikkinchi" id="ishYana">' + T('Hammasini ko‘rsatish ({0})', ish.length) + '</button>' : '') + '</section>';
    h += QULF.karta();
    sahifa(h, kNomi(k));
    var bor = joyiga && document.getElementById('xr-' + joyiga);
    if (bor) setTimeout(function () { bor.scrollIntoView({ block: 'start' }); }, 30);
    var yana = document.getElementById('ishYana');
    if (yana) yana.addEventListener('click', function () { Array.prototype.forEach.call(document.querySelectorAll('.ish-karta[hidden]'), function (e) { e.hidden = false; }); yana.remove(); });
  }

  /* Bepul darsdan keyin Telegram kanalga taklif. Darsni to‘smaydi; yopilsa yoki bosilsa qayta chiqmaydi.
     Obunachilarga ko‘rsatilmaydi. Manzil — data/katalog.js → kanal. */
  var KANAL_YOP = 'platforma-kanal-yop';
  function kanalHtml(kid, mid) {
    if (!P.kanal || QULF.ochiq || !QULF.demo || QULF.demo.mavzu.indexOf(kid + '/' + mid) < 0) return '';
    try { if (localStorage.getItem(KANAL_YOP)) return ''; } catch (e) {}
    return '<aside class="kanal-karta"><button type="button" class="kanal-yop" aria-label="' + T('Yopish') + '">×</button>' +
      '<strong>' + T('Telegram kanalimizga qo‘shiling') + '</strong><p>' + T('Yangiliklar va foydali maslahatlardan xabardor bo‘ling.') + '</p>' +
      '<a class="kanal-tugma" href="' + esc(P.kanal) + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.4 4.3 18.3 19c-.2 1-.9 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-.9.5l.3-4.7 8.6-7.8c.4-.3-.1-.5-.6-.2L6.6 13l-4.6-1.4c-1-.3-1-1 .2-1.5l17.9-6.9c.8-.3 1.6.2 1.3 1.1z"/></svg>' + T('Qo‘shilish') + '</a></aside>';
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('.kanal-yop, .kanal-tugma'); if (!el) return;
    try { localStorage.setItem(KANAL_YOP, '1'); } catch (err) {}
    if (el.classList.contains('kanal-yop')) { el.parentNode.remove(); return; }
    /* Telegram ichida kanal ilovaning o‘zida ochilsin */
    var tg = window.TelegramWebviewProxy, yol = /^https:\/\/t\.me(\/.+)$/.exec(P.kanal);
    if (tg && tg.postEvent && yol) { e.preventDefault(); tg.postEvent('web_app_open_tg_link', JSON.stringify({ path_full: yol[1] })); }
  });

  /* Mavzu oxiridagi yo‘l: oldingi mavzu · kurs xaritasi · keyingi mavzu */
  function mavzuOxir(kid, x) {
    var l = mavzular(kid), ix = x.raqam - 1, oldin = null, keyin = null, i;
    for (i = ix - 1; i >= 0; i--) if (tayyor(l[i].t) || l[i].t.yopiq) { oldin = l[i]; break; }
    for (i = ix + 1; i < l.length; i++) if (tayyor(l[i].t) || l[i].t.yopiq) { keyin = l[i]; break; }
    return '<nav class="mavzu-oxir" aria-label="' + T('Mavzular bo‘ylab') + '">' +
      (oldin ? '<a class="mo-t mo-oldin" href="#/m/' + kid + '/' + oldin.t.id + '"><small>← ' + T('Oldingi mavzu') + '</small><span>' + esc(oldin.t.nomi) + '</span></a>' : '<span class="mo-t mo-bosh"></span>') +
      '<a class="mo-t mo-xarita" href="#/k/' + kid + '"><small>' + T('Kurs xaritasi') + '</small><span>' + T('Barcha mavzular') + '</span></a>' +
      (keyin ? '<a class="mo-t mo-keyin" href="#/m/' + kid + '/' + keyin.t.id + '"><small>' + T('Keyingi mavzu') + ' →</small><span>' + (yopiqmi(kid, keyin.t) ? '🔒 ' : '') + esc(keyin.t.nomi) + '</span></a>' : '<span class="mo-t mo-bosh"></span>') + '</nav>';
  }
  /* ---------- Mavzu sahifasi: dars (bir vaqtda bitta g‘oya) va amaliyotlar ---------- */
  var qadamXotira = {};
  /* Mavzuning amaliy ishlari: har bir kod masalasi alohida (1-amaliyot, 2-amaliyot …) */
  function amaliymi(a) { return !!AMALIY[a.tur] || /^(sichqon|tugma|yol|xotira)$/.test(a.tur); }
  function vzTur(a, v) { return a.tur === 'pykod' ? 'py' : a.tur === 'webkod' ? 'web' : v.k; }
  function vzTest(a, v) { var k = vzTur(a, v); return k === 'py' ? (v.sinov || []).length + (v.shart || []).length : k === 'web' ? (v.testlar || []).length : k === 'prompt' ? (v.qoidalar || []).length + 1 : k === 'tartib' ? v.qadamlar.length : k === 'hisob' ? v.savollar.length : (v.xato || []).length + 1; }
  var VZNOM = { py: 'Python amaliyoti', web: 'Web amaliyot maydoni', prompt: 'So‘rov (prompt) yozish', xato: 'Xatoni topish', tartib: 'Qadamlarni tartiblash', hisob: 'Hisoblash' }, VZCHIP = { py: 'Python', web: 'HTML · CSS · JS', prompt: 'Prompt', xato: 'Xatoni top', tartib: 'Tartib', hisob: 'Hisob' };
  function amalItemlar(kid, t) {
    var r = [];
    (t.amaliyotlar || []).forEach(function (a) {
      if (!amaliymi(a)) return;
      if (/^(pykod|webkod|siamal)$/.test(a.tur) && a.vazifalar) a.vazifalar.forEach(function (v, i) { r.push({ a: a, i: i, v: v, kod: true }); });
      else r.push({ a: a });
    });
    return r;
  }
  function vzOtdi(kid, t, a, i) {
    var k = kid + '/' + t.id + '/' + a.id, n = S.amal[k];
    return !!S.amal[k + '#' + i] || !!(n && n.eng >= a.vazifalar.length && n.jami === a.vazifalar.length);
  }
  /* kod masalasi oldingisi 100% bajarilmaguncha qulf */
  function vzQulf(kid, t, l, j) {
    for (var k = j - 1; k >= 0; k--) if (l[k].kod) return !vzOtdi(kid, t, l[k].a, l[k].i) ? k + 1 : 0;
    return 0;
  }
  function soddaMatn(h) { var d = document.createElement('div'); d.innerHTML = h; return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function ishKartaHtml(kid, t, l, j) {
    var z = l[j], a = z.a, ql = amalQulf(kid, t, a), href, nom, tav, past, tile, rang;
    if (z.kod) {
      var v = z.v, tsoni = vzTest(a, v), otdi = vzOtdi(kid, t, a, z.i), kq = !ql && vzQulf(kid, t, l, j);
      href = '#/a/' + kid + '/' + t.id + '/' + a.id + '/' + z.i; nom = v.nomi || (a.nomi + ' ' + (z.i + 1)); tav = soddaMatn(v.s); if (tav.length > 96) tav = tav.slice(0, 94).replace(/\s+\S*$/, '') + '…';
      tile = '<span class="amal-tile ide-tile" aria-hidden="true">' + IDE.belgi[vzTur(a, v)] + '</span>'; rang = { py: 'kok', web: 'qizil', prompt: 'binafsha', xato: 'sariq', tartib: 'yashil', hisob: 'kok' }[vzTur(a, v)];
      past = '<span class="amal-natija' + (otdi ? '' : ' yangi') + '">' + (otdi ? '✓ ' + T('Bajarildi') : '☰ ' + T('{0} ta test', tsoni)) + '</span><span class="amal-och">' + (ql || kq ? '🔒' : T('Ochish')) + '</span>';
      return '<a class="amal-karta ish-k' + (kq ? ' kqulf' : '') + (otdi ? ' otgan' : '') + '" data-tur="' + rang + '" href="' + href + '" data-ish="' + j + '">' + tile + '<span class="amal-ich"><span class="amal-tepa"><strong>' + esc(nom) + '</strong><span class="amal-nishon">' + T('{0}-amaliyot', j + 1) + '</span></span><span class="amal-tur">' + esc(tav) + '</span><span class="amal-past">' + past + '</span></span></a>';
    }
    var n = amalN(kid + '/' + t.id, a), sn = amalHajm(a);
    return '<a class="amal-karta ish-k" data-tur="' + esc(turRang(a.tur)) + '" href="#/a/' + kid + '/' + t.id + '/' + a.id + '"><span class="amal-tile" aria-hidden="true">' + turBelgi(a.tur) + '</span><span class="amal-ich"><span class="amal-tepa"><strong>' + esc(a.nomi) + '</strong><span class="amal-nishon">' + T('{0}-amaliyot', j + 1) + '</span></span><span class="amal-tur">' + esc(a.izoh || turNomi(a.tur)) + '</span>' +
      '<span class="amal-past">' + (n ? '<span class="amal-natija">' + yulduzHtml(yulduz(n.eng, n.jami)) + ' ' + n.eng + ' / ' + n.jami + '</span>' : '<span class="amal-natija yangi">' + (sn > 1 ? T('{0} ta vazifa', sn) : T(AMALIY[a.tur] || 'Boshlash')) + '</span>') + '<span class="amal-och">' + (ql ? '🔒' : T('Ochish')) + '</span></span></span></a>';
  }
  /* «Boshlash» oynasi: masala haqida qisqacha, qiyinligi va testlar soni */
  function ishModal(kid, t, l, j) {
    var z = l[j], a = z.a, v = z.v, vt = vzTur(a, v), tsoni = vzTest(a, v), kq = vzQulf(kid, t, l, j), keyin = false;
    for (var k = j + 1; k < l.length; k++) if (l[k].kod) { keyin = true; break; }
    var nom = v.nomi || (a.nomi + ' ' + (z.i + 1)), href = '#/a/' + kid + '/' + t.id + '/' + a.id + '/' + z.i;
    var m = document.createElement('div'); m.className = 'ish-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="im-oyna"><div class="im-bosh"><div><b>' + T('{0}-amaliyot', j + 1) + ' · ' + esc(nom) + '</b><small>' + T(VZNOM[vt]) + ' · ' + T('{0} ta test', tsoni) + '</small></div><button type="button" class="im-yop" aria-label="' + T('Yopish') + '">×</button></div>' +
      '<div class="im-ich"><span class="im-belgi">' + IDE.belgi[vt] + '</span><h2>' + esc(nom) + '</h2><div class="im-matn">' + v.s + '</div>' +
      '<div class="im-chip"><span class="im-tur ' + vt + '">' + VZCHIP[vt] + '</span>' + IDE.daraja(v.daraja) + '<span class="im-c">☰ ' + T('{0} ta test', tsoni) + '</span><span class="im-c">' + T('{0}-amaliyot', j + 1) + '</span></div>' +
      (kq ? '<p class="im-ogoh">🔒 ' + T('Avval {0}-amaliyotni 100% bajaring.', kq) + '</p>' : keyin ? '<p class="im-ogoh">' + T('Keyingisini ochish uchun kamida 100% oling') + '</p>' : '') +
      (kq ? '<a class="tugma ikkinchi im-t" href="#/a/' + kid + '/' + t.id + '/' + l[kq - 1].a.id + '/' + l[kq - 1].i + '">' + T('{0}-amaliyotga o‘tish', kq) + '</a>' : '<a class="tugma im-t" href="' + href + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>' + T('Boshlash') + '</a>') + '</div></div>';
    function yop() { m.remove(); document.removeEventListener('keydown', esc2); window.removeEventListener('hashchange', yop); }
    function esc2(e) { if (e.key === 'Escape') yop(); }
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.im-yop')) yop(); });
    document.addEventListener('keydown', esc2); window.addEventListener('hashchange', yop);
    document.body.appendChild(m); var b = m.querySelector('.im-t'); if (b) b.focus();
  }
  /* ---------- Mavzu sahifasi: Nazariya · Test · Amaliyot ---------- */
  var qadamXotira = {};
  function mavzuSahifa(kid, mid, tabQ) {
    var k = kursTop(kid), x = mavzuTop(kid, mid);
    if (!k || !x) return topilmadi();
    document.body.classList.add('oqishda');
    var t = x.t, kalit = kid + '/' + mid;
    if (S !== BOSH && (tayyor(t) || t.yopiq) && S.oxirgiMavzu !== kalit && (qulfli(kid, t) || !navbat(kid, t))) { S.oxirgiMavzu = kalit; saqla(); }
    var h = yolak([[T('Kurslar'), '#/kurslar'], [kNomi(k), '#/k/' + kid], [T('{0}-mavzu', x.raqam)]]);
    h += '<header class="mavzu-bosh"><span class="bolim-nomi">' + esc(x.bolim.nomi) + '</span><h1>' + x.raqam + '. ' + esc(t.nomi) + '</h1>' + (t.qisqa ? '<p>' + esc(t.qisqa) + '</p>' : '') + '</header>';
    var ishl = (t.amaliyotlar || []).filter(function (a) { return AMALIY[a.tur]; });
    var ql = qulfli(kid, t), bepulIsh = ishl.filter(function (a) { return !amalQulf(kid, t, a); });
    if (ql && bepulIsh.length) h += '<section class="ishlar" aria-label="' + T('Bepul amaliy ish') + '"><h2 class="bolim-yorliq">' + T('Bepul sinab ko‘ring') + '</h2><div class="ish-royxat">' + bepulIsh.map(function (a) { return amaliyKarta(kid, t, a); }).join('') + '</div></section>';
    if (ql) return sahifa(h + QULF.blok() + mavzuOxir(kid, x), t.nomi);
    if (!tayyor(t)) {
      h += '<div class="tez-blok"><strong>' + T('Bu mavzu tez orada qo‘shiladi.') + '</strong><a class="tugma" href="#/k/' + kid + '">' + T('Mavzular ro‘yxatiga qaytish') + '</a></div>';
      return sahifa(h, t.nomi);
    }
    var nvb = navbat(kid, t);
    if (nvb) return sahifa(h + navbatBlok(kid, nvb) + mavzuOxir(kid, x), t.nomi);
    var video = videoHtml(kid, t);
    if (video) h += '<section class="mv-video" aria-label="' + T('Video dars') + '">' + video + '<button type="button" class="tugma" id="videoTest">' + T('Testga o‘tish →') + '</button></section>';
    var amalL = t.amaliyotlar || [], testL = amalL.filter(function (a) { return !amaliymi(a); }), itemL = amalItemlar(kid, t);
    var testSon = testL.reduce(function (s2, a) { return s2 + (amalHajm(a) || 1); }, 0);
    var tab = /^(test|amaliyot)$/.test(tabQ || '') ? tabQ : 'nazariya';
    function tb(id, nom, son) { return '<button type="button" role="tab" class="mv-tab' + (tab === id ? ' faol' : '') + '" data-tab="' + id + '" aria-selected="' + (tab === id) + '"><span>' + nom + '</span>' + (son ? '<b>' + son + '</b>' : '') + '</button>'; }
    var vmF = window.SI_MASHQ && kid === 'suniy-intellekt' && SI_MASHQ[t.id];
    if (vmF) h += '<section class="si-vm" id="siVm" aria-label="Virtual mashq"></section>';
    h += '<div class="mv-tablar" role="tablist" aria-label="' + T('Mavzu bo‘limlari') + '">' + tb('nazariya', T('Nazariya'), 0) + tb('test', T('Test'), testSon) + tb('amaliyot', T('Amaliyot'), itemL.length) + '</div>';
    /* Nazariya */
    h += '<section class="mv-panel" data-panel="nazariya"' + (tab === 'nazariya' ? '' : ' hidden') + '>';
    if (t.nazariya) {
      h += '<div class="nz-rejim" role="group" aria-label="' + T('Ko‘rinish') + '"><button type="button" class="faol" data-rejim="toliq">' + T('To‘liq nazariya') + '</button><button type="button" data-rejim="qadam">' + T('Qadam-baqadam') + '</button></div>';
      var bq = t.buyruqlar || [];
      h += '<article class="nz-maqola" id="nzMaqola"><nav class="nz-mundarija" aria-label="' + T('Mundarija') + '"><b>' + T('Mundarija') + '</b><ol>' + (bq.length ? '<li><a href="#nzb" data-nz="b">' + T('Bu mavzudagi buyruqlar ({0})', bq.length) + '</a></li>' : '') + t.nazariya.map(function (b, i) { return '<li><a href="#nz' + i + '" data-nz="' + i + '">' + esc(b.s) + '</a></li>'; }).join('') + '</ol></nav>' +
        (bq.length ? '<section class="nz-bolim nz-buyruqlar" id="nzb"><h2><span>⌘</span>' + T('Bu mavzudagi buyruqlar') + '</h2><p class="nz-bq-iz">' + T('Har bir buyruq: nima, nima qiladi, qanday yoziladi, misol va natijasi.') + '</p><div class="nz-bq-r">' + bq.map(function (c) {
          return '<div class="nz-bq"><code class="nz-bq-nom">' + esc(c.nom) + '</code><p><b>' + T('Nima:') + '</b> ' + esc(c.nima) + '</p><p><b>' + T('Nima qiladi:') + '</b> ' + esc(c.qiladi) + '</p>' + (c.yoz ? '<small>' + T('Yozilishi') + '</small><pre class="kod nz-bq-yoz">' + esc(c.yoz) + '</pre>' : '') + (c.misol ? '<small>' + T('Misol') + '</small><pre class="kod">' + esc(c.misol) + '</pre>' : '') + (c.natija ? '<small>' + T('Natija') + '</small><pre class="kod nz-bq-nat">' + esc(c.natija) + '</pre>' : '') + (c.xato ? '<p class="nz-bq-xato"><b>' + T('Diqqat:') + '</b> ' + esc(c.xato) + '</p>' : '') + '</div>';
        }).join('') + '</div></section>' : '') +
        t.nazariya.map(function (b, i) { return '<section class="nz-bolim' + (b.s === 'Esda tuting' ? ' nz-yakun' : '') + '" id="nz' + i + '"><h2><span>' + (i + 1) + '</span>' + esc(b.s) + '</h2><div class="nz-m">' + videosiz(b.m) + '</div></section>'; }).join('') +
        '<div class="nz-oxir"><p>' + (S.dars[kalit] ? T('Nazariya o‘qilgan ✓') : T('Nazariyani o‘qib bo‘ldingizmi? Endi bilimingizni tekshiring.')) + '</p><button type="button" class="tugma" id="nzOqidim">' + T('Testga o‘tish →') + '</button></div></article>';
    }
    h += '<section class="dars" aria-label="' + T('Dars') + '" id="darsQadam"' + (t.nazariya ? ' hidden' : '') + '><div class="qadam-bosh"><span id="qadamSon"></span><div class="nuqtalar" id="nuqtalar"></div><button class="havola-tugma" id="hammasi" type="button">' + T('Hammasini bir sahifada') + '</button></div><div id="qadam"></div>' +
      '<div class="qadam-tugmalar"><button class="tugma ikkinchi" id="oldingi" type="button">' + T('← Oldingi') + '</button><button class="tugma" id="keyingi" type="button">' + T('Keyingi →') + '</button></div></section>';
    h += '</section>';
    /* Test */
    h += '<section class="mv-panel amaliyotlar ochildi" id="amaliyotlar" data-panel="test"' + (tab === 'test' ? '' : ' hidden') + '><p class="amal-izoh">' + T('Savollarga javob bering — javob darhol tekshiriladi.') + '</p><div class="amal-royxat">';
    testL.forEach(function (a, ai) {
      var n = amalN(kalit, a), sn = amalHajm(a);
      h += '<a class="amal-karta" data-tur="' + esc(turRang(a.tur)) + '" href="#/a/' + kid + '/' + mid + '/' + a.id + '"><span class="amal-tile" aria-hidden="true">' + turBelgi(a.tur) + '</span><span class="amal-ich"><span class="amal-tepa"><strong>' + esc(a.nomi) + '</strong><span class="amal-nishon">' + T('{0}-test', ai + 1) + '</span></span><span class="amal-tur">' + turNomi(a.tur) + '</span>' +
        '<span class="amal-past">' + (n ? '<span class="amal-natija">' + yulduzHtml(yulduz(n.eng, n.jami)) + ' ' + n.eng + ' / ' + n.jami + '</span>' : '<span class="amal-natija yangi">' + (sn ? '☰ ' + T('{0} ta savol', sn) : T('Hali bajarilmagan')) + '</span>') + '<span class="amal-och">' + T('Ochish') + '</span></span>' + (a === asosiyTest(t) ? '<span class="navbat-nishon' + (otdi(kid, t) ? ' otdi' : '') + '">' + (otdi(kid, t) ? '✓ ' + T('Keyingi mavzu ochiq') : '🔑 ' + T('Keyingi mavzuni ochadi: kamida 80%')) + '</span>' : '') + '</span></a>';
    });
    if (!testL.length) h += '<p class="bosh-izoh">' + T('Bu mavzuda test yo‘q.') + '</p>';
    h += '</div></section>';
    /* Amaliyot */
    h += '<section class="mv-panel" data-panel="amaliyot"' + (tab === 'amaliyot' ? '' : ' hidden') + '><p class="amal-izoh">' + T('O‘zingiz bajarasiz, natija avtomatik tekshiriladi. Keyingisi oldingisini 100% bajargach ochiladi.') + '</p><div class="amal-royxat">' + itemL.map(function (z, j) { return ishKartaHtml(kid, t, itemL, j); }).join('') + '</div>' + (itemL.length ? '' : '<p class="bosh-izoh">' + T('Bu mavzuda amaliy ish yo‘q — Test bo‘limidagi mashqlarni bajaring.') + '</p>') + '</section>';
    if (testL.some(function (a) { return !!amalN(kalit, a); })) h += kanalHtml(kid, mid);
    h += mavzuOxir(kid, x);
    sahifa(h, t.nomi);
    if (vmF) vmF(document.getElementById('siVm'));
    function tanla(id, sur) {
      tab = id;
      Array.prototype.forEach.call(ilova.querySelectorAll('.mv-tab'), function (b) { var f = b.getAttribute('data-tab') === id; b.classList.toggle('faol', f); b.setAttribute('aria-selected', f); });
      Array.prototype.forEach.call(ilova.querySelectorAll('.mv-panel'), function (p) { p.hidden = p.getAttribute('data-panel') !== id; });
      try { history.replaceState(history.state, '', '#/m/' + kid + '/' + mid + (id === 'nazariya' ? '' : '/' + id)); } catch (e) {}
      if (sur !== false) { var tl = ilova.querySelector('.mv-tablar'); if (tl && tl.getBoundingClientRect().top < 0) tl.scrollIntoView({ block: 'start' }); }
    }
    Array.prototype.forEach.call(ilova.querySelectorAll('.mv-tab'), function (b) { b.addEventListener('click', function () { tanla(b.getAttribute('data-tab')); }); });
    var tep = document.querySelector('.tepa'); if (tep) document.documentElement.style.setProperty('--tepa-h', tep.offsetHeight + 'px');
    ilova.querySelector('[data-panel="amaliyot"]').addEventListener('click', function (e) {
      var a = e.target.closest('a[data-ish]'); if (!a || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); ishModal(kid, t, itemL, +a.getAttribute('data-ish'));
    });
    if (t.nazariya) {
      var mq = document.getElementById('nzMaqola'), dq = document.getElementById('darsQadam');
      Array.prototype.forEach.call(ilova.querySelectorAll('[data-rejim]'), function (b) { b.addEventListener('click', function () { var q2 = b.getAttribute('data-rejim') === 'qadam'; mq.hidden = q2; dq.hidden = !q2; Array.prototype.forEach.call(ilova.querySelectorAll('[data-rejim]'), function (x2) { x2.classList.toggle('faol', x2 === b); }); }); });
      mq.querySelector('.nz-mundarija').addEventListener('click', function (e) { var a = e.target.closest('[data-nz]'); if (!a) return; e.preventDefault(); var z = document.getElementById('nz' + a.getAttribute('data-nz')); if (z) z.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      document.getElementById('nzOqidim').addEventListener('click', function () { if (!S.dars[kalit]) { S.dars[kalit] = true; xpQosh(20); saqla(); } tanla('test'); });
    }
    LAB.darsUla(ilova.querySelector('[data-panel="nazariya"]'), kid, '#/m/' + kid + '/' + mid);

    var vt = document.getElementById('videoTest');
    /* Videodan keyin — to‘g‘ridan-to‘g‘ri keyingi mavzuni ochadigan testga */
    if (vt) vt.addEventListener('click', function () {
      var am = asosiyTest(t);
      if (am) { location.hash = '#/a/' + kid + '/' + mid + '/' + am.id; return; }
      tanla('amaliyot'); ilova.querySelector('.mv-tablar').scrollIntoView({ block: 'start' });
    });

    var d = t.dars, i0 = qadamXotira[kalit] || 0, joriy = Math.min(i0, d.length - 1), hammasi = false;
    var qEl = document.getElementById('qadam'), son = document.getElementById('qadamSon'), nq = document.getElementById('nuqtalar');
    var old = document.getElementById('oldingi'), kei = document.getElementById('keyingi'), ham = document.getElementById('hammasi');
    var javoblandi = {};
    var tart = d.map(function (q) { return q.t ? aralash(q.t.v.map(function (_, i) { return i; })) : null; });
    function tekshirHtml(q, j) {
      if (!q.t) return '';
      var bor = S.tekshir[kalit + '#' + j];
      return '<div class="tekshir" data-q="' + j + '"><b class="tk-sarlavha">' + T('Tekshirib ko‘ring') + '</b><p class="tk-savol">' + q.t.s + '</p><div class="variantlar' + (q.t.v.length === 2 ? ' ikki' : '') + '">' +
        tart[j].map(function (i, k) { return '<button type="button" class="variant kichik" data-i="' + i + '"><span class="harf">' + 'ABCD'[k] + '</span><span>' + q.t.v[i] + '</span></button>'; }).join('') +
        '</div><div class="tk-izoh" aria-live="polite">' + (bor !== undefined && javoblandi[j] === undefined ? '<span class="eslatma">' + T('Bu savolga avval javob bergansiz.') + '</span>' : '') + '</div></div>';
    }
    function qadamHtml(q, j) {
      return '<article class="qadam-karta"><h2>' + esc(q.s) + '</h2><div class="qm">' + videosiz(q.m) + '</div>' + (q.r ? '<figure class="rasm">' + q.r + '</figure>' : '') + (q.q ? '<aside class="qoida"><b>' + T('Qoida') + '</b><div>' + q.q + '</div></aside>' : '') + tekshirHtml(q, j) + '</article>';
    }
    function tekshirUla() {
      LAB.darsUla(qEl, kid, '#/m/' + kid + '/' + mid);
      Array.prototype.forEach.call(qEl.querySelectorAll('.tekshir'), function (box) {
        var j = +box.getAttribute('data-q'), q = d[j].t, tug = box.querySelectorAll('.variant');
        if (javoblandi[j] !== undefined && javoblandi[j] !== -1) belgila(box, tug, q, javoblandi[j]);
        Array.prototype.forEach.call(tug, function (b) {
          b.addEventListener('click', function () {
            var tan = +b.getAttribute('data-i'), k = kalit + '#' + j;
            if (tan !== q.j) {
              b.classList.add('xato'); b.disabled = true; javoblandi[j] = -1;
              box.querySelector('.tk-izoh').innerHTML = '<div class="izoh yoq"><b>' + T('Unday emas.') + '</b> ' + T('Yana bir bor o‘ylab ko‘ring.') + '</div>';
              if (S.tekshir[k] === undefined) { S.tekshir[k] = false; saqla(); }
              return;
            }
            javoblandi[j] = q.j;
            if (S.tekshir[k] === undefined) { S.tekshir[k] = true; xpQosh(5); saqla(); }
            belgila(box, tug, q, javoblandi[j]);
            yangilaTugma();
          });
        });
      });
    }
    function belgila(box, tug, q, tan) {
      Array.prototype.forEach.call(tug, function (bb) { bb.disabled = true; if (+bb.getAttribute('data-i') === q.j) bb.classList.add('togri'); });
      void tan;
      box.querySelector('.tk-izoh').innerHTML = '<div class="izoh ok"><b>' + T('To‘g‘ri!') + '</b> ' + (q.i || '') + '</div>';
    }
    function ochiq() { return !d[joriy].t || javoblandi[joriy] !== undefined && javoblandi[joriy] !== -1; }
    function yangilaTugma() {
      if (hammasi) return;
      kei.disabled = !ochiq();
      kei.title = kei.disabled ? T('Avval savolga javob bering') : '';
    }
    function chiz() {
      qadamXotira[kalit] = joriy;
      if (hammasi) {
        qEl.innerHTML = d.map(qadamHtml).join('');
        son.textContent = T('{0} ta qadam', d.length); nq.innerHTML = '';
        old.hidden = true; kei.disabled = false; kei.textContent = T('Amaliyotga o‘tish →');
        tekshirUla(); return;
      }
      qEl.innerHTML = qadamHtml(d[joriy], joriy);
      son.textContent = (joriy + 1) + ' / ' + d.length;
      nq.innerHTML = d.map(function (_, j) { return '<i class="' + (j === joriy ? 'faol' : j < joriy ? 'otgan' : '') + '"></i>'; }).join('');
      old.hidden = joriy === 0;
      kei.textContent = joriy < d.length - 1 ? T('Keyingi →') : T('Amaliyotga o‘tish →');
      tekshirUla(); yangilaTugma();
    }
    old.addEventListener('click', function () { if (joriy > 0) { joriy--; chiz(); qEl.scrollIntoView({ block: 'nearest' }); } });
    kei.addEventListener('click', function () {
      if (!hammasi && !ochiq()) return;
      if (!hammasi && joriy < d.length - 1) { joriy++; chiz(); qEl.scrollIntoView({ block: 'nearest' }); return; }
      if (!S.dars[kalit]) { S.dars[kalit] = true; xpQosh(20); saqla(); }
      chiz();
      tanla('test');
    });
    ham.addEventListener('click', function () { hammasi = !hammasi; ham.textContent = hammasi ? T('Bittadan ko‘rsatish') : T('Hammasini bir sahifada'); chiz(); });
    chiz();
  }
  function turNomi(t) { return T({ test: 'Test', tf: 'To‘g‘ri yoki noto‘g‘ri', moslash: 'Moslashtirish', oyin: 'O‘yin', logo: 'Amaliy: LOGO', scratch: 'Amaliy: Scratch sahnasi', javob: 'Javobni yozing', kod: 'Amaliy: kod yozish', pykod: 'Amaliy: Python dasturi', webkod: 'Web amaliyot maydoni', siamal: 'Amaliy ish', yozish: 'Amaliy: tez yozish', rasm: 'Rasmli savollar', saralash: 'Saralash', tartib: 'Tartiblash', sichqon: 'Sichqoncha mashqi', tugma: 'Klaviatura mashqi', yol: 'Robot yo‘li', xotira: 'Xotira o‘yini', vk: 'Virtual kompyuter' }[t] || 'Amaliyot'); }

  /* Amaliyot kartasi: rangli plitka va belgi (tur bo‘yicha) */
  function turRang(t) { return { test: 'kok', tf: 'sariq', moslash: 'binafsha', oyin: 'yashil', saralash: 'yashil', rasm: 'pushti', tartib: 'binafsha', javob: 'kok', logo: 'sariq', scratch: 'sariq', kod: 'qizil', pykod: 'kok', webkod: 'qizil', siamal: 'binafsha', yozish: 'kulrang', vk: 'yashil', sichqon: 'pushti', tugma: 'kulrang', yol: 'sariq', xotira: 'binafsha' }[t] || 'kok'; }
  function turBelgi(t) {
    var d = { test: '<path d="M9 11l2 2 4-4"/><rect x="4" y="4" width="16" height="16" rx="4"/>', tf: '<path d="M5 12l3 3 5-6"/><path d="M15 9l5 5M20 9l-5 5"/>', moslash: '<circle cx="6" cy="7" r="2"/><circle cx="6" cy="17" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="18" cy="17" r="2"/><path d="M8 7l8 10M8 17l8-10"/>',
      oyin: '<rect x="3" y="7" width="18" height="11" rx="5"/><path d="M8 10v5M5.5 12.5h5M15.5 11.5h.01M17.5 13.5h.01"/>', saralash: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
      rasm: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>', tartib: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>', javob: '<path d="M4 20h4l10-10-4-4L4 16v4zM13 7l4 4"/>',
      logo: '<path d="M12 3l8 15H4z"/>', scratch: '<rect x="3" y="4" width="12" height="5" rx="2.5"/><rect x="3" y="11" width="10" height="4" rx="1"/><rect x="6" y="17" width="9" height="3" rx="1"/><path d="M18 8v12"/>', kod: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>', pykod: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4"/>', webkod: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>', yozish: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
      vk: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>', sichqon: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/>', tugma: '<rect x="4" y="6" width="16" height="12" rx="3"/><path d="M8 12h8"/>', yol: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h5a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h5"/>',
      xotira: '<rect x="3" y="4" width="8" height="11" rx="2"/><rect x="13" y="9" width="8" height="11" rx="2"/>' };
    return '<svg viewBox="0 0 24 24">' + (d[t] || d.test) + '</svg>';
  }
  function amalHajm(a) { var l = a.savollar || a.juftlar || a.narsalar || a.vazifalar || a.matnlar; return a.soni ? Math.min(a.soni, l.length) : l ? l.length : 0; }

  /* ---------- Amaliyot sahifasi ---------- */
  function amaliyotSahifa(kid, mid, aid, ix) {
    var k = kursTop(kid), x = mavzuTop(kid, mid);
    if (!k || !x || !(tayyor(x.t) || x.t.yopiq)) return topilmadi();
    document.body.classList.add('oqishda');
    var a = null; (x.t.amaliyotlar || []).forEach(function (y) { if (y.id === aid) a = y; });
    if (!a && !QULF.ochiq) return sahifa(yolak([[T('Kurslar'), '#/kurslar'], [kNomi(k), '#/k/' + kid], [x.t.nomi]]) + '<h1>' + esc(x.t.nomi) + '</h1>' + QULF.blok(), x.t.nomi);
    if (!a) return topilmadi();
    var kalit = kid + '/' + mid + '/' + aid;
    if (amalQulf(kid, x.t, a)) return sahifa(yolak([[T('Kurslar'), '#/kurslar'], [kNomi(k), '#/k/' + kid], [x.t.nomi, '#/m/' + kid + '/' + mid], [a.nomi]]) + '<header class="mavzu-bosh"><span class="bolim-nomi">' + turNomi(a.tur) + '</span><h1>' + esc(a.nomi) + '</h1></header>' + QULF.blok(), a.nomi);
    var nvb = a.tur !== 'oyin' && navbat(kid, x.t);
    if (nvb) return sahifa(yolak([[T('Kurslar'), '#/kurslar'], [kNomi(k), '#/k/' + kid], [x.t.nomi]]) + '<h1>' + esc(a.nomi) + '</h1>' + navbatBlok(kid, nvb), a.nomi);
    if (a.tur === 'vk') { vkQosh = { v: a.vazifa, k: kid + '/' + mid + '/' + a.id }; return vkSahifa(a.vazifa, '#/m/' + kid + '/' + mid); }
    if (/^(pykod|webkod|siamal)$/.test(a.tur)) {
      var l = amalItemlar(kid, x.t), j = -1;
      l.forEach(function (z, n) { if (z.a === a && (ix === undefined ? (j < 0 && !vzOtdi(kid, x.t, a, z.i)) : String(z.i) === String(ix))) j = n; });
      if (ix === undefined) { location.replace('#/m/' + kid + '/' + mid + '/amaliyot'); return; }
      if (j < 0) return topilmadi();
      var z0 = l[j], kq = vzQulf(kid, x.t, l, j), orq = '#/m/' + kid + '/' + mid + '/amaliyot', kj = null;
      if (kq) return sahifa(yolak([[T('Kurslar'), '#/kurslar'], [kNomi(k), '#/k/' + kid], [x.t.nomi, orq], [z0.v.nomi || a.nomi]]) + '<div class="tez-blok"><strong>🔒 ' + T('Avval {0}-amaliyotni 100% bajaring.', kq) + '</strong><a class="tugma" href="#/a/' + kid + '/' + mid + '/' + l[kq - 1].a.id + '/' + l[kq - 1].i + '">' + T('{0}-amaliyotga o‘tish', kq) + '</a></div>', a.nomi);
      for (var n2 = j + 1; n2 < l.length; n2++) if (l[n2].kod) { kj = '#/a/' + kid + '/' + mid + '/' + l[n2].a.id + '/' + l[n2].i; break; }
      document.body.classList.add('keng', 'ishda', 'ideda');
      sahifa('<h1 class="vh">' + esc(z0.v.nomi || a.nomi) + '</h1><div id="amal"></div>', z0.v.nomi || a.nomi);
      IDE.ochish(document.getElementById('amal'), { tur: vzTur(a, z0.v), v: z0.v, nomi: z0.v.nomi || (a.nomi + ' ' + (z0.i + 1)), raqam: j + 1, kalit: kalit + '#' + z0.i, orqaga: orq, keyingi: kj, otdi: function () {
        if (!S.amal[kalit + '#' + z0.i]) S.amal[kalit + '#' + z0.i] = { ball: 1, jami: 1, eng: 1, engJami: 1, sana: new Date().toISOString().slice(0, 10), marta: 1 };
        var b = 0; a.vazifalar.forEach(function (_, q) { if (S.amal[kalit + '#' + q]) b++; });
        amalNatija(kalit, b, a.vazifalar.length);
      } });
      return;
    }
    var h = yolak([[T('Kurslar'), '#/kurslar'], [kNomi(k), '#/k/' + kid], [x.t.nomi, '#/m/' + kid + '/' + mid], [a.nomi]]);
    h += '<header class="mavzu-bosh"><span class="bolim-nomi">' + turNomi(a.tur) + '</span><h1>' + esc(a.nomi) + '</h1>' + (a.izoh ? '<p>' + esc(a.izoh) + '</p>' : '') + '</header><div id="amal"></div>';
    sahifa(h, a.nomi);
    var joy = document.getElementById('amal');
    if (/^(kod|pykod|logo|scratch)$/.test(a.tur)) document.body.classList.add('keng', 'ishda');
    var orqaga = '#/m/' + kid + '/' + mid;
    if (a.tur === 'test' || a.tur === 'tf' || a.tur === 'rasm' || a.tur === 'saralash') testIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'moslash') moslashIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'oyin') oyinIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'logo') logoIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'javob') javobIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'kod') kodIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'pykod') vazifalar(joy, a, kalit, orqaga, a.vazifalar, function (el, v, ok) { LAB.python(el, v, ok, kalit + '#' + a.vazifalar.indexOf(v)); });
    else if (a.tur === 'yozish') yozishIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'scratch') vazifalar(joy, a, kalit, orqaga, a.vazifalar, function (el, v, ok) { window.SCRATCH.ishla(el, v, ok, kalit + '#' + a.vazifalar.indexOf(v)); });
    else if (OYINLAR[a.tur]) vazifalar(joy, a, kalit, orqaga, a.vazifalar, OYINLAR[a.tur]);
  }

  function natijaOyna(joy, ball, jami, kalit, orqaga, qaytaFn, qoshimcha) {
    var f = foiz(ball, jami), jumla = f >= 80 ? 'ajoyib' : 'yana';
    var gap = window.PROPI && TIL.kod === 'uz' ? PROPI.matn(jumla) : T(f === 100 ? 'Ajoyib! Hammasi to‘g‘ri.' : f >= 80 ? 'Juda yaxshi natija!' : f >= 50 ? 'Yaxshi. Darsni yana bir ko‘zdan kechirib, qayta urinib ko‘ring.' : 'Darsni qaytadan o‘qib, yana urinib ko‘ring. Albatta chiqadi!');
    joy.innerHTML = '<div class="natija">' + (window.PROPI ? '<div class="propi-qator natija-propi">' + PROPI.svg(f >= 80 ? 'xursand' : 'dalda') + '<div class="propi-gap"><p>' + gap + '</p></div>' + PROPI.tugma() + '</div>' : '') + '<div class="doira" style="--f:' + f + '"><span>' + ball + '/' + jami + '</span></div>' + yulduzHtml(yulduz(ball, jami)) + (window.PROPI ? '' : '<h2>' + gap + '</h2>') + '<p>' + T('Eng yaxshi natija: {0} / {1}', S.amal[kalit].eng, jami) + '</p>' + navbatXabar(kalit) + (qoshimcha || '') +
      '<div class="qadam-tugmalar"><button class="tugma ikkinchi" id="qayta" type="button">' + T('Qayta urinish') + '</button><a class="tugma" href="' + orqaga + '">' + T('Mavzuga qaytish') + '</a></div></div>' + kanalHtml(kalit.split('/')[0], kalit.split('/')[1]);
    document.getElementById('qayta').addEventListener('click', qaytaFn);
    if (window.PROPI) PROPI.gapir(jumla, joy.querySelector('.natija-propi'));
  }

  function testIshla(joy, a, kalit, orqaga) {
    var sav = a.tur === 'saralash' ? a.narsalar.map(function (q) { return { s: (a.savol ? '<small class="sr-savol">' + a.savol + '</small>' : '') + q[0], v: a.guruhlar, j: q[1], i: q[2] }; }) : a.savollar.map(function (q) {
      if (a.tur === 'tf') return { s: q.s, v: [T('To‘g‘ri'), T('Noto‘g‘ri')], j: q.j ? 0 : 1, i: q.i };
      var tartib = aralash(q.v.map(function (_, i) { return i; }));
      return { s: q.s, v: tartib.map(function (i) { return q.v[i]; }), j: tartib.indexOf(q.j), i: q.i, kod: q.kod };
    });
    if (a.aralash !== false) sav = aralash(sav);
    if (a.soni) sav = sav.slice(0, a.soni); /* imtihon: bankdan tasodifiy tanlov */
    var n = 0, togri = 0, xatolar = [];
    function savol() {
      var q = sav[n];
      joy.innerHTML = '<div class="test"><div class="test-bosh"><span>' + T('{0}-savol / {1}', n + 1, sav.length) + '</span><span class="chiziq"><i style="width:' + foiz(n, sav.length) + '%"></i></span>' + (a.imtihon ? '' : '<span>✓ ' + togri + '</span>') + '</div>' +
        '<h2 class="savol">' + q.s + '</h2>' + (q.kod ? '<pre class="kod">' + esc(q.kod) + '</pre>' : '') + '<div class="variantlar' + (a.tur === 'tf' ? ' ikki' : a.tur === 'rasm' ? ' rasmli' : a.tur === 'saralash' ? ' guruhli' : '') + '">' +
        q.v.map(function (v, i) { return '<button type="button" class="variant" data-i="' + i + '"><span class="harf">' + (a.tur === 'tf' ? (i ? '✗' : '✓') : 'ABCD'[i]) + '</span><span>' + v + '</span></button>'; }).join('') +
        '</div><div id="izoh" aria-live="polite"></div></div>';
      var tugmalar = joy.querySelectorAll('.variant');
      Array.prototype.forEach.call(tugmalar, function (b) {
        b.addEventListener('click', function () {
          var tan = +b.getAttribute('data-i'), ok = tan === q.j;
          if (ok) togri++; else xatolar.push(q);
          if (a.imtihon) { n++; if (n < sav.length) savol(); else tugat(); return; } /* imtihon: javob oxirida ko‘rinadi */
          Array.prototype.forEach.call(tugmalar, function (bb, i) { bb.disabled = true; if (i === q.j) bb.classList.add('togri'); else if (i === tan) bb.classList.add('xato'); });
          document.getElementById('izoh').innerHTML = '<div class="izoh ' + (ok ? 'ok' : 'yoq') + '"><b>' + (ok ? T('To‘g‘ri!') : T('Noto‘g‘ri.')) + '</b> ' + (q.i || '') + '</div>' +
            '<button class="tugma" id="davom" type="button">' + (n < sav.length - 1 ? T('Keyingi savol →') : T('Natijani ko‘rish')) + '</button>';
          var dv = document.getElementById('davom'); dv.focus();
          dv.addEventListener('click', function () { n++; if (n < sav.length) savol(); else tugat(); });
        });
      });
    }
    function tugat() {
      amalNatija(kalit, togri, sav.length);
      var qo = xatolar.length ? '<details class="xatolar"><summary>' + T('Xato qilingan savollar ({0})', xatolar.length) + '</summary><ol>' + xatolar.map(function (q) { return '<li><p>' + q.s + '</p>' + (q.kod ? '<pre class="kod">' + esc(q.kod) + '</pre>' : '') + '<p class="togri-javob">' + T('To‘g‘ri javob:') + ' <b>' + q.v[q.j] + '</b></p>' + (q.i ? '<p>' + q.i + '</p>' : '') + '</li>'; }).join('') + '</ol></details>' : '';
      natijaOyna(joy, togri, sav.length, kalit, orqaga, function () { testIshla(joy, a, kalit, orqaga); }, qo);
    }
    savol();
  }

  function moslashIshla(joy, a, kalit, orqaga) {
    var juft = aralash(a.juftlar), onglar = aralash(a.juftlar.map(function (j) { return j[1]; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; }));
    var h = '<div class="moslash"><p class="yoriq">' + esc(a.yoriq || T('Har bir qatorga mos javobni tanlang.')) + '</p><ol>';
    juft.forEach(function (j, i) {
      h += '<li><label for="m' + i + '">' + j[0] + '</label><select id="m' + i + '"><option value="">' + T('— tanlang —') + '</option>' + onglar.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select><span class="m-belgi" id="b' + i + '"></span></li>';
    });
    h += '</ol><button class="tugma" id="tekshir" type="button">' + T('Tekshirish') + '</button><div id="mnat" aria-live="polite"></div></div>';
    joy.innerHTML = h;
    document.getElementById('tekshir').addEventListener('click', function () {
      var t = 0, bosh = 0;
      juft.forEach(function (j, i) {
        var v = document.getElementById('m' + i).value, li = document.getElementById('m' + i).parentNode;
        if (!v) bosh++;
        li.classList.remove('ok', 'yoq');
        if (v === j[1]) { t++; li.classList.add('ok'); document.getElementById('b' + i).textContent = '✓'; }
        else { li.classList.add('yoq'); document.getElementById('b' + i).textContent = '✗ ' + j[1]; }
      });
      if (bosh === juft.length) { juft.forEach(function (_, i) { document.getElementById('m' + i).parentNode.classList.remove('ok', 'yoq'); document.getElementById('b' + i).textContent = ''; }); document.getElementById('mnat').innerHTML = '<p class="izoh yoq">' + T('Avval javoblarni tanlang.') + '</p>'; return; }
      amalNatija(kalit, t, juft.length);
      Array.prototype.forEach.call(joy.querySelectorAll('select'), function (s) { s.disabled = true; });
      var tk = document.getElementById('tekshir'); tk.remove();
      document.getElementById('mnat').innerHTML = '<div class="izoh ' + (t === juft.length ? 'ok' : 'yoq') + '"><b>' + T('{0} / {1} to‘g‘ri.', t, juft.length) + '</b> ' + T('Eng yaxshi natija: {0} / {1}', S.amal[kalit].eng, juft.length) + '</div>' + navbatXabar(kalit) +
        '<div class="qadam-tugmalar"><button class="tugma ikkinchi" id="qayta" type="button">' + T('Qayta urinish') + '</button><a class="tugma" href="' + orqaga + '">' + T('Mavzuga qaytish') + '</a></div>';
      document.getElementById('qayta').addEventListener('click', function () { moslashIshla(joy, a, kalit, orqaga); });
    });
  }


  /* ---------- Ketma-ket vazifalar (LOGO, javob yozish, kod) uchun umumiy qobiq ---------- */
  function vazifalar(joy, a, kalit, orqaga, royxat, chizFn) {
    var n = 0, yechildi = 0;
    function korsat() {
      if (n >= royxat.length) { amalNatija(kalit, yechildi, royxat.length); return natijaOyna(joy, yechildi, royxat.length, kalit, orqaga, function () { vazifalar(joy, a, kalit, orqaga, royxat, chizFn); }); }
      joy.innerHTML = '<div class="test"><div class="test-bosh"><span>' + T('{0}-vazifa / {1}', n + 1, royxat.length) + '</span><span class="chiziq"><i style="width:' + foiz(n, royxat.length) + '%"></i></span><span>✓ ' + yechildi + '</span></div><div id="vz"></div>' +
        '<div class="qadam-tugmalar"><button type="button" class="tugma ikkinchi" id="otkaz">' + T('O‘tkazib yuborish') + '</button><button type="button" class="tugma" id="vzKeyingi" hidden>' + (n < royxat.length - 1 ? T('Keyingi vazifa →') : T('Natijani ko‘rish')) + '</button></div></div>';
      var keyingi = document.getElementById('vzKeyingi'), otkaz = document.getElementById('otkaz'), bajarildi = false;
      function davom() { n++; korsat(); }
      keyingi.addEventListener('click', davom);
      otkaz.addEventListener('click', davom);
      chizFn(document.getElementById('vz'), royxat[n], function () {
        if (bajarildi) return; bajarildi = true; yechildi++;
        otkaz.hidden = true; keyingi.hidden = false; keyingi.focus();
      });
    }
    korsat();
  }

  function logoIshla(joy, a, kalit, orqaga) {
    vazifalar(joy, a, kalit, orqaga, a.vazifalar, function (el, v, ok) {
      var maqsad = window.LOGO.ishla(v.maqsad), qk = kalit + '#' + a.vazifalar.indexOf(v);
      el.innerHTML = '<div class="ish-oyna"><div class="ish-topshiriq"><b>Topshiriq</b><h2 class="savol">' + v.s + '</h2><p class="lg-izoh">Kulrang chiziq — namuna. Toshbaqa uning ustidan yursin.</p></div><div class="ish-kod"><div class="ish-panel"><span>LOGO</span><button type="button" id="lgMaslahat">Maslahat</button><button type="button" class="p-ish" id="lgChiz">▶ Chizish</button></div>' + LAB.logoTugmalar() + '<div id="lgMh"></div></div>' +
        '<div class="ish-natija"><div id="lgNat" class="lg-sahna"></div></div></div><div id="lgXabar" aria-live="polite"></div>';
      var mh = MUHARRIR(document.getElementById('lgMh'), { id: 'lgKod', til: 'logo', qiymat: LAB.ol(qk) || '', ozgardi: function (t) { LAB.saqla(qk, t); }, ishga: chiz }), kodEl = mh.maydon, xab = document.getElementById('lgXabar');
      LAB.logoUla(el, mh); window.LOGO.jonli(document.getElementById('lgNat'), window.LOGO.ishla(''), { maqsad: maqsad });
      function chiz() {
        var r = window.LOGO.ishla(kodEl.value);
        window.LOGO.jonli(document.getElementById('lgNat'), r, { maqsad: maqsad });
        if (r.xato) { xab.innerHTML = '<div class="izoh yoq"><b>Kodda xato:</b> ' + esc(r.xato) + '</div>'; return; }
        if (window.LOGO.tengmi(r.chiz, maqsad.chiz)) { xab.innerHTML = '<div class="izoh ok"><b>Zo‘r! Rasm namunaga mos.</b> ' + (v.i || '') + '</div>'; ok(); }
        else xab.innerHTML = '<div class="izoh yoq"><b>Hali mos emas.</b> Kulrang namunaga qarang: tomonlar soni, uzunlik va burilish tomoni bir xilmi?</div>';
      }
      document.getElementById('lgChiz').addEventListener('click', chiz);
      document.getElementById('lgMaslahat').addEventListener('click', function () { xab.innerHTML = '<div class="izoh">' + (v.maslahat || 'Namunadagi chiziqlarni sanang va har burilishda toshbaqa qaysi tomonga burilganini ko‘ring.') + '</div>'; });
      kodEl.focus();
    });
  }

  function normal(t) { return String(t).toLowerCase().replace(/[−–]/g, '-').replace(/[‘’ʻʼ`']/g, "'").replace(/\s+/g, ' ').replace(/\s*([=+\-*/(),:;<>\[\]])\s*/g, '$1').trim(); }
  function javobIshla(joy, a, kalit, orqaga) {
    vazifalar(joy, a, kalit, orqaga, aralash(a.savollar), function (el, v, ok) {
      el.innerHTML = '<h2 class="savol">' + v.s + '</h2>' + (v.kod ? '<pre class="kod">' + esc(v.kod) + '</pre>' : '') +
        '<form id="jvForma" class="jv-forma"><label class="vh" for="jv">Javob</label><input id="jv" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Javobingiz"><button class="tugma" type="submit">Tekshirish</button></form><div id="jvXabar" aria-live="polite"></div>';
      var urinish = 0;
      document.getElementById('jvForma').addEventListener('submit', function (e) {
        e.preventDefault();
        var inp = document.getElementById('jv'), x = document.getElementById('jvXabar');
        if (!inp.value.trim()) return;
        var to = v.j.some(function (j) { return normal(j) === normal(inp.value); });
        urinish++;
        if (to) { x.innerHTML = '<div class="izoh ok"><b>To‘g‘ri!</b> ' + (v.i || '') + '</div>'; inp.disabled = true; e.target.querySelector('button').disabled = true; ok(); }
        else if (urinish < 2) x.innerHTML = '<div class="izoh yoq"><b>Noto‘g‘ri.</b> Yana bir bor urinib ko‘ring.</div>';
        else { x.innerHTML = '<div class="izoh yoq"><b>To‘g‘ri javob:</b> <code>' + esc(v.j[0]) + '</code>. ' + (v.i || '') + '</div>'; inp.disabled = true; e.target.querySelector('button').disabled = true; document.getElementById('otkaz').textContent = 'Keyingi vazifa →'; }
      });
      document.getElementById('jv').focus();
    });
  }


  /* ---------- Kod yozish (HTML/CSS) — jonli natija va avtomatik tekshirish ---------- */
  function kodIshla(joy, a, kalit, orqaga) {
    vazifalar(joy, a, kalit, orqaga, a.vazifalar, function (el, v, ok) {
      var qk = kalit + '#' + a.vazifalar.indexOf(v), css = /css-/.test(kalit);
      el.innerHTML = '<div class="ish-oyna"><div class="ish-topshiriq"><b>Topshiriq</b><h2 class="savol">' + v.s + '</h2><ul class="shartlar">' + v.tekshir.map(function (c, i) { return '<li id="sh' + i + '">' + c.t + '</li>'; }).join('') + '</ul></div>' +
        '<div class="ish-kod"><div class="ish-panel"><span>index.html</span><button type="button" id="kdQayta" title="Boshlang‘ich kod">↺</button><button type="button" id="kdMaslahat">Maslahat</button><button type="button" class="p-ish" id="kdTek">✓ Tekshirish</button></div><div id="kdMh"></div></div>' +
        '<div class="ish-natija"><div class="br"><div class="br-bosh"><i></i><i></i><i></i><span>Jonli natija</span></div><iframe id="kdNat" class="kod-natija" sandbox="allow-same-origin" title="Natija"></iframe></div></div></div><div id="kdXabar" aria-live="polite"></div>';
      var fr = document.getElementById('kdNat'), xab = document.getElementById('kdXabar'), vaqt = null;
      var mh = MUHARRIR(document.getElementById('kdMh'), { id: 'kdKod', til: 'html', belgilar: css ? ['<', '>', '{', '}', ':', ';', '#', '.', '-', '"', '⇥'] : null, qiymat: LAB.ol(qk) !== undefined ? LAB.ol(qk) : v.boshi || '', ozgardi: function (t) { LAB.saqla(qk, t); clearTimeout(vaqt); vaqt = setTimeout(yangila, 300); }, ishga: function () { document.getElementById('kdTek').click(); } }), kodEl = mh.maydon;
      document.getElementById('kdQayta').addEventListener('click', function () { mh.qoy(v.boshi || ''); });
      function yangila() {
        var d = fr.contentDocument; if (!d) return null;
        d.open(); d.write(kodEl.value); d.close();
        return d;
      }
      document.getElementById('kdTek').addEventListener('click', function () {
        var d = yangila(), w = fr.contentWindow, hamma = true;
        v.tekshir.forEach(function (c, i) {
          var r = false; try { r = !!c.f(d, w); } catch (e) { r = false; }
          var li = document.getElementById('sh' + i); li.className = r ? 'ok' : 'yoq'; if (!r) hamma = false;
        });
        if (hamma) { xab.innerHTML = '<div class="izoh ok"><b>Ajoyib! Hamma shart bajarildi.</b> ' + (v.i || '') + '</div>'; ok(); }
        else xab.innerHTML = '<div class="izoh yoq"><b>Qizil belgilangan shartlarni tuzating.</b></div>';
      });
      document.getElementById('kdMaslahat').addEventListener('click', function () { xab.innerHTML = '<div class="izoh">' + (v.maslahat || '') + '</div>'; });
      setTimeout(yangila, 0);
    });
  }


  /* ---------- Tez yozish mashqi ---------- */
  var QATORLAR = ['1234567890-=', 'qwertyuiop[]', "asdfghjkl;'", 'zxcvbnm,./'];
  var BARMOQ = { '`': 1, '1': 1, q: 1, a: 1, z: 1, '2': 2, w: 2, s: 2, x: 2, '3': 3, e: 3, d: 3, c: 3, '4': 4, r: 4, f: 4, v: 4, '5': 4, t: 4, g: 4, b: 4,
    '6': 5, y: 5, h: 5, n: 5, '7': 5, u: 5, j: 5, m: 5, '8': 6, i: 6, k: 6, ',': 6, '9': 7, o: 7, l: 7, '.': 7, '0': 8, p: 8, ';': 8, '/': 8, '-': 8, '=': 8, '[': 8, ']': 8, "'": 8, '\\': 8 };
  var SHIFTLI = { '~': '`', '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0', '_': '-', '+': '=', '{': '[', '}': ']', '|': '\\', ':': ';', '"': "'", '<': ',', '>': '.', '?': '/' };
  var USTKI = {}; Object.keys(SHIFTLI).forEach(function (k) { USTKI[SHIFTLI[k]] = k; });
  /* Haqiqiy klaviatura: [tugma, kenglik] — kenglik 1 = oddiy tugma */
  var KLAV = [[['`'], ['1'], ['2'], ['3'], ['4'], ['5'], ['6'], ['7'], ['8'], ['9'], ['0'], ['-'], ['='], ['Backspace', 2]],
    [['Tab', 1.5], ['q'], ['w'], ['e'], ['r'], ['t'], ['y'], ['u'], ['i'], ['o'], ['p'], ['['], [']'], ['\\', 1.5]],
    [['Caps', 1.8], ['a'], ['s'], ['d'], ['f'], ['g'], ['h'], ['j'], ['k'], ['l'], [';'], ["'"], ['Enter', 2.2]],
    [['shift', 2.3], ['z'], ['x'], ['c'], ['v'], ['b'], ['n'], ['m'], [','], ['.'], ['/'], ['shift', 2.7]],
    [['Ctrl', 1.3], ['Win', 1.1], ['Alt', 1.1], [' ', 5.2], ['Alt', 1.1], ['ArrowLeft'], ['ArrowUp'], ['ArrowDown'], ['ArrowRight']]];
  var KNOM = { Backspace: '⌫<em> Backspace</em>', Tab: 'Tab<em> ⇥</em>', Caps: 'Caps<em> Lock</em>', Enter: '↵<em> Enter</em>', shift: '⇧<em> Shift</em>', ' ': 'Probel', Win: '⊞', Ctrl: 'Ctrl', Alt: 'Alt', ArrowLeft: '←', ArrowUp: '↑', ArrowDown: '↓', ArrowRight: '→' };
  function klaviaturaHtml() {
    return '<div class="klav-quti"><div class="klav-boshqa"><button type="button" class="havola-tugma" data-yz="ovoz" aria-pressed="false">🔇 Ovoz</button><button type="button" class="havola-tugma" data-yz="tel">📱 Telefon klaviaturasi</button></div><div class="klav" role="group" aria-label="Ekran klaviaturasi">' + KLAV.map(function (q, i) {
      return '<div class="klav-q q' + i + '">' + q.map(function (t) { var k = t[0], w = t[1] || 1, harf = /^[a-z]$/.test(k), ust = USTKI[k];
        return '<button type="button" tabindex="-1" data-k="' + esc(k) + '" style="flex-grow:' + w + '" class="' + (KNOM[k] ? 'mx' : 'b' + (BARMOQ[k] || 0)) + (k === 'f' || k === 'j' ? ' boshlov' : '') + (k === ' ' ? ' probel' : '') + '">' + (KNOM[k] ? '<i>' + KNOM[k] + '</i>' : (ust && !harf ? '<small>' + esc(ust) + '</small>' : '') + '<b>' + esc(harf ? k.toUpperCase() : k) + '</b>') + '</button>'; }).join('') + '</div>';
    }).join('') + '</div></div>';
  }
  /* Ekran klaviaturasini yozish maydoniga ulash: bosilganda harf yoziladi, tugma "bosiladi" */
  var yzAudio = null;
  function yzOvoz() { try { if (localStorage.getItem('platforma-yz-ovoz') !== '1') return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return; yzAudio = yzAudio || new A(); var o = yzAudio.createOscillator(), g = yzAudio.createGain(), t = yzAudio.currentTime; o.type = 'square'; o.frequency.value = 1800 + Math.random() * 400; g.gain.setValueAtTime(0.04, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03); o.connect(g); g.connect(yzAudio.destination); o.start(t); o.stop(t + 0.035); } catch (e) {} }
  function klavUla(quti, inp, opt) {
    var kl = quti.querySelector('.klav'), shift = false, caps = false, sens = window.matchMedia && matchMedia('(pointer:coarse)').matches;
    function bos(k) { Array.prototype.forEach.call(kl.querySelectorAll('[data-k="' + (k === '"' ? '\\"' : k === '\\' ? '\\\\' : k) + '"]'), function (b) { b.classList.remove('bos'); void b.offsetWidth; b.classList.add('bos'); setTimeout(function () { b.classList.remove('bos'); }, 140); }); yzOvoz(); }
    function holat() { kl.classList.toggle('shiftda', shift); kl.classList.toggle('capsda', caps); Array.prototype.forEach.call(kl.querySelectorAll('[data-k="shift"]'), function (b) { b.classList.toggle('yoniq', shift); }); var c = kl.querySelector('[data-k="Caps"]'); if (c) c.classList.toggle('yoniq', caps); }
    function yoz(t) { if (inp.disabled) return; var v = inp.value; inp.value = t === null ? v.slice(0, -1) : v + t; try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} inp.dispatchEvent(new Event('input', { bubbles: true })); }
    if (sens) inp.inputMode = 'none';
    kl.addEventListener('pointerdown', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); var k = b.getAttribute('data-k');
      bos(k); if (opt && opt.tugma) { opt.tugma({ shift: 'Shift', Caps: 'CapsLock', Ctrl: 'Control', Win: 'Meta' }[k] || k); return; } if (k === 'shift') { shift = !shift; return holat(); } if (k === 'Caps') { caps = !caps; return holat(); } if (k === 'Backspace') return yoz(null); if (/^(Tab|Enter|Ctrl|Win|Alt|Arrow)/.test(k)) return;
      var ch = k; if (/^[a-z]$/.test(k)) ch = shift !== caps ? k.toUpperCase() : k; else if (shift && USTKI[k]) ch = USTKI[k];
      if (shift) { shift = false; holat(); } yoz(ch); if (!sens) inp.focus({ preventScroll: true }); });
    kl.addEventListener('mousedown', function (e) { e.preventDefault(); });
    inp.addEventListener('keydown', function (e) { if (!e.isTrusted) return; var k = e.key; if (k === 'Shift') k = 'shift'; else if (k === 'CapsLock') k = 'Caps'; else if (k === 'Control') k = 'Ctrl'; else if (k === 'Meta' || k === 'OS') k = 'Win'; else if (k.length === 1) { k = k.toLowerCase(); if (SHIFTLI[k]) { k = SHIFTLI[k]; bos('shift'); } else if (e.key !== k) bos('shift'); } bos(k); });
    var oldV = inp.value; inp.addEventListener('input', function (e) { if (e.isTrusted && e.inputType !== undefined) { var v = inp.value; if (v.length > oldV.length) { var c = v[v.length - 1], lk = c.toLowerCase(); bos(SHIFTLI[c] || (c === ' ' ? ' ' : lk)); } else if (v.length < oldV.length) bos('Backspace'); } oldV = inp.value; });
    quti.querySelector('.klav-boshqa').addEventListener('click', function (e) { var b = e.target.closest('[data-yz]'); if (!b) return; if (b.getAttribute('data-yz') === 'ovoz') { var y = localStorage.getItem('platforma-yz-ovoz') !== '1'; try { localStorage.setItem('platforma-yz-ovoz', y ? '1' : '0'); } catch (x) {} b.setAttribute('aria-pressed', y); b.textContent = (y ? '🔈 ' : '🔇 ') + T('Ovoz'); if (y) yzOvoz(); } else { var tel = inp.inputMode !== 'none'; inp.inputMode = tel ? 'none' : 'text'; b.textContent = tel ? '📱 ' + T('Telefon klaviaturasi') : '⌨ ' + T('Ekran klaviaturasi'); inp.blur(); setTimeout(function () { inp.focus(); }, 50); } });
    var ob = quti.querySelector('[data-yz="ovoz"]'), on = localStorage.getItem('platforma-yz-ovoz') === '1'; ob.setAttribute('aria-pressed', on); ob.textContent = (on ? '🔈 ' : '🔇 ') + T('Ovoz');
    if (!sens) quti.querySelector('[data-yz="tel"]').hidden = true;
    holat();
  }
  var BARMOQ_NOMI = ['Bosh barmoq', 'Chap kichik barmoq', 'Chap nomsiz barmoq', 'Chap o‘rta barmoq', 'Chap ko‘rsatkich barmoq', 'O‘ng ko‘rsatkich barmoq', 'O‘ng o‘rta barmoq', 'O‘ng nomsiz barmoq', 'O‘ng kichik barmoq'];
  function barmoqlarHtml() { return '<div class="barmoqlar" aria-hidden="true">' + [1, 2, 3, 4, 0, 5, 6, 7, 8].map(function (b) { return '<span class="b' + b + '">' + T(BARMOQ_NOMI[b]).replace(/ barmoq$| палец$| finger$/, '') + '</span>'; }).join('') + '</div>'; }
  function yozishIshla(joy, a, kalit, orqaga) {
    var chegara = a.aniqlik || 90;
    vazifalar(joy, a, kalit, orqaga, a.matnlar, function (el, maqsad, ok) {
      el.innerHTML = '<p class="yoriq">Pastdagi matnni ekranga qaramasdan, barmoqlarni asosiy qatorda ushlab yozing. Aniqlik kamida <b>' + chegara + '%</b> bo‘lsa, mashq bajariladi.</p>' +
        '<div class="yz-matn" id="yzMatn"></div><label class="vh" for="yzKir">Shu yerga yozing</label><input id="yzKir" class="yz-kir" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Shu yerga yozing…">' +
        '<div class="yz-stat"><span>' + T('Tezlik') + ': <b id="yzT">0</b> ' + T('so‘z/daq') + '</span><span>' + T('Aniqlik') + ': <b id="yzA">100</b>%</span><span>' + T('Xatolar') + ': <b id="yzX">0</b></span><span>' + T('Vaqt') + ': <b id="yzV">0:00</b></span><button type="button" class="havola-tugma" id="yzBosh">↺ ' + T('Qaytadan') + '</button></div>' +
        '<p class="yz-barmoq" id="yzBarmoq" aria-live="polite"></p>' + klaviaturaHtml() + barmoqlarHtml() + '<div id="yzXabar" aria-live="polite"></div>';
      var inp = document.getElementById('yzKir'), mEl = document.getElementById('yzMatn'), xab = document.getElementById('yzXabar'); klavUla(el.querySelector('.klav-quti'), inp);
      var qol = window.QOLLAR ? QOLLAR.ula(el.querySelector('.klav'), function (k) { return BARMOQ[k] || 0; }) : null, kq = el.querySelector('.klav-quti');
      if (qol) { var qb = document.createElement('button'); qb.type = 'button'; qb.className = 'havola-tugma'; kq.querySelector('.klav-boshqa').insertBefore(qb, kq.querySelector('.klav-boshqa').firstChild);
        var qYoz = function () { var y = localStorage.getItem('platforma-yz-qol') !== '0'; kq.classList.toggle('qolsiz', !y); qb.textContent = '✋ ' + T('Qo‘llar') + (y ? ' ✓' : ''); qb.setAttribute('aria-pressed', y); };
        qb.addEventListener('click', function (e) { e.stopPropagation(); try { localStorage.setItem('platforma-yz-qol', localStorage.getItem('platforma-yz-qol') !== '0' ? '0' : '1'); } catch (x) {} qYoz(); qol.yangila(); inp.focus(); }); qYoz(); }
      var bosh = 0, jami = 0, xato = 0, oldin = 0, tugadi = false, soat = null;
      function vaqtYoz() { if (!document.body.contains(inp)) return clearInterval(soat); var t = bosh ? Math.floor((Date.now() - bosh) / 1000) : 0; document.getElementById('yzV').textContent = Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
      function qaytadan() { clearInterval(soat); inp.disabled = false; inp.value = ''; bosh = 0; jami = 0; xato = 0; oldin = 0; tugadi = false; xab.innerHTML = ''; ['yzT', 'yzX'].forEach(function (i) { document.getElementById(i).textContent = '0'; }); document.getElementById('yzA').textContent = '100'; vaqtYoz(); chiz(); inp.focus(); }
      document.getElementById('yzBosh').addEventListener('click', qaytadan);
      function norm(t) { return t.replace(/[‘’ʻʼ`]/g, "'").replace(/[“”]/g, '"'); }
      function chiz() {
        var t = norm(inp.value), h = '';
        for (var i = 0; i < maqsad.length; i++) {
          var cls = i < t.length ? (t[i] === maqsad[i] ? 'to' : 'xa') : (i === t.length ? 'joriy' : '');
          h += '<span class="' + cls + '">' + (maqsad[i] === ' ' ? '&nbsp;' : esc(maqsad[i])) + '</span>';
        }
        mEl.innerHTML = h;
        Array.prototype.forEach.call(el.querySelectorAll('.klav [data-k]'), function (s) { s.classList.remove('keyingi'); });
        var k = maqsad[t.length];
        if (k !== undefined) {
          var kk = k.toLowerCase(), sh = false;
          if (SHIFTLI[k]) { kk = SHIFTLI[k]; sh = true; } else if (k !== kk) sh = true;
          Array.prototype.forEach.call(el.querySelectorAll('.klav [data-k]'), function (s) { var d = s.getAttribute('data-k'); if (d === kk || (sh && d === 'shift')) s.classList.add('keyingi'); });
          var bm = k === ' ' ? 0 : (BARMOQ[kk] || 0), bEl = document.getElementById('yzBarmoq');
          if (bEl) bEl.innerHTML = '<span class="b' + bm + '"></span>' + T('Keyingi') + ': <kbd>' + esc(k === ' ' ? T('Probel') : k) + '</kbd> — ' + T(BARMOQ_NOMI[bm]) + (sh ? ' + Shift' : '');
          if (qol) qol.korsat(k === ' ' ? ' ' : kk, sh);
        } else { var bE = document.getElementById('yzBarmoq'); if (bE) bE.innerHTML = ''; if (qol) qol.korsat(null); }
      }
      inp.addEventListener('paste', function (e) { e.preventDefault(); });
      inp.addEventListener('input', function () {
        if (tugadi) return;
        var t = norm(inp.value);
        if (!bosh && t.length) { bosh = Date.now(); clearInterval(soat); soat = setInterval(vaqtYoz, 500); }
        if (t.length > oldin) { for (var i = oldin; i < t.length; i++) { jami++; if (t[i] !== maqsad[i]) xato++; } }
        oldin = t.length;
        var daq = bosh ? Math.max((Date.now() - bosh) / 60000, 1 / 600) : 0;
        var tezlik = daq ? Math.round((t.length / 5) / daq) : 0, aniq = jami ? Math.max(0, Math.round((jami - xato) * 100 / jami)) : 100;
        document.getElementById('yzT').textContent = tezlik; document.getElementById('yzA').textContent = aniq; document.getElementById('yzX').textContent = xato;
        chiz();
        if (t.length >= maqsad.length) {
          tugadi = true; inp.disabled = true; clearInterval(soat); vaqtYoz();
          if (aniq >= chegara) { xab.innerHTML = '<div class="izoh ok"><b>Bajarildi!</b> Tezlik ' + tezlik + ' so‘z/daqiqa, aniqlik ' + aniq + '%.</div>'; ok(); }
          else { xab.innerHTML = '<div class="izoh yoq"><b>Aniqlik ' + aniq + '%.</b> Shoshilmang, ' + chegara + '% ga yetkazing.</div><button type="button" class="tugma ikkinchi" id="yzQayta">Qaytadan yozish</button>'; document.getElementById('yzQayta').addEventListener('click', qaytadan); }
        }
      });
      chiz(); inp.focus();
    });
  }


  /* ---------- Kichiklar uchun o‘yinli mashqlar: (el, vazifa, ok) ---------- */
  function xabarYoz(el, tur, matn) { el.innerHTML = '<div class="izoh ' + tur + '">' + matn + '</div>'; }
  function tartibIshla(el, v, ok) {
    var joyi = 0, ar = aralash(v.q), urinish = 0;
    while (v.q.length > 1 && ar.join('|') === v.q.join('|') && urinish++ < 20) ar = aralash(v.q);
    el.innerHTML = '<h2 class="savol">' + v.s + '</h2><ol class="tr-natija" aria-label="Tuzilgan tartib"></ol><div class="tr-tanlov">' + ar.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + x + '</button>'; }).join('') + '</div><div class="vx" aria-live="polite"></div>';
    var nat = el.querySelector('.tr-natija'), x = el.querySelector('.vx');
    Array.prototype.forEach.call(el.querySelectorAll('.tr-tanlov button'), function (b) {
      b.addEventListener('click', function () {
        var q = ar[+b.getAttribute('data-i')];
        if (q !== v.q[joyi]) { xabarYoz(x, 'yoq', '<b>Hali emas.</b> ' + (joyi ? 'Bundan keyin nima keladi?' : 'Eng birinchi nima bo‘ladi?')); return; }
        joyi++; b.disabled = true; x.innerHTML = '';
        var li = document.createElement('li'); li.innerHTML = q; nat.appendChild(li);
        if (joyi === v.q.length) { xabarYoz(x, 'ok', '<b>Barakalla!</b> ' + (v.i || '')); ok(); }
      });
    });
  }
  function sichqonIshla(el, v, ok) {
    var n = 0, soni = v.n || 5;
    el.innerHTML = '<h2 class="savol">' + v.s + '</h2><p class="yoriq"><b class="sq-son">0</b> / ' + soni + '</p><div class="sq-maydon' + (v.tur === 'aylantir' ? ' aylan' : '') + '"></div><div class="vx" aria-live="polite"></div>';
    var m = el.querySelector('.sq-maydon'), son = el.querySelector('.sq-son'), x = el.querySelector('.vx');
    function bitdi(b) {
      n++; son.textContent = n; b.remove(); x.innerHTML = '';
      if (n >= soni) { m.innerHTML = '<span class="sq-tamom">🎉</span>'; xabarYoz(x, 'ok', '<b>Barakalla!</b> ' + (v.i || '')); ok(); } else if (v.tur !== 'sudra') qoy();
    }
    function narsa(chap, tepa) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sq-narsa'; b.textContent = v.e; b.setAttribute('aria-label', 'Nishon');
      b.style.left = chap + '%'; b.style.top = tepa + '%'; m.appendChild(b); return b;
    }
    function qoy() {
      if (v.tur === 'aylantir') {
        m.innerHTML = '<div class="sq-uzun"><span>⬇️ Pastga aylantiring</span></div>'; m.scrollTop = 0;
        var a = narsa(20 + Math.random() * 50, 0); a.style.top = 'auto'; a.style.bottom = '14px'; m.firstChild.appendChild(a);
        a.addEventListener('click', function () { bitdi(a); }); return;
      }
      var b = narsa(4 + Math.random() * 72, 4 + Math.random() * 62);
      if (v.tur === 'bos') b.addEventListener('click', function () { bitdi(b); });
      if (v.tur === 'ikki') { b.addEventListener('click', function () { xabarYoz(x, '', 'Ikki marta <b>tez</b> bosing.'); }); var t0 = 0, tm = false; function ikki() { if (!tm) { tm = true; bitdi(b); } } b.addEventListener('click', function () { var t = Date.now(); if (t - t0 < 500) ikki(); t0 = t; }); b.addEventListener('dblclick', ikki); }
      if (v.tur === 'ong') { var tt, bt = false, ong = function () { clearTimeout(tt); if (!bt) { bt = true; bitdi(b); } }; b.addEventListener('click', function () { xabarYoz(x, '', 'Bu — chap tugma. <b>O‘ng</b> tugmani bosing. Telefonda barmog‘ingizni bosib turing.'); }); b.addEventListener('contextmenu', function (e) { e.preventDefault(); ong(); }); b.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') tt = setTimeout(ong, 600); }); ['pointerup', 'pointercancel'].forEach(function (n) { b.addEventListener(n, function () { clearTimeout(tt); }); }); }
    }
    if (v.tur === 'ong') m.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    if (v.tur !== 'sudra') { qoy(); return; }
    var idish = document.createElement('div'); idish.className = 'sq-idish'; idish.textContent = v.idish; m.appendChild(idish);
    for (var i = 0; i < soni; i++) (function (i) {
      var b = narsa(3 + i * (76 / soni), i % 2 ? 26 : 5), bx, by, tut = false;
      b.addEventListener('pointerdown', function (e) { tut = true; bx = e.clientX; by = e.clientY; b.classList.add('tutildi'); if (b.setPointerCapture) try { b.setPointerCapture(e.pointerId); } catch (x1) {} e.preventDefault(); });
      b.addEventListener('pointermove', function (e) { if (tut) b.style.transform = 'translate(' + (e.clientX - bx) + 'px,' + (e.clientY - by) + 'px)'; });
      function qoyib(e) {
        if (!tut) return; tut = false; b.classList.remove('tutildi');
        var r = idish.getBoundingClientRect();
        if (e.type === 'pointerup' && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) bitdi(b);
        else { b.style.transform = ''; xabarYoz(x, '', 'Tugmani qo‘yib yubormay, ' + v.idish + ' ustiga olib boring.'); }
      }
      b.addEventListener('pointerup', qoyib); b.addEventListener('pointercancel', qoyib);
    })(i);
  }
  var TUGMA_NOMI = { ' ': 'Probel (bo‘sh joy)', Enter: 'Enter ↵', Backspace: 'Backspace ⌫', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→' };
  function tugmaIshla(el, v, ok) {
    var n = 0;
    el.innerHTML = '<h2 class="savol">' + v.s + '</h2><div class="tg-qator" aria-live="polite"></div><label class="vh" for="tgKir">Tugmani shu yerda bosing</label><input id="tgKir" class="yz-kir" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Shu yerni bosing, keyin tugmani bosing">' + klaviaturaHtml() + '<div class="vx" aria-live="polite"></div>';
    var q = el.querySelector('.tg-qator'), inp = document.getElementById('tgKir'), x = el.querySelector('.vx'); klavUla(el.querySelector('.klav-quti'), inp, { tugma: function (k) { bosildi(k); } });
    function chiz() {
      q.innerHTML = v.k.map(function (k, i) { return '<span class="' + (i < n ? 'otgan' : i === n ? 'faol' : '') + '">' + esc(TUGMA_NOMI[k] || k.toUpperCase()) + '</span>'; }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('.klav [data-k]'), function (s) { s.classList.toggle('keyingi', n < v.k.length && s.getAttribute('data-k') === v.k[n]); });
    }
    function bosildi(k) {
      if (n >= v.k.length) return;
      if (k.length === 1) k = k.toLowerCase();
      if (k !== v.k[n]) { xabarYoz(x, 'yoq', 'Bu boshqa tugma. <b>' + esc(TUGMA_NOMI[v.k[n]] || v.k[n].toUpperCase()) + '</b> tugmasini toping.'); return; }
      n++; x.innerHTML = ''; chiz();
      if (n === v.k.length) { inp.disabled = true; xabarYoz(x, 'ok', '<b>Barakalla!</b> ' + (v.i || '')); ok(); }
    }
    inp.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.altKey || e.metaKey || !(e.key && (e.key.length === 1 || TUGMA_NOMI[e.key]))) return;
      e.preventDefault(); bosildi(e.key);
    });
    /* Telefon klaviaturasi keydown da harfni aytmaydi — yozilgan belgini olamiz. */
    inp.addEventListener('input', function () { var t = inp.value; inp.value = ''; if (t) bosildi(t[t.length - 1]); });
    chiz(); inp.focus();
  }
  var YON = { U: [-1, 0, '⬆️', 'Yuqoriga'], D: [1, 0, '⬇️', 'Pastga'], L: [0, -1, '⬅️', 'Chapga'], R: [0, 1, '➡️', 'O‘ngga'] };
  function yolIshla(el, v, ok) {
    var buy = (v.boshi || '').split(''), eng = v.eng || 14, yurmoqda = false, bosh;
    v.x.forEach(function (q, r) { if (q.indexOf('R') >= 0) bosh = [r, q.indexOf('R')]; });
    el.innerHTML = '<h2 class="savol">' + v.s + '</h2><div class="yl-panjara" style="--u:' + v.x[0].length + '"></div><div class="yl-dastur" aria-label="Buyruqlar"></div><div class="yl-tugma">' +
      ['L', 'U', 'D', 'R'].map(function (k) { return '<button type="button" data-k="' + k + '" aria-label="' + YON[k][3] + '">' + YON[k][2] + '</button>'; }).join('') + '<button type="button" class="yl-ochir" aria-label="Oxirgi buyruqni o‘chirish">⌫</button></div>' +
      '<div class="qadam-tugmalar"><button type="button" class="tugma ikkinchi yl-toza">Tozalash</button><button type="button" class="tugma yl-yur">▶ Yurgizish</button></div><div class="vx" aria-live="polite"></div>';
    var p = el.querySelector('.yl-panjara'), ds = el.querySelector('.yl-dastur'), x = el.querySelector('.vx');
    function xarita(r, c, olingan) {
      p.innerHTML = v.x.map(function (q, i) { return q.split('').map(function (b, j) {
        var t = i === r && j === c ? '🤖' : b === '#' ? '🧱' : b === 'G' ? '🏠' : b === '*' && olingan.indexOf(i + ',' + j) < 0 ? '⭐' : '';
        return '<span class="' + (b === '#' ? 'dev' : '') + '">' + t + '</span>'; }).join(''); }).join('');
    }
    function dastur(faol) { ds.innerHTML = buy.length ? buy.map(function (k, i) { return '<span class="' + (i === faol ? 'faol' : '') + '">' + YON[k][2] + '</span>'; }).join('') : '<small>Buyruqlarni tanlang</small>'; }
    var yulduzlar = v.x.join('').split('*').length - 1;
    xarita(bosh[0], bosh[1], []); dastur(-1);
    Array.prototype.forEach.call(el.querySelectorAll('.yl-tugma [data-k]'), function (b) { b.addEventListener('click', function () {
      if (yurmoqda) return;
      if (buy.length >= eng) { xabarYoz(x, 'yoq', 'Ko‘pi bilan ' + eng + ' ta buyruq mumkin.'); return; }
      buy.push(b.getAttribute('data-k')); dastur(-1); }); });
    el.querySelector('.yl-ochir').addEventListener('click', function () { if (!yurmoqda) { buy.pop(); dastur(-1); } });
    el.querySelector('.yl-toza').addEventListener('click', function () { if (!yurmoqda) { buy = []; dastur(-1); xarita(bosh[0], bosh[1], []); x.innerHTML = ''; } });
    el.querySelector('.yl-yur').addEventListener('click', function () {
      if (yurmoqda) return;
      if (!buy.length) { xabarYoz(x, 'yoq', 'Avval buyruqlarni tanlang.'); return; }
      yurmoqda = true; x.innerHTML = '';
      var r = bosh[0], c = bosh[1], ol = [], i = 0;
      xarita(r, c, ol);
      function tugat(yaxshi, matn) { yurmoqda = false; dastur(-1); xabarYoz(x, yaxshi ? 'ok' : 'yoq', matn); if (yaxshi) { Array.prototype.forEach.call(el.querySelectorAll('button'), function (b) { b.disabled = true; }); ok(); } }
      function qadam() {
        if (!el.isConnected) return;
        if (i >= buy.length) {
          if (v.x[r][c] !== 'G') return tugat(false, '<b>Robot uyga yetmadi.</b> Buyruqlarni tuzating.');
          if (ol.length < yulduzlar) return tugat(false, '<b>Yulduz qolib ketdi.</b> Avval hamma ⭐ ni oling.');
          return tugat(true, '<b>Barakalla! Robot uyda.</b> ' + (v.i || ''));
        }
        var y = YON[buy[i]], r2 = r + y[0], c2 = c + y[1];
        dastur(i);
        if (!v.x[r2] || !v.x[r2][c2] || v.x[r2][c2] === '#') return tugat(false, '<b>' + (i + 1) + '-buyruqda robot to‘qnashdi.</b> Shu buyruqni tuzating.');
        r = r2; c = c2; i++;
        if (v.x[r][c] === '*' && ol.indexOf(r + ',' + c) < 0) ol.push(r + ',' + c);
        xarita(r, c, ol); setTimeout(qadam, 320);
      }
      qadam();
    });
  }
  function xotiraIshla(el, v, ok) {
    var k = []; v.juftlar.forEach(function (j, i) { k.push([j[0], i], [j[1], i]); }); k = aralash(k);
    var ochiq = [], topildi = 0, yurish = 0;
    el.innerHTML = '<h2 class="savol">' + v.s + '</h2><div class="xt-stol">' + k.map(function (_, i) { return '<button type="button" data-i="' + i + '" aria-label="' + (i + 1) + '-karta, yopiq">?</button>'; }).join('') + '</div><div class="vx" aria-live="polite"></div>';
    var bs = el.querySelectorAll('.xt-stol button'), x = el.querySelector('.vx');
    function yop(i) { bs[i].className = ''; bs[i].textContent = '?'; bs[i].setAttribute('aria-label', (i + 1) + '-karta, yopiq'); }
    Array.prototype.forEach.call(bs, function (b, i) { b.addEventListener('click', function () {
      if (b.className || topildi === v.juftlar.length) return;
      if (ochiq.length === 2) { ochiq.forEach(yop); ochiq = []; }
      b.className = 'ochiq'; b.innerHTML = k[i][0]; b.removeAttribute('aria-label'); ochiq.push(i);
      if (ochiq.length < 2) return;
      yurish++;
      if (k[ochiq[0]][1] === k[ochiq[1]][1]) {
        ochiq.forEach(function (o) { bs[o].className = 'topildi'; }); ochiq = []; topildi++;
        if (topildi === v.juftlar.length) { xabarYoz(x, 'ok', '<b>Hamma juftlik topildi!</b> Yurishlar soni: ' + yurish + '.'); ok(); }
      }
    }); });
  }
  var OYINLAR = { tartib: tartibIshla, sichqon: sichqonIshla, tugma: tugmaIshla, yol: yolIshla, xotira: xotiraIshla };

  var oyinTinglovchi = null;
  function oyinIshla(joy, a, kalit, orqaga) {
    var n = S.amal[kalit];
    document.body.classList.add('keng', 'oyinda');
    joy.innerHTML = '<div class="oyin"><iframe src="' + esc(a.url) + '" title="' + esc(a.nomi) + '" allow="fullscreen"></iframe>' +
      '<div class="oyin-past"><span id="oyinHolat">' + (n ? T('Eng yaxshi natija: {0} / {1}', n.eng, n.jami) : T('O‘yinni oxirigacha o‘ynang — natija o‘zi saqlanadi.')) + '</span>' +
      '<a class="tugma ikkinchi oyin-tol" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + T('To‘liq ekranda ochish') + '</a><a class="tugma oyin-qayt" href="' + orqaga + '">' + T('Mavzuga qaytish') + '</a>' +
      '<span class="oyin-yp">' + panelHtml(oxirgiYol) + '</span></div></div>';
    if (oyinTinglovchi) window.removeEventListener('message', oyinTinglovchi);
    oyinTinglovchi = function (e) {
      var d = e.data;
      if (!d || d.platforma !== 'amaliyot-tugadi') return;
      var fr = joy.querySelector('iframe');
      if (!fr) return;
      if (e.source ? e.source !== fr.contentWindow : e.origin !== location.origin) return;
      amalNatija(kalit, +d.ball || 0, +d.jami || 0);
      var h = document.getElementById('oyinHolat');
      if (h) h.textContent = T('Saqlandi! Natija: {0} / {1}', d.ball, d.jami) + (d.xato ? T(' ({0} ta xato)', d.xato) : T(' — xatosiz!'));
    };
    window.addEventListener('message', oyinTinglovchi);
  }

  /* ---------- O‘quvchi profili ---------- */
  var keyinYol = null;
  /* ---------- Ochiq (landing) sahifa: hali ism yozmagan mehmon uchun, Google'dan kelganlar ham shu yerga tushadi ---------- */
  var EKRANLAR = [['yigish', 'Kompyuterni yig‘'], ['tarmoq', 'Tarmoq ustasi'], ['kompyuter', 'Virtual kompyuter'], ['logo', 'LOGO laboratoriyasi']];
  var ARIZA_KIM = [['oquvchi', 'O‘rganuvchi (o‘zim uchun)'], ['ota-ona', 'Ota-ona'], ['ustoz', 'Ustoz'], ['maktab', 'Tashkilot / o‘quv markazi']];
  function arizaHtml(bot) {
    return '<section class="lnd-bolim ariza" id="ariza"><div class="ariza-ich"><div class="ariza-chap"><h2 class="lnd-sarlavha">' + T('Ariza qoldiring') + '</h2><p>' + T('Ismingiz va telefon raqamingizni qoldiring, biz Telegram yoki telefon orqali bog‘lanib, platformani ko‘rsatamiz.') + '</p>' +
      '<a class="tugma ikkinchi tg-tugma" href="' + bot + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/></svg>' + T('Telegram orqali yozish') + '</a></div>' +
      '<form class="ariza-forma" id="arizaForma" novalidate><label>' + T('Ismingiz') + '<input name="ism" required minlength="2" maxlength="60" autocomplete="name"></label>' +
      '<label>' + T('Telefon raqamingiz') + '<input name="telefon" required type="tel" inputmode="tel" autocomplete="tel" placeholder="+998 90 123 45 67" maxlength="20"></label>' +
      '<fieldset><legend>' + T('Siz kimsiz?') + '</legend><div class="kim-tanlov">' + ARIZA_KIM.map(function (k, i) { return '<label><input type="radio" name="kim" value="' + k[0] + '"' + (i ? '' : ' checked') + '><span>' + T(k[1]) + '</span></label>'; }).join('') + '</div></fieldset>' +
      '<label>' + T('Izoh (ixtiyoriy)') + '<textarea name="izoh" rows="3" maxlength="500"></textarea></label>' +
      '<input class="vh" name="sayt" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="tugma" type="submit">' + T('Ariza yuborish') + '</button><p class="ariza-izoh">' + T('Ma’lumotlaringiz faqat siz bilan bog‘lanish uchun ishlatiladi va boshqalarga berilmaydi.') + '</p><div id="arizaXabar" aria-live="polite"></div></form></div></section>';
  }
  /* ---------- Landing: nima o‘rganasiz, 14 kunlik yo‘l, taqqoslash, sertifikat, fikrlar, savollar ---------- */
  var KONIKMA = [
    ['pochta', 'Gmail ochish va xat yuborish', 'Ishga rezyume, hujjat va arizalarni pochta orqali yuborasiz.'],
    ['tg', 'Telegram kompyuterda', 'QR kod bilan kirish, fayl yuborish, begona qurilmadan chiqish.'],
    ['word', 'Word: ariza va rezyume', 'To‘g‘ri tuzilgan hujjat yozib, uni PDF qilasiz.'],
    ['excel', 'Excel: xarajat jadvali', 'Oilaviy yoki ish hisobini formulalar bilan yuritasiz.'],
    ['bulut', 'Google Drive va fayllar', 'Telefon va kompyuter o‘rtasida fayllarni yo‘qotmay saqlaysiz.'],
    ['pdf', 'PDF, skaner va printer', 'Qog‘oz hujjatni telefonda skanerlab, chop etasiz.'],
    ['davlat', 'Davlat xizmatlari', 'Onlayn ariza va to‘lovlarni xavfsiz bajarasiz.'],
    ['qalqon', 'Firibgarlikdan himoya', 'Soxta xabar, havola va «SMS kod» aldovlarini tanib olasiz.']
  ];
  var KB = {
    pochta: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
    tg: '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/>',
    word: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    excel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>',
    bulut: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9.5 4.25 4.25 0 0 0 7 18z"/>',
    pdf: '<path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
    davlat: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    qalqon: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'
  };
  function lndYangi() {
    var K0 = P.mazmun['kompyuter-0dan'], kunlar = K0 ? K0.bolimlar : [];
    var h = '<section class="lnd-bolim" id="organasiz"><h2 class="lnd-sarlavha">' + T('Nima o‘rganasiz') + '</h2><p class="lnd-tavsif">' + T('Kundalik hayotda va ishda kerak bo‘ladigan aniq ko‘nikmalar. Nazariya emas, amaliyot.') + '</p><div class="konikmalar">' +
      KONIKMA.map(function (k) { return '<div class="konikma"><span class="kn-belgi" aria-hidden="true"><svg viewBox="0 0 24 24">' + KB[k[0]] + '</svg></span><strong>' + T(k[1]) + '</strong><p>' + T(k[2]) + '</p></div>'; }).join('') + '</div></section>';
    if (kunlar.length) h += '<section class="lnd-bolim" id="yol14"><h2 class="lnd-sarlavha">' + T('14 kunlik yo‘l') + '</h2><p class="lnd-tavsif">' + T('Har kuni 20–30 daqiqa. Birinchi kun bepul, ro‘yxatdan o‘tish shart emas.') + '</p><ol class="kun-yol">' +
      kunlar.map(function (b, i) { var n = String(b.nomi).replace(/^\d+-kun:\s*/, ''); return '<li><span class="ky-kun">' + T('{0}-kun', i + 1) + '</span><span class="ky-nom">' + esc(T(n)) + '</span>' + (i ? '' : '<span class="ky-bepul">' + T('Bepul') + '</span>') + '</li>'; }).join('') +
      '</ol><div class="q-tugmalar lnd-markaz"><a class="tugma" href="#/k/kompyuter-0dan">' + T('1-kunni bepul boshlash') + ' <span aria-hidden="true">→</span></a></div></section>';
    return h;
  }
  function lndNega() {
    var r = (QULF.rejalar || [])[0], oyiga = r ? String(r.narx).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ' + T('so‘m') : '';
    var Q = [
      ['Narx', oyiga ? T('Oyiga {0}dan, hamma kurslar birga', oyiga) : T('Hamma kurslar bitta obunada'), T('Bitta kurs 500 000 so‘m va undan qimmat')],
      ['Amaliyot', T('Virtual kompyuterda o‘zingiz bajarasiz, javob darhol tekshiriladi'), T('Ko‘pincha video ko‘rasiz, amaliyot kam')],
      ['Vaqt', T('Istalgan vaqtda, telefon yoki kompyuterda'), T('Dars jadvaliga bog‘lanib qolasiz')],
      ['Natija', T('XP, yutuqlar va tekshiriladigan sertifikat'), T('Har doim ham sertifikat berilmaydi')]
    ];
    return '<section class="lnd-bolim" id="nega"><h2 class="lnd-sarlavha">' + T('Nega bu platforma?') + '</h2><p class="lnd-tavsif">' + T('O‘quv markazi yoki oddiy video kurs bilan solishtiring.') + '</p>' +
      '<div class="taqqos" role="table"><div class="tq-qator tq-bosh" role="row"><span role="columnheader"></span><span role="columnheader">' + T('Bu platformada') + '</span><span role="columnheader">' + T('Odatdagi kurslarda') + '</span></div>' +
      Q.map(function (q) { return '<div class="tq-qator" role="row"><b role="rowheader">' + T(q[0]) + '</b><span class="tq-biz" role="cell">' + q[1] + '</span><span class="tq-ular" role="cell">' + q[2] + '</span></div>'; }).join('') + '</div></section>';
  }
  function lndSertifikat() {
    return '<section class="lnd-bolim" id="sertifikat"><div class="sert-lnd"><div class="sert-namuna" aria-hidden="true"><small>' + T('Sertifikat namunasi') + '</small><b>' + T('SERTIFIKAT') + '</b><span>' + T('Ism Familiya') + '</span><em>' + T('Kompyuterni 0 dan: 14 kunlik yo‘l') + '</em><code>IP-26-XXXXXX</code></div>' +
      '<div><h2 class="lnd-sarlavha chap">' + T('Tugatsangiz, sertifikat olasiz') + '</h2><p>' + T('Kursni tugatgach, shaxsiy kabinetingizda raqamli sertifikat olasiz. Ish beruvchi yoki istalgan odam uni sayt orqali raqami bilan tekshira oladi.') + '</p>' +
      '<h3>' + T('14 kunda nima o‘rganasiz') + '</h3><ul class="sert-chiplar">' + ['Kompyuter va fayllar', 'Internet va Gmail', 'Telegram', 'Word va PDF', 'Excel', 'Google Drive', 'Davlat xizmatlari', 'Firibgarlikdan himoya', 'ChatGPT'].map(function (x) { return '<li>' + T(x) + '</li>'; }).join('') + '</ul>' +
      '<h3>' + T('Sertifikat olish uchun') + '</h3><ol class="sert-shart"><li>' + T('14 kunning har birida darsni o‘qing.') + '</li><li>' + T('Testdan kamida 80% oling va mashqni bajaring.') + '</li><li>' + T('Shaxsiy kabinetda «Sertifikat olish»ni bosing.') + '</li></ol>' +
      '<p class="sert-izoh">' + T('1-kun bepul. Qolgan kunlar va sertifikat obunada. Boshqa kurslarning ham o‘z sertifikati bor.') + '</p></div></div></section>';
  }
  function lndFikrlar() {
    var f = P.fikrlar || []; if (!f.length) return '';
    return '<section class="lnd-bolim" id="fikrlar"><h2 class="lnd-sarlavha">' + T('O‘quvchilar fikri') + '</h2><div class="fikrlar">' +
      f.map(function (x) { return '<figure class="fikr"><blockquote>«' + esc(x.matn) + '»</blockquote><figcaption>' + esc(T(x.kim)) + '</figcaption></figure>'; }).join('') + '</div></section>';
  }
  var SAVOLLAR = [
    ['Kompyuterim yo‘q. O‘rgana olamanmi?', 'Ha. Platforma telefonda ham ishlaydi, ichidagi virtual kompyuterda papka, Word va Excel bilan ishlashni mashq qilasiz.'],
    ['Oldin umuman kompyuter ishlatmaganman.', '«Kompyuterni 0 dan» kursi aynan siz uchun: sichqoncha va klaviaturadan boshlanadi, har kuni bitta kichik qadam.'],
    ['Qanday to‘layman?', 'Telegram botda rejani tanlaysiz va kartaga to‘laysiz. Chek tasdiqlangach, bot kirish kodini yuboradi.'],
    ['Obuna tugasa natijalarim yo‘qoladimi?', 'Yo‘q. Bepul qism ochiq qoladi, natijalaringiz saqlanadi. Obunani uzaytirsangiz, hammasi davom etadi.'],
    ['Bitta kodni bir nechta qurilmada ishlatsa bo‘ladimi?', 'Ha, telefon va kompyuterda. Natijalar bulutda saqlanadi, ikkalasida bir xil kabinetni ko‘rasiz.']
  ];
  function lndSavollar() {
    return '<section class="lnd-bolim" id="savollar"><h2 class="lnd-sarlavha">' + T('Ko‘p beriladigan savollar') + '</h2><div class="savollar">' +
      SAVOLLAR.map(function (q) { return '<details class="savol-j"><summary>' + T(q[0]) + '</summary><p>' + T(q[1]) + '</p></details>'; }).join('') + '</div></section>';
  }
  function landingSahifa(joy) {
    var mv = 0, am = 0; P.kurslar.forEach(function (k) { var x = kursHisob(k.id); mv += x.tayyor + x.yopiq; am += x.amaliyot; }); am = Math.max(am, QULF.amalJami || 0);
    var bot = 'https://t.me/Muhammad_otaona_Bot?start=platforma';
    var h = '<section class="lnd-qahramon"><div class="lnd-grid"><div>' +
      '<span class="q-yorliq">' + T('Kompyuterni o‘rganmoqchi bo‘lgan har bir kishi uchun') + '</span>' +
      '<h1>' + T('Kompyuterni noldan, amalda o‘rganing') + '</h1>' +
      '<p class="q-matn">' + T('Gmail, Telegram, Word, Excel, PDF va davlat xizmatlari: har kuni bitta hayotiy dars. Avval sodda tushuntiramiz, keyin virtual kompyuterda o‘zingiz bajarasiz.') + '</p>' +
      '<div class="q-tugmalar"><a class="tugma" href="#/kirish">' + T('Bepul boshlash') + ' <span aria-hidden="true">→</span></a><button type="button" class="tugma ikkinchi" data-bor="qanday">' + T('Qanday ishlaydi?') + '</button></div>' +
      '<ul class="lnd-afzal"><li>' + T('Kompyuteringiz bo‘lmasa ham bo‘ladi: telefonda virtual kompyuter ishlaydi') + '</li><li>' + T('Hech narsa o‘rnatilmaydi: brauzerda, internetsiz ham ishlaydi') + '</li><li>' + T('{0} ta kurs, {1} ta mavzu, {2} dan ortiq amaliyot', P.kurslar.length, mv, am) + '</li><li>' + T('Interfeys o‘zbek, rus va ingliz tilida') + '</li></ul>' +
      '</div><div class="lnd-karusel" aria-roledescription="carousel" aria-label="' + T('Platforma ko‘rinishi') + '"><div class="lk-ramka"><div class="lk-ekran" id="lkEkran">' +
      EKRANLAR.map(function (e, i) { var r = 'rasm/ekran-' + e[0], a = i ? 'data-' : ''; /* 1-slayddan boshqalari kerak bo‘lganda yuklanadi */ return '<figure class="lk-slayd" aria-label="' + (i + 1) + ' / ' + EKRANLAR.length + '"><picture><source media="(max-width:959px)" ' + a + 'srcset="' + r + '-800.webp"><img ' + a + 'src="' + r + '.webp" alt="' + esc(T(e[1])) + '"' + (i ? '' : ' fetchpriority="high"') + ' width="1280" height="800" decoding="async"></picture><figcaption>' + esc(T(e[1])) + '</figcaption></figure>'; }).join('') +
      '</div></div><div class="lk-nuqtalar">' + EKRANLAR.map(function (e, i) { return '<button type="button" aria-label="' + esc(T(e[1])) + '" data-i="' + i + '"' + (i ? '' : ' class="faol"') + '></button>'; }).join('') + '</div></div></div></section>';
    h += lndYangi();
    if (window.REJA) h += REJA.landing();
    h += '<section class="lnd-bolim" id="qanday"><h2 class="lnd-sarlavha">' + T('Qanday ishlaydi?') + '</h2><p class="lnd-tavsif">' + T('To‘rt qadam. Bepul sinovni hoziroq, ro‘yxatdan o‘tmasdan ochishingiz mumkin.') + '</p><ol class="qadamlar">' +
      [['Ariza qoldiring yoki botga yozing', 'Savolingiz bo‘lsa, pastdagi formani to‘ldiring yoki Telegram botga yozing. Biz siz bilan bog‘lanamiz.'],
       ['Bepul sinab ko‘ring', '«Kompyuterni 0 dan», Excel, Web (HTML), Python, Scratch/LOGO va «Ilmiy maqola yozish» kurslarining 1-darsi hamda «Kompyuter ixtirochisi» o‘yini bepul ochiq.'],
       ['Rejani tanlang', 'Telegram botda 1 oy, 3 oy yoki 1 yillik rejani tanlab to‘laysiz. To‘lov tasdiqlangach, bot kirish kodini yuboradi.'],
       ['Kod bilan kiring va o‘qing', '«Kodim bor» tugmasi orqali kodni kiriting. Natijalar, XP va yulduzlar qurilmangizda saqlanadi.']].map(function (q, i) {
        return '<li><span class="qd-raqam">' + (i + 1) + '</span><strong>' + T(q[0]) + '</strong><p>' + T(q[1]) + '</p></li>'; }).join('') + '</ol></section>';
    /* sahifaning o‘rtasida katta, yaltiroq ariza tugmasi */
    h += '<div class="lnd-ariza-orta"><a class="ariza-katta ariza-yorqin" href="#/ariza" data-bor="ariza"><strong>' + T('Ariza qoldiring') + '</strong><small>' + T('Biz Telegram yoki telefon orqali bog‘lanamiz') + '</small></a></div>';
    h += lndNega() + lndSertifikat() + lndFikrlar();
    h += '<section class="lnd-bolim" id="mavzular"><h2 class="lnd-sarlavha">' + T('Kurslar') + '</h2><section class="kurslar">' + P.kurslar.map(kursKarta).join('') + '</section></section>';
    if (!QULF.ochiq) h += '<section class="lnd-bolim" id="narxlar"><h2 class="lnd-sarlavha">' + T('Narxlar') + '</h2><p class="lnd-tavsif">' + T('Bepul sinov doim ochiq. To‘liq platforma uchun qulay rejani tanlang.') + '</p>' + QULF.narxlar() +
      QULF.oferta() + '<div class="q-tugmalar lnd-markaz"><a class="tugma ikkinchi" href="' + QULF.kodHavola + '">' + T('Kodim bor') + '</a></div></section>';
    h += lndSavollar();
    h += arizaHtml(bot);
    h += '<footer class="lnd-past"><div class="lp-ich"><div class="lp-brend"><span class="logo"><span class="logo-belgi" aria-hidden="true"><img src="rasm/belgi-192.png?v=53" alt="" width="40" height="40"></span><span class="logo-matn"><b>Pro<span>PC</span><i>.uz</i></b><small>' + esc(T(P.shior)) + '</small></span></span>' +
      '<p>' + T('Kompyuterni noldan o‘rganish uchun darslar, amaliy mashqlar va o‘yinlar platformasi. Yosh chegarasi yo‘q.') + '</p><a class="lp-tg" href="' + bot + '" target="_blank" rel="noopener">Telegram: @Muhammad_otaona_Bot</a></div>' +
      '<div><b>' + T('Platforma') + '</b><button type="button" data-bor="qanday">' + T('Qanday ishlaydi?') + '</button><button type="button" data-bor="mavzular">' + T('Kurslar') + '</button>' + (QULF.ochiq ? '' : '<button type="button" data-bor="narxlar">' + T('Narxlar') + '</button>') + '<a href="amaliyot/ixtirochi.html">' + T('Bepul o‘yin') + '</a><a href="oferta.html">' + T('Ommaviy oferta') + '</a></div>' +
      '<div><b>' + T('Til') + '</b>' + [['uz', 'O‘zbekcha'], ['ru', 'Русский'], ['en', 'English']].map(function (t) { return '<button type="button" data-tl="' + t[0] + '"' + (TIL.kod === t[0] ? ' class="faol"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div></div>' +
      '<p class="lp-muallif">' + mualliflik() + '</p></footer>' +
      '<a class="ariza-yopishqoq ariza-yorqin tugma" href="#/ariza" data-bor="ariza">' + T('Ariza qoldirish') + '</a>';
    document.body.classList.add('landingda');
    sahifa(h, '');
    document.title = T(P.nomi) + ' — ' + T('Kompyuterni noldan, amalda o‘rganing');
    Array.prototype.forEach.call(ilova.querySelectorAll('[data-bor]'), function (b) { b.addEventListener('click', function (e) { e.preventDefault(); var el = document.getElementById(b.getAttribute('data-bor')); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); });
    Array.prototype.forEach.call(ilova.querySelectorAll('[data-tl]'), function (b) { b.addEventListener('click', function () { TIL.qoy(b.getAttribute('data-tl')); }); });
    karuselUla();
    arizaUla();
    /* o‘rtadagi tugma yoki ariza shakli ko‘rinib turganda pastdagi tugma yashiriladi */
    var yop = ilova.querySelector('.ariza-yopishqoq'), az = [ilova.querySelector('.ariza-katta'), document.getElementById('ariza')], koz = [];
    if (yop && window.IntersectionObserver) { var kuz = new IntersectionObserver(function (e) { e.forEach(function (x) { koz[az.indexOf(x.target)] = x.isIntersecting; }); yop.classList.toggle('yashir', koz.indexOf(true) >= 0); }, { threshold: 0.1 }); az.forEach(function (x) { if (x) kuz.observe(x); }); }
    if (joy) { var el = document.getElementById(joy); if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 50); }
  }
  var karuselVaqt = null;
  function karuselUla() {
    var e = document.getElementById('lkEkran'); if (!e) return;
    var n = Array.prototype.slice.call(document.querySelectorAll('.lk-nuqtalar button')), joriy = 0;
    function ochSlayd(i) { var f = e.children[i]; if (!f) return; Array.prototype.forEach.call(f.querySelectorAll('[data-src],[data-srcset]'), function (x) { if (x.hasAttribute('data-srcset')) { x.setAttribute('srcset', x.getAttribute('data-srcset')); x.removeAttribute('data-srcset'); } if (x.hasAttribute('data-src')) { x.setAttribute('src', x.getAttribute('data-src')); x.removeAttribute('data-src'); } }); }
    function hammasi() { for (var k = 1; k < n.length; k++) ochSlayd(k); }
    if (document.readyState === 'complete') setTimeout(hammasi, 2500); else window.addEventListener('load', function () { setTimeout(hammasi, 2500); });
    function bor(i) { joriy = (i + n.length) % n.length; ochSlayd(joriy); ochSlayd((joriy + 1) % n.length); e.scrollTo({ left: e.clientWidth * joriy, behavior: 'smooth' }); }
    n.forEach(function (b) { b.addEventListener('click', function () { bor(+b.getAttribute('data-i')); boshla(); }); });
    e.addEventListener('scroll', function () { var i = Math.round(e.scrollLeft / Math.max(1, e.clientWidth)); ochSlayd(i); ochSlayd(i + 1); if (i !== joriy) joriy = i; n.forEach(function (b, k) { b.classList.toggle('faol', k === i); }); }, { passive: true });
    function boshla() { clearInterval(karuselVaqt); if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; karuselVaqt = setInterval(function () { if (!document.body.contains(e)) return clearInterval(karuselVaqt); bor(joriy + 1); }, 4500); }
    boshla();
  }
  function arizaUla() {
    var f = document.getElementById('arizaForma'); if (!f) return;
    var x = document.getElementById('arizaXabar');
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ism = f.ism.value.trim(), tel = f.telefon.value.replace(/[^\d+]/g, '');
      if (ism.length < 2) { x.innerHTML = '<div class="izoh yoq">' + T('Ismingizni yozing.') + '</div>'; f.ism.focus(); return; }
      if (!/^\+?\d{9,13}$/.test(tel)) { x.innerHTML = '<div class="izoh yoq">' + T('Telefon raqamini to‘liq yozing, masalan +998 90 123 45 67.') + '</div>'; f.telefon.focus(); return; }
      var b = f.querySelector('button[type=submit]'); b.disabled = true; x.innerHTML = '';
      var d = new URLSearchParams(); ['ism', 'telefon', 'izoh', 'sayt'].forEach(function (k) { d.append(k, f[k].value); });
      d.append('kim', (f.querySelector('input[name=kim]:checked') || {}).value || 'oquvchi'); d.append('til', TIL.kod);
      fetch(QULF.arizaManzil, { method: 'POST', body: d }).then(function (r) { return r.json().catch(function () { return { ok: false }; }).then(function (j) { j.kod = r.status; return j; }); }).then(function (j) {
        if (j.ok) { f.innerHTML = '<div class="ariza-ok"><span aria-hidden="true">✓</span><strong>' + T('Arizangiz qabul qilindi!') + '</strong><p>' + T('Tez orada siz bilan bog‘lanamiz. Shu orada bepul qismni sinab ko‘ring.') + '</p><a class="tugma" href="#/kirish">' + T('Bepul boshlash') + ' →</a></div>'; return; }
        b.disabled = false;
        x.innerHTML = '<div class="izoh yoq">' + (j.kod === 429 ? T('Juda ko‘p urinish. Birozdan keyin qayta yuboring yoki Telegram orqali yozing.') : T('Yuborib bo‘lmadi. Telegram orqali yozing yoki birozdan keyin qayta urinib ko‘ring.')) + '</div>';
      }).catch(function () { b.disabled = false; x.innerHTML = '<div class="izoh yoq">' + T('Yuborib bo‘lmadi. Telegram orqali yozing yoki birozdan keyin qayta urinib ko‘ring.') + '</div>'; });
    });
  }
  function kirishSahifa(xabar) {
    var ids = Object.keys(DB.oq).sort(function (a, b) { return String(DB.oq[b].oxirgi || '').localeCompare(String(DB.oq[a].oxirgi || '')); });
    var royxat = ids.map(function (id) { var o = DB.oq[id]; return '<button type="button" class="profil-tanla" data-id="' + id + '"><span class="pt-avatar" aria-hidden="true">' + esc(bosh2(o.ism)) + '</span><span class="pt-matn"><b>' + esc(o.ism) + '</b><small>' + (o.xp || 0) + ' XP</small></span><span class="pt-strelka" aria-hidden="true">→</span></button>'; }).join('');
    var mv = 0; P.kurslar.forEach(function (k) { var x = kursHisob(k.id); mv += x.tayyor + x.yopiq; });
    var h = '<section class="eshik">' +
      '<div class="eshik-fon" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="eshik-ich">' +
      '<span class="eshik-belgi" aria-hidden="true"><img src="rasm/belgi-192.png?v=53" alt="" width="68" height="68"></span>' +
      '<span class="eshik-yorliq">' + esc(T(P.nomi)) + '</span>' +
      '<h1>' + T(xabar || 'Xush kelibsiz!') + '</h1>' +
      '<p class="eshik-matn">' + T('Ismingizni yozing va o‘qishni boshlang. Natijalaringiz, XP va yulduzlaringiz shu ism bilan saqlanadi.') + '</p>' +
      '<form id="kirForm" class="eshik-forma"><label class="vh" for="ism">' + T('Ism va familiya') + '</label>' +
      '<input id="ism" required maxlength="40" autocomplete="name" enterkeyhint="go" placeholder="' + T('Ismingiz, masalan: Sardor Aliyev') + '">' +
      '<button class="tugma" type="submit">' + T('Boshlash') + ' <span aria-hidden="true">→</span></button></form>' +
      (window.GKIRISH ? GKIRISH.karta('eshik') : '') + (window.KABINET ? KABINET.kirishKarta() : '') +
      (royxat ? '<div class="eshik-royxat"><span class="eshik-kichik">' + T('Yoki shu qurilmadagi profilni tanlang') + '</span>' + royxat + '</div>' : '') +
      '<ul class="eshik-afzal"><li><b>' + P.kurslar.length + '</b>' + T('kurs') + '</li><li><b>' + mv + '</b>' + T('mavzu') + '</li><li><b>3</b>' + T('til') + '</li><li><b>✓</b>' + T('internetsiz') + '</li></ul>' +
      '<div class="eshik-muallif"><span class="em-avatar" aria-hidden="true">TM</span><span><b>Toshmatov Muhammad</b><small>' + T('Platforma muallifi') + '</small></span></div>' +
      '</div></section>';
    sahifa(h, T('Kirish'));
    document.body.classList.add('eshikda');
    document.getElementById('kirForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var ism = document.getElementById('ism').value.trim().replace(/\s+/g, ' ');
      if (!ism) return;
      var id = 'o' + Date.now().toString(36);
      DB.oq[id] = { ism: ism, yaratildi: new Date().toISOString(), dars: {}, amal: {}, tekshir: {}, xp: 0 };
      profilTanla(id);
    });
    Array.prototype.forEach.call(ilova.querySelectorAll('.profil-tanla'), function (b) { b.addEventListener('click', function () { profilTanla(b.getAttribute('data-id')); }); });
    if (window.KABINET) KABINET.kirishUla();
    if (window.GKIRISH) GKIRISH.ula();
  }
  function bosh2(ism) { return String(ism || '?').split(' ').filter(Boolean).slice(0, 2).map(function (s) { return s[0]; }).join('').toUpperCase(); }
  function profilTanla(id) {
    DB.joriy = id; S = DB.oq[id]; saqla();
    var y = keyinYol; keyinYol = null;
    if (y && y !== location.hash) location.hash = y; else yonalt();
  }
  function profilSahifa() {
    if (S === BOSH) return kirishSahifa();
    var bajarildi = 0, mavzuJami = 0, yul = 0;
    P.kurslar.forEach(function (k) { var x = kursHisob(k.id); bajarildi += x.tugadi; mavzuJami += x.tayyor; });
    Object.keys(S.amal).forEach(function (k) { yul += yulduz(S.amal[k].eng, S.amal[k].jami); });
    var h = yolak([[T('Kurslar'), '#/kurslar'], [T('Profil')]]) + '<header class="mavzu-bosh"><span class="bolim-nomi">' + T('Profil') + '</span><h1>' + esc(S.ism) + '</h1></header>' +
      '<div class="statistika"><div><b>' + (S.xp || 0) + '</b><span>XP</span></div><div><b>' + yul + ' ★</b><span>' + T('yulduz') + '</span></div><div><b>' + bajarildi + '/' + mavzuJami + '</b><span>' + T('mavzu bajarildi') + '</span></div></div>';
    P.kurslar.forEach(function (k) {
      var x = kursHisob(k.id); if (!x.tayyor) return;
      h += '<section class="bolim"><h2>' + T('{0} — {1} / {2} mavzu', esc(kNomi(k)), x.tugadi, x.tayyor) + '</h2><span class="chiziq katta"><i style="width:' + foiz(x.tugadi, x.tayyor) + '%"></i></span><ul class="natija-royxat">';
      mavzular(k.id).forEach(function (m) {
        if (!tayyor(m.t)) return;
        var am = m.t.amaliyotlar || [], bj = am.filter(function (a) { return S.amal[k.id + '/' + m.t.id + '/' + a.id]; }).length, dr = !!S.dars[k.id + '/' + m.t.id], tg = mavzuTugadi(k.id, m.t);
        h += '<li><a href="#/m/' + k.id + '/' + m.t.id + '">' + m.raqam + '. ' + esc(m.t.nomi) + '</a><span class="nat-pill' + (tg ? ' tugadi' : bj || dr ? ' boshlandi' : '') + '" title="' + T('Dars o‘qildi: {0}. Bajarilgan amaliyotlar: {1} / {2}', dr ? T('ha') : T('yo‘q'), bj, am.length) + '">' + (dr ? '📖 ' : '') + T('{0}/{1} amaliyot', bj, am.length) + (tg ? ' ✓' : '') + '</span></li>';
      });
      h += '</ul></section>';
    });
    h += QULF.profil() + '<form class="ism-ozgar" id="ismForma"><label>' + T('Ismni o‘zgartirish') + '<input name="ism" maxlength="40" required minlength="2" autocomplete="name" value="' + esc(S.ism) + '"></label><button class="tugma ikkinchi" type="submit">' + T('Saqlash') + '</button></form>' +
      '<div class="qadam-tugmalar"><button class="tugma ikkinchi" id="almashtir" type="button">' + T('Boshqa profil') + '</button><a class="tugma ikkinchi" href="#/oqituvchi">' + T('O‘qituvchi uchun natijalar') + '</a><a class="tugma ikkinchi" href="#/haqida">' + T('Platforma haqida') + '</a><button class="tugma ikkinchi xavfli" id="chiqish" type="button">' + T('Chiqish') + '</button></div><p class="ism-izoh">' + T('«Chiqish» shu qurilmada ismni yopadi va bosh sahifaga qaytaradi. Natijalaringiz o‘chmaydi: keyin shu ism bilan qayta kirsangiz, davom etasiz.') + '</p>';
    sahifa(h, S.ism);
    document.getElementById('ismForma').addEventListener('submit', function (e) { e.preventDefault(); var v = this.elements.ism.value.trim().replace(/\s+/g, ' '); if (v.length < 2) return; S.ism = v.slice(0, 40); saqla(); tepaYangila(); profilSahifa(); });
    document.getElementById('chiqish').addEventListener('click', function () { if (!confirm(T('Shu qurilmada profildan chiqasizmi? Natijalar saqlanib qoladi.'))) return; DB.joriy = null; S = BOSH; try { localStorage.setItem(KALIT, JSON.stringify(DB)); } catch (e) {} tepaYangila(); location.hash = '#/'; yonalt(); });
    document.getElementById('almashtir').addEventListener('click', function () { DB.joriy = null; S = BOSH; try { localStorage.setItem(KALIT, JSON.stringify(DB)); } catch (e) {} tepaYangila(); keyinYol = '#/'; kirishSahifa('Kim o‘qiydi?'); });
  }

  /* ---------- O‘qituvchi uchun: shu qurilmadagi barcha o‘quvchilar ---------- */
  function oqituvchiSahifa() {
    var kurslar = P.kurslar.filter(function (k) { return kursHisob(k.id).tayyor; });
    var ids = Object.keys(DB.oq).sort(function (a, b) { return (DB.oq[b].xp || 0) - (DB.oq[a].xp || 0); });
    var h = yolak([[T('Kurslar'), '#/kurslar'], [T('O‘qituvchi uchun')]]) + '<header class="mavzu-bosh"><h1>' + T('Foydalanuvchilar natijalari') + '</h1><p>' + T('Shu qurilmada o‘qigan barcha foydalanuvchilar. Natijalar faqat shu brauzerda saqlanadi.') + '</p></header>';
    if (!ids.length) { h += '<div class="tez-blok"><p>' + T('Hali hech kim o‘qimagan.') + '</p></div>'; return sahifa(h, T('O‘qituvchi uchun')); }
    h += '<div class="jadval-joy"><table class="jadval"><thead><tr><th>#</th><th>' + T('Foydalanuvchi') + '</th><th>XP</th>' + kurslar.map(function (k) { return '<th>' + esc(kNomi(k)) + '</th>'; }).join('') + '<th>' + T('O‘rtacha natija') + '</th><th>' + T('Oxirgi faollik') + '</th><th></th></tr></thead><tbody>';
    ids.forEach(function (id, i) {
      var o = DB.oq[id], eski = S; S = o;
      var b = 0, j = 0; Object.keys(o.amal).forEach(function (k) { b += o.amal[k].eng; j += o.amal[k].jami; });
      h += '<tr><td>' + (i + 1) + '</td><td>' + esc(o.ism) + '</td><td>' + (o.xp || 0) + '</td>' +
        kurslar.map(function (k) { var x = kursHisob(k.id); return '<td>' + x.tugadi + '/' + x.tayyor + '</td>'; }).join('') +
        '<td>' + (j ? foiz(b, j) + '%' : '—') + '</td><td>' + (o.oxirgi ? o.oxirgi.slice(0, 16).replace('T', ' ') : '—') + '</td><td><button type="button" class="havola-tugma ochir" data-id="' + id + '">' + T('O‘chirish') + '</button></td></tr>';
      S = eski;
    });
    h += '</tbody></table></div><div class="qadam-tugmalar"><button class="tugma" id="csv" type="button">' + T('Excel uchun yuklab olish (CSV)') + '</button></div>';
    sahifa(h, T('O‘qituvchi uchun'));
    Array.prototype.forEach.call(ilova.querySelectorAll('.ochir'), function (bt) {
      bt.addEventListener('click', function () {
        var id = bt.getAttribute('data-id');
        if (!confirm(T('{0} natijalari o‘chiriladi. Davom etasizmi?', DB.oq[id].ism))) return;
        delete DB.oq[id];
        if (DB.joriy === id) { DB.joriy = null; S = BOSH; }
        try { localStorage.setItem(KALIT, JSON.stringify(DB)); } catch (e) {}
        tepaYangila(); oqituvchiSahifa();
      });
    });
    document.getElementById('csv').addEventListener('click', function () {
      var qator = [['Foydalanuvchi', 'XP'].concat(kurslar.map(function (k) { return k.nomi + ' (mavzu)'; })).concat(['O‘rtacha natija %', 'Oxirgi faollik'])];
      ids.forEach(function (id) {
        var o = DB.oq[id], eski = S; S = o;
        var b = 0, j = 0; Object.keys(o.amal).forEach(function (k) { b += o.amal[k].eng; j += o.amal[k].jami; });
        qator.push([o.ism, o.xp || 0].concat(kurslar.map(function (k) { var x = kursHisob(k.id); return x.tugadi + '/' + x.tayyor; })).concat([j ? foiz(b, j) : '', o.oxirgi ? o.oxirgi.slice(0, 16).replace('T', ' ') : '']));
        S = eski;
      });
      var csv = '\ufeff' + qator.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'natijalar-' + new Date().toISOString().slice(0, 10) + '.csv';
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  /* Pastki qator: © yil, sayt nomi, muallif va aloqa */
  function mualliflik() { return '© 2026 PROPC.uz — ' + esc(P.muallif) + ' · <a href="https://t.me/O1ybe" target="_blank" rel="noopener">Telegram</a> · <a href="https://www.instagram.com/oybek_ustozblog/" target="_blank" rel="noopener">Instagram</a>'; }
  function topilmadi() { sahifa('<div class="tez-blok"><h1>' + T('Sahifa topilmadi') + '</h1><a class="tugma" href="#/">' + T('Bosh sahifaga') + '</a></div>', T('Sahifa topilmadi')); }

  /* ---------- Yo‘naltirish ---------- */
  function yonalt() {
    eskiTekshir();
    tarixBelgila(); panelYashir();
    document.body.classList.remove('ideda', 'ide-toliq', 'keng', 'ishda', 'vkda', 'oyinda', 'eshikda', 'landingda', 'kabinetda', 'oqishda');
    if (window.PY && PY.holat === 'tayyor') PY.toxtat();
    var h0 = location.hash, q = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    if (q[0] === 'gkirish' && q[1] && window.GKIRISH) return GKIRISH.bilet(q[1]);
    if (oyinTinglovchi && q[0] !== 'a') { window.removeEventListener('message', oyinTinglovchi); oyinTinglovchi = null; }
    /* bepul vositalar kirishsiz ham ochiladi: o‘quvchi test havolasini bosganda darhol savollar chiqsin */
    if (S === BOSH && q[0] !== 'oqituvchi' && q[0] !== 'asboblar') {
      if (!q.length || q[0] === 'haqida') return landingSahifa();
      if (q[0] === 'ariza') return landingSahifa('ariza');
      if (q[0] === 'kirish') { keyinYol = '#/'; return kirishSahifa(); }
      keyinYol = location.hash || '#/'; return kirishSahifa();
    }
    /* Telegram’dan «Google orqali kirish» shu yerga keladi: hisob hali bog‘lanmagan bo‘lsa, kirish sahifasi ko‘rsatiladi */
    if (q[0] === 'kirish') { if (S.gid) { location.replace('#/'); return; } keyinYol = '#/'; return kirishSahifa(); }
    if (q[0] === 'haqida') return landingSahifa();
    if (q[0] === 'ariza') { sahifa(yolak([[T('Bosh sahifa'), '#/'], [T('Ariza qoldiring')]]) + arizaHtml('https://t.me/Muhammad_otaona_Bot?start=platforma'), T('Ariza qoldiring')); arizaUla(); return; }
    if (!q.length) boshSahifa();
    else if (q[0] === 'k' && ICHKI[q[1]]) { location.replace('#/k/' + ICHKI[q[1]] + '/excel'); return; }
    else if (/^[kma]$/.test(q[0]) && q[1] && window.NZ && (NZ.kerak(q[1]) || (q[0] === 'k' && q[1] === 'kompyuter-savodxonligi' && NZ.kerak('excel')))) { ilova.innerHTML = '<div class="nz-yuklash"><span></span>' + T('Yuklanmoqda…') + '</div>'; NZ.yukla(NZ.kerak(q[1]) ? q[1] : 'excel', function () { if (location.hash === h0) yonalt(); }); return; }
    else if (q[0] === 'k' && q[1]) kursSahifa(q[1], q[2]);
    else if (q[0] === 'kompyuter') vkSahifa(q[1], '#/amaliyot');
    else if (q[0] === 'kurslar') kurslarSahifa();
    else if (q[0] === 'amaliyot') amaliyotBolimi();
    else if (q[0] === 'oyinlar') oyinlarSahifa();
    else if (q[0] === 'lab' && LABLAR[q[1]]) labSahifa(q[1]);
    else if (q[0] === 'm' && q[2]) mavzuSahifa(q[1], q[2], q[3]);
    else if (q[0] === 'a' && q[3]) amaliyotSahifa(q[1], q[2], q[3], q[4]);
    else if (q[0] === 'profil' || q[0] === 'natijalar' || q[0] === 'kabinet') { if (window.KABINET) KABINET.sahifa(); else profilSahifa(); }
    else if (q[0] === 'oqituvchi') oqituvchiSahifa();
    else if (q[0] === 'yangiliklar') yangiliklarSahifa();
    else if (q[0] === 'lugat' && window.LUGATSAHIFA) LUGATSAHIFA(q[1]);
    else if (q[0] === 'imtihon' && window.IMTIHON) IMTIHON.sahifa();
    else if (q[0] === 'qanday' && window.QANDAYSAHIFA) QANDAYSAHIFA.sahifa(q[1]);
    else if (q[0] === 'maqola' && window.MAQOLA) MAQOLA.sahifa(q[1]);
    else if (/^(ilmiy|mavzular|namuna|loyihalar|kursishi)$/.test(q[0]) && window.ILMIY) ILMIY.sahifa(q);
    else if (/^(tahlil|sxema|jurnal)$/.test(q[0]) && window.TAHLIL) TAHLIL.sahifa(q[0]);
    else if (q[0] === 'formatlash' && window.FORMATLASH) FORMATLASH.sahifa();
    else if (q[0] === 'tuzatish' && window.IMLO) IMLO.sahifa();
    else if (q[0] === 'materiallar' && window.MATERIALLAR) MATERIALLAR.sahifa();
    else if (q[0] === 'tekshiruv' && window.ORIGINALLIK) ORIGINALLIK.sahifa(q[1]);
    else if (q[0] === 'yozamiz' && window.YOZAMIZ) YOZAMIZ.sahifa(q);
    else if (q[0] === 'asboblar') asbobSahifa(q, h0);
    else topilmadi();
  }
  /* «Bepul vositalar» alohida fayl: faqat ochilganda yuklanadi, bosh sahifani sekinlatmaydi */
  function asbobSahifa(q, h0) {
    if (window.ASBOBLAR) return ASBOBLAR.sahifa(q);
    ilova.innerHTML = '<div class="nz-yuklash"><span></span>' + T('Yuklanmoqda…') + '</div>';
    var v = (document.querySelector('script[src*="js/ilova.js"]') || { src: '' }).src.split('?')[1], qosh = v ? '?' + v : '';
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/asboblar.css' + qosh; document.head.appendChild(l);
    var s = document.createElement('script'); s.src = 'js/asboblar.js' + qosh;
    s.onload = function () { if (location.hash === h0 && window.ASBOBLAR) ASBOBLAR.sahifa(q); };
    s.onerror = function () { s.remove(); l.remove(); if (location.hash === h0) ilova.innerHTML = '<div class="tez-blok"><strong>' + T('Sahifa to‘liq yuklanmadi. Internetni tekshirib, qayta yuklang.') + '</strong><button type="button" class="tugma" onclick="location.reload()">' + T('Qayta yuklash') + '</button></div>'; };
    document.head.appendChild(s);
  }
  /* ---------- Tepa panel: til tanlash va bildirishnomalar ---------- */
  var OQILGAN = 'platforma-xabar-oqilgan';
  function oqilgan() { try { return JSON.parse(localStorage.getItem(OQILGAN)) || []; } catch (e) { return []; } }
  var serverXabar = [];
  function xabarlar() {
    return serverXabar.concat(window.XABARLAR || []).filter(function (x) { return x && x.id; })
      .sort(function (a, b) { return String(b.sana || '').localeCompare(String(a.sana || '')); });
  }
  function xabarHavola(x, ich, cls) {
    var h = String(x.havola || '');
    if (/^#\//.test(h)) return '<a class="' + cls + '" href="' + esc(h) + '">' + ich + '</a>';
    if (/^https?:\/\//.test(h)) return '<a class="' + cls + '" href="' + esc(h) + '" target="_blank" rel="noopener">' + ich + '</a>';
    if (/^[\w-]+\.html$/.test(h)) return '<a class="' + cls + '" href="' + h + '">' + ich + '</a>'; /* saytdagi alohida sahifa */
    return '';
  }
  /* Bot orqali qo‘shilgan e’lonlar (/pxabar) — internet bo‘lsa olinadi */
  (function () {
    if (!window.fetch || !QULF.xabarManzil) return;
    var t = window.AbortController ? new AbortController() : null; if (t) setTimeout(function () { t.abort(); }, 8000);
    fetch(QULF.xabarManzil, { cache: 'no-store', signal: t ? t.signal : undefined }).then(function (r) { return r.ok ? r.json() : []; }).then(function (d) {
      if (!d || !d.length) return;
      serverXabar = d.filter(function (x) { return x && x.id; }).map(function (x) { return { id: 's-' + x.id, sana: x.sana, sarlavha: String(x.sarlavha || ''), matn: String(x.matn || ''), havola: String(x.havola || '') }; });
      qongiroqYangila();
      if (!(location.hash || '#/').replace(/^#\/?/, '') && S !== BOSH) eLonChiz();
    }).catch(function () {});
  })();
  function sanaYoz(s) { var d = String(s || '').split('-'); return d.length === 3 ? d[2] + '.' + d[1] + '.' + d[0] : ''; }
  function qongiroqYangila() {
    var oq = oqilgan(), n = xabarlar().filter(function (x) { return oq.indexOf(x.id) < 0; }).length, b = document.getElementById('qbSon');
    if (!b) return;
    b.hidden = !n; b.textContent = n > 9 ? '9+' : n;
    document.getElementById('qongiroq').classList.toggle('bor', n > 0);
  }
  function panelChiz() {
    var pn = document.getElementById('xabarPanel'), oq = oqilgan(), l = xabarlar();
    pn.innerHTML = '<div class="xp-bosh"><strong>' + T('Bildirishnomalar') + '</strong><button type="button" class="xp-yop" aria-label="' + T('Yopish') + '">×</button></div>' +
      (l.length ? '<ul class="xp-royxat">' + l.map(function (x) {
        var yangi = oq.indexOf(x.id) < 0, ich = '<span class="xp-nuqta' + (yangi ? ' yangi' : '') + '" aria-hidden="true"></span><span class="xp-matn"><span class="xp-sana">' + sanaYoz(x.sana) + (yangi ? ' · <b>' + T('Yangi') + '</b>' : '') + '</span><strong>' + esc(TIL.matn(x.sarlavha)) + '</strong><span>' + esc(TIL.matn(x.matn)) + '</span></span>';
        return '<li>' + (xabarHavola(x, ich, '') || '<div>' + ich + '</div>') + '</li>';
      }).join('') + '</ul><a class="xp-hammasi" href="#/yangiliklar">' + T('Barcha yangiliklar') + ' →</a>' : '<p class="xp-bosh-yoq">' + T('Yangi bildirishnoma yo‘q') + '</p>');
    pn.querySelector('.xp-yop').addEventListener('click', function () { panel(false); });
  }
  function panel(och) {
    var pn = document.getElementById('xabarPanel'), q = document.getElementById('qongiroq');
    if (!pn) return;
    if (och === undefined) och = pn.hidden;
    if (och) {
      panelChiz(); pn.hidden = false; q.setAttribute('aria-expanded', 'true');
      try { localStorage.setItem(OQILGAN, JSON.stringify(xabarlar().map(function (x) { return x.id; }))); } catch (e) {}
      qongiroqYangila(); eLonChiz();
    } else { pn.hidden = true; q.setAttribute('aria-expanded', 'false'); }
  }
  function tepaMatn() {
    document.querySelectorAll('[data-nomi]').forEach(function (e) { e.textContent = T(P.nomi); });
    document.querySelectorAll('[data-shior]').forEach(function (e) { e.textContent = T(P.shior); });
    document.querySelectorAll('[data-muallif]').forEach(function (e) { e.innerHTML = mualliflik(); });
    document.querySelectorAll('[data-oferta]').forEach(function (e) { e.textContent = T('Ommaviy oferta'); });
    document.querySelectorAll('#tilTanla [data-til]').forEach(function (b) { var f = b.getAttribute('data-til') === TIL.kod; b.classList.toggle('faol', f); b.setAttribute('aria-pressed', f ? 'true' : 'false'); });
    var tt = document.getElementById('tilTanla'); if (tt) tt.setAttribute('aria-label', T('Interfeys tili'));
    var q = document.getElementById('qongiroq'); if (q) q.setAttribute('aria-label', T('Bildirishnomalar'));
    tepaYangila(); qongiroqYangila();
  }
  document.querySelectorAll('#tilTanla [data-til]').forEach(function (b) { b.addEventListener('click', function () { TIL.qoy(b.getAttribute('data-til')); }); });
  document.addEventListener('til-ozgardi', function () { tepaMatn(); var pn = document.getElementById('xabarPanel'); if (pn && !pn.hidden) panelChiz(); if (!document.body.classList.contains('vkda')) yonalt(); });
  (function () {
    var q = document.getElementById('qongiroq'); if (!q) return;
    q.addEventListener('click', function (e) { e.stopPropagation(); panel(); });
    document.addEventListener('click', function (e) { var pn = document.getElementById('xabarPanel'); if (pn && !pn.hidden && !pn.contains(e.target)) panel(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') panel(false); });
    window.addEventListener('hashchange', function () { panel(false); });
  })();
  tepaMatn();
  /* Shaxsiy kabinet (js/kabinet.js) uchun ichki ma’lumot */
  window.PLATFORMA_ICH = {
    get S() { return S; }, BOSH: BOSH, DB: DB, saqla: saqla, tanla: profilTanla, sahifa: sahifa, yolak: yolak, esc: esc,
    kursHisob: kursHisob, mavzular: mavzular, kNomi: kNomi, yulduz: yulduz, yulduzHtml: yulduzHtml, foiz: foiz,
    kursTop: kursTop, mavzuTop: mavzuTop, tayyor: tayyor, qulfli: qulfli, navbat: navbat, otdi: otdi, mavzuTugadi: mavzuTugadi, asosiyTest: asosiyTest, amalN: amalN,
    yonalt: function () { yonalt(); }, tepaYangila: tepaYangila, kirish: kirishSahifa, eskiTekshir: eskiTekshir,
    chiq: function () { DB.joriy = null; S = BOSH; keyinYol = '#/'; try { localStorage.setItem(KALIT, JSON.stringify(DB)); } catch (e) {} tepaYangila(); }
  };
  QULF.boshla(function () { window.addEventListener('hashchange', yonalt); if (window.KABINET) KABINET.boshla(); yonalt(); });

  /* Bitta video qo‘yilsa, boshqalari to‘xtaydi */
  document.addEventListener('play', function (e) {
    document.querySelectorAll('video').forEach(function (v) { if (v !== e.target) v.pause(); });
  }, true);

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
