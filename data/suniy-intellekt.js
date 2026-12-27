/* «Sun’iy intellekt» kursi. Neyron, aniqlik va masofa misollari js bilan ham tekshirilgan (platforma-sinov/hisobsinov.js). */
(function () {
var T = function (s, v, j, i) { return { s: s, v: v, j: j, i: i }; };
var F = function (s, j, i) { return { s: s, j: j, i: i }; };

function test(id, nomi, s) { return { id: id, tur: 'test', nomi: nomi, savollar: s }; }
function tf(id, nomi, s) { return { id: id, tur: 'tf', nomi: nomi, savollar: s }; }
function mos(id, nomi, j) { return { id: id, tur: 'moslash', nomi: nomi, juftlar: j }; }

function sar(id, nomi, savol, g, n) { return { id: id, tur: 'saralash', nomi: nomi, savol: savol, guruhlar: g, narsalar: n }; }
function tar(id, nomi, v) { return { id: id, tur: 'tartib', nomi: nomi, vazifalar: v }; }

PLATFORMA.mazmun['suniy-intellekt'] = { bolimlar: [

{ nomi: "1-modul. Sun’iy intellekt asoslari", mavzular: [

{ id: 'si-nima', nomi: 'Sun’iy intellekt nima?', qisqa: 'Oddiy dastur va sun’iy intellekt farqi.',
  dars: [
    { s: 'Ta’rif', m: '<p><b>Sun’iy intellekt (SI)</b> — odatda odam aqli talab qiladigan ishlarni bajaradigan kompyuter tizimlari: rasmni tanish, nutqni tushunish, matn yozish, qaror taklif qilish.</p><p>Inglizcha qisqartmasi — <b>AI</b> (artificial intelligence).</p>', q: 'SI — bu dastur. U tirik emas va his qilmaydi.', t: T('AI qisqartmasi nimani bildiradi?', ['Sun’iy intellekt', 'Avtomatik internet', 'Aqlli ilova'], 0, 'Artificial intelligence — sun’iy intellekt.') },
    { s: 'Oddiy dasturdan farqi', m: '<p><b>Oddiy dastur</b>: dasturchi har bir qoidani o‘zi yozadi. Masalan, kalkulyator.</p><p><b>O‘rganadigan SI</b>: qoidalarni ko‘p misollardan o‘zi topadi. Masalan, spam xatni aniqlash.</p>', t: T('Kalkulyator qanday ishlaydi?', ['Misollardan o‘rganadi', 'Yozilgan qoidalar bilan', 'Taxmin qiladi'], 1, 'Unda hisoblash qoidalari oldindan yozilgan.') },
    { s: 'Tor va umumiy SI', m: '<p>Bugungi SI tizimlari ma’lum vazifalarni yaxshi bajaradi, lekin xato ham qiladi. Shaxmat dasturi zo‘r o‘ynaydi, ammo ovqat pishira olmaydi. Bunday tizim <b>tor SI</b> deyiladi.</p><p>Har qanday ishni odamdek uddalaydigan SI <b>umumiy SI</b> deb ataladi. U haqda olimlar hali bahslashmoqda.</p>', t: T('Faqat shaxmat o‘ynaydigan dastur qanday SI?', ['Umumiy', 'Tor'], 1, 'U bitta vazifaga mo‘ljallangan.') }
  ],
  amaliyotlar: [
    test('test', 'SI nima: test', [
      T('Sun’iy intellektga eng to‘g‘ri ta’rif?', ['Odam aqli kerak bo‘ladigan ishlarni bajaradigan kompyuter tizimi', 'Internetga ulangan har qanday qurilma', 'Juda tez protsessor', 'Odamga o‘xshagan robot'], 0, 'SI robot shaklida bo‘lishi shart emas.'),
      T('O‘rganadigan SI qoidalarni qayerdan oladi?', ['Misollardan (ma’lumotlardan)', 'Klaviaturadan', 'Monitordan', 'Hech qayerdan'], 0, 'Ko‘p misoldan qonuniyat topadi.'),
      T('Qaysi biri tor SI ga misol?', ['Yuzni tanib telefonni ochuvchi tizim', 'Har ishni qiladigan odam', 'Daftar', 'Klaviatura'], 0, 'Bitta vazifani bajaradi.'),
      T('SI haqidagi qaysi gap to‘g‘ri?', ['U xato qilishi mumkin', 'U hech qachon adashmaydi', 'U odamdek his qiladi', 'U elektrsiz ishlaydi'], 0, 'SI javobini tekshirish kerak.'),
      T('Kalkulyator nega o‘rganadigan SI emas?', ['Qoidalari oldindan yozilgan, misoldan o‘rganmaydi', 'U juda kichkina', 'Unda ekran bor', 'U tez ishlaydi'], 0, 'U har doim bir xil qoida bilan hisoblaydi.'),
      T('«Umumiy SI» deganda nima tushuniladi?', ['Turli ishlarni odamdek uddalaydigan SI', 'Hamma foydalanadigan sayt', 'Bepul dastur', 'Shaxmat dasturi'], 0, 'Bugungi tizimlar haqida bu borada bahs bor.') ]),
    tf('tf', 'To‘g‘rimi?', [F('SI — kompyuter dasturi.', true, 'Ha, u tirik mavjudot emas.'), F('Har bir robotda albatta SI bor.', false, 'Ko‘p robotlar oldindan yozilgan harakatni takrorlaydi.'), F('SI robotsiz ham bo‘ladi.', true, 'Masalan, telefondagi tarjimon.'), F('SI har doim to‘g‘ri javob beradi.', false, 'Xato qilishi mumkin.'), F('Shaxmat dasturi ovqat pishirishni ham biladi.', false, 'U faqat shaxmatga mo‘ljallangan.')]),
    sar('sar', 'SI yoki oddiy dastur?', 'Bu ishda odatda nima ishlatiladi?', ['O‘rganadigan SI', 'Oddiy qoidali dastur'], [['Suratdagi mushukni tanish', 0, 'Mushuklar har xil, qoida bilan yozish qiyin — misollardan o‘rganadi.'], ['Ikki sonni qo‘shish', 1, 'Aniq qoida bor.'], ['Ovozni matnga aylantirish', 0, 'Har kim har xil gapiradi — misollardan o‘rganadi.'], ['Budilnikni soat 7:00 da chalish', 1, 'Oddiy shart: vaqt = 7:00.'], ['Matnni boshqa tilga tarjima qilish', 0, 'Zamonaviy tarjimonlar matnlardan o‘rgangan.'], ['Ismlarni alifbo bo‘yicha saralash', 1, 'Aniq algoritm bor.']]),
    mos('moslash', 'Atamalar', [['SI', 'Odam aqli kerak ishlarni bajaradigan tizim'], ['Tor SI', 'Ma’lum vazifaga mo‘ljallangan tizim'], ['Umumiy SI', 'Turli ishlarni odamdek uddalaydigan tizim'], ['Oddiy dastur', 'Qoidalarini dasturchi yozgan']])
  ] },

{ id: 'si-tarix', nomi: 'SI tarixi va bugungi kun', qisqa: 'Turingdan chatbotlargacha.',
  dars: [
    { s: 'Boshlanishi', m: '<ul><li><b>1950</b> — Alan Tyuring «mashina o‘ylay oladimi?» degan savolni qo‘ydi va sinov taklif qildi.</li><li><b>1956</b> — AQShdagi Dartmut yig‘ilishi. «Artificial intelligence» nomi shu yig‘ilish uchun yozilgan taklifda paydo bo‘ldi.</li></ul>', t: T('«Mashina o‘ylay oladimi?» savolini 1950-yilda kim qo‘ydi?', ['Alan Tyuring', 'Bill Geyts', 'Isaak Nyuton'], 0, 'Tyuring — ingliz matematigi.') },
    { s: 'Mashhur g‘alabalar', m: '<ul><li><b>1997</b> — Deep Blue shaxmat bo‘yicha jahon chempioni Garri Kasparovni yengdi.</li><li><b>2016</b> — AlphaGo go o‘yinida Li Sedolni 4:1 hisobida yengdi.</li><li><b>2022</b> — ChatGPT chiqdi, chatbotlar ommalashdi.</li></ul>', t: T('Deep Blue qaysi o‘yinda g‘alaba qildi?', ['Go', 'Shaxmat', 'Futbol'], 1, '1997-yilda Kasparovni yengdi.') },
    { s: 'Bugun qayerda uchraydi', m: '<p>Xarita va yo‘l tavsiyasi, tarjimon, video tavsiyalari, spam filtri, telefon kamerasi, ovozli yordamchi, tibbiy suratlarni tahlil qilishda shifokorga yordam.</p>', q: 'SI — yordamchi. Muhim qarorni odam qabul qiladi.', t: T('Spam filtri nima qiladi?', ['Keraksiz xatlarni ajratadi', 'Rasm chizadi', 'Kompyuterni sovitadi'], 0, 'U xatni «spam» yoki «spam emas» deb ajratadi.') }
  ],
  amaliyotlar: [
    test('test', 'Tarix: test', [
      T('SI nomi (artificial intelligence) qaysi yilgi yig‘ilish bilan bog‘liq?', ['1956', '1856', '1997', '2016'], 0, 'Dartmut yig‘ilishi.'),
      T('AlphaGo 2016-yilda kimni yengdi?', ['Li Sedolni', 'Garri Kasparovni', 'Alan Tyuringni', 'Magnus Karlsenni'], 0, 'Go o‘yinida, 4:1.'),
      T('Deep Blue kimni yengdi?', ['Garri Kasparovni', 'Li Sedolni', 'Alan Tyuringni', 'Stiv Jobsni'], 0, '1997-yil, shaxmat.'),
      T('ChatGPT qaysi yili chiqdi?', ['2022', '1997', '2010', '1956'], 0, '2022-yil noyabrda.'),
      T('Tyuring sinovida nima tekshiriladi?', ['Mashina suhbatda odamdan farq qiladimi', 'Kompyuter tezligi', 'Internet tezligi', 'Ekran sifati'], 0, 'Hakam yozishma orqali kim odam, kim mashina ekanini topishga harakat qiladi.') ]),
    tar('tartib', 'Vaqt chizig‘i', [{ s: 'Eng eskisidan boshlab bosing.', q: ['Tyuring savoli', 'Dartmut yig‘ilishi', 'Deep Blue g‘alabasi', 'AlphaGo g‘alabasi', 'ChatGPT chiqishi'], i: '1950, 1956, 1997, 2016, 2022.' }]),
    mos('moslash', 'Yil va voqea', [['1950', 'Tyuring savoli'], ['1956', 'Dartmut yig‘ilishi'], ['1997', 'Deep Blue – Kasparov'], ['2016', 'AlphaGo – Li Sedol'], ['2022', 'ChatGPT']]),
    mos('hayot', 'Hayotda SI', [['Spam filtri', 'Keraksiz xatlarni ajratadi'], ['Navigator', 'Yo‘l va vaqtni taxmin qiladi'], ['Tarjimon', 'Matnni boshqa tilga o‘giradi'], ['Video tavsiyasi', 'Ko‘rganlaringizga o‘xshashini taklif qiladi'], ['Ovozli yordamchi', 'Aytilgan buyruqni bajaradi']])
  ] },

{ id: 'si-malumot', nomi: 'Ma’lumotlar — SI ozig‘i', qisqa: 'Belgi, yorliq va sifatli ma’lumot.', yopiq: true },

{ id: 'si-organish', nomi: 'Mashinali o‘rganish turlari', qisqa: 'O‘qituvchi bilan, o‘qituvchisiz va mukofot bilan.', yopiq: true },

{ id: 'si-model', nomi: 'O‘rgatish va sinash', qisqa: 'Model, aniqlik va yodlab olish xatosi.', yopiq: true },

{ id: 'si-neyron', nomi: 'Neyron tarmoqlar', qisqa: 'Sun’iy neyron, qatlam va vazn.', yopiq: true },

{ id: 'si-generativ', nomi: 'Generativ SI va til modellari', qisqa: 'Matn va rasm yaratadigan SI qanday ishlaydi.', yopiq: true },

{ id: 'si-yordamchi', nomi: 'SI yordamchi bilan ishlash', qisqa: 'Chatbotdan xat, reja va tushuntirish olish.', yopiq: true },

{ id: 'si-xavfsiz', nomi: 'Xavfsizlik, adolat va halollik', qisqa: 'Shaxsiy ma’lumot, soxta video, o‘qishda SI.', yopiq: true },

{ id: 'si-loyiha', nomi: 'Modul loyihasi: o‘z modelingizni o‘rgating', qisqa: 'Virtual laboratoriya va 1-modul yakuniy imtihoni.', yopiq: true }

] },

{ nomi: "2-modul. ChatGPT va Prompt Engineering", mavzular: [

{ id: 'si-chatbot', nomi: 'Chatbotlar va til modellari', qisqa: 'Matn yozadigan SI qanday ishlaydi.', yopiq: true },

{ id: 'si-gpt', nomi: "ChatGPT bilan ishni boshlash", qisqa: "Ekrandagi tugmalar, tariflar va sozlamalar.", yopiq: true },

{ id: 'si-prompt', nomi: 'Yaxshi so‘rov yozish', qisqa: 'Prompt: vazifa, sharoit, shakl.', yopiq: true },

{ id: 'si-rol', nomi: "Rol va auditoriya", qisqa: "SI ga rol berib, javobni moslash.", yopiq: true },

{ id: 'si-format', nomi: "Javob shakli va cheklovlar", qisqa: "Jadval, ro‘yxat, hajm va taqiqlar.", yopiq: true },

{ id: 'si-namuna', nomi: "Namuna bilan o‘rgatish", qisqa: "Few-shot: 1–3 misol bilan uslubni ko‘rsatish.", yopiq: true },

{ id: 'si-zanjir', nomi: "Vazifani bosqichlarga bo‘lish", qisqa: "G‘oya, reja, matn, tekshiruv.", yopiq: true },

{ id: 'si-tekshir', nomi: "Javobni tekshirish va yaxshilash", qisqa: "Fakt, mantiq, ohang.", yopiq: true },

{ id: 'si-kutubxona', nomi: "Promptlar kutubxonasi", qisqa: "10 yo‘nalish bo‘yicha tayyor so‘rovlar.", yopiq: true },

{ id: 'si-loyiha2', nomi: "Modul loyihasi: kontent reja", qisqa: "Promptlar zanjiri va 2-modul yakuniy imtihoni.", yopiq: true }

] },

{ nomi: "Keyingi mavzular", mavzular: [

{ id: 'si-korish', nomi: 'Rasm va ovozni tanish', qisqa: 'Kompyuter qanday «ko‘radi» va «eshitadi».', yopiq: true }

] }

] };
})();
