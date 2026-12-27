/* «Bepul vositalar» (#/asboblar): PDF, rasmdan matn, QR kod, test, rezyume.
   Hamma ish qurilmaning o‘zida bajariladi: fayl va matn hech qayerga yuborilmaydi.
   Bu fayl faqat bo‘lim ochilganda yuklanadi; og‘ir kutubxonalar esa faqat kerak bo‘lganda. */
(function () {
'use strict';
function L(uz, ru, en) { var k = window.TIL ? TIL.kod : 'uz'; return k === 'ru' ? ru : k === 'en' ? en : uz; }
function E(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function $(id) { return document.getElementById(id); }
function X() { return window.PLATFORMA_ICH; }
function saqla(k, v) { try { localStorage.setItem('propc-asbob-' + k, JSON.stringify(v)); } catch (e) {} }
function oqi(k) { try { return JSON.parse(localStorage.getItem('propc-asbob-' + k)); } catch (e) { return null; } }

var vada = {};
/* Kutubxona faqat bir marta yuklanadi; yuklanmasa keyingi urinishda qayta so‘raladi */
function skript(src, modul) {
  if (!vada[src]) vada[src] = new Promise(function (ok, yoq) {
    var s = document.createElement('script'); if (modul) s.type = 'module'; s.src = src;
    s.onload = function () { ok(); }; s.onerror = function () { delete vada[src]; s.remove(); yoq(new Error('tarmoq')); };
    document.head.appendChild(s);
  });
  return vada[src];
}
function pdfLib() { return window.PDFLib ? Promise.resolve(window.PDFLib) : skript('kutubxona/pdf-lib/pdf-lib.min.js').then(function () { return window.PDFLib; }); }
function pdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return skript('kutubxona/pdfjs/pdf.min.js', true).then(function () { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'kutubxona/pdfjs/pdf.worker.min.js'; return window.pdfjsLib; });
}

function xabar(matn, tur) { var x = $('asX'); if (x) x.innerHTML = matn ? '<div class="izoh' + (tur ? ' ' + tur : '') + '">' + E(matn) + '</div>' : ''; }
/* Obunadagi vositalar (obunasiz kuniga 1 marta) */
var PULLIK = { hisobot: 1, rezyume: 1, skaner: 1, qolyozma: 1, matn: 1, ovoz: 1 };
function sinov() { return window.MAQOLA && MAQOLA.sinov; }
function mumkin(nom, kalit) {
  var s = sinov(); if (!s || s.mumkin(nom, kalit)) return true;
  var x = $('asX'); if (x) { x.innerHTML = s.tugadi(); if (x.scrollIntoView) x.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  return false;
}
function yozildi(nom, kalit) { var s = sinov(); if (s) s.yoz(nom, kalit); }
function xatoMatn(e) {
  var m = String(e && (e.message || e) || '');
  if (/encrypt|password/i.test(m)) return L('Bu PDF parol bilan himoyalangan. Parolsiz faylni tanlang.', 'Этот PDF защищён паролем. Выберите файл без пароля.', 'This PDF is password protected. Choose a file without a password.');
  if (m === 'tarmoq') return L('Kerakli qism yuklanmadi. Internetni tekshirib, qayta bosing.', 'Не загрузилась нужная часть. Проверьте интернет и нажмите ещё раз.', 'A required part did not load. Check your internet and try again.');
  return L('Bu fayl ochilmadi. U buzilgan yoki boshqa turdagi fayl bo‘lishi mumkin.', 'Файл не открылся. Возможно, он повреждён или другого типа.', 'The file could not be opened. It may be damaged or of another type.');
}
function yukla(b, nom) {
  var a = document.createElement('a'), u = URL.createObjectURL(b);
  a.href = u; a.download = nom; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
  xabar(L('Tayyor: ', 'Готово: ', 'Done: ') + nom + L('. «Yuklab olinganlar» papkasidan topasiz.', '. Файл в папке «Загрузки».', '. Find it in your Downloads folder.'), 'ok');
}
/* Tugma ishlayotgan paytda qayta bosilmaydi */
function band(b, ish) {
  b.disabled = true; xabar(L('Tayyorlanmoqda…', 'Готовим…', 'Working…'));
  return Promise.resolve().then(ish).catch(function (e) { xabar(xatoMatn(e), 'yoq'); }).then(function () { b.disabled = false; });
}
function nomsiz(n) { return String(n || '').replace(/\.[^.]+$/, '').slice(0, 60) || 'fayl'; }
function hajm(n) { return n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }

/* Fayl tanlash tugmasi */
function tanla(id, accept, kop, matn) { return '<label class="as-fayl"><input type="file" id="' + id + '" accept="' + accept + '"' + (kop ? ' multiple' : '') + '><span>📁 ' + E(matn) + '</span></label>'; }
/* Tartiblanadigan ro‘yxat: har qatorda yuqoriga, pastga, o‘chirish */
function royxat(joy, F, qator, ozgardi) {
  function chiz() {
    joy.innerHTML = F.map(function (f, i) {
      return '<li data-i="' + i + '">' + qator(f, i) + '<span class="as-amal"><button type="button" data-a="tepa"' + (i ? '' : ' disabled') + ' aria-label="' + L('Yuqoriga', 'Вверх', 'Up') + '">↑</button><button type="button" data-a="past"' + (i < F.length - 1 ? '' : ' disabled') + ' aria-label="' + L('Pastga', 'Вниз', 'Down') + '">↓</button><button type="button" data-a="och" aria-label="' + L('Olib tashlash', 'Убрать', 'Remove') + '">✕</button></span></li>';
    }).join('');
    if (ozgardi) ozgardi();
  }
  joy.onclick = function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return; var i = +b.closest('li').getAttribute('data-i'), a = b.getAttribute('data-a');
    if (a === 'och') F.splice(i, 1); else { var j = a === 'tepa' ? i - 1 : i + 1, t = F[i]; F[i] = F[j]; F[j] = t; }
    chiz();
  };
  chiz();
}

/* ================= 1. PDF birlashtirish ================= */
async function birlashtirPdf(fayllar) {
  var P = await pdfLib(), yangi = await P.PDFDocument.create();
  for (var i = 0; i < fayllar.length; i++) {
    var d = await P.PDFDocument.load(await fayllar[i].arrayBuffer());
    (await yangi.copyPages(d, d.getPageIndices())).forEach(function (p) { yangi.addPage(p); });
  }
  return yangi.save();
}
function birlashtirish(joy) {
  var F = [];
  joy.innerHTML = tanla('asF', '.pdf,application/pdf', true, L('PDF fayllarni tanlang', 'Выберите PDF-файлы', 'Choose PDF files')) + '<ol class="as-royxat" id="asR"></ol><button type="button" class="tugma katta" id="asB" disabled>' + L('Bitta PDF qilish', 'Объединить в один PDF', 'Merge into one PDF') + '</button>';
  function chiz() { royxat($('asR'), F, function (f, i) { return '<span class="as-nom">' + (i + 1) + '. ' + E(f.name) + ' <small>' + hajm(f.size) + '</small></span>'; }, function () { $('asB').disabled = F.length < 2; }); }
  $('asF').onchange = function () { F.push.apply(F, this.files); this.value = ''; chiz(); xabar(F.length === 1 ? L('Yana kamida bitta PDF qo‘shing.', 'Добавьте ещё хотя бы один PDF.', 'Add at least one more PDF.') : ''); };
  $('asB').onclick = function () { band(this, async function () { yukla(new Blob([await birlashtirPdf(F)], { type: 'application/pdf' }), 'birlashtirilgan.pdf'); }); };
}

/* ================= 2. PDF sahifalari: tanlash, o‘chirish, tartiblash ================= */
async function sahifaPdf(bayt, tartib) {
  var P = await pdfLib(), d = await P.PDFDocument.load(bayt), yangi = await P.PDFDocument.create();
  (await yangi.copyPages(d, tartib)).forEach(function (p) { yangi.addPage(p); });
  return yangi.save();
}
/* "1-3, 5, 8" → [0,1,2,4,7]; noto‘g‘ri yozilgan bo‘lsa null */
function oraliq(matn, jami) {
  var r = [], qism = String(matn).split(/[,;]+/).map(function (q) { return q.trim(); }).filter(Boolean);
  for (var i = 0; i < qism.length; i++) {
    var m = /^(\d+)(?:\s*[-–]\s*(\d+))?$/.exec(qism[i]); if (!m) return null;
    var a = +m[1], b = m[2] ? +m[2] : a; if (a < 1 || b > jami || a > b) return null;
    for (var n = a; n <= b; n++) r.push(n - 1);
  }
  return r.length ? r : null;
}
function sahifalar(joy) {
  var bayt = null, nom = '', S = [], jami = 0, navbat = 0;
  joy.innerHTML = tanla('asF', '.pdf,application/pdf', false, L('PDF faylni tanlang', 'Выберите PDF-файл', 'Choose a PDF file')) +
    '<div id="asIsh" hidden><label class="as-maydon"><span>' + L('Faqat ayrim sahifalar kerakmi? Raqamini yozing:', 'Нужны только некоторые страницы? Напишите номера:', 'Only need some pages? Type their numbers:') + '</span><input id="asO" inputmode="text" placeholder="1-3, 5"></label><p class="as-izoh">' + L('Yoki pastda keraksiz sahifani ✕ bilan olib tashlang, ↑ ↓ bilan joyini almashtiring.', 'Или уберите лишние страницы кнопкой ✕ и меняйте порядок ↑ ↓.', 'Or remove pages with ✕ and reorder them with ↑ ↓.') + '</p><ol class="as-royxat as-sahifa" id="asR"></ol><button type="button" class="tugma katta" id="asB">' + L('Yangi PDF yuklab olish', 'Скачать новый PDF', 'Download the new PDF') + '</button></div>';
  function chiz() { royxat($('asR'), S, function (s) { return (s.rasm ? '<img src="' + s.rasm + '" alt="">' : '<i class="as-kut" data-s="' + s.n + '"></i>') + '<span class="as-nom">' + L('{n}-sahifa', 'Стр. {n}', 'Page {n}').replace('{n}', s.n + 1) + '</span>'; }, function () { $('asB').disabled = !S.length; }); }
  /* Kichik rasmlar ketma-ket chiziladi: katta faylda ham telefon qotmaydi */
  async function rasmlar(b, meniki) {
    var J = await pdfJs(), d = await J.getDocument({ data: b.slice(0) }).promise, hamma = S.slice();
    for (var i = 0; i < hamma.length && i < 150 && meniki === navbat && $('asR'); i++) {
      var p = await d.getPage(hamma[i].n + 1), v = p.getViewport({ scale: 1 }), v2 = p.getViewport({ scale: 110 / v.width }), c = document.createElement('canvas');
      c.width = Math.round(v2.width); c.height = Math.round(v2.height);
      await p.render({ canvasContext: c.getContext('2d'), viewport: v2 }).promise;
      hamma[i].rasm = c.toDataURL('image/jpeg', 0.7);
      var k = $('asR') && $('asR').querySelector('[data-s="' + hamma[i].n + '"]');
      if (k) { var im = new Image(); im.src = hamma[i].rasm; im.alt = ''; k.replaceWith(im); }
    }
  }
  $('asF').onchange = function () {
    var f = this.files[0]; this.value = ''; if (!f) return;
    var meniki = ++navbat; $('asIsh').hidden = true; xabar(L('Ochilmoqda…', 'Открываем…', 'Opening…'));
    (async function () {
      var b = new Uint8Array(await f.arrayBuffer()), P = await pdfLib(), d = await P.PDFDocument.load(b);
      if (meniki !== navbat || !$('asR')) return;
      bayt = b; nom = nomsiz(f.name); jami = d.getPageCount(); S = []; for (var i = 0; i < jami; i++) S.push({ n: i });
      $('asIsh').hidden = false; $('asO').value = ''; chiz(); xabar(L('{n} ta sahifa ochildi.', 'Открыто страниц: {n}.', '{n} pages opened.').replace('{n}', jami), 'ok');
      rasmlar(b, meniki).catch(function () {});
    })().catch(function (e) { xabar(xatoMatn(e), 'yoq'); });
  };
  $('asB').onclick = function () {
    var yozilgan = $('asO').value.trim(), tartib = yozilgan ? oraliq(yozilgan, jami) : S.map(function (s) { return s.n; });
    if (!tartib) return xabar(L('Raqamlarni shunday yozing: 1-3, 5. Faylda {n} ta sahifa bor.', 'Пишите номера так: 1-3, 5. В файле страниц: {n}.', 'Write numbers like 1-3, 5. The file has {n} pages.').replace('{n}', jami), 'yoq');
    band(this, async function () { yukla(new Blob([await sahifaPdf(bayt, tartib)], { type: 'application/pdf' }), nom + '-yangi.pdf'); });
  };
}

/* ================= 3. Rasmlardan PDF ================= */
function rasmOch(f) {
  if (window.createImageBitmap) return createImageBitmap(f, { imageOrientation: 'from-image' }).catch(function () { return rasmOch2(f); });
  return rasmOch2(f);
}
function rasmOch2(f) { return new Promise(function (ok, yoq) { var i = new Image(), u = URL.createObjectURL(f); i.onload = function () { URL.revokeObjectURL(u); ok(i); }; i.onerror = function () { URL.revokeObjectURL(u); yoq(new Error('rasm')); }; i.src = u; }); }
async function jpegQil(f) {
  var im = await rasmOch(f), k = Math.min(1, 2000 / Math.max(im.width, im.height)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
  var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
  var b = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.86); });
  return { bayt: new Uint8Array(await b.arrayBuffer()), w: c.width, h: c.height };
}
/* Har rasm alohida A4 sahifaga, chetidan 1 sm qoldirib (chet = 0 bo‘lsa butun sahifaga); yotiq rasm yotiq sahifaga */
async function rasmPdf(rasmlar, chet) {
  var P = await pdfLib(), d = await P.PDFDocument.create();
  for (var i = 0; i < rasmlar.length; i++) {
    var r = rasmlar[i], j = await d.embedJpg(r.bayt), yotiq = r.w > r.h, W = yotiq ? 841.89 : 595.28, H = yotiq ? 595.28 : 841.89, m = chet === undefined ? 28 : chet;
    var k = Math.min((W - 2 * m) / r.w, (H - 2 * m) / r.h), p = d.addPage([W, H]);
    p.drawImage(j, { x: (W - r.w * k) / 2, y: (H - r.h * k) / 2, width: r.w * k, height: r.h * k });
  }
  return d.save();
}
function rasmpdf(joy) {
  var F = [];
  joy.innerHTML = tanla('asF', 'image/*', true, L('Rasmlarni tanlang yoki suratga oling', 'Выберите фото или сфотографируйте', 'Choose or take photos')) + '<ol class="as-royxat as-sahifa" id="asR"></ol><button type="button" class="tugma katta" id="asB" disabled>' + L('PDF yuklab olish', 'Скачать PDF', 'Download PDF') + '</button>';
  function chiz() { royxat($('asR'), F, function (f, i) { return '<img src="' + f.url + '" alt=""><span class="as-nom">' + (i + 1) + '. ' + E(f.f.name) + '</span>'; }, function () { $('asB').disabled = !F.length; }); }
  $('asF').onchange = function () { Array.prototype.forEach.call(this.files, function (f) { F.push({ f: f, url: URL.createObjectURL(f) }); }); this.value = ''; xabar(''); chiz(); };
  $('asB').onclick = function () {
    band(this, async function () {
      var r = [];
      for (var i = 0; i < F.length; i++) {
        xabar(L('Rasm tayyorlanmoqda: ', 'Готовим фото: ', 'Preparing photo: ') + (i + 1) + '/' + F.length);
        try { r.push(await jpegQil(F[i].f)); } catch (e) { return xabar('«' + F[i].f.name + '» ' + L('ochilmadi. JPG yoki PNG rasm tanlang.', 'не открылось. Выберите JPG или PNG.', 'did not open. Choose a JPG or PNG.'), 'yoq'); }
      }
      yukla(new Blob([await rasmPdf(r)], { type: 'application/pdf' }), 'rasmlar.pdf');
    });
  };
}

/* ================= 4. Rasmdan matn (OCR) ================= */
var ocr = null; /* { til, ishchi } — ikkinchi rasm darhol o‘qiladi */
async function matnOl(rasm, til, jarayon) {
  if (!window.Tesseract) await skript('kutubxona/ocr/tesseract.min.js');
  var asos = new URL('kutubxona/ocr/', location.href).href;
  if (!ocr || ocr.til !== til) {
    if (ocr) { ocr.ishchi.terminate(); ocr = null; }
    /* til fayli yuklanmasa kutubxona javobsiz qolishi mumkin: xato shu yerda ushlanadi */
    var w = await new Promise(function (ok, yoq) {
      window.Tesseract.createWorker(til, 1, { workerPath: asos + 'worker.min.js', corePath: asos.replace(/\/$/, ''), langPath: asos.replace(/\/$/, ''), logger: function (m) { jarayon(m); }, errorHandler: yoq }).then(ok, yoq);
    });
    ocr = { til: til, ishchi: w };
  }
  return (await ocr.ishchi.recognize(rasm)).data.text;
}
function rasmmatn(joy) {
  var fayl = null;
  joy.innerHTML = tanla('asF', 'image/*', false, L('Matnli rasmni tanlang yoki suratga oling', 'Выберите или сфотографируйте страницу с текстом', 'Choose or photograph a page with text')) +
    '<img id="asK" class="as-korinish" alt="" hidden><label class="as-maydon"><span>' + L('Rasmdagi matn qaysi tilda?', 'На каком языке текст?', 'What language is the text?') + '</span><select id="asT"><option value="uzb">O‘zbekcha (lotin)</option><option value="rus">Русский</option><option value="eng">English</option></select></label>' +
    '<button type="button" class="tugma katta" id="asB" disabled>' + L('Matnni o‘qish', 'Распознать текст', 'Read the text') + '</button><p class="as-izoh">' + L('Birinchi marta 7 MB atrofida yuklanadi. Aniq, to‘g‘ri olingan bosma matn yaxshi o‘qiladi; qo‘lyozma yaxshi o‘qilmaydi.', 'В первый раз загрузится около 7 МБ. Хорошо читается чёткий печатный текст; рукописный — плохо.', 'About 7 MB is downloaded the first time. Clear printed text works well; handwriting works poorly.') + '</p>' +
    '<div id="asN" hidden><textarea id="asM" rows="10" class="as-matn" aria-label="' + L('Olingan matn', 'Распознанный текст', 'Recognised text') + '"></textarea><div class="as-qator"><button type="button" class="tugma" id="asC">' + L('Nusxalash', 'Копировать', 'Copy') + '</button><button type="button" class="tugma ikkinchi" id="asS">' + L('Fayl qilib saqlash', 'Сохранить файлом', 'Save as file') + '</button></div></div>';
  $('asF').onchange = function () { fayl = this.files[0] || null; this.value = ''; $('asB').disabled = !fayl; $('asN').hidden = true; xabar(''); if (fayl) { $('asK').src = URL.createObjectURL(fayl); $('asK').hidden = false; } };
  $('asB').onclick = function () {
    var til = $('asT').value, kalit = fayl.name + fayl.size;
    if (!mumkin('matn', kalit)) return;
    band(this, async function () {
      var r;
      try {
        var im = await jpegQil(fayl); /* telefondagi surat to‘g‘ri tomonga buriladi va kichraytiriladi */
        r = await matnOl(new Blob([im.bayt], { type: 'image/jpeg' }), til, function (m) {
          xabar(m.status === 'recognizing text' ? L('O‘qilmoqda: ', 'Читаем: ', 'Reading: ') + Math.round(m.progress * 100) + '%' : L('Tayyorlanmoqda…', 'Готовим…', 'Preparing…'));
        });
      } catch (e) { ocr = null; return xabar(String(e && e.message) === 'rasm' ? xatoMatn(e) : L('O‘qib bo‘lmadi. Internetni tekshirib, qayta bosing.', 'Не получилось. Проверьте интернет и нажмите ещё раз.', 'Could not read it. Check your internet and try again.'), 'yoq'); }
      if (!$('asM')) return;
      $('asM').value = r.trim(); $('asN').hidden = !r.trim();
      if (r.trim()) yozildi('matn', kalit);
      xabar(r.trim() ? L('Tayyor. Matnni tekshirib chiqing: ayrim harflar xato bo‘lishi mumkin.', 'Готово. Проверьте текст: в буквах бывают ошибки.', 'Done. Check the text: some letters may be wrong.') : L('Rasmda matn topilmadi.', 'Текст на фото не найден.', 'No text was found in the picture.'), r.trim() ? 'ok' : 'yoq');
    });
  };
  joy.onclick = function (e) {
    if (e.target.id === 'asC') nusxa($('asM').value);
    if (e.target.id === 'asS') yukla(new Blob(['\ufeff' + $('asM').value], { type: 'text/plain;charset=utf-8' }), 'matn.txt');
  };
}
function nusxa(t) {
  function ok() { xabar(L('Nusxalandi. Endi kerakli joyga qo‘ying.', 'Скопировано. Теперь вставьте куда нужно.', 'Copied. Now paste it where you need.'), 'ok'); }
  function eski() { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); var b = false; try { b = document.execCommand('copy'); } catch (e) {} a.remove(); if (b) ok(); else xabar(L('Nusxalab bo‘lmadi. Matnni barmoq bilan belgilab oling.', 'Не удалось скопировать. Выделите текст вручную.', 'Could not copy. Select the text by hand.'), 'yoq'); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, eski); else eski();
}

/* ================= 5. QR kod ================= */
function qrKutubxona() {
  return (window.qrcode ? Promise.resolve() : skript('js/qrcode.js')).then(function () { window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs['UTF-8']; return window.qrcode; });
}
function qrMatritsa(Q, matn) { var q = Q(0, 'M'); q.addData(matn); q.make(); return q; }
function qr(joy) {
  joy.innerHTML = '<label class="as-maydon"><span>' + L('Havola yoki matnni yozing', 'Введите ссылку или текст', 'Type a link or text') + '</span><textarea id="asM" rows="3" class="as-matn" placeholder="https://propc.uz"></textarea></label><button type="button" class="tugma katta" id="asB">' + L('QR kod yasash', 'Создать QR-код', 'Make a QR code') + '</button><div id="asN" hidden><canvas id="asC" class="as-qr" role="img" aria-label="QR"></canvas><button type="button" class="tugma katta" id="asS">' + L('Rasmni yuklab olish', 'Скачать картинку', 'Download the picture') + '</button></div>';
  $('asM').value = oqi('qr') || '';
  $('asM').oninput = function () { $('asN').hidden = true; };
  $('asB').onclick = function () {
    var t = $('asM').value.trim(); if (!t) return xabar(L('Avval havola yoki matn yozing.', 'Сначала введите ссылку или текст.', 'Type a link or text first.'), 'yoq');
    saqla('qr', t);
    band(this, async function () {
      var Q = await qrKutubxona(), q;
      try { q = qrMatritsa(Q, t); } catch (e) { return xabar(L('Matn juda uzun. Qisqartiring.', 'Слишком длинный текст. Сократите.', 'The text is too long. Shorten it.'), 'yoq'); }
      var n = q.getModuleCount(), k = Math.max(4, Math.floor(960 / (n + 8))), c = $('asC'); c.width = c.height = (n + 8) * k;
      var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000';
      for (var r = 0; r < n; r++) for (var s = 0; s < n; s++) if (q.isDark(r, s)) g.fillRect((s + 4) * k, (r + 4) * k, k, k);
      $('asN').hidden = false; xabar(L('Tayyor. Telefon kamerasini kodga tutib tekshirib ko‘ring.', 'Готово. Проверьте камерой телефона.', 'Done. Check it with your phone camera.'), 'ok');
    });
  };
  $('asS').onclick = function () { $('asC').toBlob(function (b) { yukla(b, 'qr-kod.png'); }, 'image/png'); };
}

/* ================= 6. Test tuzish va yechish ================= */
/* Yozilish: savol qatori, keyin variantlar; to‘g‘risining oldida *; savollar orasi bo‘sh qator */
function testOqi(matn) {
  var S = [], xato = [], blok = String(matn).replace(/\r/g, '').split(/\n\s*\n+/).map(function (b) { return b.split('\n').map(function (q) { return q.trim(); }).filter(Boolean); }).filter(function (b) { return b.length; });
  blok.forEach(function (b, i) {
    var savol = b[0].replace(/^\d+\s*[.)]\s*/, ''), v = [], t = [];
    b.slice(1).forEach(function (q) { var togri = /^[*+]/.test(q); q = q.replace(/^[*+]\s*/, '').replace(/^[A-Ea-e]\s*\)\s*/, ''); if (/^[*+]/.test(q)) { togri = true; q = q.replace(/^[*+]\s*/, ''); } if (q) { if (togri) t.push(v.length); v.push(q); } });
    var n = i + 1;
    if (v.length < 2) xato.push(L('{n}-savolda kamida 2 ta javob bo‘lsin.', 'В вопросе {n} нужно минимум 2 ответа.', 'Question {n} needs at least 2 answers.').replace('{n}', n));
    else if (t.length !== 1) xato.push(L('{n}-savolda bitta to‘g‘ri javob oldiga * qo‘ying.', 'В вопросе {n} отметьте * один правильный ответ.', 'In question {n} put * before exactly one correct answer.').replace('{n}', n));
    else S.push([savol, v, t[0]]);
  });
  return { S: S, xato: xato };
}
function b64(u) { var s = ''; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function b64och(s) { var t = atob(s.replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; }
function oqim(u, T) { return new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
/* Test serversiz ulashiladi: savollar havolaning o‘ziga siqib yoziladi */
async function testKod(test) {
  var u = new TextEncoder().encode(JSON.stringify([test.nom, test.S, test.korsat ? 1 : 0]));
  if (window.CompressionStream) return 'z' + b64(await oqim(u, new CompressionStream('deflate-raw')));
  return 'j' + b64(u);
}
async function testOch(kod) {
  var u = b64och(kod.slice(1));
  if (kod[0] === 'z') u = await oqim(u, new DecompressionStream('deflate-raw'));
  var a = JSON.parse(new TextDecoder().decode(u)), S = a[1];
  if (!Array.isArray(S) || !S.length || S.length > 200 || !S.every(function (q) { return Array.isArray(q) && typeof q[0] === 'string' && Array.isArray(q[1]) && q[1].length > 1 && q[1].every(function (v) { return typeof v === 'string'; }) && q[2] >= 0 && q[2] < q[1].length; })) throw new Error('test');
  return { nom: String(a[0]), S: S, korsat: !!a[2] };
}
var HARF = 'ABCDEFGHIJ';
function xml(t) { return String(t).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
/* Word xatboshisi: o — {b: qalin, j: 'center', sz: o‘lcham (pt)} */
function p(t, o) { o = o || {}; var r = (o.b ? '<w:b/>' : '') + (o.sz ? '<w:sz w:val="' + o.sz * 2 + '"/>' : ''); return '<w:p><w:pPr><w:ind w:firstLine="0"/>' + (o.j ? '<w:jc w:val="' + o.j + '"/>' : '') + '</w:pPr><w:r><w:rPr>' + r + '</w:rPr><w:t xml:space="preserve">' + xml(t) + '</w:t></w:r></w:p>'; }

/* ZIP (siqilmagan): matn ham, rasm baytlari ham */
var CRC = (function () { var t = [], n, c, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function zip(fayllar) {
  var en = new TextEncoder(), qism = [], mark = [], joy = 0;
  fayllar.forEach(function (f) {
    var nom = en.encode(f[0]), ich = typeof f[1] === 'string' ? en.encode(f[1]) : f[1], c32 = 0xffffffff;
    for (var i = 0; i < ich.length; i++) c32 = CRC[(c32 ^ ich[i]) & 255] ^ (c32 >>> 8);
    c32 = (c32 ^ 0xffffffff) >>> 0;
    var l = new DataView(new ArrayBuffer(30)); l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(6, 0x800, true); l.setUint16(12, 0x21, true); l.setUint32(14, c32, true); l.setUint32(18, ich.length, true); l.setUint32(22, ich.length, true); l.setUint16(26, nom.length, true);
    var c = new DataView(new ArrayBuffer(46)); c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x800, true); c.setUint16(14, 0x21, true); c.setUint32(16, c32, true); c.setUint32(20, ich.length, true); c.setUint32(24, ich.length, true); c.setUint16(28, nom.length, true); c.setUint32(42, joy, true);
    qism.push(l, nom, ich); mark.push(c, nom); joy += 30 + nom.length + ich.length;
  });
  var uz = mark.reduce(function (s, x) { return s + x.byteLength; }, 0), o = new DataView(new ArrayBuffer(22));
  o.setUint32(0, 0x06054b50, true); o.setUint16(8, fayllar.length, true); o.setUint16(10, fayllar.length, true); o.setUint32(12, uz, true); o.setUint32(16, joy, true);
  return qism.concat(mark, [o]);
}
function wordFayllar(tana) { return window.MAQOLA.api.docxTuzi(tana, { shrift: 14, oraliq: 1.15, hoshiya: 'teng', raqam: false }, window.TIL ? TIL.kod : 'uz', ''); }
var DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function testWord(test) {
  var t = p(test.nom, { b: 1, j: 'center', sz: 16 }) + p(L('Ism, familiya: ______________________   Sinf: ______', 'Имя, фамилия: ______________________   Класс: ______', 'Name: ______________________   Class: ______')) + p('');
  test.S.forEach(function (q, i) { t += p((i + 1) + '. ' + q[0], { b: 1 }); q[1].forEach(function (v, j) { t += p(HARF[j] + ') ' + v); }); t += p(''); });
  t += '<w:p><w:r><w:br w:type="page"/></w:r></w:p>' + p(L('Javoblar kaliti (o‘qituvchi uchun)', 'Ключ ответов (для учителя)', 'Answer key (for the teacher)'), { b: 1, j: 'center' }) + test.S.map(function (q, i) { return p((i + 1) + ' — ' + HARF[q[2]]); }).join('');
  return zip(wordFayllar(t));
}

function testTuzish(joy) {
  var eski = oqi('test') || {};
  joy.innerHTML = '<label class="as-maydon"><span>' + L('Test nomi', 'Название теста', 'Test title') + '</span><input id="asN" maxlength="120" placeholder="' + L('Informatika, 7-sinf', 'Информатика, 7 класс', 'Computer science, grade 7') + '"></label>' +
    '<label class="as-maydon"><span>' + L('Savollar. To‘g‘ri javob oldiga * qo‘ying, savollar orasida bo‘sh qator qoldiring.', 'Вопросы. Правильный ответ отметьте *, между вопросами оставьте пустую строку.', 'Questions. Put * before the correct answer and leave an empty line between questions.') + '</span><textarea id="asM" rows="12" class="as-matn" placeholder="' + L('Kompyuterning miyasi qaysi?\n*Protsessor\nMonitor\nKlaviatura\n\n1 KB necha bayt?\n1000\n*1024', 'Что является «мозгом» компьютера?\n*Процессор\nМонитор\nКлавиатура\n\nСколько байт в 1 КБ?\n1000\n*1024', 'Which part is the “brain” of a computer?\n*Processor\nMonitor\nKeyboard\n\nHow many bytes are in 1 KB?\n1000\n*1024') + '"></textarea></label>' +
    '<p class="as-izoh" id="asS" role="status"></p><label class="as-belgi"><input type="checkbox" id="asK"> ' + L('Yechgandan keyin to‘g‘ri javoblar ko‘rinsin', 'Показывать правильные ответы после решения', 'Show correct answers after solving') + '</label>' +
    '<button type="button" class="tugma katta" data-a="havola">' + L('O‘quvchilar uchun havola olish', 'Получить ссылку для учеников', 'Get a link for students') + '</button><div class="as-qator"><button type="button" class="tugma ikkinchi" data-a="sinov">' + L('O‘zim yechib ko‘raman', 'Решить самому', 'Try it myself') + '</button><button type="button" class="tugma ikkinchi" data-a="word">' + L('Qog‘oz uchun Word', 'Word для печати', 'Word for printing') + '</button></div><div id="asL"></div>';
  $('asN').value = eski.nom || ''; $('asM').value = eski.matn || ''; $('asK').checked = !!eski.korsat;
  function yoz() {
    saqla('test', { nom: $('asN').value, matn: $('asM').value, korsat: $('asK').checked });
    var r = testOqi($('asM').value); $('asS').textContent = $('asM').value.trim() ? L('Tayyor savollar: ', 'Готовых вопросов: ', 'Ready questions: ') + r.S.length + (r.xato.length ? '. ' + r.xato[0] : '') : ''; $('asL').innerHTML = ''; return r;
  }
  joy.oninput = yoz; yoz();
  joy.onclick = function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a');
    if (a === 'nusxa') return nusxa($('asH').value);
    var r = testOqi($('asM').value);
    if (!r.S.length || r.xato.length) return xabar(r.xato[0] || L('Avval savollarni yozing.', 'Сначала напишите вопросы.', 'Write the questions first.'), 'yoq');
    var test = { nom: $('asN').value.trim() || L('Test', 'Тест', 'Test'), S: r.S, korsat: $('asK').checked };
    band(b, async function () {
      if (a === 'word') return yukla(new Blob(testWord(test), { type: DOCX }), 'test.docx');
      var kod = await testKod(test);
      if (a === 'sinov') { location.hash = '#/asboblar/test/' + kod; return; }
      var h = location.origin + location.pathname + '#/asboblar/test/' + kod;
      $('asL').innerHTML = '<label class="as-maydon"><span>' + L('Shu havolani o‘quvchilarga yuboring', 'Отправьте эту ссылку ученикам', 'Send this link to students') + '</span><textarea id="asH" rows="3" readonly class="as-matn">' + E(h) + '</textarea></label><div class="as-qator"><button type="button" class="tugma" data-a="nusxa">' + L('Nusxalash', 'Копировать', 'Copy') + '</button><a class="tugma ikkinchi" target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(h) + '&text=' + encodeURIComponent(test.nom) + '">Telegram</a></div><p class="as-izoh">' + L('O‘quvchi yechib, natijasini sizga o‘zi yuboradi: saytda natija to‘planmaydi. Javoblar havola ichida, shuning uchun muhim nazorat ishiga mos emas.', 'Ученик сам отправит вам результат: сайт его не собирает. Ответы находятся внутри ссылки, поэтому для важной контрольной это не подходит.', 'Students send you their result themselves; the site does not collect it. The answers are inside the link, so do not use it for an important exam.') + '</p>';
      xabar(h.length > 4000 ? L('Havola juda uzun: Telegram uni bo‘lib yuborishi mumkin. Testni ikkiga bo‘ling.', 'Ссылка слишком длинная: Telegram может разрезать её. Разделите тест на два.', 'The link is very long and Telegram may split it. Split the test in two.') : L('Havola tayyor.', 'Ссылка готова.', 'The link is ready.'), h.length > 4000 ? 'yoq' : 'ok');
    });
  };
}
function testYechish(joy, kod) {
  joy.innerHTML = '<p>' + L('Yuklanmoqda…', 'Загрузка…', 'Loading…') + '</p>';
  testOch(kod).then(function (test) {
    if (!joy.isConnected) return;
    var S = X() && X().S, ism = S && S !== X().BOSH ? S.ism : '';
    /* variantlar har kim uchun aralashtiriladi */
    var tartib = test.S.map(function (q) { var a = q[1].map(function (_, i) { return i; }); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; });
    joy.innerHTML = '<h2 class="as-test-nom">' + E(test.nom) + '</h2><label class="as-maydon"><span>' + L('Ism, familiyangiz va sinfingiz', 'Имя, фамилия и класс', 'Your name and class') + '</span><input id="asI" maxlength="80" value="' + E(ism) + '"></label>' +
      test.S.map(function (q, i) { return '<fieldset class="as-savol" data-q="' + i + '"><legend>' + (i + 1) + '. ' + E(q[0]) + '</legend>' + tartib[i].map(function (j, k) { return '<label data-v="' + j + '"><input type="radio" name="q' + i + '" value="' + j + '"><span><b>' + HARF[k] + ')</b> ' + E(q[1][j]) + '</span></label>'; }).join('') + '</fieldset>'; }).join('') +
      '<button type="button" class="tugma katta" id="asB">' + L('Javoblarni tekshirish', 'Проверить ответы', 'Check answers') + '</button><div id="asL"></div>';
    var bosildi = false;
    $('asB').onclick = function () {
      var kim = $('asI').value.trim(); if (!kim) { $('asI').focus(); return xabar(L('Avval ismingizni yozing.', 'Сначала напишите имя.', 'Type your name first.'), 'yoq'); }
      var javob = test.S.map(function (q, i) { var x = joy.querySelector('input[name="q' + i + '"]:checked'); return x ? +x.value : -1; });
      if (javob.indexOf(-1) >= 0 && !bosildi) { bosildi = true; return xabar(L('{n}-savol belgilanmagan. Shunday qoldirsangiz, tugmani yana bir marta bosing.', 'Вопрос {n} без ответа. Чтобы оставить так, нажмите кнопку ещё раз.', 'Question {n} is not answered. Press the button again to leave it.').replace('{n}', javob.indexOf(-1) + 1), 'yoq'); }
      var n = test.S.filter(function (q, i) { return javob[i] === q[2]; }).length, foiz = Math.round(n * 100 / test.S.length);
      test.S.forEach(function (q, i) {
        var f = joy.querySelector('[data-q="' + i + '"]'); f.disabled = true; f.className = 'as-savol ' + (javob[i] === q[2] ? 'togri' : 'xato');
        if (test.korsat) f.querySelector('[data-v="' + q[2] + '"]').className = 'togri-javob';
      });
      this.hidden = true; $('asI').readOnly = true;
      var natija = test.nom + '\n' + kim + ': ' + n + '/' + test.S.length + ' (' + foiz + '%)';
      $('asL').innerHTML = '<div class="as-ball"><b>' + n + ' / ' + test.S.length + '</b><span>' + foiz + '%</span></div><div class="as-qator"><a class="tugma" target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(location.origin + location.pathname) + '&text=' + encodeURIComponent(natija) + '">' + L('Natijani Telegramda yuborish', 'Отправить результат в Telegram', 'Send result on Telegram') + '</a><button type="button" class="tugma ikkinchi" id="asC">' + L('Nusxalash', 'Копировать', 'Copy') + '</button></div>';
      $('asC').onclick = function () { nusxa(natija); };
      xabar(''); $('asL').scrollIntoView({ block: 'center' });
    };
  }).catch(function () { if (joy.isConnected) joy.innerHTML = '<div class="izoh yoq">' + L('Test havolasi to‘liq emas yoki buzilgan. O‘qituvchidan qayta yuborishni so‘rang.', 'Ссылка на тест неполная или повреждена. Попросите прислать ещё раз.', 'The test link is incomplete or broken. Ask for it again.') + '</div>'; });
}

/* ================= 7. Rezyume (CV) ================= */
var CVM = [
  ['ism', ['F.I.Sh.', 'Ф.И.О.', 'Full name'], 0],
  ['maqsad', ['Qaysi ishga (lavozim)', 'Желаемая должность', 'Job you want'], 0],
  ['sana', ['Tug‘ilgan sana', 'Дата рождения', 'Date of birth'], 0],
  ['manzil', ['Yashash joyi (shahar, tuman)', 'Город, район', 'City, district'], 0],
  ['tel', ['Telefon', 'Телефон', 'Phone'], 0],
  ['email', ['Email', 'Email', 'Email'], 0],
  ['malumot', ['Qayerda o‘qigansiz (har biri yangi qatorda)', 'Образование (каждое с новой строки)', 'Education (one per line)'], 3, 'Ta’lim|Образование|Education'],
  ['tajriba', ['Ish tajribasi (har biri yangi qatorda)', 'Опыт работы (каждое с новой строки)', 'Work experience (one per line)'], 4, 'Ish tajribasi|Опыт работы|Work experience'],
  ['tillar', ['Qaysi tillarni bilasiz', 'Языки', 'Languages'], 2, 'Tillar|Языки|Languages'],
  ['konikma', ['Nimalarni qila olasiz', 'Навыки', 'Skills'], 3, 'Ko‘nikmalar|Навыки|Skills'],
  ['qoshimcha', ['Qo‘shimcha (kurslar, yutuqlar)', 'Дополнительно (курсы, достижения)', 'Extra (courses, achievements)'], 2, 'Qo‘shimcha|Дополнительно|Additional']
];
function cvWord(d, rasm) {
  var k = ['uz', 'ru', 'en'].indexOf(window.TIL ? TIL.kod : 'uz'), t = '';
  if (rasm) {
    var cx = 1260000, cy = Math.min(1800000, Math.round(cx * rasm.h / rasm.w)); cx = Math.round(cy * rasm.w / rasm.h);
    t += '<w:p><w:pPr><w:ind w:firstLine="0"/><w:jc w:val="right"/></w:pPr><w:r><w:drawing><wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="1" name="rasm"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="1" name="rasm.jpg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId9"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
  }
  t += p(d.ism, { b: 1, sz: 20 }) + (d.maqsad ? p(d.maqsad, { sz: 14 }) : '');
  ['sana', 'manzil', 'tel', 'email'].forEach(function (n) { if (d[n]) t += p(CVM.filter(function (m) { return m[0] === n; })[0][1][k].replace(/ \(.*\)$/, '') + ': ' + d[n]); });
  CVM.forEach(function (m) {
    if (!m[2] || !(d[m[0]] || '').trim()) return;
    t += p('') + p(m[3].split('|')[k].toUpperCase(), { b: 1 });
    d[m[0]].split('\n').forEach(function (q) { if (q.trim()) t += p('• ' + q.trim()); });
  });
  var F = wordFayllar(t);
  if (rasm) F = F.map(function (f) {
    if (f[0] === '[Content_Types].xml') return [f[0], f[1].replace('<Default Extension="xml"', '<Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="xml"')];
    if (f[0] === 'word/_rels/document.xml.rels') return [f[0], f[1].replace('</Relationships>', '<Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/rasm.jpg"/></Relationships>')];
    return f;
  }).concat([['word/media/rasm.jpg', rasm.bayt]]);
  return zip(F);
}
function rezyume(joy) {
  var d = oqi('cv') || {}, rasm = null;
  joy.innerHTML = '<div id="asF0">' + CVM.map(function (m) { var l = m[1][['uz', 'ru', 'en'].indexOf(window.TIL ? TIL.kod : 'uz')]; return '<label class="as-maydon"><span>' + E(l) + '</span>' + (m[2] ? '<textarea class="as-matn" rows="' + m[2] + '" data-k="' + m[0] + '"></textarea>' : '<input data-k="' + m[0] + '">') + '</label>'; }).join('') + '</div>' +
    tanla('asF', 'image/*', false, L('Rasmingiz (xohlasangiz)', 'Ваше фото (по желанию)', 'Your photo (optional)')) + '<img id="asK" class="as-korinish kichik" alt="" hidden>' +
    '<button type="button" class="tugma katta" id="asB">' + L('Word faylni yuklab olish', 'Скачать файл Word', 'Download Word file') + '</button><button type="button" class="havola-tugma" id="asT">' + L('Hammasini tozalash', 'Очистить всё', 'Clear everything') + '</button><p class="as-izoh">' + L('Yozganingiz faqat shu qurilmada saqlanadi.', 'Введённое хранится только на этом устройстве.', 'What you type stays only on this device.') + '</p>';
  Array.prototype.forEach.call(joy.querySelectorAll('[data-k]'), function (e) { var k = e.getAttribute('data-k'); e.value = d[k] || ''; e.oninput = function () { d[k] = e.value; saqla('cv', d); }; });
  $('asF').onchange = function () { var f = this.files[0]; this.value = ''; if (!f) return; jpegQil(f).then(function (r) { rasm = r; $('asK').src = URL.createObjectURL(new Blob([r.bayt], { type: 'image/jpeg' })); $('asK').hidden = false; xabar(''); }, function () { xabar(L('Rasm ochilmadi. JPG yoki PNG tanlang.', 'Фото не открылось. Выберите JPG или PNG.', 'The photo did not open. Choose JPG or PNG.'), 'yoq'); }); };
  $('asB').onclick = function () {
    if (!(d.ism || '').trim()) return xabar(L('Avval F.I.Sh. ni yozing.', 'Сначала напишите Ф.И.О.', 'Type your full name first.'), 'yoq');
    var kalit = d.ism.trim().toLowerCase();
    if (!mumkin('rezyume', kalit)) return;
    band(this, function () { yukla(new Blob(cvWord(d, rasm), { type: DOCX }), 'rezyume.docx'); yozildi('rezyume', kalit); });
  };
  var sorov = false;
  $('asT').onclick = function () {
    if (!sorov) { sorov = true; this.textContent = L('Rostdan tozalansinmi? Yana bosing.', 'Точно очистить? Нажмите ещё раз.', 'Really clear? Press again.'); return; }
    saqla('cv', {}); rezyume(joy);
  };
}

/* ================= 8. Skaner: surat → tekis, toza sahifa → PDF ================= */
/* Kichik nusxada qog‘ozni topadi: yorug‘ eng katta dog‘ning to‘rt uchi. Topolmasa — chetdan sal ichkarida */
function burchakTop(d, w, h) {
  var n = w * h, g = new Uint8Array(n), his = new Float64Array(256), i, jami = 0;
  for (i = 0; i < n; i++) { g[i] = (d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29) >> 8; his[g[i]]++; jami += g[i]; }
  var wb = 0, sb = 0, eng = -1, chegara = 128;
  for (i = 0; i < 256; i++) { wb += his[i]; if (!wb || wb === n) continue; sb += i * his[i]; var a = sb / wb, b = (jami - sb) / (n - wb), v = wb * (n - wb) * (a - b) * (a - b); if (v > eng) { eng = v; chegara = i; } }
  var bor = new Uint8Array(n), st = new Int32Array(n), katta = null;
  for (i = 0; i < n; i++) {
    if (bor[i] || g[i] <= chegara) continue;
    var tepa = 0, soni = 0, c = [1e9, 0, -1e9, 0, -1e9, 0, -1e9, 0]; st[tepa++] = i; bor[i] = 1;
    while (tepa) {
      var k = st[--tepa], x = k % w, y = (k - x) / w; soni++;
      if (x + y < c[0]) { c[0] = x + y; c[1] = k; } if (x - y > c[2]) { c[2] = x - y; c[3] = k; }
      if (x + y > c[4]) { c[4] = x + y; c[5] = k; } if (y - x > c[6]) { c[6] = y - x; c[7] = k; }
      if (x > 0 && !bor[k - 1] && g[k - 1] > chegara) { bor[k - 1] = 1; st[tepa++] = k - 1; }
      if (x < w - 1 && !bor[k + 1] && g[k + 1] > chegara) { bor[k + 1] = 1; st[tepa++] = k + 1; }
      if (y > 0 && !bor[k - w] && g[k - w] > chegara) { bor[k - w] = 1; st[tepa++] = k - w; }
      if (y < h - 1 && !bor[k + w] && g[k + w] > chegara) { bor[k + w] = 1; st[tepa++] = k + w; }
    }
    if (!katta || soni > katta.soni) katta = { soni: soni, c: c };
  }
  var m = Math.round(Math.min(w, h) * 0.04), orqaga = [[m, m], [w - m, m], [w - m, h - m], [m, h - m]];
  if (!katta || katta.soni < n * 0.2 || katta.soni > n * 0.97) return { c: orqaga, topildi: false };
  return { c: [1, 3, 5, 7].map(function (j) { var k = katta.c[j]; return [k % w, Math.floor(k / w)]; }), topildi: true };
}
/* 8 noma’lumli tenglamalar (Gauss) */
function yech(M) {
  var n = M.length;
  for (var i = 0; i < n; i++) {
    var e = i; for (var r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[e][i])) e = r;
    var t = M[i]; M[i] = M[e]; M[e] = t; if (Math.abs(M[i][i]) < 1e-9) return null;
    for (r = 0; r < n; r++) if (r !== i) { var k = M[r][i] / M[i][i]; for (var j = i; j <= n; j++) M[r][j] -= k * M[i][j]; }
  }
  return M.map(function (q, i) { return q[n] / q[i]; });
}
/* To‘rt burchak orasidagi qiya qog‘ozni to‘g‘ri to‘rtburchakka yoyadi (c: yuqori-chap, yuqori-o‘ng, past-o‘ng, past-chap) */
function tekisla(src, w, h, c, maxTomon) {
  function uz(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  var W = Math.max(uz(c[0], c[1]), uz(c[3], c[2])), H = Math.max(uz(c[0], c[3]), uz(c[1], c[2])), k = Math.min(1, maxTomon / Math.max(W, H));
  W = Math.max(2, Math.round(W * k)); H = Math.max(2, Math.round(H * k));
  var D = [[0, 0], [W, 0], [W, H], [0, H]], M = [];
  for (var i = 0; i < 4; i++) { var x = D[i][0], y = D[i][1], u = c[i][0], v = c[i][1]; M.push([x, y, 1, 0, 0, 0, -x * u, -y * u, u], [0, 0, 0, x, y, 1, -x * v, -y * v, v]); }
  var p = yech(M); if (!p) return null;
  var o = new Uint8ClampedArray(W * H * 4), j = 0;
  for (var yy = 0; yy < H; yy++) for (var xx = 0; xx < W; xx++, j += 4) {
    var z = p[6] * (xx + 0.5) + p[7] * (yy + 0.5) + 1;
    var sx = Math.max(0, Math.min(w - 1.001, (p[0] * (xx + 0.5) + p[1] * (yy + 0.5) + p[2]) / z - 0.5)), sy = Math.max(0, Math.min(h - 1.001, (p[3] * (xx + 0.5) + p[4] * (yy + 0.5) + p[5]) / z - 0.5));
    var x0 = sx | 0, y0 = sy | 0, fx = sx - x0, fy = sy - y0, a = (y0 * w + x0) * 4, b = a + w * 4;
    for (var q = 0; q < 3; q++) o[j + q] = (src[a + q] * (1 - fx) + src[a + 4 + q] * fx) * (1 - fy) + (src[b + q] * (1 - fx) + src[b + 4 + q] * fx) * fy;
    o[j + 3] = 255;
  }
  return { data: o, w: W, h: H };
}
/* Soya va notekis yorug‘likni yo‘qotadi: qog‘oz rangini bloklar bo‘yicha taxmin qilib, unga bo‘ladi. tur: oq | rang | asl */
function tozala(d, w, h, tur) {
  if (tur === 'asl') return d;
  var b = Math.max(8, Math.round(Math.max(w, h) / 70)), gw = Math.ceil(w / b), gh = Math.ceil(h / b), G = new Float32Array(gw * gh), x, y, i;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = (y * w + x) * 4; var l = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8, k = ((y / b) | 0) * gw + ((x / b) | 0); if (l > G[k]) G[k] = l; }
  function sur(A, f) { var R = new Float32Array(A.length); for (var y = 0; y < gh; y++) for (var x = 0; x < gw; x++) { var l = []; for (var j = -1; j <= 1; j++) for (var i = -1; i <= 1; i++) l.push(A[Math.max(0, Math.min(gh - 1, y + j)) * gw + Math.max(0, Math.min(gw - 1, x + i))]); R[y * gw + x] = f(l); } return R; }
  G = sur(sur(G, function (l) { return Math.max.apply(null, l); }), function (l) { return l.reduce(function (s, v) { return s + v; }, 0) / 9; });
  var qora = tur === 'oq' ? 110 : 30, oq = tur === 'oq' ? 215 : 232, m = 255 / (oq - qora);
  for (y = 0; y < h; y++) {
    var gy = Math.max(0, Math.min(gh - 1.001, y / b - 0.5)), y0 = gy | 0, ty = gy - y0, y1 = Math.min(gh - 1, y0 + 1);
    for (x = 0; x < w; x++) {
      var gx = Math.max(0, Math.min(gw - 1.001, x / b - 0.5)), x0 = gx | 0, tx = gx - x0, x1 = Math.min(gw - 1, x0 + 1);
      var fon = Math.max(40, (G[y0 * gw + x0] * (1 - tx) + G[y0 * gw + x1] * tx) * (1 - ty) + (G[y1 * gw + x0] * (1 - tx) + G[y1 * gw + x1] * tx) * ty), g = 255 / fon;
      i = (y * w + x) * 4;
      if (tur === 'oq') d[i] = d[i + 1] = d[i + 2] = (((d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8) * g - qora) * m;
      else { d[i] = (d[i] * g - qora) * m; d[i + 1] = (d[i + 1] * g - qora) * m; d[i + 2] = (d[i + 2] * g - qora) * m; }
    }
  }
  return d;
}
function kanvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
async function kanvasJpeg(c) { var b = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.86); }); return { bayt: new Uint8Array(await b.arrayBuffer()), w: c.width, h: c.height }; }
function skaner(joy) {
  var F = [], asl = null, C = null, faol = -1;
  joy.innerHTML = tanla('asF', 'image/*', false, L('Hujjatni suratga oling yoki rasm tanlang', 'Сфотографируйте документ или выберите фото', 'Photograph a document or choose a picture')) +
    '<div id="asT" hidden><p class="as-izoh" id="asH"></p><div class="as-kesish"><canvas id="asC"></canvas><svg id="asS"><polygon></polygon><circle data-n="0"></circle><circle data-n="1"></circle><circle data-n="2"></circle><circle data-n="3"></circle></svg></div>' +
    '<label class="as-maydon"><span>' + L('Ko‘rinishi', 'Вид', 'Look') + '</span><select id="asR0"><option value="oq">' + L('Oq-qora, toza (hujjat)', 'Чёрно-белый (документ)', 'Black and white (document)') + '</option><option value="rang">' + L('Rangli, yorug‘', 'Цветной, светлый', 'Colour, brightened') + '</option><option value="asl">' + L('O‘zgartirmasdan', 'Без изменений', 'As it is') + '</option></select></label>' +
    '<button type="button" class="tugma katta" id="asQ">' + L('Sahifani qo‘shish', 'Добавить страницу', 'Add the page') + '</button></div>' +
    '<ol class="as-royxat as-sahifa" id="asR"></ol><button type="button" class="tugma katta" id="asB" hidden>' + L('PDF yuklab olish', 'Скачать PDF', 'Download PDF') + '</button>';
  var svg = $('asS');
  function chiz() {
    var r = Math.max(14, asl.width * 0.035);
    svg.querySelector('polygon').setAttribute('points', C.join(' '));
    Array.prototype.forEach.call(svg.querySelectorAll('circle'), function (o, i) { o.setAttribute('cx', C[i][0]); o.setAttribute('cy', C[i][1]); o.setAttribute('r', r); });
  }
  function sahifalarChiz() { royxat($('asR'), F, function (f, i) { return '<img src="' + f.url + '" alt=""><span class="as-nom">' + L('{n}-sahifa', 'Стр. {n}', 'Page {n}').replace('{n}', i + 1) + '</span>'; }, function () { $('asB').hidden = !F.length; }); }
  /* Burchak nuqtasi barmoq bilan suriladi */
  function joyi(e) { var q = svg.getBoundingClientRect(); return [Math.max(0, Math.min(asl.width, (e.clientX - q.left) * asl.width / q.width)), Math.max(0, Math.min(asl.height, (e.clientY - q.top) * asl.height / q.height))]; }
  svg.onpointerdown = function (e) { var n = e.target.getAttribute('data-n'); if (n === null) return; faol = +n; e.preventDefault(); if (svg.setPointerCapture) svg.setPointerCapture(e.pointerId); };
  svg.onpointermove = function (e) { if (faol < 0) return; C[faol] = joyi(e); chiz(); };
  svg.onpointerup = svg.onpointercancel = function () { faol = -1; };
  $('asF').onchange = function () {
    var f = this.files[0]; this.value = ''; if (!f) return; xabar(L('Ochilmoqda…', 'Открываем…', 'Opening…'));
    rasmOch(f).then(function (im) {
      if (!$('asC')) return;
      var k = Math.min(1, 2000 / Math.max(im.width, im.height)); asl = $('asC'); asl.width = Math.round(im.width * k); asl.height = Math.round(im.height * k);
      asl.getContext('2d').drawImage(im, 0, 0, asl.width, asl.height);
      var kk = 320 / Math.max(asl.width, asl.height), m = kanvas(Math.round(asl.width * kk), Math.round(asl.height * kk)); m.getContext('2d').drawImage(asl, 0, 0, m.width, m.height);
      var t = burchakTop(m.getContext('2d').getImageData(0, 0, m.width, m.height).data, m.width, m.height);
      C = t.c.map(function (p) { return [p[0] * asl.width / m.width, p[1] * asl.height / m.height]; });
      $('asT').hidden = false; svg.setAttribute('viewBox', '0 0 ' + asl.width + ' ' + asl.height); chiz();
      $('asH').textContent = t.topildi ? L('Qog‘oz chetlari topildi. Noto‘g‘ri bo‘lsa, 4 ta nuqtani burchaklarga suring.', 'Края листа найдены. Если неточно, перетащите 4 точки в углы.', 'Page edges found. If they are off, drag the 4 dots to the corners.') : L('4 ta nuqtani qog‘oz burchaklariga suring.', 'Перетащите 4 точки в углы листа.', 'Drag the 4 dots to the corners of the page.');
      xabar('');
    }).catch(function () { xabar(L('Rasm ochilmadi. JPG yoki PNG tanlang.', 'Фото не открылось. Выберите JPG или PNG.', 'The photo did not open. Choose JPG or PNG.'), 'yoq'); });
  };
  $('asQ').onclick = function () {
    var tur = $('asR0').value;
    band(this, async function () {
      var d = asl.getContext('2d').getImageData(0, 0, asl.width, asl.height);
      var t = tekisla(d.data, asl.width, asl.height, C, 1700);
      if (!t) return xabar(L('Nuqtalar ustma-ust tushgan. Ularni qog‘ozning 4 burchagiga qo‘ying.', 'Точки совпали. Поставьте их в 4 угла листа.', 'The dots overlap. Put them on the 4 corners.'), 'yoq');
      tozala(t.data, t.w, t.h, tur);
      var c = kanvas(t.w, t.h), g = c.getContext('2d'), id = g.createImageData(t.w, t.h); id.data.set(t.data); g.putImageData(id, 0, 0);
      var j = await kanvasJpeg(c); j.url = URL.createObjectURL(new Blob([j.bayt], { type: 'image/jpeg' })); F.push(j);
      $('asT').hidden = true; sahifalarChiz();
      xabar(L('Sahifa qo‘shildi. Yana sahifa bo‘lsa, yana suratga oling.', 'Страница добавлена. Если есть ещё, сфотографируйте следующую.', 'Page added. Photograph the next one if there is more.'), 'ok');
    });
  };
  $('asB').onclick = function () {
    var kalit = F.map(function (f) { return f.bayt.length; }).join(',');
    if (!mumkin('skaner', kalit)) return;
    band(this, async function () { yukla(new Blob([await rasmPdf(F, 0)], { type: 'application/pdf' }), 'skaner.pdf'); yozildi('skaner', kalit); });
  };
}

/* ================= 9. Elektron matn → qo‘lyozma ko‘rinishi ================= */
var QOL = {
  caveat: { nom: 'Oddiy', fayl: ['caveat-latin', 'caveat-latin-ext', 'caveat-cyrillic', 'caveat-cyrillic-ext'], olcham: 0.96 },
  marck: { nom: 'Ulangan', fayl: ['marck-script-latin', 'marck-script-latin-ext', 'marck-script-cyrillic', 'caveat-cyrillic-ext'], olcham: 0.8 },
  bad: { nom: 'Qiyshiq', fayl: ['bad-script-latin', 'bad-script-latin-ext', 'bad-script-cyrillic', 'bad-script-cyrillic-ext'], olcham: 0.76 }
};
function qolOila(k) { return QOL[k].fayl.map(function (f) { return '"q-' + f + '"'; }).join(',') + ',cursive'; }
var qolYuk = {};
function qolShrift(k) {
  return Promise.all(QOL[k].fayl.map(function (f) {
    if (!qolYuk[f]) qolYuk[f] = new FontFace('q-' + f, 'url(shrift/qol/' + f + '.woff2)').load().then(function (x) { document.fonts.add(x); }, function (e) { delete qolYuk[f]; throw new Error('tarmoq'); });
    return qolYuk[f];
  }));
}
/* A4, 150 nuqta/dyum. Har so‘z sal qimirlatiladi, shunda bosma harfga o‘xshamaydi. o: {shrift, rang, qogoz, qadam, tasodif, kanvas} */
function qolSahifalar(matn, o) {
  var W = 1240, H = 1754, S = o.qadam, chap = o.qogoz === 'chiziq' ? 165 : 100, ong = 70, tepa = 150, past = 90, R = o.tasodif || Math.random;
  var shr = Math.round(S * QOL[o.shrift].olcham) + 'px ' + qolOila(o.shrift), sahifa = [], g = null, y = 0, x = 0;
  function r(a) { return (R() * 2 - 1) * a; }
  function yangiSahifa() {
    var c = o.kanvas(W, H); g = c.getContext('2d'); sahifa.push(c);
    g.fillStyle = '#fdfcf8'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#b9cbe4'; g.lineWidth = 1.5; g.beginPath();
    if (o.qogoz !== 'oq') for (var q = tepa; q <= H - past; q += S) { g.moveTo(0, q + 8); g.lineTo(W, q + 8); }
    if (o.qogoz === 'katak') { for (var u = 0; u <= W; u += S) { g.moveTo(u, 0); g.lineTo(u, H); } for (q = tepa - S; q > 0; q -= S) { g.moveTo(0, q + 8); g.lineTo(W, q + 8); } }
    g.stroke();
    if (o.qogoz === 'chiziq') { g.strokeStyle = '#e08a8a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(140, 0); g.lineTo(140, H); g.stroke(); }
    g.font = shr; g.fillStyle = o.rang; g.textBaseline = 'alphabetic'; y = tepa; x = chap + r(6);
  }
  function qator() { y += S; x = chap + r(8); if (y > H - past) { if (sahifa.length >= 20) throw new Error('uzun'); yangiSahifa(); } }
  function soz(s) {
    var en = g.measureText(s).width;
    if (x + en > W - ong && x > chap + 20) qator();
    var eng = W - ong - chap - 12;
    if (en > eng) { var i = s.length; while (i > 1 && g.measureText(s.slice(0, i)).width > eng) i--; soz(s.slice(0, i)); return soz(s.slice(i)); }
    g.save(); g.translate(x, y + r(S * 0.035)); g.rotate(r(0.012)); g.scale(1 + r(0.03), 1 + r(0.04)); g.globalAlpha = 0.86 + R() * 0.14; g.fillText(s, 0, 0); g.restore();
    x += en + g.measureText(' ').width * (1.05 + r(0.3)) + S * 0.08;
  }
  yangiSahifa();
  /* shriftlarda ʻ ʼ belgilari yo‘q: o‘ va g‘ to‘g‘ri chiqsin */
  String(matn).replace(/\r/g, '').replace(/[ʻʼ`´]/g, '‘').replace(/\t/g, '    ').split('\n').forEach(function (p, i) {
    if (i) qator();
    if (/^ {2,}/.test(p)) x += S;
    p.split(/ +/).forEach(function (s) { if (s) soz(s); });
  });
  return sahifa;
}
function qolyozma(joy) {
  var d = oqi('qol') || {}, sah = [], raqam = 0;
  function tanlov(id, nom, l) { return '<label class="as-maydon"><span>' + nom + '</span><select id="' + id + '">' + l.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('') + '</select></label>'; }
  joy.innerHTML = '<label class="as-maydon"><span>' + L('Matnni yozing yoki qo‘ying', 'Напишите или вставьте текст', 'Type or paste the text') + '</span><textarea id="asM" rows="8" class="as-matn"></textarea></label><div class="as-ikki">' +
    tanlov('asH', L('Yozuv turi', 'Почерк', 'Handwriting'), [['caveat', L('Oddiy', 'Обычный', 'Plain')], ['marck', L('Ulangan', 'Слитный', 'Joined')], ['bad', L('Qiya', 'Наклонный', 'Slanted')]]) +
    tanlov('asR0', L('Siyoh rangi', 'Цвет чернил', 'Ink'), [['#1b3a9c', L('Ko‘k', 'Синий', 'Blue')], ['#1f2430', L('Qora', 'Чёрный', 'Black')]]) +
    tanlov('asG', L('Qog‘oz', 'Бумага', 'Paper'), [['chiziq', L('Chiziqli daftar', 'В линейку', 'Lined')], ['katak', L('Katakli', 'В клетку', 'Squared')], ['oq', L('Oq', 'Белая', 'Plain')]]) +
    tanlov('asO', L('Harf kattaligi', 'Размер', 'Size'), [['58', L('O‘rtacha', 'Средний', 'Medium')], ['46', L('Kichik', 'Мелкий', 'Small')], ['72', L('Katta', 'Крупный', 'Large')]]) +
    '</div><button type="button" class="tugma katta" id="asQ">' + L('Qo‘lyozma qilish', 'Сделать рукописным', 'Make it handwritten') + '</button><div id="asN" class="as-varaqlar"></div><button type="button" class="tugma katta" id="asB" hidden>' + L('PDF yuklab olish', 'Скачать PDF', 'Download PDF') + '</button>';
  var maydon = { asM: 'matn', asH: 'shrift', asR0: 'rang', asG: 'qogoz', asO: 'qadam' };
  Object.keys(maydon).forEach(function (id) { var e = $(id); if (d[maydon[id]]) e.value = d[maydon[id]]; });
  joy.oninput = joy.onchange = function () { Object.keys(maydon).forEach(function (id) { d[maydon[id]] = $(id).value; }); saqla('qol', d); raqam++; sah = []; $('asN').innerHTML = ''; $('asB').hidden = true; };
  $('asQ').onclick = function () {
    var matn = $('asM').value.trim(); if (!matn) return xabar(L('Avval matn yozing.', 'Сначала введите текст.', 'Type some text first.'), 'yoq');
    if (!mumkin('qolyozma', matn)) return;
    var o = { shrift: $('asH').value, rang: $('asR0').value, qogoz: $('asG').value, qadam: +$('asO').value, kanvas: kanvas }, meniki = ++raqam;
    band(this, async function () {
      await qolShrift(o.shrift);
      var s; try { s = qolSahifalar(matn, o); } catch (e) { if (e.message !== 'uzun') throw e; return xabar(L('Matn juda uzun: 20 sahifadan oshmasin.', 'Слишком длинный текст: не больше 20 страниц.', 'The text is too long: 20 pages at most.'), 'yoq'); }
      if (meniki !== raqam || !$('asN')) return;
      yozildi('qolyozma', matn);
      sah = s; $('asN').innerHTML = ''; s.forEach(function (c) { $('asN').appendChild(c); }); $('asB').hidden = false;
      xabar(L('{n} ta sahifa tayyor.', 'Готово страниц: {n}.', '{n} pages ready.').replace('{n}', s.length), 'ok');
    });
  };
  $('asB').onclick = function () {
    band(this, async function () {
      var l = []; for (var i = 0; i < sah.length; i++) l.push(await kanvasJpeg(sah[i]));
      yukla(new Blob([await rasmPdf(l, 0)], { type: 'application/pdf' }), 'qolyozma.pdf');
    });
  };
}

/* ================= Bo‘lim ================= */
var BELGI = {
  birlashtirish: '<path d="M8 3H5v18h9v-3M9 7h8l3 3v8H9zM12 13h5M14.5 10.5v5"/>',
  sahifalar: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12l6 6M15 12l-6 6"/>',
  rasmpdf: '<path d="M3 5h13v11H3zM3 13l4-4 4 4 2-2 3 3M19 9h2v12H8v-2"/>',
  matn: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9h8M8 12h8M8 15h5"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',
  test: '<path d="M9 4h6v3H9zM7 5H5v16h14V5h-2M8 12l2 2 4-4M8 17h8"/>',
  rezyume: '<path d="M5 3h14v18H5zM12 7.500a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400M8.500 16c.700-2.600 6.300-2.600 7 0M9 18.500h6"/>',
  skaner: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M2 12h20M7 7h10M7 17h10"/>',
  qolyozma: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19zM14 7l3 3M12 20c2-2 4 2 8-1"/>',
  pdfrasm: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 17l3-4 2 2 1-1 2 3zM10 9.500h.010"/>',
  pdfsiq: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M12 8v4l-2-2M12 12l2-2M12 19v-4l-2 2M12 15l2 2"/>',
  excel: '<path d="M4 4h16v16H4zM4 9h16M4 14h16M10 4v16"/>',
  formula: '<path d="M15 4h-2a3 3 0 0 0-3 3v10a3 3 0 0 1-3 3M7 11h8M15 13l5 6M20 13l-5 6"/>',
  word: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M8.500 11l1.500 6 2.500-5 2.500 5 1.500-6"/>',
  sql: '<path d="M5 6c0-1.700 3.100-3 7-3s7 1.300 7 3-3.100 3-7 3-7-1.300-7-3zM5 6v12c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12c0 1.700 3.100 3 7 3s7-1.300 7-3"/>',
  tartib: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  kalkulyator: '<path d="M5 3h14v18H5zM8 7h8M8.500 12h.010M12 12h.010M15.500 12h.010M8.500 16h.010M12 16h.010M15.500 16h.010"/>',
  xarita: '<path d="M9 10h6v4H9zM3 3h5v4H3zM16 3h5v4h-5zM3 17h5v4H3zM16 17h5v4h-5zM7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/>',
  infografika: '<path d="M4 20V4M4 20h16M8 17v-5M12 17V8M16 17v-8"/>',
  hisobot: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 17v-3M12.500 17v-6M16 17v-4"/>',
  ovoz: '<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/>'
};
/* 2-qismdagi vosita: fayli birinchi ochilganda yuklanadi */
function k(id) {
  return function (joy) {
    joy.innerHTML = '<p>' + L('Yuklanmoqda…', 'Загрузка…', 'Loading…') + '</p>';
    skript('js/asboblar2.js' + QOSH).then(function () { if (joy.isConnected) { joy.innerHTML = ''; window.ASBOBLAR2[id](joy); } }).catch(function (e) { if (joy.isConnected) joy.innerHTML = '<div class="izoh yoq">' + E(xatoMatn(e)) + '</div>'; });
  };
}
var QOSH = (function () { var s = document.querySelector && document.querySelector('script[src*="js/ilova.js"]'), v = s && s.src.split('?')[1]; return v ? '?' + v : ''; })();
var ASBOB = [
  ['birlashtirish', ['PDF fayllarni birlashtirish', 'Объединить PDF', 'Merge PDFs'], ['Bir nechta PDF’dan bitta fayl', 'Из нескольких PDF — один', 'Several PDFs into one'], ['PDF fayllarni tanlang, tartibini to‘g‘rilang va «Bitta PDF qilish»ni bosing.', 'Выберите PDF, расставьте по порядку и нажмите «Объединить».', 'Choose the PDFs, put them in order and press “Merge”.'], birlashtirish],
  ['sahifalar', ['PDF sahifalarini ajratish', 'Страницы PDF', 'PDF pages'], ['Kerakli sahifani olish, ortiqchasini o‘chirish', 'Взять нужные страницы, убрать лишние', 'Keep the pages you need'], ['PDF’ni tanlang, keraksiz sahifalarni ✕ bilan olib tashlang va yuklab oling.', 'Выберите PDF, уберите лишние страницы ✕ и скачайте.', 'Choose a PDF, remove pages with ✕ and download.'], sahifalar],
  ['rasmpdf', ['Rasmdan PDF', 'Фото в PDF', 'Photos to PDF'], ['Daftar yoki hujjat suratlarini bitta PDF qilish', 'Фото тетради или документа — в один PDF', 'Turn photos of pages into one PDF'], ['Rasmlarni tanlang, tartibini to‘g‘rilang va «PDF yuklab olish»ni bosing.', 'Выберите фото, расставьте по порядку и нажмите «Скачать PDF».', 'Choose photos, order them and press “Download PDF”.'], rasmpdf],
  ['skaner', ['Skaner', 'Сканер', 'Scanner'], ['Suratni tekis va toza PDF qilish', 'Ровный и чистый PDF из фото', 'A straight, clean PDF from a photo'], ['Hujjatni suratga oling, burchaklarini tekshiring, «Sahifani qo‘shish» va «PDF yuklab olish»ni bosing.', 'Сфотографируйте документ, проверьте углы, добавьте страницу и скачайте PDF.', 'Photograph the page, check the corners, add it and download the PDF.'], skaner],
  ['qolyozma', ['Matnni qo‘lyozmaga o‘girish', 'Текст в рукописный', 'Text to handwriting'], ['Yozilgan matn daftarga qo‘lda yozilgandek chiqadi', 'Текст как будто написан от руки', 'Typed text that looks handwritten'], ['Matnni qo‘ying, yozuv va qog‘ozni tanlang, «Qo‘lyozma qilish»ni bosing.', 'Вставьте текст, выберите почерк и бумагу, нажмите кнопку.', 'Paste the text, choose the handwriting and paper, press the button.'], qolyozma],
  ['matn', ['Rasmdan matn olish', 'Текст с фото', 'Text from a photo'], ['Surat ichidagi yozuvni ko‘chirib olish', 'Скопировать надпись с картинки', 'Copy the words out of a picture'], ['Rasmni tanlang, tilini ko‘rsating va «Matnni o‘qish»ni bosing.', 'Выберите фото, укажите язык и нажмите «Распознать».', 'Choose a photo, pick the language and press “Read”.'], rasmmatn],
  ['qr', ['QR kod yasash', 'QR-код', 'QR code'], ['Havola yoki matn uchun', 'Для ссылки или текста', 'For a link or text'], ['Havolani yozing, «QR kod yasash»ni bosing va rasmni yuklab oling.', 'Вставьте ссылку, создайте код и скачайте картинку.', 'Type a link, make the code and download the picture.'], qr],
  ['test', ['Test tuzish', 'Составить тест', 'Make a test'], ['O‘qituvchi uchun: havola, avtomatik baho, qog‘oz nusxa', 'Для учителя: ссылка, автопроверка, печать', 'For teachers: link, auto scoring, printing'], ['Savollarni yozing, to‘g‘ri javob oldiga * qo‘ying va havolani o‘quvchilarga yuboring.', 'Напишите вопросы, отметьте * правильный ответ и отправьте ссылку.', 'Write questions, mark the right answer with * and send the link.'], testTuzish],
  ['rezyume', ['Rezyume (CV) yasash', 'Резюме (CV)', 'CV builder'], ['Ishga kirish uchun tayyor Word fayl', 'Готовый Word-файл для работы', 'A Word file for job applications'], ['Maydonlarni to‘ldiring va «Word faylni yuklab olish»ni bosing.', 'Заполните поля и скачайте Word-файл.', 'Fill in the fields and download the Word file.'], rezyume],
  ['pdfsiq', ['PDF hajmini kichraytirish', 'Сжать PDF', 'Compress PDF'], ['Katta PDF’ni yuborish uchun', 'Чтобы отправить большой PDF', 'For sending a large PDF'], ['PDF’ni tanlang, darajani belgilang va «Kichraytirish»ni bosing.', 'Выберите PDF и степень, нажмите «Сжать».', 'Choose a PDF and a level, then press “Compress”.'], k('pdfsiq')],
  ['pdfrasm', ['PDF’dan rasm olish', 'Картинки из PDF', 'Pictures from PDF'], ['PDF ichidagi rasmlarni saqlab olish', 'Сохранить картинки из PDF', 'Save the pictures inside a PDF'], ['PDF’ni tanlang, kerakli rasm ustiga bosing.', 'Выберите PDF и нажмите на нужную картинку.', 'Choose a PDF and tap the picture you need.'], k('pdfrasm')],
  ['hisobot', ['Jadvaldan hisobot', 'Отчет из таблицы', 'Report from a table'], ['Excel jadvalidan tayyor Word va Excel hisobot', 'Готовый отчет Word и Excel из таблицы', 'A ready Word and Excel report from a table'], ['Faylni tanlang yoki jadvalni qo‘ying va «Hisobot tayyorlash»ni bosing.', 'Выберите файл или вставьте таблицу и нажмите «Сделать отчет».', 'Choose a file or paste a table, then press “Make the report”.'], k('hisobot')],
  ['excel', ['Excel va CSV faylni ochish', 'Открыть Excel и CSV', 'Open Excel and CSV'], ['Ko‘rish va birini ikkinchisiga o‘girish', 'Просмотр и конвертация', 'View and convert'], ['Faylni tanlang, jadvalni ko‘ring va kerakli ko‘rinishda yuklab oling.', 'Выберите файл, посмотрите и скачайте в нужном формате.', 'Choose a file, view it and download it in the format you need.'], k('excel')],
  ['formula', ['Excel formulalari', 'Формулы Excel', 'Excel formulas'], ['Qaysi formula nima qiladi', 'Что делает каждая формула', 'What each formula does'], ['Nima qilmoqchi bo‘lsangiz, qidiruvga yozing.', 'Напишите в поиске, что нужно сделать.', 'Type what you want to do in the search box.'], k('formula')],
  ['word', ['Word faylni o‘qish', 'Прочитать файл Word', 'Read a Word file'], ['Word bo‘lmasa ham matnni ko‘rish va olish', 'Посмотреть и скопировать текст без Word', 'See and copy the text without Word'], ['.docx faylni tanlang: matni shu yerda chiqadi.', 'Выберите .docx: текст появится здесь.', 'Choose a .docx file and its text appears here.'], k('word')],
  ['sql', ['SQL mashq maydoni', 'Тренажёр SQL', 'SQL playground'], ['Ma’lumotlar bazasiga so‘rov yozib ko‘ring', 'Пишите запросы к базе данных', 'Try database queries'], ['So‘rovni yozing va «Bajarish»ni bosing.', 'Напишите запрос и нажмите «Выполнить».', 'Write a query and press “Run”.'], k('sql')],
  ['tartib', ['Kodni tartiblash', 'Форматировать код', 'Format code'], ['HTML, CSS, JavaScript, JSON: tekislash va ranglash', 'Выровнять и подсветить код', 'Indent and highlight code'], ['Kodni qo‘ying va «Tartiblash va ranglash»ni bosing.', 'Вставьте код и нажмите кнопку.', 'Paste the code and press the button.'], k('tartib')],
  ['kalkulyator', ['Kalkulyator', 'Калькулятор', 'Calculator'], ['Oddiy va muhandislik hisoblari', 'Обычные и инженерные расчёты', 'Basic and scientific'], ['Tugmalar bilan yoki yozib hisoblang.', 'Считайте кнопками или печатайте.', 'Use the keys or type.'], k('kalkulyator')],
  ['xarita', ['Fikrlar xaritasi (mind map)', 'Интеллект-карта', 'Mind map'], ['Mavzuni tarmoqlab chizish', 'Тема в виде схемы с ветками', 'A topic drawn as branches'], ['Fikrlarni qatorma-qator yozing, chizma o‘zi chiqadi.', 'Пишите идеи по строкам, схема строится сама.', 'Write ideas line by line; the map draws itself.'], k('xarita')],
  ['infografika', ['Infografika yasash', 'Инфографика', 'Infographic'], ['Raqam va bosqichlarni chiroyli rasm qilish', 'Цифры и этапы красивой картинкой', 'Numbers and steps as a picture'], ['Turini tanlang, matnni yozing va rasmni yuklab oling.', 'Выберите тип, введите текст и скачайте картинку.', 'Pick a type, enter the text and download the picture.'], k('infografika')],
  ['ovoz', ['Ovoz yozish va aytib yozdirish', 'Диктофон и диктовка', 'Voice recorder and dictation'], ['Ovozni saqlash yoki matnga aylantirish', 'Записать голос или превратить в текст', 'Record or turn speech into text'], ['Yozib oling yoki aytib yozdiring.', 'Запишите голос или продиктуйте.', 'Record, or dictate.'], k('ovoz')]
];
var BOLIM = [
  [['PDF va rasm', 'PDF и фото', 'PDF and photos'], ['birlashtirish', 'sahifalar', 'pdfsiq', 'rasmpdf', 'pdfrasm', 'skaner', 'matn']],
  [['Hujjat va jadval', 'Документы и таблицы', 'Documents and sheets'], ['hisobot', 'excel', 'formula', 'word', 'rezyume', 'qolyozma']],
  [['O‘qish va dars', 'Учёба', 'Study'], ['test', 'xarita', 'infografika', 'kalkulyator']],
  [['Dasturlash', 'Программирование', 'Programming'], ['sql', 'tartib']],
  [['Kundalik', 'На каждый день', 'Everyday'], ['qr', 'ovoz']]
];
function tk(a) { return a[['uz', 'ru', 'en'].indexOf(window.TIL ? TIL.kod : 'uz')] || a[0]; }
function ikon(id) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + BELGI[id] + '</svg>'; }
function sahifa(q) {
  var Y = X(), bolim = L('Vositalar', 'Инструменты', 'Tools'), a = ASBOB.filter(function (x) { return x[0] === q[1]; })[0];
  if (!a) {
    function karta(x) { return '<a class="as-karta" href="#/asboblar/' + x[0] + '" data-q="' + E((x[1].join(' ') + ' ' + x[2].join(' ')).toLowerCase()) + '"><span>' + ikon(x[0]) + '</span><strong>' + E(tk(x[1])) + '</strong><small>' + E(tk(x[2])) + (PULLIK[x[0]] && sinov() ? sinov().belgi() : '') + '</small></a>'; }
    Y.sahifa(Y.yolak([[L('Bosh sahifa', 'Главная', 'Home'), '#/'], [bolim]]) + '<header class="mavzu-bosh"><h1>' + bolim + '</h1><p>' + (window.QULF && QULF.ochiq ? L('Fayllaringiz saytga yuborilmaydi.', 'Ваши файлы не отправляются на сайт.', 'Your files are not sent to the site.') : L('Ko‘pi bepul va ro‘yxatdan o‘tmasdan ishlaydi. 🔒 belgisi borlari kuniga 1 marta bepul, obunada cheksiz. Fayllaringiz saytga yuborilmaydi.', 'Большинство бесплатны и работают без регистрации. Отмеченные 🔒 бесплатны 1 раз в день, по подписке без ограничений. Файлы не отправляются на сайт.', 'Most are free with no sign-up. Those marked 🔒 are free once a day, unlimited with a subscription. Your files are not sent to the site.')) + '</p></header><input type="search" id="asQidir" class="as-qidir" aria-label="' + L('Vosita qidirish', 'Поиск инструмента', 'Search tools') + '" placeholder="' + L('Qidirish: pdf, test, excel…', 'Поиск: pdf, тест, excel…', 'Search: pdf, test, excel…') + '">' +
      BOLIM.map(function (g) { return '<section class="as-bolim"><h2 class="bolim-yorliq">' + tk(g[0]) + '</h2><div class="as-kartalar">' + g[1].map(function (id) { return karta(ASBOB.filter(function (x) { return x[0] === id; })[0]); }).join('') + '</div></section>'; }).join('') + '<p class="as-izoh" id="asYoq" hidden>' + L('Bunday vosita topilmadi.', 'Такого инструмента нет.', 'No such tool.') + '</p>', bolim);
    var qd = $('asQidir');
    if (qd) qd.oninput = function () {
      var s = qd.value.trim().toLowerCase(), bor = 0;
      Array.prototype.forEach.call(document.querySelectorAll('.as-bolim'), function (b) {
        var n = 0; Array.prototype.forEach.call(b.querySelectorAll('.as-karta'), function (c) { c.hidden = c.getAttribute('data-q').indexOf(s) < 0; if (!c.hidden) n++; });
        b.hidden = !n; bor += n;
      });
      $('asYoq').hidden = !!bor;
    };
    return;
  }
  var yechish = a[0] === 'test' && q[2], nom = yechish ? L('Test', 'Тест', 'Test') : tk(a[1]);
  Y.sahifa(Y.yolak([[L('Bosh sahifa', 'Главная', 'Home'), '#/'], [bolim, '#/asboblar'], [nom]]) + '<header class="mavzu-bosh"><h1>' + E(nom) + '</h1>' + (yechish ? '' : '<p class="as-qanday">' + E(tk(a[3])) + '</p>') + '</header>' +
    (/Instagram|FBAN|FBAV/.test(navigator.userAgent) && !yechish ? '<div class="izoh yoq">' + L('Bu yerda fayl yuklab olinmasligi mumkin. Yuqoridagi ⋮ tugmasini bosib, sahifani brauzerda oching.', 'Здесь файл может не скачаться. Нажмите ⋮ и откройте страницу в браузере.', 'Downloads may not work here. Tap ⋮ and open the page in your browser.') + '</div>' : '') +
    (PULLIK[a[0]] && sinov() ? sinov().izoh() : '') + '<div class="as" id="asJ"></div><div id="asX" aria-live="polite"></div>', nom);
  if (yechish) testYechish($('asJ'), q[2]); else a[4]($('asJ'));
}
window.ASBOBLAR = { sahifa: sahifa, yordam: { L: L, E: E, $: $, xabar: xabar, xatoMatn: xatoMatn, band: band, yukla: yukla, skript: skript, tanla: tanla, zip: zip, pdfLib: pdfLib, pdfJs: pdfJs, nusxa: nusxa, nomsiz: nomsiz, hajm: hajm, kanvas: kanvas, saqla: saqla, oqi: oqi, mumkin: mumkin, yozildi: yozildi }, ich: { testOqi: testOqi, testKod: testKod, testOch: testOch, testWord: testWord, cvWord: cvWord, oraliq: oraliq, birlashtirPdf: birlashtirPdf, sahifaPdf: sahifaPdf, rasmPdf: rasmPdf, burchakTop: burchakTop, tekisla: tekisla, tozala: tozala, qolSahifalar: qolSahifalar, QOL: QOL } };
})();
