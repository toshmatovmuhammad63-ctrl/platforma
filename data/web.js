/* «Web dasturlash» kursi: HTML, CSS va JavaScript asoslari.
   Amaliy vazifa (tur: 'kod'): { s, boshi: boshlang‘ich kod, tekshir: [{ t: shart matni, f: function (hujjat, oyna) {...} }], maslahat, yechim } */
(function () {
var T = function (s, v, j, i) { return { s: s, v: v, j: j, i: i }; };

function e(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function c(t) { return '<code>' + e(t) + '</code>'; }
function pre(t) { return '<pre class="kod">' + e(t) + '</pre>'; }

/* Tekshirish yordamchilari */
function bor(sel) { return function (d) { return !!d.querySelector(sel); }; }
function soni(sel, n) { return function (d) { return d.querySelectorAll(sel).length >= n; }; }
function matnli(sel) { return function (d) { var x = d.querySelector(sel); return !!x && x.textContent.trim().length > 0; }; }
function atr(sel, a, qiymat) { return function (d) { var x = d.querySelector(sel); if (!x || !x.hasAttribute(a)) return false; return qiymat === undefined ? x.getAttribute(a).trim().length > 0 : x.getAttribute(a).trim().toLowerCase() === qiymat; }; }

function sahifa(ich) { return '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <title>Mening sahifam</title>\n</head>\n<body>\n' + ich + '\n</body>\n</html>'; }
function css(qoida, ich) { return '<!DOCTYPE html>\n<html>\n<head>\n<style>\n' + qoida + '\n</style>\n</head>\n<body>\n' + ich + '\n</body>\n</html>'; }

PLATFORMA.mazmun['web'] = { bolimlar: [

/* ===================== HTML ===================== */
{ nomi: 'HTML asoslari', mavzular: [

{ id: 'html-kirish', nomi: 'Veb-sahifa va HTML', qisqa: 'Teg, element va HTML hujjatning tuzilishi.',
  dars: [
    { s: 'HTML nima',
      m: '<p>Har bir veb-sahifa <b>HTML</b> tilida yoziladi. HTML — HyperText Markup Language, ya’ni «gipermatn belgilash tili».</p><p>HTML dasturlash tili emas, u <b>belgilash</b> tili: sahifada nima sarlavha, nima matn, nima rasm ekanini aytadi.</p><p>HTML fayl <code>.html</code> kengaytmasi bilan saqlanadi va brauzerda ochiladi.</p>',
      t: T('HTML fayl qaysi kengaytmada saqlanadi?', ['.html', '.docx', '.exe'], 0, 'Masalan: index.html') },
    { s: 'Teg va element',
      m: '<p><b>Teg</b> — burchakli qavs ichidagi so‘z: ' + c('<p>') + '. Ko‘p teglar juft bo‘ladi: ochiluvchi ' + c('<p>') + ' va yopiluvchi ' + c('</p>') + '. Yopiluvchida <b>/</b> belgisi bor.</p>' + pre('<p>Salom, dunyo!</p>') + '<p>Ochiluvchi teg + mazmun + yopiluvchi teg = <b>element</b>.</p><p>Ba’zi teglar yakka bo‘ladi, yopilmaydi: ' + c('<br>') + ', ' + c('<img>') + '.</p>',
      q: 'Yopiluvchi teg / belgisi bilan yoziladi: &lt;/p&gt;.',
      t: T('' + c('<h1>') + ' tegining yopiluvchisi qaysi?', [c('<h1/>'), c('</h1>'), c('<\\h1>')], 1, 'Yopiluvchi teg: &lt;/h1&gt;.') },
    { s: 'Hujjat tuzilishi',
      m: pre('<!DOCTYPE html>\n<html>\n  <head>\n    <meta charset="utf-8">\n    <title>Sahifa nomi</title>\n  </head>\n  <body>\n    Ko‘rinadigan qism\n  </body>\n</html>') + '<ul><li>' + c('<!DOCTYPE html>') + ' — bu HTML5 hujjat ekanini bildiradi;</li><li>' + c('<head>') + ' — sahifa haqidagi ma’lumot (ekranda ko‘rinmaydi);</li><li>' + c('<title>') + ' — brauzer yorlig‘idagi nom;</li><li>' + c('<body>') + ' — ekranda ko‘rinadigan hamma narsa.</li></ul>',
      q: 'Ko‘rinadigan hamma narsa &lt;body&gt; ichida yoziladi.',
      t: T('Brauzer yorlig‘ida ko‘rinadigan nom qaysi tegda yoziladi?', [c('<body>'), c('<title>'), c('<h1>')], 1, '&lt;title&gt; head ichida turadi.') },
    { s: 'Atributlar',
      m: '<p>Teglarga qo‘shimcha ma’lumot <b>atribut</b> orqali beriladi. Atribut ochiluvchi teg ichida yoziladi: <b>nom="qiymat"</b>.</p>' + pre('<a href="https://uz.wikipedia.org">Vikipediya</a>') + '<p>Bu yerda ' + c('href') + ' — atribut nomi, manzil — uning qiymati.</p>',
      t: T('Atribut qayerda yoziladi?', ['Yopiluvchi tegda', 'Ochiluvchi tegda', 'Teglar orasidagi matnda'], 1, 'Atribut faqat ochiluvchi tegda bo‘ladi.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'HTML asoslari: test', savollar: [
      T('HTML nima?', ['Dasturlash tili', 'Gipermatn belgilash tili', 'Operatsion tizim', 'Brauzer'], 1, 'HyperText Markup Language.'),
      T('Ekranda ko‘rinadigan qism qaysi teg ichida?', [c('<head>'), c('<body>'), c('<title>'), c('<meta>')], 1, '&lt;body&gt;.'),
      T('Yakka (yopilmaydigan) teg qaysi?', [c('<p>'), c('<br>'), c('<h1>'), c('<body>')], 1, '&lt;br&gt; — qator ko‘chirish, yopilmaydi.'),
      T('HTML5 hujjatining birinchi qatori?', [c('<html>'), c('<!DOCTYPE html>'), c('<head>'), c('<body>')], 1, '&lt;!DOCTYPE html&gt;.'),
      T('' + c('<a href="sayt.uz">Sayt</a>') + ' da atribut nomi qaysi?', [c('a'), c('href'), c('sayt.uz'), c('Sayt')], 1, 'href — atribut nomi.'),
      T('Qaysi biri to‘g‘ri yozilgan element?', [c('<p>Matn<p>'), c('<p>Matn</p>'), c('</p>Matn<p>'), c('<p/>Matn</p>')], 1, 'Ochiluvchi, mazmun, yopiluvchi.'),
      T('' + c('<head>') + ' ichidagi ma’lumot ekranda ko‘rinadimi?', ['Ha, sahifa tepasida', 'Yo‘q, u sahifa haqidagi xizmat ma’lumoti', 'Faqat telefonda', 'Faqat chop etilganda'], 1, 'head — xizmat qismi.'),
      T('O‘zbek harflari to‘g‘ri chiqishi uchun head ga nima yoziladi?', [c('<meta charset="utf-8">'), c('<title>uz</title>'), c('<br>'), c('<lang>')], 0, 'UTF-8 kodlash barcha harflarni to‘g‘ri ko‘rsatadi.')
    ] },
    { id: 'kod', tur: 'kod', nomi: 'Birinchi sahifam', izoh: 'Chapda kod yozing, o‘ngda natijani ko‘ring. Tayyor bo‘lsa — «Tekshirish».', vazifalar: [
      { s: 'Brauzer yorlig‘idagi nomni «Mening birinchi sahifam» qiling.', boshi: sahifa('  '),
        tekshir: [{ t: '&lt;title&gt; tegida «Mening birinchi sahifam» yozilgan', f: function (d) { return d.title.trim().toLowerCase() === 'mening birinchi sahifam'; } }],
        maslahat: 'head ichidagi <code>&lt;title&gt;</code> tegining matnini almashtiring.', yechim: sahifa('').replace('Mening sahifam', 'Mening birinchi sahifam') },
      { s: 'body ichiga «Salom, dunyo!» matnli paragraf (p) qo‘shing.', boshi: sahifa('  '),
        tekshir: [{ t: 'Sahifada &lt;p&gt; bor', f: bor('body p') }, { t: 'Paragrafda «Salom, dunyo!» yozilgan', f: function (d) { var p = d.querySelector('p'); return !!p && /salom,?\s*dunyo/i.test(p.textContent); } }],
        maslahat: '<code>&lt;p&gt;Salom, dunyo!&lt;/p&gt;</code>', yechim: sahifa('<p>Salom, dunyo!</p>') }
    ] }
  ] },

{ id: 'html-matn', nomi: 'Sarlavha va matn teglari', qisqa: 'h1–h6, p, br, hr, strong, em.',
  dars: [
    { s: 'Sarlavhalar',
      m: '<p>Sarlavha uchun 6 ta teg bor: ' + c('<h1>') + ' dan ' + c('<h6>') + ' gacha. ' + c('<h1>') + ' — eng katta va eng muhim, ' + c('<h6>') + ' — eng kichik.</p>' + pre('<h1>Maktabimiz</h1>\n<h2>Tariximiz</h2>') + '<p>Sahifada odatda bitta ' + c('<h1>') + ' bo‘ladi.</p>',
      q: 'h1 — eng katta sarlavha, h6 — eng kichik.',
      t: T('Eng katta sarlavha tegi?', [c('<h6>'), c('<h1>'), c('<head>')], 1, 'h1 — 1-darajali sarlavha.') },
    { s: 'Paragraf va qator',
      m: '<ul><li>' + c('<p>') + ' — paragraf (xatboshi). Har bir paragraf yangi qatordan, oralig‘i bilan boshlanadi.</li><li>' + c('<br>') + ' — paragraf ichida yangi qatorga o‘tish.</li><li>' + c('<hr>') + ' — gorizontal ajratuvchi chiziq.</li></ul><p>Diqqat: HTML kodda Enter bosish yangi qator hosil qilmaydi — buning uchun ' + c('<br>') + ' kerak.</p>',
      t: T('She’rning har qatorini paragraf ichida yangi qatordan boshlash uchun?', [c('<hr>'), c('<br>'), c('<h2>')], 1, '&lt;br&gt; — qator ko‘chirish.') },
    { s: 'Matnni ajratib ko‘rsatish',
      m: '<ul><li>' + c('<strong>') + ' yoki ' + c('<b>') + ' — <b>qalin</b>;</li><li>' + c('<em>') + ' yoki ' + c('<i>') + ' — <i>kursiv</i>;</li><li>' + c('<u>') + ' — <u>tagiga chizilgan</u>;</li><li>' + c('<mark>') + ' — <mark>belgilangan</mark>.</li></ul>' + pre('<p>Bu <strong>muhim</strong> so‘z.</p>') + '<p>' + c('<strong>') + ' va ' + c('<em>') + ' faqat ko‘rinish emas, «muhim» va «urg‘u» ma’nosini ham bildiradi.</p>',
      t: T('So‘zni qalin qilish tegi?', [c('<em>'), c('<strong>'), c('<u>')], 1, 'strong (yoki b) — qalin.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Matn teglari: test', savollar: [
      T('Nechta sarlavha darajasi bor?', ['3', '5', '6', '10'], 2, 'h1 dan h6 gacha.'),
      T('Gorizontal chiziq tegi?', [c('<br>'), c('<hr>'), c('<line>'), c('<h1>')], 1, '&lt;hr&gt;.'),
      T('Kursiv matn tegi?', [c('<strong>'), c('<em>'), c('<hr>'), c('<p>')], 1, 'em (yoki i).'),
      T('Paragraf tegi?', [c('<p>'), c('<par>'), c('<br>'), c('<pg>')], 0, '&lt;p&gt;.'),
      T('Matnni sariq fon bilan belgilaydigan teg?', [c('<mark>'), c('<u>'), c('<em>'), c('<hr>')], 0, '&lt;mark&gt;.'),
      T('Kodda Enter bosib yozilgan ikki qator brauzerda qanday ko‘rinadi?', ['Ikki qatorda', 'Bitta qatorda (bo‘sh joy bilan)', 'Ko‘rinmaydi', 'Xato chiqadi'], 1, 'Brauzer ortiqcha bo‘sh joy va Enterni bitta bo‘sh joy deb oladi.'),
      T('Qaysi teg yopilmaydi?', [c('<hr>'), c('<p>'), c('<h2>'), c('<strong>')], 0, 'hr va br — yakka teglar.')
    ] },
    { id: 'kod', tur: 'kod', nomi: 'Matnli sahifa', vazifalar: [
      { s: '«Mening maktabim» degan h1 sarlavha va uning tagida bitta paragraf yozing.', boshi: sahifa('  '),
        tekshir: [{ t: 'h1 sarlavhada «Mening maktabim» bor', f: function (d) { var h = d.querySelector('h1'); return !!h && /mening maktabim/i.test(h.textContent); } }, { t: 'Matnli paragraf (p) bor', f: matnli('p') }],
        maslahat: '<code>&lt;h1&gt;…&lt;/h1&gt;</code> va <code>&lt;p&gt;…&lt;/p&gt;</code>', yechim: sahifa('<h1>Mening maktabim</h1><p>Bizning maktab katta.</p>') },
      { s: 'Paragrafda bitta so‘zni qalin (strong), boshqasini kursiv (em) qiling.', boshi: sahifa('  <p>Informatika — qiziqarli va foydali fan.</p>'),
        tekshir: [{ t: 'Paragraf ichida strong bor', f: matnli('p strong') }, { t: 'Paragraf ichida em bor', f: matnli('p em') }],
        maslahat: 'Masalan: <code>&lt;strong&gt;qiziqarli&lt;/strong&gt;</code>', yechim: sahifa('<p>Informatika — <strong>qiziqarli</strong> va <em>foydali</em> fan.</p>') },
      { s: 'h2 sarlavha qo‘shing, tagiga hr chiziq qo‘ying, keyin ikki qatorli paragraf yozing (br bilan).', boshi: sahifa('  '),
        tekshir: [{ t: 'h2 bor', f: matnli('h2') }, { t: 'hr bor', f: bor('hr') }, { t: 'Paragraf ichida br bor', f: bor('p br') }],
        maslahat: '<code>&lt;p&gt;1-qator&lt;br&gt;2-qator&lt;/p&gt;</code>', yechim: sahifa('<h2>She’r</h2><hr><p>Birinchi qator<br>Ikkinchi qator</p>') }
    ] }
  ] },

{ id: 'html-royxat', nomi: 'Ro‘yxatlar', qisqa: 'Belgili (ul) va raqamli (ol) ro‘yxatlar.',
  dars: [
    { s: 'Belgili ro‘yxat',
      m: pre('<ul>\n  <li>Olma</li>\n  <li>Nok</li>\n  <li>Uzum</li>\n</ul>') + '<p>' + c('<ul>') + ' — belgili (nuqtali) ro‘yxat, ' + c('<li>') + ' — ro‘yxatning har bir bandi.</p>',
      t: T('Ro‘yxat bandi qaysi teg?', [c('<li>'), c('<ul>'), c('<lt>')], 0, 'li — list item.') },
    { s: 'Raqamli ro‘yxat',
      m: pre('<ol>\n  <li>Kompyuterni yoq</li>\n  <li>Brauzerni och</li>\n  <li>Manzilni yoz</li>\n</ol>') + '<p>' + c('<ol>') + ' — raqamli (tartiblangan) ro‘yxat. Raqamlarni brauzer o‘zi qo‘yadi.</p>',
      q: 'ul — belgili, ol — raqamli. Bandlar — li.',
      t: T('Retseptdagi bosqichlar uchun qaysi ro‘yxat mos?', [c('<ul>'), c('<ol>')], 1, 'Tartib muhim — raqamli ro‘yxat.') },
    { s: 'Ichma-ich ro‘yxat',
      m: '<p>Ro‘yxat bandi ichida yana ro‘yxat bo‘lishi mumkin:</p>' + pre('<ul>\n  <li>Mevalar\n    <ul>\n      <li>Olma</li>\n      <li>Nok</li>\n    </ul>\n  </li>\n  <li>Sabzavotlar</li>\n</ul>'),
      t: T('Ichki ro‘yxat qayerga yoziladi?', ['li ichiga', 'ul dan keyin, tashqariga', 'head ichiga'], 0, 'Ichki ro‘yxat bandning ichida bo‘ladi.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Ro‘yxatlar: test', savollar: [
      T('Raqamli ro‘yxat tegi?', [c('<ul>'), c('<ol>'), c('<li>'), c('<nl>')], 1, 'ol — ordered list.'),
      T('Belgili ro‘yxat tegi?', [c('<ul>'), c('<ol>'), c('<dl>'), c('<li>')], 0, 'ul — unordered list.'),
      T('' + c('<ol><li>A</li><li>B</li><li>C</li></ol>') + ' — «C» oldida qaysi raqam chiqadi?', ['1', '2', '3', 'C'], 2, 'Uchinchi band — 3.'),
      T('li teglari qayerda turadi?', ['Faqat ul ichida', 'ul yoki ol ichida', 'head ichida', 'title ichida'], 1, 'Ikkala ro‘yxatda ham bandlar li.'),
      T('Ro‘yxatda 5 ta band bo‘lsa, nechta li yoziladi?', ['1', '5', '10', '6'], 1, 'Har band — bitta li.')
    ] },
    { id: 'kod', tur: 'kod', nomi: 'Ro‘yxat tuzing', vazifalar: [
      { s: 'Sevimli fanlaringizdan kamida 3 tasini belgili ro‘yxat qiling.', boshi: sahifa('  <h2>Sevimli fanlarim</h2>\n  '),
        tekshir: [{ t: 'ul ro‘yxat bor', f: bor('ul') }, { t: 'Unda kamida 3 ta li bor', f: soni('ul > li', 3) }],
        maslahat: '<code>&lt;ul&gt; &lt;li&gt;…&lt;/li&gt; … &lt;/ul&gt;</code>', yechim: sahifa('<ul><li>Informatika</li><li>Matematika</li><li>Fizika</li></ul>') },
      { s: 'Choy damlash bosqichlarini raqamli ro‘yxatda yozing (kamida 4 band).', boshi: sahifa('  <h2>Choy damlash</h2>\n  '),
        tekshir: [{ t: 'ol ro‘yxat bor', f: bor('ol') }, { t: 'Kamida 4 ta band', f: soni('ol > li', 4) }],
        maslahat: 'Raqamli ro‘yxat — <code>&lt;ol&gt;</code>.', yechim: sahifa('<ol><li>Suv qaynat</li><li>Choynakni chayqa</li><li>Choy sol</li><li>Suv quy</li></ol>') }
    ] }
  ] },

{ id: 'html-havola', nomi: 'Havolalar', qisqa: 'a tegi, href, yangi oynada ochish va sahifa ichidagi havola.',
  dars: [
    { s: 'Havola tegi',
      m: pre('<a href="https://kun.uz">Yangiliklar</a>') + '<p>' + c('<a>') + ' — havola (giperhavola). ' + c('href') + ' atributida <b>qayerga</b> borish yoziladi, teglar orasidagi matn — <b>bosiladigan</b> yozuv.</p>',
      q: '&lt;a href="manzil"&gt;bosiladigan matn&lt;/a&gt;',
      t: T('Havola manzili qaysi atributda?', [c('src'), c('href'), c('link')], 1, 'href.') },
    { s: 'Yangi oynada ochish',
      m: pre('<a href="https://kun.uz" target="_blank">Yangiliklar</a>') + '<p>' + c('target="_blank"') + ' — havola <b>yangi yorliqda</b> ochiladi, sizning sahifangiz yopilmaydi.</p>',
      t: T('Havola yangi yorliqda ochilishi uchun qaysi atribut?', [c('target="_blank"'), c('href="_new"'), c('open="new"')], 0, 'target="_blank".') },
    { s: 'Boshqa sahifa va pochta',
      m: '<ul><li>O‘z saytingizdagi boshqa faylga: ' + c('<a href="biz-haqimizda.html">') + '</li><li>Sahifa ichidagi joyga: ' + c('<a href="#aloqa">') + ' — ' + c('id="aloqa"') + ' bo‘lgan elementga o‘tadi.</li><li>Pochta: ' + c('<a href="mailto:info@maktab.uz">') + '</li></ul>',
      t: T('' + c('<a href="#savollar">') + ' qayerga olib boradi?', ['savollar.html fayliga', 'shu sahifadagi id="savollar" elementiga', 'Google ga'], 1, '# — sahifa ichidagi id.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Havolalar: test', savollar: [
      T('Havola tegi?', [c('<link>'), c('<a>'), c('<href>'), c('<url>')], 1, '&lt;a&gt;.'),
      T('' + c('<a href="x.html">Kirish</a>') + ' da bosiladigan yozuv?', ['x.html', 'Kirish', 'a', 'href'], 1, 'Teglar orasidagi matn.'),
      T('Pochta havolasi qanday boshlanadi?', [c('mail:'), c('mailto:'), c('email:'), c('@')], 1, 'mailto:'),
      T('' + c('target="_blank"') + ' nima qiladi?', ['Havolani o‘chiradi', 'Yangi yorliqda ochadi', 'Matnni qalin qiladi', 'Sahifani yopadi'], 1, 'Yangi yorliq.'),
      T('Sahifa ichidagi id="pastki" elementga havola?', [c('href="pastki"'), c('href="#pastki"'), c('href=".pastki"'), c('href="/pastki"')], 1, '# + id.')
    ] },
    { id: 'kod', tur: 'kod', nomi: 'Havola qo‘shing', vazifalar: [
      { s: '«Vikipediya» yozuvli havola qo‘shing, u https://uz.wikipedia.org ga olib borsin.', boshi: sahifa('  <p>Bilimlar manbai: </p>'),
        tekshir: [{ t: 'a havola bor', f: bor('a') }, { t: 'href = https://uz.wikipedia.org', f: function (d) { var a = d.querySelector('a'); return !!a && /^https:\/\/uz\.wikipedia\.org\/?$/i.test((a.getAttribute('href') || '').trim()); } }, { t: 'Yozuvi «Vikipediya»', f: function (d) { var a = d.querySelector('a'); return !!a && /vikipediya/i.test(a.textContent); } }],
        maslahat: '<code>&lt;a href="https://uz.wikipedia.org"&gt;Vikipediya&lt;/a&gt;</code>', yechim: sahifa('<a href="https://uz.wikipedia.org">Vikipediya</a>') },
      { s: 'Havola yangi yorliqda ochilsin.', boshi: sahifa('  <a href="https://kun.uz">Yangiliklar</a>'),
        tekshir: [{ t: 'target="_blank" qo‘shilgan', f: atr('a', 'target', '_blank') }],
        maslahat: 'Ochiluvchi tegga <code>target="_blank"</code> qo‘shing.', yechim: sahifa('<a href="https://kun.uz" target="_blank">Yangiliklar</a>') }
    ] }
  ] },

{ id: 'html-rasm', nomi: 'Rasmlar', qisqa: 'img tegi: src, alt, width va height.',
  dars: [
    { s: 'Rasm qo‘yish',
      m: pre('<img src="mushuk.jpg" alt="Oq mushuk">') + '<ul><li>' + c('src') + ' — rasm fayli manzili;</li><li>' + c('alt') + ' — rasm chiqmasa yoki ko‘zi ojiz foydalanuvchi uchun matnli tavsif.</li></ul><p>' + c('<img>') + ' — yakka teg, yopilmaydi.</p>',
      q: 'img: src — qaysi rasm, alt — rasm tavsifi.',
      t: T('Rasm fayli manzili qaysi atributda?', [c('href'), c('src'), c('alt')], 1, 'src — source (manba).') },
    { s: 'O‘lcham',
      m: pre('<img src="logo.png" alt="Maktab logotipi" width="200">') + '<p>' + c('width') + ' — kenglik, ' + c('height') + ' — balandlik (pikselda). Faqat bittasini bersangiz, rasm proporsiyasi saqlanadi.</p>',
      t: T('Rasmni 300 piksel kenglikda chiqarish?', [c('width="300"'), c('height="300"'), c('size="300"')], 0, 'width — kenglik.') },
    { s: 'Rasmni havola qilish',
      m: '<p>Rasmni ' + c('<a>') + ' ichiga qo‘ysak, rasm bosiladigan bo‘ladi:</p>' + pre('<a href="galereya.html">\n  <img src="rasm.jpg" alt="Galereya">\n</a>'),
      t: T('Bosiladigan rasm qilish uchun img qayerga joylanadi?', ['a tegi ichiga', 'title ichiga', 'ul ichiga'], 0, 'a ichidagi hamma narsa havola bo‘ladi.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Rasmlar: test', savollar: [
      T('Rasm tegi?', [c('<pic>'), c('<img>'), c('<image>'), c('<src>')], 1, '&lt;img&gt;.'),
      T('Rasmning matnli tavsifi qaysi atributda?', [c('alt'), c('src'), c('title'), c('href')], 0, 'alt.'),
      T('img tegi yopiladimi?', ['Ha, &lt;/img&gt; bilan', 'Yo‘q, u yakka teg', 'Faqat head ichida', 'Faqat a ichida'], 1, 'Yakka teg.'),
      T('Rasm balandligi atributi?', [c('width'), c('height'), c('size'), c('high')], 1, 'height.'),
      T('alt nima uchun muhim?', ['Rasmni kattalashtiradi', 'Rasm chiqmasa yoki ekran o‘qiydigan dastur uchun tavsif beradi', 'Rasmni bosiladigan qiladi', 'Rasm rangini o‘zgartiradi'], 1, 'Qulaylik uchun muhim.')
    ] },
    { id: 'kod', tur: 'kod', nomi: 'Rasm qo‘shing', vazifalar: [
      { s: 'Sahifaga quyosh.png rasmini qo‘shing va alt da «Quyosh» deb yozing.', boshi: sahifa('  <h2>Ob-havo</h2>\n  '),
        tekshir: [{ t: 'img bor', f: bor('img') }, { t: 'src = quyosh.png', f: atr('img', 'src', 'quyosh.png') }, { t: 'alt to‘ldirilgan', f: atr('img', 'alt') }],
        maslahat: '<code>&lt;img src="quyosh.png" alt="Quyosh"&gt;</code>', yechim: sahifa('<img src="quyosh.png" alt="Quyosh">') },
      { s: 'Rasm kengligi 150 bo‘lsin.', boshi: sahifa('  <img src="quyosh.png" alt="Quyosh">'),
        tekshir: [{ t: 'width="150"', f: atr('img', 'width', '150') }],
        maslahat: '<code>width="150"</code>', yechim: sahifa('<img src="quyosh.png" alt="Quyosh" width="150">') }
    ] }
  ] },

{ id: 'html-jadval', nomi: 'Jadvallar', qisqa: 'table, tr, th, td va kataklarni birlashtirish.',
  dars: [
    { s: 'Jadval tuzilishi',
      m: pre('<table>\n  <tr>\n    <th>Ism</th>\n    <th>Baho</th>\n  </tr>\n  <tr>\n    <td>Ali</td>\n    <td>5</td>\n  </tr>\n</table>') + '<ul><li>' + c('<table>') + ' — jadval;</li><li>' + c('<tr>') + ' — satr (qator);</li><li>' + c('<th>') + ' — sarlavha katagi (qalin);</li><li>' + c('<td>') + ' — oddiy katak.</li></ul>',
      q: 'table → tr (satr) → td yoki th (katak).',
      t: T('Jadvaldagi bitta satr qaysi teg?', [c('<td>'), c('<tr>'), c('<th>')], 1, 'tr — table row.') },
    { s: 'Chegaralar',
      m: '<p>Jadval chiziqlarini CSS bilan beramiz:</p>' + pre('<style>\n  table, th, td { border: 1px solid black; border-collapse: collapse; }\n</style>') + '<p>' + c('border-collapse: collapse') + ' — qo‘sh chiziqlarni bitta qiladi.</p>',
      t: T('Jadvalda 3 satr va har satrda 4 katak bo‘lsa, nechta katak?', ['7', '12', '34'], 1, '3 × 4 = 12.') },
    { s: 'Kataklarni birlashtirish',
      m: '<ul><li>' + c('colspan="2"') + ' — katak <b>2 ustunni</b> egallaydi (yonma-yon birlashadi);</li><li>' + c('rowspan="2"') + ' — katak <b>2 satrni</b> egallaydi (ustma-ust).</li></ul>' + pre('<tr><td colspan="2">Umumiy</td></tr>'),
      t: T('Katak ikki satrni egallashi uchun?', [c('colspan="2"'), c('rowspan="2"'), c('span="2"')], 1, 'rowspan — satrlar bo‘yicha.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Jadvallar: test', savollar: [
      T('Oddiy katak tegi?', [c('<tr>'), c('<td>'), c('<th>'), c('<table>')], 1, 'td — table data.'),
      T('Sarlavha katagi tegi?', [c('<th>'), c('<td>'), c('<thead>'), c('<head>')], 0, 'th — table header.'),
      T('Ikki ustunni birlashtirish?', [c('rowspan="2"'), c('colspan="2"'), c('merge="2"'), c('cols="2"')], 1, 'colspan.'),
      T('' + c('<table><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table>') + ' — nechta satr?', ['1', '2', '4', '3'], 1, 'Ikkita tr.'),
      T('Shu jadvalda nechta katak?', ['2', '4', '6', '8'], 1, '2 × 2 = 4.'),
      T('td qayerda yoziladi?', ['table ichida, tr dan tashqarida', 'tr ichida', 'head ichida', 'li ichida'], 1, 'Kataklar satr ichida bo‘ladi.')
    ] },
    { id: 'kod', tur: 'kod', nomi: 'Dars jadvali', vazifalar: [
      { s: 'Jadval tuzing: sarlavha satri (Kun, Fan) va kamida 2 ta oddiy satr.', boshi: css('table, th, td { border: 1px solid #555; border-collapse: collapse; padding: 6px; }', '  '),
        tekshir: [{ t: 'table bor', f: bor('table') }, { t: 'Kamida 2 ta th', f: soni('th', 2) }, { t: 'Kamida 3 ta satr (tr)', f: soni('tr', 3) }, { t: 'Kamida 4 ta td', f: soni('td', 4) }],
        maslahat: 'Birinchi tr ichida th, keyingilarida td.', yechim: css('', '<table><tr><th>Kun</th><th>Fan</th></tr><tr><td>Dushanba</td><td>Informatika</td></tr><tr><td>Seshanba</td><td>Matematika</td></tr></table>') },
      { s: 'Birinchi satrdagi katak ikki ustunni egallasin (colspan).', boshi: css('td { border: 1px solid #555; padding: 6px; }', '  <table>\n    <tr><td>7-B sinf</td></tr>\n    <tr><td>Ali</td><td>5</td></tr>\n  </table>'),
        tekshir: [{ t: 'Birinchi katakda colspan="2"', f: atr('td', 'colspan', '2') }],
        maslahat: '<code>&lt;td colspan="2"&gt;</code>', yechim: css('', '<table><tr><td colspan="2">7-B sinf</td></tr><tr><td>Ali</td><td>5</td></tr></table>') }
    ] }
  ] },

{ id: 'html-forma', nomi: 'Formalar', qisqa: 'input turlari, label, button va select.',
  dars: [
    { s: 'Forma nima',
      m: '<p><b>Forma</b> — foydalanuvchidan ma’lumot olish uchun: ro‘yxatdan o‘tish, qidiruv, so‘rovnoma.</p>' + pre('<form>\n  <label for="ism">Ism:</label>\n  <input type="text" id="ism">\n  <button>Yuborish</button>\n</form>') + '<p>' + c('<label>') + ' ning ' + c('for') + ' atributi ' + c('input') + ' ning ' + c('id') + ' siga teng bo‘lsa, yozuvni bosganda maydon tanlanadi.</p>',
      t: T('Maydon nomini yozish uchun qaysi teg?', [c('<label>'), c('<title>'), c('<th>')], 0, 'label — maydon yorlig‘i.') },
    { s: 'input turlari',
      m: '<table><tr><td>' + c('type="text"') + '</td><td>matn</td></tr><tr><td>' + c('type="password"') + '</td><td>parol (yulduzchalar)</td></tr><tr><td>' + c('type="email"') + '</td><td>pochta manzili</td></tr><tr><td>' + c('type="number"') + '</td><td>son</td></tr><tr><td>' + c('type="checkbox"') + '</td><td>belgilash katakchasi (bir nechtasini tanlash)</td></tr><tr><td>' + c('type="radio"') + '</td><td>bittasini tanlash</td></tr><tr><td>' + c('type="date"') + '</td><td>sana</td></tr></table>',
      q: 'checkbox — bir nechta tanlov, radio — bitta tanlov.',
      t: T('Jinsni tanlash (faqat bittasi) uchun qaysi tur?', [c('checkbox'), c('radio'), c('text')], 1, 'radio — bittasi tanlanadi.') },
    { s: 'Qo‘shimcha imkoniyatlar',
      m: '<ul><li>' + c('placeholder="Ismingiz"') + ' — maydon ichidagi xira maslahat matni;</li><li>' + c('required') + ' — maydonni to‘ldirish majburiy;</li><li>' + c('<textarea>') + ' — ko‘p qatorli matn;</li><li>' + c('<select>') + ' va ' + c('<option>') + ' — ochiladigan ro‘yxat.</li></ul>',
      t: T('Maydonni bo‘sh qoldirib bo‘lmasin. Qaysi atribut?', [c('placeholder'), c('required'), c('value')], 1, 'required — majburiy.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Formalar: test', savollar: [
      T('Parol maydoni turi?', [c('type="text"'), c('type="password"'), c('type="hidden"'), c('type="secret"')], 1, 'password — belgilar yashiriladi.'),
      T('Bir nechta variantni belgilash uchun?', [c('radio'), c('checkbox'), c('date'), c('number')], 1, 'checkbox.'),
      T('Ochiladigan ro‘yxat tegi?', [c('<select>'), c('<ul>'), c('<list>'), c('<option>')], 0, 'select ichida option lar.'),
      T('Ko‘p qatorli matn maydoni?', [c('<input type="text">'), c('<textarea>'), c('<p>'), c('<br>')], 1, 'textarea.'),
      T('Maydon ichidagi xira maslahat matni?', [c('value'), c('placeholder'), c('alt'), c('title')], 1, 'placeholder.'),
      T('label qaysi input ga tegishli ekanini qaysi atribut ko‘rsatadi?', [c('for'), c('href'), c('src'), c('name')], 0, 'for = input id.')
    ] },
    { id: 'moslash', tur: 'moslash', nomi: 'input turi va vazifasi', juftlar: [
      [c('text'), 'Oddiy matn'], [c('password'), 'Yashirin parol'], [c('email'), 'Pochta manzili'], [c('checkbox'), 'Bir nechtasini belgilash'], [c('radio'), 'Faqat bittasini tanlash'], [c('date'), 'Sana']
    ] },
    { id: 'kod', tur: 'kod', nomi: 'Ro‘yxatdan o‘tish formasi', vazifalar: [
      { s: 'Forma tuzing: ism uchun matn maydoni, parol maydoni va tugma.', boshi: sahifa('  <h2>Ro‘yxatdan o‘tish</h2>\n  '),
        tekshir: [{ t: 'form bor', f: bor('form') }, { t: 'type="text" maydon bor', f: bor('form input[type="text" i]') }, { t: 'type="password" maydon bor', f: bor('form input[type="password" i]') }, { t: 'Tugma bor', f: function (d) { return !!d.querySelector('form button, form input[type="submit" i]'); } }],
        maslahat: '<code>&lt;input type="password"&gt;</code>', yechim: sahifa('<form><input type="text"><input type="password"><button>Kirish</button></form>') },
      { s: 'Ism maydonini majburiy qiling va unga «Ismingiz» degan placeholder qo‘shing.', boshi: sahifa('  <form>\n    <input type="text" id="ism">\n    <button>Yuborish</button>\n  </form>'),
        tekshir: [{ t: 'required qo‘shilgan', f: function (d) { var i = d.querySelector('#ism'); return !!i && i.hasAttribute('required'); } }, { t: 'placeholder bor', f: atr('#ism', 'placeholder') }],
        maslahat: '<code>&lt;input type="text" id="ism" placeholder="Ismingiz" required&gt;</code>', yechim: sahifa('<form><input type="text" id="ism" placeholder="Ismingiz" required><button>Yuborish</button></form>') }
    ] }
  ] },

{ id: 'html-semantik', nomi: 'Sahifa tuzilishi', qisqa: 'header, nav, main, section, footer va div.',
  dars: [
    { s: 'Semantik teglar',
      m: '<p>Sahifa qismlariga ma’noli teglar bor:</p><ul><li>' + c('<header>') + ' — sahifa boshi (logotip, nom);</li><li>' + c('<nav>') + ' — menyu, havolalar;</li><li>' + c('<main>') + ' — asosiy mazmun;</li><li>' + c('<section>') + ' — mavzu bo‘limi;</li><li>' + c('<article>') + ' — mustaqil maqola;</li><li>' + c('<footer>') + ' — sahifa oxiri (mualliflik, aloqa).</li></ul><p>Ular qidiruv tizimlari va ekran o‘qiydigan dasturlarga sahifani tushunishga yordam beradi.</p>',
      t: T('Sayt menyusi qaysi tegga joylanadi?', [c('<nav>'), c('<footer>'), c('<title>')], 0, 'nav — navigatsiya.') },
    { s: 'div va span',
      m: '<ul><li>' + c('<div>') + ' — ma’nosiz <b>blok</b> quti: yangi qatordan boshlanadi, butun enni egallaydi.</li><li>' + c('<span>') + ' — ma’nosiz <b>qatordagi</b> quti: matn ichida turadi.</li></ul><p>Ular asosan CSS bilan bezash uchun ishlatiladi.</p>',
      q: 'Blok elementlar (div, p, h1) yangi qatordan boshlanadi. Qatordagi elementlar (span, a, strong) matn ichida turadi.',
      t: T('Matn ichidagi bitta so‘zni bezash uchun qaysi teg qulay?', [c('<div>'), c('<span>'), c('<section>')], 1, 'span qatorni buzmaydi.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Sahifa tuzilishi: test', savollar: [
      T('Sahifa oxiridagi mualliflik qismi qaysi teg?', [c('<header>'), c('<footer>'), c('<main>'), c('<nav>')], 1, 'footer.'),
      T('Asosiy mazmun tegi?', [c('<main>'), c('<body>'), c('<head>'), c('<nav>')], 0, 'main.'),
      T('Qaysi biri blok element?', [c('<span>'), c('<a>'), c('<div>'), c('<strong>')], 2, 'div — blok.'),
      T('Qaysi biri qatordagi (inline) element?', [c('<p>'), c('<h1>'), c('<span>'), c('<div>')], 2, 'span — inline.'),
      T('Sahifa boshidagi logotip va nom qaysi tegda?', [c('<header>'), c('<head>'), c('<footer>'), c('<title>')], 0, 'header (head bilan adashtirmang!).')
    ] },
    { id: 'kod', tur: 'kod', nomi: 'Sahifa qismlari', vazifalar: [
      { s: 'Sahifani header, main va footer qismlariga ajrating (har birida biror matn bo‘lsin).', boshi: sahifa('  '),
        tekshir: [{ t: 'header bor', f: matnli('header') }, { t: 'main bor', f: matnli('main') }, { t: 'footer bor', f: matnli('footer') }],
        maslahat: '<code>&lt;header&gt;…&lt;/header&gt; &lt;main&gt;…&lt;/main&gt; &lt;footer&gt;…&lt;/footer&gt;</code>', yechim: sahifa('<header>Maktab</header><main>Yangiliklar</main><footer>© 2026</footer>') }
    ] }
  ] }

] },

/* ===================== CSS ===================== */
{ nomi: 'CSS: sahifani bezash', mavzular: [

{ id: 'css-kirish', nomi: 'CSS nima va qanday ulanadi', qisqa: 'Qoida tuzilishi va CSS ni ulashning 3 usuli.', yopiq: true },

{ id: 'css-selektor', nomi: 'Selektorlar', qisqa: 'Teg, class va id selektorlari, guruhlash.', yopiq: true },

{ id: 'css-rang', nomi: 'Ranglar va fon', qisqa: 'color, background-color, rang nomlari, #hex va rgb.', yopiq: true },

{ id: 'css-matn', nomi: 'Matn va shrift', qisqa: 'font-size, font-family, font-weight, text-align.', yopiq: true },

{ id: 'css-box', nomi: 'Box model', qisqa: 'content, padding, border, margin — elementning qutisi.', yopiq: true },

{ id: 'css-flex', nomi: 'Flexbox: elementlarni qatorlash', qisqa: 'display: flex, justify-content, align-items, gap.', yopiq: true }

] },

/* ===================== JavaScript ===================== */
{ nomi: 'JavaScript bilan tanishuv', mavzular: [

{ id: 'js-kirish', nomi: 'JavaScript asoslari', qisqa: 'O‘zgaruvchilar, chiqarish, shart va sahifani o‘zgartirish.', yopiq: true }

] }

] };
})();
