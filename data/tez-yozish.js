/* «Tez yozish» kursi: o‘n barmoq usuli va klaviatura mashqlari.
   Mashq (tur: 'yozish'): { matnlar: [...], aniqlik: kerakli aniqlik % }
   Mashq matnlarida o‘ va g‘ oddiy apostrof (') bilan yoziladi — klaviaturada shu tugma bor. */
(function () {
var T = function (s, v, j, i) { return { s: s, v: v, j: j, i: i }; };

function k(t) { return '<kbd>' + t + '</kbd>'; }
function yoz(id, nomi, matnlar, aniqlik) { return { id: id, tur: 'yozish', nomi: nomi, matnlar: matnlar, aniqlik: aniqlik || 90 }; }

PLATFORMA.mazmun['tez-yozish'] = { bolimlar: [

{ nomi: 'O‘n barmoq usuli', mavzular: [

{ id: 'ty-holat', nomi: 'To‘g‘ri o‘tirish va barmoqlar holati', qisqa: 'Asosiy qator, F va J dagi do‘mboqchalar.',
  dars: [
    { s: 'Nima uchun o‘n barmoq',
      m: '<p><b>O‘n barmoq usuli</b> — klaviaturaga qaramasdan, har bir tugmani o‘z barmog‘i bilan bosish. Bu usulda yozish ikki barmoq bilan yozishdan bir necha barobar tez va kam xatoli bo‘ladi.</p><p>Boshida sekin chiqadi — bu normal. Avval <b>aniqlik</b>, keyin tezlik.</p>',
      q: 'Avval aniqlik, keyin tezlik.',
      t: T('O‘rganishning boshida nimaga e’tibor berish kerak?', ['Tezlikka', 'Aniqlikka', 'Klaviaturaga qarashga'], 1, 'Aniq yozish odatga aylangach, tezlik o‘zi oshadi.') },
    { s: 'To‘g‘ri o‘tirish',
      m: '<ul><li>Orqa tik, oyoqlar polda.</li><li>Ekran ko‘z darajasida yoki biroz pastda, taxminan qo‘l uzunligi masofasida.</li><li>Tirsaklar taxminan to‘g‘ri burchakda, bilaklar osilib turadi — stolga tirab qo‘yilmaydi.</li></ul>',
      t: T('Yozayotganda bilaklar qanday turadi?', ['Stolga tirab qo‘yiladi', 'Osilib turadi', 'Klaviatura ustiga qo‘yiladi'], 1, 'Bilakni tiramaslik charchoqni kamaytiradi.') },
    { s: 'Asosiy qator',
      m: '<p>Barmoqlar doim <b>asosiy qatorga</b> qaytadi:</p><ul><li>chap qo‘l: ' + k('A') + ' kichik barmoq, ' + k('S') + ' nomsiz, ' + k('D') + ' o‘rta, ' + k('F') + ' ko‘rsatkich;</li><li>o‘ng qo‘l: ' + k('J') + ' ko‘rsatkich, ' + k('K') + ' o‘rta, ' + k('L') + ' nomsiz, ' + k(';') + ' kichik barmoq;</li><li>bosh barmoqlar — ' + k('Probel') + ' ustida.</li></ul><p>' + k('F') + ' va ' + k('J') + ' tugmalarida kichik <b>do‘mboqcha</b> bor — ko‘rsatkich barmoqlar ularni qaramasdan topadi.</p>',
      q: 'Chap: A S D F. O‘ng: J K L ;. Do‘mboqchalar F va J da.',
      t: T('Do‘mboqchali tugmalar qaysilar?', ['A va ;', 'F va J', 'D va K'], 1, 'Ko‘rsatkich barmoqlar shu yerda turadi.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Barmoqlar holati: test', savollar: [
      T('Chap qo‘l ko‘rsatkich barmog‘i qaysi tugmada turadi?', ['A', 'F', 'J', 'D'], 1, 'F.'),
      T('O‘ng qo‘l ko‘rsatkich barmog‘i?', ['J', 'K', 'F', 'L'], 0, 'J.'),
      T('A tugmasini qaysi barmoq bosadi?', ['Chap ko‘rsatkich', 'Chap kichik barmoq', 'O‘ng kichik barmoq', 'Bosh barmoq'], 1, 'Chap kichik barmoq.'),
      T('Probelni qaysi barmoq bosadi?', ['Ko‘rsatkich', 'Bosh barmoq', 'Kichik barmoq', 'O‘rta barmoq'], 1, 'Bosh barmoq.'),
      T('K tugmasini qaysi barmoq bosadi?', ['O‘ng o‘rta', 'O‘ng ko‘rsatkich', 'Chap o‘rta', 'O‘ng nomsiz'], 0, 'J K L ; — ko‘rsatkich, o‘rta, nomsiz, kichik.'),
      T('O‘n barmoq usulining asosiy qoidasi?', ['Klaviaturaga qarab yozish', 'Qaramasdan, har tugmani o‘z barmog‘i bilan bosish', 'Faqat ikki barmoq bilan yozish', 'Juda tez bosish'], 1, 'Ko‘r usul ham deyiladi.')
    ] },
    yoz('mashq', 'Asosiy qatorni his qiling', ['fff jjj fff jjj', 'ddd kkk ddd kkk', 'sss lll sss lll', 'fj fj dk dk sl sl', 'asdf jkl; asdf jkl;'])
  ] },

{ id: 'ty-asosiy', nomi: 'Asosiy qator: A S D F G H J K L', qisqa: 'Ko‘rsatkich barmoqlar G va H ga ham boradi.',
  dars: [
    { s: 'G va H',
      m: '<p>Ko‘rsatkich barmoqlar ikkitadan tugmaga xizmat qiladi:</p><ul><li>chap ko‘rsatkich: ' + k('F') + ' va ' + k('G') + ';</li><li>o‘ng ko‘rsatkich: ' + k('J') + ' va ' + k('H') + '.</li></ul><p>G yoki H ni bosgach, barmoq darhol F yoki J ga qaytadi.</p>',
      t: T('H tugmasini qaysi barmoq bosadi?', ['Chap ko‘rsatkich', 'O‘ng ko‘rsatkich', 'O‘ng o‘rta'], 1, 'H — o‘ng ko‘rsatkich, J yonida.') },
    { s: 'Ritm',
      m: '<p>Tugmalarni bir xil tezlikda, xuddi soat chiqillashi kabi bosing. Shoshilib, keyin to‘xtab qolishdan ko‘ra, sekin va tekis yozish yaxshiroq.</p><p>Xato qilsangiz, to‘xtamang — davom eting. Mashq oxirida aniqlikni ko‘rasiz.</p>',
      t: T('Qanday yozish to‘g‘ri?', ['Bir tekis ritmda', 'Bir shoshib, bir to‘xtab'], 0, 'Tekis ritm tezlikni barqaror oshiradi.') }
  ],
  amaliyotlar: [
    yoz('mashq', 'Asosiy qator mashqi', ['fg fg hj hj gh gh', 'ask ask lad lad', 'shall glass flask', 'a lad has a glass', 'gas, flag, hall, salad', 'dad has a glass flask']),
    { id: 'test', tur: 'test', nomi: 'Asosiy qator: test', savollar: [
      T('G tugmasini qaysi barmoq bosadi?', ['Chap ko‘rsatkich', 'O‘ng ko‘rsatkich', 'Chap o‘rta', 'Chap kichik'], 0, 'F va G — chap ko‘rsatkich.'),
      T('L tugmasini qaysi barmoq bosadi?', ['O‘ng nomsiz', 'O‘ng kichik', 'O‘ng o‘rta', 'Chap nomsiz'], 0, 'J K L — ko‘rsatkich, o‘rta, nomsiz.'),
      T('S tugmasini qaysi barmoq bosadi?', ['Chap nomsiz', 'Chap o‘rta', 'Chap kichik', 'O‘ng nomsiz'], 0, 'A S D F — kichik, nomsiz, o‘rta, ko‘rsatkich.'),
      T('Tugmani bosgach barmoq qayerga qaytadi?', ['Asosiy qatorga', 'Probel ustiga', 'Sichqonchaga', 'Hech qayerga'], 0, 'Har doim asosiy qatorga.')
    ] }
  ] },

{ id: 'ty-yuqori', nomi: 'Yuqori qator: Q W E R T Y U I O P', qisqa: 'Barmoqlar asosiy qatordan yuqoriga cho‘ziladi.',
  dars: [
    { s: 'Kim nimani bosadi',
      m: '<p>Har bir barmoq o‘z ustunidagi tugmaga yuqoriga cho‘ziladi:</p><ul><li>' + k('Q') + ' — chap kichik, ' + k('W') + ' — chap nomsiz, ' + k('E') + ' — chap o‘rta, ' + k('R') + ' ' + k('T') + ' — chap ko‘rsatkich;</li><li>' + k('Y') + ' ' + k('U') + ' — o‘ng ko‘rsatkich, ' + k('I') + ' — o‘ng o‘rta, ' + k('O') + ' — o‘ng nomsiz, ' + k('P') + ' — o‘ng kichik.</li></ul>',
      q: 'Har barmoq o‘z ustunida ishlaydi: A ustidagi Q ni ham A barmog‘i bosadi.',
      t: T('E tugmasini qaysi barmoq bosadi?', ['Chap o‘rta', 'Chap ko‘rsatkich', 'O‘ng o‘rta'], 0, 'D ustida E — chap o‘rta.') },
    { s: 'Ekranda yordamchi klaviatura',
      m: '<p>Mashqda ekranda klaviatura chiqadi: bir xil rangdagi tugmalarni bir xil barmoq bosadi, keyingi tugma <b>sariq</b> bilan belgilanadi. Unga faqat adashganda qarang — asosiy maqsad qaramasdan yozish.</p>',
      t: T('Ekrandagi klaviaturada bir xil rang nimani bildiradi?', ['Bir xil barmoq', 'Bir xil harf', 'Xato'], 0, 'Har barmoqning o‘z rangi bor.') }
  ],
  amaliyotlar: [
    yoz('mashq', 'Yuqori qator mashqi', ['fr fr ju ju de de ki ki', 'sw sw lo lo aq aq ;p ;p', 'quiet power tower', 'we are here to type', 'request your fresh tea', 'it is a quiet day'])
  ] },

{ id: 'ty-pastki', nomi: 'Pastki qator: Z X C V B N M', qisqa: 'Barmoqlar pastga bukiladi, vergul va nuqta.',
  dars: [
    { s: 'Pastki qator',
      m: '<ul><li>' + k('Z') + ' — chap kichik, ' + k('X') + ' — chap nomsiz, ' + k('C') + ' — chap o‘rta, ' + k('V') + ' ' + k('B') + ' — chap ko‘rsatkich;</li><li>' + k('N') + ' ' + k('M') + ' — o‘ng ko‘rsatkich, ' + k(',') + ' — o‘ng o‘rta, ' + k('.') + ' — o‘ng nomsiz, ' + k('/') + ' — o‘ng kichik.</li></ul>',
      t: T('M tugmasini qaysi barmoq bosadi?', ['O‘ng ko‘rsatkich', 'O‘ng o‘rta', 'Chap ko‘rsatkich'], 0, 'J ostida M — o‘ng ko‘rsatkich.') },
    { s: 'Ko‘p adashtiriladigan tugmalar',
      m: '<p>' + k('B') + ' — <b>chap</b> ko‘rsatkich (o‘ngga yaqin tursa ham). ' + k('N') + ' — <b>o‘ng</b> ko‘rsatkich. Shu ikkisini sekin, alohida mashq qiling.</p>',
      t: T('B tugmasi qaysi qo‘l bilan bosiladi?', ['Chap', 'O‘ng'], 0, 'B — chap ko‘rsatkich.') }
  ],
  amaliyotlar: [
    yoz('mashq', 'Pastki qator mashqi', ['fv fv jm jm dc dc k, k,', 'bn bn bn vm vm vm', 'zebra, box, can, man.', 'van, cab, numb, comb.', 'mix the big brown box.', 'a calm man can climb.']),
    { id: 'test', tur: 'test', nomi: 'Qaysi barmoq: test', savollar: [
      T('X tugmasi?', ['Chap nomsiz', 'Chap kichik', 'Chap o‘rta', 'O‘ng nomsiz'], 0, 'S ostida X — chap nomsiz.'),
      T('N tugmasi?', ['Chap ko‘rsatkich', 'O‘ng ko‘rsatkich', 'O‘ng o‘rta', 'Bosh barmoq'], 1, 'N — o‘ng ko‘rsatkich.'),
      T('P tugmasi?', ['O‘ng kichik', 'O‘ng nomsiz', 'Chap kichik', 'O‘ng ko‘rsatkich'], 0, '; ustida P — o‘ng kichik.'),
      T('C tugmasi?', ['Chap o‘rta', 'Chap ko‘rsatkich', 'O‘ng o‘rta', 'Chap nomsiz'], 0, 'D ostida C — chap o‘rta.'),
      T('Nuqta (.) tugmasi?', ['O‘ng nomsiz', 'O‘ng kichik', 'O‘ng o‘rta', 'Chap nomsiz'], 0, 'L ostida — o‘ng nomsiz.'),
      T('T tugmasi?', ['Chap ko‘rsatkich', 'O‘ng ko‘rsatkich', 'Chap o‘rta', 'Chap nomsiz'], 0, 'R va T — chap ko‘rsatkich.')
    ] }
  ] }

] },

{ nomi: 'Belgilar, raqamlar va matnlar', mavzular: [

{ id: 'ty-shift', nomi: 'Katta harflar va tinish belgilari', qisqa: 'Shift — qarama-qarshi qo‘l bilan.', yopiq: true },

{ id: 'ty-raqam', nomi: 'Raqamlar qatori', qisqa: 'Raqamlarga cho‘zilish va qaytish.', yopiq: true },

{ id: 'ty-matn', nomi: 'So‘z va gaplar', qisqa: 'O‘zbekcha so‘z va gaplar bilan mashq.', yopiq: true },

{ id: 'ty-tezlik', nomi: 'Tezlikni oshirish', qisqa: 'Tezlik qanday o‘lchanadi va qanday oshiriladi.', yopiq: true }

] }

] };
})();
