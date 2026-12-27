/* PDF → bloklar: xatboshi, sarlavha, jadval, rasm. Mozilla PDF.js (Apache 2.0) bilan, hammasi brauzerda.
   PDF’da faqat harf va chiziqlar joyi bor, shuning uchun tuzilish taxmin qilinadi:
   - chiziqli jadval — chiziqlar to‘ridan; chiziqsiz jadval — ustunlar bir tekisligidan;
   - rasm va chizma — sahifaning o‘sha joyi rasm qilib kesib olinadi. */
(function (g) {
  'use strict';

  /* ---------- Matritsalar ---------- */
  function kopaytma(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
  function nuqta(m, x, y) { return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; }
  function quti(ps) { var x = ps.map(function (p) { return p[0]; }), y = ps.map(function (p) { return p[1]; }); return { x0: Math.min.apply(null, x), y0: Math.min.apply(null, y), x1: Math.max.apply(null, x), y1: Math.max.apply(null, y) }; }
  function oqmi(args) {
    if (!args) return false;
    if (typeof args[0] === 'string') return /^#f{6}$/i.test(args[0]);
    var a = Array.prototype.slice.call(args, 0, 3); if (a.length === 1) a = [a[0], a[0], a[0]];
    var m = Math.max.apply(null, a) <= 1 ? 1 : 255;
    return a.every(function (x) { return x >= 0.97 * m; });
  }

  /* ---------- Sahifadagi chiziqlar va rasmlar ---------- */
  function chizmalar(OPS, ol) {
    var m = [1, 0, 0, 1, 0, 0], stek = [], oq = false, oqStek = [], H = [], V = [], shakl = [], rasm = [];
    var paint = {}; ['stroke', 'closeStroke', 'fill', 'eoFill', 'fillStroke', 'eoFillStroke', 'closeFillStroke', 'closeEOFillStroke'].forEach(function (k) { paint[OPS[k]] = k; });
    function chiziq(a, b, bor) {
      var dx = Math.abs(a[0] - b[0]), dy = Math.abs(a[1] - b[1]);
      if (dy < 1 && dx > 6) H.push({ y: (a[1] + b[1]) / 2, x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]) });
      else if (dx < 1 && dy > 6) V.push({ x: (a[0] + b[0]) / 2, y0: Math.min(a[1], b[1]), y1: Math.max(a[1], b[1]) });
      else if (bor && (dx > 1 || dy > 1)) shakl.push({ q: quti([a, b]), egri: true });
    }
    for (var i = 0; i < ol.fnArray.length; i++) {
      var f = ol.fnArray[i], a = ol.argsArray[i];
      if (f === OPS.save) { stek.push(m.slice()); oqStek.push(oq); }
      else if (f === OPS.restore) { if (stek.length) { m = stek.pop(); oq = oqStek.pop(); } }
      else if (f === OPS.transform) m = kopaytma(m, a);
      else if (f === OPS.paintFormXObjectBegin) { stek.push(m.slice()); oqStek.push(oq); if (a && a[0]) m = kopaytma(m, a[0]); }
      else if (f === OPS.paintFormXObjectEnd) { if (stek.length) { m = stek.pop(); oq = oqStek.pop(); } }
      else if (f === OPS.setFillRGBColor || f === OPS.setFillGray || f === OPS.setFillColorN || f === OPS.setFillColor) oq = oqmi(a);
      else if (f === OPS.paintImageXObject || f === OPS.paintInlineImageXObject || f === OPS.paintImageXObjectRepeat || f === OPS.paintJpegXObject) {
        rasm.push(quti([nuqta(m, 0, 0), nuqta(m, 1, 0), nuqta(m, 0, 1), nuqta(m, 1, 1)]));
      } else if (f === OPS.constructPath) {
        var ops = a[0], d = a[1], keyin = ol.fnArray[i + 1], tur = paint[keyin];
        if (!tur) continue;                                         /* faqat kesish (clip) yoki chizilmagan */
        var toldir = /fill/i.test(tur), kontur = /stroke/i.test(tur);
        if (toldir && !kontur && oq) continue;                      /* oq fon */
        var k = 0, cur = null, bosh = null, egri = [], q;
        for (var j = 0; j < ops.length; j++) {
          var o = ops[j];
          if (o === OPS.rectangle) {
            var x = d[k++], y = d[k++], w = d[k++], h = d[k++];
            q = quti([nuqta(m, x, y), nuqta(m, x + w, y), nuqta(m, x, y + h), nuqta(m, x + w, y + h)]);
            var ww = q.x1 - q.x0, hh = q.y1 - q.y0;
            if (hh <= 2.5 && ww > 6) H.push({ y: (q.y0 + q.y1) / 2, x0: q.x0, x1: q.x1 });
            else if (ww <= 2.5 && hh > 6) V.push({ x: (q.x0 + q.x1) / 2, y0: q.y0, y1: q.y1 });
            else if (ww > 2 && hh > 2) {
              if (kontur) { H.push({ y: q.y0, x0: q.x0, x1: q.x1 }, { y: q.y1, x0: q.x0, x1: q.x1 }); V.push({ x: q.x0, y0: q.y0, y1: q.y1 }, { x: q.x1, y0: q.y0, y1: q.y1 }); }
              if (toldir) shakl.push({ q: q, toliq: true });
              else shakl.push({ q: q, ramka: true });
            }
          } else if (o === OPS.moveTo) { cur = bosh = nuqta(m, d[k++], d[k++]); }
          else if (o === OPS.lineTo) { var p = nuqta(m, d[k++], d[k++]); if (cur) chiziq(cur, p, true); cur = p; }
          else if (o === OPS.curveTo) { var p1 = nuqta(m, d[k++], d[k++]), p2 = nuqta(m, d[k++], d[k++]), p3 = nuqta(m, d[k++], d[k++]); egri.push(cur || p1, p1, p2, p3); cur = p3; }
          else if (o === OPS.curveTo2 || o === OPS.curveTo3) { var r1 = nuqta(m, d[k++], d[k++]), r2 = nuqta(m, d[k++], d[k++]); egri.push(cur || r1, r1, r2); cur = r2; }
          else if (o === OPS.closePath) { if (cur && bosh) chiziq(cur, bosh, false); cur = bosh; }
        }
        if (egri.length) shakl.push({ q: quti(egri), egri: true });
      }
    }
    return { H: H, V: V, shakl: shakl, rasm: rasm };
  }
  /* bir chiziqda yotgan bo‘laklarni qo‘shamiz */
  function birlashtirChiziq(l, joy, a, b) {
    l = l.slice().sort(function (p, q) { return p[joy] - q[joy] || p[a] - q[a]; });
    var guruh = [], r = [];
    l.forEach(function (s) { var gr = guruh[guruh.length - 1]; if (gr && s[joy] - gr.y <= 2) gr.l.push(s); else guruh.push({ y: s[joy], l: [s] }); });
    guruh.forEach(function (gr) {
      gr.l.sort(function (p, q) { return p[a] - q[a]; });
      var cur = null;
      gr.l.forEach(function (s) { if (cur && s[a] <= cur[b] + 3) cur[b] = Math.max(cur[b], s[b]); else { cur = {}; cur[joy] = gr.y; cur[a] = s[a]; cur[b] = s[b]; r.push(cur); } });
    });
    return r;
  }
  function qiymatlar(l, tol) { l = l.slice().sort(function (a, b) { return a - b; }); var r = []; l.forEach(function (x) { if (!r.length || x - r[r.length - 1] > tol) r.push(x); }); return r; }

  /* ---------- Chiziqli jadvallar ---------- */
  function torlar(H, V) {
    var n = H.length + V.length, ota = []; for (var i = 0; i < n; i++) ota[i] = i;
    function top(i) { while (ota[i] !== i) { ota[i] = ota[ota[i]]; i = ota[i]; } return i; }
    function qosh(a, b) { ota[top(a)] = top(b); }
    H.forEach(function (h, i) { V.forEach(function (v, j) { if (v.x >= h.x0 - 3 && v.x <= h.x1 + 3 && h.y >= v.y0 - 3 && h.y <= v.y1 + 3) qosh(i, H.length + j); }); });
    var gr = {};
    for (var k = 0; k < n; k++) { var t = top(k); (gr[t] = gr[t] || { H: [], V: [] })[k < H.length ? 'H' : 'V'].push(k < H.length ? H[k] : V[k - H.length]); }
    return Object.keys(gr).map(function (k) { return gr[k]; }).filter(function (x) {
      return x.H.length >= 2 && x.V.length >= 2;
    }).map(function (x) {
      var ys = qiymatlar(x.H.map(function (h) { return h.y; }), 3).reverse(), xs = qiymatlar(x.V.map(function (v) { return v.x; }), 3);
      return { H: x.H, V: x.V, xs: xs, ys: ys, q: { x0: xs[0], x1: xs[xs.length - 1], y0: ys[ys.length - 1], y1: ys[0] } };
    }).filter(function (t) { return t.xs.length >= 2 && t.ys.length >= 2 && (t.xs.length - 1) * (t.ys.length - 1) >= 2 && t.xs.length <= 16; });
  }
  function ichida(q, x, y, c) { c = c || 0; return x >= q.x0 - c && x <= q.x1 + c && y >= q.y0 - c && y <= q.y1 + c; }
  function chiziqliJadval(t, items) {
    var nc = t.xs.length - 1, nr = t.ys.length - 1, kat = [], i, j;
    for (i = 0; i < nr; i++) { kat.push([]); for (j = 0; j < nc; j++) kat[i].push({ items: [], span: 1, v: '' }); }
    items.forEach(function (it) {
      var x = it.x + it.w / 2, y = it.y + it.s * 0.3, r = -1, c = -1;
      for (i = 0; i < nr; i++) if (y <= t.ys[i] + 1 && y >= t.ys[i + 1] - 1) { r = i; break; }
      for (j = 0; j < nc; j++) if (x >= t.xs[j] - 1 && x <= t.xs[j + 1] + 1) { c = j; break; }
      if (r >= 0 && c >= 0) kat[r][c].items.push(it);
    });
    function vbor(x, y) { return t.V.some(function (v) { return Math.abs(v.x - x) <= 3 && v.y0 - 2 <= y && v.y1 + 2 >= y; }); }
    function hbor(y, x) { return t.H.some(function (h) { return Math.abs(h.y - y) <= 3 && h.x0 - 2 <= x && h.x1 + 2 >= x; }); }
    for (i = 0; i < nr; i++) {
      var my = (t.ys[i] + t.ys[i + 1]) / 2;
      for (j = 0; j < nc; j++) {
        if (kat[i][j].otgan) continue;
        var s = 1;
        while (j + s < nc && !vbor(t.xs[j + s], my)) { kat[i][j].items = kat[i][j].items.concat(kat[i][j + s].items); kat[i][j + s].otgan = true; s++; }
        kat[i][j].span = s;
      }
    }
    for (j = 0; j < nc; j++) for (i = 1; i < nr; i++) {
      var k = kat[i][j]; if (k.otgan) continue;
      if (!hbor(t.ys[i], (t.xs[j] + t.xs[j + k.span]) / 2)) {
        var y = i - 1; while (y > 0 && kat[y][j].v === 'davom') y--;
        var bosh = kat[y][j]; if (bosh.otgan || bosh.span !== k.span) continue;
        bosh.v = 'bosh'; k.v = 'davom'; bosh.items = bosh.items.concat(k.items); k.items = [];
      }
    }
    var keng = []; for (j = 0; j < nc; j++) keng.push(t.xs[j + 1] - t.xs[j]);
    return { tur: 'jadval', chiziq: true, keng: keng, qator: kat.map(function (q) { return q.filter(function (k) { return !k.otgan; }).map(function (k) { return { span: k.span, v: k.v, p: katakMatni(k.items) }; }); }), y: t.q.y1, x: t.q.x0, q: t.q };
  }
  function katakMatni(items) {
    return qatorlar(items).map(function (l) { return l.cells.reduce(function (a, c, i) { return a.concat(i ? [{ t: ' ' }] : [], c.runs); }, []); })
      .reduce(function (a, r) { return ulash(a, r); }, []);
  }
  /* ikki qatorni bitta matnga qo‘shish (bo‘g‘in ko‘chirishni hisobga olib) */
  function ulash(a, b) {
    if (!a.length) return b.slice();
    if (!b.length) return a;
    var x = a[a.length - 1].t, y = b[0].t;
    if (/[A-Za-z\u00C0-\u024F\u0400-\u04FF]-$/.test(x) && /^[a-zа-яё]/.test(y)) a[a.length - 1] = klon(a[a.length - 1], x.slice(0, -1));
    else if (!/\s$/.test(x) && !/^\s/.test(y)) a[a.length - 1] = klon(a[a.length - 1], x + ' ');
    return a.concat(b);
  }
  function klon(r, t) { return { t: t, b: r.b, i: r.i, v: r.v }; }

  /* ---------- Qatorlar ---------- */
  function qatorlar(items) {
    var l = items.slice().sort(function (a, b) { return b.y - a.y || a.x - b.x; }), r = [];
    l.forEach(function (it) {
      var q = r[r.length - 1];
      if (q && (Math.abs(q.y - it.y) <= Math.max(2, q.s * 0.45) || (it.s < q.s * 0.85 && it.y > q.y - q.s * 0.3 && it.y < q.y + q.s * 0.7))) { q.items.push(it); if (it.s > q.s) { q.s = it.s; q.y = it.y; } }
      else r.push({ y: it.y, s: it.s, items: [it] });
    });
    /* yuqori indeks qator tepasida kelib qolsa, keyingi qatorga qo‘shamiz */
    for (var i = 0; i < r.length - 1; i++) {
      var a = r[i], b = r[i + 1];
      if (a.s < b.s * 0.85 && a.y - b.y < b.s * 0.7) { b.items = b.items.concat(a.items); r.splice(i, 1); i--; }
    }
    return r.map(function (q) {
      q.items.sort(function (a, b) { return a.x - b.x; });
      var cells = [], c = null, oxir = 0;
      q.items.forEach(function (it) {
        var gap = it.x - oxir, yuqori = it.s < q.s * 0.85 && it.y > q.y + q.s * 0.15, past = it.s < q.s * 0.85 && it.y < q.y - q.s * 0.05;
        if (!c || gap > Math.max(q.s * 1.6, 13)) { c = { x: it.x, x1: it.x + it.w, runs: [] }; cells.push(c); }
        else if (gap > q.s * 0.17 && !/\s$/.test(c.runs[c.runs.length - 1].t) && !/^\s/.test(it.str)) c.runs.push({ t: ' ' });
        c.runs.push({ t: it.str, b: it.b, i: it.i, v: yuqori ? 'superscript' : past ? 'subscript' : '' });
        c.x1 = Math.max(c.x1, it.x + it.w); oxir = c.x1;
      });
      cells.forEach(function (c) { c.t = c.runs.map(function (x) { return x.t; }).join(''); });
      cells = cells.filter(function (c) { return c.t.trim(); });
      if (!cells.length) return null;
      var t = cells.map(function (c) { return c.t; }).join(' ');
      var harf = q.items.filter(function (i) { return i.str.trim(); });
      return { y: q.y, s: q.s, cells: cells, x: cells[0].x, x1: cells[cells.length - 1].x1, t: t, b: harf.length > 0 && harf.every(function (i) { return i.b; }) };
    }).filter(Boolean);
  }

  /* ---------- Chiziqsiz jadvallar (ustunlar tekisligi) ---------- */
  function tekisJadvallar(ls) {
    var bloklar = [], i = 0;
    function ustunlar(l) { var x = []; l.forEach(function (q) { q.cells.forEach(function (c) { x.push(c.x); }); }); return qiymatlar(x, 14); }
    /* bir ustundagi kataklar gorizontal kesishadi (markazga yoki o‘ngga tekislangan bo‘lsa ham) */
    function kesishma(l, cols) {
      var iv = [], g = [];
      l.forEach(function (q) { if (q.cells.length >= 2) q.cells.forEach(function (c) { iv.push([c.x, c.x1]); }); });
      iv.sort(function (a, b) { return a[0] - b[0]; });
      iv.forEach(function (v) { var o = g[g.length - 1]; if (o && v[0] < o[1] - 1) o[1] = Math.max(o[1], v[1]); else g.push(v.slice()); });
      if (g.length < 2 || g.length >= cols.length) return cols;
      var togri = l.every(function (q) { var bor = {}; return q.cells.every(function (c) { var k = 0; g.forEach(function (v, m) { if (c.x >= v[0] - 1) k = m; }); if (bor[k]) return false; bor[k] = 1; return true; }); });
      return togri ? g.map(function (v) { return v[0]; }) : cols;
    }
    function raqamBand(q) { return q.cells.length === 2 && /^([•·▪‒–—-]|\d{1,3}[.)]|\[\d{1,3}\])$/.test(q.cells[0].t.trim()); }
    while (i < ls.length) {
      var j = i;
      if (ls[i].cells.length >= 2 && !raqamBand(ls[i])) {
        while (j + 1 < ls.length) {
          var n = ls[j + 1], oraliq = ls[j].y - n.y;
          if (oraliq > ls[j].s * 3.2) break;
          var x = ustunlar(ls.slice(i, j + 1));
          var mos = n.cells.every(function (c) { return x.some(function (v) { return Math.abs(v - c.x) <= 14; }) || x.some(function (v, k) { return c.x > v && c.x1 < (x[k + 1] || 1e9) - 2; }); });
          if (n.cells.length >= 2 && mos && !raqamBand(n)) { j++; continue; }
          /* katak ichidagi ikkinchi qator: bitta katak, birinchi ustunda emas */
          if (n.cells.length === 1 && oraliq < ls[j].s * 1.7 && x.slice(1).some(function (v) { return Math.abs(v - n.cells[0].x) <= 6; }) && n.cells[0].x1 - n.cells[0].x < (x[x.length - 1] - x[0])) { j++; continue; }
          break;
        }
      }
      var qism = ls.slice(i, j + 1), cols = kesishma(qism, ustunlar(qism)), kop = qism.filter(function (q) { return q.cells.length >= 2; }).length;
      var qisqa = qism.reduce(function (s, q) { return s + q.cells.reduce(function (a, c) { return a + c.t.length; }, 0) / q.cells.length; }, 0) / qism.length < 34;
      if (kop >= (cols.length >= 3 ? 2 : 3) && cols.length >= 2 && cols.length <= 10 && qisqa) {
        var rows = [];
        qism.forEach(function (q) {
          var qator = cols.map(function () { return []; });
          q.cells.forEach(function (c) { var k = 0; cols.forEach(function (v, m) { if (c.x >= v - 14) k = m; }); qator[k] = ulash(qator[k], c.runs); });
          if (q.cells.length === 1 && rows.length) { var p = rows[rows.length - 1]; qator.forEach(function (r, m) { if (r.length) p[m] = ulash(p[m], r); }); }
          else rows.push(qator);
        });
        var oxirX = Math.max.apply(null, qism.map(function (q) { return q.x1; }));
        bloklar.push({ tur: 'jadval', chiziq: false, keng: cols.map(function (v, k) { return (k + 1 < cols.length ? cols[k + 1] : oxirX + 6) - v; }), qator: rows.map(function (r) { return r.map(function (p) { return { span: 1, v: '', p: p }; }); }), y: qism[0].y + qism[0].s, x: cols[0] });
        i = j + 1;
      } else { bloklar.push(ls[i]); i++; }
    }
    return bloklar;
  }

  /* ---------- Rasm va chizma joylari ---------- */
  function kesishadi(a, b, c) { return a.x0 <= b.x1 + c && b.x0 <= a.x1 + c && a.y0 <= b.y1 + c && b.y0 <= a.y1 + c; }
  function rasmJoylari(ch, jadvallar, W, H, items) {
    var el = [];
    ch.rasm.forEach(function (q) { if (q.x1 - q.x0 > 24 && q.y1 - q.y0 > 24) el.push({ q: q, rasm: true, soni: 1 }); });
    ch.shakl.forEach(function (s) {
      var q = s.q;
      if ((q.x1 - q.x0) * (q.y1 - q.y0) > W * H * 0.55) return;                 /* sahifa ramkasi yoki foni */
      if (jadvallar.some(function (t) { return ichida(t.q, (q.x0 + q.x1) / 2, (q.y0 + q.y1) / 2, 4); })) return;
      /* ichida ko‘p matn bor keng quti — bezakli matn qutisi, chizma emas: matni matn bo‘lib qoladi */
      if (q.x1 - q.x0 > W * 0.45 && items.reduce(function (n, it) { return n + (ichida(q, it.x + it.w / 2, it.y + it.s * 0.3) ? it.str.length : 0); }, 0) > 35) return;
      el.push({ q: q, soni: 1, egri: s.egri, toliq: s.toliq });
    });
    /* jadval bo‘lmagan qiya/tik chiziqlar (diagramma o‘qlari) */
    ch.H.concat(ch.V).forEach(function (l) {
      var q = l.y0 === undefined ? { x0: l.x0, x1: l.x1, y0: l.y, y1: l.y } : { x0: l.x, x1: l.x, y0: l.y0, y1: l.y1 };
      if (jadvallar.some(function (t) { return ichida(t.q, (q.x0 + q.x1) / 2, (q.y0 + q.y1) / 2, 4); })) return;
      if (q.x1 - q.x0 > W * 0.8 || q.y1 - q.y0 > H * 0.8) return;
      el.push({ q: q, soni: 1, chiziq: true });
    });
    var ozgardi = true;
    while (ozgardi) {
      ozgardi = false;
      for (var i = 0; i < el.length; i++) for (var j = i + 1; j < el.length; j++) {
        if (!kesishadi(el[i].q, el[j].q, 9) || el[i].rasm || el[j].rasm) continue;
        var a = el[i], b = el[j];
        a.q = { x0: Math.min(a.q.x0, b.q.x0), y0: Math.min(a.q.y0, b.q.y0), x1: Math.max(a.q.x1, b.q.x1), y1: Math.max(a.q.y1, b.q.y1) };
        a.rasm = a.rasm || b.rasm; a.egri = a.egri || b.egri; a.soni += b.soni; a.toliq = a.toliq || b.toliq; a.chizma = a.chizma || b.chizma;
        el.splice(j, 1); j--; ozgardi = true;
      }
    }
    /* tayyor rasm o‘z chegarasida olinadi; atrofidagi quti va chiziqlar unga qo‘shilmaydi */
    var tayyor = el.filter(function (e) { return e.rasm; });
    el = el.filter(function (e) { return e.rasm || !tayyor.some(function (r) { return kesishadi(e.q, r.q, 2); }); });
    return el.filter(function (e) {
      var w = e.q.x1 - e.q.x0, h = e.q.y1 - e.q.y0;
      if (w * h > W * H * 0.85) return e.rasm;
      if (e.rasm) return true;
      if (w < 60 || h < 40) return false;
      if (!(e.egri || e.soni >= 6)) return false;
      var matn = items.filter(function (it) { return ichida(e.q, it.x + it.w / 2, it.y, 1); }).reduce(function (s, it) { return s + it.str.length; }, 0);
      return matn < 400;                                                           /* ko‘p matnli ramka rasm emas */
    }).map(function (e) {
      var q = { x0: e.q.x0, y0: e.q.y0, x1: e.q.x1, y1: e.q.y1 };
      if (!e.rasm) {                                                               /* o‘q yozuvlari va belgilar */
        items.forEach(function (it) {
          if (it.str.trim().length > 24) return;
          var x = it.x + it.w / 2, y = it.y + it.s * 0.3;
          if (ichida(q, x, y, 14)) { q.x0 = Math.min(q.x0, it.x); q.x1 = Math.max(q.x1, it.x + it.w); q.y0 = Math.min(q.y0, it.y - 2); q.y1 = Math.max(q.y1, it.y + it.s); }
        });
      }
      return { q: { x0: Math.max(0, q.x0 - 2), y0: Math.max(0, q.y0 - 2), x1: Math.min(W, q.x1 + 2), y1: Math.min(H, q.y1 + 2) }, rasm: e.rasm };
    });
  }

  /* ---------- Sahifani o‘qish ---------- */
  function harflar(page, tc) {
    var shrift = {};
    function sh(n) {
      if (shrift[n] !== undefined) return shrift[n];
      var o = null; try { if (page.commonObjs.has(n)) o = page.commonObjs.get(n); } catch (e) {}
      var nom = (o && o.name) || '';
      return (shrift[n] = { b: !!(o && (o.bold || o.black)) || /bold|black|semibold|demi|,b\b|-bd/i.test(nom), i: !!(o && o.italic) || /italic|oblique|-it\b/i.test(nom) });
    }
    var r = [];
    tc.items.forEach(function (it) {
      if (!it.str || it.str === '') return;
      var t = it.transform, s = Math.hypot(t[2], t[3]) || Math.hypot(t[0], t[1]);
      if (Math.abs(t[1]) > Math.abs(t[0])) return;                        /* tik yozilgan belgilar */
      if (!it.str.trim()) return;
      var f = sh(it.fontName);
      r.push({ str: it.str, x: t[4], y: t[5], w: it.width, s: s, b: f.b, i: f.i });
    });
    return r;
  }

  /* ---------- Ikki ustunli sahifa ---------- */
  function gutter(items, W) {
    if (items.length < 40) return 0;
    var yaxshi = [], ball = 1e9;
    for (var x = W * 0.43; x <= W * 0.57; x += 2) {
      var kes = items.filter(function (i) { return i.x < x + 3 && i.x + i.w > x - 3; }).length;
      if (kes < ball) { ball = kes; yaxshi = [x]; } else if (kes === ball) yaxshi.push(x);
    }
    var eng = yaxshi[Math.floor(yaxshi.length / 2)] || 0;
    var chap = items.filter(function (i) { return i.x + i.w <= eng; }), ong = items.filter(function (i) { return i.x >= eng; });
    var qt = function (l) { return qatorlar(l); };
    if (ball > items.length * 0.08 || chap.length < items.length * 0.15 || ong.length < items.length * 0.15) return 0;
    var c = qt(chap), o = qt(ong), uzun = function (l) { return l.filter(function (q) { return q.x1 - q.x > W * 0.3; }).length; };
    return uzun(c) > c.length * 0.45 && uzun(o) > o.length * 0.45 ? eng : 0;
  }

  /* ---------- Butun hujjat ---------- */
  function oqi(lib, data, o) {
    o = o || {};
    var OPS = lib.OPS, sahifalar = [], hisobot = { sahifa: 0, chiziqli: 0, chiziqsiz: 0, rasm: 0, ustun: 0, ogoh: [] };
    var vazifa = lib.getDocument({ data: data, isEvalSupported: false, isOffscreenCanvasSupported: false, isImageDecoderSupported: false, useSystemFonts: false, disableFontFace: !!o.disableFontFace, verbosity: 0 });
    return vazifa.promise.then(function (pdf) {
      var n = Math.min(pdf.numPages, o.maxBet || 80);
      hisobot.sahifa = n; if (pdf.numPages > n) hisobot.ogoh.push({ k: 'bet', n: n });
      var i = 0;
      return (function ket() {
        if (i >= n) return Promise.resolve();
        var k = ++i;
        if (o.jarayon) o.jarayon(k, n);
        return pdf.getPage(k).then(function (page) {
          var vp = page.getViewport({ scale: 1 });
          return page.getOperatorList().then(function (ol) {
            return page.getTextContent().then(function (tc) {
              var items = harflar(page, tc), ch = chizmalar(OPS, ol);
              var x0 = page.view[0], y0 = page.view[1], W = page.view[2] - x0, H = page.view[3] - y0;
              sahifalar.push({ n: k, page: page, items: items, ch: ch, W: W, H: H, x0: x0, y0: y0, rot: page.rotate, vp: vp });
              return ket();
            });
          });
        });
      })();
    }).then(function () {
      var harfSoni = sahifalar.reduce(function (s, p) { return s + p.items.reduce(function (a, i) { return a + i.str.trim().length; }, 0); }, 0);
      if (harfSoni < 40 * sahifalar.length) { var e = new Error('skaner'); e.skaner = true; throw e; }
      sarlavhaTagi(sahifalar);
      var bloklar = [], izohlar = [];
      var i = 0;
      return (function ket() {
        if (i >= sahifalar.length) return Promise.resolve({ bloklar: bloklar, izohlar: izohlar, hisobot: hisobot });
        var p = sahifalar[i++];
        return sahifaBloklari(p, hisobot, o).then(function (r) {
          r.bloklar.forEach(function (b) { b.bet = p.n; });
          bloklar = bloklar.concat(r.bloklar); izohlar = izohlar.concat(r.izohlar);
          return ket();
        });
      })();
    }).then(function (r) {
      r.bloklar = xatboshilar(r.bloklar);
      hisobot.chiziqsiz += r.bloklar.filter(function (b) { return b.yoyilgan; }).length;
      if (vazifa.destroy) vazifa.destroy();
      return r;
    });
  }

  /* takrorlanadigan kolontitul va sahifa raqamlarini olib tashlaymiz */
  function sarlavhaTagi(sahifalar) {
    var soni = {};
    function zona(p, it) { return it.y > p.y0 + p.H * 0.92 || it.y < p.y0 + p.H * 0.085; }
    function kalit(t) { return t.replace(/\d+/g, '#').trim(); }
    sahifalar.forEach(function (p) {
      var bor = {};
      qatorlar(p.items.filter(function (i) { return zona(p, i); })).forEach(function (q) { bor[kalit(q.t)] = 1; });
      for (var k in bor) soni[k] = (soni[k] || 0) + 1;
    });
    sahifalar.forEach(function (p) {
      var ol = [];
      qatorlar(p.items.filter(function (i) { return zona(p, i); })).forEach(function (q) {
        var t = q.t.trim();
        if (/^[-–—]?\s*(\d{1,4}|[ivxl]{1,6})\s*[-–—]?$/i.test(t) || (sahifalar.length > 1 && soni[kalit(t)] >= Math.max(2, sahifalar.length * 0.5))) ol.push(q.y);
      });
      p.items = p.items.filter(function (i) { return !(zona(p, i) && ol.some(function (y) { return Math.abs(y - i.y) < i.s * 0.6; })); });
    });
  }

  function sahifaBloklari(p, hisobot, o) {
    var W = p.W, H = p.H, jad = torlar(birlashtirChiziq(p.ch.H, 'y', 'x0', 'x1'), birlashtirChiziq(p.ch.V, 'x', 'y0', 'y1'));
    /* matnsiz “jadval” — aslida diagramma to‘ri */
    jad = jad.filter(function (t) {
      var ic = p.items.filter(function (i) { return ichida(t.q, i.x + i.w / 2, i.y + i.s * 0.3); });
      var katak = (t.xs.length - 1) * (t.ys.length - 1), egri = p.ch.shakl.some(function (s) { return s.egri && ichida(t.q, (s.q.x0 + s.q.x1) / 2, (s.q.y0 + s.q.y1) / 2); });
      var toliq = p.ch.shakl.filter(function (s) { return s.toliq && ichida(t.q, (s.q.x0 + s.q.x1) / 2, (s.q.y0 + s.q.y1) / 2) && s.q.y1 - s.q.y0 > 4 && s.q.x1 - s.q.x0 < (t.q.x1 - t.q.x0) / Math.max(2, t.xs.length - 1) * 0.9; }).length;
      return ic.length >= Math.min(2, katak) && !egri && !(toliq >= 3 && ic.length < katak * 0.5);
    });
    var rasmlar = rasmJoylari(p.ch, jad, W, H, p.items);
    var matn = p.items.filter(function (i) {
      var x = i.x + i.w / 2, y = i.y + i.s * 0.3;
      return !rasmlar.some(function (r) { return !r.rasm && ichida(r.q, x, y); });
    });
    var bl = [];
    jad.forEach(function (t) { var b = chiziqliJadval(t, matn.filter(function (i) { return ichida(t.q, i.x + i.w / 2, i.y + i.s * 0.3, 1); })); bl.push(b); hisobot.chiziqli++; });
    matn = matn.filter(function (i) { return !jad.some(function (t) { return ichida(t.q, i.x + i.w / 2, i.y + i.s * 0.3, 1); }); });
    /* izohlar: sahifa pastidagi mayda, raqam bilan boshlanadigan qatorlar */
    var hamma = qatorlar(matn), asos = tana(hamma), izohlar = [], izY = -1e9;
    hamma.forEach(function (q) { if (q.y < p.y0 + H * 0.22 && q.s < asos * 0.86 && /^\s*(\d{1,2}|\*)/.test(q.t) && q.y > izY) izY = q.y; });
    if (izY > -1e9) {
      var iz = hamma.filter(function (q) { return q.y <= izY + 1 && q.s < asos * 0.9; });
      if (iz.length) {
        iz.forEach(function (q) { if (/^\s*(\d{1,2}|\*)/.test(q.t) || !izohlar.length) izohlar.push(q.cells.reduce(function (a, c) { return ulash(a, c.runs); }, [])); else izohlar[izohlar.length - 1] = ulash(izohlar[izohlar.length - 1], q.cells.reduce(function (a, c) { return ulash(a, c.runs); }, [])); });
        matn = matn.filter(function (i) { return !(i.y <= izY + 1 && i.s < asos * 0.9); });
      }
    }
    var gx = gutter(matn, W), guruhlar = [];
    if (gx) {
      hisobot.ustun++;
      var keng = matn.filter(function (i) { return i.x < gx - 2 && i.x + i.w > gx + 2; });
      var kl = qatorlar(keng).map(function (q) { return q.y; });
      /* markazni kesib o‘tgan qator to‘liq qator hisoblanadi */
      var toliqY = function (i) { return kl.some(function (y) { return Math.abs(y - i.y) < i.s * 0.5; }); };
      var t = matn.filter(toliqY), yon = matn.filter(function (i) { return !toliqY(i); });
      var chegara = qatorlar(t).map(function (q) { return q.y; }).sort(function (a, b) { return b - a; });
      chegara.push(-1e9);
      var tepa = 1e9;
      chegara.forEach(function (y) {
        var ora = yon.filter(function (i) { return i.y < tepa && i.y > y; });
        guruhlar.push({ items: ora.filter(function (i) { return i.x < gx; }), x0: 0, x1: gx });
        guruhlar.push({ items: ora.filter(function (i) { return i.x >= gx; }), x0: gx, x1: W });
        if (y > -1e9) guruhlar.push({ items: t.filter(function (i) { return Math.abs(i.y - y) < i.s * 0.5; }), x0: 0, x1: W });
        tepa = y;
      });
    } else guruhlar.push({ items: matn, x0: 0, x1: W });

    var kesma = [];
    rasmlar.forEach(function (r) { kesma.push({ tur: 'rasm', q: r.q, y: r.q.y1, x: r.q.x0, w: r.q.x1 - r.q.x0, h: r.q.y1 - r.q.y0 }); });
    hisobot.rasm += kesma.length;
    var ketma = [];
    guruhlar.forEach(function (gr) {
      if (!gr.items.length) return;
      var ls = qatorlar(gr.items), chap = Math.min.apply(null, ls.map(function (q) { return q.x; })), ong = Math.max.apply(null, ls.map(function (q) { return q.x1; }));
      /* ikki tomonga tekislangan matnda so‘zlar orasi keng bo‘ladi: to‘liq qator jadval emas */
      ls.forEach(function (q) {
        if (q.cells.length < 2 || q.x > chap + 30 || q.x1 < ong - 4) return;
        var katta = 0; for (var i = 1; i < q.cells.length; i++) katta = Math.max(katta, q.cells[i].x - q.cells[i - 1].x1);
        if (katta > (q.x1 - q.x) * 0.18) return;
        var runs = q.cells.reduce(function (a, c, i) { return a.concat(i ? [{ t: ' ' }] : [], c.runs); }, []);
        q.cells = [{ x: q.x, x1: q.x1, runs: runs, t: q.t }];
      });
      if (!gx) { chap = Math.min(chap, p.x0 + W * 0.14); ong = Math.max(ong, p.x0 + W * 0.86); }
      else if (gr.x0 === 0 && gr.x1 === W) { chap = p.x0 + W * 0.1; ong = p.x0 + W * 0.9; }
      var bk = tekisJadvallar(ls);
      bk.forEach(function (b) { if (b.tur === 'jadval') hisobot.chiziqsiz++; else { b.chap = chap; b.ong = ong; b.W = gr.x1 - gr.x0; b.markaz = gx && !(gr.x0 === 0 && gr.x1 === W) ? (chap + ong) / 2 : W / 2 + p.x0; b.yon = !!gx; } });
      ketma = ketma.concat(bk);
    });
    /* jadval va rasmlarni balandligi bo‘yicha joyiga qo‘yamiz */
    var qoshimcha = bl.concat(kesma).sort(function (a, b) { return b.y - a.y; });
    qoshimcha.forEach(function (b) {
      var j = 0;
      while (j < ketma.length && !(ketma[j].y < b.y && (!gx || (ketma[j].x || 0) < gx === b.x < gx))) j++;
      ketma.splice(j, 0, b);
    });
    hisobot.jadval = hisobot.chiziqli + hisobot.chiziqsiz;
    if (!kesma.length) return Promise.resolve({ bloklar: ketma, izohlar: izohlar });
    return kesib(p, kesma, o).then(function () { return { bloklar: ketma.filter(function (b) { return b.tur !== 'rasm' || b.data; }), izohlar: izohlar }; });
  }
  function tana(ls) {
    var s = {}; ls.forEach(function (q) { var k = Math.round(q.s * 2) / 2; s[k] = (s[k] || 0) + q.t.length; });
    var eng = 12, n = 0; Object.keys(s).forEach(function (k) { if (s[k] > n) { n = s[k]; eng = +k; } });
    return eng;
  }

  /* ---------- Sahifadan rasm kesib olish ---------- */
  function png(c) {
    if (c.toBuffer) return Promise.resolve(new Uint8Array(c.toBuffer('image/png')));
    return new Promise(function (ok, yoq) { c.toBlob(function (b) { if (!b) return yoq(new Error('png')); b.arrayBuffer().then(function (a) { ok(new Uint8Array(a)); }); }, 'image/png'); });
  }
  function kesib(p, kesma, o) {
    var yarat = o.canvas || function (w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    var k = Math.min(2.2, 2000 / Math.max(p.W, p.H)), vp = p.page.getViewport({ scale: k });
    var c = yarat(Math.ceil(vp.width), Math.ceil(vp.height)), ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    return p.page.render({ canvasContext: ctx, viewport: vp, background: '#fff' }).promise.then(function () {
      var i = 0;
      return (function ket() {
        if (i >= kesma.length) return;
        var b = kesma[i++], a = vp.convertToViewportRectangle([b.q.x0, b.q.y0, b.q.x1, b.q.y1]);
        var x = Math.max(0, Math.floor(Math.min(a[0], a[2]))), y = Math.max(0, Math.floor(Math.min(a[1], a[3])));
        var w = Math.min(c.width - x, Math.ceil(Math.abs(a[2] - a[0]))), h = Math.min(c.height - y, Math.ceil(Math.abs(a[3] - a[1])));
        if (w < 8 || h < 8) return ket();
        var m = yarat(w, h), mx = m.getContext('2d'); mx.drawImage(c, x, y, w, h, 0, 0, w, h);
        return png(m).then(function (d) { b.data = d; return ket(); });
      })();
    }).catch(function (e) { hisobotXato(o, e); });
  }
  function hisobotXato(o, e) { if (o.xato) o.xato(e); }

  /* ---------- Qatorlardan xatboshilar ---------- */
  function xatboshilar(bl) {
    var ls = bl.filter(function (b) { return b.cells; });
    var asos = tana(ls), oraliqlar = [];
    for (var i = 1; i < bl.length; i++) if (bl[i].cells && bl[i - 1].cells && bl[i].bet === bl[i - 1].bet) { var d = bl[i - 1].y - bl[i].y; if (d > 0 && d < asos * 3.5) oraliqlar.push(d); }
    oraliqlar.sort(function (a, b) { return a - b; });
    var odat = oraliqlar[Math.floor(oraliqlar.length * 0.4)] || asos * 1.3;
    var r = [], p = null, oldin = null, tekis = {}, soni = {};
    bl.forEach(function (q) { if (q.cells && Math.abs(q.ong - q.x1) < 2) { soni[q.bet] = (soni[q.bet] || 0) + 1; if (soni[q.bet] >= 3) tekis[q.bet] = true; } });
    function runs(q) { return q.cells.reduce(function (a, c, i) { return a.concat(i ? [{ t: '\t' }] : [], c.runs); }, []); }
    function markazda(q) { var o = (q.x + q.x1) / 2; return Math.abs(o - q.markaz) < 10 && q.x > q.chap + 22 && q.x1 < q.ong - 22; }
    bl.forEach(function (q) {
      if (!q.cells) { r.push(q); p = null; oldin = null; return; }
      var markaz = markazda(q), ongda = q.x1 >= q.ong - 6 && q.x > q.markaz;
      var yangi = !p || !oldin;
      if (!yangi) {
        var d = oldin.bet === q.bet ? oldin.y - q.y : 0;
        var tugagan = oldin.x1 < oldin.ong - oldin.s * 4 && /[.!?:;…»”"\)\]]\s*$/.test(oldin.t);
        var abzas = q.x > q.chap + 14 && oldin.x <= oldin.chap + 8;
        var belgi = /^\s*([•·▪‒–—]\s|-\s|\d{1,3}[.)]\s|\[\d{1,3}\]\s)/.test(q.t);
        yangi = d > odat * 1.45 || d < 0 || abzas || belgi || Math.abs(q.s - p.s) > 1.2 || (q.b !== oldin.b && (q.b || oldin.b)) ||
          markaz !== p.markaz || ongda !== p.ongda || (!markaz && tugagan) || (markaz && /[.!?]\s*$/.test(oldin.t)) ||
          (oldin.bet !== q.bet && (tugagan || q.x > q.chap + 14));
      }
      /* har satri alohida yozilgan fayllar (telefondan «PDF qilib saqlash»): oraliq hamma joyda katta bo‘ladi */
      if (!yangi && oldin.bet === q.bet) {
        var eni = oldin.ong - oldin.chap, keng = oldin.y - q.y > q.s * 2, bosh = /^[A-ZÀ-ÖØ-ÞĞİŞЁА-ЯЎҚҒҲ«"“\-–—•]/.test(q.t);
        yangi = (keng && oldin.x1 - oldin.x < eni * 0.2) || (bosh && !/[-,]\s*$/.test(oldin.t) && oldin.x1 < oldin.chap + eni * 0.7) ||
          (keng && bosh && (oldin.x1 < oldin.ong - oldin.s * 2 || (!tekis[oldin.bet] && /[.!?:…»”]\s*$/.test(oldin.t))));
      }
      if (yangi) { p = { tur: 'p', runs: runs(q), s: q.s, markaz: markaz, ongda: ongda, b: q.b, bet: q.bet, y: q.y, qatorlar: 1 }; r.push(p); }
      else { p.runs = ulash(p.runs, runs(q)); p.b = p.b && q.b; p.qatorlar++; }
      oldin = q;
    });
    r.forEach(function (b) {
      if (b.tur !== 'p') return;
      b.t = b.runs.map(function (x) { return x.t; }).join('').trim();
      b.katta = b.s > asos * 1.1;
    });
    return yoyilganJadval(r.filter(function (b) { return b.tur !== 'p' || b.t; }));
  }

  /* Jadval PDFning o‘zida katakma-katak satrlarga yoyilgan bo‘lsa: «Ben» + «a, b, c, d», «Sen» + «- - - -» … */
  function kataklar(t) { return /^([-–—]\s*){3,}$/.test(t) ? t.replace(/\s+/g, '').split('') : t.split(/,\s+/); }
  function yorliqmi(b) { return b && b.tur === 'p' && b.t.length <= 20 && b.t.split(/\s+/).length <= 2 && /^[^\-–—.,:;!?]+$/.test(b.t); }
  function yoyilganJadval(l) {
    var r = [], i = 0;
    while (i < l.length) {
      var n = 0, j = i;
      while (yorliqmi(l[j]) && l[j + 1] && l[j + 1].tur === 'p') {
        var k = kataklar(l[j + 1].t).length;
        if (k < 3 || (n && k !== n)) break;
        n = k; j += 2;
      }
      if (j - i < 6) { r.push(l[i]); i++; continue; }
      var katak = function (t, qalin) { return { span: 1, v: '', p: t ? [{ t: t, b: qalin }] : [] }; }, qator = [];
      var oldingi = r[r.length - 1], sarl = oldingi && oldingi.tur === 'p' ? oldingi.t.split(/\s+(?=[A-ZÀ-ÖØ-ÞĞİŞЁА-ЯЎҚҒҲ])/) : [];
      if (sarl.length === n) { r.pop(); qator.push([katak('')].concat(sarl.map(function (t) { return katak(t, true); }))); }
      for (var m = i; m < j; m += 2) qator.push([katak(l[m].t, true)].concat(kataklar(l[m + 1].t).map(function (t) { return katak(t.trim()); })));
      var keng = [70]; for (var c = 0; c < n; c++) keng.push(Math.round(390 / n));
      r.push({ tur: 'jadval', chiziq: true, yoyilgan: true, keng: keng, qator: qator, y: l[i].y, x: 0, bet: l[i].bet });
      i = j;
    }
    return r;
  }

  g.PDFDAN = { oqi: oqi, ich: { qatorlar: qatorlar, torlar: torlar, chizmalar: chizmalar } };
})(typeof window !== 'undefined' ? window : globalThis);
