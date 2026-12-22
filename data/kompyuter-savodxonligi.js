/* «Kompyuter savodxonligi» kursi: bo‘limlar, mavzular, darslar va amaliyotlar.
   Dars qadami: { s: sarlavha, m: matn (HTML), q: qoida (ixtiyoriy), r: rasm SVG (ixtiyoriy), t: tekshiruv savoli (ixtiyoriy) }
   Tekshiruv / test savoli: T(savol, [variantlar], to‘g‘ri_javob_raqami (0 dan), izoh)
   To‘g‘ri-noto‘g‘ri: F(gap, true/false, izoh) */
(function () {
var T = function (s, v, j, i) { return { s: s, v: v, j: j, i: i }; };
var F = function (s, j, i) { return { s: s, j: j, i: i }; };
var K = 'kompyuter-savodxonligi';
PLATFORMA.mazmun[K] = { bolimlar: [] };
var B = PLATFORMA.mazmun[K].bolimlar;

/* ===================== 1-bo‘lim ===================== */
B.push({ nomi: 'Axborot va kompyuter', mavzular: [

{ id: 'axborot', nomi: 'Axborot nima?', qisqa: 'Axborot, uni qanday qabul qilishimiz va axborot turlari.',
  dars: [
    { s: 'Axborot — bu ma’lumot',
      m: '<p>Biz har kuni yangi narsalarni bilib olamiz: dars jadvali, ob-havo, do‘stimizdan kelgan xabar.</p><p>Atrofimizdagi narsalar va hodisalar haqidagi ana shunday ma’lumotlar <b>axborot</b> deyiladi.</p>',
      q: 'Axborot — atrofimizdagi olam, narsalar va hodisalar haqidagi ma’lumotlar.',
      t: T('Qaysi biri axborot?', ['Stol', 'Ertaga yomg‘ir yog‘ishi haqidagi xabar', 'Qalam'], 1, 'Xabar bizga yangi ma’lumot beradi. Stol va qalam esa narsalar, ular axborot emas.') },
    { s: 'Axborotni sezgi a’zolarimiz bilan olamiz',
      m: '<p>Odam axborotni beshta sezgi a’zosi orqali qabul qiladi:</p><ul><li><b>ko‘rish</b> — ko‘z bilan (rasm, matn);</li><li><b>eshitish</b> — quloq bilan (musiqa, nutq);</li><li><b>hid bilish</b> — burun bilan;</li><li><b>ta’m bilish</b> — til bilan;</li><li><b>teginish</b> — teri bilan (issiq, sovuq, silliq).</li></ul><p>Eng ko‘p axborotni ko‘rish orqali olamiz.</p>',
      t: T('Qo‘ng‘iroq ovozini qaysi sezgi orqali bilamiz?', ['Eshitish', 'Ko‘rish', 'Teginish'], 0, 'Ovoz quloq orqali, ya’ni eshitish bilan qabul qilinadi.') },
    { s: 'Axborot qanday ko‘rinishda bo‘ladi',
      m: '<p>Axborot turli shaklda berilishi mumkin:</p><table><tr><th>Turi</th><th>Misol</th></tr><tr><td>Matnli</td><td>kitob, SMS xabar</td></tr><tr><td>Sonli</td><td>baho, narx, telefon raqami</td></tr><tr><td>Grafik (tasvir)</td><td>rasm, fotosurat, xarita</td></tr><tr><td>Tovushli</td><td>musiqa, ovozli xabar</td></tr><tr><td>Video</td><td>film, videodars</td></tr></table>',
      q: 'Axborot turlari: matnli, sonli, grafik, tovushli va video.',
      t: T('Fotosurat axborotning qaysi turiga kiradi?', ['Matnli', 'Tovushli', 'Grafik'], 2, 'Fotosurat — bu tasvir, ya’ni grafik axborot.') },
    { s: 'Yaxshi axborot qanday bo‘ladi',
      m: '<p>Axborot foydali bo‘lishi uchun u:</p><ul><li><b>ishonchli</b> — to‘g‘ri, haqiqatga mos;</li><li><b>dolzarb</b> — hozirgi vaqt uchun kerakli;</li><li><b>to‘liq</b> — hamma kerakli qismi bor;</li><li><b>tushunarli</b> — tushunadigan tilda bo‘lishi kerak.</li></ul><p>Masalan, o‘tgan haftaning ob-havo ma’lumoti bugun uchun endi dolzarb emas.</p>',
      t: T('Do‘stingiz «Uchrashuv ertaga» dedi, lekin soatini aytmadi. Bu axborot qanday?', ['To‘liq emas', 'Dolzarb emas', 'Tushunarsiz tilda'], 0, 'Soati aytilmagani uchun axborot to‘liq emas.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Axborot: test', savollar: [
      T('Atrofimizdagi narsalar va hodisalar haqidagi ma’lumot nima deyiladi?', ['Axborot', 'Algoritm', 'Dastur', 'Kompyuter'], 0, 'Bu axborotning ta’rifi.'),
      T('Odam nechta sezgi a’zosi orqali axborot oladi?', ['3 ta', '4 ta', '5 ta', '6 ta'], 2, 'Ko‘rish, eshitish, hid bilish, ta’m bilish va teginish — 5 ta.'),
      T('Odam eng ko‘p axborotni qaysi sezgi orqali oladi?', ['Eshitish', 'Ko‘rish', 'Hid bilish', 'Teginish'], 1, 'Axborotning eng katta qismini ko‘z orqali olamiz.'),
      T('Telefon raqami axborotning qaysi turiga kiradi?', ['Sonli', 'Grafik', 'Tovushli', 'Video'], 0, 'Telefon raqami raqamlardan iborat — sonli axborot.'),
      T('Ovozli xabar qaysi turdagi axborot?', ['Matnli', 'Grafik', 'Tovushli', 'Sonli'], 2, 'Ovoz — tovushli axborot.'),
      T('Xarita axborotning qaysi turiga kiradi?', ['Tovushli', 'Grafik', 'Matnli', 'Sonli'], 1, 'Xarita — tasvir, ya’ni grafik axborot.'),
      T('Gulning hidini qaysi sezgi a’zosi bilan bilamiz?', ['Ko‘z', 'Quloq', 'Burun', 'Teri'], 2, 'Hidni burun orqali sezamiz.'),
      T('O‘tgan yilgi dars jadvali bu yil uchun qanday axborot?', ['Dolzarb emas', 'Juda dolzarb', 'Grafik', 'Tovushli'], 0, 'U eskirgan, bugun uchun kerakli emas — dolzarb emas.')
    ] },
    { id: 'moslash', tur: 'moslash', nomi: 'Axborotni turiga moslang', yoriq: 'Har bir misolga axborot turini tanlang.', juftlar: [
      ['Kitobdagi hikoya', 'Matnli'], ['Matematikadan olingan baho', 'Sonli'], ['Rassom chizgan rasm', 'Grafik'], ['Radiodagi qo‘shiq', 'Tovushli'], ['Multfilm', 'Video']
    ] }
  ] },

{ id: 'jarayonlar', nomi: 'Axborot jarayonlari', qisqa: 'Axborot bilan qanday ishlar qilinadi: yig‘ish, saqlash, qayta ishlash va uzatish.',
  dars: [
    { s: 'Axborot bilan nima qilamiz',
      m: '<p>Axborot ustida bajariladigan ishlar <b>axborot jarayonlari</b> deyiladi. Ular to‘rtta:</p><ol><li><b>yig‘ish</b> — axborotni topish, olish;</li><li><b>saqlash</b> — uni yo‘qotmay asrash;</li><li><b>qayta ishlash</b> — undan yangi axborot olish;</li><li><b>uzatish</b> — boshqalarga yetkazish.</li></ol>',
      q: 'Axborot jarayonlari: yig‘ish, saqlash, qayta ishlash, uzatish.',
      t: T('Daftarga uy vazifasini yozib qo‘ydingiz. Bu qaysi jarayon?', ['Uzatish', 'Saqlash', 'Yig‘ish'], 1, 'Yozib qo‘yish — axborotni keyin uchun asrash, ya’ni saqlash.') },
    { s: 'Axborot uzatish',
      m: '<p>Axborot uzatishda doim uchta qism bo‘ladi:</p><p><b>manba</b> → <b>aloqa kanali</b> → <b>qabul qiluvchi</b></p><p>Misol: o‘qituvchi gapiradi (manba), ovoz havo orqali tarqaladi (kanal), o‘quvchi eshitadi (qabul qiluvchi).</p>',
      r: '<svg viewBox="0 0 420 90" role="img" aria-label="Manba, aloqa kanali, qabul qiluvchi"><g font-family="Segoe UI,Arial" font-size="15" text-anchor="middle"><rect x="5" y="20" width="110" height="50" rx="10" fill="#e6f4f1" stroke="#0f766e"/><text x="60" y="50">Manba</text><rect x="155" y="20" width="110" height="50" rx="10" fill="#fff7e6" stroke="#f59e0b"/><text x="210" y="43">Aloqa</text><text x="210" y="61">kanali</text><rect x="305" y="20" width="110" height="50" rx="10" fill="#e6f4f1" stroke="#0f766e"/><text x="360" y="43">Qabul</text><text x="360" y="61">qiluvchi</text></g><path d="M118 45h32M268 45h32" stroke="#14201d" stroke-width="2.5" marker-end="url(#uq)"/><defs><marker id="uq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#14201d"/></marker></defs></svg>',
      t: T('Onangiz telefon orqali sizga qo‘ng‘iroq qildi. Bu yerda aloqa kanali nima?', ['Onangiz', 'Telefon aloqasi', 'Siz'], 1, 'Onangiz — manba, siz — qabul qiluvchi, telefon aloqasi esa kanal.') },
    { s: 'Axborotni saqlash',
      m: '<p>Axborot saqlanadigan narsa <b>axborot tashuvchi</b> deyiladi.</p><p>Misollar: qog‘oz (daftar, kitob), fleshka, qattiq disk, xotira kartasi, internetdagi «bulut».</p>',
      q: 'Axborot tashuvchi — axborot saqlanadigan narsa.',
      t: T('Qaysi biri axborot tashuvchi?', ['Fleshka', 'Ovoz', 'Havo'], 0, 'Fleshkada fayllar saqlanadi, demak u axborot tashuvchi.') },
    { s: 'Axborotni qayta ishlash',
      m: '<p>Qayta ishlash — bor axborotdan <b>yangi axborot</b> olish yoki uning ko‘rinishini o‘zgartirish.</p><ul><li>misolni yechib javob topish;</li><li>matnni boshqa tilga tarjima qilish;</li><li>ismlar ro‘yxatini alifbo tartibiga keltirish.</li></ul>',
      t: T('Inglizcha matnni o‘zbekchaga tarjima qilish qaysi jarayon?', ['Saqlash', 'Yig‘ish', 'Qayta ishlash'], 2, 'Tarjimada axborotning ko‘rinishi o‘zgaradi — bu qayta ishlash.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Axborot jarayonlari: test', savollar: [
      T('Axborot jarayonlari nechta?', ['2 ta', '3 ta', '4 ta', '5 ta'], 2, 'Yig‘ish, saqlash, qayta ishlash, uzatish.'),
      T('Kutubxonadan kerakli kitobni qidirib topish qaysi jarayon?', ['Yig‘ish', 'Saqlash', 'Uzatish', 'Qayta ishlash'], 0, 'Kerakli axborotni topish — yig‘ish.'),
      T('Telegramda do‘stingizga xabar yuborish qaysi jarayon?', ['Saqlash', 'Uzatish', 'Yig‘ish', 'Qayta ishlash'], 1, 'Axborotni boshqa odamga yetkazish — uzatish.'),
      T('15 + 27 ni hisoblash qaysi jarayon?', ['Uzatish', 'Saqlash', 'Qayta ishlash', 'Yig‘ish'], 2, 'Hisoblab yangi son (42) olindi — qayta ishlash.'),
      T('Axborot saqlanadigan narsa nima deyiladi?', ['Aloqa kanali', 'Axborot tashuvchi', 'Qabul qiluvchi', 'Manba'], 1, 'Masalan, daftar, fleshka, disk.'),
      T('Radio eshittirishda qabul qiluvchi kim?', ['Diktor', 'Radioto‘lqin', 'Radio tinglovchisi', 'Mikrofon'], 2, 'Diktor — manba, radioto‘lqin — kanal, tinglovchi — qabul qiluvchi.'),
      T('Qaysi biri axborot tashuvchi EMAS?', ['Kitob', 'Fleshka', 'Xotira kartasi', 'Shamol'], 3, 'Shamolda axborot saqlab bo‘lmaydi.'),
      T('Fotosuratni kompyuterga saqlab qo‘yish qaysi jarayon?', ['Saqlash', 'Uzatish', 'Qayta ishlash', 'Yig‘ish'], 0, 'Keyin foydalanish uchun asrash — saqlash.')
    ] },
    { id: 'tf', tur: 'tf', nomi: 'To‘g‘rimi yoki noto‘g‘rimi?', savollar: [
      F('Axborot uzatishda manba, aloqa kanali va qabul qiluvchi bo‘ladi.', true, 'Ha, bu uchta qism doim bor.'),
      F('Ismlarni alifbo tartibida joylash — bu axborotni saqlash.', false, 'Bu tartiblash, ya’ni qayta ishlash.'),
      F('Daftar ham axborot tashuvchi bo‘ladi.', true, 'Daftarga yozilgan axborot saqlanadi.'),
      F('Telefon orqali gaplashganda telefon aloqasi — qabul qiluvchi.', false, 'Telefon aloqasi — aloqa kanali.'),
      F('Internetdan ma’lumot qidirish — axborot yig‘ish.', true, 'Kerakli axborotni topish — yig‘ish.'),
      F('Qayta ishlashda doim axborot yo‘qolib ketadi.', false, 'Qayta ishlashda yangi axborot olinadi yoki uning ko‘rinishi o‘zgaradi.')
    ] }
  ] },

{ id: 'olchov', nomi: 'Axborot o‘lchov birliklari', qisqa: 'Bit, bayt, kilobayt va boshqa birliklar, ular orasidagi hisob.',
  dars: [
    { s: 'Eng kichik birlik — bit',
      m: '<p>Kompyuter hamma narsani faqat ikkita belgi bilan saqlaydi: <b>0</b> va <b>1</b>.</p><p>Bitta 0 yoki bitta 1 — bu <b>bit</b>. Bit — axborotning eng kichik o‘lchov birligi.</p>',
      q: 'Bit — eng kichik birlik. U 0 yoki 1 qiymatni oladi.',
      t: T('Bitta bit qanday qiymat olishi mumkin?', ['Faqat 1', '0 yoki 1', '0 dan 9 gacha'], 1, 'Bit faqat ikkita qiymatdan birini oladi: 0 yoki 1.') },
    { s: 'Bayt = 8 bit',
      m: '<p>8 ta bit birga <b>bayt</b> deyiladi.</p><p>Odatiy kodlashda bitta harf yoki belgi 1 bayt joy egallaydi. Masalan, «olma» so‘zi 4 ta belgi, ya’ni 4 bayt.</p>',
      q: '1 bayt = 8 bit',
      t: T('2 bayt necha bit bo‘ladi?', ['10 bit', '16 bit', '2 bit'], 1, '2 × 8 = 16 bit.') },
    { s: 'Katta birliklar',
      m: '<p>Fayllar katta bo‘lgani uchun kattaroq birliklar ishlatiladi. Har biri oldingisidan <b>1024 marta</b> katta:</p><table><tr><td>1 Kbayt (kilobayt)</td><td>= 1024 bayt</td></tr><tr><td>1 Mbayt (megabayt)</td><td>= 1024 Kbayt</td></tr><tr><td>1 Gbayt (gigabayt)</td><td>= 1024 Mbayt</td></tr><tr><td>1 Tbayt (terabayt)</td><td>= 1024 Gbayt</td></tr></table>',
      q: 'Bit → bayt: 8 marta. Bayt → Kbayt → Mbayt → Gbayt → Tbayt: har safar 1024 marta.',
      t: T('1 Mbayt necha Kbayt?', ['1000', '1024', '8'], 1, 'Har bir keyingi birlik 1024 marta katta.') },
    { s: 'Birliklarni hisoblash',
      m: '<p>Ikki oddiy qoida:</p><ul><li>katta birlikdan kichigiga o‘tsak — <b>ko‘paytiramiz</b>;</li><li>kichik birlikdan kattasiga o‘tsak — <b>bo‘lamiz</b>.</li></ul><p>Misollar: 3 Kbayt = 3 × 1024 = 3072 bayt. 32 bit = 32 : 8 = 4 bayt. 2048 Mbayt = 2048 : 1024 = 2 Gbayt.</p>',
      t: T('24 bit necha bayt?', ['3 bayt', '8 bayt', '192 bayt'], 0, 'Bitdan baytga — bo‘lamiz: 24 : 8 = 3.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'O‘lchov birliklari: test', savollar: [
      T('Axborotning eng kichik o‘lchov birligi qaysi?', ['Bayt', 'Bit', 'Kilobayt', 'Megabayt'], 1, 'Bit — eng kichik birlik.'),
      T('1 bayt necha bitga teng?', ['2', '8', '10', '1024'], 1, '1 bayt = 8 bit.'),
      T('1 Kbayt necha baytga teng?', ['100', '1000', '1024', '8'], 2, '1 Kbayt = 1024 bayt.'),
      T('5 bayt necha bit?', ['13', '40', '5', '50'], 1, '5 × 8 = 40 bit.'),
      T('2048 Kbayt necha Mbayt?', ['1', '2', '4', '20'], 1, '2048 : 1024 = 2 Mbayt.'),
      T('1 Gbayt necha Mbayt?', ['100', '1000', '1024', '8'], 2, '1 Gbayt = 1024 Mbayt.'),
      T('Qaysi biri eng katta?', ['1 Mbayt', '1 Gbayt', '1 Kbayt', '1 Tbayt'], 3, 'Tartib: Kbayt < Mbayt < Gbayt < Tbayt.'),
      T('«Salom» so‘zi (har belgi 1 bayt) necha bit?', ['5', '8', '40', '50'], 2, '5 belgi = 5 bayt = 5 × 8 = 40 bit.'),
      T('512 bayt necha Kbayt?', ['0,5', '2', '5', '512'], 0, '512 : 1024 = 0,5 Kbayt.'),
      T('4 Tbayt necha Gbayt?', ['400', '4000', '4096', '1024'], 2, '4 × 1024 = 4096 Gbayt.')
    ] },
    { id: 'moslash', tur: 'moslash', nomi: 'Tengliklarni moslang', yoriq: 'Chapdagi miqdorga teng bo‘lganini tanlang.', juftlar: [
      ['1 bayt', '8 bit'], ['1 Kbayt', '1024 bayt'], ['16 bit', '2 bayt'], ['3 Mbayt', '3072 Kbayt'], ['2 Gbayt', '2048 Mbayt']
    ] }
  ] },

{ id: 'kompyuter-ishi', nomi: 'Kompyuter qanday ishlaydi?', qisqa: 'Kiritish, qayta ishlash, chiqarish va saqlash. Apparat va dastur.',
  dars: [
    { s: 'Kompyuter nima',
      m: '<p><b>Kompyuter</b> — axborotni qabul qiladigan, saqlaydigan, qayta ishlaydigan va natijani chiqarib beradigan elektron qurilma.</p><p>Kompyuter odam bergan buyruqlarni juda tez bajaradi.</p>',
      t: T('Kompyuter qanday qurilma?', ['Mexanik', 'Elektron', 'Faqat o‘yin uchun'], 1, 'Kompyuter elektr toki bilan ishlaydigan elektron qurilma.') },
    { s: 'Kompyuterning ish tartibi',
      m: '<p>Kompyuter har doim shu tartibda ishlaydi:</p><p><b>Kiritish</b> → <b>Qayta ishlash</b> → <b>Chiqarish</b>, kerak bo‘lsa <b>Saqlash</b>.</p><p>Misol: klaviaturada <code>2+3</code> yozasiz (kiritish), protsessor hisoblaydi (qayta ishlash), ekranda <b>5</b> chiqadi (chiqarish).</p>',
      r: '<svg viewBox="0 0 430 120" role="img" aria-label="Kiritish, qayta ishlash, chiqarish, saqlash"><defs><marker id="uk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#14201d"/></marker></defs><g font-family="Segoe UI,Arial" font-size="14" text-anchor="middle"><rect x="5" y="10" width="115" height="44" rx="10" fill="#e6f4f1" stroke="#0f766e"/><text x="62" y="37">Kiritish</text><rect x="158" y="10" width="115" height="44" rx="10" fill="#fff7e6" stroke="#f59e0b"/><text x="215" y="30">Qayta</text><text x="215" y="46">ishlash</text><rect x="311" y="10" width="115" height="44" rx="10" fill="#e6f4f1" stroke="#0f766e"/><text x="368" y="37">Chiqarish</text><rect x="158" y="76" width="115" height="38" rx="10" fill="#eef2f1" stroke="#56635f"/><text x="215" y="100">Saqlash</text></g><path d="M122 32h32M275 32h32" stroke="#14201d" stroke-width="2.5" marker-end="url(#uk)"/><path d="M205 56v17M225 73v-17" stroke="#14201d" stroke-width="2" marker-end="url(#uk)"/></svg>',
      q: 'Kiritish → Qayta ishlash → Chiqarish (+ Saqlash)',
      t: T('Ekranda natija ko‘rinishi qaysi bosqich?', ['Kiritish', 'Qayta ishlash', 'Chiqarish'], 2, 'Natijani ko‘rsatish — chiqarish.') },
    { s: 'Apparat va dastur',
      m: '<p>Kompyuter ikki qismdan iborat:</p><ul><li><b>apparat ta’minot</b> — qo‘l bilan ushlab ko‘rsa bo‘ladigan qismlar: korpus, monitor, klaviatura;</li><li><b>dasturiy ta’minot</b> — kompyuterga nima qilishni aytadigan dasturlar: Windows, Word, brauzer.</li></ul><p>Biri ikkinchisisiz ishlamaydi.</p>',
      q: 'Apparat — ushlab ko‘rsa bo‘ladigan qismlar. Dastur — buyruqlar to‘plami.',
      t: T('Qaysi biri dasturiy ta’minot?', ['Sichqoncha', 'Microsoft Word', 'Monitor'], 1, 'Word — dastur, sichqoncha va monitor esa apparat.') },
    { s: 'Kompyuter turlari',
      m: '<p>Kompyuterlar har xil bo‘ladi:</p><ul><li><b>stol kompyuteri</b> — tizim bloki va alohida monitor;</li><li><b>noutbuk</b> — yig‘ma, olib yurishga qulay;</li><li><b>planshet</b> va <b>smartfon</b> — sensorli ekranli kichik kompyuterlar;</li><li><b>server</b> — ko‘p foydalanuvchiga xizmat qiladigan kuchli kompyuter.</li></ul>',
      t: T('Smartfon kompyuter hisoblanadimi?', ['Ha, u ham kompyuter', 'Yo‘q, u faqat telefon'], 0, 'Smartfonda ham protsessor, xotira va dasturlar bor — u kichik kompyuter.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Kompyuter qanday ishlaydi: test', savollar: [
      T('Kompyuter ishining to‘g‘ri tartibi qaysi?', ['Chiqarish → Kiritish → Qayta ishlash', 'Kiritish → Qayta ishlash → Chiqarish', 'Qayta ishlash → Chiqarish → Kiritish', 'Kiritish → Chiqarish → Qayta ishlash'], 1, 'Avval ma’lumot kiritiladi, keyin ishlanadi, so‘ng natija chiqariladi.'),
      T('Klaviaturada matn yozish qaysi bosqich?', ['Kiritish', 'Chiqarish', 'Saqlash', 'Qayta ishlash'], 0, 'Ma’lumotni kompyuterga berish — kiritish.'),
      T('Qaysi biri apparat ta’minot?', ['Windows', 'Brauzer', 'Klaviatura', 'Telegram'], 2, 'Klaviaturani ushlab ko‘rish mumkin — u apparat.'),
      T('Kompyuterga nima qilishni aytadigan buyruqlar to‘plami nima deyiladi?', ['Apparat', 'Dastur', 'Monitor', 'Kabel'], 1, 'Dastur — buyruqlar to‘plami.'),
      T('Olib yurishga qulay, yig‘ma kompyuter qaysi?', ['Server', 'Noutbuk', 'Stol kompyuteri', 'Printer'], 1, 'Noutbukni yopib, sumkada olib yurish mumkin.'),
      T('Printerdan qog‘oz chiqishi qaysi bosqich?', ['Kiritish', 'Qayta ishlash', 'Chiqarish', 'Yig‘ish'], 2, 'Natijani qog‘ozga berish — chiqarish.'),
      T('Ko‘p foydalanuvchiga bir vaqtda xizmat qiladigan kuchli kompyuter qanday ataladi?', ['Planshet', 'Smartfon', 'Server', 'Noutbuk'], 2, 'Saytlar va pochta serverlarda ishlaydi.')
    ] },
    { id: 'tf', tur: 'tf', nomi: 'To‘g‘rimi yoki noto‘g‘rimi?', savollar: [
      F('Kompyuter dasturlarsiz ham ishlay oladi.', false, 'Apparat dastur bo‘lmasa nima qilishni bilmaydi.'),
      F('Monitor — apparat ta’minot.', true, 'Monitorni ushlab ko‘rish mumkin.'),
      F('Planshet ham kompyuterning bir turi.', true, 'Planshetda protsessor, xotira va dasturlar bor.'),
      F('Hisob-kitobni monitor bajaradi.', false, 'Hisob-kitobni protsessor bajaradi, monitor faqat ko‘rsatadi.'),
      F('Faylni diskka yozib qo‘yish — saqlash.', true, 'Keyin foydalanish uchun asraymiz.')
    ] }
  ] }

] });

/* ===================== 2-bo‘lim ===================== */
B.push({ nomi: 'Kompyuter qurilmalari', mavzular: [

{ id: 'apparat', nomi: 'Kompyuterning apparat qismlari', qisqa: 'Tizim bloki ichida nimalar bor va ular nima ish qiladi.', yopiq: true, amaliyotlar: [{ id: 'oyin', tur: 'oyin', nomi: 'Kompyuterni yig‘', izoh: 'Qismlarni korpusdagi to‘g‘ri joyiga qo‘ying. Kompyuter yig‘ilganda natija o‘zi saqlanadi.', url: 'amaliyot/kompyuter-yigish.html' }] },

{ id: 'kiritish', nomi: 'Kiritish qurilmalari', qisqa: 'Kompyuterga ma’lumot beradigan qurilmalar va sichqoncha bilan ishlash.', yopiq: true },

{ id: 'chiqarish', nomi: 'Chiqarish qurilmalari', qisqa: 'Natijani bizga ko‘rsatadigan va eshittiradigan qurilmalar.', yopiq: true },

{ id: 'xotira', nomi: 'Xotira qurilmalari', qisqa: 'Operativ va doimiy xotira, disk, fleshka va bulut.', yopiq: true },

{ id: 'klaviatura', nomi: 'Klaviatura bilan ishlash', qisqa: 'Tugmalar guruhlari, muhim tugmalar va tezkor buyruqlar.', yopiq: true }

] });

/* ===================== 3-bo‘lim ===================== */
B.push({ nomi: 'Dasturiy ta’minot va fayllar', mavzular: [

{ id: 'dastur-turlari', nomi: 'Dasturiy ta’minot turlari', qisqa: 'Tizimli, amaliy dasturlar va dasturlash vositalari.', yopiq: true },

{ id: 'operatsion-tizim', nomi: 'Operatsion tizim', qisqa: 'Operatsion tizim vazifasi, ish stoli va oyna bilan ishlash.', yopiq: true },

{ id: 'fayllar', nomi: 'Fayl va papkalar', qisqa: 'Fayl nomi, papka, faylga yo‘l va fayllar bilan amallar.', yopiq: true },

{ id: 'kengaytmalar', nomi: 'Fayl turlari va kengaytmalar', qisqa: 'Kengaytmaga qarab fayl ichida nima borligini bilish.', yopiq: true }

] });

/* ===================== 4-bo‘lim ===================== */
B.push({ nomi: 'Ofis dasturlari', mavzular: [

{ id: 'matn-muharriri', nomi: 'Matn muharriri asoslari', qisqa: 'Word da matn yozish, tahrirlash, shriftni bezash va saqlash.', yopiq: true },

{ id: 'elektron-jadval', nomi: 'Elektron jadval asoslari', qisqa: 'Excel da katak manzili, formula va funksiyalar.', yopiq: true },

{ id: 'taqdimot', nomi: 'Taqdimot yaratish', qisqa: 'PowerPoint da slaydlar, o‘tishlar, animatsiya va namoyish.', yopiq: true }

] });

/* ===================== 5-bo‘lim ===================== */
B.push({ nomi: 'Internet va xavfsizlik', mavzular: [

{ id: 'tarmoqlar', nomi: 'Kompyuter tarmoqlari', qisqa: 'Tarmoq turlari, ulanish usullari va IP manzil.', yopiq: true },

{ id: 'internet', nomi: 'Internet va brauzer', qisqa: 'WWW, sayt manzili, brauzer va qidiruv tizimlari.', yopiq: true },

{ id: 'pochta', nomi: 'Elektron pochta', qisqa: 'E-mail manzili, xat yozish, ilova va pochta papkalari.', yopiq: true },

{ id: 'xavfsizlik', nomi: 'Internetda xavfsizlik', qisqa: 'Shaxsiy ma’lumot, kuchli parol, fishing va viruslardan himoya.', yopiq: true }

] });

})();
