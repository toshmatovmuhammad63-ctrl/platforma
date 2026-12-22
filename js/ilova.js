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
  function saqla() {
    if (S === BOSH) return;
    S.oxirgi = new Date().toISOString();
    try { localStorage.setItem(KALIT, JSON.stringify(DB)); } catch (e) {}
    tepaYangila();
  }
  function xpQosh(n) { if (n > 0) { S.xp = (S.xp || 0) + n; xpXabar(n); } }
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
    e.innerHTML = S === BOSH ? '<span class="matni">Kirish</span>' : '<span class="xp-chip">' + (S.xp || 0) + ' XP</span><span class="matni">' + esc(S.ism) + '</span>';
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
    l.forEach(function (x) { if (x.t.yopiq) yo++; if (tayyor(x.t)) { tay++; am += amalSoni(x.t); sv += savolSoni(x.t); if (mavzuTugadi(kid, x.t)) tug++; } });
    return { jami: l.length, yopiq: yo, tayyor: tay, tugadi: tug, amaliyot: am, savol: sv };
  }
  function aralash(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function foiz(a, b) { return b ? Math.round(a * 100 / b) : 0; }

  var BELGI = {
    kompyuter: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    bloklar: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="11" height="6" rx="2"/><rect x="8" y="12" width="13" height="7" rx="2"/></svg>',
    web: '<svg viewBox="0 0 24 24"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></svg>',
    python: '<svg viewBox="0 0 24 24"><path d="M12 3c-4 0-4 2-4 3v2h4v1H6c-2 0-3 1.5-3 4s1 4 3 4h2v-3c0-1.5 1-2.5 2.5-2.5h3c1.5 0 2.5-1 2.5-2.5V6c0-1.5-1.5-3-4-3z"/><path d="M12 21c4 0 4-2 4-3v-2h-4v-1h6c2 0 3-1.5 3-4s-1-4-3-4h-2"/></svg>',
    mantiq: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 8l3.5 8M16.5 8L13 16M8.5 6h7"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 7V4M9 12h.01M15 12h.01M9.5 15h5"/></svg>',
    kichik: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><path d="M6 20l6-6 6 6"/></svg>',
    klaviatura: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>'
  };
  function belgi(k) { return '<span class="belgi" style="--r:' + k.rang + '">' + (BELGI[k.belgi] || BELGI.kompyuter) + '</span>'; }

  function sahifa(html, sarlavha) {
    ilova.innerHTML = html;
    document.title = (sarlavha ? sarlavha + ' — ' : '') + P.nomi;
    window.scrollTo(0, 0);
    var h = ilova.querySelector('h1');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  function yolak(qismlar) {
    return '<nav class="yolak" aria-label="Yo‘l">' + qismlar.map(function (q, i) {
      return i < qismlar.length - 1 ? '<a href="' + q[1] + '">' + esc(q[0]) + '</a><span aria-hidden="true">›</span>' : '<span>' + esc(q[0]) + '</span>';
    }).join('') + '</nav>';
  }

  /* ---------- Amaliy ishlar: kurs va bosh sahifa tepasida ko‘rinadigan katta kartalar ---------- */
  var AMALIY = { oyin: 'O‘ynash', kod: 'Kod yozish', pykod: 'Kod yozish', logo: 'Chizish', yozish: 'Yozish', vk: 'Boshlash' };
  function amaliyKarta(kid, t, a) {
    var n = S.amal[kid + '/' + t.id + '/' + a.id];
    return '<a class="ish-karta ish-' + a.tur + '" href="#/a/' + kid + '/' + t.id + '/' + a.id + '"><span class="ish-rasm" aria-hidden="true">' + (ISH_RASM[a.id] || ISH_RASM[a.tur] || '') + '</span><span class="ish-matn"><strong>' + esc(a.nomi) + '</strong><small>' + esc(/^(oyin|vk)$/.test(a.tur) && a.izoh || t.nomi) + '</small><b class="ish-tugma">' + (n ? '✓ ' + n.eng + ' / ' + n.jami : '▶ ' + AMALIY[a.tur]) + '</b></span></a>';
  }
  function amaliylar(kid, turlar) { var r = []; mavzular(kid).forEach(function (x) { (x.t.amaliyotlar || []).forEach(function (a) { if (turlar.indexOf(a.tur) >= 0) r.push(amaliyKarta(kid, x.t, a)); }); }); return r; }
  var ISH_RASM = (function () {
    function s(x) { return '<svg viewBox="0 0 96 72">' + x + '</svg>'; }
    var kl = ''; for (var i = 0; i < 21; i++) kl += '<rect x="' + (12 + i % 7 * 10.6) + '" y="' + (22 + Math.floor(i / 7) * 11) + '" width="8.4" height="8.4" rx="1.6" fill="' + ['#fecaca', '#fde68a', '#bbf7d0', '#bfdbfe', '#ddd6fe', '#fbcfe8', '#fed7aa'][i % 7] + '"/>';
    var kod = function (r) { return s('<rect x="8" y="8" width="80" height="56" rx="6" fill="#0f172a"/><circle cx="16" cy="16" r="2.4" fill="#f87171"/><circle cx="23" cy="16" r="2.4" fill="#fbbf24"/><circle cx="30" cy="16" r="2.4" fill="#4ade80"/><path d="M16 28h20M16 37h34M24 46h26M16 55h14" stroke="' + r + '" stroke-width="4" stroke-linecap="round"/><path d="M42 28h16M58 46h12" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>'); };
    return {
      oyin: s('<rect x="18" y="3" width="60" height="66" rx="5" fill="#0f172a"/><rect x="23" y="8" width="36" height="46" rx="2" fill="#0f5a52"/><circle cx="40" cy="22" r="10" fill="#334155" stroke="#cbd5e1" stroke-width="2"/><path d="M40 14v16M32 22h16" stroke="#cbd5e1" stroke-width="2"/><rect x="53" y="12" width="3" height="22" fill="#dc2626"/><rect x="21" y="38" width="34" height="8" rx="1" fill="#475569" stroke="#22d3ee"/><circle cx="69" cy="17" r="6" fill="#475569"/><circle cx="69" cy="32" r="6" fill="#475569"/><rect x="23" y="57" width="24" height="9" fill="#64748b"/>'),
      portlar: s('<rect x="30" y="4" width="54" height="64" rx="4" fill="#475569"/><rect x="38" y="12" width="16" height="8" fill="#2563eb"/><rect x="38" y="26" width="16" height="14" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/><circle cx="46" cy="50" r="5" fill="#4ade80"/><circle cx="68" cy="24" r="10" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><path d="M4 60C20 60 14 33 36 33" stroke="#2563eb" stroke-width="5" fill="none"/><path d="M4 68C28 70 24 50 40 50" stroke="#16a34a" stroke-width="4" fill="none"/>'),
      'kirit-chiqar': s('<rect x="4" y="38" width="27" height="28" rx="4" fill="#0f766e"/><rect x="35" y="38" width="27" height="28" rx="4" fill="#6d28d9"/><rect x="66" y="38" width="27" height="28" rx="4" fill="#b45309"/><path d="M10 52h14m-5-5l5 5-5 5M73 52h14m-5-5l5 5-5 5M42 48h13M55 56H42" stroke="#fde047" stroke-width="3" fill="none"/><rect x="30" y="8" width="36" height="20" rx="3" fill="#334155"/><path d="M35 14h26M35 20h26" stroke="#e2e8f0" stroke-width="3" stroke-dasharray="4 2"/>'),
      tarmoq: s('<circle cx="48" cy="16" r="11" fill="#0f766e"/><rect x="8" y="46" width="22" height="16" rx="3" fill="#2563eb"/><rect x="37" y="46" width="22" height="16" rx="3" fill="#7c3aed"/><rect x="66" y="46" width="22" height="16" rx="3" fill="#b45309"/><path d="M48 27v19M48 36H19v10M48 36h29v10" stroke="#475569" stroke-width="3" fill="none"/><path d="M42 16q6-6 12 0" stroke="#fff" stroke-width="3" fill="none"/>'),
      'sahifa-qur': s('<rect x="12" y="5" width="72" height="62" rx="5" fill="#fff" stroke="#475569" stroke-width="2"/><rect x="17" y="11" width="62" height="10" fill="#0f766e"/><rect x="17" y="24" width="42" height="28" fill="#c4b5fd"/><rect x="62" y="24" width="17" height="28" fill="#fbbf24"/><rect x="17" y="55" width="62" height="7" fill="#334155"/>'),
      yomgir: s('<rect width="96" height="72" rx="8" fill="#17505c"/><path d="M28 8c4 9 12 13 12 21a12 11 0 0 1-24 0c0-8 8-12 12-21ZM66 24c4 9 12 13 12 21a12 11 0 0 1-24 0c0-8 8-12 12-21Z" fill="#bae6fd"/><text x="28" y="35" font-size="13" font-weight="800" text-anchor="middle" fill="#0b2b33">A</text><text x="66" y="51" font-size="13" font-weight="800" text-anchor="middle" fill="#0b2b33">J</text>'),
      kod: kod('#f87171'), pykod: kod('#60a5fa'),
      logo: s('<rect x="6" y="5" width="84" height="62" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="2"/><path d="M48 12L72 54H24Z" fill="none" stroke="#0f766e" stroke-width="3"/><path d="M48 5l7 14H41Z" fill="#f59e0b"/>'),
      vk: s('<rect x="8" y="4" width="80" height="52" rx="5" fill="#0f172a"/><rect x="12" y="8" width="72" height="44" fill="#2f8f9d"/><rect x="30" y="14" width="46" height="30" rx="2" fill="#fff"/><rect x="30" y="14" width="46" height="7" fill="#0f766e"/><path d="M17 14h8v7h-8ZM17 26h8v7h-8Z" fill="#fbbf24"/><path d="M40 56h16l3 10H37Z" fill="#475569"/>'),
      yozish: s('<rect x="6" y="14" width="84" height="50" rx="6" fill="#334155"/>' + kl)
    };
  })();

  /* ---------- Bosh sahifa ---------- */
  function boshSahifa() {
    var h = '<section class="qahramon">' + (S !== BOSH ? '<p class="salom">Salom, <b>' + esc(S.ism) + '</b>! Sizda <b>' + (S.xp || 0) + ' XP</b>.</p>' : '') + '<h1>' + esc(P.nomi) + '</h1><p>' + esc(P.shior) + ' Kursni tanlang, mavzuni o‘qing va amaliyotlarni bajaring. Natijalaringiz shu qurilmada saqlanadi.</p>' +
      '<label class="qidiruv"><span class="vh">Mavzu qidirish</span><input id="qidir" type="search" placeholder="Mavzu qidirish, masalan: protsessor" autocomplete="off"></label><div id="topildi"></div></section>';
    var oy = []; P.kurslar.forEach(function (k) { oy = oy.concat(amaliylar(k.id, ['oyin'])); });
    h += QULF.karta() + vkKarta();
    h += '<section class="ishlar" id="lablar"><h2>Laboratoriyalar</h2><div class="ish-royxat">' + Object.keys(LABLAR).map(labKarta).join('') + '</div></section>';
    if (oy.length) h += '<section class="ishlar" id="oyinlar"><h2>O‘yinlar</h2><div class="ish-royxat">' + oy.join('') + '</div></section><h2 class="kurslar-nomi">Kurslar</h2>';
    h += '<section class="kurslar" aria-label="Kurslar">';
    P.kurslar.forEach(function (k) {
      var x = kursHisob(k.id), bor = x.tayyor > 0;
      h += '<a class="kurs-karta' + (bor ? '' : ' tez') + '" href="#/k/' + k.id + '">' + belgi(k) +
        '<span class="kk-matn"><strong>' + esc(k.nomi) + '</strong><small>' + esc(k.tavsif) + '</small>' +
        (bor ? '<span class="kk-son">' + (x.yopiq ? (x.tayyor + x.yopiq) + ' ta mavzu, ' + x.tayyor + ' tasi bepul · ' : x.tayyor + ' ta mavzu · ') + x.amaliyot + ' ta amaliyot · ' + x.savol + ' ta savol</span>' +
          '<span class="chiziq" aria-label="' + foiz(x.tugadi, x.tayyor) + '% bajarildi"><i style="width:' + foiz(x.tugadi, x.tayyor) + '%"></i></span>'
          : '<span class="nishon">Tez kunda</span>') +
        '</span><span class="kk-strelka" aria-hidden="true">→</span></a>';
    });
    h += '</section>';
    sahifa(h, '');
    var inp = document.getElementById('qidir'), out = document.getElementById('topildi');
    inp.addEventListener('input', function () {
      var q = inp.value.trim().toLowerCase();
      if (q.length < 2) { out.innerHTML = ''; return; }
      var r = [];
      P.kurslar.forEach(function (k) { mavzular(k.id).forEach(function (x) { if ((tayyor(x.t) || x.t.yopiq) && (x.t.nomi + ' ' + (x.t.qisqa || '')).toLowerCase().indexOf(q) >= 0) r.push('<a href="#/m/' + k.id + '/' + x.t.id + '">' + (x.t.yopiq ? '🔒 ' : '') + esc(x.t.nomi) + ' <small>' + esc(k.nomi) + '</small></a>'); }); });
      out.innerHTML = r.length ? '<div class="topildi">' + r.slice(0, 12).join('') + '</div>' : '<p class="bosh">Hech narsa topilmadi.</p>';
    });
  }

  /* ---------- Laboratoriyalar: erkin ishlash ---------- */
  var LABLAR = { python: ['Python laboratoriyasi', 'Istalgan dasturni yozing va ishga tushiring.', 'pythonErkin', 'pykod', 'python'], web: ['Web laboratoriyasi', 'HTML, CSS va JavaScript yozing — sahifa yonida jonli ko‘rinadi.', 'webErkin', 'kod', 'web'], logo: ['LOGO laboratoriyasi', 'Toshbaqaga buyruq bering — u chizib ko‘rsatadi.', 'logoErkin', 'logo', 'scratch-logo'] };
  function labKarta(l) { var q = LABLAR[l]; return '<a class="ish-karta lab-karta" href="#/lab/' + l + '"><span class="ish-rasm" aria-hidden="true">' + ISH_RASM[q[3]] + '</span><span class="ish-matn"><strong>' + q[0] + '</strong><small>' + q[1] + '</small><b class="ish-tugma">▶ Ochish</b></span></a>'; }
  /* ---------- Virtual kompyuter: butun ekranni egallaydi ---------- */
  function vkKarta() { var b = VK.VAZIFALAR.filter(function (v) { return S.amal[P.vk[v.id]]; }).length; return '<a class="vk-karta" href="#/kompyuter"><span class="vk-kr" aria-hidden="true"><svg viewBox="0 0 220 150"><rect x="6" y="4" width="208" height="122" rx="10" fill="#0f172a"/><rect x="13" y="11" width="194" height="108" fill="#2f8f9d"/><path d="M13 90l40-30 30 22 40-38 36 34 48-28v69H13Z" fill="#245a66"/><rect x="58" y="24" width="112" height="70" rx="4" fill="#fff"/><path d="M58 28a4 4 0 0 1 4-4h104a4 4 0 0 1 4 4v9H58Z" fill="#0f766e"/><path d="M66 48h96M66 58h96M66 68h96M66 78h96M90 42v46M116 42v46M142 42v46" stroke="#94a3b8"/><rect x="117" y="59" width="24" height="8" fill="#86efac"/><path d="M20 20h12v10H20ZM20 40h12v10H20ZM20 60h12v10H20Z" fill="#fbbf24"/><rect x="13" y="109" width="194" height="10" fill="#0f172a"/><path d="M90 126h40l6 18H84Z" fill="#334155"/></svg></span><span><strong>Virtual kompyuter</strong><small>Papkalar, matn, elektron jadval, Python, rasm va kalkulyator. ' + VK.VAZIFALAR.length + ' ta topshiriq o‘zi tekshiriladi.' + (b ? ' Bajarildi: ' + b + '.' : '') + '</small><b>▶ Kompyuterni yoqish</b></span></a>'; }
  function vkSahifa(id, orqaga) {
    document.body.classList.add('vkda'); sahifa('<h1 class="vh">Virtual kompyuter</h1><div id="vk"></div>', 'Virtual kompyuter');
    VK.och(document.getElementById('vk'), { profil: DB.joriy, vazifa: P.vk[id] ? id : null, natija: function (v) { return !!S.amal[P.vk[v]]; }, tugadi: function (v, n) { amalNatija(P.vk[v], n, n); }, chiq: function () { if (document.fullscreenElement) document.exitFullscreen(); location.hash = orqaga; } });
  }
  function labSahifa(l) {
    var q = LABLAR[l], k = kursTop(q[4]), t = LAB.temp; LAB.temp = {};
    document.body.classList.add('keng', 'ishda');
    sahifa(yolak([['Kurslar', '#/'], [k.nomi, '#/k/' + q[4]], [q[0]]]) + '<header class="mavzu-bosh"><h1>' + q[0] + '</h1></header>' + (t.yol ? '<p><a class="tugma ikkinchi" href="' + t.yol + '">← Darsga qaytish</a></p>' : '') + '<div id="lab"></div>', q[0]);
    LAB[q[2]](document.getElementById('lab'), t.kod);
  }

  /* ---------- Kurs sahifasi ---------- */
  function kursSahifa(kid) {
    var k = kursTop(kid);
    if (!k) return topilmadi();
    var m = mazmun(kid), x = kursHisob(kid);
    var h = yolak([['Kurslar', '#/'], [k.nomi]]) + '<header class="kurs-bosh">' + belgi(k) + '<div><h1>' + esc(k.nomi) + '</h1><p>' + esc(k.tavsif) + '</p></div></header>';
    if (!m || !x.tayyor) {
      h += '<div class="tez-blok"><strong>Bu kurs tayyorlanmoqda.</strong><p>Darslar tez orada qo‘shiladi. Hozircha boshqa kurslarni o‘qib turing.</p><a class="tugma" href="#/">Kurslarga qaytish</a></div>';
      return sahifa(h, k.nomi);
    }
    h += '<div class="statistika"><div><b>' + x.tayyor + '</b><span>mavzu</span></div><div><b>' + x.amaliyot + ' / ' + x.savol + '</b><span>amaliyot / savol</span></div><div><b>' + foiz(x.tugadi, x.tayyor) + '%</b><span>bajarildi</span></div></div>';
    var ish = amaliylar(kid, ['oyin']).concat(amaliylar(kid, ['pykod', 'kod', 'logo', 'yozish', 'vk']));
    Object.keys(LABLAR).forEach(function (l) { if (LABLAR[l][4] === kid) ish.unshift(labKarta(l)); });
    if (kid === 'kompyuter-savodxonligi') h += vkKarta();
    if (ish.length) h += '<section class="ishlar" id="ishlar"><h2>Amaliy ishlar</h2><div class="ish-royxat">' + ish.map(function (z, i) { return i < 6 ? z : z.replace('class="ish-karta', 'hidden class="ish-karta'); }).join('') + '</div>' + (ish.length > 6 ? '<button type="button" class="tugma ikkinchi" id="ishYana">Hammasini ko‘rsatish (' + ish.length + ')</button>' : '') + '</section>';
    h += QULF.karta();
    var n = 0;
    m.bolimlar.forEach(function (b) {
      h += '<section class="bolim"><h2>' + esc(b.nomi) + '</h2><ol class="mavzu-royxat">';
      b.mavzular.forEach(function (t) {
        n++;
        var tug = mavzuTugadi(kid, t), ty = tayyor(t);
        h += '<li><a class="' + (tug ? 'tugagan' : '') + (ty ? '' : ' tez') + '" href="#/m/' + kid + '/' + t.id + '"><span class="raqam">' + n + '</span><span class="mn">' + esc(t.nomi) +
          (ty ? '<small>' + amalSoni(t) + ' ta amaliyot</small>' : t.yopiq ? '<small>🔒 To‘liq platformada</small>' : '<small>Tez kunda</small>') + '</span>' + (tug ? '<span class="belgi-ok" aria-label="Bajarildi">✓</span>' : '') + '</a></li>';
      });
      h += '</ol></section>';
    });
    sahifa(h, k.nomi);
    var yana = document.getElementById('ishYana');
    if (yana) yana.addEventListener('click', function () { Array.prototype.forEach.call(document.querySelectorAll('.ish-karta[hidden]'), function (e) { e.hidden = false; }); yana.remove(); });
  }

  /* ---------- Mavzu sahifasi: dars (bir vaqtda bitta g‘oya) va amaliyotlar ---------- */
  var qadamXotira = {};
  function mavzuSahifa(kid, mid) {
    var k = kursTop(kid), x = mavzuTop(kid, mid);
    if (!k || !x) return topilmadi();
    var t = x.t, kalit = kid + '/' + mid;
    var h = yolak([['Kurslar', '#/'], [k.nomi, '#/k/' + kid], [x.raqam + '-mavzu']]);
    h += '<header class="mavzu-bosh"><span class="bolim-nomi">' + esc(x.bolim.nomi) + '</span><h1>' + x.raqam + '. ' + esc(t.nomi) + '</h1>' + (t.qisqa ? '<p>' + esc(t.qisqa) + '</p>' : '') + '</header>';
    var ishl = (t.amaliyotlar || []).filter(function (a) { return AMALIY[a.tur]; });
    if ((tayyor(t) || t.yopiq) && ishl.length) h += '<section class="ishlar" aria-label="Amaliy ish"><div class="ish-royxat">' + ishl.map(function (a) { return amaliyKarta(kid, t, a); }).join('') + '</div></section>';
    if (t.yopiq) return sahifa(h + QULF.blok(), t.nomi);
    if (!tayyor(t)) {
      h += '<div class="tez-blok"><strong>Bu mavzu tez orada qo‘shiladi.</strong><a class="tugma" href="#/k/' + kid + '">Mavzular ro‘yxatiga qaytish</a></div>';
      return sahifa(h, t.nomi);
    }
    h += '<section class="dars" aria-label="Dars"><div class="qadam-bosh"><span id="qadamSon"></span><div class="nuqtalar" id="nuqtalar"></div><button class="havola-tugma" id="hammasi" type="button">Hammasini bir sahifada</button></div><div id="qadam"></div>' +
      '<div class="qadam-tugmalar"><button class="tugma ikkinchi" id="oldingi" type="button">← Oldingi</button><button class="tugma" id="keyingi" type="button">Keyingi →</button></div></section>';
    h += '<section class="amaliyotlar" id="amaliyotlar"><h2>Amaliyotlar</h2><div class="amal-royxat">';
    (t.amaliyotlar || []).forEach(function (a) {
      var n = S.amal[kalit + '/' + a.id];
      h += '<a class="amal-karta" href="#/a/' + kid + '/' + mid + '/' + a.id + '"><span class="amal-tur">' + turNomi(a.tur) + '</span><strong>' + esc(a.nomi) + '</strong>' +
        (n ? '<span class="amal-natija">' + yulduzHtml(yulduz(n.eng, n.jami)) + ' ' + n.eng + ' / ' + n.jami + '</span>' : '<span class="amal-natija yangi">Hali bajarilmagan</span>') + '</a>';
    });
    h += '</div></section>';
    var l = mavzular(kid), ix = x.raqam - 1, keyin = null;
    for (var i = ix + 1; i < l.length; i++) if (tayyor(l[i].t) || l[i].t.yopiq) { keyin = l[i]; break; }
    h += '<nav class="mavzu-oxir">' + (keyin ? '<a class="tugma ikkinchi" href="#/m/' + kid + '/' + keyin.t.id + '">Keyingi mavzu: ' + esc(keyin.t.nomi) + ' →</a>' : '<a class="tugma ikkinchi" href="#/k/' + kid + '">Kurs mavzulariga qaytish</a>') + '</nav>';
    sahifa(h, t.nomi);

    var d = t.dars, i0 = qadamXotira[kalit] || 0, joriy = Math.min(i0, d.length - 1), hammasi = false;
    var qEl = document.getElementById('qadam'), son = document.getElementById('qadamSon'), nq = document.getElementById('nuqtalar');
    var old = document.getElementById('oldingi'), kei = document.getElementById('keyingi'), ham = document.getElementById('hammasi');
    var javoblandi = {};
    var tart = d.map(function (q) { return q.t ? aralash(q.t.v.map(function (_, i) { return i; })) : null; });
    function tekshirHtml(q, j) {
      if (!q.t) return '';
      var bor = S.tekshir[kalit + '#' + j];
      return '<div class="tekshir" data-q="' + j + '"><b class="tk-sarlavha">Tekshirib ko‘ring</b><p class="tk-savol">' + q.t.s + '</p><div class="variantlar' + (q.t.v.length === 2 ? ' ikki' : '') + '">' +
        tart[j].map(function (i, k) { return '<button type="button" class="variant kichik" data-i="' + i + '"><span class="harf">' + 'ABCD'[k] + '</span><span>' + q.t.v[i] + '</span></button>'; }).join('') +
        '</div><div class="tk-izoh" aria-live="polite">' + (bor !== undefined && javoblandi[j] === undefined ? '<span class="eslatma">Bu savolga avval javob bergansiz.</span>' : '') + '</div></div>';
    }
    function qadamHtml(q, j) {
      return '<article class="qadam-karta"><h2>' + esc(q.s) + '</h2><div class="qm">' + q.m + '</div>' + (q.r ? '<figure class="rasm">' + q.r + '</figure>' : '') + (q.q ? '<aside class="qoida"><b>Qoida</b><div>' + q.q + '</div></aside>' : '') + tekshirHtml(q, j) + '</article>';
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
              box.querySelector('.tk-izoh').innerHTML = '<div class="izoh yoq"><b>Unday emas.</b> Yana bir bor o‘ylab ko‘ring.</div>';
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
      box.querySelector('.tk-izoh').innerHTML = '<div class="izoh ok"><b>To‘g‘ri!</b> ' + (q.i || '') + '</div>';
    }
    function ochiq() { return !d[joriy].t || javoblandi[joriy] !== undefined && javoblandi[joriy] !== -1; }
    function yangilaTugma() {
      if (hammasi) return;
      kei.disabled = !ochiq();
      kei.title = kei.disabled ? 'Avval savolga javob bering' : '';
    }
    function chiz() {
      qadamXotira[kalit] = joriy;
      if (hammasi) {
        qEl.innerHTML = d.map(qadamHtml).join('');
        son.textContent = d.length + ' ta qadam'; nq.innerHTML = '';
        old.hidden = true; kei.disabled = false; kei.textContent = S.dars[kalit] ? 'Dars o‘qilgan ✓' : 'Darsni tugatdim ✓';
        tekshirUla(); return;
      }
      qEl.innerHTML = qadamHtml(d[joriy], joriy);
      son.textContent = (joriy + 1) + ' / ' + d.length;
      nq.innerHTML = d.map(function (_, j) { return '<i class="' + (j === joriy ? 'faol' : j < joriy ? 'otgan' : '') + '"></i>'; }).join('');
      old.hidden = joriy === 0;
      kei.textContent = joriy < d.length - 1 ? 'Keyingi →' : (S.dars[kalit] ? 'Dars o‘qilgan ✓' : 'Darsni tugatdim ✓');
      tekshirUla(); yangilaTugma();
    }
    old.addEventListener('click', function () { if (joriy > 0) { joriy--; chiz(); qEl.scrollIntoView({ block: 'nearest' }); } });
    kei.addEventListener('click', function () {
      if (!hammasi && !ochiq()) return;
      if (!hammasi && joriy < d.length - 1) { joriy++; chiz(); qEl.scrollIntoView({ block: 'nearest' }); return; }
      if (!S.dars[kalit]) { S.dars[kalit] = true; xpQosh(20); saqla(); }
      chiz();
      var a = document.getElementById('amaliyotlar');
      a.classList.add('urgu'); a.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    ham.addEventListener('click', function () { hammasi = !hammasi; ham.textContent = hammasi ? 'Bittadan ko‘rsatish' : 'Hammasini bir sahifada'; chiz(); });
    chiz();
  }
  function turNomi(t) { return { test: 'Test', tf: 'To‘g‘ri yoki noto‘g‘ri', moslash: 'Moslashtirish', oyin: 'O‘yin', logo: 'Amaliy: LOGO', javob: 'Javobni yozing', kod: 'Amaliy: kod yozish', pykod: 'Amaliy: Python dasturi', yozish: 'Amaliy: tez yozish', rasm: 'Rasmli savollar', saralash: 'Saralash', tartib: 'Tartiblash', sichqon: 'Sichqoncha mashqi', tugma: 'Klaviatura mashqi', yol: 'Robot yo‘li', xotira: 'Xotira o‘yini', vk: 'Virtual kompyuter' }[t] || 'Amaliyot'; }

  /* ---------- Amaliyot sahifasi ---------- */
  function amaliyotSahifa(kid, mid, aid) {
    var k = kursTop(kid), x = mavzuTop(kid, mid);
    if (!k || !x || !(tayyor(x.t) || x.t.yopiq)) return topilmadi();
    var a = null; (x.t.amaliyotlar || []).forEach(function (y) { if (y.id === aid) a = y; });
    if (!a && !QULF.ochiq) return sahifa(yolak([['Kurslar', '#/'], [k.nomi, '#/k/' + kid], [x.t.nomi]]) + '<h1>' + esc(x.t.nomi) + '</h1>' + QULF.blok(), x.t.nomi);
    if (!a) return topilmadi();
    var kalit = kid + '/' + mid + '/' + aid;
    if (a.tur === 'vk') return vkSahifa(a.vazifa, '#/m/' + kid + '/' + mid);
    var h = yolak([['Kurslar', '#/'], [k.nomi, '#/k/' + kid], [x.t.nomi, '#/m/' + kid + '/' + mid], [a.nomi]]);
    h += '<header class="mavzu-bosh"><span class="bolim-nomi">' + turNomi(a.tur) + '</span><h1>' + esc(a.nomi) + '</h1>' + (a.izoh ? '<p>' + esc(a.izoh) + '</p>' : '') + '</header><div id="amal"></div>';
    sahifa(h, a.nomi);
    var joy = document.getElementById('amal');
    if (/^(kod|pykod|logo)$/.test(a.tur)) document.body.classList.add('keng', 'ishda');
    var orqaga = '#/m/' + kid + '/' + mid;
    if (a.tur === 'test' || a.tur === 'tf' || a.tur === 'rasm' || a.tur === 'saralash') testIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'moslash') moslashIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'oyin') oyinIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'logo') logoIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'javob') javobIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'kod') kodIshla(joy, a, kalit, orqaga);
    else if (a.tur === 'pykod') vazifalar(joy, a, kalit, orqaga, a.vazifalar, function (el, v, ok) { LAB.python(el, v, ok, kalit + '#' + a.vazifalar.indexOf(v)); });
    else if (a.tur === 'yozish') yozishIshla(joy, a, kalit, orqaga);
    else if (OYINLAR[a.tur]) vazifalar(joy, a, kalit, orqaga, a.vazifalar, OYINLAR[a.tur]);
  }

  function natijaOyna(joy, ball, jami, kalit, orqaga, qaytaFn, qoshimcha) {
    var f = foiz(ball, jami);
    var gap = f === 100 ? 'Ajoyib! Hammasi to‘g‘ri.' : f >= 80 ? 'Juda yaxshi natija!' : f >= 50 ? 'Yaxshi. Darsni yana bir ko‘zdan kechirib, qayta urinib ko‘ring.' : 'Darsni qaytadan o‘qib, yana urinib ko‘ring. Albatta chiqadi!';
    joy.innerHTML = '<div class="natija"><div class="doira" style="--f:' + f + '"><span>' + ball + '/' + jami + '</span></div>' + yulduzHtml(yulduz(ball, jami)) + '<h2>' + gap + '</h2><p>Eng yaxshi natija: ' + S.amal[kalit].eng + ' / ' + jami + '</p>' + (qoshimcha || '') +
      '<div class="qadam-tugmalar"><button class="tugma ikkinchi" id="qayta" type="button">Qayta urinish</button><a class="tugma" href="' + orqaga + '">Mavzuga qaytish</a></div></div>';
    document.getElementById('qayta').addEventListener('click', qaytaFn);
  }

  function testIshla(joy, a, kalit, orqaga) {
    var sav = a.tur === 'saralash' ? a.narsalar.map(function (q) { return { s: (a.savol ? '<small class="sr-savol">' + a.savol + '</small>' : '') + q[0], v: a.guruhlar, j: q[1], i: q[2] }; }) : a.savollar.map(function (q) {
      if (a.tur === 'tf') return { s: q.s, v: ['To‘g‘ri', 'Noto‘g‘ri'], j: q.j ? 0 : 1, i: q.i };
      var tartib = aralash(q.v.map(function (_, i) { return i; }));
      return { s: q.s, v: tartib.map(function (i) { return q.v[i]; }), j: tartib.indexOf(q.j), i: q.i, kod: q.kod };
    });
    if (a.aralash !== false) sav = aralash(sav);
    var n = 0, togri = 0, xatolar = [];
    function savol() {
      var q = sav[n];
      joy.innerHTML = '<div class="test"><div class="test-bosh"><span>' + (n + 1) + '-savol / ' + sav.length + '</span><span class="chiziq"><i style="width:' + foiz(n, sav.length) + '%"></i></span><span>✓ ' + togri + '</span></div>' +
        '<h2 class="savol">' + q.s + '</h2>' + (q.kod ? '<pre class="kod">' + esc(q.kod) + '</pre>' : '') + '<div class="variantlar' + (a.tur === 'tf' ? ' ikki' : a.tur === 'rasm' ? ' rasmli' : a.tur === 'saralash' ? ' guruhli' : '') + '">' +
        q.v.map(function (v, i) { return '<button type="button" class="variant" data-i="' + i + '"><span class="harf">' + (a.tur === 'tf' ? (i ? '✗' : '✓') : 'ABCD'[i]) + '</span><span>' + v + '</span></button>'; }).join('') +
        '</div><div id="izoh" aria-live="polite"></div></div>';
      var tugmalar = joy.querySelectorAll('.variant');
      Array.prototype.forEach.call(tugmalar, function (b) {
        b.addEventListener('click', function () {
          var tan = +b.getAttribute('data-i'), ok = tan === q.j;
          if (ok) togri++; else xatolar.push(q);
          Array.prototype.forEach.call(tugmalar, function (bb, i) { bb.disabled = true; if (i === q.j) bb.classList.add('togri'); else if (i === tan) bb.classList.add('xato'); });
          document.getElementById('izoh').innerHTML = '<div class="izoh ' + (ok ? 'ok' : 'yoq') + '"><b>' + (ok ? 'To‘g‘ri!' : 'Noto‘g‘ri.') + '</b> ' + (q.i || '') + '</div>' +
            '<button class="tugma" id="davom" type="button">' + (n < sav.length - 1 ? 'Keyingi savol →' : 'Natijani ko‘rish') + '</button>';
          var dv = document.getElementById('davom'); dv.focus();
          dv.addEventListener('click', function () { n++; if (n < sav.length) savol(); else tugat(); });
        });
      });
    }
    function tugat() {
      amalNatija(kalit, togri, sav.length);
      var qo = xatolar.length ? '<details class="xatolar"><summary>Xato qilingan savollar (' + xatolar.length + ')</summary><ol>' + xatolar.map(function (q) { return '<li><p>' + q.s + '</p>' + (q.kod ? '<pre class="kod">' + esc(q.kod) + '</pre>' : '') + '<p class="togri-javob">To‘g‘ri javob: <b>' + q.v[q.j] + '</b></p>' + (q.i ? '<p>' + q.i + '</p>' : '') + '</li>'; }).join('') + '</ol></details>' : '';
      natijaOyna(joy, togri, sav.length, kalit, orqaga, function () { testIshla(joy, a, kalit, orqaga); }, qo);
    }
    savol();
  }

  function moslashIshla(joy, a, kalit, orqaga) {
    var juft = aralash(a.juftlar), onglar = aralash(a.juftlar.map(function (j) { return j[1]; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; }));
    var h = '<div class="moslash"><p class="yoriq">' + esc(a.yoriq || 'Har bir qatorga mos javobni tanlang.') + '</p><ol>';
    juft.forEach(function (j, i) {
      h += '<li><label for="m' + i + '">' + j[0] + '</label><select id="m' + i + '"><option value="">— tanlang —</option>' + onglar.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select><span class="m-belgi" id="b' + i + '"></span></li>';
    });
    h += '</ol><button class="tugma" id="tekshir" type="button">Tekshirish</button><div id="mnat" aria-live="polite"></div></div>';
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
      if (bosh === juft.length) { juft.forEach(function (_, i) { document.getElementById('m' + i).parentNode.classList.remove('ok', 'yoq'); document.getElementById('b' + i).textContent = ''; }); document.getElementById('mnat').innerHTML = '<p class="izoh yoq">Avval javoblarni tanlang.</p>'; return; }
      amalNatija(kalit, t, juft.length);
      Array.prototype.forEach.call(joy.querySelectorAll('select'), function (s) { s.disabled = true; });
      var tk = document.getElementById('tekshir'); tk.remove();
      document.getElementById('mnat').innerHTML = '<div class="izoh ' + (t === juft.length ? 'ok' : 'yoq') + '"><b>' + t + ' / ' + juft.length + ' to‘g‘ri.</b> Eng yaxshi natija: ' + S.amal[kalit].eng + ' / ' + juft.length + '</div>' +
        '<div class="qadam-tugmalar"><button class="tugma ikkinchi" id="qayta" type="button">Qayta urinish</button><a class="tugma" href="' + orqaga + '">Mavzuga qaytish</a></div>';
      document.getElementById('qayta').addEventListener('click', function () { moslashIshla(joy, a, kalit, orqaga); });
    });
  }


  /* ---------- Ketma-ket vazifalar (LOGO, javob yozish, kod) uchun umumiy qobiq ---------- */
  function vazifalar(joy, a, kalit, orqaga, royxat, chizFn) {
    var n = 0, yechildi = 0;
    function korsat() {
      if (n >= royxat.length) { amalNatija(kalit, yechildi, royxat.length); return natijaOyna(joy, yechildi, royxat.length, kalit, orqaga, function () { vazifalar(joy, a, kalit, orqaga, royxat, chizFn); }); }
      joy.innerHTML = '<div class="test"><div class="test-bosh"><span>' + (n + 1) + '-vazifa / ' + royxat.length + '</span><span class="chiziq"><i style="width:' + foiz(n, royxat.length) + '%"></i></span><span>✓ ' + yechildi + '</span></div><div id="vz"></div>' +
        '<div class="qadam-tugmalar"><button type="button" class="tugma ikkinchi" id="otkaz">O‘tkazib yuborish</button><button type="button" class="tugma" id="vzKeyingi" hidden>' + (n < royxat.length - 1 ? 'Keyingi vazifa →' : 'Natijani ko‘rish') + '</button></div></div>';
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
  var BARMOQ = { '1': 1, q: 1, a: 1, z: 1, '2': 2, w: 2, s: 2, x: 2, '3': 3, e: 3, d: 3, c: 3, '4': 4, r: 4, f: 4, v: 4, '5': 4, t: 4, g: 4, b: 4,
    '6': 5, y: 5, h: 5, n: 5, '7': 5, u: 5, j: 5, m: 5, '8': 6, i: 6, k: 6, ',': 6, '9': 7, o: 7, l: 7, '.': 7, '0': 8, p: 8, ';': 8, '/': 8, '-': 8, '=': 8, '[': 8, ']': 8, "'": 8 };
  var SHIFTLI = { '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0', '_': '-', '+': '=', ':': ';', '"': "'", '<': ',', '>': '.', '?': '/' };
  function klaviaturaHtml() {
    return '<div class="klav" aria-hidden="true">' + QATORLAR.map(function (q, i) {
      return '<div class="klav-q q' + i + '">' + q.split('').map(function (k) { return '<span data-k="' + esc(k) + '" class="b' + (BARMOQ[k] || 0) + (k === 'f' || k === 'j' ? ' boshlov' : '') + '">' + esc(k.toUpperCase()) + '</span>'; }).join('') + '</div>';
    }).join('') + '<div class="klav-q"><span data-k="shift" class="shift">Shift</span><span data-k=" " class="probel">Probel</span><span data-k="shift" class="shift">Shift</span></div></div>';
  }
  function yozishIshla(joy, a, kalit, orqaga) {
    var chegara = a.aniqlik || 90;
    vazifalar(joy, a, kalit, orqaga, a.matnlar, function (el, maqsad, ok) {
      el.innerHTML = '<p class="yoriq">Pastdagi matnni ekranga qaramasdan, barmoqlarni asosiy qatorda ushlab yozing. Aniqlik kamida <b>' + chegara + '%</b> bo‘lsa, mashq bajariladi.</p>' +
        '<div class="yz-matn" id="yzMatn"></div><label class="vh" for="yzKir">Shu yerga yozing</label><input id="yzKir" class="yz-kir" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Shu yerga yozing…">' +
        '<div class="yz-stat"><span>Tezlik: <b id="yzT">0</b> so‘z/daq</span><span>Aniqlik: <b id="yzA">100</b>%</span><span>Xatolar: <b id="yzX">0</b></span></div>' + klaviaturaHtml() + '<div id="yzXabar" aria-live="polite"></div>';
      var inp = document.getElementById('yzKir'), mEl = document.getElementById('yzMatn'), xab = document.getElementById('yzXabar');
      var bosh = 0, jami = 0, xato = 0, oldin = 0, tugadi = false;
      function norm(t) { return t.replace(/[‘’ʻʼ`]/g, "'").replace(/[“”]/g, '"'); }
      function chiz() {
        var t = norm(inp.value), h = '';
        for (var i = 0; i < maqsad.length; i++) {
          var cls = i < t.length ? (t[i] === maqsad[i] ? 'to' : 'xa') : (i === t.length ? 'joriy' : '');
          h += '<span class="' + cls + '">' + (maqsad[i] === ' ' ? '&nbsp;' : esc(maqsad[i])) + '</span>';
        }
        mEl.innerHTML = h;
        Array.prototype.forEach.call(el.querySelectorAll('.klav span'), function (s) { s.classList.remove('keyingi'); });
        var k = maqsad[t.length];
        if (k !== undefined) {
          var kk = k.toLowerCase(), sh = false;
          if (SHIFTLI[k]) { kk = SHIFTLI[k]; sh = true; } else if (k !== kk) sh = true;
          Array.prototype.forEach.call(el.querySelectorAll('.klav span'), function (s) { var d = s.getAttribute('data-k'); if (d === kk || (sh && d === 'shift')) s.classList.add('keyingi'); });
        }
      }
      inp.addEventListener('paste', function (e) { e.preventDefault(); });
      inp.addEventListener('input', function () {
        if (tugadi) return;
        var t = norm(inp.value);
        if (!bosh && t.length) bosh = Date.now();
        if (t.length > oldin) { for (var i = oldin; i < t.length; i++) { jami++; if (t[i] !== maqsad[i]) xato++; } }
        oldin = t.length;
        var daq = bosh ? Math.max((Date.now() - bosh) / 60000, 1 / 600) : 0;
        var tezlik = daq ? Math.round((t.length / 5) / daq) : 0, aniq = jami ? Math.max(0, Math.round((jami - xato) * 100 / jami)) : 100;
        document.getElementById('yzT').textContent = tezlik; document.getElementById('yzA').textContent = aniq; document.getElementById('yzX').textContent = xato;
        chiz();
        if (t.length >= maqsad.length) {
          tugadi = true; inp.disabled = true;
          if (aniq >= chegara) { xab.innerHTML = '<div class="izoh ok"><b>Bajarildi!</b> Tezlik ' + tezlik + ' so‘z/daqiqa, aniqlik ' + aniq + '%.</div>'; ok(); }
          else { xab.innerHTML = '<div class="izoh yoq"><b>Aniqlik ' + aniq + '%.</b> Shoshilmang, ' + chegara + '% ga yetkazing.</div><button type="button" class="tugma ikkinchi" id="yzQayta">Qaytadan yozish</button>'; document.getElementById('yzQayta').addEventListener('click', function () { inp.disabled = false; inp.value = ''; bosh = 0; jami = 0; xato = 0; oldin = 0; tugadi = false; xab.innerHTML = ''; chiz(); inp.focus(); }); }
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
    var q = el.querySelector('.tg-qator'), inp = document.getElementById('tgKir'), x = el.querySelector('.vx');
    function chiz() {
      q.innerHTML = v.k.map(function (k, i) { return '<span class="' + (i < n ? 'otgan' : i === n ? 'faol' : '') + '">' + esc(TUGMA_NOMI[k] || k.toUpperCase()) + '</span>'; }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('.klav span'), function (s) { s.classList.toggle('keyingi', n < v.k.length && s.getAttribute('data-k') === v.k[n]); });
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
      '<div class="oyin-past"><span id="oyinHolat">' + (n ? 'Eng yaxshi natija: ' + n.eng + ' / ' + n.jami : 'O‘yinni oxirigacha o‘ynang — natija o‘zi saqlanadi.') + '</span>' +
      '<a class="tugma ikkinchi oyin-tol" href="' + esc(a.url) + '" target="_blank" rel="noopener">To‘liq ekranda ochish</a><a class="tugma" href="' + orqaga + '">Mavzuga qaytish</a></div></div>';
    if (oyinTinglovchi) window.removeEventListener('message', oyinTinglovchi);
    oyinTinglovchi = function (e) {
      var d = e.data;
      if (!d || d.platforma !== 'amaliyot-tugadi') return;
      var fr = joy.querySelector('iframe');
      if (!fr) return;
      if (e.source ? e.source !== fr.contentWindow : e.origin !== location.origin) return;
      amalNatija(kalit, +d.ball || 0, +d.jami || 0);
      var h = document.getElementById('oyinHolat');
      if (h) h.textContent = 'Saqlandi! Natija: ' + d.ball + ' / ' + d.jami + (d.xato ? ' (' + d.xato + ' ta xato)' : ' — xatosiz!');
    };
    window.addEventListener('message', oyinTinglovchi);
  }

  /* ---------- O‘quvchi profili ---------- */
  var keyinYol = null;
  function kirishSahifa(xabar) {
    var royxat = Object.keys(DB.oq).map(function (id) { var o = DB.oq[id]; return '<button type="button" class="tugma ikkinchi profil-tanla" data-id="' + id + '">' + esc(o.ism) + (o.sinf ? ' · ' + esc(o.sinf) : '') + ' <small>' + (o.xp || 0) + ' XP</small></button>'; }).join('');
    var h = '<section class="kirish"><h1>' + (xabar || 'Xush kelibsiz!') + '</h1><p>Ismingizni yozing. Natijalaringiz, XP va yulduzlaringiz shu ism bilan saqlanadi.</p>' +
      '<form id="kirForm" class="kir-forma"><label>Ism va familiya<input id="ism" required maxlength="40" autocomplete="name" placeholder="Masalan: Aliyev Sardor"></label>' +
      '<label>Sinf<input id="sinf" maxlength="12" placeholder="Masalan: 7-B"></label><button class="tugma" type="submit">Boshlash →</button></form>' +
      (royxat ? '<h2>Yoki shu qurilmadagi o‘quvchini tanlang</h2><div class="profil-royxat">' + royxat + '</div>' : '') + '</section>';
    sahifa(h, 'Kirish');
    document.getElementById('kirForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var ism = document.getElementById('ism').value.trim().replace(/\s+/g, ' '), sinf = document.getElementById('sinf').value.trim();
      if (!ism) return;
      var id = 'o' + Date.now().toString(36);
      DB.oq[id] = { ism: ism, sinf: sinf, yaratildi: new Date().toISOString(), dars: {}, amal: {}, tekshir: {}, xp: 0 };
      profilTanla(id);
    });
    Array.prototype.forEach.call(ilova.querySelectorAll('.profil-tanla'), function (b) { b.addEventListener('click', function () { profilTanla(b.getAttribute('data-id')); }); });
  }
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
    var h = yolak([['Kurslar', '#/'], ['Profil']]) + '<header class="mavzu-bosh"><span class="bolim-nomi">' + esc(S.sinf || 'O‘quvchi') + '</span><h1>' + esc(S.ism) + '</h1></header>' +
      '<div class="statistika"><div><b>' + (S.xp || 0) + '</b><span>XP</span></div><div><b>' + yul + ' ★</b><span>yulduz</span></div><div><b>' + bajarildi + '/' + mavzuJami + '</b><span>mavzu bajarildi</span></div></div>';
    P.kurslar.forEach(function (k) {
      var x = kursHisob(k.id); if (!x.tayyor) return;
      h += '<section class="bolim"><h2>' + esc(k.nomi) + ' — ' + x.tugadi + ' / ' + x.tayyor + ' mavzu</h2><span class="chiziq katta"><i style="width:' + foiz(x.tugadi, x.tayyor) + '%"></i></span><ul class="natija-royxat">';
      mavzular(k.id).forEach(function (m) {
        if (!tayyor(m.t)) return;
        var r = (m.t.amaliyotlar || []).map(function (a) { var n = S.amal[k.id + '/' + m.t.id + '/' + a.id]; return n ? n.eng + '/' + n.jami : '—'; }).join(' · ');
        h += '<li><a href="#/m/' + k.id + '/' + m.t.id + '">' + m.raqam + '. ' + esc(m.t.nomi) + '</a><span>' + (S.dars[k.id + '/' + m.t.id] ? '📖 ' : '') + r + (mavzuTugadi(k.id, m.t) ? ' ✓' : '') + '</span></li>';
      });
      h += '</ul></section>';
    });
    h += QULF.profil() + '<div class="qadam-tugmalar"><button class="tugma ikkinchi" id="almashtir" type="button">Boshqa o‘quvchi</button><a class="tugma ikkinchi" href="#/oqituvchi">O‘qituvchi uchun natijalar</a></div>';
    sahifa(h, S.ism);
    document.getElementById('almashtir').addEventListener('click', function () { DB.joriy = null; S = BOSH; try { localStorage.setItem(KALIT, JSON.stringify(DB)); } catch (e) {} tepaYangila(); keyinYol = '#/'; kirishSahifa('Kim o‘qiydi?'); });
  }

  /* ---------- O‘qituvchi uchun: shu qurilmadagi barcha o‘quvchilar ---------- */
  function oqituvchiSahifa() {
    var kurslar = P.kurslar.filter(function (k) { return kursHisob(k.id).tayyor; });
    var ids = Object.keys(DB.oq).sort(function (a, b) { return (DB.oq[b].xp || 0) - (DB.oq[a].xp || 0); });
    var h = yolak([['Kurslar', '#/'], ['O‘qituvchi uchun']]) + '<header class="mavzu-bosh"><h1>O‘quvchilar natijalari</h1><p>Shu qurilmada o‘qigan barcha o‘quvchilar. Natijalar faqat shu brauzerda saqlanadi.</p></header>';
    if (!ids.length) { h += '<div class="tez-blok"><p>Hali hech kim o‘qimagan.</p></div>'; return sahifa(h, 'O‘qituvchi uchun'); }
    h += '<div class="jadval-joy"><table class="jadval"><thead><tr><th>#</th><th>O‘quvchi</th><th>Sinf</th><th>XP</th>' + kurslar.map(function (k) { return '<th>' + esc(k.nomi) + '</th>'; }).join('') + '<th>O‘rtacha natija</th><th>Oxirgi faollik</th><th></th></tr></thead><tbody>';
    ids.forEach(function (id, i) {
      var o = DB.oq[id], eski = S; S = o;
      var b = 0, j = 0; Object.keys(o.amal).forEach(function (k) { b += o.amal[k].eng; j += o.amal[k].jami; });
      h += '<tr><td>' + (i + 1) + '</td><td>' + esc(o.ism) + '</td><td>' + esc(o.sinf || '') + '</td><td>' + (o.xp || 0) + '</td>' +
        kurslar.map(function (k) { var x = kursHisob(k.id); return '<td>' + x.tugadi + '/' + x.tayyor + '</td>'; }).join('') +
        '<td>' + (j ? foiz(b, j) + '%' : '—') + '</td><td>' + (o.oxirgi ? o.oxirgi.slice(0, 16).replace('T', ' ') : '—') + '</td><td><button type="button" class="havola-tugma ochir" data-id="' + id + '">O‘chirish</button></td></tr>';
      S = eski;
    });
    h += '</tbody></table></div><div class="qadam-tugmalar"><button class="tugma" id="csv" type="button">Excel uchun yuklab olish (CSV)</button></div>';
    sahifa(h, 'O‘qituvchi uchun');
    Array.prototype.forEach.call(ilova.querySelectorAll('.ochir'), function (bt) {
      bt.addEventListener('click', function () {
        var id = bt.getAttribute('data-id');
        if (!confirm(DB.oq[id].ism + ' natijalari o‘chiriladi. Davom etasizmi?')) return;
        delete DB.oq[id];
        if (DB.joriy === id) { DB.joriy = null; S = BOSH; }
        try { localStorage.setItem(KALIT, JSON.stringify(DB)); } catch (e) {}
        tepaYangila(); oqituvchiSahifa();
      });
    });
    document.getElementById('csv').addEventListener('click', function () {
      var qator = [['O‘quvchi', 'Sinf', 'XP'].concat(kurslar.map(function (k) { return k.nomi + ' (mavzu)'; })).concat(['O‘rtacha natija %', 'Oxirgi faollik'])];
      ids.forEach(function (id) {
        var o = DB.oq[id], eski = S; S = o;
        var b = 0, j = 0; Object.keys(o.amal).forEach(function (k) { b += o.amal[k].eng; j += o.amal[k].jami; });
        qator.push([o.ism, o.sinf || '', o.xp || 0].concat(kurslar.map(function (k) { var x = kursHisob(k.id); return x.tugadi + '/' + x.tayyor; })).concat([j ? foiz(b, j) : '', o.oxirgi ? o.oxirgi.slice(0, 16).replace('T', ' ') : '']));
        S = eski;
      });
      var csv = '\ufeff' + qator.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'natijalar-' + new Date().toISOString().slice(0, 10) + '.csv';
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  function topilmadi() { sahifa('<div class="tez-blok"><h1>Sahifa topilmadi</h1><a class="tugma" href="#/">Bosh sahifaga</a></div>', 'Topilmadi'); }

  /* ---------- Yo‘naltirish ---------- */
  function yonalt() {
    document.body.classList.remove('keng', 'ishda', 'vkda', 'oyinda');
    if (window.PY && PY.holat === 'tayyor') PY.toxtat();
    var q = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    if (oyinTinglovchi && q[0] !== 'a') { window.removeEventListener('message', oyinTinglovchi); oyinTinglovchi = null; }
    if (S === BOSH && q[0] !== 'oqituvchi') { keyinYol = location.hash || '#/'; return kirishSahifa(); }
    if (!q.length) boshSahifa();
    else if (q[0] === 'k' && q[1]) kursSahifa(q[1]);
    else if (q[0] === 'kompyuter') vkSahifa(q[1], '#/');
    else if (q[0] === 'lab' && LABLAR[q[1]]) labSahifa(q[1]);
    else if (q[0] === 'm' && q[2]) mavzuSahifa(q[1], q[2]);
    else if (q[0] === 'a' && q[3]) amaliyotSahifa(q[1], q[2], q[3]);
    else if (q[0] === 'profil' || q[0] === 'natijalar') profilSahifa();
    else if (q[0] === 'oqituvchi') oqituvchiSahifa();
    else topilmadi();
  }
  document.querySelectorAll('[data-nomi]').forEach(function (e) { e.textContent = P.nomi; });
  document.querySelectorAll('[data-muallif]').forEach(function (e) { e.textContent = '© ' + P.muallif; });
  tepaYangila();
  QULF.boshla(function () { window.addEventListener('hashchange', yonalt); yonalt(); });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
