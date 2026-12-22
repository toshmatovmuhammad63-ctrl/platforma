/* «Kompyuter savodxonligi» kursiga qo‘shimcha amaliyotlar: saralash, tartiblash, hisob, to‘g‘ri-noto‘g‘ri. */
(function () {

var J = function (s, j, i) { return { s: s, j: j, i: i }; };
function sar(nomi, savol, g, n) { return { id: 'saralash', tur: 'saralash', nomi: nomi, savol: savol, guruhlar: g, narsalar: n.map(function (x) { return [x[0], x[1], x[2] || x[0] + ' — ' + g[x[1]].toLowerCase() + '.']; }) }; }
function tar(nomi, v) { return { id: 'tartib', tur: 'tartib', nomi: nomi, vazifalar: v.map(function (x) { return { s: x[0], q: x[1], i: x[2] }; }) }; }
function jav(nomi, s) { return { id: 'yozing', tur: 'javob', nomi: nomi, savollar: s }; }

function mos(nomi, j) { return { id: 'moslash2', tur: 'moslash', nomi: nomi, juftlar: j }; }
var Q = {
'axborot': [
  sar('Axborot turi', 'Bu qaysi turdagi axborot?', ['Matnli', 'Sonli', 'Tasvirli', 'Tovushli'], [['She’r matni', 0], ['Havo harorati: 25', 1], ['Fotosurat', 2], ['Qo‘ng‘iroq ovozi', 3], ['Insho', 0], ['Futbol hisobi 3:1', 1], ['Diagramma', 2], ['Podkast', 3]]),
  mos('Sezgi a’zolari', [['Kitob o‘qish', 'Ko‘z'], ['Musiqa tinglash', 'Quloq'], ['Atir hidini bilish', 'Burun'], ['Limon mazasini bilish', 'Til'], ['Suv issiqligini bilish', 'Teri']])],
'jarayonlar': [
  sar('Qaysi jarayon?', 'Axborot bilan nima qilinyapti?', ['Yig‘ish', 'Saqlash', 'Qayta ishlash', 'Uzatish'], [['So‘rovnoma o‘tkazish', 0], ['Rasmni fleshkaga yozish', 1], ['O‘rtacha bahoni hisoblash', 2], ['Do‘stga SMS yuborish', 3], ['Matnni tarjima qilish', 2], ['Kundalikka yozib qo‘yish', 1], ['Ob-havoni kuzatib borish', 0], ['Radioda xabar o‘qish', 3]]),
  tar('Axborot yo‘li', [['Xabar qanday yetib boradi?', ['Manba', 'Aloqa kanali', 'Qabul qiluvchi'], 'Manba kanal orqali yuboradi.'], ['Ob-havo xabari qanday tayyorlanadi?', ['Harorat o‘lchanadi', 'Ma’lumot tahlil qilinadi', 'Bashorat tuziladi', 'Televizorda e’lon qilinadi'], 'Yig‘ish → qayta ishlash → uzatish.']])],
'olchov': [
  jav('Hisoblang', [J('3 bayt necha bit?', ['24'], '3 × 8 = 24.'), J('40 bit necha bayt?', ['5'], '40 ÷ 8 = 5.'), J('2 Kbayt necha bayt? (1 Kbayt = 1024 bayt)', ['2048'], '2 × 1024 = 2048.'), J('3072 Mbayt necha Gbayt?', ['3'], '3072 ÷ 1024 = 3.'), J('10 harfli so‘z, har harf 1 bayt. Necha bit?', ['80'], '10 × 8 = 80.'), J('1 Mbayt necha Kbayt?', ['1024'], '1 Mbayt = 1024 Kbayt.')]),
  tar('Kichigidan kattasiga', [['O‘lchov birliklarini tartiblang.', ['bit', 'bayt', 'Kbayt', 'Mbayt', 'Gbayt', 'Tbayt']], ['Hajmlarni kichigidan boshlang.', ['4 bit', '1 bayt', '16 bit', '1 Kbayt', '2000 Kbayt', '2 Mbayt'], '1 bayt = 8 bit; 2 Mbayt = 2048 Kbayt.']])],
'kompyuter-ishi': [
  sar('Apparatmi, dasturmi?', 'Bu apparatmi yoki dastur?', ['Apparat', 'Dastur'], [['Klaviatura', 0], ['Windows', 1], ['Protsessor', 0], ['Brauzer', 1], ['Monitor', 0], ['Kalkulyator ilovasi', 1], ['Sichqoncha', 0], ['Antivirus', 1]]),
  tar('Kompyuter ishi', [['«5 + 3» hisoblanishini tartiblang.', ['Klaviaturada 5 + 3 yoziladi', 'Protsessor hisoblaydi', 'Ekranda 8 chiqadi'], 'Kiritish → qayta ishlash → chiqarish.'], ['Rasmni chop etish.', ['Rasm fayli ochiladi', '«Chop etish» bosiladi', 'Ma’lumot printerga boradi', 'Printer qog‘ozga chiqaradi']]])]
};
PLATFORMA.mazmun['kompyuter-savodxonligi'].bolimlar.forEach(function (b) { b.mavzular.forEach(function (t) { if (Q[t.id]) t.amaliyotlar = t.amaliyotlar.concat(Q[t.id]); }); });
})();
