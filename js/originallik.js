/* «Tekshirish va himoya»: #/tekshiruv
   1) Originallikni dastlabki tekshirish: matn gaplari Vikipediya maqolalari va foydalanuvchi qo‘ygan manba matni
      bilan so‘zma-so‘z solishtiriladi (ketma-ket 4 so‘z). Bu rasmiy antiplagiat emas va foiz chiqarmaydi.
   2) Himoya savollari: talabaning o‘z matnidan qoida asosida tuziladi.
   Sun’iy intellekt va pullik xizmat ishlatilmaydi. */
(function () {
  'use strict';
  TIL.qosh({
    'Tekshirish va himoya': ['Проверка и защита', 'Check and defence'],
    'Originallik va himoya savollari': ['Оригинальность и вопросы к защите', 'Originality and defence questions'],
    'Ko‘chirilgan gaplarni toping, o‘z so‘zingiz bilan yozing va himoyaga tayyorlaning.': ['Найдите списанные предложения, перепишите своими словами и подготовьтесь к защите.', 'Find copied sentences, rewrite them in your own words and prepare for your defence.'],
    'Bu OTMning rasmiy antiplagiati emas. Matn faqat Vikipediya (o‘zbek, rus yoki ingliz) va siz qo‘ygan manba matni bilan so‘zma-so‘z solishtiriladi. Boshqa saytlar, kitoblar va talabalar ishlari tekshirilmaydi.': ['Это не официальный антиплагиат вуза. Текст дословно сравнивается только с Википедией (узбекской, русской или английской) и с вашим текстом источника. Другие сайты, книги и студенческие работы не проверяются.', 'This is not your university’s official plagiarism check. The text is compared word for word only with Wikipedia (Uzbek, Russian or English) and the source text you paste. Other sites, books and student papers are not checked.'],
    'Tekshirishda matningizdan qisqa parchalar Vikipediya qidiruviga yuboriladi.': ['Для проверки короткие отрывки вашего текста отправляются в поиск Википедии.', 'Short excerpts of your text are sent to Wikipedia search.'],
    'Qaysi matn?': ['Какой текст?', 'Which text?'],
    'Maqola qoralamam': ['Черновик статьи', 'My article draft'],
    'Mavzudan boshlagan ishim': ['Работа по теме', 'My topic draft'],
    'Boshqa matn': ['Другой текст', 'Other text'],
    'Matn': ['Текст', 'Text'],
    'Ishingiz matnini shu yerga qo‘ying…': ['Вставьте сюда текст работы…', 'Paste your text here…'],
    'Saytdan yoki kitobdan olgan joyingiz bo‘lsa, asl matnini ham qo‘ying (ixtiyoriy)': ['Если брали с сайта или из книги, вставьте и оригинал (необязательно)', 'If you took text from a site or book, paste the original too (optional)'],
    'Manbaning asl matni…': ['Оригинальный текст источника…', 'Original source text…'],
    'Originallikni tekshirish': ['Проверить оригинальность', 'Check originality'],
    'Himoya savollari': ['Вопросы к защите', 'Defence questions'],
    'Kamida 3–4 gap yozing.': ['Напишите хотя бы 3–4 предложения.', 'Write at least 3–4 sentences.'],
    'Vikipediyadan qidirilmoqda… {0}/{1}': ['Поиск в Википедии… {0}/{1}', 'Searching Wikipedia… {0}/{1}'],
    'Vikipediyaga ulanib bo‘lmadi. Internetni tekshirib, qayta bosing.': ['Не удалось подключиться к Википедии. Проверьте интернет и нажмите снова.', 'Could not reach Wikipedia. Check your connection and try again.'],
    'Tekshirilgan manbalarda ko‘chirilgan gap topilmadi.': ['В проверенных источниках списанных предложений не найдено.', 'No copied sentences found in the checked sources.'],
    'Bu ish 100% original degani emas: rasmiy antiplagiat ko‘proq manbani tekshiradi.': ['Это не значит, что работа оригинальна на 100%: официальный антиплагиат проверяет больше источников.', 'This does not mean the work is 100% original: official checkers search more sources.'],
    'Solishtirish uchun mos maqola topilmadi.': ['Подходящих статей для сравнения не найдено.', 'No suitable articles found to compare with.'],
    'Ko‘chirilganga o‘xshash gaplar: {0} ta': ['Похожих на списанные предложений: {0}', 'Sentences that look copied: {0}'],
    'Tekshirilgan gaplar: {0} ta. Solishtirilgan manbalar: {1} ta.': ['Проверено предложений: {0}. Источников для сравнения: {1}.', 'Sentences checked: {0}. Sources compared: {1}.'],
    'Havolali iqtiboslar ({0} ta) ko‘chirma hisoblanmadi.': ['Цитаты со ссылкой ({0}) не считаются списыванием.', 'Quotes with a reference ({0}) are not counted as copying.'],
    'Kirillcha o‘zbek matni Vikipediya bilan to‘liq solishtirilmaydi.': ['Узбекский текст кириллицей сравнивается с Википедией не полностью.', 'Cyrillic Uzbek text cannot be fully compared with Wikipedia.'],
    'Faqat birinchi {0} ta gap tekshirildi.': ['Проверены только первые предложения: {0}.', 'Only the first {0} sentences were checked.'],
    'O‘z so‘zingiz bilan qanday yoziladi': ['Как переписать своими словами', 'How to rewrite in your own words'],
    'Manbani yopib, fikrni yoddan ayting, keyin yozing.': ['Закройте источник, перескажите мысль по памяти и запишите.', 'Close the source, say the idea from memory, then write it.'],
    'Gap tuzilishini o‘zgartiring: bitta uzun gapni ikkiga bo‘ling.': ['Измените строение: разбейте длинное предложение на два.', 'Change the structure: split a long sentence into two.'],
    'O‘z misolingiz, kuzatuvingiz yoki xulosangizni qo‘shing.': ['Добавьте свой пример, наблюдение или вывод.', 'Add your own example, observation or conclusion.'],
    'Aynan shu so‘zlar kerak bo‘lsa, iqtibos qiling va manbasini ko‘rsating.': ['Если нужны именно эти слова, оформите цитату и укажите источник.', 'If you need those exact words, quote them and cite the source.'],
    'Sizning gapingiz': ['Ваше предложение', 'Your sentence'],
    'Manbadagi gap': ['Предложение в источнике', 'Sentence in the source'],
    'Siz qo‘ygan manba matni': ['Ваш текст источника', 'Your source text'],
    'Shu yerda qayta yozing': ['Перепишите здесь', 'Rewrite it here'],
    'Saqlash va qayta tekshirish': ['Сохранить и проверить снова', 'Save and recheck'],
    'Iqtibos qilish': ['Оформить цитату', 'Make it a quote'],
    'Hali o‘xshash: so‘zlarni ko‘proq o‘zgartiring.': ['Всё ещё похоже: измените сильнее.', 'Still too similar: change more.'],
    'Endi o‘xshash emas ✓': ['Теперь не похоже ✓', 'No longer similar ✓'],
    'Iqtibos qilindi, manba adabiyotlarga qo‘shildi ✓': ['Оформлено цитатой, источник добавлен в список ✓', 'Quoted; source added to references ✓'],
    'Iqtibos qilindi ✓ Manbasini adabiyotlar ro‘yxatiga o‘zingiz yozing.': ['Оформлено цитатой ✓ Добавьте источник в список сами.', 'Quoted ✓ Add the source to your references yourself.'],
    'Matn nusxalandi ✓': ['Текст скопирован ✓', 'Text copied ✓'],
    'Yangilangan matnni nusxalash': ['Скопировать обновлённый текст', 'Copy the updated text'],
    'Nusxalab bo‘lmadi: matn maydonidan o‘zingiz belgilab oling.': ['Не удалось скопировать: выделите текст в поле сами.', 'Could not copy: select the text in the box yourself.'],
    '{0}-savol, {1} tadan': ['Вопрос {0} из {1}', 'Question {0} of {1}'],
    'Javobingizni ovoz chiqarib ayting, keyin qisqa yozib qo‘ying.': ['Ответьте вслух, затем кратко запишите.', 'Say your answer aloud, then note it briefly.'],
    'Javobim': ['Мой ответ', 'My answer'],
    'Matnimdagi joy': ['Место в моём тексте', 'Where it is in my text'],
    'Oldingi': ['Назад', 'Previous'],
    'Keyingi savol': ['Следующий вопрос', 'Next question'],
    'Savollar ishingiz matnidan tuzildi. Komissiya boshqa savol ham berishi mumkin.': ['Вопросы составлены по тексту вашей работы. Комиссия может спросить и другое.', 'The questions are built from your text. The committee may ask others too.'],
    '«{0}» mavzusini nega tanladingiz? Uning dolzarbligi nimada?': ['Почему вы выбрали тему «{0}»? В чём её актуальность?', 'Why did you choose the topic “{0}”? Why does it matter?'],
    'Mavzuni nega tanladingiz? Uning dolzarbligi nimada?': ['Почему вы выбрали эту тему? В чём её актуальность?', 'Why did you choose this topic? Why does it matter?'],
    'Ishingizning maqsadi va vazifalari nima?': ['Каковы цель и задачи вашей работы?', 'What are the aim and tasks of your work?'],
    'Nega aynan «{0}» usulini tanladingiz va u qanday o‘tkazildi?': ['Почему вы выбрали метод «{0}» и как он проводился?', 'Why did you choose the “{0}” method and how was it done?'],
    'Ma’lumotni qanday yig‘dingiz va tahlil qildingiz?': ['Как вы собирали и анализировали данные?', 'How did you collect and analyse your data?'],
    'Bu raqam qayerdan olindi va qanday hisobladingiz: «{0}»': ['Откуда эта цифра и как вы её посчитали: «{0}»', 'Where does this figure come from and how did you calculate it: “{0}”'],
    'Bu xulosaga qanday dalil bilan keldingiz: «{0}»': ['Чем вы подтверждаете этот вывод: «{0}»', 'What evidence supports this conclusion: “{0}”'],
    '«{0}» so‘ziga o‘z so‘zingiz bilan ta’rif bering.': ['Объясните своими словами понятие «{0}».', 'Define “{0}” in your own words.'],
    'Qaysi manbalarga suyandingiz va ulardan qaysi biri eng muhim bo‘ldi?': ['На какие источники вы опирались и какой был самым важным?', 'Which sources did you rely on, and which mattered most?'],
    'Natijalaringiz amalda qayerda qo‘llanishi mumkin?': ['Где на практике можно применить ваши результаты?', 'Where could your results be used in practice?'],
    'Ishingizning kamchiligi yoki cheklovi nimada?': ['Каковы недостатки или ограничения вашей работы?', 'What are the limitations of your work?'],
    'Bosh sahifa': ['Главная', 'Home'], 'Ilmiy ish bo‘limi': ['Научная работа', 'Research tools']
  });

  /* ---------- Solishtirish ---------- */
  var BOLAK = 4, ENG_KOP = 250;
  function sozlar(t) {
    return String(t || '').toLowerCase().replace(/[‘’ʻʼ`´′]/g, "'").replace(/ö/g, "o'").replace(/ğ/g, "g'").replace(/ş/g, 'sh').replace(/ç/g, 'ch').replace(/ё/g, 'е')
      .match(/[\p{L}\p{N}']+/gu) || [];
  }
  function gaplar(t) {
    return (String(t || '').match(/[^\n]+?(?:[.!?…]+[»”")\]]*(?=\s|$)|$)/gm) || []).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  var IQTIBOS = /«[^«»]{0,700}»\s*\[(?:\d[^\]\n]{0,30}|manba raqami)\]\.?/g;
  function indeks(manbalar) {
    var m = new Map();
    manbalar.forEach(function (d, di) {
      var w = sozlar(d.matn);
      for (var i = 0; i + BOLAK <= w.length; i++) { var k = w.slice(i, i + BOLAK).join(' '); if (!m.has(k)) m.set(k, di); }
    });
    return m;
  }
  /* gap ko‘chirmaga o‘xshasa {di} qaytaradi: kamida 5 so‘z va gapning yarmi manbada ketma-ket uchraydi */
  function solishtir(gap, idx) {
    var w = sozlar(gap), qop = [], ovoz = {}, i, j;
    if (w.length < 6) return null;
    for (i = 0; i + BOLAK <= w.length; i++) {
      var d = idx.get(w.slice(i, i + BOLAK).join(' '));
      if (d === undefined) continue;
      for (j = i; j < i + BOLAK; j++) qop[j] = 1;
      ovoz[d] = (ovoz[d] || 0) + 1;
    }
    var n = qop.filter(Boolean).length;
    if (n < 5 || n / w.length < 0.5) return null;
    return { di: +Object.keys(ovoz).sort(function (a, b) { return ovoz[b] - ovoz[a]; })[0] };
  }
  /* manbadagi eng yaqin gap (ko‘rsatish uchun) */
  function yaqinGap(gap, matn) {
    var idx = indeks([{ matn: gap }]), eng = '', son = 0;
    gaplar(matn).forEach(function (g) {
      var w = sozlar(g), n = 0;
      for (var i = 0; i + BOLAK <= w.length; i++) if (idx.has(w.slice(i, i + BOLAK).join(' '))) n++;
      if (n > son) { son = n; eng = g; }
    });
    return eng.length > 320 ? eng.slice(0, 320) + '…' : eng;
  }
  function tahlil(matn, manbalar) {
    var iqtibos = (matn.match(IQTIBOS) || []).length, idx = indeks(manbalar);
    var g = gaplar(matn.replace(IQTIBOS, '\n')).filter(function (x) { return sozlar(x).length >= 6; });
    var kesildi = g.length > ENG_KOP;
    g = g.slice(0, ENG_KOP);
    var topilgan = [];
    g.forEach(function (x) { var r = solishtir(x, idx); if (r) topilgan.push({ gap: x, manba: manbalar[r.di], asl: yaqinGap(x, manbalar[r.di].matn) }); });
    return { jami: g.length, iqtibos: iqtibos, kesildi: kesildi, topilgan: topilgan, idx: idx };
  }

  /* ---------- Vikipediyadan nomzod maqolalar ---------- */
  function matnTili(t) {
    var k = (t.match(/[а-яё]/gi) || []).length, l = (t.match(/[a-z]/gi) || []).length;
    if (k > l) return 'ru';
    return (t.match(/\b(the|and|of|is|are|with)\b/gi) || []).length >= 5 ? 'en' : 'uz';
  }
  function api(til, p) {
    return fetch('https://' + til + '.wikipedia.org/w/api.php?action=query&format=json&origin=*&' + p)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function qidir(til, q, n) {
    return api(til, 'list=search&srlimit=' + n + '&srsearch=' + encodeURIComponent(q.slice(0, 290)))
      .then(function (j) { return ((j.query && j.query.search) || []).map(function (x) { return x.title; }); });
  }
  function maqolaMatni(til, nom) {
    return api(til, 'prop=extracts%7Cinfo&explaintext=1&inprop=url&titles=' + encodeURIComponent(nom)).then(function (j) {
      var P = (j.query && j.query.pages) || {}, x = P[Object.keys(P)[0]];
      if (!x || !x.extract || !/^https:\/\/(uz|ru|en)\.wikipedia\.org\//.test(x.fullurl || '')) return null;
      return { sarlavha: x.title, matn: x.extract, url: x.fullurl, til: til };
    });
  }
  /* bir vaqtda 3 ta so‘rov */
  function navbat(ishlar, qadam) {
    var i = 0, n = 0, natija = [], xato = 0;
    function ishchi() {
      if (i >= ishlar.length) return Promise.resolve();
      var k = i++;
      return ishlar[k]().then(function (r) { natija[k] = r; }, function () { xato++; }).then(function () { qadam(++n, ishlar.length); return ishchi(); });
    }
    return Promise.all([ishchi(), ishchi(), ishchi()]).then(function () { return { natija: natija, xato: xato }; });
  }
  function vikipediya(matn, mavzu, qadam) {
    var til = matnTili(matn);
    var nomzod = gaplar(matn.replace(IQTIBOS, '\n')).filter(function (g) { return g.split(/\s+/).length >= 8; });
    var tanlov = [], k = Math.min(12, nomzod.length);
    for (var i = 0; i < k; i++) tanlov.push(nomzod[Math.floor(i * nomzod.length / k)]);
    var ishlar = tanlov.map(function (g) {
      var w = g.replace(/["«»“”\[\]()]/g, ' ').split(/\s+/).filter(Boolean), b = Math.max(0, Math.floor((w.length - 6) / 2));
      return function () { return qidir(til, w.slice(b, b + 8).join(' ').replace(/[.,;:!?…]+$/, ''), 2); };
    });
    if (mavzu) ishlar.push(function () { return qidir(til, mavzu, 4); });
    if (!ishlar.length) return Promise.resolve([]);
    return navbat(ishlar, qadam).then(function (r) {
      if (r.xato === ishlar.length) throw new Error('tarmoq');
      var ovoz = {};
      r.natija.forEach(function (l, j) { (l || []).forEach(function (nom) { ovoz[nom] = (ovoz[nom] || 0) + (mavzu && j === ishlar.length - 1 ? 1 : 3); }); });
      var nomlar = Object.keys(ovoz).sort(function (a, b) { return ovoz[b] - ovoz[a]; }).slice(0, 10);
      return navbat(nomlar.map(function (nom) { return function () { return maqolaMatni(til, nom); }; }), qadam).then(function (m) {
        if (nomlar.length && m.xato === nomlar.length) throw new Error('tarmoq');
        return m.natija.filter(Boolean);
      });
    });
  }

  /* ---------- Himoya savollari (matndan qoida asosida) ---------- */
  var USUL = ['so‘rovnoma', 'anketa', 'tajriba-sinov', 'tajriba', 'kuzatuv', 'suhbat', 'intervyu', 'test', 'qiyosiy tahlil', 'statistik tahlil', 'опрос', 'анкетирование', 'эксперимент', 'наблюдение', 'интервью', 'тестирование'];
  var BEKOR = /^(uchun|bilan|orqali|hamda|ushbu|mazkur|bo‘yicha|qilish|qilingan|bo‘lgan|bo‘lib|mumkin|kerak|natija|tadqiqot|maqola|talaba|o‘quvchi|jumladan|shuningdek|yordamida|asosida|foydalanish|который|которые|также|может|является|данной|работы|between|through|which)/;
  function qisqa(g) { g = g.replace(/\s+/g, ' ').trim(); return g.length > 110 ? g.slice(0, g.lastIndexOf(' ', 110)) + ' …' : g; }
  function savollar(matn, mavzu) {
    var g = gaplar(matn), r = [], past = matn.toLowerCase().replace(/[’ʻʼ'`]/g, '‘');
    function top(re) { return g.filter(function (x) { return re.test(x.replace(/[’ʻʼ'`]/g, '‘')); }); }
    function qosh(s, joy) { r.push({ s: s, joy: joy || '' }); }
    var qisqaMavzu = mavzu && mavzu.length <= 100;
    qosh(qisqaMavzu ? T('«{0}» mavzusini nega tanladingiz? Uning dolzarbligi nimada?', mavzu) : T('Mavzuni nega tanladingiz? Uning dolzarbligi nimada?'), top(/dolzarb|ahamiyat|актуальн/i)[0]);
    qosh(T('Ishingizning maqsadi va vazifalari nima?'), top(/maqsad|vazifa|цель|задач/i)[0]);
    var usul = USUL.filter(function (u) { return past.indexOf(u) >= 0; }).filter(function (u, i, l) { return !l.some(function (v) { return v !== u && v.indexOf(u) >= 0; }); }).slice(0, 2);
    usul.forEach(function (u) { qosh(T('Nega aynan «{0}» usulini tanladingiz va u qanday o‘tkazildi?', u), top(new RegExp(u, 'i'))[0]); });
    if (!usul.length) qosh(T('Ma’lumotni qanday yig‘dingiz va tahlil qildingiz?'));
    var raqamli = top(/\d+\s*(%|foiz|nafar|ta\b|процент|человек)/i).slice(0, 3);
    raqamli.forEach(function (x) { qosh(T('Bu raqam qayerdan olindi va qanday hisobladingiz: «{0}»', qisqa(x)), x); });
    top(/aniqlandi|ko‘rsatdi|natijada|oshdi|oshgan|kamaydi|yaxshilandi|isbotla|xulosa qil|выявлен|показал|таким образом|повысил/i)
      .filter(function (x) { return raqamli.indexOf(x) < 0; }).slice(0, 2).forEach(function (x) { qosh(T('Bu xulosaga qanday dalil bilan keldingiz: «{0}»', qisqa(x)), x); });
    var son = {};
    (matn.match(/[\p{L}‘’ʻʼ']{7,}/gu) || []).forEach(function (w) {
      var k = w.toLowerCase().replace(/[’ʻʼ']/g, '‘').replace(/(larining|larning|larini|larida|lardan|larni|larga|larda|lari|ning|dan|lar|ni|ga|da)$/, '');
      if (k.length >= 6 && !BEKOR.test(k)) son[k] = (son[k] || 0) + 1;
    });
    Object.keys(son).filter(function (k) { return son[k] >= 3; }).sort(function (a, b) { return son[b] - son[a]; }).slice(0, 3)
      .forEach(function (k) { qosh(T('«{0}» so‘ziga o‘z so‘zingiz bilan ta’rif bering.', k), g.filter(function (x) { return x.toLowerCase().replace(/[’ʻʼ']/g, '‘').indexOf(k) >= 0; })[0]); });
    qosh(T('Qaysi manbalarga suyandingiz va ulardan qaysi biri eng muhim bo‘ldi?'));
    qosh(T('Natijalaringiz amalda qayerda qo‘llanishi mumkin?'));
    qosh(T('Ishingizning kamchiligi yoki cheklovi nimada?'));
    return r;
  }

  /* ---------- Sahifa ---------- */
  function I() { return window.PLATFORMA_ICH; }
  function kalit() { return 'platforma-himoya-' + (I().DB.joriy || ''); }
  function javoblar() { try { return JSON.parse(localStorage.getItem(kalit())) || {}; } catch (e) { return {}; } }
  function javobYoz(j) { try { localStorage.setItem(kalit(), JSON.stringify(j)); } catch (e) {} }
  function manbaQatori(x) {
    var d = new Date(), ik = function (n) { return (n < 10 ? '0' : '') + n; };
    return 'Vikipediya (' + x.til + '). «' + x.sarlavha + '». — ' + x.url + ' (murojaat sanasi: ' + ik(d.getDate()) + '.' + ik(d.getMonth() + 1) + '.' + d.getFullYear() + ').';
  }
  function qoralamalar() {
    var l = [];
    var m = window.MAQOLA && MAQOLA.matn && MAQOLA.matn();
    if (m && sozlar(m.matn).length >= 20) l.push({ id: 'maqola', nom: 'Maqola qoralamam', m: m, api: MAQOLA });
    var y = window.YOZAMIZ && YOZAMIZ.matn && YOZAMIZ.matn();
    if (y && sozlar(y.matn).length >= 20) l.push({ id: 'ish', nom: 'Mavzudan boshlagan ishim', m: y, api: YOZAMIZ });
    return l;
  }

  function sahifa(q) {
    var X = I(), esc = X.esc, q0 = qoralamalar(), tanlov = q0.filter(function (x) { return x.id === q; })[0] || q0[0] || null;
    var h = X.yolak([[T('Bosh sahifa'), '#/'], [T('Ilmiy ish bo‘limi'), '#/ilmiy'], [T('Tekshirish va himoya')]]) +
      '<div class="tk"><header class="mavzu-bosh"><h1>' + T('Originallik va himoya savollari') + '</h1><p>' + T('Ko‘chirilgan gaplarni toping, o‘z so‘zingiz bilan yozing va himoyaga tayyorlaning.') + '</p></header>' +
      (window.MAQOLA && MAQOLA.sinov ? MAQOLA.sinov.izoh() : '') + '<p class="tk-ogoh">' + T('Bu OTMning rasmiy antiplagiati emas. Matn faqat Vikipediya (o‘zbek, rus yoki ingliz) va siz qo‘ygan manba matni bilan so‘zma-so‘z solishtiriladi. Boshqa saytlar, kitoblar va talabalar ishlari tekshirilmaydi.') + '</p>' +
      (q0.length ? '<div class="tk-tanlov" role="group" aria-label="' + T('Qaysi matn?') + '">' + q0.map(function (x) { return '<button type="button" data-tk="' + x.id + '" aria-pressed="' + (x === tanlov) + '">' + T(x.nom) + '</button>'; }).join('') + '<button type="button" data-tk="" aria-pressed="false">' + T('Boshqa matn') + '</button></div>' : '') +
      '<label class="tk-yorliq" for="tkMatn">' + T('Matn') + '</label><textarea id="tkMatn" rows="9" placeholder="' + esc(T('Ishingiz matnini shu yerga qo‘ying…')) + '">' + esc(tanlov ? tanlov.m.matn : '') + '</textarea>' +
      '<details class="tk-manba"><summary>' + T('Saytdan yoki kitobdan olgan joyingiz bo‘lsa, asl matnini ham qo‘ying (ixtiyoriy)') + '</summary><textarea id="tkManba" rows="5" placeholder="' + esc(T('Manbaning asl matni…')) + '"></textarea></details>' +
      '<button type="button" class="tugma katta tk-asosiy" id="tkTekshir">🔍 ' + T('Originallikni tekshirish') + '</button>' +
      '<button type="button" class="tugma ikkinchi tk-asosiy" id="tkSavol">🎤 ' + T('Himoya savollari') + '</button>' +
      '<p class="tk-kichik">' + T('Tekshirishda matningizdan qisqa parchalar Vikipediya qidiruviga yuboriladi.') + '</p>' +
      '<p class="tk-holat" id="tkHolat" role="status"></p><div id="tkNatija"></div></div>';
    X.sahifa(h, T('Tekshirish va himoya'));
    var matnEl = document.getElementById('tkMatn'), holat = document.getElementById('tkHolat'), natija = document.getElementById('tkNatija'), band = false;
    function mavzu() { return tanlov ? tanlov.m.mavzu : ''; }
    function yetarli() {
      if (sozlar(matnEl.value).length >= 20) return true;
      holat.textContent = T('Kamida 3–4 gap yozing.'); matnEl.focus(); return false;
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-tk]'), function (b) {
      b.addEventListener('click', function () {
        tanlov = q0.filter(function (x) { return x.id === b.getAttribute('data-tk'); })[0] || null;
        if (tanlov) tanlov.m = tanlov.api.matn() || tanlov.m;
        matnEl.value = tanlov ? tanlov.m.matn : ''; natija.innerHTML = ''; holat.textContent = '';
        Array.prototype.forEach.call(document.querySelectorAll('[data-tk]'), function (c) { c.setAttribute('aria-pressed', c === b); });
      });
    });
    document.getElementById('tkSavol').addEventListener('click', function () {
      if (!yetarli()) return;
      holat.textContent = '';
      savolKorsat(natija, savollar(matnEl.value, mavzu()), 0);
      natija.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.getElementById('tkTekshir').addEventListener('click', function () {
      if (band || !yetarli()) return;
      var kalit = matnEl.value.trim(), S = window.MAQOLA && MAQOLA.sinov;
      if (S && !S.mumkin('tekshiruv', kalit)) { holat.textContent = ''; natija.innerHTML = S.tugadi(); natija.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      band = true; natija.innerHTML = '';
      var matn = matnEl.value, qolda = document.getElementById('tkManba').value.trim();
      function qadam(n, jami) { holat.textContent = T('Vikipediyadan qidirilmoqda… {0}/{1}', n, jami); }
      holat.textContent = T('Vikipediyadan qidirilmoqda… {0}/{1}', 0, '…');
      vikipediya(matn, mavzu(), qadam).then(function (m) { return { m: m, xato: false }; }, function () { return { m: [], xato: true }; }).then(function (r) {
        band = false; holat.textContent = '';
        if (!matnEl.isConnected) return;
        if (r.xato) holat.textContent = T('Vikipediyaga ulanib bo‘lmadi. Internetni tekshirib, qayta bosing.');
        var manbalar = (qolda ? [{ sarlavha: T('Siz qo‘ygan manba matni'), matn: qolda, url: '' }] : []).concat(r.m);
        if (r.xato && !qolda) return;
        if (S) S.yoz('tekshiruv', kalit);
        korsat(tahlil(matn, manbalar), manbalar.length, matn);
      });
    });

    function korsat(t, manbaSoni, matn) {
      var h = '<div class="tk-xulosa ' + (t.topilgan.length ? 'diqqat' : 'ok') + '"><h2>' + (t.topilgan.length ? T('Ko‘chirilganga o‘xshash gaplar: {0} ta', t.topilgan.length) : T(manbaSoni ? 'Tekshirilgan manbalarda ko‘chirilgan gap topilmadi.' : 'Solishtirish uchun mos maqola topilmadi.')) + '</h2>' +
        '<p>' + T('Tekshirilgan gaplar: {0} ta. Solishtirilgan manbalar: {1} ta.', t.jami, manbaSoni) + '</p>' +
        (t.topilgan.length ? '' : '<p>' + T('Bu ish 100% original degani emas: rasmiy antiplagiat ko‘proq manbani tekshiradi.') + '</p>') +
        (t.iqtibos ? '<p>' + T('Havolali iqtiboslar ({0} ta) ko‘chirma hisoblanmadi.', t.iqtibos) + '</p>' : '') +
        (t.kesildi ? '<p>' + T('Faqat birinchi {0} ta gap tekshirildi.', ENG_KOP) + '</p>' : '') +
        (/[ўқғҳ]/i.test(matn) ? '<p>' + T('Kirillcha o‘zbek matni Vikipediya bilan to‘liq solishtirilmaydi.') + '</p>' : '') + '</div>';
      if (t.topilgan.length) {
        h += '<details class="tk-qanday"><summary>' + T('O‘z so‘zingiz bilan qanday yoziladi') + '</summary><ul>' +
          ['Manbani yopib, fikrni yoddan ayting, keyin yozing.', 'Gap tuzilishini o‘zgartiring: bitta uzun gapni ikkiga bo‘ling.', 'O‘z misolingiz, kuzatuvingiz yoki xulosangizni qo‘shing.', 'Aynan shu so‘zlar kerak bo‘lsa, iqtibos qiling va manbasini ko‘rsating.'].map(function (x) { return '<li>' + T(x) + '</li>'; }).join('') + '</ul></details>' +
          t.topilgan.map(function (x, i) {
            return '<section class="tk-gap" data-i="' + i + '"><p class="tk-tur">' + T('Sizning gapingiz') + '</p><p class="tk-meniki">' + esc(x.gap) + '</p>' +
              '<p class="tk-tur">' + T('Manbadagi gap') + ': ' + (x.manba.url ? '<a href="' + esc(x.manba.url) + '" target="_blank" rel="noopener">' + esc(x.manba.sarlavha) + '</a>' : esc(x.manba.sarlavha)) + '</p><p class="tk-asl">' + esc(x.asl) + '</p>' +
              '<label class="tk-tur" for="tkY' + i + '">' + T('Shu yerda qayta yozing') + '</label><textarea id="tkY' + i + '" rows="4">' + esc(x.gap) + '</textarea>' +
              '<div class="tk-tugmalar"><button type="button" class="tugma" data-a="saqla">' + T('Saqlash va qayta tekshirish') + '</button><button type="button" class="tugma ikkinchi" data-a="iqtibos">' + T('Iqtibos qilish') + '</button></div><p class="tk-xabar" role="status"></p></section>';
          }).join('') +
          (window.MAQOLA && MAQOLA.obuna() ? '<button type="button" class="tugma ikkinchi tk-asosiy" id="tkNusxa">' + T('Yangilangan matnni nusxalash') + '</button><p class="tk-xabar" id="tkNX" role="status"></p>'
            : window.MAQOLA ? MAQOLA.api.qulfTugma('Yangilangan matnni nusxalash') : '');
      }
      natija.innerHTML = h;
      natija.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var hozir = t.topilgan.map(function (x) { return x.gap; });
      function almashtir(i, yangi) {
        var eski = hozir[i];
        if (yangi === eski || matnEl.value.indexOf(eski) < 0) return;
        matnEl.value = matnEl.value.replace(eski, function () { return yangi; });
        if (tanlov) tanlov.api.almashtir(eski, yangi);
        hozir[i] = yangi;
      }
      Array.prototype.forEach.call(natija.querySelectorAll('.tk-gap'), function (s) {
        var i = +s.getAttribute('data-i'), x = t.topilgan[i], yoz = s.querySelector('textarea'), xabar = s.querySelector('.tk-xabar');
        s.querySelector('[data-a="saqla"]').addEventListener('click', function () {
          var yangi = yoz.value.trim();
          if (!yangi) return;
          almashtir(i, yangi);
          var hali = gaplar(yangi.replace(IQTIBOS, '\n')).some(function (g) { return solishtir(g, t.idx); });
          xabar.textContent = T(hali ? 'Hali o‘xshash: so‘zlarni ko‘proq o‘zgartiring.' : 'Endi o‘xshash emas ✓');
          s.classList.toggle('tuzaldi', !hali);
        });
        s.querySelector('[data-a="iqtibos"]').addEventListener('click', function () {
          var n = x.manba.url && tanlov ? tanlov.api.manbaQosh(manbaQatori(x.manba)) : 0;
          var iq = '«' + x.gap.replace(/«/g, '“').replace(/»/g, '”') + '» [' + (n || 'manba raqami') + '].';
          almashtir(i, iq); yoz.value = iq;
          xabar.textContent = T(n ? 'Iqtibos qilindi, manba adabiyotlarga qo‘shildi ✓' : 'Iqtibos qilindi ✓ Manbasini adabiyotlar ro‘yxatiga o‘zingiz yozing.');
          s.classList.add('tuzaldi');
        });
      });
      var nx = document.getElementById('tkNusxa');
      if (nx) nx.addEventListener('click', function () {
        var x = document.getElementById('tkNX');
        function yoq() { x.textContent = T('Nusxalab bo‘lmadi: matn maydonidan o‘zingiz belgilab oling.'); }
        if (!navigator.clipboard) return yoq();
        navigator.clipboard.writeText(matnEl.value).then(function () { x.textContent = T('Matn nusxalandi ✓'); }, yoq);
      });
    }

    function savolKorsat(el, l, n) {
      var x = l[n], j = javoblar();
      el.innerHTML = '<section class="tk-savol"><p class="tk-tur">' + T('{0}-savol, {1} tadan', n + 1, l.length) + '</p><div class="tk-chiziq"><i style="width:' + Math.round((n + 1) / l.length * 100) + '%"></i></div>' +
        '<h2>' + esc(x.s) + '</h2><p class="tk-kichik">' + T('Javobingizni ovoz chiqarib ayting, keyin qisqa yozib qo‘ying.') + '</p>' +
        '<label class="tk-tur" for="tkJavob">' + T('Javobim') + '</label><textarea id="tkJavob" rows="4">' + esc(j[x.s] || '') + '</textarea>' +
        (x.joy ? '<details><summary>' + T('Matnimdagi joy') + '</summary><p class="tk-asl">' + esc(x.joy) + '</p></details>' : '') +
        '<div class="tk-tugmalar">' + (n ? '<button type="button" class="tugma ikkinchi" data-s="-1">← ' + T('Oldingi') + '</button>' : '') + (n + 1 < l.length ? '<button type="button" class="tugma" data-s="1">' + T('Keyingi savol') + ' →</button>' : '') + '</div>' +
        '<p class="tk-kichik">' + T('Savollar ishingiz matnidan tuzildi. Komissiya boshqa savol ham berishi mumkin.') + '</p></section>';
      el.querySelector('#tkJavob').addEventListener('input', function (e) { var y = javoblar(); y[x.s] = e.target.value; javobYoz(y); });
      Array.prototype.forEach.call(el.querySelectorAll('[data-s]'), function (b) {
        b.addEventListener('click', function () { savolKorsat(el, l, n + +b.getAttribute('data-s')); });
      });
    }
  }

  function tugma() { return '<a class="yz-kirish" href="#/tekshiruv"><strong>🔍 ' + T('Originallik va himoya savollari') + '</strong><small>' + T('Ko‘chirilgan gaplarni toping, o‘z so‘zingiz bilan yozing va himoyaga tayyorlaning.') + '</small></a>'; }

  window.ORIGINALLIK = { sahifa: sahifa, tugma: tugma, ich: { sozlar: sozlar, gaplar: gaplar, tahlil: tahlil, savollar: savollar, vikipediya: vikipediya } };
})();
