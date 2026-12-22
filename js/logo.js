/* LOGO tarjimoni: buyruqlarni bajaradi va SVG rasm chizadi.
   LOGO.ishla(kod) → { chiz: [[x1,y1,x2,y2], ...], x, y, h, xato }
   LOGO.svg(kod, {toshbaqa:false}) → '<svg ...>' */
(function () {
  'use strict';
  var NOM = { FORWARD: 'FD', BACK: 'BK', RIGHT: 'RT', LEFT: 'LT', PENUP: 'PU', PENDOWN: 'PD', CLEARSCREEN: 'CS', HIDETURTLE: 'HT', SHOWTURTLE: 'ST' };
  var SONLI = { FD: 1, BK: 1, RT: 1, LT: 1 };
  var CHEGARA = 50000;
  var RANG = ['#111827', '#2563eb', '#16a34a', '#0891b2', '#dc2626', '#c026d3', '#eab308', '#ffffff', '#92400e', '#d2b48c', '#166534', '#22d3ee', '#fa8072', '#7e22ce', '#f97316', '#6b7280'];

  function ishla(kod) {
    var t = String(kod).toUpperCase().replace(/;[^\n]*/g, ' ').replace(/\[/g, ' [ ').replace(/\]/g, ' ] ').trim().split(/\s+/).filter(Boolean);
    var s = { x: 0, y: 0, h: 0, pero: true, chiz: [], qadam: 0, korinadi: true, iz: [], rang: null, qalin: 1 }, PROT = {}, chuqur = 0;
    function belgila(pen) { if (s.iz.length < 20000) s.iz.push([s.x, s.y, s.h, pen ? 1 : 0, s.rang, s.qalin]); }
    function son(tok) {
      if (tok === undefined) throw new Error('Buyruqdan keyin son yozilmagan.');
      if (!/^-?\d+(\.\d+)?$/.test(tok)) throw new Error('«' + tok + '» son emas.');
      return +tok;
    }
    function bajar(t) {
      var i = 0;
      while (i < t.length) {
        if (++s.qadam > CHEGARA) throw new Error('Buyruqlar juda ko‘p. REPEAT sonlarini kamaytiring.');
        var c = t[i++]; c = NOM[c] || c;
        if (SONLI[c]) {
          var n = son(t[i++]);
          if (c === 'FD' || c === 'BK') {
            var d = c === 'BK' ? -n : n, r = s.h * Math.PI / 180;
            var nx = s.x + Math.sin(r) * d, ny = s.y - Math.cos(r) * d;
            if (s.pero && d) s.chiz.push([s.x, s.y, nx, ny]);
            s.x = nx; s.y = ny; belgila(s.pero && d);
          } else { if (c === 'RT') s.h += n; else s.h -= n; belgila(0); }
        } else if (c === 'PU') s.pero = false;
        else if (c === 'PD') s.pero = true;
        else if (c === 'HT') s.korinadi = false;
        else if (c === 'ST') s.korinadi = true;
        else if (c === 'HOME') { if (s.pero && (Math.abs(s.x) > 1e-9 || Math.abs(s.y) > 1e-9)) s.chiz.push([s.x, s.y, 0, 0]); s.x = 0; s.y = 0; s.h = 0; belgila(s.pero); }
        else if (c === 'CS') { s.chiz = []; s.iz = []; s.x = 0; s.y = 0; s.h = 0; }
        else if (c === 'SETPC' || c === 'SETPENCOLOR') { var rq = son(t[i++]); if (rq < 0 || rq > 15 || rq % 1) throw new Error('Rang raqami 0 dan 15 gacha butun son bo‘ladi.'); s.rang = RANG[rq]; }
        else if (c === 'SETPENSIZE') { s.qalin = Math.min(20, Math.max(1, son(t[i++]))); }
        else if (c === 'TO') {
          var nom = t[i++], par = []; if (!nom || !/^[A-Z_]\w*$/.test(nom)) throw new Error('TO dan keyin yangi buyruq nomi yoziladi.');
          while (t[i] && t[i][0] === ':') par.push(t[i++]);
          var oxir = t.indexOf('END', i); if (oxir < 0) throw new Error('«' + nom + '» buyrug‘i END bilan tugashi kerak.');
          PROT[nom] = { par: par, tana: t.slice(i, oxir) }; i = oxir + 1;
        }
        else if (PROT[c]) {
          var pr = PROT[c], qiy = {}; pr.par.forEach(function (p) { qiy[p] = String(son(t[i++])); });
          if (++chuqur > 200) throw new Error('«' + c + '» o‘zini to‘xtovsiz chaqiryapti.');
          bajar(pr.tana.map(function (x) { return Object.prototype.hasOwnProperty.call(qiy, x) ? qiy[x] : x; })); chuqur--;
        }
        else if (c === 'REPEAT') {
          var k = son(t[i++]);
          if (t[i] !== '[') throw new Error('REPEAT dan keyin [ qavs ochilishi kerak.');
          i++;
          var ch = 1, bosh = i;
          while (ch && i < t.length) { if (t[i] === '[') ch++; else if (t[i] === ']') ch--; i++; }
          if (ch) throw new Error('Yopilmagan [ qavs bor.');
          var tana = t.slice(bosh, i - 1);
          for (var m = 0; m < k; m++) bajar(tana);
        } else if (c === ']') throw new Error('Ortiqcha ] qavs bor.');
        else throw new Error('Noma’lum buyruq: «' + c + '».');
      }
    }
    try { bajar(t); } catch (e) { s.xato = e.message; }
    return s;
  }

  function f(v) { return +v.toFixed(1); }
  function svg(kod, opt) {
    opt = opt || {};
    var s = typeof kod === 'string' ? ishla(kod) : kod;
    var xs = [0, s.x], ys = [0, s.y];
    s.chiz.forEach(function (c) { xs.push(c[0], c[2]); ys.push(c[1], c[3]); });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
    var m = Math.max(x1 - x0, y1 - y0, 20), pad = m * 0.12 + 6, sw = Math.max(m / 70, 1.5);
    var vb = [x0 - pad - (m - (x1 - x0)) / 2, y0 - pad - (m - (y1 - y0)) / 2, m + 2 * pad, m + 2 * pad].map(f);
    var yol = s.chiz.map(function (c) { return 'M' + f(c[0]) + ' ' + f(c[1]) + 'L' + f(c[2]) + ' ' + f(c[3]); }).join('');
    var tb = m * 0.05 + 3, tx = opt.oxirgi ? s.x : 0, ty = opt.oxirgi ? s.y : 0, th = opt.oxirgi ? s.h : 0;
    var toshbaqa = opt.toshbaqa === false || (opt.oxirgi && !s.korinadi) ? '' :
      '<path transform="translate(' + f(tx) + ' ' + f(ty) + ') rotate(' + f(th) + ')" d="M0 ' + f(-tb * 1.4) + 'L' + f(tb) + ' ' + f(tb) + 'L' + f(-tb) + ' ' + f(tb) + 'z" fill="#f59e0b" opacity=".85"/>';
    return '<svg class="logo" viewBox="' + vb.join(' ') + '" role="img" aria-label="LOGO chizmasi"><path d="' + yol + '" fill="none" stroke="' + (opt.rang || '#0f766e') + '" stroke-width="' + f(sw) + '" stroke-linecap="round" stroke-linejoin="round"/>' + toshbaqa + '</svg>';
  }

  /* Toshbaqa qadamma-qadam yuradi. o.maqsad — namuna xira chiziq bo‘lib ko‘rinadi */
  function jonli(el, s, o) {
    o = o || {}; var M = o.maqsad ? o.maqsad.chiz : [], xs = [0, s.x], ys = [0, s.y];
    s.chiz.concat(M).forEach(function (c) { xs.push(c[0], c[2]); ys.push(c[1], c[3]); });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), m = Math.max(x1 - x0, y1 - y0, 60), pad = m * 0.14 + 6, a = m + 2 * pad, vx = x0 - (a - (x1 - x0)) / 2, vy = y0 - (a - (y1 - y0)) / 2, sw = Math.max(m / 80, 1.4), q = m * 0.045 + 3;
    el.innerHTML = '<svg class="logo" viewBox="' + [vx, vy, a, a].map(f).join(' ') + '" role="img" aria-label="LOGO chizmasi"><path d="' + M.map(function (c) { return 'M' + f(c[0]) + ' ' + f(c[1]) + 'L' + f(c[2]) + ' ' + f(c[3]); }).join('') + '" fill="none" stroke="#cbd5e1" stroke-width="' + f(sw * 2.6) + '" stroke-linecap="round" stroke-linejoin="round"/><g class="lg-iz" fill="none" stroke-linecap="round" stroke-linejoin="round"></g><g class="lg-tb"><circle cx="0" cy="' + f(-q * 1.25) + '" r="' + f(q * 0.42) + '" fill="#65a30d"/>' + [[-1, -0.7], [1, -0.7], [-0.9, 0.8], [0.9, 0.8]].map(function (z) { return '<circle cx="' + f(z[0] * q * 0.85) + '" cy="' + f(z[1] * q * 0.85) + '" r="' + f(q * 0.32) + '" fill="#65a30d"/>'; }).join('') + '<ellipse rx="' + f(q * 0.9) + '" ry="' + f(q) + '" fill="#f59e0b" stroke="#92400e" stroke-width="' + f(q * 0.12) + '"/><path d="M0 ' + f(-q * 0.55) + 'L' + f(q * 0.45) + ' 0L0 ' + f(q * 0.55) + 'L' + f(-q * 0.45) + ' 0Z" fill="none" stroke="#92400e" stroke-width="' + f(q * 0.12) + '"/></g></svg>';
    var g = el.querySelector('.lg-iz'), tb = el.querySelector('.lg-tb'), iz = s.iz, i = 0, o0 = [0, 0, 0], n = iz.length, kadr = Math.max(1, Math.min(150, n * (n < 12 ? 16 : 7))), boshi = null, belgi = el._lg = {}, yo = null, yoR = '';
    if (!s.korinadi) tb.style.display = 'none';
    function chiziq(x1, y1, z) { var r = (z[4] || o.rang || '#0f766e') + '|' + z[5]; if (r !== yoR || !yo) { yo = document.createElementNS('http://www.w3.org/2000/svg', 'path'); yo.setAttribute('stroke', z[4] || o.rang || '#0f766e'); yo.setAttribute('stroke-width', f(sw * z[5])); yo._d = ''; g.appendChild(yo); yoR = r; } yo._d += 'M' + f(x1) + ' ' + f(y1) + 'L' + f(z[0]) + ' ' + f(z[1]); }
    function joyla(x, y, h) { tb.setAttribute('transform', 'translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(h) + ')'); }
    joyla(0, 0, 0); var vaqtin = document.createElementNS('http://www.w3.org/2000/svg', 'path'); g.parentNode.insertBefore(vaqtin, tb); vaqtin.setAttribute('stroke-linecap', 'round');
    function kad(v) {
      if (el._lg !== belgi || !el.isConnected) return; if (boshi === null) boshi = v; var p = Math.min(1, (v - boshi) / 1000 * 60 / kadr) * n, k = Math.floor(p), d = p - k;
      while (i < k) { var z = iz[i]; if (z[3]) chiziq(o0[0], o0[1], z); o0 = z; i++; } Array.prototype.forEach.call(g.children, function (y) { if (y._d !== y._o) { y.setAttribute('d', y._d); y._o = y._d; } });
      if (k < n) { var t = iz[k], X = o0[0] + (t[0] - o0[0]) * d, Y = o0[1] + (t[1] - o0[1]) * d; joyla(X, Y, o0[2] + (t[2] - o0[2]) * d); vaqtin.setAttribute('d', t[3] ? 'M' + f(o0[0]) + ' ' + f(o0[1]) + 'L' + f(X) + ' ' + f(Y) : ''); vaqtin.setAttribute('stroke', t[4] || o.rang || '#0f766e'); vaqtin.setAttribute('stroke-width', f(sw * t[5])); requestAnimationFrame(kad); }
      else { vaqtin.setAttribute('d', ''); joyla(s.x, s.y, s.h); }
    }
    if (n) requestAnimationFrame(kad);
  }

  /* Ikki chizmani solishtirish: chiziqlar bo‘ylab nuqtalar olinadi va to‘plamlar taqqoslanadi.
     Bir xil shakl turli yo‘l bilan chizilsa ham (masalan FD 30 FD 30 va FD 60) to‘g‘ri deb topiladi. */
  function nuqtalar(chiz) {
    var to = {};
    chiz.forEach(function (c) {
      var dx = c[2] - c[0], dy = c[3] - c[1], l = Math.sqrt(dx * dx + dy * dy), n = Math.max(1, Math.ceil(l / 2));
      for (var i = 0; i <= n; i++) to[Math.round((c[0] + dx * i / n) / 2) + ',' + Math.round((c[1] + dy * i / n) / 2)] = 1;
    });
    return to;
  }
  function tengmi(a, b) {
    var A = nuqtalar(a), B = nuqtalar(b), ka = Object.keys(A), kb = Object.keys(B);
    if (!ka.length || !kb.length) return ka.length === kb.length;
    function yaqin(T, k) { var p = k.split(','), x = +p[0], y = +p[1]; for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) if (T[(x + i) + ',' + (y + j)]) return true; return false; }
    var oa = ka.filter(function (k) { return !yaqin(B, k); }).length, ob = kb.filter(function (k) { return !yaqin(A, k); }).length;
    return oa / ka.length < 0.03 && ob / kb.length < 0.03;
  }

  window.LOGO = { ishla: ishla, svg: svg, jonli: jonli, tengmi: tengmi };
})();
