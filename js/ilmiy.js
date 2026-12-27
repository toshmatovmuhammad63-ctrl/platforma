/* Ilmiy ish bo‘limi: #/ilmiy — bo‘lim; #/mavzular — tayyor mavzu va maqola qoliplari; #/namuna — namuna maqola;
   #/loyihalar — loyihalar; #/kursishi — kurs ishi va BMI uchun Word qolip. Maqoladan PowerPoint taqdimot ham shu yerda.
   Sayt hech narsani o‘ylab topmaydi: taqdimot faqat o‘quvchining o‘z gaplaridan tuziladi. */
(function () {
  'use strict';
  TIL.qosh({
    'Esse yozish': ['Написать эссе', 'Write an essay'], 'Tezis yozish': ['Написать тезис', 'Write an abstract'],
    'Fikringizni dalil va misol bilan bosqichma-bosqich yozing.': ['Пишите мнение с доводами и примерами по шагам.', 'Write your view step by step, with arguments and examples.'],
    'Anjuman uchun qisqa tezis: savollarga javob berib yig‘ing.': ['Короткий тезис для конференции: соберите по вопросам.', 'A short conference abstract built from your answers.'],
    'Ko‘chirilgan gaplarni toping va himoyaga tayyorlaning.': ['Найдите списанное и подготовьтесь к защите.', 'Find copied sentences and prepare for your defence.'],
    'Qolipni ko‘rish': ['Посмотреть шаблон', 'View the template'],
    'Ilmiy ish bo‘limi': ['Научная работа', 'Research tools'],
    'Mavzu tanlashdan taqdimotgacha: hammasi bir joyda.': ['От выбора темы до презентации: всё в одном месте.', 'From choosing a topic to slides, all in one place.'],
    'Maqola ustaxonasi': ['Мастерская статей', 'Article workshop'],
    'Yozish va rasmiylashtirish': ['Письмо и оформление', 'Writing and layout'],
    'Tadqiqot vositalari': ['Инструменты исследования', 'Research tools'],
    'Tayyor ishni qolipga solish': ['Оформить готовую работу', 'Format a finished paper'],
    'Word yoki PDF yuklang: maqola, loyiha, mustaqil yoki kurs ishi ko‘rinishida oling.': ['Загрузите Word или PDF и получите статью, проект, самостоятельную или курсовую.', 'Upload Word or PDF and get it as an article, project, study or course paper.'],
    'Bo‘limma-bo‘lim yozing, tekshiring va Word fayl oling.': ['Пишите по разделам, проверяйте и получайте Word-файл.', 'Write section by section, check, get a Word file.'],
    'Tayyor mavzular va qoliplar': ['Готовые темы и шаблоны', 'Topic ideas and templates'],
    '15 fan bo‘yicha mavzu g‘oyalari va 4 xil maqola qolipi.': ['Идеи тем по 15 предметам и 4 шаблона статьи.', 'Topic ideas for 15 subjects and 4 article templates.'],
    'Namuna maqola': ['Пример статьи', 'Sample article'],
    'Imlo, tinish va bosh harflarni bir bosishda tuzating, Ö Ğ Ş Ç ga o‘giring.': ['Исправьте орфографию, знаки и заглавные буквы одним касанием и переведите в Ö Ğ Ş Ç.', 'Fix spelling, punctuation and capitals in one tap and convert to Ö Ğ Ş Ç.'],
    'Har bo‘lim qanday yozilishini ko‘rsatadi.': ['Показывает, как пишется каждый раздел.', 'Shows how each section is written.'],
    'Kurs ishi va diplom qoliplari': ['Шаблоны курсовой и диплома', 'Coursework and thesis templates'],
    'Titul varag‘i, mundarija va boblar tayyor Word faylda.': ['Титульный лист, содержание и главы в готовом Word-файле.', 'Title page, contents and chapters in a ready Word file.'],
    'Loyihalarim': ['Мои проекты', 'My projects'],
    'Bir nechta maqolani alohida saqlang va davom ettiring.': ['Храните несколько статей и продолжайте их.', 'Keep several articles and continue any of them.'],
    'Ma’lumot tahlili': ['Анализ данных', 'Data analysis'],
    'Jadvaldan statistika va diagramma.': ['Статистика и диаграммы из таблицы.', 'Statistics and charts from a table.'],
    'Sxema va jadval': ['Схема и таблица', 'Diagram and table'],
    'Tadqiqot sxemasi va jadvalni tez chizing.': ['Быстро нарисуйте схему исследования и таблицу.', 'Draw a research flowchart and table quickly.'],
    'Jurnal qidirish': ['Поиск журналов', 'Journal finder'],
    'Jurnalni nomi yoki ISSN bo‘yicha toping va tekshiring.': ['Найдите журнал по названию или ISSN и проверьте.', 'Find a journal by name or ISSN and check it.'],
    'Fan tanlang': ['Выберите предмет', 'Choose a subject'],
    'Mavzu qidirish': ['Поиск темы', 'Search topics'],
    'Bular g‘oya: mavzuni o‘z sinfingiz, mahallangiz yoki manbangizga moslang va ilmiy rahbar bilan kelishing.': ['Это идеи: адаптируйте тему под свой класс, район или источники и согласуйте с руководителем.', 'These are ideas: adapt them to your class, area or sources and agree them with your supervisor.'],
    'Mavzular o‘zbek tilida.': ['Темы на узбекском языке.', 'Topics are in Uzbek.'],
    'Tanlash': ['Выбрать', 'Choose'],
    'Maqola qolipi': ['Шаблон статьи', 'Article template'],
    'Qolipsiz': ['Без шаблона', 'No template'],
    'Maqola tili': ['Язык статьи', 'Article language'],
    'Boshlash': ['Начать', 'Start'],
    'Maqola qoliplari': ['Шаблоны статей', 'Article templates'],
    'Qolip bo‘limlarga tayyor gaplar qo‘yadi. [..] ichidagi joylarni o‘zingizning ma’lumotingiz bilan almashtiring.': ['Шаблон вставляет готовые фразы в разделы. Замените [..] своими данными.', 'The template puts starter sentences in each section. Replace the [..] parts with your own information.'],
    'Shu qolip bilan boshlash': ['Начать с этим шаблоном', 'Start with this template'],
    'Loyihalar joyi to‘ldi: «Loyihalarim»dan eskisini o‘chiring.': ['Место для проектов заполнено: удалите старый в «Моих проектах».', 'Project storage is full: delete an old one in “My projects”.'],
    'Bunday mavzu topilmadi.': ['Такой темы не найдено.', 'No such topic.'],
    'NAMUNA. Mazmuni o‘ylab topilgan: tadqiqot, natija va manbalar haqiqiy emas. [..] joylar ataylab bo‘sh. O‘z ishingiz sifatida topshirib bo‘lmaydi.': ['ПРИМЕР. Содержание вымышлено: исследование, результаты и источники не настоящие. Пропуски [..] оставлены намеренно. Сдавать как свою работу нельзя.', 'SAMPLE. The content is made up: the study, results and sources are not real. The [..] blanks are left on purpose. It cannot be handed in as your own work.'],
    'Sarlavha': ['Заголовок', 'Title'],
    'Annotatsiya': ['Аннотация', 'Abstract'],
    'Kalit so‘zlar': ['Ключевые слова', 'Keywords'],
    'Kirish qismi': ['Введение', 'Introduction'],
    'Tadqiqot usullari': ['Методы исследования', 'Research methods'],
    'Natijalar va muhokama': ['Результаты и обсуждение', 'Results and discussion'],
    'Xulosa': ['Заключение', 'Conclusion'],
    'Adabiyotlar': ['Литература', 'References'],
    'O‘z maqolangizni yozish': ['Писать свою статью', 'Write your own article'],
    'Hali loyiha yo‘q. Maqola yozishni boshlasangiz, u shu yerda paydo bo‘ladi.': ['Проектов пока нет. Начните статью, и она появится здесь.', 'No projects yet. Start writing and it will appear here.'],
    'Nomsiz maqola': ['Статья без названия', 'Untitled article'],
    '{0} so‘z': ['Слов: {0}', '{0} words'],
    'Ochish': ['Открыть', 'Open'],
    'O‘chirish': ['Удалить', 'Delete'],
    'Bekor qilish': ['Отмена', 'Cancel'],
    'Bu loyiha butunlay o‘chiriladi.': ['Проект будет удалён полностью.', 'This project will be deleted for good.'],
    'Yangi maqola': ['Новая статья', 'New article'],
    'joriy': ['текущая', 'current'],
    'To‘liq platformada kirgan hisobingizda loyihalar bulutda ham saqlanadi.': ['В полной версии проекты сохраняются в облаке вашего аккаунта.', 'On the full platform your projects are also saved in your account.'],
    'Loyihalar shu qurilmada saqlanadi.': ['Проекты хранятся на этом устройстве.', 'Projects are stored on this device.'],
    'Kerakli joylarni yozing. Word faylda titul, mundarija va boblar tayyor bo‘ladi; [..] joylarni Word’da to‘ldirasiz.': ['Заполните поля. В Word-файле будут титул, содержание и главы; пропуски [..] заполните в Word.', 'Fill in the fields. The Word file has a title page, contents and chapters; fill the [..] blanks in Word.'],
    'Ish turi': ['Вид работы', 'Type of work'],
    'Kurs ishi': ['Курсовая работа', 'Coursework'],
    'Bitiruv malakaviy ishi (diplom)': ['Выпускная квалификационная работа (диплом)', 'Graduation thesis'],
    'Yuqori qator (vazirlik yoki tashkilot)': ['Верхняя строка (министерство или организация)', 'Top line (ministry or organisation)'],
    'O‘quv yurti': ['Учебное заведение', 'Institution'],
    'Fakultet yoki kafedra': ['Факультет или кафедра', 'Faculty or department'],
    'Mavzu': ['Тема', 'Topic'],
    'Talabaning F.I.Sh.': ['ФИО студента', 'Student’s full name'],
    'Kurs va guruh': ['Курс и группа', 'Year and group'],
    'Ilmiy rahbar': ['Научный руководитель', 'Supervisor'],
    'Shahar': ['Город', 'City'],
    'Yil': ['Год', 'Year'],
    'Word qolipni yuklab olish': ['Скачать Word-шаблон', 'Download the Word template'],
    'Qolip hozircha o‘zbek tilida. Kafedrangizning rasmiy namunasi bo‘lsa, unga moslang.': ['Шаблон пока на узбекском. Если у кафедры есть официальный образец, следуйте ему.', 'The template is in Uzbek for now. If your department has an official sample, follow it.'],
    'Fayl tayyor: {0}': ['Файл готов: {0}', 'File ready: {0}'],
    'Bosh sahifa': ['Главная', 'Home']
  });

  function I() { return window.PLATFORMA_ICH; }
  function M() { return window.MAQOLA; }
  function yol(oxiri) { return I().yolak([[T('Bosh sahifa'), '#/'], [T('Ilmiy ish bo‘limi'), '#/ilmiy']].concat(oxiri ? [[oxiri]] : [])); }
  function bosh(sarlavha, izoh) { return '<header class="mavzu-bosh"><h1>' + sarlavha + '</h1>' + (izoh ? '<p>' + izoh + '</p>' : '') + '</header>'; }

  /* ---------- Bo‘lim ---------- */
  var BOLIM = [
    ['#/maqola', '✍️', 'Maqola ustaxonasi', 'Bo‘limma-bo‘lim yozing, tekshiring va Word fayl oling.'],
    ['#/formatlash', '🧩', 'Tayyor ishni qolipga solish', 'Word yoki PDF yuklang: maqola, loyiha, mustaqil yoki kurs ishi ko‘rinishida oling.'],
    ['#/yozamiz/esse', '✒️', 'Esse yozish', 'Fikringizni dalil va misol bilan bosqichma-bosqich yozing.'],
    ['#/yozamiz/tezis', '🧾', 'Tezis yozish', 'Anjuman uchun qisqa tezis: savollarga javob berib yig‘ing.'],
    ['#/tekshiruv', '🔍', 'Originallik va himoya savollari', 'Ko‘chirilgan gaplarni toping va himoyaga tayyorlaning.'],
    ['#/tuzatish', '✅', 'Xatolarni tuzatish va yangi alifbo', 'Imlo, tinish va bosh harflarni bir bosishda tuzating, Ö Ğ Ş Ç ga o‘giring.'],
    ['#/mavzular', '💡', 'Tayyor mavzular va qoliplar', '15 fan bo‘yicha mavzu g‘oyalari va 4 xil maqola qolipi.'],
    ['#/materiallar', '📁', 'Tayyor materiallar', 'Bo‘sh andozalar, namunalar va taqdimot dizaynlari.'],
    ['#/namuna', '👀', 'Namuna maqola', 'Har bo‘lim qanday yozilishini ko‘rsatadi.'],
    ['#/kursishi', '🎓', 'Kurs ishi va diplom qoliplari', 'Titul varag‘i, mundarija va boblar tayyor Word faylda.'],
    ['#/loyihalar', '🗂', 'Loyihalarim', 'Bir nechta maqolani alohida saqlang va davom ettiring.'],
    ['#/tahlil', '📊', 'Ma’lumot tahlili', 'Jadvaldan statistika va diagramma.'],
    ['#/sxema', '🔀', 'Sxema va jadval', 'Tadqiqot sxemasi va jadvalni tez chizing.'],
    ['#/jurnal', '🔎', 'Jurnal qidirish', 'Jurnalni nomi yoki ISSN bo‘yicha toping va tekshiring.']
  ];
  function bolimSahifa() {
    I().sahifa(I().yolak([[T('Bosh sahifa'), '#/'], [T('Ilmiy ish bo‘limi')]]) + bosh(T('Ilmiy ish bo‘limi'), T('Mavzu tanlashdan taqdimotgacha: hammasi bir joyda.')) +
      [['Yozish va rasmiylashtirish', BOLIM.slice(0, 11)], ['Tadqiqot vositalari', BOLIM.slice(11)]].map(function (g) { return '<h2 class="bolim-yorliq">' + T(g[0]) + '</h2><div class="il-kartalar">' + g[1].map(function (b) { var k = '<a class="il-karta" href="' + b[0] + '"><span aria-hidden="true">' + b[1] + '</span><strong>' + T(b[2]) + '</strong><small>' + T(b[3]) + (b[0] === '#/tekshiruv' && M().sinov ? M().sinov.belgi() : '') + '</small></a>';
        return b[0] === '#/maqola' && window.YOZAMIZ ? '<div class="il-maqola">' + k + YOZAMIZ.tugma() + '</div>' : k; }).join('') + '</div>'; }).join(''), T('Ilmiy ish bo‘limi'));
  }

  /* ---------- Mavzular va maqola qoliplari ---------- */
  var tanlanganFan = '', qidiruv = '';
  function norm(s) { return String(s).toLowerCase().replace(/[‘’ʻʼ`']/g, ''); }
  function qolipTanlov(sel) { var X = I(); return '<label class="mq-kichik"><span>' + T('Maqola qolipi') + '</span><select data-qtur><option value="">' + T('Qolipsiz') + '</option>' + MAQOLA_QOLIP.map(function (q, i) { return '<option value="' + q.id + '"' + (sel === q.id ? ' selected' : '') + '>' + X.esc(q.nom[Math.max(0, TIL.tillar.indexOf(TIL.kod))]) + '</option>'; }).join('') + '</select></label>'; }
  function tilTanlov() { var t = (M().joriy() || {}).til || 'uz'; return '<label class="mq-kichik"><span>' + T('Maqola tili') + '</span><select data-qtil>' + [['uz', 'O‘zbekcha'], ['ru', 'Русский'], ['en', 'English']].map(function (x) { return '<option value="' + x[0] + '"' + (t === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label>'; }
  function boshla(mavzu, qid, til, xabar) {
    var f = { til: til, mavzu: mavzu }, q = MAQOLA_QOLIP.filter(function (x) { return x.id === qid; })[0];
    if (q) for (var k in q[til]) f[k] = q[til][k];
    if (!M().yangiLoyiha(f)) { xabar.textContent = T('Loyihalar joyi to‘ldi: «Loyihalarim»dan eskisini o‘chiring.'); return; }
    location.hash = '#/maqola/1';
  }
  function mavzularSahifa() {
    var X = I(), L = Math.max(0, TIL.tillar.indexOf(TIL.kod));
    X.sahifa(yol(T('Tayyor mavzular va qoliplar')) + bosh(T('Tayyor mavzular va qoliplar'), T('Bular g‘oya: mavzuni o‘z sinfingiz, mahallangiz yoki manbangizga moslang va ilmiy rahbar bilan kelishing.') + (L ? ' ' + T('Mavzular o‘zbek tilida.') : '')) +
      '<div class="il-qidiruv"><label class="mq-kichik"><span>' + T('Fan tanlang') + '</span><select id="ilFan"><option value="">—</option>' + MAVZU_BAZA.map(function (f) { return '<option value="' + f.id + '"' + (tanlanganFan === f.id ? ' selected' : '') + '>' + X.esc(f.nom[L]) + '</option>'; }).join('') + '</select></label>' +
      '<label class="mq-kichik"><span>' + T('Mavzu qidirish') + '</span><input type="search" id="ilQ" value="' + X.esc(qidiruv) + '" autocomplete="off"></label></div><div id="ilR" aria-live="polite"></div>' +
      '<h2 class="bolim-yorliq" id="ilQolip">' + T('Maqola qoliplari') + '</h2><p class="mq-izoh">' + T('Qolip bo‘limlarga tayyor gaplar qo‘yadi. [..] ichidagi joylarni o‘zingizning ma’lumotingiz bilan almashtiring.') + '</p>' + tilTanlov() + '<div class="il-qoliplar">' +
      MAQOLA_QOLIP.map(function (q) { return '<div class="il-qolip"><strong>' + X.esc(q.nom[L]) + '</strong><p>' + X.esc(q.izoh[L]) + '</p><button type="button" class="tugma ikkinchi" data-qolip-id="' + q.id + '">' + T('Shu qolip bilan boshlash') + '</button></div>'; }).join('') +
      '</div><p class="mq-xabar" id="ilXabar" role="status"></p>', T('Tayyor mavzular va qoliplar'));
    var r = document.getElementById('ilR'), fan = document.getElementById('ilFan'), q = document.getElementById('ilQ'), xabar = document.getElementById('ilXabar');
    function chiz() {
      tanlanganFan = fan.value; qidiruv = q.value;
      var s = norm(q.value.trim()), l = [];
      MAVZU_BAZA.forEach(function (f) { if (tanlanganFan && f.id !== tanlanganFan) return; f.l.forEach(function (t) { if (!s || norm(t).indexOf(s) >= 0) l.push([f, t]); }); });
      if (!tanlanganFan && !s) { r.innerHTML = '<div class="il-fanlar">' + MAVZU_BAZA.map(function (f) { return '<button type="button" data-fan="' + f.id + '">' + X.esc(f.nom[L]) + '</button>'; }).join('') + '</div>'; return; }
      r.innerHTML = l.length ? '<ul class="il-mavzular">' + l.slice(0, 40).map(function (x) { return '<li><div class="il-m-qator"><span>' + X.esc(x[1]) + '<small>' + X.esc(x[0].nom[L]) + '</small></span><button type="button" class="tugma ikkinchi" data-mavzu="' + X.esc(x[1]) + '">' + T('Tanlash') + '</button></div></li>'; }).join('') + '</ul>' : '<p class="mq-izoh">' + T('Bunday mavzu topilmadi.') + '</p>';
    }
    fan.addEventListener('change', chiz); q.addEventListener('input', chiz);
    r.addEventListener('click', function (e) {
      var f = e.target.closest('[data-fan]'); if (f) { fan.value = f.getAttribute('data-fan'); chiz(); return; }
      var b = e.target.closest('[data-mavzu]');
      if (b) {
        var li = b.closest('li'), bor = li.querySelector('.il-tanlov');
        Array.prototype.forEach.call(r.querySelectorAll('.il-tanlov'), function (x) { x.remove(); });
        if (bor) return;
        var d = document.createElement('div'); d.className = 'il-tanlov'; d.innerHTML = qolipTanlov('') + tilTanlov() + '<button type="button" class="tugma" data-boshla>' + T('Boshlash') + '</button><p class="mq-xabar" role="status"></p>';
        li.appendChild(d);
        d.querySelector('[data-boshla]').addEventListener('click', function () { boshla(b.getAttribute('data-mavzu'), d.querySelector('[data-qtur]').value, d.querySelector('[data-qtil]').value, d.querySelector('.mq-xabar')); });
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-qolip-id]'), function (b) {
      b.addEventListener('click', function () { boshla('', b.getAttribute('data-qolip-id'), document.querySelector('.il-qoliplar').previousElementSibling.querySelector('[data-qtil]').value, xabar); });
    });
    chiz();
  }

  /* ---------- Namuna maqola ---------- */
  var NAMUNA_BOLIM = [['mavzu', 'Sarlavha'], ['annot', 'Annotatsiya'], ['kalit', 'Kalit so‘zlar'], ['kirish', 'Kirish qismi'], ['usul', 'Tadqiqot usullari'], ['natija', 'Natijalar va muhokama'], ['xulosa', 'Xulosa'], ['manba', 'Adabiyotlar']];
  function namunaSahifa(n) {
    var X = I(), N = MAQOLA_NAMUNA[TIL.kod] || MAQOLA_NAMUNA.uz;
    X.sahifa(yol(T('Namuna maqola')) + bosh(T('Namuna maqola')) +
      '<p class="il-ogoh" role="note">⚠️ ' + T('NAMUNA. Mazmuni o‘ylab topilgan: tadqiqot, natija va manbalar haqiqiy emas. [..] joylar ataylab bo‘sh. O‘z ishingiz sifatida topshirib bo‘lmaydi.') + '</p>' +
      '<div class="il-namuna">' + NAMUNA_BOLIM.map(function (b, i) {
        var v = N[b[0]], tana = b[0] === 'manba' ? '<ol>' + v.map(function (x) { return '<li>' + X.esc(x) + '</li>'; }).join('') + '</ol>'
          : b[0] === 'mavzu' ? '<p class="il-n-mavzu">' + X.esc(v) + '</p><p class="il-n-muallif">' + X.esc(N.muallif) + '<br>' + X.esc(N.joy) + '</p>'
          : String(v).split('\n').map(function (p) { return '<p>' + X.esc(p) + '</p>'; }).join('');
        return '<section id="ilN' + (i + 1) + '"' + (i + 1 === n ? ' class="faol"' : '') + '><h2>' + T(b[1]) + '</h2><div class="il-n-matn" lang="' + (MAQOLA_NAMUNA[TIL.kod] ? TIL.kod : 'uz') + '">' + tana + '</div><p class="il-n-izoh">💬 ' + X.esc(N.izoh[i]) + '</p></section>';
      }).join('') + '</div><p><a class="tugma" href="#/maqola">✍️ ' + T('O‘z maqolangizni yozish') + '</a></p>', T('Namuna maqola'));
    var el = n && document.getElementById('ilN' + n); if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 30);
  }

  /* ---------- Loyihalar ---------- */
  function sana(v) { var d = new Date(v); return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function loyihalarSahifa() {
    var X = I(); M().flush();
    var l = M().loyihalar(), joriy = (M().joriy() || {}).lid, soz = M().api;
    function sozlar(m) { return ['annot', 'kirish', 'usul', 'natija', 'xulosa'].reduce(function (s, k) { return s + String(m[k]).split(/\s+/).filter(Boolean).length; }, 0); }
    X.sahifa(yol(T('Loyihalarim')) + bosh(T('Loyihalarim'), T(window.QULF && QULF.server ? 'To‘liq platformada kirgan hisobingizda loyihalar bulutda ham saqlanadi.' : 'Loyihalar shu qurilmada saqlanadi.')) +
      '<p><button type="button" class="tugma" id="ilYangi">+ ' + T('Yangi maqola') + '</button></p><p class="mq-xabar" id="ilXabar" role="status"></p>' +
      (l.length ? '<ul class="il-loyihalar">' + l.map(function (p) {
        return '<li data-id="' + p.id + '"><div><strong>' + X.esc(p.m.mavzu || T('Nomsiz maqola')) + '</strong><small>' + sana(p.v) + ' · ' + T('{0} so‘z', sozlar(p.m)) + (p.id === joriy ? ' · ' + T('joriy') : '') + '</small></div><div class="il-l-t"><button type="button" class="tugma ikkinchi" data-och>' + T('Ochish') + '</button><button type="button" class="havola-tugma" data-ochir>' + T('O‘chirish') + '</button></div></li>';
      }).join('') + '</ul>' : '<p class="mq-izoh">' + T('Hali loyiha yo‘q. Maqola yozishni boshlasangiz, u shu yerda paydo bo‘ladi.') + '</p>'), T('Loyihalarim'));
    document.getElementById('ilYangi').addEventListener('click', function () {
      if (!M().yangiLoyiha()) { document.getElementById('ilXabar').textContent = T('Loyihalar joyi to‘ldi: «Loyihalarim»dan eskisini o‘chiring.'); return; }
      location.hash = '#/maqola/1';
    });
    Array.prototype.forEach.call(document.querySelectorAll('.il-loyihalar li'), function (li) {
      var id = li.getAttribute('data-id');
      li.querySelector('[data-och]').addEventListener('click', function () { if (M().ochLoyiha(id)) location.hash = '#/maqola/1'; });
      li.querySelector('[data-ochir]').addEventListener('click', function () {
        if (li.querySelector('.mq-tasdiq')) return;
        var d = document.createElement('div'); d.className = 'mq-tasdiq'; d.innerHTML = '<p>' + T('Bu loyiha butunlay o‘chiriladi.') + '</p><button type="button" class="tugma" data-ha>' + T('O‘chirish') + '</button><button type="button" class="tugma ikkinchi" data-yoq>' + T('Bekor qilish') + '</button>';
        li.appendChild(d);
        d.querySelector('[data-ha]').addEventListener('click', function () { M().ochirLoyiha(id); loyihalarSahifa(); });
        d.querySelector('[data-yoq]').addEventListener('click', function () { d.remove(); });
      });
    });
  }

  /* ---------- Kurs ishi va BMI ---------- */
  var KI_MAYDON = [['yuqori', 'Yuqori qator (vazirlik yoki tashkilot)'], ['otm', 'O‘quv yurti'], ['kafedra', 'Fakultet yoki kafedra'], ['mavzu', 'Mavzu'], ['talaba', 'Talabaning F.I.Sh.'], ['guruh', 'Kurs va guruh'], ['rahbar', 'Ilmiy rahbar'], ['shahar', 'Shahar'], ['yil', 'Yil']];
  function kursIshiQismi(v) {
    var X = M().api.xml, tur = v.tur === 'bmi' ? 'BITIRUV MALAKAVIY ISHI' : 'KURS ISHI';
    function r(t, o) { o = o || {}; return '<w:r>' + (o.b || o.i || o.r ? '<w:rPr>' + (o.b ? '<w:b/><w:bCs/>' : '') + (o.i ? '<w:i/><w:iCs/>' : '') + (o.r ? '<w:color w:val="6B7280"/>' : '') + '</w:rPr>' : '') + '<w:t xml:space="preserve">' + X(t) + '</w:t></w:r>'; }
    function p(t, o) {
      o = o || {};
      var pr = (o.st ? '<w:pStyle w:val="' + o.st + '"/>' : '') + (o.oldin ? '<w:pageBreakBefore/>' : '') + (o.keyin || o.avval ? '<w:spacing w:before="' + (o.avval || 0) + '" w:after="' + (o.keyin || 0) + '"/>' : '') + (o.c || o.o ? '<w:ind w:firstLine="0"/>' : '') + (o.c ? '<w:jc w:val="center"/>' : o.o ? '<w:jc w:val="right"/>' : o.st ? '' : '<w:jc w:val="both"/>');
      return '<w:p><w:pPr>' + pr + '</w:pPr>' + r(t, o) + '</w:p>';
    }
    var boblar = [['I BOB. [NAZARIY QISM SARLAVHASI]', ['1.1. [Asosiy tushunchalar]', '1.2. [Mavzu bo‘yicha olimlar fikri va yondashuvlar]'], 'I bob bo‘yicha xulosa'], ['II BOB. [AMALIY QISM SARLAVHASI]', ['2.1. [Tadqiqot usuli va sharoiti]', '2.2. [Natijalar va ularning tahlili]'], 'II bob bo‘yicha xulosa']];
    if (v.tur === 'bmi') boblar.push(['III BOB. [TAKLIFLAR VA ISHLANMA SARLAVHASI]', ['3.1. [Taklif etilayotgan yechim]', '3.2. [Yechimni sinash va natijasi]'], 'III bob bo‘yicha xulosa']);
    var mundarija = ['KIRISH'];
    boblar.forEach(function (b) { mundarija.push(b[0]); b[1].forEach(function (x) { mundarija.push(x); }); mundarija.push(b[2]); });
    mundarija = mundarija.concat(['XULOSA', 'FOYDALANILGAN ADABIYOTLAR', 'ILOVALAR']);
    function izoh(t) { return p(t, { i: 1, r: 1 }); }
    var h = '';
    if (v.yuqori) h += p(v.yuqori.toUpperCase(), { c: 1, b: 1 });
    h += p((v.otm || '[O‘QUV YURTI NOMI]').toUpperCase(), { c: 1, b: 1 }) + p(v.kafedra || '[Fakultet yoki kafedra]', { c: 1 }) +
      p(tur, { c: 1, b: 1, avval: 1800, keyin: 240 }) + p('Mavzu: «' + (v.mavzu || '[Mavzu nomi]') + '»', { c: 1, b: 1 }) +
      p('Bajardi: ' + (v.talaba || '[F.I.Sh.]') + (v.guruh ? ', ' + v.guruh : ''), { o: 1, avval: 1800 }) + p('Ilmiy rahbar: ' + (v.rahbar || '[F.I.Sh., ilmiy darajasi]'), { o: 1 }) +
      p((v.shahar || '[Shahar]') + ' — ' + (v.yil || new Date().getFullYear()), { c: 1, avval: 2400 });
    /* Mundarija: Word’da «Maydonni yangilash» (F9) bosilsa, sahifa raqamlari chiqadi */
    h += p('MUNDARIJA', { c: 1, b: 1, oldin: 1 }) + '<w:p><w:pPr><w:ind w:firstLine="0"/></w:pPr><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\o "1-2" \\h \\z </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>' + r(mundarija[0]) + '</w:p>' +
      mundarija.slice(1).map(function (x) { return '<w:p><w:pPr><w:ind w:left="' + (/^\d/.test(x) ? 567 : 0) + '" w:firstLine="0"/></w:pPr>' + r(x) + '</w:p>'; }).join('') + '<w:p><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>';
    h += p('KIRISH', { st: 'Heading1', oldin: 1 }) +
      [['Mavzuning dolzarbligi', '[Nega bu mavzu muhim? Manbalarga havola bering.]'], ['Ishning maqsadi', '[Nimani aniqlash yoki yaratish kerak]'], ['Ishning vazifalari', '1) [...]; 2) [...]; 3) [...].'], ['Tadqiqot obyekti', '[Nima o‘rganiladi]'], ['Tadqiqot predmeti', '[Obyektning qaysi tomoni]'], ['Tadqiqot usullari', '[Kuzatuv, so‘rovnoma, tahlil, tajriba …]'], ['Ishning tuzilishi', '[Kirish, boblar, xulosa, adabiyotlar va ilovalar haqida]']]
        .map(function (x) { return '<w:p><w:pPr><w:jc w:val="both"/></w:pPr>' + r(x[0] + ': ', { b: 1 }) + r(x[1], { i: 1, r: 1 }) + '</w:p>'; }).join('');
    boblar.forEach(function (b) {
      h += p(b[0], { st: 'Heading1', oldin: 1 });
      b[1].forEach(function (x) { h += p(x, { st: 'Heading2' }) + izoh('[Bu yerga o‘z matningizni yozing. Birovning fikriga havola qo‘ying: [1].]'); });
      h += p(b[2], { st: 'Heading2' }) + izoh('[Bob bo‘yicha 3–5 gapli xulosa.]');
    });
    h += p('XULOSA', { st: 'Heading1', oldin: 1 }) + izoh('[Har bir vazifaga javob va amaliy takliflar. Yangi ma’lumot qo‘shilmaydi.]') +
      p('FOYDALANILGAN ADABIYOTLAR', { st: 'Heading1', oldin: 1 }) + [1, 2, 3].map(function (i) { return p(i + '. [Muallif F.I.] [Nomi]. — [Shahar]: [Nashriyot], [yil]. — [betlar] b.', { i: 1, r: 1 }); }).join('') +
      p('ILOVALAR', { st: 'Heading1', oldin: 1 }) + izoh('[So‘rovnoma namunasi, jadval yoki rasmlar.]');
    return h;
  }
  var KI_USLUB = '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:after="240"/><w:ind w:firstLine="0"/><w:jc w:val="center"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:bCs/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:bCs/></w:rPr></w:style>';
  function kursIshiFayl(v) {
    var A = M().api;
    return new Blob(A.zip(A.docxTuzi(kursIshiQismi(v), { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, 'uz', KI_USLUB)), { type: A.DOCX });
  }
  function kursIshiSahifa() {
    var X = I();
    X.sahifa(yol(T('Kurs ishi va diplom qoliplari')) + bosh(T('Kurs ishi va diplom qoliplari'), T('Kerakli joylarni yozing. Word faylda titul, mundarija va boblar tayyor bo‘ladi; [..] joylarni Word’da to‘ldirasiz.')) +
      '<form id="ilKI" class="il-forma"><label class="mq-kichik"><span>' + T('Ish turi') + '</span><select name="tur"><option value="kurs">' + T('Kurs ishi') + '</option><option value="bmi">' + T('Bitiruv malakaviy ishi (diplom)') + '</option></select></label>' +
      KI_MAYDON.map(function (m) { return '<label class="mq-kichik"><span>' + T(m[1]) + '</span><input type="text" name="' + m[0] + '" autocomplete="off"></label>'; }).join('') +
      (M().obuna() ? '<button type="submit" class="tugma katta">⬇ ' + T('Word qolipni yuklab olish') + '</button>' + (M().api.faylUlashTurlari().docx ? M().api.yuborTugma('kiYubor', 'Word faylni Telegramga yuborish') : '') : '<button type="submit" class="tugma katta">👁 ' + T('Qolipni ko‘rish') + '</button>') + '<p class="mq-xabar" id="mqXabar" role="status"></p></form>' +
      (M().obuna() && navigator.share && !M().api.faylUlashTurlari().docx ? '<p class="mq-izoh">' + T(M().api.ANDROID_IZOH) + '</p>' : '') +
      (M().obuna() ? '' : '<p class="mq-izoh">' + T('Ko‘rish bepul, yuklab olish obunada.') + ' ' + M().api.qulfTugma('Word qolipni yuklab olish') + '</p><div id="kiKor" class="fl-yopiq"></div>') + '<p class="mq-izoh">' + T('Qolip hozircha o‘zbek tilida. Kafedrangizning rasmiy namunasi bo‘lsa, unga moslang.') + '</p>', T('Kurs ishi va diplom qoliplari'));
    var f = document.getElementById('ilKI');
    function qiymat() { var v = {}; Array.prototype.forEach.call(f.elements, function (el) { if (el.name) v[el.name] = el.value.trim(); }); return v; }
    function faylNom(v) { return (v.tur === 'bmi' ? 'BMI' : 'Kurs_ishi') + '_qolip.docx'; }
    var ky = document.getElementById('kiYubor');
    if (ky) {
      var unut = M().api.yuborUla(ky, function () { var v = qiymat(); return new File([kursIshiFayl(v)], faylNom(v), { type: M().api.DOCX }); }, document.getElementById('mqXabar'));
      f.addEventListener('input', unut); f.addEventListener('change', unut);
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = qiymat(), nom = faylNom(v);
      if (!M().obuna()) {
        /* bepul: faqat ekranda ko‘rsatiladi */
        var kor = document.getElementById('kiKor'), A = M().api, qism = A.zip(A.docxTuzi(kursIshiQismi(v), { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true }, 'uz', KI_USLUB));
        var uz = qism.reduce(function (s, x) { return s + x.length; }, 0), u = new Uint8Array(uz), j = 0; qism.forEach(function (x) { u.set(x, j); j += x.length; });
        CHIQARISH.korinish(u, kor).then(function () { if (kor.scrollIntoView) kor.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, function (er) { if (window.console) console.error(er); kor.textContent = T('Ko‘rinishni chizib bo‘lmadi.'); });
        return;
      }
      document.getElementById('mqXabar').textContent = T('Fayl tayyor: {0}', nom);
      M().api.faylYukla(kursIshiFayl(v), nom);
    });
  }

  /* ---------- Taqdimot (PowerPoint) ---------- */
  var SL_NOM = {
    uz: { dolzarb: 'Mavzuning dolzarbligi', maqsad: 'Ishning maqsadi', usul: 'Tadqiqot usullari', natija: 'Natijalar va muhokama', xulosa: 'Xulosa', tavsiya: 'Tavsiyalar', manba: 'Foydalanilgan adabiyotlar', rahmat: 'E’tiboringiz uchun rahmat!', davomi: ' (davomi)', rahbar: 'Ilmiy rahbar: ' },
    ru: { dolzarb: 'Актуальность темы', maqsad: 'Цель работы', usul: 'Методы исследования', natija: 'Результаты и обсуждение', xulosa: 'Заключение', tavsiya: 'Рекомендации', manba: 'Список литературы', rahmat: 'Спасибо за внимание!', davomi: ' (продолжение)', rahbar: 'Научный руководитель: ' },
    en: { dolzarb: 'Why it matters', maqsad: 'Aim', usul: 'Methods', natija: 'Results and discussion', xulosa: 'Conclusion', tavsiya: 'Recommendations', manba: 'References', rahmat: 'Thank you!', davomi: ' (continued)', rahbar: 'Supervisor: ' }
  };
  function gaplar(s) { return String(s || '').split(/\n+/).reduce(function (a, p) { return a.concat(p.match(/[^.!?…]+(?:[.!?…]+(?=\s|$)|[.!?…]*$)(?:\s|$)*/g) || [p]); }, []).map(function (x) { return x.trim(); }).filter(Boolean); }
  /* O‘quvchining gaplaridan slaydlar: [{sarlavha, bandlar}] */
  function slaydlar(m) {
    var N = SL_NOM[m.til] || SL_NOM.uz, A = M().api, t = m.til === 'uz' ? A.tutuq : function (x) { return x; };
    var kir = gaplar(m.kirish), maqsad = kir.filter(function (g) { return /maqsad|цел|\baim\b/i.test(g); }), dolzarb = kir.filter(function (g) { return maqsad.indexOf(g) < 0; }).slice(0, 4);
    var xul = gaplar(m.xulosa), tavsiya = xul.filter(function (g) { return /tavsiya|рекоменд|recommend/i.test(g); });
    var r = [{ bosh: true, sarlavha: t(m.mavzu || N.rahmat), bandlar: [m.muallif, m.joy, m.rahbar ? N.rahbar + m.rahbar : ''].filter(Boolean).map(t) }];
    function qosh(nom, l) {
      var qism = [], uz = 0, n = 0;
      l.forEach(function (g) {
        if (qism.length && (qism.length >= 5 || uz + g.length > 420)) { r.push({ sarlavha: nom + (n++ ? N.davomi : ''), bandlar: qism }); qism = []; uz = 0; }
        qism.push(t(g)); uz += g.length;
      });
      if (qism.length) r.push({ sarlavha: nom + (n ? N.davomi : ''), bandlar: qism });
    }
    qosh(N.dolzarb, dolzarb); qosh(N.maqsad, maqsad); qosh(N.usul, gaplar(m.usul)); qosh(N.natija, gaplar(m.natija));
    qosh(N.xulosa, xul.filter(function (g) { return tavsiya.indexOf(g) < 0; })); qosh(N.tavsiya, tavsiya); qosh(N.manba, A.manbalar(m.manba));
    r.push({ bosh: true, sarlavha: N.rahmat, bandlar: m.muallif ? [t(m.muallif)] : [] });
    return r;
  }
  var PNS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"';
  var XH = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  var REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
  function rels(l) { return XH + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + l.map(function (x, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="' + REL + x[0] + '" Target="' + x[1] + '"/>'; }).join('') + '</Relationships>'; }
  var BOSH_DARAXT = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>';
  function shakl(id, x, y, cx, cy, ich, tolgich) {
    return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name="s' + id + '"/><p:cNvSpPr' + (ich ? ' txBox="1"' : '') + '/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="' + x + '" y="' + y + '"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>' + (tolgich ? '<a:solidFill><a:srgbClr val="' + tolgich + '"/></a:solidFill><a:ln><a:noFill/></a:ln>' : '<a:noFill/>') + '</p:spPr>' + (ich ? '<p:txBody>' + ich + '</p:txBody>' : '') + '</p:sp>';
  }
  function matnQutisi(xml, l, o) {
    return '<a:bodyPr wrap="square" anchor="' + (o.anchor || 't') + '"><a:normAutofit/></a:bodyPr><a:lstStyle/>' + l.map(function (t) {
      return '<a:p><a:pPr' + (o.bullet ? ' marL="342900" indent="-342900"' : '') + ' algn="' + (o.algn || 'l') + '">' + (o.bullet ? '<a:spcBef><a:spcPts val="1000"/></a:spcBef><a:buFont typeface="Arial"/><a:buChar char="•"/>' : '<a:buNone/>') + '</a:pPr><a:r><a:rPr lang="' + o.lang + '" sz="' + o.sz + '" b="' + (o.b ? 1 : 0) + '" dirty="0"><a:solidFill><a:srgbClr val="' + o.rang + '"/></a:solidFill></a:rPr><a:t>' + xml(t) + '</a:t></a:r></a:p>';
    }).join('') + (l.length ? '' : '<a:p><a:endParaRPr lang="' + o.lang + '"/></a:p>');
  }
  var THEME = XH + '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="propc"><a:themeElements><a:clrScheme name="propc"><a:dk1><a:srgbClr val="111827"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="0C22A8"/></a:dk2><a:lt2><a:srgbClr val="EEF2FF"/></a:lt2><a:accent1><a:srgbClr val="1F46EE"/></a:accent1><a:accent2><a:srgbClr val="7C3AED"/></a:accent2><a:accent3><a:srgbClr val="0F766E"/></a:accent3><a:accent4><a:srgbClr val="F59E0B"/></a:accent4><a:accent5><a:srgbClr val="DC2626"/></a:accent5><a:accent6><a:srgbClr val="16A34A"/></a:accent6><a:hlink><a:srgbClr val="1F46EE"/></a:hlink><a:folHlink><a:srgbClr val="7C3AED"/></a:folHlink></a:clrScheme>' +
    '<a:fontScheme name="propc"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>' +
    '<a:fmtScheme name="propc"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>';
  /* tayyor: slaydlar ro‘yxati (yuklangan fayldan); bo‘lmasa maqoladan tuziladi. s.rasm — surat, s.jadval — jadval */
  function xmlQoch(t) { return String(t).replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function jadvalShakl(q, lang) {
    var ustun = q.reduce(function (a, r) { return Math.max(a, r.reduce(function (b, c) { return b + c.span; }, 0)); }, 1), W_ = 10515600, ew = Math.floor(W_ / ustun);
    var sz = ustun > 5 || q.length > 7 ? 1100 : 1400, H = 370840, grid = '', i;
    for (i = 0; i < ustun; i++) grid += '<a:gridCol w="' + ew + '"/>';
    function katak(t, bosh, span, davom) {
      return '<a:tc' + (span > 1 ? ' gridSpan="' + span + '"' : '') + (davom ? ' hMerge="1"' : '') + '><a:txBody><a:bodyPr/><a:lstStyle/><a:p>' + (t ? '<a:r><a:rPr lang="' + lang + '" sz="' + sz + '" b="' + (bosh ? 1 : 0) + '" dirty="0"><a:solidFill><a:srgbClr val="' + (bosh ? 'FFFFFF' : '111827') + '"/></a:solidFill></a:rPr><a:t>' + xmlQoch(t.slice(0, 160)) + '</a:t></a:r>' : '<a:endParaRPr lang="' + lang + '" sz="' + sz + '"/>') + '</a:p></a:txBody><a:tcPr>' +
        ['lnL', 'lnR', 'lnT', 'lnB'].map(function (n) { return '<a:' + n + ' w="9525"><a:solidFill><a:srgbClr val="94A3B8"/></a:solidFill></a:' + n + '>'; }).join('') + '<a:solidFill><a:srgbClr val="' + (bosh ? '0C22A8' : 'FFFFFF') + '"/></a:solidFill></a:tcPr></a:tc>';
    }
    var tr = q.map(function (r, ri) {
      var x = '', n = 0;
      r.forEach(function (c) { var span = Math.min(c.span, ustun - n); if (span < 1) return; x += katak(c.t, ri === 0, span); for (var k = 1; k < span; k++) x += katak('', ri === 0, 1, true); n += span; });
      for (; n < ustun; n++) x += katak('', ri === 0, 1);
      return '<a:tr h="' + H + '">' + x + '</a:tr>';
    }).join('');
    return '<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="4" name="jadval"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="838200" y="1554480"/><a:ext cx="' + (ew * ustun) + '" cy="' + (H * q.length) + '"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="1"/><a:tblGrid>' + grid + '</a:tblGrid>' + tr + '</a:tbl></a:graphicData></a:graphic></p:graphicFrame>';
  }
  function rasmShakl(r) {
    var mw = 10515600, mh = 4846320, k = Math.min(mw / (r.w * 12700), mh / (r.h * 12700)), cx = Math.round(r.w * 12700 * k), cy = Math.round(r.h * 12700 * k);
    return '<p:pic><p:nvPicPr><p:cNvPr id="4" name="rasm"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="' + (838200 + Math.round((mw - cx) / 2)) + '" y="1554480"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>';
  }
  /* slayd dizaynlari: fon, birinchi slayd foni, ranglar */
  var DIZAYN = {
    kok: { nom: 'Ko‘k', fon: '', boshFon: '0C22A8', boshSarl: 'FFFFFF', boshMatn: 'D5DEFC', chiziq: '1F46EE', sarl: '0C22A8', matn: '1F2937' },
    yashil: { nom: 'Yashil', fon: 'F0FDF4', boshFon: '065F46', boshSarl: 'FFFFFF', boshMatn: 'D1FAE5', chiziq: '059669', sarl: '065F46', matn: '1F2937' },
    toq: { nom: 'To‘q', fon: '0F172A', boshFon: '1E293B', boshSarl: 'FFFFFF', boshMatn: 'CBD5E1', chiziq: 'F59E0B', sarl: 'FBBF24', matn: 'F1F5F9' }
  };
  function pptxQism(m, tayyor) {
    var dz = DIZAYN[m.dizayn] || DIZAYN.kok;
    var xml = M().api.xml, l = tayyor || slaydlar(m), lang = { uz: 'uz-Latn-UZ', ru: 'ru-RU', en: 'en-US' }[m.til] || 'uz-Latn-UZ';
    var CT = 'application/vnd.openxmlformats-officedocument.';
    var f = [
      ['[Content_Types].xml', XH + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/ppt/presentation.xml" ContentType="' + CT + 'presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="' + CT + 'presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="' + CT + 'presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="' + CT + 'theme+xml"/>' +
        l.map(function (s, i) { return '<Override PartName="/ppt/slides/slide' + (i + 1) + '.xml" ContentType="' + CT + 'presentationml.slide+xml"/>'; }).join('') + '</Types>'],
      ['_rels/.rels', rels([['officeDocument', 'ppt/presentation.xml']])],
      ['ppt/presentation.xml', XH + '<p:presentation ' + PNS + '><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>' + l.map(function (s, i) { return '<p:sldId id="' + (256 + i) + '" r:id="rId' + (i + 3) + '"/>'; }).join('') + '</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>'],
      ['ppt/_rels/presentation.xml.rels', rels([['slideMaster', 'slideMasters/slideMaster1.xml'], ['theme', 'theme/theme1.xml']].concat(l.map(function (s, i) { return ['slide', 'slides/slide' + (i + 1) + '.xml']; })))],
      ['ppt/slideMasters/slideMaster1.xml', XH + '<p:sldMaster ' + PNS + '><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>' + BOSH_DARAXT + '</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>'],
      ['ppt/slideMasters/_rels/slideMaster1.xml.rels', rels([['slideLayout', '../slideLayouts/slideLayout1.xml'], ['theme', '../theme/theme1.xml']])],
      ['ppt/slideLayouts/slideLayout1.xml', XH + '<p:sldLayout ' + PNS + ' type="blank" preserve="1"><p:cSld name="Blank"><p:spTree>' + BOSH_DARAXT + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>'],
      ['ppt/slideLayouts/_rels/slideLayout1.xml.rels', rels([['slideMaster', '../slideMasters/slideMaster1.xml']])],
      ['ppt/theme/theme1.xml', THEME]
    ];
    l.forEach(function (s, i) {
      var t = BOSH_DARAXT;
      if (s.bosh) {
        t += shakl(2, 0, 0, 12192000, 6858000, '', dz.boshFon) +
          shakl(3, 914400, 1371600, 10363200, 2560320, matnQutisi(xml, [s.sarlavha], { sz: s.sarlavha.length > 80 ? 3200 : 4000, b: 1, rang: dz.boshSarl, algn: 'ctr', anchor: 'b', lang: lang })) +
          shakl(4, 914400, 4297680, 10363200, 1645920, matnQutisi(xml, s.bandlar, { sz: 2000, rang: dz.boshMatn, algn: 'ctr', lang: lang }));
      } else {
        var uz = s.bandlar.join(' ').length;
        t += (dz.fon ? shakl(5, 0, 0, 12192000, 6858000, '', dz.fon) : '') + shakl(2, 0, 0, 228600, 6858000, '', dz.chiziq) +
          shakl(3, 838200, 365760, 10515600, 914400, matnQutisi(xml, [s.sarlavha], { sz: 3200, b: 1, rang: dz.sarl, anchor: 'b', lang: lang })) +
          (s.jadval ? jadvalShakl(s.jadval, lang) : s.rasm ? rasmShakl(s.rasm) : shakl(4, 838200, 1554480, 10515600, 4846320, matnQutisi(xml, s.bandlar, { sz: uz > 420 ? 1600 : uz > 240 ? 2000 : 2400, rang: dz.matn, bullet: true, lang: lang })));
      }
      f.push(['ppt/slides/slide' + (i + 1) + '.xml', XH + '<p:sld ' + PNS + '><p:cSld><p:spTree>' + t + '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>']);
      var bog = [['slideLayout', '../slideLayouts/slideLayout1.xml']];
      if (s.rasm) { var rn = 'rasm' + (i + 1) + '.' + s.rasm.tur; bog.push(['image', '../media/' + rn]); f.push(['ppt/media/' + rn, s.rasm.data]); }
      f.push(['ppt/slides/_rels/slide' + (i + 1) + '.xml.rels', rels(bog)]);
    });
    return f;
  }
  var PPTX = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
  function taqdimot(m) {
    var A = M().api;
    A.faylYukla(new Blob(A.zip(pptxQism(m)), { type: PPTX }), A.faylNomi(m).replace(/\.docx$/, '') + '.pptx');
  }

  function obunaSahifa() {
    var X = I();
    X.sahifa(yol(T('Taqdimot (PowerPoint)')) + bosh(T('Taqdimot (PowerPoint)')) + (window.QULF && !QULF.ochiq ? QULF.blok() : ''), T('Ilmiy ish bo‘limi'));
  }

  window.ILMIY = {
    taqdimot: taqdimot,
    sahifa: function (q) {
      var bet = q[0];
      if (bet === 'mavzular') return mavzularSahifa();
      if (bet === 'namuna') return namunaSahifa(+q[1] || 0);
      if (bet === 'loyihalar') return loyihalarSahifa();
      if (bet === 'kursishi') return kursIshiSahifa();
      if (bet === 'ilmiy' && q[1] === 'obuna') return obunaSahifa();
      bolimSahifa();
    },
    ich: { USLUB: KI_USLUB, slaydlar: slaydlar, pptxQism: pptxQism, DIZAYN: DIZAYN, kursIshiQismi: kursIshiQismi, kursIshiFayl: kursIshiFayl }
  };
})();
