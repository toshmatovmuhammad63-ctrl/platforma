/* Matndagi xatolarni tuzatish va yangi alifboga o‘girish. Hammasi brauzerda ishlaydi: matn hech qayerga yuborilmaydi.
   Imlo lug‘ati: uz-hunspell (Alisher Jalolov, Bilolbek Normo‘minov), GPL-3.0, kutubxona/imlo/LICENSE.txt
   Manba: https://github.com/uzbek-net/uz-hunspell (commit 8a1c3b2). Fayllar o‘zgartirilmagan; bir nechta so‘z kodda qo‘shilgan.
   Sayt gaplarni qayta yozmaydi: faqat bo‘shliq, tinish belgisi, bosh harf, o‘/g‘ va tutuq belgisi, takror so‘z va imlo. */
(function () {
  'use strict';

  /* ================= Lug‘at ================= */
  var LUGAT = null, yuklanyapti = null;
  /* lug‘at fayllari ham shu versiya bilan so‘raladi: yangi versiyada eskisi qolib ketmaydi */
  var v = (function () { var s = typeof document !== 'undefined' && document.currentScript, m = s && /\?v=\d+/.exec(s.src || ''); return m ? m[0] : ''; })();
  var APOSTROF = '\'’‘`´ʻʼ';
  var AP_KLASS = '[' + APOSTROF + ']';

  /* lug‘atdagi yozuv: o‘/g‘ — ʻ (U+02BB), tutuq — ʼ (U+02BC) */
  function lugatShakl(w) {
    return String(w).replace(new RegExp('([oOgG])' + AP_KLASS, 'g'), '$1ʻ').replace(/['’‘`´ʼ]/g, 'ʼ');
  }
  /* saytda ko‘rinadigan yozuv: o‘ g‘ va ’ */
  function korinishShakl(w) { return w.replace(/ʻ/g, '‘').replace(/ʼ/g, '’'); }

  function lugatTuz(dic, aff) {
    var soz = new Map(), q = new Map(), rep = [], maxQ = 0;
    var d = dic.split('\n');
    for (var i = 1; i < d.length; i++) {
      var l = d[i].split('\t')[0].trim(); if (!l) continue;
      var k = l.indexOf('/'), w = k < 0 ? l : l.slice(0, k), f = k < 0 ? '' : l.slice(k + 1).split(/\s/)[0];
      soz.set(w, (soz.get(w) || '') + f);
    }
    /* biz qo‘shgan tuzatishlar: lug‘at faylining o‘zi o‘zgartirilmaydi */
    soz.delete('kompyyuter');
    ['kompyuter', 'neyrotarmoq', 'Ohangaron', 'saqlagich'].forEach(function (w) { soz.set(w, 'ABVIJKLMQS'); });
    ['da', 'ku', 'chi', 'ni', 'ning', 'ga', 'dan'].forEach(function (w) { if (!soz.has(w)) soz.set(w, ''); });
    aff.split('\n').forEach(function (l) {
      var p = l.trim().split(/\s+/);
      if (p[0] === 'REP' && p.length >= 3) { rep.push([p[1].replace(/_/g, ' '), p[2].replace(/_/g, ' ')]); return; }
      if (p[0] !== 'SFX' || p.length < 5) return;
      var qosh = p[3].split('/'), add = qosh[0] === '0' ? '' : qosh[0], r = { f: p[1], s: p[2] === '0' ? '' : p[2], c: qosh[1] || '', sh: p[4] === '.' ? null : new RegExp('(?:' + p[4] + ')$') };
      if (!q.has(add)) q.set(add, []);
      q.get(add).push(r);
      if (add.length > maxQ) maxQ = add.length;
    });
    return { soz: soz, q: q, rep: rep, maxQ: maxQ, kesh: new Map() };
  }

  /* so‘z = o‘zak (+ qo‘shimcha (+ qo‘shimcha)) */
  function ildizdan(L, w) {
    if (L.soz.has(w)) return true;
    var k = L.kesh.get(w); if (k !== undefined) return k;
    var ok = false;
    for (var n = 0; !ok && n <= Math.min(L.maxQ, w.length - 1); n++) {
      var add = n ? w.slice(-n) : '', qoidalar = L.q.get(add); if (!qoidalar) continue;
      var bosh = n ? w.slice(0, -n) : w;
      for (var i = 0; !ok && i < qoidalar.length; i++) {
        var r = qoidalar[i], o = bosh + r.s; if (!o || o === w || (r.sh && !r.sh.test(o))) continue;
        var f = L.soz.get(o); if (f !== undefined && f.indexOf(r.f) >= 0) { ok = true; break; }
        /* ikkinchi qo‘shimcha */
        for (var m = 0; !ok && m <= Math.min(L.maxQ, o.length - 1); m++) {
          var add1 = m ? o.slice(-m) : '', q1 = L.q.get(add1); if (!q1) continue;
          var bosh1 = m ? o.slice(0, -m) : o;
          for (var j = 0; j < q1.length; j++) {
            var r1 = q1[j]; if (r1.c.indexOf(r.f) < 0) continue;
            var o0 = bosh1 + r1.s; if (!o0 || (r1.sh && !r1.sh.test(o0))) continue;
            var f0 = L.soz.get(o0); if (f0 !== undefined && f0.indexOf(r1.f) >= 0) { ok = true; break; }
          }
        }
      }
    }
    if (L.kesh.size < 20000) L.kesh.set(w, ok);
    return ok;
  }

  function bosh1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* buyruq mayli (-ng, -ing, -ingiz): lug‘atda yo‘q, o‘zagi fe’l bo‘lsa qabul qilinadi */
  function buyruq(L, w) {
    var m = /^(.{2,}?)(ing|ng)(?:iz)?(?:lar)?$/.exec(w);
    if (!m) return false;
    var o = m[1];
    if (m[2] === 'ng' && !/[aio]$/.test(o)) return false;
    return ildizdan(L, o + 'moq') || ildizdan(L, o + 'di');
  }
  function togri(L, w) {
    if (ildizdan(L, w)) return true;
    var kichik = w.toLowerCase();
    if (buyruq(L, kichik)) return true;
    if (w !== kichik) {
      if ((w === w.toUpperCase() || w.slice(1) === kichik.slice(1)) && ildizdan(L, kichik)) return true;
      if (w === w.toUpperCase() && ildizdan(L, bosh1(kichik))) return true;
    }
    if (w.indexOf('-') > 0) return w.split('-').every(function (x) { return !x || /^\d+$/.test(x) || togri(L, x); });
    return false;
  }

  /* kundalik so‘zlar: boshqa to‘g‘ri so‘z shulardan bittasining harflari almashgani bo‘lsa, «balki …?» deb so‘raladi */
  var ODDIY = ('salom assalomu alaykum rahmat xayr yaxshi yomon kerak bilan uchun qanday qalaysiz qalaysan bugun ertaga kecha hozir keyin oldin maktab kitob daftar ustoz o‘qituvchi o‘quvchi talaba dars vazifa kompyuter telefon internet dastur mavzu maqola uyga oila ona bola do‘st olam olma odam inson vaqt hafta yil shahar qishloq yangi eski katta kichik ko‘p bor yo‘q mumkin lekin ammo chunki agar shuning shunday bunday qilib bo‘lib bo‘ladi qiladi muhim natija maqsad xulosa kirish suv osh choy gul qalam qiz o‘g‘il aka uka opa singil buvi bobo baxt tinchlik ilm bilim tajriba sinf imtihon baho javob savol misol rasm jadval hisob sanoq tarmoq parol papka ekran tugma sahifa sayt xabar iltimos marhamat albatta hamma ikki besh olti yetti sakkiz ariza hujjat ishchi ishlar kishi yozuv nomi soni tomon orqa olov qalin nima qachon qayer menga senga unga bizga sizga aytdi oldim berdi keldi ketdi bordi yozdi o‘qidi').split(' ');
  /* shunday yozilsa, ko‘pincha boshqa so‘z nazarda tutiladi (o‘zi ham so‘z bo‘lishi mumkin) */
  var SHUBHA = { salam: 'salom', solom: 'salom', slom: 'salom', alekum: 'alaykum', aleykum: 'alaykum', raxmat: 'rahmat', rahmad: 'rahmat', yahshi: 'yaxshi', blan: 'bilan', uchn: 'uchun', krak: 'kerak', kere: 'kerak', xop: 'xo‘p', nma: 'nima', qanaqa: 'qanday', manga: 'menga', sanga: 'senga', bulsa: 'bo‘lsa', buldi: 'bo‘ldi', bumi: 'bo‘ldimi', buladi: 'bo‘ladi', bulib: 'bo‘lib', wunda: 'shunda', wuni: 'shuni', wu: 'shu', quw: 'qo‘sh', qalaysis: 'qalaysiz', ukituvchi: 'o‘qituvchi', sanat: 'san’at', boladi: 'bo‘ladi' };
  /* telefonda belgisi tushib qoladigan o‘zaklar: qo‘shimcha bilan ham tuziladi */
  var OZAK = [['oquvchi', 'o‘quvchi'], ['oqituvchi', 'o‘qituvchi'], ['manaviy', 'ma’naviy'], ['masul', 'mas’ul'], ['talim', 'ta’lim'], ['malumot', 'ma’lumot'], ['etibor', 'e’tibor'], ['bomad', 'bo‘lmad'], ['bomay', 'bo‘lmay'], ['koremiz', 'ko‘ramiz']];
  function ozakdan(L, w) {
    var k = w.toLowerCase();
    for (var i = 0; i < OZAK.length; i++) if (k.indexOf(OZAK[i][0]) === 0) { var y = lugatShakl(OZAK[i][1] + k.slice(OZAK[i][0].length)); if (togri(L, y)) return y; }
    return null;
  }
  var ODDIY_SHAKL = null;
  function oddiyToplam() { if (!ODDIY_SHAKL) { ODDIY_SHAKL = {}; ODDIY.forEach(function (w) { ODDIY_SHAKL[lugatShakl(w)] = 1; }); } return ODDIY_SHAKL; }
  /* a va b: bir xil uzunlik, aynan ikkita harf o‘rni almashgan */
  function almashgan(a, b) {
    if (a.length !== b.length) return false;
    var f = [];
    for (var i = 0; i < a.length; i++) if (a.charAt(i) !== b.charAt(i)) { f.push(i); if (f.length > 2) return false; }
    return f.length === 2 && a.charAt(f[0]) === b.charAt(f[1]) && a.charAt(f[1]) === b.charAt(f[0]);
  }
  function balki(L, w) {
    var k = w.toLowerCase(), t = oddiyToplam(), r = [];
    if (SHUBHA[k]) r.push(lugatShakl(SHUBHA[k]));
    if (!t[k] && k.length >= 4) Object.keys(t).forEach(function (x) { if (r.indexOf(x) < 0 && almashgan(k, x)) r.push(x); });
    return r.filter(function (x) { return togri(L, x); }).slice(0, 3);
  }

  /* ko‘p uchraydigan xatolar: faqat to‘g‘ri shakli lug‘atda bo‘lsa ishlatiladi */
  var XATO_SOZ = { kerek: 'kerak', xozir: 'hozir', xam: 'ham', xar: 'har', uchin: 'uchun', bilin: 'bilan', yani: 'ya’ni', masalan: 'masalan' };
  /* bir-biri bilan adashtiriladigan yozuvlar (eng xavfsizlari) */
  var JUFT = [['w', 'sh'], ['k', 'q'], ['q', 'k'], ['s', 'sh'], ['o', 'oʻ'], ['oʻ', 'o'], ['g', 'gʻ'], ['gʻ', 'g'], ['x', 'h'], ['h', 'x'], ['u', 'oʻ'], ['ʼ', '']];

  function almashuvlar(w) {
    var r = [];
    JUFT.forEach(function (j) {
      var i = w.indexOf(j[0]);
      while (i >= 0) {
        var keyin = w.charAt(i + j[0].length);
        if (!((j[0] === 'o' || j[0] === 'g') && keyin === 'ʻ')) r.push(w.slice(0, i) + j[1] + w.slice(i + j[0].length));
        i = w.indexOf(j[0], i + 1);
      }
    });
    return r;
  }

  var HARF = ['a', 'b', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'x', 'y', 'z', 'oʻ', 'gʻ', 'sh', 'ch', 'ʼ'];

  /* {aniq: bitta ishonchli variant yoki null, l: takliflar} */
  function takliflar(L, w) {
    var k = w.toLowerCase(), l = [], bor = {};
    function qosh(x) {
      if (!x) return false;
      if (x !== k && togri(L, x)) { if (!bor[x]) { bor[x] = 1; l.push(x); } return true; }
      /* atoqli ot: kichik harfda yozilgan «toshkent» → «Toshkent» */
      var y = bosh1(x); if (!togri(L, x) && ildizdan(L, y)) { if (!bor[y]) { bor[y] = 1; l.push(y); } return true; }
      return false;
    }
    qosh(k);
    if (XATO_SOZ[k]) qosh(lugatShakl(XATO_SOZ[k]));
    if (SHUBHA[k] && qosh(lugatShakl(SHUBHA[k]))) return { aniq: l[0], l: l };
    /* cho‘zib yozilgan harflar: «salooom» → «salom» */
    if (/(.)\1\1/.test(k)) { qosh(k.replace(/(.)\1{2,}/g, '$1')); qosh(k.replace(/(.)\1{2,}/g, '$1$1')); if (l.length) return { aniq: l[0], l: l }; }
    var birinchi = almashuvlar(k);
    birinchi.forEach(qosh);
    var aniq = l.length === 1 && !(/w/.test(k) && /[uo]/.test(k)) ? l[0] : null;
    if (!l.length && k.length <= 18) {
      var ko = {};
      birinchi.forEach(function (x) { almashuvlar(x).forEach(function (y) { ko[y] = 1; }); });
      Object.keys(ko).forEach(qosh);
      aniq = l.length === 1 ? l[0] : null;
    }
    if (l.length < 4 && k.length <= 18) {
      var i, h, MAX = 8;
      /* avval eng ko‘p uchraydigan xatolar: o‘rni almashgan, tushib qolgan, ortiqcha harf; keyin boshqa harf */
      for (i = 0; i + 1 < k.length && l.length < MAX; i++) qosh(k.slice(0, i) + k.charAt(i + 1) + k.charAt(i) + k.slice(i + 2));
      for (i = 0; i <= k.length && l.length < MAX; i++) if (k.charAt(i) !== 'ʻ') for (h = 0; h < HARF.length && l.length < MAX; h++) qosh(k.slice(0, i) + HARF[h] + k.slice(i));
      for (i = 0; i < k.length && l.length < MAX; i++) if (k.charAt(i) !== 'ʻ') qosh(k.slice(0, i) + k.slice(i + (k.charAt(i + 1) === 'ʻ' ? 2 : 1)));
      L.rep.forEach(function (p) { var j = k.indexOf(p[0]); while (j >= 0 && l.length < MAX) { qosh(k.slice(0, j) + p[1] + k.slice(j + p[0].length)); j = k.indexOf(p[0], j + 1); } });
      for (i = 0; i < k.length && l.length < MAX; i++) for (h = 0; h < HARF.length && l.length < MAX; h++) if (k.charAt(i) !== 'ʻ' && k.charAt(i + 1) !== 'ʻ') qosh(k.slice(0, i) + HARF[h] + k.slice(i + 1));
    }
    /* kundalik so‘zlar ro‘yxatda birinchi turadi; keng rejimda bittasi shunday bo‘lsa, u olinadi */
    var od = oddiyToplam();
    /* kundalik so‘z yoki shundan yasalgan («talabalar») */
    function tanish(x) { var y = x.toLowerCase(); return !!od[y] || Object.keys(od).some(function (o) { return o.length >= 5 && y.indexOf(o) === 0; }); }
    var bahosi = {}; l.forEach(function (x) { bahosi[x] = od[x.toLowerCase()] ? 2 : tanish(x) ? 1 : 0; });
    l.sort(function (a, b) { return bahosi[b] - bahosi[a]; });
    var oddiylar = l.filter(function (x) { return bahosi[x]; });
    /* o‘zi tuzatiladigani: harf tushgan, ortgan yoki o‘rni almashgan (boshqa harfga almashtirish — faqat so‘raladi) */
    function xavfsiz(x) {
      var y = x.toLowerCase();
      if (y.length > k.length || almashgan(y, k)) return true;
      if (y.length < k.length) for (var i = 1; i < k.length; i++) if (k.charAt(i) === k.charAt(i - 1) && k.slice(0, i) + k.slice(i + 1) === y) return true;
      return y.length < k.length && !!od[y];
    }
    var keng = aniq || (oddiylar.length === 1 && k.length >= 3 && xavfsiz(oddiylar[0]) ? oddiylar[0] : null);
    if (!keng && k.length >= 5) { var x = l.filter(xavfsiz); if (x.length === 1) keng = x[0]; }
    return { aniq: aniq, l: l.slice(0, 4), keng: keng };
  }

  function registr(namuna, w) {
    if (namuna.length > 1 && namuna === namuna.toUpperCase()) return w.toUpperCase();
    if (namuna.charAt(0) !== namuna.charAt(0).toLowerCase()) return bosh1(w);
    return w;
  }

  /* ================= Matnni bo‘laklash ================= */
  /* tekshirilmaydigan joylar: havola, pochta, sayt nomi, DOI, [..] bo‘sh joy, `kod` */
  var NIQOB = /(?:https?:\/\/|www\.)[^\s)\]]+|[\w.+-]+@[\w-]+\.[\w.-]+|\b(?:[\w-]+\.)+(?:uz|com|org|net|ru|io|edu|gov|me|info)\b(?:\/[^\s)\]]*)?|\b10\.\d{4,9}\/[^\s"<>]+|@[A-Za-z_]\w*|\[[^\[\]\n]{0,80}\]|`[^`\n]*`/g;
  function niqobla(s) { return s.replace(NIQOB, function (m) { return new Array(m.length + 1).join('\u0001'); }); }
  var SOZ = new RegExp('[A-Za-zÀ-ÖØ-öø-ɏЀ-ӿ0-9]+(?:(?:' + AP_KLASS + '|-)[A-Za-zÀ-ÖØ-öø-ɏЀ-ӿ0-9]*)*', 'g');
  function sozlar(s) {
    var r = [], m; SOZ.lastIndex = 0;
    while ((m = SOZ.exec(s))) {
      var w = m[0], a = m.index;
      /* oxiridagi qo‘shtirnoq so‘zga tegishli emas (o‘/g‘ dan tashqari) */
      while (w.length > 1 && APOSTROF.indexOf(w.charAt(w.length - 1)) >= 0 && (!/[oOgG]/.test(w.charAt(w.length - 2)) || (a > 0 && APOSTROF.indexOf(s.charAt(a - 1)) >= 0))) w = w.slice(0, -1);
      w = w.replace(/-+$/, '');
      if (w) r.push({ a: a, b: a + w.length, w: w });
    }
    return r;
  }
  var QISQA = /(?:^|[\s(])(?:h\.k|sh\.k|va h|va b|va boshq|t\.y|b|bet|y|yy|asr|m|km|sm|kg|g|mln|mlrd|prof|dots|dos|akad|qar|vol|no|pp|p|c|t|x|st|str|см|стр|гг|г|т\.е|др|т\.д)\.$/i;
  function gapBoshi(s, a) {
    var i = a - 1;
    while (i >= 0 && /[ \t«“"(\[{]/.test(s.charAt(i))) i--;
    if (i < 0) return 'matn';
    if (s.charAt(i) === '\u0001') return '';
    if (s.charAt(i) === '\n') {
      var j = s.indexOf('\n', a), qator = s.slice(a, j < 0 ? s.length : j);
      return qator.trim().split(/\s+/).length >= 4 ? 'qator' : '';
    }
    if ('.!?…'.indexOf(s.charAt(i)) < 0) return '';
    if (s.charAt(i) === '…' && /[ \t]/.test(s.charAt(i - 1))) return '';
    var oldi = s.slice(Math.max(0, i - 12), i + 1);
    if (QISQA.test(oldi) || /(?:^|[\s(])[a-zа-я]\.$/.test(oldi)) return '';
    return 'gap';
  }

  var KOMAK = { va: 1, bu: 1, shu: 1, uchun: 1, bilan: 1, ham: 1, esa: 1, lekin: 1, yoki: 1, deb: 1, uchun: 1, orqali: 1, haqida: 1, the: 1, of: 1, and: 1, in: 1, и: 1, в: 1, на: 1 };

  /* chet so‘zlar va fayl turlari imlo bo‘yicha tekshirilmaydi */
  var CHET = /(^(web|wifi|word|wordpad|windows|www|wi|new|show|window)|^(docx?|pdf|jpe?g|png|xlsx?|pptx?|txt|exe|zip|html?|css|js|py|times|new|roman|arial|excel|google|telegram|youtube|chrome|gemini|chatgpt|internet|email|online|offline|site|filetype|file|download|upload|login|menu|ok)$)/i;

  /* inglizcha xatboshi (masalan, Abstract) o‘zbekcha qoidalar bilan tekshirilmaydi */
  function inglizcha(q) {
    var w = q.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [], n = 0;
    w.forEach(function (x) { if (/^(the|of|and|to|is|are|in|on|this|that|with|for|was|were|be|by|an|it|as|or|from|you|your)$/i.test(x)) n++; });
    return n >= 2 && n >= w.length * 0.12;
  }
  function inglizJoylar(s) {
    var r = [], i = 0;
    s.split('\n').forEach(function (q) { if (inglizcha(q)) r.push([i, i + q.length]); i += q.length + 1; });
    return function (a) { return r.some(function (x) { return a >= x[0] && a < x[1]; }); };
  }

  /* ================= Tekshirish =================
     Natija: [{a, b, eski, yangi: [..], tur, aniq}] — bir-birining ustiga tushmaydi */
  function tekshir(matn, opts) {
    opts = opts || {};
    var til = opts.til || 'uz', L = opts.lugat !== undefined ? opts.lugat : LUGAT;
    var s = niqobla(matn), r = [];
    function xato(a, b, yangi, tur, aniq) { r.push({ a: a, b: b, eski: matn.slice(a, b), yangi: yangi, tur: tur, aniq: aniq }); }
    var m, re;
    /* bo‘shliqlar */
    re = /[ \t]{2,}/g;
    while ((m = re.exec(s))) { var oxiri = m.index + m[0].length; if (oxiri < s.length && s.charAt(oxiri) !== '\n') { if (!m.index || s.charAt(m.index - 1) === '\n') xato(m.index, oxiri, [''], 'boshliq', true); else xato(m.index, oxiri, [' '], 'boshliq', true); } }
    re = /([^\s\u0001(])([ \t]+)([,.;:!?…]+)(?![^\s)»”"])/g;
    while ((m = re.exec(s))) if (!(m[3].charAt(0) === '…' && /^[ \t]/.test(s.slice(m.index + m[0].length)))) xato(m.index + 1, m.index + 1 + m[2].length, [''], 'tinish', true);
    /* « .keyingi» → «. keyingi» */
    re = /([^\s\u0001(])([ \t]+)([.,])(?!(?:docx?|pdf|txt|html?|jpe?g|png|exe|pptx?|xlsx?|net|com|js|py)\b)(?=[a-zа-я‘ʻ’]{3})/g;
    while ((m = re.exec(s))) xato(m.index + 1, m.index + 2 + m[2].length, [m[3] + ' '], 'tinish', true);
    re = /(\()([ \t]+)(?=\S)/g;
    while ((m = re.exec(s))) xato(m.index + 1, m.index + 1 + m[2].length, [''], 'tinish', true);
    re = /(\S)([ \t]+)\)/g;
    while ((m = re.exec(s))) xato(m.index + 1, m.index + 1 + m[2].length, [''], 'tinish', true);
    re = /([A-Za-zÀ-ɏЀ-ӿʻʼ‘’]{2}[,;!?])(?=[A-Za-zЀ-ӿ])/g;
    while ((m = re.exec(s))) xato(m.index + m[0].length, m.index + m[0].length, [' '], 'tinish', true);
    re = /([a-zа-я‘ʻ’]{3}[.:])(?=[A-ZА-ЯŞÇÖĞ][a-zа-я‘ʻ’]{2})/g;
    while ((m = re.exec(s))) xato(m.index + m[0].length, m.index + m[0].length, [' '], 'tinish', true);
    re = /([^.]),,(?!,)|([^.\d])\.\.(?![.\d])/g;
    while ((m = re.exec(s))) { var p = m.index + 1; xato(p, p + 2, [m[1] ? ',' : '.'], 'tinish', true); }

    /* chiziqcha bilan yoziladigan juft so‘zlar */
    if (til === 'uz') {
      re = /(^|[^A-Za-z‘’ʻʼ'`-])((?:ota ona|aka uka|opa singil)[a-z‘’ʻʼ']*|bir biri(?:ni|ga|dan|ning)?|bir birlari(?:ni|ga)?|asta sekin|tez tez|oz moz|ora sira|uch to‘rt|besh olti)(?![A-Za-z‘’ʻʼ'`-])/gi;
      while ((m = re.exec(s))) { var j0 = m.index + m[1].length + m[2].indexOf(' '); xato(j0, j0 + 1, ['-'], 'tinish', true); }
    }
    if (til === 'uz') {
      /* vergul: lekin, ammo, biroq, chunki, ya’ni oldidan */
      re = /([A-Za-z‘’ʻʼ)”"])([ \t]+)(?=(?:lekin|ammo|biroq|chunki|ya[’'ʼ‘]ni)(?![A-Za-z‘’ʻʼ'`]))/gi;
      while ((m = re.exec(s))) xato(m.index + 1, m.index + 1, [','], 'tinish', true);
      /* «…, ikkinchidan, …» */
      re = /([A-Za-z‘’ʻʼ)”"])([ \t]+)(?=(?:ikkinchidan|uchinchidan|to‘rtinchidan)(?![A-Za-z‘’ʻʼ'`]))/gi;
      while ((m = re.exec(s))) xato(m.index + 1, m.index + 1, [','], 'tinish', true);
      re = /([A-Za-z‘’ʻʼ)”"][ \t]+)(ikkinchidan|uchinchidan|to‘rtinchidan)(?=[ \t]+[A-Za-z‘’ʻʼ])/gi;
      while ((m = re.exec(s))) xato(m.index + m[0].length, m.index + m[0].length, [','], 'tinish', true);
      /* «nafaqat …, balki», «… emas, balki» */
      re = /((?:nafaqat|emas)[^.!?\n]*?[A-Za-z‘’ʻʼ])([ \t]+)(?=balki(?![A-Za-z‘’ʻʼ]))/gi;
      while ((m = re.exec(s))) xato(m.index + m[1].length, m.index + m[1].length, [','], 'tinish', true);
      /* gap boshidagi kirish so‘zlar va salomlashishdan keyin */
      re = /(^|[.!?…][ \t]+|\n)(birinchidan|ikkinchidan|uchinchidan|demak|xullas|masalan|shunday qilib|aksincha|xususan|darhaqiqat|afsuski|fikrimcha|menimcha|assalomu alaykum|salom)(?=[ \t]+[A-Za-z‘’ʻʼ])/gi;
      while ((m = re.exec(s))) xato(m.index + m[1].length + m[2].length, m.index + m[1].length + m[2].length, [','], 'tinish', true);
      /* yil va sana: «2027 yil» → «2027-yil», «1 yanvar» → «1-yanvar» */
      re = /(^|[^\d.,])((?:1[89]|20)\d\d)([ \t]+)(?=yil)/gi;
      while ((m = re.exec(s))) xato(m.index + m[1].length + m[2].length, m.index + m[0].length, ['-'], 'tinish', true);
      re = /(^|[^\d.,])([0-3]?\d)([ \t]+)(?=(?:yanvar|fevral|mart|aprel|may|iyun|iyul|avgust|sentabr|oktabr|noyabr|dekabr)(?:da|dan|ga|gacha|gi|ning)?(?![A-Za-z‘’ʻʼ]))/gi;
      while ((m = re.exec(s))) xato(m.index + m[1].length + m[2].length, m.index + m[0].length, ['-'], 'tinish', true);
    }
    /* tire: « - » → « — » (ro‘yxat boshidagi chiziqcha qoladi); raqamlar orasida «–» */
    re = /([^\s\d—–\-])([ \t]+)-(?=[ \t]+\S)/g;
    while ((m = re.exec(s))) if (!/^[ \t]*[-–][ \t]?[a-zа-яıöüçşğ]{1,7}[,\/]/i.test(s.slice(s.lastIndexOf('\n', m.index) + 1))) xato(m.index + 1 + m[2].length, m.index + 2 + m[2].length, ['—'], 'tinish', true);
    re = /(\d)([ \t]+-[ \t]+)(?=\d)/g;
    while ((m = re.exec(s))) xato(m.index + 1, m.index + m[0].length, ['–'], 'tinish', true);
    /* qo‘shtirnoq: "…" va '…' → “…”; yopilmagani ko‘rsatiladi */
    var qj = 0;
    s.split('\n').forEach(function (q) {
      var l = [], i = q.indexOf('"');
      while (i >= 0) { l.push(qj + i); i = q.indexOf('"', i + 1); }
      for (var k = 0; k + 1 < l.length; k += 2) { xato(l[k], l[k] + 1, ['“'], 'tinish', true); xato(l[k + 1], l[k + 1] + 1, ['”'], 'tinish', true); }
      if (l.length % 2) xato(l[l.length - 1], l[l.length - 1] + 1, [], 'qoshtirnoq', false);
      var re1 = /(^|[\s(])'([^'\n]{1,80}?)'(?=[\s.,;:!?)]|$)/g, m1;
      while ((m1 = re1.exec(q))) { var a0 = qj + m1.index + m1[1].length; xato(a0, a0 + 1, ['“'], 'tinish', true); xato(a0 + m1[2].length + 1, a0 + m1[2].length + 2, ['”'], 'tinish', true); }
      qj += q.length + 1;
    });
    re = /([“«])([ \t]+)(?=\S)/g;
    while ((m = re.exec(s))) xato(m.index + 1, m.index + 1 + m[2].length, [''], 'tinish', true);
    re = /(\S)([ \t]+)(?=[”»])/g;
    while ((m = re.exec(s))) xato(m.index + 1, m.index + 1 + m[2].length, [''], 'tinish', true);
    var GAP_OXIRI = /(?:di|man|miz|siz|san|dim|dik|gan|kan|dir|yapti|moqda|sin|ing|ylik|amiz|kerak|emas|edi|lozim|mumkin|zarur|yo[‘’ʻʼ']q|bor|shart)[”»)]*$/i;
    /* so‘roq gap: «… bormi» → «… bormi?» */
    var SOROQ = /(?:dimi|adimi|ydimi|bormi|yo[‘'ʻʼ’]qmi|sanmi|sizmi|manmi|gizmi|ptimi|bo[‘'ʻʼ’]ldimi)$/i;
    re = new RegExp('(?:dimi|bormi|yo[‘\'ʻʼ’]qmi|sanmi|sizmi|manmi|gizmi|ptimi)\\.(?![.\\w])', 'gi');
    while ((m = re.exec(s))) xato(m.index + m[0].length - 1, m.index + m[0].length, ['?'], 'tinish', true);
    /* keng rejim: xatboshi oxirida tinish belgisi yo‘q */
    if (opts.keng && opts.nuqta !== false) {
      var joyi = 0;
      s.split('\n').forEach(function (q) {
        var t0 = q.replace(/[ \t]+$/, ''), n = t0.split(/\s+/).filter(Boolean).length;
        if (n >= 2 && SOROQ.test(t0)) xato(joyi + t0.length, joyi + t0.length, ['?'], 'tinish', true);
        else if (n >= 8 && /[a-zа-я‘ʻ’”»]$/.test(t0) && (n >= 14 || GAP_OXIRI.test(t0) || /[a-z‘ʻ’]{2}[.!?,]\s*[A-Za-z]|\s[-–—]\s*bu\s/.test(t0))) xato(joyi + t0.length, joyi + t0.length, ['.'], 'tinish', true);
        joyi += q.length + 1;
      });
    }

    /* so‘zlar */
    var sz = sozlar(s), otkaz = {}, ingliz = inglizJoylar(s);
    for (var i = 1; i < sz.length; i++) {
      var x = sz[i - 1], y = sz[i], orasi = s.slice(x.b, y.a);
      var kx = lugatShakl(x.w).toLowerCase(), ky = lugatShakl(y.w).toLowerCase();
      if (!otkaz[i - 1] && /^[ \t]+$/.test(orasi) && kx === ky && kx.length > 1 && !/\d/.test(kx)) {
        var aniq = !!KOMAK[kx];
        xato(x.b, y.b, aniq ? [''] : ['', '-' + matn.slice(y.a, y.b)], 'takror', aniq);
        otkaz[i] = 1;
      }
    }
    sz.forEach(function (t, i) {
      if (otkaz[i]) return;
      var asl = matn.slice(t.a, t.b), w = asl, tur = [], aniq = true;
      if (/\d/.test(w)) return;
      var kirill = /[Ѐ-ӿ]/.test(w);
      /* 1) o‘, g‘ va tutuq belgisi */
      var uzbek = til === 'uz' && !kirill && !ingliz(t.a);
      if (uzbek) {
        var z = w.replace(/([oOgG])['’`´]/g, '$1‘').replace(/([A-Za-z])['`´‘](?=[A-Za-z])/g, function (q, h) { return /[oOgG]/.test(h) ? q : h + '’'; });
        if (z !== w) { w = z; tur.push('apostrof'); }
      }
      /* 2) bosh harf */
      var joy = gapBoshi(s, t.a), katta = false;
      if (opts.katta !== false && !(opts.boshKatta === false && (joy === 'matn' || joy === 'qator')) && joy && !CHET.test(w) && w.charAt(0) !== w.charAt(0).toUpperCase() && w.slice(1) === w.slice(1).toLowerCase() && !/^\d/.test(w)) { w = bosh1(w); katta = true; tur.push('katta'); }
      /* 3) imlo */
      var yangilar = null;
      if (L && opts.imlo !== false && uzbek && asl.length > 1 && !(asl === asl.toUpperCase() && asl.length <= 5) && !/[À-ɏ]/.test(asl) && !CHET.test(asl) && !(/w/i.test(asl) && !takliflar(L, lugatShakl(w)).l.length)) {
        var lw = lugatShakl(w), oz = ozakdan(L, lw);
        if (oz && oz !== lw.toLowerCase()) { yangilar = [korinishShakl(registr(w, oz))]; tur.push('imlo'); }
        else if (!togri(L, lw)) {
          var tk = takliflar(L, lw);
          var ism = !joy && asl.charAt(0) !== asl.charAt(0).toLowerCase();
          var bosh_ = asl.charAt(0) !== asl.charAt(0).toLowerCase();
          if (opts.keng && !tk.aniq && tk.keng && !ism && !bosh_) tk.aniq = tk.keng;
          if (tk.aniq && !ism && lw.length > 2 && !(bosh_ && lw.indexOf('ʼ') >= 0)) { yangilar = [korinishShakl(registr(w, tk.aniq))]; tur.push('imlo'); }
          else if (!ism || tk.aniq) {
            yangilar = tk.l.map(function (v) { return korinishShakl(registr(w, v)); }); tur.push('lugat'); aniq = false;
            if (w !== asl) yangilar.push(w);
          }
        }
      }
      if (yangilar === null && L && opts.imlo !== false && uzbek && !CHET.test(asl) && (joy || asl.charAt(0) === asl.charAt(0).toLowerCase())) {
        var bk = balki(L, lugatShakl(w));
        if (bk.length) {
          yangilar = bk.map(function (v) { return korinishShakl(registr(w, v)); }); tur.push('balki'); aniq = false;
          if (w !== asl) yangilar.push(w);
        }
      }
      if (yangilar === null) { if (w === asl) return; yangilar = [w]; }
      xato(t.a, t.b, yangilar, tur[tur.length - 1] || 'imlo', aniq);
    });

    r.sort(function (a, b) { return a.a - b.a || (a.b - a.a) - (b.b - b.a); });
    var toza = [], oxir = -1;
    r.forEach(function (e) { if (e.a < oxir) return; toza.push(e); oxir = e.b; });
    return toza;
  }

  /* tanlangan tuzatishlarni qo‘llash: [{a, b, y}] */
  function qolla(matn, l) {
    l.slice().sort(function (a, b) { return b.a - a.a || b.b - a.b; }).forEach(function (e) { matn = matn.slice(0, e.a) + e.y + matn.slice(e.b); });
    return matn;
  }
  function hammasi(matn, opts) {
    var l = tekshir(matn, opts).filter(function (e) { return e.aniq && e.yangi.length; });
    return { matn: qolla(matn, l.map(function (e) { return { a: e.a, b: e.b, y: e.yangi[0] }; })), soni: l.length };
  }

  /* ================= Yangi alifbo ================= */
  var XORIJIY = /^(english|microsoft|windows|word|wordpad|powerpoint|photoshop|google|chrome|shift|show|share|flash|bash|shell|chat|chatgpt|search|switch|touch|tech|school|sheet|sheets|short|shorts|shop|ship|channel|chip|change|chart|check|child|children|machine|research|teacher|fish|publish|finish|which|such|each|much|push|cache|launch|patch|match|french|architecture|technology|chemistry|character|english|sharp|scratch|graphics|photo|phone|graph|the)$/i;
  function xorijiy(w) { return /w/i.test(w) || XORIJIY.test(w) || /(tch|sch|ck|ee|oo|th)/i.test(w); }
  /* yangi = [{a, b, eski, y, shubha}] */
  function alifbo(matn, opts) {
    opts = opts || {};
    var L = opts.lugat !== undefined ? opts.lugat : LUGAT;
    var s = niqobla(matn), r = [], ingliz = inglizJoylar(s);
    sozlar(s).forEach(function (t) {
      if (ingliz(t.a)) return;
      var w = matn.slice(t.a, t.b);
      if (/[Ѐ-ӿ]/.test(w)) return;
      var y = w.replace(new RegExp('([oO])' + AP_KLASS, 'g'), function (q, h) { return h === 'O' ? 'Ö' : 'ö'; })
        .replace(new RegExp('([gG])' + AP_KLASS, 'g'), function (q, h) { return h === 'G' ? 'Ğ' : 'ğ'; })
        .replace(/[sS][hH]/g, function (q) { return q.charAt(0) === 'S' ? 'Ş' : 'ş'; })
        .replace(/[cC][hH]/g, function (q) { return q.charAt(0) === 'C' ? 'Ç' : 'ç'; })
        .replace(/['`´‘]/g, '’');
      if (y === w) return;
      if (xorijiy(w)) return;
      var shubha = false;
      if (L && /[sScC][hH]/.test(w)) shubha = !togri(L, lugatShakl(w));
      r.push({ a: t.a, b: t.b, eski: w, y: y, shubha: shubha });
    });
    return r;
  }
  function alifboMatn(matn, opts) { return qolla(matn, alifbo(matn, opts)); }

  /* ================= Lug‘atni yuklash ================= */
  function yukla() {
    if (LUGAT) return Promise.resolve(LUGAT);
    if (yuklanyapti) return yuklanyapti;
    function ol(f) { return fetch('kutubxona/imlo/' + f + v).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }); }
    yuklanyapti = Promise.all([ol('uz-dic.txt'), ol('uz-aff.txt')]).then(function (a) { LUGAT = lugatTuz(a[0], a[1]); return LUGAT; });
    yuklanyapti.catch(function () { yuklanyapti = null; });
    return yuklanyapti;
  }

  /* ================= Hujjat bo‘laklari (Word) ================= */
  /* qismlar: [{t, qulf}] — qulf: tab va qator uzilishi (o‘zgartirilmaydi). Qaytadi: qo‘llangan tuzatishlar soni */
  function bolakQolla(qismlar, l) {
    var n = 0;
    l.slice().sort(function (a, b) { return b.a - a.a || b.b - a.b; }).forEach(function (e) {
      var bosh = 0, tegdi = [];
      for (var i = 0; i < qismlar.length; i++) {
        var q = qismlar[i], oxir = bosh + q.t.length;
        if (e.a === e.b ? (e.a > bosh && e.a <= oxir) || (e.a === 0 && bosh === 0 && q.t.length) : (bosh < e.b && oxir > e.a)) { tegdi.push({ q: q, s: bosh }); if (e.a === e.b) break; }
        bosh = oxir;
      }
      if (!tegdi.length || tegdi.some(function (x) { return x.q.qulf; })) return;
      tegdi.forEach(function (x, i) {
        var q = x.q, a = Math.max(0, e.a - x.s), b = Math.min(q.t.length, e.b - x.s);
        q.t = q.t.slice(0, a) + (i === 0 ? e.y : '') + q.t.slice(b); q.ozgardi = true;
      });
      n++;
    });
    return n;
  }

  /* ================= Ko‘rinish ================= */
  if (window.TIL) TIL.qosh({
    'Xatolarni tuzatish': ['Исправить ошибки', 'Fix mistakes'],
    'Yangi alifboga o‘girish': ['Перевести в новый алфавит', 'Convert to the new alphabet'],
    'Lug‘at yuklanmoqda… (birinchi marta biroz vaqt oladi)': ['Загружается словарь… (в первый раз чуть дольше)', 'Loading the dictionary… (the first time takes a moment)'],
    'Imlo lug‘ati yuklanmadi: faqat bo‘shliq, tinish va bosh harflar tekshirildi.': ['Словарь не загрузился: проверены только пробелы, знаки и заглавные буквы.', 'The dictionary did not load: only spaces, punctuation and capitals were checked.'],
    'Xato topilmadi. O‘zingiz ham bir o‘qib chiqing.': ['Ошибок не найдено. Всё же перечитайте сами.', 'No mistakes found. Read it once yourself too.'],
    '{0} ta tuzatish: {1} tasi aniq, {2} tasini o‘zingiz tanlang.': ['Исправлений: {0}. Очевидных: {1}, выберите сами: {2}.', '{0} fixes: {1} clear, {2} for you to choose.'],
    'Belgilangan joyni bosing.': ['Нажмите на выделенное место.', 'Tap a highlighted spot.'],
    'Hammasini tuzat ({0})': ['Исправить все ({0})', 'Fix all ({0})'],
    'Bekor qilish': ['Отменить', 'Undo'],
    'Yopish': ['Закрыть', 'Close'],
    'Qoldirish': ['Оставить', 'Keep'],
    'Bittasini qoldirish': ['Оставить одно', 'Keep one'],
    'Matnda ko‘rsatish': ['Показать в тексте', 'Show in the text'],
    'Lug‘atda topilmadi. To‘g‘ri yozilgan bo‘lsa, qoldiring.': ['Нет в словаре. Если написано верно, оставьте.', 'Not in the dictionary. If it is right, keep it.'],
    '{0} ta xato tuzatildi.': ['Исправлено ошибок: {0}.', 'Fixed mistakes: {0}.'],
    'Yana {0} tasini o‘zingiz tekshiring.': ['Ещё {0} проверьте сами.', 'Check {0} more yourself.'],
    'Yashil joylar tuzatildi: bosilsa, asl holiga qaytadi.': ['Зелёные места исправлены: нажмите, чтобы вернуть.', 'Green spots were fixed: tap one to undo it.'],
    'Sariq joylarni o‘zingiz tanlang.': ['Жёлтые выберите сами.', 'Choose the yellow ones yourself.'],
    'Hammasini qaytarish': ['Вернуть всё', 'Undo all'],
    'Asl holi: {0}': ['Было: {0}', 'Was: {0}'],
    'Qo‘shtirnoq yopilmagan': ['Кавычка не закрыта', 'Unclosed quotation mark'], 'Qo‘shtirnoqni kerakli joyda yoping.': ['Закройте кавычку в нужном месте.', 'Close the quotation mark where needed.'],
    'Takror so‘z': ['Повтор слова', 'Repeated word'], 'Balki boshqa so‘zdir?': ['Может, другое слово?', 'Did you mean another word?'], 'Bosh harf': ['Заглавная буква', 'Capital letter'], 'Bo‘shliq': ['Пробел', 'Space'], 'Tinish belgisi': ['Знак препинания', 'Punctuation'], 'O‘, g‘ va tutuq belgisi': ['Апостроф', 'Apostrophe'], 'Imlo': ['Орфография', 'Spelling'],
    'Lug‘atda yo‘q so‘z xato bo‘lmasligi ham mumkin. Imlo lug‘ati: uz-hunspell (A. Jalolov, B. Normo‘minov), GPL-3.0.': ['Слово вне словаря может быть и верным. Словарь: uz-hunspell (А. Жалолов, Б. Нормуминов), GPL-3.0.', 'A word missing from the dictionary may still be right. Dictionary: uz-hunspell (A. Jalolov, B. Normuminov), GPL-3.0.'],
    'Yangi alifbo (Ö, Ğ, Ş, Ç) 2027-yil 22-apreldan kuchga kiradi (O‘RQ-1184). O‘qituvchingiz qaysi yozuvni so‘rasa, shuni ishlating.': ['Новый алфавит (Ö, Ğ, Ş, Ç) вступает в силу 22 апреля 2027 года (ЗРУ-1184). Пишите так, как просит преподаватель.', 'The new alphabet (Ö, Ğ, Ş, Ç) takes effect on 22 April 2027 (Law ZRU-1184). Use whichever your teacher asks for.'],
    '{0} ta so‘z o‘giriladi. Bosib, eskicha qoldirish mumkin.': ['Изменится слов: {0}. Нажмите на слово, чтобы оставить как было.', '{0} words will change. Tap a word to keep the old spelling.'],
    'O‘giriladigan so‘z yo‘q.': ['Нечего переводить.', 'Nothing to convert.'],
    'Nom yoki chet so‘z bo‘lishi mumkin, tekshiring:': ['Возможно, имя или иностранное слово, проверьте:', 'Could be a name or a foreign word, check:'],
    'Matnga qo‘llash ({0})': ['Применить ({0})', 'Apply ({0})'],
    'O‘girildi ✓': ['Переведено ✓', 'Converted ✓'],
    'Xatolarni tuzatish va yangi alifbo': ['Исправление ошибок и новый алфавит', 'Fix mistakes and new alphabet'],
    'Matningizni qo‘ying yoki yozing. Tekshiruv telefoningizning o‘zida bajariladi, matn hech qayerga yuborilmaydi.': ['Вставьте или напишите текст. Проверка идёт прямо на телефоне, текст никуда не отправляется.', 'Paste or type your text. It is checked on your own device and is not sent anywhere.'],
    'Matn': ['Текст', 'Text'],
    'Shu yerga matnni qo‘ying…': ['Вставьте текст сюда…', 'Paste your text here…'],
    'Nusxa olish': ['Копировать', 'Copy'],
    'Nusxa olindi ✓': ['Скопировано ✓', 'Copied ✓'],
    'Matnni tozalash': ['Очистить', 'Clear'],
    'Avval matn yozing yoki qo‘ying.': ['Сначала напишите или вставьте текст.', 'Type or paste some text first.'],
    'Bosh sahifa': ['Главная', 'Home'], 'Ilmiy ish bo‘limi': ['Научная работа', 'Research tools']
  });
  function t() { return window.T ? window.T.apply(null, arguments) : arguments[0]; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var TUR_NOM = { qoshtirnoq: 'Qo‘shtirnoq yopilmagan', balki: 'Balki boshqa so‘zdir?', takror: 'Takror so‘z', katta: 'Bosh harf', boshliq: 'Bo‘shliq', tinish: 'Tinish belgisi', apostrof: 'O‘, g‘ va tutuq belgisi', imlo: 'Imlo', lugat: 'Imlo' };
  function belgi(s) { return s.replace(/ /g, '␣').replace(/\n/g, '↵'); }
  function yangiKor(e, y) { return e.tur === 'takror' && !y ? '✕' : y === '' ? '✕' : belgi(y); }

  /* textarea ostiga ikkita tugma va panel. opts: {til, imlo, keyin: qaysi element ortidan qo‘yilsin} */
  function qurol(el, opts) {
    opts = opts || {};
    var til = typeof opts.til === 'function' ? opts.til : function () { return opts.til || 'uz'; };
    function sozlash() { return { til: til(), imlo: opts.imlo !== false, katta: opts.katta !== false, keng: true, nuqta: opts.katta !== false }; }
    var joy = document.createElement('div'); joy.className = 'xt';
    joy.innerHTML = '<div class="xt-tugmalar"><button type="button" class="xt-t">✓ ' + t('Xatolarni tuzatish') + '</button>' +
      (til() === 'uz' && opts.alifbo !== false ? '<button type="button" class="xt-a">Ş ' + t('Yangi alifboga o‘girish') + '</button>' : '') + '</div><div class="xt-panel" hidden></div>';
    var keyin = opts.keyin || el; keyin.parentNode.insertBefore(joy, keyin.nextSibling);
    var panel = joy.querySelector('.xt-panel'), rejim = '', tarix = [], otkaz = {}, qoldir = {}, tanlangan = -1, xatolar = [], biz = false, kut = null, lugatYoq = false;
    function qoy(v) { biz = true; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); biz = false; }
    el.addEventListener('input', function () {
      if (biz || !rejim) return;
      tarix = []; iz = []; tanlangan = -1; clearTimeout(kut); kut = setTimeout(chiz, 500);
    });
    function yop() { rejim = ''; panel.hidden = true; panel.innerHTML = ''; tarix = []; iz = []; }
    /* o‘zgarishlar izi: {a, b — hozirgi matndagi joy, eski} */
    var iz = [], korilgan = null;
    function ozQolla(l) {
      var matn = el.value, v = tarix.length ? tarix[tarix.length - 1] : null;
      if (v !== matn) tarix.push(matn);
      l.slice().sort(function (x, y) { return y.a - x.a; }).forEach(function (e) {
        var d = e.y.length - (e.b - e.a);
        iz = iz.filter(function (z) { return !(z.a < e.b && z.b > e.a); });
        iz.forEach(function (z) { if (z.a >= e.b) { z.a += d; z.b += d; } });
        iz.push({ a: e.a, b: e.a + e.y.length, eski: matn.slice(e.a, e.b) });
        matn = matn.slice(0, e.a) + e.y + matn.slice(e.b);
      });
      iz.sort(function (x, y) { return x.a - y.a || x.b - y.b; });
      qoy(matn);
    }
    function aniqlari() {
      return tekshir(el.value, sozlash()).filter(function (e) { return e.aniq && e.yangi.length && !otkaz[kalit(e)] && !otkaz['soz:' + e.eski]; }).map(function (e) { return { a: e.a, b: e.b, y: e.yangi[0] }; });
    }
    function qaytarBitta(i) {
      var z = iz[i]; if (!z) return;
      var matn = el.value, d = z.eski.length - (z.b - z.a);
      otkaz['soz:' + z.eski] = 1;
      tarix.push(matn);
      iz.splice(i, 1);
      iz.forEach(function (x) { if (x.a >= z.b) { x.a += d; x.b += d; } });
      tanlangan = -1; qoy(matn.slice(0, z.a) + z.eski + matn.slice(z.b)); chiz();
    }
    function och(r) {
      if (rejim === r && (r !== 'tuzat' || el.value === korilgan)) return yop();
      rejim = r; tanlangan = -1; panel.hidden = false;
      panel.innerHTML = '<p class="xt-hol" role="status">' + t('Lug‘at yuklanmoqda… (birinchi marta biroz vaqt oladi)') + '</p>';
      var keyingi = function () {
        if (rejim !== r) return;
        /* tugma bosilishi bilan barcha aniq xatolar tuziladi; har birini qaytarsa bo‘ladi */
        if (r === 'tuzat' && el.value.trim()) { iz = []; var l = aniqlari(); if (l.length) ozQolla(l); }
        chiz();
      };
      yukla().then(function () { lugatYoq = false; keyingi(); }, function () { lugatYoq = true; keyingi(); });
    }
    joy.querySelector('.xt-t').addEventListener('click', function () { och('tuzat'); });
    var a = joy.querySelector('.xt-a'); if (a) a.addEventListener('click', function () { och('alifbo'); });
    function chiz() { if (rejim === 'tuzat') tuzatChiz(); else if (rejim === 'alifbo') alifboChiz(); }
    function kalit(e) { return e.tur + ':' + e.eski + ':' + (e.tur === 'boshliq' || e.tur === 'tinish' ? e.a : ''); }
    function matnKor(matn, l, ich) {
      var h = '', i = 0;
      l.forEach(function (e, k) { h += esc(matn.slice(i, e.a)) + ich(e, k); i = e.b; });
      return h + esc(matn.slice(i));
    }
    function tugmalar(n, qollaNom) {
      return '<div class="xt-amal">' + (n ? '<button type="button" class="tugma xt-hamma">' + qollaNom + '</button>' : '') +
        (tarix.length ? '<button type="button" class="tugma ikkinchi xt-qayt">↶ ' + t('Bekor qilish') + '</button>' : '') +
        '<button type="button" class="tugma ikkinchi xt-yop">' + t('Yopish') + '</button></div>';
    }
    function amalUla(hamma) {
      var b = panel.querySelector('.xt-hamma'); if (b) b.addEventListener('click', hamma);
      b = panel.querySelector('.xt-qayt'); if (b) b.addEventListener('click', function () { var v = tarix.pop(); if (v !== undefined) { tanlangan = -1; iz = []; qoy(v); chiz(); } });
      panel.querySelector('.xt-yop').addEventListener('click', yop);
    }
    function ozgartir(l) {
      tanlangan = -1;
      ozQolla(l); chiz();
    }
    function tuzatChiz() {
      var matn = el.value; korilgan = matn;
      if (!matn.trim()) { panel.innerHTML = '<p class="xt-hol">' + t('Avval matn yozing yoki qo‘ying.') + '</p>' + tugmalar(0); amalUla(); return; }
      xatolar = tekshir(matn, sozlash()).filter(function (e) { return !otkaz[kalit(e)] && !otkaz['soz:' + e.eski] && !iz.some(function (z) { return z.a < e.b && z.b > e.a; }); });
      var aniq = xatolar.filter(function (e) { return e.aniq && e.yangi.length; }).length;
      /* matnda: tuzatilganlar (yashil, bosilsa qaytadi) va qolganlari */
      var hammasi_ = iz.map(function (z, i) { return { a: z.a, b: z.b, iz: i }; }).concat(xatolar.map(function (e, k) { return { a: e.a, b: e.b, k: k, e: e }; })).sort(function (a, b) { return a.a - b.a || a.b - b.b; });
      var qolgan = xatolar.length - aniq;
      var sarlavha = iz.length ? '✓ ' + t('{0} ta xato tuzatildi.', iz.length) + (xatolar.length ? ' ' + t('Yana {0} tasini o‘zingiz tekshiring.', xatolar.length) : '')
        : xatolar.length ? t('{0} ta tuzatish: {1} tasi aniq, {2} tasini o‘zingiz tanlang.', xatolar.length, aniq, qolgan) : '✓ ' + t('Xato topilmadi. O‘zingiz ham bir o‘qib chiqing.');
      panel.innerHTML = '<p class="xt-hol" role="status"><b>' + sarlavha + '</b></p>' +
        (iz.length ? '<p class="xt-izoh">' + t('Yashil joylar tuzatildi: bosilsa, asl holiga qaytadi.') + (xatolar.length ? ' ' + t('Sariq joylarni o‘zingiz tanlang.') : '') + '</p>' : '') +
        (lugatYoq ? '<p class="xt-hol">' + t('Imlo lug‘ati yuklanmadi: faqat bo‘shliq, tinish va bosh harflar tekshirildi.') + '</p>' : '') +
        (hammasi_.length ? '<div class="xt-matn" lang="uz">' + matnKor(matn, hammasi_, function (h) {
          if (h.iz !== undefined) {
            var yangi = matn.slice(h.a, h.b);
            return '<button type="button" class="xt-x tuzatildi" data-iz="' + h.iz + '" title="' + esc(t('Asl holi: {0}', iz[h.iz].eski || '∅')) + '">' + esc(yangi ? belgi(yangi.trim() ? yangi : yangi) : '✕') + '</button>';
          }
          var e = h.e, k = h.k;
          var y = e.yangi[0], sinf = !e.yangi.length ? 'nomalum' : e.aniq ? 'aniq' : 'tanla';
          var eski = e.tur === 'boshliq' || e.tur === 'tinish' ? belgi(e.eski) : e.eski;
          return '<button type="button" class="xt-x ' + sinf + '" data-i="' + k + '">' + (eski ? '<s>' + esc(eski) + '</s>' : '') + (e.yangi.length ? '<ins>' + esc(yangiKor(e, y)) + (e.aniq ? '' : '?') + '</ins>' : '') + '</button>';
        }) + '</div><div class="xt-tanlov" aria-live="polite"><p class="xt-hol">' + t('Belgilangan joyni bosing.') + '</p></div>' : '') +
        tugmalar(aniq, '✓ ' + t('Hammasini tuzat ({0})', aniq)) + (iz.length ? '<p><button type="button" class="tugma ikkinchi xt-asl">↶ ' + t('Hammasini qaytarish') + '</button></p>' : '') +
        '<p class="xt-izoh">' + t('Lug‘atda yo‘q so‘z xato bo‘lmasligi ham mumkin. Imlo lug‘ati: uz-hunspell (A. Jalolov, B. Normo‘minov), GPL-3.0.') + ' <a href="kutubxona/imlo/LICENSE.txt" target="_blank" rel="noopener">GPL-3.0</a></p>';
      amalUla(function () { var l = aniqlari(); if (l.length) ozQolla(l); tanlangan = -1; chiz(); });
      var asl = panel.querySelector('.xt-asl');
      if (asl) asl.addEventListener('click', function () {
        for (var i = iz.length - 1; i >= 0; i--) otkaz['soz:' + iz[i].eski] = 1;
        var m = el.value;
        iz.slice().sort(function (x, y) { return y.a - x.a; }).forEach(function (z) { m = m.slice(0, z.a) + z.eski + m.slice(z.b); });
        tarix.push(el.value); iz = []; tanlangan = -1; qoy(m); chiz();
      });
      Array.prototype.forEach.call(panel.querySelectorAll('[data-iz]'), function (b) { b.addEventListener('click', function () { qaytarBitta(+b.getAttribute('data-iz')); }); });
      Array.prototype.forEach.call(panel.querySelectorAll('.xt-x[data-i]'), function (b) { b.addEventListener('click', function () { tanla(+b.getAttribute('data-i')); }); });
      if (tanlangan >= 0 && xatolar[tanlangan]) tanla(tanlangan);
    }
    function tanla(k) {
      var e = xatolar[k], quti = panel.querySelector('.xt-tanlov'); if (!e || !quti) return;
      tanlangan = k;
      Array.prototype.forEach.call(panel.querySelectorAll('.xt-x[data-i]'), function (b) { b.classList.toggle('faol', +b.getAttribute('data-i') === k); });
      var sarlavha = t(TUR_NOM[e.tur] || 'Imlo') + (e.eski.trim() ? ': «' + e.eski.trim() + '»' : '');
      quti.innerHTML = '<p><b>' + esc(sarlavha) + '</b></p>' + (!e.yangi.length ? '<p class="xt-hol">' + t(e.tur === 'qoshtirnoq' ? 'Qo‘shtirnoqni kerakli joyda yoping.' : 'Lug‘atda topilmadi. To‘g‘ri yozilgan bo‘lsa, qoldiring.') + '</p>' : '') +
        '<div class="xt-var">' + e.yangi.map(function (y, i) {
          var nom = e.tur === 'takror' && i === 0 ? t('Bittasini qoldirish') : e.tur === 'takror' ? e.eski.trim().split(/\s+/)[0] + '-' + e.eski.trim().split(/\s+/)[1] : y === '' ? '✕' : y === ' ' ? '␣' : y;
          return '<button type="button" data-y="' + i + '">' + esc(nom) + '</button>';
        }).join('') + '<button type="button" class="xt-qol">' + t('Qoldirish') + '</button>' + (!e.yangi.length || !e.aniq ? '<button type="button" class="xt-kor">' + t('Matnda ko‘rsatish') + '</button>' : '') + '</div>';
      Array.prototype.forEach.call(quti.querySelectorAll('[data-y]'), function (b) {
        b.addEventListener('click', function () { ozgartir([{ a: e.a, b: e.b, y: e.yangi[+b.getAttribute('data-y')] }]); });
      });
      quti.querySelector('.xt-qol').addEventListener('click', function () { otkaz[kalit(e)] = 1; tanlangan = -1; chiz(); });
      var kor = quti.querySelector('.xt-kor'); if (kor) kor.addEventListener('click', function () { el.focus(); el.setSelectionRange(e.a, e.b); if (el.scrollIntoView) el.scrollIntoView({ block: 'center' }); });
    }
    function alifboChiz() {
      var matn = el.value, l = alifbo(matn);
      var qollanadi = l.filter(function (e) { return !qoldir[e.eski]; });
      var shubha = [], bor = {};
      l.forEach(function (e) { if (e.shubha && !bor[e.eski]) { bor[e.eski] = 1; shubha.push(e.eski); } });
      panel.innerHTML = '<p class="xt-qonun">' + t('Yangi alifbo (Ö, Ğ, Ş, Ç) 2027-yil 22-apreldan kuchga kiradi (O‘RQ-1184). O‘qituvchingiz qaysi yozuvni so‘rasa, shuni ishlating.') + ' <a href="https://lex.uz/docs/8548754" target="_blank" rel="noopener">lex.uz</a></p>' +
        (!matn.trim() ? '<p class="xt-hol">' + t('Avval matn yozing yoki qo‘ying.') + '</p>' : !l.length ? '<p class="xt-hol"><b>' + (tarix.length ? t('O‘girildi ✓') : t('O‘giriladigan so‘z yo‘q.')) + '</b></p>' :
          '<p class="xt-hol" role="status"><b>' + t('{0} ta so‘z o‘giriladi. Bosib, eskicha qoldirish mumkin.', qollanadi.length) + '</b></p><div class="xt-matn">' +
          matnKor(matn, l, function (e, k) { return '<button type="button" class="xt-x alif' + (qoldir[e.eski] ? ' eski' : '') + '" data-i="' + k + '">' + esc(qoldir[e.eski] ? e.eski : e.y) + '</button>'; }) + '</div>' +
          (shubha.length ? '<p class="xt-hol">' + t('Nom yoki chet so‘z bo‘lishi mumkin, tekshiring:') + ' ' + shubha.slice(0, 20).map(function (x) { return '<button type="button" class="xt-shubha' + (qoldir[x] ? ' eski' : '') + '" data-s="' + esc(x) + '">' + esc(x) + '</button>'; }).join(' ') + '</p>' : '')) +
        tugmalar(qollanadi.length, t('Matnga qo‘llash ({0})', qollanadi.length));
      function almashtir(w) { if (qoldir[w]) delete qoldir[w]; else qoldir[w] = 1; chiz(); }
      Array.prototype.forEach.call(panel.querySelectorAll('.xt-x'), function (b) { b.addEventListener('click', function () { almashtir(l[+b.getAttribute('data-i')].eski); }); });
      Array.prototype.forEach.call(panel.querySelectorAll('.xt-shubha'), function (b) { b.addEventListener('click', function () { almashtir(b.getAttribute('data-s')); }); });
      amalUla(function () { ozgartir(qollanadi.map(function (e) { return { a: e.a, b: e.b, y: e.y }; })); });
    }
    return joy;
  }

  /* ---------- Alohida sahifa: #/tuzatish ---------- */
  function sahifa() {
    var X = window.PLATFORMA_ICH, saqlangan = '';
    try { saqlangan = localStorage.getItem('propc-tuzatish') || ''; } catch (e) {}
    X.sahifa(X.yolak([[t('Bosh sahifa'), '#/'], [t('Ilmiy ish bo‘limi'), '#/ilmiy'], [t('Xatolarni tuzatish va yangi alifbo')]]) +
      '<header class="mavzu-bosh"><h1>' + t('Xatolarni tuzatish va yangi alifbo') + '</h1><p>' + t('Matningizni qo‘ying yoki yozing. Tekshiruv telefoningizning o‘zida bajariladi, matn hech qayerga yuborilmaydi.') + '</p></header>' +
      '<div class="mq-maydon"><label for="imMatn">' + t('Matn') + '</label><textarea id="imMatn" rows="9" placeholder="' + esc(t('Shu yerga matnni qo‘ying…')) + '">' + esc(saqlangan) + '</textarea></div>' +
      '<div class="xt-past"><button type="button" class="tugma" id="imNusxa">📋 ' + t('Nusxa olish') + '</button><button type="button" class="tugma ikkinchi" id="imTozala">' + t('Matnni tozalash') + '</button><span class="xt-hol" id="imXabar" role="status"></span></div>', t('Xatolarni tuzatish va yangi alifbo'));
    var el = document.getElementById('imMatn');
    el.addEventListener('input', function () { try { localStorage.setItem('propc-tuzatish', el.value); } catch (e) {} document.getElementById('imXabar').textContent = ''; });
    qurol(el, { keyin: el.parentNode });
    document.getElementById('imNusxa').addEventListener('click', function () {
      var x = document.getElementById('imXabar');
      function ok() { x.textContent = t('Nusxa olindi ✓'); }
      function eski() { el.focus(); el.select(); try { document.execCommand('copy'); ok(); } catch (e) {} }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).then(ok, eski); else eski();
    });
    document.getElementById('imTozala').addEventListener('click', function () { el.value = ''; el.dispatchEvent(new Event('input', { bubbles: true })); el.focus(); });
  }

  window.IMLO = { qurol: qurol, sahifa: sahifa, bolakQolla: bolakQolla, tekshir: tekshir, qolla: qolla, hammasi: hammasi, alifbo: alifbo, alifboMatn: alifboMatn, yukla: yukla, lugatTuz: lugatTuz, togri: function (w) { return LUGAT ? togri(LUGAT, lugatShakl(w)) : null; }, ich: { togri: togri, takliflar: takliflar, lugatShakl: lugatShakl, niqobla: niqobla, sozlar: sozlar, lugatQoy: function (l) { LUGAT = l; } } };
})();
