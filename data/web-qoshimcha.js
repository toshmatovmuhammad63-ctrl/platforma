/* «Web dasturlash» kursiga qo‘shimcha amaliyotlar. Har 'kod' vazifaning yechimi bor, kodsinov.js tekshiradi. */
(function () {
var F = function (s, j, i) { return { s: s, j: j, i: i }; };
function e(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function c(t) { return '<code>' + e(t) + '</code>'; }
function S(t, f) { return { t: t, f: f }; }
function bor(sel) { return function (d) { return !!d.querySelector(sel); }; }
function soni(sel, n) { return function (d) { return d.querySelectorAll(sel).length >= n; }; }
function aniq(sel, n) { return function (d) { return d.querySelectorAll(sel).length === n; }; }
function matnli(sel) { return function (d) { var x = d.querySelector(sel); return !!x && x.textContent.trim().length > 0; }; }
function matn(sel, m) { return function (d) { var x = d.querySelector(sel); return !!x && x.textContent.trim().toLowerCase() === m.toLowerCase(); }; }

function html(ich) { return '<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="utf-8">\n  <title>Mashq</title>\n</head>\n<body>\n' + ich + '\n</body>\n</html>'; }

function V(s, boshi, yechim, tekshir, maslahat) { return { s: s, boshi: boshi, yechim: yechim, tekshir: tekshir, maslahat: maslahat }; }
function H(s, b, y, t, m) { return V(s, html(b), html(y), t, m); }

function kod(v) { return { id: 'kod2', tur: 'kod', nomi: 'Qo‘shimcha kod mashqlari', vazifalar: v }; }
function tf(s) { return { id: 'tf2', tur: 'tf', nomi: 'To‘g‘rimi?', savollar: s }; }
function mos(j) { return { id: 'moslash2', tur: 'moslash', nomi: 'Kod va vazifasi', juftlar: j.map(function (x) { return [c(x[0]), x[1]]; }) }; }

var Q = {
'html-kirish': [
  kod([H('«Assalomu alaykum» degan h1 sarlavha qo‘shing.', '', '<h1>Assalomu alaykum</h1>', [S('h1 da «Assalomu alaykum» yozilgan', matn('h1', 'Assalomu alaykum'))], c('<h1>matn</h1>')),
    H('Sahifada 3 ta paragraf bo‘lsin.', '<p>Birinchi</p>', '<p>Birinchi</p><p>Ikkinchi</p><p>Uchinchi</p>', [S('Kamida 3 ta p bor', soni('p', 3))], 'Har paragraf alohida ' + c('<p>') + ' ichida.')]),
  tf([F(c('<title>') + ' matni brauzer yorlig‘ida ko‘rinadi.', true, 'Sahifa ichida emas, yorliqda.'), F('Ochilgan ' + c('<p>') + ' tegi ' + c('</p>') + ' bilan yopiladi.', true, 'Yopuvchi tegda / bor.'), F('HTML — dasturlash tili bo‘lib, hisob-kitob qiladi.', false, 'HTML — belgilash tili, sahifa tuzilishini yozadi.'), F('Sahifaning ko‘rinadigan qismi ' + c('<body>') + ' ichida.', true, 'Ha.')]),
  mos([['<head>', 'Sahifa haqidagi xizmat ma’lumoti'], ['<body>', 'Ekranda ko‘rinadigan qism'], ['<title>', 'Yorliqdagi nom'], ['<!DOCTYPE html>', 'Hujjat turi: HTML5'], ['<html>', 'Butun hujjatni o‘rab turadi']])],
'html-matn': [
  kod([H('h1, h2 va h3 sarlavhalarni bittadan yozing.', '', '<h1>A</h1><h2>B</h2><h3>C</h3>', [S('h1 bor', matnli('h1')), S('h2 bor', matnli('h2')), S('h3 bor', matnli('h3'))], 'Uchta alohida teg.'),
    H('Suv formulasini yozing: H₂O (2 — sub tegida).', '<p>H2O</p>', '<p>H<sub>2</sub>O</p>', [S('sub ichida 2 bor', matn('sub', '2')), S('Paragraf matni H2O', matn('p', 'H2O'))], c('H<sub>2</sub>O')),
    H('«muhim» so‘zini mark bilan ajrating.', '<p>Bu muhim gap.</p>', '<p>Bu <mark>muhim</mark> gap.</p>', [S('mark ichida «muhim»', matn('mark', 'muhim'))], c('<mark>so‘z</mark>'))]),
  tf([F(c('<h1>') + ' eng katta (eng muhim) sarlavha.', true, 'h6 esa eng kichik.'), F(c('<br>') + ' tegiga ' + c('</br>') + ' kerak.', false, 'br yakka teg.'), F(c('<strong>') + ' matn muhimligini bildiradi.', true, 'Odatda qalin ko‘rinadi.'), F('Koddagi 10 ta bo‘sh joy ekranda ham 10 ta ko‘rinadi.', false, 'Odatda bittaga qisqaradi.')]),
  mos([['<p>', 'Paragraf'], ['<br>', 'Yangi qator'], ['<hr>', 'Gorizontal chiziq'], ['<sub>', 'Pastki indeks'], ['<sup>', 'Yuqori indeks']])],
'html-royxat': [
  kod([H('Hafta kunlaridan dastlabki 3 tasini raqamli ro‘yxat qiling.', '', '<ol><li>Dushanba</li><li>Seshanba</li><li>Chorshanba</li></ol>', [S('ol bor', bor('ol')), S('Unda kamida 3 ta li', soni('ol > li', 3))], c('<ol><li>…</li></ol>')),
    H('Ro‘yxat ichida ro‘yxat: «Mevalar» bandi ichiga olma va nokni qo‘shing.', '<ul>\n  <li>Mevalar</li>\n</ul>', '<ul><li>Mevalar<ul><li>Olma</li><li>Nok</li></ul></li></ul>', [S('li ichida ichki ul bor', bor('ul li ul')), S('Ichki ro‘yxatda 2 ta band', soni('ul ul > li', 2))], 'Ichki ' + c('<ul>') + ' tashqi ' + c('<li>') + ' ichida turadi.')]),
  tf([F(c('<ol>') + ' raqamlarni o‘zi qo‘yadi.', true, 'Qo‘lda yozish shart emas.'), F('Ro‘yxat ichida boshqa ro‘yxat bo‘lmaydi.', false, 'Ichma-ich ro‘yxat bo‘ladi.'), F(c('<li>') + ' — ro‘yxat bandi.', true, 'list item.'), F(c('<ul>') + ' odatda nuqtalar bilan ko‘rinadi.', true, 'Belgili ro‘yxat.')]),
  mos([['<ul>', 'Belgili ro‘yxat'], ['<ol>', 'Raqamli ro‘yxat'], ['<li>', 'Ro‘yxat bandi'], ['<ol start="5">', 'Raqamlash 5 dan boshlanadi']])],
'html-havola': [
  kod([H('«Yuqoriga» havolasi id="bosh" elementga olib borsin.', '<h1 id="bosh">Sarlavha</h1>\n<p>Uzun matn…</p>', '<h1 id="bosh">Sarlavha</h1><a href="#bosh">Yuqoriga</a>', [S('Havola #bosh ga yo‘naltirilgan', bor('a[href="#bosh"]')), S('Havolada matn bor', matnli('a')), S('id="bosh" joyida', bor('#bosh'))], c('<a href="#bosh">')),
    H('info@maktab.uz ga pochta havolasi qo‘ying.', '', '<a href="mailto:info@maktab.uz">Xat yozish</a>', [S('mailto: havolasi to‘g‘ri', bor('a[href="mailto:info@maktab.uz"]')), S('Havolada matn bor', matnli('a'))], c('href="mailto:manzil"'))]),
  tf([F(c('href') + ' — havola manzili yoziladigan atribut.', true, 'Ha.'), F('Rasmni havola qilib bo‘lmaydi.', false, c('<a>') + ' ichiga ' + c('<img>') + ' qo‘yish mumkin.'), F(c('tel:') + ' bilan telefon raqamiga havola qilinadi.', true, 'Masalan, ' + c('href="tel:+998…"') + '.'), F('Havola faqat boshqa saytga olib boradi.', false, 'O‘z sahifangiz ichiga ham.')]),
  mos([['href="aloqa.html"', 'Shu saytdagi boshqa sahifa'], ['href="#past"', 'Shu sahifadagi joy'], ['href="mailto:a@b.uz"', 'Xat yozish'], ['target="_blank"', 'Yangi yorliqda ochish']])],
'html-rasm': [
  kod([H('gul.jpg rasmini qo‘shing: alt «Gul», kengligi 200, balandligi 150.', '', '<img src="gul.jpg" alt="Gul" width="200" height="150">', [S('src — gul.jpg', bor('img[src="gul.jpg"]')), S('alt — Gul', bor('img[alt="Gul"]')), S('width 200', bor('img[width="200"]')), S('height 150', bor('img[height="150"]'))], 'To‘rtta atribut yozing.'),
    H('Rasmni figure ichiga oling va figcaption bilan izoh yozing.', '<img src="tog.jpg" alt="Tog‘">', '<figure><img src="tog.jpg" alt="Tog‘"><figcaption>Chimyon tog‘lari</figcaption></figure>', [S('img figure ichida', bor('figure img')), S('figcaption da matn bor', matnli('figure figcaption'))], c('<figure><img …><figcaption>…</figcaption></figure>'))]),
  tf([F('Rasm topilmasa, alt matni ko‘rinadi.', true, 'Shuning uchun alt yoziladi.'), F(c('<img>') + ' ga ' + c('</img>') + ' kerak.', false, 'Yakka teg.'), F('src rasm manzilini bildiradi.', true, 'source — manba.'), F('Ekran o‘quvchi dastur ko‘zi ojizlarga alt matnini o‘qib beradi.', true, 'Ha.')]),
  mos([['src', 'Rasm fayli manzili'], ['alt', 'Matnli tavsif'], ['width', 'Kengligi'], ['height', 'Balandligi'], ['<figcaption>', 'Rasm osti yozuvi']])],
'html-jadval': [
  kod([H('2 satr va 3 ustunli jadval tuzing (td).', '', '<table><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></table>', [S('Aniq 2 ta satr', aniq('tr', 2)), S('Aniq 6 ta td', aniq('td', 6)), S('Har satrda 3 ta', function (d) { var r = d.querySelectorAll('tr'); return r.length > 0 && Array.prototype.every.call(r, function (x) { return x.querySelectorAll('td').length === 3; }); })], 'Har ' + c('<tr>') + ' ichida uchta ' + c('<td>') + '.'),
    H('Jadvalga «Baholar» nomini caption bilan qo‘ying.', '<table>\n  <tr><td>Ali</td><td>5</td></tr>\n</table>', '<table><caption>Baholar</caption><tr><td>Ali</td><td>5</td></tr></table>', [S('caption — Baholar', matn('table > caption', 'Baholar'))], c('<caption>') + ' table dan keyin birinchi yoziladi.')]),
  tf([F(c('<tr>') + ' — jadval satri.', true, 'table row.'), F(c('rowspan="2"') + ' ikki ustunni birlashtiradi.', false, 'rowspan — satrlarni, colspan — ustunlarni.'), F(c('<th>') + ' odatda qalin va markazda ko‘rinadi.', true, 'Sarlavha katagi.'), F(c('<td>') + ' to‘g‘ridan-to‘g‘ri ' + c('<ul>') + ' ichida yoziladi.', false, 'tr ichida yoziladi.')]),
  mos([['<tr>', 'Satr'], ['<td>', 'Oddiy katak'], ['<th>', 'Sarlavha katagi'], ['colspan', 'Ustunlarni birlashtirish'], ['rowspan', 'Satrlarni birlashtirish']])],
'html-forma': [
  kod([H('3 ta sinfdan birini tanlaydigan select tuzing.', '', '<select><option>5-sinf</option><option>6-sinf</option><option>7-sinf</option></select>', [S('select bor', bor('select')), S('Kamida 3 ta option', soni('select option', 3))], c('<select><option>…</option></select>')),
    H('«Ha» va «Yo‘q» radiotugmalari: bittasigina tanlansin.', '', '<label><input type="radio" name="j"> Ha</label><label><input type="radio" name="j"> Yo‘q</label>', [S('2 ta radio bor', soni('input[type="radio"]', 2)), S('name bir xil', function (d) { var r = d.querySelectorAll('input[type="radio"]'); return r.length >= 2 && !!r[0].name && Array.prototype.every.call(r, function (x) { return x.name === r[0].name; }); })], 'name atributi bir xil bo‘lsin.'),
    H('Yosh uchun son maydoni: eng kami 7, eng ko‘pi 18.', '', '<input type="number" min="7" max="18">', [S('type="number"', bor('input[type="number"]')), S('min 7', bor('input[min="7"]')), S('max 18', bor('input[max="18"]'))], 'min va max atributlari.')]),
  tf([F('Radiotugmalarda name bir xil bo‘lsa, faqat bittasi tanlanadi.', true, 'Ular bitta guruh.'), F('checkbox da bir nechta variant belgilanadi.', true, 'Ha.'), F(c('required') + ' maydonni majburiy qiladi.', true, 'Bo‘sh yuborilmaydi.'), F('Parol maydoni yozuvni ochiq ko‘rsatadi.', false, 'Belgilar yashiriladi.')]),
  mos([['<textarea>', 'Ko‘p qatorli matn'], ['<select>', 'Ochiladigan ro‘yxat'], ['<button>', 'Tugma'], ['<label>', 'Maydon nomi'], ['required', 'To‘ldirish majburiy']])],
'html-semantik': [
  kod([H('nav ichida 3 ta havoladan menyu tuzing.', '', '<nav><a href="#a">Bosh</a><a href="#b">Darslar</a><a href="#c">Aloqa</a></nav>', [S('nav bor', bor('nav')), S('nav ichida kamida 3 ta havola', soni('nav a[href]', 3))], c('<nav><a href="…">…</a></nav>')),
    H('article tuzing: ichida h2 sarlavha va paragraf bo‘lsin.', '', '<article><h2>Yangilik</h2><p>Matn</p></article>', [S('article ichida h2', matnli('article h2')), S('article ichida p', matnli('article p'))], 'Mustaqil maqola — article.')]),
  tf([F(c('<main>') + ' — sahifaning asosiy mazmuni.', true, 'Odatda bitta bo‘ladi.'), F(c('<div>') + ' tegining maxsus ma’nosi bor.', false, 'U oddiy blok.'), F(c('<nav>') + ' ichida odatda menyu havolalari turadi.', true, 'navigation.'), F('Semantik teglar qidiruv tizimlariga sahifani tushunishga yordam beradi.', true, 'Ha.')]),
  mos([['<header>', 'Yuqori qism'], ['<nav>', 'Menyu'], ['<main>', 'Asosiy mazmun'], ['<article>', 'Mustaqil maqola'], ['<footer>', 'Pastki qism']])]
};
PLATFORMA.mazmun['web'].bolimlar.forEach(function (b) { b.mavzular.forEach(function (t) { if (Q[t.id]) t.amaliyotlar = t.amaliyotlar.concat(Q[t.id]); }); });
})();
