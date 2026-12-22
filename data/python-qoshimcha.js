/* «Python» kursiga qo‘shimcha amaliyotlar. Javoblar haqiqiy Python da olingan; pyrun.py qayta tekshiradi. */
(function () {
function e(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
var J = function (kod, j, i) { return { s: 'Nima chiqadi?', j: [j], i: i, kod: kod }; };
var TK = function (kod, v, i) { return { s: 'Kod nima chiqaradi?', kod: kod, _kod: kod, v: v.map(e), j: 0, i: i }; };
var M = function (ifoda, natija) { return ['<code>' + e(ifoda) + '</code>', natija]; };
var Q = {
'py-kirish': [
    { id: 'natija2', tur: 'javob', nomi: 'Kodni o‘qing', izoh: 'Kod ekranga nima chiqarishini yozing.', savollar: [
      J("print(\"Toshkent\")", "Toshkent", "Matn qo‘shtirnoqsiz chiqadi."),
      J("print(8 - 3 + 1)", "6", "8 − 3 = 5, 5 + 1 = 6."),
      J("print(\"Bir\", \"Ikki\", sep=\"*\")", "Bir*Ikki", "sep — ajratuvchi."),
      J("print(\"A\", end=\"\")\nprint(\"B\")", "AB", "end=\"\" — yangi qatorga o‘tmaydi."),
      J("# print(1)\nprint(2)", "2", "Birinchi qator — izoh."),
      J("print(\"5\" + \"5\")", "55", "Ikki matn yopishadi.")
    ] },
    { id: 'test2', tur: 'test', nomi: 'Diqqat bilan: test', savollar: [
      TK("print(\"Son:\", 4 + 4)", ["Son: 8", "Son: 4 + 4", "Son:8", "8"], "Vergul bo‘sh joy qo‘yadi, ifoda hisoblanadi."),
      TK("print(\"a\", \"b\", sep=\"\")", ["ab", "a b", "a, b", "ba"], "Ajratuvchi bo‘sh."),
      TK("print(2, 2, sep=\"x\")", ["2x2", "4", "2 x 2", "22"], "Orasiga x qo‘yiladi."),
      TK("print('Salom')", ["Salom", "'Salom'", "\"Salom\"", "xato"], "Bittalik qo‘shtirnoq ham matn uchun."),
      TK("print(\"1 + 1 =\", 1 + 1)", ["1 + 1 = 2", "1 + 1 = 1 + 1", "2 = 2", "1 + 1 =2"], "Matn o‘zgarmaydi, ifoda hisoblanadi.")
    ] },
    { id: 'ifoda', tur: 'moslash', nomi: 'Ifoda va natija', yoriq: 'Har ifodaning natijasini tanlang.', juftlar: [M("3 + 4", "7"), M("\"3\" + \"4\"", "34"), M("10 - 7", "3"), M("\"a\" + \"b\" + \"c\"", "abc"), M("2 + 2 + 2", "6")] }
  ],
'py-ozgaruvchi': [
    { id: 'natija2', tur: 'javob', nomi: 'Kodni o‘qing', izoh: 'Kod ekranga nima chiqarishini yozing.', savollar: [
      J("a = 6\na = a + 1\nprint(a)", "7", "6 + 1 = 7."),
      J("x = 3\ny = x\nx = 10\nprint(y)", "3", "y ga 3 yozilgan, x keyin o‘zgardi."),
      J("a, b = 1, 2\na, b = b, a\nprint(a, b)", "2 1", "Qiymatlar almashdi."),
      J("n = 20\nn -= 5\nprint(n)", "15", "n = n − 5."),
      J("k = 4\nk *= 3\nprint(k)", "12", "k = k × 3."),
      J("print(type(True))", "<class 'bool'>", "True — bool.")
    ] },
    { id: 'test2', tur: 'test', nomi: 'Diqqat bilan: test', savollar: [
      TK("x = 5\nx = 7\nprint(x)", ["7", "5", "12", "57"], "Oxirgi qiymat saqlanadi."),
      TK("a = \"2\"\nb = \"3\"\nprint(a + b)", ["23", "5", "2 3", "xato"], "Satrlar yopishadi."),
      TK("m = 10\nm = m - 3\nm = m - 3\nprint(m)", ["4", "7", "10", "3"], "10 − 3 − 3 = 4."),
      TK("p = 2.5\nprint(type(p))", ["<class 'float'>", "<class 'int'>", "<class 'str'>", "<class 'bool'>"], "Nuqtali son — float."),
      TK("a = b = 4\na = 9\nprint(a, b)", ["9 4", "9 9", "4 4", "4 9"], "b o‘zgarmadi.")
    ] },
    { id: 'ifoda', tur: 'moslash', nomi: 'Ifoda va natija', yoriq: 'Har ifodaning natijasini tanlang.', juftlar: [M("type(5).__name__", "int"), M("type(\"5\").__name__", "str"), M("type(5.0).__name__", "float"), M("type(5 > 3).__name__", "bool"), M("int(4.9)", "4")] }
  ],
'py-arifmetika': [
    { id: 'natija2', tur: 'javob', nomi: 'Kodni o‘qing', izoh: 'Kod ekranga nima chiqarishini yozing.', savollar: [
      J("print(25 // 4)", "6", "4 × 6 = 24."),
      J("print(25 % 4)", "1", "25 − 24 = 1."),
      J("print(5 ** 2 - 5)", "20", "25 − 5 = 20."),
      J("print(100 // 10 // 5)", "2", "Chapdan o‘ngga: 10 // 5 = 2."),
      J("print(7 * 8 - 6)", "50", "56 − 6 = 50."),
      J("n = 58\nprint(n // 10 + n % 10)", "13", "Raqamlar yig‘indisi: 5 + 8.")
    ] },
    { id: 'test2', tur: 'test', nomi: 'Diqqat bilan: test', savollar: [
      TK("print(14 % 7)", ["0", "2", "7", "1"], "14 qoldiqsiz bo‘linadi."),
      TK("print(3 % 5)", ["3", "0", "5", "2"], "3 < 5, qoldiq 3."),
      TK("print(2 * 3 ** 2)", ["18", "36", "12", "81"], "Avval daraja: 9, keyin 2 × 9."),
      TK("print(6 / 4)", ["1.5", "1", "2", "1.0"], "Oddiy bo‘lish."),
      TK("print(18 - 4 * 2 + 1)", ["11", "29", "9", "12"], "18 − 8 + 1 = 11.")
    ] },
    { id: 'ifoda', tur: 'moslash', nomi: 'Ifoda va natija', yoriq: 'Har ifodaning natijasini tanlang.', juftlar: [M("19 // 6", "3"), M("19 % 6", "1"), M("4 ** 3", "64"), M("15 / 2", "7.5"), M("(8 - 3) * 2", "10")] }
  ],
'py-input': [
    { id: 'natija2', tur: 'javob', nomi: 'Kodni o‘qing', izoh: 'Kod ekranga nima chiqarishini yozing.', savollar: [
      J("a = \"12\"\nprint(int(a) + 8)", "20", "int(\"12\") = 12."),
      J("a = \"12\"\nprint(a + \"8\")", "128", "Satrlar yopishadi."),
      J("print(float(\"3\") + 1)", "4.0", "float: 3.0 + 1 = 4.0."),
      J("x = \"4\"\nprint(x * 3)", "444", "Satr uch marta takrorlanadi."),
      J("s = \"5 7\"\na, b = s.split()\nprint(int(a) * int(b))", "35", "split() bo‘sh joydan ajratadi: 5 × 7."),
      J("print(int(\"30\") // 7)", "4", "7 × 4 = 28.")
    ] },
    { id: 'test2', tur: 'test', nomi: 'Diqqat bilan: test', savollar: [
      TK("print(int(\"6\") * 2)", ["12", "66", "xato", "6 * 2"], "int(\"6\") = 6."),
      TK("print(\"6\" * 2)", ["66", "12", "xato", "6 6"], "Satr takrorlanadi."),
      TK("print(str(12) + \"3\")", ["123", "15", "12 3", "xato"], "\"12\" + \"3\"."),
      TK("print(len(str(2026)))", ["4", "2026", "5", "xato"], "\"2026\" da 4 ta belgi."),
      TK("print(int(\"07\"))", ["7", "07", "0", "xato"], "Songa aylanganda boshidagi 0 yo‘qoladi.")
    ] },
    { id: 'ifoda', tur: 'moslash', nomi: 'Ifoda va natija', yoriq: 'Har ifodaning natijasini tanlang.', juftlar: [M("int(\"8\") + 2", "10"), M("\"8\" + \"2\"", "82"), M("float(\"1.5\") * 2", "3.0"), M("str(3) * 3", "333"), M("int(\"100\") // 3", "33")] }
  ],
'py-satr': [
    { id: 'natija2', tur: 'javob', nomi: 'Kodni o‘qing', izoh: 'Kod ekranga nima chiqarishini yozing.', savollar: [
      J("s = \"KITOB\"\nprint(s[0])", "K", "Indeks 0 dan boshlanadi."),
      J("s = \"KITOB\"\nprint(s[1:3])", "IT", "1- va 2-indekslar: I, T."),
      J("print(len(\"maktab\"))", "6", "6 ta harf."),
      J("print(\"salom\".upper())", "SALOM", "upper() — katta harf."),
      J("print(\"banan\".count(\"a\"))", "2", "a 2 marta uchraydi."),
      J("s = \"olma\"\nprint(s[::-1])", "amlo", "Teskari tartib.")
    ] },
    { id: 'test2', tur: 'test', nomi: 'Diqqat bilan: test', savollar: [
      TK("s = \"DASTUR\"\nprint(s[-1])", ["R", "D", "U", "xato"], "Oxirgi belgi."),
      TK("print(\"Ali\".lower())", ["ali", "ALI", "Ali", "aLI"], "lower() — kichik harf."),
      TK("print(\"a-b-c\".split(\"-\"))", ["['a', 'b', 'c']", "['a-b-c']", "a b c", "abc"], "Chiziqcha bo‘yicha ajratadi."),
      TK("print(\"non\".replace(\"n\", \"t\"))", ["tot", "ton", "not", "non"], "Hamma n almashadi."),
      TK("x = 5\nprint(f\"x={x}\")", ["x=5", "x={x}", "x=x", "f\"x=5\""], "f-satr qiymatni qo‘yadi.")
    ] },
    { id: 'ifoda', tur: 'moslash', nomi: 'Ifoda va natija', yoriq: 'Har ifodaning natijasini tanlang.', juftlar: [M("len(\"Python\")", "6"), M("\"Python\"[2]", "t"), M("\"Python\"[:2]", "Py"), M("\"py\".upper()", "PY"), M("\"Python\".find(\"t\")", "2")] }
  ]
};
PLATFORMA.mazmun['python'].bolimlar.forEach(function (b) { b.mavzular.forEach(function (t) { if (Q[t.id]) t.amaliyotlar = t.amaliyotlar.concat(Q[t.id]); }); });
})();
