/* #/tahlil — jadvaldan statistika va diagramma; #/sxema — tadqiqot sxemasi va jadval; #/jurnal — jurnal qidirish.
   Hamma hisob brauzerda bajariladi, ma’lumot hech qayerga yuborilmaydi (jurnal qidiruvi Crossref’ga so‘rov yuboradi).
   Bo‘sh kataklar hisobdan chiqariladi: hech qanday qiymat o‘ylab to‘ldirilmaydi. */
(function () {
  'use strict';
  TIL.qosh({
    'Ma’lumot tahlili': ['Анализ данных', 'Data analysis'],
    'Excel’dan jadvalni nusxalab qo‘ying yoki fayl tanlang (CSV, TXT, XLSX). Ma’lumot qurilmangizdan chiqmaydi.': ['Вставьте таблицу из Excel или выберите файл (CSV, TXT, XLSX). Данные не покидают устройство.', 'Paste a table from Excel or choose a file (CSV, TXT, XLSX). Your data stays on your device.'],
    'Jadval': ['Таблица', 'Table'],
    'Fayl tanlash': ['Выбрать файл', 'Choose a file'],
    'Birinchi qator — ustun nomlari': ['Первая строка — названия столбцов', 'First row is column names'],
    'Tahlil qilish': ['Анализировать', 'Analyse'],
    'Namuna raqamlar bilan sinash': ['Попробовать на примере', 'Try with sample numbers'],
    'Namuna raqamlar o‘ylab topilgan: faqat sahifani ko‘rish uchun.': ['Примерные числа выдуманы: только для просмотра страницы.', 'The sample numbers are made up, only to show the page.'],
    'Kamida 2 qator va 1 ustun kerak.': ['Нужно хотя бы 2 строки и 1 столбец.', 'At least 2 rows and 1 column are needed.'],
    'Eski XLS fayl ochilmaydi. Excel’da «XLSX» qilib saqlang yoki jadvalni nusxalab qo‘ying.': ['Старый XLS не открывается. Сохраните в Excel как «XLSX» или вставьте таблицу.', 'Old XLS files cannot be opened. Save as XLSX in Excel or paste the table.'],
    'Faylni o‘qib bo‘lmadi. Jadvalni nusxalab qo‘ying.': ['Не удалось прочитать файл. Вставьте таблицу.', 'Could not read the file. Paste the table instead.'],
    'Fayl juda katta (3 MB gacha).': ['Файл слишком большой (до 3 МБ).', 'The file is too big (up to 3 MB).'],
    'Faqat birinchi 5000 qator va 30 ustun olindi.': ['Взяты только первые 5000 строк и 30 столбцов.', 'Only the first 5000 rows and 30 columns were used.'],
    '{0} qator, {1} ustun. Bo‘sh kataklar hisobga olinmaydi.': ['Строк: {0}, столбцов: {1}. Пустые ячейки не учитываются.', '{0} rows, {1} columns. Empty cells are not counted.'],
    'Raqamli ustunlar': ['Числовые столбцы', 'Numeric columns'],
    'Ko‘rsatkich': ['Показатель', 'Measure'],
    'Soni': ['Количество', 'Count'],
    'Bo‘sh yoki raqam emas': ['Пусто или не число', 'Empty or not a number'],
    'O‘rtacha': ['Среднее', 'Mean'],
    'Mediana': ['Медиана', 'Median'],
    'Moda': ['Мода', 'Mode'],
    'Eng kichik': ['Минимум', 'Minimum'],
    'Eng katta': ['Максимум', 'Maximum'],
    'Standart og‘ish': ['Стандартное отклонение', 'Standard deviation'],
    'Dispersiya': ['Дисперсия', 'Variance'],
    'yo‘q': ['нет', 'none'],
    'Matnli ustunlar (takrorlanish)': ['Текстовые столбцы (частоты)', 'Text columns (frequencies)'],
    'Qiymat': ['Значение', 'Value'],
    'Ulushi': ['Доля', 'Share'],
    'Korrelyatsiya': ['Корреляция', 'Correlation'],
    'r −1 dan 1 gacha. |r| 0,3 dan kichik — kuchsiz, 0,7 dan katta — kuchli bog‘liqlik. Bog‘liqlik sabab degani emas.': ['r от −1 до 1. |r| меньше 0,3 — слабая связь, больше 0,7 — сильная. Связь не означает причину.', 'r runs from −1 to 1. |r| below 0.3 is weak, above 0.7 is strong. Correlation is not causation.'],
    'Regressiya (chiziqli)': ['Регрессия (линейная)', 'Regression (linear)'],
    'X ustuni': ['Столбец X', 'X column'],
    'Y ustuni': ['Столбец Y', 'Y column'],
    'Hisoblash uchun kamida 3 juft raqam kerak.': ['Нужно хотя бы 3 пары чисел.', 'At least 3 pairs of numbers are needed.'],
    'Diagrammalar': ['Диаграммы', 'Charts'],
    'PNG yuklab olish': ['Скачать PNG', 'Download PNG'],
    'SVG yuklab olish': ['Скачать SVG', 'Download SVG'],
    'Diagrammani yuklab olish': ['Скачать диаграмму', 'Download the chart'],
    'PNG yasab bo‘lmadi. SVG’ni yuklab oling.': ['Не удалось создать PNG. Скачайте SVG.', 'Could not make a PNG. Download the SVG.'],
    'Hisobotni Word’ga yuklab olish': ['Скачать отчёт в Word', 'Download the report as Word'],
    'Fayl tayyor: {0}': ['Файл готов: {0}', 'File ready: {0}'],
    'Sxema va jadval': ['Схема и таблица', 'Diagram and table'],
    'Har qatorga bitta qadam yozing. Savol (?) bilan tugasa, romb bo‘ladi.': ['По одному шагу в строке. Если строка заканчивается «?», будет ромб.', 'One step per line. A line ending in “?” becomes a diamond.'],
    'Sxema qadamlari': ['Шаги схемы', 'Diagram steps'],
    'Yo‘nalishi': ['Направление', 'Direction'],
    'Yuqoridan pastga': ['Сверху вниз', 'Top to bottom'],
    'Chapdan o‘ngga': ['Слева направо', 'Left to right'],
    'Jadval tuzish': ['Создать таблицу', 'Build a table'],
    'Har qator — jadvalning bir qatori; kataklarni | belgisi bilan ajrating. Birinchi qator sarlavha bo‘ladi.': ['Каждая строка — строка таблицы; ячейки разделяйте знаком |. Первая строка — заголовок.', 'Each line is a table row; separate cells with |. The first line is the header.'],
    'Word jadvalini yuklab olish': ['Скачать таблицу в Word', 'Download the table as Word'],
    'Jurnal qidirish': ['Поиск журналов', 'Journal finder'],
    'Jurnal nomi yoki ISSN raqami': ['Название журнала или ISSN', 'Journal name or ISSN'],
    'Qidirish': ['Найти', 'Search'],
    'So‘rov Crossref xizmatiga yuboriladi. Crossref’da borligi jurnalning sifatini yoki OAK ro‘yxatidaligini anglatmaydi.': ['Запрос отправляется в Crossref. Наличие в Crossref не говорит о качестве журнала и о списке ВАК.', 'The query goes to Crossref. Being in Crossref says nothing about quality or about the OAK list.'],
    'ISSN noto‘g‘ri yozilgan: tekshirish raqami mos kelmadi.': ['ISSN записан неверно: не сходится контрольная цифра.', 'That ISSN is wrong: the check digit does not match.'],
    'Qidirilmoqda…': ['Ищем…', 'Searching…'],
    'Hech narsa topilmadi.': ['Ничего не найдено.', 'Nothing found.'],
    'Qidiruv ishlamadi. Internetni tekshirib, qayta urinib ko‘ring.': ['Поиск не сработал. Проверьте интернет и попробуйте снова.', 'Search failed. Check your connection and try again.'],
    'Nashriyot': ['Издатель', 'Publisher'],
    'Rasmiy ro‘yxatlar': ['Официальные списки', 'Official lists'],
    'OAK: dissertatsiya natijalari uchun tavsiya etilgan nashrlar ro‘yxati shu saytda.': ['ВАК Узбекистана: список рекомендованных изданий на этом сайте.', 'OAK of Uzbekistan: the list of recommended journals is on this site.'],
    'DOAJ: ochiq kirishli jurnallar katalogi.': ['DOAJ: каталог журналов открытого доступа.', 'DOAJ: directory of open access journals.'],
    'Manzillar 2026-yil 27-dekabrda qidiruv orqali tekshirildi.': ['Адреса проверены поиском 27.12.2026.', 'Addresses checked by search on 27 December 2026.'],
    'Shubhali jurnal belgilari': ['Признаки сомнительного журнала', 'Warning signs of a questionable journal'],
    'To‘lasangiz bir necha kunda chiqarishni va’da qiladi.': ['Обещает напечатать за несколько дней после оплаты.', 'Promises publication within days once you pay.'],
    'Taqriz (retsenziya) qanday o‘tishi yozilmagan.': ['Не описано рецензирование.', 'Peer review is not described.'],
    'Tahririyat a’zolari va manzilini tekshirib bo‘lmaydi.': ['Редколлегию и адрес нельзя проверить.', 'The editors and address cannot be checked.'],
    'Har qanday sohadagi maqolani qabul qiladi.': ['Принимает статьи по любой тематике.', 'Accepts articles on any subject.'],
    'Manbasi noma’lum «impakt-faktor» ko‘rsatadi.': ['Указывает «импакт-фактор» из неизвестного источника.', 'Shows an “impact factor” from an unknown source.'],
    'So‘ramagan bo‘lsangiz ham taklif xati yuboradi.': ['Присылает приглашения без запроса.', 'Sends invitations you did not ask for.'],
    'Hech bir sayt maqolaning qabul qilinishini kafolatlay olmaydi. Konferensiyalarni hozircha qidirib bo‘lmaydi.': ['Ни один сайт не гарантирует принятие статьи. Поиск конференций пока недоступен.', 'No site can guarantee acceptance. Conference search is not available yet.'],
    'Bosh sahifa': ['Главная', 'Home'],
    'Ilmiy ish bo‘limi': ['Научная работа', 'Research tools']
  });

  function I() { return window.PLATFORMA_ICH; }
  function A() { return window.MAQOLA.api; }
  function yol(nom) { return I().yolak([[T('Bosh sahifa'), '#/'], [T('Ilmiy ish bo‘limi'), '#/ilmiy'], [nom]]) + '<header class="mavzu-bosh"><h1>' + nom + '</h1></header>'; }
  function son(x, d) { if (!isFinite(x)) return '—'; var r = Math.abs(x) >= 1000 ? Math.round(x * 10) / 10 : +x.toFixed(d === undefined ? 3 : d); return String(r).replace('.', ','); }

  /* ---------- Jadvalni o‘qish ---------- */
  function ajratkich(t) {
    var q = t.split(/\r?\n/).filter(function (x) { return x.trim(); }).slice(0, 10).join('\n');
    return q.indexOf('\t') >= 0 ? '\t' : q.indexOf(';') >= 0 ? ';' : ',';
  }
  function matnJadval(t) {
    t = String(t).replace(/^\uFEFF/, '');
    var d = ajratkich(t), r = [], q = [], k = '', ichida = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (ichida) { if (c === '"') { if (t[i + 1] === '"') { k += '"'; i++; } else ichida = false; } else k += c; continue; }
      if (c === '"' && !k.trim()) { ichida = true; k = ''; continue; }
      if (c === d) { q.push(k); k = ''; continue; }
      if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; q.push(k); r.push(q); q = []; k = ''; continue; }
      k += c;
    }
    q.push(k); r.push(q);
    return { r: r.filter(function (x) { return x.some(function (y) { return String(y).trim(); }); }), d: d };
  }
  /* XLSX = ZIP + XML. Birinchi varaq o‘qiladi */
  function zipOqi(buf) {
    var v = new DataView(buf), n = buf.byteLength, p = -1, td = new TextDecoder(), r = {};
    for (var i = n - 22; i >= 0 && i > n - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { p = i; break; }
    if (p < 0) throw new Error('zip emas');
    var soni = v.getUint16(p + 10, true), o = v.getUint32(p + 16, true);
    for (var k = 0; k < soni && o + 46 <= n; k++) {
      if (v.getUint32(o, true) !== 0x02014b50) break;
      var usul = v.getUint16(o + 10, true), siq = v.getUint32(o + 20, true), asl = v.getUint32(o + 24, true), nl = v.getUint16(o + 28, true), el = v.getUint16(o + 30, true), cl = v.getUint16(o + 32, true), lo = v.getUint32(o + 42, true);
      r[td.decode(new Uint8Array(buf, o + 46, nl))] = { usul: usul, siq: siq, asl: asl, lo: lo };
      o += 46 + nl + el + cl;
    }
    return r;
  }
  function zipIch(buf, f) {
    var v = new DataView(buf), bosh = f.lo + 30 + v.getUint16(f.lo + 26, true) + v.getUint16(f.lo + 28, true), d = new Uint8Array(buf, bosh, f.siq);
    if (f.asl > 20000000) return Promise.reject(new Error('katta'));
    if (f.usul === 0) return Promise.resolve(new TextDecoder().decode(d));
    if (f.usul !== 8 || !window.DecompressionStream) return Promise.reject(new Error('siqilgan'));
    var ds = new DecompressionStream('deflate-raw'), yz = ds.writable.getWriter(), oq = ds.readable.getReader(), qism = [], uz = 0;
    yz.write(d).catch(function () {}); yz.close().catch(function () {});
    return (function ket() {
      return oq.read().then(function (x) {
        if (x.done) { var a = new Uint8Array(uz), j = 0; qism.forEach(function (q) { a.set(q, j); j += q.length; }); return new TextDecoder().decode(a); }
        qism.push(x.value); uz += x.value.length; if (uz > 25000000) throw new Error('katta');
        return ket();
      });
    })();
  }
  function xlsxOqi(buf) {
    var z;
    try { z = zipOqi(buf); } catch (e) { return Promise.reject(e); }
    function xml(s) { return new DOMParser().parseFromString(s, 'application/xml'); }
    function ol(nom) { return z[nom] ? zipIch(buf, z[nom]) : Promise.resolve(''); }
    function teg(el, t) { return Array.prototype.slice.call(el.getElementsByTagName(t)); }
    return Promise.all([ol('xl/workbook.xml'), ol('xl/_rels/workbook.xml.rels'), ol('xl/sharedStrings.xml')]).then(function (a) {
      var varaq = 'xl/worksheets/sheet1.xml', s = a[0] && teg(xml(a[0]), 'sheet')[0];
      if (s && a[1]) {
        var id = s.getAttribute('r:id'), rel = teg(xml(a[1]), 'Relationship').filter(function (x) { return x.getAttribute('Id') === id; })[0];
        if (rel) { var t = rel.getAttribute('Target'); varaq = t.charAt(0) === '/' ? t.slice(1) : 'xl/' + t; }
      }
      var umumiy = a[2] ? teg(xml(a[2]), 'si').map(function (si) { return teg(si, 't').map(function (x) { return x.textContent; }).join(''); }) : [];
      return ol(varaq).then(function (v) {
        if (!v) throw new Error('varaq yo‘q');
        return teg(xml(v), 'row').slice(0, 5001).map(function (row) {
          var q = [];
          teg(row, 'c').forEach(function (c, i) {
            var m = /^([A-Z]+)/.exec(c.getAttribute('r') || ''), j = i;
            if (m) { j = 0; for (var k = 0; k < m[1].length; k++) j = j * 26 + m[1].charCodeAt(k) - 64; j--; }
            if (j > 200) return;
            var t = c.getAttribute('t'), val = teg(c, 'v')[0], x = val ? val.textContent : '';
            if (t === 's') x = umumiy[+x] || '';
            else if (t === 'inlineStr') x = teg(c, 't').map(function (y) { return y.textContent; }).join('');
            else if (t === 'b') x = x === '1' ? 'TRUE' : 'FALSE';
            else if (!t && x && !isNaN(+x)) x = String(+(+x).toPrecision(12));
            q[j] = x;
          });
          for (var i = 0; i < q.length; i++) if (q[i] === undefined) q[i] = '';
          return q;
        }).filter(function (x) { return x.some(function (y) { return String(y).trim(); }); });
      });
    });
  }

  /* ---------- Statistika ---------- */
  function raqam(s, d) {
    s = String(s).trim().replace(/\s|\u00a0/g, '').replace(/%$/, '');
    if (d !== ',') s = s.replace(',', '.');
    return /^[-+]?(\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?$/.test(s) ? +s : NaN;
  }
  function ustunlar(qatorlar, sarlavha, d) {
    var bosh = sarlavha ? qatorlar[0] : [], tana = sarlavha ? qatorlar.slice(1) : qatorlar;
    var n = Math.min(30, Math.max.apply(null, qatorlar.slice(0, 200).map(function (x) { return x.length; })));
    var r = [];
    for (var j = 0; j < n; j++) {
      var xom = tana.map(function (q) { return String(q[j] === undefined ? '' : q[j]).trim(); }), bor = xom.filter(Boolean);
      var sonlar = xom.map(function (x) { return x ? raqam(x, d) : NaN; }), soni = sonlar.filter(function (x) { return !isNaN(x); }).length;
      r.push({ nom: String(bosh[j] || '').trim() || T('Jadval') + ' ' + (j + 1), xom: xom, v: sonlar, raqamli: soni >= 2 && soni >= bor.length * 0.8 });
    }
    return r;
  }
  function statistika(v) {
    var a = v.filter(function (x) { return !isNaN(x); }).sort(function (x, y) { return x - y; }), n = a.length;
    var s = a.reduce(function (x, y) { return x + y; }, 0), o = s / n, disp = n > 1 ? a.reduce(function (x, y) { return x + (y - o) * (y - o); }, 0) / (n - 1) : NaN;
    var soni = {}, eng = 0, moda = [];
    a.forEach(function (x) { soni[x] = (soni[x] || 0) + 1; if (soni[x] > eng) eng = soni[x]; });
    if (eng > 1) moda = Object.keys(soni).filter(function (k) { return soni[k] === eng; }).map(Number).sort(function (x, y) { return x - y; });
    return { n: n, bosh: v.length - n, ortacha: o, mediana: n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2, moda: moda, min: a[0], max: a[n - 1], sd: Math.sqrt(disp), disp: disp };
  }
  function juftlar(x, y) { var r = []; for (var i = 0; i < x.length; i++) if (!isNaN(x[i]) && !isNaN(y[i])) r.push([x[i], y[i]]); return r; }
  function regressiya(x, y) {
    var p = juftlar(x, y), n = p.length; if (n < 3) return null;
    var mx = 0, my = 0; p.forEach(function (q) { mx += q[0] / n; my += q[1] / n; });
    var sxx = 0, syy = 0, sxy = 0; p.forEach(function (q) { sxx += (q[0] - mx) * (q[0] - mx); syy += (q[1] - my) * (q[1] - my); sxy += (q[0] - mx) * (q[1] - my); });
    if (!sxx || !syy) return null;
    var b = sxy / sxx, r = sxy / Math.sqrt(sxx * syy);
    return { n: n, a: my - b * mx, b: b, r: r, r2: r * r, p: p };
  }
  function takrorlanish(xom) {
    var s = {}, n = 0; xom.forEach(function (x) { if (x) { s[x] = (s[x] || 0) + 1; n++; } });
    var l = Object.keys(s).map(function (k) { return [k, s[k]]; }).sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); });
    return { l: l.slice(0, 12), qolgan: l.slice(12).reduce(function (x, y) { return x + y[1]; }, 0), n: n, turlar: l.length };
  }

  /* ---------- Diagrammalar (SVG) ---------- */
  function E(s) { return I().esc(String(s)); }
  function qisqa(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function svgBosh(w, h, nom) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + E(nom) + '" font-family="Arial,sans-serif" font-size="12" fill="#111827"><rect width="' + w + '" height="' + h + '" fill="#fff"/><text x="' + w / 2 + '" y="20" text-anchor="middle" font-size="14" font-weight="bold">' + E(qisqa(nom, 48)) + '</text>'; }
  function ustunDiagramma(nom, l) {
    var w = 480, h = 300, max = Math.max.apply(null, l.map(function (x) { return x[1]; })) || 1, k = 430 / l.length, s = svgBosh(w, h, nom);
    l.forEach(function (x, i) {
      var bal = 200 * x[1] / max, px = 30 + i * k + k * 0.12, yq = k * 0.76;
      s += '<rect x="' + px.toFixed(1) + '" y="' + (240 - bal).toFixed(1) + '" width="' + yq.toFixed(1) + '" height="' + bal.toFixed(1) + '" fill="#1f46ee"/><text x="' + (px + yq / 2).toFixed(1) + '" y="' + (234 - bal).toFixed(1) + '" text-anchor="middle">' + x[1] + '</text><text x="' + (px + yq / 2).toFixed(1) + '" y="256" text-anchor="end" transform="rotate(-35 ' + (px + yq / 2).toFixed(1) + ' 256)">' + E(qisqa(x[0], 12)) + '</text>';
    });
    return s + '<line x1="28" y1="240" x2="462" y2="240" stroke="#64748b"/></svg>';
  }
  function gistogramma(nom, v) {
    var a = v.filter(function (x) { return !isNaN(x); }), mn = Math.min.apply(null, a), mx = Math.max.apply(null, a);
    var k = mx === mn ? 1 : Math.min(10, Math.ceil(Math.log(a.length) / Math.LN2) + 1), eni = (mx - mn) / k || 1, l = [];
    for (var i = 0; i < k; i++) l.push([son(mn + i * eni, 1) + '–' + son(i === k - 1 ? mx : mn + (i + 1) * eni, 1), 0]);
    a.forEach(function (x) { l[Math.min(k - 1, Math.floor((x - mn) / eni))][1]++; });
    return ustunDiagramma(nom, l);
  }
  function nuqtaDiagramma(nom, rg) {
    var w = 480, h = 320, xs = rg.p.map(function (q) { return q[0]; }), ys = rg.p.map(function (q) { return q[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    function X(x) { return 50 + 400 * (x - x0) / (x1 - x0 || 1); }
    function Y(y) { return 270 - 230 * (y - y0) / (y1 - y0 || 1); }
    var s = svgBosh(w, h, nom) + '<line x1="50" y1="270" x2="450" y2="270" stroke="#64748b"/><line x1="50" y1="40" x2="50" y2="270" stroke="#64748b"/>';
    rg.p.slice(0, 1000).forEach(function (q) { s += '<circle cx="' + X(q[0]).toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="3.5" fill="#1f46ee" opacity=".75"/>'; });
    var ya = rg.a + rg.b * x0, yb = rg.a + rg.b * x1, ic = function (y) { return Math.max(40, Math.min(270, Y(y))).toFixed(1); };
    s += '<line x1="50" y1="' + ic(ya) + '" x2="450" y2="' + ic(yb) + '" stroke="#dc2626" stroke-width="2"/><text x="50" y="288">' + son(x0, 2) + '</text><text x="450" y="288" text-anchor="end">' + son(x1, 2) + '</text><text x="44" y="272" text-anchor="end">' + son(y0, 1) + '</text><text x="44" y="46" text-anchor="end">' + son(y1, 1) + '</text>';
    return s + '</svg>';
  }
  /* yozish va ko‘rish bepul, fayl yuklab olish obunada */
  function obuna() { return !!(window.MAQOLA && MAQOLA.obuna()); }
  function qulf(nom) { return A().qulfTugma(nom); }
  function yuklabSvg(svg, nom) { A().faylYukla(new Blob([svg], { type: 'image/svg+xml' }), nom + '.svg'); }
  function yuklabPng(svg, nom, xato) {
    var m = /width="([\d.]+)" height="([\d.]+)"/.exec(svg);
    try {
      var img = new Image(), url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
      img.onload = function () {
        var k = 2, c = document.createElement('canvas'); c.width = +m[1] * k; c.height = +m[2] * k;
        var g = c.getContext('2d'); g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        c.toBlob(function (b) { if (b) A().faylYukla(b, nom + '.png'); else xato(); });
      };
      img.onerror = xato; img.src = url;
    } catch (e) { xato(); }
  }
  function diagrammaBlok(svg, nom) { return '<figure class="tl-diagramma" data-nom="' + E(nom) + '">' + svg + '<figcaption>' + (obuna() ? '<button type="button" class="havola-tugma" data-png>' + T('PNG yuklab olish') + '</button> · <button type="button" class="havola-tugma" data-svg>' + T('SVG yuklab olish') + '</button>' : qulf('Diagrammani yuklab olish')) + '</figcaption></figure>'; }
  function diagrammaUla(joy, xabar) {
    joy.addEventListener('click', function (e) {
      var f = e.target.closest('.tl-diagramma'); if (!f) return;
      var svg = f.querySelector('svg').outerHTML, nom = (f.getAttribute('data-nom') || 'diagramma').replace(/[^0-9A-Za-z\u0400-\u04FF]+/g, '_').slice(0, 40) || 'diagramma';
      if (e.target.closest('[data-svg]')) yuklabSvg(svg, nom);
      else if (e.target.closest('[data-png]')) yuklabPng(svg, nom, function () { xabar.textContent = T('PNG yasab bo‘lmadi. SVG’ni yuklab oling.'); });
    });
  }

  /* ---------- Word jadvali ---------- */
  function wp(t, o) {
    o = o || {}; var X = A().xml;
    return '<w:p><w:pPr><w:ind w:firstLine="0"/>' + (o.c ? '<w:jc w:val="center"/>' : '') + '</w:pPr><w:r>' + (o.b ? '<w:rPr><w:b/><w:bCs/></w:rPr>' : '') + '<w:t xml:space="preserve">' + X(t) + '</w:t></w:r></w:p>';
  }
  function wjadval(qatorlar) {
    var n = Math.max.apply(null, qatorlar.map(function (x) { return x.length; }));
    var b = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (s) { return '<w:' + s + ' w:val="single" w:sz="4" w:space="0" w:color="000000"/>'; }).join('');
    var grid = ''; for (var i = 0; i < n; i++) grid += '<w:gridCol w:w="' + Math.floor(9354 / n) + '"/>';
    return '<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders>' + b + '</w:tblBorders></w:tblPr><w:tblGrid>' + grid + '</w:tblGrid>' + qatorlar.map(function (q, i) {
      var k = ''; for (var j = 0; j < n; j++) k += '<w:tc><w:tcPr><w:tcW w:w="' + Math.floor(9354 / n) + '" w:type="dxa"/></w:tcPr>' + wp(q[j] === undefined ? '' : q[j], { b: i === 0 }) + '</w:tc>';
      return '<w:tr>' + (i === 0 ? '<w:trPr><w:tblHeader/></w:trPr>' : '') + k + '</w:tr>';
    }).join('') + '</w:tbl>' + wp('');
  }
  function wordYukla(tana, nom) {
    var soz = { shrift: 12, oraliq: 1, hoshiya: 'standart', raqam: true };
    A().faylYukla(new Blob(A().zip(A().docxTuzi(tana, soz, 'uz')), { type: A().DOCX }), nom);
  }

  /* ---------- Ma’lumot tahlili sahifasi ---------- */
  var oxirgiMatn = '', sarlavhaBor = true;
  var NAMUNA = 'Guruh;Soat;Ball\nA;1;52\nA;2;58\nA;2;61\nB;3;66\nB;3;70\nB;4;72\nA;4;75\nB;5;81\nA;5;79\nB;6;86';
  function statJadval(us) {
    var st = us.map(function (u) { return statistika(u.v); });
    var q = [[T('Ko‘rsatkich')].concat(us.map(function (u) { return u.nom; }))];
    [['Soni', 'n'], ['Bo‘sh yoki raqam emas', 'bosh'], ['O‘rtacha', 'ortacha'], ['Mediana', 'mediana'], ['Moda', 'moda'], ['Eng kichik', 'min'], ['Eng katta', 'max'], ['Standart og‘ish', 'sd'], ['Dispersiya', 'disp']].forEach(function (x) {
      q.push([T(x[0])].concat(st.map(function (s) { var v = s[x[1]]; return x[1] === 'moda' ? (v.length ? v.slice(0, 3).map(function (y) { return son(y); }).join('; ') : T('yo‘q')) : x[1] === 'n' || x[1] === 'bosh' ? String(v) : son(v); })));
    });
    return q;
  }
  function htmlJadval(q) { return '<div class="jadval-joy"><table class="nz-jadval"><thead><tr>' + q[0].map(function (x) { return '<th>' + E(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + q.slice(1).map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + E(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
  function hisobot(qatorlar, d, sarlavha, joy) {
    var kesildi = qatorlar.length > 5001 || qatorlar.some(function (x) { return x.length > 30; });
    qatorlar = qatorlar.slice(0, sarlavha ? 5001 : 5000);
    if (qatorlar.length < (sarlavha ? 3 : 2)) { joy.innerHTML = '<p class="mq-xabar">' + T('Kamida 2 qator va 1 ustun kerak.') + '</p>'; return; }
    var us = ustunlar(qatorlar, sarlavha, d), rq = us.filter(function (u) { return u.raqamli; }), mt = us.filter(function (u) { return !u.raqamli && u.xom.some(Boolean); });
    var word = [wp('Ma’lumotlar tahlili', { b: 1, c: 1 })];
    var h = '<p class="mq-izoh">' + T('{0} qator, {1} ustun. Bo‘sh kataklar hisobga olinmaydi.', qatorlar.length - (sarlavha ? 1 : 0), us.length) + (kesildi ? ' ' + T('Faqat birinchi 5000 qator va 30 ustun olindi.') : '') + '</p>';
    var diag = '';
    if (rq.length) {
      var sj = statJadval(rq);
      h += '<h2 class="bolim-yorliq">' + T('Raqamli ustunlar') + '</h2>' + htmlJadval(sj); word.push(wp(T('Raqamli ustunlar'), { b: 1 }), wjadval(sj));
      rq.slice(0, 6).forEach(function (u) { diag += diagrammaBlok(gistogramma(u.nom, u.v), u.nom); });
    }
    if (mt.length) {
      h += '<h2 class="bolim-yorliq">' + T('Matnli ustunlar (takrorlanish)') + '</h2>'; word.push(wp(T('Matnli ustunlar (takrorlanish)'), { b: 1 }));
      mt.slice(0, 8).forEach(function (u) {
        var t = takrorlanish(u.xom), q = [[u.nom, T('Soni'), T('Ulushi')]].concat(t.l.map(function (x) { return [x[0], String(x[1]), son(100 * x[1] / t.n, 1) + '%']; }));
        if (t.qolgan) q.push(['…', String(t.qolgan), son(100 * t.qolgan / t.n, 1) + '%']);
        h += htmlJadval(q); word.push(wjadval(q));
        if (t.turlar > 1 && t.turlar <= 12) diag += diagrammaBlok(ustunDiagramma(u.nom, t.l), u.nom);
      });
    }
    if (rq.length >= 2) {
      var kq = [[''].concat(rq.map(function (u) { return u.nom; }))];
      rq.forEach(function (a) { kq.push([a.nom].concat(rq.map(function (b) { if (a === b) return '1'; var r = regressiya(a.v, b.v); return r ? son(r.r, 2) : '—'; }))); });
      h += '<h2 class="bolim-yorliq">' + T('Korrelyatsiya') + '</h2>' + htmlJadval(kq) + '<p class="mq-izoh">' + T('r −1 dan 1 gacha. |r| 0,3 dan kichik — kuchsiz, 0,7 dan katta — kuchli bog‘liqlik. Bog‘liqlik sabab degani emas.') + '</p>';
      word.push(wp(T('Korrelyatsiya'), { b: 1 }), wjadval(kq));
      var opt = function (j) { return rq.map(function (u, i) { return '<option value="' + i + '"' + (i === j ? ' selected' : '') + '>' + E(u.nom) + '</option>'; }).join(''); };
      h += '<h2 class="bolim-yorliq">' + T('Regressiya (chiziqli)') + '</h2><div class="tl-tanlov"><label class="mq-kichik"><span>' + T('X ustuni') + '</span><select id="tlX">' + opt(0) + '</select></label><label class="mq-kichik"><span>' + T('Y ustuni') + '</span><select id="tlY">' + opt(1) + '</select></label></div><div id="tlReg"></div>';
    }
    h += (diag ? '<h2 class="bolim-yorliq">' + T('Diagrammalar') + '</h2><div class="tl-diagrammalar">' + diag + '</div>' : '') + '<p>' + (obuna() ? '<button type="button" class="tugma katta" id="tlWord">⬇ ' + T('Hisobotni Word’ga yuklab olish') + '</button>' : qulf('Hisobotni Word’ga yuklab olish')) + '</p><p class="mq-xabar" id="mqXabar" role="status"></p>';
    joy.innerHTML = h;
    var reg = '';
    function chizReg() {
      var x = rq[+document.getElementById('tlX').value], y = rq[+document.getElementById('tlY').value], r = regressiya(x.v, y.v), el = document.getElementById('tlReg');
      if (!r) { el.innerHTML = '<p class="mq-izoh">' + T('Hisoblash uchun kamida 3 juft raqam kerak.') + '</p>'; reg = ''; return; }
      reg = y.nom + ' = ' + son(r.a) + (r.b < 0 ? ' − ' : ' + ') + son(Math.abs(r.b)) + ' × ' + x.nom + '; R² = ' + son(r.r2) + '; r = ' + son(r.r) + '; n = ' + r.n;
      el.innerHTML = '<p class="tl-formula">' + E(reg) + '</p>' + diagrammaBlok(nuqtaDiagramma(x.nom + ' → ' + y.nom, r), x.nom + '_' + y.nom);
    }
    if (rq.length >= 2) { document.getElementById('tlX').addEventListener('change', chizReg); document.getElementById('tlY').addEventListener('change', chizReg); chizReg(); }
    var tw = document.getElementById('tlWord');
    if (tw) tw.addEventListener('click', function () {
      var t = word.slice(); if (reg) t.push(wp(T('Regressiya (chiziqli)'), { b: 1 }), wp(reg));
      document.getElementById('mqXabar').textContent = T('Fayl tayyor: {0}', 'tahlil.docx');
      wordYukla(t.join(''), 'tahlil.docx');
    });
  }
  function tahlilSahifa() {
    var X = I();
    X.sahifa(yol(T('Ma’lumot tahlili')) + '<p class="mq-izoh">' + T('Excel’dan jadvalni nusxalab qo‘ying yoki fayl tanlang (CSV, TXT, XLSX). Ma’lumot qurilmangizdan chiqmaydi.') + '</p>' +
      '<label class="mq-kichik"><span>' + T('Jadval') + '</span><textarea id="tlMatn" rows="8" class="tl-matn" spellcheck="false">' + X.esc(oxirgiMatn) + '</textarea></label>' +
      '<div class="tl-tugmalar"><button type="button" class="tugma" id="tlBoshla">' + T('Tahlil qilish') + '</button><label class="tugma ikkinchi mq-fayl"><span>📂 ' + T('Fayl tanlash') + '</span><input type="file" id="tlFayl" accept=".csv,.txt,.tsv,.xlsx,.xls"></label><button type="button" class="havola-tugma" id="tlNamuna">' + T('Namuna raqamlar bilan sinash') + '</button></div>' +
      '<label class="mq-belgila"><input type="checkbox" id="tlSarlavha"' + (sarlavhaBor ? ' checked' : '') + '> ' + T('Birinchi qator — ustun nomlari') + '</label><div id="tlNatija"></div>', T('Ma’lumot tahlili'));
    var matn = document.getElementById('tlMatn'), joy = document.getElementById('tlNatija'), ch = document.getElementById('tlSarlavha'), fayl = null;
    function ket() {
      sarlavhaBor = ch.checked; oxirgiMatn = matn.value;
      if (fayl) return hisobot(fayl, '\t', sarlavhaBor, joy);
      var j = matnJadval(matn.value); hisobot(j.r, j.d, sarlavhaBor, joy);
    }
    function xato(t) { joy.innerHTML = '<p class="mq-xabar">' + T(t) + '</p>'; }
    matn.addEventListener('input', function () { fayl = null; });
    ch.addEventListener('change', function () { if (joy.innerHTML) ket(); });
    document.getElementById('tlBoshla').addEventListener('click', ket);
    document.getElementById('tlNamuna').addEventListener('click', function () { fayl = null; matn.value = NAMUNA; ch.checked = true; ket(); joy.insertAdjacentHTML('afterbegin', '<p class="il-ogoh">' + T('Namuna raqamlar o‘ylab topilgan: faqat sahifani ko‘rish uchun.') + '</p>'); });
    diagrammaUla(joy, { set textContent(t) { var x = document.getElementById('mqXabar'); if (x) x.textContent = t; } });
    document.getElementById('tlFayl').addEventListener('change', function () {
      var f = this.files && this.files[0], i = this; if (!f) return;
      if (f.size > 3000000) { i.value = ''; return xato('Fayl juda katta (3 MB gacha).'); }
      if (/\.xls$/i.test(f.name)) { i.value = ''; return xato('Eski XLS fayl ochilmaydi. Excel’da «XLSX» qilib saqlang yoki jadvalni nusxalab qo‘ying.'); }
      var o = new FileReader(), xlsx = /\.xlsx$/i.test(f.name);
      o.onload = function () {
        i.value = '';
        if (!xlsx) { fayl = null; matn.value = String(o.result); ket(); return; }
        xlsxOqi(o.result).then(function (r) {
          fayl = r.map(function (q) { return q.map(String); });
          matn.value = fayl.slice(0, 200).map(function (q) { return q.join('\t'); }).join('\n');
          /* XLSX raqamlari nuqta bilan keladi, ajratkich tab */
          ket();
        }).catch(function () { xato('Faylni o‘qib bo‘lmadi. Jadvalni nusxalab qo‘ying.'); });
      };
      o.onerror = function () { xato('Faylni o‘qib bo‘lmadi. Jadvalni nusxalab qo‘ying.'); };
      if (xlsx) o.readAsArrayBuffer(f); else o.readAsText(f);
    });
  }

  /* ---------- Sxema va jadval ---------- */
  var sxMatn = 'Mavzu tanlash\nManbalarni o‘qish\nMa’lumot yig‘ish\nMa’lumot yetarlimi?\nTahlil qilish\nXulosa yozish', jdMatn = 'Guruh | O‘quvchilar soni | Natija\nA | [son] | [natija]\nB | [son] | [natija]', sxYon = 'v';
  function orash(s, n) {
    var r = [], q = '';
    String(s).split(/\s+/).forEach(function (w) {
      while (w.length > n) { if (q) { r.push(q); q = ''; } r.push(w.slice(0, n - 1) + '-'); w = w.slice(n - 1); }
      if (q && (q + ' ' + w).length > n) { r.push(q); q = w; } else q = q ? q + ' ' + w : w;
    });
    if (q) r.push(q);
    return r.length > 4 ? r.slice(0, 3).concat(qisqa(r.slice(3).join(' '), n)) : r;
  }
  function sxema(matn, yon) {
    var l = String(matn).split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 15);
    var bw = 220, bh = 76, gap = 34, v = yon !== 'h';
    var w = v ? bw + 40 : l.length * (bw + gap) - gap + 40, h = v ? l.length * (bh + gap) - gap + 40 : bh + 40;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + E(l.join(', ')) + '" font-family="Arial,sans-serif" font-size="14" fill="#111827"><defs><marker id="sxS" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0c22a8"/></marker></defs><rect width="' + w + '" height="' + h + '" fill="#fff"/>';
    l.forEach(function (t, i) {
      var x = v ? 20 : 20 + i * (bw + gap), y = v ? 20 + i * (bh + gap) : 20, savol = /\?$/.test(t);
      if (i) s += v ? '<line x1="' + (x + bw / 2) + '" y1="' + (y - gap) + '" x2="' + (x + bw / 2) + '" y2="' + (y - 1) + '" stroke="#0c22a8" stroke-width="2" marker-end="url(#sxS)"/>' : '<line x1="' + (x - gap) + '" y1="' + (y + bh / 2) + '" x2="' + (x - 1) + '" y2="' + (y + bh / 2) + '" stroke="#0c22a8" stroke-width="2" marker-end="url(#sxS)"/>';
      s += savol ? '<polygon points="' + (x + bw / 2) + ',' + y + ' ' + (x + bw) + ',' + (y + bh / 2) + ' ' + (x + bw / 2) + ',' + (y + bh) + ' ' + x + ',' + (y + bh / 2) + '" fill="#fff7ed" stroke="#f59e0b" stroke-width="2"/>' : '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="12" fill="#eef2ff" stroke="#1f46ee" stroke-width="2"/>';
      var q = orash(t, savol ? 18 : 26), y0 = y + bh / 2 - (q.length - 1) * 8.5 + 5;
      q.forEach(function (z, j) { s += '<text x="' + (x + bw / 2) + '" y="' + (y0 + j * 17) + '" text-anchor="middle">' + E(z) + '</text>'; });
    });
    return s + '</svg>';
  }
  function jadvalQatorlar(t) { return String(t).split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 60).map(function (x) { return x.replace(/^\||\|$/g, '').split(/\t|\|/).slice(0, 10).map(function (y) { return y.trim(); }); }); }
  function sxemaSahifa() {
    var X = I();
    X.sahifa(yol(T('Sxema va jadval')) + '<p class="mq-izoh">' + T('Har qatorga bitta qadam yozing. Savol (?) bilan tugasa, romb bo‘ladi.') + '</p><label class="mq-kichik"><span>' + T('Sxema qadamlari') + '</span><textarea id="sxM" rows="7" class="tl-matn">' + X.esc(sxMatn) + '</textarea></label><label class="mq-kichik"><span>' + T('Yo‘nalishi') + '</span><select id="sxY"><option value="v"' + (sxYon === 'v' ? ' selected' : '') + '>' + T('Yuqoridan pastga') + '</option><option value="h"' + (sxYon === 'h' ? ' selected' : '') + '>' + T('Chapdan o‘ngga') + '</option></select></label><div id="sxR" class="tl-sxema"></div>' +
      '<h2 class="bolim-yorliq">' + T('Jadval tuzish') + '</h2><p class="mq-izoh">' + T('Har qator — jadvalning bir qatori; kataklarni | belgisi bilan ajrating. Birinchi qator sarlavha bo‘ladi.') + '</p><textarea id="jdM" rows="6" class="tl-matn" aria-label="' + T('Jadval tuzish') + '">' + X.esc(jdMatn) + '</textarea><div id="jdR"></div>' + (obuna() ? '<p><button type="button" class="tugma" id="jdWord">⬇ ' + T('Word jadvalini yuklab olish') + '</button></p>' : '<p>' + qulf('Word jadvalini yuklab olish') + '</p>') + '<p class="mq-xabar" id="mqXabar" role="status"></p>', T('Sxema va jadval'));
    var sm = document.getElementById('sxM'), sy = document.getElementById('sxY'), sr = document.getElementById('sxR'), jm = document.getElementById('jdM'), jr = document.getElementById('jdR'), xabar = document.getElementById('mqXabar');
    function cs() { sxMatn = sm.value; sxYon = sy.value; sr.innerHTML = sm.value.trim() ? diagrammaBlok(sxema(sm.value, sy.value), 'sxema') : ''; }
    function cj() { jdMatn = jm.value; var q = jadvalQatorlar(jm.value); jr.innerHTML = q.length ? htmlJadval(q) : ''; }
    sm.addEventListener('input', cs); sy.addEventListener('change', cs); jm.addEventListener('input', cj);
    diagrammaUla(sr, xabar);
    var jw = document.getElementById('jdWord');
    if (jw) jw.addEventListener('click', function () {
      var q = jadvalQatorlar(jm.value); if (!q.length) return;
      xabar.textContent = T('Fayl tayyor: {0}', 'jadval.docx'); wordYukla(wjadval(q), 'jadval.docx');
    });
    cs(); cj();
  }

  /* ---------- Jurnal qidirish ---------- */
  function issnTogri(s) {
    var d = s.replace(/[-\s]/g, '').toUpperCase(); if (!/^\d{7}[\dX]$/.test(d)) return false;
    var y = 0; for (var i = 0; i < 7; i++) y += +d[i] * (8 - i);
    var n = (11 - y % 11) % 11; return d[7] === (n === 10 ? 'X' : String(n));
  }
  function jurnalQidir(q) {
    var m = q.match(/^\s*(\d{4})-?\s?(\d{3}[\dXx])\s*$/);
    var url = m ? 'https://api.crossref.org/journals/' + m[1] + '-' + m[2].toUpperCase() : 'https://api.crossref.org/journals?rows=10&query=' + encodeURIComponent(q);
    return fetch(url, { credentials: 'omit' }).then(function (r) { if (r.status === 404 && m) return { message: null }; if (!r.ok) throw r.status; return r.json(); }).then(function (j) {
      var l = m ? (j.message ? [j.message] : []) : (j.message && j.message.items) || [];
      return l.map(function (x) { return { nom: String(x.title || ''), nashr: String(x.publisher || ''), issn: (x.ISSN || []).join(', ') }; }).filter(function (x) { return x.nom; });
    });
  }
  function jurnalSahifa() {
    var X = I();
    X.sahifa(yol(T('Jurnal qidirish')) + '<form class="mq-doi-qator" id="jrF"><input type="search" id="jrQ" autocomplete="off" aria-label="' + T('Jurnal nomi yoki ISSN raqami') + '" placeholder="' + T('Jurnal nomi yoki ISSN raqami') + '"><button type="submit" class="tugma">' + T('Qidirish') + '</button></form><p class="mq-izoh">' + T('So‘rov Crossref xizmatiga yuboriladi. Crossref’da borligi jurnalning sifatini yoki OAK ro‘yxatidaligini anglatmaydi.') + '</p><div id="jrR" aria-live="polite"></div>' +
      '<h2 class="bolim-yorliq">' + T('Rasmiy ro‘yxatlar') + '</h2><ul class="tl-royxat"><li><a href="https://oak.uz" target="_blank" rel="noopener noreferrer">oak.uz</a> — ' + T('OAK: dissertatsiya natijalari uchun tavsiya etilgan nashrlar ro‘yxati shu saytda.') + '</li><li><a href="https://doaj.org" target="_blank" rel="noopener noreferrer">doaj.org</a> — ' + T('DOAJ: ochiq kirishli jurnallar katalogi.') + '</li></ul><p class="mq-izoh">' + T('Manzillar 2026-yil 27-dekabrda qidiruv orqali tekshirildi.') + '</p>' +
      '<h2 class="bolim-yorliq">' + T('Shubhali jurnal belgilari') + '</h2><ul class="tl-royxat">' + ['To‘lasangiz bir necha kunda chiqarishni va’da qiladi.', 'Taqriz (retsenziya) qanday o‘tishi yozilmagan.', 'Tahririyat a’zolari va manzilini tekshirib bo‘lmaydi.', 'Har qanday sohadagi maqolani qabul qiladi.', 'Manbasi noma’lum «impakt-faktor» ko‘rsatadi.', 'So‘ramagan bo‘lsangiz ham taklif xati yuboradi.'].map(function (x) { return '<li>' + T(x) + '</li>'; }).join('') + '</ul><p class="mq-izoh">' + T('Hech bir sayt maqolaning qabul qilinishini kafolatlay olmaydi. Konferensiyalarni hozircha qidirib bo‘lmaydi.') + '</p>', T('Jurnal qidirish'));
    document.getElementById('jrF').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = document.getElementById('jrQ').value.trim(), r = document.getElementById('jrR'); if (q.length < 3) return;
      var issn = /^\s*\d{4}-?\s?\d{3}[\dXx]\s*$/.test(q);
      if (issn && !issnTogri(q)) { r.innerHTML = '<p class="mq-xabar">' + T('ISSN noto‘g‘ri yozilgan: tekshirish raqami mos kelmadi.') + '</p>'; return; }
      r.innerHTML = '<p class="mq-xabar">' + T('Qidirilmoqda…') + '</p>';
      jurnalQidir(q).then(function (l) {
        r.innerHTML = l.length ? '<ul class="mq-doi-royxat">' + l.map(function (x) { return '<li><p><b>' + X.esc(x.nom) + '</b><br><small>' + T('Nashriyot') + ': ' + X.esc(x.nashr || '—') + '<br>ISSN: ' + X.esc(x.issn || '—') + '</small></p></li>'; }).join('') + '</ul>' : '<p class="mq-xabar">' + T('Hech narsa topilmadi.') + '</p>';
      }).catch(function () { r.innerHTML = '<p class="mq-xabar">' + T('Qidiruv ishlamadi. Internetni tekshirib, qayta urinib ko‘ring.') + '</p>'; });
    });
  }

  window.TAHLIL = {
    sahifa: function (bet) { if (bet === 'sxema') return sxemaSahifa(); if (bet === 'jurnal') return jurnalSahifa(); tahlilSahifa(); },
    ich: { matnJadval: matnJadval, xlsxOqi: xlsxOqi, ustunlar: ustunlar, statistika: statistika, regressiya: regressiya, sxema: sxema, issnTogri: issnTogri, takrorlanish: takrorlanish, wjadval: wjadval }
  };
})();
