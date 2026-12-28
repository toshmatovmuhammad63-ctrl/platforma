/* #/formatlash — tayyor Word yoki PDF ishni tanlangan turdagi qolipga solish.
   Hammasi brauzerda: fayl hech qayerga yuborilmaydi. Sayt matn yozmaydi: yetishmagan bo‘limga faqat bo‘sh joy va ko‘rsatma qo‘yadi.
   Word faylda asl XML saqlanadi (jadval, rasm, formula, izohlar joyida qoladi), faqat ko‘rinish o‘zgaradi.
   PDF avval Word’ga aylantiriladi (pdfdan.js), keyin xuddi shu yo‘ldan o‘tadi. */
(function () {
  'use strict';
  TIL.qosh({
    'Tayyor ishni qolipga solish': ['Оформить готовую работу', 'Format a finished paper'],
    'Word yoki PDF yuklang, tayyor Word, PDF va taqdimot oling. Matningiz o‘zgarmaydi.': ['Загрузите Word или PDF и получите готовые Word, PDF и презентацию. Ваш текст не меняется.', 'Upload a Word or PDF file and get a finished Word, PDF and slides. Your text is not changed.'],
    'Faylni yuklang': ['Загрузите файл', 'Upload your file'],
    'Turini tanlang': ['Выберите вид', 'Choose the type'],
    'Yuklab oling': ['Скачайте', 'Download'],
    'Word fayl eng aniq chiqadi.': ['Точнее всего получается из Word.', 'Word files come out most accurately.'],
    'Titul varag‘i ma’lumotlari (ixtiyoriy)': ['Данные титульного листа (необязательно)', 'Title page details (optional)'],
    'Shrift va hoshiya': ['Шрифт и поля', 'Font and margins'],
    'Tayyorlash': ['Подготовить', 'Prepare'],
    'Tayyor!': ['Готово!', 'Done!'],
    'Word': ['Word', 'Word'],
    'PDF': ['PDF', 'PDF'],
    'Taqdimot (PowerPoint)': ['Презентация (PowerPoint)', 'Slides (PowerPoint)'],
    'PDF tayyorlanmoqda…': ['Готовим PDF…', 'Preparing the PDF…'],
    'Taqdimot tayyorlanmoqda…': ['Готовим презентацию…', 'Preparing the slides…'],
    'Taqdimot tayyor ({0} ta slayd): {1}': ['Презентация готова (слайдов: {0}): {1}', 'Slides ready ({0}): {1}'],
    'Yuklab bo‘lmadi. Internetni tekshirib, qayta bosing.': ['Не получилось. Проверьте интернет и нажмите ещё раз.', 'That did not work. Check your connection and press again.'],
    'Asl faylingiz bilan solishtiring.': ['Сверьте с оригиналом.', 'Compare it with your original.'],
    '{0} ta bo‘lim faylda yo‘q: bo‘sh joyini o‘zingiz yozing.': ['Нет разделов: {0}. Для них оставлено место.', '{0} section(s) are missing: fill in the blank spaces.'],
    'Batafsil': ['Подробнее', 'Details'],
    'Ko‘ring va yuklab oling': ['Посмотрите и скачайте', 'View and download'],
    'Ko‘rish bepul, yuklab olish obunada.': ['Просмотр бесплатный, скачивание по подписке.', 'Viewing is free, downloading needs a subscription.'],
    'Ko‘rinishi': ['Предпросмотр', 'Preview'],
    'Ko‘rinish chizilmoqda…': ['Готовим предпросмотр…', 'Drawing the preview…'],
    'Ko‘rinishni chizib bo‘lmadi.': ['Не удалось показать предпросмотр.', 'The preview could not be drawn.'],
    'Formulalar, maxsus belgilar va murakkab joylashuv PDF va taqdimotda soddalashishi mumkin.': ['Формулы, особые знаки и сложная вёрстка в PDF и презентации могут упроститься.', 'Formulas, special symbols and complex layouts may be simplified in the PDF and slides.'],
    'Taqdimot matningizdagi gaplardan tuziladi: ochib, qisqartirib chiqing.': ['Презентация собрана из ваших предложений: откройте и сократите.', 'The slides are built from your own sentences: open and trim them.'],
    'Fayl qurilmangizdan chiqmaydi.': ['Файл не покидает устройство.', 'The file stays on your device.'],
    'Ilmiy maqola': ['Научная статья', 'Research article'],
    'Loyiha ishi': ['Проектная работа', 'Project work'],
    'Mustaqil ish (mustaqil ta’lim)': ['Самостоятельная работа', 'Independent study paper'],
    'Kurs ishi yoki BMI': ['Курсовая или выпускная работа', 'Course paper or thesis'],
    'Faqat ko‘rinishni tartibga solish': ['Только привести вид в порядок', 'Only tidy the layout'],
    'Titul varag‘i yoki sarlavha qo‘shilsin': ['Добавить титульный лист или заголовок', 'Add a title page or heading'],
    'Faylimdagi titul varag‘i o‘rniga yangisi qo‘yilsin': ['Заменить мой титульный лист новым', 'Replace my title page with a new one'],
    'Yuqori qator (vazirlik yoki tashkilot)': ['Верхняя строка (министерство или организация)', 'Top line (ministry or organisation)'],
    'O‘quv yurti': ['Учебное заведение', 'Institution'],
    'Fakultet yoki kafedra': ['Факультет или кафедра', 'Faculty or department'],
    'Fan': ['Предмет', 'Subject'],
    'Mavzu': ['Тема', 'Topic'],
    'Talabaning F.I.Sh.': ['ФИО студента', 'Student’s full name'],
    'Kurs va guruh': ['Курс и группа', 'Year and group'],
    'Ilmiy rahbar yoki o‘qituvchi': ['Научный руководитель или преподаватель', 'Supervisor or teacher'],
    'Shahar': ['Город', 'City'],
    'Yil': ['Год', 'Year'],
    'Shrift o‘lchami': ['Размер шрифта', 'Font size'],
    'Qator oralig‘i': ['Межстрочный интервал', 'Line spacing'],
    'Hoshiya': ['Поля', 'Margins'],
    'Chap 3 sm, o‘ng 1,5 sm, tepa-past 2 sm': ['Слева 3 см, справа 1,5 см, сверху и снизу 2 см', 'Left 3 cm, right 1.5 cm, top and bottom 2 cm'],
    'Chap 3 sm, o‘ng 1 sm, tepa-past 2 sm': ['Слева 3 см, справа 1 см, сверху и снизу 2 см', 'Left 3 cm, right 1 cm, top and bottom 2 cm'],
    'Har tomondan 2 sm': ['2 см со всех сторон', '2 cm on every side'],
    'Sahifa raqami': ['Номера страниц', 'Page numbers'],
    'Word yoki PDF faylni tanlang': ['Выберите Word или PDF', 'Choose a Word or PDF file'],
    'Avval faylni tanlang.': ['Сначала выберите файл.', 'Choose a file first.'],
    'Fayl juda katta (20 MB gacha).': ['Файл слишком большой (до 20 МБ).', 'The file is too big (up to 20 MB).'],
    'Eski .doc yoki parol bilan himoyalangan fayl. Word’da «.docx» qilib parolsiz saqlang.': ['Старый .doc или файл с паролем. Сохраните в Word как .docx без пароля.', 'An old .doc or password-protected file. Save it as .docx without a password.'],
    'Bu Word yoki PDF fayl emas.': ['Это не Word и не PDF.', 'This is not a Word or PDF file.'],
    'Faylni o‘qib bo‘lmadi. Fayl buzilgan bo‘lishi mumkin. Word’da qayta saqlab ko‘ring.': ['Не удалось прочитать файл. Возможно, он повреждён. Пересохраните его.', 'Could not read the file. It may be damaged. Try saving it again.'],
    'Bu PDF parol bilan himoyalangan.': ['Этот PDF защищён паролем.', 'This PDF is password-protected.'],
    'Bu PDF skaner qilingan rasm: ichida matn yo‘q. Matnli PDF yoki Word faylni yuklang.': ['Это скан: внутри нет текста. Загрузите PDF с текстом или Word.', 'This PDF is a scan with no text. Upload a text PDF or a Word file.'],
    'PDF o‘qiydigan qism yuklanmadi. Internetni tekshiring yoki Word faylni yuklang.': ['Не загрузился модуль чтения PDF. Проверьте интернет или загрузите Word.', 'The PDF reader did not load. Check your connection or upload a Word file.'],
    'Qurilmangiz bu faylni ochib bera olmadi. Brauzerni yangilang.': ['Браузер не смог открыть файл. Обновите браузер.', 'Your browser could not open this file. Update the browser.'],
    'O‘qilmoqda…': ['Читаем…', 'Reading…'],
    'PDF sahifasi o‘qilmoqda: {0} / {1}': ['Читаем страницу PDF: {0} / {1}', 'Reading PDF page {0} of {1}'],
    'Fayl tayyor: {0}': ['Файл готов: {0}', 'File ready: {0}'],
    'Matn: {0} ta xatboshi. Jadvallar: {1}. Rasmlar: {2}.': ['Абзацев: {0}. Таблиц: {1}. Рисунков: {2}.', 'Paragraphs: {0}. Tables: {1}. Images: {2}.'],
    'Topilgan sarlavhalar': ['Найденные заголовки', 'Headings found'],
    'Sarlavha topilmadi: bo‘lim nomlarini Word’da sarlavha qilib belgilang yoki KIRISH, XULOSA kabi alohida qatorga yozing.': ['Заголовки не найдены: отметьте разделы стилем заголовка или пишите KIRISH, XULOSA отдельной строкой.', 'No headings found: mark section names as headings, or put KIRISH, XULOSA on their own line.'],
    'Faylda yo‘q bo‘limlar (bo‘sh joy qo‘yildi, o‘zingiz yozing)': ['Отсутствующие разделы (оставлено место, напишите сами)', 'Missing sections (space left for you to write)'],
    'Titul varag‘i': ['Титульный лист', 'Title page'],
    'Faylingizdagi sarlavha saqlandi.': ['Ваш заголовок сохранён.', 'Your own title was kept.'],
    'Mundarijadagi sahifa raqamlari uchun Word’da mundarijani o‘ng tugma bilan yangilang.': ['Номера страниц в содержании: в Word щёлкните по нему правой кнопкой и обновите поле.', 'For page numbers in the contents, right-click it in Word and update the field.'],
    'Faylingizdagi titul saqlandi.': ['Ваш титульный лист сохранён.', 'Your title page was kept.'],
    'Faylingizdagi pastki kolontitul saqlandi.': ['Ваш нижний колонтитул сохранён.', 'Your footer was kept.'],
    'PDF’dan olindi: albatta asl fayl bilan solishtiring, ayniqsa jadval va rasmlarni.': ['Взято из PDF: обязательно сверьте с оригиналом, особенно таблицы и рисунки.', 'Taken from a PDF: compare it with the original, especially tables and images.'],
    'PDF’da chiziqsiz jadval bor edi: jadvalni asl fayl bilan solishtiring.': ['В PDF была таблица без линий: сверьте таблицу с оригиналом.', 'The PDF had a table without lines: compare it with the original.'],
    'PDF’da ikki ustun bor edi: matn tartibini asl fayl bilan solishtiring.': ['В PDF было две колонки: сверьте порядок текста с оригиналом.', 'The PDF had two columns: compare the text order with the original.'],
    '{0} ta jadval chiziqsiz ekan: ustunlarini tekshiring.': ['Таблиц без линий: {0}. Проверьте столбцы.', '{0} table(s) had no lines: check their columns.'],
    'Ikki ustunli sahifalar bitta ustunga yig‘ildi: tartibini tekshiring.': ['Страницы в две колонки собраны в одну: проверьте порядок.', 'Two-column pages were merged into one column: check the order.'],
    'Formulalar PDF’dan to‘liq o‘qilmasligi mumkin.': ['Формулы из PDF могут прочитаться не полностью.', 'Formulas may not survive from a PDF.'],
    'Faqat birinchi {0} sahifa olindi.': ['Взяты только первые {0} страниц.', 'Only the first {0} pages were used.'],
    'Ilmiy ish bo‘limi': ['Научная работа', 'Research tools'],
    'Bosh sahifa': ['Главная', 'Home']
  });

  var W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  var R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  var XH = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  var DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  var HOSHIYA = { standart: [1134, 850, 1134, 1701], tor: [1134, 567, 1134, 1701], teng: [1134, 1134, 1134, 1134] };

  /* ---------- ZIP ---------- */
  var CRC = (function () { var t = [], n, c, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(a) { var c = 0xffffffff; for (var i = 0; i < a.length; i++) c = CRC[(c ^ a[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
  function zipOqi(buf) {
    var v = new DataView(buf), n = buf.byteLength, p = -1, td = new TextDecoder(), r = [];
    for (var i = n - 22; i >= 0 && i > n - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { p = i; break; }
    if (p < 0) throw new Error('zip');
    var soni = v.getUint16(p + 10, true), o = v.getUint32(p + 16, true), jami = 0;
    for (var k = 0; k < soni; k++) {
      if (v.getUint32(o, true) !== 0x02014b50) throw new Error('zip');
      var nl = v.getUint16(o + 28, true), el = v.getUint16(o + 30, true), cl = v.getUint16(o + 32, true), lo = v.getUint32(o + 42, true);
      var f = { nom: td.decode(new Uint8Array(buf, o + 46, nl)), bayroq: v.getUint16(o + 8, true), usul: v.getUint16(o + 10, true), vaqt: v.getUint32(o + 12, true), crc: v.getUint32(o + 16, true), siq: v.getUint32(o + 20, true), asl: v.getUint32(o + 24, true) };
      if (f.bayroq & 1) throw new Error('parol');
      var bosh = lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true);
      f.d = new Uint8Array(buf, bosh, f.siq); jami += f.asl; if (jami > 200000000) throw new Error('katta');
      r.push(f); o += 46 + nl + el + cl;
    }
    return r;
  }
  function och(f) {
    if (f.usul === 0) return Promise.resolve(f.d);
    if (f.usul !== 8 || !window.DecompressionStream) return Promise.reject(new Error('siqish'));
    var ds = new DecompressionStream('deflate-raw'), yz = ds.writable.getWriter(), oq = ds.readable.getReader(), qism = [], uz = 0;
    yz.write(f.d).catch(function () {}); yz.close().catch(function () {});
    return (function ket() {
      return oq.read().then(function (x) {
        if (x.done) { var a = new Uint8Array(uz), j = 0; qism.forEach(function (q) { a.set(q, j); j += q.length; }); return a; }
        qism.push(x.value); uz += x.value.length; if (uz > 80000000) throw new Error('katta');
        return ket();
      });
    })();
  }
  /* yozuvlar: {nom, data} — yangi (siqilmagan), yoki o‘qilgan yozuvning o‘zi (siqilgani ko‘chiriladi) */
  function zipYoz(yozuvlar) {
    var en = new TextEncoder(), qism = [], mark = [], joy = 0;
    var d = new Date(), vaqt = (d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1) | (((d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate()) << 16);
    yozuvlar.forEach(function (f) {
      var nom = en.encode(f.nom), yangi = f.data !== undefined;
      var ich = yangi ? (typeof f.data === 'string' ? en.encode(f.data) : f.data) : f.d;
      var usul = yangi ? 0 : f.usul, crc = yangi ? crc32(ich) : f.crc, asl = yangi ? ich.length : f.asl, fl = 0x800, t = (yangi ? vaqt : f.vaqt) >>> 0;
      var l = new Uint8Array(30), v = new DataView(l.buffer);
      v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, fl, true); v.setUint16(8, usul, true); v.setUint32(10, t, true); v.setUint32(14, crc, true); v.setUint32(18, ich.length, true); v.setUint32(22, asl, true); v.setUint16(26, nom.length, true);
      var c = new Uint8Array(46), w = new DataView(c.buffer);
      w.setUint32(0, 0x02014b50, true); w.setUint16(4, 20, true); w.setUint16(6, 20, true); w.setUint16(8, fl, true); w.setUint16(10, usul, true); w.setUint32(12, t, true); w.setUint32(16, crc, true); w.setUint32(20, ich.length, true); w.setUint32(24, asl, true); w.setUint16(28, nom.length, true); w.setUint32(42, joy, true);
      qism.push(l, nom, ich); mark.push(c, nom); joy += 30 + nom.length + ich.length;
    });
    var uz = mark.reduce(function (s, x) { return s + x.length; }, 0), o = new Uint8Array(22), ov = new DataView(o.buffer);
    ov.setUint32(0, 0x06054b50, true); ov.setUint16(8, yozuvlar.length, true); ov.setUint16(10, yozuvlar.length, true); ov.setUint32(12, uz, true); ov.setUint32(16, joy, true);
    return qism.concat(mark, [o]);
  }

  /* ---------- XML yordamchilari ---------- */
  var TARTIB_P = 'pStyle keepNext keepLines pageBreakBefore framePr widowControl numPr suppressLineNumbers pBdr shd tabs suppressAutoHyphens kinsoku wordWrap overflowPunct topLinePunct autoSpaceDE autoSpaceDN bidi adjustRightInd snapToGrid spacing ind contextualSpacing mirrorIndents suppressOverlap jc textDirection textAlignment textboxTightWrap outlineLvl divId cnfStyle rPr sectPr pPrChange'.split(' ');
  var TARTIB_R = 'rStyle rFonts b bCs i iCs caps smallCaps strike dstrike outline shadow emboss imprint noProof snapToGrid vanish webHidden color spacing w kern position sz szCs highlight u effect bdr shd fitText vertAlign rtl cs em lang eastAsianLayout specVanish oMath rPrChange'.split(' ');
  var TARTIB_S = 'headerReference footerReference footnotePr endnotePr type pgSz pgMar paperSrc pgBorders lnNumType pgNumType cols formProt vAlign noEndnote titlePg textDirection bidi rtlGutter docGrid printerSettings sectPrChange'.split(' ');
  var TARTIB_T = 'tblStyle tblpPr tblOverlap bidiVisual tblStyleRowBandSize tblStyleColBandSize tblW jc tblCellSpacing tblInd tblBorders shd tblLayout tblCellMar tblLook tblCaption tblDescription tblPrChange'.split(' ');
  function bola(el, nom) { if (!el) return null; for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.localName === nom && c.namespaceURI === W) return c; return null; }
  function bolalar(el, nom) { var r = []; for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.localName === nom && c.namespaceURI === W) r.push(c); return r; }
  function hamma(el, nom, ns) { return Array.prototype.slice.call(el.getElementsByTagNameNS(ns || W, nom)); }
  function atr(el, nom) { return el ? el.getAttributeNS(W, nom) || el.getAttribute('w:' + nom) : null; }
  function yangiEl(doc, nom, atrlar) { var e = doc.createElementNS(W, 'w:' + nom); for (var k in atrlar || {}) e.setAttributeNS(W, 'w:' + k, atrlar[k]); return e; }
  function olib(el, nom) { bolalar(el, nom).forEach(function (c) { el.removeChild(c); }); }
  function qoy(pr, el, tartib) {
    olib(pr, el.localName);
    var i = tartib.indexOf(el.localName), c = pr.firstElementChild;
    while (c && !(tartib.indexOf(c.localName) > i)) c = c.nextElementSibling;
    pr.insertBefore(el, c);
    return el;
  }
  function prOl(el, nom) { var p = bola(el, nom); if (!p) { p = el.ownerDocument.createElementNS(W, 'w:' + nom); el.insertBefore(p, el.firstChild); } return p; }
  function xmlOqi(t) {
    var d = new DOMParser().parseFromString(t, 'application/xml');
    if (d.getElementsByTagName('parsererror').length) throw new Error('xml');
    return d;
  }
  function xmlYoz(d) { var s = new XMLSerializer().serializeToString(d.documentElement); return XH + s; }
  function ajdodda(el, nom) { for (var p = el.parentNode; p && p.nodeType === 1; p = p.parentNode) if (p.localName === nom && p.namespaceURI === W) return true; return false; }
  function paragrafMatni(p) {
    var s = '';
    (function yur(e) {
      for (var c = e.firstElementChild; c; c = c.nextElementSibling) {
        if (c.localName === 'txbxContent' || c.localName === 'del' || c.localName === 'instrText' || c.localName === 'pPr') continue;
        if (c.namespaceURI === W && c.localName === 't') s += c.textContent;
        else if (c.namespaceURI === W && c.localName === 'tab') s += '\t';
        else if (c.namespaceURI === W && c.localName === 'br') s += '\n';
        else yur(c);
      }
    })(p);
    return s;
  }
  function sahifaUzildi(p) {
    var pr = bola(p, 'pPr');
    if (pr && (bola(pr, 'pageBreakBefore') || bola(pr, 'sectPr'))) return true;
    return hamma(p, 'br').some(function (b) { return atr(b, 'type') === 'page'; });
  }

  /* ---------- Sarlavhalarni tanish ---------- */
  var BOSH_SOZ = /^(?:(?:[IVXLC]{1,4}|\d{1,2})\s*[-–.]?\s*(?:BOB|ГЛАВА|CHAPTER)(?![A-Za-zА-Яа-я])|CHAPTER\s+[\dIVX]+|ГЛАВА\s+[\dIVX]+|(?:KIRISH|XULOSA|XOTIMA|UMUMIY XULOSA(?:LAR)?|XULOSALAR?(?: VA TAKLIFLAR)?|MUNDARIJA|REJA|ANNOTATSIYA|(?:FOYDALANILGAN )?ADABIYOTLAR(?: RO.?YXATI)?|FOYDALANILGAN MANBALAR(?: RO.?YXATI)?|ILOVA(?:LAR)?|ASOSIY QISM|TADQIQOT USULLARI|MATERIALLAR VA (?:USULLAR|METODLAR)|NATIJALAR(?: VA MUHOKAMA)?|MUHOKAMA|ВВЕДЕНИЕ|ЗАКЛЮЧЕНИЕ|ВЫВОДЫ|АННОТАЦИЯ|СОДЕРЖАНИЕ|ПЛАН|(?:СПИСОК )?(?:ИСПОЛЬЗОВАННОЙ )?ЛИТЕРАТУРЫ?|ПРИЛОЖЕНИ[ЕЯ]|МЕТОДЫ(?: ИССЛЕДОВАНИЯ)?|РЕЗУЛЬТАТЫ(?: И ОБСУЖДЕНИЕ)?|ABSTRACT|INTRODUCTION|METHODS?|RESULTS(?: AND DISCUSSION)?|DISCUSSION|CONCLUSIONS?|REFERENCES|CONTENTS)(?=\s*[.:]?\s*$))/i;
  var TOC_QATOR = /(\.{4,}|…{2,}|\t\s*\d{1,3}\s*$)/;
  var IZOHLAR = /^\s*(\d{1,3}-?\s*(rasm|jadval)|rasm\s*\d|jadval\s*\d|рис\.?\s*\d|таблица\s*\d|figure\s*\d|fig\.\s*\d|table\s*\d|\d{1,3}\s*-\s*(ilova))/i;
  function boshSarlavha(t) { t = t.trim(); return t.length < 130 && !TOC_QATOR.test(t) && BOSH_SOZ.test(t); }
  function kichikSarlavha(t) {
    t = t.trim();
    if (!(t.length < 130 && !TOC_QATOR.test(t) && /^\d{1,2}\.\d{1,2}(\.\d{1,2})?\.?\s*(-\s*§\s*)?\S/.test(t) && !/[;,]$/.test(t) && !/^\d{1,2}\.\d{1,2}\s*[%]/.test(t))) return false;
    /* shartnoma va nizomdagi raqamli bandlar to‘liq gap: sarlavha emas */
    var q = t.replace(/^[\d.\s§-]+/, ''), n = q.split(/\s+/).length;
    return n <= 12 && !(n > 7 && (/[.:]$/.test(q) || /\s[–—-]\s/.test(q)));
  }
  function uslublar(xml) {
    var m = {}; if (!xml) return m;
    var d = xmlOqi(xml);
    hamma(d, 'style').forEach(function (s) {
      var id = atr(s, 'styleId'), nom = (atr(bola(s, 'name'), 'val') || '').toLowerCase(), pr = bola(s, 'pPr');
      m[id] = { nom: nom, ol: pr && bola(pr, 'outlineLvl') ? +atr(bola(pr, 'outlineLvl'), 'val') : -1, jc: pr && atr(bola(pr, 'jc'), 'val') || '', ota: atr(bola(s, 'basedOn'), 'val'), num: !!(pr && bola(pr, 'numPr')) };
    });
    return m;
  }
  function uslubAsl(m, id, f) { for (var i = 0; id && m[id] && i < 8; i++) { var v = f(m[id]); if (v !== undefined) return v; id = m[id].ota; } return undefined; }
  function tasnif(p, st) {
    var pr = bola(p, 'pPr'), id = pr && atr(bola(pr, 'pStyle'), 'val'), t = paragrafMatni(p), q = t.trim();
    var jc = (pr && atr(bola(pr, 'jc'), 'val')) || uslubAsl(st, id, function (s) { return s.jc || undefined; }) || '';
    var nom = (id && st[id] && st[id].nom) || '';
    var rasm = hamma(p, 'drawing').length + hamma(p, 'pict').length + hamma(p, 'object').length > 0;
    var k = { p: p, t: t, q: q, jc: jc, rasm: rasm, jadvalda: ajdodda(p, 'tc'), toc: /^toc|mundarija/.test(nom) || TOC_QATOR.test(t) };
    k.royxat = !!(pr && bola(pr, 'numPr')) || !!uslubAsl(st, id, function (s) { return s.num ? true : undefined; });
    var daraja = uslubAsl(st, id, function (s) { var m = /heading (\d)/.exec(s.nom); if (m) return +m[1]; if (s.ol >= 0 && s.ol < 9) return s.ol + 1; return undefined; });
    if (pr && bola(pr, 'outlineLvl')) { var ol = +atr(bola(pr, 'outlineLvl'), 'val'); if (ol < 9) daraja = ol + 1; }
    if (k.jadvalda || !q) k.h = 0;
    else if (k.toc) k.h = 0;
    else if (boshSarlavha(q)) { k.h = 1; k.asosiy = true; }
    else if (daraja && q.length < 200) k.h = daraja === 1 ? 1 : 2;
    else if (kichikSarlavha(q) && !k.royxat) k.h = 2;
    else if (k.royxat && q.length < 100 && boshSarlavha(q)) k.h = 1;
    else k.h = 0;
    k.nomUslub = /^title$|^sarlavha$/.test(nom);
    k.izoh = !k.h && IZOHLAR.test(q) && q.length < 200;
    return k;
  }

  /* ---------- Ko‘rinishni berish ---------- */
  var SIMVOL = /symbol|wingdings|webdings|cambria math|mt extra/i;
  function harfBer(run, sz, o) {
    var doc = run.ownerDocument, rpr = prOl(run, 'rPr');
    var f = bola(rpr, 'rFonts'), simvol = f && SIMVOL.test(atr(f, 'ascii') || atr(f, 'hAnsi') || '');
    if (!simvol && !bolalar(run, 'sym').length) qoy(rpr, yangiEl(doc, 'rFonts', { ascii: 'Times New Roman', hAnsi: 'Times New Roman', cs: 'Times New Roman', eastAsia: 'Times New Roman' }), TARTIB_R);
    if (sz) { qoy(rpr, yangiEl(doc, 'sz', { val: sz }), TARTIB_R); qoy(rpr, yangiEl(doc, 'szCs', { val: sz }), TARTIB_R); }
    if (o && o.rang) { qoy(rpr, yangiEl(doc, 'color', { val: 'auto' }), TARTIB_R); olib(rpr, 'highlight'); olib(rpr, 'shd'); }
    if (o && o.qalin) { qoy(rpr, yangiEl(doc, 'b'), TARTIB_R); qoy(rpr, yangiEl(doc, 'bCs'), TARTIB_R); }
  }
  function yugurlar(p) { return hamma(p, 'r').filter(function (r) { for (var e = r.parentNode; e && e !== p; e = e.parentNode) if (e.localName === 'txbxContent') return false; return true; }); }
  function paragrafBer(k, s, o) {
    var p = k.p, doc = p.ownerDocument, pr = prOl(p, 'pPr'), line = Math.round(s.oraliq * 240), sz = s.shrift * 2;
    function sp(before, after, l) { qoy(pr, yangiEl(doc, 'spacing', { before: before, after: after, line: l, lineRule: 'auto' }), TARTIB_P); }
    function ind(a) { qoy(pr, yangiEl(doc, 'ind', a), TARTIB_P); }
    function jc(v) { qoy(pr, yangiEl(doc, 'jc', { val: v }), TARTIB_P); }
    var yug = yugurlar(p);
    if (k.titul) { yug.forEach(function (r) { harfBer(r, 0); }); return; }
    if (k.toc) { yug.forEach(function (r) { harfBer(r, sz, { rang: 1 }); }); return; }
    if (k.jadvalda) {
      sp(0, 0, 240); ind({ left: 0, right: 0, firstLine: 0 });
      yug.forEach(function (r) { harfBer(r, Math.min(sz, 24)); });
      return;
    }
    olib(pr, 'contextualSpacing');
    var markaz = k.jc === 'center', ong = k.jc === 'right' || k.jc === 'end';
    if (k.h === 1) {
      sp(240, 240, line); ind({ left: 0, right: 0, firstLine: 0 }); jc('center'); qoy(pr, yangiEl(doc, 'keepNext'), TARTIB_P); qoy(pr, yangiEl(doc, 'outlineLvl', { val: 0 }), TARTIB_P);
      olib(pr, 'numPr'); if (k.yangiBet) qoy(pr, yangiEl(doc, 'pageBreakBefore'), TARTIB_P);
      yug.forEach(function (r) { harfBer(r, sz, { rang: 1, qalin: 1 }); });
    } else if (k.h === 2) {
      sp(240, 120, line); ind({ left: 0, right: 0, firstLine: 709 }); jc(markaz ? 'center' : 'both'); qoy(pr, yangiEl(doc, 'keepNext'), TARTIB_P); qoy(pr, yangiEl(doc, 'outlineLvl', { val: 1 }), TARTIB_P);
      yug.forEach(function (r) { harfBer(r, sz, { rang: 1, qalin: 1 }); });
    } else {
      sp(0, 0, k.rasm && !k.q ? 240 : line);
      if (k.royxat) { if (!markaz && !ong) jc('both'); }
      else if (k.rasm && !k.q) { ind({ left: 0, right: 0, firstLine: 0 }); jc(ong ? 'right' : 'center'); }
      else if (k.izoh) { ind({ left: 0, right: 0, firstLine: 0 }); if (!ong) jc(k.jc === 'left' || k.jc === 'start' || k.jc === 'both' ? k.jc : 'center'); }
      else if (markaz || ong || k.nomUslub) { ind({ left: 0, right: 0, firstLine: 0 }); if (k.nomUslub && !ong) jc('center'); }
      else { ind({ firstLine: 709, left: 0, right: 0 }); jc('both'); }
      yug.forEach(function (r) { harfBer(r, sz, { rang: 1 }); });
    }
    var rp = bola(pr, 'rPr'); if (rp) { qoy(rp, yangiEl(doc, 'sz', { val: sz }), TARTIB_R); }
  }

  /* ---------- Jadval va rasm o‘lchami ---------- */
  function jadvalSig(tbl, tw) {
    var grid = bola(tbl, 'tblGrid'), cols = grid ? bolalar(grid, 'gridCol') : [], jami = cols.reduce(function (s, c) { return s + (+atr(c, 'w') || 0); }, 0);
    var doc = tbl.ownerDocument, pr = bola(tbl, 'tblPr'); if (!pr) return false;
    var tblW = bola(pr, 'tblW'), eni = tblW && atr(tblW, 'type') === 'dxa' ? +atr(tblW, 'w') : 0, k = Math.max(jami, eni);
    if (k <= tw + 80) return false;
    var f = tw / k;
    cols.forEach(function (c) { c.setAttributeNS(W, 'w:w', Math.floor((+atr(c, 'w') || 0) * f)); });
    bolalar(tbl, 'tr').forEach(function (tr) { bolalar(tr, 'tc').forEach(function (tc) { var tp = bola(tc, 'tcPr'), w = tp && bola(tp, 'tcW'); if (w && atr(w, 'type') === 'dxa') w.setAttributeNS(W, 'w:w', Math.floor(+atr(w, 'w') * f)); }); });
    qoy(pr, yangiEl(doc, 'tblW', { w: tw, type: 'dxa' }), TARTIB_T); olib(pr, 'tblInd');
    return true;
  }
  function rasmSig(el, tw) {
    var max = tw * 635, soni = 0;
    hamma(el, 'extent', 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing').forEach(function (x) {
      var cx = +x.getAttribute('cx'), cy = +x.getAttribute('cy'); if (!(cx > max + 20000)) return;
      var f = max / cx, ncx = Math.round(cx * f), ncy = Math.round(cy * f); soni++;
      var draw = x.parentNode;
      x.setAttribute('cx', ncx); x.setAttribute('cy', ncy);
      hamma(draw, 'ext', 'http://schemas.openxmlformats.org/drawingml/2006/main').forEach(function (e) { if (+e.getAttribute('cx') === cx) { e.setAttribute('cx', ncx); e.setAttribute('cy', ncy); } });
    });
    return soni;
  }

  /* ---------- Turlar va bo‘limlar ---------- */
  var IZ = function (t) { return '[' + t + ']'; };
  var TOPILMADI = 'Bu bo‘lim faylingizda topilmadi.';
  var BOLIM = {
    kirish: { re: /^(KIRISH|ВВЕДЕНИЕ|INTRODUCTION)/i, nom: 'KIRISH', iz: 'Mavzuning dolzarbligi, ishning maqsadi va vazifalarini o‘zingiz yozing.' },
    asosiy: { nom: 'ASOSIY QISM', iz: 'Asosiy matnni o‘z so‘zingiz bilan yozing, manbalarga havola qo‘ying.' },
    bob1: { nom: 'I BOB. [NAZARIY QISM SARLAVHASI]', iz: '1-bobni o‘zingiz yozing.' },
    bob2: { nom: 'II BOB. [AMALIY QISM SARLAVHASI]', iz: '2-bobni o‘zingiz yozing.' },
    xulosa: { re: /^(XULOSA|XOTIMA|UMUMIY XULOSA|ЗАКЛЮЧЕНИЕ|ВЫВОДЫ|CONCLUSION)/i, nom: 'XULOSA', iz: 'Ishdan kelib chiqqan xulosa va takliflarni o‘zingiz yozing.' },
    adabiyot: { re: /(ADABIYOT|MANBALAR|ЛИТЕРАТУР|REFERENCE)/i, nom: 'FOYDALANILGAN ADABIYOTLAR', iz: 'Faqat o‘zingiz o‘qigan manbalarni yozing.' },
    usul: { re: /(USUL|METOD|МЕТОД|METHOD)/i, nom: 'TADQIQOT USULLARI', iz: 'Qanday o‘rganganingizni o‘zingiz yozing: kimlar, qachon, qaysi usul.' },
    natija: { re: /(NATIJA|MUHOKAMA|TAHLIL|РЕЗУЛЬТАТ|RESULT|DISCUSSION)/i, nom: 'NATIJALAR VA MUHOKAMA', iz: 'O‘z natijalaringizni yozing. Sonlarni o‘zingiz yig‘gan ma’lumotdan oling.' },
    annot: { matn: /^\s*(ANNOTATSIYA|АННОТАЦИЯ|ABSTRACT)/i, nom: 'ANNOTATSIYA', iz: '80–150 so‘zli qisqacha mazmunni o‘zingiz yozing.' },
    kalit: { matn: /^\s*(KALIT SO.?Z|КЛЮЧЕВЫЕ СЛОВА|KEY ?WORDS)/i, nom: 'Kalit so‘zlar:', iz: '5–8 ta kalit so‘z yozing.' },
    reja: { re: /^(REJA|MUNDARIJA|ПЛАН|СОДЕРЖАНИЕ|CONTENTS)/i }
  };
  var TURLAR = {
    korinish: { nom: 'Oddiy hujjat (faqat bezash)', soz: { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, bolim: [], mundarija: false, yangiBet: false },
    maqola: { nom: 'Ilmiy maqola', soz: { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, bolim: ['annot', 'kalit', 'kirish', 'usul', 'natija', 'xulosa', 'adabiyot'], mundarija: false, yangiBet: false },
    loyiha: { nom: 'Loyiha ishi', sarlavha: 'LOYIHA ISHI', soz: { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, bolim: ['kirish', 'asosiy', 'natija', 'xulosa', 'adabiyot'], mundarija: true, yangiBet: false },
    mustaqil: { nom: 'Mustaqil ish (mustaqil ta’lim)', sarlavha: 'MUSTAQIL ISH', soz: { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, bolim: ['kirish', 'asosiy', 'xulosa', 'adabiyot'], mundarija: true, yangiBet: false },
    esse: { nom: 'Esse', soz: { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, bolim: [], mundarija: false, yangiBet: false, boshli: true },
    tezis: { nom: 'Tezis', soz: { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, bolim: [], mundarija: false, yangiBet: false, boshli: true },
    kurs: { nom: 'Kurs ishi yoki BMI', sarlavha: 'KURS ISHI', soz: { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, bolim: ['kirish', 'bob1', 'bob2', 'xulosa', 'adabiyot'], mundarija: true, yangiBet: true }
  };
  var BOB = /^(?:([IVXLC]{1,4}|\d{1,2})\s*[-–.]?\s*(?:BOB|ГЛАВА|CHAPTER)|(?:ГЛАВА|CHAPTER)\s+([\dIVX]+))/i;

  /* bor bo‘limlarni topadi: nomi → birinchi paragraf indeksi */
  function bormi(ks, tur) {
    var r = {}, bobSoni = 0, i, k;
    for (i = 0; i < ks.length; i++) {
      k = ks[i]; if (k.titul) continue;
      for (var n in BOLIM) {
        var b = BOLIM[n];
        if (b.matn && b.matn.test(k.q) && r[n] === undefined) r[n] = i;
        if (b.re && k.h && b.re.test(k.q) && r[n] === undefined) r[n] = i;
      }
      if (k.h === 1 && BOB.test(k.q)) { bobSoni++; if (bobSoni === 1) r.bob1 = i; if (bobSoni === 2) r.bob2 = i; }
    }
    /* asosiy qism: nomlanmagan sarlavha yoki KIRISH bilan XULOSA orasidagi matn */
    var maxsus = [BOLIM.kirish.re, BOLIM.xulosa.re, BOLIM.adabiyot.re, BOLIM.reja.re];
    for (i = 0; i < ks.length && r.asosiy === undefined; i++) {
      k = ks[i]; if (k.titul || !k.h || !k.q) continue;
      if (/ASOSIY QISM/i.test(k.q) || BOB.test(k.q) || (tur !== 'maqola' && !maxsus.some(function (re) { return re.test(k.q); }) && !/^(ANNOTATSIYA|ILOVA)/i.test(k.q))) r.asosiy = i;
    }
    if (r.kirish !== undefined && r.asosiy === undefined) {
      var soz = 0, oxir = r.xulosa !== undefined ? r.xulosa : r.adabiyot !== undefined ? r.adabiyot : ks.length;
      for (i = r.kirish + 1; i < oxir; i++) soz += ks[i].q.split(/\s+/).filter(Boolean).length;
      if (soz > 250) r.asosiy = r.kirish + 1;
    }
    if (tur === 'kurs' && r.bob1 === undefined && r.asosiy !== undefined) { r.bob1 = r.asosiy; r.bob2 = r.asosiy; }
    if (r.natija === undefined && tur === 'loyiha') { for (i = 0; i < ks.length; i++) if (ks[i].h && BOLIM.natija.re.test(ks[i].q)) r.natija = i; }
    return r;
  }

  /* ---------- Yangi paragraflar ---------- */
  function mini(doc, matn, o) {
    o = o || {};
    var p = yangiEl(doc, 'p'), pr = yangiEl(doc, 'pPr'); p.appendChild(pr);
    if (o.oldin) pr.appendChild(yangiEl(doc, 'pageBreakBefore'));
    if (o.keyin !== undefined || o.avval !== undefined || o.line) pr.appendChild(yangiEl(doc, 'spacing', { before: o.avval || 0, after: o.keyin || 0, line: o.line || 360, lineRule: 'auto' }));
    pr.appendChild(yangiEl(doc, 'ind', { left: o.chap || 0, firstLine: o.abzas || 0 }));
    pr.appendChild(yangiEl(doc, 'jc', { val: o.jc || 'both' }));
    if (o.ol !== undefined) pr.appendChild(yangiEl(doc, 'outlineLvl', { val: o.ol }));
    if (matn !== '') {
      var r = yangiEl(doc, 'r'), rp = yangiEl(doc, 'rPr');
      rp.appendChild(yangiEl(doc, 'rFonts', { ascii: 'Times New Roman', hAnsi: 'Times New Roman', cs: 'Times New Roman', eastAsia: 'Times New Roman' }));
      if (o.b) rp.appendChild(yangiEl(doc, 'b'));
      if (o.i) rp.appendChild(yangiEl(doc, 'i'));
      if (o.kulrang) rp.appendChild(yangiEl(doc, 'color', { val: '6B7280' }));
      if (o.sz) { rp.appendChild(yangiEl(doc, 'sz', { val: o.sz })); rp.appendChild(yangiEl(doc, 'szCs', { val: o.sz })); }
      r.appendChild(rp);
      var t = yangiEl(doc, 't'); t.setAttribute('xml:space', 'preserve'); t.textContent = matn; r.appendChild(t); p.appendChild(r);
    }
    return p;
  }
  function boshJoyi(doc, nom, s, yangiBet) {
    var b = BOLIM[nom], sz = s.shrift * 2, line = Math.round(s.oraliq * 240), r = [];
    var izoh = mini(doc, IZ(TOPILMADI + ' ' + b.iz), { i: 1, kulrang: 1, abzas: 709, sz: sz, line: line });
    if (nom === 'kalit') return [mini(doc, b.nom + ' ' + IZ(b.iz), { i: 1, kulrang: 1, abzas: 709, sz: sz, line: line })];
    r.push(mini(doc, b.nom, { b: 1, jc: 'center', sz: sz, line: line, avval: 240, keyin: 240, ol: 0, oldin: yangiBet }), izoh);
    return r;
  }
  function titulVaraq(doc, tur, m, s) {
    var T_ = TURLAR[tur], r = [], sz = s.shrift * 2;
    function q(t, o) { o = o || {}; o.jc = o.jc || 'center'; o.sz = o.sz || sz; o.line = 360; r.push(mini(doc, t, o)); }
    function joy(k) { return m[k] && m[k].trim(); }
    if (tur === 'maqola' || T_.boshli) {
      q(joy('mavzu') || IZ('Sarlavha'), { b: 1, keyin: 240 });
      q(joy('ism') || IZ('Familiya Ism'), { jc: 'right', i: 1 });
      q([joy('guruh'), joy('otm')].filter(Boolean).join(', ') || IZ('O‘qish joyi'), { jc: 'right', i: 1, keyin: joy('rahbar') ? 0 : 240 });
      if (joy('rahbar')) q('Ilmiy rahbar: ' + joy('rahbar'), { jc: 'right', i: 1, keyin: 240 });
      return r;
    }
    q((joy('vazirlik') || IZ('Vazirlik')).toUpperCase(), { b: 1 });
    q((joy('otm') || IZ('O‘quv yurti')).toUpperCase(), { b: 1 });
    q(joy('fakultet') || IZ('Fakultet yoki kafedra'));
    if (joy('fan')) q('«' + joy('fan') + '» fanidan', { avval: 1440 }); else if (tur !== 'kurs') q(IZ('Fan nomi') + ' fanidan', { avval: 1440 });
    q(T_.sarlavha, { b: 1, sz: sz + 8, avval: joy('fan') || tur !== 'kurs' ? 240 : 1800, keyin: 240 });
    q('Mavzu: «' + (joy('mavzu') || IZ('Mavzu')) + '»', { b: 1 });
    q('Bajardi: ' + [joy('guruh'), joy('ism') || IZ('F.I.Sh.')].filter(Boolean).join(', '), { jc: 'right', avval: 1440 });
    q((tur === 'kurs' ? 'Ilmiy rahbar: ' : 'Qabul qildi: ') + (joy('rahbar') || IZ('F.I.Sh.')), { jc: 'right' });
    q((joy('shahar') || IZ('Shahar')) + ' — ' + (joy('yil') || String(new Date().getFullYear())), { avval: 2400 });
    return r;
  }
  function mundarija(doc, sarlavhalar, s) {
    var sz = s.shrift * 2, r = [mini(doc, 'MUNDARIJA', { b: 1, jc: 'center', sz: sz, keyin: 240, line: 360, oldin: 1 })];
    var l = sarlavhalar.length ? sarlavhalar : [{ d: 1, t: IZ('Word’da: Havolalar → Mundarija') }];
    l.forEach(function (h, i) {
      var p = mini(doc, h.t, { jc: 'left', sz: sz, line: 360, chap: h.d === 2 ? 567 : 0 });
      function fld(tur) { var run = yangiEl(doc, 'r'); run.appendChild(yangiEl(doc, 'fldChar', { fldCharType: tur })); return run; }
      var birinchi = p.getElementsByTagNameNS(W, 'r')[0];
      if (i === 0) {
        var ins = yangiEl(doc, 'r'), it = yangiEl(doc, 'instrText'); it.setAttribute('xml:space', 'preserve'); it.textContent = ' TOC \\o "1-2" \\h \\z \\u '; ins.appendChild(it);
        p.insertBefore(fld('begin'), birinchi); p.insertBefore(ins, birinchi); p.insertBefore(fld('separate'), birinchi);
      }
      if (i === l.length - 1) p.appendChild(fld('end'));
      r.push(p);
    });
    return r;
  }

  /* ---------- Word faylni qolipga solish ---------- */
  function formatDocx(buf, o) {
    var z, xaritaZ = {};
    try { z = zipOqi(buf); } catch (e) { return Promise.reject(e); }
    z.forEach(function (f) { xaritaZ[f.nom] = f; });
    if (!xaritaZ['word/document.xml']) return Promise.reject(new Error('docx emas'));
    var td = new TextDecoder();
    function ol(n) { return xaritaZ[n] ? och(xaritaZ[n]).then(function (a) { return td.decode(a); }) : Promise.resolve(''); }
    return Promise.all([ol('word/document.xml'), ol('word/styles.xml'), ol('word/_rels/document.xml.rels'), ol('[Content_Types].xml')]).then(function (a) {
      var doc = xmlOqi(a[0]), st = uslublar(a[1]), body = bola(doc.documentElement, 'body');
      if (!body) throw new Error('docx emas');
      var tur = TURLAR[o.tur] || TURLAR.korinish, s = o.soz || tur.soz, ozgarish = {};
      var ps = hamma(body, 'p').filter(function (p) { return !ajdodda(p, 'txbxContent'); });
      var ks = ps.map(function (p) { return tasnif(p, st); });
      /* titul varag‘i: birinchi bo‘lim sarlavhasidan oldingi, sahifa uzilishi bilan ajratilgan qism */
      var birinchi = -1, i, titulOxir = -1;
      for (i = 0; i < ks.length; i++) if (ks[i].asosiy) { birinchi = i; break; }
      var chegara = birinchi < 0 ? Math.min(ks.length, 40) : birinchi;
      function pbb(k) { var pr = bola(k.p, 'pPr'); return !!(pr && bola(pr, 'pageBreakBefore')); }
      for (i = 0; i <= chegara && i < ks.length; i++) {
        if (i > 0 && pbb(ks[i])) { titulOxir = i; break; }
        if (i < chegara && !pbb(ks[i]) && sahifaUzildi(ks[i].p)) { titulOxir = i + 1; break; }
      }
      /* titulga o‘xshash bo‘lishi kerak: qisqa va asosan markazda */
      if (titulOxir > 0) {
        var t = ks.slice(0, titulOxir).filter(function (k) { return k.q; });
        var harf = t.reduce(function (x, k) { return x + k.q.length; }, 0), mk = t.filter(function (k) { return k.jc === 'center' || k.jc === 'right'; }).length;
        if (!(harf < 900 && mk >= t.length * 0.4)) titulOxir = -1;
      }
      var titulBor = titulOxir > 0;
      for (i = 0; i < titulOxir; i++) { ks[i].titul = true; ks[i].h = 0; ks[i].asosiy = false; }
      /* asl sarlavha: birinchi qisqa qator (annotatsiya yoki bo‘lim nomi emas, nuqta bilan tugamaydi) */
      var sarl = -1;
      if (!titulBor) for (i = 0; i < ks.length && i < 4; i++) {
        var kq = ks[i]; if (!kq.q || kq.jadvalda) continue;
        if (!kq.h && !kq.royxat && kq.q.length < 180 && !/[.;:]$/.test(kq.q) && !BOLIM.annot.matn.test(kq.q) && (kq.jc === 'center' || /^title$/.test(((bola(kq.p, 'pPr') && atr(bola(bola(kq.p, 'pPr'), 'pStyle'), 'val')) || '').toLowerCase()) || kq.q.length < 120)) { sarl = i; kq.nomUslub = true; }
        break;
      }

      /* tanlangan turga xos birorta ham bo‘lim topilmasa (shartnoma, ariza va h.k.), bo‘sh joylar qo‘shilmaydi */
      var oddiyga = '';
      if (!o.majbur && tur.bolim.length) {
        var topildi = bormi(ks, o.tur), belgi = ['annot', 'kalit', 'kirish', 'usul', 'natija', 'xulosa', 'adabiyot'].some(function (n) { return topildi[n] !== undefined; }) || ks.some(function (k) { return k.h && BOB.test(k.q); });
        if (!belgi) { oddiyga = o.tur; o = Object.assign({}, o, { tur: 'korinish', titul: false }); tur = TURLAR.korinish; s = o.soz || tur.soz; }
      }

      /* bo‘lim sarlavhalari yangi betdan (kurs ishi) */
      if (tur.yangiBet) ks.forEach(function (k, i) { if (k.asosiy && k.h === 1 && i > 0 && !sahifaUzildi(ks[i - 1].p) && !BOLIM.reja.re.test(k.q)) k.yangiBet = true; });

      var bor = bormi(ks, o.tur);
      var yoq = tur.bolim.filter(function (n) { return bor[n] === undefined; });
      var hisobot = {
        xatboshi: ks.filter(function (k) { return k.q && !k.jadvalda && !k.h; }).length,
        jadval: hamma(body, 'tbl').length,
        rasm: hamma(body, 'blip', 'http://schemas.openxmlformats.org/drawingml/2006/main').length + hamma(body, 'imagedata', 'urn:schemas-microsoft-com:vml').length,
        sarlavhalar: [], yoq: yoq.map(function (n) { return BOLIM[n].nom; }), titulBor: titulBor, kichraytirildi: 0, kolontitul: 'yoq', oddiyga: oddiyga
      };

      ks.forEach(function (k) { paragrafBer(k, s, o); });

      /* jadval va rasm o‘lchami, sahifa o‘lchami — har bo‘lim (section) uchun */
      var seksiyalar = [], cur = [];
      Array.prototype.slice.call(body.children).forEach(function (el) {
        if (el.localName === 'sectPr') { seksiyalar.push({ sp: el, el: cur }); cur = []; return; }
        cur.push(el);
        var sp = el.localName === 'p' && bola(el, 'pPr') && bola(bola(el, 'pPr'), 'sectPr');
        if (sp) { seksiyalar.push({ sp: sp, el: cur }); cur = []; }
      });
      var oxirgiSp = body.lastElementChild && body.lastElementChild.localName === 'sectPr' ? body.lastElementChild : null;
      if (!oxirgiSp) { oxirgiSp = yangiEl(doc, 'sectPr'); body.appendChild(oxirgiSp); seksiyalar.push({ sp: oxirgiSp, el: cur }); }
      var h = HOSHIYA[s.hoshiya] || HOSHIYA.standart;
      seksiyalar.forEach(function (x) {
        var sz = bola(x.sp, 'pgSz'), yotiq = sz && (atr(sz, 'orient') === 'landscape' || +atr(sz, 'w') > +atr(sz, 'h'));
        var ens = yotiq ? 16838 : 11906, boy = yotiq ? 11906 : 16838;
        qoy(x.sp, yangiEl(doc, 'pgSz', yotiq ? { w: ens, h: boy, orient: 'landscape' } : { w: ens, h: boy }), TARTIB_S);
        qoy(x.sp, yangiEl(doc, 'pgMar', { top: h[0], right: h[1], bottom: h[2], left: h[3], header: 708, footer: 567, gutter: 0 }), TARTIB_S);
        var cols = bola(x.sp, 'cols'), ustun = cols ? Math.max(1, +atr(cols, 'num') || 1) : 1;
        var tw = Math.floor((ens - h[1] - h[3]) / ustun);
        x.el.forEach(function (el) {
          var tbl = el.localName === 'tbl' ? [el] : hamma(el, 'tbl').filter(function (t) { return !ajdodda(t, 'tc'); });
          tbl.forEach(function (t) { if (jadvalSig(t, tw)) hisobot.kichraytirildi++; });
          hisobot.kichraytirildi += rasmSig(el, tw);
        });
      });

      /* yetishmagan bo‘limlar uchun joy: keyingi bor bo‘limdan oldin, bo‘lmasa oxiriga */
      function tepa(p) { while (p.parentNode !== body) p = p.parentNode; return p; }
      var qoshilgan = {};
      var sarlavhaEl = [];
      if (yoq.length) {
        /* hech qanday sarlavha topilmasa, butun matn «Asosiy qism» hisoblanadi */
        if (yoq.indexOf('asosiy') >= 0 && !ks.some(function (k) { return k.h && !k.titul; })) {
          var bm = ks.filter(function (k) { return !k.titul && !k.nomUslub && k.q; })[0];
          if (bm) {
            var as = mini(doc, BOLIM.asosiy.nom, { b: 1, jc: 'center', sz: s.shrift * 2, avval: 240, keyin: 240, ol: 0, line: Math.round(s.oraliq * 240) });
            body.insertBefore(as, tepa(bm.p)); bor.asosiy = ps.indexOf(bm.p); qoshilgan.asosiy = as; yoq = yoq.filter(function (n) { return n !== 'asosiy'; });
            hisobot.yoq = yoq.map(function (n) { return BOLIM[n].nom; });
          }
        }
        yoq.forEach(function (n) {
          var tartib = tur.bolim.indexOf(n), oldin = null, j;
          for (j = tartib + 1; j < tur.bolim.length && !oldin; j++) {
            var nj = tur.bolim[j];
            if (qoshilgan[nj]) oldin = qoshilgan[nj];
            else if (bor[nj] !== undefined && ps[bor[nj]]) oldin = tepa(ps[bor[nj]]);
          }
          if (!oldin) oldin = oxirgiSp.parentNode === body && oxirgiSp === body.lastElementChild ? oxirgiSp : null;
          var el = boshJoyi(doc, n, s, tur.yangiBet);
          el.forEach(function (e) { body.insertBefore(e, oldin); });
          qoshilgan[n] = el[0];
        });
      }
      /* sarlavhalar ro‘yxati — hujjatdagi tartibda */
      hamma(body, 'p').forEach(function (p) {
        var pr = bola(p, 'pPr'), ol2 = pr && bola(pr, 'outlineLvl'); if (!ol2 || ajdodda(p, 'tc') || ajdodda(p, 'txbxContent')) return;
        var t2 = paragrafMatni(p).replace(/\s+/g, ' ').trim(), d = +atr(ol2, 'val');
        if (t2 && d < 2) sarlavhaEl.push({ d: d + 1, t: t2 });
      });
      hisobot.sarlavhalar = sarlavhaEl;

      /* titul va mundarija */
      var qisqaBosh = o.tur === 'maqola' || !!(TURLAR[o.tur] && TURLAR[o.tur].boshli); /* titul varag‘i o‘rniga sarlavha va muallif */
      if (o.titul && qisqaBosh && sarl >= 0) {
        /* sarlavha faylda bor: faqat muallif qatorlari yo‘q bo‘lsa, ostiga qo‘shamiz */
        var keyingi = null;
        for (i = sarl + 1; i < ks.length; i++) if (ks[i].q) { keyingi = ks[i]; break; }
        if (o.m && o.m.ism && o.m.ism.trim() && keyingi && (o.tur !== 'maqola' || keyingi.h || BOLIM.annot.matn.test(keyingi.q))) {
          var av = titulVaraq(doc, o.tur, o.m, s).slice(1), oldinEl = tepa(keyingi.p);
          av.forEach(function (e) { body.insertBefore(e, oldinEl); });
          hisobot.titulQoshildi = true;
        }
        hisobot.sarlavhaBor = true;
      } else if (o.titul && !(titulBor && !o.titulAlmashtir)) {
        if (titulBor && o.titulAlmashtir) {
          var chiqar = [];
          for (i = 0; i < titulOxir; i++) { var te = tepa(ks[i].p); if (chiqar.indexOf(te) < 0 && !bola(bola(ks[i].p, 'pPr'), 'sectPr')) chiqar.push(te); }
          chiqar.forEach(function (e) { if (e.parentNode === body) body.removeChild(e); });
          titulBor = false; hisobot.titulBor = false;
        }
        var bosh = body.firstElementChild;
        var tv = titulVaraq(doc, o.tur, o.m || {}, s);
        tv.forEach(function (e) { body.insertBefore(e, bosh); });
        hisobot.titulQoshildi = true;
        if (!qisqaBosh) {
          if (tur.mundarija && bor.reja === undefined) { mundarija(doc, sarlavhaEl, s).forEach(function (e) { body.insertBefore(e, bosh); }); hisobot.mundarija = true; }
          /* asl matn yangi betdan boshlansin */
          if (bosh && bosh.localName === 'p') { var bp = prOl(bosh, 'pPr'); if (!bola(bp, 'sectPr')) qoy(bp, yangiEl(doc, 'pageBreakBefore'), TARTIB_P); }
          else if (bosh && bosh.localName !== 'sectPr') body.insertBefore(mini(doc, '', { oldin: 1 }), bosh);
        }
      } else if (tur.mundarija && titulBor && bor.reja === undefined) {
        var keyin = tepa(ks[titulOxir].p);
        var mr = mundarija(doc, sarlavhaEl, s);
        /* titul o‘zi sahifa uzilishi bilan tugasa, ikkinchi uzilish bo‘sh bet chiqaradi */
        var oldingi = ks[titulOxir - 1] && ks[titulOxir - 1].p;
        if (oldingi && sahifaUzildi(oldingi)) hamma(mr[0], 'pageBreakBefore').forEach(function (x) { x.parentNode.removeChild(x); });
        mr.forEach(function (e) { body.insertBefore(e, keyin); });
        hisobot.mundarija = true;
        var kp = keyin.localName === 'p' && prOl(keyin, 'pPr'); if (kp && !bola(kp, 'sectPr')) qoy(kp, yangiEl(doc, 'pageBreakBefore'), TARTIB_P);
      }

      /* sahifa raqami */
      var rels = a[2] || XH + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>', ct = a[3];
      if (s.raqam) {
        var sps = hamma(body, 'sectPr');
        if (sps.some(function (x) { return bola(x, 'footerReference'); })) hisobot.kolontitul = 'saqlandi';
        else {
          var fn = 'word/propc_footer.xml';
          ozgarish[fn] = XH + '<w:ftr xmlns:w="' + W + '"><w:p><w:pPr><w:ind w:firstLine="0"/><w:jc w:val="center"/></w:pPr><w:fldSimple w:instr=" PAGE "><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="24"/></w:rPr><w:t>1</w:t></w:r></w:fldSimple></w:p></w:ftr>';
          rels = rels.replace(/<Relationships([^>]*?)\/>\s*$/, '<Relationships$1></Relationships>').replace('</Relationships>', '<Relationship Id="rIdPropcF" Type="' + R + '/footer" Target="propc_footer.xml"/></Relationships>');
          ozgarish['word/_rels/document.xml.rels'] = rels;
          if (ct.indexOf('propc_footer') < 0) ozgarish['[Content_Types].xml'] = ct.replace('</Types>', '<Override PartName="/word/propc_footer.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>');
          sps.forEach(function (x, i) {
            var f = yangiEl(doc, 'footerReference', { type: 'default' }); f.setAttributeNS(R, 'r:id', 'rIdPropcF'); qoy(x, f, TARTIB_S);
            if (i === 0 && (hisobot.titulQoshildi ? !(o.tur === 'maqola' || (TURLAR[o.tur] && TURLAR[o.tur].boshli)) : titulBor)) qoy(x, yangiEl(doc, 'titlePg'), TARTIB_S);
          });
          hisobot.kolontitul = 'qoshildi';
        }
      }
      if (window.IMLO && (o.tuzat || o.alifbo)) matnTuzat(body, ps, ks, o, hisobot);
      ozgarish['word/document.xml'] = xmlYoz(doc);
      var chiqish = z.map(function (f) { return ozgarish[f.nom] !== undefined ? { nom: f.nom, data: ozgarish[f.nom] } : f; });
      for (var n in ozgarish) if (!xaritaZ[n]) chiqish.push({ nom: n, data: ozgarish[n] });
      return { qismlar: zipYoz(chiqish), hisobot: hisobot };
    });
  }

  /* ---------- Matndagi xatolar va yangi alifbo (faqat o‘quvchi belgilaganda) ---------- */
  var ADABIYOT = /^\s*(FOYDALANILGAN\s+)?(ADABIYOTLAR|ADABIYOT|MANBALAR)\b|^\s*(СПИСОК\s+)?(ИСПОЛЬЗОВАННОЙ\s+)?ЛИТЕРАТУР|^\s*REFERENCES\b/i;
  function matnTuzat(body, ps, ks, o, hisobot) {
    var kor = new Map(); ps.forEach(function (p, i) { kor.set(p, ks[i]); });
    var adab = false, oldingi = '';
    hisobot.tuzatildi = 0; hisobot.ogirildi = 0;
    hamma(body, 'p').forEach(function (p) {
      if (ajdodda(p, 'txbxContent')) return;
      var k = kor.get(p), matn = paragrafMatni(p);
      if (!matn.trim()) return;
      var sarlavha = (k && k.h) || (bola(p, 'pPr') && bola(bola(p, 'pPr'), 'outlineLvl'));
      if (sarlavha) adab = ADABIYOT.test(matn);
      else if (ADABIYOT.test(matn) && matn.length < 60) { adab = true; }
      if (adab && !sarlavha) return; /* adabiyotlar asl holicha qoladi */
      if (k && k.toc) return;
      var qismlar = [], tlar = [];
      (function yur(e) {
        for (var c = e.firstElementChild; c; c = c.nextElementSibling) {
          if (c.localName === 'txbxContent' || c.localName === 'del' || c.localName === 'instrText' || c.localName === 'pPr' || c.localName === 'rPr') continue;
          if (c.namespaceURI === W && c.localName === 't') { qismlar.push({ t: c.textContent }); tlar.push(c); }
          else if (c.namespaceURI === W && (c.localName === 'tab' || c.localName === 'br')) { qismlar.push({ t: c.localName === 'tab' ? '\t' : '\n', qulf: true }); tlar.push(null); }
          else yur(c);
        }
      })(p);
      function joriy() { return qismlar.map(function (q) { return q.t; }).join(''); }
      if (o.tuzat && !(k && k.titul)) {
        var l = IMLO.tekshir(joriy(), { boshKatta: !(k && k.royxat) && !/^\s*[-–—•*]/.test(matn) && !/[:;,]\s*$/.test(oldingi), katta: !(k && k.jadvalda) })
          .filter(function (e) { return e.aniq && e.yangi.length; }).map(function (e) { return { a: e.a, b: e.b, y: e.yangi[0] }; });
        hisobot.tuzatildi += IMLO.bolakQolla(qismlar, l);
      }
      if (o.alifbo) hisobot.ogirildi += IMLO.bolakQolla(qismlar, IMLO.alifbo(joriy()).map(function (e) { return { a: e.a, b: e.b, y: e.y }; }));
      qismlar.forEach(function (q, i) {
        if (!q.ozgardi || !tlar[i]) return;
        tlar[i].textContent = q.t;
        tlar[i].setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve');
      });
      oldingi = matn;
    });
  }

  /* ---------- Natijani tahrirlash: matn o‘zgartirish, qo‘shish, o‘chirish (jadval va rasm joyida qoladi) ---------- */
  function bolaklar(p) {
    var r = [];
    (function yur(e) {
      for (var c = e.firstElementChild; c; c = c.nextElementSibling) {
        var n = c.localName;
        if (n === 'txbxContent' || n === 'del' || n === 'instrText' || n === 'pPr' || n === 'rPr') continue;
        if (c.namespaceURI === W && n === 't') r.push({ el: c, t: c.textContent });
        else if (c.namespaceURI === W && n === 'tab' && c.parentNode.localName === 'r') r.push({ el: c, t: '\t', belgi: true });
        else if (c.namespaceURI === W && n === 'br' && !atr(c, 'type')) r.push({ el: c, t: '\n', belgi: true });
        else yur(c);
      }
    })(p);
    return r;
  }
  function matnOl(p) { return bolaklar(p).map(function (x) { return x.t; }).join(''); }
  /* faqat o‘zgargan qism almashtiriladi: qolgan so‘zlarning qalin, qiya va boshqa ko‘rinishi saqlanadi */
  function matnQoy(p, yangi) {
    var doc = p.ownerDocument, l = bolaklar(p), eski = l.map(function (x) { return x.t; }).join('');
    if (eski === yangi) return false;
    var a = 0; while (a < eski.length && a < yangi.length && eski.charAt(a) === yangi.charAt(a)) a++;
    var s = 0; while (s < eski.length - a && s < yangi.length - a && eski.charAt(eski.length - 1 - s) === yangi.charAt(yangi.length - 1 - s)) s++;
    var b = eski.length - s, y = yangi.slice(a, yangi.length - s), joy = 0, nishon = null;
    l.forEach(function (x) { x.bosh = joy; joy += x.t.length; });
    l.forEach(function (x) { if (!x.belgi && !nishon && a >= x.bosh && a < x.bosh + x.t.length) nishon = x; });
    if (!nishon) l.forEach(function (x) { if (!x.belgi && x.bosh + x.t.length <= a) nishon = x; });
    if (!nishon) nishon = l.filter(function (x) { return !x.belgi; })[0] || null;
    if (!nishon) {
      var run = yangiEl(doc, 'r'), namuna = hamma(p, 'r')[0], rp = namuna && bola(namuna, 'rPr');
      if (rp) run.appendChild(rp.cloneNode(true));
      var t0 = yangiEl(doc, 't'); run.appendChild(t0); p.appendChild(run); nishon = { el: t0, t: '', bosh: a };
      l.push(nishon);
    }
    l.forEach(function (x) {
      var i = Math.max(0, a - x.bosh), j = Math.min(x.t.length, b - x.bosh);
      if (x.belgi) { if (j > i) x.el.parentNode.removeChild(x.el); return; }
      if (x === nishon) { var bosh = Math.max(0, Math.min(x.t.length, a - x.bosh)); x.yangi = x.t.slice(0, bosh) + y + x.t.slice(Math.max(bosh, j)); }
      else if (j > i) x.yangi = x.t.slice(0, i) + x.t.slice(j);
    });
    l.forEach(function (x) {
      if (x.yangi === undefined) return;
      var q = x.yangi.split(/([\n\t])/), oldin = x.el;
      oldin.textContent = q[0]; oldin.setAttribute('xml:space', 'preserve');
      for (var i = 1; i < q.length; i += 2) {
        var bel = yangiEl(doc, q[i] === '\n' ? 'br' : 'tab'), t = yangiEl(doc, 't'); t.setAttribute('xml:space', 'preserve'); t.textContent = q[i + 1];
        oldin.parentNode.insertBefore(bel, oldin.nextSibling); oldin.parentNode.insertBefore(t, bel.nextSibling); oldin = t;
      }
    });
    return true;
  }
  /* hujjatning tahrirlanadigan bo‘laklari, tartib bilan */
  function tahrirModel(doc, st) {
    var body = bola(doc.documentElement, 'body'), r = [], maydonda = 0;
    function rasmli(e) { return hamma(e, 'drawing').length + hamma(e, 'pict').length + hamma(e, 'object').length > 0; }
    for (var e = body.firstElementChild; e; e = e.nextElementSibling) {
      var n = e.localName;
      if (n === 'sectPr') continue;
      if (n === 'p') {
        var boshi = hamma(e, 'fldChar').filter(function (f) { return atr(f, 'fldCharType') === 'begin'; }).length;
        var oxiri = hamma(e, 'fldChar').filter(function (f) { return atr(f, 'fldCharType') === 'end'; }).length;
        var yopiq = maydonda > 0 || boshi > 0 || hamma(e, 'fldSimple').length > 0;
        maydonda = Math.max(0, maydonda + boshi - oxiri);
        if (yopiq) { if (!r.length || r[r.length - 1].tur !== 'mundarija') r.push({ tur: 'mundarija', el: e }); else r[r.length - 1].el = e; continue; }
        var k = tasnif(e, st), m = matnOl(e), rasm = rasmli(e);
        if (!m.trim() && !rasm) continue;
        r.push({ tur: 'p', el: e, matn: m, h: k.h, rasm: rasm });
      } else if (n === 'tbl') {
        r.push({ tur: 'jadval', el: e, qator: bolalar(e, 'tr').map(function (tr) {
          return bolalar(tr, 'tc').map(function (tc) { return bolalar(tc, 'p').filter(function (p, i) { return matnOl(p).trim() || i === 0; }).map(function (p) { return { el: p, matn: matnOl(p) }; }); });
        }) });
      } else r.push({ tur: 'blok', el: e });
    }
    return r;
  }
  /* yangi xatboshi: hujjatdagi oddiy matn yoki sarlavha ko‘rinishidan nusxa */
  function yangiBlok(doc, model, sarlavha, matn, o, keyin) {
    /* eng yaqin (avval yuqoridagi) mos bo‘lakdan; bo‘sh joy belgisi [..] namuna bo‘lmaydi */
    function mos(x) { return x && x.tur === 'p' && !x.rasm && !/^\s*\[/.test(x.matn) && (sarlavha ? x.h > 0 : !x.h && x.matn.length >= 60); }
    var namuna = null, i;
    for (i = keyin; !namuna && i >= 0; i--) if (mos(model[i])) namuna = model[i];
    for (i = keyin + 1; !namuna && i < model.length; i++) if (mos(model[i])) namuna = model[i];
    var p;
    if (namuna) {
      p = yangiEl(doc, 'p');
      var pr = bola(namuna.el, 'pPr');
      if (pr) { pr = pr.cloneNode(true); ['sectPr', 'pageBreakBefore', 'numPr', 'pPrChange'].forEach(function (n) { olib(pr, n); }); p.appendChild(pr); }
      var run = yangiEl(doc, 'r'), r0 = hamma(namuna.el, 'r').filter(function (x) { return bola(x, 't'); })[0], rp = r0 && bola(r0, 'rPr');
      if (rp) run.appendChild(rp.cloneNode(true));
      var t = yangiEl(doc, 't'); run.appendChild(t); p.appendChild(run);
      matnQoy(p, matn);
    } else {
      var s = (o && o.soz) || {}, sz = (s.shrift || 14) * 2, line = Math.round((s.oraliq || 1.5) * 240);
      p = sarlavha ? mini(doc, matn, { b: 1, jc: 'center', sz: sz, line: line, avval: 240, keyin: 240, ol: 0 }) : mini(doc, matn, { abzas: 709, sz: sz, line: line });
    }
    return p;
  }
  function hujjatOl(baytlar) {
    var yoz = zipOqi(baytlar.buffer), td = new TextDecoder(), x = {};
    yoz.forEach(function (f) { x[f.nom] = f; });
    return Promise.all(['word/document.xml', 'word/styles.xml'].map(function (n) { return x[n] ? och(x[n]).then(function (a) { return td.decode(a); }) : Promise.resolve(''); })).then(function (a) {
      var doc = xmlOqi(a[0]);
      return { yoz: yoz, doc: doc, model: tahrirModel(doc, uslublar(a[1])) };
    });
  }
  function hujjatYoz(h) {
    var xml = xmlYoz(h.doc);
    return zipYoz(h.yoz.map(function (f) { return f.nom === 'word/document.xml' ? { nom: f.nom, data: xml } : f; }));
  }
  /* o‘zgarishlarni qo‘llash. yangi: [{keyin: model indeksi, sarlavha, matn}] */
  function tahrirQolla(h, o, matnlar, ochirilgan, yangi) {
    var n = 0, m = h.model, body = bola(h.doc.documentElement, 'body');
    matnlar.forEach(function (z) {
      var boshJoy = /^\s*(Kalit so‘zlar:\s*)?\[/.test(matnOl(z.el));
      if (!matnQoy(z.el, z.matn)) return;
      n++;
      /* bo‘sh joy o‘rniga o‘z matnini yozsa, kulrang qiya ko‘rinish olib tashlanadi */
      if (boshJoy && z.matn.indexOf('[') < 0) hamma(z.el, 'rPr').forEach(function (rp) { ['i', 'iCs', 'color'].forEach(function (nom) { olib(rp, nom); }); });
    });
    var tayyor = yangi.filter(function (z) { return z.matn.trim(); }).map(function (z) { return { z: z, el: yangiBlok(h.doc, m, z.sarlavha, z.matn.trim(), o, z.keyin) }; });
    var oxirgi = {};
    tayyor.forEach(function (t) {
      var oldingi = oxirgi[t.z.keyin] || (m[t.z.keyin] && m[t.z.keyin].el);
      body.insertBefore(t.el, oldingi ? oldingi.nextSibling : bola(body, 'sectPr'));
      oxirgi[t.z.keyin] = t.el; n++;
    });
    ochirilgan.forEach(function (i) {
      var e = m[i].el, pr = e.localName === 'p' && bola(e, 'pPr');
      /* bo‘lim chegarasi (sahifa sozlamasi) o‘chib ketmasin */
      if (pr && bola(pr, 'sectPr')) matnQoy(e, ''); else e.parentNode.removeChild(e);
      n++;
    });
    return n;
  }
  /* tahrirlash oynasi */
  function tahrirOch(h, quti, ochiq) {
    var E = I().esc, m = h.model;
    function maydon(matn, sinf, belgi) { return '<textarea class="fl-th-matn ' + (sinf || '') + '" rows="1"' + (belgi || '') + '>' + E(matn) + '</textarea>'; }
    function amallar(i, ochirish) {
      return '<div class="fl-th-amal"><button type="button" data-qosh="' + i + '">+ ' + T('Matn') + '</button><button type="button" data-qosh="' + i + '" data-s="1">+ ' + T('Sarlavha') + '</button>' +
        (ochirish ? '<button type="button" class="fl-th-ochir" data-ochir="' + i + '">🗑 ' + T('O‘chirish') + '</button>' : '') + '</div>';
    }
    quti.innerHTML = '<p class="mq-izoh">' + T('Matn ustiga bosib o‘zgartiring. Qo‘shish va o‘chirish tugmalari har bo‘lak ostida. Oxirida «Saqlash»ni bosing.') + '</p><div class="fl-th-royxat">' +
      m.map(function (x, i) {
        var ich;
        if (x.tur === 'p') ich = (x.rasm ? '<p class="fl-th-belgi">🖼 ' + T('Rasm (joyida qoladi)') + '</p>' : '') + (x.matn || !x.rasm ? (x.h ? '<span class="fl-th-yorliq">' + T('Sarlavha') + '</span>' : '') + maydon(x.matn, x.h ? 'sarlavha' : '', ' data-p="' + i + '"') : '') + amallar(i, true);
        else if (x.tur === 'jadval') ich = '<span class="fl-th-yorliq">' + T('Jadval') + '</span><div class="fl-th-jadval"><table>' + x.qator.map(function (q, a) { return '<tr>' + q.map(function (k, b) { return '<td>' + k.map(function (p, c) { return maydon(p.matn, '', ' data-j="' + i + '.' + a + '.' + b + '.' + c + '"'); }).join('') + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' + amallar(i, true);
        else ich = '<p class="fl-th-belgi">' + T(x.tur === 'mundarija' ? 'Mundarija (Word’da o‘zi yangilanadi)' : 'Maxsus bo‘lak (o‘zgarmaydi)') + '</p>' + amallar(i, false);
        return '<div class="fl-th-blok" data-blok="' + i + '">' + ich + '</div>';
      }).join('') + '</div>';
    function chozish(t) { t.style.height = 'auto'; if (t.scrollHeight) t.style.height = (t.scrollHeight + 2) + 'px'; else t.rows = Math.max(1, Math.ceil(t.value.length / 34)); }
    Array.prototype.forEach.call(quti.querySelectorAll('textarea'), chozish);
    quti.oninput = function (e) { if (e.target.tagName === 'TEXTAREA') chozish(e.target); };
    /* obunasiz ko‘rinishdagidek: nusxa olib bo‘lmaydi */
    quti.oncopy = quti.oncut = ochiq ? null : function (e) { e.preventDefault(); };
    quti.onclick = function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-ochir')) {
        var blok = b.closest('.fl-th-blok'), o = blok.classList.toggle('ochirilgan');
        b.textContent = o ? '↶ ' + T('Qaytarish') : '🗑 ' + T('O‘chirish');
      } else if (b.hasAttribute('data-qosh')) {
        var i = b.getAttribute('data-qosh'), s = !!b.getAttribute('data-s');
        var d = document.createElement('div'); d.className = 'fl-th-blok yangi'; d.setAttribute('data-keyin', i); if (s) d.setAttribute('data-s', '1');
        d.innerHTML = '<span class="fl-th-yorliq">' + T(s ? 'Yangi sarlavha' : 'Yangi matn') + '</span>' + maydon('', s ? 'sarlavha' : '', ' placeholder="' + E(T('Shu yerga yozing…')) + '"') + '<div class="fl-th-amal"><button type="button" class="fl-th-ochir" data-olib>🗑 ' + T('O‘chirish') + '</button></div>';
        /* shu bo‘lakdan keyin qo‘shilganlarning oxiriga */
        var joy = quti.querySelector('[data-blok="' + i + '"]');
        while (joy.nextElementSibling && joy.nextElementSibling.getAttribute('data-keyin') === i) joy = joy.nextElementSibling;
        joy.parentNode.insertBefore(d, joy.nextElementSibling);
        d.querySelector('textarea').focus();
      } else if (b.hasAttribute('data-olib')) b.closest('.fl-th-blok').remove();
    };
    return function yig(o) {
      var matnlar = [], ochirilgan = [], yangi = [];
      Array.prototype.forEach.call(quti.querySelectorAll('textarea[data-p]'), function (t) { var x = m[+t.getAttribute('data-p')]; if (t.value !== x.matn) matnlar.push({ el: x.el, matn: t.value }); });
      Array.prototype.forEach.call(quti.querySelectorAll('textarea[data-j]'), function (t) { var k = t.getAttribute('data-j').split('.'), p = m[+k[0]].qator[+k[1]][+k[2]][+k[3]]; if (t.value !== p.matn) matnlar.push({ el: p.el, matn: t.value }); });
      Array.prototype.forEach.call(quti.querySelectorAll('.fl-th-blok.ochirilgan'), function (d) { ochirilgan.push(+d.getAttribute('data-blok')); });
      Array.prototype.forEach.call(quti.querySelectorAll('.fl-th-blok.yangi'), function (d) { yangi.push({ keyin: +d.getAttribute('data-keyin'), sarlavha: !!d.getAttribute('data-s'), matn: d.querySelector('textarea').value }); });
      return tahrirQolla(h, o, matnlar, ochirilgan, yangi);
    };
  }

  /* ---------- PDF natijasidan Word ---------- */
  function X(t) { return String(t).replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function wRun(r, sz) {
    var pr = (r.b ? '<w:b/><w:bCs/>' : '') + (r.i ? '<w:i/><w:iCs/>' : '') + (sz ? '<w:sz w:val="' + sz + '"/><w:szCs w:val="' + sz + '"/>' : '') + (r.v ? '<w:vertAlign w:val="' + r.v + '"/>' : '');
    var q = String(r.t).split('\t').map(function (x) { return x ? '<w:t xml:space="preserve">' + X(x) + '</w:t>' : ''; }).join('<w:tab/>');
    return '<w:r>' + (pr ? '<w:rPr>' + pr + '</w:rPr>' : '') + q + '</w:r>';
  }
  function wP(runs, pr, sz) { return '<w:p>' + (pr ? '<w:pPr>' + pr + '</w:pPr>' : '') + runs.map(function (r) { return wRun(r, sz); }).join('') + '</w:p>'; }
  function wJadval(b) {
    var jami = b.keng.reduce(function (s, x) { return s + x; }, 0) || 1, tw = 9355;
    var k = b.keng.map(function (x) { return Math.max(300, Math.round(x / jami * tw)); });
    var chegara = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (s) { return '<w:' + s + ' w:val="single" w:sz="4" w:space="0" w:color="000000"/>'; }).join('');
    return '<w:tbl><w:tblPr><w:tblW w:w="' + tw + '" w:type="dxa"/><w:tblBorders>' + chegara + '</w:tblBorders></w:tblPr><w:tblGrid>' + k.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>' +
      b.qator.map(function (q) {
        var j = 0;
        return '<w:tr>' + q.map(function (c) {
          var span = c.span || 1, w = 0; for (var i = j; i < j + span && i < k.length; i++) w += k[i]; j += span;
          return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + (span > 1 ? '<w:gridSpan w:val="' + span + '"/>' : '') + (c.v === 'bosh' ? '<w:vMerge w:val="restart"/>' : c.v === 'davom' ? '<w:vMerge/>' : '') + '</w:tcPr>' + wP(c.v === 'davom' ? [] : c.p, '') + '</w:tc>';
        }).join('') + '</w:tr>';
      }).join('') + '</w:tbl>';
  }
  function wRasm(b, n) {
    var cx = Math.round(b.w * 12700), cy = Math.round(b.h * 12700);
    return '<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + n + '" name="Rasm ' + n + '"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="' + n + '" name="rasm' + n + '.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdR' + n + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
  }
  function pdfdanWord(r) {
    var tana = '', rasm = [], betlar = {}, i;
    r.bloklar.forEach(function (b) { (betlar[b.bet] = betlar[b.bet] || []).push(b); });
    /* birinchi bet titulga o‘xshasa, keyingi betni ajratamiz */
    var b1 = (betlar[1] || []).filter(function (b) { return b.tur === 'p'; });
    var titulli = b1.length > 1 && b1.reduce(function (s, b) { return s + b.t.length; }, 0) < 900 && b1.filter(function (b) { return b.markaz || b.ongda; }).length >= b1.length * 0.4 && betlar[2];
    var avvalgi = 0, oldingiY = 0;
    r.bloklar.forEach(function (b) {
      var yangiBet = titulli && b.bet === 2 && avvalgi === 1; avvalgi = b.bet;
      var br = yangiBet ? '<w:pageBreakBefore/>' : '';
      if (b.tur === 'jadval') { if (br) tana += '<w:p><w:pPr>' + br + '</w:pPr></w:p>'; tana += wJadval(b) + '<w:p/>'; return; }
      if (b.tur === 'rasm') { rasm.push(b); tana += wRasm(b, rasm.length); return; }
      var st = '', t = b.t;
      var bosh = boshSarlavha(t);
      var jc = b.markaz ? 'center' : b.ongda ? 'right' : '';
      if (titulli && b.bet === 1) {
        /* titul varag‘i: joylashuvi va harf o‘lchami aslidagidek */
        var oldin = oldingiY ? Math.max(0, oldingiY - b.y - b.s * 1.25) : Math.max(0, 780 - b.y); oldingiY = b.y - (b.qatorlar - 1) * b.s * 1.25;
        tana += wP(b.runs, br + '<w:spacing w:before="' + Math.min(5000, Math.round(oldin * 20)) + '" w:after="0"/><w:ind w:firstLine="0"/><w:jc w:val="' + (jc || 'left') + '"/>', Math.round(b.s * 2));
        return;
      }
      if (!bosh && !kichikSarlavha(t) && !b.markaz && !(b.bet === 1 && !oldingiY) && b.b && t.length < 100 && !/[.;,:]$/.test(t) && !IZOHLAR.test(t) && b.qatorlar <= 2) st = '<w:pStyle w:val="Heading2"/>';
      oldingiY = b.y;
      tana += wP(b.runs, st + br + (jc ? '<w:jc w:val="' + jc + '"/>' : ''));
    });
    if (r.izohlar.length) tana += wP([{ t: 'Izohlar', b: true }], '') + r.izohlar.map(function (x) { return wP(x, ''); }).join('');
    var NS = 'xmlns:w="' + W + '" xmlns:r="' + R + '" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"';
    var CT = 'application/vnd.openxmlformats-officedocument.wordprocessingml.';
    var f = [
      { nom: '[Content_Types].xml', data: XH + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="' + CT + 'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="' + CT + 'styles+xml"/></Types>' },
      { nom: '_rels/.rels', data: XH + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + R + '/officeDocument" Target="word/document.xml"/></Relationships>' },
      { nom: 'word/_rels/document.xml.rels', data: XH + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + R + '/styles" Target="styles.xml"/>' + rasm.map(function (x, i) { return '<Relationship Id="rIdR' + (i + 1) + '" Type="' + R + '/image" Target="media/rasm' + (i + 1) + '.png"/>'; }).join('') + '</Relationships>' },
      { nom: 'word/styles.xml', data: XH + '<w:styles xmlns:w="' + W + '"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:sz w:val="28"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/></w:style></w:styles>' },
      { nom: 'word/document.xml', data: XH + '<w:document ' + NS + '><w:body>' + tana + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>' }
    ];
    for (i = 0; i < rasm.length; i++) f.push({ nom: 'word/media/rasm' + (i + 1) + '.png', data: rasm[i].data });
    var q = zipYoz(f), uz = q.reduce(function (s, x) { return s + x.length; }, 0), a = new Uint8Array(uz), j = 0;
    q.forEach(function (x) { a.set(x, j); j += x.length; });
    return a;
  }

  /* ---------- PDF.js ni yuklash ---------- */
  var pdfVada = null;
  function pdfYukla() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfVada) return pdfVada;
    pdfVada = new Promise(function (ok, yoq) {
      var s = document.createElement('script'); s.type = 'module'; s.src = 'kutubxona/pdfjs/pdf.min.js';
      s.onload = function () { if (window.pdfjsLib) { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'kutubxona/pdfjs/pdf.worker.min.js'; ok(window.pdfjsLib); } else { pdfVada = null; yoq(new Error('pdfjs')); } };
      s.onerror = function () { pdfVada = null; s.remove(); yoq(new Error('pdfjs')); };
      document.head.appendChild(s);
    });
    return pdfVada;
  }

  /* ---------- Fayl turini aniqlash va butun yo‘l ---------- */
  function formatla(buf, o, jarayon) {
    if ((o.tuzat || o.alifbo) && window.IMLO && !o.lugatTayyor) return IMLO.yukla().catch(function () { var e = new Error('lugat'); e.kod = 'lugat'; throw e; }).then(function () { o.lugatTayyor = true; return formatla(buf, o, jarayon); });
    var h = new Uint8Array(buf, 0, Math.min(8, buf.byteLength));
    function xato(k) { var e = new Error(k); e.kod = k; return e; }
    if (h[0] === 0xd0 && h[1] === 0xcf) return Promise.reject(xato('eski'));
    if (h[0] === 0x50 && h[1] === 0x4b) return formatDocx(buf, o).then(function (r) { r.pdf = false; return r; }, function (e) { throw e.kod ? e : xato(e.message === 'parol' ? 'eski' : e.message === 'docx emas' ? 'emas' : e.message === 'siqish' ? 'brauzer' : 'buzuq'); });
    if (h[0] === 0x25 && h[1] === 0x50 && h[2] === 0x44 && h[3] === 0x46) {
      return pdfYukla().catch(function () { throw xato('kutubxona'); }).then(function (lib) {
        return PDFDAN.oqi(lib, new Uint8Array(buf.slice(0)), { jarayon: jarayon, canvas: o.canvas, disableFontFace: o.disableFontFace });
      }).then(function (p) {
        var d = pdfdanWord(p);
        return formatDocx(d.buffer, o).then(function (r) { r.pdf = true; r.pdfHisobot = p.hisobot; return r; });
      }).catch(function (e) { if (e.kod) throw e; throw xato(e.skaner ? 'skaner' : e.name === 'PasswordException' ? 'parolPdf' : 'buzuq'); });
    }
    return Promise.reject(xato('emas'));
  }
  var XATOLAR = {
    eski: 'Eski .doc yoki parol bilan himoyalangan fayl. Word’da «.docx» qilib parolsiz saqlang.',
    emas: 'Bu Word yoki PDF fayl emas.', buzuq: 'Faylni o‘qib bo‘lmadi. Fayl buzilgan bo‘lishi mumkin. Word’da qayta saqlab ko‘ring.',
    parolPdf: 'Bu PDF parol bilan himoyalangan.', skaner: 'Bu PDF skaner qilingan rasm: ichida matn yo‘q. Matnli PDF yoki Word faylni yuklang.',
    kutubxona: 'PDF o‘qiydigan qism yuklanmadi. Internetni tekshiring yoki Word faylni yuklang.', lugat: 'Imlo lug‘ati yuklanmadi. Internetni tekshirib qayta bosing yoki belgilarni olib tashlang.', brauzer: 'Qurilmangiz bu faylni ochib bera olmadi. Brauzerni yangilang.'
  };

  /* ---------- Sahifa ---------- */
  function I() { return window.PLATFORMA_ICH; }
  var tanlov = { tur: 'mustaqil', m: {} };
  var MAYDON = [['vazirlik', 'Yuqori qator (vazirlik yoki tashkilot)'], ['otm', 'O‘quv yurti'], ['fakultet', 'Fakultet yoki kafedra'], ['fan', 'Fan'], ['mavzu', 'Mavzu'], ['ism', 'Talabaning F.I.Sh.'], ['guruh', 'Kurs va guruh'], ['rahbar', 'Ilmiy rahbar yoki o‘qituvchi'], ['shahar', 'Shahar'], ['yil', 'Yil']];
  function sahifa() {
    var X_ = I(), ochiq = window.MAQOLA && MAQOLA.obuna();
    var yol = X_.yolak([[T('Bosh sahifa'), '#/'], [T('Ilmiy ish bo‘limi'), '#/ilmiy'], [T('Tayyor ishni qolipga solish')]]);
    var bosh = '<header class="mavzu-bosh"><h1>' + T('Tayyor ishni qolipga solish') + '</h1><p>' + T('Word yoki PDF yuklang, tayyor Word, PDF va taqdimot oling. O‘zingiz belgilamasangiz, matningiz o‘zgarmaydi.') + '</p></header>';
    if (!tanlov.m.ism && X_.S && X_.S.ism) tanlov.m.ism = X_.S.ism;
    if (!tanlov.m.yil) tanlov.m.yil = String(new Date().getFullYear());
    var s = TURLAR[tanlov.tur].soz;
    function sel(id, nom, l, v) { return '<label class="mq-kichik"><span>' + T(nom) + '</span><select id="' + id + '">' + l.map(function (x) { return '<option value="' + x[0] + '"' + (String(v) === String(x[0]) ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label>'; }
    function qadam(n, nom, ich, id) { return '<section class="fl-qadam"' + (id ? ' id="' + id + '"' : '') + '><h2><span aria-hidden="true">' + n + '</span>' + T(nom) + '</h2>' + ich + '</section>'; }
    X_.sahifa(yol + bosh +
      qadam(1, 'Faylni yuklang',
        '<label class="fl-fayl"><span class="fl-fayl-belgi" aria-hidden="true">⬆</span><strong id="flNom">' + T('Word yoki PDF faylni tanlang') + '</strong><small>' + T('Word fayl eng aniq chiqadi.') + ' 🔒 ' + T('Fayl qurilmangizdan chiqmaydi.') + '</small><input type="file" id="flFayl" accept=".docx,.pdf,.doc,application/pdf,' + DOCX + '"></label>') +
      qadam(2, 'Turini tanlang',
        '<div class="fl-turlar" id="flTur" role="radiogroup">' + Object.keys(TURLAR).map(function (k) { return '<label class="fl-tur"><input type="radio" name="flTur" value="' + k + '"' + (tanlov.tur === k ? ' checked' : '') + '><span>' + T(TURLAR[k].nom) + '</span></label>'; }).join('') + '</div>' +
        '<details class="mq-sozlama" id="flMalumot"><summary>📝 ' + T('Titul varag‘i ma’lumotlari (ixtiyoriy)') + '</summary>' +
        '<label class="mq-belgila"><input type="checkbox" id="flTitul" checked> ' + T('Titul varag‘i yoki sarlavha qo‘shilsin') + '</label>' +
        '<label class="mq-belgila"><input type="checkbox" id="flAlm"> ' + T('Faylimdagi titul varag‘i o‘rniga yangisi qo‘yilsin') + '</label>' +
        '<div class="il-forma">' + MAYDON.map(function (f) { return '<label class="mq-kichik"><span>' + T(f[1]) + '</span><input type="text" data-fm="' + f[0] + '" value="' + X_.esc(tanlov.m[f[0]] || '') + '" autocomplete="off"></label>'; }).join('') + '</div></details>' +
        '<details class="mq-sozlama"><summary>⚙ ' + T('Shrift va hoshiya') + '</summary>' + sel('flShrift', 'Shrift o‘lchami', [[14, '14'], [12, '12']], s.shrift) + sel('flOraliq', 'Qator oralig‘i', [[1.5, '1,5'], [1.15, '1,15'], [1, '1']], s.oraliq) +
        sel('flHoshiya', 'Hoshiya', [['standart', T('Chap 3 sm, o‘ng 1,5 sm, tepa-past 2 sm')], ['tor', T('Chap 3 sm, o‘ng 1 sm, tepa-past 2 sm')], ['teng', T('Har tomondan 2 sm')]], s.hoshiya) +
        '<label class="mq-belgila"><input type="checkbox" id="flRaqam" checked> ' + T('Sahifa raqami') + '</label></details>') +
      '<div class="fl-qoshimcha"><label class="mq-belgila"><input type="checkbox" id="flXato"> ✓ ' + T('Aniq xatolarni ham tuzatish') + '</label>' +
      '<label class="mq-belgila"><input type="checkbox" id="flAlifbo"> Ş ' + T('Yangi alifboga o‘girish (Ö, Ğ, Ş, Ç)') + '</label></div>' +
      (ochiq ? '' : '<p class="mq-izoh">' + T('Ko‘rish bepul, yuklab olish obunada.') + '</p>') +
      qadam(3, ochiq ? 'Yuklab oling' : 'Ko‘ring va yuklab oling',
        '<button type="button" class="tugma katta fl-katta" id="flBoshla">✨ ' + T('Tayyorlash') + '</button><div id="flNatija" aria-live="polite"></div>', 'flUch'), T('Tayyor ishni qolipga solish'));
    var el = function (i) { return document.getElementById(i); }, joy = el('flNatija'), band = false;
    function turOl() { var r = document.querySelector('input[name=flTur]:checked'); return r ? r.value : tanlov.tur; }
    function turOzgardi() { tanlov.tur = turOl(); el('flMalumot').hidden = tanlov.tur === 'korinish'; joy.innerHTML = ''; el('flBoshla').hidden = false; }
    el('flTur').addEventListener('change', turOzgardi);
    turOzgardi();
    Array.prototype.forEach.call(document.querySelectorAll('[data-fm]'), function (i) { i.addEventListener('input', function () { tanlov.m[i.getAttribute('data-fm')] = i.value; }); });
    el('flFayl').addEventListener('change', function () { var f = this.files && this.files[0]; el('flNom').textContent = f ? '✓ ' + f.name : T('Word yoki PDF faylni tanlang'); this.parentNode.classList.toggle('tanlandi', !!f); joy.innerHTML = ''; el('flBoshla').hidden = false; });
    function xabar(t) { joy.innerHTML = '<p class="mq-xabar">' + t + '</p>'; }
    function ishla(qoshimcha) {
      if (band) return;
      var f = el('flFayl').files && el('flFayl').files[0];
      if (!f) return xabar(T('Avval faylni tanlang.'));
      if (f.size > 20000000) return xabar(T('Fayl juda katta (20 MB gacha).'));
      var tv = turOl();
      var o = { tur: tv, majbur: !!(qoshimcha && qoshimcha.majbur), m: tanlov.m, titul: tv !== 'korinish' && el('flTitul').checked, titulAlmashtir: el('flAlm').checked,
        tuzat: el('flXato').checked, alifbo: el('flAlifbo').checked,
        soz: { shrift: +el('flShrift').value, oraliq: +el('flOraliq').value, hoshiya: el('flHoshiya').value, raqam: el('flRaqam').checked } };
      band = true; xabar(T('O‘qilmoqda…'));
      var oq = new FileReader();
      oq.onload = function () {
        formatla(oq.result, o, function (k, n) { xabar(T('PDF sahifasi o‘qilmoqda: {0} / {1}', k, n)); }).then(function (r) {
          band = false; natija(joy, r, f.name, o, qayta); el('flBoshla').hidden = true;
          if (el('flUch').scrollIntoView) el('flUch').scrollIntoView({ block: 'start', behavior: 'smooth' });
        }).catch(function (e) { band = false; xabar(T(XATOLAR[e.kod] || XATOLAR.buzuq)); });
      };
      oq.onerror = function () { band = false; xabar(T(XATOLAR.buzuq)); };
      oq.readAsArrayBuffer(f);
    }
    el('flBoshla').addEventListener('click', function () { ishla(); });
    function qayta(tur, majbur) {
      var rd = document.querySelector('input[name=flTur][value="' + tur + '"]'); if (!rd) return;
      rd.checked = true; turOzgardi(); ishla({ majbur: majbur });
    }
  }
  function natija(joy, r, asl, o, qayta) {
    var X_ = I(), h = r.hisobot, ogoh = [];
    if (r.pdf) {
      var p = r.pdfHisobot; ogoh.push(T('PDF’dan olindi: albatta asl fayl bilan solishtiring, ayniqsa jadval va rasmlarni.'));
      if (p.chiziqsiz) ogoh.push(T('{0} ta jadval chiziqsiz ekan: ustunlarini tekshiring.', p.chiziqsiz));
      if (p.ustun) ogoh.push(T('Ikki ustunli sahifalar bitta ustunga yig‘ildi: tartibini tekshiring.'));
      ogoh.push(T('Formulalar PDF’dan to‘liq o‘qilmasligi mumkin.'));
      p.ogoh.forEach(function (x) { if (x.k === 'bet') ogoh.push(T('Faqat birinchi {0} sahifa olindi.', x.n)); });
    }
    if (h.titulBor && !h.titulQoshildi) ogoh.push(T('Faylingizdagi titul saqlandi.'));
    if (h.kolontitul === 'saqlandi') ogoh.push(T('Faylingizdagi pastki kolontitul saqlandi.'));
    if (h.sarlavhaBor) ogoh.push(T('Faylingizdagi sarlavha saqlandi.'));
    if (h.mundarija) ogoh.push(T('Mundarijadagi sahifa raqamlari uchun Word’da mundarijani o‘ng tugma bilan yangilang.'));
    var nom = asl.replace(/\.(docx|pdf|doc)$/i, '').replace(/[^0-9A-Za-z\u00C0-\u024F\u0400-\u04FF‘’-]+/g, '_').slice(0, 60) + '_qolipda';
    ogoh.push(T('Formulalar, maxsus belgilar va murakkab joylashuv PDF va taqdimotda soddalashishi mumkin.'));
    ogoh.push(T('Taqdimot matningizdagi gaplardan tuziladi: ochib, qisqartirib chiqing.'));
    var tuzatXabar = (o.tuzat ? T('Tuzatilgan xatolar: {0}.', h.tuzatildi || 0) + ' ' : '') + (o.alifbo ? T('Yangi alifboga o‘girilgan so‘zlar: {0}.', h.ogirildi || 0) + ' ' : '');
    /* ishonch bo‘lmagan joy ko‘rinib tursin */
    var pd = r.pdfHisobot, shubha = pd && (pd.chiziqsiz || pd.ustun) ? '<div class="fl-turxabar"><p>⚠ ' + T(pd.chiziqsiz ? 'PDF’da chiziqsiz jadval bor edi: jadvalni asl fayl bilan solishtiring.' : 'PDF’da ikki ustun bor edi: matn tartibini asl fayl bilan solishtiring.') + '</p></div>' : '';
    var qisqa = o.yozilgan ? T('Ochib o‘qib chiqing va o‘z fikringiz bilan to‘ldiring.') : T('Asl faylingiz bilan solishtiring.');
    var turXabar = h.oddiyga ? '<div class="fl-turxabar"><p>' + T('Faylingizda «{0}» bo‘limlari topilmadi, shuning uchun oddiy hujjat qilib bezadik. Bo‘sh joy qo‘shilmadi.', T(TURLAR[h.oddiyga].nom)) + '</p><button type="button" class="tugma ikkinchi" data-qayta="' + h.oddiyga + '" data-majbur="1">' + T('Baribir «{0}» qolipiga solish', T(TURLAR[h.oddiyga].nom)) + '</button></div>'
      : h.yoq.length && !o.yozilgan ? '<div class="fl-turxabar"><p>' + T('Siz «{0}» turini tanladingiz. Faylingizda {1} ta bo‘lim yo‘q, ularga bo‘sh joy qo‘yildi: o‘zingiz yozasiz.', T(TURLAR[o.tur].nom), h.yoq.length) + '</p><button type="button" class="tugma ikkinchi" data-qayta="korinish">' + T('Bo‘sh joylarsiz, oddiy hujjat qilish') + '</button></div>' : '';
    var ochiq = window.MAQOLA && MAQOLA.obuna(), A = MAQOLA.api, yb = A.faylUlashTurlari();
    function tugma(id, sinf, belgi, nom) {
      return ochiq ? '<button type="button" class="tugma katta ' + sinf + '" id="' + id + '">' + belgi + ' ' + T(nom) + '</button>'
        : '<a class="tugma katta fl-qulf ' + sinf + '" href="#flObuna" data-obuna>🔒 ' + T(nom) + '</a>';
    }
    var yuborishlar = ochiq ? [yb.docx && ['flYWord', 'Word faylni Telegramga yuborish'], yb.pdf && ['flYPdf', 'PDF faylni Telegramga yuborish'], yb.pptx && ['flYTaq', 'Taqdimotni Telegramga yuborish']].filter(Boolean) : [];
    joy.innerHTML = '<div class="fl-natija"><p class="fl-tayyor">✓ ' + T('Tayyor!') + '</p>' + shubha + turXabar + '<div class="fl-tugmalar">' +
      tugma('flYukla', 'fl-word', '⬇', 'Word') + tugma('flPdf', 'fl-pdf', '⬇', 'PDF') + tugma('flTaqdimot', 'fl-taq', '📊', 'Taqdimot (PowerPoint)') + '</div>' +
      (yuborishlar.length ? '<div class="fl-yubor">' + yuborishlar.map(function (x) { return A.yuborTugma(x[0], x[1]); }).join('') + '</div>' + (!yb.docx ? '<p class="mq-izoh">' + T(A.ANDROID_IZOH) + '</p>' : '') : '') +
      (ochiq ? '' : '<div class="fl-yubor"><a class="tugma ikkinchi mq-yubor fl-qulf" href="#flObuna" data-obuna>🔒 ' + T('Fayllarni Telegramga yuborish') + '</a></div>') +
      '<p class="mq-xabar" id="mqXabar" role="status"></p>' +
      (tuzatXabar ? '<p class="fl-tuzatildi">✓ ' + X_.esc(tuzatXabar) + T('Ko‘rinishda tekshirib chiqing.') + '</p>' : '') +
      '<details class="fl-batafsil"><summary><span>⚠ ' + X_.esc(qisqa) + '</span><b>' + T('Batafsil') + '</b></summary>' +
      '<p>' + T('Matn: {0} ta xatboshi. Jadvallar: {1}. Rasmlar: {2}.', h.xatboshi, h.jadval, h.rasm) + '</p>' +
      (h.yoq.length ? '<p><b>' + T('Faylda yo‘q bo‘limlar (bo‘sh joy qo‘yildi, o‘zingiz yozing)') + ':</b></p><ul class="tl-royxat">' + h.yoq.map(function (x) { return '<li>' + X_.esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      (h.sarlavhalar.length ? '<p><b>' + T('Topilgan sarlavhalar') + ' (' + h.sarlavhalar.length + '):</b></p><ul class="tl-royxat">' + h.sarlavhalar.map(function (x) { return '<li' + (x.d === 2 ? ' class="il-ich"' : '') + '>' + X_.esc(x.t) + '</li>'; }).join('') + '</ul>' : '<p>' + T('Sarlavha topilmadi: bo‘lim nomlarini Word’da sarlavha qilib belgilang yoki KIRISH, XULOSA kabi alohida qatorga yozing.') + '</p>') +
      ogoh.map(function (x) { return '<p>' + X_.esc(x) + '</p>'; }).join('') + '</details>' +
      '<h3 class="fl-kor-bosh">👁 ' + T('Ko‘rinishi') + '</h3>' +
      '<button type="button" class="tugma katta fl-katta" id="flTahrir">✎ ' + T('Matnni tahrirlash') + '</button>' +
      '<div id="flTahrirQuti" hidden></div><div class="fl-th-past" id="flThPast" hidden><button type="button" class="tugma" id="flThSaqla">✓ ' + T('Saqlash') + '</button><button type="button" class="tugma ikkinchi" id="flThBekor">' + T('Bekor qilish') + '</button></div><div id="flKor"' + (ochiq ? '' : ' class="fl-yopiq"') + '><p class="mq-xabar">' + T('Ko‘rinish chizilmoqda…') + '</p></div>' +
      (ochiq ? '' : '<div id="flObuna"><p class="mq-izoh">' + T('Ko‘rish bepul, yuklab olish obunada.') + '</p>' + (window.QULF ? QULF.blok() : '') + '</div>') + '</div>';
    Array.prototype.forEach.call(joy.querySelectorAll('[data-qayta]'), function (b) {
      b.addEventListener('click', function () { if (qayta) qayta(b.getAttribute('data-qayta'), !!b.getAttribute('data-majbur')); });
    });
    var xabar = document.getElementById('mqXabar'), band = false;
    function yukla(blob, f, matn) { xabar.textContent = matn || T('Fayl tayyor: {0}', f); MAQOLA.api.faylYukla(blob, f); }
    function baytlar() { var uz = r.qismlar.reduce(function (a, x) { return a + x.length; }, 0), u = new Uint8Array(uz), j = 0; r.qismlar.forEach(function (x) { u.set(x, j); j += x.length; }); return u; }
    function yasash(kutish, ish) {
      if (band) return; saqla(); band = true; xabar.textContent = kutish;
      /* xabar ekranga chiqib olsin */
      setTimeout(function () { ish(baytlar()).then(function () { band = false; }, function (e) { band = false; if (window.console) console.error(e); xabar.textContent = T('Yuklab bo‘lmadi. Internetni tekshirib, qayta bosing.'); }); }, 30);
    }
    var kor = document.getElementById('flKor');
    function chizish() { setTimeout(function () { if (!kor.isConnected) return; CHIQARISH.korinish(baytlar(), kor).catch(function (e) { if (window.console) console.error(e); kor.textContent = T('Ko‘rinishni chizib bo‘lmadi.'); }); }, 30); }
    chizish();
    /* tahrirlash: saqlangach Word, PDF va taqdimot shu matndan yasaladi */
    var tq = document.getElementById('flTahrirQuti'), past = document.getElementById('flThPast'), th = document.getElementById('flTahrir'), yig = null, hujjat = null;
    function yopTahrir() { yig = null; hujjat = null; tq.hidden = past.hidden = true; tq.innerHTML = ''; th.hidden = false; kor.hidden = false; }
    function saqla() {
      if (!yig) return;
      var n = yig(o);
      if (n) { r.qismlar = hujjatYoz(hujjat); kor.innerHTML = '<p class="mq-xabar">' + T('Ko‘rinish chizilmoqda…') + '</p>'; }
      yopTahrir();
      xabar.textContent = n ? '✓ ' + T('Saqlandi. Word, PDF va taqdimot yangi matndan tayyorlanadi.') : '';
      if (n) chizish();
    }
    th.addEventListener('click', function () {
      th.disabled = true;
      hujjatOl(baytlar()).then(function (h) {
        th.disabled = false; if (!tq.isConnected) return;
        hujjat = h; yig = tahrirOch(h, tq, ochiq);
        th.hidden = true; kor.hidden = true; tq.hidden = past.hidden = false;
        Array.prototype.forEach.call(tq.querySelectorAll('textarea'), function (t) { if (t.scrollHeight) t.style.height = (t.scrollHeight + 2) + 'px'; });
      }, function (e) { th.disabled = false; if (window.console) console.error(e); xabar.textContent = T('Tahrirlab bo‘lmadi.'); });
    });
    document.getElementById('flThSaqla').addEventListener('click', function () { saqla(); if (kor.scrollIntoView) kor.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    document.getElementById('flThBekor').addEventListener('click', yopTahrir);
    if (!ochiq) {
      Array.prototype.forEach.call(joy.querySelectorAll('[data-obuna]'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var o2 = document.getElementById('flObuna'); if (o2.scrollIntoView) o2.scrollIntoView({ block: 'start', behavior: 'smooth' }); }); });
      return;
    }
    function yubor_(id, tayyorla) { var b = document.getElementById(id); if (b) A.yuborUla(b, tayyorla, xabar); }
    yubor_('flYWord', function () { saqla(); return new File([baytlar()], nom + '.docx', { type: DOCX }); });
    yubor_('flYPdf', function () { saqla(); return CHIQARISH.pdf(baytlar()).then(function (p) { return new File([p.blob], nom + '.pdf', { type: A.PDF }); }); });
    yubor_('flYTaq', function () { saqla(); return CHIQARISH.pptx(baytlar(), { m: o.m, nom: asl }).then(function (p) { return new File(p.qismlar, nom + '.pptx', { type: A.PPTX }); }); });
    document.getElementById('flYukla').addEventListener('click', function () { saqla(); yukla(new Blob(r.qismlar, { type: DOCX }), nom + '.docx'); });
    document.getElementById('flPdf').addEventListener('click', function () {
      yasash(T('PDF tayyorlanmoqda…'), function (u) { return CHIQARISH.pdf(u).then(function (p) { yukla(p.blob, nom + '.pdf'); }); });
    });
    document.getElementById('flTaqdimot').addEventListener('click', function () {
      yasash(T('Taqdimot tayyorlanmoqda…'), function (u) { return CHIQARISH.pptx(u, { m: o.m, nom: asl }).then(function (p) { yukla(new Blob(p.qismlar, { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' }), nom + '.pptx', T('Taqdimot tayyor ({0} ta slayd): {1}', p.slaydlar, nom + '.pptx')); }); });
    });
  }

  TIL.qosh({
    'Matnni tahrirlash': ['Редактировать текст', 'Edit the text'],
    'Matn ustiga bosib o‘zgartiring. Qo‘shish va o‘chirish tugmalari har bo‘lak ostida. Oxirida «Saqlash»ni bosing.': ['Нажмите на текст, чтобы изменить. Кнопки добавления и удаления под каждым блоком. В конце нажмите «Сохранить».', 'Tap the text to change it. Add and delete buttons are under each block. Press “Save” at the end.'],
    'Matn': ['Текст', 'Text'], 'Sarlavha': ['Заголовок', 'Heading'], 'Jadval': ['Таблица', 'Table'], 'O‘chirish': ['Удалить', 'Delete'], 'Qaytarish': ['Вернуть', 'Undo'],
    'Rasm (joyida qoladi)': ['Картинка (остаётся на месте)', 'Picture (stays in place)'],
    'Mundarija (Word’da o‘zi yangilanadi)': ['Оглавление (обновляется в Word)', 'Contents (updates in Word)'],
    'Maxsus bo‘lak (o‘zgarmaydi)': ['Особый блок (не меняется)', 'Special block (unchanged)'],
    'Yangi sarlavha': ['Новый заголовок', 'New heading'], 'Yangi matn': ['Новый текст', 'New text'], 'Shu yerga yozing…': ['Пишите здесь…', 'Write here…'],
    'Saqlash': ['Сохранить', 'Save'], 'Bekor qilish': ['Отмена', 'Cancel'],
    'Saqlandi. Word, PDF va taqdimot yangi matndan tayyorlanadi.': ['Сохранено. Word, PDF и презентация будут из нового текста.', 'Saved. Word, PDF and slides will use the new text.'],
    'Tahrirlab bo‘lmadi.': ['Не удалось открыть редактор.', 'Could not open the editor.'],
    'Oddiy hujjat (faqat bezash)': ['Обычный документ (только оформление)', 'Plain document (formatting only)'],
    'Faylingizda «{0}» bo‘limlari topilmadi, shuning uchun oddiy hujjat qilib bezadik. Bo‘sh joy qo‘shilmadi.': ['В файле нет разделов «{0}», поэтому оформили его как обычный документ. Пустые разделы не добавлены.', 'No “{0}” sections were found, so it was formatted as a plain document. No empty sections were added.'],
    'Baribir «{0}» qolipiga solish': ['Всё равно оформить как «{0}»', 'Use the “{0}” template anyway'],
    'Siz «{0}» turini tanladingiz. Faylingizda {1} ta bo‘lim yo‘q, ularga bo‘sh joy qo‘yildi: o‘zingiz yozasiz.': ['Вы выбрали «{0}». В файле нет разделов: {1}. Для них оставлено место, напишите сами.', 'You chose “{0}”. {1} sections are missing from your file; space was left for you to write them.'],
    'Bo‘sh joylarsiz, oddiy hujjat qilish': ['Без пустых разделов, как обычный документ', 'Plain document without empty sections'],
    'Aniq xatolarni ham tuzatish': ['Заодно исправить очевидные ошибки', 'Also fix clear mistakes'],
    'Yangi alifboga o‘girish (Ö, Ğ, Ş, Ç)': ['Перевести в новый алфавит (Ö, Ğ, Ş, Ç)', 'Convert to the new alphabet (Ö, Ğ, Ş, Ç)'],
    'Word yoki PDF yuklang, tayyor Word, PDF va taqdimot oling. O‘zingiz belgilamasangiz, matningiz o‘zgarmaydi.': ['Загрузите Word или PDF, получите готовые Word, PDF и презентацию. Если не отметить, текст не меняется.', 'Upload Word or PDF and get Word, PDF and slides. Unless you tick the boxes, your text stays as it is.'],
    'Tuzatilgan xatolar: {0}.': ['Исправлено ошибок: {0}.', 'Mistakes fixed: {0}.'],
    'Yangi alifboga o‘girilgan so‘zlar: {0}.': ['Слов переведено в новый алфавит: {0}.', 'Words converted to the new alphabet: {0}.'],
    'Ko‘rinishda tekshirib chiqing.': ['Проверьте в предпросмотре.', 'Check them in the preview.'],
    'Imlo lug‘ati yuklanmadi. Internetni tekshirib qayta bosing yoki belgilarni olib tashlang.': ['Словарь не загрузился. Проверьте интернет или снимите отметки.', 'The dictionary did not load. Check your connection or untick the boxes.']
  });

  window.FORMATLASH = { sahifa: sahifa, formatla: formatla, TURLAR: TURLAR, ich: { natija: natija, hujjatOl: hujjatOl, hujjatYoz: hujjatYoz, tahrirQolla: tahrirQolla, zipOqi: zipOqi, zipYoz: zipYoz, och: och, pdfdanWord: pdfdanWord, formatDocx: formatDocx, boshSarlavha: boshSarlavha } };
})();
