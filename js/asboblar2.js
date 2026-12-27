/* «Bepul vositalar», 2-qism: PDF rasmlari va hajmi, Excel/CSV, formulalar, Word o‘qish, SQL, kod tartiblash,
   kalkulyator, fikrlar xaritasi, infografika, ovoz. Faqat shu vositalardan biri ochilganda yuklanadi. */
(function () {
'use strict';
var H = window.ASBOBLAR.yordam, L = H.L, E = H.E, $ = H.$, xabar = H.xabar, band = H.band, yukla = H.yukla, skript = H.skript, tanla = H.tanla;
function izoh(t) { return '<p class="as-izoh">' + t + '</p>'; }
function tugma(id, t, tur) { return '<button type="button" class="tugma ' + (tur || 'katta') + '" id="' + id + '">' + t + '</button>'; }
function tanlov(id, nom, l) { return '<label class="as-maydon"><span>' + nom + '</span><select id="' + id + '">' + l.map(function (x) { return '<option value="' + E(x[0]) + '">' + E(x[1]) + '</option>'; }).join('') + '</select></label>'; }
function matnMaydon(id, nom, qator, ph) { return '<label class="as-maydon"><span>' + nom + '</span><textarea id="' + id + '" rows="' + qator + '" class="as-matn" spellcheck="false" placeholder="' + E(ph || '') + '"></textarea></label>'; }
function txt(t, nom, tur) { yukla(new Blob(['\ufeff' + t], { type: (tur || 'text/plain') + ';charset=utf-8' }), nom); }
function jadval(qatorlar) { return '<div class="as-jadval"><table>' + qatorlar.map(function (q, i) { return '<tr>' + q.map(function (x) { return i ? '<td>' + E(x) + '</td>' : '<th>' + E(x) + '</th>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }

/* ================= PDF ichidagi rasmlar ================= */
/* pdf.js bergan xom rasmni RGBA ga o‘giradi (1 bitli, RGB yoki RGBA) */
function rgba(o) {
  var w = o.width, h = o.height, d = o.data, r = new Uint8ClampedArray(w * h * 4), i, j;
  if (o.kind === 1) { var q = (w + 7) >> 3; for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { j = (y * w + x) * 4; r[j] = r[j + 1] = r[j + 2] = (d[y * q + (x >> 3)] >> (7 - (x & 7))) & 1 ? 255 : 0; r[j + 3] = 255; } return r; }
  var n = d.length >= w * h * 4 ? 4 : d.length >= w * h * 3 ? 3 : 1;
  for (i = 0; i < w * h; i++) { r[i * 4] = d[i * n]; r[i * 4 + 1] = d[i * n + (n > 1 ? 1 : 0)]; r[i * 4 + 2] = d[i * n + (n > 1 ? 2 : 0)]; r[i * 4 + 3] = n === 4 ? d[i * 4 + 3] : 255; }
  return r;
}
async function pdfRasmlari(J, bayt, chiqdi) {
  var d = await J.getDocument({ data: bayt }).promise, soni = 0, korilgan = {};
  for (var n = 1; n <= d.numPages && soni < 100; n++) {
    var p = await d.getPage(n), ops = await p.getOperatorList();
    for (var i = 0; i < ops.fnArray.length && soni < 100; i++) {
      var f = ops.fnArray[i], a = ops.argsArray[i], o = null;
      if (f === J.OPS.paintInlineImageXObject) o = a[0];
      else if (f === J.OPS.paintImageXObject || f === J.OPS.paintImageXObjectRepeat) {
        var nom = a[0]; if (korilgan[nom]) continue; korilgan[nom] = 1;
        o = await new Promise(function (ok) { var t = setTimeout(function () { ok(null); }, 8000); (nom.indexOf('g_') === 0 ? p.commonObjs : p.objs).get(nom, function (x) { clearTimeout(t); ok(x); }); });
      }
      if (!o || !(o.data || o.bitmap) || o.width < 32 || o.height < 32) continue;
      soni++; await chiqdi(o, soni);
    }
  }
  return soni;
}
function pdfrasm(joy) {
  var F = [];
  joy.innerHTML = tanla('asF', '.pdf,application/pdf', false, L('PDF faylni tanlang', 'Выберите PDF-файл', 'Choose a PDF file')) + '<div class="as-rasmlar" id="asR"></div><button type="button" class="tugma katta" id="asB" hidden>' + L('Hammasini bitta ZIP qilib yuklab olish', 'Скачать всё одним ZIP', 'Download all as ZIP') + '</button>';
  $('asF').onchange = function () {
    var f = this.files[0]; this.value = ''; if (!f) return; F = []; $('asR').innerHTML = ''; $('asB').hidden = true; xabar(L('Rasmlar qidirilmoqda…', 'Ищем картинки…', 'Looking for pictures…'));
    (async function () {
      var J = await H.pdfJs(), joyR = $('asR'), soni = await pdfRasmlari(J, new Uint8Array(await f.arrayBuffer()), async function (o, n) {
        var c = H.kanvas(o.width, o.height), g = c.getContext('2d');
        if (o.bitmap) g.drawImage(o.bitmap, 0, 0); else { var id = g.createImageData(o.width, o.height); id.data.set(rgba(o)); g.putImageData(id, 0, 0); }
        var b = await new Promise(function (ok) { c.toBlob(ok, 'image/png'); }), nom = 'rasm-' + n + '.png';
        F.push([nom, b]);
        var k = document.createElement('button'); k.type = 'button'; k.setAttribute('data-i', F.length - 1); k.innerHTML = '<img alt=""><span></span>';
        k.firstChild.src = URL.createObjectURL(b); k.lastChild.textContent = '⬇ ' + o.width + '×' + o.height; joyR.appendChild(k);
      });
      if (!$('asB')) return;
      $('asB').hidden = soni < 2;
      xabar(soni ? L('{n} ta rasm topildi. Bittasini olish uchun ustiga bosing.', 'Найдено картинок: {n}. Нажмите на нужную, чтобы скачать.', '{n} pictures found. Tap one to download it.').replace('{n}', soni) : L('Bu PDF ichida alohida rasm topilmadi.', 'В этом PDF нет отдельных картинок.', 'No separate pictures were found in this PDF.'), soni ? 'ok' : 'yoq');
    })().catch(function (e) { xabar(H.xatoMatn(e), 'yoq'); });
  };
  joy.onclick = function (e) { var b = e.target.closest('[data-i]'); if (b) { var x = F[+b.getAttribute('data-i')]; yukla(x[1], x[0]); } };
  $('asB').onclick = function () {
    band(this, async function () {
      var l = []; for (var i = 0; i < F.length; i++) l.push([F[i][0], new Uint8Array(await F[i][1].arrayBuffer())]);
      yukla(new Blob(H.zip(l), { type: 'application/zip' }), 'pdf-rasmlar.zip');
    });
  };
}

/* ================= PDF hajmini kichraytirish ================= */
function pdfsiq(joy) {
  var fayl = null, natija = null;
  joy.innerHTML = '<div class="izoh">' + L('Muhim: sahifalar rasmga aylanadi. Matnni belgilab nusxalab bo‘lmaydi, havolalar ishlamaydi. Asl faylni saqlab qo‘ying. Faqat matnli PDF kichraymasligi mumkin.', 'Важно: страницы станут картинками. Текст нельзя будет выделить, ссылки не будут работать. Сохраните оригинал. PDF только с текстом может не уменьшиться.', 'Important: pages become pictures. Text can no longer be selected and links stop working. Keep the original. A text-only PDF may not get smaller.') + '</div>' +
    tanla('asF', '.pdf,application/pdf', false, L('PDF faylni tanlang', 'Выберите PDF-файл', 'Choose a PDF file')) + izoh('<span id="asN"></span>') +
    tanlov('asD', L('Qanchalik kichraytirilsin?', 'Насколько сжать?', 'How much?'), [['110,0.65', L('O‘rtacha (tavsiya)', 'Средне (советуем)', 'Medium (recommended)')], ['150,0.75', L('Sifat yaxshiroq', 'Лучше качество', 'Better quality')], ['80,0.5', L('Juda kichik', 'Очень маленький', 'Very small')]]) +
    tugma('asB', L('Kichraytirish', 'Сжать', 'Compress')) + tugma('asY', L('Yangi PDF yuklab olish', 'Скачать новый PDF', 'Download the new PDF'));
  $('asY').hidden = true; $('asB').disabled = true;
  $('asF').onchange = function () { fayl = this.files[0] || null; this.value = ''; $('asB').disabled = !fayl; $('asY').hidden = true; xabar(''); $('asN').textContent = fayl ? fayl.name + ', ' + H.hajm(fayl.size) : ''; };
  $('asD').onchange = function () { $('asY').hidden = true; };
  $('asB').onclick = function () {
    var s = $('asD').value.split(',');
    band(this, async function () {
      var J = await H.pdfJs(), P = await H.pdfLib(), d = await J.getDocument({ data: new Uint8Array(await fayl.arrayBuffer()) }).promise, yangi = await P.PDFDocument.create();
      for (var n = 1; n <= d.numPages; n++) {
        xabar(L('Sahifa tayyorlanmoqda: ', 'Обрабатываем страницу: ', 'Processing page: ') + n + '/' + d.numPages);
        var p = await d.getPage(n), asl = p.getViewport({ scale: 1 }), v = p.getViewport({ scale: Math.min(+s[0] / 72, 2400 / Math.max(asl.width, asl.height)) }), c = H.kanvas(Math.round(v.width), Math.round(v.height)), g = c.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); await p.render({ canvasContext: g, viewport: v }).promise;
        var b = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', +s[1]); }), j = await yangi.embedJpg(new Uint8Array(await b.arrayBuffer()));
        yangi.addPage([asl.width, asl.height]).drawImage(j, { x: 0, y: 0, width: asl.width, height: asl.height });
        c.width = c.height = 0;
      }
      var u = await yangi.save();
      if (!$('asY')) return;
      if (u.length >= fayl.size * 0.95) { $('asY').hidden = true; return xabar(L('Bu fayl shu usulda kichraymadi (', 'Этим способом файл не уменьшился (', 'This file did not get smaller this way (') + H.hajm(fayl.size) + ' → ' + H.hajm(u.length) + L('). Asl faylni ishlating.', '). Используйте оригинал.', '). Use the original.'), 'yoq'); }
      natija = u; $('asY').hidden = false; xabar(H.hajm(fayl.size) + ' → ' + H.hajm(u.length) + L('. Yuklab olib, o‘qilishini tekshiring.', '. Скачайте и проверьте, читается ли.', '. Download it and check that it is readable.'), 'ok');
    });
  };
  $('asY').onclick = function () { yukla(new Blob([natija], { type: 'application/pdf' }), H.nomsiz(fayl.name) + '-kichik.pdf'); };
}

/* ================= Excel va CSV ================= */
function ofis() {
  return (window.OFIS ? Promise.resolve() : skript('js/ofis.js')).then(function () { return window.OFIS.xlsx ? null : skript('js/excel-oyna.js'); }).then(function () { return window.OFIS; });
}
function csvOqi(t) {
  t = t.replace(/^\ufeff/, '');
  var bir = t.split('\n')[0], aj = [';', ',', '\t'].sort(function (a, b) { return bir.split(b).length - bir.split(a).length; })[0];
  var R = [], q = [], v = '', ich = false;
  for (var i = 0; i < t.length; i++) {
    var c = t[i];
    if (ich) { if (c === '"') { if (t[i + 1] === '"') { v += '"'; i++; } else ich = false; } else v += c; }
    else if (c === '"' && v === '') ich = true;
    else if (c === aj) { q.push(v); v = ''; }
    else if (c === '\n') { q.push(v); R.push(q); q = []; v = ''; }
    else if (c !== '\r') v += c;
  }
  if (v !== '' || q.length) { q.push(v); R.push(q); }
  return R;
}
function csvYoz(R) { return R.map(function (q) { return q.map(function (x) { x = String(x); return /[";\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(';'); }).join('\r\n'); }
/* CSV qatorlari → xlsx varag‘i; sonlar son bo‘lib yoziladi, «007» yoki «=…» matn bo‘lib qoladi */
function varaqQil(O, R) {
  var K = {}; R.slice(0, 10000).forEach(function (q, r) { q.slice(0, 700).forEach(function (x, c) { if (x === '') return; K[O.ustunHarf(c + 1) + (r + 1)] = /^-?(0|[1-9]\d{0,14})([.,]\d+)?$/.test(x) ? +x.replace(',', '.') : x[0] === '=' ? "'" + x : x; }); });
  return [{ nom: 'Varaq1', K: K, F: {}, W: {}, M: {}, ch: [], cf: [], fl: null }];
}
/* Varaqni ko‘rsatish uchun qatorlar: formulalar hisoblanadi, sana va foiz o‘z ko‘rinishida */
function varaqQatorlar(O, V, i) {
  var S = V[i], X = Object.assign({}, S.K); X.$ = {}; V.forEach(function (v) { X.$[v.nom.toUpperCase()] = v.K; });
  var qm = 0, um = 0;
  Object.keys(S.K).forEach(function (k) { var m = /^([A-Z]+)(\d+)$/.exec(k); if (!m) return; qm = Math.max(qm, +m[2]); um = Math.max(um, O.ustunSon(m[1])); });
  var R = [];
  for (var r = 1; r <= qm; r++) {
    var q = [];
    for (var c = 1; c <= um; c++) {
      var k = O.ustunHarf(c) + r, x = S.K[k], f = S.F[k] || {};
      if (typeof x === 'string' && x[0] === '=') { try { x = O.hisobla(X, k); } catch (e) { x = S.K[k]; } }
      else if (typeof x === 'string' && x[0] === "'") x = x.slice(1);
      q.push(typeof x === 'number' ? (f.nf && f.nf !== '@' ? O.bichim(x, f.nf) : String(+x.toPrecision(12))) : O.korsat(x === undefined ? null : x));
    }
    R.push(q);
  }
  return R;
}
function excel(joy) {
  var O = null, V = null, nom = '', i = 0;
  joy.innerHTML = tanla('asF', '.xlsx,.csv', false, L('Excel (.xlsx) yoki CSV faylni tanlang', 'Выберите файл Excel (.xlsx) или CSV', 'Choose an Excel (.xlsx) or CSV file')) +
    '<div id="asI" class="as" hidden><div id="asV" class="as-varaqnom"></div><div id="asT"></div><div class="as-qator">' + tugma('asC', L('CSV qilib yuklab olish', 'Скачать как CSV', 'Download as CSV'), '') + tugma('asXl', L('Excel qilib yuklab olish', 'Скачать как Excel', 'Download as Excel'), 'ikkinchi') + '</div></div>';
  function chiz() {
    var R = varaqQatorlar(O, V, i), eng = R.reduce(function (m, q) { return Math.max(m, q.length); }, 0);
    $('asV').innerHTML = V.length > 1 ? V.map(function (v, n) { return '<button type="button" data-v="' + n + '"' + (n === i ? ' aria-pressed="true"' : '') + '>' + E(v.nom) + '</button>'; }).join('') : '';
    var bosh = ['']; for (var c = 1; c <= eng; c++) bosh.push(O.ustunHarf(c));
    $('asT').innerHTML = (R.length ? jadval([bosh].concat(R.slice(0, 500).map(function (q, r) { return [r + 1].concat(q); }))) : izoh(L('Bu varaq bo‘sh.', 'Этот лист пуст.', 'This sheet is empty.'))) + (R.length > 500 ? izoh(L('Birinchi 500 qator ko‘rsatildi. Yuklab olinadigan faylda hammasi bor.', 'Показаны первые 500 строк. В скачанном файле — все.', 'The first 500 rows are shown. The download has all of them.')) : '');
  }
  $('asF').onchange = function () {
    var f = this.files[0]; this.value = ''; if (!f) return; $('asI').hidden = true; xabar(L('Ochilmoqda…', 'Открываем…', 'Opening…'));
    ofis().then(async function (o) {
      O = o; nom = H.nomsiz(f.name); i = 0;
      V = /\.csv$/i.test(f.name) ? varaqQil(O, csvOqi(await f.text())) : (await O.xlsx.oqi(await f.arrayBuffer())).V;
      if (!$('asI')) return; $('asI').hidden = false; chiz(); xabar('');
    }).catch(function (e) { xabar(H.xatoMatn(e), 'yoq'); });
  };
  joy.onclick = function (e) {
    var b = e.target.closest('[data-v]'); if (b) { i = +b.getAttribute('data-v'); return chiz(); }
    if (e.target.id === 'asC') txt(csvYoz(varaqQatorlar(O, V, i)), nom + '.csv', 'text/csv');
    if (e.target.id === 'asXl') band(e.target, function () { yukla(new Blob([O.xlsx.yoz(V, function (S, k) { var x = Object.assign({}, S.K); x.$ = {}; try { return O.hisobla(x, k); } catch (er) { return ''; } })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), nom + '.xlsx'); });
  };
}

/* ================= Excel formulalari ================= */
function formula(joy) {
  joy.innerHTML = '<p>' + L('Yuklanmoqda…', 'Загрузка…', 'Loading…') + '</p>';
  ofis().then(function (O) {
    if (!joy.isConnected) return;
    var F = O.funksiyaIzoh, ru = {}; Object.keys(O.RUS).forEach(function (k) { if (!ru[O.RUS[k]]) ru[O.RUS[k]] = k; });
    var guruh = []; Object.keys(F).forEach(function (n) { if (guruh.indexOf(F[n].g) < 0) guruh.push(F[n].g); });
    joy.innerHTML = '<label class="as-maydon"><span>' + L('Qidirish: nima qilmoqchisiz?', 'Поиск: что нужно сделать?', 'Search: what do you want to do?') + '</span><input id="asQ" type="search" placeholder="' + L('yig‘indi, shart, sana, SUMIF', 'сумма, условие, дата, SUMIF', 'sum, condition, date, SUMIF') + '"></label>' +
      tanlov('asG', L('Bo‘lim', 'Раздел', 'Group'), [['', L('Hammasi', 'Все', 'All')]].concat(guruh.map(function (g) { return [g, g]; }))) + izoh(L('Izohlar o‘zbek tilida. Ruscha Excel’dagi nomi qavsda. Argumentlar ; bilan ajratiladi.', 'Пояснения на узбекском. В скобках — название в русском Excel. Аргументы разделяются ;.', 'Explanations are in Uzbek. The Russian Excel name is in brackets. Separate arguments with ;.')) + '<ul class="as-formulalar" id="asL"></ul>';
    function chiz() {
      var q = $('asQ').value.trim().toLowerCase().replace(/[ʻ’'`]/g, '‘'), g = $('asG').value;
      var l = Object.keys(F).filter(function (n) { return (!g || F[n].g === g) && (n + ' ' + (ru[n] || '') + ' ' + F[n].i).toLowerCase().indexOf(q) >= 0; });
      $('asL').innerHTML = l.length ? l.map(function (n) { return '<li><b>=' + E(n) + '(' + E(F[n].q) + ')</b>' + (ru[n] ? ' <small>(' + E(ru[n]) + ')</small>' : '') + '<span>' + E(F[n].i) + '</span></li>'; }).join('') : '<li><span>' + L('Topilmadi.', 'Не найдено.', 'Nothing found.') + '</span></li>';
    }
    $('asQ').oninput = chiz; $('asG').onchange = chiz; chiz();
  }).catch(function (e) { joy.innerHTML = '<div class="izoh yoq">' + E(H.xatoMatn(e)) + '</div>'; });
}

/* ================= Word faylni o‘qish ================= */
/* document.xml → bloklar: {p: matn, b: sarlavhami} yoki {j: qatorlar} */
function wordBloklar(xml) {
  var d = new DOMParser().parseFromString(xml, 'application/xml'), body = d.getElementsByTagName('w:body')[0];
  if (!body) throw new Error('docx');
  function matn(p) { var s = ''; Array.prototype.forEach.call(p.getElementsByTagName('*'), function (e) { var n = e.nodeName; if (n === 'w:t') s += e.textContent; else if (n === 'w:tab' && e.parentNode.nodeName === 'w:r') s += '\t'; else if (n === 'w:br') s += '\n'; }); return s; }
  var R = [];
  (function yur(el) {
    Array.prototype.forEach.call(el.childNodes, function (e) {
      if (e.nodeName === 'w:p') {
        var st = e.getElementsByTagName('w:pStyle')[0], s = st ? st.getAttribute('w:val') : '', t = matn(e);
        if (e.getElementsByTagName('w:numPr').length && t) t = '• ' + t;
        R.push({ p: t, b: /heading|sarlavha|title|^[1-9]$/i.test(s) });
      } else if (e.nodeName === 'w:tbl') {
        R.push({ j: Array.prototype.map.call(e.getElementsByTagName('w:tr'), function (tr) { return Array.prototype.map.call(tr.getElementsByTagName('w:tc'), function (tc) { return Array.prototype.map.call(tc.getElementsByTagName('w:p'), matn).join('\n'); }); }) });
      } else if (e.nodeName === 'w:sdt' || e.nodeName === 'w:sdtContent') yur(e);
    });
  })(body);
  return R;
}
function word(joy) {
  var matn = '', nom = '';
  joy.innerHTML = tanla('asF', '.docx', false, L('Word (.docx) faylni tanlang', 'Выберите файл Word (.docx)', 'Choose a Word (.docx) file')) +
    '<div id="asI" class="as" hidden><div class="as-qator">' + tugma('asC', L('Matnni nusxalash', 'Копировать текст', 'Copy the text'), '') + tugma('asS', L('Matn fayl qilib saqlash', 'Сохранить как текст', 'Save as text'), 'ikkinchi') + '</div><div id="asT" class="as-hujjat"></div>' + izoh(L('Matn va jadvallar ko‘rsatiladi. Rasmlar va bezaklar ko‘rsatilmaydi.', 'Показываются текст и таблицы. Картинки и оформление не показываются.', 'Text and tables are shown. Pictures and styling are not.')) + '</div>';
  $('asF').onchange = function () {
    var f = this.files[0]; this.value = ''; if (!f) return; $('asI').hidden = true; xabar(L('Ochilmoqda…', 'Открываем…', 'Opening…'));
    (async function () {
      var Z = window.FORMATLASH.ich, y = Z.zipOqi(await f.arrayBuffer()).filter(function (x) { return x.nom === 'word/document.xml'; })[0];
      if (!y) throw new Error('docx');
      var R = wordBloklar(new TextDecoder().decode(await Z.och(y)));
      if (!$('asI')) return;
      nom = H.nomsiz(f.name);
      matn = R.map(function (b) { return b.j ? b.j.map(function (q) { return q.join('\t'); }).join('\n') : b.p; }).join('\n').trim();
      $('asT').innerHTML = R.map(function (b) { return b.j ? '<div class="as-jadval"><table>' + b.j.map(function (q) { return '<tr>' + q.map(function (x) { return '<td>' + E(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>' : b.p ? (b.b ? '<h3>' + E(b.p) + '</h3>' : '<p>' + E(b.p) + '</p>') : ''; }).join('');
      $('asI').hidden = false; xabar(matn ? '' : L('Faylda matn topilmadi.', 'В файле нет текста.', 'No text in the file.'), matn ? '' : 'yoq');
    })().catch(function (e) { xabar(/parol/.test(e && e.message) ? L('Fayl parol bilan himoyalangan.', 'Файл защищён паролем.', 'The file is password protected.') : L('Bu fayl ochilmadi. Eski .doc bo‘lsa, Word’da .docx qilib saqlang.', 'Файл не открылся. Если это старый .doc, сохраните его как .docx.', 'The file did not open. If it is an old .doc, save it as .docx.'), 'yoq'); });
  };
  joy.onclick = function (e) { if (e.target.id === 'asC') H.nusxa(matn); if (e.target.id === 'asS') txt(matn, nom + '.txt'); };
}

/* ================= SQL maydoni ================= */
var NAMUNA_SQL = "CREATE TABLE oquvchilar (id INTEGER PRIMARY KEY, ism TEXT, sinf INTEGER, ball INTEGER);\nINSERT INTO oquvchilar (ism, sinf, ball) VALUES ('Ali', 7, 86), ('Madina', 8, 94), ('Jasur', 7, 72), ('Nilufar', 8, 88), ('Bekzod', 9, 65);";
function sql(joy) {
  var ishchi = null, kut = {}, raqam = 0;
  joy.innerHTML = izoh(L('Sinov bazasida «oquvchilar» jadvali bor: id, ism, sinf, ball. Buyruqlar brauzeringiz ichida, alohida oqimda ishlaydi.', 'В учебной базе есть таблица «oquvchilar»: id, ism, sinf, ball. Запросы выполняются в вашем браузере.', 'The practice database has a table “oquvchilar”: id, ism, sinf, ball. Queries run inside your browser.')) +
    matnMaydon('asM', L('SQL so‘rovi', 'SQL-запрос', 'SQL query'), 5) + '<div class="as-qator">' + tugma('asB', '▶ ' + L('Bajarish', 'Выполнить', 'Run'), '') + tugma('asQ', L('Bazani qaytadan boshlash', 'Сбросить базу', 'Reset the database'), 'ikkinchi') + '</div><div id="asN" class="as"></div>';
  $('asM').value = H.oqi('sql') || 'SELECT ism, ball FROM oquvchilar\nWHERE ball > 70\nORDER BY ball DESC;';
  function toxtat() { if (ishchi) ishchi.terminate(); ishchi = null; kut = {}; }
  function sora(x) {
    return new Promise(function (ok, yoq) {
      var id = ++raqam, t = setTimeout(function () { toxtat(); yoq(new Error('vaqt')); }, 20000);
      kut[id] = function (d) { clearTimeout(t); if (d.error) yoq(new Error(d.error)); else ok(d); };
      x.id = id; ishchi.postMessage(x);
    });
  }
  async function tayyorla() {
    if (ishchi) return;
    ishchi = new Worker('kutubxona/sqljs/worker.sql-wasm.js');
    ishchi.onmessage = function (e) { var f = kut[e.data.id]; delete kut[e.data.id]; if (f) f(e.data); };
    ishchi.onerror = function () { toxtat(); };
    await sora({ action: 'open' }); await sora({ action: 'exec', sql: NAMUNA_SQL });
  }
  $('asB').onclick = function () {
    var s = $('asM').value.trim(); if (!s) return; H.saqla('sql', s); $('asN').innerHTML = '';
    var b = this; b.disabled = true; xabar(L('Bajarilmoqda…', 'Выполняем…', 'Running…'));
    tayyorla().then(function () { return sora({ action: 'exec', sql: s }); }).then(function (d) {
      if (!$('asN')) return;
      var R = d.results || [];
      $('asN').innerHTML = R.map(function (r) { return jadval([r.columns].concat(r.values.slice(0, 200).map(function (q) { return q.map(function (x) { return x === null ? 'NULL' : x; }); }))) + izoh(L('Qatorlar: ', 'Строк: ', 'Rows: ') + r.values.length); }).join('');
      xabar(R.length ? '' : L('Bajarildi. Ko‘rsatadigan qator yo‘q.', 'Выполнено. Нет строк для показа.', 'Done. No rows to show.'), R.length ? '' : 'ok');
    }).catch(function (e) {
      xabar(e.message === 'vaqt' ? L('So‘rov juda uzoq ishladi va to‘xtatildi.', 'Запрос выполнялся слишком долго и остановлен.', 'The query took too long and was stopped.') : L('Xato: ', 'Ошибка: ', 'Error: ') + e.message, 'yoq');
    }).then(function () { b.disabled = false; });
  };
  $('asQ').onclick = function () { toxtat(); $('asN').innerHTML = ''; $('asB').disabled = false; xabar(L('Baza boshlang‘ich holatga qaytdi.', 'База сброшена.', 'The database was reset.'), 'ok'); };
}

/* ================= Kodni tartiblash va ranglash ================= */
function tartibla(B, til, kod) {
  if (til === 'json') return JSON.stringify(JSON.parse(kod), null, 2);
  var o = { indent_size: 2, max_preserve_newlines: 2, end_with_newline: true };
  return (til === 'js' ? B.js : til === 'css' ? B.css : B.html)(kod, o);
}
function tartib(joy) {
  joy.innerHTML = tanlov('asT', L('Kod turi', 'Тип кода', 'Code type'), [['js', 'JavaScript'], ['html', 'HTML'], ['css', 'CSS'], ['json', 'JSON']]) + matnMaydon('asM', L('Kodni qo‘ying', 'Вставьте код', 'Paste the code'), 7) +
    tugma('asB', L('Tartiblash va ranglash', 'Отформатировать и подсветить', 'Format and highlight')) + '<div id="asN" class="as" hidden><div id="asK"></div>' + tugma('asC', L('Nusxalash', 'Копировать', 'Copy'), '') + '</div>' + izoh(L('Python uchun tartiblash yo‘q: unda bo‘sh joylar ma’noni o‘zgartiradi.', 'Для Python форматирования нет: там отступы меняют смысл.', 'Python is not supported: its indentation changes the meaning.'));
  var mh = null;
  $('asB').onclick = function () {
    var til = $('asT').value, kod = $('asM').value; if (!kod.trim()) return xabar(L('Avval kodni qo‘ying.', 'Сначала вставьте код.', 'Paste the code first.'), 'yoq');
    band(this, async function () {
      if (!window.beautifier) await skript('kutubxona/beautify/beautifier.min.js');
      var n; try { n = tartibla(window.beautifier, til, kod); } catch (e) { return xabar(til === 'json' ? L('JSON noto‘g‘ri yozilgan: ', 'Ошибка в JSON: ', 'Invalid JSON: ') + e.message : L('Bu kodni tartiblab bo‘lmadi.', 'Не удалось отформатировать этот код.', 'Could not format this code.'), 'yoq'); }
      if (!$('asN')) return;
      $('asN').hidden = false; mh = window.MUHARRIR($('asK'), { id: 'asKod', til: til === 'json' ? 'js' : til, qiymat: n }); xabar('');
    });
  };
  $('asC').onclick = function () { H.nusxa(mh.ol()); };
}

/* ================= Kalkulyator ================= */
/* eval ishlatilmaydi: ifoda o‘zimiz o‘qiymiz. Burchaklar — gradusda */
function hisob(s) {
  var t = String(s).toLowerCase().replace(/,/g, '.').replace(/×/g, '*').replace(/÷|:/g, '/').replace(/−|–/g, '-').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\s+/g, '');
  var p = 0, FN = { sin: function (x) { return Math.sin(x * Math.PI / 180); }, cos: function (x) { return Math.cos(x * Math.PI / 180); }, tg: function (x) { return Math.tan(x * Math.PI / 180); }, tan: function (x) { return Math.tan(x * Math.PI / 180); }, sqrt: Math.sqrt, ln: Math.log, log: Math.log10, abs: Math.abs };
  function bor(c) { if (t[p] === c) { p++; return true; } return false; }
  function ifoda() { var a = had(); for (;;) { if (bor('+')) a += had(); else if (bor('-')) a -= had(); else return a; } }
  function had() { var a = ishora(); for (;;) { if (bor('*')) a *= ishora(); else if (bor('/')) a /= ishora(); else if (p < t.length && /[a-z(]/.test(t[p])) a *= ishora(); else return a; } }
  function ishora() { if (bor('-')) return -ishora(); if (bor('+')) return ishora(); var a = atom(); for (;;) { if (bor('!')) { if (a < 0 || a > 170 || a % 1) throw new Error('!'); for (var f = 1, i = 2; i <= a; i++) f *= i; a = f; } else if (bor('%')) a /= 100; else break; } if (bor('^')) a = Math.pow(a, ishora()); return a; }
  function atom() {
    var m = /^(\d+(\.\d*)?|\.\d+)/.exec(t.slice(p)); if (m) { p += m[0].length; return +m[0]; }
    if (bor('(')) { var a = ifoda(); if (!bor(')') && p < t.length) throw new Error(')'); return a; }
    m = /^[a-z]+/.exec(t.slice(p)); if (!m) throw new Error('?');
    if (m[0].indexOf('pi') === 0) { p += 2; return Math.PI; }
    if (FN.hasOwnProperty(m[0])) { p += m[0].length; return FN[m[0]](atom()); }
    if (m[0][0] === 'e') { p++; return Math.E; }
    throw new Error('?');
  }
  var v = ifoda(); if (p < t.length || !isFinite(v)) throw new Error('?');
  return +v.toPrecision(12);
}
function kalkulyator(joy) {
  var TUG = ['sin(', 'cos(', 'tg(', 'log(', 'ln(', '√(', 'x^', 'n!', '(', ')', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', ',', 'π', '='];
  joy.innerHTML = '<input id="asM" class="as-ekran" inputmode="none" autocomplete="off" aria-label="' + L('Ifoda', 'Выражение', 'Expression') + '"><output id="asN" class="as-javob" aria-live="polite">0</output><div class="as-qator"><button type="button" class="tugma ikkinchi" data-k="C">' + L('Tozalash', 'Очистить', 'Clear') + '</button><button type="button" class="tugma ikkinchi" data-k="⌫">⌫</button></div><div class="as-klav">' + TUG.map(function (t) { return '<button type="button" data-k="' + t + '"' + (t === '=' ? ' class="teng"' : '') + '>' + (t === 'x^' ? 'xʸ' : t.replace('(', t.length > 1 ? '' : '(')) + '</button>'; }).join('') + '</div>' + izoh(L('Burchaklar gradusda hisoblanadi.', 'Углы считаются в градусах.', 'Angles are in degrees.'));
  var m = $('asM');
  function javob(yakun) { if (!m.value) { $('asN').textContent = '0'; return; } try { $('asN').textContent = String(hisob(m.value)).replace('.', ','); } catch (e) { $('asN').textContent = yakun ? L('Ifoda noto‘g‘ri', 'Ошибка в выражении', 'Invalid expression') : '…'; } }
  m.oninput = function () { javob(false); };
  m.onkeydown = function (e) { if (e.key === 'Enter') javob(true); };
  joy.onclick = function (e) {
    var b = e.target.closest('[data-k]'); if (!b) return; var k = b.getAttribute('data-k');
    if (k === '=') return javob(true);
    if (k === 'C') m.value = ''; else if (k === '⌫') m.value = m.value.replace(/(sin\(|cos\(|tg\(|log\(|ln\(|√\(|.)$/, ''); else m.value += k === 'x^' ? '^' : k === 'n!' ? '!' : k;
    javob(false);
  };
}

/* ================= SVG → PNG ================= */
function svgPng(svg, nom) {
  var m = /width="(\d+)" height="(\d+)"/.exec(svg), w = +m[1], h = +m[2], k = Math.min(2, 4000 / Math.max(w, h)), im = new Image(), u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  im.onload = function () { var c = H.kanvas(Math.round(w * k), Math.round(h * k)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(function (b) { yukla(b, nom + '.png'); }, 'image/png'); };
  im.onerror = function () { URL.revokeObjectURL(u); xabar(L('Rasm yasab bo‘lmadi.', 'Не удалось создать картинку.', 'Could not make the picture.'), 'yoq'); };
  im.src = u;
}
function svgBosh(w, h) { return '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" font-family="Arial,sans-serif"><rect width="' + w + '" height="' + h + '" fill="#ffffff"/>'; }
/* Matnni qatorlarga bo‘lish (SVG o‘zi bo‘lmaydi) */
function boling(t, n, max) {
  var r = [], q = '';
  String(t).split(/\s+/).forEach(function (s) { while (s.length > n) { if (q) { r.push(q); q = ''; } r.push(s.slice(0, n)); s = s.slice(n); } if (!s) return; if (!q) q = s; else if (q.length + s.length < n) q += ' ' + s; else { r.push(q); q = s; } });
  if (q) r.push(q);
  if (max && r.length > max) { r = r.slice(0, max); r[max - 1] += '…'; }
  return r.length ? r : [''];
}
function yozuv(x, y, qatorlar, o) { return qatorlar.map(function (t, i) { return '<text x="' + x + '" y="' + (y + i * Math.round(o.sz * 1.3)) + '" font-size="' + o.sz + '" fill="' + o.rang + '"' + (o.q ? ' font-weight="bold"' : '') + ' text-anchor="' + (o.a || 'start') + '">' + E(t) + '</text>'; }).join(''); }
var RANG = ['#2563eb', '#0d9488', '#d97706', '#be185d', '#7c3aed', '#15803d', '#dc2626', '#0369a1'];

/* ================= Fikrlar xaritasi ================= */
/* Har qator — bitta fikr; oldidagi bo‘sh joy (yoki -) uni yuqoridagining ichiga qo‘yadi */
function daraxt(matn) {
  var ildiz = null, iz = [];
  String(matn).replace(/\t/g, '  ').split('\n').forEach(function (q) {
    if (!q.trim()) return;
    var m = /^(\s*)((?:-\s*)*)(.*)$/.exec(q), d = m[1].length + 2 * (m[2].match(/-/g) || []).length, t = { t: m[3].trim() || '…', b: [], d: d };
    if (!ildiz) { ildiz = t; iz = [t]; return; }
    while (iz.length > 1 && iz[iz.length - 1].d >= d) iz.pop();
    iz[iz.length - 1].b.push(t); iz.push(t);
  });
  return ildiz;
}
function xaritaSvg(ildiz) {
  var QADAM = 210, ENI = 170;
  function olcha(t) { t.q = boling(t.t, 20, 4); t.h = t.q.length * 17 + 18; var s = t.b.reduce(function (a, c) { return a + olcha(c); }, 0); t.s = Math.max(t.h + 10, s); return t.s; }
  olcha(ildiz);
  var ong = [], chap = [], jami = ildiz.b.reduce(function (a, c) { return a + c.s; }, 0), yig = 0;
  ildiz.b.forEach(function (c) { if (ildiz.b.length > 1 && yig >= jami / 2) chap.push(c); else ong.push(c); yig += c.s; });
  function chuqur(l) { return l.reduce(function (m, c) { return Math.max(m, 1 + chuqur(c.b)); }, 0); }
  var cl = chuqur(chap), cr = chuqur(ong), sm = function (l) { return l.reduce(function (a, c) { return a + c.s; }, 0); };
  var H0 = Math.max(sm(ong), sm(chap), ildiz.h) + 40, W = (cl + cr) * QADAM + ENI + 40, x0 = 20 + cl * QADAM, y0 = H0 / 2, chiziq = '', quti = '';
  function qutiyoz(t, x, y, rang, bosh) { quti += '<rect x="' + x + '" y="' + (y - t.h / 2) + '" width="' + ENI + '" height="' + t.h + '" rx="12" fill="' + (bosh ? rang : '#fff') + '" stroke="' + rang + '" stroke-width="2"/>' + yozuv(x + ENI / 2, y - t.h / 2 + 22, t.q, { sz: 13, rang: bosh ? '#fff' : '#0f172a', a: 'middle', q: bosh }); }
  function yoy(l, x, y, tomon, rang) {
    var yuqori = y - sm(l) / 2;
    l.forEach(function (c, i) {
      var r = rang || RANG[(i + (tomon > 0 ? 0 : ong.length)) % RANG.length], cy = yuqori + c.s / 2, cx = x + tomon * QADAM, a = tomon > 0 ? x + ENI : x, b = tomon > 0 ? cx : cx + ENI, o = (a + b) / 2;
      chiziq += '<path d="M' + a + ' ' + y + ' C' + o + ' ' + y + ' ' + o + ' ' + cy + ' ' + b + ' ' + cy + '" fill="none" stroke="' + r + '" stroke-width="2.5"/>';
      qutiyoz(c, cx, cy, r); yoy(c.b, cx, cy, tomon, r); yuqori += c.s;
    });
  }
  yoy(ong, x0, y0, 1); yoy(chap, x0, y0, -1); qutiyoz(ildiz, x0, y0, '#0f172a', true);
  return svgBosh(W, Math.round(H0)) + chiziq + quti + '</svg>';
}
function xarita(joy) {
  joy.innerHTML = matnMaydon('asM', L('Birinchi qator — asosiy mavzu. Ostidagi fikr oldiga bitta -, uning ichidagiga ikkita -- qo‘ying.', 'Первая строка — главная тема. Перед идеей ставьте -, перед вложенной --.', 'The first line is the main topic. Put - before an idea and -- before a sub-idea.'), 9) +
    '<div id="asN" class="as-chizma"></div>' + tugma('asB', L('Rasm qilib yuklab olish', 'Скачать картинкой', 'Download as a picture'));
  $('asM').value = H.oqi('xarita') || L('Kompyuter\n- Qurilmalar\n-- Protsessor\n-- Xotira\n- Dasturlar\n-- Word\n-- Excel\n- Internet', 'Компьютер\n- Устройства\n-- Процессор\n-- Память\n- Программы\n-- Word\n-- Excel\n- Интернет', 'Computer\n- Hardware\n-- Processor\n-- Memory\n- Software\n-- Word\n-- Excel\n- Internet');
  var svg = '';
  function chiz() { H.saqla('xarita', $('asM').value); var d = daraxt($('asM').value); svg = d ? xaritaSvg(d) : ''; $('asN').innerHTML = svg; $('asB').disabled = !svg; }
  $('asM').oninput = chiz; chiz();
  $('asB').onclick = function () { svgPng(svg, 'fikrlar-xaritasi'); };
}

/* ================= Infografika ================= */
function infoSvg(tur, sarlavha, matn, rang) {
  var L0 = String(matn).split('\n').map(function (q) { var a = q.split('|'); return [a[0].trim(), (a[1] || '').trim()]; }).filter(function (q) { return q[0] || q[1]; }).slice(0, 10);
  if (!L0.length) return '';
  var W = 800, S = boling(sarlavha || ' ', 34, 3), y = 50 + S.length * 44, t = '';
  if (tur === 'son') L0.forEach(function (q, i) {
    var x = 30 + (i % 2) * 375, yy = y + Math.floor(i / 2) * 170, r = RANG[(rang + i) % RANG.length];
    t += '<rect x="' + x + '" y="' + yy + '" width="365" height="155" rx="18" fill="' + r + '"/>' + yozuv(x + 182, yy + 66, boling(q[0], 12, 1), { sz: 48, rang: '#fff', q: 1, a: 'middle' }) + yozuv(x + 182, yy + 100, boling(q[1], 34, 2), { sz: 19, rang: '#fff', a: 'middle' });
  }), y += Math.ceil(L0.length / 2) * 170;
  else if (tur === 'qadam') L0.forEach(function (q, i) {
    var r = RANG[(rang + i) % RANG.length], nom = boling(q[0], 44, 2), iz = q[1] ? boling(q[1], 58, 3) : [], h = Math.max(80, nom.length * 28 + iz.length * 23 + 26);
    if (i < L0.length - 1) t += '<line x1="62" y1="' + (y + 52) + '" x2="62" y2="' + (y + h + 4) + '" stroke="#cbd5e1" stroke-width="4"/>';
    t += '<circle cx="62" cy="' + (y + 28) + '" r="24" fill="' + r + '"/>' + yozuv(62, y + 36, [String(i + 1)], { sz: 22, rang: '#fff', q: 1, a: 'middle' }) + yozuv(108, y + 28, nom, { sz: 23, rang: '#0f172a', q: 1 }) + (iz.length ? yozuv(108, y + 28 + nom.length * 28, iz, { sz: 18, rang: '#475569' }) : '');
    y += h;
  });
  else {
    var son = L0.map(function (q) { return Math.max(0, parseFloat(String(q[1]).replace(/\s/g, '').replace(',', '.')) || 0); }), max = Math.max.apply(null, son) || 1;
    L0.forEach(function (q, i) {
      var en = Math.max(4, Math.round(son[i] / max * 600));
      t += yozuv(30, y + 16, boling(q[0], 60, 1), { sz: 19, rang: '#0f172a' }) + '<rect x="30" y="' + (y + 26) + '" width="' + en + '" height="30" rx="8" fill="' + RANG[(rang + i) % RANG.length] + '"/>' + yozuv(30 + en + 10, y + 48, boling(q[1], 14, 1), { sz: 19, rang: '#0f172a', q: 1 });
      y += 76;
    });
  }
  return svgBosh(W, y + 50) + '<rect width="800" height="10" fill="' + RANG[rang % RANG.length] + '"/>' + yozuv(400, 64, S, { sz: 36, rang: '#0f172a', q: 1, a: 'middle' }) + t + yozuv(770, y + 34, ['propc.uz'], { sz: 14, rang: '#94a3b8', a: 'end' }) + '</svg>';
}
function infografika(joy) {
  var d = H.oqi('info') || {};
  var NAMUNA = { son: '86%|o‘quvchi mashqni bajardi\n24|ta dars o‘tildi\n3|ta loyiha tayyor\n5|yulduzli baho', qadam: 'Mavzuni tanlang|Qiziqarli va foydali bo‘lsin\nMa’lumot to‘plang|Ishonchli manbalardan\nReja tuzing\nTaqdim eting', ustun: 'Python|45\nScratch|30\nWeb|25' };
  joy.innerHTML = tanlov('asT', L('Turi', 'Тип', 'Type'), [['son', L('Katta raqamlar', 'Большие цифры', 'Big numbers')], ['qadam', L('Bosqichlar', 'Этапы', 'Steps')], ['ustun', L('Taqqoslash (ustunlar)', 'Сравнение (столбцы)', 'Comparison (bars)')]]) +
    tanlov('asC', L('Rang', 'Цвет', 'Colour'), [['0', L('Ko‘k', 'Синий', 'Blue')], ['1', L('Yashil', 'Зелёный', 'Green')], ['2', L('To‘q sariq', 'Оранжевый', 'Orange')], ['4', L('Binafsha', 'Фиолетовый', 'Purple')]]) +
    '<label class="as-maydon"><span>' + L('Sarlavha', 'Заголовок', 'Title') + '</span><input id="asS" maxlength="100"></label>' + matnMaydon('asM', L('Har qatorga bittadan: chap qismi | o‘ng qismi', 'По одному в строке: слева | справа', 'One per line: left | right'), 6) + '<div id="asN" class="as-chizma sigsin"></div>' + tugma('asB', L('Rasm qilib yuklab olish', 'Скачать картинкой', 'Download as a picture'));
  var svg = '';
  $('asT').value = d.tur || 'son'; $('asC').value = d.rang || '0'; $('asS').value = d.s !== undefined ? d.s : L('Bizning natijalar', 'Наши результаты', 'Our results'); $('asM').value = d.m || NAMUNA[$('asT').value];
  function chiz() { svg = infoSvg($('asT').value, $('asS').value, $('asM').value, +$('asC').value); $('asN').innerHTML = svg; $('asB').disabled = !svg; }
  joy.oninput = joy.onchange = function (e) {
    if (e.target.id === 'asT' && (!$('asM').value.trim() || Object.keys(NAMUNA).some(function (k) { return NAMUNA[k] === $('asM').value; }))) $('asM').value = NAMUNA[$('asT').value];
    H.saqla('info', { tur: $('asT').value, rang: $('asC').value, s: $('asS').value, m: $('asM').value }); chiz();
  };
  chiz();
  $('asB').onclick = function () { svgPng(svg, 'infografika'); };
}

/* ================= Ovoz yozish va aytib yozdirish ================= */
function ovoz(joy) {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, yozgich = null, oqim = null, tanish = null, tinglayapti = false, boshi = 0, soat = null;
  /* Obunasiz kuniga 1 marta: bitta yozuv yoki bitta aytib yozdirish (shu sahifada to‘xtatib davom ettirsa bo‘ladi) */
  var diktovka = 'diktovka-' + Date.now();
  joy.innerHTML = '<h2 class="bolim-yorliq">' + L('1. Ovoz yozib olish', '1. Запись голоса', '1. Record your voice') + '</h2>' + izoh(L('Yozuv faqat shu qurilmada qoladi. Brauzer mikrofonga ruxsat so‘raydi.', 'Запись остаётся только на этом устройстве. Браузер спросит доступ к микрофону.', 'The recording stays on this device. The browser will ask for the microphone.')) +
    tugma('asB', '🎙 ' + L('Yozishni boshlash', 'Начать запись', 'Start recording')) + '<audio id="asA" controls hidden></audio>' + tugma('asY', L('Yozuvni yuklab olish', 'Скачать запись', 'Download the recording'), 'ikkinchi') +
    '<h2 class="bolim-yorliq">' + L('2. Aytib yozdirish (ovozdan matn)', '2. Диктовка (голос в текст)', '2. Dictation (voice to text)') + '</h2><div class="izoh">' + L('Bu qism brauzerning o‘z xizmatidan foydalanadi: ovozingiz tanish uchun Google yoki Apple serveriga yuborilishi mumkin. O‘zbek tili hamma telefonda ishlamaydi.', 'Здесь работает служба самого браузера: голос может отправляться на серверы Google или Apple. Узбекский работает не на всех телефонах.', 'This uses the browser’s own service: your voice may be sent to Google or Apple servers. Uzbek does not work on every phone.') + '</div>' +
    (SR ? tanlov('asT', L('Qaysi tilda gapirasiz?', 'На каком языке говорите?', 'Which language do you speak?'), [['uz-UZ', 'O‘zbekcha'], ['ru-RU', 'Русский'], ['en-US', 'English']]) + tugma('asG', '🗣 ' + L('Aytib yozdirishni boshlash', 'Начать диктовку', 'Start dictation')) + matnMaydon('asM', L('Matn', 'Текст', 'Text'), 7) + '<div class="as-qator">' + tugma('asC', L('Nusxalash', 'Копировать', 'Copy'), '') + tugma('asS', L('Fayl qilib saqlash', 'Сохранить файлом', 'Save as file'), 'ikkinchi') + '</div>' : '<div class="izoh yoq">' + L('Bu brauzer ovozni matnga aylantira olmaydi. Chrome’da oching.', 'Этот браузер не умеет переводить голос в текст. Откройте в Chrome.', 'This browser cannot turn speech into text. Open it in Chrome.') + '</div>');
  $('asY').hidden = true;
  var yozuvFayl = null, kengaytma = 'webm';
  function mikYop() { if (oqim) oqim.getTracks().forEach(function (t) { t.stop(); }); oqim = null; clearInterval(soat); }
  function tinglashTugadi() { tinglayapti = false; if (tanish) { try { tanish.stop(); } catch (e) {} } tanish = null; if ($('asG')) $('asG').textContent = '🗣 ' + L('Aytib yozdirishni boshlash', 'Начать диктовку', 'Start dictation'); }
  /* Boshqa sahifaga o‘tilsa mikrofon o‘chadi */
  function ketdi() { window.removeEventListener('hashchange', ketdi); if (yozgich && yozgich.state !== 'inactive') yozgich.stop(); mikYop(); tinglashTugadi(); }
  window.addEventListener('hashchange', ketdi);
  $('asB').onclick = function () {
    var b = this;
    if (yozgich && yozgich.state === 'recording') { yozgich.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) return xabar(L('Bu brauzer ovoz yozolmaydi. Chrome yoki Safari’da oching.', 'Этот браузер не записывает голос. Откройте в Chrome или Safari.', 'This browser cannot record. Open it in Chrome or Safari.'), 'yoq');
    var yozuvKalit = 'yozuv-' + Date.now();
    if (!H.mumkin('ovoz', yozuvKalit)) return;
    tinglashTugadi(); b.disabled = true;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
      b.disabled = false; if (!b.isConnected) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      oqim = s; var q = []; yozgich = new MediaRecorder(s);
      yozgich.ondataavailable = function (e) { if (e.data.size) q.push(e.data); };
      yozgich.onstop = function () {
        mikYop(); var tur = yozgich.mimeType || (q[0] && q[0].type) || 'audio/webm'; kengaytma = /mp4|aac/.test(tur) ? 'm4a' : /ogg/.test(tur) ? 'ogg' : 'webm';
        yozuvFayl = new Blob(q, { type: tur }); if (!b.isConnected) return;
        $('asA').src = URL.createObjectURL(yozuvFayl); $('asA').hidden = false; $('asY').hidden = false; b.textContent = '🎙 ' + L('Qaytadan yozish', 'Записать заново', 'Record again'); xabar(L('Yozib olindi. Tinglab ko‘ring.', 'Записано. Послушайте.', 'Recorded. Have a listen.'), 'ok');
      };
      yozgich.start(); H.yozildi('ovoz', yozuvKalit); boshi = Date.now(); $('asA').hidden = true; $('asY').hidden = true; xabar('');
      var vaqt = function () { var n = Math.floor((Date.now() - boshi) / 1000); b.textContent = '■ ' + L('To‘xtatish', 'Остановить', 'Stop') + ' ' + Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }; vaqt(); soat = setInterval(vaqt, 500);
    }, function () { b.disabled = false; xabar(L('Mikrofonga ruxsat berilmadi. Brauzer sozlamasidan ruxsat bering.', 'Нет доступа к микрофону. Разрешите его в настройках браузера.', 'Microphone access was refused. Allow it in browser settings.'), 'yoq'); });
  };
  $('asY').onclick = function () { yukla(yozuvFayl, 'ovoz.' + kengaytma); };
  if (!SR) return;
  $('asG').onclick = function () {
    if (tinglayapti) return tinglashTugadi();
    if (!H.mumkin('ovoz', diktovka)) return;
    if (yozgich && yozgich.state === 'recording') yozgich.stop();
    var asos = $('asM').value, bosh = Date.now();
    tanish = new SR(); tanish.lang = $('asT').value; tanish.continuous = true; tanish.interimResults = true;
    tanish.onresult = function (e) { var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + (e.results[i].isFinal ? ' ' : ''); H.yozildi('ovoz', diktovka); if ($('asM')) $('asM').value = (asos ? asos.replace(/\s*$/, ' ') : '') + t; };
    tanish.onerror = function (e) { if (e.error === 'no-speech' || e.error === 'aborted') return; tinglashTugadi(); xabar(e.error === 'language-not-supported' ? L('Bu telefon tanlangan tilni tanimaydi. Boshqa tilni tanlang.', 'Этот телефон не распознаёт выбранный язык.', 'This phone does not recognise that language.') : e.error === 'not-allowed' ? L('Mikrofonga ruxsat berilmadi.', 'Нет доступа к микрофону.', 'Microphone access was refused.') : L('Ovoz tanilmadi. Internetni tekshirib, qayta urinib ko‘ring.', 'Не удалось распознать. Проверьте интернет.', 'Recognition failed. Check your internet.'), 'yoq'); };
    /* brauzer jimlikda o‘zi to‘xtaydi: foydalanuvchi to‘xtatmaguncha davom etadi */
    tanish.onend = function () { if (!tinglayapti) return; if (Date.now() - bosh < 1000) return tinglashTugadi(); asos = $('asM') ? $('asM').value : asos; bosh = Date.now(); try { tanish.start(); } catch (e) { tinglashTugadi(); } };
    try { tanish.start(); tinglayapti = true; this.textContent = '■ ' + L('To‘xtatish', 'Остановить', 'Stop'); xabar(L('Gapiring…', 'Говорите…', 'Speak…')); } catch (e) { tinglashTugadi(); }
  };
  joy.onclick = function (e) { if (e.target.id === 'asC') H.nusxa($('asM').value); if (e.target.id === 'asS') txt($('asM').value, 'matn.txt'); };
}

window.ASBOBLAR2 = { pdfrasm: pdfrasm, pdfsiq: pdfsiq, excel: excel, formula: formula, word: word, sql: sql, tartib: tartib, kalkulyator: kalkulyator, xarita: xarita, infografika: infografika, ovoz: ovoz,
  ich: { rgba: rgba, pdfRasmlari: pdfRasmlari, csvOqi: csvOqi, csvYoz: csvYoz, varaqQil: varaqQil, varaqQatorlar: varaqQatorlar, wordBloklar: wordBloklar, hisob: hisob, daraxt: daraxt, xaritaSvg: xaritaSvg, infoSvg: infoSvg, tartibla: tartibla, NAMUNA_SQL: NAMUNA_SQL } };
})();
