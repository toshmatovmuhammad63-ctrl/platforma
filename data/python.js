/* «Python» kursi.
   TK(savol, kod, variantlar, to‘g‘ri, izoh) — kod natijasini topish testi. Kod haqiqiy Python da ishlatib tekshirilgan.
   J(savol, [qabul qilinadigan javoblar], izoh, kod) — javobni yozish. */
(function () {
var T = function (s, v, j, i) { return { s: s, v: v, j: j, i: i }; };

var J = function (s, j, i, kd) { return { s: s, j: j, i: i, kod: kd }; };
function e(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function c(t) { return '<code>' + e(t) + '</code>'; }
function pre(t) { return '<pre class="kod">' + e(t) + '</pre>'; }
var TK = function (s, kod, v, j, i) { return { s: s, kod: kod, v: v.map(e), j: j, i: i, _kod: kod }; };
var NAT = 'Kod nima chiqaradi?';

PLATFORMA.mazmun['python'] = { bolimlar: [

/* ===================== 1-bo‘lim ===================== */
{ nomi: 'Python bilan tanishuv', mavzular: [

{ id: 'py-kirish', nomi: 'Python va print()', qisqa: 'Birinchi dastur: ekranga matn va son chiqarish.',
  dars: [
    { s: 'Python nima',
      m: '<p><b>Python</b> — o‘rganishga oson va juda mashhur dasturlash tili. Unda saytlar, o‘yinlar, sun’iy intellekt va hisob-kitob dasturlari yoziladi.</p><p>Python fayli ' + c('.py') + ' kengaytmali bo‘ladi. Kod yuqoridan pastga, qatorma-qator bajariladi.</p>',
      t: T('Python fayli kengaytmasi?', ['.py', '.pt', '.exe'], 0, '.py') },
    { s: 'print() — chiqarish',
      m: pre('print("Salom, dunyo!")\nprint(25)\nprint(2 + 3)') + '<p>Natija:</p>' + pre('Salom, dunyo!\n25\n5') + '<p>Matn <b>qo‘shtirnoq</b> ichida yoziladi. Son va ifoda qo‘shtirnoqsiz — Python ularni hisoblaydi.</p>',
      q: 'Matn — qo‘shtirnoq ichida. print("2+3") → 2+3, print(2+3) → 5.',
      t: T('' + c('print("2 + 3")') + ' nima chiqaradi?', ['5', '2 + 3', 'xato'], 1, 'Qo‘shtirnoq ichidagi matn o‘zgarmay chiqadi.') },
    { s: 'Bir nechta qiymat',
      m: pre('print("Yosh:", 12)\nprint("a", "b", "c", sep="-")') + '<p>Natija:</p>' + pre('Yosh: 12\na-b-c') + '<p>Vergul bilan ajratilgan qiymatlar orasiga <b>bo‘sh joy</b> qo‘yiladi. ' + c('sep') + ' — ajratuvchini o‘zgartiradi.</p>',
      t: T('' + c('print(1, 2, 3)') + ' natijasi?', ['123', '1 2 3', '6'], 1, 'Orasiga bo‘sh joy qo‘yiladi.') },
    { s: 'Izoh',
      m: pre('# Bu izoh — Python uni bajarmaydi\nprint("Salom")  # bu ham izoh') + '<p><b>#</b> dan keyingi yozuv — <b>izoh</b>. U dasturchi uchun eslatma.</p>',
      t: T('Python da izoh qaysi belgi bilan boshlanadi?', ['//', '#', '--'], 1, '#') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'print(): test', savollar: [
      TK(NAT, 'print(10 - 4)', ['6', '10 - 4', '104', 'xato'], 0, 'Ifoda hisoblanadi.'),
      TK(NAT, 'print("10 - 4")', ['6', '10 - 4', '"10 - 4"', 'xato'], 1, 'Matn o‘zgarmay chiqadi.'),
      TK(NAT, 'print("Ali", 12)', ['Ali12', 'Ali 12', 'Ali, 12', '"Ali" 12'], 1, 'Orasiga bo‘sh joy.'),
      TK(NAT, 'print(1, 2, 3, sep="")', ['1 2 3', '123', '6', '1,2,3'], 1, 'sep="" — ajratuvchisiz.'),
      TK(NAT, 'print(3, 4, sep="+")', ['7', '3+4', '3 + 4', '34'], 1, 'Ajratuvchi + belgisi.'),
      T('Python da izoh qanday yoziladi?', [c('# izoh'), c('// izoh'), c('<!-- izoh -->'), c('/* izoh */')], 0, '#'),
      TK(NAT, 'print("Salom" + "!")', ['Salom!', 'Salom !', 'Salom+!', 'xato'], 0, 'Satrlar qo‘shilsa — yopishadi.')
    ] },
    { id: 'natija', tur: 'javob', nomi: 'Natijani yozing', izoh: 'Kod ekranga nima chiqarishini aynan yozing.', savollar: [
      J('Nima chiqadi?', ['12'], '7 + 5 = 12.', 'print(7 + 5)'),
      J('Nima chiqadi?', ['7 + 5'], 'Qo‘shtirnoq ichidagi matn.', 'print("7 + 5")'),
      J('Nima chiqadi?', ['A B'], 'Vergul — bo‘sh joy.', 'print("A", "B")'),
      J('Nima chiqadi?', ['1/2/3'], 'sep="/".', 'print(1, 2, 3, sep="/")'),
      J('Bo‘sh joyni to‘ldiring: ekranga Salom chiqsin.', ['print'], 'print() — chiqarish funksiyasi.', '_____("Salom")')
    ] }
  ] },

{ id: 'py-ozgaruvchi', nomi: 'O‘zgaruvchilar va turlar', qisqa: 'Qiymat saqlash, int, float, str, bool va type().',
  dars: [
    { s: 'O‘zgaruvchi',
      m: pre('ism = "Lola"\nyosh = 12\nprint(ism, yosh)') + '<p>' + c('=') + ' — <b>qiymat berish</b> (tenglik emas!). Chapdagi nomga o‘ngdagi qiymat yoziladi.</p><p>Nom qoidasi: harf yoki _ bilan boshlanadi, bo‘sh joysiz, kichik-katta harf farq qiladi (' + c('yosh') + ' va ' + c('Yosh') + ' — har xil).</p>',
      q: '= — qiymat berish. Nom raqam bilan boshlanmaydi.',
      t: T('Qaysi nom to‘g‘ri?', [c('2sinf'), c('sinf_2'), c('mening ismim')], 1, 'Raqam bilan boshlanmaydi, bo‘sh joy bo‘lmaydi.') },
    { s: 'Qiymatni yangilash',
      m: pre('x = 5\nx = x + 3\nprint(x)') + '<p>Natija: <b>8</b>. Avval o‘ng tomon hisoblanadi (5 + 3), keyin x ga yoziladi.</p><p>Qisqa yozuv: ' + c('x += 3') + ' — xuddi ' + c('x = x + 3') + '.</p>',
      t: T('' + c('a = 10; a = a - 4') + ' dan keyin a?', ['10', '6', '4'], 1, '10 − 4 = 6.') },
    { s: 'Ma’lumot turlari',
      m: '<table><tr><td>' + c('int') + '</td><td>butun son</td><td>' + c('7, -3, 0') + '</td></tr><tr><td>' + c('float') + '</td><td>kasr son</td><td>' + c('3.14, 2.0') + '</td></tr><tr><td>' + c('str') + '</td><td>satr (matn)</td><td>' + c('"salom"') + '</td></tr><tr><td>' + c('bool') + '</td><td>mantiqiy</td><td>' + c('True, False') + '</td></tr></table><p>' + c('type(x)') + ' — turini aytadi: ' + c('type(3.5)') + ' → ' + c("<class 'float'>") + '.</p><p>Diqqat: kasr son <b>nuqta</b> bilan yoziladi: 3.5 (vergul emas).</p>',
      q: 'int — butun, float — kasr, str — matn, bool — True/False.',
      t: T('' + c('"25"') + ' qaysi tur?', [c('int'), c('str'), c('float')], 1, 'Qo‘shtirnoq ichida — satr.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'O‘zgaruvchilar: test', savollar: [
      TK(NAT, 'a = 4\nb = a * 3\nprint(b)', ['12', '43', 'a * 3', '7'], 0, '4 × 3 = 12.'),
      TK(NAT, 'x = 2\nx = x + 5\nx = x * 2\nprint(x)', ['9', '14', '12', '7'], 1, '(2 + 5) × 2 = 14.'),
      TK(NAT, 'n = 10\nn += 5\nprint(n)', ['10', '15', '5', '105'], 1, 'n = n + 5.'),
      TK(NAT, 'print(type(7))', ["<class 'int'>", "<class 'str'>", "<class 'float'>", 'int'], 0, '7 — butun son.'),
      TK(NAT, 'print(type(7.0))', ["<class 'int'>", "<class 'float'>", "<class 'str'>", 'float'], 1, 'Nuqta bor — float.'),
      T('Qaysi nom NOTO‘G‘RI?', [c('ball'), c('_soni'), c('my-name'), c('yosh2')], 2, 'Chiziqcha (-) ayirish belgisi, nomda bo‘lmaydi.'),
      T('' + c('True') + ' qaysi tur?', [c('str'), c('int'), c('bool'), c('float')], 2, 'Mantiqiy tur.'),
      TK(NAT, 'a = 3\nb = a\na = 8\nprint(b)', ['8', '3', '11', 'a'], 1, 'b ga 3 yozilgan edi, a keyin o‘zgardi — b o‘zgarmaydi.')
    ] },
    { id: 'natija', tur: 'javob', nomi: 'Natijani yozing', savollar: [
      J('Nima chiqadi?', ['15'], '5 × 3 = 15.', 'a = 5\nb = 3\nprint(a * b)'),
      J('Nima chiqadi?', ['9'], '4 + 5 = 9.', 'x = 4\nx += 5\nprint(x)'),
      J('Nima chiqadi?', ['Lola 12'], 'Ikki qiymat bo‘sh joy bilan.', 'ism = "Lola"\nyosh = 12\nprint(ism, yosh)'),
      J('Nima chiqadi?', ["<class 'str'>"], 'Qo‘shtirnoq — satr.', 'print(type("5"))'),
      J('Bo‘sh joyni to‘ldiring: o‘zgaruvchining turini chiqarish.', ['type'], 'type() — turni aytadi.', 'x = 3.5\nprint(_____(x))')
    ] }
  ] },

{ id: 'py-arifmetika', nomi: 'Arifmetik amallar', qisqa: '+, −, *, /, //, %, ** va amallar tartibi.',
  dars: [
    { s: 'Asosiy amallar',
      m: '<table><tr><td>' + c('+') + '</td><td>qo‘shish</td><td>' + c('7 + 2') + ' → 9</td></tr><tr><td>' + c('-') + '</td><td>ayirish</td><td>' + c('7 - 2') + ' → 5</td></tr><tr><td>' + c('*') + '</td><td>ko‘paytirish</td><td>' + c('7 * 2') + ' → 14</td></tr><tr><td>' + c('/') + '</td><td>bo‘lish</td><td>' + c('7 / 2') + ' → 3.5</td></tr></table><p>' + c('/') + ' har doim <b>float</b> beradi: ' + c('8 / 2') + ' → ' + c('4.0') + '.</p>',
      t: T('' + c('print(9 / 3)') + ' nima chiqaradi?', ['3', '3.0', '3.3'], 1, '/ doim kasr son beradi.') },
    { s: 'Butun bo‘lish, qoldiq, daraja',
      m: '<table><tr><td>' + c('//') + '</td><td>butun bo‘lish</td><td>' + c('17 // 5') + ' → 3</td></tr><tr><td>' + c('%') + '</td><td>qoldiq</td><td>' + c('17 % 5') + ' → 2</td></tr><tr><td>' + c('**') + '</td><td>daraja</td><td>' + c('2 ** 3') + ' → 8</td></tr></table><p>17 = 3 × 5 + 2. Son juftmi? ' + c('n % 2 == 0') + '. Oxirgi raqam: ' + c('n % 10') + '.</p>',
      q: '// — butun qism, % — qoldiq, ** — daraja.',
      t: T('' + c('print(23 % 10)') + '?', ['2', '3', '2.3'], 1, '23 = 2 × 10 + 3.') },
    { s: 'Amallar tartibi',
      m: '<ol><li>qavslar ' + c('( )') + '</li><li>daraja ' + c('**') + '</li><li>' + c('* / // %') + ' (chapdan o‘ngga)</li><li>' + c('+ -') + ' (chapdan o‘ngga)</li></ol>' + pre('print(2 + 3 * 4)    # 14\nprint((2 + 3) * 4)  # 20'),
      t: T('' + c('print(10 - 2 * 3)') + '?', ['24', '4', '16'], 1, 'Avval 2 × 3 = 6, keyin 10 − 6 = 4.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Arifmetika: test', savollar: [
      TK(NAT, 'print(17 // 5)', ['3', '3.4', '2', '3.0'], 0, 'Butun qism.'),
      TK(NAT, 'print(17 % 5)', ['3', '2', '3.4', '12'], 1, 'Qoldiq.'),
      TK(NAT, 'print(2 ** 5)', ['10', '32', '25', '7'], 1, '2⁵ = 32.'),
      TK(NAT, 'print(10 / 4)', ['2', '2.5', '2.0', '3'], 1, 'Oddiy bo‘lish.'),
      TK(NAT, 'print(3 + 2 ** 2)', ['25', '7', '10', '9'], 1, 'Avval daraja: 4, keyin 3 + 4.'),
      TK(NAT, 'print((3 + 2) ** 2)', ['25', '7', '10', '13'], 0, 'Qavs: 5² = 25.'),
      TK(NAT, 'print(20 // 6 + 20 % 6)', ['5', '3', '2', '6'], 0, '3 + 2 = 5.'),
      TK(NAT, 'print(8 / 2)', ['4', '4.0', '16', '6'], 1, '/ — float.'),
      TK(NAT, 'n = 345\nprint(n % 10)', ['3', '5', '34', '0'], 1, 'Oxirgi raqam — 10 ga bo‘lgandagi qoldiq.'),
      TK(NAT, 'n = 345\nprint(n // 10)', ['34', '5', '34.5', '3'], 0, 'Oxirgi raqam tashlanadi.')
    ] },
    { id: 'natija', tur: 'javob', nomi: 'Natijani yozing', savollar: [
      J('Nima chiqadi?', ['4'], '29 // 7 = 4 (4 × 7 = 28).', 'print(29 // 7)'),
      J('Nima chiqadi?', ['1'], '29 = 4 × 7 + 1.', 'print(29 % 7)'),
      J('Nima chiqadi?', ['81'], '3⁴ = 81.', 'print(3 ** 4)'),
      J('Nima chiqadi?', ['20'], '(1 + 4) × 4 = 20.', 'print((1 + 4) * 4)'),
      J('Nima chiqadi?', ['3.5'], '7 / 2 = 3.5.', 'print(7 / 2)'),
      J('Bo‘sh joyni to‘ldiring: son juft ekanini tekshirish.', ['%'], 'Qoldiq amali.', 'if n _____ 2 == 0:\n    print("juft")')
    ] }
  ] },

{ id: 'py-input', nomi: 'Kiritish: input()', qisqa: 'Foydalanuvchidan ma’lumot olish va int() bilan songa aylantirish.',
  dars: [
    { s: 'input()',
      m: pre('ism = input("Ismingiz: ")\nprint("Salom,", ism)') + '<p>' + c('input()') + ' foydalanuvchi yozguncha kutadi va yozilganni <b>satr (str)</b> sifatida qaytaradi.</p>',
      t: T('input() qaysi turdagi qiymat qaytaradi?', [c('int'), c('str'), c('bool')], 1, 'Har doim satr.') },
    { s: 'Songa aylantirish',
      m: pre('a = input()      # foydalanuvchi 5 yozdi\nprint(a + a)     # 55  (satrlar yopishdi!)\nb = int(input()) # 5\nprint(b + b)     # 10') + '<ul><li>' + c('int()') + ' — butun songa;</li><li>' + c('float()') + ' — kasr songa;</li><li>' + c('str()') + ' — satrga aylantiradi.</li></ul>',
      q: 'Son bilan hisoblash kerak bo‘lsa: int(input()).',
      t: T('Foydalanuvchi 3 yozdi. ' + c('x = input(); print(x * 2)') + '?', ['6', '33', 'xato'], 1, 'Satr × 2 — ikki marta takrorlanadi: 33.') },
    { s: 'Turlar aralashsa',
      m: pre('yosh = 12\nprint("Yoshim " + str(yosh))') + '<p>Satrga sonni ' + c('+') + ' bilan qo‘shib bo‘lmaydi — xato beradi. Avval ' + c('str()') + ' kerak yoki vergul bilan chiqaring: ' + c('print("Yoshim", yosh)') + '.</p>',
      t: T('' + c('print("Ball: " + 5)') + ' nima beradi?', ['Ball: 5', 'Xato (TypeError)', 'Ball: '], 1, 'str + int — xato.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'input(): test', savollar: [
      T('Kiritilgan matnni butun songa aylantirish?', [c('str(input())'), c('int(input())'), c('input(int)'), c('number(input())')], 1, 'int().'),
      TK(NAT, 'print(int("7") + 3)', ['73', '10', 'xato', '7 + 3'], 1, 'int("7") = 7.'),
      TK(NAT, 'print("7" + "3")', ['10', '73', 'xato', '7 3'], 1, 'Satrlar yopishadi.'),
      TK(NAT, 'print(str(4) + str(4))', ['8', '44', '16', 'xato'], 1, 'Satrlar: "4" + "4".'),
      TK(NAT, 'print(float("2.5") * 2)', ['5.0', '2.52.5', '5', 'xato'], 0, '2.5 × 2 = 5.0.'),
      TK(NAT, 'print("ha" * 3)', ['hahaha', 'ha3', 'xato', 'ha ha ha'], 0, 'Satr × son — takrorlash.')
    ] },
    { id: 'natija', tur: 'javob', nomi: 'Bo‘sh joyni to‘ldiring', savollar: [
      J('Kiritilgan son bilan hisoblash uchun bo‘sh joyga nima yoziladi?', ['int'], 'int() songa aylantiradi.', 'n = _____(input())\nprint(n * 2)'),
      J('Nima chiqadi?', ['15'], '"1" + "5" = "15" (satr).', 'print("1" + "5")'),
      J('Nima chiqadi?', ['6'], '1 + 5 = 6.', 'print(int("1") + int("5"))'),
      J('Bo‘sh joyni to‘ldiring: sonni satrga aylantirish.', ['str'], 'str().', 'yosh = 12\nprint("Yosh: " + _____(yosh))')
    ] }
  ] },

{ id: 'py-satr', nomi: 'Satrlar', qisqa: 'len(), indeks, kesma, upper(), f-satr.',
  dars: [
    { s: 'Uzunlik va indeks',
      m: pre('s = "PYTHON"\nprint(len(s))   # 6\nprint(s[0])     # P\nprint(s[-1])    # N') + '<p>Indeks (tartib raqami) <b>0 dan</b> boshlanadi. ' + c('s[-1]') + ' — oxirgi belgi.</p><table><tr><td>P</td><td>Y</td><td>T</td><td>H</td><td>O</td><td>N</td></tr><tr><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr></table>',
      q: 'Indeks 0 dan boshlanadi. Oxirgi indeks = len − 1.',
      t: T('' + c('s = "OLMA"; print(s[1])') + '?', ['O', 'L', 'M'], 1, 'Indeks 0 — O, 1 — L.') },
    { s: 'Kesma',
      m: pre('s = "INFORMATIKA"\nprint(s[0:4])   # INFO\nprint(s[2:])    # FORMATIKA\nprint(s[:3])    # INF\nprint(s[::-1])  # AKITAMROFNI') + '<p>' + c('s[a:b]') + ' — a dan <b>b gacha</b> (b kirmaydi). ' + c('[::-1]') + ' — teskari.</p>',
      q: 's[a:b] — a kiradi, b kirmaydi.',
      t: T('' + c('"SALOM"[1:3]') + '?', ['SAL', 'AL', 'ALO'], 1, 'Indeks 1 va 2: A, L.') },
    { s: 'Foydali usullar',
      m: '<ul><li>' + c('s.upper()') + ' — KATTA, ' + c('s.lower()') + ' — kichik;</li><li>' + c('s.replace("a", "o")') + ' — almashtirish;</li><li>' + c('s.count("a")') + ' — nechta;</li><li>' + c('"a" in s') + ' — bormi (True/False).</li></ul>' + pre('ism = "Ali"\nyosh = 12\nprint(f"{ism} {yosh} yoshda")  # Ali 12 yoshda') + '<p><b>f-satr</b>: qo‘shtirnoq oldida f, o‘zgaruvchi { } ichida.</p>',
      t: T('' + c('"olma".upper()') + '?', ['Olma', 'OLMA', 'olma'], 1, 'upper — hammasi katta.') }
  ],
  amaliyotlar: [
    { id: 'test', tur: 'test', nomi: 'Satrlar: test', savollar: [
      TK(NAT, 'print(len("Toshkent"))', ['7', '8', '9', '6'], 1, '8 ta harf.'),
      TK(NAT, 's = "KITOB"\nprint(s[-1])', ['K', 'B', 'O', 'xato'], 1, '-1 — oxirgi.'),
      TK(NAT, 's = "KITOB"\nprint(s[1:4])', ['KIT', 'ITO', 'ITOB', 'TOB'], 1, 'Indeks 1, 2, 3.'),
      TK(NAT, 'print("abc"[::-1])', ['abc', 'cba', 'bca', 'xato'], 1, 'Teskari.'),
      TK(NAT, 'print("banan".count("a"))', ['1', '2', '3', '5'], 1, 'b-a-n-a-n: ikkita a.'),
      TK(NAT, 'print("a" in "olma")', ['True', 'False', 'a', '1'], 0, 'olma da a bor.'),
      TK(NAT, 'print("salom".replace("s", "S"))', ['salom', 'Salom', 'SALOM', 'S'], 1, 's → S.'),
      TK(NAT, 'x = 5\nprint(f"x = {x * 2}")', ['x = 10', 'x = {x * 2}', 'x = 5', '10'], 0, '{ } ichidagi ifoda hisoblanadi.')
    ] },
    { id: 'natija', tur: 'javob', nomi: 'Natijani yozing', savollar: [
      J('Nima chiqadi?', ['5'], '5 ta belgi.', 'print(len("salom"))'),
      J('Nima chiqadi?', ['D'], 'Indeks 0.', 's = "DASTUR"\nprint(s[0])'),
      J('Nima chiqadi?', ['TUR'], 'Indeks 3 dan oxirigacha.', 's = "DASTUR"\nprint(s[3:])'),
      J('Nima chiqadi?', ['MAKTAB'], 'upper().', 'print("maktab".upper())'),
      J('Nima chiqadi?', ['kitob'], 'Teskari: b-o-t-i-k → k-i-t-o-b.', 'print("botik"[::-1])'),
      J('Bo‘sh joyni to‘ldiring: satr uzunligi.', ['len'], 'len().', 'print(_____("Python"))')
    ] }
  ] }

] },

/* ===================== 2-bo‘lim ===================== */
{ nomi: 'Shart va takrorlash', mavzular: [

{ id: 'py-shart', nomi: 'Shart: if, elif, else', qisqa: 'Taqqoslash va tarmoqlanish.', yopiq: true },

{ id: 'py-mantiq', nomi: 'Mantiqiy amallar', qisqa: 'and, or, not va murakkab shartlar.', yopiq: true },

{ id: 'py-for', nomi: 'for sikli va range()', qisqa: 'Belgilangan marta takrorlash, yig‘indi va sanash.', yopiq: true },

{ id: 'py-while', nomi: 'while sikli', qisqa: 'Shart bajarilguncha takrorlash, break va raqamlar bilan ishlash.', yopiq: true }

] },

/* ===================== 3-bo‘lim ===================== */
{ nomi: 'Ro‘yxat, lug‘at va funksiya', mavzular: [

{ id: 'py-royxat', nomi: 'Ro‘yxatlar (list)', qisqa: 'Ro‘yxat tuzish, indeks, append, len, sum, max, min, sort.', yopiq: true },

{ id: 'py-lugat', nomi: 'Lug‘atlar (dict)', qisqa: 'Kalit va qiymat juftliklari.', yopiq: true },

{ id: 'py-funksiya', nomi: 'Funksiyalar', qisqa: 'def, parametr, return.', yopiq: true },

{ id: 'py-masalalar', nomi: 'Kichik algoritmlar', qisqa: 'Faktorial, tub son, eng katta raqam, Fibonachchi — imtihonda ko‘p uchraydigan masalalar.', yopiq: true }

] }

] };
})();
