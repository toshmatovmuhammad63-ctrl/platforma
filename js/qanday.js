/* «Qanday qilaman?» — kompyuterda va sun’iy intellekt bilan qilinadigan ishlar bazasi.
   #/qanday — qidiruv va bo‘limlar, #/qanday/b-<bolim> — bo‘lim, #/qanday/<id> — ish. Ma’lumot: data/qanday.js */
(function () {
  'use strict';
  TIL.qosh({
    'Qanday qilaman?': ['Как это сделать?', 'How do I…?'],
    'Kompyuter va sun’iy intellekt bilan qilinadigan {0} ta ish, qadam-baqadam.': ['{0} задач на компьютере и с ИИ, шаг за шагом.', '{0} things to do on a computer and with AI, step by step.'],
    'Nima qilmoqchisiz? Masalan: pdf, parol, ariza': ['Что нужно сделать? Например: pdf, parol, ariza', 'What do you want to do? For example: pdf, parol, ariza'],
    'Ko‘p kerak bo‘ladi': ['Часто нужное', 'Often needed'],
    'Kompyuter': ['Компьютер', 'Computer'],
    'Sun’iy intellekt': ['Искусственный интеллект', 'Artificial intelligence'],
    '{0} ta ish': ['Задач: {0}', '{0} tasks'],
    'Topildi: {0} ta': ['Найдено: {0}', 'Found: {0}'],
    'Hech narsa topilmadi. Bitta so‘z bilan yozib ko‘ring, masalan: printer.': ['Ничего не найдено. Попробуйте одно слово, например: printer.', 'Nothing found. Try one word, for example: printer.'],
    'Sun’iy intellektga yuboriladigan so‘rov': ['Запрос для ИИ', 'Prompt for the AI'],
    'Nusxalash': ['Копировать', 'Copy'],
    'Nusxalandi ✓': ['Скопировано ✓', 'Copied ✓'],
    'Kvadrat qavs ichini o‘zingizga moslab yozing.': ['Замените текст в квадратных скобках своим.', 'Replace the text in square brackets with your own.'],
    'Eslatma': ['Важно', 'Note'],
    'Shu mavzuning darsini ochish': ['Открыть урок по теме', 'Open the lesson on this'],
    'Bajardim': ['Сделал', 'Done'],
    'Bajarildi ✓': ['Выполнено ✓', 'Done ✓'],
    'Shu bo‘limdan yana': ['Ещё из этого раздела', 'More from this section'],
    'Tugma va menyu nomlari ruscha Windows 11 bo‘yicha berilgan.': ['Названия кнопок и меню — для русской Windows 11. Шаги пока только на узбекском.', 'Button and menu names follow Russian Windows 11. Steps are in Uzbek for now.'],
    'To‘liq platformada': ['В полной версии', 'In the full version'],
    'Bunday ish topilmadi.': ['Такая задача не найдена.', 'No such task.']
  });
  function I() { return window.PLATFORMA_ICH; }
  function D() { return window.QANDAY; }
  function L() { return Math.max(0, TIL.tillar.indexOf(TIL.kod)); }
  function bolim(id) { return D().bolimlar.filter(function (b) { return b[0] === id; })[0]; }
  function bNom(b) { return b[1 + L()]; }
  function si(b) { return b.indexOf('ai-') === 0; }
  function ishlar(b) { return D().ishlar.filter(function (x) { return x.b === b; }); }
  function norm(s) { return String(s).toLowerCase().replace(/[‘’ʻʼ`']/g, '').replace(/ё/g, 'е'); }
  /* **qalin** va {Tugma} belgilarini xavfsiz HTML ga aylantiradi */
  function bezak(s) { return I().esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\{([^{}]+)\}/g, '<kbd>$1</kbd>'); }

  var sorov = '';
  function qidir(s) {
    var soz = norm(s).split(/\s+/).filter(Boolean);
    return D().ishlar.map(function (x, n) {
      var sar = norm(x.s), hamma = sar + ' ' + norm(x.k + ' ' + bolim(x.b).slice(1).join(' ')), ball = 0;
      for (var i = 0; i < soz.length; i++) { if (hamma.indexOf(soz[i]) < 0) return null; if (sar.indexOf(soz[i]) >= 0) ball += 2; }
      return { x: x, ball: ball, n: n };
    }).filter(Boolean).sort(function (a, b) { return b.ball - a.ball || a.n - b.n; }).map(function (a) { return a.x; });
  }

  function qator(x) {
    var S = I().S, ok = S.qanday && S.qanday[x.id];
    return '<li><a href="#/qanday/' + x.id + '" class="qd-qator' + (si(x.b) ? ' si' : '') + (ok ? ' ok' : '') + '"><span>' + I().esc(x.s) + '</span>' +
      (ok ? '<i aria-label="' + T('Bajarildi ✓') + '">✓</i>' : !x.q ? '<i title="' + T('To‘liq platformada') + '" aria-label="' + T('To‘liq platformada') + '">🔒</i>' : '<i aria-hidden="true">›</i>') + '</a></li>';
  }
  function royxatHtml(l) { return '<ul class="qd-royxat">' + l.map(qator).join('') + '</ul>'; }

  function plitkalar(siMi) {
    return '<div class="qd-plitkalar">' + D().bolimlar.filter(function (b) { return si(b[0]) === siMi; }).map(function (b) {
      var nom = bNom(b).replace(/^(Sun’iy intellekt|ИИ|AI):\s*/, '');
      return '<a class="qd-plitka' + (siMi ? ' si' : '') + '" href="#/qanday/b-' + b[0] + '"><strong>' + I().esc(nom.charAt(0).toUpperCase() + nom.slice(1)) + '</strong><small>' + T('{0} ta ish', ishlar(b[0]).length) + '</small></a>';
    }).join('') + '</div>';
  }
  function asosiy() {
    var kop = D().ishlar.filter(function (x) { return x.q; }).filter(function (x) { return ['screenshot', 'qotib-qolsa', 'word-pdf', 'ochirilgan-tiklash', 'firib-xabar', 'internet-yoq', 'ai-yaxshi-sorov', 'telefon-rasm'].indexOf(x.id) >= 0; });
    return (kop.length ? '<h2 class="bolim-yorliq">' + T('Ko‘p kerak bo‘ladi') + '</h2>' + royxatHtml(kop) : '') +
      '<h2 class="bolim-yorliq">' + T('Kompyuter') + '</h2>' + plitkalar(false) +
      '<h2 class="bolim-yorliq">' + T('Sun’iy intellekt') + '</h2>' + plitkalar(true);
  }

  function royxat() {
    var X = I();
    X.sahifa(X.yolak([[T('Bosh sahifa'), '#/'], [T('Qanday qilaman?')]]) +
      '<header class="mavzu-bosh"><h1>' + T('Qanday qilaman?') + '</h1><p>' + T('Kompyuter va sun’iy intellekt bilan qilinadigan {0} ta ish, qadam-baqadam.', D().ishlar.length) + '</p></header>' +
      '<div class="lg-ust"><input type="search" id="qdQ" class="lg-qidir" aria-label="' + T('Qanday qilaman?') + '" placeholder="' + T('Nima qilmoqchisiz? Masalan: pdf, parol, ariza') + '" autocomplete="off"></div><div id="qdR" aria-live="polite"></div>' +
      '<p class="qd-izoh">' + T('Tugma va menyu nomlari ruscha Windows 11 bo‘yicha berilgan.') + '</p>', T('Qanday qilaman?'));
    var q = document.getElementById('qdQ'), r = document.getElementById('qdR');
    function chiz() {
      sorov = q.value.trim();
      if (!norm(sorov)) { r.innerHTML = asosiy(); return; }
      var l = qidir(sorov);
      r.innerHTML = l.length ? '<p class="qd-son">' + T('Topildi: {0} ta', l.length) + '</p>' + royxatHtml(l) : '<p class="lg-yoq">' + T('Hech narsa topilmadi. Bitta so‘z bilan yozib ko‘ring, masalan: printer.') + '</p>';
    }
    q.value = sorov;
    q.addEventListener('input', chiz);
    chiz();
  }

  function bolimSahifa(id) {
    var X = I(), b = bolim(id);
    if (!b) return royxat();
    X.sahifa(X.yolak([[T('Bosh sahifa'), '#/'], [T('Qanday qilaman?'), '#/qanday'], [bNom(b)]]) +
      '<header class="mavzu-bosh"><h1>' + X.esc(bNom(b)) + '</h1><p>' + T('{0} ta ish', ishlar(id).length) + '</p></header>' + royxatHtml(ishlar(id)), bNom(b));
  }

  function nusxala(matn, tayyor) {
    function eski() {
      var t = document.createElement('textarea'); t.value = matn; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      t.remove(); if (ok) tayyor();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(matn).then(tayyor, eski); else eski();
  }

  function ish(x) {
    var X = I(), b = bolim(x.b), bosh = X.yolak([[T('Bosh sahifa'), '#/'], [T('Qanday qilaman?'), '#/qanday'], [bNom(b), '#/qanday/b-' + b[0]]]) +
      '<header class="mavzu-bosh qd-bosh' + (si(x.b) ? ' si' : '') + '"><span class="bolim-nomi">' + X.esc(bNom(b)) + '</span><h1>' + X.esc(x.s) + '</h1></header>';
    var l = ishlar(x.b), j = l.indexOf(x), yana = l.slice(j + 1).concat(l.slice(0, j)).slice(0, 4);
    var oxir = '<h2 class="bolim-yorliq">' + T('Shu bo‘limdan yana') + '</h2>' + royxatHtml(yana);
    if (!x.q) return X.sahifa(bosh + QULF.blok() + oxir, x.s);
    var S = X.S, ok = S.qanday && S.qanday[x.id];
    X.sahifa(bosh + '<ol class="qd-qadam">' + x.q.map(function (s) { return '<li>' + bezak(s) + '</li>'; }).join('') + '</ol>' +
      (x.p ? '<section class="qd-sorov"><div><strong>' + T('Sun’iy intellektga yuboriladigan so‘rov') + '</strong><button type="button" id="qdNusxa">' + T('Nusxalash') + '</button></div><pre id="qdMatn">' + X.esc(x.p) + '</pre>' + (x.p.indexOf('[') >= 0 ? '<small>' + T('Kvadrat qavs ichini o‘zingizga moslab yozing.') + '</small>' : '') + '</section>' : '') +
      (x.e ? '<div class="qd-eslatma"><b>' + T('Eslatma') + '</b><p>' + bezak(x.e) + '</p></div>' : '') +
      '<div class="qadam-tugmalar qd-tugmalar">' + (x.d ? '<a class="tugma ikkinchi" href="' + x.d + '">' + T('Shu mavzuning darsini ochish') + '</a>' : '') +
      '<button type="button" class="tugma' + (ok ? ' qd-bajarildi' : '') + '" id="qdOk" aria-pressed="' + !!ok + '">' + T(ok ? 'Bajarildi ✓' : 'Bajardim') + '</button></div>' + oxir, x.s);
    var n = document.getElementById('qdNusxa');
    if (n) n.addEventListener('click', function () { nusxala(x.p, function () { n.textContent = T('Nusxalandi ✓'); setTimeout(function () { n.textContent = T('Nusxalash'); }, 2000); }); });
    document.getElementById('qdOk').addEventListener('click', function () {
      var S = X.S; S.qanday = S.qanday || {};
      if (S.qanday[x.id]) delete S.qanday[x.id]; else S.qanday[x.id] = 1;
      X.saqla();
      var on = !!S.qanday[x.id]; this.textContent = T(on ? 'Bajarildi ✓' : 'Bajardim'); this.setAttribute('aria-pressed', on); this.classList.toggle('qd-bajarildi', on);
    });
  }

  window.QANDAYSAHIFA = {
    sahifa: function (q) {
      if (!q) return royxat();
      if (q.indexOf('b-') === 0) return bolimSahifa(q.slice(2));
      var x = D().ishlar.filter(function (y) { return y.id === q; })[0];
      if (x) return ish(x);
      royxat();
    },
    /* Bosh sahifadagi karta */
    karta: function () {
      if (!window.QANDAY) return '';
      return '<a class="qd-karta" href="#/qanday"><span class="qd-k-belgi" aria-hidden="true">?</span><span><strong>' + T('Qanday qilaman?') + '</strong><small>' + T('Kompyuter va sun’iy intellekt bilan qilinadigan {0} ta ish, qadam-baqadam.', D().ishlar.length) + '</small></span><em aria-hidden="true">›</em></a>';
    }
  };
})();
