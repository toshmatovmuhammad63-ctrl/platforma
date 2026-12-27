/* To‘liq platforma kaliti.
   REJIM: 'toliq' — hamma dars shu papkada; 'server' — kirish kodi bilan ochiladi (Render);
   'bepul' — faqat bepul qism (GitHub Pages). REJIM, SON va YOPIQ qatorlarini ajratish dasturi to‘ldiradi. */
(function () {
  'use strict';
  var REJIM = 'bepul';
  var SON = {"mavzu":178,"oyin":16,"vk":38};
  var YOPIQ = [];
  var BOT = 'Muhammad_otaona_Bot?start=platforma', KALIT = 'platforma-qulf-v1';
  var server = REJIM === 'server';
  var TOLIQ = 'https://app.propc.uz/platforma/';   /* to‘liq platforma manzili (bepul saytdan «Kodim bor» uchun) */
  var Q = window.QULF = { ochiq: REJIM === 'toliq', server: server, tugash: 0, havola: server ? 'sotib' : 'https://t.me/' + BOT, kodHavola: server ? 'kirish' : TOLIQ + 'kirish', xabarManzil: server ? 'xabarlar' : TOLIQ + 'xabarlar', arizaManzil: server ? 'ariza' : TOLIQ + 'ariza' };
  /* Narxlar: serverda /platforma/rejalar dan olinadi (bot sozlamasi bilan bir xil). Bepul saytda — shu ro‘yxat. */
  Q.rejalar = [{ nom: '1 oy', narx: 25000, kun: 30 }, { nom: '3 oy', narx: 60000, kun: 90 }, { nom: '1 yil', narx: 200000, kun: 365 }];
  /* Bepul sinov (demo): faqat shu mavzu va amaliyotlar bepul ochiq, qolgani to‘liq platformada.
     mavzu — 'kurs/mavzu' (darsi va hamma amaliyotlari bilan), amal — 'kurs/mavzu/amaliyot' (faqat shu amaliyot).
     Obuna bo‘lganlarga hammasi ochiq. Ro‘yxat o‘zgarsa, SON dagi sonlarni ham yangilang. */
  Q.demo = { mavzu: ['kompyuter-0dan/k0-yoqish', 'excel/ex-tanishuv', 'web/html-kirish', 'python/py-kirish', 'scratch-logo/logo-asos', 'maqola/mq-mavzu'], amal: ['kompyuter-savodxonligi/kompyuter-ishi/ixtirochi'] };
  Q.boshYol = '#/m/kompyuter-0dan/k0-yoqish';
  Q.tekshirAsos = ''; /* sertifikatdagi QR kod manzili, masalan 'https://app.propc.uz/platforma/'. Bo‘sh — hozirgi sayt manzili */
  Q.amalJami = 139; /* bosh sahifadagi «amaliyot» soni uchun: kamida shuncha (bepul sinovda ular qulfda ko‘rinmaydi) */
  Q.bepul = function (kid, mid, aid) { if (Q.ochiq) return true; var y = kid + '/' + mid; return Q.demo.mavzu.indexOf(y) >= 0 || (!!aid && Q.demo.amal.indexOf(y + '/' + aid) >= 0); };
  function som(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ' + T('so‘m'); }
  function rejaNomi(r) {
    var k = r.kun;
    if (!k) return T('Muddatsiz');
    if (k >= 360 && k <= 366) return T('1 yil');
    if (k % 30 === 0 || k % 31 === 0) { var oy = Math.round(k / 30); return T('{0} oy', oy); }
    return r.nom;
  }
  Q.narxlar = function () {
    if (Q.ochiq || !Q.rejalar.length) return '';
    var R = Q.rejalar, eng = R.length > 2 ? 1 : -1;
    return '<div class="narxlar">' + R.map(function (r, i) {
      var oy = r.kun ? Math.max(1, Math.round(r.kun / 30)) : 0;
      return '<div class="narx' + (i === eng ? ' tavsiya' : '') + '">' + (i === eng ? '<span class="narx-nishon">' + T('Eng qulay') + '</span>' : '') +
        '<span class="narx-nom">' + esc(rejaNomi(r)) + '</span><b class="narx-son">' + som(r.narx) + '</b>' +
        (oy > 1 ? '<span class="narx-oy">' + T('oyiga {0}', som(Math.round(r.narx / oy / 100) * 100)) + '</span>' : '<span class="narx-oy">' + (r.kun ? T('{0} kun', r.kun) : '&nbsp;') + '</span>') + '</div>';
    }).join('') + '</div>';
  };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* Ommaviy oferta havolasi — sotib olish tugmalari yonida */
  /* Xaridor avval ofertani o‘qib, «roziman» belgisini qo‘yadi — shundan keyingina obuna tugmasi ishlaydi */
  Q.oferta = function () { return '<label class="oferta-rozi"><input type="checkbox" data-oferta-rozi> <span>' + T('{0} shartlarini o‘qidim va roziman', '<a href="oferta.html" target="_blank" rel="noopener">' + T('Ommaviy oferta') + '</a>') + '</span></label>'; };
  function roziJoy(el) { return el.closest('.qulf-karta, .qulf-blok, #narxlar') || document; }
  function roziYangila(joy) { var c = joy.querySelector('[data-oferta-rozi]'), ok = !c || c.checked; Array.prototype.forEach.call(joy.querySelectorAll('[data-rozi-kerak]'), function (a) { a.classList.toggle('rozi-yoq', !ok); a.setAttribute('aria-disabled', ok ? 'false' : 'true'); }); }
  document.addEventListener('change', function (e) { if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-oferta-rozi')) { var j = roziJoy(e.target); j.classList.remove('rozi-eslat'); roziYangila(j); } });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-rozi-kerak]'); if (!a) return;
    var j = roziJoy(a), c = j.querySelector('[data-oferta-rozi]');
    if (c && !c.checked) { e.preventDefault(); e.stopImmediatePropagation(); j.classList.remove('rozi-eslat'); void j.offsetWidth; j.classList.add('rozi-eslat'); c.focus(); }
  }, true);
  function tugmalar() {
    return Q.oferta() + '<div class="qadam-tugmalar"><a class="tugma rozi-yoq" data-sotib data-rozi-kerak aria-disabled="true" href="' + (server ? 'sotib' : 'https://t.me/' + BOT) + '"' + (server ? '' : ' target="_blank" rel="noopener"') + '>' + T('Telegram orqali obuna bo‘lish') + '</a><a class="tugma ikkinchi" href="' + Q.kodHavola + '">' + T('Kodim bor') + '</a><a class="tugma ikkinchi" href="#/ariza">' + T('Ariza qoldirish') + '</a></div>';
  }
  /* Bosh sahifa va kurs sahifasidagi taklif */
  Q.karta = function () {
    if (Q.ochiq || !SON) return '';
    return '<section class="qulf-karta" id="toliq"><strong>' + T('🔒 To‘liq platforma') + '</strong><p>' + T('Bepul sinov: «Kompyuterni 0 dan» kursining 1-kuni, «Excel 0 dan», «Web dasturlash», «Python», «Scratch va LOGO» va «Ilmiy maqola yozish» kurslarining 1-darsi hamda «Kompyuter ixtirochisi» o‘yini. To‘liq platformada yana <b>{0}</b> ta mavzu, <b>{1}</b> ta o‘yin, 3 ta laboratoriya va virtual kompyuterning <b>{2}</b> ta topshirig‘i bor.', SON.mavzu, SON.oyin, SON.vk) + '</p>' + Q.narxlar() + tugmalar() + '<p class="narx-izoh">' + T('To‘lov tasdiqlangach, bot kirish kodini yuboradi. Kodni «Kodim bor» tugmasi orqali kiriting.') + '</p></section>';
  };
  /* Yopiq mavzu yoki amaliyot sahifasi */
  Q.blok = function () { return '<div class="tez-blok qulf-blok"><strong>' + T('🔒 Bu qism to‘liq platformada') + '</strong><p>' + T('Obuna Telegram bot orqali olinadi. To‘lov tasdiqlangach, bot sizga kirish kodini yuboradi.') + '</p>' + Q.narxlar() + tugmalar() + '</div>'; };
  Q.vk = function () { return Q.ochiq || !SON ? '' : '<p class="vk-qulf">' + T('🔒 Virtual kompyuterning {0} ta topshirig‘i to‘liq platformada.', SON.vk) + ' <a data-sotib href="' + (server ? 'sotib' : 'https://t.me/' + BOT) + '" target="_blank" rel="noopener">' + T('Davomini ochish') + '</a></p>'; };
  Q.profil = function () {
    if (!server || !Q.ochiq) return '';
    var d = Q.tugash ? new Date(Q.tugash * 1000) : null;
    return '<p class="qulf-profil">' + (d ? T('To‘liq platforma ochiq: <b>{0}</b> gacha.', ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear()) : T('To‘liq platforma ochiq.')) + ' <a href="chiqish">' + T('Shu qurilmadan chiqish') + '</a></p>';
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
    fetch('rejalar', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d && d.length) Q.rejalar = d; }).catch(function () {});
    /* Avval obuna ochiq bo‘lgan bo‘lsa, server sekin javob bersa ham 2,5 soniyada ochiladi (tekshiruv orqada davom etadi) */
    var oldin = null; try { oldin = JSON.parse(localStorage.getItem(KALIT)); } catch (e) {}
    var bitdi = false, vaqt = setTimeout(function () { davom(null); }, oldin && oldin.ochiq ? 2500 : 7000);
    function davom(h) {
      if (bitdi) { /* kech kelgan javob: obuna tugagan bo‘lsa — yopiq qism yopiladi */
        if (h && !h.ochiq && Q.tugash !== undefined) { try { localStorage.setItem(KALIT, JSON.stringify(h)); } catch (e) {} tozala(); location.reload(); }
        return;
      }
      bitdi = true; clearTimeout(vaqt);
      if (h) { try { localStorage.setItem(KALIT, JSON.stringify(h)); } catch (e) {} if (!h.ochiq) tozala(); }
      else { try { h = JSON.parse(localStorage.getItem(KALIT)); } catch (e) {} } /* internet yo‘q — oxirgi holat */
      if (!h || !h.ochiq || (h.tugash && h.tugash * 1000 < Date.now())) return tayyor();
      Q.tugash = h.tugash || 0; yukla(tayyor);
    }
    fetch('holat', { cache: 'no-store', credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(davom).catch(function () { davom(null); });
  };
})();
