/* «Scratch va LOGO» kursi.
   logo('REPEAT 4 [FD 60 RT 90]') — buyruqlar bo‘yicha rasmni brauzerning o‘zi chizadi, shuning uchun rasm va kod doim mos keladi.
   Scratch bloklari: b('harakat', '10 qadam yur'), skript(...), takror('10 marta takrorla', ...) */
(function () {
var T = function (s, v, j, i) { return { s: s, v: v, j: j, i: i }; };
var F = function (s, j, i) { return { s: s, j: j, i: i }; };

/* LOGO rasmini js/logo.js chizadi */
function logo(k, o) { return LOGO.svg(k, o); }
function kod(k) { return '<code>' + k + '</code>'; }

/* ---------- Scratch bloklari ---------- */

function q(v) { return '<i>' + v + '</i>'; }

PLATFORMA.mazmun['scratch-logo'] = { bolimlar: [

/* ===================== 1-bo‘lim: LOGO ===================== */
{ nomi: 'LOGO: toshbaqa grafikasi', mavzular: [

{ id: 'logo-asos', nomi: 'LOGO va toshbaqa', qisqa: 'Toshbaqani yurgizish va burish: FD, BK, RT, LT.',
  dars: [
    { s: 'Toshbaqa nima',
      m: '<p><b>LOGO</b> — bolalar uchun yaratilgan dasturlash tili. Unda ekranda <b>toshbaqa</b> bor. Toshbaqa buyruq bilan yuradi va orqasidan chiziq qoldiradi.</p><p>Boshida toshbaqa ekran <b>markazida</b> turadi va <b>yuqoriga</b> qarab turadi.</p>',
      t: T('Boshida toshbaqa qayoqqa qarab turadi?', ['O‘ngga', 'Yuqoriga', 'Pastga'], 1, 'Boshlang‘ich holat: markazda, yuqoriga qarab.') },
    { s: 'Yurish: FD va BK',
      m: '<ul><li>' + kod('FD 100') + ' (forward) — toshbaqa qarab turgan tomoniga <b>100 qadam oldinga</b> yuradi.</li><li>' + kod('BK 50') + ' (back) — <b>50 qadam orqaga</b> yuradi, lekin yuzi o‘sha tomonda qoladi.</li></ul>',
      r: logo('FD 80'),
      t: T('Toshbaqa ' + kod('FD 60') + ' dan keyin ' + kod('BK 60') + ' bajardi. U qayerda?', ['Boshlagan joyida', '120 qadam oldinda', '60 qadam oldinda'], 0, '60 oldinga, 60 orqaga — joyiga qaytdi.') },
    { s: 'Burilish: RT va LT',
      m: '<ul><li>' + kod('RT 90') + ' (right) — toshbaqa joyida turib <b>o‘ngga 90°</b> buriladi.</li><li>' + kod('LT 90') + ' (left) — <b>chapga 90°</b> buriladi.</li></ul><p>Burilish chiziq chizmaydi, faqat yo‘nalishni o‘zgartiradi. Burchak gradusda yoziladi.</p>',
      r: logo('FD 60 RT 90 FD 60'),
      q: 'FD — oldinga, BK — orqaga, RT — o‘ngga burilish, LT — chapga burilish.',
      t: T('Rasmda nima chizilgan? Toshbaqa ' + kod('FD 60 RT 90 FD 60') + ' bajardi.', ['Yuqoriga, keyin o‘ngga chiziq', 'Yuqoriga, keyin chapga chiziq', 'Bitta to‘g‘ri chiziq'], 0, 'Avval yuqoriga yurdi, o‘ngga burildi va yana yurdi.') },
    { s: 'Burilishlarni qo‘shish',
      m: '<p>Ketma-ket burilishlar qo‘shiladi: ' + kod('RT 90 RT 90') + ' — jami 180°, toshbaqa endi pastga qaraydi.</p><p>' + kod('RT') + ' qo‘shadi, ' + kod('LT') + ' ayiradi: ' + kod('RT 90 LT 30') + ' = o‘ngga 60°.</p><p>' + kod('RT 360') + ' — toshbaqa to‘liq aylanib, yana o‘sha tomonga qaraydi.</p>',
      q: 'RT 360 — to‘liq aylanish. RT 180 — teskari tomonga qarash.',
      t: T('' + kod('RT 120 LT 30') + ' dan keyin toshbaqa o‘ngga necha gradus burilgan?', ['150°', '90°', '30°'], 1, '120 − 30 = 90.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'FD, BK, RT, LT: test', savollar: [
      T('Toshbaqani 70 qadam oldinga yurgizadigan buyruq?', [kod('BK 70'), kod('FD 70'), kod('RT 70'), kod('LT 70')], 1, 'FD — oldinga.'),
      T('Toshbaqani chapga 45° burish?', [kod('RT 45'), kod('LT 45'), kod('FD 45'), kod('BK 45')], 1, 'LT — chapga.'),
      T('' + kod('RT 90 RT 90') + ' dan keyin toshbaqa qayoqqa qaraydi?', ['Yuqoriga', 'Pastga', 'O‘ngga', 'Chapga'], 1, '90 + 90 = 180° — teskari tomonga, ya’ni pastga.'),
      T('' + kod('LT 90') + ' dan keyin toshbaqa qayoqqa qaraydi? (boshida yuqoriga qaragan)', ['O‘ngga', 'Chapga', 'Pastga', 'Yuqoriga'], 1, 'Yuqoridan chapga 90° — chapga.'),
      T('' + kod('FD 100 BK 40') + ' — toshbaqa boshlang‘ich joydan qancha uzoqda?', ['140', '60', '40', '100'], 1, '100 − 40 = 60 qadam oldinda.'),
      T('Qaysi buyruq chiziq chizmaydi?', [kod('FD 50'), kod('BK 50'), kod('RT 50'), 'Hammasi chizadi'], 2, 'Burilish faqat yo‘nalishni o‘zgartiradi.'),
      T('' + kod('RT 200 LT 20') + ' bilan bir xil natija beradigan buyruq?', [kod('RT 180'), kod('RT 220'), kod('LT 180'), kod('RT 20')], 0, '200 − 20 = 180. (RT 180 va LT 180 ham bir xil yo‘nalish beradi, lekin javob RT 180.)'),
      T('Toshbaqa ' + kod('FD 50 RT 90 FD 50 RT 90 FD 50') + ' bajardi. Nechta chiziq chizildi?', ['2', '3', '4', '5'], 1, 'Uchta FD — uchta chiziq.')
    ] },
    { id: 'rasm', tur: 'test', nomi: 'Rasmga qarab toping', savollar: [
      T('Qaysi kod bu rasmni chizadi?' + logo('FD 60 RT 90 FD 60'), [kod('FD 60 RT 90 FD 60'), kod('FD 60 LT 90 FD 60'), kod('FD 60 FD 60'), kod('RT 90 FD 60 FD 60')], 0, 'Yuqoriga, so‘ng o‘ngga burilib yana 60.'),
      T('Qaysi kod bu rasmni chizadi?' + logo('FD 60 LT 90 FD 40'), [kod('FD 60 RT 90 FD 40'), kod('FD 60 LT 90 FD 40'), kod('FD 40 LT 90 FD 60'), kod('BK 60 LT 90 FD 40')], 1, 'Yuqoriga 60, chapga burilib 40.'),
      T('Qaysi kod bu rasmni chizadi?' + logo('RT 90 FD 80'), [kod('FD 80'), kod('LT 90 FD 80'), kod('RT 90 FD 80'), kod('RT 180 FD 80')], 2, 'Avval o‘ngga burildi, keyin yurdi — gorizontal chiziq o‘ngga.'),
      T('' + kod('FD 50 RT 90 FD 50 RT 90 FD 50') + ' qaysi rasm?', [logo('FD 50 RT 90 FD 50 RT 90 FD 50'), logo('FD 50 LT 90 FD 50 LT 90 FD 50'), logo('FD 50 RT 90 FD 50'), logo('REPEAT 4 [FD 50 RT 90]')], 0, 'Uch tomon, ikkalasi ham o‘ngga burilish.')
    ] }
  ] },

{ id: 'logo-pero', nomi: 'Pero va ekran buyruqlari', qisqa: 'PU, PD, HOME, CS, HT, ST — chizmasdan yurish va tozalash.',
  dars: [
    { s: 'Pero: PU va PD',
      m: '<p>Toshbaqaning «qalami» <b>pero</b> deyiladi.</p><ul><li>' + kod('PU') + ' (pen up) — peroni <b>ko‘taradi</b>: toshbaqa yuradi, lekin chiziq chizmaydi.</li><li>' + kod('PD') + ' (pen down) — peroni <b>tushiradi</b>: yana chiza boshlaydi.</li></ul>',
      r: logo('FD 30 PU FD 20 PD FD 30'),
      t: T('' + kod('FD 30 PU FD 20 PD FD 30') + ' — nechta chiziq ko‘rinadi?', ['1', '2', '3'], 1, 'O‘rtadagi 20 qadam pero ko‘tarilgan holda — chizilmaydi.') },
    { s: 'Uzuq chiziq',
      m: '<p>PU va PD ni almashtirib, <b>uzuq (punktir) chiziq</b> chizamiz:</p><pre class="kod">REPEAT 4 [FD 15 PU FD 10 PD]</pre><p>Har aylanishda bitta chiziqcha va bitta bo‘shliq — jami 4 ta chiziqcha.</p>',
      r: logo('REPEAT 4 [FD 15 PU FD 10 PD]'),
      q: 'Chiziqlarni sanash: faqat pero tushirilgan (PD) holdagi FD lar sanaladi.',
      t: T('' + kod('REPEAT 6 [FD 10 PU FD 5 PD]') + ' — nechta chiziqcha?', ['6', '12', '5'], 0, 'Har aylanishda bitta chiziqcha: 6 ta.') },
    { s: 'HOME — uyga qaytish',
      m: '<p>' + kod('HOME') + ' — toshbaqani markazga qaytaradi va yana <b>yuqoriga</b> qaratadi.</p><p>Diqqat: agar pero tushirilgan bo‘lsa, toshbaqa markazga qaytayotganda <b>chiziq chizadi</b>!</p>',
      r: logo('FD 60 RT 90 FD 60 HOME'),
      q: 'HOME pero tushirilgan holda chiziq chizadi. Chizmasin desangiz, avval PU bering.',
      t: T('' + kod('FD 60 RT 90 FD 60 HOME') + ' — qanday shakl hosil bo‘ladi?', ['Uchburchak', 'Kvadrat', 'Ikkita chiziq'], 0, 'HOME uchinchi tomonni chizib, uchburchakni yopadi.') },
    { s: 'CS, HT, ST',
      m: '<ul><li>' + kod('CS') + ' (clear screen) — ekranni tozalaydi va toshbaqani markazga qaytaradi.</li><li>' + kod('HT') + ' (hide turtle) — toshbaqani <b>yashiradi</b> (chizish davom etadi).</li><li>' + kod('ST') + ' (show turtle) — toshbaqani yana <b>ko‘rsatadi</b>.</li></ul>',
      t: T('Rasm tayyor, toshbaqa xalaqit bermasin. Qaysi buyruq?', [kod('CS'), kod('HT'), kod('PU')], 1, 'HT toshbaqani yashiradi, rasm qoladi. CS esa rasmni o‘chiradi.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Pero va ekran: test', savollar: [
      T('Chizmasdan yurish uchun avval qaysi buyruq beriladi?', [kod('PD'), kod('PU'), kod('ST'), kod('HOME')], 1, 'PU — pero ko‘tariladi.'),
      T('Ekranni tozalovchi buyruq?', [kod('HT'), kod('CS'), kod('PD'), kod('BK')], 1, 'CS — clear screen.'),
      T('Yashirilgan toshbaqani ko‘rsatish?', [kod('ST'), kod('HT'), kod('PU'), kod('CS')], 0, 'ST — show turtle.'),
      T('' + kod('FD 40 PU FD 40 PD FD 40') + ' — chizilgan chiziqlar umumiy uzunligi?', ['120', '80', '40', '160'], 1, 'Faqat ikkita FD 40 chiziladi: 80.'),
      T('' + kod('PU FD 50 PD HOME') + ' — nima chiziladi?', ['Hech narsa', '50 lik chiziq', '100 lik chiziq', 'Uchburchak'], 1, 'Oldinga chizmasdan yurdi, PD dan keyin HOME qaytishda 50 lik chiziq chizdi.'),
      T('' + kod('PU FD 50 HOME') + ' — nima chiziladi?', ['Hech narsa', '50 lik chiziq', '100 lik chiziq', 'Nuqta'], 0, 'Pero ko‘tarilgan, HOME ham chizmaydi.'),
      T('' + kod('REPEAT 5 [FD 10 PU FD 10 PD]') + ' — nechta chiziqcha?', ['10', '5', '4', '20'], 1, 'Har aylanishda bitta: 5 ta.'),
      T('HOME dan keyin toshbaqa qayoqqa qaraydi?', ['Avvalgi tomonga', 'Yuqoriga', 'O‘ngga', 'Pastga'], 1, 'HOME yo‘nalishni ham boshlang‘ich holatga qaytaradi.')
    ] },
    { id: 'tf', tur: 'tf', nomi: 'To‘g‘rimi yoki noto‘g‘rimi?', savollar: [
      F('HT buyrug‘idan keyin toshbaqa chizishni to‘xtatadi.', false, 'HT faqat toshbaqani yashiradi, chizish davom etadi. Chizmaslik uchun PU kerak.'),
      F('PU dan keyin FD chiziq chizmaydi.', true, 'Pero ko‘tarilgan.'),
      F('Pero tushirilgan holda HOME chiziq chizadi.', true, 'Toshbaqa markazga qaytguncha chiziq qoldiradi.'),
      F('CS rasmni o‘chiradi.', true, 'CS — ekranni tozalash.'),
      F('PD — toshbaqani yashirish buyrug‘i.', false, 'PD — peroni tushirish.')
    ] }
  ] },

{ id: 'logo-repeat', nomi: 'REPEAT — takrorlash', qisqa: 'Bir xil buyruqlarni ko‘p marta bajarish va chiziqlarni sanash.',
  dars: [
    { s: 'Nima uchun takrorlash',
      m: '<p>Kvadrat chizish uchun 8 ta buyruq kerak:</p><pre class="kod">FD 80 RT 90 FD 80 RT 90 FD 80 RT 90 FD 80 RT 90</pre><p>Bu yerda <code>FD 80 RT 90</code> <b>4 marta</b> takrorlangan. Uni qisqa yozamiz:</p><pre class="kod">REPEAT 4 [FD 80 RT 90]</pre>',
      r: logo('REPEAT 4 [FD 80 RT 90]'),
      q: 'REPEAT n [ buyruqlar ] — qavs ichidagi buyruqlar n marta bajariladi.',
      t: T('' + kod('REPEAT 3 [FD 50 RT 90]') + ' — necha marta FD 50 bajariladi?', ['1', '3', '4'], 1, 'Qavs ichidagisi 3 marta bajariladi.') },
    { s: 'Chiziqlarni sanash',
      m: '<p>Chiziqlar soni = <b>takrorlash soni × qavs ichidagi FD lar soni</b> (pero tushirilgan bo‘lsa).</p><p>' + kod('REPEAT 5 [FD 20 RT 90 FD 20 LT 90]') + ' — qavs ichida 2 ta FD, 5 marta: 10 ta chiziq.</p>',
      r: logo('REPEAT 5 [FD 20 RT 90 FD 20 LT 90]'),
      t: T('' + kod('REPEAT 4 [FD 30 RT 90 FD 30 LT 90]') + ' — nechta chiziq?', ['4', '8', '6'], 1, '4 × 2 = 8 ta chiziq. Bu zinapoya.') },
    { s: 'Zinapoya: burilish yig‘indisi',
      m: '<p>Zinapoyada har aylanishda ' + kod('RT 90') + ' va ' + kod('LT 90') + ' bor: jami burilish <b>0</b>. Shuning uchun toshbaqa doim bir xil tomonga qarab qoladi va shakl yopilmaydi.</p><p>Yopiq ko‘pburchakda esa jami burilish <b>360°</b> bo‘ladi.</p>',
      q: 'Yopiq shakl: jami burilish 360°. Zinapoya: jami burilish 0°.',
      t: T('' + kod('REPEAT 4 [FD 50 RT 90]') + ' da jami burilish necha gradus?', ['90°', '360°', '0°'], 1, '4 × 90 = 360 — shakl yopiladi.') },
    { s: 'Takrorlashni tekshirish',
      m: '<p>Kodni o‘qiganda shunday so‘raymiz:</p><ol><li>Necha marta takrorlanadi?</li><li>Har safar nechta chiziq chiziladi?</li><li>Har safar qancha buriladi va jami qancha?</li></ol><p>' + kod('REPEAT 2 [FD 100 RT 90 FD 50 RT 90]') + ' — 2 × 2 = 4 chiziq, 2 × 180 = 360°: to‘g‘ri to‘rtburchak.</p>',
      r: logo('REPEAT 2 [FD 100 RT 90 FD 50 RT 90]'),
      t: T('' + kod('REPEAT 2 [FD 100 RT 90 FD 50 RT 90]') + ' qanday shakl?', ['Kvadrat', 'To‘g‘ri to‘rtburchak', 'Uchburchak'], 1, 'Tomonlar 100 va 50 — to‘g‘ri to‘rtburchak.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'REPEAT: test', savollar: [
      T('' + kod('REPEAT 6 [FD 20 RT 60]') + ' — nechta chiziq?', ['6', '12', '60', '3'], 0, '6 × 1 = 6.'),
      T('' + kod('REPEAT 3 [FD 40 RT 90 FD 40 LT 90]') + ' — nechta chiziq?', ['3', '6', '9', '12'], 1, '3 × 2 = 6.'),
      T('' + kod('REPEAT 4 [FD 25 RT 90]') + ' — chizilgan yo‘l uzunligi?', ['25', '50', '100', '125'], 2, '4 × 25 = 100.'),
      T('Kvadratni chizuvchi qisqa kod?', [kod('REPEAT 4 [FD 50 RT 90]'), kod('REPEAT 3 [FD 50 RT 90]'), kod('REPEAT 4 [FD 50 RT 60]'), kod('REPEAT 90 [FD 50 RT 4]')], 0, '4 tomon, har birida 90° burilish.'),
      T('' + kod('REPEAT 2 [FD 80 RT 90 FD 30 RT 90]') + ' — perimetri?', ['110', '220', '240', '160'], 1, '2 × (80 + 30) = 220.'),
      T('' + kod('REPEAT 5 [FD 10 RT 90 FD 10 LT 90]') + ' dan keyin toshbaqa qayoqqa qaraydi?', ['Yuqoriga', 'O‘ngga', 'Pastga', 'Chapga'], 0, 'Har aylanishda jami burilish 0 — yuqoriga qarab qoladi.'),
      T('' + kod('REPEAT 3 [FD 50 RT 90]') + ' qanday shakl?', ['Kvadrat', 'Ochiq shakl (3 tomon)', 'Uchburchak', 'Doira'], 1, '3 × 90 = 270° — shakl yopilmaydi, kvadratning 3 tomoni.'),
      T('' + kod('REPEAT 10 [FD 5 PU FD 5 PD]') + ' — chizilgan chiziqcha uzunligi jami?', ['100', '50', '10', '5'], 1, '10 × 5 = 50 (bo‘shliqlar sanalmaydi).')
    ] },
    { id: 'rasm', tur: 'test', nomi: 'Rasmga qarab toping', savollar: [
      T('Qaysi kod bu rasmni chizadi?' + logo('REPEAT 4 [FD 20 RT 90 FD 20 LT 90]'), [kod('REPEAT 4 [FD 20 RT 90 FD 20 LT 90]'), kod('REPEAT 4 [FD 20 RT 90]'), kod('REPEAT 8 [FD 20 RT 90 FD 20 LT 90]'), kod('REPEAT 4 [FD 20 LT 90 FD 20 RT 90]')], 0, '4 ta zina, o‘ngga ko‘tariladi.'),
      T('Qaysi kod bu rasmni chizadi?' + logo('REPEAT 2 [FD 40 RT 90 FD 80 RT 90]'), [kod('REPEAT 2 [FD 80 RT 90 FD 40 RT 90]'), kod('REPEAT 2 [FD 40 RT 90 FD 80 RT 90]'), kod('REPEAT 4 [FD 40 RT 90]'), kod('REPEAT 2 [FD 40 LT 90 FD 80 LT 90]')], 1, 'Avval yuqoriga 40 (qisqa tomon), keyin o‘ngga 80.'),
      T('' + kod('REPEAT 3 [FD 30 RT 90 FD 30 LT 90]') + ' qaysi rasm?', [logo('REPEAT 3 [FD 30 RT 90 FD 30 LT 90]'), logo('REPEAT 3 [FD 30 LT 90 FD 30 RT 90]'), logo('REPEAT 2 [FD 30 RT 90 FD 30 LT 90]'), logo('REPEAT 3 [FD 30 RT 90]')], 0, 'Uchta zina, o‘ngga.'),
      T('' + kod('REPEAT 4 [FD 15 PU FD 10 PD]') + ' qaysi rasm?', [logo('FD 100'), logo('REPEAT 4 [FD 15 PU FD 10 PD]'), logo('REPEAT 2 [FD 15 PU FD 10 PD]'), logo('REPEAT 4 [FD 15 RT 90]')], 1, '4 ta chiziqcha, orasida bo‘shliq.')
    ] }
  ] },

{ id: 'logo-kopburchak', nomi: 'Muntazam ko‘pburchaklar', qisqa: 'Burilish burchagi = 360 ÷ tomonlar soni. Yulduz va doira.',
  dars: [
    { s: 'Asosiy qoida',
      m: '<p>Muntazam ko‘pburchak (hamma tomoni teng) chizishda toshbaqa jami <b>360°</b> aylanadi. Demak har burchakdagi burilish:</p><pre class="kod">burilish = 360 ÷ tomonlar soni</pre><pre class="kod">REPEAT n [FD a RT 360/n]</pre>',
      q: 'Muntazam n-burchak: REPEAT n [FD a RT 360÷n]',
      t: T('Oltiburchak uchun burilish burchagi?', ['30°', '60°', '120°'], 1, '360 ÷ 6 = 60.') },
    { s: 'Uchburchak tuzog‘i',
      m: '<p>Teng tomonli uchburchakning ichki burchagi 60°, lekin toshbaqa <b>tashqi</b> burchakka buriladi: 360 ÷ 3 = <b>120°</b>.</p>',
      r: logo('REPEAT 3 [FD 80 RT 120]'),
      q: 'Uchburchak: RT 120 (RT 60 emas!).',
      t: T('Teng tomonli uchburchak kodi?', [kod('REPEAT 3 [FD 80 RT 60]'), kod('REPEAT 3 [FD 80 RT 120]'), kod('REPEAT 3 [FD 80 RT 90]')], 1, '360 ÷ 3 = 120.') },
    { s: 'Ko‘p tomonli shakllar',
      m: '<table><tr><th>Shakl</th><th>Kod</th></tr><tr><td>Beshburchak</td><td><code>REPEAT 5 [FD 60 RT 72]</code></td></tr><tr><td>Oltiburchak</td><td><code>REPEAT 6 [FD 50 RT 60]</code></td></tr><tr><td>Sakkizburchak</td><td><code>REPEAT 8 [FD 40 RT 45]</code></td></tr><tr><td>Doiraga yaqin</td><td><code>REPEAT 36 [FD 10 RT 10]</code></td></tr></table><p>Tomonlar qancha ko‘p bo‘lsa, shakl doiraga shuncha o‘xshaydi.</p>',
      r: logo('REPEAT 5 [FD 60 RT 72]'),
      t: T('Rasmdagi beshburchak uchun burilish?', ['RT 72', 'RT 60', 'RT 108'], 0, '360 ÷ 5 = 72.') },
    { s: 'Teskari masala va yulduz',
      m: '<p>Burchak berilsa, tomonlar soni: <b>360 ÷ burilish</b>. ' + kod('REPEAT ? [FD 50 RT 40]') + ' yopiq shakl bo‘lishi uchun 360 ÷ 40 = <b>9</b>.</p><p>Besh uchli yulduz: ' + kod('REPEAT 5 [FD 100 RT 144]') + '. Bu yerda toshbaqa 2 marta to‘liq aylanadi: 5 × 144 = 720°.</p>',
      r: logo('REPEAT 5 [FD 100 RT 144]'),
      q: 'Tomonlar soni = 360 ÷ burilish. Yulduz: REPEAT 5 [FD a RT 144].',
      t: T('' + kod('REPEAT ? [FD 30 RT 30]') + ' yopiq shakl bo‘lishi uchun ? o‘rniga nima yoziladi?', ['10', '12', '30'], 1, '360 ÷ 30 = 12.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Ko‘pburchaklar: test', savollar: [
      T('Sakkizburchak uchun burilish burchagi?', ['45°', '60°', '40°', '135°'], 0, '360 ÷ 8 = 45.'),
      T('To‘qqizburchak uchun burilish burchagi?', ['36°', '40°', '45°', '30°'], 1, '360 ÷ 9 = 40.'),
      T('' + kod('REPEAT 10 [FD 30 RT ?]') + ' — ? o‘rniga?', ['10', '36', '30', '60'], 1, '360 ÷ 10 = 36.'),
      T('' + kod('REPEAT ? [FD 20 RT 24]') + ' — ? o‘rniga?', ['12', '15', '24', '18'], 1, '360 ÷ 24 = 15.'),
      T('Qaysi kod teng tomonli uchburchak chizadi?', [kod('REPEAT 3 [FD 50 RT 60]'), kod('REPEAT 3 [FD 50 LT 120]'), kod('REPEAT 6 [FD 50 RT 120]'), kod('REPEAT 3 [FD 50 RT 30]')], 1, 'LT 120 ham uchburchak chizadi — faqat chap tomonga.'),
      T('' + kod('REPEAT 5 [FD 80 RT 144]') + ' qanday shakl?', ['Beshburchak', 'Besh uchli yulduz', 'Uchburchak', 'Doira'], 1, 'RT 144 bilan yulduz chiziladi.'),
      T('' + kod('REPEAT 6 [FD 40 RT 60]') + ' perimetri?', ['240', '360', '200', '100'], 0, '6 × 40 = 240.'),
      T('Qaysi kod doiraga eng o‘xshash shakl chizadi?', [kod('REPEAT 4 [FD 50 RT 90]'), kod('REPEAT 6 [FD 30 RT 60]'), kod('REPEAT 360 [FD 1 RT 1]'), kod('REPEAT 3 [FD 50 RT 120]')], 2, '360 ta mayda tomon — deyarli doira.'),
      T('Kvadratning har bir tomonida toshbaqa qancha buriladi?', ['45°', '90°', '180°', '360°'], 1, '360 ÷ 4 = 90.')
    ] },
    { id: 'rasm', tur: 'test', nomi: 'Rasm ↔ kod', savollar: [
      T('Qaysi kod bu rasmni chizadi?' + logo('REPEAT 6 [FD 40 RT 60]'), [kod('REPEAT 6 [FD 40 RT 60]'), kod('REPEAT 5 [FD 40 RT 72]'), kod('REPEAT 8 [FD 40 RT 45]'), kod('REPEAT 6 [FD 40 RT 30]')], 0, '6 ta tomonni sanang: oltiburchak, 60°.'),
      T('Qaysi kod bu rasmni chizadi?' + logo('REPEAT 3 [FD 80 RT 120]'), [kod('REPEAT 3 [FD 80 RT 60]'), kod('REPEAT 3 [FD 80 RT 120]'), kod('REPEAT 4 [FD 80 RT 90]'), kod('REPEAT 3 [FD 80 LT 120]')], 1, 'Uchburchak o‘ng tomonga: RT 120. (LT 120 chap tomonga chizadi.)'),
      T('Qaysi kod bu rasmni chizadi?' + logo('REPEAT 5 [FD 90 RT 144]'), [kod('REPEAT 5 [FD 90 RT 72]'), kod('REPEAT 5 [FD 90 RT 144]'), kod('REPEAT 6 [FD 90 RT 60]'), kod('REPEAT 5 [FD 90 RT 108]')], 1, 'Yulduz — RT 144.'),
      T('' + kod('REPEAT 8 [FD 30 RT 45]') + ' qaysi rasm?', [logo('REPEAT 6 [FD 30 RT 60]'), logo('REPEAT 8 [FD 30 RT 45]'), logo('REPEAT 5 [FD 30 RT 72]'), logo('REPEAT 4 [FD 30 RT 90]')], 1, 'Sakkizta tomon.'),
      T('' + kod('REPEAT 5 [FD 50 RT 72]') + ' qaysi rasm?', [logo('REPEAT 5 [FD 50 RT 72]'), logo('REPEAT 5 [FD 50 RT 144]'), logo('REPEAT 6 [FD 50 RT 60]'), logo('REPEAT 3 [FD 50 RT 120]')], 0, 'Beshburchak.')
    ] }
  ] },

{ id: 'logo-ichma-ich', nomi: 'Ichma-ich REPEAT', qisqa: 'Takrorlash ichida takrorlash: gullar, qatorlar va jami chiziqlar.',
  dars: [
    { s: 'Takror ichida takror',
      m: '<pre class="kod">REPEAT 6 [REPEAT 4 [FD 50 RT 90] RT 60]</pre><ul><li><b>ichki</b> REPEAT 4 — bitta kvadrat chizadi;</li><li><b>tashqi</b> REPEAT 6 — kvadratni 6 marta chizadi, har safar 60° burib.</li></ul>',
      r: logo('REPEAT 6 [REPEAT 4 [FD 50 RT 90] RT 60]'),
      q: 'Tashqi son — nechta shakl. Ichki son — shaklning tomonlari.',
      t: T('Bu kodda nechta kvadrat chiziladi?', ['4', '6', '24'], 1, 'Tashqi REPEAT 6 — 6 ta kvadrat.') },
    { s: 'Jami chiziqlar',
      m: '<p>Jami chiziqlar = <b>tashqi son × ichki son</b> (ichkarida bitta FD bo‘lsa).</p><p>' + kod('REPEAT 6 [REPEAT 4 [FD 50 RT 90] RT 60]') + ' → 6 × 4 = <b>24</b> ta chiziq.</p>',
      t: T('' + kod('REPEAT 8 [REPEAT 3 [FD 40 RT 120] RT 45]') + ' — jami nechta chiziq?', ['11', '24', '8'], 1, '8 × 3 = 24.') },
    { s: 'Gul qoidasi',
      m: '<p>Shakllar aylana bo‘ylab teng tarqalib, gul hosil qilishi uchun:</p><pre class="kod">tashqi son × tashqi burilish = 360</pre><p>6 × 60 = 360 ✓, 8 × 45 = 360 ✓, 12 × 30 = 360 ✓.</p>',
      r: logo('REPEAT 8 [REPEAT 3 [FD 40 RT 120] RT 45]'),
      q: 'Gul: tashqi son × tashqi burilish = 360.',
      t: T('' + kod('REPEAT 10 [REPEAT 4 [FD 30 RT 90] RT ?]') + ' — gul bo‘lishi uchun ? o‘rniga?', ['36', '90', '10'], 0, '360 ÷ 10 = 36.') },
    { s: 'Qator shakllar',
      m: '<p>Tashqi REPEAT ichida burilish o‘rniga <b>siljish</b> bo‘lsa, shakllar qator bo‘lib chiziladi. Shakllar orasida chiziq qolmasligi uchun siljishda pero ko‘tariladi (PU … PD):</p><pre class="kod">REPEAT 3 [REPEAT 4 [FD 30 RT 90] PU RT 90 FD 40 LT 90 PD]</pre>',
      r: logo('REPEAT 3 [REPEAT 4 [FD 30 RT 90] PU RT 90 FD 40 LT 90 PD]'),
      t: T('Bu kodda nechta kvadrat bor?', ['3', '4', '12'], 0, 'Tashqi son 3 — uchta kvadrat qatorda.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Ichma-ich REPEAT: test', savollar: [
      T('' + kod('REPEAT 5 [REPEAT 4 [FD 20 RT 90] RT 72]') + ' — nechta kvadrat?', ['4', '5', '20', '72'], 1, 'Tashqi son — 5.'),
      T('' + kod('REPEAT 5 [REPEAT 4 [FD 20 RT 90] RT 72]') + ' — jami chiziqlar?', ['9', '20', '25', '72'], 1, '5 × 4 = 20.'),
      T('' + kod('REPEAT 12 [REPEAT 6 [FD 10 RT 60] RT 30]') + ' — jami chiziqlar?', ['18', '72', '60', '36'], 1, '12 × 6 = 72.'),
      T('' + kod('REPEAT 9 [REPEAT 3 [FD 30 RT 120] RT ?]') + ' — gul uchun ? o‘rniga?', ['30', '40', '120', '9'], 1, '360 ÷ 9 = 40.'),
      T('' + kod('REPEAT ? [REPEAT 4 [FD 30 RT 90] RT 20]') + ' — gul yopilishi uchun ? o‘rniga?', ['18', '20', '4', '36'], 0, '360 ÷ 20 = 18.'),
      T('' + kod('REPEAT 4 [REPEAT 2 [FD 10 RT 90 FD 10 LT 90] RT 90]') + ' — jami chiziqlar?', ['8', '16', '6', '4'], 1, 'Ichkarida 2 ta FD, 2 marta: 4. Tashqi 4: 4 × 4 = 16.'),
      T('Ichma-ich REPEAT da tashqi son nimani bildiradi?', ['Shakl tomonlari sonini', 'Shakllar sonini', 'Burchakni', 'Tomon uzunligini'], 1, 'Tashqi takror — nechta shakl.')
    ] },
    { id: 'rasm', tur: 'test', nomi: 'Rasm ↔ kod', savollar: [
      T('Qaysi kod bu rasmni chizadi?' + logo('REPEAT 6 [REPEAT 4 [FD 40 RT 90] RT 60]'), [kod('REPEAT 6 [REPEAT 4 [FD 40 RT 90] RT 60]'), kod('REPEAT 4 [REPEAT 6 [FD 40 RT 60] RT 90]'), kod('REPEAT 8 [REPEAT 4 [FD 40 RT 90] RT 45]'), kod('REPEAT 6 [REPEAT 3 [FD 40 RT 120] RT 60]')], 0, '6 ta kvadratdan gul.'),
      T('Qaysi kod bu rasmni chizadi?' + logo('REPEAT 4 [REPEAT 3 [FD 50 RT 120] RT 90]'), [kod('REPEAT 3 [REPEAT 4 [FD 50 RT 90] RT 120]'), kod('REPEAT 4 [REPEAT 3 [FD 50 RT 120] RT 90]'), kod('REPEAT 6 [REPEAT 3 [FD 50 RT 120] RT 60]'), kod('REPEAT 4 [REPEAT 4 [FD 50 RT 90] RT 90]')], 1, '4 ta uchburchak, har biri 90° burilgan.'),
      T('' + kod('REPEAT 3 [REPEAT 3 [FD 30 RT 120] PU RT 90 FD 40 LT 90 PD]') + ' qaysi rasm?', [logo('REPEAT 3 [REPEAT 3 [FD 30 RT 120] PU RT 90 FD 40 LT 90 PD]'), logo('REPEAT 3 [REPEAT 4 [FD 30 RT 90] PU RT 90 FD 40 LT 90 PD]'), logo('REPEAT 3 [REPEAT 3 [FD 30 RT 120] RT 120]'), logo('REPEAT 2 [REPEAT 3 [FD 30 RT 120] PU RT 90 FD 40 LT 90 PD]')], 0, 'Qatorda 3 ta uchburchak.')
    ] }
  ] },

{ id: 'logo-protsedura', nomi: 'Protseduralar: TO … END', qisqa: 'O‘z buyrug‘ingizni yaratish va undan foydalanish.',
  dars: [
    { s: 'Yangi buyruq yaratish',
      m: '<p>Tez-tez kerak bo‘ladigan buyruqlarni bitta nom bilan saqlasa bo‘ladi. Bu <b>protsedura</b> deyiladi:</p><pre class="kod">TO KVADRAT\n  REPEAT 4 [FD 50 RT 90]\nEND</pre><p>Endi ' + kod('KVADRAT') + ' deb yozsak, kvadrat chiziladi.</p>',
      q: 'TO nom … END — yangi buyruq (protsedura) yaratadi.',
      t: T('Protsedura qaysi so‘z bilan tugaydi?', [kod('STOP'), kod('END'), kod('HOME')], 1, 'TO bilan boshlanib END bilan tugaydi.') },
    { s: 'Protsedurani ishlatish',
      m: '<p>Protsedurani boshqa buyruqlar ichida ham ishlatamiz:</p><pre class="kod">REPEAT 6 [KVADRAT RT 60]</pre><p>Bu 6 ta kvadratdan gul chizadi — xuddi ichma-ich REPEAT kabi, lekin o‘qish oson.</p>',
      r: logo('REPEAT 6 [REPEAT 4 [FD 50 RT 90] RT 60]'),
      t: T('' + kod('REPEAT 3 [KVADRAT RT 120]') + ' — nechta kvadrat chiziladi?', ['3', '4', '12'], 0, 'KVADRAT 3 marta chaqiriladi.') },
    { s: 'O‘lchamli protsedura',
      m: '<p>Protseduraga <b>parametr</b> bersa bo‘ladi — o‘lcham har safar boshqacha bo‘ladi:</p><pre class="kod">TO KV :A\n  REPEAT 4 [FD :A RT 90]\nEND</pre><p>' + kod('KV 30') + ' — kichik, ' + kod('KV 100') + ' — katta kvadrat. Parametr nomi oldida ikki nuqta <code>:</code> yoziladi.</p>',
      q: 'Parametr: TO nom :A … FD :A … END',
      t: T('' + kod('KV 70') + ' bajarilganda :A nimaga teng?', ['4', '70', '90'], 1, 'Chaqirishda berilgan son :A ga yoziladi.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Protseduralar: test', savollar: [
      T('LOGO da protsedura qaysi so‘z bilan boshlanadi?', [kod('TO'), kod('END'), kod('REPEAT'), kod('HOME')], 0, 'TO nom.'),
      T('UCH protsedurasi: ' + kod('TO UCH REPEAT 3 [FD 40 RT 120] END') + '. ' + kod('REPEAT 4 [UCH RT 90]') + ' — nechta chiziq?', ['4', '7', '12', '3'], 2, '4 × 3 = 12.'),
      T('Parametr nomi oldida qaysi belgi turadi?', ['#', ':', '@', '!'], 1, 'Masalan :A'),
      T('' + kod('TO KV :A REPEAT 4 [FD :A RT 90] END') + '. ' + kod('KV 25') + ' perimetri?', ['25', '50', '100', '90'], 2, '4 × 25 = 100.'),
      T('Protsedura nima uchun kerak?', ['Ekranni tozalash uchun', 'Takrorlanadigan buyruqlarga bitta nom berish uchun', 'Toshbaqani yashirish uchun', 'Peroni ko‘tarish uchun'], 1, 'Kod qisqa va tushunarli bo‘ladi.')
    ] }
  ] }

] },

/* ===================== 2-bo‘lim: Scratch ===================== */
{ nomi: 'Scratch: bloklar bilan dasturlash', mavzular: [

{ id: 'scratch-muhit', nomi: 'Scratch muhiti', qisqa: 'Sahna, sprayt, bloklar va skript.', yopiq: true },

{ id: 'scratch-koordinata', nomi: 'Sahna koordinatalari', qisqa: 'x va y o‘qlari, markaz (0; 0) va sahna chegaralari.', yopiq: true },

{ id: 'scratch-harakat', nomi: 'Harakat bloklari', qisqa: 'Yurish, burilish, yo‘nalish va nuqtaga o‘tish.', yopiq: true },

{ id: 'scratch-ornat', nomi: 'O‘rnatish va o‘zgartirish', qisqa: '«… ga o‘rnat» va «… ga o‘zgartir» farqi — eng ko‘p xato qilinadigan joy.', yopiq: true },

{ id: 'scratch-boshqaruv', nomi: 'Hodisalar va boshqaruv', qisqa: 'Bayroq, takrorla, doimo, kut va agar bloklari.', yopiq: true },

{ id: 'scratch-ozgaruvchi', nomi: 'O‘zgaruvchilar va operatorlar', qisqa: 'Hisob yuritish, arifmetika, mod, tasodifiy son, solishtirish.', yopiq: true },

{ id: 'scratch-korinish', nomi: 'Ko‘rinish va tovush', qisqa: 'Gapirish, kostyum, o‘lcham, ko‘rsatish-yashirish va tovush.', yopiq: true }

] }

] };

/* ---------- Amaliy vazifalar ---------- */
var J = function (s, j, i, kd) { return { s: s, j: j, i: i, kod: kd }; };
var V = function (s, maqsad, maslahat, i) { return { s: s, maqsad: maqsad, maslahat: maslahat, i: i }; };
function qosh(mid, a) {
  PLATFORMA.mazmun['scratch-logo'].bolimlar.forEach(function (bo) { bo.mavzular.forEach(function (t) { if (t.id === mid) t.amaliyotlar.splice(1, 0, a); }); });
}
qosh('logo-asos', { id: 'chiz', tur: 'logo', nomi: 'Toshbaqani boshqaring', izoh: 'Kod yozing va «Chizish va tekshirish» ni bosing. Rasm namunaga mos bo‘lishi kerak.', vazifalar: [
  V('Toshbaqani 80 qadam yuqoriga yurgizing.', 'FD 80', 'Bitta buyruq yetarli: FD va son.'),
  V('Burchak chizing: yuqoriga 60, keyin o‘ngga 60.', 'FD 60 RT 90 FD 60', 'O‘ngga burilish — RT 90.'),
  V('Yuqoriga 80, keyin chapga 40 chizing.', 'FD 80 LT 90 FD 40', 'Chapga burilish — LT.'),
  V('Kvadratning uchta tomonini chizing (har tomoni 50, o‘ngga buriladi).', 'FD 50 RT 90 FD 50 RT 90 FD 50', 'Uchta FD va ikkita RT 90.'),
  V('Avval o‘ngga burilib, gorizontal 70 lik chiziq chizing.', 'RT 90 FD 70', 'Avval RT 90, keyin FD.')
] });
qosh('logo-pero', { id: 'chiz', tur: 'logo', nomi: 'Pero bilan ishlash', vazifalar: [
  V('30 chizing, 20 bo‘shliq qoldiring, yana 30 chizing (hammasi yuqoriga).', 'FD 30 PU FD 20 PD FD 30', 'Bo‘shliq uchun PU, keyin PD.'),
  V('Yuqoriga 60, o‘ngga 60 chizing va HOME bilan uchburchakni yoping.', 'FD 60 RT 90 FD 60 HOME', 'Pero tushirilgan bo‘lsa, HOME chiziq chizadi.'),
  V('Ikkita parallel chiziq: har biri 60, orasi 30 (ikkinchisi o‘ngda).', 'FD 60 PU RT 90 FD 30 RT 90 PD FD 60', 'Bo‘shliqdan pero ko‘tarib o‘ting.'),
  V('Uzuq chiziq: 4 ta chiziqcha, har biri 15, orasi 10.', 'REPEAT 4 [FD 15 PU FD 10 PD]', 'REPEAT 4 [ ... PU ... PD ]')
] });
qosh('logo-repeat', { id: 'chiz', tur: 'logo', nomi: 'REPEAT bilan chizing', vazifalar: [
  V('Tomoni 70 bo‘lgan kvadrat chizing (o‘ngga burilib).', 'REPEAT 4 [FD 70 RT 90]', 'REPEAT 4 [FD … RT 90]'),
  V('4 pog‘onali zinapoya: har pog‘ona balandligi va eni 20.', 'REPEAT 4 [FD 20 RT 90 FD 20 LT 90]', 'Har aylanishda: yuqoriga, o‘ngga burilish, oldinga, chapga burilish.'),
  V('To‘g‘ri to‘rtburchak: balandligi 40, eni 90.', 'REPEAT 2 [FD 40 RT 90 FD 90 RT 90]', 'REPEAT 2 [FD 40 RT 90 FD 90 RT 90]'),
  V('Uzuq chiziq: 5 ta chiziqcha, har biri 12, orasi 8.', 'REPEAT 5 [FD 12 PU FD 8 PD]', 'PU va PD ni REPEAT ichiga yozing.')
] });
qosh('logo-kopburchak', { id: 'chiz', tur: 'logo', nomi: 'Ko‘pburchaklar chizing', vazifalar: [
  V('Tomoni 80 bo‘lgan teng tomonli uchburchak (o‘ngga).', 'REPEAT 3 [FD 80 RT 120]', 'Burilish 360 ÷ 3.'),
  V('Tomoni 40 bo‘lgan oltiburchak (o‘ngga).', 'REPEAT 6 [FD 40 RT 60]', 'Burilish 360 ÷ 6.'),
  V('Tomoni 60 bo‘lgan beshburchak (o‘ngga).', 'REPEAT 5 [FD 60 RT 72]', 'Burilish 360 ÷ 5.'),
  V('Tomoni 30 bo‘lgan sakkizburchak (o‘ngga).', 'REPEAT 8 [FD 30 RT 45]', 'Burilish 360 ÷ 8.'),
  V('Besh uchli yulduz, nur uzunligi 100.', 'REPEAT 5 [FD 100 RT 144]', 'Yulduz uchun burilish 144.')
] });
qosh('logo-ichma-ich', { id: 'chiz', tur: 'logo', nomi: 'Gul va qatorlar chizing', vazifalar: [
  V('6 ta kvadratdan gul: kvadrat tomoni 40.', 'REPEAT 6 [REPEAT 4 [FD 40 RT 90] RT 60]', 'Tashqi 6 × 60 = 360.'),
  V('8 ta uchburchakdan gul: uchburchak tomoni 40.', 'REPEAT 8 [REPEAT 3 [FD 40 RT 120] RT 45]', 'Tashqi 8 × 45 = 360.'),
  V('Qatorda 3 ta kvadrat: tomoni 30, kvadratlar boshlari orasi 40 (o‘ngga qarab).', 'REPEAT 3 [REPEAT 4 [FD 30 RT 90] PU RT 90 FD 40 LT 90 PD]', 'Kvadratdan keyin peroni ko‘tarib siljing: PU RT 90 FD 40 LT 90 PD.')
] });
qosh('logo-protsedura', { id: 'hisobla', tur: 'javob', nomi: 'Hisoblab yozing', izoh: 'Javobni son bilan yozing.', savollar: [
  J('KV 15 chizgan kvadrat perimetri nechaga teng?', ['60'], '4 × 15 = 60.', 'TO KV :A\n  REPEAT 4 [FD :A RT 90]\nEND'),
  J('UCH protsedurasi bilan REPEAT 6 [UCH RT 60] jami nechta chiziq chizadi?', ['18'], '6 × 3 = 18.', 'TO UCH\n  REPEAT 3 [FD 40 RT 120]\nEND'),
  J('Protsedura qaysi so‘z bilan boshlanadi?', ['TO'], 'TO nom … END.'),
  J('Parametr nomi oldiga qaysi belgi qo‘yiladi?', [':'], 'Masalan :A.')
] });
qosh('logo-repeat', { id: 'hisobla', tur: 'javob', nomi: 'Hisoblab yozing', izoh: 'Javobni son bilan yozing.', savollar: [
  J('Nechta chiziq chiziladi?', ['12'], '6 × 2 = 12.', 'REPEAT 6 [FD 10 RT 90 FD 10 LT 90]'),
  J('Chizilgan yo‘l uzunligi?', ['150'], '5 × 30 = 150.', 'REPEAT 5 [FD 30 RT 72]'),
  J('Perimetri?', ['300'], '2 × (100 + 50) = 300.', 'REPEAT 2 [FD 100 RT 90 FD 50 RT 90]'),
  J('Jami necha gradus burildi?', ['360'], '4 × 90 = 360.', 'REPEAT 4 [FD 20 RT 90]')
] });
qosh('logo-kopburchak', { id: 'hisobla', tur: 'javob', nomi: 'Burchakni toping', izoh: 'Faqat sonni yozing.', savollar: [
  J('O‘nburchak uchun burilish burchagi?', ['36'], '360 ÷ 10 = 36.'),
  J('12 burchakli shakl uchun burilish?', ['30'], '360 ÷ 12 = 30.'),
  J('RT 20 bilan yopiq shakl nechta tomonli bo‘ladi?', ['18'], '360 ÷ 20 = 18.'),
  J('RT 90 bilan yopiq shakl nechta tomonli?', ['4'], '360 ÷ 90 = 4.'),
  J('Uchburchak chizishda RT nechaga teng?', ['120'], '360 ÷ 3 = 120.')
] });

})();
