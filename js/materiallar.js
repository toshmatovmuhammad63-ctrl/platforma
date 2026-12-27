/* «Tayyor materiallar»: #/materiallar — bo‘sh andozalar, namunalar, taqdimot dizaynlari, mavzular va yo‘riqnomalar.
   Andozalarda matn yo‘q, faqat tuzilish. Namunalar faqat ekranda ko‘rinadi va «NAMUNA» deb belgilanadi:
   tayyor ish sifatida topshiriladigan matn berilmaydi. */
(function () {
  'use strict';
  TIL.qosh({
    'Tayyor materiallar': ['Готовые материалы', 'Ready materials'],
    'Andozalar, namunalar, taqdimot dizaynlari, mavzular va yo‘riqnomalar.': ['Шаблоны, образцы, дизайны презентаций, темы и инструкции.', 'Templates, samples, slide designs, topics and how-tos.'],
    'Bo‘sh andozalar (Word)': ['Пустые шаблоны (Word)', 'Blank templates (Word)'],
    'Ichida tuzilish va yo‘l-yo‘riq bor, matnni o‘zingiz yozasiz.': ['Внутри структура и подсказки, текст пишете вы.', 'Structure and hints inside; you write the text.'],
    'Titul varag‘i': ['Титульный лист', 'Title page'], 'Referat': ['Реферат', 'Essay report'],
    'Mustaqil ish': ['Самостоятельная работа', 'Independent work'], 'Kurs ishi': ['Курсовая работа', 'Coursework'], 'Ilmiy maqola': ['Научная статья', 'Research article'],
    'Andozani yuklab olish': ['Скачать шаблон', 'Download template'],
    'Namunani ko‘rish': ['Посмотреть образец', 'View sample'],
    'Namunani yopish': ['Закрыть образец', 'Close sample'],
    'NAMUNA. Mazmuni o‘ylab topilgan. O‘z ishingiz sifatida topshirib bo‘lmaydi.': ['ОБРАЗЕЦ. Содержание вымышлено. Сдавать как свою работу нельзя.', 'SAMPLE. The content is made up. It cannot be handed in as your own work.'],
    'Taqdimot andozalari': ['Шаблоны презентаций', 'Slide templates'],
    'PowerPoint yuklab olish': ['Скачать PowerPoint', 'Download PowerPoint'],
    'Tayyor mavzular': ['Готовые темы', 'Topic ideas'],
    'Qanday qilaman?': ['Как это сделать?', 'How do I?'],
    'Mavzudan boshlash': ['Начать с темы', 'Start from a topic'],
    'Fayl tayyor: {0}': ['Файл готов: {0}', 'File ready: {0}'],
    'Yuklab olish obunada, namunani ko‘rish bepul.': ['Скачивание по подписке, образцы бесплатно.', 'Download needs a subscription; samples are free.'],
    'obunada': ['по подписке', 'subscription'],
    'Bosh sahifa': ['Главная', 'Home'], 'Ilmiy ish bo‘limi': ['Научная работа', 'Research tools']
  });

  var ISHLAR = [
    ['titul', 'Titul varag‘i'], ['referat', 'Referat'], ['mustaqil', 'Mustaqil ish'], ['kurs', 'Kurs ishi'], ['maqola', 'Ilmiy maqola']
  ];
  var NOMI = { titul: 'MUSTAQIL ISH', referat: 'REFERAT', mustaqil: 'MUSTAQIL ISH', kurs: 'KURS ISHI' };
  var REFERAT = [['KIRISH', 'mavzu nima haqida va nega muhim', 1], ['1. [Birinchi savol]', 'birinchi savolga javob', 1], ['2. [Ikkinchi savol]', 'ikkinchi savolga javob', 1], ['3. [Uchinchi savol]', 'uchinchi savolga javob', 1], ['XULOSA', '2–3 ta asosiy xulosa', 1]];
  /* namuna matnlari: qisqa, faqat uslubni ko‘rsatadi (mavzu va raqamlar o‘ylab topilgan) */
  var N_MAVZU = 'Kompyuterda o‘n barmoqda yozishni o‘rganish';
  var NAMUNA = {
    referat: [['KIRISH', 'Matn terish tezligi o‘qish va ishda vaqtni tejaydi. Ushbu referatda o‘n barmoqda yozishning asosiy qoidalari ko‘rib chiqiladi.'], ['1. O‘n barmoqda yozish nima?', 'Har bir barmoqqa klaviaturaning o‘z tugmalari biriktiriladi. Qo‘llar asosiy qatorda turadi.'], ['2. Mashq qilish tartibi', 'Avval asosiy qator, keyin yuqori va pastki qatorlar o‘rganiladi. Kuniga 15 daqiqa mashq yetarli.'], ['3. Ko‘p uchraydigan xatolar', 'Klaviaturaga qarab yozish va tezlikka shoshilish. Avval to‘g‘rilik, keyin tezlik mashq qilinadi.'], ['XULOSA', 'Muntazam mashq bilan yozish tezligi oshadi va xato kamayadi.']],
    mustaqil: [['KIRISH', 'Mavzu dolzarb, chunki talabalar ko‘p matn teradi. Ishning maqsadi — o‘n barmoqda yozishni o‘rganish tartibini ko‘rsatish.'], ['Asosiy tushunchalar', 'Asosiy qator — qo‘llar turadigan qator. Tezlik daqiqada terilgan belgilar soni bilan o‘lchanadi.'], ['Amaliyotda qo‘llanilishi', 'Masalan, [namuna] guruhda ikki hafta davomida har kuni mashq qilindi.'], ['Muammolar va yechimlar', 'Asosiy muammo — klaviaturaga qarash. Yechim sifatida harfsiz mashqlar tavsiya etiladi.'], ['XULOSA', 'Har kungi qisqa mashq eng yaxshi natija beradi.']],
    kurs: [['KIRISH', 'Mavzuning dolzarbligi, maqsadi va vazifalari yoziladi. Masalan: ishning maqsadi — o‘rganish usullarini solishtirish.'], ['I BOB. MAVZUNING NAZARIY ASOSLARI', ''], ['1.1. Asosiy tushunchalar', 'O‘n barmoqda yozish — har barmoqqa o‘z tugmasi biriktirilgan usul.'], ['1.2. Mavzuning o‘rganilganlik holati', '[Muallif] bu usulni mashq tartibi bilan bog‘laydi [1].'], ['II BOB. AMALIY TAHLIL', ''], ['2.1. Hozirgi holat', '[Namuna] so‘rovda talabalarning bir qismi ikki barmoqda yozishini aytdi.'], ['2.2. Muammolar va takliflar', 'Darsga 10 daqiqalik mashq qo‘shish taklif qilinadi.'], ['XULOSA', 'Vazifalar bo‘yicha xulosalar va tavsiyalar yoziladi.']]
  };

  function I() { return window.PLATFORMA_ICH; }
  function esc(x) { return I().esc(x); }
  function ochiqmi() { return !!(window.MAQOLA && window.MAQOLA.obuna()); }

  /* andoza tuzilishi: [sarlavha, yo‘l-yo‘riq, daraja] */
  function tuzilish(tur) {
    if (tur === 'referat') return REFERAT;
    var Y = window.YOZAMIZ.ich, R = Y.REJA[tur === 'titul' ? 'mustaqil' : tur];
    return R.map(function (x) { return [x[0], x[1] ? (Y.MASLAHAT[x[1]] || Y.MASLAHAT.erkin) : '', x[2]]; });
  }
  function andozaXml(tur) {
    var X = window.MAQOLA.api.xml;
    function r(t, o) { return '<w:r>' + (o && (o.b || o.sz) ? '<w:rPr>' + (o.b ? '<w:b/><w:bCs/>' : '') + (o.sz ? '<w:sz w:val="' + o.sz + '"/><w:szCs w:val="' + o.sz + '"/>' : '') + '</w:rPr>' : '') + '<w:t xml:space="preserve">' + X(t) + '</w:t></w:r>'; }
    function p(t, o) { o = o || {}; return '<w:p><w:pPr>' + (o.st ? '<w:pStyle w:val="' + o.st + '"/>' : '') + (o.j ? '<w:ind w:firstLine="0"/><w:jc w:val="' + o.j + '"/>' : o.st ? '' : '<w:jc w:val="both"/>') + '</w:pPr>' + r(t, o) + '</w:p>'; }
    var bet = '<w:p><w:r><w:br w:type="page"/></w:r></w:p>', h = '';
    function bosh_(n) { var l = []; for (var i = 0; i < n; i++) l.push('<w:p/>'); return l.join(''); }
    if (tur !== 'maqola') {
      h += p('[VAZIRLIK NOMI]', { j: 'center', b: 1 }) + p('[O‘QUV YURTI NOMI]', { j: 'center', b: 1 }) + p('[Fakultet yoki kafedra nomi]', { j: 'center' }) + bosh_(4) +
        p('[Fan nomi] fanidan', { j: 'center' }) + p(NOMI[tur], { j: 'center', b: 1, sz: 48 }) + p('Mavzu: «[Mavzu nomi]»', { j: 'center', b: 1 }) + bosh_(5) +
        p('Bajardi: [F.I.Sh.]', { j: 'right' }) + p('[Kurs va guruh]', { j: 'right' }) + p('Qabul qildi: [o‘qituvchi F.I.Sh.]', { j: 'right' }) + bosh_(5) + p('[Shahar] — ' + new Date().getFullYear(), { j: 'center' });
      if (tur === 'titul') return h;
      h += bet + p('MUNDARIJA', { j: 'center', b: 1 }) + tuzilish(tur).map(function (x) { return p(x[0], { j: 'left' }); }).join('') + p('FOYDALANILGAN ADABIYOTLAR', { j: 'left' }) + bet;
    } else {
      h += p('[MAQOLA MAVZUSI]', { j: 'center', b: 1 }) + p('[Muallif F.I.Sh.], [O‘qish joyi]', { j: 'right' });
    }
    tuzilish(tur).forEach(function (x) {
      if (x[0] === 'Kalit so‘zlar') { h += p('Kalit so‘zlar: [3–5 kalit so‘z]'); return; }
      h += p(x[0], { st: x[2] === 2 ? 'Heading2' : 'Heading1' }) + (x[1] ? p('[' + x[1] + ']') : '');
    });
    return h + p('FOYDALANILGAN ADABIYOTLAR', { st: 'Heading1' }) + p('1. [Muallif. Asar nomi. — Shahar: Nashriyot, yil.]');
  }
  function docx(tur) {
    var A = window.MAQOLA.api;
    return A.zip(A.docxTuzi(andozaXml(tur), { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: false }, 'uz', window.ILMIY.ich.USLUB));
  }
  function slaydlar() {
    return [{ bosh: true, sarlavha: '[Mavzu nomi]', bandlar: ['[F.I.Sh.]', '[Guruh, o‘quv yurti]'] },
      { sarlavha: 'Reja', bandlar: ['Mavzu nega muhim', 'Asosiy tushunchalar', 'Amaliyotda qo‘llanilishi', 'Natijalar', 'Xulosa'] },
      { sarlavha: 'Mavzu nega muhim', bandlar: ['[1–2 sabab]'] }, { sarlavha: 'Asosiy tushunchalar', bandlar: ['[Tushuncha va qisqa izoh]'] },
      { sarlavha: 'Amaliyotda qo‘llanilishi', bandlar: ['[Aniq misol]'] }, { sarlavha: 'Natijalar', bandlar: ['[Nimani aniqladingiz]'] },
      { sarlavha: 'Xulosa', bandlar: ['[2–3 xulosa]'] }, { bosh: true, sarlavha: 'E’tiboringiz uchun rahmat!', bandlar: ['[F.I.Sh.]'] }];
  }
  function pptx(dz) { var A = window.MAQOLA.api; return A.zip(window.ILMIY.ich.pptxQism({ til: 'uz', mavzu: 'Taqdimot andozasi', muallif: '', dizayn: dz }, slaydlar())); }

  function namunaHtml(tur) {
    var bosh = '<p class="mt-namuna-belgi">⚠️ ' + T('NAMUNA. Mazmuni o‘ylab topilgan. O‘z ishingiz sifatida topshirib bo‘lmaydi.') + '</p>';
    if (tur === 'titul') return bosh + '<div class="mt-varaq mt-titul" lang="uz"><p><b>[NAMUNA VAZIRLIGI]</b></p><p><b>NAMUNA UNIVERSITETI</b></p><p>Informatika kafedrasi</p><p class="mt-katta">MUSTAQIL ISH</p><p><b>Mavzu: «' + esc(N_MAVZU) + '»</b></p><p class="o">Bajardi: Namunaov N.<br>2-kurs, 201-guruh<br>Qabul qildi: [o‘qituvchi]</p><p>Toshkent — ' + new Date().getFullYear() + '</p></div>';
    return bosh + '<div class="mt-varaq" lang="uz"><h3>' + esc(N_MAVZU.toLocaleUpperCase('en-US')) + '</h3>' + NAMUNA[tur].map(function (x) { return '<h4>' + esc(x[0]) + '</h4>' + (x[1] ? '<p>' + esc(x[1]) + '</p>' : ''); }).join('') + '<h4>FOYDALANILGAN ADABIYOTLAR</h4><p>1. [Muallif. Asar nomi. — Shahar: Nashriyot, yil.]</p></div>';
  }

  function sahifa() {
    var X = I(), och = ochiqmi();
    function yukTugma(attr, nom) { return och ? '<button type="button" class="tugma" ' + attr + '>⬇ ' + T(nom) + '</button>' : '<a class="tugma ikkinchi mq-obuna" href="#/ilmiy/obuna">🔒 ' + T(nom) + ' · ' + T('obunada') + '</a>'; }
    X.sahifa(X.yolak([[T('Bosh sahifa'), '#/'], [T('Ilmiy ish bo‘limi'), '#/ilmiy'], [T('Tayyor materiallar')]]) +
      '<header class="mavzu-bosh"><h1>' + T('Tayyor materiallar') + '</h1><p>' + T('Andozalar, namunalar, taqdimot dizaynlari, mavzular va yo‘riqnomalar.') + '</p></header>' +
      '<p class="mt-yollar"><a href="#/yozamiz">✨ ' + T('Mavzudan boshlash') + '</a><a href="#/mavzular">💡 ' + T('Tayyor mavzular') + '</a>' + (window.QANDAYSAHIFA ? '<a href="#/qanday">❓ ' + T('Qanday qilaman?') + '</a>' : '') + '</p>' +
      (och ? '' : '<p class="mq-izoh">' + T('Yuklab olish obunada, namunani ko‘rish bepul.') + '</p>') +
      '<h2 class="bolim-yorliq">' + T('Bo‘sh andozalar (Word)') + '</h2><p class="mq-izoh">' + T('Ichida tuzilish va yo‘l-yo‘riq bor, matnni o‘zingiz yozasiz.') + '</p>' +
      '<div class="mt-kartalar">' + ISHLAR.map(function (x) {
        return '<article class="mt-karta"><h3>' + T(x[1]) + '</h3><div class="mt-tugmalar">' + yukTugma('data-andoza="' + x[0] + '"', 'Andozani yuklab olish') +
          '<button type="button" class="tugma ikkinchi" data-namuna="' + x[0] + '" aria-expanded="false">👁 ' + T('Namunani ko‘rish') + '</button></div><div class="mt-namuna" hidden></div></article>';
      }).join('') + '</div>' +
      '<h2 class="bolim-yorliq">' + T('Taqdimot andozalari') + '</h2><div class="mt-kartalar">' + Object.keys(window.ILMIY.ich.DIZAYN).map(function (k) {
        var d = window.ILMIY.ich.DIZAYN[k];
        return '<article class="mt-karta"><div class="yz-slaydlar mt-bitta" data-rang="' + k + '"><article class="yz-slayd bosh"><h3>' + T(d.nom) + '</h3><p>[Mavzu nomi]</p></article><article class="yz-slayd"><h3>Reja</h3><ul><li>Mavzu nega muhim</li><li>Asosiy tushunchalar</li><li>Xulosa</li></ul></article></div><div class="mt-tugmalar">' + yukTugma('data-pptx="' + k + '"', 'PowerPoint yuklab olish') + '</div></article>';
      }).join('') + '</div><p class="mq-xabar" id="mtXabar" role="status"></p>', T('Tayyor materiallar'));
    var xabar = document.getElementById('mtXabar');
    Array.prototype.forEach.call(document.querySelectorAll('[data-rang]'), function (el) { window.YOZAMIZ.ich.slaydRang(el, el.getAttribute('data-rang')); });
    function yukla(q, turi, nom) { window.MAQOLA.api.faylYukla(new Blob(q, { type: turi }), nom); xabar.textContent = T('Fayl tayyor: {0}', nom); if (xabar.scrollIntoView) xabar.scrollIntoView({ block: 'nearest' }); }
    Array.prototype.forEach.call(document.querySelectorAll('[data-andoza]'), function (b) {
      b.addEventListener('click', function () { var t = b.getAttribute('data-andoza'); yukla(docx(t), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'Andoza_' + t + '.docx'); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-pptx]'), function (b) {
      b.addEventListener('click', function () { var k = b.getAttribute('data-pptx'); yukla(pptx(k), window.MAQOLA.api.PPTX, 'Taqdimot_andozasi_' + k + '.pptx'); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-namuna]'), function (b) {
      b.addEventListener('click', function () {
        var joy = b.parentNode.parentNode.querySelector('.mt-namuna'), t = b.getAttribute('data-namuna');
        if (t === 'maqola') { location.hash = '#/namuna'; return; }
        var yopiq = joy.hidden;
        joy.hidden = !yopiq; joy.innerHTML = yopiq ? namunaHtml(t) : '';
        b.setAttribute('aria-expanded', String(yopiq)); b.textContent = '👁 ' + T(yopiq ? 'Namunani yopish' : 'Namunani ko‘rish');
      });
    });
  }

  window.MATERIALLAR = { sahifa: sahifa, ich: { docx: docx, pptx: pptx, andozaXml: andozaXml } };
})();
