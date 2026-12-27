/* «Mavzudan ishgacha»: #/yozamiz — mavzu → andoza reja → oddiy savollar → manba → qolip.
   Sayt matnni o‘zi yozmaydi va hech narsani o‘ylab topmaydi: ish faqat o‘quvchining javoblaridan yig‘iladi,
   manbalar o‘quvchi topgan va o‘qigan manbalardan. */
(function () {
  'use strict';
  TIL.qosh({
    'Esse': ['Эссе', 'Essay'], 'Tezis': ['Тезис', 'Conference abstract'],
    'Qaysi savol yoki muammo haqida yozasiz?': ['О каком вопросе или проблеме вы пишете?', 'What question or problem are you writing about?'],
    'Sizning fikringiz qanday?': ['Каково ваше мнение?', 'What is your view?'],
    'Fikringizni qaysi dalil tasdiqlaydi?': ['Какой довод подтверждает ваше мнение?', 'What argument supports your view?'],
    'Hayotdan yoki kitobdan bitta misol keltiring.': ['Приведите пример из жизни или книги.', 'Give one example from life or a book.'],
    'Boshqacha o‘ylaydiganlar nima deydi?': ['Что говорят те, кто думает иначе?', 'What do those who disagree say?'],
    'Siz ularga nima deb javob berasiz?': ['Что вы им ответите?', 'How do you answer them?'],
    'So‘zlar soni: {0}.': ['Слов: {0}.', 'Words: {0}.'],
    'Esse odatda 250–500 so‘z bo‘ladi. O‘qituvchi talabini tekshiring.': ['Эссе обычно 250–500 слов. Проверьте требования преподавателя.', 'An essay is usually 250–500 words. Check your teacher’s requirements.'],
    'Tezis odatda 1–3 bet bo‘ladi. Anjuman talabini tekshiring.': ['Тезис обычно 1–3 страницы. Проверьте требования конференции.', 'An abstract is usually 1–3 pages. Check the conference rules.'],
    'Mavzudan ishgacha': ['От темы до готовой работы', 'From topic to finished work'],
    'Yoki tayyor mavzulardan tanlang:': ['Или выберите готовую тему:', 'Or pick a ready topic:'],
    'Fan ustiga bosing.': ['Нажмите на предмет.', 'Tap a subject.'],
    'Mavzuni o‘z sharoitingizga moslang va o‘qituvchingiz bilan kelishing.': ['Приспособьте тему под себя и согласуйте с преподавателем.', 'Adapt the topic and agree it with your teacher.'],
    'Chala gap bor: [TO‘LDIRING] o‘rniga davomini yozing.': ['Есть незаконченная фраза: допишите вместо [TO‘LDIRING].', 'A sentence is unfinished: write the rest where it says [TO‘LDIRING].'],
    '⚠ {0} ta gap chala qolgan': ['⚠ Незаконченных фраз: {0}', '⚠ Unfinished sentences: {0}'],
    'Ustiga bosib davomini yozing. Yozmasangiz, faylda [TO‘LDIRING] deb qoladi.': ['Нажмите и допишите. Иначе в файле останется [TO‘LDIRING].', 'Tap one to finish it. Otherwise the file keeps [TO‘LDIRING].'],
    'Baribir tayyorlash': ['Всё равно подготовить', 'Make it anyway'],
    'Faylda chala joylar qoladi. Shunday tayyorlash uchun yana bir marta bosing.': ['В файле останутся пропуски. Нажмите ещё раз, чтобы всё равно подготовить.', 'The file will keep gaps. Tap again to make it anyway.'],
    '3 ta savol': ['3 вопроса', '3 questions'],
    'Tugmani bosing. Yozish shart emas, istalgan savolni o‘tkazib yuborsa bo‘ladi.': ['Нажимайте кнопки. Писать не обязательно, любой вопрос можно пропустить.', 'Tap the buttons. Typing is optional and you can skip any question.'],
    'Nima qildingiz?': ['Что вы сделали?', 'What did you do?'],
    'Qanday xulosaga keldingiz?': ['К какому выводу вы пришли?', 'What did you conclude?'],
    'O‘z so‘zingiz bilan (ixtiyoriy)': ['Своими словами (необязательно)', 'In your own words (optional)'],
    'Kim bilan, qancha vaqt? Masalan: 20 o‘quvchi, 2 hafta': ['С кем и сколько? Например: 20 учеников, 2 недели', 'With whom, how long? e.g. 20 pupils, 2 weeks'],
    'Nimani aniqladingiz? Raqam bo‘lsa yozing (ixtiyoriy)': ['Что выяснили? Укажите цифры (необязательно)', 'What did you find? Add numbers (optional)'],
    'Titul varag‘i va sozlamalar (ixtiyoriy)': ['Титульный лист и настройки (необязательно)', 'Title page and settings (optional)'],
    'Tez yo‘l': ['Быстрый путь', 'Quick way'],
    'Batafsil to‘ldirish: reja, ko‘proq savol, manbalar (ixtiyoriy)': ['Подробнее: план, больше вопросов, источники (необязательно)', 'More detail: plan, more questions, sources (optional)'],
    'Mavzuni o‘zgartirish': ['Сменить тему', 'Change the topic'],
    'Davom etish': ['Продолжить', 'Continue'],
    'Faylda {0} ta joy [TO‘LDIRING] deb qoldi.': ['В файле осталось мест [TO‘LDIRING]: {0}.', '{0} places in the file are still marked [TO‘LDIRING].'],
    'Ularni Word’da yozing yoki shu yerda batafsil to‘ldiring.': ['Допишите их в Word или заполните здесь подробнее.', 'Fill them in Word, or add more detail here.'],
    'Taqdimot': ['Презентация', 'Presentation'],
    'Mavzu': ['Тема', 'Topic'], 'Javob': ['Ответы', 'Answers'], 'Tayyor': ['Готово', 'Done'],
    'Reja tayyor. Nomlarini o‘zgartiring, keragini qo‘shing yoki o‘chiring.': ['План готов. Переименуйте, добавьте или удалите разделы.', 'The plan is ready. Rename, add or remove sections.'],
    'Reja yaxshi, davom etish': ['План подходит, дальше', 'Plan is fine, continue'],
    'Taqdimot dizayni': ['Дизайн презентации', 'Slide design'],
    'Ko‘k': ['Синий', 'Blue'], 'Yashil': ['Зелёный', 'Green'], 'To‘q': ['Тёмный', 'Dark'],
    'Ishlarim': ['Мои работы', 'My works'],
    'Tayyor! {0} ta slayd.': ['Готово! Слайдов: {0}.', 'Done! {0} slides.'],
    'PowerPoint yuklab olish': ['Скачать PowerPoint', 'Download PowerPoint'],
    'Taqdimotni Telegramga yuborish': ['Отправить презентацию в Telegram', 'Send the slides to Telegram'],
    'Fayl tayyor: {0}': ['Файл готов: {0}', 'File ready: {0}'],
    'Faylda {0} ta slaydda [TO‘LDIRING] qoldi.': ['Слайдов с [TO‘LDIRING]: {0}.', '{0} slides still show [TO‘LDIRING].'],
    'Ularni PowerPoint’da yozing yoki shu yerda batafsil to‘ldiring.': ['Допишите их в PowerPoint или заполните здесь подробнее.', 'Fill them in PowerPoint, or add more detail here.'],
    'Ko‘rish bepul, yuklab olish obunada.': ['Просмотр бесплатный, скачивание по подписке.', 'Preview is free; download needs a subscription.'],
    'Material topish (ixtiyoriy)': ['Найти материал (необязательно)', 'Find material (optional)'],
    'Ochiq manbadan qisqa parcha topiladi. Ishga qo‘shsangiz, qo‘shtirnoqda va manbasi bilan tushadi.': ['Найдём короткий отрывок из открытого источника. В работу он войдёт в кавычках и со ссылкой.', 'A short excerpt from an open source is found. In your paper it goes in quotation marks with its source.'],
    'Nimani qidiramiz?': ['Что ищем?', 'What to search?'],
    'Ishga qo‘shish': ['Добавить в работу', 'Add to my paper'],
    'Qo‘shildi ✓ (olib tashlash)': ['Добавлено ✓ (убрать)', 'Added ✓ (remove)'],
    'Vikipediya (o‘zbek)': ['Википедия (узбекская)', 'Wikipedia (Uzbek)'], 'Vikipediya (rus)': ['Википедия (русская)', 'Wikipedia (Russian)'], 'Vikipediya (ingliz)': ['Википедия (английская)', 'Wikipedia (English)'],
    'O‘qituvchilar ko‘pincha Vikipediyani asosiy manba deb olmaydi: maqola oxiridagi manbalarni ham ochib o‘qing.': ['Преподаватели часто не принимают Википедию как основной источник: откройте и источники внизу статьи.', 'Teachers often do not accept Wikipedia as a main source: also open the references at the end of the article.'],
    'Hech narsa topilmadi. So‘zni o‘zgartiring (masalan, bitta asosiy so‘z yozing) yoki havolalardan qidiring.': ['Ничего не найдено. Измените запрос (одно ключевое слово) или ищите по ссылкам.', 'Nothing found. Change the query (one key word) or search with the links.'],
    'Boshqa natijalarni ko‘rish (faqat o‘qish uchun)': ['Другие результаты (только читать)', 'Other results (read only)'],
    '{0} ta parcha ishga qo‘shildi.': ['Добавлено отрывков: {0}.', '{0} excerpts added.'],
    'Matnni tahrirlash': ['Редактировать текст', 'Edit the text'],
    '✏️ Matn qo‘shish yoki o‘zgartirish': ['✏️ Добавить или изменить текст', '✏️ Add or change text'],
    'Har bo‘limga istagancha yozing. Yozganingiz o‘zi saqlanadi, yangi xatboshi uchun Enter bosing.': ['Пишите в каждом разделе сколько нужно. Всё сохраняется само, Enter начинает новый абзац.', 'Write as much as you like in every section. It saves by itself; press Enter for a new paragraph.'],
    'Matn qo‘shish': ['Добавить текст', 'Add text'],
    'Yangi bo‘lim': ['Новый раздел', 'New section'],
    'Saqlandi ✓ · {0} so‘z · taxminan {1} bet': ['Сохранено ✓ · слов: {0} · примерно {1} стр.', 'Saved ✓ · {0} words · about {1} pages'],
    'Foydalanilgan adabiyotlar (har qatorda bitta)': ['Список литературы (по одному в строке)', 'References (one per line)'],
    'Bu bo‘lim matnini o‘zingiz tahrirlagansiz. O‘zgartirish uchun tahrirlash sahifasini oching.': ['Вы редактировали этот раздел. Изменяйте его на странице редактирования.', 'You edited this section. Change it on the editing page.'],
    'Mavzudan boshlash': ['Начать с темы', 'Start from a topic'],
    'Mavzu yozing, tayyor reja va savollar bilan ishingizni yig‘ing.': ['Напишите тему и соберите работу по готовому плану и вопросам.', 'Type a topic and build your paper with a ready plan and questions.'],
    'Maqola ustaxonasi': ['Мастерская статей', 'Article workshop'],
    'Mavzu yozing, rejani oling, savollarga javob bering: ish tayyor bo‘ladi.': ['Напишите тему, получите план, ответьте на вопросы — и работа готова.', 'Type a topic, get a plan, answer the questions, and your paper is ready.'],
    'Sayt sizning o‘rningizga yozmaydi: ish sizning javoblaringizdan yig‘iladi. Ish o‘zbek tilida chiqadi.': ['Сайт не пишет за вас: работа собирается из ваших ответов. Текст работы на узбекском.', 'The site does not write for you: the paper is built from your own answers. The paper is in Uzbek.'],
    'Mavzuingiz': ['Ваша тема', 'Your topic'],
    'Masalan: Informatika darslarida o‘yinli topshiriqlar': ['Например: игровые задания на уроках информатики', 'e.g. Game tasks in computer science lessons'],
    'Ish turi': ['Вид работы', 'Type of work'],
    'Mustaqil ish': ['Самостоятельная работа', 'Independent work'],
    'Kurs ishi': ['Курсовая работа', 'Coursework'],
    'Ilmiy maqola': ['Научная статья', 'Research article'],
    'Loyiha ishi': ['Проект', 'Project'],
    'Reja tuzish': ['Составить план', 'Make a plan'],
    'Avval mavzuni yozing.': ['Сначала напишите тему.', 'Type your topic first.'],
    'Davom etish: «{0}»': ['Продолжить: «{0}»', 'Continue: “{0}”'],
    'Yangi mavzu boshlasangiz, eskisi o‘chadi. Boshlaysizmi?': ['Новая тема сотрёт старую. Начать?', 'A new topic replaces the old one. Start?'],
    'Ha, yangisini boshlash': ['Да, начать новую', 'Yes, start new'],
    'Bekor qilish': ['Отмена', 'Cancel'],
    'Reja': ['План', 'Plan'],
    'Bu tayyor andoza reja. O‘qituvchingiz boshqa reja bergan bo‘lsa, nomlarini o‘zgartiring.': ['Это готовый шаблон плана. Если преподаватель дал другой план, измените названия.', 'This is a template plan. If your teacher gave another plan, rename the sections.'],
    'Bo‘lim nomi': ['Название раздела', 'Section title'],
    'O‘chirish': ['Удалить', 'Delete'],
    'Bo‘lim qo‘shish': ['Добавить раздел', 'Add a section'],
    'Savollarga o‘tish': ['К вопросам', 'To the questions'],
    'Bo‘lim {0} / {1}': ['Раздел {0} / {1}', 'Section {0} of {1}'],
    'Gap boshini bosing yoki o‘zingizcha yozing. Bir nechta gap yozsangiz yaxshi.': ['Нажмите начало фразы или пишите сами. Лучше несколько предложений.', 'Tap a sentence starter or write your own. A few sentences are best.'],
    'Shu yerga o‘zingiz yozing…': ['Напишите здесь сами…', 'Write here yourself…'],
    'Yig‘ilgan matn': ['Собранный текст', 'Your text so far'],
    'Hali javob yo‘q.': ['Пока нет ответов.', 'No answers yet.'],
    '{0} so‘z': ['Слов: {0}', '{0} words'],
    'Orqaga': ['Назад', 'Back'],
    'Keyingi bo‘lim': ['Следующий раздел', 'Next section'],
    'Manbalarga o‘tish': ['К источникам', 'To the sources'],
    'Manbalar': ['Источники', 'Sources'],
    'Faqat o‘zingiz ochib o‘qigan manbani qo‘shing.': ['Добавляйте только то, что сами открыли и прочитали.', 'Add only sources you have opened and read yourself.'],
    'Qidirish': ['Искать', 'Search'],
    'Qidirilmoqda…': ['Ищем…', 'Searching…'],
    'Hech narsa topilmadi. Quyidagi saytlardan qidiring.': ['Ничего не найдено. Поищите на сайтах ниже.', 'Nothing found. Try the sites below.'],
    'Qidiruv ishlamadi. Internetni tekshirib, qayta urinib ko‘ring.': ['Поиск не сработал. Проверьте интернет и попробуйте снова.', 'Search failed. Check your connection and try again.'],
    'Qo‘shish': ['Добавить', 'Add'],
    'Qo‘shildi ✓': ['Добавлено ✓', 'Added ✓'],
    'Boshqa joylardan qidirish': ['Искать в других местах', 'Search elsewhere'],
    'Manbalar ro‘yxati (har qatorda bitta)': ['Список источников (по одному в строке)', 'Source list (one per line)'],
    'Masalan: Karimov A. Informatika o‘qitish metodikasi. — Toshkent: Fan, 2023.': ['Например: Karimov A. Informatika o‘qitish metodikasi. — Toshkent: Fan, 2023.', 'e.g. Karimov A. Informatika o‘qitish metodikasi. — Toshkent: Fan, 2023.'],
    'Qolipga solishga o‘tish': ['К оформлению', 'To the layout'],
    'Tayyorlash': ['Подготовить', 'Make it'],
    'Titul varag‘i uchun': ['Для титульного листа', 'For the title page'],
    'Aniq xatolarni ham tuzatish': ['Заодно исправить очевидные ошибки', 'Also fix clear mistakes'],
    'Yangi alifboga o‘girish (Ö, Ğ, Ş, Ç)': ['Перевести в новый алфавит (Ö, Ğ, Ş, Ç)', 'Convert to the new alphabet (Ö, Ğ, Ş, Ç)'],
    '{0} ta bo‘lim bo‘sh: faylda o‘rni qoladi.': ['Пустых разделов: {0}. В файле останется место.', '{0} empty sections: the file keeps space for them.'],
    'Hali hech bir savolga javob yozmadingiz.': ['Вы ещё не ответили ни на один вопрос.', 'You have not answered any question yet.'],
    'Tayyorlanmoqda…': ['Готовим…', 'Working…'],
    'Tayyorlab bo‘lmadi. Internetni tekshirib, qayta bosing.': ['Не получилось. Проверьте интернет и нажмите снова.', 'Could not make it. Check your connection and tap again.'],
    'Ochib o‘qib chiqing va o‘z fikringiz bilan to‘ldiring.': ['Откройте, перечитайте и дополните своими мыслями.', 'Open it, read it through and add your own thoughts.'],
    'Saqlanmadi: brauzer xotirasi yopiq yoki to‘la.': ['Не сохранено: память браузера закрыта или заполнена.', 'Not saved: browser storage is blocked or full.'],
    'Bosh sahifa': ['Главная', 'Home'], 'Ilmiy ish bo‘limi': ['Научная работа', 'Research tools'],
    /* savollar */
    'Ishingiz nima haqida?': ['О чём ваша работа?', 'What is your work about?'],
    'Nimani aniqladingiz yoki qildingiz?': ['Что вы выяснили или сделали?', 'What did you find or do?'],
    '3–5 ta kalit so‘z, vergul bilan': ['3–5 ключевых слов через запятую', '3–5 keywords, separated by commas'],
    'Bu mavzu nega muhim?': ['Почему эта тема важна?', 'Why does this topic matter?'],
    'Bugun bu sohada qanday holat yoki muammo bor?': ['Что сейчас происходит или какая есть проблема?', 'What is the situation or problem today?'],
    'Ishingizning maqsadi nima?': ['Какова цель работы?', 'What is the aim of your work?'],
    'Qanday vazifalarni bajarasiz?': ['Какие задачи вы решите?', 'What tasks will you do?'],
    'Mavzudagi asosiy tushuncha nima? O‘z so‘zingiz bilan tushuntiring.': ['Объясните главное понятие темы своими словами.', 'Explain the main idea of the topic in your own words.'],
    'Qanday atamalar bor va ular nimani anglatadi?': ['Какие есть термины и что они значат?', 'What terms are there and what do they mean?'],
    'Qanday turlari yoki qismlari bor?': ['Какие есть виды или части?', 'What types or parts are there?'],
    'Bu haqda kimlar yozgan? (o‘qigan manbangizdan)': ['Кто об этом писал? (из прочитанного)', 'Who has written about it? (from what you read)'],
    'Ularning asosiy fikri nima?': ['Какова их главная мысль?', 'What is their main point?'],
    'Sizningcha nima yetarlicha o‘rganilmagan?': ['Что, по-вашему, мало изучено?', 'What do you think is not studied enough?'],
    'Bu qayerda va kimlar tomonidan ishlatiladi?': ['Где и кто это использует?', 'Where and by whom is it used?'],
    'Aniq bitta misol keltiring.': ['Приведите конкретный пример.', 'Give one concrete example.'],
    'Qanday foydasi bor?': ['Какая от этого польза?', 'What is it good for?'],
    'Qanday qiyinchilik yoki kamchiliklar bor?': ['Какие есть трудности или недостатки?', 'What difficulties or drawbacks are there?'],
    'Ularning sababi nima?': ['В чём причина?', 'What causes them?'],
    'Siz qanday yechim taklif qilasiz?': ['Какое решение вы предлагаете?', 'What solution do you suggest?'],
    'Qaysi usullardan foydalandingiz?': ['Какие методы вы использовали?', 'Which methods did you use?'],
    'Kimlar yoki nimalar o‘rganildi? Qancha vaqt, qayerda?': ['Что или кто изучался? Сколько времени и где?', 'What or who was studied? For how long and where?'],
    'Nimani aniqladingiz? Raqamlar bo‘lsa yozing.': ['Что вы выяснили? Укажите цифры, если есть.', 'What did you find? Add numbers if you have them.'],
    'Bu natija nimani ko‘rsatadi?': ['Что показывает этот результат?', 'What does this result show?'],
    'Nima yaratdingiz yoki yaratmoqchisiz?': ['Что вы создали или хотите создать?', 'What did you make or plan to make?'],
    'Qanday bosqichlardan iborat?': ['Из каких этапов состоит?', 'What steps does it have?'],
    'Buning uchun nima kerak bo‘ldi?': ['Что для этого понадобилось?', 'What did it need?'],
    'Eng muhim 2–3 xulosangiz?': ['Ваши 2–3 главных вывода?', 'Your 2–3 main conclusions?'],
    'Qanday tavsiya berasiz?': ['Что вы порекомендуете?', 'What do you recommend?']
  });

  /* savol to‘plamlari: [savol, gap boshlari (o‘zbekcha, matnga tushadi)] */
  var SAVOL = {
    annot: [['Ishingiz nima haqida?', ['Ushbu ishda', 'Ishda … masalasi o‘rganilgan.']], ['Nimani aniqladingiz yoki qildingiz?', ['Natijada', 'Tahlil shuni ko‘rsatdiki,']]],
    kalit: [['3–5 ta kalit so‘z, vergul bilan', []]],
    kirish: [['Bu mavzu nega muhim?', ['Bugungi kunda bu mavzu muhim, chunki', 'Hozirgi vaqtda']], ['Bugun bu sohada qanday holat yoki muammo bor?', ['Amalda', 'Biroq']], ['Ishingizning maqsadi nima?', ['Ishning maqsadi —']], ['Qanday vazifalarni bajarasiz?', ['Shu maqsadda quyidagi vazifalar belgilandi:']]],
    tushuncha: [['Mavzudagi asosiy tushuncha nima? O‘z so‘zingiz bilan tushuntiring.', ['… deganda … tushuniladi.', 'Bu —']], ['Qanday atamalar bor va ular nimani anglatadi?', ['Asosiy atamalardan biri —']], ['Qanday turlari yoki qismlari bor?', ['U quyidagi turlarga bo‘linadi:']]],
    organilgan: [['Bu haqda kimlar yozgan? (o‘qigan manbangizdan)', ['Bu masalani … o‘rgangan.']], ['Ularning asosiy fikri nima?', ['Muallifning fikricha,']], ['Sizningcha nima yetarlicha o‘rganilmagan?', ['Shu bilan birga,']]],
    qollanish: [['Bu qayerda va kimlar tomonidan ishlatiladi?', ['Amaliyotda', 'Masalan,']], ['Aniq bitta misol keltiring.', ['Misol uchun,']], ['Qanday foydasi bor?', ['Buning foydasi shundaki,']]],
    muammo: [['Qanday qiyinchilik yoki kamchiliklar bor?', ['Asosiy muammo —']], ['Ularning sababi nima?', ['Buning sababi']], ['Siz qanday yechim taklif qilasiz?', ['Yechim sifatida', 'Fikrimizcha,']]],
    usul: [['Qaysi usullardan foydalandingiz?', ['Tadqiqotda kuzatish, so‘rovnoma va tahlil usullaridan foydalanildi.']], ['Kimlar yoki nimalar o‘rganildi? Qancha vaqt, qayerda?', ['Tadqiqotda … qatnashdi.']]],
    natija: [['Nimani aniqladingiz? Raqamlar bo‘lsa yozing.', ['Tadqiqot natijasida']], ['Bu natija nimani ko‘rsatadi?', ['Bu shuni ko‘rsatadiki,']]],
    loyiha: [['Nima yaratdingiz yoki yaratmoqchisiz?', ['Loyiha doirasida']], ['Qanday bosqichlardan iborat?', ['Birinchi bosqichda']], ['Buning uchun nima kerak bo‘ldi?', ['Loyiha uchun']]],
    xulosa: [['Eng muhim 2–3 xulosangiz?', ['Xulosa qilib aytganda,']], ['Qanday tavsiya berasiz?', ['Tavsiya sifatida']]],
    erkin: [['Mavzudagi asosiy tushuncha nima? O‘z so‘zingiz bilan tushuntiring.', ['Bu bo‘limda']], ['Aniq bitta misol keltiring.', ['Misol uchun,']]]
  };
  SAVOL.esse_kirish = [['Qaysi savol yoki muammo haqida yozasiz?', ['Bugun ko‘pchilik', 'Meni quyidagi savol o‘ylantiradi:']], ['Sizning fikringiz qanday?', ['Fikrimcha,', 'Men shunday hisoblaymanki,']]];
  SAVOL.dalil = [['Fikringizni qaysi dalil tasdiqlaydi?', ['Birinchidan,', 'Ikkinchidan,', 'Buni quyidagicha isbotlash mumkin:']], ['Hayotdan yoki kitobdan bitta misol keltiring.', ['Masalan,', 'O‘z tajribamdan bilaman:']]];
  SAVOL.qarshi = [['Boshqacha o‘ylaydiganlar nima deydi?', ['Ba’zilar', 'Qarshi fikr ham bor:']], ['Siz ularga nima deb javob berasiz?', ['Biroq', 'Shunga qaramay,']]];
  /* andoza rejalar: [sarlavha, savol to‘plami, daraja] */
  var REJA = {
    mustaqil: [['KIRISH', 'kirish', 1], ['Asosiy tushunchalar', 'tushuncha', 1], ['Amaliyotda qo‘llanilishi', 'qollanish', 1], ['Muammolar va yechimlar', 'muammo', 1], ['XULOSA', 'xulosa', 1]],
    kurs: [['KIRISH', 'kirish', 1], ['I BOB. MAVZUNING NAZARIY ASOSLARI', '', 1], ['1.1. Asosiy tushunchalar', 'tushuncha', 2], ['1.2. Mavzuning o‘rganilganlik holati', 'organilgan', 2], ['II BOB. AMALIY TAHLIL', '', 1], ['2.1. Hozirgi holat va qo‘llanilishi', 'qollanish', 2], ['2.2. Muammolar va takliflar', 'muammo', 2], ['XULOSA', 'xulosa', 1]],
    maqola: [['ANNOTATSIYA', 'annot', 1], ['Kalit so‘zlar', 'kalit', 0], ['KIRISH', 'kirish', 1], ['TADQIQOT USULLARI', 'usul', 1], ['NATIJALAR VA MUHOKAMA', 'natija', 1], ['XULOSA', 'xulosa', 1]],
    loyiha: [['KIRISH', 'kirish', 1], ['Loyihaning mazmuni va bosqichlari', 'loyiha', 1], ['NATIJALAR', 'natija', 1], ['XULOSA', 'xulosa', 1]],
    esse: [['Kirish: savol va o‘z fikringiz', 'esse_kirish', 1], ['Birinchi dalil va misol', 'dalil', 1], ['Ikkinchi dalil va misol', 'dalil', 1], ['Qarshi fikr va javobingiz', 'qarshi', 1], ['Xulosa', 'xulosa', 1]],
    tezis: [['Dolzarbligi va maqsad', 'kirish', 1], ['Usullar', 'usul', 1], ['Natijalar', 'natija', 1], ['Xulosa', 'xulosa', 1]],
    taqdimot: [['Mavzu nega muhim', 'kirish', 1], ['Asosiy tushunchalar', 'tushuncha', 1], ['Amaliyotda qo‘llanilishi', 'qollanish', 1], ['Nima qildim', 'usul', 1], ['Natijalar', 'natija', 1], ['Muammo va yechim', 'muammo', 1], ['Xulosa', 'xulosa', 1]]
  };
  var TUR_NOM = { mustaqil: 'Mustaqil ish', kurs: 'Kurs ishi', maqola: 'Ilmiy maqola', loyiha: 'Loyiha ishi', esse: 'Esse', tezis: 'Tezis', taqdimot: 'Taqdimot' };
  /* esse va tezisda bo‘lim sarlavhalari faylga yozilmaydi: matn yaxlit chiqadi */
  function yaxlit(s) { return s.tur === 'esse' || s.tur === 'tezis'; }
  var HAJM = { esse: 'Esse odatda 250–500 so‘z bo‘ladi. O‘qituvchi talabini tekshiring.', tezis: 'Tezis odatda 1–3 bet bo‘ladi. Anjuman talabini tekshiring.' };
  var TITUL = [['ism', 'Talabaning F.I.Sh.'], ['otm', 'O‘quv yurti'], ['fakultet', 'Fakultet yoki kafedra'], ['fan', 'Fan'], ['guruh', 'Kurs va guruh'], ['rahbar', 'Ilmiy rahbar yoki o‘qituvchi'], ['shahar', 'Shahar'], ['yil', 'Yil']];

  function I() { return window.PLATFORMA_ICH; }
  function ombor() { return 'platforma-yozamiz-' + (I().DB.joriy || ''); }
  function oqi() {
    try {
      var s = JSON.parse(localStorage.getItem(ombor()));
      if (s && typeof s.mavzu === 'string' && REJA[s.tur] && Array.isArray(s.reja)) {
        s.reja = s.reja.filter(function (b) { return b && typeof b.s === 'string'; });
        s.reja.forEach(function (b) { if (!SAVOL[b.q] && b.q !== '') b.q = 'erkin'; if (!Array.isArray(b.j)) b.j = []; });
        s.manba = String(s.manba || ''); s.m = s.m || {};
        return s;
      }
    } catch (e) {}
    return null;
  }
  function yoz(s) { try { localStorage.setItem(ombor(), JSON.stringify(s)); return true; } catch (e) { return false; } }
  function arxKalit() { return 'platforma-yozamiz-arx-' + (I().DB.joriy || ''); }
  function arxiv() { try { var l = JSON.parse(localStorage.getItem(arxKalit())); return Array.isArray(l) ? l.filter(function (x) { return x && typeof x.mavzu === 'string' && REJA[x.tur] && Array.isArray(x.reja); }) : []; } catch (e) { return []; } }
  function arxYoz(l) { for (var k = Math.min(l.length, 10); k >= 0; k--) { try { localStorage.setItem(arxKalit(), JSON.stringify(l.slice(0, k))); return k === Math.min(l.length, 10) || k > 0; } catch (e) {} } return false; }
  function ishlangan(s) { return !!s && (iqtiboslar(s).length > 0 || s.reja.some(function (b) { return !bosh(b); }) || Object.keys(s.tez || {}).some(function (k) { var x = s.tez[k]; return x && (x.t && x.t.length || x.m); })); }
  function arxivga(s) { if (!ishlangan(s)) return; s.sana = Date.now(); arxYoz([s].concat(arxiv())); }
  function yangi(mavzu, tur) { return { mavzu: mavzu, tur: tur, reja: REJA[tur].map(function (r) { return { s: r[0], q: r[1], d: r[2], j: [] }; }), manba: '', m: {} }; }
  /* savoli bor bo‘limlar (bob sarlavhalari savolsiz) */
  function savolli(s) { return s.reja.map(function (b, i) { return i; }).filter(function (i) { return s.reja[i].q; }); }

  /* javoblardan matn: faqat o‘quvchi yozgani, bosh harf va oxirgi nuqta qo‘yiladi */
  function tozala(t) {
    t = t.replace(/[ \t]+/g, ' ').trim();
    if (!t) return '';
    var w = t.split(' ')[0];
    if (w === w.toLowerCase()) t = t.charAt(0).toUpperCase() + t.slice(1);
    if (!/[.!?…:;»”)]$/.test(t)) t += '.';
    return t;
  }
  /* gap boshi yozilib, davomi yozilmagan gap: «[TO‘LDIRING]» deb belgilanadi, «,.» chiqmaydi */
  var BOSHLAMA = {};
  function ozagi(g) { return g.replace(/[\s.,:;—–-]+$/, '').replace(/^\s+/, ''); }
  Object.keys(SAVOL).forEach(function (k) { SAVOL[k].forEach(function (q) { q[1].forEach(function (g) { if (!/\.$/.test(g) || g.indexOf('…') >= 0) BOSHLAMA[ozagi(g)] = 1; }); }); });
  var TOLDIR = '[TO‘LDIRING]';
  function gapTuzat(g, oxirgi) {
    g = g.replace(/(^|\s)…(?=\s|[.,:]|$)/g, '$1' + TOLDIR).replace(/,(\s*[.!?])/g, function (x, y) { return ' ' + TOLDIR + y.trim(); }).trim();
    var o = ozagi(g);
    if (!o) return '';
    var chala = BOSHLAMA[o] || /(^|\s)(chunki|shundaki|ko‘rsatadiki|ko‘rsatdiki)$/i.test(o) || /[,—–]\s*$/.test(g) || (oxirgi && /:\s*$/.test(g));
    return chala ? o + ' ' + TOLDIR + '.' : g;
  }
  function chalaTuzat(q, oxirgi) {
    var l = q.replace(/([.!?]+)\s+/g, '$1\n').split('\n');
    return l.map(function (g, i) { return gapTuzat(g, oxirgi && i === l.length - 1); }).filter(Boolean).join(' ').replace(/ {2,}/g, ' ');
  }
  function xatboshilar(b) {
    var r = [];
    (b.j || []).forEach(function (x) {
      var qatorlar = String(x || '').split(/\n+/).filter(function (q) { return q.trim(); });
      qatorlar.forEach(function (q, i) {
        if (b.q === 'kalit') { q = q.trim().replace(/[.,;]+$/, ''); if (q) r.push(q); }
        else { q = tozala(chalaTuzat(q.replace(/[ \t]+/g, ' ').trim(), i === qatorlar.length - 1)); if (q) r.push(q); }
      });
    });
    return r;
  }
  function chalalar(s) {
    var r = [], l = savolli(s);
    l.forEach(function (i, n) {
      xatboshilar(s.reja[i]).forEach(function (x) {
        x.replace(/([.!?]+)\s+/g, '$1\n').split('\n').forEach(function (g) { if (g.indexOf(TOLDIR) >= 0) r.push({ n: n + 1, bolim: s.reja[i].s, gap: g }); });
      });
    });
    return r;
  }
  function belgila(x) { return I().esc(x).split(TOLDIR).join('<mark>' + TOLDIR + '</mark>'); }
  function sozSon(b) { return xatboshilar(b).join(' ').split(/\s+/).filter(Boolean).length; }
  /* qisqa yo‘l: 3 savol. [tugma, matnga tushadigan gap] — o‘quvchi bosganigina ishga kiradi */
  var TEZ = [
    { k: 'muhim', savol: 'Bu mavzu nega muhim?', joy: 'O‘z so‘zingiz bilan (ixtiyoriy)', v: [['Kundalik hayotda ko‘p uchraydi', 'Bu mavzu kundalik hayotda ko‘p uchraydi.'], ['O‘quvchi va talabalarga tegishli', 'U o‘quvchi va talabalarga bevosita tegishli.'], ['Texnologiya tez o‘zgaryapti', 'Bu sohada texnologiyalar tez o‘zgarmoqda.'], ['Hali yechilmagan muammo bor', 'Amaliyotda bu bo‘yicha hali yechilmagan muammolar bor.'], ['Kelajak kasbi uchun kerak', 'Bu bilim kelajakdagi kasbiy faoliyat uchun zarur.']] },
    { k: 'qildim', savol: 'Nima qildingiz?', joy: 'Kim bilan, qancha vaqt? Masalan: 20 o‘quvchi, 2 hafta', v: [['Adabiyot o‘rgandim', 'Mavzu bo‘yicha adabiyotlar o‘rganildi.'], ['Kuzatdim', 'Kuzatuv o‘tkazildi.'], ['So‘rovnoma o‘tkazdim', 'So‘rovnoma o‘tkazildi.'], ['Tajriba qildim', 'Tajriba o‘tkazildi.'], ['Usullarni solishtirdim', 'Turli usullar o‘zaro solishtirildi.'], ['Dastur yoki loyiha yaratdim', 'Mavzu bo‘yicha loyiha yaratildi.']] },
    { k: 'xulosa', savol: 'Qanday xulosaga keldingiz?', joy: 'Nimani aniqladingiz? Raqam bo‘lsa yozing (ixtiyoriy)', v: [['Foydali, ko‘proq qo‘llash kerak', 'Mavzuni amalda kengroq qo‘llash maqsadga muvofiq.'], ['Yana tekshirish kerak', 'Natijalarni kengroq doirada yana tekshirish zarur.'], ['Muammolarni hal qilish kerak', 'Aniqlangan muammolarni bartaraf etish choralarini ko‘rish lozim.'], ['Qo‘llanma tayyorlash kerak', 'Mavzu bo‘yicha sodda qo‘llanma tayyorlash tavsiya etiladi.']] }
  ];
  /* bo‘sh bo‘limga faylda yoziladigan yo‘l-yo‘riq */
  var MASLAHAT = { esse_kirish: 'savol va o‘z fikringiz', dalil: 'dalil va bitta misol', qarshi: 'qarshi fikr va javobingiz', annot: 'ish haqida 2–3 gap', kirish: 'mavzu nega muhim, ishning maqsadi', tushuncha: 'asosiy tushunchani o‘z so‘zingiz bilan tushuntiring', organilgan: 'kim yozgan va asosiy fikri nima', qollanish: 'qayerda ishlatiladi, bitta aniq misol', muammo: 'qanday qiyinchilik bor va yechimingiz', usul: 'nima qildingiz, kim bilan, qancha vaqt', natija: 'nimani aniqladingiz', loyiha: 'nima yaratdingiz va qanday bosqichlarda', xulosa: '2–3 ta asosiy xulosa va tavsiya', erkin: 'o‘z so‘zingiz bilan yozing' };
  function tezBoshi(s) { if (!s.tez || typeof s.tez !== 'object') s.tez = {}; TEZ.forEach(function (q) { var x = s.tez[q.k]; if (!x || !Array.isArray(x.t)) s.tez[q.k] = { t: [], m: '' }; }); return s.tez; }
  function tezMatn(s, q) {
    var z = tezBoshi(s), x = z[q], d = TEZ.filter(function (y) { return y.k === q; })[0];
    return d.v.filter(function (v, i) { return x.t.indexOf(i) >= 0; }).map(function (v) { return v[1]; });
  }
  function ozMatn(s, q) { return tozala(String(tezBoshi(s)[q].m || '').replace(/\s+/g, ' ')); }
  /* javoblar bo‘limlarga taqsimlanadi; batafsil yozilgan bo‘limga tegilmaydi */
  function tezToldir(s) {
    var muhim = tezMatn(s, 'muhim'), qildim = tezMatn(s, 'qildim'), xul = tezMatn(s, 'xulosa');
    var oz1 = ozMatn(s, 'muhim'), oz2 = ozMatn(s, 'qildim'), oz3 = ozMatn(s, 'xulosa');
    if (oz1) muhim.push(oz1);
    if (oz2) qildim.push(/^\d/.test(oz2) ? 'Ish doirasi: ' + oz2 : oz2);
    var usulBor = s.reja.some(function (b) { return b.q === 'usul' || b.q === 'loyiha'; }), natijaBor = s.reja.some(function (b) { return b.q === 'natija'; });
    var maqsad = 'Ishning maqsadi — «' + s.mavzu + '» mavzusini o‘rganish.';
    var bol = {
      kirish: muhim.concat([maqsad], usulBor ? [] : qildim),
      annot: qildim.length || oz3 ? ['Ushbu ishda «' + s.mavzu + '» mavzusi o‘rganildi.'].concat(qildim, oz3 ? [oz3] : []) : [],
      usul: qildim, loyiha: qildim,
      natija: oz3 ? [oz3] : [],
      xulosa: xul.concat(oz3 && !natijaBor ? [oz3] : [])
    };
    s.reja.forEach(function (b) {
      if (!b.q) return;
      var bor = b.j.some(function (x) { return String(x || '').trim(); });
      if (bor && !(b.a && b.j[0] === b.a && !b.j.slice(1).join('').trim())) return;
      var t = (bol[b.q] || []).join(' ');
      b.j = t ? [t] : []; b.a = t;
    });
  }
  function toldirSoni(s) { return (hujjat(s).match(/\[TO‘LDIRING/g) || []).length; }

  /* ---------- Material topish: Vikipediya API (matni CC BY-SA 4.0) ---------- */
  var WIKI = [['uz', 'Vikipediya (o‘zbek)'], ['ru', 'Vikipediya (rus)'], ['en', 'Vikipediya (ingliz)']];
  var BEKOR_SOZ = /^(o[‘']?rgatish|usul|usullari|ta[’']?siri|mavzu|darsida|darslarida|sinfda|sinfida|o[‘']?quvchi|talaba|rivojlantirish|shakllantirish|foydalanish|yo[‘']?llari|o[‘']?rni|ahamiyati|orqali|bilan|uchun|va|dars|maktab)/i;
  function kalitSozlar(q) {
    return q.split(/[^A-Za-zА-Яа-яЁё0-9‘’ʻʼ'-]+/).map(function (w) { return w.replace(/(larning|larini|larni|larga|larda|lardan|larsiz|lari|lar|ning|ni|ga|da|dan)$/i, ''); })
      .filter(function (w) { return w.length >= 4 && !BEKOR_SOZ.test(w) && !/^\d/.test(w); }).sort(function (a, b) { return b.length - a.length; }).slice(0, 3);
  }
  function parcha(t) {
    t = String(t || '');
    for (var eski = ''; eski !== t;) { eski = t; t = t.replace(/\s*\([^()]*\)/g, ''); }
    t = t.replace(/[()]/g, '').replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
    if (t.length <= 420) return t;
    var k = t.slice(0, 420), i = Math.max(k.lastIndexOf('. '), k.lastIndexOf('! '), k.lastIndexOf('? '));
    return i > 120 ? k.slice(0, i + 1) : k.slice(0, k.lastIndexOf(' ')) + ' …';
  }
  function wikiSorov(til, q, soni) {
    var u = 'https://' + til + '.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=' + encodeURIComponent(q) + '&gsrlimit=' + soni + '&prop=extracts%7Cinfo&exintro=1&explaintext=1&exlimit=max&inprop=url';
    return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (j) {
      var P = j && j.query && j.query.pages || {};
      return Object.keys(P).map(function (k) { return P[k]; }).sort(function (a, b) { return (a.index || 0) - (b.index || 0); })
        .filter(function (x) { return x && typeof x.title === 'string' && /^https:\/\/(uz|ru|en)\.wikipedia\.org\//.test(x.fullurl || '') && parcha(x.extract).length > 60; })
        .map(function (x) { return { sarlavha: x.title, t: parcha(x.extract), url: x.fullurl, til: til }; });
    });
  }
  function materialQidir(q) {
    var xato = 0, urinish = 0;
    function bitta(til, soz, n) { urinish++; return wikiSorov(til, soz, n).catch(function () { xato++; return []; }); }
    /* avval so‘rov tilida: kirillcha bo‘lsa ruscha, aks holda o‘zbekcha; inglizchasi faqat hech narsa topilmasa */
    var rus = /[а-яё]/i.test(q) && !/[ўқғҳ]/i.test(q);
    return bitta(rus ? 'ru' : 'uz', q, 5).then(function (l) {
      if (l.length >= 2) return l;
      return Promise.all(kalitSozlar(q).map(function (w) { return bitta('uz', w, 2); })).then(function (b) { return l.concat.apply(l, b); });
    }).then(function (l) {
      return l.length ? l : bitta('en', q, 3);
    }).then(function (l) {
      var bor = {}, r = l.filter(function (x) { if (bor[x.url]) return false; bor[x.url] = 1; return true; }).slice(0, 6);
      if (!r.length && xato >= urinish) throw new Error('qidiruv');
      return r;
    });
  }
  function sanaYozuv() { var d = new Date(); function ik(n) { return (n < 10 ? '0' : '') + n; } return ik(d.getDate()) + '.' + ik(d.getMonth() + 1) + '.' + d.getFullYear(); }
  function manbaQator(x) { return 'Vikipediya (' + x.til + '). «' + x.sarlavha + '». — ' + x.url + ' (murojaat sanasi: ' + sanaYozuv() + '). Litsenziya: CC BY-SA 4.0.'; }
  function iqtiboslar(s) { return Array.isArray(s.iq) ? s.iq.filter(function (x) { return x && typeof x.t === 'string' && typeof x.manba === 'string'; }) : []; }
  /* iqtibos va uning tartib raqami; ro‘yxatdan o‘chirilgan bo‘lsa, manba oxiriga qaytadi */
  function manbaBilan(s) {
    var l = manbaRoyxat(s);
    var q = iqtiboslar(s).map(function (x) { var i = l.indexOf(x.manba); if (i < 0) { l.push(x.manba); i = l.length - 1; } return { t: x.t, n: i + 1 }; });
    return { manbalar: l, iqtibos: q };
  }
  function iqtibosJoyi(s) {
    var tartib = ['tushuncha', 'organilgan', 'kirish'];
    for (var k = 0; k < tartib.length; k++) for (var i = 0; i < s.reja.length; i++) if (s.reja[i].q === tartib[k]) return i;
    for (var j = 0; j < s.reja.length; j++) if (s.reja[j].q && s.reja[j].q !== 'kalit') return j;
    return -1;
  }
  function iqtibosMatni(x) { return '«' + x.t.replace(/«/g, '“').replace(/»/g, '”') + '» [' + x.n + '].'; }

  function iqtibosMoslash(s, olingan) {
    var b = s.reja[iqtibosJoyi(s)];
    if (!b || !tahrirlangan(b)) return;
    var mb = manbaBilan(s), l = String(b.matn).split('\n');
    function boshi(t) { return '«' + t.replace(/«/g, '“').replace(/»/g, '”') + '»'; }
    if (olingan) l = l.filter(function (q) { return q.indexOf(boshi(olingan.t)) !== 0; });
    mb.iqtibos.forEach(function (x) {
      var bor = false;
      l = l.map(function (q) { if (q.indexOf(boshi(x.t)) === 0) { bor = true; return iqtibosMatni(x) + q.slice(q.indexOf('].') + 2); } return q; });
      if (!bor) l.push(iqtibosMatni(x));
    });
    b.matn = l.join('\n');
  }

  function materialBolim(s) {
    var q = encodeURIComponent(s.mavzu), n = iqtiboslar(s).length;
    return '<details class="mq-sozlama yz-material"' + (n ? ' open' : '') + '><summary>🔎 ' + T('Material topish (ixtiyoriy)') + '</summary>' +
      '<p class="mq-izoh">' + T('Ochiq manbadan qisqa parcha topiladi. Ishga qo‘shsangiz, qo‘shtirnoqda va manbasi bilan tushadi.') + '</p>' +
      '<form class="mq-doi-qator" id="yzMatForma"><input type="search" id="yzMatQ" value="' + I().esc(s.mavzu) + '" aria-label="' + T('Nimani qidiramiz?') + '"><button type="submit" class="tugma">' + T('Qidirish') + '</button></form>' +
      '<p class="mq-izoh" id="yzMatSon" role="status">' + (n ? T('{0} ta parcha ishga qo‘shildi.', n) : '') + '</p><div id="yzMatNatija" aria-live="polite"></div>' +
      '<p class="yz-havolalar">' + T('Boshqa natijalarni ko‘rish (faqat o‘qish uchun)') + ': <a href="https://www.google.com/search?q=' + q + '" target="_blank" rel="noopener">Google</a> <a href="https://scholar.google.com/scholar?q=' + q + '" target="_blank" rel="noopener">Google Scholar</a> <a href="https://cyberleninka.ru/search?q=' + q + '" target="_blank" rel="noopener">CyberLeninka</a> <a href="https://ziyonet.uz/" target="_blank" rel="noopener">ziyonet.uz</a></p></details>';
  }
  function materialUla(s) {
    var f = document.getElementById('yzMatForma');
    if (!f) return;
    var joy = document.getElementById('yzMatNatija'), son = document.getElementById('yzMatSon'), raqam = 0;
    function bormi(x) { return iqtiboslar(s).filter(function (y) { return y.url === x.url; })[0]; }
    function chiz(l) {
      joy.innerHTML = '<ul class="yz-parchalar">' + l.map(function (x, i) {
        var bor = !!bormi(x);
        return '<li' + (bor ? ' class="faol"' : '') + '><b>' + I().esc(x.sarlavha) + '</b><p lang="' + x.til + '">' + I().esc(x.t) + '</p><small>' + T(WIKI.filter(function (w) { return w[0] === x.til; })[0][1]) + ' · CC BY-SA 4.0 · <a href="' + I().esc(x.url) + '" target="_blank" rel="noopener">' + T('manba') + '</a></small><button type="button" class="tugma' + (bor ? '' : ' ikkinchi') + '" data-mat="' + i + '">' + T(bor ? 'Qo‘shildi ✓ (olib tashlash)' : 'Ishga qo‘shish') + '</button></li>';
      }).join('') + '</ul><p class="mq-izoh">' + T('O‘qituvchilar ko‘pincha Vikipediyani asosiy manba deb olmaydi: maqola oxiridagi manbalarni ham ochib o‘qing.') + '</p>';
      Array.prototype.forEach.call(joy.querySelectorAll('[data-mat]'), function (b) {
        b.addEventListener('click', function () {
          var x = l[+b.getAttribute('data-mat')], bor = bormi(x);
          if (bor) {
            s.iq = iqtiboslar(s).filter(function (y) { return y !== bor; });
            s.manba = String(s.manba || '').split(/\n/).filter(function (q) { return q.trim() !== bor.manba; }).join('\n');
          } else {
            var m = manbaQator(x); s.iq = iqtiboslar(s).concat([{ t: x.t, url: x.url, manba: m }]);
            s.manba = (String(s.manba || '').replace(/\s+$/, '') ? String(s.manba).replace(/\s+$/, '') + '\n' : '') + m;
          }
          iqtibosMoslash(s, bor);
          yoz(s); son.textContent = iqtiboslar(s).length ? T('{0} ta parcha ishga qo‘shildi.', iqtiboslar(s).length) : ''; chiz(l);
        });
      });
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = document.getElementById('yzMatQ').value.trim(), n = ++raqam;
      if (!q) return;
      joy.innerHTML = '<p class="mq-xabar">' + T('Qidirilmoqda…') + '</p>';
      materialQidir(q).then(function (l) {
        if (n !== raqam || !joy.isConnected) return;
        if (!l.length) { joy.innerHTML = '<p class="mq-xabar">' + T('Hech narsa topilmadi. So‘zni o‘zgartiring (masalan, bitta asosiy so‘z yozing) yoki havolalardan qidiring.') + '</p>'; return; }
        chiz(l);
      }, function () { if (n === raqam && joy.isConnected) joy.innerHTML = '<p class="mq-xabar">' + T('Qidiruv ishlamadi. Internetni tekshirib, qayta urinib ko‘ring.') + '</p>'; });
    });
  }

  function manbaRoyxat(s) { return String(s.manba || '').split(/\n+/).map(function (x) { return x.trim().replace(/^(\[\d+\]|\d+\s*[.)])\s*/, ''); }).filter(Boolean); }
  function tahrirlangan(b) { return typeof b.matn === 'string' && b.matn !== b.matnA; }
  function qatorlar(t) { return String(t || '').split(/\n+/).map(function (x) { return x.replace(/[ \t]+/g, ' ').trim(); }).filter(Boolean); }
  /* bo‘limning faylga tushadigan xatboshilari: tahrirlangan bo‘lsa, aynan yozilgani */
  function bandlar(s, i, mb, joyi) {
    var b = s.reja[i];
    if (tahrirlangan(b)) return qatorlar(b.matn);
    return xatboshilar(b).concat(i === joyi ? mb.iqtibos.map(iqtibosMatni) : []);
  }
  function bosh(b) { if (tahrirlangan(b)) return !b.matn.trim(); return b.q === 'kalit' || !b.j.some(function (x) { return String(x || '').trim(); }); }

  /* Word uchun matn (keyin qolipga solinadi) */
  function hujjat(s) {
    var X = window.MAQOLA.api.xml;
    function r(t, o) { return '<w:r>' + (o && o.b ? '<w:rPr><w:b/><w:bCs/></w:rPr>' : '') + '<w:t xml:space="preserve">' + X(t) + '</w:t></w:r>'; }
    function p(t, o) { o = o || {}; return '<w:p><w:pPr>' + (o.st ? '<w:pStyle w:val="' + o.st + '"/>' : '') + (o.c ? '<w:ind w:firstLine="0"/><w:jc w:val="center"/>' : o.st ? '' : '<w:jc w:val="both"/>') + '</w:pPr>' + r(t, o) + '</w:p>'; }
    var h = '', mb = manbaBilan(s), joyi = iqtibosJoyi(s);
    if (s.tur === 'maqola' || yaxlit(s)) h += p(s.mavzu.toLocaleUpperCase('en-US'), { c: 1, b: 1 });
    s.reja.forEach(function (b, bi) {
      var l = bandlar(s, bi, mb, joyi);
      if (b.q === 'kalit') { h += '<w:p><w:pPr><w:jc w:val="both"/></w:pPr>' + r('Kalit so‘zlar: ', { b: 1 }) + r(l.length ? l.join(', ').replace(/[.,;]+$/, '') + '.' : '[TO‘LDIRING: 3–5 kalit so‘z]') + '</w:p>'; return; }
      if (!yaxlit(s)) h += p(b.s, { st: b.d === 2 ? 'Heading2' : 'Heading1' });
      if (!b.q) { h += l.map(function (x) { return p(x); }).join(''); return; }
      h += l.map(function (x) { return p(x); }).join('');
      /* faqat iqtibosdan iborat bo‘lim: o‘z so‘zi bilan izoh so‘raladi */
      var faqatIq = bi === joyi && !tahrirlangan(b) && !xatboshilar(b).length && mb.iqtibos.length;
      if (!l.length || faqatIq) h += p('[TO‘LDIRING: ' + (faqatIq ? 'iqtibosni o‘z so‘zingiz bilan izohlang' : MASLAHAT[b.q] || MASLAHAT.erkin) + ']');
    });
    var m = mb.manbalar;
    if (s.tur === 'esse' && !m.length) return h;
    h += p('FOYDALANILGAN ADABIYOTLAR', { st: 'Heading1' }) + (m.length ? m.map(function (x, i) { return p((i + 1) + '. ' + x); }).join('') : p('[TO‘LDIRING: o‘qigan manbalaringiz]'));
    return h;
  }
  function docxBayt(s) {
    var A = window.MAQOLA.api, q = A.zip(A.docxTuzi(hujjat(s), { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: false }, 'uz', window.ILMIY.ich.USLUB));
    var u = new Uint8Array(q.reduce(function (n, x) { return n + x.length; }, 0)), j = 0; q.forEach(function (x) { u.set(x, j); j += x.length; });
    return u;
  }

  /* ---------- Sahifalar ---------- */
  function yol(oxiri) { return I().yolak([[T('Bosh sahifa'), '#/'], [T('Ilmiy ish bo‘limi'), '#/ilmiy'], [T('Maqola ustaxonasi'), '#/maqola']].concat(oxiri ? [[T('Mavzudan ishgacha'), '#/yozamiz'], [oxiri]] : [[T('Mavzudan ishgacha')]])); }
  /* kirish tugmasi: maqola ustaxonasi ichida */
  function tugma() { return '<a class="yz-kirish" href="#/yozamiz"><strong>✨ ' + T('Mavzudan boshlash') + '</strong><small>' + T('Mavzu yozing, tayyor reja va savollar bilan ishingizni yig‘ing.') + '</small></a>'; }
  function qadam(n) { return '<ol class="yz-qadam">' + ['Mavzu', 'Reja', 'Javob', 'Tayyor'].map(function (x, i) { return '<li class="' + (i + 1 === n ? 'faol' : i + 1 < n ? 'otgan' : '') + '"' + (i + 1 === n ? ' aria-current="step"' : '') + '><b>' + (i + 1) + '</b>' + T(x) + '</li>'; }).join('') + '</ol>'; }
  function chiziq(n, jami) { return '<div class="yz-chiziq" role="progressbar" aria-valuemin="0" aria-valuemax="' + jami + '" aria-valuenow="' + n + '"><i style="width:' + Math.round(n / jami * 100) + '%"></i></div>'; }
  function qadamBosh(s, n, sarlavha, izoh) { return '<header class="mavzu-bosh"><p class="yz-mavzu">' + I().esc(T(TUR_NOM[s.tur])) + ' · «' + I().esc(s.mavzu) + '»</p><h1>' + sarlavha + '</h1>' + (izoh ? '<p>' + izoh + '</p>' : '') + '</header>'; }

  /* tayyor mavzular (data/mavzular.js): fan → mavzu → katakka tushadi */
  function fanNomi(f) { return f.nom[Math.max(0, TIL.tillar.indexOf(TIL.kod))] || f.nom[0]; }
  function mavzuTanlash() {
    var B = window.MAVZU_BAZA;
    if (!B) return '';
    return '<div class="yz-tayyor"><p><b>' + T('Yoki tayyor mavzulardan tanlang:') + '</b> <span>' + T('Fan ustiga bosing.') + '</span></p><div class="yz-fanlar">' +
      B.map(function (f) { return '<button type="button" data-fan="' + f.id + '" aria-expanded="false">' + I().esc(fanNomi(f)) + '</button>'; }).join('') + '</div><div id="yzMavzular" aria-live="polite"></div></div>';
  }
  function mavzuUla(forma) {
    var joy = document.getElementById('yzMavzular'), kirish = document.getElementById('yzMavzu');
    if (!joy) return;
    Array.prototype.forEach.call(forma.querySelectorAll('[data-fan]'), function (b) {
      b.addEventListener('click', function () {
        var ochiq = b.getAttribute('aria-expanded') === 'true';
        Array.prototype.forEach.call(forma.querySelectorAll('[data-fan]'), function (x) { x.setAttribute('aria-expanded', 'false'); });
        if (ochiq) { joy.innerHTML = ''; return; }
        b.setAttribute('aria-expanded', 'true');
        var f = window.MAVZU_BAZA.filter(function (x) { return x.id === b.getAttribute('data-fan'); })[0];
        joy.innerHTML = '<p class="mq-izoh">' + T('Mavzuni o‘z sharoitingizga moslang va o‘qituvchingiz bilan kelishing.') + '</p><ul class="yz-mavzular">' + f.l.map(function (m) { return '<li><button type="button">' + I().esc(m) + '</button></li>'; }).join('') + '</ul>';
        Array.prototype.forEach.call(joy.querySelectorAll('button'), function (m) {
          m.addEventListener('click', function () {
            kirish.value = m.textContent;
            Array.prototype.forEach.call(joy.querySelectorAll('button'), function (x) { x.classList.toggle('faol', x === m); });
            document.getElementById('yzTasdiq').innerHTML = '';
            var t = forma.querySelector('button[type=submit]'); if (t.scrollIntoView) t.scrollIntoView({ block: 'center', behavior: 'smooth' });
          });
        });
      });
    });
  }

  function boshSahifa(tanlanganTur) {
    var X = I(), s = oqi(), tur = tanlanganTur || (s ? s.tur : 'mustaqil');
    X.sahifa(yol() + '<header class="mavzu-bosh"><h1>' + T('Mavzudan ishgacha') + '</h1><p>' + T('Mavzu yozing, rejani oling, savollarga javob bering: ish tayyor bo‘ladi.') + '</p></header>' +
      (s ? '<p><a class="tugma katta yz-keng" href="#/yozamiz/tez">▶ ' + X.esc(T('Davom etish: «{0}»', s.mavzu)) + '</a></p>' : '') +
      qadam(1) + '<form id="yzForma" class="il-forma"><label class="mq-kichik yz-katta"><span>' + T('Mavzuingiz') + '</span><input type="text" id="yzMavzu" autocomplete="off" maxlength="150" placeholder="' + X.esc(T('Masalan: Informatika darslarida o‘yinli topshiriqlar')) + '"></label>' + mavzuTanlash() +
      '<div class="fl-turlar" role="radiogroup" aria-label="' + T('Ish turi') + '">' + Object.keys(TUR_NOM).map(function (k) { return '<label class="fl-tur"><input type="radio" name="yzTur" value="' + k + '"' + (k === tur ? ' checked' : '') + '><span>' + T(TUR_NOM[k]) + '</span></label>'; }).join('') + '</div>' +
      '<button type="submit" class="tugma katta yz-keng">' + T('Davom etish') + ' →</button><div id="yzTasdiq" role="status"></div></form>' +
      '<p class="mq-izoh">' + T('Sayt sizning o‘rningizga yozmaydi: ish sizning javoblaringizdan yig‘iladi. Ish o‘zbek tilida chiqadi.') + '</p>' +
      (arxiv().length ? '<section class="yz-ishlar"><h2 class="bolim-yorliq">' + T('Ishlarim') + '</h2><ul class="yz-mavzular">' + arxiv().map(function (x, i) { return '<li><button type="button" data-ish="' + i + '">' + X.esc(x.mavzu) + '<small>' + T(TUR_NOM[x.tur]) + '</small></button></li>'; }).join('') + '</ul></section>' : ''), T('Mavzudan ishgacha'));
    Array.prototype.forEach.call(document.querySelectorAll('[data-ish]'), function (b) {
      b.addEventListener('click', function () {
        var l = arxiv(), x = l.splice(+b.getAttribute('data-ish'), 1)[0]; if (!x) return;
        arxYoz(l); arxivga(oqi()); yoz(x); location.hash = '#/yozamiz/tez';
      });
    });
    var f = document.getElementById('yzForma');
    mavzuUla(f);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var mavzu = document.getElementById('yzMavzu').value.replace(/\s+/g, ' ').trim().replace(/[.«»"]+$/g, '').replace(/^[«"]+/, ''), joy = document.getElementById('yzTasdiq');
      if (!mavzu) { joy.innerHTML = '<p class="mq-xabar">' + T('Avval mavzuni yozing.') + '</p>'; return; }
      var tv = f.querySelector('input[name=yzTur]:checked').value;
      arxivga(oqi());
      var y = yangi(mavzu, tv); y.m.ism = I().S && I().S.ism || ''; y.m.yil = String(new Date().getFullYear()); yoz(y); location.hash = '#/yozamiz/reja';
    });
  }

  function rejaSahifa(s) {
    var X = I();
    X.sahifa(yol(T('Reja')) + qadam(2) + qadamBosh(s, 0, T('Reja'), T('Reja tayyor. Nomlarini o‘zgartiring, keragini qo‘shing yoki o‘chiring.')) +
      '<ol class="yz-reja">' + s.reja.map(function (b, i) {
        var qat = b.q === 'kalit' || b.q === 'annot' || b.q === 'kirish' || b.q === 'xulosa' || !b.q;
        return '<li class="' + (b.d === 2 ? 'ich' : '') + '"><input type="text" data-i="' + i + '" value="' + X.esc(b.s) + '" aria-label="' + T('Bo‘lim nomi') + '">' + (qat ? '' : '<button type="button" data-ochir="' + i + '" aria-label="' + T('O‘chirish') + '">✕</button>') + '</li>';
      }).join('') + (s.tur === 'taqdimot' || s.tur === 'esse' ? '' : '<li class="yz-adab"><span>FOYDALANILGAN ADABIYOTLAR</span></li>') + '</ol>' +
      '<p><button type="button" class="tugma ikkinchi" id="yzQosh">+ ' + T('Bo‘lim qo‘shish') + '</button></p>' +
      '<nav class="mq-tugmalar"><a class="tugma ikkinchi" href="#/yozamiz">← ' + T('Orqaga') + '</a><a class="tugma mq-keyingi" href="#/yozamiz/' + (s.tur === 'esse' ? 'b/1' : 'tez') + '">' + T('Reja yaxshi, davom etish') + ' →</a></nav>', T('Reja'));
    Array.prototype.forEach.call(document.querySelectorAll('.yz-reja input'), function (el) {
      el.addEventListener('input', function () { s.reja[+el.getAttribute('data-i')].s = el.value; yoz(s); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-ochir]'), function (b) {
      b.addEventListener('click', function () { s.reja.splice(+b.getAttribute('data-ochir'), 1); yoz(s); rejaSahifa(s); });
    });
    document.getElementById('yzQosh').addEventListener('click', function () {
      var i = s.reja.length - 1; while (i > 0 && s.reja[i].q !== 'xulosa') i--;
      s.reja.splice(i > 0 ? i : s.reja.length, 0, { s: '', q: 'erkin', d: s.tur === 'kurs' ? 2 : 1, j: [] }); yoz(s); rejaSahifa(s);
      var y = document.querySelector('.yz-reja input[data-i="' + (i > 0 ? i : s.reja.length - 1) + '"]'); if (y) y.focus();
    });
  }

  function bolimSahifa(s, n) {
    var X = I(), l = savolli(s);
    n = Math.max(1, Math.min(l.length, n || 1));
    var b = s.reja[l[n - 1]], savollar = SAVOL[b.q];
    var ich = b.d === 2 ? (function () { for (var i = l[n - 1]; i >= 0; i--) if (s.reja[i].d === 1 && !s.reja[i].q) return s.reja[i].s; return ''; })() : '';
    X.sahifa(yol(T('Bo‘lim {0} / {1}', n, l.length)) + chiziq(n, l.length) +
      qadamBosh(s, n, X.esc(b.s || T('Bo‘lim nomi')), (ich ? X.esc(ich) + '<br>' : '') + T('Gap boshini bosing yoki o‘zingizcha yozing. Bir nechta gap yozsangiz yaxshi.')) +
      (tahrirlangan(b) ? '<div class="fl-turxabar"><p>' + T('Bu bo‘lim matnini o‘zingiz tahrirlagansiz. O‘zgartirish uchun tahrirlash sahifasini oching.') + '</p><a href="#/yozamiz/matn">' + T('Matnni tahrirlash') + ' →</a></div>' : '') +
      savollar.map(function (q, i) {
        return '<div class="mq-maydon yz-savol"><label for="yzJ' + i + '">' + T(q[0]) + '</label>' +
          (q[1].length ? '<div class="mq-chiplar">' + q[1].map(function (g) { return '<button type="button" class="mq-chip" data-boshi="' + X.esc(g) + '" data-j="' + i + '">' + X.esc(g) + '</button>'; }).join('') + '</div>' : '') +
          '<textarea id="yzJ' + i + '" data-j="' + i + '" rows="3" placeholder="' + X.esc(T('Shu yerga o‘zingiz yozing…')) + '">' + X.esc(b.j[i] || '') + '</textarea></div>';
      }).join('') +
      '<p class="mq-xabar" id="yzXabar" role="status"></p>' +
      '<section class="yz-yigildi"><h2>' + T('Yig‘ilgan matn') + ' <small id="yzSon"></small></h2><div id="yzMatn" lang="uz"></div><p class="yz-chala" id="yzChala" role="status"></p></section>' +
      '<nav class="mq-tugmalar"><a class="tugma ikkinchi" href="' + (n > 1 ? '#/yozamiz/b/' + (n - 1) : '#/yozamiz/reja') + '">← ' + T('Orqaga') + '</a><a class="tugma mq-keyingi" href="' + (n < l.length ? '#/yozamiz/b/' + (n + 1) : '#/yozamiz/manba') + '">' + T(n < l.length ? 'Keyingi bo‘lim' : 'Manbalarga o‘tish') + ' →</a></nav>', b.s);
    function chiz() {
      var p = xatboshilar(b);
      document.getElementById('yzMatn').innerHTML = p.length ? p.map(function (x) { return '<p>' + belgila(x) + '</p>'; }).join('') : '<p class="mq-izoh">' + T('Hali javob yo‘q.') + '</p>';
      document.getElementById('yzChala').textContent = p.join(' ').indexOf(TOLDIR) >= 0 ? T('Chala gap bor: [TO‘LDIRING] o‘rniga davomini yozing.') : '';
      document.getElementById('yzSon').textContent = T('{0} so‘z', sozSon(b));
    }
    function saqla(el) { b.j[+el.getAttribute('data-j')] = el.value; document.getElementById('yzXabar').textContent = yoz(s) ? '' : T('Saqlanmadi: brauzer xotirasi yopiq yoki to‘la.'); chiz(); }
    Array.prototype.forEach.call(document.querySelectorAll('.yz-savol textarea'), function (el) { el.addEventListener('input', function () { saqla(el); }); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-boshi]'), function (c) {
      c.addEventListener('mousedown', function (e) { e.preventDefault(); });
      c.addEventListener('click', function () {
        var el = document.getElementById('yzJ' + c.getAttribute('data-j')), g = c.getAttribute('data-boshi');
        var oldin = el.value.replace(/\s+$/, '');
        /* davomi yozilmagan oldingi gap boshi yangisiga almashadi */
        var qol = oldin.replace(/([.!?]+)\s+/g, '$1\n').split('\n').pop();
        if (qol && (BOSHLAMA[ozagi(qol)] || ozagi(qol) === ozagi(g))) oldin = oldin.slice(0, oldin.length - qol.length).replace(/\s+$/, '');
        el.value = (oldin ? oldin + (/[.!?…]$/.test(oldin) ? ' ' : '. ') : '') + g + ' ';
        saqla(el); el.focus(); var k = el.value.indexOf('…'); if (k >= 0) el.setSelectionRange(k, k + 1); else el.setSelectionRange(el.value.length, el.value.length);
      });
    });
    chiz();
  }

  function manbaSahifa(s) {
    var X = I(), q = encodeURIComponent(s.mavzu);
    X.sahifa(yol(T('Manbalar')) + qadamBosh(s, 0, T('Manbalar'), T('Faqat o‘zingiz ochib o‘qigan manbani qo‘shing.')) +
      '<form class="mq-doi-qator" id="yzForma"><input type="search" id="yzQ" value="' + X.esc(s.mavzu) + '" aria-label="' + T('Qidirish') + '"><button type="submit" class="tugma">' + T('Qidirish') + '</button></form><div id="yzNatija" aria-live="polite"></div>' +
      '<p class="yz-havolalar">' + T('Boshqa joylardan qidirish') + ': <a href="https://scholar.google.com/scholar?q=' + q + '" target="_blank" rel="noopener">Google Scholar</a> <a href="https://cyberleninka.ru/search?q=' + q + '" target="_blank" rel="noopener">CyberLeninka</a> <a href="https://lex.uz/" target="_blank" rel="noopener">lex.uz</a> <a href="https://ziyonet.uz/" target="_blank" rel="noopener">ziyonet.uz</a></p>' +
      '<div class="mq-maydon"><label for="yzManba">' + T('Manbalar ro‘yxati (har qatorda bitta)') + '</label><textarea id="yzManba" rows="6" placeholder="' + X.esc(T('Masalan: Karimov A. Informatika o‘qitish metodikasi. — Toshkent: Fan, 2023.')) + '">' + X.esc(s.manba) + '</textarea></div>' +
      '<nav class="mq-tugmalar"><a class="tugma ikkinchi" href="#/yozamiz/b/' + savolli(s).length + '">← ' + T('Orqaga') + '</a><a class="tugma mq-keyingi" href="#/yozamiz/tayyor">' + T('Qolipga solishga o‘tish') + ' →</a></nav>', T('Manbalar'));
    var ta = document.getElementById('yzManba');
    ta.addEventListener('input', function () { s.manba = ta.value; yoz(s); });
    document.getElementById('yzForma').addEventListener('submit', function (e) {
      e.preventDefault();
      var soz = document.getElementById('yzQ').value.trim(), r = document.getElementById('yzNatija'), A = window.MAQOLA.ich;
      if (!soz) return;
      r.innerHTML = '<p class="mq-xabar">' + T('Qidirilmoqda…') + '</p>';
      A.doiQidir(soz).then(function (l) {
        if (!l.length) { r.innerHTML = '<p class="mq-xabar">' + T('Hech narsa topilmadi. Quyidagi saytlardan qidiring.') + '</p>'; return; }
        var m = l.map(function (y) { return A.manbaUslub(y.tur, y.v, 'uz', 'gost'); });
        r.innerHTML = '<ul class="mq-doi-royxat">' + m.map(function (x, i) { return '<li><span>' + X.esc(x) + '</span> <button type="button" class="tugma ikkinchi" data-qosh="' + i + '">' + T('Qo‘shish') + '</button></li>'; }).join('') + '</ul>';
        Array.prototype.forEach.call(r.querySelectorAll('[data-qosh]'), function (b) {
          b.addEventListener('click', function () {
            var v = ta.value.replace(/\s+$/, ''); ta.value = (v ? v + '\n' : '') + m[+b.getAttribute('data-qosh')];
            s.manba = ta.value; yoz(s); b.textContent = T('Qo‘shildi ✓'); b.disabled = true;
          });
        });
      }, function () { r.innerHTML = '<p class="mq-xabar">' + T('Qidiruv ishlamadi. Internetni tekshirib, qayta urinib ko‘ring.') + '</p>'; });
    });
  }

  function tayyorSahifa(s) {
    var X = I(), l = savolli(s), chala = chalalar(s), tasdiq = false, boshlar = l.filter(function (i) { return s.reja[i].q !== 'kalit' && bosh(s.reja[i]); }), hech = l.every(function (i) { return !xatboshilar(s.reja[i]).length; });
    X.sahifa(yol(T('Tayyorlash')) + qadamBosh(s, 0, T('Tayyorlash'), '') +
      (chala.length ? '<div class="fl-turxabar yz-chalalar" id="yzChalalar"><p><b>' + T('⚠ {0} ta gap chala qolgan', chala.length) + '</b></p><ul>' + chala.slice(0, 12).map(function (c) { return '<li><a href="#/yozamiz/b/' + c.n + '"><small>' + X.esc(c.bolim) + '</small> ' + belgila(c.gap) + '</a></li>'; }).join('') + '</ul><p>' + T('Ustiga bosib davomini yozing. Yozmasangiz, faylda [TO‘LDIRING] deb qoladi.') + '</p></div>' : '') +
      (boshlar.length ? '<div class="fl-turxabar"><p>' + (hech ? T('Hali hech bir savolga javob yozmadingiz.') : T('{0} ta bo‘lim bo‘sh: faylda o‘rni qoladi.', boshlar.length)) + '</p><p class="yz-bosh">' + boshlar.map(function (i) { return '<a href="#/yozamiz/b/' + (l.indexOf(i) + 1) + '">' + X.esc(s.reja[i].s) + ' →</a>'; }).join('') + '</p></div>' : '') +
      (HAJM[s.tur] ? '<p class="mq-izoh">' + T('So‘zlar soni: {0}.', s.reja.reduce(function (n, b, i) { return n + (b.q ? sozSon(b) : 0); }, 0)) + ' ' + T(HAJM[s.tur]) + '</p>' : '') +
      '<details class="mq-sozlama" open><summary>📝 ' + T('Titul varag‘i uchun') + '</summary><div class="il-forma">' + TITUL.map(function (f) { return '<label class="mq-kichik"><span>' + T(f[1]) + '</span><input type="text" data-fm="' + f[0] + '" value="' + X.esc(s.m[f[0]] || '') + '" autocomplete="off"></label>'; }).join('') + '</div></details>' +
      '<div class="fl-qoshimcha"><label class="mq-belgila"><input type="checkbox" id="yzXato" checked> ✓ ' + T('Aniq xatolarni ham tuzatish') + '</label><label class="mq-belgila"><input type="checkbox" id="yzAlifbo"> Ş ' + T('Yangi alifboga o‘girish (Ö, Ğ, Ş, Ç)') + '</label></div>' + dizaynTanlash(s) +
      '<button type="button" class="tugma katta yz-keng" id="yzTayyor">✨ ' + T('Tayyorlash') + '</button><div id="yzNatija" aria-live="polite"></div>' +
      (window.ORIGINALLIK ? ORIGINALLIK.tugma() : '') +
      '<nav class="mq-tugmalar"><a class="tugma ikkinchi" href="#/yozamiz/manba">← ' + T('Orqaga') + '</a></nav>', T('Tayyorlash'));
    Array.prototype.forEach.call(document.querySelectorAll('[data-fm]'), function (i) { i.addEventListener('input', function () { s.m[i.getAttribute('data-fm')] = i.value; yoz(s); }); });
    dizaynUla(s);
    var band = false;
    document.getElementById('yzTayyor').addEventListener('click', function () {
      if (band) return;
      var joy = document.getElementById('yzNatija');
      if (chala.length && !tasdiq) {
        tasdiq = true; this.textContent = T('Baribir tayyorlash');
        joy.innerHTML = '<p class="mq-xabar">' + T('Faylda chala joylar qoladi. Shunday tayyorlash uchun yana bir marta bosing.') + '</p>';
        var q = document.getElementById('yzChalalar'); if (q.scrollIntoView) q.scrollIntoView({ block: 'start', behavior: 'smooth' });
        return;
      }
      band = true;
      tayyorla(s, joy, document.getElementById('yzXato').checked, document.getElementById('yzAlifbo').checked, function () { band = false; });
    });
  }

  function dizaynlar() { return window.ILMIY.ich.DIZAYN; }
  function dizaynTanlash(s) {
    var D = dizaynlar(), tanlov = D[s.m.dizayn] ? s.m.dizayn : 'kok';
    return '<fieldset class="yz-tez"><legend>🎨 ' + T('Taqdimot dizayni') + '</legend><div class="yz-dizayn">' + Object.keys(D).map(function (k) {
      var d = D[k];
      return '<button type="button" data-dz="' + k + '" aria-pressed="' + (k === tanlov) + '"><i style="background:#' + d.boshFon + '"><b style="background:#' + d.chiziq + '"></b><u style="background:#' + (d.fon || 'FFFFFF') + '"></u></i>' + T(d.nom) + '</button>';
    }).join('') + '</div></fieldset>';
  }
  function dizaynUla(s) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-dz]'), function (b) {
      b.addEventListener('click', function () {
        s.m.dizayn = b.getAttribute('data-dz'); yoz(s);
        Array.prototype.forEach.call(document.querySelectorAll('[data-dz]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var k = document.querySelector('.yz-slaydlar'); if (k) slaydRang(k, s.m.dizayn);
      });
    });
  }
  function slaydRang(el, k) {
    var d = dizaynlar()[k] || dizaynlar().kok;
    el.setAttribute('style', '--dz-fon:#' + (d.fon || 'FFFFFF') + ';--dz-bosh:#' + d.boshFon + ';--dz-boshsarl:#' + d.boshSarl + ';--dz-boshmatn:#' + d.boshMatn + ';--dz-chiziq:#' + d.chiziq + ';--dz-sarl:#' + d.sarl + ';--dz-matn:#' + d.matn);
  }
  /* reja → slaydlar: har bo‘limdagi gaplar band bo‘ladi */
  function taqSlaydlar(s, tuzat, alifbo) {
    var M = window.IMLO;
    function tz(x) { return tuzat && M ? M.hammasi(x, {}).matn : x; }
    function al(x) { return alifbo && M ? M.alifboMatn(x) : x; }
    var m = s.m, r = [{ bosh: true, sarlavha: al(s.mavzu), bandlar: [m.ism, [m.guruh, m.otm].filter(Boolean).join(', '), m.rahbar ? 'Ilmiy rahbar: ' + m.rahbar : ''].filter(Boolean).map(al) }];
    var mb = manbaBilan(s), joyi = iqtibosJoyi(s);
    s.reja.forEach(function (b, bi) {
      var l = [], qol = tahrirlangan(b);
      (qol ? qatorlar(b.matn) : xatboshilar(b)).forEach(function (x) { x.replace(/([.!?]+)\s+/g, '$1\n').split('\n').forEach(function (g) { l.push(tz(g)); }); });
      var iq = bi === joyi && !qol ? mb.iqtibos : [];
      if (!l.length && !iq.length) l = ['[TO‘LDIRING: ' + (MASLAHAT[b.q] || MASLAHAT.erkin) + ']'];
      var qism = [], uz = 0, n = 0;
      function qo() { r.push({ sarlavha: al((b.s || s.mavzu) + (n++ ? ' (davomi)' : '')), bandlar: qism.map(al) }); qism = []; uz = 0; }
      l.forEach(function (g) { if (qism.length && (qism.length >= 5 || uz + g.length > 420)) qo(); qism.push(g); uz += g.length; });
      if (qism.length) qo();
      /* iqtibos alohida slaydda va o‘zgartirilmaydi */
      iq.forEach(function (x) { r.push({ sarlavha: al(b.s || s.mavzu), bandlar: [iqtibosMatni(x)] }); });
    });
    if (mb.manbalar.length) r.push({ sarlavha: al('Foydalanilgan manbalar'), bandlar: mb.manbalar.slice(0, 6) });
    r.push({ bosh: true, sarlavha: al('E’tiboringiz uchun rahmat!'), bandlar: m.ism ? [al(m.ism)] : [] });
    return r;
  }
  function taqdimotNatija(s, joy, l) {
    var X = I(), A = window.MAQOLA.api, ochiq = window.MAQOLA.obuna(), yb = A.faylUlashTurlari();
    var nom = (s.mavzu.replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 60) || 'Taqdimot') + '.pptx';
    function bayt() { return A.zip(window.ILMIY.ich.pptxQism({ til: 'uz', mavzu: s.mavzu, muallif: s.m.ism || '', dizayn: s.m.dizayn }, l)); }
    var n = l.filter(function (x) { return x.bandlar.join(' ').search(/\[T[OÖ]‘?LDIRING/) >= 0; }).length;
    joy.innerHTML = (n ? '<div class="fl-turxabar yz-chalalar"><p><b>⚠ ' + T('Faylda {0} ta slaydda [TO‘LDIRING] qoldi.', n) + '</b> ' + T('Ularni PowerPoint’da yozing yoki shu yerda batafsil to‘ldiring.') + '</p></div>' : '') +
      '<div class="fl-natija"><p class="fl-tayyor">✓ ' + T('Tayyor! {0} ta slayd.', l.length) + '</p><div class="fl-tugmalar">' +
      (ochiq ? '<button type="button" class="tugma katta fl-taq" id="yzPptx">📊 ' + T('PowerPoint yuklab olish') + '</button>' : '<a class="tugma katta fl-qulf fl-taq" href="#yzObuna" data-obuna>🔒 ' + T('PowerPoint yuklab olish') + '</a>') + '</div>' +
      (ochiq && yb.pptx ? '<div class="fl-yubor">' + A.yuborTugma('yzYPptx', 'Taqdimotni Telegramga yuborish') + '</div>' : ochiq ? '<p class="mq-izoh">' + T(A.ANDROID_IZOH) + '</p>' : '') +
      '<p class="mq-xabar" id="mqXabar" role="status"></p><div class="yz-slaydlar">' +
      l.map(function (x, i) { return '<article class="yz-slayd' + (x.bosh ? ' bosh' : '') + '"><small>' + (i + 1) + '</small><h3>' + X.esc(x.sarlavha) + '</h3>' + (x.bosh ? x.bandlar.map(function (b) { return '<p>' + X.esc(b) + '</p>'; }).join('') : '<ul>' + x.bandlar.map(function (b) { return '<li>' + X.esc(b) + '</li>'; }).join('') + '</ul>') + '</article>'; }).join('') + '</div>' +
      (ochiq ? '' : '<div id="yzObuna"><p class="mq-izoh">' + T('Ko‘rish bepul, yuklab olish obunada.') + '</p>' + (window.QULF ? QULF.blok() : '') + '</div>') + '</div>';
    slaydRang(joy.querySelector('.yz-slaydlar'), s.m.dizayn);
    Array.prototype.forEach.call(joy.querySelectorAll('[data-obuna]'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var o = document.getElementById('yzObuna'); if (o.scrollIntoView) o.scrollIntoView({ block: 'start', behavior: 'smooth' }); }); });
    if (!ochiq) return;
    var xabar = document.getElementById('mqXabar');
    document.getElementById('yzPptx').addEventListener('click', function () { A.faylYukla(new Blob(bayt(), { type: A.PPTX }), nom); xabar.textContent = T('Fayl tayyor: {0}', nom); });
    var y = document.getElementById('yzYPptx');
    if (y) A.yuborUla(y, function () { return new File(bayt(), nom, { type: A.PPTX }); }, xabar);
  }
  function taqdimotTayyorla(s, joy, tuzat, alifbo, tugadi) {
    joy.innerHTML = '<p class="mq-xabar">' + T('Tayyorlanmoqda…') + '</p>';
    function xato(e) { tugadi(); if (window.console) console.error(e); joy.innerHTML = '<p class="mq-xabar">' + T('Tayyorlab bo‘lmadi. Internetni tekshirib, qayta bosing.') + '</p>'; }
    var kut = (tuzat || alifbo) && window.IMLO ? window.IMLO.yukla() : Promise.resolve();
    kut.then(function () {
      tugadi(); if (!joy.isConnected) return;
      try { taqdimotNatija(s, joy, taqSlaydlar(s, tuzat, alifbo)); } catch (e) { return xato(e); }
      if (location.hash !== '#/yozamiz/matn') joy.insertAdjacentHTML('afterbegin', tahrirTugma());
      if (joy.scrollIntoView) joy.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }, xato);
  }

  function tayyorla(s, joy, tuzat, alifbo, tugadi) {
    if (s.tur === 'taqdimot') return taqdimotTayyorla(s, joy, tuzat, alifbo, tugadi);
    var F = window.FORMATLASH, t = F.TURLAR[s.tur];
    var o = { tur: s.tur, majbur: true, m: Object.assign({}, s.m, { mavzu: s.mavzu }), titul: true, titulAlmashtir: false, soz: Object.assign({}, t.soz), tuzat: tuzat, alifbo: alifbo, yozilgan: true };
    joy.innerHTML = '<p class="mq-xabar">' + T('Tayyorlanmoqda…') + '</p>';
    function xato(e) { tugadi(); if (window.console) console.error(e); joy.innerHTML = '<p class="mq-xabar">' + T('Tayyorlab bo‘lmadi. Internetni tekshirib, qayta bosing.') + '</p>'; }
    var u; try { u = docxBayt(s); } catch (e) { return xato(e); }
    F.formatla(u.buffer, o).then(function (r) {
      tugadi(); if (!joy.isConnected) return;
      F.ich.natija(joy, r, s.mavzu.slice(0, 60) + '.docx', o);
      var n = toldirSoni(s);
      if (location.hash !== '#/yozamiz/matn') joy.insertAdjacentHTML('afterbegin', tahrirTugma());
      if (n) joy.insertAdjacentHTML('afterbegin', '<div class="fl-turxabar yz-chalalar"><p><b>⚠ ' + T('Faylda {0} ta joy [TO‘LDIRING] deb qoldi.', n) + '</b> ' + T('Ularni Word’da yozing yoki shu yerda batafsil to‘ldiring.') + '</p></div>');
      if (joy.scrollIntoView) joy.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }, xato);
  }

  function titulMaydon(s) { return '<div class="il-forma">' + TITUL.map(function (f) { return '<label class="mq-kichik"><span>' + T(f[1]) + '</span><input type="text" data-fm="' + f[0] + '" value="' + I().esc(s.m[f[0]] || '') + '" autocomplete="off"></label>'; }).join('') + '</div>'; }

  var kutayotgan = null;
  function darrovSaqla() { if (kutayotgan) { var f = kutayotgan; kutayotgan = null; f(); } }
  window.addEventListener('pagehide', darrovSaqla);
  window.addEventListener('hashchange', darrovSaqla);
  if (document.addEventListener) document.addEventListener('visibilitychange', darrovSaqla);

  function matnSahifa(s) {
    var X = I(), mb = manbaBilan(s), joyi = iqtibosJoyi(s);
    s.reja.forEach(function (b, i) {
      var t = xatboshilar(b).concat(i === joyi ? mb.iqtibos.map(iqtibosMatni) : []).join('\n');
      if (!tahrirlangan(b)) { b.matn = t; b.matnA = t; }
    });
    yoz(s);
    function qism(b, i) {
      return '<section class="yz-tah"><input type="text" data-s="' + i + '" value="' + X.esc(b.s) + '" aria-label="' + T('Bo‘lim nomi') + '">' +
        (b.q ? '<textarea data-m="' + i + '" lang="uz" rows="4" placeholder="' + X.esc(b.q === 'kalit' ? '3–5 kalit so‘z, vergul bilan' : MASLAHAT[b.q] || MASLAHAT.erkin) + '" aria-label="' + X.esc(b.s) + '">' + X.esc(b.matn) + '</textarea>' +
          '<button type="button" class="tugma ikkinchi" data-qoshish="' + i + '">+ ' + T('Matn qo‘shish') + '</button>' : '') + '</section>';
    }
    X.sahifa(yol(T('Matnni tahrirlash')) + qadamBosh(s, 0, T('Matnni tahrirlash'), T('Har bo‘limga istagancha yozing. Yozganingiz o‘zi saqlanadi, yangi xatboshi uchun Enter bosing.')) +
      s.reja.map(qism).join('') +
      '<p><button type="button" class="tugma ikkinchi" id="yzYangiBolim">+ ' + T('Yangi bo‘lim') + '</button></p>' +
      '<section class="yz-tah"><h2>' + T('Foydalanilgan adabiyotlar (har qatorda bitta)') + '</h2><textarea id="yzManbaT" rows="4">' + X.esc(s.manba) + '</textarea></section>' +
      '<p class="yz-saqlandi" id="yzSaq" role="status"></p>' +
      '<div class="fl-qoshimcha"><label class="mq-belgila"><input type="checkbox" id="yzXato" checked> ✓ ' + T('Aniq xatolarni ham tuzatish') + '</label><label class="mq-belgila"><input type="checkbox" id="yzAlifbo"> Ş ' + T('Yangi alifboga o‘girish (Ö, Ğ, Ş, Ç)') + '</label></div>' + dizaynTanlash(s) +
      '<button type="button" class="tugma katta yz-keng" id="yzTayyor">✨ ' + T('Tayyorlash') + '</button><div id="yzNatija" aria-live="polite"></div>' +
      '<nav class="mq-tugmalar"><a class="tugma ikkinchi" href="#/yozamiz/tez">← ' + T('Orqaga') + '</a></nav>', T('Matnni tahrirlash'));
    dizaynUla(s);
    function boy(el) { el.style.height = 'auto'; if (el.scrollHeight) el.style.height = el.scrollHeight + 4 + 'px'; }
    function hisob(ok) {
      var n = s.reja.reduce(function (a, b) { return a + String(b.matn || '').split(/\s+/).filter(Boolean).length; }, 0);
      document.getElementById('yzSaq').textContent = ok === false ? T('Saqlanmadi: brauzer xotirasi yopiq yoki to‘la.') : T('Saqlandi ✓ · {0} so‘z · taxminan {1} bet', n, Math.max(1, Math.ceil(n / 250)));
    }
    var vaqt = null;
    function saqla() { kutayotgan = function () { clearTimeout(vaqt); var j = document.getElementById('yzSaq'); var ok = yoz(s); if (j) hisob(ok); }; clearTimeout(vaqt); vaqt = setTimeout(darrovSaqla, 500); }
    function ulaMaydon(el) {
      var i = +el.getAttribute('data-m');
      boy(el);
      el.addEventListener('input', function () { s.reja[i].matn = el.value; boy(el); saqla(); });
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-m]'), ulaMaydon);
    Array.prototype.forEach.call(document.querySelectorAll('[data-s]'), function (el) { el.addEventListener('input', function () { s.reja[+el.getAttribute('data-s')].s = el.value; saqla(); }); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-qoshish]'), function (b) {
      b.addEventListener('click', function () {
        var el = document.querySelector('[data-m="' + b.getAttribute('data-qoshish') + '"]');
        var v = el.value.replace(/\s+$/, ''); el.value = v ? v + '\n' : '';
        s.reja[+el.getAttribute('data-m')].matn = el.value; boy(el); el.focus(); el.setSelectionRange(el.value.length, el.value.length); saqla();
      });
    });
    var m = document.getElementById('yzManbaT');
    boy(m); m.addEventListener('input', function () { s.manba = m.value; boy(m); saqla(); });
    document.getElementById('yzYangiBolim').addEventListener('click', function () {
      var i = s.reja.length - 1; while (i > 0 && s.reja[i].q !== 'xulosa') i--;
      var joy = i > 0 ? i : s.reja.length;
      darrovSaqla(); s.reja.splice(joy, 0, { s: '', q: 'erkin', d: s.tur === 'kurs' ? 2 : 1, j: [], matn: '', matnA: null }); yoz(s); matnSahifa(s);
      var y = document.querySelector('[data-s="' + joy + '"]'); if (y) y.focus();
    });
    var band = false;
    document.getElementById('yzTayyor').addEventListener('click', function () {
      if (band) return; band = true; darrovSaqla();
      tayyorla(s, document.getElementById('yzNatija'), document.getElementById('yzXato').checked, document.getElementById('yzAlifbo').checked, function () { band = false; });
    });
    hisob();
  }

  function tahrirTugma() { return '<p class="yz-tahrir"><a class="tugma katta ikkinchi yz-keng" href="#/yozamiz/matn">' + T('✏️ Matn qo‘shish yoki o‘zgartirish') + '</a></p>'; }

  function tezSahifa(s) {
    /* esseda tugma bilan tayyor gap yo‘q: o‘quvchi fikrini o‘zi yozadi */
    if (s.tur === 'esse') { try { history.replaceState(history.state, '', '#/yozamiz/b/1'); } catch (e) {} return bolimSahifa(s, 1); }
    var X = I(), z = tezBoshi(s);
    X.sahifa(yol(T('3 ta savol')) + qadam(3) + qadamBosh(s, 0, T('3 ta savol'), T('Tugmani bosing. Yozish shart emas, istalgan savolni o‘tkazib yuborsa bo‘ladi.')) +
      TEZ.map(function (q, i) {
        return '<fieldset class="yz-tez"><legend>' + (i + 1) + '. ' + T(q.savol) + '</legend><div class="yz-tanlov">' +
          q.v.map(function (v, j) { return '<button type="button" data-q="' + q.k + '" data-j="' + j + '" aria-pressed="' + (z[q.k].t.indexOf(j) >= 0) + '">' + X.esc(v[0]) + '</button>'; }).join('') +
          '</div><textarea data-oz="' + q.k + '" rows="2" aria-label="' + T(q.savol) + '" placeholder="' + X.esc(T(q.joy)) + '">' + X.esc(z[q.k].m) + '</textarea></fieldset>';
      }).join('') + materialBolim(s) +
      dizaynTanlash(s) +
      '<details class="mq-sozlama"><summary>📝 ' + T('Titul varag‘i va sozlamalar (ixtiyoriy)') + '</summary>' + titulMaydon(s) +
      '<div class="fl-qoshimcha"><label class="mq-belgila"><input type="checkbox" id="yzXato" checked> ✓ ' + T('Aniq xatolarni ham tuzatish') + '</label><label class="mq-belgila"><input type="checkbox" id="yzAlifbo"> Ş ' + T('Yangi alifboga o‘girish (Ö, Ğ, Ş, Ç)') + '</label></div></details>' +
      '<button type="button" class="tugma katta yz-keng" id="yzTayyor">✨ ' + T('Tayyorlash') + '</button><div id="yzNatija" aria-live="polite"></div>' + tahrirTugma() +
      '<p class="yz-batafsil"><a href="#/yozamiz/b/1">' + T('Batafsil to‘ldirish: reja, ko‘proq savol, manbalar (ixtiyoriy)') + ' →</a></p>' +
      '<nav class="mq-tugmalar"><a class="tugma ikkinchi" href="#/yozamiz/reja">← ' + T('Reja') + '</a><a class="tugma ikkinchi" href="#/yozamiz">' + T('Mavzuni o‘zgartirish') + '</a></nav>', T('3 ta savol'));
    dizaynUla(s); materialUla(s);
    Array.prototype.forEach.call(document.querySelectorAll('.yz-tanlov button'), function (b) {
      b.addEventListener('click', function () {
        var t = z[b.getAttribute('data-q')].t, j = +b.getAttribute('data-j'), k = t.indexOf(j);
        if (k >= 0) t.splice(k, 1); else t.push(j);
        b.setAttribute('aria-pressed', String(k < 0)); yoz(s);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-oz]'), function (el) { el.addEventListener('input', function () { z[el.getAttribute('data-oz')].m = el.value; yoz(s); }); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-fm]'), function (i) { i.addEventListener('input', function () { s.m[i.getAttribute('data-fm')] = i.value; yoz(s); }); });
    var band = false;
    document.getElementById('yzTayyor').addEventListener('click', function () {
      if (band) return; band = true;
      tezToldir(s); yoz(s);
      tayyorla(s, document.getElementById('yzNatija'), document.getElementById('yzXato').checked, document.getElementById('yzAlifbo').checked, function () { band = false; });
    });
  }

  /* «Tekshirish va himoya» sahifasi uchun */
  function bolimMatnlari(s) {
    var mb = manbaBilan(s), joyi = iqtibosJoyi(s);
    return s.reja.map(function (b, i) { return b.q === 'kalit' ? '' : bandlar(s, i, mb, joyi).join('\n'); });
  }
  function matnOl() { var s = oqi(); return s ? { mavzu: s.mavzu, matn: bolimMatnlari(s).filter(Boolean).join('\n\n') } : null; }
  function gapAlmashtir(eski, yangi) {
    var s = oqi(); if (!s) return false;
    var l = bolimMatnlari(s);
    for (var i = 0; i < l.length; i++) if (l[i].indexOf(eski) >= 0) { s.reja[i].matn = l[i].replace(eski, function () { return yangi; }); return yoz(s); }
    return false;
  }
  function manbaQosh(q) {
    var s = oqi(); if (!s) return 0;
    var l = manbaBilan(s).manbalar, url = (q.match(/https?:\/\/\S+/) || [q])[0];
    for (var i = 0; i < l.length; i++) if (l[i].indexOf(url) >= 0) return i + 1;
    s.manba = s.manba.replace(/\s+$/, '') + (s.manba.trim() ? '\n' : '') + q; yoz(s);
    return manbaBilan(s).manbalar.indexOf(q) + 1;
  }
  window.YOZAMIZ = {
    tugma: tugma, matn: matnOl, almashtir: gapAlmashtir, manbaQosh: manbaQosh,
    sahifa: function (q) {
      var bet = q[1], s = bet ? oqi() : null;
      if (bet === 'esse' || bet === 'tezis') return boshSahifa(bet);
      if (!bet || !s) return boshSahifa();
      if (bet === 'tez') tezSahifa(s); else if (bet === 'matn') matnSahifa(s); else if (bet === 'reja') rejaSahifa(s); else if (bet === 'b') bolimSahifa(s, +q[2]); else if (bet === 'manba') manbaSahifa(s); else if (bet === 'tayyor') tayyorSahifa(s); else boshSahifa();
    },
    ich: { yangi: yangi, hujjat: hujjat, tozala: tozala, docxBayt: docxBayt, chalaTuzat: chalaTuzat, chalalar: chalalar, tezToldir: tezToldir, taqSlaydlar: taqSlaydlar, REJA: REJA, MASLAHAT: MASLAHAT, slaydRang: slaydRang, materialQidir: materialQidir, tahrirlangan: tahrirlangan, kalitSozlar: kalitSozlar }
  };
})();
