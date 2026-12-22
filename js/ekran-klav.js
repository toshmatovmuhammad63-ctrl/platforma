/* Ekran klaviaturasi (kompyuter klaviaturasi) — telefonda kod yozish uchun.
   EKLAV.ula(maydon): telefonda telefonning o‘z klaviaturasi o‘rniga pastda to‘liq klaviatura chiqadi. */
(function () {
'use strict';
var sens = window.matchMedia && matchMedia('(pointer:coarse)').matches, dok = null, faolM = null, md = { Shift: false, Ctrl: false, Caps: false, Alt: false }, buf = '', ekranda = true;
try { ekranda = localStorage.getItem('platforma-eklav') !== '0'; } catch (e) {}
var Q = [['Esc', '`~', '1!', '2@', '3#', '4$', '5%', '6^', '7&', '8*', '9(', '0)', '-_', '=+', 'Backspace'], ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[{', ']}', '\\|'], ['Caps', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';:', "'\"", 'Enter'], ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',<', '.>', '/?', 'ArrowUp', 'Delete'], ['Ctrl', 'Alt', 'Home', ' ', 'End', 'ArrowLeft', 'ArrowDown', 'ArrowRight']];
var N = { Backspace: '⌫', Delete: 'Del', Enter: 'Enter ↵', ArrowUp: '↑', ArrowLeft: '←', ArrowDown: '↓', ArrowRight: '→', ' ': 'Probel', Shift: '⇧ Shift', Caps: 'Caps', Tab: 'Tab ⇥' };
var W = { Backspace: 1.6, Tab: 1.4, '\\|': 1.2, Caps: 1.6, Enter: 1.9, Shift: 1.9, Delete: 1.1, Ctrl: 1.2, Alt: 1.1, ' ': 4.6, Esc: 1.1 };
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function chiz() { if (!dok) return; dok.querySelector('.ek-q').innerHTML = Q.map(function (q) { return '<div>' + q.map(function (t) { var u = t.length === 2 && t !== 'Fn' ? '<small>' + esc(t[1]) + '</small>' + esc(t[0]) : N[t] || (t.length === 1 && /[a-z]/.test(t) ? (md.Shift !== md.Caps ? t.toUpperCase() : t) : t); return '<button type="button" tabindex="-1" data-k="' + esc(t) + '" style="flex-grow:' + (W[t] || 1) + '" class="' + (t.length > 2 || /^(Esc)$/.test(t) ? 'mx' : '') + (md[t] ? ' yoniq' : '') + '">' + u + '</button>'; }).join('') + '</div>'; }).join(''); }
function yarat() {
  if (dok) return; dok = document.createElement('div'); dok.className = 'ek-dok'; dok.hidden = true; dok.setAttribute('aria-label', 'Ekran klaviaturasi');
  dok.innerHTML = '<div class="ek-bosh"><span>⌨ Kompyuter klaviaturasi</span><button type="button" class="ek-tel">📱 Telefon klaviaturasi</button><button type="button" class="ek-yop" aria-label="Yopish">✕</button></div><div class="ek-q"></div>';
  document.body.appendChild(dok); chiz();
  dok.addEventListener('pointerdown', function (e) { e.preventDefault(); var b = e.target.closest('[data-k]'); if (b) { b.classList.add('bos'); setTimeout(function () { b.classList.remove('bos'); }, 120); bos(b.getAttribute('data-k')); } });
  dok.addEventListener('mousedown', function (e) { e.preventDefault(); });
  dok.querySelector('.ek-tel').addEventListener('click', function () { ekranda = false; try { localStorage.setItem('platforma-eklav', '0'); } catch (e) {} var m = faolM; yashir(); if (m) { m.inputMode = 'text'; m.blur(); setTimeout(function () { m.focus(); }, 60); } tugma(); });
  dok.querySelector('.ek-yop').addEventListener('click', function () { var m = faolM; yashir(); if (m) m.blur(); });
}
var tgm = null;
function tugma() { if (!sens) return; if (!tgm) { tgm = document.createElement('button'); tgm.type = 'button'; tgm.className = 'ek-almash'; document.body.appendChild(tgm); tgm.addEventListener('pointerdown', function (e) { e.preventDefault(); }); tgm.addEventListener('click', function () { ekranda = !ekranda; try { localStorage.setItem('platforma-eklav', ekranda ? '1' : '0'); } catch (e) {} var m = faolM || tgm._m; if (!m) return; m.inputMode = ekranda ? 'none' : 'text'; m.blur(); setTimeout(function () { m.focus(); }, 60); tugma(); }); }
  tgm.textContent = ekranda ? '📱' : '⌨'; tgm.title = ekranda ? 'Telefon klaviaturasiga o‘tish' : 'Kompyuter klaviaturasiga o‘tish'; tgm.setAttribute('aria-label', tgm.title); tgm.hidden = !tgm._m || !document.body.contains(tgm._m); }
function korsat(m) { yarat(); faolM = m; dok.hidden = false; document.body.classList.add('ek-ochiq'); document.body.style.paddingBottom = dok.offsetHeight + 'px'; setTimeout(function () { korinsin(m); }, 30); }
function yashir() { if (dok) dok.hidden = true; faolM = null; document.body.classList.remove('ek-ochiq'); document.body.style.paddingBottom = ''; }
function korinsin(m) { if (!m || !dok) return; var r = m.getBoundingClientRect(), top = window.innerHeight - dok.offsetHeight; var lh = parseFloat(getComputedStyle(m).lineHeight) || 20, qator = m.value.slice(0, m.selectionStart).split('\n').length, y = r.top + qator * lh - m.scrollTop + 8; if (y > top - 10) window.scrollBy(0, y - top + 40); else if (r.top < 0) window.scrollBy(0, r.top - 60); }
function bos(t) {
  var m = faolM; if (!m) return; if (t in md) { md[t] = !md[t]; return chiz(); }
  var key = t; if (t.length === 2) key = md.Shift ? t[1] : t[0]; else if (t.length === 1 && /[a-z]/.test(t)) key = md.Shift !== md.Caps && !md.Ctrl ? t.toUpperCase() : t; if (t === 'Esc') key = 'Escape';
  var c = md.Ctrl, sh = md.Shift, ev = new KeyboardEvent('keydown', { key: key, ctrlKey: c, shiftKey: sh, altKey: md.Alt, bubbles: true, cancelable: true }), ok = m.dispatchEvent(ev);
  if (ok) amal(m, key, c, sh); if (md.Shift || md.Ctrl || md.Alt) { md.Shift = md.Ctrl = md.Alt = false; chiz(); } korinsin(m);
}
function ber(m) { m.dispatchEvent(new Event('input', { bubbles: true })); }
function qoy(m, t) { var a = m.selectionStart, b = m.selectionEnd, v = m.value, ok = false; try { ok = document.execCommand('insertText', false, t); } catch (e) {} if (!ok || m.value === v && t) { m.setRangeText(t, a, b, 'end'); ber(m); } }
function ochir(m, old) { var a = m.selectionStart, b = m.selectionEnd, v = m.value; if (a === b) { if (old) { if (!a) return; m.selectionStart = a - 1; } else { if (b >= v.length) return; m.selectionEnd = b + 1; } } var ok = false; try { ok = document.execCommand('delete'); } catch (e) {} if (!ok || m.value === v) { var x = m.selectionStart, y = m.selectionEnd; m.setRangeText('', x, y, 'end'); ber(m); } }
function amal(m, k, c, sh) {
  var v = m.value, a = m.selectionStart, b = m.selectionEnd;
  if (c) { k = k.toLowerCase(); if (k === 'a') m.select(); else if (k === 'c' || k === 'x') { buf = v.slice(a, b); if (navigator.clipboard) navigator.clipboard.writeText(buf).catch(function () {}); if (k === 'x' && buf) ochir(m, true); } else if (k === 'v') { if (buf) qoy(m, buf); else if (navigator.clipboard && navigator.clipboard.readText) navigator.clipboard.readText().then(function (t) { if (t) qoy(m, t); }, function () {}); } else if (k === 'z') { try { document.execCommand('undo'); } catch (e) {} } else if (k === 'y') { try { document.execCommand('redo'); } catch (e) {} } return; }
  if (k.length === 1) return qoy(m, k); if (k === 'Enter') return qoy(m, '\n'); if (k === 'Tab') return qoy(m, '    '); if (k === 'Backspace') return ochir(m, true); if (k === 'Delete') return ochir(m, false); if (k === 'Escape') return;
  var p = m.selectionDirection === 'backward' ? a : b, n = p, q = v.lastIndexOf('\n', p - 1) + 1;
  if (k === 'ArrowLeft') n = Math.max(0, p - 1); if (k === 'ArrowRight') n = Math.min(v.length, p + 1); if (k === 'Home') n = q; if (k === 'End') { n = v.indexOf('\n', p); if (n < 0) n = v.length; }
  if (k === 'ArrowUp') n = q ? Math.min(v.lastIndexOf('\n', q - 2) + 1 + p - q, q - 1) : 0; if (k === 'ArrowDown') { var d = v.indexOf('\n', p); if (d < 0) n = v.length; else { var o = v.indexOf('\n', d + 1); n = Math.min(d + 1 + p - q, o < 0 ? v.length : o); } }
  if (sh) { var an = m.selectionDirection === 'backward' ? b : a; m.setSelectionRange(Math.min(an, n), Math.max(an, n), n < an ? 'backward' : 'forward'); } else m.setSelectionRange(n, n);
}
function yonsin(k) { if (!dok || dok.hidden) return; var t = k.length === 1 ? k.toLowerCase() : k; Array.prototype.forEach.call(dok.querySelectorAll('[data-k]'), function (b) { var d = b.getAttribute('data-k'); if (d === t || (d.length === 2 && d.indexOf(t) >= 0 && t.length === 1)) { b.classList.add('bos'); setTimeout(function () { b.classList.remove('bos'); }, 120); } }); }
window.EKLAV = { ula: function (m) {
  if (!sens || m._eklav || m.closest('.vk')) return; m._eklav = true; if (ekranda) m.inputMode = 'none';
  m.addEventListener('focus', function () { if (tgm) tgm._m = m; else { tugma(); tgm._m = m; } tugma(); if (ekranda) { m.inputMode = 'none'; korsat(m); } });
  m.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== m && faolM === m) yashir(); }, 120); });
  m.addEventListener('keydown', function (e) { if (e.isTrusted) yonsin(e.key); });
  m.addEventListener('click', function () { if (ekranda && dok && dok.hidden) korsat(m); });
}, yashir: yashir };
window.addEventListener('hashchange', function () { yashir(); if (tgm) { tgm._m = null; tugma(); } });
})();
