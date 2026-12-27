/* Bugungi reja, ketma-ket kunlar va Propi. Bosh sahifaning tepasida chiqadi (profil bor o‘quvchiga).
   Reja har kuni bir marta tuziladi va shu qurilmada saqlanadi; bajarilgani o‘quvchi natijalaridan aniqlanadi. */
(function () {
  'use strict';
  TIL.qosh({
    'Bo‘limlar': ['Разделы', 'Sections'],
    'Darslar va testlar': ['Уроки и тесты', 'Lessons and tests'],
    'Amaliyot': ['Практика', 'Practice'],
    'Virtual kompyuter, laboratoriya, lug‘at, imtihon': ['Виртуальный компьютер, лаборатории, словарь, экзамен', 'Virtual computer, labs, glossary, exam'],
    'O‘yin bilan o‘rganish': ['Учимся играя', 'Learn by playing'],
    'Ichida: Word va Excel darslari (video bilan)': ['Внутри: уроки Word и Excel (с видео)', 'Includes Word and Excel lessons (with video)'],
    'PowerPoint va boshqa dasturlar': ['PowerPoint и другие программы', 'PowerPoint and other programs'],
    'Amaliy mashq': ['Практика', 'Practice'],
    'Ilmiy ish va hujjatlar': ['Научные работы и документы', 'Research and documents'],
    'Vositalar': ['Инструменты', 'Tools'],
    'PDF, skaner, rasmdan matn, Excel, rezyume, test, QR kod': ['PDF, сканер, текст с фото, Excel, резюме, тесты, QR-код', 'PDF, scanner, text from photos, Excel, CV, tests, QR code'],
    'Sahifa to‘liq yuklanmadi. Internetni tekshirib, qayta yuklang.': ['Страница загрузилась не полностью. Проверьте интернет и перезагрузите.', 'The page did not load fully. Check your internet and reload.'],
    'Qayta yuklash': ['Перезагрузить', 'Reload'],
    'Maqola, kurs ishi, tayyor faylni qolipga solish': ['Статья, курсовая, оформление готового файла', 'Articles, coursework, formatting a finished file'],
    'Kompyuterda ishlar, qadam-baqadam': ['Задачи на компьютере по шагам', 'Computer tasks step by step'],
    'Shaxsiy kabinet': ['Личный кабинет', 'My account'],
    'Natijalar, sertifikat, loyihalar': ['Результаты, сертификат, проекты', 'Results, certificate, projects'],
    '{0} ta kurs · {1} ta mavzu · {2}+ amaliyot': ['Курсов: {0} · тем: {1} · практик: {2}+', '{0} courses · {1} topics · {2}+ tasks'],
    'Bugungi reja': ['План на сегодня', 'Today’s plan'],
    'Xayrli tong, {0}!': ['Доброе утро, {0}!', 'Good morning, {0}!'],
    'Xayrli kun, {0}!': ['Добрый день, {0}!', 'Good afternoon, {0}!'],
    'Xayrli kech, {0}!': ['Добрый вечер, {0}!', 'Good evening, {0}!'],
    'Men Propi. Bugungi rejani birga bajaramizmi?': ['Я Пропи. Выполним план на сегодня вместе?', 'I’m Propi. Shall we do today’s plan together?'],
    'Zo‘r boshlanish! Yana {0} ta ish qoldi.': ['Отличное начало! Осталось дел: {0}.', 'Great start! {0} to go.'],
    'Bitta qoldi, deyarli tayyor!': ['Осталось одно, почти готово!', 'Just one left, almost there!'],
    'Bugungi reja bajarildi. Barakalla, {0}!': ['План на сегодня выполнен. Молодец, {0}!', 'Today’s plan is done. Well done, {0}!'],
    '{0} kun ketma-ket': ['{0} дн. подряд', '{0}-day streak'],
    'Bugun boshlasangiz, seriya boshlanadi': ['Начните сегодня — и пойдёт серия', 'Start today to begin a streak'],
    'Bugun ham bitta ish qiling — seriya uzilmasin': ['Сделайте хоть одно дело, чтобы серия не прервалась', 'Do one task today to keep the streak'],
    '{0} / {1} bajarildi': ['Выполнено {0} из {1}', '{0} of {1} done'],
    'Darsni o‘qing': ['Прочитайте урок', 'Read the lesson'],
    'Testdan 80% oling': ['Наберите 80% в тесте', 'Score 80% on the test'],
    'Amaliy ishni bajaring': ['Выполните практику', 'Do the practice task'],
    'Testni takrorlang': ['Повторите тест', 'Retake the test'],
    'Lug‘atdan 5 ta so‘z o‘rganing': ['Выучите 5 слов из словаря', 'Learn 5 words from the dictionary'],
    '{0} / 5 so‘z': ['{0} из 5 слов', '{0} of 5 words'],
    'Imtihon topshiring': ['Сдайте экзамен', 'Take an exam'],
    '10 ta savol, vaqt bilan': ['10 вопросов на время', '10 questions, timed'],
    'Kompyuter lug‘ati': ['Компьютерный словарь', 'Computer dictionary'],
    '{0} ta atama · 3 tilda': ['{0} терминов · на 3 языках', '{0} terms · in 3 languages'],
    'Imtihon rejimi': ['Режим экзамена', 'Exam mode'],
    'Vaqt cheklangan, natija oxirida': ['Ограничено по времени, результат в конце', 'Timed, results at the end'],
    'Propi bilan gaplashish': ['Поговорить с Пропи', 'Talk to Propi'],
    'Maslahat: parolni hech kimga aytmang, SMS-kodni ham.': ['Совет: никому не сообщайте пароль и SMS-код.', 'Tip: never share your password or SMS code.'],
    'Maslahat: ishingizni Ctrl + S bilan tez-tez saqlang.': ['Совет: чаще сохраняйте работу клавишами Ctrl + S.', 'Tip: save your work often with Ctrl + S.'],
    'Maslahat: xato qilsangiz Ctrl + Z orqaga qaytaradi.': ['Совет: ошиблись — Ctrl + Z вернёт назад.', 'Tip: made a mistake? Ctrl + Z undoes it.'],
    'Har kuni 15 daqiqa — haftada bir marta 2 soatdan foydaliroq.': ['15 минут каждый день полезнее двух часов раз в неделю.', '15 minutes a day beats 2 hours once a week.'],
    'Bugungi so‘z: {0}. {1}': ['Слово дня: {0}. {1}', 'Word of the day: {0}. {1}'],
    'Yana maslahat': ['Ещё совет', 'Another tip'],
    'Propi bilan har kuni bir qadam': ['С Пропи — шаг каждый день', 'One step a day with Propi'],
    'Bugungi reja: dars, test va 5 ta yangi so‘z': ['План на сегодня: урок, тест и 5 новых слов', 'Today’s plan: a lesson, a test and 5 new words'],
    'Har kuni nimadan boshlashni o‘ylab o‘tirmaysiz.': ['Не нужно думать, с чего начать.', 'No need to work out where to start.'],
    'Ketma-ket kunlar': ['Дни подряд', 'Day streak'],
    'Har kuni kirsangiz olov o‘chmaydi.': ['Занимайтесь каждый день — огонь не гаснет.', 'Study every day and the flame stays lit.'],
    'Kompyuter lug‘ati va imtihon rejimi': ['Словарь и режим экзамена', 'Dictionary and exam mode'],
    'Atamalar 3 tilda, bilimingizni vaqt bilan sinang.': ['Термины на 3 языках и проверка на время.', 'Terms in 3 languages and timed self-checks.'],
    'Propi bilan boshlash': ['Начать с Пропи', 'Start with Propi']
  });
  var HAFTA = { uz: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'], ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] };
  function I() { return window.PLATFORMA_ICH; }
  function kalit(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function bugun() { return kalit(new Date()); }
  function seriya(kunlar) {
    var b = kunlar || {}, d = new Date(), n = 0;
    if (!(kalit(d) in b)) d.setDate(d.getDate() - 1);
    while (kalit(d) in b) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- Rejani tuzish ---------- */
  function keyingiMavzu() {
    var X = I(), S = X.S, P = window.PLATFORMA;
    var tartib = P.kurslar.map(function (k) { return k.id; });
    var oxirgi = (S.oxirgiMavzu || '').split('/')[0];
    [['kompyuter-0dan'], [oxirgi]].forEach(function (x) { var k = x[0]; if (k && tartib.indexOf(k) >= 0) tartib.splice(0, 0, tartib.splice(tartib.indexOf(k), 1)[0]); });
    for (var i = 0; i < tartib.length; i++) {
      var l = X.mavzular(tartib[i]);
      for (var j = 0; j < l.length; j++) {
        var t = l[j].t, k = tartib[i];
        if (!X.tayyor(t) || X.qulfli(k, t) || X.navbat(k, t)) continue;
        if (X.mavzuTugadi(k, t) || (S.dars[k + '/' + t.id] && X.otdi(k, t))) continue;
        return { k: k, t: t };
      }
    }
    return null;
  }
  function takrorMavzu() {
    var X = I(), P = window.PLATFORMA, l = [];
    P.kurslar.forEach(function (k) { X.mavzular(k.id).forEach(function (x) { if (X.tayyor(x.t) && !X.qulfli(k.id, x.t) && X.asosiyTest(x.t)) l.push({ k: k.id, t: x.t }); }); });
    return l.length ? l[new Date().getDate() % l.length] : null;
  }
  function tuz() {
    var X = I(), S = X.S, v = [], x = keyingiMavzu();
    if (x) {
      v.push({ tur: 'dars', k: x.k, m: x.t.id });
      var a = X.asosiyTest(x.t), am = (x.t.amaliyotlar || [])[0];
      if (a) v.push({ tur: 'test', k: x.k, m: x.t.id }); else if (am) v.push({ tur: 'amal', k: x.k, m: x.t.id, a: am.id });
    } else {
      var y = takrorMavzu();
      if (y) { var b = X.asosiyTest(y.t), n = S.amal[y.k + '/' + y.t.id + '/' + b.id]; v.push({ tur: 'takror', k: y.k, m: y.t.id, a: b.id, marta: n ? n.marta : 0 }); }
    }
    var kun = new Date().getDay();
    v.push(kun === 0 || kun === 6 ? { tur: 'imtihon' } : { tur: 'lugat' });
    if (v.length < 3) v.push(kun === 0 || kun === 6 ? { tur: 'lugat' } : { tur: 'imtihon' });
    return v;
  }
  function ombor() { return 'platforma-reja-' + (I().DB.joriy || ''); }
  function reja() {
    var X = I(), r = null;
    try { r = JSON.parse(localStorage.getItem(ombor())); } catch (e) {}
    /* mavzu yopilib qolgan yoki o‘chgan bo‘lsa — qayta tuziladi */
    var yaroqli = r && r.sana === bugun() && r.v && r.v.every(function (q) { if (!q.k) return true; var m = X.mavzuTop(q.k, q.m); return !!m && !X.qulfli(q.k, m.t); });
    if (!yaroqli) { r = { sana: bugun(), v: tuz() }; try { localStorage.setItem(ombor(), JSON.stringify(r)); } catch (e) {} }
    return r;
  }
  function bugungiSoz() { var S = I().S, n = 0, k; for (k in S.lugat || {}) if (S.lugat[k] === bugun()) n++; return n; }

  function qadam(q) {
    var X = I(), S = X.S, m = q.k ? X.mavzuTop(q.k, q.m) : null, past = m ? m.t.nomi + ' · ' + X.kNomi(X.kursTop(q.k)) : '';
    if (q.tur === 'dars') return { nom: T('Darsni o‘qing'), past: past, href: '#/m/' + q.k + '/' + q.m, ok: !!S.dars[q.k + '/' + q.m] };
    if (q.tur === 'test') return { nom: T('Testdan 80% oling'), past: past, href: '#/m/' + q.k + '/' + q.m + '/test', ok: !!m && X.otdi(q.k, m.t) };
    if (q.tur === 'amal') { var am = null; (m.t.amaliyotlar || []).forEach(function (a) { if (a.id === q.a) am = a; }); return { nom: T('Amaliy ishni bajaring'), past: past, href: '#/a/' + q.k + '/' + q.m + '/' + q.a, ok: !!am && !!X.amalN(q.k + '/' + q.m, am) }; }
    if (q.tur === 'takror') { var n = S.amal[q.k + '/' + q.m + '/' + q.a]; return { nom: T('Testni takrorlang'), past: past, href: '#/a/' + q.k + '/' + q.m + '/' + q.a, ok: !!n && n.marta > q.marta }; }
    if (q.tur === 'lugat') { var s = Math.min(5, bugungiSoz()); return { nom: T('Lug‘atdan 5 ta so‘z o‘rganing'), past: T('{0} / 5 so‘z', s), href: '#/lugat/organish', ok: s >= 5 }; }
    return { nom: T('Imtihon topshiring'), past: T('10 ta savol, vaqt bilan'), href: '#/imtihon', ok: (S.imtihon || []).some(function (x) { return x.sana === bugun(); }) };
  }

  var BELGI = {
    olov: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.500-4.500 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="#ff8a1f"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd24a"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4.500 4.500L19 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lugat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/></svg>',
    soat: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>'
  };

  function hafta(kunlar) {
    var d = new Date(), bk = bugun(), h = '';
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    var nom = HAFTA[TIL.kod] || HAFTA.uz;
    for (var i = 0; i < 7; i++) {
      var k = kalit(d), bor = k in (kunlar || {});
      h += '<span class="bg-kun' + (bor ? ' bor' : '') + (k === bk ? ' shu' : '') + '"><i>' + (bor ? BELGI.ok : '') + '</i>' + nom[i] + '</span>';
      d.setDate(d.getDate() + 1);
    }
    return h;
  }

  function maslahatlar() {
    var l = [T('Maslahat: parolni hech kimga aytmang, SMS-kodni ham.'), T('Maslahat: ishingizni Ctrl + S bilan tez-tez saqlang.'), T('Maslahat: xato qilsangiz Ctrl + Z orqaga qaytaradi.'), T('Har kuni 15 daqiqa — haftada bir marta 2 soatdan foydaliroq.')];
    var w = window.LUGAT_MALUMOT;
    if (w) { var t = w[Math.floor(Date.now() / 864e5) % w.length], i = Math.max(0, TIL.tillar.indexOf(TIL.kod)); l.unshift(T('Bugungi so‘z: {0}. {1}', t[1 + i], t[4 + i])); }
    return l;
  }

  function html() {
    var X = I(), S = X.S;
    if (S === X.BOSH) return '';
    var v = reja().v.map(qadam), tay = v.filter(function (x) { return x.ok; }).length, n = v.length, s = seriya(S.kunlar), ism = X.esc(S.ism);
    var soat = new Date().getHours(), salom = T(soat < 11 ? 'Xayrli tong, {0}!' : soat < 18 ? 'Xayrli kun, {0}!' : 'Xayrli kech, {0}!', ism);
    var gap, kay;
    if (tay === n) { gap = T('Bugungi reja bajarildi. Barakalla, {0}!', ism); kay = 'xursand'; }
    else if (tay === 0) { gap = '<b>' + salom + '</b> ' + T('Men Propi. Bugungi rejani birga bajaramizmi?'); kay = 'salom'; }
    else { gap = n - tay === 1 ? T('Bitta qoldi, deyarli tayyor!') : T('Zo‘r boshlanish! Yana {0} ta ish qoldi.', n - tay); kay = 'dalda'; }
    var sn = s && (bugun() in (S.kunlar || {})) ? T('{0} kun ketma-ket', s) : s ? T('Bugun ham bitta ish qiling — seriya uzilmasin') : T('Bugun boshlasangiz, seriya boshlanadi');
    var keyingi = -1; v.some(function (x, i) { if (!x.ok) { keyingi = i; return true; } return false; });
    holatJumla = tay === n ? 'bajarildi' : tay === 0 ? 'salom' : n - tay === 1 ? 'bitta' : 'davom';
    return '<section class="bugun" aria-label="' + T('Bugungi reja') + '">' +
      '<div class="bg-propi"><button type="button" class="bg-propi-tugma" id="propiBos" aria-label="' + T('Yana maslahat') + '">' + PROPI.svg(kay) + '</button><p class="bg-gap" id="propiGap" aria-live="polite">' + gap + '</p>' + PROPI.tugma() + '</div>' +
      '<div class="bg-seriya"><span class="bg-olov' + (s ? '' : ' sovuq') + '">' + BELGI.olov + '<b>' + s + '</b></span><span class="bg-sn">' + sn + '</span></div><div class="bg-hafta">' + hafta(S.kunlar) + '</div>' +
      '<div class="bg-reja"><div class="bg-reja-bosh"><h2>' + T('Bugungi reja') + '</h2><span>' + T('{0} / {1} bajarildi', tay, n) + '</span></div><span class="bg-chiziq"><i style="width:' + Math.round(tay * 100 / n) + '%"></i></span><ol>' +
      v.map(function (x, i) { return '<li class="' + (x.ok ? 'ok' : i === keyingi ? 'navbat' : '') + '"><a href="' + x.href + '"><i class="bg-doira">' + (x.ok ? BELGI.ok : i + 1) + '</i><span><strong>' + x.nom + '</strong><small>' + X.esc(x.past) + '</small></span><em aria-hidden="true">›</em></a></li>'; }).join('') +
      '</ol></div></section>';
  }
  /* lug‘at va imtihon — «Amaliyot» bo‘limida */
  function mashq() {
    return '<section class="bg-ikki">' +
      '<a class="bg-karta" href="#/lugat"><span class="bg-k-belgi">' + BELGI.lugat + '</span><strong>' + T('Kompyuter lug‘ati') + '</strong><small>' + T('{0} ta atama · 3 tilda', (window.LUGAT_MALUMOT || []).length) + '</small></a>' +
      '<a class="bg-karta imt" href="#/imtihon"><span class="bg-k-belgi">' + BELGI.soat + '</span><strong>' + T('Imtihon rejimi') + '</strong><small>' + T('Vaqt cheklangan, natija oxirida') + '</small></a></section>';
  }
  var holatJumla = 'salom';
  function ula() {
    var b = document.getElementById('propiBos'), p = document.getElementById('propiGap'), i = 0;
    if (!b) return;
    /* 1-bosish — holatga mos jumla, keyingilari — maslahatlar. O‘zbekcha interfeysda ovoz bilan. */
    var l = maslahatlar();
    if (TIL.kod === 'uz') l = [holatJumla, 'parol', 'saqlash', 'qaytarish'].map(function (id) { return { id: id, matn: PROPI.matn(id) }; }); /* faqat ovozi bor jumlalar */
    else l = l.map(function (x) { return { matn: x }; });
    b.addEventListener('click', function () {
      var x = l[i++ % l.length];
      p.textContent = x.matn;
      if (x.id) PROPI.gapir(x.id, b);
    });
  }
  /* Kirmaganlar uchun bosh sahifadagi bo‘lim */
  function landing() {
    function li(a, b) { return '<li><b>' + T(a) + '</b><span>' + T(b) + '</span></li>'; }
    return '<section class="lnd-propi">' + PROPI.svg('salom') + '<h2>' + T('Propi bilan har kuni bir qadam') + '</h2><ul>' +
      li('Bugungi reja: dars, test va 5 ta yangi so‘z', 'Har kuni nimadan boshlashni o‘ylab o‘tirmaysiz.') + li('Ketma-ket kunlar', 'Har kuni kirsangiz olov o‘chmaydi.') + li('Kompyuter lug‘ati va imtihon rejimi', 'Atamalar 3 tilda, bilimingizni vaqt bilan sinang.') +
      '</ul><a class="tugma" href="#/kirish">' + T('Propi bilan boshlash') + ' →</a></section>';
  }
  window.REJA = { html: html, mashq: mashq, ula: ula, seriya: seriya, landing: landing };
})();
