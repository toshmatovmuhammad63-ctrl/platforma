/* Kompyuter atamalari lug‘ati: qidirish va 5 tadan o‘rganish kartochkalari.
   #/lugat — ro‘yxat, #/lugat/organish — kartochkalar. Ma’lumot: data/lugat.js */
(function () {
  'use strict';
  TIL.qosh({
    'Qidirish: masalan, router': ['Поиск: например, router', 'Search: for example, router'],
    'Hammasi': ['Все', 'All'],
    'Qurilmalar': ['Устройства', 'Devices'],
    'Fayl va dasturlar': ['Файлы и программы', 'Files and programs'],
    'Internet': ['Интернет', 'Internet'],
    'Xavfsizlik': ['Безопасность', 'Safety'],
    'Dasturlash': ['Программирование', 'Coding'],
    'Tugmalar': ['Клавиши', 'Keys'],
    '5 ta so‘z o‘rganish': ['Выучить 5 слов', 'Learn 5 words'],
    'Siz {0} ta so‘zni o‘rgandingiz': ['Вы выучили слов: {0}', 'You have learned {0} words'],
    'Bu atama topilmadi. Boshqacha yozib ko‘ring.': ['Такой термин не найден. Попробуйте написать иначе.', 'No such term. Try another spelling.'],
    'Bu nima? Avval o‘zingiz ayting, keyin tekshiring.': ['Что это? Сначала скажите сами, потом проверьте.', 'What is it? Say it yourself first, then check.'],
    'Izohni ko‘rish': ['Показать объяснение', 'Show explanation'],
    'Bildim': ['Знаю', 'I know it'],
    'Keyinroq takrorlayman': ['Повторю позже', 'Repeat later'],
    '{0} ta yangi so‘z. Zo‘r ish!': ['Новых слов: {0}. Отличная работа!', '{0} new words. Great work!'],
    'Yana 5 ta': ['Ещё 5', '5 more'],
    'Bosh sahifaga': ['На главную', 'Home'],
    'Lug‘at': ['Словарь', 'Dictionary'],
    'O‘rganilgan': ['Выучено', 'Learned']
  });
  var BOLIM = [['', 'Hammasi'], ['q', 'Qurilmalar'], ['f', 'Fayl va dasturlar'], ['i', 'Internet'], ['x', 'Xavfsizlik'], ['d', 'Dasturlash'], ['t', 'Tugmalar']];
  function I() { return window.PLATFORMA_ICH; }
  function L() { return Math.max(0, TIL.tillar.indexOf(TIL.kod)); }
  function bugun() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function kalit(t) { return t[3]; }
  function norm(s) { return String(s).toLowerCase().replace(/[‘’ʻʼ`']/g, '').replace(/ё/g, 'е'); }
  function boshqa(t) { var i = L(); return [t[1], t[2], t[3]].filter(function (x, j) { return j !== i && x !== t[1 + i]; }).filter(function (x, j, a) { return a.indexOf(x) === j; }).join(' · '); }
  function bilgan() { return Object.keys(I().S.lugat || {}).length; }

  function royxat() {
    var X = I(), D = window.LUGAT_MALUMOT, i = L(), bolim = '';
    var h = X.yolak([[T('Bosh sahifa'), '#/'], [T('Lug‘at')]]) +
      '<header class="mavzu-bosh lg-bosh"><h1>' + T('Kompyuter lug‘ati') + '</h1><p>' + T('{0} ta atama · 3 tilda', D.length) + ' · ' + T('Siz {0} ta so‘zni o‘rgandingiz', bilgan()) + '</p>' +
      '<a class="tugma" href="#/lugat/organish">' + T('5 ta so‘z o‘rganish') + '</a></header>' +
      '<div class="lg-ust"><input type="search" id="lgQ" class="lg-qidir" placeholder="' + T('Qidirish: masalan, router') + '" autocomplete="off"><div class="lg-chip" role="group">' +
      BOLIM.map(function (b, j) { return '<button type="button" data-b="' + b[0] + '"' + (j ? '' : ' class="faol"') + '>' + T(b[1]) + '</button>'; }).join('') + '</div></div><ul class="lg-royxat" id="lgR"></ul>';
    X.sahifa(h, T('Lug‘at'));
    var q = document.getElementById('lgQ'), r = document.getElementById('lgR');
    function chiz() {
      var s = norm(q.value.trim()), oq = X.S.lugat || {};
      var l = D.filter(function (t) { return (!bolim || t[0] === bolim) && (!s || norm(t[1] + ' ' + t[2] + ' ' + t[3] + ' ' + t[4 + i]).indexOf(s) >= 0); })
        .sort(function (a, b) { var as = s && norm(a[1 + i]).indexOf(s) === 0 ? 0 : 1, bs = s && norm(b[1 + i]).indexOf(s) === 0 ? 0 : 1; return as - bs || a[1 + i].localeCompare(b[1 + i]); });
      r.innerHTML = l.length ? l.map(function (t) {
        return '<li class="lg-soz b-' + t[0] + '"><div><strong>' + X.esc(t[1 + i]) + '</strong>' + (oq[kalit(t)] ? '<span class="lg-bor" title="' + T('O‘rganilgan') + '">✓</span>' : '') + '</div><small>' + X.esc(boshqa(t)) + '</small><p>' + X.esc(t[4 + i]) + '</p></li>';
      }).join('') : '<li class="lg-yoq">' + T('Bu atama topilmadi. Boshqacha yozib ko‘ring.') + '</li>';
    }
    q.addEventListener('input', chiz);
    Array.prototype.forEach.call(document.querySelectorAll('.lg-chip button'), function (b) {
      b.addEventListener('click', function () { bolim = b.getAttribute('data-b'); Array.prototype.forEach.call(document.querySelectorAll('.lg-chip button'), function (x) { x.classList.toggle('faol', x === b); }); chiz(); });
    });
    chiz();
  }

  function organish() {
    var X = I(), D = window.LUGAT_MALUMOT, oq = X.S.lugat || {};
    function aralash(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
    var yangi = aralash(D.filter(function (t) { return !oq[kalit(t)]; }));
    var navbat = yangi.slice(0, 5);
    if (navbat.length < 5) navbat = navbat.concat(aralash(D.filter(function (t) { return oq[kalit(t)] && oq[kalit(t)] !== bugun(); })).slice(0, 5 - navbat.length));
    var jami = navbat.length, tayyor = 0;
    X.sahifa(X.yolak([[T('Bosh sahifa'), '#/'], [T('Lug‘at'), '#/lugat'], [T('5 ta so‘z o‘rganish')]]) + '<h1 class="vh">' + T('5 ta so‘z o‘rganish') + '</h1><div id="kart"></div>', T('Lug‘at'));
    var k = document.getElementById('kart');
    function karta() {
      var i = L();
      if (!navbat.length) {
        k.innerHTML = '<div class="kt-tamom">' + PROPI.ayt('xursand', TIL.kod === 'uz' ? PROPI.matn('ajoyib') + '<br><small>' + tayyor + ' ta yangi so‘z o‘rgandingiz.</small>' : T('{0} ta yangi so‘z. Zo‘r ish!', tayyor)) + '<div class="qadam-tugmalar"><button type="button" class="tugma ikkinchi" id="yana">' + T('Yana 5 ta') + '</button><a class="tugma" href="#/">' + T('Bosh sahifaga') + '</a></div></div>';
        document.getElementById('yana').addEventListener('click', organish);
        var q = k.querySelector('.propi-qator'); q.insertAdjacentHTML('beforeend', PROPI.tugma()); PROPI.gapir('ajoyib', q);
        return;
      }
      var t = navbat[0];
      k.innerHTML = '<div class="kt-bosh"><span>' + tayyor + ' / ' + jami + '</span><span class="chiziq"><i style="width:' + Math.round(tayyor * 100 / jami) + '%"></i></span></div>' +
        '<div class="kt-karta"><small>' + T(BOLIM.filter(function (b) { return b[0] === t[0]; })[0][1]) + '</small><strong>' + X.esc(t[1 + i]) + '</strong><span>' + X.esc(boshqa(t)) + '</span>' +
        '<p class="kt-savol" id="ktIzoh">' + T('Bu nima? Avval o‘zingiz ayting, keyin tekshiring.') + '</p></div>' +
        '<div class="qadam-tugmalar" id="ktT"><button type="button" class="tugma" id="ktKor">' + T('Izohni ko‘rish') + '</button></div>';
      document.getElementById('ktKor').addEventListener('click', function () {
        var p = document.getElementById('ktIzoh'); p.textContent = t[4 + i]; p.className = 'kt-izoh';
        document.getElementById('ktT').innerHTML = '<button type="button" class="tugma ikkinchi" id="ktKeyin">' + T('Keyinroq takrorlayman') + '</button><button type="button" class="tugma" id="ktBildim">' + T('Bildim') + ' ✓</button>';
        document.getElementById('ktKeyin').addEventListener('click', function () { navbat.push(navbat.shift()); karta(); });
        document.getElementById('ktBildim').addEventListener('click', function () {
          var S = X.S; S.lugat = S.lugat || {}; S.lugat[kalit(t)] = bugun(); X.saqla(); navbat.shift(); tayyor++; karta();
        });
      });
    }
    karta();
  }
  window.LUGATSAHIFA = function (q) { if (q === 'organish') organish(); else royxat(); };
})();
