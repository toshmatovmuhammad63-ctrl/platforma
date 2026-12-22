/* «Kichiklar uchun» kursi: qisqa darslar, rasmli va o‘yinli mashqlar.
   Sanoq, hisob va naqsh savollarining javobi kodda hisoblanadi (sanoqSavol, qoshSavol, ayirSavol, naqshSavol).
   Mashq turlari: rasm, saralash, tartib, sichqon, tugma, yol, xotira — js/ilova.js da. */
(function () {
var T = function (s, v, j, i) { return { s: s, v: v, j: j, i: i }; };
var F = function (s, j, i) { return { s: s, j: j, i: i }; };
function em(t) { return '<span class="em">' + t + '</span>'; }
function kat(t) { return '<span class="em kat">' + t + '</span>'; }

/* 1-variant doim to‘g‘ri, sahifada variantlar aralashtiriladi */
function R(s, v, i) { return T(s, v, 0, i); }
function RE(s, v, i) { return T(s, v.map(em), 0, i); }

/* naqsh: qolip takrorlanadi, n ta element ko‘rsatiladi, keyingisi so‘raladi */

function rasm(id, nomi, s) { return { id: id, tur: 'rasm', nomi: nomi, savollar: s }; }
function tf(id, nomi, s) { return { id: id, tur: 'tf', nomi: nomi, savollar: s }; }
function sar(id, nomi, savol, g, n) { return { id: id, tur: 'saralash', nomi: nomi, savol: savol, guruhlar: g, narsalar: n.map(function (x) { return [kat(x[0]) + (x[1] ? '<span>' + x[1] + '</span>' : ''), x[2], x[3] || (x[1] || x[0]) + ' — ' + g[x[2]] + '.']; }) }; }
function oy(id, tur, nomi, v) { return { id: id, tur: tur, nomi: nomi, vazifalar: v }; }
function xot(id, nomi, s, j) { return oy(id, 'xotira', nomi, j.map(function (x) { return { s: s, juftlar: x }; })); }
function ikki(a) { return a.map(function (x) { return [x, x]; }); }
function mos(id, nomi, j) { return { id: id, tur: 'moslash', nomi: nomi, juftlar: j.map(function (x) { return [em(x[0]), x[1]]; }) }; }

PLATFORMA.mazmun['kichiklar'] = { bolimlar: [

/* ===================== 1 ===================== */
{ nomi: 'Kompyuter bilan tanishamiz', mavzular: [

{ id: 'k-qismlar', nomi: 'Kompyuter qismlari', qisqa: 'Monitor, klaviatura, sichqoncha.',
  dars: [
    { s: 'Bu — kompyuter', m: kat('🖥️⌨️🖱️') + '<p><b>Monitor</b>da rasm ko‘ramiz.</p><p><b>Klaviatura</b>da harf yozamiz.</p><p><b>Sichqoncha</b> bilan bosamiz.</p>', t: T('Harf yozamiz: qaysi biri bilan?', ['🖥️ Monitor', '⌨️ Klaviatura'], 1, 'Klaviaturada harflar bor.') },
    { s: 'Yana nimalar bor', m: kat('🖨️🎧') + '<p><b>Printer</b> qog‘ozga chiqaradi.</p><p><b>Quloqchin</b>da ovoz eshitamiz.</p>', q: 'Har bir qismning o‘z ishi bor.', t: T('Rasmni qog‘ozga nima chiqaradi?', ['🖨️ Printer', '🎧 Quloqchin'], 0, 'Printer qog‘ozga chiqaradi.') }
  ],
  amaliyotlar: [
    rasm('top', 'Rasmini toping', [
      RE('Sichqoncha qaysi?', ['🖱️', '⌨️', '🖥️', '🖨️'], 'Kompyuter sichqonchasi.'), RE('Klaviatura qaysi?', ['⌨️', '🖱️', '🎧', '🖥️'], 'Tugmalari ko‘p.'),
      RE('Monitor qaysi?', ['🖥️', '🖨️', '⌨️', '🎧'], 'Ekrani bor.'), RE('Printer qaysi?', ['🖨️', '🖥️', '🖱️', '🎧'], 'Qog‘ozga chiqaradi.'), RE('Quloqchin qaysi?', ['🎧', '🖱️', '⌨️', '🖨️'], 'Quloqqa taqamiz.') ]),
    rasm('vazifa', 'Bu nima qiladi?', [
      R(kat('⌨️') + 'Bu bilan nima qilamiz?', ['Harf yozamiz', 'Ovoz eshitamiz', 'Qog‘ozga chiqaramiz'], 'Klaviaturada harf yozamiz.'), R(kat('🎧') + 'Bu bilan nima qilamiz?', ['Ovoz eshitamiz', 'Harf yozamiz', 'Rasm ko‘ramiz'], 'Quloqchinda ovoz eshitamiz.'),
      R(kat('🖥️') + 'Bu bilan nima qilamiz?', ['Rasm ko‘ramiz', 'Ovoz yozamiz', 'Qog‘ozga chiqaramiz'], 'Monitorda rasm ko‘ramiz.'), R(kat('🖨️') + 'Bu nima qiladi?', ['Qog‘ozga chiqaradi', 'Harf yozadi', 'Musiqa chaladi'], 'Printer qog‘ozga chiqaradi.'), R(kat('🖱️') + 'Bu bilan nima qilamiz?', ['Ekrandagi narsani bosamiz', 'Suhbatlashamiz', 'Rasmga olamiz'], 'Sichqoncha bilan bosamiz.') ]),
    mos('moslash', 'Nomini toping', [['🖥️', 'Monitor'], ['⌨️', 'Klaviatura'], ['🖱️', 'Sichqoncha'], ['🖨️', 'Printer'], ['🎧', 'Quloqchin']]),
    xot('xotira', 'Juftini toping', 'Bir xil rasmlarni toping.', [ikki(['🖥️', '⌨️', '🖱️', '🖨️']), ikki(['🖥️', '⌨️', '🖱️', '🖨️', '🎧', '📷'])])
  ] },

{ id: 'k-qurilma', nomi: 'Qurilmalar atrofimizda', qisqa: 'Telefon, planshet, noutbuk va boshqalar.',
  dars: [
    { s: 'Kompyuter har xil bo‘ladi', m: kat('💻📱🖥️') + '<p><b>Noutbuk</b> yig‘iladi, uni olib yurish oson.</p><p><b>Telefon</b> cho‘ntakka sig‘adi. U ham kichik kompyuter.</p>', t: T('Qaysi biri cho‘ntakka sig‘adi?', ['📱 Telefon', '🖥️ Katta kompyuter'], 0, 'Telefon kichkina.') },
    { s: 'Elektr bilan ishlaydi', m: kat('🔌') + '<p>Kompyuter <b>elektr</b> bilan ishlaydi. Telefon va noutbukda <b>batareya</b> bor, uni quvvatlaymiz.</p>', q: 'Rozetka va simga o‘zimiz tegmaymiz — kattalarni chaqiramiz.', t: T('Rozetkaga kim ulaydi?', ['Kattalar', 'Kichkintoylar'], 0, 'Tok xavfli — kattalar ulaydi.') }
  ],
  amaliyotlar: [
    sar('elektr', 'Elektr kerakmi?', 'Ishlashi uchun elektr yoki batareya kerakmi?', ['Kerak', 'Kerak emas'], [['📱', 'Telefon', 0], ['📖', 'Kitob', 1], ['💻', 'Noutbuk', 0], ['✏️', 'Qalam', 1], ['📺', 'Televizor', 0], ['⚽', 'Koptok', 1], ['🔦', 'Fonar', 0], ['✂️', 'Qaychi', 1]]),
    rasm('qaysi', 'Qaysi biri?', [RE('Rasmga olamiz. Nima bilan?', ['📷', '✏️', '📖', '⚽'], 'Fotoapparat bilan.'), RE('Buvimga qo‘ng‘iroq qilamiz. Nima bilan?', ['📱', '🖨️', '📖', '🎒'], 'Telefon bilan.'), RE('Yig‘ma kompyuter qaysi?', ['💻', '🖨️', '📻', '⏰'], 'Noutbuk yig‘iladi.'), RE('Multfilm ko‘ramiz. Qayerda?', ['📺', '📻', '⏰', '🔦'], 'Televizorda.'), RE('Vaqtni nimadan bilamiz?', ['⏰', '🎧', '🔌', '⚽'], 'Soatdan.')]),
    tf('tf', 'To‘g‘rimi?', [F('Telefon ham kichik kompyuter.', true, 'Ha, uning ichida ham dasturlar bor.'), F('Noutbukni olib yurish mumkin.', true, 'U yig‘iladi va yengil.'), F('Televizor elektrsiz ishlaydi.', false, 'Televizorga elektr kerak.'), F('Rozetkaga ruchka tiqsa bo‘ladi.', false, 'Aslo! Tok urishi mumkin.')])
  ] },

{ id: 'k-qoida', nomi: 'Kompyuter xonasi qoidalari', qisqa: 'To‘g‘ri o‘tiramiz, ko‘zimizni asraymiz.',
  dars: [
    { s: 'To‘g‘ri o‘tiramiz', m: kat('💺🖥️') + '<ul><li>Orqamiz tik.</li><li>Oyog‘imiz yerda.</li><li>Ekrandan bir qo‘l uzoqda.</li></ul>', q: 'Ekranga juda yaqin kelmaymiz.', t: T('Ekrandan qancha uzoqda o‘tiramiz?', ['Bir qo‘l', 'Bir barmoq'], 0, 'Bir qo‘l uzunligi — ko‘zga yaxshi.') },
    { s: 'Ko‘z dam olsin', m: kat('👀🌳') + '<p>Biroz ishladik — <b>dam olamiz</b>. Derazadan uzoqqa qaraymiz, turib cho‘zilamiz.</p>', t: T('Ko‘zimiz charchadi. Nima qilamiz?', ['Yana yaqinroq kelamiz', 'Dam olamiz'], 1, 'Dam olish kerak.') },
    { s: 'Ovqat va suv — uzoqda', m: kat('🥤🍪') + '<p>Suv to‘kilsa, kompyuter buziladi. Uvoq klaviaturaga kiradi.</p><p>Kompyuter yonida <b>yemaymiz va ichmaymiz</b>.</p>', t: T('Suvni qayerga qo‘yamiz?', ['Klaviatura yoniga', 'Kompyuterdan uzoqqa'], 1, 'Suv to‘kilib ketmasin.') }
  ],
  amaliyotlar: [
    sar('mumkin', 'Mumkinmi?', 'Kompyuter xonasida shunday qilsa bo‘ladimi?', ['Mumkin', 'Mumkin emas'], [['🧼', 'Qo‘lni yuvib kelish', 0], ['🥤', 'Klaviatura yonida sharbat ichish', 1], ['🏃', 'Xonada yugurish', 1], ['🙋', 'Ustozdan so‘rash', 0], ['🔌', 'Simlarni tortish', 1], ['💺', 'Tik o‘tirish', 0], ['🍪', 'Pechenye yeyish', 1], ['🤫', 'Sekin gapirish', 0]]),
    tf('tf', 'To‘g‘rimi?', [F('Ekranga burnimizni tegizib o‘tiramiz.', false, 'Bir qo‘l uzoqda o‘tiramiz.'), F('Ko‘zimizga dam beramiz.', true, 'Uzoqqa qarab dam olamiz.'), F('Ho‘l qo‘l bilan kompyuterga tegmaymiz.', true, 'Suv va tok — xavfli.'), F('Kompyuter buzilsa, o‘zimiz ochib ko‘ramiz.', false, 'Ustozni chaqiramiz.'), F('Klaviatura tugmalarini urib bosamiz.', false, 'Yengil bosamiz.')]),
    rasm('nima', 'Nima qilamiz?', [R(kat('💦') + 'Stolga suv to‘kildi.', ['Kattalarni chaqiramiz', 'O‘zimiz simni sug‘uramiz', 'Hech kimga aytmaymiz'], 'Suv va tok — xavfli, kattalar yordam beradi.'), R(kat('👀') + 'Ko‘z charchadi.', ['Uzoqqa qaraymiz', 'Yaqinroq kelamiz', 'Chiroqni o‘chiramiz'], 'Ko‘z dam oladi.'), R(kat('🖐️') + 'Qo‘l iflos.', ['Yuvamiz', 'Klaviaturaga artamiz', 'Shunday ishlayveramiz'], 'Toza qo‘l bilan ishlaymiz.'), R(kat('❓') + 'Tushunmadik.', ['Ustozdan so‘raymiz', 'Hamma tugmani bosamiz', 'Ketib qolamiz'], 'So‘rash — yaxshi odat.')]),
    oy('tartib', 'tartib', 'Darsga tayyorlanamiz', [{ s: 'Tartib bilan bosing: kompyuter darsi.', q: ['🧼 Qo‘l yuvamiz', '💺 O‘tiramiz', '🔘 Kompyuterni yoqamiz', '🎨 Ishlaymiz'], i: 'Ana shunday tartib bilan.' }, { s: 'Dars tugadi. Tartib bilan bosing.', q: ['💾 Ishni saqlaymiz', '⏻ Kompyuterni o‘chiramiz', '💺 Stulni joyiga qo‘yamiz'], i: 'Avval saqlaymiz, keyin o‘chiramiz.' }])
  ] },

{ id: 'k-yoqish', nomi: 'Yoqamiz va o‘chiramiz', qisqa: 'Kompyuterni to‘g‘ri yoqish va o‘chirish.',
  dars: [
    { s: 'Yoqish', m: kat('🔘➡️🖥️') + '<p>Yoqish tugmasini <b>bir marta</b> bosamiz va kutamiz.</p>', t: T('Tugmani necha marta bosamiz?', ['Bir marta', 'O‘n marta'], 0, 'Bir marta bosib, kutamiz.') },
    { s: 'Ish stoli', m: kat('🗂️🗑️') + '<p>Kompyuter yongach, <b>ish stoli</b> chiqadi. Undagi kichik rasmchalar — <b>belgilar</b>. Belgini ochsak, dastur ishlaydi.</p>', t: T('Ekrandagi kichik rasmchalar nima deyiladi?', ['Belgilar', 'Tugmachalar'], 0, 'Belgi dasturni ochadi.') },
    { s: 'O‘chirish', m: kat('💾➡️⏻') + '<p>Avval ishimizni <b>saqlaymiz</b>. Keyin ekrandagi menyudan o‘chiramiz. Simni sug‘urmaymiz!</p>', q: 'Avval saqlaymiz, keyin o‘chiramiz.', t: T('Birinchi nima qilamiz?', ['Simni sug‘uramiz', 'Ishni saqlaymiz'], 1, 'Aks holda ish yo‘qoladi.') }
  ],
  amaliyotlar: [
    oy('tartib', 'tartib', 'Tartibga soling', [{ s: 'Kompyuterni yoqib, rasm chizamiz.', q: ['🔘 Yoqamiz', '⏳ Kutamiz', '🖱️ Belgini ochamiz', '🎨 Rasm chizamiz'] }, { s: 'Kompyuterni o‘chiramiz.', q: ['💾 Saqlaymiz', '✖️ Dasturni yopamiz', '⏻ O‘chiramiz'] }]),
    tf('tf', 'To‘g‘rimi?', [F('Kompyuterni simini tortib o‘chiramiz.', false, 'Menyudan o‘chiramiz.'), F('Yoqish tugmasini bir marta bosamiz.', true, 'Keyin kutamiz.'), F('Ishni saqlamasdan o‘chirsak, u yo‘qolishi mumkin.', true, 'Shuning uchun avval saqlaymiz.'), F('Belgini ochsak, dastur ishga tushadi.', true, 'Har belgi — bitta dastur yoki fayl.')]),
    rasm('belgi', 'Belgilar', [RE('Keraksiz fayllar qayerga tushadi?', ['🗑️', '📁', '🔍', '🏠'], 'Savatga.'), RE('Fayllarni qayerga solamiz?', ['📁', '🔊', '✖️', '⏻'], 'Papkaga.'), RE('Qidirish belgisi qaysi?', ['🔍', '🗑️', '🔊', '🖨️'], 'Lupa — qidirish.'), RE('Ovoz belgisi qaysi?', ['🔊', '🔍', '📁', '✖️'], 'Karnay — ovoz.'), RE('Saqlash belgisi qaysi?', ['💾', '🗑️', '🔊', '🔍'], 'Disketa — saqlash belgisi.')]),
    xot('xotira', 'Belgilar juftligi', 'Bir xil belgilarni toping.', [ikki(['🗑️', '📁', '🔍', '🔊', '💾', '🖨️'])])
  ] }
] },

/* ===================== 2 ===================== */
{ nomi: 'Sichqoncha bilan ishlaymiz', mavzular: [

{ id: 'k-bosish', nomi: 'Bir marta bosamiz', qisqa: 'Sichqonchani ushlash va chap tugma.', yopiq: true },

{ id: 'k-ikki', nomi: 'Ikki marta bosamiz', qisqa: 'Belgini ochish uchun tez-tez bosish.', yopiq: true },

{ id: 'k-sudrash', nomi: 'Sudraymiz', qisqa: 'Narsani ushlab, boshqa joyga olib borish.', yopiq: true },

{ id: 'k-ong', nomi: 'O‘ng tugma va g‘ildirak', qisqa: 'Menyu ochish va sahifani aylantirish.', yopiq: true }
] },

/* ===================== 3 ===================== */
{ nomi: 'Klaviatura bilan ishlaymiz', mavzular: [

{ id: 'k-harflar', nomi: 'Harflarni topamiz', qisqa: 'Klaviaturadan harf qidirish.', yopiq: true },

{ id: 'k-raqamlar', nomi: 'Raqamlarni bosamiz', qisqa: 'Yuqoridagi raqamlar qatori.', yopiq: true },

{ id: 'k-maxsus', nomi: 'Muhim tugmalar', qisqa: 'Probel, Enter, Backspace va strelkalar.', yopiq: true },

{ id: 'k-sozlar', nomi: 'Birinchi so‘zlarimiz', qisqa: 'Qisqa so‘z va gaplar yozamiz.', yopiq: true }
] },

/* ===================== 4 ===================== */
{ nomi: 'Ranglar, shakllar va sonlar', mavzular: [

{ id: 'k-ranglar', nomi: 'Ranglar', qisqa: 'Ranglarni taniymiz va aralashtiramiz.', yopiq: true },

{ id: 'k-shakllar', nomi: 'Shakllar', qisqa: 'Doira, kvadrat, uchburchak, to‘rtburchak.', yopiq: true },

{ id: 'k-sanoq', nomi: 'Sanaymiz', qisqa: '1 dan 10 gacha sanoq.', yopiq: true },

{ id: 'k-taqqos', nomi: 'Ko‘p va kam, katta va kichik', qisqa: 'Narsalarni taqqoslaymiz.', yopiq: true },

{ id: 'k-hisob', nomi: 'Qo‘shamiz va ayiramiz', qisqa: '10 ichida rasmli hisob.', yopiq: true }
] },

/* ===================== 5 ===================== */
{ nomi: 'O‘ylaymiz va topamiz', mavzular: [

{ id: 'k-naqsh', nomi: 'Naqshni davom ettiramiz', qisqa: 'Nima takrorlanyapti?', yopiq: true },

{ id: 'k-ortiqcha', nomi: 'Ortiqchasini topamiz', qisqa: 'Qaysi biri boshqalariga o‘xshamaydi?', yopiq: true },

{ id: 'k-saralash', nomi: 'Guruhlarga ajratamiz', qisqa: 'O‘xshash narsalarni birga qo‘yamiz.', yopiq: true },

{ id: 'k-xotira', nomi: 'Xotira mashqlari', qisqa: 'Eslab qolamiz va juftini topamiz.', yopiq: true }
] },

/* ===================== 6 ===================== */
{ nomi: 'Birinchi algoritmlar', mavzular: [

{ id: 'k-tartib', nomi: 'Avval nima, keyin nima', qisqa: 'Ishni tartib bilan bajaramiz.', yopiq: true },

{ id: 'k-robot', nomi: 'Robotga yo‘l ko‘rsatamiz', qisqa: 'Strelkalar bilan buyruq beramiz.', yopiq: true },

{ id: 'k-yulduz', nomi: 'Yulduz yig‘amiz', qisqa: 'Uzunroq yo‘l va topshiriqlar.', yopiq: true },

{ id: 'k-xato', nomi: 'Xatoni topamiz', qisqa: 'Noto‘g‘ri buyruqni tuzatamiz.', yopiq: true }
] },

/* ===================== 7 ===================== */
{ nomi: 'Xavfsiz va odobli bo‘lamiz', mavzular: [

{ id: 'k-sir', nomi: 'Mening sirlarim', qisqa: 'Internetda nimani aytmaymiz.', yopiq: true },

{ id: 'k-odob', nomi: 'Internetda odob', qisqa: 'Yaxshi so‘z va yaxshi ish.', yopiq: true },

{ id: 'k-vaqt', nomi: 'Ekran va dam olish', qisqa: 'O‘yin, sport va uyqu vaqti.', yopiq: true }
] }
] };
})();
