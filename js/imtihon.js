/* Imtihon rejimi: mavjud test savollaridan, vaqt bilan, javob faqat oxirida ko‘rinadi.
   Bepul saytda faqat ochiq (bepul) mavzular savollari; to‘liq platformada hammasi.
   Boshlangan imtihon shu qurilmada saqlanadi — sahifa yangilansa ham davom etadi. */
(function () {
  'use strict';
  TIL.qosh({
    'Imtihon': ['Экзамен', 'Exam'],
    'Haqiqiy imtihondek: vaqt ketadi, javoblar faqat oxirida ko‘rsatiladi.': ['Как на настоящем экзамене: идёт время, ответы видны только в конце.', 'Like a real exam: the clock runs and answers appear only at the end.'],
    'Qaysi mavzulardan?': ['Из каких тем?', 'Which topics?'],
    'Nechta savol?': ['Сколько вопросов?', 'How many questions?'],
    '{0} ta savol': ['{0} вопросов', '{0} questions'],
    '{0} daqiqa vaqt beriladi · o‘tish bali 70%': ['Даётся {0} мин · проходной балл 70%', '{0} minutes · pass mark 70%'],
    'Imtihonni boshlash': ['Начать экзамен', 'Start exam'],
    'Oxirgi natijalar': ['Последние результаты', 'Recent results'],
    'Savol {0} / {1}': ['Вопрос {0} из {1}', 'Question {0} of {1}'],
    '← Oldingi': ['← Назад', '← Back'],
    'Keyingi →': ['Далее →', 'Next →'],
    'Yakunlash': ['Завершить', 'Finish'],
    '{0} ta savolga javob berilmagan. Baribir yakunlaysizmi?': ['Без ответа: {0}. Всё равно завершить?', '{0} questions are unanswered. Finish anyway?'],
    'Imtihonni bekor qilish': ['Отменить экзамен', 'Cancel exam'],
    'Imtihon bekor qilinsinmi? Natija saqlanmaydi.': ['Отменить экзамен? Результат не сохранится.', 'Cancel the exam? The result will not be saved.'],
    'Vaqt tugadi!': ['Время вышло!', 'Time is up!'],
    'Imtihondan o‘tdingiz!': ['Экзамен сдан!', 'You passed!'],
    'Hali o‘tmadingiz — lekin juda yaqin.': ['Пока не сдан — но вы близко.', 'Not passed yet — but you are close.'],
    'Hali o‘tmadingiz. Xatolarni ko‘rib, yana urinib ko‘ring.': ['Пока не сдан. Посмотрите ошибки и попробуйте снова.', 'Not passed yet. Review the mistakes and try again.'],
    '{0} / {1} to‘g‘ri': ['Верно {0} из {1}', '{0} of {1} correct'],
    'Sarflangan vaqt: {0}': ['Затраченное время: {0}', 'Time used: {0}'],
    'Qayta takrorlash kerak bo‘lgan mavzular': ['Темы, которые стоит повторить', 'Topics to review'],
    '{0} ta xato': ['Ошибок: {0}', '{0} mistakes'],
    'Xato javoblarim ({0})': ['Мои ошибки ({0})', 'My mistakes ({0})'],
    'Sizning javobingiz': ['Ваш ответ', 'Your answer'],
    'To‘g‘ri javob': ['Правильный ответ', 'Correct answer'],
    'javob yo‘q': ['нет ответа', 'no answer'],
    'Yangi imtihon': ['Новый экзамен', 'New exam'],
    'To‘g‘ri': ['Верно', 'True'],
    'Noto‘g‘ri': ['Неверно', 'False'],
    'Hozircha bu yerda savol yetarli emas.': ['Пока здесь недостаточно вопросов.', 'Not enough questions here yet.'],
    'Bepul rejimda savollar bepul darslardan olinadi.': ['В бесплатном режиме вопросы берутся из бесплатных уроков.', 'In free mode, questions come from the free lessons.'],
    'Aralash': ['Вперемешку', 'Mixed'],
    'O‘qigan mavzularim': ['Пройденные темы', 'My studied topics']
  });
  var vaqtchi = null;
  function I() { return window.PLATFORMA_ICH; }
  function bugun() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function aralash(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function mmss(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function ombor() { return 'platforma-imtihon-' + (I().DB.joriy || ''); }
  function oqi() { try { return JSON.parse(localStorage.getItem(ombor())); } catch (e) { return null; } }
  function yoz(h) { try { if (h) localStorage.setItem(ombor(), JSON.stringify(h)); else localStorage.removeItem(ombor()); } catch (e) {} }

  /* Ochiq mavzulardagi test va to‘g‘ri/noto‘g‘ri savollari */
  function savollar(tanlov) {
    var X = I(), S = X.S, r = [];
    window.PLATFORMA.kurslar.forEach(function (k) {
      if (tanlov !== 'aralash' && tanlov !== 'oqigan' && tanlov !== k.id) return;
      X.mavzular(k.id).forEach(function (x) {
        var t = x.t, y = k.id + '/' + t.id;
        if (!X.tayyor(t) || X.qulfli(k.id, t)) return;
        if (tanlov === 'oqigan' && !(S.dars[y] || Object.keys(S.amal).some(function (a) { return a.indexOf(y + '/') === 0; }))) return;
        (t.amaliyotlar || []).forEach(function (a) {
          if (a.tur !== 'test' && a.tur !== 'tf') return;
          (a.savollar || []).forEach(function (q) {
            r.push(a.tur === 'tf' ? { s: q.s, tf: 1, j: q.j ? 0 : 1, i: q.i, k: k.id, m: t.id } : { s: q.s, v: q.v, j: q.j, i: q.i, kod: q.kod, k: k.id, m: t.id });
          });
        });
      });
    });
    return r;
  }
  function tanlovNomi(t) { var X = I(); return t === 'aralash' ? T('Aralash') : t === 'oqigan' ? T('O‘qigan mavzularim') : X.kNomi(X.kursTop(t)); }

  function sozlash() {
    var X = I(), S = X.S;
    var tanlovlar = ['aralash', 'oqigan'].concat(window.PLATFORMA.kurslar.map(function (k) { return k.id; }));
    var soni = {}; tanlovlar.forEach(function (t) { soni[t] = savollar(t).length; });
    tanlovlar = tanlovlar.filter(function (t) { return soni[t] >= 5; });
    var tanlov = tanlovlar[0] || 'aralash', son = 10;
    var tarix = (S.imtihon || []).slice(-5).reverse();
    var h = X.yolak([[T('Bosh sahifa'), '#/'], [T('Imtihon')]]) + '<header class="mavzu-bosh"><h1>' + T('Imtihon rejimi') + '</h1></header>' +
      PROPI.ayt('oylayapti', T('Haqiqiy imtihondek: vaqt ketadi, javoblar faqat oxirida ko‘rsatiladi.'));
    if (!tanlovlar.length) { X.sahifa(h + '<div class="tez-blok"><p>' + T('Hozircha bu yerda savol yetarli emas.') + '</p></div>', T('Imtihon')); return; }
    h += '<div class="im-sozlash"><label for="imTanlov">' + T('Qaysi mavzulardan?') + '</label><select id="imTanlov">' + tanlovlar.map(function (t) {
      return '<option value="' + t + '">' + X.esc(tanlovNomi(t)) + ' (' + soni[t] + ')</option>';
    }).join('') + '</select><label>' + T('Nechta savol?') + '</label><div class="im-son" id="imSon"></div><p class="im-izoh" id="imIzoh"></p><button type="button" class="tugma katta" id="imBosh">' + T('Imtihonni boshlash') + ' →</button>' +
      (window.QULF && !QULF.ochiq ? '<p class="im-izoh">' + T('Bepul rejimda savollar bepul darslardan olinadi.') + '</p>' : '') + '</div>';
    if (tarix.length) h += '<section class="im-tarix"><h2 class="bolim-yorliq">' + T('Oxirgi natijalar') + '</h2><ul>' + tarix.map(function (r) {
      var f = Math.round(r.ball * 100 / r.jami);
      return '<li><b class="' + (f >= 70 ? 'otdi' : '') + '">' + f + '%</b><span>' + X.esc(tanlovNomi(r.kurs)) + '<small>' + r.sana.split('-').reverse().join('.') + ' · ' + r.ball + '/' + r.jami + ' · ' + mmss(r.vaqt) + '</small></span></li>';
    }).join('') + '</ul></section>';
    X.sahifa(h, T('Imtihon'));
    function sonlar() {
      var max = soni[tanlov], l = [10, 20, 30].filter(function (n) { return n <= max; });
      if (!l.length) l = [max];
      if (l.indexOf(son) < 0) son = l[0];
      document.getElementById('imSon').innerHTML = l.map(function (n) { return '<button type="button" data-n="' + n + '"' + (n === son ? ' class="faol"' : '') + '>' + T('{0} ta savol', n) + '</button>'; }).join('');
      document.getElementById('imIzoh').textContent = T('{0} daqiqa vaqt beriladi · o‘tish bali 70%', son);
    }
    document.getElementById('imTanlov').addEventListener('change', function () { tanlov = this.value; sonlar(); });
    document.getElementById('imSon').addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (!b) return; son = +b.getAttribute('data-n'); sonlar(); });
    document.getElementById('imBosh').addEventListener('click', function () {
      var l = aralash(savollar(tanlov)).slice(0, son).map(function (q) {
        if (q.tf) return q;
        var t = aralash(q.v.map(function (_, i) { return i; }));
        q.v = t.map(function (i) { return q.v[i]; }); q.j = t.indexOf(q.j); return q;
      });
      yoz({ tanlov: tanlov, savol: l, javob: l.map(function () { return null; }), joriy: 0, bosh: Date.now(), tugash: Date.now() + l.length * 60000 });
      yurit();
    });
    sonlar();
  }

  function variantlar(q) { return q.tf ? [T('To‘g‘ri'), T('Noto‘g‘ri')] : q.v; }

  function yurit() {
    var X = I(), H = oqi();
    if (!H) return sozlash();
    if (Date.now() >= H.tugash) return yakunla(true);
    X.sahifa('<h1 class="vh">' + T('Imtihon') + '</h1><div id="imt"></div>', T('Imtihon'));
    var joy = document.getElementById('imt');
    function chiz() {
      var i = H.joriy, q = H.savol[i], n = H.savol.length, berildi = H.javob.filter(function (x) { return x !== null; }).length;
      joy.innerHTML = '<div class="im-ust"><span>' + T('Savol {0} / {1}', i + 1, n) + '</span><b class="im-soat" id="imSoat">' + mmss((H.tugash - Date.now()) / 1000) + '</b></div><span class="chiziq"><i style="width:' + Math.round(berildi * 100 / n) + '%"></i></span>' +
        '<div class="im-savol"><p class="savol">' + q.s + '</p>' + (q.kod ? '<pre class="kod">' + X.esc(q.kod) + '</pre>' : '') + '<div class="variantlar">' +
        variantlar(q).map(function (v, k) { return '<button type="button" class="variant' + (H.javob[i] === k ? ' tanlandi' : '') + '" data-v="' + k + '"><span class="harf">' + 'ABCD'[k] + '</span><span>' + v + '</span></button>'; }).join('') + '</div></div>' +
        '<div class="qadam-tugmalar"><button type="button" class="tugma ikkinchi" id="imOld"' + (i ? '' : ' disabled') + '>' + T('← Oldingi') + '</button>' +
        (i < n - 1 ? '<button type="button" class="tugma" id="imKey">' + T('Keyingi →') + '</button>' : '<button type="button" class="tugma" id="imTug">' + T('Yakunlash') + '</button>') + '</div>' +
        '<div class="im-palitra">' + H.savol.map(function (_, j) { return '<button type="button" data-j="' + j + '" class="' + (H.javob[j] !== null ? 'bor ' : '') + (j === i ? 'shu' : '') + '">' + (j + 1) + '</button>'; }).join('') + '</div>' +
        '<div class="im-past"><button type="button" class="tugma ikkinchi" id="imTug2">' + T('Yakunlash') + '</button><button type="button" class="havola-tugma" id="imBekor">' + T('Imtihonni bekor qilish') + '</button></div>';
    }
    joy.addEventListener('click', function (e) {
      var v = e.target.closest('[data-v]'), j = e.target.closest('[data-j]'), b = e.target.closest('button');
      if (!b) return;
      if (v) { H.javob[H.joriy] = +v.getAttribute('data-v'); yoz(H); chiz(); return; }
      if (j) { H.joriy = +j.getAttribute('data-j'); yoz(H); chiz(); return; }
      if (b.id === 'imOld') { H.joriy--; yoz(H); chiz(); }
      else if (b.id === 'imKey') { H.joriy++; yoz(H); chiz(); }
      else if (b.id === 'imTug' || b.id === 'imTug2') {
        var bosh = H.javob.filter(function (x) { return x === null; }).length;
        if (!bosh || window.confirm(T('{0} ta savolga javob berilmagan. Baribir yakunlaysizmi?', bosh))) yakunla();
      } else if (b.id === 'imBekor') { if (window.confirm(T('Imtihon bekor qilinsinmi? Natija saqlanmaydi.'))) { yoz(null); clearInterval(vaqtchi); sozlash(); } }
    });
    chiz();
    clearInterval(vaqtchi);
    vaqtchi = setInterval(function () {
      var s = document.getElementById('imSoat');
      if (!s || !document.body.contains(joy)) return clearInterval(vaqtchi);
      var q = (H.tugash - Date.now()) / 1000;
      s.textContent = mmss(q); s.classList.toggle('oz', q < 60);
      if (q <= 0) yakunla(true);
    }, 500);
  }

  function yakunla(vaqtTugadi) {
    clearInterval(vaqtchi);
    var X = I(), H = oqi(); if (!H) return sozlash();
    yoz(null);
    var n = H.savol.length, xato = [];
    H.savol.forEach(function (q, i) { if (H.javob[i] !== q.j) xato.push({ q: q, tan: H.javob[i] }); });
    var ball = n - xato.length, f = Math.round(ball * 100 / n), vaqt = Math.round((Math.min(Date.now(), H.tugash) - H.bosh) / 1000);
    var S = X.S; S.imtihon = (S.imtihon || []).concat([{ sana: bugun(), ball: ball, jami: n, kurs: H.tanlov, vaqt: vaqt }]).slice(-20); X.saqla();
    var mavzular = {}; xato.forEach(function (x) { var y = x.q.k + '/' + x.q.m; mavzular[y] = (mavzular[y] || 0) + 1; });
    var zaif = Object.keys(mavzular).sort(function (a, b) { return mavzular[b] - mavzular[a]; });
    var jumla = f >= 70 ? 'imtihon' : 'yana';
    var gap = TIL.kod === 'uz' ? PROPI.matn(jumla) : T(f >= 70 ? 'Imtihondan o‘tdingiz!' : f >= 50 ? 'Hali o‘tmadingiz — lekin juda yaqin.' : 'Hali o‘tmadingiz. Xatolarni ko‘rib, yana urinib ko‘ring.');
    var h = X.yolak([[T('Bosh sahifa'), '#/'], [T('Imtihon')]]) + '<h1 class="vh">' + T('Imtihon') + '</h1>' +
      PROPI.ayt(f >= 70 ? 'xursand' : 'dalda', gap) +
      '<div class="natija">' + (vaqtTugadi === true ? '<p><b>' + T('Vaqt tugadi!') + '</b></p>' : '') + '<div class="doira" style="--f:' + f + '"><span>' + f + '%</span></div><h2>' + T('{0} / {1} to‘g‘ri', ball, n) + '</h2><p>' + T('Sarflangan vaqt: {0}', mmss(vaqt)) + '</p></div>';
    if (zaif.length) h += '<section class="im-zaif"><h2 class="bolim-yorliq">' + T('Qayta takrorlash kerak bo‘lgan mavzular') + '</h2>' + zaif.map(function (y) {
      var q = y.split('/'), m = X.mavzuTop(q[0], q[1]);
      return m ? '<a href="#/m/' + q[0] + '/' + q[1] + '"><span><strong>' + X.esc(m.t.nomi) + '</strong><small>' + X.esc(X.kNomi(X.kursTop(q[0]))) + ' · ' + T('{0} ta xato', mavzular[y]) + '</small></span><em aria-hidden="true">›</em></a>' : '';
    }).join('') + '</section>';
    if (xato.length) h += '<details class="xatolar"><summary>' + T('Xato javoblarim ({0})', xato.length) + '</summary><ol>' + xato.map(function (x) {
      var v = variantlar(x.q);
      return '<li><p>' + x.q.s + '</p><p class="im-j yoq">' + T('Sizning javobingiz') + ': ' + (x.tan === null ? '<i>' + T('javob yo‘q') + '</i>' : v[x.tan]) + '</p><p class="im-j ok">' + T('To‘g‘ri javob') + ': ' + v[x.q.j] + '</p>' + (x.q.i ? '<p class="im-j">' + x.q.i + '</p>' : '') + '</li>';
    }).join('') + '</ol></details>';
    h += '<div class="qadam-tugmalar"><button type="button" class="tugma" id="imYangi">' + T('Yangi imtihon') + '</button><a class="tugma ikkinchi" href="#/">' + T('Bosh sahifaga') + '</a></div>';
    X.sahifa(h, T('Imtihon'));
    document.getElementById('imYangi').addEventListener('click', sozlash);
    var q = document.querySelector('#ilova .propi-qator'); if (q) { q.insertAdjacentHTML('beforeend', PROPI.tugma()); PROPI.gapir(jumla, q); }
  }
  window.IMTIHON = { sahifa: function () { if (oqi()) yurit(); else sozlash(); } };
})();
