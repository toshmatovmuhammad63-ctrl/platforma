/* Bepul sayt uchun: mavzular nomi va bepul «Robotni yig‘» o‘yini. To‘liq darsliklar: yopiq/data/texnika.js
   «Texnika qanday yasaladi» kursi: robot, smartfon, dron — darslik + yig‘ish o‘yini.
   Suratlar: Wikimedia Commons (mualliflar: amaliyot/foto/texnika/MUALLIFLIK.txt). */
(function () {
var T = function (s, v, j, i) { return { s: s, v: v, j: j, i: i }; };
var F = function (s, t, j) { return { s: s, t: t, j: j }; };
function test(id, nomi, s) { return { id: id, tur: 'test', nomi: nomi, savollar: s }; }
function tf(id, nomi, s) { return { id: id, tur: 'tf', nomi: nomi, savollar: s }; }
function oyin(id, nomi, izoh, url) { return { id: id, tur: 'oyin', nomi: nomi, izoh: izoh, url: url }; }
/* Surat: papka + nom.webp, ostida izoh */
function S(p, f, t, c) { return '<figure class="dars-rasm foto' + (c ? ' ' + c : '') + '"><img src="' + p + f + '.webp" alt="' + t + '" loading="lazy" width="800" height="600"><figcaption>' + t + '</figcaption></figure>'; }
/* Qismlar panjarasi: [surat, nomi, nima qiladi] */
function Q(p, q) { return '<div class="tx-qismlar">' + q.map(function (x) { return '<div class="tx-qism"><img src="' + p + x[0] + '.webp" alt="' + x[1] + '" loading="lazy" width="320" height="240"><b>' + x[1] + '</b><span>' + x[2] + '</span></div>'; }).join('') + '</div>'; }
/* Dasturlar: [nomi, kim uchun, nima qiladi] */
function D(q) { return '<div class="tx-dasturlar">' + q.map(function (x) { return '<div class="tx-dastur"><b>' + x[0] + '</b><small>' + x[1] + '</small><p>' + x[2] + '</p></div>'; }).join('') + '</div>'; }
function K(s) { return '<pre class="kod tx-kod">' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</pre>'; }
var R1 = 'rasm/texnika/', R2 = 'yopiq/rasm/texnika/', R3 = R2;
var B = [];
B.push({ nomi: 'Robot yasaymiz', mavzular: [{ id: 'tx-robot', nomi: 'To‘siqni aylanib o‘tuvchi robot', qisqa: 'Robot nimadan iborat, qanday yig‘iladi, qaysi dastur bilan «jonlanadi».', yopiq: true, amaliyotlar: [oyin('robot-yig', 'Robotni yig‘', 'Qismlarni shassiga qo‘ying, simlarni to‘g‘ri ulang va dasturni tuzing — robot yuradi.', 'amaliyot/robot-yig.html')] }] });
B.push({ nomi: 'Smartfon ichida nima bor', mavzular: [{ id: 'tx-smartfon', nomi: 'Smartfon qanday yasaladi', qisqa: 'Ekran, protsessor, xotira, batareya va kameralar: telefon ichiga sayohat.', yopiq: true }] });
B.push({ nomi: 'Dron yasaymiz', mavzular: [{ id: 'tx-dron', nomi: 'Kvadrokopter qanday yasaladi va uchadi', qisqa: 'Ramka, motorlar, parraklar, parvoz kontrolleri: dron nega yiqilmaydi.', yopiq: true }] });

PLATFORMA.mazmun['texnika'] = { bolimlar: B };
})();
