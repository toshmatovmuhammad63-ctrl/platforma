/* To‘liq platforma kaliti.
   REJIM: 'toliq' — hamma dars shu papkada; 'server' — kirish kodi bilan ochiladi (Render);
   'bepul' — faqat bepul qism (GitHub Pages). REJIM, SON va YOPIQ qatorlarini ajratish dasturi to‘ldiradi. */
(function () {
  'use strict';
  var REJIM = 'bepul';
  var SON = {"mavzu":74,"oyin":6,"vk":11};
  var YOPIQ = [];
  var BOT = 'Muhammad_otaona_Bot?start=platforma', KALIT = 'platforma-qulf-v1';
  var server = REJIM === 'server';
  var Q = window.QULF = { ochiq: REJIM === 'toliq', server: server, tugash: 0 };

  function tugmalar() {
    return '<div class="qadam-tugmalar"><a class="tugma" data-sotib href="' + (server ? 'sotib' : 'https://t.me/' + BOT) + '"' + (server ? '' : ' target="_blank" rel="noopener"') + '>Davomini ochish</a>' + (server ? '<a class="tugma ikkinchi" href="kirish">Kodim bor</a>' : '') + '</div>';
  }
  /* Bosh sahifa va kurs sahifasidagi taklif */
  Q.karta = function () {
    if (Q.ochiq || !SON) return '';
    return '<section class="qulf-karta"><strong>🔒 To‘liq platforma</strong><p>Bepul qismda har kursning birinchi bobi ochiq. To‘liq platformada yana <b>' + SON.mavzu + '</b> ta mavzu, <b>' + SON.oyin + '</b> ta o‘yin va virtual kompyuterning <b>' + SON.vk + '</b> ta topshirig‘i bor.</p>' + tugmalar() + '</section>';
  };
  /* Yopiq mavzu yoki amaliyot sahifasi */
  Q.blok = function () { return '<div class="tez-blok"><strong>🔒 Bu qism to‘liq platformada</strong><p>Obuna Telegram bot orqali olinadi. To‘lov tasdiqlangach, bot sizga kirish kodini yuboradi.</p>' + tugmalar() + '</div>'; };
  Q.vk = function () { return Q.ochiq || !SON ? '' : '<p class="vk-qulf">🔒 Yana ' + SON.vk + ' ta topshiriq to‘liq platformada. <a data-sotib href="' + (server ? 'sotib' : 'https://t.me/' + BOT) + '" target="_blank" rel="noopener">Davomini ochish</a></p>'; };
  Q.profil = function () {
    if (!server || !Q.ochiq) return '';
    var d = Q.tugash ? new Date(Q.tugash * 1000) : null;
    return '<p>To‘liq platforma ochiq' + (d ? ': <b>' + ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear() + '</b> gacha' : '') + '. <a href="chiqish">Shu qurilmadan chiqish</a></p>';
  };
  /* Telegram ichida havola botning o‘zida ochilsin */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-sotib]'), t = window.TelegramWebviewProxy;
    if (a && t && t.postEvent) { e.preventDefault(); t.postEvent('web_app_open_tg_link', JSON.stringify({ path_full: '/' + BOT })); }
  });

  function tozala() {
    if (!window.caches) return;
    caches.keys().then(function (k) { k.filter(function (x) { return x.indexOf('platforma-') === 0; }).forEach(function (x) { caches.open(x).then(function (c) { c.keys().then(function (r) { r.forEach(function (q) { if (q.url.indexOf('/yopiq/') > 0) c.delete(q); }); }); }); }); }).catch(function () {});
  }
  function qoldimi() { return PLATFORMA.kurslar.some(function (k) { return PLATFORMA.mazmun[k.id].bolimlar.some(function (b) { return b.mavzular.some(function (t) { return t.yopiq; }); }); }); }
  function yukla(tayyor) {
    var n = YOPIQ.length;
    function bitdi() { if (--n === 0) { Q.ochiq = !qoldimi(); tayyor(); } }
    YOPIQ.forEach(function (f) { var s = document.createElement('script'); s.src = f; s.async = false; s.onload = s.onerror = bitdi; document.head.appendChild(s); });
  }
  Q.boshla = function (tayyor) {
    /* Telegram o‘z ma’lumotini # dan keyin qo‘shadi — u sahifa manzili emas */
    if (/^#tgWebApp/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#/');
    if (!server) return tayyor();
    var bitdi = false, vaqt = setTimeout(function () { davom(null); }, 7000);
    function davom(h) {
      if (bitdi) return; bitdi = true; clearTimeout(vaqt);
      if (h) { try { localStorage.setItem(KALIT, JSON.stringify(h)); } catch (e) {} if (!h.ochiq) tozala(); }
      else { try { h = JSON.parse(localStorage.getItem(KALIT)); } catch (e) {} } /* internet yo‘q — oxirgi holat */
      if (!h || !h.ochiq || (h.tugash && h.tugash * 1000 < Date.now())) return tayyor();
      Q.tugash = h.tugash || 0; yukla(tayyor);
    }
    fetch('holat', { cache: 'no-store', credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(davom).catch(function () { davom(null); });
  };
})();
