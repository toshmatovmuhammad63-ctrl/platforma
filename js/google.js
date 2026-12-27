/* «Google bilan kirish» (faqat to‘liq platformada, server GOOGLE_CLIENT_ID bersa).
   Google ismi va rasmi profilga yoziladi. Google hisob pullik kodga bog‘langan bo‘lsa, yangi qurilmada ham ochiladi. */
(function () {
  'use strict';
  var G = window.GKIRISH = {}, sozlama = null, skriptHolat = 0, navbat = [];
  function T(s) { return window.T ? window.T(s) : s; }
  function X() { return window.PLATFORMA_ICH; }
  function server() { return !!(window.QULF && QULF.server); }
  function telegramda() { return !!window.TelegramWebviewProxy || /Telegram|; wv\)|FBAN|Instagram/i.test(navigator.userAgent); }
  function olSozlama(cb) {
    if (sozlama) return cb(sozlama);
    fetch('google/sozlama', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { sozlama = j; cb(j); }).catch(function () { cb(null); });
  }
  function skript(cb) {
    if (skriptHolat === 2) return cb();
    navbat.push(cb); if (skriptHolat === 1) return; skriptHolat = 1;
    var s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = function () { skriptHolat = 2; var l = navbat; navbat = []; l.forEach(function (f) { f(); }); };
    s.onerror = function () { skriptHolat = 0; navbat = []; };
    document.head.appendChild(s);
  }
  function xato(m) { var e = document.getElementById('gXato'); if (e) { e.textContent = m; e.hidden = false; } }

  /* joy: 'eshik' (kirish sahifasi) yoki 'kabinet' */
  var TOLIQ = 'https://app.propc.uz/platforma/#/kirish';
  /* Google Telegram ichki oynasida kirishga ruxsat bermaydi — tugma sahifani tashqi brauzerda ochadi */
  function tgIchida() { return !!window.TelegramWebviewProxy || /Telegram/i.test(navigator.userAgent); }
  function brauzerHavola(tg) {
    return '<div class="g-kir g-eshik"><span class="eshik-kichik">' + T('yoki') + '</span><a class="g-link" href="' + TOLIQ + '"' + (tg ? ' data-g-brauzer target="_blank" rel="noopener"' : '') + '><span class="g-belgi" aria-hidden="true">G</span>' + T('Google orqali kirish') + '</a><p class="g-izoh">' +
      T(tg ? 'Brauzeringizda ochiladi. Ochilmasa, brauzerga app.propc.uz deb yozing.' : 'To‘liq platforma sahifasi (app.propc.uz) ochiladi.') + '</p></div>';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-g-brauzer]'), p = window.TelegramWebviewProxy;
    if (a && p && p.postEvent) { e.preventDefault(); p.postEvent('web_app_open_link', JSON.stringify({ url: TOLIQ, try_browser: 'chrome' })); }
  });
  G.karta = function (joy) {
    /* bepul sayt (propc.uz): server yo‘q, shuning uchun tugma to‘liq platformaga olib o‘tadi */
    if (!server()) return joy === 'eshik' && location.hostname !== 'app.propc.uz' ? brauzerHavola(tgIchida()) : '';
    var S = X() && X().S;
    if (joy === 'kabinet' && S && S.gid) return '<p class="g-bog">✓ ' + T('Google hisobingiz bog‘langan') + (S.gemail ? ': ' + X().esc(S.gemail) : '') + '</p>';
    if (joy === 'eshik' && tgIchida()) return brauzerHavola(true);
    return '<div class="g-kir g-' + joy + '" id="gKir" hidden>' + (joy === 'eshik' ? '<span class="eshik-kichik">' + T('yoki') + '</span>' : '<p class="g-izoh">' + T('Google bilan bog‘lasangiz, yangi telefonda kod yozmasdan kirasiz.') + '</p>') +
      '<div id="gTugma" class="g-tugma"></div><p class="g-xato" id="gXato" role="alert" hidden></p></div>';
  };
  G.ula = function () {
    var e = document.getElementById('gKir'); if (!e) return;
    olSozlama(function (s) {
      if (!s || !s.clientId) return;
      skript(function () {
        var t = document.getElementById('gTugma'); if (!t || !window.google || !google.accounts) return;
        var yol = location.pathname.replace(/[^/]*$/, '');
        google.accounts.id.initialize({ client_id: s.clientId, callback: function (r) { yubor({ credential: r.credential }, 'google'); },
          ux_mode: telegramda() ? 'redirect' : 'popup', login_uri: location.origin + yol + 'google', auto_select: false, cancel_on_tap_outside: true });
        google.accounts.id.renderButton(t, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', width: Math.min(320, t.offsetWidth || 300), locale: (window.TIL && TIL.kod) || 'uz' });
        e.hidden = false;
      });
    });
  };
  function yubor(tana, manzil) {
    fetch(manzil, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tana) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) { if (!j.ok) throw 0; qabul(j); })
      .catch(function () { xato(T('Google bilan kirib bo‘lmadi. Birozdan keyin qayta urinib ko‘ring.')); if (manzil !== 'google') location.replace('#/'); });
  }
  /* Telegram ichida: Google sahifasidan qaytgach (#/gkirish/<bilet>) */
  G.bilet = function (b) { X().sahifa('<div class="nz-yuklash"><span></span>' + T('Google bilan kirilmoqda…') + '</div>', T('Kirish')); yubor({ bilet: b }, 'google/tasdiq'); };
  function qabul(j) {
    var x = X(), DB = x.DB, id = null;
    Object.keys(DB.oq).forEach(function (k) { if (DB.oq[k].gid === j.gid) id = k; });
    if (!id && x.S && x.S !== x.BOSH) id = DB.joriy;                       /* kabinetdan bog‘lash */
    if (!id) { id = 'o' + Date.now().toString(36); DB.oq[id] = { ism: j.ism || 'O‘quvchi', yaratildi: new Date().toISOString(), dars: {}, amal: {}, tekshir: {}, xp: 0 }; }
    var o = DB.oq[id]; o.gid = j.gid; o.grasm = j.rasm || ''; if (!o.ism) o.ism = j.ism;
    if (j.xato === 'limit') alert(T('Bu obunada qurilmalar soni to‘lgan. Eski qurilmada «Shu qurilmadan chiqish» ni bosing.'));
    if (j.yangiOchildi) { DB.joriy = id; x.saqla(); location.replace(location.pathname + '#/kabinet'); location.reload(); return; }
    x.tanla(id);
    if (/kabinet/.test(location.hash) && window.KABINET) KABINET.sahifa();
  }
})();
