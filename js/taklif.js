/* Kod yozganda avtomatik takliflar (haqiqiy muharrirlardagidek).
   TAKLIF.ula(textarea, til, yoz) — MUHARRIR o‘zi chaqiradi. ↑ ↓ tanlash, Enter yoki Tab qo‘yish, Esc yopish, Ctrl+Probel ochish. */
(function () {
'use strict';
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function f(l) { return l.split(' ').map(function (w) { return { t: w, k: 'f' }; }); }
function k(l) { return l.split(' ').map(function (w) { return { t: w, k: 'k' }; }); }
function c(l) { return l.split(' ').map(function (w) { return { t: w, k: 'c' }; }); }
var LUG = {
  py: k('if elif else for while in and or not def return import from as True False None try except finally with class lambda pass break continue global is')
    .concat(f('print input int str float len range sum max min abs round sorted list dict set tuple type bool enumerate zip map filter reversed isinstance open chr ord divmod pow any all format'))
    .concat(c('ValueError TypeError ZeroDivisionError IndexError KeyError NameError PermissionError FileNotFoundError Exception'))
    .concat(f('append insert remove pop sort reverse index count upper lower title strip split join replace find startswith endswith isdigit isalpha keys values items get'))
    .concat(k('random math randint choice shuffle sqrt floor ceil')),
  js: k('let const var function return if else for while of in true false null undefined new break continue typeof switch case default class this')
    .concat(f('console.log alert prompt parseInt parseFloat Number String Math.round Math.floor Math.random Math.max Math.min setTimeout setInterval'))
    .concat(f('document.querySelector document.querySelectorAll document.getElementById document.createElement addEventListener appendChild textContent innerHTML classList.add classList.remove classList.toggle value style push length join map filter forEach toUpperCase toLowerCase includes'))
    .map(function (x) { if (/^(textContent|innerHTML|value|style|length)$/.test(x.t)) x.k = 'p'; return x; }),
  html: 'html head body title meta link style script div span p a img ul ol li h1 h2 h3 h4 h5 h6 b i strong em br hr table thead tbody tr th td form input button label select option textarea header nav main section article aside footer figure figcaption video audio iframe small code pre blockquote'.split(' ').map(function (w) { return { t: w, k: 't' }; }),
  css: 'color background background-color font-size font-weight font-family text-align text-decoration line-height margin margin-top margin-bottom margin-left margin-right padding padding-top padding-bottom padding-left padding-right border border-radius border-color width height max-width min-height display flex-direction justify-content align-items gap flex-wrap position top left right bottom box-shadow box-sizing opacity cursor overflow transition transform list-style'.split(' ').map(function (w) { return { t: w, k: 'p' }; })
};
var BOSH = { br: 1, hr: 1, img: 1, input: 1, meta: 1, link: 1 };
var BELGI = { f: 'ƒ', k: 'k', c: 'C', v: 'x', t: '<>', p: '#' };
window.TAKLIF = {
  ula: function (m, til, yoz) {
    if (!LUG[til]) return;
    var quti = document.createElement('div'), r = [], tan = 0, ochiq = false, oldi = '', yuqori = false;
    quti.className = 'tk-quti'; quti.hidden = true; quti.setAttribute('role', 'listbox');
    m.parentNode.appendChild(quti);
    function boshi() {
      var a = m.selectionStart, q = m.value.slice(m.value.lastIndexOf('\n', a - 1) + 1, a), x;
      if (m.selectionEnd !== a) return null;
      if (til === 'html') { x = /<\/?([a-zA-Z][\w]*)$/.exec(q); return x ? { s: x[1], yop: q[x.index + 1] === '/' } : null; }
      if (til === 'css') { x = /(^|[{;]\s*|^\s+)([a-z-]+)$/.exec(q); return x && !/:/.test(q.slice(q.lastIndexOf(';') + 1).replace(x[2], '')) ? { s: x[2] } : null; }
      if (til === 'js') { x = /([A-Za-z_$][\w$.]*)$/.exec(q); }
      else x = /([A-Za-z_][\w]*)$/.exec(q);
      if (!x) return null;
      /* satr va izoh ichida taklif yo‘q */
      var old = q.slice(0, x.index), tir = (old.match(/"/g) || []).length % 2 || (old.match(/'/g) || []).length % 2;
      if (tir || /#|\/\//.test(old)) return null;
      return { s: x[1] };
    }
    function nomlar(s) {
      var v = {}, re = til === 'py' ? /\b([A-Za-z_]\w{1,})\s*(=(?!=)|\bin\b|,)|\bdef\s+([A-Za-z_]\w*)|\bfor\s+([A-Za-z_]\w*)/g : /\b(?:let|const|var|function)\s+([A-Za-z_$][\w$]*)/g, x;
      while ((x = re.exec(m.value))) { var n = x[1] || x[3] || x[4]; if (n && n !== s) v[n] = x[3] ? 'f' : 'v'; }
      return Object.keys(v).map(function (n) { return { t: n, k: v[n] }; });
    }
    function topish(majbur) {
      var b = boshi(); if (!b || (!b.s && !majbur) || (!majbur && b.s.length < 1)) return yop();
      var s = b.s.toLowerCase(), bor = {}, l = [];
      LUG[til].concat(til === 'py' || til === 'js' ? nomlar(b.s) : []).forEach(function (w) {
        var n = w.t.toLowerCase(), i = til === 'js' && n.indexOf('.') > 0 && s.indexOf('.') < 0 ? n.lastIndexOf('.') + 1 : 0;
        if (bor[w.t] || w.t === b.s) return;
        if (n.indexOf(s) === 0 || (i && n.slice(i).indexOf(s) === 0 && s.length > 1)) { bor[w.t] = 1; l.push(w); }
      });
      l.sort(function (x, y) { var xa = x.t.indexOf(b.s) === 0 ? 0 : 1, ya = y.t.indexOf(b.s) === 0 ? 0 : 1; return xa - ya || (x.k === 'v' ? -1 : 0) - (y.k === 'v' ? -1 : 0) || x.t.length - y.t.length; });
      r = l.slice(0, 7); oldi = b;
      if (!r.length) return yop();
      tan = 0; chiz(); joyla();
    }
    function chiz() {
      quti.innerHTML = r.map(function (w, i) {
        var n = esc(w.t), j = w.t.toLowerCase().indexOf(oldi.s.toLowerCase());
        if (j >= 0) n = esc(w.t.slice(0, j)) + '<u>' + esc(w.t.slice(j, j + oldi.s.length)) + '</u>' + esc(w.t.slice(j + oldi.s.length));
        return '<div class="tk-q' + (i === tan ? ' tan' : '') + '" role="option" data-i="' + i + '"><i class="tk-' + w.k + '">' + BELGI[w.k] + '</i><span>' + n + '</span></div>';
      }).join('');
      quti.hidden = false; ochiq = true;
    }
    function joyla() {
      var cs = getComputedStyle(m), lh = parseFloat(cs.lineHeight) || 22, a = m.selectionStart, v = m.value.slice(0, a), qator = v.split('\n').length - 1, ust = v.length - v.lastIndexOf('\n') - 1;
      var cv = joyla.cv || (joyla.cv = document.createElement('canvas')), cx = cv.getContext('2d'); cx.font = cs.fontSize + ' ' + cs.fontFamily;
      var w = cx.measureText(v.slice(v.lastIndexOf('\n') + 1).replace(/\t/g, '    ')).width || ust * 9;
      var chap = parseFloat(cs.paddingLeft) + w - (oldi.s ? cx.measureText(oldi.s).width : 0), tep = parseFloat(cs.paddingTop) + (qator + 1) * lh + 2;
      var sk = m.closest('.mh-ich'), kor = sk ? sk.scrollTop + sk.clientHeight : 1e9;
      yuqori = tep + 7 * 30 > kor && tep - lh - 4 > (sk ? sk.scrollTop : 0) + 60;
      quti.style.left = Math.max(0, chap - 30) + 'px';
      quti.style.top = (yuqori ? tep - lh - 4 : tep) + 'px';
      quti.classList.toggle('yuqori', yuqori);
    }
    function yop() { if (!ochiq) return; ochiq = false; quti.hidden = true; quti.innerHTML = ''; }
    function qoy(i) {
      var w = r[i]; if (!w) return; yop();
      if (kompoz) { var a0 = m.selectionStart; m.blur(); m.focus(); m.selectionStart = m.selectionEnd = a0; kompoz = false; }
      var s = oldi.s, a = m.selectionStart; m.selectionStart = a - s.length; m.selectionEnd = a;
      var t = w.t, orqa = 0, kel = m.value.slice(a, a + 1);
      if (til === 'html') { if (oldi.yop) t += kel === '>' ? '' : '>'; else if (BOSH[w.t]) t += kel === '>' ? '' : '>'; else if (kel !== '>' && kel !== ' ') { t += '></' + w.t + '>'; orqa = w.t.length + 3; } }
      else if (til === 'css') { if (!/^\s*:/.test(m.value.slice(a))) { t += ': ;'; orqa = 1; } }
      else if (w.k === 'f' && kel !== '(') { t += '()'; orqa = 1; }
      else if (til === 'py' && w.k === 'k' && /^(if|elif|for|while|def|return|import|from|in|and|or|not|class|lambda|global|with|except|is|as)$/.test(w.t) && kel !== ' ') t += ' ';
      yoz(t, orqa);
    }
    m.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); e.stopImmediatePropagation(); topish(true); return; }
      if (!ochiq) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopImmediatePropagation(); tan = (tan + (e.key === 'ArrowDown' ? 1 : r.length - 1)) % r.length; chiz(); }
      else if ((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey && !e.isComposing) { e.preventDefault(); e.stopImmediatePropagation(); qoy(tan); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); yop(); }
      else if (/^(ArrowLeft|ArrowRight|Home|End|PageUp|PageDown)$/.test(e.key)) yop();
    }, true);
    var kompoz = false;
    m.addEventListener('compositionstart', function () { kompoz = true; });
    m.addEventListener('compositionend', function () { kompoz = false; });
    m.addEventListener('input', function (e) { if (e.inputType && !/^insert/.test(e.inputType)) return yop(); topish(false); });
    m.addEventListener('blur', function () { setTimeout(yop, 120); });
    m.addEventListener('pointerdown', function () { setTimeout(yop, 0); });
    quti.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    quti.addEventListener('click', function (e) { var q = e.target.closest('[data-i]'); if (q) { qoy(+q.getAttribute('data-i')); m.focus(); } });
  }
};
})();
