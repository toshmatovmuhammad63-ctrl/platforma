/* Ofis mashqlari dvigateli (internetsiz ishlaydi):
   OFIS.hisobla(kataklar, manzil) — Excel formulasi; OFIS.sorov(jadvallar, sql) — Access uslubidagi SELECT;
   OFIS.bezat(hujjat, amallar) — Word uslubidagi matn bezash. */
(function () {
'use strict';
function Xato(k) { this.xato = k; }
function xatomi(v) { return v instanceof Xato; }

/* ================= Excel ================= */
var OFISFN = [];
var RUS = { 'СУММ': 'SUM', 'СРЗНАЧ': 'AVERAGE', 'МАКС': 'MAX', 'МИН': 'MIN', 'СЧЁТ': 'COUNT', 'СЧЕТ': 'COUNT', 'СЧЁТЗ': 'COUNTA', 'СЧЕТЗ': 'COUNTA', 'ЕСЛИ': 'IF', 'И': 'AND', 'ИЛИ': 'OR', 'НЕ': 'NOT', 'СЧЁТЕСЛИ': 'COUNTIF', 'СЧЕТЕСЛИ': 'COUNTIF', 'СУММЕСЛИ': 'SUMIF', 'СРЗНАЧЕСЛИ': 'AVERAGEIF', 'ОКРУГЛ': 'ROUND', 'ВПР': 'VLOOKUP', 'ЕСЛИОШИБКА': 'IFERROR', 'ЛЕВСИМВ': 'LEFT', 'ПРАВСИМВ': 'RIGHT', 'ПСТР': 'MID', 'ДЛСТР': 'LEN', 'ПРОПИСН': 'UPPER', 'СТРОЧН': 'LOWER', 'ПРОПНАЧ': 'PROPER', 'СЖПРОБЕЛЫ': 'TRIM', 'ABS': 'ABS', 'ЛОЖЬ': 'FALSE', 'ИСТИНА': 'TRUE', 'ПРОИЗВЕД': 'PRODUCT', 'СТЕПЕНЬ': 'POWER', 'КОРЕНЬ': 'SQRT', 'ОСТАТ': 'MOD', 'ЦЕЛОЕ': 'INT', 'ОТБР': 'TRUNC', 'ОКРУГЛВВЕРХ': 'ROUNDUP', 'ОКРУГЛВНИЗ': 'ROUNDDOWN', 'ОКРВВЕРХ': 'CEILING', 'ОКРВНИЗ': 'FLOOR', 'ПИ': 'PI', 'ЗНАК': 'SIGN', 'ФАКТР': 'FACT', 'НОД': 'GCD', 'НОК': 'LCM', 'ЧЁТН': 'EVEN', 'НЕЧЁТ': 'ODD', 'ЧАСТНОЕ': 'QUOTIENT', 'СУММПРОИЗВ': 'SUMPRODUCT', 'СУММКВ': 'SUMSQ', 'СЛЧИС': 'RAND', 'СЛУЧМЕЖДУ': 'RANDBETWEEN', 'ЧИСЛКОМБ': 'COMBIN', 'РАДИАНЫ': 'RADIANS', 'ГРАДУСЫ': 'DEGREES', 'СУММЕСЛИМН': 'SUMIFS', 'СЧЁТЕСЛИМН': 'COUNTIFS', 'СЧЕТЕСЛИМН': 'COUNTIFS', 'СРЗНАЧЕСЛИМН': 'AVERAGEIFS', 'МАКСЕСЛИ': 'MAXIFS', 'МИНЕСЛИ': 'MINIFS', 'МЕДИАНА': 'MEDIAN', 'МОДА': 'MODE', 'НАИБОЛЬШИЙ': 'LARGE', 'НАИМЕНЬШИЙ': 'SMALL', 'РАНГ': 'RANK', 'СТАНДОТКЛОН': 'STDEV', 'СТАНДОТКЛОНП': 'STDEVP', 'ДИСП': 'VAR', 'ДИСПР': 'VARP', 'СЧИТАТЬПУСТОТЫ': 'COUNTBLANK', 'НАЙТИ': 'FIND', 'ПОИСК': 'SEARCH', 'ПОДСТАВИТЬ': 'SUBSTITUTE', 'ЗАМЕНИТЬ': 'REPLACE', 'ПОВТОР': 'REPT', 'ЗНАЧЕН': 'VALUE', 'ТЕКСТ': 'TEXT', 'СОВПАД': 'EXACT', 'ОБЪЕДИНИТЬ': 'TEXTJOIN', 'СЦЕП': 'CONCAT', 'СЦЕПИТЬ': 'CONCATENATE', 'СИМВОЛ': 'CHAR', 'КОДСИМВ': 'CODE', 'УСЛОВИЯ': 'IFS', 'ЕСЛИМН': 'IFS', 'ПЕРЕКЛЮЧ': 'SWITCH', 'ИСКЛИЛИ': 'XOR', 'ЕСНД': 'IFNA', 'ГПР': 'HLOOKUP', 'ИНДЕКС': 'INDEX', 'ПОИСКПОЗ': 'MATCH', 'ПРОСМОТРX': 'XLOOKUP', 'ВЫБОР': 'CHOOSE', 'ЧСТРОК': 'ROWS', 'ЧИСЛСТОЛБ': 'COLUMNS', 'ЕПУСТО': 'ISBLANK', 'ЕЧИСЛО': 'ISNUMBER', 'ЕТЕКСТ': 'ISTEXT', 'ЕОШИБКА': 'ISERROR', 'ЕНД': 'ISNA', 'ЕЛОГИЧ': 'ISLOGICAL', 'ЕЧЁТН': 'ISEVEN', 'ЕНЕЧЁТ': 'ISODD', 'НД': 'NA', 'СЕГОДНЯ': 'TODAY', 'ТДАТА': 'NOW', 'ДАТА': 'DATE', 'ГОД': 'YEAR', 'МЕСЯЦ': 'MONTH', 'ДЕНЬ': 'DAY', 'ЧАС': 'HOUR', 'МИНУТЫ': 'MINUTE', 'СЕКУНДЫ': 'SECOND', 'ВРЕМЯ': 'TIME', 'ДЕНЬНЕД': 'WEEKDAY', 'НОМНЕДЕЛИ': 'WEEKNUM', 'ДАТАМЕС': 'EDATE', 'КОНМЕСЯЦА': 'EOMONTH', 'РАЗНДАТ': 'DATEDIF', 'ДНИ': 'DAYS', 'ЧИСТРАБДНИ': 'NETWORKDAYS', 'РАБДЕНЬ': 'WORKDAY', 'ПЛТ': 'PMT', 'ПРПЛТ': 'IPMT', 'ОСПЛТ': 'PPMT', 'БС': 'FV', 'ПС': 'PV', 'КПЕР': 'NPER', 'ЧПС': 'NPV', 'ВСД': 'IRR', 'RANK.EQ': 'RANK', 'РАНГ.РВ': 'RANK', 'STDEV.S': 'STDEV', 'СТАНДОТКЛОН.В': 'STDEV', 'STDEV.P': 'STDEVP', 'СТАНДОТКЛОН.Г': 'STDEVP', 'VAR.S': 'VAR', 'ДИСП.В': 'VAR', 'VAR.P': 'VARP', 'ДИСП.Г': 'VARP', 'MODE.SNGL': 'MODE', 'МОДА.ОДН': 'MODE' };
/* Son va sana ko‘rinishi: TEXT funksiyasi va katak formati uchun */
var KUN = 864e5, ASOS = Date.UTC(1899, 11, 30), OYLAR = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
function bichim(v, f) {
  f = f.replace(/Д/gi, 'd').replace(/М/gi, 'm').replace(/Г/gi, 'y').replace(/ч/gi, 'h').replace(/с(?=с|$)/gi, 's');
  var tf = f.replace(/"[^"]*"/g, '');
  if (/[dyhs]|m{1,4}/i.test(tf) && !/[#0]/.test(tf)) {
    var t = Math.round(v * 86400), d = new Date(ASOS + t * 1000), s = false, ik = function (n) { return (n < 10 ? '0' : '') + n; };
    return f.replace(/"([^"]*)"|y+|m+|d+|h+|s+/gi, function (k, q) { if (q !== undefined) return q; var n = k.length; switch (k[0].toLowerCase()) {
      case 'y': return n > 2 ? d.getUTCFullYear() : ik(d.getUTCFullYear() % 100); case 'd': return n > 1 ? ik(d.getUTCDate()) : d.getUTCDate();
      case 'h': s = true; return n > 1 ? ik(d.getUTCHours()) : d.getUTCHours(); case 's': return n > 1 ? ik(d.getUTCSeconds()) : d.getUTCSeconds();
      default: if (s) { s = false; return ik(d.getUTCMinutes()); } return n > 2 ? OYLAR[d.getUTCMonth()] : n > 1 ? ik(d.getUTCMonth() + 1) : d.getUTCMonth() + 1; } });
  }
  var qism = /[#0][#0 ,.\u00a0]*%?/.exec(tf); if (!qism) return f.replace(/"/g, '') || String(v);
  var k = qism[0].replace(/ +$/, ''), foiz = k.indexOf('%') >= 0, o = /([.,])(0+)%?$/.exec(k), g = /#([ ,\u00a0])##0/.exec(k), kasr = o ? o[2].length : 0, x = foiz ? v * 100 : v, m = Math.pow(10, kasr);
  var r = (Math.round(+(Math.abs(x) * m).toPrecision(15)) / m).toFixed(kasr).split('.'); if (g) r[0] = r[0].replace(/\B(?=(\d{3})+$)/g, g[1]);
  return (x < 0 && +r.join('.') ? '-' : '') + f.replace(k, r[0] + (kasr ? o[1] + r[1] : '') + (foiz ? '%' : '')).replace(/"/g, '');
}
function ustunSon(h) { var n = 0; for (var i = 0; i < h.length; i++) n = n * 26 + h.charCodeAt(i) - 64; return n; }
function ustunHarf(n) { var s = ''; while (n > 0) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; }
function tokenla(f) {
  var nuqtaV = f.replace(/"[^"]*"/g, '').indexOf(';') >= 0, t = [], i = 0, m;
  while (i < f.length) {
    var q = f.slice(i);
    if ((m = /^\s+/.exec(q))) { i += m[0].length; continue; }
    if ((m = /^"((?:[^"]|"")*)"/.exec(q))) t.push({ x: 'matn', v: m[1].replace(/""/g, '"') });
    else if ((m = /^#REF!/.exec(q))) t.push({ x: 'xato' });
    else if ((m = /^\$?([A-Za-z]{1,3})\$?(\d+)(?![A-Za-z\d(])/.exec(q))) t.push({ x: 'kat', v: m[1].toUpperCase() + m[2] });
    else if ((m = (nuqtaV ? /^\d+(?:[.,]\d+)?/ : /^\d+(?:\.\d+)?/).exec(q))) t.push({ x: 'son', v: +m[0].replace(',', '.') });
    else if ((m = /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё0-9.]*/.exec(q))) { var n = m[0].toUpperCase(); t.push({ x: 'nom', v: RUS[n] || n }); }
    else if ((m = /^(<=|>=|<>|[-+*\/^&=<>():;,%])/.exec(q))) t.push({ x: 'b', v: m[0] === ';' ? ',' : m[0] });
    else throw new Error('Tushunarsiz belgi: ' + q[0]);
    i += m[0].length;
  }
  return t;
}
function hisobla(K, manzil, yol) {
  yol = yol || []; if (yol.indexOf(manzil) >= 0) return new Xato('#CIRC!');
  var x = K[manzil];
  if (x === undefined || x === '') return null;
  if (typeof x !== 'string' || x[0] !== '=') return x;
  if (K.$ && manzil in K.$) return K.$[manzil]; /* $ — bir martalik xotira (Excel oynasi uchun) */
  var r = formula(K, x.slice(1), yol.concat(manzil)); if (K.$) K.$[manzil] = r; return r;
}
function formula(K, matn, yol) {
  var t = tokenla(matn), p = 0;
  function bor(v) { return t[p] && t[p].x === 'b' && t[p].v === v; }
  function ol(v) { if (!bor(v)) throw new Error(v === ')' ? 'Yopuvchi qavs ) yetishmayapti' : 'Kutilgan belgi: ' + v); p++; }
  function son(v) {
    if (xatomi(v)) throw v; if (Array.isArray(v)) throw new Xato('#VALUE!');
    if (v === null) return 0; if (typeof v === 'boolean') return v ? 1 : 0; if (typeof v === 'number') return v;
    if (/^\s*-?\d+([.,]\d+)?\s*$/.test(v)) return +v.replace(',', '.'); throw new Xato('#VALUE!');
  }
  function mt(v) { if (xatomi(v)) throw v; return v === null ? '' : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : String(v); }
  function man(v) { if (typeof v === 'string') throw new Xato('#VALUE!'); return !!son(v); }
  function tekis(a) { var r = []; a.forEach(function (v) { if (Array.isArray(v)) v.forEach(function (q) { q.forEach(function (z) { if (xatomi(z)) throw z; if (typeof z === 'number') r.push(z); }); }); else r.push(son(v)); }); return r; }
  function qiyos(a, op, b) {
    if (xatomi(a)) throw a; if (xatomi(b)) throw b;
    if (a === null) a = typeof b === 'string' ? '' : 0; if (b === null) b = typeof a === 'string' ? '' : 0;
    var c; if (typeof a === 'string' && typeof b === 'string') { a = a.toLowerCase(); b = b.toLowerCase(); }
    if (typeof a !== typeof b) { var d = { number: 0, string: 1, boolean: 2 }; c = d[typeof a] - d[typeof b]; } else c = a < b ? -1 : a > b ? 1 : 0;
    return op === '=' ? c === 0 : op === '<>' ? c !== 0 : op === '<' ? c < 0 : op === '>' ? c > 0 : op === '<=' ? c <= 0 : c >= 0;
  }
  function mezon(m) {
    var r = /^(<=|>=|<>|=|<|>)?([\s\S]*)$/.exec(mt(m)), op = r[1] || '=', q = r[2], s = /^-?\d+([.,]\d+)?$/.test(q) ? +q.replace(',', '.') : null;
    var re = s === null ? new RegExp('^' + q.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i') : null;
    return function (v) {
      if (s !== null) return typeof v === 'number' ? qiyos(v, op, s) : op === '<>';
      if (op === '=') return typeof v === 'string' && re.test(v); if (op === '<>') return !(typeof v === 'string' && re.test(v));
      return typeof v === 'string' && qiyos(v, op, q);
    };
  }
  function shartli(a, amal) {
    var d = a[0], ok = mezon(a[1]), s = a[2] || d, r = [];
    d.forEach(function (q, i) { q.forEach(function (v, j) { if (ok(v)) r.push(s[i] ? s[i][j] : null); }); });
    if (amal === 'n') return r.length; r = r.filter(function (v) { return typeof v === 'number'; });
    var y = r.reduce(function (x, z) { return x + z; }, 0); if (amal === 's') return y; if (!r.length) throw new Xato('#DIV/0!'); return y / r.length;
  }
  var FN = {
    SUM: function (a) { return tekis(a).reduce(function (x, y) { return x + y; }, 0); },
    AVERAGE: function (a) { var r = tekis(a); if (!r.length) throw new Xato('#DIV/0!'); return FN.SUM(a) / r.length; },
    MAX: function (a) { var r = tekis(a); return r.length ? Math.max.apply(null, r) : 0; }, MIN: function (a) { var r = tekis(a); return r.length ? Math.min.apply(null, r) : 0; },
    COUNT: function (a) { return tekis(a).length; },
    COUNTA: function (a) { var n = 0; a.forEach(function (v) { if (Array.isArray(v)) v.forEach(function (q) { q.forEach(function (z) { if (z !== null) n++; }); }); else n++; }); return n; },
    COUNTIF: function (a) { return shartli(a, 'n'); }, SUMIF: function (a) { return shartli(a, 's'); }, AVERAGEIF: function (a) { return shartli(a, 'o'); },
    AND: function (a) { return a.every(man); }, OR: function (a) { return a.some(man); }, NOT: function (a) { return !man(a[0]); },
    ROUND: function (a) { var v = son(a[0]), k = Math.pow(10, son(a[1])); return (v < 0 ? -1 : 1) * Math.round(+(Math.abs(v) * k).toPrecision(15)) / k; }, ABS: function (a) { return Math.abs(son(a[0])); },
    LEFT: function (a) { return mt(a[0]).slice(0, a.length > 1 ? son(a[1]) : 1); }, RIGHT: function (a) { var n = a.length > 1 ? son(a[1]) : 1; return n ? mt(a[0]).slice(-n) : ''; },
    MID: function (a) { return mt(a[0]).substr(son(a[1]) - 1, son(a[2])); }, LEN: function (a) { return mt(a[0]).length; }, UPPER: function (a) { return mt(a[0]).toUpperCase(); }, LOWER: function (a) { return mt(a[0]).toLowerCase(); },
    PROPER: function (a) { return mt(a[0]).toLowerCase().replace(/(^|[^a-zа-яё‘’'])([a-zа-яё])/g, function (_, x, y) { return x + y.toUpperCase(); }); }, TRIM: function (a) { return mt(a[0]).trim().replace(/ +/g, ' '); },
    CONCATENATE: function (a) { return a.map(mt).join(''); }, CONCAT: function (a) { return a.map(mt).join(''); },
    VLOOKUP: function (a) {
      var d = a[1], n = son(a[2]), taxmin = a.length < 4 || man(a[3]), topildi = null; if (!Array.isArray(d)) throw new Xato('#VALUE!'); if (n < 1) throw new Xato('#VALUE!'); if (n > d[0].length) throw new Xato('#REF!'); if (xatomi(a[0])) throw a[0];
      for (var i = 0; i < d.length; i++) { if (d[i][0] === null) continue; if (taxmin ? typeof d[i][0] === typeof a[0] && qiyos(d[i][0], '<=', a[0]) : qiyos(d[i][0], '=', a[0])) { topildi = d[i][n - 1]; if (!taxmin) return topildi === null ? 0 : topildi; } else if (taxmin && topildi !== null) break; }
      if (topildi === null) throw new Xato('#N/A'); return topildi;
    }
  };
  /* --- qo‘shimcha funksiyalar --- */
  function yoy(v) { return Array.isArray(v) ? [].concat.apply([], v) : [v]; }
  function kop(a, n) { return a.length > n && a[n] !== null ? son(a[n]) : undefined; }
  function xatoTek(v) { if (xatomi(v)) throw v; return v; }
  function shartlar(a, b) { var ok = yoy(a[b]).map(function () { return true; }); if ((a.length - b) % 2) throw new Error('Har bir diapazonga bitta shart yoziladi'); for (var i = b; i < a.length; i += 2) { var f = mezon(a[i + 1]), d = yoy(a[i]); if (d.length !== ok.length) throw new Xato('#VALUE!'); d.forEach(function (v, j) { if (!f(v)) ok[j] = false; }); } return ok; }
  function tanla(a) { var ok = shartlar(a, 1); return yoy(a[0]).filter(function (v, i) { return ok[i] && typeof v === 'number'; }); }
  function yig(r) { return r.reduce(function (x, y) { return x + y; }, 0); }
  function farq2(a, n) { var r = tekis(a), o = yig(r) / r.length; if (r.length - n < 1) throw new Xato('#DIV/0!'); return yig(r.map(function (x) { return (x - o) * (x - o); })) / (r.length - n); }
  function yaxlit(v, n, f) { var k = Math.pow(10, n); return (v < 0 ? -1 : 1) * f(+(Math.abs(v) * k).toPrecision(14)) / k; }
  function butun(v) { return Math.trunc(son(v)); }
  function kun(d) { return Math.floor(son(d)); }
  function sana(n) { return new Date(ASOS + n * KUN); }
  function seriya(y, m, d) { var t = new Date(Date.UTC(2000, 0, 1)); t.setUTCFullYear(y, m, d); return Math.round((t - ASOS) / KUN); }
  function oyQosh(n, k, oxir) { var d = sana(n), o = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + k + 1, 0)); return oxir ? Math.round((o - ASOS) / KUN) : seriya(o.getUTCFullYear(), o.getUTCMonth(), Math.min(d.getUTCDate(), o.getUTCDate())); }
  function hk(n) { return sana(n).getUTCDay(); }
  function ishKuni(n, b) { return hk(n) !== 0 && hk(n) !== 6 && b.indexOf(n) < 0; }
  function fv(r, n, p, v, t) { var q = Math.pow(1 + r, n); return r ? -(v * q + p * (1 + r * t) * (q - 1) / r) : -(v + p * n); }
  function pmt(r, n, v, f, t) { var q = Math.pow(1 + r, n); return r ? -(v * q + f) * r / ((1 + r * t) * (q - 1)) : -(v + f) / n; }
  function sonEmas(v) { if (!isFinite(v)) throw new Xato('#NUM!'); return v; }
  function qidir(m, h, boshi) { var i = m.toLowerCase().indexOf(h.toLowerCase(), boshi - 1); if (i < 0) throw new Xato('#VALUE!'); return i + 1; }
  var F2 = {
    PRODUCT: function (a) { return tekis(a).reduce(function (x, y) { return x * y; }, 1); }, POWER: function (a) { return sonEmas(Math.pow(son(a[0]), son(a[1]))); }, SQRT: function (a) { return sonEmas(Math.sqrt(son(a[0]))); },
    MOD: function (a) { var x = son(a[0]), y = son(a[1]); if (!y) throw new Xato('#DIV/0!'); return x - y * Math.floor(x / y); }, INT: function (a) { return Math.floor(son(a[0])); }, TRUNC: function (a) { return yaxlit(son(a[0]), kop(a, 1) || 0, Math.floor); },
    ROUNDUP: function (a) { return yaxlit(son(a[0]), son(a[1]), Math.ceil); }, ROUNDDOWN: function (a) { return yaxlit(son(a[0]), son(a[1]), Math.floor); },
    CEILING: function (a) { var s = son(a[1]); return s ? Math.ceil(+(son(a[0]) / s).toPrecision(14)) * s : 0; }, FLOOR: function (a) { var s = son(a[1]); if (!s) throw new Xato('#DIV/0!'); return Math.floor(+(son(a[0]) / s).toPrecision(14)) * s; },
    PI: function () { return Math.PI; }, SIGN: function (a) { var v = son(a[0]); return v > 0 ? 1 : v < 0 ? -1 : 0; }, EXP: function (a) { return Math.exp(son(a[0])); }, LN: function (a) { return sonEmas(Math.log(son(a[0]))); }, LOG10: function (a) { return sonEmas(Math.log10(son(a[0]))); }, LOG: function (a) { var b = kop(a, 1) || 10, v = son(a[0]); return sonEmas(b === 10 ? Math.log10(v) : b === 2 ? Math.log2(v) : Math.log(v) / Math.log(b)); },
    SIN: function (a) { return Math.sin(son(a[0])); }, COS: function (a) { return Math.cos(son(a[0])); }, TAN: function (a) { return Math.tan(son(a[0])); }, RADIANS: function (a) { return son(a[0]) * Math.PI / 180; }, DEGREES: function (a) { return son(a[0]) * 180 / Math.PI; },
    FACT: function (a) { var n = butun(a[0]), r = 1; if (n < 0 || n > 170) throw new Xato('#NUM!'); for (; n > 1; n--) r *= n; return r; }, COMBIN: function (a) { var n = butun(a[0]), k = butun(a[1]), r = 1; if (k < 0 || n < k) throw new Xato('#NUM!'); for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); },
    GCD: function (a) { return tekis(a).map(Math.trunc).reduce(function g(x, y) { return y ? g(y, x % y) : x; }, 0); }, LCM: function (a) { return tekis(a).map(Math.trunc).reduce(function (x, y) { return x * y / F2.GCD([x, y]); }, 1); },
    EVEN: function (a) { return yaxlit(son(a[0]) / 2, 0, Math.ceil) * 2; }, ODD: function (a) { var v = son(a[0]), n = Math.ceil(Math.abs(v)); if (n % 2 === 0) n++; return v < 0 ? -n : n; }, QUOTIENT: function (a) { var y = son(a[1]); if (!y) throw new Xato('#DIV/0!'); return Math.trunc(son(a[0]) / y); },
    SUMSQ: function (a) { return yig(tekis(a).map(function (x) { return x * x; })); }, SUMPRODUCT: function (a) { var d = a.map(yoy); return yig(d[0].map(function (_, i) { return d.reduce(function (p, q) { if (q.length !== d[0].length) throw new Xato('#VALUE!'); return p * (typeof xatoTek(q[i]) === 'number' ? q[i] : 0); }, 1); })); },
    RAND: function () { return Math.random(); }, RANDBETWEEN: function (a) { var x = Math.ceil(son(a[0])), y = Math.floor(son(a[1])); if (x > y) throw new Xato('#NUM!'); return x + Math.floor(Math.random() * (y - x + 1)); },
    SUMIFS: function (a) { return yig(tanla(a)); }, COUNTIFS: function (a) { return shartlar(a, 0).filter(Boolean).length; }, AVERAGEIFS: function (a) { var r = tanla(a); if (!r.length) throw new Xato('#DIV/0!'); return yig(r) / r.length; }, MAXIFS: function (a) { var r = tanla(a); return r.length ? Math.max.apply(null, r) : 0; }, MINIFS: function (a) { var r = tanla(a); return r.length ? Math.min.apply(null, r) : 0; },
    MEDIAN: function (a) { var r = tekis(a).sort(function (x, y) { return x - y; }), n = r.length; if (!n) throw new Xato('#NUM!'); return n % 2 ? r[(n - 1) / 2] : (r[n / 2 - 1] + r[n / 2]) / 2; },
    MODE: function (a) { var r = tekis(a), b = null, e = 1; r.forEach(function (x) { var n = r.filter(function (y) { return y === x; }).length; if (n > e) { e = n; b = x; } }); if (b === null) throw new Xato('#N/A'); return b; },
    LARGE: function (a) { var r = tekis([a[0]]).sort(function (x, y) { return y - x; }), k = Math.ceil(son(a[1])); if (k < 1 || k > r.length) throw new Xato('#NUM!'); return r[k - 1]; }, SMALL: function (a) { var r = tekis([a[0]]).sort(function (x, y) { return x - y; }), k = Math.ceil(son(a[1])); if (k < 1 || k > r.length) throw new Xato('#NUM!'); return r[k - 1]; },
    RANK: function (a) { var v = son(a[0]), r = tekis([a[1]]), o = kop(a, 2); if (r.indexOf(v) < 0) throw new Xato('#N/A'); return 1 + r.filter(function (x) { return o ? x < v : x > v; }).length; },
    STDEV: function (a) { return Math.sqrt(farq2(a, 1)); }, STDEVP: function (a) { return Math.sqrt(farq2(a, 0)); }, VAR: function (a) { return farq2(a, 1); }, VARP: function (a) { return farq2(a, 0); }, COUNTBLANK: function (a) { return yoy(a[0]).filter(function (v) { return v === null || v === ''; }).length; },
    FIND: function (a) { var i = mt(a[1]).indexOf(mt(a[0]), (kop(a, 2) || 1) - 1); if (i < 0) throw new Xato('#VALUE!'); return i + 1; }, SEARCH: function (a) { return qidir(mt(a[1]), mt(a[0]), kop(a, 2) || 1); },
    SUBSTITUTE: function (a) { var m = mt(a[0]), e = mt(a[1]), y = mt(a[2]), k = kop(a, 3), i = 0; if (!e) return m; return m.split(e).reduce(function (x, z) { i++; return x + (k === undefined || k === i ? y : e) + z; }); }, REPLACE: function (a) { var m = mt(a[0]), b = son(a[1]) - 1; return m.slice(0, b) + mt(a[3]) + m.slice(b + son(a[2])); },
    REPT: function (a) { var n = butun(a[1]); if (n < 0 || n > 2000) throw new Xato('#VALUE!'); return mt(a[0]).repeat(n); }, VALUE: function (a) { return son(a[0]); }, TEXT: function (a) { return typeof a[0] === 'string' ? a[0] : bichim(son(a[0]), mt(a[1])); }, EXACT: function (a) { return mt(a[0]) === mt(a[1]); },
    CONCAT: function (a) { return [].concat.apply([], a.map(yoy)).map(mt).join(''); }, TEXTJOIN: function (a) { var r = [].concat.apply([], a.slice(2).map(yoy)).map(mt); if (man(a[1])) r = r.filter(function (x) { return x !== ''; }); return r.join(mt(a[0])); }, CHAR: function (a) { return String.fromCharCode(butun(a[0])); }, CODE: function (a) { var m = mt(a[0]); if (!m) throw new Xato('#VALUE!'); return m.charCodeAt(0); },
    IFS: function (a) { for (var i = 0; i + 1 < a.length; i += 2) if (man(xatoTek(a[i]))) return a[i + 1]; throw new Xato('#N/A'); }, SWITCH: function (a) { var i = 1; xatoTek(a[0]); for (; i + 1 < a.length; i += 2) if (qiyos(a[0], '=', a[i])) return a[i + 1]; if (i < a.length) return a[i]; throw new Xato('#N/A'); },
    XOR: function (a) { return a.filter(man).length % 2 === 1; }, IFNA: function (a) { return xatomi(a[0]) && a[0].xato === '#N/A' ? a[1] : a[0]; },
    HLOOKUP: function (a) { if (!Array.isArray(a[1])) throw new Xato('#VALUE!'); return FN.VLOOKUP([a[0], a[1][0].map(function (_, j) { return a[1].map(function (q) { return q[j]; }); })].concat(a.slice(2))); },
    INDEX: function (a) { var d = Array.isArray(a[0]) ? a[0] : [[a[0]]], r = son(a[1]), c = kop(a, 2); if (c === undefined) { if (d.length === 1) { c = r; r = 1; } else c = 1; } if (r < 1 || c < 1) throw new Xato('#VALUE!'); if (!d[r - 1] || d[r - 1][c - 1] === undefined) throw new Xato('#REF!'); return xatoTek(d[r - 1][c - 1]); },
    MATCH: function (a) { var d = yoy(a[1]), t = kop(a, 2), v = a[0], r = 0, i; if (t === undefined) t = 1; if (t === 0) { var f = typeof v === 'string' ? mezon(v) : null; for (i = 0; i < d.length; i++) if (d[i] !== null && (f ? f(d[i]) : qiyos(d[i], '=', v))) return i + 1; } else for (i = 0; i < d.length; i++) { if (typeof d[i] !== typeof v) continue; if (qiyos(d[i], t > 0 ? '<=' : '>=', v)) r = i + 1; else break; } if (!r) throw new Xato('#N/A'); return r; },
    XLOOKUP: function (a) { var d = yoy(a[1]), q = yoy(a[2]); if (d.length !== q.length) throw new Xato('#VALUE!'); for (var i = 0; i < d.length; i++) if (d[i] !== null && qiyos(d[i], '=', a[0])) return q[i]; if (a.length > 3) return a[3]; throw new Xato('#N/A'); },
    CHOOSE: function (a) { var n = butun(xatoTek(a[0])); if (n < 1 || n >= a.length) throw new Xato('#VALUE!'); return a[n]; }, ROWS: function (a) { return Array.isArray(a[0]) ? a[0].length : 1; }, COLUMNS: function (a) { return Array.isArray(a[0]) ? a[0][0].length : 1; },
    ISBLANK: function (a) { return a[0] === null; }, ISNUMBER: function (a) { return typeof a[0] === 'number'; }, ISTEXT: function (a) { return typeof a[0] === 'string'; }, ISLOGICAL: function (a) { return typeof a[0] === 'boolean'; }, ISERROR: function (a) { return xatomi(a[0]); }, ISNA: function (a) { return xatomi(a[0]) && a[0].xato === '#N/A'; },
    ISEVEN: function (a) { return Math.abs(butun(a[0])) % 2 === 0; }, ISODD: function (a) { return Math.abs(butun(a[0])) % 2 === 1; }, NA: function () { throw new Xato('#N/A'); },
    TODAY: function () { var d = new Date(); return seriya(d.getFullYear(), d.getMonth(), d.getDate()); }, NOW: function () { var d = new Date(); return F2.TODAY() + (d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds()) / 86400; },
    DATE: function (a) { return seriya(butun(a[0]), butun(a[1]) - 1, butun(a[2])); }, YEAR: function (a) { return sana(kun(a[0])).getUTCFullYear(); }, MONTH: function (a) { return sana(kun(a[0])).getUTCMonth() + 1; }, DAY: function (a) { return sana(kun(a[0])).getUTCDate(); },
    HOUR: function (a) { return Math.floor(Math.round(son(a[0]) % 1 * 86400) / 3600) % 24; }, MINUTE: function (a) { return Math.floor(Math.round(son(a[0]) % 1 * 86400) / 60) % 60; }, SECOND: function (a) { return Math.round(son(a[0]) % 1 * 86400) % 60; }, TIME: function (a) { return (son(a[0]) * 3600 + son(a[1]) * 60 + son(a[2])) / 86400 % 1; },
    WEEKDAY: function (a) { var t = kop(a, 1) || 1, d = hk(kun(a[0])); return t === 1 ? d + 1 : t === 2 ? (d + 6) % 7 + 1 : (d + 6) % 7; }, WEEKNUM: function (a) { var n = kun(a[0]), b = seriya(sana(n).getUTCFullYear(), 0, 1), s = kop(a, 1) === 2 ? (hk(b) + 6) % 7 : hk(b); return Math.floor((n - b + s) / 7) + 1; },
    EDATE: function (a) { return oyQosh(kun(a[0]), butun(a[1])); }, EOMONTH: function (a) { return oyQosh(kun(a[0]), butun(a[1]), true); }, DAYS: function (a) { return kun(a[0]) - kun(a[1]); },
    DATEDIF: function (a) { var x = kun(a[0]), y = kun(a[1]), b = mt(a[2]).toLowerCase(), p = sana(x), q = sana(y); if (x > y) throw new Xato('#NUM!'); if (b === 'd') return y - x; var o = (q.getUTCFullYear() - p.getUTCFullYear()) * 12 + q.getUTCMonth() - p.getUTCMonth() - (q.getUTCDate() < p.getUTCDate() ? 1 : 0); if (b === 'm') return o; if (b === 'y') return Math.floor(o / 12); if (b === 'ym') return o % 12; if (b === 'md') return y - oyQosh(x, o); throw new Xato('#NUM!'); },
    NETWORKDAYS: function (a) { var x = kun(a[0]), y = kun(a[1]), b = a.length > 2 ? tekis([a[2]]) : [], n = 0; for (var i = Math.min(x, y); i <= Math.max(x, y); i++) if (ishKuni(i, b)) n++; return x > y ? -n : n; }, WORKDAY: function (a) { var x = kun(a[0]), n = butun(a[1]), b = a.length > 2 ? tekis([a[2]]) : [], s = n < 0 ? -1 : 1; if (Math.abs(n) > 20000) throw new Xato('#NUM!'); while (n) { x += s; if (ishKuni(x, b)) n -= s; } return x; },
    PMT: function (a) { return sonEmas(pmt(son(a[0]), son(a[1]), son(a[2]), kop(a, 3) || 0, kop(a, 4) || 0)); }, FV: function (a) { return fv(son(a[0]), son(a[1]), son(a[2]), kop(a, 3) || 0, kop(a, 4) || 0); }, PV: function (a) { var r = son(a[0]), n = son(a[1]), p = son(a[2]), f = kop(a, 3) || 0, t = kop(a, 4) || 0, q = Math.pow(1 + r, n); return r ? -(f + p * (1 + r * t) * (q - 1) / r) / q : -(f + p * n); },
    NPER: function (a) { var r = son(a[0]), p = son(a[1]), v = son(a[2]), f = kop(a, 3) || 0, t = kop(a, 4) || 0, z = p * (1 + r * t); return sonEmas(r ? Math.log((z - f * r) / (z + v * r)) / Math.log(1 + r) : -(v + f) / p); },
    IPMT: function (a) { var r = son(a[0]), k = son(a[1]), n = son(a[2]), v = son(a[3]); if (k < 1 || k > n) throw new Xato('#NUM!'); return fv(r, k - 1, pmt(r, n, v, 0, 0), v, 0) * r; }, PPMT: function (a) { return pmt(son(a[0]), son(a[2]), son(a[3]), 0, 0) - F2.IPMT(a); },
    NPV: function (a) { var r = son(a[0]); return yig(tekis(a.slice(1)).map(function (v, i) { return v / Math.pow(1 + r, i + 1); })); },
    IRR: function (a) { var c = tekis([a[0]]), f = function (r) { return yig(c.map(function (v, i) { return v / Math.pow(1 + r, i); })); }, x = -0.99, y = 10, m; if (f(x) * f(y) > 0) throw new Xato('#NUM!'); for (var i = 0; i < 200; i++) { m = (x + y) / 2; if (f(x) * f(m) <= 0) y = m; else x = m; } return m; }
  };
  Object.keys(F2).forEach(function (k) { FN[k] = F2[k]; });
  var XATOLI = { ISBLANK: 1, ISNUMBER: 1, ISTEXT: 1, ISLOGICAL: 1, ISERROR: 1, ISNA: 1, IFNA: 1, IFS: 1, SWITCH: 1, CHOOSE: 1 }, BOSHSIZ = { PI: 1, TODAY: 1, NOW: 1, RAND: 1, NA: 1 };
  var ARG2 = 'POWER 2 2|SQRT 1 1|MOD 2 2|INT 1 1|TRUNC 1 2|ROUNDUP 2 2|ROUNDDOWN 2 2|CEILING 2 2|FLOOR 2 2|RANDBETWEEN 2 2|COMBIN 2 2|QUOTIENT 2 2|LARGE 2 2|SMALL 2 2|RANK 2 3|FIND 2 3|SEARCH 2 3|SUBSTITUTE 3 4|REPLACE 4 4|REPT 2 2|TEXT 2 2|EXACT 2 2|IFNA 2 2|HLOOKUP 3 4|INDEX 2 3|MATCH 2 3|XLOOKUP 3 4|DATE 3 3|TIME 3 3|WEEKDAY 1 2|EDATE 2 2|EOMONTH 2 2|DATEDIF 3 3|DAYS 2 2|NETWORKDAYS 2 3|WORKDAY 2 3|PMT 3 5|FV 3 5|PV 3 5|NPER 3 5|IPMT 4 4|PPMT 4 4|SUMIFS 3 99|AVERAGEIFS 3 99|MAXIFS 3 99|MINIFS 3 99|COUNTIFS 2 99|TEXTJOIN 3 99';
  var ARG = { ROUND: [2, 2], VLOOKUP: [3, 4], COUNTIF: [2, 2], SUMIF: [2, 3], AVERAGEIF: [2, 3], NOT: [1, 1], LEN: [1, 1], MID: [3, 3], LEFT: [1, 2], RIGHT: [1, 2], UPPER: [1, 1], LOWER: [1, 1], PROPER: [1, 1], TRIM: [1, 1], ABS: [1, 1] };
  ARG2.split('|').forEach(function (x) { x = x.split(' '); ARG[x[0]] = [+x[1], +x[2]]; });
  OFISFN = Object.keys(FN).concat(['IF', 'IFERROR']).sort();
  function diap(a, b) {
    var x = /([A-Z]+)(\d+)/.exec(a), y = /([A-Z]+)(\d+)/.exec(b), r = [], u1 = Math.min(ustunSon(x[1]), ustunSon(y[1])), u2 = Math.max(ustunSon(x[1]), ustunSon(y[1])), s1 = Math.min(+x[2], +y[2]), s2 = Math.max(+x[2], +y[2]);
    if ((u2 - u1 + 1) * (s2 - s1 + 1) > 5000) throw new Error('Diapazon juda katta');
    for (var s = s1; s <= s2; s++) { var q = []; for (var u = u1; u <= u2; u++) q.push(hisobla(K, ustunHarf(u) + s, yol)); r.push(q); } return r;
  }
  function dangasa(f) { var b = p; try { return f(); } catch (e) { if (!xatomi(e)) throw e; p = b; otkaz(); return e; } }
  function otkaz() { var c = 0; while (t[p]) { if (t[p].x === 'b') { if (t[p].v === '(') c++; if (t[p].v === ')') { if (!c) return; c--; } if (t[p].v === ',' && !c) return; } p++; } }
  function asos() {
    var k = t[p]; if (!k) throw new Error('Formula tugallanmagan');
    if (k.x === 'son' || k.x === 'matn') { p++; return k.v; }
    if (k.x === 'kat') { p++; if (bor(':')) { p++; if (!t[p] || t[p].x !== 'kat') throw new Error('Diapazon A1:A5 ko‘rinishida yoziladi'); return diap(k.v, t[p++].v); } return hisobla(K, k.v, yol); }
    if (k.x === 'xato') { p++; throw new Xato('#REF!'); }
    if (bor('(')) { p++; var v = ifoda(); ol(')'); return v; }
    if (k.x === 'nom') {
      p++; if (k.v === 'TRUE' || k.v === 'FALSE') { if (bor('(')) { p++; ol(')'); } return k.v === 'TRUE'; }
      if (!bor('(')) throw new Xato('#NAME?'); p++;
      var a = []; if (!bor(')')) { a.push(dangasa(ifoda)); while (bor(',')) { p++; a.push(dangasa(ifoda)); } } ol(')');
      if (k.v === 'IF') { if (a.length < 2 || a.length > 3) throw new Error('IF ichida 3 ta qism bo‘ladi: shart; rost bo‘lsa; yolg‘on bo‘lsa'); if (xatomi(a[0])) throw a[0]; return man(a[0]) ? a[1] : a.length > 2 ? a[2] : false; }
      if (k.v === 'IFERROR') { if (a.length !== 2) throw new Error('IFERROR ichida 2 ta qism bo‘ladi'); return xatomi(a[0]) ? a[1] : a[0]; }
      if (!FN[k.v]) throw new Xato('#NAME?'); if ((!a.length && !BOSHSIZ[k.v]) || (ARG[k.v] && (a.length < ARG[k.v][0] || a.length > ARG[k.v][1]))) throw new Error(k.v + ' funksiyasida qismlar soni noto‘g‘ri');
      if (!XATOLI[k.v]) a.forEach(function (v) { if (xatomi(v)) throw v; }); return FN[k.v](a);
    }
    throw new Error('Kutilmagan belgi: ' + k.v);
  }
  function foizli() { var v = asos(); while (bor('%')) { p++; v = son(v) / 100; } return v; }
  function unar() { if (bor('-')) { p++; return -son(unar()); } if (bor('+')) { p++; return unar(); } return foizli(); }
  function daraja() { var v = unar(); while (bor('^')) { p++; v = Math.pow(son(v), son(unar())); } return v; }
  function kopay() { var v = daraja(); while (bor('*') || bor('/')) { var o = t[p++].v, w = son(daraja()); v = son(v); if (o === '/' && w === 0) throw new Xato('#DIV/0!'); v = o === '*' ? v * w : v / w; } return v; }
  function qosh() { var v = kopay(); while (bor('+') || bor('-')) { var o = t[p++].v, w = son(kopay()); v = o === '+' ? son(v) + w : son(v) - w; } return v; }
  function ula() { var v = qosh(); while (bor('&')) { p++; v = mt(v) + mt(qosh()); } return v; }
  function ifoda() { var v = ula(); while (t[p] && t[p].x === 'b' && /^(=|<>|<|>|<=|>=)$/.test(t[p].v)) { var o = t[p++].v; v = qiyos(v, o, ula()); } return v; }
  try { var r = ifoda(); if (p < t.length) throw new Error('Ortiqcha belgi: ' + t[p].v); if (Array.isArray(r)) throw new Xato('#VALUE!'); return r; }
  catch (e) { if (xatomi(e)) return e; throw e; }
}
function kochir(f, ds, du) {
  return f.replace(/"[^"]*"|(\$?)([A-Za-z]{1,3})(\$?)(\d+)(?![A-Za-z\d(])/g, function (h, a, u, b, s) { if (u === undefined) return h; var yu = a ? 1 : ustunSon(u.toUpperCase()) + (du || 0), ys = b ? 1 : +s + ds; if (yu < 1 || ys < 1) return '#REF!'; return a + (a ? u : ustunHarf(ustunSon(u.toUpperCase()) + (du || 0))) + b + (b ? s : +s + ds); });
}
function korsat(v) { if (v === null || v === undefined) return ''; if (xatomi(v)) return v.xato; if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE'; if (typeof v === 'number') return String(+v.toFixed(4)); return String(v); }
/* vazifa: { kat: {A1:…}, n: 'C2', gacha: 'C5' (ixtiyoriy), y: '=…', kerak: 'SUM' | '$' } */
function toldir(v, f, buz) {
  var K = {}, m = /([A-Z]+)(\d+)/.exec(v.n), oxir = v.gacha ? +/\d+/.exec(v.gacha)[0] : +m[2], r = [], i = 0;
  Object.keys(v.kat).forEach(function (k) { var x = v.kat[k]; i++; K[k] = buz && typeof x === 'number' && !(v.qotgan && v.qotgan.indexOf(k) >= 0) ? buz(x, i) : x; });
  for (var s = +m[2]; s <= oxir; s++) K[m[1] + s] = kochir(f, s - m[2]);
  for (s = +m[2]; s <= oxir; s++) r.push(hisobla(K, m[1] + s)); return r;
}
var BUZ = [null, function (x, i) { return x + (i % 3) + 1; }, function (x, i) { return Math.round(x * (0.4 + (i % 4) * 0.3)); }];
function excelTek(v, f) {
  f = f.trim(); if (f[0] !== '=') return { ok: false, x: 'Formula = belgisi bilan boshlanadi.' };
  var r; try { r = toldir(v, f); } catch (e) { return { ok: false, x: 'Formulada xato: ' + e.message + '.' }; }
  var mos = true; for (var b = 0; b < BUZ.length && mos; b++) { var a = toldir(v, f, BUZ[b]).map(korsat).join('|'), c = toldir(v, v.y, BUZ[b]).map(korsat).join('|'); if (a !== c) mos = b === 0 ? false : null; }
  var g = f.toUpperCase().replace(/[А-ЯЁ]+/g, function (n) { return RUS[n] || n; });
  if (mos === null) return { ok: false, r: r, x: 'Natija hozir to‘g‘ri, lekin kataklar o‘zgarsa xato chiqadi. Son o‘rniga katak manzilini yozing.' };
  if (!mos) return { ok: false, r: r, x: 'Natija kutilgandek emas. Kataklar va amalni tekshiring.' };
  if (v.kerak && g.indexOf(v.kerak) < 0) return { ok: false, r: r, x: 'Natija to‘g‘ri, endi shuni ' + v.kerak + ' yordamida yozing.' };
  return { ok: true, r: r };
}

/* ================= Access (SELECT) ================= */
function sorov(J, sql) {
  var t = [], i = 0, m, p = 0; sql = sql.trim().replace(/;\s*$/, '');
  while (i < sql.length) { var q = sql.slice(i);
    if ((m = /^\s+/.exec(q))) { i += m[0].length; continue; }
    if ((m = /^'([^']*)'|^"([^"]*)"/.exec(q))) t.push({ x: 'q', v: m[1] !== undefined ? m[1] : m[2] });
    else if ((m = /^\[([^\]]+)\]/.exec(q))) t.push({ x: 'n', v: m[1], b: 1 }); else if ((m = /^\d+(\.\d+)?/.exec(q))) t.push({ x: 'q', v: +m[0] });
    else if ((m = /^[A-Za-z_][\w‘’]*/.exec(q))) t.push({ x: 'n', v: m[0] }); else if ((m = /^(<=|>=|<>|[=<>(),.*])/.exec(q))) t.push({ x: 'b', v: m[0] }); else throw new Error('Tushunarsiz belgi: ' + q[0]);
    i += m[0].length; }
  function kz(w) { return t[p] && t[p].x === 'n' && !t[p].b && t[p].v.toUpperCase() === w; } function kal(w) { if (!kz(w)) throw new Error(w + ' so‘zi kutilgan edi'); p++; }
  function bl(v) { return t[p] && t[p].x === 'b' && t[p].v === v; } function bol(v) { if (!bl(v)) throw new Error('«' + v + '» belgisi kutilgan edi'); p++; }
  function nom() { if (!t[p] || t[p].x !== 'n') throw new Error('Nom kutilgan edi'); return t[p++].v; }
  function ustun() { var a = nom(); if (bl('.')) { p++; return { j: a, u: bl('*') ? (p++, '*') : nom() }; } return { u: a }; }
  var AG = ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'];
  function element() { var e; if (bl('*')) { p++; return { u: '*' }; }
    if (t[p] && t[p].x === 'n' && !t[p].b && AG.indexOf(t[p].v.toUpperCase()) >= 0 && t[p + 1] && t[p + 1].v === '(') { e = { ag: t[p].v.toUpperCase() }; p += 2; if (bl('*')) { p++; e.k = { u: '*' }; } else e.k = ustun(); bol(')'); if (e.k.u === '*' && e.ag !== 'COUNT') throw new Error(e.ag + ' ichida ustun nomi yoziladi'); } else e = ustun();
    if (kz('AS')) { p++; e.nom = nom(); } return e; }
  kal('SELECT'); var dis = false, top = 0, el = []; if (kz('DISTINCT')) { p++; dis = true; } if (kz('TOP')) { p++; if (!t[p] || typeof t[p].v !== 'number') throw new Error('TOP dan keyin son yoziladi'); top = t[p++].v; }
  el.push(element()); while (bl(',')) { p++; el.push(element()); } kal('FROM');
  function jad() { var n = nom(), k = Object.keys(J).filter(function (x) { return x.toLowerCase() === n.toLowerCase(); })[0]; if (!k) throw new Error('«' + n + '» jadvali yo‘q'); return { n: k, u: J[k].ustun.map(function (u) { return { j: k, u: u }; }), s: J[k].satr }; }
  var A = jad(), U = A.u, S = A.s;
  function top_(k) { var r = []; U.forEach(function (u, i) { if (u.u.toLowerCase() === k.u.toLowerCase() && (!k.j || u.j.toLowerCase() === k.j.toLowerCase())) r.push(i); }); if (!r.length) throw new Error('«' + (k.j ? k.j + '.' : '') + k.u + '» ustuni yo‘q'); if (r.length > 1) throw new Error('«' + k.u + '» ikkala jadvalda bor: jadval nomini ham yozing'); return r[0]; }
  if (kz('INNER') || kz('JOIN')) { if (kz('INNER')) p++; kal('JOIN'); var B = jad(); U = A.u.concat(B.u); kal('ON'); var qv = bl('('); if (qv) p++; var a = top_(ustun()); bol('='); var b = top_(ustun()); if (qv) bol(')'); var Y = []; A.s.forEach(function (x) { B.s.forEach(function (y) { var z = x.concat(y); if (sol(z[a], z[b]) === 0) Y.push(z); }); }); S = Y; }
  function sol(a, b) { if (a === null || b === null) return a === b ? 0 : a === null ? -1 : 1; if (typeof a !== typeof b) throw new Error('Son va matn solishtirilyapti: matn qo‘shtirnoqda, son qo‘shtirnoqsiz yoziladi'); if (typeof a === 'string') { a = a.toLowerCase(); b = b.toLowerCase(); } return a < b ? -1 : a > b ? 1 : 0; }
  function qiy() { if (!t[p]) throw new Error('So‘rov tugallanmagan'); if (t[p].x === 'q') { var v = t[p++].v; return function () { return v; }; } var i = top_(ustun()); return function (r) { return r[i]; }; }
  function yoki() { var a = va(); while (kz('OR')) { p++; a = (function (x, y) { return function (r) { return x(r) || y(r); }; })(a, va()); } return a; }
  function va() { var a = emas(); while (kz('AND')) { p++; a = (function (x, y) { return function (r) { return x(r) && y(r); }; })(a, emas()); } return a; }
  function emas() { if (kz('NOT')) { p++; var a = emas(); return function (r) { return !a(r); }; } if (bl('(')) { p++; var b = yoki(); bol(')'); return b; } return shart(); }
  function shart() { var a = qiy(), yoq = false, r;
    if (kz('IS')) { p++; if (kz('NOT')) { p++; yoq = true; } kal('NULL'); return function (z) { return (a(z) === null) !== yoq; }; }
    if (kz('NOT')) { p++; yoq = true; }
    if (kz('LIKE')) { p++; var n = qiy()(null), re = new RegExp('^' + String(n).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/[*%]/g, '.*').replace(/[?_]/g, '.') + '$', 'i'); r = function (z) { return a(z) !== null && re.test(String(a(z))); }; }
    else if (kz('BETWEEN')) { p++; var x = qiy(); kal('AND'); var y = qiy(); r = function (z) { return a(z) !== null && sol(a(z), x(z)) >= 0 && sol(a(z), y(z)) <= 0; }; }
    else if (kz('IN')) { p++; bol('('); var L = [qiy()]; while (bl(',')) { p++; L.push(qiy()); } bol(')'); r = function (z) { return L.some(function (f) { return sol(a(z), f(z)) === 0; }); }; }
    else { if (!t[p] || !/^(=|<>|<|>|<=|>=)$/.test(t[p].v)) throw new Error('Shartda taqqoslash belgisi yo‘q'); var o = t[p++].v, b = qiy(); r = function (z) { if (a(z) === null || b(z) === null) return false; var c = sol(a(z), b(z)); return o === '=' ? !c : o === '<>' ? !!c : o === '<' ? c < 0 : o === '>' ? c > 0 : o === '<=' ? c <= 0 : c >= 0; }; }
    return function (z) { return r(z) !== yoq; }; }
  if (kz('WHERE')) { p++; var w = yoki(); S = S.filter(w); }
  var G = null; if (kz('GROUP')) { p++; kal('BY'); G = [top_(ustun())]; while (bl(',')) { p++; G.push(top_(ustun())); } }
  var ag = el.some(function (e) { return e.ag; }), C = []; el.forEach(function (e) { if (e.ag) { C.push({ ag: e.ag, i: e.k.u === '*' ? -1 : top_(e.k), n: e.nom || e.ag + '(' + e.k.u + ')' }); return; } if (e.u === '*') { U.forEach(function (u, i) { if (!e.j || u.j.toLowerCase() === e.j.toLowerCase()) C.push({ i: i, n: u.u }); }); return; } var i = top_(e); C.push({ i: i, n: e.nom || U[i].u }); });
  var R;
  if (ag || G) { G = G || []; C.forEach(function (c) { if (!c.ag && G.indexOf(c.i) < 0) throw new Error('«' + c.n + '» GROUP BY da yo‘q'); }); var gr = {}, tr = []; S.forEach(function (r) { var k = JSON.stringify(G.map(function (i) { return r[i]; })); if (!gr[k]) { gr[k] = []; tr.push(k); } gr[k].push(r); }); if (!G.length && !tr.length) { gr.x = []; tr.push('x'); }
    R = tr.map(function (k) { var g = gr[k]; return { a: g[0] || [], c: C.map(function (c) { if (!c.ag) return g[0][c.i]; if (c.i < 0) return g.length; var v = g.map(function (r) { return r[c.i]; }).filter(function (x) { return x !== null; }); if (c.ag === 'COUNT') return v.length; if (!v.length) return null; if (c.ag === 'MIN' || c.ag === 'MAX') return v.reduce(function (x, y) { return (sol(x, y) < 0) === (c.ag === 'MIN') ? x : y; }); v.forEach(function (x) { if (typeof x !== 'number') throw new Error(c.ag + ' faqat sonli ustunda ishlaydi'); }); var s = v.reduce(function (x, y) { return x + y; }, 0); return c.ag === 'SUM' ? s : s / v.length; }) }; }); }
  else R = S.map(function (r) { return { a: r, c: C.map(function (c) { return r[c.i]; }) }; });
  var tartib = false; if (kz('ORDER')) { p++; kal('BY'); tartib = true; var O = []; do { var f, e = element(); if (e.ag) { var ix = C.map(function (c) { return c.ag && c.ag === e.ag && c.i === (e.k.u === '*' ? -1 : top_(e.k)); }).indexOf(true); if (ix < 0) throw new Error('ORDER BY dagi funksiya SELECT da ham bo‘lsin'); f = (function (i) { return function (r) { return r.c[i]; }; })(ix); } else { var nx = C.map(function (c) { return c.n.toLowerCase(); }).indexOf(e.u.toLowerCase()); if (!e.j && nx >= 0) f = (function (i) { return function (r) { return r.c[i]; }; })(nx); else f = (function (i) { return function (r) { return r.a[i]; }; })(top_(e)); } var d = 1; if (kz('DESC')) { p++; d = -1; } else if (kz('ASC')) p++; O.push([f, d]); } while (bl(',') && ++p); R = R.map(function (r, i) { return [r, i]; }).sort(function (x, y) { for (var i = 0; i < O.length; i++) { var c = sol(O[i][0](x[0]), O[i][0](y[0])) * O[i][1]; if (c) return c; } return x[1] - y[1]; }).map(function (x) { return x[0]; }); }
  if (p < t.length) throw new Error('Ortiqcha yoki noto‘g‘ri joyda: ' + t[p].v);
  var N = R.map(function (r) { return r.c; }); if (dis) { var k = {}; N = N.filter(function (r) { var j = JSON.stringify(r); return k[j] ? false : (k[j] = true); }); } if (top) N = N.slice(0, top);
  return { ustun: C.map(function (c) { return c.n; }), satr: N, tartib: tartib };
}
function sorovTek(J, y, sql) {
  var r; try { r = sorov(J, sql); } catch (e) { return { ok: false, x: e.message + '.' }; }
  var K = {}; Object.keys(J).forEach(function (n) { var s = J[n].satr; K[n] = { ustun: J[n].ustun, satr: s.filter(function (_, i) { return i % 3 !== 1; }).reverse() }; });
  function bir(q) { var s = q.satr.map(function (r) { return JSON.stringify(r); }); return s; }
  var kut = sorov(J, y), ok = true; [J, K].forEach(function (z) { var a = sorov(z, sql), b = sorov(z, y), x = bir(a), w = bir(b); if (!b.tartib) { x.sort(); w.sort(); } if (x.join('\n') !== w.join('\n')) ok = false; });
  if (ok) return { ok: true, r: r };
  return { ok: false, r: r, x: r.ustun.length !== kut.ustun.length ? 'Ustunlar soni boshqacha: ' + kut.ustun.length + ' ta bo‘lishi kerak.' : r.satr.length !== kut.satr.length ? 'Satrlar soni boshqacha: ' + kut.satr.length + ' ta bo‘lishi kerak. Shartni tekshiring.' : 'Satrlar yoki ustunlar tartibi, yoki shart boshqacha.' };
}

/* ================= Word ================= */
function hujjat(q) { return q.map(function (a) { return { tekis: 'chap', uslub: 'oddiy', royxat: '', soz: a.split(' ').map(function (s) { return { t: s, b: false, i: false, u: false, rang: '', olcham: 14 }; }) }; }); }
/* amal: [tanlov, nom, qiymat]; tanlov: 'hammasi' | [abzats] | [abzats, birinchi so‘z, oxirgi so‘z] */
function bezat(h, amal) {
  h = JSON.parse(JSON.stringify(h));
  amal.forEach(function (a) {
    var T = a[0] === 'hammasi' ? h.map(function (_, i) { return [i]; }) : Array.isArray(a[0][0]) ? a[0] : [a[0]], so = [], ab = [];
    T.forEach(function (x) { if (ab.indexOf(h[x[0]]) < 0) ab.push(h[x[0]]); h[x[0]].soz.forEach(function (s, i) { if (x.length < 2 || (i >= x[1] && i <= (x[2] === undefined ? x[1] : x[2]))) so.push(s); }); });
    var n = a[1], v = a[2];
    if (n === 'b' || n === 'i' || n === 'u') { var y = !so.every(function (s) { return s[n]; }); so.forEach(function (s) { s[n] = y; }); }
    else if (n === 'rang' || n === 'olcham') so.forEach(function (s) { s[n] = v; });
    else if (n === 'royxat') { var hm = ab.every(function (x) { return x.royxat === v; }); ab.forEach(function (x) { x.royxat = hm ? '' : v; }); }
    else ab.forEach(function (x) { x[n] = v; });
  });
  return h;
}
formula({}, '1');
window.OFIS = { bichim: bichim, funksiyalar: OFISFN, RUS: RUS, xatomi: xatomi, hisobla: hisobla, kochir: kochir, korsat: korsat, toldir: toldir, excelTek: excelTek, ustunHarf: ustunHarf, ustunSon: ustunSon, sorov: sorov, sorovTek: sorovTek, hujjat: hujjat, bezat: bezat };
})();
