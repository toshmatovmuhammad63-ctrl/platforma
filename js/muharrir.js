/* Kod muharriri: rangli kod, qator raqamlari, telefon uchun belgilar qatori.
   MUHARRIR(joy, { id, til: 'py'|'html'|'css'|'js'|'logo', qiymat, belgilar, ozgardi, ishga }) → { maydon, ol(), qoy(v), xatoQator(n) } */
(function () {
'use strict';
function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
var QOIDA = {
  py: [/(#[^\n]*)|("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|[fF]?"(?:\\.|[^"\\\n])*"?|[fF]?'(?:\\.|[^'\\\n])*'?)|\b(def|return|if|elif|else|for|while|in|and|or|not|break|continue|import|from|as|True|False|None|try|except|finally|with|class|lambda|pass|global|is)\b|\b(print|input|int|str|float|len|range|sum|max|min|abs|round|sorted|list|dict|set|tuple|type|bool|enumerate|zip|map)\b(?=\s*\()|\b(\d+(?:\.\d+)?)\b/g, ['iz', 'sa', 'ka', 'fu', 'so']],
  html: [/(<!--[\s\S]*?(?:-->|$))|(<\/?[a-zA-Z!][\w-]*|\/?>)|("[^"\n]*"|'[^'\n]*')|\b([a-zA-Z-]+)(?==)/g, ['iz', 'ka', 'sa', 'fu']],
  css: [/(\/\*[\s\S]*?(?:\*\/|$))|([a-z-]+)(?=\s*:[^{}]*[;}\n])|(#[0-9a-fA-F]{3,8}\b)|(\b\d+(?:\.\d+)?(?:px|%|em|rem|vh|vw|s|ms|deg)?)|([.#]?[a-zA-Z][\w-]*)(?=[^{};]*\{)/g, ['iz', 'fu', 'sa', 'so', 'ka']],
  js: [/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`[^`]*`?)|\b(let|const|var|function|return|if|else|for|while|of|in|true|false|null|new|break)\b|\b([a-zA-Z_$][\w$]*)(?=\()|\b(\d+(?:\.\d+)?)\b/g, ['iz', 'sa', 'ka', 'fu', 'so']],
  logo: [/(;[^\n]*)|(\b(?:repeat|to|end)\b|[\[\]])|\b(fd|bk|rt|lt|forward|back|right|left|pu|pd|penup|pendown|home|cs|ht|st|setpc|setpensize)\b|(:[a-z]\w*)|(\b\d+(?:\.\d+)?)/gi, ['iz', 'ka', 'fu', 'sa', 'so']]
};
function boya(t, til) { var q = QOIDA[til], h = '', o = 0; if (!q) return esc(t); t.replace(q[0], function (m) { var i = arguments[arguments.length - 2], k = 1; while (k <= q[1].length && arguments[k] === undefined) k++; h += esc(t.slice(o, i)) + '<i class="' + q[1][k - 1] + '">' + esc(m) + '</i>'; o = i + m.length; return m; }); return h + esc(t.slice(o)); }
window.MUHARRIR = function (joy, c) {
  var chek = { py: 4, logo: 2 }[c.til] || 2, B = c.belgilar || { py: ['⇥', ':', '(', ')', '"', "'", '=', '[', ']', '{', '}', ',', '+', '-', '*', '/', '%', '<', '>', '#', '_'], html: ['<', '>', '/', '"', '=', '!', '-', '#', '⇥'], css: ['{', '}', ':', ';', '#', '.', '-', '⇥'], js: ['(', ')', '{', '}', ';', '=', '"', '+', '.', '⇥'], logo: [] }[c.til];
  joy.innerHTML = '<div class="mh mh-' + c.til + '"><div class="mh-ich"><div class="mh-son" aria-hidden="true"></div><div class="mh-kod"><pre aria-hidden="true"></pre><label class="vh" for="' + c.id + '">Kod</label><textarea id="' + c.id + '" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div></div>' + (B.length ? '<div class="mh-belgi">' + B.map(function (b) { return '<button type="button" tabindex="-1" data-b="' + esc(b).replace(/"/g, '&quot;') + '">' + esc(b) + '</button>'; }).join('') + '</div>' : '') + '</div>';
  var m = joy.querySelector('textarea'), p = joy.querySelector('pre'), s = joy.querySelector('.mh-son'), xq = 0;
  function chiz() { p.innerHTML = boya(m.value, c.til) + '\n '; var n = m.value.split('\n').length, h = ''; for (var i = 1; i <= n; i++) h += '<span' + (i === xq ? ' class="xq"' : '') + '>' + i + '</span>'; s.innerHTML = h; }
  function yoz(t, orqaga) { m.focus(); var a = m.selectionStart, b = m.selectionEnd, ok = false; try { ok = document.execCommand('insertText', false, t); } catch (e) {} if (!ok) { m.value = m.value.slice(0, a) + t + m.value.slice(b); m.selectionStart = m.selectionEnd = a + t.length; } if (orqaga) m.selectionStart = m.selectionEnd = m.selectionEnd - orqaga; oz(); }
  function oz() { xq = 0; chiz(); if (c.ozgardi) c.ozgardi(m.value); }
  m.addEventListener('input', oz);
  m.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (c.ishga) c.ishga(); return; }
    var a = m.selectionStart, q = m.value.slice(m.value.lastIndexOf('\n', a - 1) + 1, a);
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); yoz(' '.repeat(chek)); }
    else if (e.key === 'Escape') m.blur();
    else if (e.key === 'Enter' && c.til !== 'logo' && !e.isComposing) { e.preventDefault(); var b = q.match(/^\s*/)[0]; if (c.til === 'py' && /:\s*(#.*)?$/.test(q) || (c.til === 'css' || c.til === 'js') && /\{\s*$/.test(q)) b += ' '.repeat(chek); yoz('\n' + b); }
    else if (e.key === 'Backspace' && c.til === 'py' && a === m.selectionEnd && q.length && /^ +$/.test(q) && q.length % 4 === 0) { e.preventDefault(); m.selectionStart = a - 4; var ok = false; try { ok = document.execCommand('delete'); } catch (x) {} if (!ok) { m.value = m.value.slice(0, a - 4) + m.value.slice(a); m.selectionStart = m.selectionEnd = a - 4; } oz(); }
  });
  joy.addEventListener('pointerdown', function (e) { var b = e.target.closest('[data-b]'); if (b) e.preventDefault(); });
  joy.addEventListener('click', function (e) { var b = e.target.closest('[data-b]'); if (b) { var t = b.getAttribute('data-b'); yoz(t === '⇥' ? ' '.repeat(chek) : t); } });
  m.value = c.qiymat || ''; chiz();
  return { maydon: m, ol: function () { return m.value; }, qoy: function (v) { m.value = v; oz(); }, yoz: yoz, xatoQator: function (n) { xq = n; chiz(); } };
};
window.MUHARRIR.boya = boya;
})();
