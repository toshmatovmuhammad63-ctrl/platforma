/* Qolipga solingan Word fayldan PDF va taqdimot (PPTX) yasash.
   Hammasi qurilmaning o‘zida: fayl hech qayerga yuborilmaydi. Matn o‘quvchiniki, sayt hech narsa to‘qimaydi.
   PDF kutubxonasi (jsPDF) va shrift faqat tugma bosilganda yuklanadi. */
(function () {
'use strict';
var W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
var R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
var WP = 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing';
var A = 'http://schemas.openxmlformats.org/drawingml/2006/main';
var M = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
var EMU = 12700; /* 1 pt */

/* ---------- DOM yordamchilari ---------- */
function bolalar(el, nom) { var r = []; if (!el) return r; for (var c = el.firstElementChild; c; c = c.nextElementSibling) if (c.localName === nom && c.namespaceURI === W) r.push(c); return r; }
function bola(el, nom) { return bolalar(el, nom)[0] || null; }
function hamma(el, nom, ns) { return Array.prototype.slice.call(el.getElementsByTagNameNS(ns || W, nom)); }
function atr(el, nom) { return el ? el.getAttributeNS(W, nom) || el.getAttribute('w:' + nom) : null; }
function son(el, nom) { var v = atr(el, nom); return v === null || v === '' ? undefined : +v; }
function yoqilgan(el) { if (!el) return undefined; var v = atr(el, 'val'); return !(v === '0' || v === 'false' || v === 'off' || v === 'none'); }

/* ---------- Uslublar ---------- */
function rPrOqi(rp) {
  var o = {}; if (!rp) return o;
  var b = yoqilgan(bola(rp, 'b')); if (b !== undefined) o.b = b;
  var i = yoqilgan(bola(rp, 'i')); if (i !== undefined) o.i = i;
  var u = bola(rp, 'u'); if (u) o.u = atr(u, 'val') !== 'none';
  var sz = son(bola(rp, 'sz'), 'val'); if (sz) o.sz = sz / 2;
  var va = atr(bola(rp, 'vertAlign'), 'val'); if (va) o.va = va === 'superscript' ? 1 : va === 'subscript' ? -1 : 0;
  var caps = yoqilgan(bola(rp, 'caps')); if (caps !== undefined) o.caps = caps;
  var vanish = yoqilgan(bola(rp, 'vanish')); if (vanish !== undefined) o.yashirin = vanish;
  return o;
}
function pPrOqi(pr) {
  var o = {}; if (!pr) return o;
  var jc = atr(bola(pr, 'jc'), 'val'); if (jc) o.jc = jc === 'both' || jc === 'distribute' ? 'both' : jc === 'center' ? 'center' : jc === 'right' || jc === 'end' ? 'right' : 'left';
  var ind = bola(pr, 'ind');
  if (ind) {
    var l = son(ind, 'left'); if (l === undefined) l = son(ind, 'start'); if (l !== undefined) o.chap = l / 20;
    var rr = son(ind, 'right'); if (rr === undefined) rr = son(ind, 'end'); if (rr !== undefined) o.ong = rr / 20;
    var f = son(ind, 'firstLine'), h = son(ind, 'hanging'); if (h !== undefined) o.abzas = -h / 20; else if (f !== undefined) o.abzas = f / 20;
  }
  var sp = bola(pr, 'spacing');
  if (sp) {
    var b = son(sp, 'before'), a = son(sp, 'after'), line = son(sp, 'line'), lr = atr(sp, 'lineRule');
    if (b !== undefined) o.oldin = b / 20; if (a !== undefined) o.keyin = a / 20;
    if (line !== undefined) { if (!lr || lr === 'auto') { o.koef = line / 240; o.aniq = 0; } else { o.aniq = line / 20; } }
  }
  var v = yoqilgan(bola(pr, 'pageBreakBefore')); if (v !== undefined) o.yangiBet = v;
  v = yoqilgan(bola(pr, 'keepNext')); if (v !== undefined) o.keyingiBilan = v;
  var ol = son(bola(pr, 'outlineLvl'), 'val'); if (ol !== undefined) o.daraja = ol < 9 ? ol + 1 : 0;
  var num = bola(pr, 'numPr');
  if (num) { var id = atr(bola(num, 'numId'), 'val'); if (id !== null) o.numId = id; var lv = son(bola(num, 'ilvl'), 'val'); if (lv !== undefined) o.ilvl = lv; }
  return o;
}
function qosh() { var o = {}, i, k; for (i = 0; i < arguments.length; i++) for (k in arguments[i]) if (arguments[i][k] !== undefined) o[k] = arguments[i][k]; return o; }
function uslublar(d) {
  var m = {}, odatP = null, dp = {}, dr = {};
  if (d) {
    var dd = hamma(d, 'docDefaults')[0];
    if (dd) { dp = pPrOqi(bola(bola(dd, 'pPrDefault'), 'pPr')); dr = rPrOqi(bola(bola(dd, 'rPrDefault'), 'rPr')); }
    hamma(d, 'style').forEach(function (s) {
      var id = atr(s, 'styleId'), tp = bola(s, 'tblPr');
      m[id] = { ota: atr(bola(s, 'basedOn'), 'val'), nom: (atr(bola(s, 'name'), 'val') || '').toLowerCase(), p: pPrOqi(bola(s, 'pPr')), r: rPrOqi(bola(s, 'rPr')), chegara: tp ? chegaraBor(bola(tp, 'tblBorders')) : undefined };
      if (atr(s, 'type') === 'paragraph' && atr(s, 'default') === '1') odatP = id;
    });
  }
  function zanjir(id) { var l = [], i; for (i = 0; id && m[id] && i < 10; i++) { l.unshift(m[id]); id = m[id].ota; } return l; }
  return { m: m, dp: dp, dr: dr, odatP: odatP, zanjir: zanjir };
}
function chegaraBor(tb) {
  if (!tb) return undefined;
  for (var c = tb.firstElementChild; c; c = c.nextElementSibling) { var v = atr(c, 'val'); if (v && v !== 'none' && v !== 'nil') return true; }
  return false;
}

/* ---------- Raqamlash ---------- */
function raqamlash(d) {
  var abs = {}, num = {};
  if (d) {
    hamma(d, 'abstractNum').forEach(function (a) {
      var lv = {};
      bolalar(a, 'lvl').forEach(function (l) {
        lv[atr(l, 'ilvl')] = { fmt: atr(bola(l, 'numFmt'), 'val') || 'decimal', matn: atr(bola(l, 'lvlText'), 'val') || '', boshi: son(bola(l, 'start'), 'val') || 1, p: pPrOqi(bola(l, 'pPr')) };
      });
      abs[atr(a, 'abstractNumId')] = lv;
    });
    hamma(d, 'num').forEach(function (n) { num[atr(n, 'numId')] = atr(bola(n, 'abstractNumId'), 'val'); });
  }
  var sanoq = {};
  function harf(n, katta) { var s = ''; while (n > 0) { n--; s = String.fromCharCode(97 + n % 26) + s; n = Math.floor(n / 26); } return katta ? s.toUpperCase() : s; }
  function rim(n) { var l = [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']], s = ''; l.forEach(function (x) { while (n >= x[0]) { s += x[1]; n -= x[0]; } }); return s; }
  return function (numId, ilvl) {
    var aid = num[numId], lv = abs[aid]; if (!lv || !lv[ilvl]) return null;
    var k = sanoq[aid] = sanoq[aid] || {};
    k[ilvl] = k[ilvl] === undefined ? lv[ilvl].boshi : k[ilvl] + 1;
    Object.keys(k).forEach(function (j) { if (+j > +ilvl) delete k[j]; });
    var d0 = lv[ilvl], t;
    if (d0.fmt === 'bullet') t = '•';
    else if (d0.fmt === 'none') t = '';
    else t = d0.matn.replace(/%(\d)/g, function (x, i) {
      var j = +i - 1, q = lv[j] || d0, n = k[j] === undefined ? q.boshi : k[j];
      return q.fmt === 'lowerLetter' ? harf(n) : q.fmt === 'upperLetter' ? harf(n, true) : q.fmt === 'lowerRoman' ? rim(n) : q.fmt === 'upperRoman' ? rim(n).toUpperCase() : String(n);
    });
    return { matn: t, p: d0.p };
  };
}

/* ---------- docx → model ---------- */
function model(baytlar) {
  var ich = window.FORMATLASH.ich, z = ich.zipOqi(baytlar.buffer ? baytlar.buffer.slice(baytlar.byteOffset, baytlar.byteOffset + baytlar.byteLength) : baytlar), xar = {};
  z.forEach(function (f) { xar[f.nom] = f; });
  var td = new TextDecoder();
  function ol(n) { return xar[n] ? ich.och(xar[n]).then(function (a) { return td.decode(a); }) : Promise.resolve(''); }
  function xml(t) { return t ? new DOMParser().parseFromString(t, 'application/xml') : null; }
  return Promise.all([ol('word/document.xml'), ol('word/styles.xml'), ol('word/numbering.xml'), ol('word/_rels/document.xml.rels'), ol('word/footnotes.xml')]).then(function (a) {
    var doc = xml(a[0]), st = uslublar(xml(a[1])), rq = raqamlash(xml(a[2])), rels = {}, fn = {}, ogoh = { formula: 0, rasm: 0 };
    var rx = xml(a[3]); if (rx) Array.prototype.forEach.call(rx.getElementsByTagName('Relationship'), function (r) { if (r.getAttribute('TargetMode') !== 'External') rels[r.getAttribute('Id')] = r.getAttribute('Target'); });
    var fx = xml(a[4]); if (fx) hamma(fx, 'footnote').forEach(function (f) { fn[atr(f, 'id')] = hamma(f, 't').map(function (t) { return t.textContent; }).join('').trim(); });
    var rasmlar = {}, kerak = [], izohlar = [];
    function rasmOl(rid, w, h) {
      var t = rels[rid]; if (!t) return null;
      var yol = t.charAt(0) === '/' ? t.slice(1) : 'word/' + t.replace(/^\.\//, '');
      var tur = (/\.(\w+)$/.exec(yol) || [])[1]; tur = (tur || '').toLowerCase();
      var r = { k: 'rasm', yol: yol, tur: tur === 'jpg' ? 'jpeg' : tur, w: w, h: h, data: null };
      if (xar[yol]) kerak.push(r); else ogoh.rasm++;
      return r;
    }
    var toc = false, maydon = [];
    function paragraf(p) {
      var pr = bola(p, 'pPr'), sid = (pr && atr(bola(pr, 'pStyle'), 'val')) || st.odatP;
      var zz = st.zanjir(sid), pPr = {}, rBaza = qosh(st.dr), sty = '';
      zz.forEach(function (s) { pPr = qosh(pPr, s.p); rBaza = qosh(rBaza, s.r); sty += ' ' + s.nom; });
      var oz = pPrOqi(pr), mk = null;
      var jamiP = qosh(st.dp, pPr, oz);
      if (jamiP.numId !== undefined && jamiP.numId !== '0') mk = rq(jamiP.numId, jamiP.ilvl || 0);
      if (mk) jamiP = qosh(st.dp, pPr, mk.p, oz);
      var hm = /heading (\d)/.exec(sty); if (hm && jamiP.daraja === undefined) jamiP.daraja = +hm[1];
      var bloklar = [], runs = [], tocBoshi = false, tocDa = toc;
      var blok = function () { return qosh(jamiP, { k: 'p', runs: runs, marker: mk ? mk.matn : '', sz: (runs[0] && runs[0].sz) || rBaza.sz || 12 }); };
      function yugur(r) {
        var rp = bola(r, 'rPr'), rs = atr(bola(rp, 'rStyle'), 'val'), o = qosh(rBaza);
        if (rs) st.zanjir(rs).forEach(function (s) { o = qosh(o, s.r); });
        o = qosh(o, rPrOqi(rp)); if (o.yashirin) return;
        function matn(t) { if (!t) return; runs.push({ t: o.caps ? t.toUpperCase() : t, b: !!o.b, i: !!o.i, u: !!o.u, sz: o.sz || 12, va: o.va || 0 }); }
        for (var c = r.firstElementChild; c; c = c.nextElementSibling) {
          var n = c.localName;
          if (n === 'fldChar') {
            var ft = atr(c, 'fldCharType');
            if (ft === 'begin') maydon.push({ toc: false });
            else if (ft === 'end') { var m = maydon.pop(); if (m && m.toc) toc = false; }
          } else if (n === 'instrText') { if (/^\s*TOC\b/.test(c.textContent) && maydon.length) { maydon[maydon.length - 1].toc = true; toc = true; tocBoshi = true; } }
          else if (n === 't') matn(c.textContent);
          else if (n === 'tab' || n === 'ptab') matn('\t');
          else if (n === 'noBreakHyphen') matn('‑');
          else if (n === 'br' || n === 'cr') { if (atr(c, 'type') === 'page') runs.push({ betUzish: true }); else runs.push({ qator: true }); }
          else if (n === 'footnoteReference') { var id = atr(c, 'id'); if (fn[id]) { izohlar.push(fn[id]); o.va = 1; matn(String(izohlar.length)); } }
          else if (n === 'drawing') rasmDrawing(c);
          else if (n === 'pict' || n === 'object') {
            Array.prototype.forEach.call(c.getElementsByTagNameNS('urn:schemas-microsoft-com:vml', 'imagedata'), function (im) {
              var sh = im.parentNode, css = (sh && sh.getAttribute('style')) || '', w = /width:([\d.]+)pt/.exec(css), h = /height:([\d.]+)pt/.exec(css);
              var x = rasmOl(im.getAttributeNS(R, 'id'), w ? +w[1] : 200, h ? +h[1] : 150); if (x) runs.push({ rasm: x });
            });
          } else if (n === 'AlternateContent') { var ch = c.getElementsByTagNameNS(W, 'drawing')[0]; if (ch) rasmDrawing(ch); }
        }
      }
      function rasmDrawing(d) {
        var ext = hamma(d, 'extent', WP)[0], bl = hamma(d, 'blip', A)[0];
        if (bl) { var x = rasmOl(bl.getAttributeNS(R, 'embed') || bl.getAttribute('r:embed'), ext ? +ext.getAttribute('cx') / EMU : 200, ext ? +ext.getAttribute('cy') / EMU : 150); if (x) runs.push({ rasm: x }); }
      }
      (function yur(el) {
        for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
          var n = c.localName;
          if (n === 'pPr' || n === 'del' || n === 'moveFrom' || n === 'txbxContent') continue;
          if (c.namespaceURI === M && (n === 'oMath' || n === 'oMathPara')) { ogoh.formula++; var mt = hamma(c, 't', M).map(function (t) { return t.textContent; }).join(''); if (mt) runs.push({ t: mt, i: true, sz: rBaza.sz || 12, va: 0 }); continue; }
          if (n === 'r' && c.namespaceURI === W) yugur(c); else yur(c);
        }
      })(p);
      /* sahifa uzilishi va rasm bo‘yicha bo‘laklash */
      var barchasi = runs; runs = [];
      var uzildi = false, bor = false;
      barchasi.forEach(function (x) {
        if (x.betUzish) { if (runs.length) { bloklar.push(blok()); bor = true; runs = []; } uzildi = true; return; }
        if (x.rasm) {
          if (runs.length) { bloklar.push(blok()); runs = []; }
          x.rasm.jc = jamiP.jc || 'left'; x.rasm.yangiBet = uzildi || (!bor && jamiP.yangiBet); bloklar.push(x.rasm); uzildi = false; bor = true; return;
        }
        runs.push(x);
      });
      if (runs.length || !bor) { var b = blok(); if (uzildi) b.yangiBet = true; if (bor) { b.oldin = 0; b.marker = ''; } bloklar.push(b); uzildi = false; }
      if (uzildi) bloklar.push({ k: 'uzish' });
      if (tocBoshi || tocDa) bloklar.forEach(function (b) { if (b.k === 'p' && b.runs.length) b.toc = true; });
      return bloklar;
    }
    function jadval(tbl) {
      var grid = bolalar(bola(tbl, 'tblGrid'), 'gridCol').map(function (c) { return (son(c, 'w') || 0) / 20; });
      var tp = bola(tbl, 'tblPr'), ch = chegaraBor(bola(tp, 'tblBorders'));
      if (ch === undefined) st.zanjir(atr(bola(tp, 'tblStyle'), 'val')).forEach(function (s) { if (s.chegara !== undefined) ch = s.chegara; });
      var qator = bolalar(tbl, 'tr').map(function (tr) {
        var cells = [];
        (function yur(el) {
          for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
            if (c.localName === 'tc') {
              var cp = bola(c, 'tcPr'), vm = bola(cp, 'vMerge');
              cells.push({ span: son(bola(cp, 'gridSpan'), 'val') || 1, vm: vm ? (atr(vm, 'val') === 'restart' ? 'bosh' : 'davom') : '', bl: tana(c) });
            } else if (c.localName === 'sdt' || c.localName === 'sdtContent' || c.localName === 'customXml') yur(c);
          }
        })(tr);
        return cells;
      });
      var ustun = qator.reduce(function (m, q) { return Math.max(m, q.reduce(function (s, c) { return s + c.span; }, 0)); }, grid.length);
      while (grid.length < ustun) grid.push(60);
      return { k: 'jadval', grid: grid, qator: qator, chegara: !!ch, jc: atr(bola(tp, 'jc'), 'val') || '' };
    }
    function tana(el) {
      var r = [];
      for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
        if (c.namespaceURI === W && c.localName === 'p') r.push.apply(r, paragraf(c));
        else if (c.namespaceURI === W && c.localName === 'tbl') r.push(jadval(c));
        else if (c.localName === 'sdt' || c.localName === 'sdtContent' || c.localName === 'customXml' || c.localName === 'ins') r.push.apply(r, tana(c));
      }
      return r;
    }
    function sahifa(sp) {
      var sz = bola(sp, 'pgSz'), mar = bola(sp, 'pgMar');
      return { w: (son(sz, 'w') || 11906) / 20, h: (son(sz, 'h') || 16838) / 20, t: Math.abs(son(mar, 'top') === undefined ? 1134 : son(mar, 'top')) / 20, b: Math.abs(son(mar, 'bottom') === undefined ? 1134 : son(mar, 'bottom')) / 20,
        l: (son(mar, 'left') === undefined ? 1701 : son(mar, 'left')) / 20, r: (son(mar, 'right') === undefined ? 850 : son(mar, 'right')) / 20, raqam: !!(sp && bola(sp, 'footerReference')), titul: !!(sp && bola(sp, 'titlePg')) };
    }
    var body = bola(doc.documentElement, 'body'), seksiyalar = [], cur = [];
    Array.prototype.forEach.call(body.children, function (el) {
      if (el.localName === 'sectPr') { seksiyalar.push({ sahifa: sahifa(el), bl: cur }); cur = []; return; }
      var w = el.ownerDocument.createElementNS(W, 'w:x'); w.appendChild(el.cloneNode(true));
      cur.push.apply(cur, tana(w));
      var sp = el.localName === 'p' && bola(bola(el, 'pPr'), 'sectPr');
      if (sp) { seksiyalar.push({ sahifa: sahifa(sp), bl: cur }); cur = []; }
    });
    if (cur.length || !seksiyalar.length) seksiyalar.push({ sahifa: seksiyalar.length ? seksiyalar[seksiyalar.length - 1].sahifa : sahifa(null), bl: cur });
    if (izohlar.length) {
      var oxir = seksiyalar[seksiyalar.length - 1].bl;
      oxir.push({ k: 'p', runs: [{ t: 'Izohlar', b: true, sz: 12, va: 0 }], sz: 12, oldin: 12, marker: '' });
      izohlar.forEach(function (t, i) { oxir.push({ k: 'p', runs: [{ t: (i + 1) + '. ' + t, sz: 10, va: 0 }], sz: 10, marker: '' }); });
    }
    return Promise.all(kerak.map(function (r) { return ich.och(xar[r.yol]).then(function (d) { r.data = d; }); })).then(function () { return { seksiyalar: seksiyalar, ogoh: ogoh }; });
  });
}

/* ---------- Kutubxonani yuklash ---------- */
var vada = null;
function skript(src) {
  return new Promise(function (ok, yoq) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { s.remove(); yoq(new Error('kutubxona')); }; document.head.appendChild(s); });
}
function pdfKutubxona() {
  if (window.jspdf && window.PROPC_SHRIFT) return Promise.resolve();
  if (!vada) vada = Promise.all([window.jspdf ? null : skript('kutubxona/jspdf/jspdf.umd.min.js'), window.PROPC_SHRIFT ? null : skript('kutubxona/jspdf/shrift.js')]).then(function () {
    if (!window.jspdf || !window.PROPC_SHRIFT) throw new Error('kutubxona');
  }).catch(function (e) { vada = null; throw e; });
  return vada;
}

/* jsPDF PNG va JPEG ni tushunadi; boshqalarini brauzer PNG ga o‘giradi */
function rasmTayyor(r) {
  if (r.tur === 'png' || r.tur === 'jpeg') return Promise.resolve();
  if (!window.createImageBitmap || !/^(gif|bmp|webp)$/.test(r.tur)) { r.data = null; return Promise.resolve(); }
  return createImageBitmap(new Blob([r.data], { type: 'image/' + r.tur })).then(function (bm) {
    var c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; c.getContext('2d').drawImage(bm, 0, 0);
    return new Promise(function (ok) { c.toBlob(function (b) { b.arrayBuffer().then(function (a) { r.data = new Uint8Array(a); r.tur = 'png'; ok(); }); }, 'image/png'); });
  }).catch(function () { r.data = null; });
}
function rasmlar(mo) {
  var l = [];
  function yig(bl) { bl.forEach(function (b) { if (b.k === 'rasm' && b.data) l.push(b); else if (b.k === 'jadval') b.qator.forEach(function (q) { q.forEach(function (c) { yig(c.bl); }); }); }); }
  mo.seksiyalar.forEach(function (s) { yig(s.bl); });
  return l;
}

/* ---------- PDF ---------- */
function chiz(mo) {
  var J = window.jspdf.jsPDF, birinchi = mo.seksiyalar[0].sahifa;
  var pdf = new J({ unit: 'pt', format: [birinchi.w, birinchi.h], orientation: birinchi.w > birinchi.h ? 'landscape' : 'portrait', compress: true });
  [['r', 'normal'], ['b', 'bold'], ['i', 'italic'], ['bi', 'bolditalic']].forEach(function (x) {
    pdf.addFileToVFS('ps-' + x[0] + '.ttf', window.PROPC_SHRIFT[x[0]]); pdf.addFont('ps-' + x[0] + '.ttf', 'ProPCSerif', x[1]);
  });
  var joriyShrift = '';
  function shrift(b, i, sz) {
    var k = (b ? 1 : 0) + '' + (i ? 1 : 0) + sz;
    if (k !== joriyShrift) { pdf.setFont('ProPCSerif', b && i ? 'bolditalic' : b ? 'bold' : i ? 'italic' : 'normal'); pdf.setFontSize(sz); joriyShrift = k; }
  }
  var keng = {};
  function eni(t, b, i, sz) {
    var k = (b ? 'b' : '') + (i ? 'i' : '') + '|' + t, v = keng[k];
    if (v === undefined) { shrift(b, i, 100); v = keng[k] = pdf.getStringUnitWidth(t) * 100 / 100; }
    return v * sz;
  }
  /* shriftda yo‘q belgilar (masalan, emoji) tushirib qoldiriladi */
  var YOQ = /[^\t\n\u0020-\u024F\u02B0-\u036F\u0370-\u03FF\u0400-\u052F\u1E00-\u1EFF\u2000-\u206F\u2070-\u209F\u20A0-\u20CF\u2100-\u218F\u2190-\u23FF\u25A0-\u25FF\uFB00-\uFB04]/g;

  /* xatboshini qatorlarga bo‘lish */
  function qatorla(b, kenglik) {
    var chap = b.chap || 0, ong = b.ong || 0, abzas = b.abzas || 0;
    var toklar = [];
    b.runs.forEach(function (r) {
      if (r.qator) { toklar.push({ br: true }); return; }
      var sz = r.va ? r.sz * 0.65 : r.sz;
      String(r.t).replace(YOQ, '').split(/(\t| +)/).forEach(function (s) {
        if (!s) return;
        var t = { t: s, b: r.b, i: r.i, u: r.u, sz: sz, asl: r.sz, va: r.va, bosh: s.charAt(0) === ' ' };
        t.tab = s === '\t'; t.w = t.tab ? 0 : eni(s, t.b, t.i, sz); toklar.push(t);
      });
    });
    var qatorlar = [], q = [], w = 0, birinchiQ = true;
    var marker = b.marker ? b.marker + ' ' : '';
    function joyi() { return Math.max(30, kenglik - chap - ong - (birinchiQ ? abzas : 0)); }
    function yop(majburiy) {
      while (q.length && q[q.length - 1].bosh) w -= q.pop().w;
      qatorlar.push({ tk: q, w: w, x: chap + (birinchiQ ? abzas : 0), joy: joyi(), majburiy: majburiy }); q = []; w = 0; birinchiQ = false;
    }
    if (marker) { var ms = b.sz || 12; q.push({ t: marker, b: false, i: false, sz: ms, asl: ms, w: eni(marker, false, false, ms), va: 0 }); w = q[0].w; if (abzas < 0) { var bosh = -abzas; if (w < bosh) { q[0].w = bosh; w = bosh; } } }
    var i = 0;
    while (i < toklar.length) {
      var t = toklar[i];
      if (t.br) { yop(true); i++; continue; }
      if (t.tab) { var keyingi = (Math.floor((w + 1) / 35.45) + 1) * 35.45; t = { t: '', w: Math.min(keyingi - w, joyi() - w), sz: t.sz, asl: t.asl, tabBor: true }; if (t.w <= 0) { yop(false); i++; continue; } q.push(t); w += t.w; i++; continue; }
      if (t.bosh) { if (q.length || qatorlar.length === 0) { q.push(t); w += t.w; } i++; continue; }
      /* so‘z bir nechta bo‘lakdan iborat bo‘lishi mumkin */
      var soz = [t], sw = t.w, j = i + 1;
      while (j < toklar.length && !toklar[j].bosh && !toklar[j].tab && !toklar[j].br) { soz.push(toklar[j]); sw += toklar[j].w; j++; }
      if (w + sw > joyi() + 0.5 && q.some(function (x) { return !x.bosh && x.t !== marker; })) yop(false);
      if (sw > joyi()) {
        /* juda uzun so‘z (havola) — bo‘laklab */
        soz.forEach(function (s) {
          var qism = '';
          Array.from(s.t).forEach(function (h) {
            if (w + eni(qism + h, s.b, s.i, s.sz) > joyi() && (qism || q.length)) { if (qism) { q.push(qosh(s, { t: qism, w: eni(qism, s.b, s.i, s.sz) })); w += q[q.length - 1].w; } yop(false); qism = ''; }
            qism += h;
          });
          if (qism) { q.push(qosh(s, { t: qism, w: eni(qism, s.b, s.i, s.sz) })); w += q[q.length - 1].w; }
        });
      } else soz.forEach(function (s) { q.push(s); w += s.w; });
      i = j;
    }
    if (q.length || !qatorlar.length) yop(true);
    else qatorlar[qatorlar.length - 1].majburiy = true;
    qatorlar.forEach(function (x) {
      var katta = x.tk.reduce(function (m, t) { return Math.max(m, t.asl || 0); }, 0) || b.sz || 12;
      x.sz = katta;
      x.h = b.aniq ? b.aniq : katta * 1.15 * (b.koef || 1);
    });
    return qatorlar;
  }
  function qatorChiz(x, b, chapX, y) {
    var jc = b.jc || 'left', surish = 0, qoshimcha = 0;
    if (jc === 'center') surish = (x.joy - x.w) / 2;
    else if (jc === 'right') surish = x.joy - x.w;
    else if (jc === 'both' && !x.majburiy) {
      var bosh = x.tk.filter(function (t) { return t.bosh; }).length;
      if (bosh) qoshimcha = Math.min((x.joy - x.w) / bosh, x.sz);
    }
    var px = chapX + x.x + surish, asos = y + (x.h - x.sz * 1.15) / 2 + x.sz * 0.93;
    x.tk.forEach(function (t) {
      var w = t.w + (t.bosh ? qoshimcha : 0);
      if (t.t && !t.bosh) {
        shrift(t.b, t.i, t.sz);
        var yy = asos - (t.va > 0 ? t.asl * 0.36 : t.va < 0 ? -t.asl * 0.12 : 0);
        pdf.text(t.t, px, yy);
      }
      if (t.u && w) { pdf.setLineWidth(t.sz / 20); pdf.line(px, asos + 1.6, px + w, asos + 1.6); }
      px += w;
    });
  }

  var sh = null, y = 0, bet = 0, betlar = [], sarlavhalar = [], tocJoy = [], toza_ = true;
  function yangiBet() {
    if (bet) pdf.addPage([sh.w, sh.h], sh.w > sh.h ? 'landscape' : 'portrait');
    bet++; y = sh.t; betlar.push(sh); joriyShrift = ''; toza_ = true;
  }
  function oxiri() { return sh.h - sh.b; }
  function bosh() { return y <= sh.t + 0.5; }
  function rasmOlchami(r, kenglik) {
    var w = r.w, h = r.h, boy = sh.h - sh.t - sh.b;
    if (w > kenglik) { h *= kenglik / w; w = kenglik; }
    if (h > boy) { w *= boy / h; h = boy; }
    return { w: w, h: h };
  }
  function rasmChiz(r, x, kenglik, yy, o) {
    var d = rasmOlchami(r, kenglik), px = r.jc === 'center' ? x + (kenglik - d.w) / 2 : r.jc === 'right' ? x + kenglik - d.w : x;
    if (!o) {
      try { if (r.data) pdf.addImage(r.data, r.tur.toUpperCase(), px, yy, d.w, d.h, r.yol, 'FAST'); else throw 0; }
      catch (e) { pdf.setDrawColor(150); pdf.rect(px, yy, d.w, d.h); pdf.setDrawColor(0); shrift(false, true, 10); pdf.text('[rasm: Word faylda]', px + 4, yy + 14); }
    }
    return d.h;
  }
  /* katak ichidagi bloklar balandligi va chizilishi */
  function katakBloklar(bl, kenglik) {
    var el = [];
    bl.forEach(function (b) {
      if (b.k === 'p') {
        var q = qatorla(b, kenglik);
        q.forEach(function (x, i) { el.push({ h: x.h + (i === 0 ? b.oldin || 0 : 0) + (i === q.length - 1 ? b.keyin || 0 : 0), ust: i === 0 ? b.oldin || 0 : 0, q: x, b: b }); });
      } else if (b.k === 'rasm') el.push({ h: rasmOlchami(b, kenglik).h + 2, r: b });
      else if (b.k === 'jadval') b.qator.forEach(function (qt) { el.push.apply(el, katakBloklar([{ k: 'p', runs: [{ t: qt.map(function (c) { return c.bl.map(matni).join(' '); }).join(' | '), sz: 10, va: 0 }], sz: 10, marker: '' }], kenglik)); });
    });
    return el;
  }
  function jadvalChiz(j) {
    var kenglik = sh.w - sh.l - sh.r, jami = j.grid.reduce(function (s, x) { return s + x; }, 0) || 1;
    var koef = jami > kenglik ? kenglik / jami : 1, ust = j.grid.map(function (x) { return x * koef; });
    var tw = ust.reduce(function (s, x) { return s + x; }, 0), x0 = sh.l + (j.jc === 'center' ? (kenglik - tw) / 2 : j.jc === 'right' || j.jc === 'end' ? kenglik - tw : 0);
    var qatorlar = j.qator.map(function (q) {
      var k = 0;
      return q.map(function (c) {
        var w = 0, x = 0, i; for (i = 0; i < k; i++) x += ust[i] || 0; for (i = k; i < k + c.span; i++) w += ust[i] || 0; var o = { x: x, w: w, ust: k, vm: c.vm, el: c.vm === 'davom' ? [] : katakBloklar(c.bl, Math.max(20, w - 10)), rows: 1 }; k += c.span; return o;
      });
    });
    var h = qatorlar.map(function (q) { return Math.max(16, q.reduce(function (m, c) { return c.vm ? m : Math.max(m, c.el.reduce(function (s, e) { return s + e.h; }, 0) + 4); }, 0)); });
    qatorlar.forEach(function (q, i) {
      q.forEach(function (c) {
        if (c.vm !== 'bosh') return;
        var n = i + 1; while (n < qatorlar.length && qatorlar[n].some(function (d) { return d.ust === c.ust && d.vm === 'davom'; })) n++;
        c.rows = n - i;
        var kerak = c.el.reduce(function (s, e) { return s + e.h; }, 0) + 4, bor = 0; for (var k = i; k < n; k++) bor += h[k];
        if (kerak > bor) h[n - 1] += kerak - bor;
      });
    });
    var boy = sh.h - sh.t - sh.b;
    function chegara(x, yy, w, hh) { if (j.chegara) { pdf.setLineWidth(0.5); pdf.rect(x, yy, w, hh); } }
    var i = 0;
    while (i < qatorlar.length) {
      /* birlashtirilgan kataklar guruhi bir betda qoladi */
      var oxir = i + 1, k;
      for (k = i; k < oxir; k++) qatorlar[k].forEach(function (c) { if (c.vm === 'bosh') oxir = Math.max(oxir, k + c.rows); });
      var guruh = 0; for (k = i; k < oxir; k++) guruh += h[k];
      if (guruh <= boy) {
        if (y + guruh > oxiri() + 0.5) yangiBet();
        var yy = y;
        for (k = i; k < oxir; k++) {
          qatorlar[k].forEach(function (c) {
            var hh = h[k], n;
            if (c.vm === 'davom') return;
            for (n = 1; n < c.rows; n++) hh += h[k + n] || 0;
            chegara(x0 + c.x, yy, c.w, hh);
            var cy = yy + 2;
            c.el.forEach(function (e) { if (e.r) rasmChiz(e.r, x0 + c.x + 5, c.w - 10, cy + 1); else qatorChiz(e.q, e.b, x0 + c.x + 5, cy + e.ust); cy += e.h; });
          });
          yy += h[k];
        }
        y = yy; i = oxir;
      } else {
        /* bitta betga sig‘maydigan qator: kataklar qatorma-qator davom etadi */
        var q = qatorlar[i], joy = q.map(function () { return 0; }), davom = true;
        while (davom) {
          if (oxiri() - y < 40) yangiBet();
          var qoldi = oxiri() - y, eng = 0;
          q.forEach(function (c, n) {
            var cy = y + 2;
            while (joy[n] < c.el.length && cy + c.el[joy[n]].h <= y + qoldi - 2) { var e = c.el[joy[n]]; if (e.r) rasmChiz(e.r, x0 + c.x + 5, c.w - 10, cy + 1); else qatorChiz(e.q, e.b, x0 + c.x + 5, cy + e.ust); cy += e.h; joy[n]++; }
            eng = Math.max(eng, cy - y + 2);
          });
          davom = q.some(function (c, n) { return joy[n] < c.el.length; });
          var bet_h = davom ? qoldi : eng;
          q.forEach(function (c) { chegara(x0 + c.x, y, c.w, bet_h); });
          y += bet_h;
          if (davom) yangiBet();
        }
        i++;
      }
    }
    y += 6;
  }

  mo.seksiyalar.forEach(function (s, si) {
    sh = s.sahifa; yangiBet();
    var bl = s.bl, kenglik = sh.w - sh.l - sh.r, oldingiKeyin = 0;
    bl.forEach(function (b, n) {
      /* faqat bo‘sh qatorlari bor betdan keyin yana yangi bet ochilmaydi */
      if (b.k === 'uzish') { if (!toza_) yangiBet(); return; }
      if (b.yangiBet) { if (!toza_) yangiBet(); else y = sh.t; }
      if (b.k !== 'p' || b.marker || b.runs.some(function (r) { return r.t && r.t.trim(); })) toza_ = false;
      if (b.k === 'jadval') { jadvalChiz(b); return; }
      if (b.k === 'rasm') {
        var d = rasmOlchami(b, kenglik);
        if (y + d.h > oxiri() && !bosh()) yangiBet();
        y += rasmChiz(b, sh.l, kenglik, y) + 4; return;
      }
      var toc = b.toc && b.runs.length;
      var q = qatorla(b, toc ? kenglik - 30 : kenglik);
      var oldin = bosh() && !b.yangiBet && bet > 1 ? 0 : b.oldin || 0;
      var balandlik = q.reduce(function (s2, x) { return s2 + x.h; }, 0);
      /* sarlavha keyingi matndan ajralib qolmasin */
      var kerak = oldin + (b.keyingiBilan || b.daraja ? balandlik + (b.keyin || 0) + 40 : Math.min(balandlik, q[0].h * 2));
      if (y + kerak > oxiri() + 0.5 && !bosh()) { yangiBet(); oldin = 0; }
      y += oldin;
      if (b.daraja && b.daraja <= 2 && b.runs.length) sarlavhalar.push({ t: matni(b), bet: bet });
      q.forEach(function (x, i) {
        /* yolg‘iz qator keyingi betga o‘tmasin */
        var yetim = i === q.length - 2 && q.length > 3 && y + x.h + q[i + 1].h > oxiri() + 0.5;
        if (y + x.h > oxiri() + 0.5 || yetim) yangiBet();
        qatorChiz(x, b, sh.l, y);
        if (toc && i === q.length - 1) tocJoy.push({ t: matni(b), bet: bet, y: y, h: x.h, sz: x.sz });
        y += x.h;
      });
      y += b.keyin || 0;
    });
  });
  /* mundarija raqamlari */
  var ishlatilgan = 0;
  tocJoy.forEach(function (t) {
    if (/\t\s*\d+\s*$/.test(t.t)) return;
    var nishon = t.t.trim().toLowerCase(), i;
    for (i = ishlatilgan; i < sarlavhalar.length; i++) if (sarlavhalar[i].t.trim().toLowerCase() === nishon) break;
    if (i === sarlavhalar.length) return;
    ishlatilgan = i + 1;
    pdf.setPage(t.bet); joriyShrift = ''; shrift(false, false, t.sz);
    var s = betlar[t.bet - 1];
    pdf.text(String(sarlavhalar[i].bet), s.w - s.r, t.y + (t.h - t.sz * 1.15) / 2 + t.sz * 0.93, { align: 'right' });
  });
  var i;
  for (i = 1; i <= bet; i++) {
    var s = betlar[i - 1];
    if (!s.raqam || (s.titul && i === 1)) continue;
    pdf.setPage(i); joriyShrift = ''; shrift(false, false, 12);
    pdf.text(String(i), s.l + (s.w - s.l - s.r) / 2, s.h - Math.max(20, s.b / 2 - 4), { align: 'center' });
  }
  return { blob: pdf.output('blob'), betlar: bet, sarlavhalar: sarlavhalar };
}
function matni(b) { return b.runs ? b.runs.map(function (r) { return r.t || (r.qator ? ' ' : ''); }).join('') : ''; }

function pdf(baytlar) {
  return pdfKutubxona().then(function () { return model(baytlar); }).then(function (mo) {
    return Promise.all(rasmlar(mo).map(rasmTayyor)).then(function () { var r = chiz(mo); r.ogoh = mo.ogoh; return r; });
  });
}

/* ---------- Taqdimot: faqat o‘quvchining o‘z gaplaridan ---------- */
/* gaplarga bo‘lish; «1.», «A.», «1-jadval.» kabi parchalar keyingi gapga qo‘shiladi */
function gaplar(s) {
  var l = String(s || '').match(/[^.!?…]+(?:[.!?…]+(?=\s|$)|[.!?…]*$)(?:\s|$)*/g) || [], r = [], yig = '';
  l.forEach(function (x) { yig += x; var t = yig.trim(); if (t.length < 25 || /(\d|(^|\s)[A-ZА-ЯЎҒҚҲ])\.$/.test(t)) return; r.push(yig); yig = ''; });
  if (yig.trim()) { if (r.length && yig.trim().length < 15) r[r.length - 1] += yig; else r.push(yig); }
  return r;
}
var IZOH_RASM = /^(\d+\s*-?\s*(jadval|rasm|diagramma)|(jadval|rasm|таблица|рис\.?|table|figure|fig\.)\s*№?\s*\d)/i;
function toza(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
var ADAB = /(ADABIYOT|MANBALAR|ЛИТЕРАТУР|REFERENCE)/i, OTKAZ = /^(MUNDARIJA|REJA|СОДЕРЖАНИЕ|ПЛАН|CONTENTS)/i;
function slaydlar(mo, o) {
  var tekis = [];
  mo.seksiyalar.forEach(function (s) { s.bl.forEach(function (b) { tekis.push(b); }); });
  var sarlBor = tekis.some(function (b) { return b.k === 'p' && b.daraja === 1 && toza(matni(b)); });
  var bolimlar = [], cur = sarlBor ? null : { nom: 'Asosiy mazmun', p: [], jadval: [], rasm: [] }, boshNom = '';
  if (cur) bolimlar.push(cur);
  var ota = '';
  tekis.forEach(function (b) {
    if (b.k === 'p') {
      if (b.toc) return;
      var t = toza(matni(b));
      if (b.daraja === 1 || (b.daraja === 2 && cur)) {
        if (!t) return;
        if (b.daraja === 1) ota = t;
        cur = { nom: t, ota: ota, p: [], jadval: [], rasm: [] }; bolimlar.push(cur); return;
      }
      if (!t) return;
      if (!cur) { if (!boshNom && b.jc === 'center' && t.length > 15 && t.length < 200) boshNom = t; return; }
      if (/^\[/.test(t) || /^[^\[]{0,30}:\s*\[[^\]]*\]$/.test(t)) return;
      t = t.replace(/^[•▪·*\-–—]\s+/, '');
      if (IZOH_RASM.test(t) && t.length < 160) return;
      cur.p.push({ t: t, royxat: !!b.marker });
    } else if (cur && b.k === 'jadval') cur.jadval.push(b.qator.map(function (q) { return q.map(function (c) { return { t: c.vm === 'davom' ? '' : toza(c.bl.map(matni).join(' ')), span: c.span }; }); }));
    else if (cur && b.k === 'rasm' && b.data && (b.tur === 'png' || b.tur === 'jpeg') && b.w > 60 && b.h > 40) cur.rasm.push(b);
  });
  var m = o.m || {};
  var mavzu = toza(m.mavzu) || boshNom || String(o.nom || '').replace(/_qolipda\.docx$|\.(docx|pdf|doc)$/i, '').replace(/_/g, ' ');
  var r = [{ bosh: true, sarlavha: mavzu, bandlar: [m.ism, [m.guruh, m.otm].filter(Boolean).join(', '), m.rahbar ? 'Ilmiy rahbar: ' + m.rahbar : ''].filter(Boolean) }];
  function sahifala(nom, l) {
    var qism = [], uz = 0, n = 0;
    l.forEach(function (g) {
      if (qism.length && (qism.length >= 5 || uz + g.length > 420)) { r.push({ sarlavha: nom + (n++ ? ' (davomi)' : ''), bandlar: qism }); qism = []; uz = 0; }
      qism.push(g); uz += g.length;
    });
    if (qism.length) r.push({ sarlavha: nom + (n ? ' (davomi)' : ''), bandlar: qism });
  }
  var jSoni = 0, rSoni = 0;
  bolimlar.forEach(function (bm) {
    if (OTKAZ.test(bm.nom) || r.length > 30) return;
    var l;
    if (ADAB.test(bm.nom)) l = bm.p.slice(0, 6).map(function (x) { return x.t; });
    else {
      /* har xatboshidan birinchi gap; kam bo‘lsa, keyingi gaplar ham */
      var xat = bm.p.filter(function (x) { return x.t.length > 20 || x.royxat; });
      l = xat.map(function (x) { return toza(gaplar(x.t)[0] || x.t); });
      if (l.length < 3) l = xat.reduce(function (a, x) { return a.concat(gaplar(x.t).map(toza)); }, []);
      l = l.filter(Boolean).slice(0, /XULOSA|ЗАКЛЮЧ|CONCLUSION/i.test(bm.nom) ? 8 : 6);
    }
    sahifala(bm.nom, l);
    bm.jadval.forEach(function (q) {
      if (jSoni >= 4 || !q.length) return; jSoni++;
      r.push({ sarlavha: bm.nom, bandlar: [], jadval: q.slice(0, 10), qisqa: q.length > 10 });
    });
    bm.rasm.forEach(function (x) { if (rSoni >= 6) return; rSoni++; r.push({ sarlavha: bm.nom, bandlar: [], rasm: x }); });
  });
  r.push({ bosh: true, sarlavha: 'E’tiboringiz uchun rahmat!', bandlar: m.ism ? [m.ism] : [] });
  return r;
}
function pptx(baytlar, o) {
  return model(baytlar).then(function (mo) {
    return Promise.all(rasmlar(mo).map(rasmTayyor)).then(function () {
      var l = slaydlar(mo, o), m = o.m || {};
      var qism = window.ILMIY.ich.pptxQism({ til: 'uz', mavzu: l[0].sarlavha, muallif: m.ism || '', dizayn: m.dizayn }, l);
      var q = window.FORMATLASH.ich.zipYoz(qism.map(function (x) { return { nom: x[0], data: x[1] }; }));
      return { qismlar: q, slaydlar: l.length };
    });
  });
}

/* ---------- Ekranda ko‘rish: betlar ko‘rinishida (matn textContent bilan qo‘yiladi) ---------- */
function base64(a) { var s = '', i; for (i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); }
function el(nom, sinf) { var e = document.createElement(nom); if (sinf) e.className = sinf; return e; }
function ulush(pt, kenglik) { return (pt / kenglik * 100).toFixed(2) + '%'; }
function korinish(baytlar, joy) {
  return model(baytlar).then(function (mo) {
    joy.textContent = '';
    var quti = el('div', 'fl-korinish'), varaq = null, sh = null;
    function yangiVaraq() {
      varaq = el('div', 'fl-varaq'); var ich = el('div', 'fl-ich');
      ich.style.padding = ulush(Math.min(sh.t, 57), sh.w) + ' ' + ulush(sh.r, sh.w) + ' ' + ulush(Math.min(sh.b, 57), sh.w) + ' ' + ulush(sh.l, sh.w);
      varaq.appendChild(ich); quti.appendChild(varaq); varaq = ich;
    }
    /* harf o‘lchami varaq eniga nisbatan */
    function olcham(sz) { return 'max(10px, ' + (sz / sh.w * 100).toFixed(2) + 'cqw)'; }
    function xatboshi(b, kenglik) {
      var p = el('p'), koef = 1.15 * (b.koef || 1);
      p.style.textAlign = b.jc === 'both' ? 'justify' : b.jc || 'left';
      p.style.fontSize = olcham(b.sz || 12); p.style.lineHeight = String(koef);
      if (b.chap) p.style.marginLeft = ulush(b.chap, kenglik);
      if (b.ong) p.style.marginRight = ulush(b.ong, kenglik);
      if (b.abzas) p.style.textIndent = ulush(b.abzas, kenglik);
      if (b.oldin) p.style.marginTop = ulush(b.oldin, sh.w);
      if (b.keyin) p.style.marginBottom = ulush(b.keyin, sh.w);
      if (b.marker) p.appendChild(document.createTextNode(b.marker + ' '));
      var bor = false;
      b.runs.forEach(function (r) {
        if (r.qator) { p.appendChild(el('br')); return; }
        bor = bor || !!r.t;
        var s = el('span'); s.textContent = r.t;
        if (r.b) s.style.fontWeight = '700';
        if (r.i) s.style.fontStyle = 'italic';
        if (r.u) s.style.textDecoration = 'underline';
        if (r.sz && r.sz !== b.sz) s.style.fontSize = olcham(r.sz);
        if (r.va) { s.style.verticalAlign = r.va > 0 ? 'super' : 'sub'; s.style.fontSize = '0.7em'; }
        p.appendChild(s);
      });
      if (!bor && !b.marker) p.appendChild(document.createTextNode('\u00a0'));
      return p;
    }
    function rasm(r, kenglik) {
      var d = el('div', 'fl-rasm'); d.style.textAlign = r.jc === 'center' ? 'center' : r.jc === 'right' ? 'right' : 'left';
      if (r.data && /^(png|jpeg)$/.test(r.tur)) { var i = el('img'); i.alt = ''; i.src = 'data:image/' + r.tur + ';base64,' + base64(r.data); i.style.width = ulush(Math.min(r.w, kenglik), kenglik); d.appendChild(i); }
      else d.textContent = '[rasm: Word faylda]';
      return d;
    }
    function jadval(j, kenglik) {
      var t = el('table', j.chegara ? 'fl-chegara' : ''), cg = el('colgroup'), jami = j.grid.reduce(function (a, x) { return a + x; }, 0) || 1;
      t.style.width = ulush(Math.min(jami, kenglik), kenglik);
      j.grid.forEach(function (w) { var c = el('col'); c.style.width = ulush(w, jami); cg.appendChild(c); }); t.appendChild(cg);
      j.qator.forEach(function (q, i) {
        var tr = el('tr'), k = 0;
        q.forEach(function (c) {
          var boshi = k; k += c.span;
          if (c.vm === 'davom') return;
          var td = el('td'); if (c.span > 1) td.colSpan = c.span;
          if (c.vm === 'bosh') {
            var n = i + 1;
            while (n < j.qator.length && (function (qq) { var m = 0; return qq.some(function (x) { var u = m; m += x.span; return u === boshi && x.vm === 'davom'; }); })(j.qator[n])) n++;
            td.rowSpan = n - i;
          }
          bloklar(c.bl, td, kenglik); tr.appendChild(td);
        });
        t.appendChild(tr);
      });
      return t;
    }
    function bloklar(bl, ota, kenglik) {
      bl.forEach(function (b) {
        if (b.k === 'p') ota.appendChild(xatboshi(b, kenglik));
        else if (b.k === 'rasm') ota.appendChild(rasm(b, kenglik));
        else if (b.k === 'jadval') ota.appendChild(jadval(b, kenglik));
      });
    }
    var soni = 0;
    mo.seksiyalar.forEach(function (s) {
      sh = s.sahifa; yangiVaraq();
      var kenglik = sh.w - sh.l - sh.r;
      s.bl.forEach(function (b) {
        if (soni > 1500) return; soni++;
        if ((b.k === 'uzish' || b.yangiBet) && varaq.childNodes.length) yangiVaraq();
        if (b.k !== 'uzish') bloklar([b], varaq, kenglik);
      });
    });
    joy.appendChild(quti);
    return { betlar: quti.childNodes.length };
  });
}

window.CHIQARISH = { korinish: korinish, pdf: pdf, pptx: pptx, ich: { model: model, chiz: chiz, slaydlar: slaydlar } };
})();
