/* Foydalanish statistikasi: har daqiqada (sahifa ochiq bo‘lsa) profil ismi va kirish usuli yuboriladi.
   Qurilma belgisi tasodifiy raqam — telefon yoki boshqa ma’lumot emas. Faqat platforma egasi botda ko‘radi. */
(function () {
  'use strict';
  var KALIT = 'platforma-q', MANZIL = 'https://app.propc.uz/platforma/statistika';
  function q() {
    var x = ''; try { x = localStorage.getItem(KALIT) || ''; } catch (e) {}
    if (!/^[A-Za-z0-9]{12,}$/.test(x)) { x = ''; for (var i = 0; i < 16; i++) x += 'abcdefghijkmnpqrstuvwxyz23456789'.charAt(Math.floor(Math.random() * 32)); try { localStorage.setItem(KALIT, x); } catch (e) {} }
    return x;
  }
  function yubor() {
    if (document.visibilityState === 'hidden' || location.protocol === 'file:') return;
    var X = window.PLATFORMA_ICH, S = X && X.S, server = !!(window.QULF && QULF.server);
    var tana = JSON.stringify({ q: q(), ism: S && S !== X.BOSH ? S.ism : '', g: !!(S && S.gid), p: !!(window.QULF && QULF.ochiq), s: server ? 'app' : 'propc.uz' });
    var url = server ? 'statistika' : MANZIL;
    try { fetch(url, { method: 'POST', mode: server ? 'same-origin' : 'no-cors', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: tana }).catch(function () {}); } catch (e) {}
  }
  setTimeout(yubor, 4000);
  setInterval(yubor, 60000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') yubor(); });
})();
