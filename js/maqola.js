/* Maqola ustaxonasi: o‘quvchi maqolani bo‘lim-bo‘lim o‘zi yozadi, sayt bo‘sh va juda qisqa joylarni ko‘rsatadi,
   oxirida Word (.docx) fayl beradi. Matn faqat shu qurilmada saqlanadi, hech qayerga yuborilmaydi.
   #/maqola — davom etish, #/maqola/1…6 — qadamlar, #/maqola/korish — tekshirish va yuklab olish.
   Sayt maqolani yozmaydi va plagiat yoki ilmiy sifatni tekshirmaydi. */
(function () {
  'use strict';
  TIL.qosh({
    'Maqola ustaxonasi': ['Мастерская статей', 'Article workshop'],
    'Bu sahifa nima qiladi?': ['Что делает эта страница?', 'What does this page do?'],
    'Har bo‘limga tayyor gap qolipi beradi. Bo‘sh joylarni siz to‘ldirasiz.': ['Даёт готовые фразы для каждого раздела. Пропуски заполняете вы.', 'Gives ready sentence templates for each section. You fill in the blanks.'],
    'Bo‘sh va juda qisqa joylarni ko‘rsatadi.': ['Показывает пустые и слишком короткие места.', 'Points out empty and very short parts.'],
    'Oxirida maqolangizni Word fayl qilib beradi.': ['В конце собирает статью в Word-файл.', 'At the end, turns your article into a Word file.'],
    'Maqolani sizning o‘rningizga yozmaydi: fikr va natija sizniki. Rasmiy antiplagiat emas, faqat dastlabki tekshiruv bor.': ['Статью за вас не пишет: мысли и результаты ваши. Это не официальный антиплагиат, только предварительная проверка.', 'It does not write the article for you: the ideas and results are yours. Not an official plagiarism check, only a preliminary one.'],
    'Qiynalsangiz: tayyor qoliplar': ['Если трудно: готовые фразы', 'Stuck? Sentence templates'],
    'Shu yerga o‘zingiz yozing…': ['Пишите здесь своими словами…', 'Write here in your own words…'],
    'Har qadamda katta maydonga maqolangizni o‘zingiz yozasiz.': ['На каждом шаге вы сами пишете статью в большом поле.', 'At each step you write your article yourself in the big box.'],
    'Qiynalsangiz, maydon ostidagi tayyor qoliplardagi bo‘sh joyni to‘ldirasiz.': ['Если трудно, заполняете пропуски в готовых фразах под полем.', 'If you get stuck, fill the blanks in the templates under the box.'],
    'Oxirida Word fayl olasiz.': ['В конце получаете Word-файл.', 'At the end you get a Word file.'],
    'Sarlavha va muallif': ['Заголовок и автор', 'Title and author'],
    'Tadqiqot usullari': ['Методы исследования', 'Research methods'],
    'Natijalar va muhokama': ['Результаты и обсуждение', 'Results and discussion'],
    '5–8 ta so‘z yozing, vergul bilan. «Masala», «o‘rganish» kabi umumiy so‘zlar yaramaydi.': ['Напишите 5–8 слов через запятую. Общие слова вроде «проблема», «изучение» не подходят.', 'Write 5–8 words, separated by commas. General words like “issue” or “study” do not work.'],
    'Nima topganingizni raqam yoki misol bilan yozing.': ['Опишите результат цифрами или примерами.', 'Report what you found with numbers or examples.'],
    'Tayyor: {0} / {1}': ['Готово: {0} из {1}', 'Done: {0} of {1}'],
    'Yozganingiz o‘zi saqlanadi.': ['Текст сохраняется сам.', 'Your text saves by itself.'],
    'Saqlandi ✓ {0}': ['Сохранено ✓ {0}', 'Saved ✓ {0}'],
    'Qoliplar: bosib, bo‘sh joyni to‘ldiring': ['Шаблоны: нажмите и заполните пропуски', 'Templates: tap one and fill the blanks'],
    'Gapni tanlang, bo‘sh joylarni to‘ldiring va «Matnga qo‘shish»ni bosing.': ['Выберите фразу, заполните пропуски и нажмите «Добавить в текст».', 'Pick a sentence, fill in the blanks and press “Add to text”.'],
    'Matnga qo‘shish': ['Добавить в текст', 'Add to text'],
    'Faylni olish': ['Получить файл', 'Get the file'],
    'Word faylni Telegramga yuborish': ['Отправить Word в Telegram', 'Send the Word file to Telegram'],
    'PDF faylni Telegramga yuborish': ['Отправить PDF в Telegram', 'Send the PDF to Telegram'],
    'Taqdimotni Telegramga yuborish': ['Отправить презентацию в Telegram', 'Send the slides to Telegram'],
    'Fayllarni Telegramga yuborish': ['Отправка файлов в Telegram', 'Send files to Telegram'],
    'Matnni ulashish va nusxalash': ['Поделиться и копировать текст', 'Share and copy the text'],
    'Fayl tayyor. Yuborish uchun yana bir marta bosing.': ['Файл готов. Нажмите ещё раз, чтобы отправить.', 'The file is ready. Tap once more to send.'],
    'Yuborib bo‘lmadi. Faylni yuklab, Telegramda 📎 → Fayl orqali yuboring.': ['Не удалось отправить. Скачайте файл и отправьте в Telegram через 📎 → Файл.', 'Could not send. Download the file and send it in Telegram with 📎 → File.'],
    'Faylni tayyorlab bo‘lmadi. Internetni tekshirib, qayta bosing.': ['Не удалось подготовить файл. Проверьте интернет и нажмите снова.', 'Could not make the file. Check your connection and tap again.'],
    'Fayl tayyorlanmoqda…': ['Готовим файл…', 'Making the file…'],
    'Bu telefonda Telegramga to‘g‘ridan-to‘g‘ri faqat PDF ketadi. Word va taqdimotni yuklab, Telegramda 📎 → Fayl orqali yuboring.': ['На этом телефоне напрямую в Telegram уходит только PDF. Word и презентацию скачайте и отправьте через 📎 → Файл.', 'On this phone only the PDF goes straight to Telegram. Download Word and slides, then send them with 📎 → File.'],
    'Kuniga 1 marta bepul': ['1 раз в день бесплатно', 'Free once a day'],
    'Kuniga 1 marta bepul.': ['1 раз в день бесплатно.', 'Free once a day.'],
    'Obunada cheksiz.': ['По подписке без ограничений.', 'Unlimited with a subscription.'],
    'Obuna bo‘lish': ['Оформить подписку', 'Subscribe'],
    'Bugungi bepul imkoniyat ishlatildi.': ['Бесплатная попытка на сегодня использована.', 'You have used today’s free try.'],
    'Ertaga yana 1 marta bepul, obunada cheksiz.': ['Завтра снова 1 раз бесплатно, по подписке без ограничений.', 'Free once again tomorrow, unlimited with a subscription.'],
    'Yozish va ko‘rish bepul, faylni yuklab olish va yuborish obunada.': ['Писать и смотреть бесплатно, скачивание и отправка файла по подписке.', 'Writing and viewing are free; downloading and sending need a subscription.'],
    'Bu yerda yozganingiz Chrome’ga o‘zi o‘tmaydi: Chrome’da ochib, yozishni o‘sha yerda boshlang.': ['Написанное здесь само в Chrome не перейдёт: откройте в Chrome и пишите там.', 'What you write here will not move to Chrome by itself: open in Chrome and write there.'],
    'Ulashib bo‘lmadi. «Qoralamani faylga saqlash»ni bosing.': ['Не удалось поделиться. Нажмите «Сохранить черновик в файл».', 'Could not share. Press “Save the draft to a file”.'],
    'Matnni ulashish (Telegram va boshqalar)': ['Поделиться текстом (Telegram и др.)', 'Share the text (Telegram and others)'],
    'Ulashib bo‘lmadi. «Matnni nusxalash»ni bosing.': ['Не удалось поделиться. Нажмите «Скопировать текст».', 'Could not share. Press “Copy the text”.'],
    'Fayl tayyor: {0}. «Yuklab olishlar» (Downloads) papkasidan Word, WPS Office yoki Google Docs bilan oching.': ['Файл готов: {0}. Откройте из «Загрузок» в Word, WPS Office или Google Docs.', 'File ready: {0}. Open it from Downloads with Word, WPS Office or Google Docs.'],
    'Siz saytni Telegram yoki Instagram ichida ochgansiz': ['Сайт открыт внутри Telegram или Instagram', 'You opened the site inside Telegram or Instagram'],
    'Bu yerda fayl yuklanmasligi mumkin. Chrome’da oching. Bu yerda yozganingiz Chrome’ga o‘zi o‘tmaydi: avval «Matnni nusxalash»ni bosing.': ['Здесь файл может не скачаться. Откройте в Chrome. Написанное здесь само в Chrome не перенесётся: сначала нажмите «Скопировать текст».', 'The file may not download here. Open in Chrome. What you wrote here will not move to Chrome by itself: press “Copy the text” first.'],
    'Yozishni boshlashdan oldin Chrome’da oching: shunda Word fayl yuklanadi.': ['Откройте в Chrome до начала работы: тогда Word-файл скачается.', 'Open in Chrome before you start, so the Word file can download.'],
    'Chrome’da ochish': ['Открыть в Chrome', 'Open in Chrome'],
    'Havolani nusxalash': ['Скопировать ссылку', 'Copy the link'],
    'Havola nusxalandi ✓ Uni Chrome’ga qo‘ying.': ['Ссылка скопирована ✓ Вставьте в Chrome.', 'Link copied ✓ Paste it into Chrome.'],
    'Bo‘limlar': ['Разделы', 'Sections'],
    'Word fayl olish': ['Получить Word-файл', 'Get the Word file'],
    'Siz saytni ilova ichida ochgansiz. Fayl yuklanmasa, Chrome’da oching yoki «Matnni nusxalash»ni bosing.': ['Сайт открыт внутри приложения. Если файл не скачается, откройте в Chrome или нажмите «Скопировать текст».', 'You opened the site inside an app. If the file does not download, open it in Chrome or press “Copy the text”.'],
    'Yetishmayotgan joylar: {0} ta': ['Не заполнено: {0}', 'Still missing: {0}'],
    'Yozish': ['Дописать', 'Write'],
    'Tayyor bo‘limlar: {0} ta': ['Готовые разделы: {0}', 'Done: {0}'],
    'Shunday holida ham faylni yuklab olsangiz bo‘ladi.': ['Файл можно скачать и в таком виде.', 'You can download the file as it is.'],
    'Bo‘sh joylarni to‘ldirib, «Qo‘shish»ni bosing. Gap yuqoridagi maydonga tushadi, uni tahrirlashingiz mumkin.': ['Заполните пропуски и нажмите «Добавить». Фраза появится в поле выше, её можно изменить.', 'Fill in the blanks and press “Add”. The sentence goes into the box above, where you can edit it.'],
    'Sarlavha qolipi: bo‘sh joylarni to‘ldirib, «Qo‘yish»ni bosing.': ['Шаблон заголовка: заполните пропуски и нажмите «Вставить».', 'Title template: fill in the blanks and press “Use”.'],
    'Qo‘shish': ['Добавить', 'Add'],
    'Qo‘yish': ['Вставить', 'Use'],
    'Avval bo‘sh joylarni to‘ldiring.': ['Сначала заполните пропуски.', 'Fill in the blanks first.'],
    'Qo‘shildi ✓ Yuqoridagi matnni o‘qib chiqing.': ['Добавлено ✓ Проверьте текст выше.', 'Added ✓ Read the text above.'],
    'Tayyor qoliplardagi bo‘sh joylarni o‘zingiz to‘ldirasiz, sayt Word fayl qilib beradi. Istalgan fan uchun.': ['Вы заполняете пропуски в готовых фразах, сайт собирает Word-файл. По любому предмету.', 'You fill in the blanks of ready sentences and the site builds a Word file. Any subject.'],
    'Ustaxonani ochish': ['Открыть мастерскую', 'Open the workshop'],
    'Maqola ustaxonasida yozish': ['Писать в мастерской статей', 'Write in the article workshop'],
    'Sayt maqolani o‘zi yozmaydi va ilmiy sifatini baholamaydi. Bu yerda bo‘sh yoki juda qisqa bo‘limlar va havolalar ko‘rsatiladi.': ['Сайт не пишет статью и не оценивает научное качество. Здесь показаны пустые или слишком короткие разделы и ссылки.', 'The site does not write the article or judge its quality. Here you see empty or very short sections and citations.'],
    '{0}-qadam, {1} tadan: {2}': ['Шаг {0} из {1}: {2}', 'Step {0} of {1}: {2}'],
    'Mavzu va muallif': ['Тема и автор', 'Topic and author'],
    'Annotatsiya': ['Аннотация', 'Abstract'],
    'Kirish qismi': ['Введение', 'Introduction'],
    'Asosiy qism': ['Основная часть', 'Main part'],
    'Xulosa': ['Заключение', 'Conclusion'],
    'Adabiyotlar': ['Литература', 'References'],
    'Maqola mavzusi (sarlavha)': ['Тема статьи (заголовок)', 'Article topic (title)'],
    'Ism va familiya': ['Имя и фамилия', 'Full name'],
    'O‘qish yoki ish joyi': ['Место учёбы или работы', 'University, school or workplace'],
    'Ilmiy rahbar (bo‘lmasa, bo‘sh qoldiring)': ['Научный руководитель (если нет, оставьте пустым)', 'Supervisor (leave empty if none)'],
    'Maqola qaysi tilda yozilyapti?': ['На каком языке статья?', 'What language is the article in?'],
    'Masalan: uyqu vaqtining talabalar diqqatiga ta’siri': ['Например: влияние сна на внимание студентов', 'For example: the effect of sleep on students’ attention'],
    'Masalan: Toshkent davlat pedagogika universiteti, 2-kurs': ['Например: педагогический университет, 2 курс', 'For example: pedagogical university, 2nd year'],
    'Annotatsiya matni': ['Текст аннотации', 'Abstract text'],
    'Kalit so‘zlar (vergul bilan)': ['Ключевые слова (через запятую)', 'Keywords (comma separated)'],
    'Kirish: nega muhim, boshqalar nima degan, maqsadingiz': ['Введение: почему важно, что писали другие, ваша цель', 'Introduction: why it matters, what others said, your aim'],
    'Usullar: qanday o‘rgandingiz?': ['Методы: как вы изучали?', 'Methods: how did you study it?'],
    'Natijalar va muhokama: nima aniqladingiz?': ['Результаты и обсуждение: что вы выяснили?', 'Results and discussion: what did you find?'],
    'Xulosa matni': ['Текст заключения', 'Conclusion text'],
    'Adabiyotlar ro‘yxati (har qatorda bitta manba)': ['Список литературы (по одному источнику в строке)', 'Reference list (one source per line)'],
    'Matnda havola: fikr yonida [1] yoki [2, 45-b.] deb yozing.': ['Ссылка в тексте: рядом с мыслью пишите [1] или [2, с. 45].', 'In-text citation: write [1] or [2, p. 45] next to the idea.'],
    'Qolip: manbani to‘ldirib qo‘shish': ['Шаблон: заполните и добавьте источник', 'Template: fill in and add a source'],
    'Kitob': ['Книга', 'Book'],
    'Jurnal maqolasi': ['Статья из журнала', 'Journal article'],
    'Internet sahifasi': ['Веб-страница', 'Web page'],
    'Muallif (masalan: Karimov A.)': ['Автор (например: Каримов А.)', 'Author (e.g. Karimov A.)'],
    'Nomi': ['Название', 'Title'],
    'Shahar': ['Город', 'City'],
    'Nashriyot': ['Издательство', 'Publisher'],
    'Yil': ['Год', 'Year'],
    'Betlar soni': ['Всего страниц', 'Number of pages'],
    'Jurnal nomi': ['Название журнала', 'Journal name'],
    'Jurnal soni (№)': ['Номер журнала', 'Issue number'],
    'Betlari (masalan: 15–20)': ['Страницы (например: 15–20)', 'Pages (e.g. 15–20)'],
    'Havola (URL)': ['Ссылка (URL)', 'Link (URL)'],
    'Ro‘yxatga qo‘shish': ['Добавить в список', 'Add to the list'],
    'Kamida muallif yoki nomini yozing.': ['Укажите хотя бы автора или название.', 'Enter at least the author or the title.'],
    '{0}-manba qo‘shildi. Matnda [{0}] deb ishora qiling.': ['Источник {0} добавлен. Ссылайтесь на него в тексте как [{0}].', 'Source {0} added. Cite it in the text as [{0}].'],
    '{0} so‘z': ['Слов: {0}', '{0} words'],
    '{0} so‘z · tavsiya: {1}': ['Слов: {0} · рекомендуется: {1}', '{0} words · suggested: {1}'],
    'kamida {0}': ['не меньше {0}', 'at least {0}'],
    '{0} dan {1} gacha': ['от {0} до {1}', '{0} to {1}'],
    '{0} ta so‘z · tavsiya: 5–8 ta': ['Ключевых слов: {0} · рекомендуется 5–8', '{0} keywords · suggested: 5–8'],
    '{0} ta manba · tavsiya: kamida 3 ta': ['Источников: {0} · рекомендуется не меньше 3', '{0} sources · suggested: at least 3'],
    'Maslahat:': ['Совет:', 'Tip:'],
    'Mavzuda kim, nima va qayerda ekani ko‘rinib tursin.': ['В теме должно быть видно: кто, что и где.', 'The title should show who, what and where.'],
    'To‘rt gap yetadi: mavzu, usul, natija, foydasi.': ['Хватит четырёх предложений: тема, метод, результат, польза.', 'Four sentences are enough: topic, method, result, use.'],
    'Kirishni maqsad bilan tugating: «Ishning maqsadi — …».': ['Завершите введение целью: «Цель работы — …».', 'End the introduction with your aim: “The aim of this study is …”.'],
    'Usulni boshqa odam takrorlay oladigan qilib yozing.': ['Опишите метод так, чтобы другой мог его повторить.', 'Describe the method so that someone else could repeat it.'],
    'Yangi ma’lumot qo‘shmang: kirishdagi savolga javob bering.': ['Не добавляйте нового: ответьте на вопрос из введения.', 'Add nothing new: answer the question from the introduction.'],
    'Faqat o‘zingiz ochib o‘qigan manbani yozing.': ['Указывайте только то, что вы сами открывали и читали.', 'List only sources you have opened and read yourself.'],
    'Bu bo‘lim haqida dars': ['Урок об этом разделе', 'Lesson about this section'],
    'Orqaga': ['Назад', 'Back'],
    'Davom etish': ['Продолжить', 'Continue'],
    'Tekshirishga o‘tish': ['К проверке', 'Check my article'],
    'Saqlandi ✓': ['Сохранено ✓', 'Saved ✓'],
    'Saqlanmadi: brauzer xotirasi yopiq yoki to‘la. Matndan nusxa oling.': ['Не сохранено: память браузера закрыта или заполнена. Скопируйте текст.', 'Not saved: browser storage is blocked or full. Copy your text.'],
    'Qoralama shu qurilmada saqlanadi.': ['Черновик хранится на этом устройстве.', 'The draft is stored on this device.'],
    'Maqolangizni tekshiring': ['Проверьте статью', 'Check your article'],
    'Ko‘rinishi': ['Как выглядит', 'Preview'],
    'Tekshiruv': ['Проверка', 'Checks'],
    'Sarlavha yo‘q': ['Нет заголовка', 'No title'],
    'Sarlavha juda qisqa': ['Заголовок слишком короткий', 'The title is very short'],
    'Sarlavha uzun: 15 so‘zdan oshmasa yaxshi': ['Заголовок длинный: лучше не больше 15 слов', 'Long title: 15 words or fewer is better'],
    'Sarlavha yozilgan': ['Заголовок есть', 'Title is written'],
    'Muallif yoki o‘qish (ish) joyi yozilmagan': ['Не указан автор или место учёбы (работы)', 'Author or workplace is missing'],
    'Muallif ma’lumoti yozilgan': ['Данные автора есть', 'Author details are filled in'],
    '{0}: bo‘sh': ['{0}: пусто', '{0}: empty'],
    '{0}: juda qisqa ({1} so‘z)': ['{0}: слишком коротко (слов: {1})', '{0}: very short ({1} words)'],
    '{0}: juda uzun ({1} so‘z)': ['{0}: слишком длинно (слов: {1})', '{0}: very long ({1} words)'],
    '{0}: yozilgan': ['{0}: заполнено', '{0}: done'],
    'Kalit so‘zlar': ['Ключевые слова', 'Keywords'],
    'Kalit so‘zlar kam: {0} ta': ['Мало ключевых слов: {0}', 'Too few keywords: {0}'],
    'Kalit so‘zlar: {0} ta': ['Ключевых слов: {0}', 'Keywords: {0}'],
    'Usullar': ['Методы', 'Methods'],
    'Natijalar': ['Результаты', 'Results'],
    'Adabiyotlar kam: {0} ta': ['Мало источников: {0}', 'Too few sources: {0}'],
    'Adabiyotlar: {0} ta': ['Источников: {0}', 'Sources: {0}'],
    'Matnda hech qaysi manbaga havola yo‘q': ['В тексте нет ни одной ссылки на источники', 'The text cites no sources'],
    '[{0}] matnda bor, lekin ro‘yxatda bunday manba yo‘q': ['[{0}] есть в тексте, но такого источника в списке нет', '[{0}] is cited but not in the list'],
    '{0}-manbaga matnda havola yo‘q': ['На источник {0} нет ссылки в тексте', 'Source {0} is never cited'],
    'Havolalar ro‘yxatga mos': ['Ссылки совпадают со списком', 'Citations match the list'],
    'Tuzatish': ['Исправить', 'Fix'],
    'Word faylni yuklab olish': ['Скачать Word-файл', 'Download Word file'],
    'Matnni nusxalash': ['Скопировать текст', 'Copy the text'],
    'Nusxalandi ✓': ['Скопировано ✓', 'Copied ✓'],
    'Nusxalab bo‘lmadi.': ['Не удалось скопировать.', 'Could not copy.'],
    'Fayl tayyor: {0}. Telefoningizning «Yuklab olishlar» bo‘limidan oching.': ['Файл готов: {0}. Откройте в папке «Загрузки».', 'File ready: {0}. Open it from your Downloads.'],
    'Telegram ichida fayl yuklanmasligi mumkin. Unda saytni Chrome’da oching.': ['Внутри Telegram файл может не скачаться. Тогда откройте сайт в Chrome.', 'Downloads may not work inside Telegram. If so, open the site in Chrome.'],
    'Yuklab olish uchun avval mavzuni yozing.': ['Чтобы скачать, сначала напишите тему.', 'Write a title first to download.'],
    'Topshirishdan oldin jurnal yoki kafedra talabini tekshiring.': ['Перед сдачей проверьте требования журнала или кафедры.', 'Check the journal’s or department’s requirements before you submit.'],
    'Yangi maqola boshlash': ['Начать новую статью', 'Start a new article'],
    'Hozirgi qoralama o‘chiriladi.': ['Текущий черновик будет удалён.', 'The current draft will be deleted.'],
    'O‘chirish': ['Удалить', 'Delete'],
    'Bekor qilish': ['Отмена', 'Cancel'],
    'Almashtirish': ['Заменить', 'Replace'],
    'Hali boshlanmagan. Birinchi qadamdan boshlang.': ['Вы ещё не начали. Начните с первого шага.', 'Not started yet. Begin with step one.'],
    'Iborani bosing, u yozayotgan joyingizga tushadi:': ['Нажмите на фразу — она вставится туда, где вы пишете:', 'Tap a phrase to insert it where you are typing:'],
    'Tez yozish usullari': ['Как писать быстрее', 'Ways to write faster'],
    'Avval fikrlarni qisqa-qisqa yozing, har birini yangi qatordan. Keyin ularni gapga aylantiring.': ['Сначала коротко запишите мысли, каждую с новой строки. Потом превратите их в предложения.', 'First jot down short notes, one per line. Then turn them into sentences.'],
    'Klaviaturada mikrofon 🎤 bo‘lsa, gapirib yozib ko‘ring. O‘zbekchani tanishi telefon va klaviaturaga bog‘liq, matnni albatta o‘qib tuzating.': ['Если на клавиатуре есть микрофон 🎤, попробуйте диктовать. Распознавание зависит от телефона и клавиатуры, обязательно перечитайте текст.', 'If your keyboard has a microphone 🎤, try dictating. Recognition depends on your phone and keyboard, so read the text over.'],
    'O‘ va g‘ harflarini o\' va g\' deb yozsangiz ham bo‘ladi: Word faylda o‘zi to‘g‘rilanadi.': ['В узбекском тексте можно набирать o\' и g\': в Word-файле знаки исправятся сами.', 'In Uzbek text you can type o\' and g\': the Word file fixes the marks for you.'],
    'Kompyuterda davom ettirish uchun «Word» sahifasida qoralamani faylga saqlang.': ['Чтобы продолжить на компьютере, сохраните черновик в файл на странице «Word».', 'To continue on a computer, save the draft to a file on the “Word” page.'],
    'Manbalarni 8-qadamda qo‘shsangiz, shu yerda [1], [2] tugmalari chiqadi.': ['Добавьте источники на шаге 8 — здесь появятся кнопки [1], [2].', 'Add sources in step 8 and [1], [2] buttons will appear here.'],
    'Boshqa qurilmada davom ettirish': ['Продолжить на другом устройстве', 'Continue on another device'],
    'Qoralamani faylga saqlang, o‘zingizga yuboring (masalan, Telegramdagi «Saqlangan xabarlar»ga) va boshqa qurilmada «Fayldan ochish»ni bosing.': ['Сохраните черновик в файл, отправьте себе (например, в «Избранное» Telegram) и на другом устройстве нажмите «Открыть из файла».', 'Save the draft to a file, send it to yourself (for example to Telegram “Saved Messages”), then press “Open from file” on the other device.'],
    'Qoralamani faylga saqlash': ['Сохранить черновик в файл', 'Save draft to a file'],
    'Qoralama faylini yuborish': ['Отправить файл черновика', 'Send the draft file'],
    'Fayldan ochish': ['Открыть из файла', 'Open from file'],
    'Qoralama faylingiz bormi?': ['Есть файл черновика?', 'Have a draft file?'],
    'Qoralama faylga saqlandi: {0}': ['Черновик сохранён в файл: {0}', 'Draft saved to {0}'],
    'Bu fayl maqola qoralamasi emas.': ['Это не файл черновика статьи.', 'This is not an article draft file.'],
    'Hozirgi qoralama o‘rniga fayldagi matn qo‘yiladi.': ['Текущий черновик будет заменён текстом из файла.', 'The current draft will be replaced by the text in the file.'],
    'Qoralama fayldan ochildi ✓': ['Черновик открыт из файла ✓', 'Draft opened from the file ✓'],
    'Iqtibos uslubi': ['Стиль цитирования', 'Citation style'],
    'GOST (o‘zbek va rus jurnallari)': ['ГОСТ (узбекские и русские журналы)', 'GOST (Uzbek and Russian journals)'],
    'Jurnalingiz qaysi uslubni so‘rasa, shuni tanlang.': ['Выберите стиль, который требует ваш журнал.', 'Pick the style your journal asks for.'],
    'APA uslubida matnda (Familiya, yil) yoziladi.': ['В стиле APA в тексте пишут (Фамилия, год).', 'In APA style you cite (Surname, year) in the text.'],
    'Qo‘lda yozilgan qatorlar o‘zgartirilmaydi.': ['Строки, набранные вручную, не меняются.', 'Lines you typed by hand are not changed.'],
    'Jild (tom)': ['Том', 'Volume'],
    'DOI (bo‘lsa)': ['DOI (если есть)', 'DOI (if any)'],
    'DOI yoki nomi bo‘yicha qidirish': ['Поиск по DOI или названию', 'Search by DOI or title'],
    'So‘rov Crossref xizmatiga yuboriladi. Topilgan manbani ochib, o‘qib ko‘ring: faqat o‘qiganingizni ro‘yxatga qo‘shing.': ['Запрос отправляется в сервис Crossref. Откройте найденный источник и прочитайте: добавляйте только прочитанное.', 'The query is sent to Crossref. Open and read what you find: only add sources you have read.'],
    'DOI, maqola nomi yoki muallif': ['DOI, название статьи или автор', 'DOI, article title or author'],
    'Qidirish': ['Найти', 'Search'],
    'Qidirilmoqda…': ['Ищем…', 'Searching…'],
    'Hech narsa topilmadi.': ['Ничего не найдено.', 'Nothing found.'],
    'Bunday DOI topilmadi. Raqamni tekshiring.': ['Такой DOI не найден. Проверьте номер.', 'That DOI was not found. Check the number.'],
    'Qidiruv ishlamadi. Internetni tekshirib, qayta urinib ko‘ring.': ['Поиск не сработал. Проверьте интернет и попробуйте снова.', 'Search failed. Check your connection and try again.'],
    'Ochib o‘qish': ['Открыть и прочитать', 'Open and read'],
    'Qo‘shildi ✓': ['Добавлено ✓', 'Added ✓'],
    '{0}- va {1}-manba takrorlangan': ['Источники {0} и {1} повторяются', 'Sources {0} and {1} are duplicates'],
    'Takror gap: «{0}…»': ['Повтор предложения: «{0}…»', 'Repeated sentence: “{0}…”'],
    '{0}: to‘ldirilmagan [..] joylari bor ({1} ta)': ['{0}: не заполнены пропуски [..] ({1})', '{0}: blanks [..] not filled ({1})'],
    'Sarlavha': ['Заголовок', 'Title'],
    '{0} manbasiga matnda havola yo‘q': ['На источник {0} нет ссылки в тексте', 'Source {0} is never cited'],
    'APA uslubida matnda [1] emas, (Familiya, yil) yoziladi': ['В APA в тексте пишут (Фамилия, год), а не [1]', 'In APA you cite (Surname, year), not [1]'],
    'Fayl ko‘rinishi': ['Оформление файла', 'File layout'],
    'Shrift o‘lchami': ['Размер шрифта', 'Font size'],
    'Qator oralig‘i': ['Межстрочный интервал', 'Line spacing'],
    'Hoshiya': ['Поля', 'Margins'],
    'Chap 3 sm, o‘ng 1,5 sm, tepa-past 2 sm': ['Левое 3 см, правое 1,5 см, сверху-снизу 2 см', 'Left 3 cm, right 1.5 cm, top-bottom 2 cm'],
    'Chap 3 sm, o‘ng 1 sm, tepa-past 2 sm': ['Левое 3 см, правое 1 см, сверху-снизу 2 см', 'Left 3 cm, right 1 cm, top-bottom 2 cm'],
    'Har tomondan 2 sm': ['Со всех сторон 2 см', '2 cm on every side'],
    'Sahifa raqami': ['Номера страниц', 'Page numbers'],
    'PDF qilish (chop etish)': ['Сделать PDF (печать)', 'Make a PDF (print)'],
    'Chop etish oynasida «PDF sifatida saqlash»ni tanlang.': ['В окне печати выберите «Сохранить как PDF».', 'In the print window choose “Save as PDF”.'],
    'Bu brauzerda chop etish ochilmadi. Word faylni yuklab oling yoki Chrome’da oching.': ['Печать здесь не открылась. Скачайте Word-файл или откройте в Chrome.', 'Printing did not open here. Download the Word file or open in Chrome.'],
    'Taqdimot (PowerPoint)': ['Презентация (PowerPoint)', 'Slides (PowerPoint)'],
    'Yozish va ko‘rish bepul, faylni yuklab olish obunada.': ['Писать и смотреть бесплатно, скачивание по подписке.', 'Writing and viewing are free; downloading needs a subscription.'],
    'Taqdimot maqolangizdagi gaplardan tuziladi. Ochib, qisqartirib chiqing.': ['Презентация собирается из предложений статьи. Откройте и сократите.', 'The slides are built from your sentences. Open them and shorten.'],
    'Loyihalarim': ['Мои проекты', 'My projects'],
    'Matn «Loyihalarim»da ham saqlanadi.': ['Текст сохраняется и в «Моих проектах».', 'Your text is also kept in “My projects”.'],
    'Loyihalar joyi to‘ldi: «Loyihalarim»dan eskisini o‘chiring.': ['Место для проектов заполнено: удалите старый в «Моих проектах».', 'Project storage is full: delete an old one in “My projects”.'],
    'Qurilmadagi matn bu fayldagidan yangiroq. Baribir fayldagini ochasizmi?': ['Текст на устройстве новее файла. Всё равно открыть файл?', 'The text on this device is newer than the file. Open the file anyway?'],
    'Namunada bu bo‘lim qanday yozilgan': ['Как это написано в примере', 'How the sample writes this'],
    'Tayyor mavzular': ['Готовые темы', 'Topic ideas'],
    'Namuna maqola': ['Пример статьи', 'Sample article'],
    'Ilmiy ish bo‘limi': ['Научная работа', 'Research tools'],
    'obunada': ['по подписке', 'subscribers'],
    'Maqola, tayyor mavzular, namuna, kurs ishi qoliplari, ma’lumot tahlili va jurnal qidirish.': ['Статья, готовые темы, пример, шаблоны курсовой, анализ данных и поиск журналов.', 'Articles, topic ideas, a sample, coursework templates, data analysis and journal search.'],
    'Maqolangiz tayyor. Ofarin!': ['Статья готова. Молодец!', 'Your article is ready. Well done!'],
    'Yaxshi ketyapti. Belgilangan joylarni to‘ldiring.': ['Хорошо идёт. Дополните отмеченные места.', 'Going well. Fill in the marked places.']
  });

  var JAMI = 8;
  var NOM = ['Sarlavha va muallif', 'Annotatsiya', 'Kalit so‘zlar', 'Kirish qismi', 'Tadqiqot usullari', 'Natijalar va muhokama', 'Xulosa', 'Adabiyotlar'];
  var DARS = ['mq-mavzu', 'mq-annot', 'mq-annot', 'mq-tuzilish', 'mq-tuzilish', 'mq-tuzilish', 'mq-tuzilish', 'mq-manba'];
  var MASLAHAT = ['Mavzuda kim, nima va qayerda ekani ko‘rinib tursin.', 'To‘rt gap yetadi: mavzu, usul, natija, foydasi.', '5–8 ta so‘z yozing, vergul bilan. «Masala», «o‘rganish» kabi umumiy so‘zlar yaramaydi.', 'Kirishni maqsad bilan tugating: «Ishning maqsadi — …».', 'Usulni boshqa odam takrorlay oladigan qilib yozing.', 'Nima topganingizni raqam yoki misol bilan yozing.', 'Yangi ma’lumot qo‘shmang: kirishdagi savolga javob bering.', 'Faqat o‘zingiz ochib o‘qigan manbani yozing.'];
  /* Tavsiya etilgan hajm (so‘z): [kamida, ko‘pi bilan yoki 0] */
  var HAJM = { annot: [80, 150], kirish: [100, 0], usul: [20, 0], natija: [150, 0], xulosa: [50, 0] };
  /* Word faylidagi bo‘lim nomlari — maqola tilida */
  var BOSH_NOM = {
    uz: { annot: 'Annotatsiya', kalit: 'Kalit so‘zlar', kirish: 'Kirish', usul: 'Tadqiqot usullari', natija: 'Natijalar va muhokama', xulosa: 'Xulosa', manba: 'Foydalanilgan adabiyotlar', rahbar: 'Ilmiy rahbar' },
    ru: { annot: 'Аннотация', kalit: 'Ключевые слова', kirish: 'Введение', usul: 'Методы исследования', natija: 'Результаты и обсуждение', xulosa: 'Заключение', manba: 'Список литературы', rahbar: 'Научный руководитель' },
    en: { annot: 'Abstract', kalit: 'Keywords', kirish: 'Introduction', usul: 'Methods', natija: 'Results and discussion', xulosa: 'Conclusion', manba: 'References', rahbar: 'Supervisor' }
  };

  /* Bir bosishda qo‘yiladigan bog‘lovchi iboralar — maqola tilida */
  var IBORA = {
    uz: {
      annot: ['Ushbu maqolada', 'Tadqiqot davomida', 'Natijada', 'Shuningdek,'],
      kirish: ['Bugungi kunda', 'Ma’lumki,', 'Shuningdek,', 'Biroq', 'Shu sababli', 'Ishning maqsadi —'],
      usul: ['Tadqiqotda', 'Avvalo,', 'So‘ngra', 'Bundan tashqari,'],
      natija: ['Tahlil shuni ko‘rsatdiki,', 'Masalan,', 'Bundan tashqari,', 'Shu bilan birga,', 'Aksincha,'],
      xulosa: ['Xulosa qilib aytganda,', 'Demak,', 'Shunday qilib,', 'Shu bois', 'Kelgusida']
    },
    ru: {
      annot: ['В статье', 'В ходе исследования', 'В результате', 'Кроме того,'],
      kirish: ['Сегодня', 'Как известно,', 'Кроме того,', 'Однако', 'Поэтому', 'Цель работы —'],
      usul: ['В исследовании', 'Сначала', 'Затем', 'Кроме того,'],
      natija: ['Анализ показал, что', 'Например,', 'Кроме того,', 'В то же время', 'Напротив,'],
      xulosa: ['Таким образом,', 'Следовательно,', 'В заключение отметим, что', 'Поэтому', 'В дальнейшем']
    },
    en: {
      annot: ['This article', 'The study', 'The results show that', 'In addition,'],
      kirish: ['Today', 'It is well known that', 'In addition,', 'However,', 'Therefore,', 'The aim of this study is'],
      usul: ['The study', 'First,', 'Then', 'In addition,'],
      natija: ['The analysis shows that', 'For example,', 'In addition,', 'At the same time,', 'In contrast,'],
      xulosa: ['In conclusion,', 'Therefore,', 'Thus,', 'For this reason,', 'In the future']
    }
  };
  /* Matnga qo‘yish: ibora kursor turgan joyga, havola esa gap oxiridagi nuqtadan oldinga */
  function qoyMatn(oldin, keyin, s, iqtibos, til) {
    if (iqtibos) {
      var n = oldin.match(/([.!?…])[ \t]*$/);
      if (n) { oldin = oldin.slice(0, oldin.length - n[0].length).replace(/[ \t]+$/, '') + ' ' + s + n[1]; if (keyin && !/^\s/.test(keyin)) oldin += ' '; }
      else { oldin = oldin.replace(/[ \t]+$/, ''); oldin += (oldin && !/\n$/.test(oldin) ? ' ' : '') + s; if (keyin && !/^[\s.,;:!?]/.test(keyin)) oldin += ' '; }
    } else {
      var t = oldin.replace(/\s+$/, '');
      if (t && !/[.!?…]$/.test(t) && !/\n[ \t]*$/.test(oldin)) s = s.charAt(0).toLocaleLowerCase(til === 'uz' ? 'en-US' : til) + s.slice(1);
      if (oldin && !/\s$/.test(oldin)) oldin += ' ';
      oldin += s;
      if (!/^\s/.test(keyin)) oldin += ' ';
    }
    return [oldin + keyin, oldin.length];
  }
  function iboralar(m, k) {
    var X = I(), l = (IBORA[m.til] || IBORA.uz)[k]; if (!l) return '';
    var man = k === 'annot' ? [] : manbalar(m.manba).slice(0, 12), apa = m.uslub === 'apa';
    return '<div class="mq-iboralar" data-uchun="' + k + '"><p class="mq-qizoh">' + T('Iborani bosing, u yozayotgan joyingizga tushadi:') + '</p><div class="mq-chiplar">' +
      l.map(function (x) { return '<button type="button" class="mq-chip" lang="' + m.til + '" data-ibora="' + X.esc(x) + '">' + X.esc(x) + '</button>'; }).join('') +
      man.map(function (x, i) {
        var y = apa && yozuvTop(m, x), q = apa ? (y ? matndagiHavola(y.v, m.til) : '') : '[' + (i + 1) + ']';
        return q ? '<button type="button" class="mq-chip mq-chip-h" data-iqtibos="' + X.esc(q) + '" title="' + X.esc(x) + '"><b>' + X.esc(q) + '</b>' + (apa ? '' : ' ' + X.esc(x.length > 18 ? x.slice(0, 17).replace(/\s+$/, '') + '…' : x)) + '</button>' : '';
      }).join('') +
      '</div></div>';
  }
  function tezYozish(m) {
    return '<details class="mq-tez"><summary>⚡ ' + T('Tez yozish usullari') + '</summary><ul><li>' + T('Avval fikrlarni qisqa-qisqa yozing, har birini yangi qatordan. Keyin ularni gapga aylantiring.') + '</li><li>' + T('Klaviaturada mikrofon 🎤 bo‘lsa, gapirib yozib ko‘ring. O‘zbekchani tanishi telefon va klaviaturaga bog‘liq, matnni albatta o‘qib tuzating.') + '</li>' +
      (m.til === 'uz' ? '<li>' + T('O‘ va g‘ harflarini o\' va g\' deb yozsangiz ham bo‘ladi: Word faylda o‘zi to‘g‘rilanadi.') + '</li>' : '') +
      '<li>' + T('Kompyuterda davom ettirish uchun «Word» sahifasida qoralamani faylga saqlang.') + '</li></ul></details>';
  }
  function iboraUla() {
    Array.prototype.forEach.call(document.querySelectorAll('.mq-iboralar'), function (d) {
      var el = document.getElementById('mq-' + d.getAttribute('data-uchun')); if (!el) return;
      var tegildi = false;
      el.addEventListener('focus', function () { tegildi = true; });
      /* tugma bosilganda klaviatura yopilib ketmasin */
      d.addEventListener('mousedown', function (e) { if (e.target.closest('.mq-chip')) e.preventDefault(); });
      d.addEventListener('click', function (e) {
        var b = e.target.closest('.mq-chip'); if (!b) return;
        var bor = el.value, a = tegildi ? el.selectionStart : bor.length, z = tegildi ? el.selectionEnd : bor.length;
        var n = b.getAttribute('data-iqtibos'), r = qoyMatn(bor.slice(0, a), bor.slice(z), n || b.getAttribute('data-ibora'), !!n, oqi().til);
        el.value = r[0]; el.focus(); tegildi = true; el.setSelectionRange(r[1], r[1]);
        el.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
  }

  /* ---------- Qoralamani boshqa qurilmaga ko‘chirish ---------- */
  var ochildi = false;
  function qoralamaMatn(m) { return JSON.stringify({ dastur: 'propc-maqola', versiya: 1, vaqt: Date.now(), maqola: m }, null, 1); }
  function qoralamaNomi(m) { return faylNomi(m).replace(/\.docx$/, '') + '_qoralama.txt'; }
  function qoralamaOqi(matn) {
    try { var s = JSON.parse(String(matn).replace(/^\uFEFF/, '')); } catch (e) { return null; }
    if (!s || s.dastur !== 'propc-maqola' || !s.maqola || typeof s.maqola !== 'object') return null;
    return tozala(yangi(), s.maqola);
  }
  function yozilganmi(m) { return ['mavzu', 'annot', 'kalit', 'kirish', 'usul', 'natija', 'xulosa', 'manba'].some(function (k) { return m[k].trim(); }); }
  function faylTanlash() {
    return '<label class="tugma ikkinchi mq-fayl"><span>📂 ' + T('Fayldan ochish') + '</span><input type="file" id="mqOch" accept=".txt,text/plain"></label>';
  }
  function tasdiq(joy, matn, ha, bajar) {
    joy.innerHTML = '<div class="mq-tasdiq"><p>' + matn + '</p><button type="button" class="tugma" data-ha>' + ha + '</button><button type="button" class="tugma ikkinchi" data-yoq>' + T('Bekor qilish') + '</button></div>';
    joy.querySelector('[data-ha]').addEventListener('click', function () { joy.innerHTML = ''; bajar(); });
    joy.querySelector('[data-yoq]').addEventListener('click', function () { joy.innerHTML = ''; });
  }
  function ochUla() {
    var i = document.getElementById('mqOch'), joy = document.getElementById('mqOchXabar'); if (!i) return;
    function xato(t) { joy.innerHTML = '<p class="mq-xabar">' + t + '</p>'; }
    i.addEventListener('change', function () {
      var f = i.files && i.files[0]; if (!f) return;
      if (f.size > 1000000) { i.value = ''; return xato(T('Bu fayl maqola qoralamasi emas.')); }
      var o = new FileReader();
      o.onload = function () {
        var y = qoralamaOqi(o.result); i.value = '';
        if (!y) return xato(T('Bu fayl maqola qoralamasi emas.'));
        var saqlandi = flush(), joriy = oqi(), e = y.lid && loyihaOl()[y.lid], vaqt = 0;
        try { vaqt = +JSON.parse(o.result.replace(/^\uFEFF/, '')).vaqt || 0; } catch (x) {}
        function qoy() {
          if (!yoz(y)) return xato(T('Saqlanmadi: brauzer xotirasi yopiq yoki to‘la. Matndan nusxa oling.'));
          ochildi = true;
          if (location.hash === '#/maqola/1') qadamSahifa(1); else location.hash = '#/maqola/1';
        }
        if (e && !e.ochirildi && e.m && !mazmuniBir(tozala(yangi(), e.m), y) && (+e.v || 0) > vaqt) tasdiq(joy, T('Qurilmadagi matn bu fayldagidan yangiroq. Baribir fayldagini ochasizmi?'), T('Almashtirish'), qoy);
        else if (!saqlandi && yozilganmi(joriy)) tasdiq(joy, T('Hozirgi qoralama o‘rniga fayldagi matn qo‘yiladi.'), T('Almashtirish'), qoy);
        else qoy();
      };
      o.onerror = function () { xato(T('Bu fayl maqola qoralamasi emas.')); };
      o.readAsText(f);
    });
  }

  /* O‘zbekcha lotin matnida o' g' → o‘ g‘, so‘z ichidagi ' → ’ (havolalarga tegilmaydi) */
  function tutuq(s) {
    return String(s).split(/(\s+)/).map(function (w) {
      if (/:\/\/|www\./i.test(w) || /^[(\[«"]*['‘`]/.test(w)) return w;
      return w.replace(/([oOgG])['’`´ʻʼ‘]/g, '$1‘').replace(/([A-Za-z‘])['`´ʻʼ](?=[A-Za-z])/g, '$1’');
    }).join('');
  }

  function I() { return window.PLATFORMA_ICH; }
  function ombor() { return 'platforma-maqola-' + (I().DB.joriy || ''); }
  function yangi() { var S = I().S; return { til: 'uz', mavzu: '', muallif: S && S.ism || '', joy: '', rahbar: '', annot: '', kalit: '', kirish: '', usul: '', natija: '', xulosa: '', manba: '', qadam: 1, lid: '', uslub: 'gost', yozuv: [], sozlama: { shrift: 14, oraliq: 1.5, hoshiya: 'standart', raqam: true } }; }
  var MATN_KALIT = ['mavzu', 'muallif', 'joy', 'rahbar', 'annot', 'kalit', 'kirish', 'usul', 'natija', 'xulosa', 'manba'];
  var TUR_KALIT = ['muallif', 'nomi', 'shahar', 'nashriyot', 'yil', 'bet', 'jurnal', 'son', 'jild', 'doi', 'url'];
  /* Saqlangan yoki fayldan kelgan qiymatlar: faqat kutilgan turdagilari olinadi */
  function tozala(m, s) {
    if (s && typeof s === 'object') {
      MATN_KALIT.forEach(function (k) { if (typeof s[k] === 'string') m[k] = s[k]; });
      if (['uz', 'ru', 'en'].indexOf(s.til) >= 0) m.til = s.til;
      if (s.qadam >= 1 && s.qadam <= 8 && s.qadam % 1 === 0) m.qadam = s.qadam;
      if (typeof s.lid === 'string' && /^l[0-9a-z]{4,30}$/.test(s.lid)) m.lid = s.lid;
      if (['gost', 'apa', 'ieee'].indexOf(s.uslub) >= 0) m.uslub = s.uslub;
      if (Array.isArray(s.yozuv)) m.yozuv = s.yozuv.slice(0, 80).map(function (y) {
        if (!y || ['kitob', 'jurnal', 'sayt'].indexOf(y.tur) < 0 || typeof y.matn !== 'string' || !y.v || typeof y.v !== 'object') return null;
        var v = {}; TUR_KALIT.forEach(function (k) { if (typeof y.v[k] === 'string') v[k] = y.v[k]; });
        return { tur: y.tur, v: v, matn: y.matn };
      }).filter(Boolean);
      var z = s.sozlama;
      if (z && typeof z === 'object') {
        if (z.shrift === 12 || z.shrift === 14) m.sozlama.shrift = z.shrift;
        if (z.oraliq === 1 || z.oraliq === 1.15 || z.oraliq === 1.5) m.sozlama.oraliq = z.oraliq;
        if (['standart', 'tor', 'teng'].indexOf(z.hoshiya) >= 0) m.sozlama.hoshiya = z.hoshiya;
        if (typeof z.raqam === 'boolean') m.sozlama.raqam = z.raqam;
      }
    }
    return m;
  }
  function oqi() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(ombor())); } catch (e) {}
    return tozala(yangi(), s);
  }
  function yoz(m) {
    if (!m.lid && yozilganmi(m)) m.lid = 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    var ozgardi = !mazmuniBir(oqi(), m);
    try { localStorage.setItem(ombor(), JSON.stringify(m)); if (ozgardi) localStorage.setItem(kirKalit(), '1'); } catch (e) { return false; }
    if (m.lid) { clearTimeout(sinxVaqt); sinxVaqt = setTimeout(flush, 1500); }
    return true;
  }

  /* ---------- Loyihalar ----------
     Har qoralama «Loyihalarim»ga ham yoziladi. Profil bo‘lsa, profilda saqlanadi: to‘liq platformada kabinet orqali bulutga ham boradi. */
  var sinxVaqt = null, joyYoq = false;
  /* «kir» belgisi: qoralama shu qurilmada o‘zgartirilgan. Belgisiz qoralama boshqa qurilmadan kelgan yangi matn ustiga yozilmaydi */
  function kirKalit() { return ombor() + '-kir'; }
  function kir() { try { return !!localStorage.getItem(kirKalit()); } catch (e) { return true; } }
  function toza() { try { localStorage.removeItem(kirKalit()); } catch (e) {} }
  function yangila() {
    if (kir()) return;
    var m = oqi(), e = m.lid && loyihaOl()[m.lid];
    if (!e || e.ochirildi || !e.m) return;
    var y = tozala(yangi(), e.m); if (mazmuniBir(y, m)) return;
    y.lid = m.lid; y.qadam = m.qadam;
    try { localStorage.setItem(ombor(), JSON.stringify(y)); } catch (x) {}
  }
  function profilda() { var X = I(); return X.S && X.S !== X.BOSH; }
  function loyihaOl() {
    var l;
    if (profilda()) l = I().S.loyihalar;
    else { try { l = JSON.parse(localStorage.getItem('platforma-maqola-loyihalar')); } catch (e) {} }
    return l && typeof l === 'object' ? l : {};
  }
  function loyihaYoz(l) {
    if (profilda()) { I().S.loyihalar = l; I().saqla(); }
    else { try { localStorage.setItem('platforma-maqola-loyihalar', JSON.stringify(l)); } catch (e) { return false; } }
    return true;
  }
  function mazmuniBir(a, b) { var x = {}, y = {}, k; for (k in a) if (k !== 'qadam') x[k] = a[k]; for (k in b) if (k !== 'qadam') y[k] = b[k]; return JSON.stringify(x) === JSON.stringify(y); }
  /* Joriy qoralamani loyihalarga yozadi. Joy yetmasa false */
  function flush() {
    clearTimeout(sinxVaqt); sinxVaqt = null;
    var m = oqi(); if (!m.lid || !yozilganmi(m) || !kir()) return true;
    var l = loyihaOl(), e = l[m.lid];
    if (e && !e.ochirildi && e.m && mazmuniBir(e.m, m)) { toza(); return true; }
    var y = {}, k; for (k in l) y[k] = l[k];
    y[m.lid] = { v: Date.now(), m: m };
    var faol = Object.keys(y).filter(function (k) { return !y[k].ochirildi; }).length;
    var uz = JSON.stringify(y).length;
    /* bulutdagi kabinet hajmi cheklangan */
    joyYoq = e && !e.ochirildi ? uz > 130000 : faol > 20 || uz > 100000;
    if (joyYoq || !loyihaYoz(y)) return false;
    toza();
    return true;
  }
  function loyihalar() {
    var l = loyihaOl();
    return Object.keys(l).filter(function (k) { return l[k] && !l[k].ochirildi && l[k].m; }).map(function (k) { return { id: k, v: +l[k].v || 0, m: tozala(yangi(), l[k].m) }; }).sort(function (a, b) { return b.v - a.v; });
  }
  function ochirLoyiha(id) {
    var l = loyihaOl(), y = {}, k; for (k in l) y[k] = l[k];
    y[id] = { v: Date.now(), ochirildi: 1 };
    loyihaYoz(y);
    if (oqi().lid === id) { try { localStorage.removeItem(ombor()); } catch (e) {} toza(); }
  }
  function ochLoyiha(id) {
    flush();
    var e = loyihaOl()[id]; if (!e || e.ochirildi || !e.m) return false;
    var m = tozala(yangi(), e.m); m.lid = id;
    try { localStorage.setItem(ombor(), JSON.stringify(m)); } catch (x) { return false; }
    toza();
    return true;
  }
  /* Yangi loyiha (mavzu yoki qolip bilan). Avvalgisi «Loyihalarim»da qoladi */
  function yangiLoyiha(maydonlar) {
    if (!flush()) return false;
    var m = yangi(); for (var k in maydonlar || {}) if (k in m) m[k] = maydonlar[k];
    m = tozala(yangi(), m);
    try { localStorage.removeItem(ombor()); } catch (e) {}
    yoz(m); flush();
    return true;
  }
  window.addEventListener('pagehide', function () { if (sinxVaqt) flush(); });
  window.addEventListener('hashchange', function () { if (sinxVaqt) flush(); });

  /* ---------- Hisoblar ---------- */
  function sozSon(s) { var l = String(s || '').trim().split(/\s+/).filter(function (x) { return /[0-9A-Za-z\u00C0-\u024F\u0400-\u04FF]/.test(x); }); return l.length; }
  function kalitlar(s) { return String(s || '').split(/[,;\n]+/).map(function (x) { return x.trim().replace(/\.+$/, ''); }).filter(Boolean); }
  function manbalar(s) { return String(s || '').split(/\n+/).map(function (x) { return x.trim().replace(/^(\[\d+\]|\d+\s*[.)])\s*/, ''); }).filter(Boolean); }
  /* Matndagi havola raqamlari: [1], [2, 45-b.], [1; 3], [1, 2], [2–4] */
  function havolalar(matn) {
    var r = {}, re = /\[([^\[\]]{1,60})\]/g, x;
    while ((x = re.exec(matn))) {
      x[1].split(';').forEach(function (q) {
        q = q.trim();
        var o = q.match(/^(\d{1,3})\s*[-–—]\s*(\d{1,3})$/);
        if (o && +o[2] >= +o[1] && +o[2] - +o[1] < 50) { for (var n = +o[1]; n <= +o[2]; n++) r[n] = 1; return; }
        if (/^\d{1,3}(\s*,\s*\d{1,3})*$/.test(q)) { q.split(',').forEach(function (n) { r[+n] = 1; }); return; }
        var b = q.match(/^(\d{1,3})\s*,/); if (b) r[+b[1]] = 1; /* [2, 45-b.] — faqat manba raqami */
      });
    }
    return Object.keys(r).map(Number).sort(function (a, b) { return a - b; });
  }

  /* Tekshiruv: [holat (1 — yaxshi, 0 — e’tibor bering), matn, qadam] */
  function tekshir(m) {
    var r = [], n;
    function q(ok, matn, qadam) { r.push([ok ? 1 : 0, matn, qadam]); }
    n = sozSon(m.mavzu);
    q(n >= 3 && n <= 15, T(!n ? 'Sarlavha yo‘q' : n < 3 ? 'Sarlavha juda qisqa' : n > 15 ? 'Sarlavha uzun: 15 so‘zdan oshmasa yaxshi' : 'Sarlavha yozilgan'), 1);
    var mu = m.muallif.trim() && m.joy.trim();
    q(mu, T(mu ? 'Muallif ma’lumoti yozilgan' : 'Muallif yoki o‘qish (ish) joyi yozilmagan'), 1);
    function bolim(k, nom, qadam) {
      var s = sozSon(m[k]), h = HAJM[k];
      if (!s) q(false, T('{0}: bo‘sh', T(nom)), qadam);
      else if (s < h[0]) q(false, T('{0}: juda qisqa ({1} so‘z)', T(nom), s), qadam);
      else if (h[1] && s > h[1] + 50) q(false, T('{0}: juda uzun ({1} so‘z)', T(nom), s), qadam);
      else q(true, T('{0}: yozilgan', T(nom)), qadam);
    }
    function boshJoy(k, nom, qadam) { var b = String(m[k]).match(/\[(?!\s*\d)[^\[\]\n]{1,80}\]/g); if (b) q(false, T('{0}: to‘ldirilmagan [..] joylari bor ({1} ta)', T(nom), b.length), qadam); }
    boshJoy('mavzu', 'Sarlavha', 1); boshJoy('annot', 'Annotatsiya', 2); boshJoy('kalit', 'Kalit so‘zlar', 3); boshJoy('kirish', 'Kirish qismi', 4); boshJoy('usul', 'Usullar', 5); boshJoy('natija', 'Natijalar', 6); boshJoy('xulosa', 'Xulosa', 7);
    bolim('annot', 'Annotatsiya', 2);
    n = kalitlar(m.kalit).length;
    q(n >= 3, n >= 3 ? T('Kalit so‘zlar: {0} ta', n) : T('Kalit so‘zlar kam: {0} ta', n), 3);
    bolim('kirish', 'Kirish qismi', 4);
    bolim('usul', 'Usullar', 5);
    bolim('natija', 'Natijalar', 6);
    bolim('xulosa', 'Xulosa', 7);
    var man = manbalar(m.manba).length;
    q(man >= 3, man >= 3 ? T('Adabiyotlar: {0} ta', man) : T('Adabiyotlar kam: {0} ta', man), 8);
    var tana = [m.annot, m.kirish, m.usul, m.natija, m.xulosa].join('\n'), h = havolalar(tana);
    if (m.uslub === 'apa') {
      if (h.length) q(false, T('APA uslubida matnda [1] emas, (Familiya, yil) yoziladi'), 4);
      var past = tana.toLocaleLowerCase('en-US');
      manbalar(m.manba).forEach(function (x) {
        var y = yozuvTop(m, x); if (!y) return;
        if (past.indexOf(havolaKalit(y.v)) < 0) q(false, T('{0} manbasiga matnda havola yo‘q', matndagiHavola(y.v, m.til)), 4);
      });
    } else if (man && !h.length) q(false, T('Matnda hech qaysi manbaga havola yo‘q'), 4);
    else if (h.length) {
      var ortiq = h.filter(function (x) { return x < 1 || x > man; }), yoq = [];
      for (var i = 1; i <= man; i++) if (h.indexOf(i) < 0) yoq.push(i);
      if (ortiq.length) q(false, T('[{0}] matnda bor, lekin ro‘yxatda bunday manba yo‘q', ortiq.join(', ')), 8);
      if (yoq.length) q(false, T('{0}-manbaga matnda havola yo‘q', yoq.join(', ')), 8);
      if (!ortiq.length && !yoq.length) q(true, T('Havolalar ro‘yxatga mos'), 8);
    }
    takrorManba(manbalar(m.manba)).forEach(function (t) { q(false, T('{0}- va {1}-manba takrorlangan', t[0], t[1]), 8); });
    takrorGap(m).slice(0, 5).forEach(function (t) { q(false, T('Takror gap: «{0}…»', t[0]), t[1]); });
    return r;
  }
  function takrorManba(l) {
    var bor = {}, r = [];
    l.forEach(function (x, i) {
      var doi = (x.match(/10\.\d{4,9}\/[^\s,;]+/) || [''])[0].replace(/[.)]+$/, '').toLowerCase();
      var k = x.toLocaleLowerCase('en-US').replace(/\(murojaat sanasi[^)]*\)/g, '').replace(/[^0-9a-z\u00c0-\u024f\u0400-\u04ff]+/g, '');
      var oldin = bor[k] !== undefined ? bor[k] : doi && bor['doi:' + doi] !== undefined ? bor['doi:' + doi] : undefined;
      if (oldin !== undefined) r.push([oldin + 1, i + 1]); else { bor[k] = i; if (doi) bor['doi:' + doi] = i; }
    });
    return r;
  }
  /* Bir xil gap ikki marta yozilganmi (kamida 5 so‘zli gaplar) → [boshi, qadam] */
  function takrorGap(m) {
    var bor = {}, r = [];
    [['annot', 2], ['kirish', 4], ['usul', 5], ['natija', 6], ['xulosa', 7]].forEach(function (b) {
      String(m[b[0]]).split(/(?:[.!?…]+\s+|\n+)/).forEach(function (g) {
        var soz = g.trim().split(/\s+/); if (soz.length < 5) return;
        var k = g.toLocaleLowerCase('en-US').replace(/[‘’ʻʼ`']/g, '').replace(/[^0-9a-z\u00c0-\u024f\u0400-\u04ff]+/g, ' ').trim();
        if (bor[k] === 1) { r.push([soz.slice(0, 5).join(' '), b[1]]); bor[k] = 2; }
        else if (!bor[k]) bor[k] = 1;
      });
    });
    return r;
  }

  /* ---------- Hujjat tarkibi (Word va ekrandagi ko‘rinish bir xil manbadan) ----------
     Har xatboshi: { t: matn, b: qalin boshlanma, u: uslub } — uslub: sarlavha | muallif | matn | bolim | royxat */
  function hujjat(m) {
    var N = BOSH_NOM[m.til] || BOSH_NOM.uz, p = [];
    function ab(s) { return String(s || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
    if (m.mavzu.trim()) p.push({ t: m.mavzu.trim().replace(/\s+/g, ' ').toLocaleUpperCase(m.til === 'uz' ? 'en-US' : m.til), u: 'sarlavha' });
    if (m.muallif.trim()) p.push({ t: m.muallif.trim(), u: 'muallif' });
    if (m.joy.trim()) p.push({ t: m.joy.trim(), u: 'muallif' });
    if (m.rahbar.trim()) p.push({ t: N.rahbar + ': ' + m.rahbar.trim(), u: 'muallif' });
    var a = ab(m.annot); if (a.length) p.push({ b: N.annot + '. ', t: a.join(' '), u: 'matn' });
    var k = kalitlar(m.kalit); if (k.length) p.push({ b: N.kalit + ': ', t: k.join(', ') + '.', u: 'matn' });
    ['kirish', 'usul', 'natija', 'xulosa'].forEach(function (x) {
      var l = ab(m[x]); if (!l.length) return;
      p.push({ t: N[x], u: 'bolim' });
      l.forEach(function (s) { p.push({ t: s, u: 'matn' }); });
    });
    var man = manbalar(m.manba);
    if (m.uslub === 'apa') man = man.slice().sort(function (a, b) { return a.localeCompare(b, m.til); });
    if (man.length) { p.push({ t: N.manba, u: 'bolim' }); man.forEach(function (s, i) { p.push({ t: (m.uslub === 'apa' ? '' : m.uslub === 'ieee' ? '[' + (i + 1) + '] ' : (i + 1) + '. ') + s, u: 'royxat' }); }); }
    if (m.til === 'uz') p.forEach(function (x) { x.t = tutuq(x.t); });
    return p;
  }

  /* ---------- .docx yasash (kutubxonasiz: siqilmagan ZIP + WordprocessingML) ---------- */
  function xml(s) { return String(s).replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function yugur(t, qalin, kursiv) { return '<w:r>' + (qalin || kursiv ? '<w:rPr>' + (qalin ? '<w:b/><w:bCs/>' : '') + (kursiv ? '<w:i/><w:iCs/>' : '') + '</w:rPr>' : '') + '<w:t xml:space="preserve">' + xml(t) + '</w:t></w:r>'; }
  function xatboshi(p) {
    var pr = { sarlavha: '<w:spacing w:after="240"/><w:ind w:firstLine="0"/><w:jc w:val="center"/>', muallif: '<w:ind w:firstLine="0"/><w:jc w:val="right"/>', bolim: '<w:keepNext/><w:spacing w:before="240" w:after="120"/><w:ind w:firstLine="0"/><w:jc w:val="center"/>', royxat: '<w:ind w:left="567" w:hanging="567"/><w:jc w:val="both"/>', matn: '<w:jc w:val="both"/>' }[p.u];
    var ich = p.u === 'sarlavha' || p.u === 'bolim' ? yugur(p.t, true) : p.u === 'muallif' ? yugur(p.t, false, true) : (p.b ? yugur(p.b, true) : '') + yugur(p.t);
    return '<w:p><w:pPr>' + pr + '</w:pPr>' + ich + '</w:p>';
  }
  var CRC = (function () { var t = [], n, c, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(a) { var c = 0xffffffff; for (var i = 0; i < a.length; i++) c = CRC[(c ^ a[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
  function zip(fayllar) {
    var en = new TextEncoder(), qism = [], mark = [], joy = 0, d = new Date();
    var vaqt = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, sana = (d.getFullYear() - 1980) << 9 | (d.getMonth() + 1) << 5 | d.getDate();
    function bosh(uz) { var b = new Uint8Array(uz), v = new DataView(b.buffer); return { b: b, v: v }; }
    fayllar.forEach(function (f) {
      var nom = en.encode(f[0]), ich = en.encode(f[1]), crc = crc32(ich);
      var l = bosh(30); l.v.setUint32(0, 0x04034b50, true); l.v.setUint16(4, 20, true); l.v.setUint16(6, 0x800, true); l.v.setUint16(10, vaqt, true); l.v.setUint16(12, sana, true); l.v.setUint32(14, crc, true); l.v.setUint32(18, ich.length, true); l.v.setUint32(22, ich.length, true); l.v.setUint16(26, nom.length, true);
      var c = bosh(46); c.v.setUint32(0, 0x02014b50, true); c.v.setUint16(4, 20, true); c.v.setUint16(6, 20, true); c.v.setUint16(8, 0x800, true); c.v.setUint16(12, vaqt, true); c.v.setUint16(14, sana, true); c.v.setUint32(16, crc, true); c.v.setUint32(20, ich.length, true); c.v.setUint32(24, ich.length, true); c.v.setUint16(28, nom.length, true); c.v.setUint32(42, joy, true);
      qism.push(l.b, nom, ich); mark.push(c.b, nom); joy += 30 + nom.length + ich.length;
    });
    var uz = mark.reduce(function (s, x) { return s + x.length; }, 0), o = bosh(22);
    o.v.setUint32(0, 0x06054b50, true); o.v.setUint16(8, fayllar.length, true); o.v.setUint16(10, fayllar.length, true); o.v.setUint32(12, uz, true); o.v.setUint32(16, joy, true);
    return qism.concat(mark, [o.b]);
  }
  var DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  /* Standart: Times New Roman 14, qator oralig‘i 1,5, abzas 1,25 sm; A4, hoshiya: chap 3 sm, o‘ng 1,5 sm, tepa-past 2 sm */
  var HOSHIYA = { standart: [1134, 850, 1134, 1701], tor: [1134, 567, 1134, 1701], teng: [1134, 1134, 1134, 1134] };
  var W_NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
  var XH = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  /* tana — <w:body> ichidagi XML; soz — {shrift, oraliq, hoshiya, raqam}; uslublar — qo‘shimcha <w:style> */
  function docxTuzi(tana, soz, til, uslublar) {
    var lang = { uz: 'uz-Latn-UZ', ru: 'ru-RU', en: 'en-US' }[til] || 'uz-Latn-UZ', h = HOSHIYA[soz.hoshiya] || HOSHIYA.standart;
    var R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/', CT = 'application/vnd.openxmlformats-officedocument.wordprocessingml.';
    var f = [
      ['[Content_Types].xml', XH + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="' + CT + 'document.main+xml"/><Override PartName="/word/styles.xml" ContentType="' + CT + 'styles+xml"/>' + (soz.raqam ? '<Override PartName="/word/footer1.xml" ContentType="' + CT + 'footer+xml"/>' : '') + '</Types>'],
      ['_rels/.rels', XH + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + R + 'officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/_rels/document.xml.rels', XH + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + R + 'styles" Target="styles.xml"/>' + (soz.raqam ? '<Relationship Id="rId2" Type="' + R + 'footer" Target="footer1.xml"/>' : '') + '</Relationships>'],
      ['word/styles.xml', XH + '<w:styles ' + W_NS + '><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman"/><w:sz w:val="' + soz.shrift * 2 + '"/><w:szCs w:val="' + soz.shrift * 2 + '"/><w:lang w:val="' + lang + '"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="' + Math.round(soz.oraliq * 240) + '" w:lineRule="auto"/><w:ind w:firstLine="709"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>' + (uslublar || '') + '</w:styles>'],
      ['word/document.xml', XH + '<w:document ' + W_NS + '><w:body>' + tana + '<w:sectPr>' + (soz.raqam ? '<w:footerReference w:type="default" r:id="rId2"/>' : '') + '<w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="' + h[0] + '" w:right="' + h[1] + '" w:bottom="' + h[2] + '" w:left="' + h[3] + '" w:header="708" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>']
    ];
    if (soz.raqam) f.push(['word/footer1.xml', XH + '<w:ftr ' + W_NS + '><w:p><w:pPr><w:ind w:firstLine="0"/><w:jc w:val="center"/></w:pPr><w:fldSimple w:instr=" PAGE "><w:r><w:t>1</w:t></w:r></w:fldSimple></w:p></w:ftr>']);
    return f;
  }
  function docxQism(m) { return docxTuzi(hujjat(m).map(xatboshi).join(''), m.sozlama, m.til); }
  function faylNomi(m) { return (m.mavzu.trim().replace(/[‘’ʻʼ`']/g, '').replace(/[^0-9A-Za-z\u0400-\u04FF]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 60) || 'maqola') + '.docx'; }
  function faylYukla(b, nom) {
    var a = document.createElement('a'), u = URL.createObjectURL(b);
    a.href = u; a.download = nom; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
  }
  function yuklab(m) { faylYukla(new Blob(zip(docxQism(m)), { type: DOCX }), faylNomi(m)); }
  function ilovaIchida() { return !!window.TelegramWebviewProxy || /Instagram|FBAN|FBAV|Telegram/i.test(navigator.userAgent); }
  function oddiyMatn(m) { return hujjat(m).map(function (p) { return (p.u === 'bolim' ? '\n' : '') + (p.b || '') + p.t; }).join('\n'); }
  function nusxala(matn, tayyor) {
    function eski() {
      var a = document.createElement('textarea'); a.value = matn; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); tayyor(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(matn).then(function () { tayyor(true); }, eski); else eski();
  }

  /* ---------- Tayyor qoliplar ----------
     {…} — o‘quvchi to‘ldiradigan bo‘sh joy (ichidagi so‘z — misol). Qoliplar maqola tilida chiqadi. */
  var QOLIP = {
    uz: {
      mavzu: ['{uyqu vaqti}ning {talabalar diqqati}ga ta’siri', '{boshlang‘ich sinf}da {o‘yinli topshiriqlar}dan foydalanish', '{o‘qish savodxonligi}ni oshirish yo‘llari ({5-sinf} misolida)', '{asar yoki davr}da {qaysi mavzu} masalasi'],
      annot: ['Maqolada {mavzu} masalasi o‘rganilgan.', 'Buning uchun {qanday usul} qo‘llanildi.', 'Natijada {nima} aniqlandi.', 'Xulosalar {kimlar} uchun foydali bo‘lishi mumkin.'],
      kalit: ['{asosiy tushuncha}, {ikkinchi tushuncha}, {kim yoki qayerda}, {usul}, {fan nomi}'],
      kirish: ['Bugungi kunda {nima} muhim masalalardan biri hisoblanadi, chunki {sababi}.', '{muallif} bu masalani o‘rganib, {fikri} deb ta’kidlaydi [{manba raqami}].', 'Biroq {nima} yetarlicha o‘rganilmagan.', 'Ishning maqsadi — {nima}ni aniqlash.', 'Shu maqsadda quyidagi savol qo‘yildi: {savol}?'],
      usul: ['Tadqiqotda {qaysi usul} usulidan foydalanildi.', 'Unda {nechta} nafar {kimlar} qatnashdi.', 'Ma’lumotlar {muddat} davomida {qaysi joy}da yig‘ildi.', '{nimalar} tahlil qilindi va o‘zaro taqqoslandi.'],
      natija: ['Tadqiqot natijasida {nima} aniqlandi.', '{birinchi guruh} {necha}% ni, {ikkinchi guruh} esa {necha}% ni tashkil etdi.', 'Bu holat {sababi} bilan izohlanadi.', 'Olingan natija {muallif} fikriga mos keladi [{manba raqami}].', 'Shu bilan birga, {nima} tadqiqotning cheklovi hisoblanadi.'],
      xulosa: ['Xulosa qilib aytganda, {asosiy natija}.', 'Demak, {savolga javob}.', '{kimlar}ga {nima qilish} tavsiya etiladi.', 'Kelgusida {nima}ni o‘rganish maqsadga muvofiq.']
    },
    ru: {
      mavzu: ['Влияние {чего} на {что}', 'Использование {чего} на уроках {какого предмета}', 'Пути улучшения {чего} (на примере {чего})', 'Тема {какая} в {произведении или эпохе}'],
      annot: ['В статье рассматривается вопрос: {какой}.', 'Для этого использованы следующие методы: {какие}.', 'В результате установлено, что {что}.', 'Выводы могут быть полезны {кому}.'],
      kalit: ['{главное понятие}, {второе понятие}, {кто или где}, {метод}, {предмет}'],
      kirish: ['Сегодня {что} является одной из важных проблем, поскольку {почему}.', '{автор} отмечает, что {мысль} [{номер источника}].', 'Однако вопрос о том, {какой}, изучен недостаточно.', 'Цель работы — {изучить, выяснить что}.', 'В работе поставлен следующий вопрос: {вопрос}?'],
      usul: ['В исследовании использован метод: {какой}.', 'Число участников: {сколько} ({кто}).', 'Данные собраны за {срок}, место: {где}.', 'Проанализированы и сопоставлены: {что}.'],
      natija: ['В ходе исследования установлено, что {что}.', '{первая группа}: {сколько}%, {вторая группа}: {сколько}%.', 'Это объясняется тем, что {почему}.', 'Полученный результат согласуется с выводами автора {кто} [{номер источника}].', 'Ограничение исследования: {какое}.'],
      xulosa: ['Таким образом, {главный результат}.', 'Следовательно, {ответ на вопрос}.', '{кому} рекомендуется {что делать}.', 'В дальнейшем целесообразно изучить {что}.']
    },
    en: {
      mavzu: ['The effect of {what} on {what}', 'Using {what} in {subject} lessons', 'Ways to improve {what}: the case of {where}', '{theme} in {work or period}'],
      annot: ['This article examines {topic}.', 'The study used {methods}.', 'The results show that {finding}.', 'The findings may be useful for {whom}.'],
      kalit: ['{main concept}, {second concept}, {who or where}, {method}, {subject}'],
      kirish: ['Today {what} is an important issue because {reason}.', '{author} argues that {idea} [{source number}].', 'However, {what} has not been studied enough.', 'The aim of this study is to {aim}.', 'The study asks the following question: {question}?'],
      usul: ['The study used {method}.', 'The participants were {number} {people}.', 'The data were collected over {period} at {place}.', 'The following were analysed and compared: {material}.'],
      natija: ['The study found that {result}.', '{first group} made up {number}% and {second group} {number}%.', 'This can be explained by {reason}.', 'This result agrees with {author} [{source number}].', 'A limitation of this study is {limitation}.'],
      xulosa: ['In conclusion, {main result}.', 'Therefore, {answer}.', 'We recommend that {whom} {do what}.', 'Future research could examine {what}.']
    }
  };
  /* Qolip + to‘ldirilgan joylar → tayyor gap. Bo‘sh joy qolsa — null. */
  function qolipMatn(q, v, til, kichik) {
    var bol = q.split(/\{[^}]*\}/), r = bol[0];
    for (var i = 1; i < bol.length; i++) {
      var x = String(v[i - 1] || '').trim().replace(/\s+/g, ' '), keyin = bol[i];
      if (!/^\s/.test(keyin)) x = x.replace(/[.!?,;]+$/, ''); /* «Aliyev B.» dagi nuqta gap o‘rtasida qoladi */
      if (!x) return null;
      if (til === 'uz' && /^ga(\s|$)/.test(keyin)) { if (/k$/i.test(x)) keyin = 'ka' + keyin.slice(2); else if (/q$/i.test(x)) keyin = 'qa' + keyin.slice(2); }
      r += x + keyin;
    }
    return kichik ? r : r.charAt(0).toLocaleUpperCase(til === 'uz' ? 'en-US' : til) + r.slice(1);
  }
  /* Qolip ichidagi matn; bo‘sh joylar belgilab ko‘rsatiladi */
  function qolipYozuv(q) { var X = I(); return q.split(/(\{[^}]*\})/).map(function (b) { return b.charAt(0) === '{' ? '<mark>' + X.esc(b.slice(1, -1)) + '</mark>' : X.esc(b); }).join(''); }
  function qolipKorinish(q, v) { var i = 0; return q.replace(/\{[^}]*\}/g, function () { return String(v[i++] || '').trim() || '______'; }); }
  function qoliplar(m, k) {
    var X = I(), l = (QOLIP[m.til] || QOLIP.uz)[k];
    return '<details class="mq-qoliplar" data-qolip="' + k + '"><summary>💡 ' + T('Qoliplar: bosib, bo‘sh joyni to‘ldiring') + '</summary><p class="mq-qizoh">' + T('Gapni tanlang, bo‘sh joylarni to‘ldiring va «Matnga qo‘shish»ni bosing.') + '</p><ul>' +
      l.map(function (q, j) {
        var joylar = q.match(/\{[^}]*\}/g) || [];
        return '<li lang="' + m.til + '"><button type="button" class="mq-q-tanla" aria-expanded="false">' + qolipYozuv(q) + '</button><div class="mq-q-forma" hidden>' +
          joylar.map(function (b, i) { var y = X.esc(b.slice(1, -1)); return '<label class="mq-kichik"><span>' + (i + 1) + '. ' + y + '</span><input type="text" class="mq-bosh-joy" placeholder="' + y + '" autocomplete="off" enterkeyhint="' + (i < joylar.length - 1 ? 'next' : 'done') + '"></label>'; }).join('') +
          '<p class="mq-q-korinish">' + X.esc(qolipKorinish(q, [])) + '</p><button type="button" class="tugma mq-q-tugma" data-j="' + j + '">' + T(k === 'mavzu' ? 'Qo‘yish' : 'Matnga qo‘shish') + '</button></div><span class="mq-q-xabar" role="status"></span></li>';
      }).join('') + '</ul></details>';
  }
  function qolipUla(m, saqla) {
    Array.prototype.forEach.call(document.querySelectorAll('.mq-qoliplar'), function (d) {
      var k = d.getAttribute('data-qolip'), l = (QOLIP[m.til] || QOLIP.uz)[k];
      function qiymat(li) { return Array.prototype.map.call(li.querySelectorAll('input'), function (i) { return i.value; }); }
      d.addEventListener('input', function (e) {
        if (!e.target.classList.contains('mq-bosh-joy')) return;
        e.target.classList.remove('xato');
        var li = e.target.closest('li');
        li.querySelector('.mq-q-korinish').textContent = qolipKorinish(l[+li.querySelector('.mq-q-tugma').getAttribute('data-j')], qiymat(li));
      });
      d.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' || !e.target.classList.contains('mq-bosh-joy')) return;
        e.preventDefault();
        var li = e.target.closest('li'), j = Array.prototype.slice.call(li.querySelectorAll('input')), n = j[j.indexOf(e.target) + 1];
        if (n) n.focus(); else li.querySelector('.mq-q-tugma').click();
      });
      d.addEventListener('click', function (e) {
        var t = e.target.closest('.mq-q-tanla');
        if (t) {
          var och = t.getAttribute('aria-expanded') !== 'true';
          Array.prototype.forEach.call(d.querySelectorAll('li'), function (li) { li.querySelector('.mq-q-tanla').setAttribute('aria-expanded', 'false'); li.querySelector('.mq-q-forma').hidden = true; li.querySelector('.mq-q-xabar').textContent = ''; });
          if (och) { t.setAttribute('aria-expanded', 'true'); var f = t.parentNode.querySelector('.mq-q-forma'); f.hidden = false; var bi = f.querySelector('input'); if (bi) bi.focus(); }
          return;
        }
        var b = e.target.closest('.mq-q-tugma'); if (!b) return;
        var li = b.closest('li'), joylar = li.querySelectorAll('input'), x = li.querySelector('.mq-q-xabar'), q = l[+b.getAttribute('data-j')];
        var g = qolipMatn(q, qiymat(li), m.til, k === 'kalit');
        if (g === null) { Array.prototype.forEach.call(joylar, function (i) { i.classList.toggle('xato', !i.value.trim()); }); x.textContent = T('Avval bo‘sh joylarni to‘ldiring.'); return; }
        var el = document.getElementById('mq-' + k), bor = el.value.replace(/\s+$/, '');
        el.value = k === 'mavzu' ? g : k === 'kalit' ? (bor ? bor.replace(/[,;.]+$/, '') + ', ' : '') + g : (bor ? bor + ' ' : '') + g;
        m[k] = el.value; saqla(); son(m, k); boy(el);
        Array.prototype.forEach.call(joylar, function (i) { i.value = ''; });
        li.querySelector('.mq-q-korinish').textContent = qolipKorinish(q, []);
        li.querySelector('.mq-q-forma').hidden = true; li.querySelector('.mq-q-tanla').setAttribute('aria-expanded', 'false');
        x.textContent = T('Qo‘shildi ✓ Yuqoridagi matnni o‘qib chiqing.');
      });
    });
  }
  /* Telegram/Instagram ichidagi brauzerda fayl yuklanmasligi mumkin: Chrome’ga yo‘l ko‘rsatamiz */
  function manzil() { return location.protocol + '//' + location.host + location.pathname + '?bolim=maqola'; }
  function ichOgoh(matn) {
    if (!ilovaIchida()) return '';
    var andr = /Android/i.test(navigator.userAgent);
    return '<section class="mq-ogoh"><h2>' + T('Siz saytni Telegram yoki Instagram ichida ochgansiz') + '</h2><p>' + matn + '</p><div class="mq-ogoh-t">' +
      (andr ? '<a class="tugma" href="intent://' + I().esc(location.host + location.pathname) + '?bolim=maqola#Intent;scheme=https;package=com.android.chrome;end">' + T('Chrome’da ochish') + '</a>' : '') +
      '<button type="button" class="tugma ikkinchi" data-havola>' + T('Havolani nusxalash') + '</button></div><p class="mq-xabar" role="status"></p></section>';
  }
  function ogohUla() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-havola]'), function (b) {
      b.addEventListener('click', function () { nusxala(manzil(), function (ok) { b.closest('.mq-ogoh').querySelector('.mq-xabar').textContent = ok ? T('Havola nusxalandi ✓ Uni Chrome’ga qo‘ying.') : manzil(); }); });
    });
  }
  function nimaQiladi() {
    return '<section class="mq-nima"><h2>' + T('Bu sahifa nima qiladi?') + '</h2><ol><li>' + T('Har qadamda katta maydonga maqolangizni o‘zingiz yozasiz.') + '</li><li>' + T('Qiynalsangiz, maydon ostidagi tayyor qoliplardagi bo‘sh joyni to‘ldirasiz.') + '</li><li>' + T('Oxirida Word fayl olasiz.') + '</li></ol><p>' + T('Maqolani sizning o‘rningizga yozmaydi: fikr va natija sizniki. Rasmiy antiplagiat emas, faqat dastlabki tekshiruv bor.') + '</p></section>';
  }

  /* ---------- Sahifalar ---------- */
  function maydon(m, k, yorliq, tur, qosh) {
    var X = I(), id = 'mq-' + k;
    return '<div class="mq-maydon"><label for="' + id + '">' + T(yorliq) + '</label>' +
      (tur === 'matn' ? '<textarea id="' + id + '" data-k="' + k + '" rows="' + (qosh || 10) + '" placeholder="' + X.esc(T('Shu yerga o‘zingiz yozing…')) + '">' + X.esc(m[k]) + '</textarea><div class="mq-ostida"><span class="mq-saqlandi" role="status">' + T('Yozganingiz o‘zi saqlanadi.') + '</span><small class="mq-son" data-son="' + k + '"></small></div>'
        : '<input id="' + id + '" data-k="' + k + '" type="text" value="' + X.esc(m[k]) + '" placeholder="' + X.esc(T(qosh || 'Shu yerga o‘zingiz yozing…')) + '"' + ' autocomplete="off">') + '</div>';
  }
  var MANBA_MAYDON = {
    kitob: [['muallif', 'Muallif (masalan: Karimov A.)'], ['nomi', 'Nomi'], ['shahar', 'Shahar'], ['nashriyot', 'Nashriyot'], ['yil', 'Yil'], ['bet', 'Betlar soni']],
    jurnal: [['muallif', 'Muallif (masalan: Karimov A.)'], ['nomi', 'Nomi'], ['jurnal', 'Jurnal nomi'], ['yil', 'Yil'], ['jild', 'Jild (tom)'], ['son', 'Jurnal soni (№)'], ['bet', 'Betlari (masalan: 15–20)'], ['doi', 'DOI (bo‘lsa)']],
    sayt: [['muallif', 'Muallif (masalan: Karimov A.)'], ['nomi', 'Nomi'], ['yil', 'Yil'], ['url', 'Havola (URL)']]
  };
  function nuqta(s) { return s && !/[.!?]$/.test(s) ? s + '.' : s; }
  /* "Karimov A., Aliyev B." → [{fam:'Karimov', ini:'A.'}, …]; tashkilot nomi o‘zgarmaydi */
  function mualliflar(s) {
    return String(s || '').split(/\s*;\s*|\s*,\s*(?=[^\s.]{3,})/).map(function (x) {
      x = x.trim(); if (!x) return null;
      var n = x.match(/^(.*?[^\s,.])[\s,]+((?:(?:Sh|Ch|Yo|Yu|Ya|\p{Lu}[‘’']?)\.\s*)+)$/u);
      return n ? { fam: n[1], ini: n[2].trim() } : { fam: x, ini: '' };
    }).filter(Boolean);
  }
  var VA = { uz: 'va', ru: 'и', en: 'and' }, BOSHQ = { uz: 'va boshq.', ru: 'и др.', en: 'et al.' };
  function apaMualliflar(l) {
    var a = l.map(function (x) { return x.ini ? x.fam + ', ' + x.ini : x.fam; });
    return a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ', & ' + a[a.length - 1];
  }
  function ieeeMualliflar(l, til) {
    var a = l.map(function (x) { return x.ini ? x.ini + ' ' + x.fam : x.fam; }), va = VA[til] || 'va';
    if (a.length > 6) return a[0] + ' ' + (BOSHQ[til] || BOSHQ.uz);
    return a.length < 3 ? a.join(' ' + va + ' ') : a.slice(0, -1).join(', ') + ', ' + va + ' ' + a[a.length - 1];
  }
  function havolaKalit(v) { var l = mualliflar(v.muallif); return (l.length ? l[0].fam : String(v.nomi || '').slice(0, 20)).toLocaleLowerCase('en-US'); }
  function matndagiHavola(v, til) {
    var l = mualliflar(v.muallif), kim = !l.length ? '«' + String(v.nomi || '').slice(0, 30) + '»' : l.length === 1 ? l[0].fam : l.length === 2 ? l[0].fam + ' & ' + l[1].fam : l[0].fam + ' ' + (BOSHQ[til] || BOSHQ.uz);
    return '(' + kim + ', ' + (v.yil || 'n.d.') + ')';
  }
  function bugunSana(ieee) {
    var d = new Date();
    if (ieee) return ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'][d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
    return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + '.' + d.getFullYear();
  }
  function manbaMatn(tur, v, til, uslub) {
    var bet = { uz: ['B.', 'b.', 'T.'], ru: ['С.', 'с.', 'Т.'], en: ['P.', 'p.', 'Vol.'] }[til] || ['B.', 'b.', 'T.'];
    var p = [], l = mualliflar(v.muallif);
    if (uslub === 'apa') {
      var yil = '(' + (v.yil || 'n.d.') + ').', bosh = l.length ? nuqta(apaMualliflar(l)) + ' ' + yil + ' ' + nuqta(v.nomi || '') : nuqta(v.nomi || '') + ' ' + yil;
      if (tur === 'kitob') p = [bosh, nuqta(v.nashriyot || '')];
      else if (tur === 'jurnal') p = [bosh, nuqta([v.jurnal, (v.jild || '') + (v.son ? '(' + v.son + ')' : ''), v.bet].filter(Boolean).join(', ')), v.doi ? 'https://doi.org/' + v.doi : ''];
      else p = [bosh, v.url || ''];
      return p.filter(Boolean).join(' ').trim();
    }
    if (uslub === 'ieee') {
      var kim = l.length ? ieeeMualliflar(l, til) + ', ' : '';
      if (tur === 'kitob') return nuqta(kim + (v.nomi || '')) + ' ' + nuqta([[v.shahar, v.nashriyot].filter(Boolean).join(': '), v.yil].filter(Boolean).join(', '));
      if (tur === 'jurnal') return nuqta(kim + '“' + (v.nomi || '') + ',” ' + [v.jurnal, v.jild ? 'vol. ' + v.jild : '', v.son ? 'no. ' + v.son : '', v.bet ? 'pp. ' + v.bet : '', v.yil, v.doi ? 'doi: ' + v.doi : ''].filter(Boolean).join(', '));
      return (kim + '“' + (v.nomi || '') + '.”' + (v.yil ? ' ' + v.yil + '.' : '') + ' [Online]. Available: ' + (v.url || '') + ' [Accessed: ' + bugunSana(true) + '].').trim();
    }
    var boshi = [nuqta(v.muallif), v.nomi].filter(Boolean).join(' ');
    if (tur === 'kitob') {
      p = [nuqta(boshi), [v.shahar, v.nashriyot].filter(Boolean).join(': ') + (v.yil ? (v.shahar || v.nashriyot ? ', ' : '') + v.yil : ''), v.bet ? v.bet + ' ' + bet[1] : ''];
    } else if (tur === 'jurnal') {
      p = [nuqta(boshi + (v.jurnal ? ' // ' + v.jurnal : '')), v.yil, [v.jild ? bet[2] + ' ' + v.jild : '', v.son ? '№ ' + v.son : ''].filter(Boolean).join(', '), v.bet ? bet[0] + ' ' + v.bet : '', v.doi ? 'DOI: ' + v.doi : ''];
    } else {
      var x = { uz: ['Elektron manba', 'murojaat sanasi'], ru: ['Электронный ресурс', 'дата обращения'], en: ['Online', 'accessed'] }[til] || ['Elektron manba', 'murojaat sanasi'];
      p = [nuqta(boshi + ' [' + x[0] + ']'), v.yil, v.url ? 'URL: ' + v.url + ' (' + x[1] + ': ' + bugunSana() + ')' : ''];
    }
    return p.filter(Boolean).map(nuqta).join(' — ');
  }
  function yozuvTop(m, qator) { return m.yozuv.filter(function (y) { return manbalar(y.matn)[0] === qator; })[0]; }
  /* Uslub almashganda yordamchi bilan qo‘shilgan qatorlar qayta yoziladi */
  function uslubAlmashtir(m, u) {
    var l = m.manba.split('\n');
    m.yozuv.forEach(function (y) {
      var yangiQator = manbaMatn(y.tur, y.v, m.til, u), i = l.map(function (x) { return manbalar(x)[0]; }).indexOf(manbalar(y.matn)[0]);
      if (i >= 0) l[i] = yangiQator;
      y.matn = yangiQator;
    });
    m.manba = l.join('\n'); m.uslub = u;
  }
  function manbaYordam(m) {
    return '<div class="mq-maydon mq-uslub"><label for="mq-uslub">' + T('Iqtibos uslubi') + '</label><select id="mq-uslub">' + [['gost', T('GOST (o‘zbek va rus jurnallari)')], ['apa', 'APA 7'], ['ieee', 'IEEE']].map(function (u) { return '<option value="' + u[0] + '"' + (m.uslub === u[0] ? ' selected' : '') + '>' + u[1] + '</option>'; }).join('') + '</select><p class="mq-izoh">' + T('Jurnalingiz qaysi uslubni so‘rasa, shuni tanlang.') + ' ' + (m.uslub === 'apa' ? T('APA uslubida matnda (Familiya, yil) yoziladi.') + ' ' : '') + T('Qo‘lda yozilgan qatorlar o‘zgartirilmaydi.') + '</p></div>' +
      '<details class="mq-yordam"><summary>💡 ' + T('Qolip: manbani to‘ldirib qo‘shish') + '</summary><div class="mq-turlar" role="group">' +
      [['kitob', 'Kitob'], ['jurnal', 'Jurnal maqolasi'], ['sayt', 'Internet sahifasi']].map(function (x, i) { return '<button type="button" data-tur="' + x[0] + '"' + (i ? '' : ' class="faol"') + '>' + T(x[1]) + '</button>'; }).join('') +
      '</div><div id="mqManbaForm"></div><button type="button" class="tugma ikkinchi" id="mqQosh">' + T('Ro‘yxatga qo‘shish') + '</button><p class="mq-xabar" id="mqManbaXabar" role="status"></p></details>' +
      '<details class="mq-yordam mq-doi"><summary>🔎 ' + T('DOI yoki nomi bo‘yicha qidirish') + '</summary><p class="mq-qizoh">' + T('So‘rov Crossref xizmatiga yuboriladi. Topilgan manbani ochib, o‘qib ko‘ring: faqat o‘qiganingizni ro‘yxatga qo‘shing.') + '</p><form class="mq-doi-qator" id="mqDoiForm"><input type="search" id="mqDoiQ" autocomplete="off" aria-label="' + T('DOI, maqola nomi yoki muallif') + '" placeholder="' + T('DOI, maqola nomi yoki muallif') + '"><button type="submit" class="tugma">' + T('Qidirish') + '</button></form><div id="mqDoiNatija" aria-live="polite"></div></details>';
  }
  /* Crossref javobidan yozuv (faqat qaytgan ma’lumot, hech narsa o‘ylab qo‘shilmaydi) */
  function crossYozuv(x) {
    function t(s) { return String(Array.isArray(s) ? s[0] || '' : s || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }
    var a = (x.author || []).map(function (p) { return p.family ? p.family + (p.given ? ' ' + p.given.split(/[\s-]+/).filter(Boolean).map(function (g) { return g.charAt(0) + '.'; }).join(' ') : '') : t(p.name); }).filter(Boolean).join(', ');
    var yil = x.issued && x.issued['date-parts'] && x.issued['date-parts'][0] && x.issued['date-parts'][0][0];
    var jurnal = t(x['container-title']), tur = jurnal && !/book/.test(x.type || '') ? 'jurnal' : 'kitob';
    var v = { muallif: a, nomi: t(x.title), yil: yil ? String(yil) : '', doi: t(x.DOI) };
    if (tur === 'jurnal') { v.jurnal = jurnal; v.son = t(x.issue); v.jild = t(x.volume); v.bet = t(x.page).replace(/-+/, '–'); }
    else { v.nashriyot = t(x.publisher); }
    return { tur: tur, v: v };
  }
  function doiQidir(q) {
    var d = q.match(/10\.\d{4,9}\/[^\s"<>]+/);
    var url = d ? 'https://api.crossref.org/works/' + encodeURIComponent(d[0].replace(/[.,;)]+$/, '')) : 'https://api.crossref.org/works?rows=5&query.bibliographic=' + encodeURIComponent(q);
    return fetch(url, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (j) {
      var l = d ? [j.message] : (j.message && j.message.items) || [];
      return l.filter(function (x) { return x && x.title; }).map(crossYozuv);
    });
  }

  /* Qaysi qadam tayyor: 'ok' — tayyor, 'chala' — yozilgan, lekin yetmaydi, '' — bo‘sh */
  function holatlar(m) {
    var t = tekshir(m), maydonlar = [['mavzu'], ['annot'], ['kalit'], ['kirish'], ['usul'], ['natija'], ['xulosa'], ['manba']];
    return maydonlar.map(function (f, i) {
      var yozilgan = f.some(function (k) { return m[k].trim(); });
      if (!yozilgan) return '';
      /* havola ogohlantirishlari qadam holatiga kirmaydi */
      var xato = t.some(function (x) { return !x[0] && !x[3] && x[2] === i + 1; });
      return xato ? 'chala' : 'ok';
    });
  }
  function yonPanel(n, h) {
    return '<aside class="mq-yon" aria-label="' + T('Bo‘limlar') + '"><h2>' + T('Bo‘limlar') + '</h2><ol>' + NOM.map(function (x, i) {
      return '<li><a href="#/maqola/' + (i + 1) + '"' + (i + 1 === n ? ' aria-current="step"' : '') + '><i class="' + h[i] + '">' + (h[i] === 'ok' ? '✓' : i + 1) + '</i><span>' + T(x) + '</span></a></li>';
    }).join('') + '</ol><a class="tugma" href="#/maqola/korish">📄 ' + T('Word fayl olish') + '</a></aside>';
  }
  function qadamSahifa(n) {
    var X = I(), m = oqi();
    m.qadam = n; yoz(m);
    var hl = holatlar(m), tayyorSon = hl.filter(function (x) { return x === 'ok'; }).length;
    var h = X.yolak([[T('Bosh sahifa'), '#/'], [T('Maqola ustaxonasi')]]) + '<div class="mq mq-ikki">' + yonPanel(n, hl) + '<div class="mq-asos"><header class="mq-bosh"><p class="mq-qayer">' + T('{0}-qadam, {1} tadan: {2}', n, JAMI, T(NOM[n - 1])) + '</p><h1>' + T(NOM[n - 1]) + '</h1>' +
      '<nav class="mq-qadamlar">' + NOM.map(function (x, i) { return '<a href="#/maqola/' + (i + 1) + '"' + (i + 1 === n ? ' aria-current="step"' : '') + ' class="' + hl[i] + '" aria-label="' + (i + 1) + '. ' + T(x) + '"></a>'; }).join('') + '</nav><p class="mq-tayyor-son">' + T('Tayyor: {0} / {1}', tayyorSon, JAMI) + '</p></header>';
    if (n === 1) {
      h += ichOgoh(T('Yozishni boshlashdan oldin Chrome’da oching: shunda Word fayl yuklanadi.')) + (ochildi ? '<p class="mq-ochildi" role="status">' + T('Qoralama fayldan ochildi ✓') + '</p>' : '') + (window.YOZAMIZ ? YOZAMIZ.tugma() : '') + nimaQiladi() + (window.ORIGINALLIK ? ORIGINALLIK.tugma() : '') + '<p class="mq-yordamlar"><a href="#/mavzular">💡 ' + T('Tayyor mavzular') + '</a><a href="#/namuna">👀 ' + T('Namuna maqola') + '</a><a href="#/loyihalar">🗂 ' + T('Loyihalarim') + '</a></p>' + maydon(m, 'mavzu', 'Maqola mavzusi (sarlavha)', 'qator', 'Masalan: uyqu vaqtining talabalar diqqatiga ta’siri') + qoliplar(m, 'mavzu') + maydon(m, 'muallif', 'Ism va familiya', 'qator') +
        maydon(m, 'joy', 'O‘qish yoki ish joyi', 'qator', 'Masalan: Toshkent davlat pedagogika universiteti, 2-kurs') + maydon(m, 'rahbar', 'Ilmiy rahbar (bo‘lmasa, bo‘sh qoldiring)', 'qator') +
        '<div class="mq-maydon"><label for="mq-til">' + T('Maqola qaysi tilda yozilyapti?') + '</label><select id="mq-til" data-k="til">' + [['uz', 'O‘zbekcha'], ['ru', 'Русский'], ['en', 'English']].map(function (t) { return '<option value="' + t[0] + '"' + (m.til === t[0] ? ' selected' : '') + '>' + t[1] + '</option>'; }).join('') + '</select><div class="mq-ostida"><span class="mq-saqlandi" role="status">' + T('Yozganingiz o‘zi saqlanadi.') + '</span></div></div>' +
        '<div class="mq-bor"><p class="mq-izoh">' + T('Qoralama faylingiz bormi?') + '</p>' + faylTanlash() + '<div id="mqOchXabar" role="status"></div></div>';
      ochildi = false;
    } else {
      var B = [null, null, ['annot', 'Annotatsiya matni'], ['kalit', 'Kalit so‘zlar (vergul bilan)'], ['kirish', 'Kirish: nega muhim, boshqalar nima degan, maqsadingiz'], ['usul', 'Usullar: qanday o‘rgandingiz?'], ['natija', 'Natijalar va muhokama: nima aniqladingiz?'], ['xulosa', 'Xulosa matni'], ['manba', 'Adabiyotlar ro‘yxati (har qatorda bitta manba)']][n];
      h += maydon(m, B[0], B[1], 'matn', B[0] === 'kalit' ? 3 : 10) + iboralar(m, B[0]) + (B[0] === 'manba' ? manbaYordam(m) : qoliplar(m, B[0])) + (IBORA.uz[B[0]] ? tezYozish(m) : '');
    }
    if (n >= 4 && n <= 7) h += '<p class="mq-izoh">' + (m.uslub === 'apa' ? T('APA uslubida matnda (Familiya, yil) yoziladi.') : T('Matnda havola: fikr yonida [1] yoki [2, 45-b.] deb yozing.') + (manbalar(m.manba).length ? '' : ' ' + T('Manbalarni 8-qadamda qo‘shsangiz, shu yerda [1], [2] tugmalari chiqadi.'))) + '</p>';
    h += '<aside class="mq-maslahat">' + (window.PROPI ? PROPI.svg('oylayapti') : '') + '<div><p><b>' + T('Maslahat:') + '</b> ' + T(MASLAHAT[n - 1]) + '</p><a href="#/m/maqola/' + DARS[n - 1] + '">' + T('Bu bo‘lim haqida dars') + ' →</a> <a href="#/namuna/' + n + '">' + T('Namunada bu bo‘lim qanday yozilgan') + ' →</a></div></aside>' +
      '<nav class="mq-tugmalar">' + '<a class="tugma ikkinchi" href="' + (n > 1 ? '#/maqola/' + (n - 1) : '#/k/maqola') + '">← ' + T('Orqaga') + '</a>' +
      (n < JAMI ? '<a class="tugma ikkinchi mq-word-t" href="#/maqola/korish" aria-label="' + T('Word fayl olish') + '">📄 Word</a>' : '') +
      '<a class="tugma mq-keyingi" href="#/maqola/' + (n < JAMI ? n + 1 : 'korish') + '">' + T(n < JAMI ? 'Davom etish' : 'Tekshirishga o‘tish') + ' →</a></nav></div></div>';
    if (joyYoq) h = h.replace('<div class="mq-asos">', '<div class="mq-asos"><p class="mq-ogoh" role="alert">' + T('Loyihalar joyi to‘ldi: «Loyihalarim»dan eskisini o‘chiring.') + '</p>');
    X.sahifa(h, T('Maqola ustaxonasi'));
    ula(m);
    ogohUla();
    iboraUla();
    ochUla();
    /* har yozish maydoni ostida: xatolarni tuzatish va yangi alifbo. Manbalar asl holicha qoladi */
    if (window.IMLO) Array.prototype.forEach.call(document.querySelectorAll('.mq-maydon textarea[data-k]'), function (el) {
      var k = el.getAttribute('data-k');
      IMLO.qurol(el, { til: function () { return m.til; }, imlo: k !== 'manba', katta: k !== 'manba' && k !== 'kalit', alifbo: k !== 'manba', keyin: el.parentNode.querySelector('.mq-ostida') || el });
    });
  }
  /* Yozish maydoni matnga qarab cho‘ziladi */
  function boy(el) { if (el.tagName !== 'TEXTAREA') return; el.style.height = 'auto'; if (el.scrollHeight) el.style.height = (el.scrollHeight + 4) + 'px'; }

  function son(m, k) {
    var el = document.querySelector('[data-son="' + k + '"]'); if (!el) return;
    if (k === 'kalit') el.textContent = T('{0} ta so‘z · tavsiya: 5–8 ta', kalitlar(m.kalit).length);
    else if (k === 'manba') el.textContent = T('{0} ta manba · tavsiya: kamida 3 ta', manbalar(m.manba).length);
    else { var h = HAJM[k]; el.textContent = T('{0} so‘z · tavsiya: {1}', sozSon(m[k]), h[1] ? T('{0} dan {1} gacha', h[0], h[1]) : T('kamida {0}', h[0])); el.classList.toggle('ok', sozSon(m[k]) >= h[0] && (!h[1] || sozSon(m[k]) <= h[1] + 50)); }
  }
  function ula(m) {
    var ilova = document.getElementById('ilova'), oxirgi = null;
    function saqla(el) {
      var ok = yoz(m), d = new Date(), vaqt = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
      oxirgi = (el && el.closest && el.closest('.mq-maydon')) || oxirgi || ilova.querySelector('.mq-maydon');
      var belgi = oxirgi && oxirgi.querySelector('.mq-saqlandi') || ilova.querySelector('.mq-saqlandi'); if (!belgi) return;
      belgi.textContent = ok ? T('Saqlandi ✓ {0}', vaqt) : T('Saqlanmadi: brauzer xotirasi yopiq yoki to‘la. Matndan nusxa oling.'); belgi.classList.toggle('xato', !ok); belgi.classList.toggle('ok', ok);
    }
    Array.prototype.forEach.call(ilova.querySelectorAll('[data-k]'), function (el) {
      var k = el.getAttribute('data-k');
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', function () { m[k] = el.value; saqla(el); son(m, k); boy(el); if (k === 'til') qadamSahifa(1); });
      son(m, k); boy(el);
    });
    qolipUla(m, saqla);
    manbaUla(m, saqla);
  }
  function manbaQosh(m, saqla, tur, v) {
    var ta = document.getElementById('mq-manba'), qator = manbaMatn(tur, v, m.til, m.uslub);
    ta.value = (ta.value.replace(/\s+$/, '') ? ta.value.replace(/\s+$/, '') + '\n' : '') + qator;
    m.yozuv = m.yozuv.filter(function (y) { return y.matn !== qator; }).concat([{ tur: tur, v: v, matn: qator }]).slice(-80);
    m.manba = ta.value; saqla(ta); son(m, 'manba'); boy(ta);
  }
  function manbaUla(m, saqla) {
    var forma = document.getElementById('mqManbaForm');
    if (!forma) return;
    var ilova = document.getElementById('ilova'), tur = 'kitob';
    function chiz() { forma.innerHTML = MANBA_MAYDON[tur].map(function (x) { return '<label class="mq-kichik"><span>' + T(x[1]) + '</span><input type="text" data-m="' + x[0] + '" autocomplete="off"></label>'; }).join(''); }
    chiz();
    Array.prototype.forEach.call(ilova.querySelectorAll('.mq-turlar button'), function (b) {
      b.addEventListener('click', function () { tur = b.getAttribute('data-tur'); Array.prototype.forEach.call(ilova.querySelectorAll('.mq-turlar button'), function (x) { x.classList.toggle('faol', x === b); }); chiz(); });
    });
    document.getElementById('mqQosh').addEventListener('click', function () {
      var v = {}, x = document.getElementById('mqManbaXabar');
      Array.prototype.forEach.call(forma.querySelectorAll('[data-m]'), function (i) { v[i.getAttribute('data-m')] = i.value.trim().replace(/\s+/g, ' '); });
      if (!v.muallif && !v.nomi) { x.textContent = T('Kamida muallif yoki nomini yozing.'); return; }
      manbaQosh(m, saqla, tur, v); chiz();
      x.textContent = m.uslub === 'apa' ? T('Qo‘shildi ✓') : T('{0}-manba qo‘shildi. Matnda [{0}] deb ishora qiling.', manbalar(m.manba).length);
    });
    document.getElementById('mq-uslub').addEventListener('change', function () { uslubAlmashtir(m, this.value); saqla(); qadamSahifa(8); });
    document.getElementById('mqDoiForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = document.getElementById('mqDoiQ').value.trim(), r = document.getElementById('mqDoiNatija'), X = I();
      if (q.length < 4) return;
      r.innerHTML = '<p class="mq-xabar">' + T('Qidirilmoqda…') + '</p>';
      doiQidir(q).then(function (l) {
        if (!l.length) { r.innerHTML = '<p class="mq-xabar">' + T('Hech narsa topilmadi.') + '</p>'; return; }
        r.innerHTML = '<ul class="mq-doi-royxat">' + l.map(function (y, i) {
          return '<li><p><b>' + X.esc(y.v.nomi) + '</b><br><small>' + X.esc([y.v.muallif, y.v.jurnal || y.v.nashriyot, y.v.yil].filter(Boolean).join(' · ')) + '</small></p><div>' + (y.v.doi ? '<a href="https://doi.org/' + encodeURI(y.v.doi) + '" target="_blank" rel="noopener noreferrer">' + T('Ochib o‘qish') + '</a>' : '') + '<button type="button" class="tugma ikkinchi" data-qoshish="' + i + '">' + T('Ro‘yxatga qo‘shish') + '</button></div></li>';
        }).join('') + '</ul>';
        Array.prototype.forEach.call(r.querySelectorAll('[data-qoshish]'), function (b) {
          b.addEventListener('click', function () { var y = l[+b.getAttribute('data-qoshish')]; manbaQosh(m, saqla, y.tur, y.v); b.textContent = T('Qo‘shildi ✓'); b.disabled = true; });
        });
      }).catch(function (e) { r.innerHTML = '<p class="mq-xabar">' + T(e === 404 ? 'Bunday DOI topilmadi. Raqamni tekshiring.' : 'Qidiruv ishlamadi. Internetni tekshirib, qayta urinib ko‘ring.') + '</p>'; });
    });
  }

  /* ---------- Tayyor faylni Telegramga (telefonning «Ulashish» oynasi) ----------
     Android Chrome faqat PDF (rasm, matn) fayllarini ulashtiradi, .docx va .pptx ni emas; iPhone hammasini. */
  var PDF = 'application/pdf', PPTX = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
  function ulashaOladi(nom, tur) {
    if (!navigator.share || !navigator.canShare || !window.File) return false;
    try { return navigator.canShare({ files: [new File(['x'], nom, { type: tur })] }); } catch (e) { return false; }
  }
  function faylUlashTurlari() { return { docx: ulashaOladi('a.docx', DOCX), pdf: ulashaOladi('a.pdf', PDF), pptx: ulashaOladi('a.pptx', PPTX) }; }
  /* tayyorla(): File yoki File beradigan Promise. Qaytaradi: tayyorlangan faylni unutish */
  function yuborUla(b, tayyorla, xabar) {
    var fayl = null, band = false;
    function ayt(t) { xabar.textContent = t; if (xabar.scrollIntoView) xabar.scrollIntoView({ block: 'nearest' }); }
    function ulash() {
      navigator.share({ files: [fayl] }).then(function () { ayt(''); }, function (e) {
        if (e && e.name === 'AbortError') return;
        /* uzoq tayyorlansa, brauzer yana bir bosishni so‘raydi */
        ayt(e && e.name === 'NotAllowedError' ? T('Fayl tayyor. Yuborish uchun yana bir marta bosing.') : T('Yuborib bo‘lmadi. Faylni yuklab, Telegramda 📎 → Fayl orqali yuboring.'));
      });
    }
    b.addEventListener('click', function () {
      if (fayl) return ulash();
      if (band) return;
      function xato(e) { band = false; if (window.console) console.error(e); ayt(T('Faylni tayyorlab bo‘lmadi. Internetni tekshirib, qayta bosing.')); }
      var r; try { r = tayyorla(); } catch (e) { return xato(e); }
      if (!r.then) { fayl = r; return ulash(); }
      band = true; ayt(T('Fayl tayyorlanmoqda…'));
      r.then(function (f) { band = false; fayl = f; ayt(''); ulash(); }, xato);
    });
    return function () { fayl = null; };
  }
  function yuborTugma(id, nom) { return '<button type="button" class="tugma ikkinchi mq-yubor" id="' + id + '">📨 ' + T(nom) + '</button>'; }
  var ANDROID_IZOH = 'Bu telefonda Telegramga to‘g‘ridan-to‘g‘ri faqat PDF ketadi. Word va taqdimotni yuklab, Telegramda 📎 → Fayl orqali yuboring.';
  function korish() {
    var X = I(), m = oqi(), t = tekshir(m), yoq = t.filter(function (x) { return !x[0]; }), bor = t.filter(function (x) { return x[0]; });
    function qator(x) { return '<li class="' + (x[0] ? 'ok' : 'diqqat') + '"><i aria-hidden="true">' + (x[0] ? '✓' : '!') + '</i><span>' + X.esc(x[1]) + '</span>' + (x[0] ? '' : '<a href="#/maqola/' + x[2] + '">' + T(x[3] ? 'Tuzatish' : 'Yozish') + ' →</a>') + '</li>'; }
    var bosh = !yozilganmi(m);
    var telefon = window.matchMedia && window.matchMedia('(pointer: coarse)').matches, yb = faylUlashTurlari(), qfayl = null;
    var yubor = obuna() && (yb.docx || yb.pdf || yb.pptx);
    if (telefon && navigator.canShare && window.File) { var qf = new File([qoralamaMatn(m)], qoralamaNomi(m), { type: 'text/plain' }); if (navigator.canShare({ files: [qf] })) qfayl = qf; }
    var h = X.yolak([[T('Bosh sahifa'), '#/'], [T('Maqola ustaxonasi'), '#/maqola/' + JAMI], [T('Tekshiruv')]]) + '<div class="mq mq-korish"><header class="mq-bosh"><h1>' + T('Maqolangizni tekshiring') + '</h1></header>' +
      (window.PROPI ? PROPI.ayt(yoq.length ? 'dalda' : 'xursand', T(bosh ? 'Hali boshlanmagan. Birinchi qadamdan boshlang.' : yoq.length ? 'Yaxshi ketyapti. Belgilangan joylarni to‘ldiring.' : 'Maqolangiz tayyor. Ofarin!')) : '') +
      '<div class="mq-korish-ikki"><div>' +
      (yoq.length ? '<h2 class="bolim-yorliq">' + T('Yetishmayotgan joylar: {0} ta', yoq.length) + '</h2><ul class="mq-tekshiruv">' + yoq.map(qator).join('') + '</ul>' : '') +
      (bor.length ? '<details class="mq-tayyor"' + (yoq.length ? '' : ' open') + '><summary>' + T('Tayyor bo‘limlar: {0} ta', bor.length) + '</summary><ul class="mq-tekshiruv">' + bor.map(qator).join('') + '</ul></details>' : '') +
      ichOgoh(T(obuna() ? 'Bu yerda fayl yuklanmasligi mumkin. Chrome’da oching. Bu yerda yozganingiz Chrome’ga o‘zi o‘tmaydi: avval «Matnni nusxalash»ni bosing.' : 'Bu yerda yozganingiz Chrome’ga o‘zi o‘tmaydi: Chrome’da ochib, yozishni o‘sha yerda boshlang.')) +
      '<h2 class="bolim-yorliq">' + T('Faylni olish') + '</h2><div class="mq-yuklash">' + (yoq.length ? '<p class="mq-izoh">' + T('Shunday holida ham faylni yuklab olsangiz bo‘ladi.') + '</p>' : '') +
      (obuna() ? '<button type="button" class="tugma katta" id="mqWord">⬇ ' + T('Word faylni yuklab olish') + '</button>' + (yb.docx ? yuborTugma('mqYWord', 'Word faylni Telegramga yuborish') : '') : '<p class="mq-izoh">' + T('Yozish va ko‘rish bepul, faylni yuklab olish va yuborish obunada.') + '</p>' + qulfTugma('Word faylni yuklab olish')) +
      '<p class="mq-xabar" id="mqXabar" role="status"></p>' + (obuna() ? sozlamaHtml(m) : '') +
      (obuna() ? '<button type="button" class="tugma ikkinchi" id="mqPdf">🖨 ' + T('PDF qilish (chop etish)') + '</button>' + (yb.pdf && window.CHIQARISH ? yuborTugma('mqYPdf', 'PDF faylni Telegramga yuborish') : '') : qulfTugma('PDF qilish (chop etish)')) +
      (window.ILMIY ? (obuna() ? '<button type="button" class="tugma ikkinchi" id="mqPptx">📊 ' + T('Taqdimot (PowerPoint)') + '</button>' + (yb.pptx && window.ILMIY.ich ? yuborTugma('mqYPptx', 'Taqdimotni Telegramga yuborish') : '') : qulfTugma('Taqdimot (PowerPoint)')) : '') +
      (yubor && !yb.docx ? '<p class="mq-izoh">' + T(ANDROID_IZOH) + '</p>' : '') +
      (obuna() ? (telefon && navigator.share ? '<button type="button" class="tugma ikkinchi" id="mqUlash">' + T('Matnni ulashish (Telegram va boshqalar)') + '</button>' : '') +
        '<button type="button" class="tugma ikkinchi" id="mqNusxa">' + T('Matnni nusxalash') + '</button>'
        : qulfTugma('Fayllarni Telegramga yuborish') + qulfTugma('Matnni ulashish va nusxalash')) + '</div>' +
      '<p class="mq-izoh">' + T('Topshirishdan oldin jurnal yoki kafedra talabini tekshiring.') + ' ' + T('Sayt maqolani o‘zi yozmaydi va ilmiy sifatini baholamaydi. Bu yerda bo‘sh yoki juda qisqa bo‘limlar va havolalar ko‘rsatiladi.') + '</p>' +
      (window.ORIGINALLIK ? ORIGINALLIK.tugma() : '') +
      '<p class="mq-yordamlar"><a href="#/loyihalar">🗂 ' + T('Loyihalarim') + '</a></p>' +
      '<section class="mq-kochirish"><h2 class="bolim-yorliq">' + T('Boshqa qurilmada davom ettirish') + '</h2><p class="mq-izoh">' + T('Qoralamani faylga saqlang, o‘zingizga yuboring (masalan, Telegramdagi «Saqlangan xabarlar»ga) va boshqa qurilmada «Fayldan ochish»ni bosing.') + '</p><div class="mq-yuklash">' +
      '<button type="button" class="tugma ikkinchi" id="mqSaqla">💾 ' + T('Qoralamani faylga saqlash') + '</button>' +
      (qfayl ? '<button type="button" class="tugma ikkinchi" id="mqQYubor">' + T('Qoralama faylini yuborish') + '</button>' : '') +
      faylTanlash() + '<p class="mq-xabar" id="mqQXabar" role="status"></p><div id="mqOchXabar" role="status"></div></div></section></div><div>' +
      '<h2 class="bolim-yorliq">' + T('Ko‘rinishi') + '</h2><div class="mq-varaq" lang="' + m.til + '">' + varaqHtml(m) + '</div></div></div>' +
      '<div class="mq-oxir"><button type="button" class="havola-tugma" id="mqYangi">' + T('Yangi maqola boshlash') + '</button><div id="mqYangiTasdiq"></div></div></div>';
    X.sahifa(h, T('Maqola ustaxonasi'));
    ogohUla();
    var xabar = document.getElementById('mqXabar');
    var bw = document.getElementById('mqWord');
    if (bw) bw.addEventListener('click', function () {
      xabar.textContent = T('Fayl tayyor: {0}. «Yuklab olishlar» (Downloads) papkasidan Word, WPS Office yoki Google Docs bilan oching.', faylNomi(m));
      yuklab(m);
    });
    function ulash(nima) { navigator.share(nima).catch(function (e) { if (!e || e.name !== 'AbortError') xabar.textContent = T('Ulashib bo‘lmadi. «Matnni nusxalash»ni bosing.'); }); }
    var bu = document.getElementById('mqUlash'), bn = document.getElementById('mqNusxa'), unut = [];
    if (bu) bu.addEventListener('click', function () { ulash({ title: m.mavzu, text: oddiyMatn(m) }); });
    if (bn) bn.addEventListener('click', function () { nusxala(oddiyMatn(m), function (ok) { xabar.textContent = T(ok ? 'Nusxalandi ✓' : 'Nusxalab bo‘lmadi.'); }); });
    function yubor_(id, tayyorla) { var b = document.getElementById(id); if (b) unut.push(yuborUla(b, tayyorla, xabar)); }
    function docxBayt() { var q = zip(docxQism(m)), u = new Uint8Array(q.reduce(function (s, x) { return s + x.length; }, 0)), j = 0; q.forEach(function (x) { u.set(x, j); j += x.length; }); return u; }
    var asosNom = faylNomi(m).replace(/\.docx$/, '');
    yubor_('mqYWord', function () { return new File([docxBayt()], asosNom + '.docx', { type: DOCX }); });
    yubor_('mqYPdf', function () { return CHIQARISH.pdf(docxBayt()).then(function (p) { return new File([p.blob], asosNom + '.pdf', { type: PDF }); }); });
    yubor_('mqYPptx', function () { return new File(zip(ILMIY.ich.pptxQism(m)), asosNom + '.pptx', { type: PPTX }); });
    var qx = document.getElementById('mqQXabar'), qb = document.getElementById('mqQYubor');
    document.getElementById('mqSaqla').addEventListener('click', function () {
      qx.textContent = T('Qoralama faylga saqlandi: {0}', qoralamaNomi(m));
      faylYukla(new Blob([qoralamaMatn(m)], { type: 'text/plain' }), qoralamaNomi(m), qx);
    });
    if (qb) qb.addEventListener('click', function () { navigator.share({ files: [qfayl] }).catch(function (e) { if (!e || e.name !== 'AbortError') qx.textContent = T('Ulashib bo‘lmadi. «Qoralamani faylga saqlash»ni bosing.'); }); });
    ochUla();
    Array.prototype.forEach.call(document.querySelectorAll('[data-soz]'), function (el) {
      el.addEventListener('change', function () {
        var k = el.getAttribute('data-soz');
        m.sozlama[k] = el.type === 'checkbox' ? el.checked : k === 'hoshiya' ? el.value : +el.value; yoz(m);
        unut.forEach(function (f) { f(); });
      });
    });
    var bpdf = document.getElementById('mqPdf');
    if (bpdf) bpdf.addEventListener('click', function () {
      xabar.textContent = T('Chop etish oynasida «PDF sifatida saqlash»ni tanlang.');
      if (!chop(m)) xabar.textContent = T('Bu brauzerda chop etish ochilmadi. Word faylni yuklab oling yoki Chrome’da oching.');
    });
    var bp = document.getElementById('mqPptx');
    if (bp) bp.addEventListener('click', function () {
      xabar.textContent = T('Taqdimot maqolangizdagi gaplardan tuziladi. Ochib, qisqartirib chiqing.');
      ILMIY.taqdimot(m);
    });
    /* brauzerning confirm() oynasi ba’zi ilovalar ichida ochilmaydi, shuning uchun sahifada so‘raymiz */
    document.getElementById('mqYangi').addEventListener('click', function () {
      if (yangiLoyiha()) { location.hash = '#/maqola/1'; return; }
      tasdiq(document.getElementById('mqYangiTasdiq'), T('Hozirgi qoralama o‘chiriladi.'), T('O‘chirish'), function () {
        try { localStorage.removeItem(ombor()); } catch (e) {}
        toza();
        location.hash = '#/maqola/1';
      });
    });
  }

  function karta(joy) {
    var bosh = joy === 'bosh';
    return '<a class="mq-karta" href="' + (bosh ? '#/ilmiy' : '#/maqola') + '"><span class="mq-k-belgi" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/></svg></span><span><strong>' + T(bosh ? 'Ilmiy ish bo‘limi' : 'Maqola ustaxonasi') + '</strong><small>' + T(bosh ? 'Maqola, tayyor mavzular, namuna, kurs ishi qoliplari, ma’lumot tahlili va jurnal qidirish.' : 'Tayyor qoliplardagi bo‘sh joylarni o‘zingiz to‘ldirasiz, sayt Word fayl qilib beradi. Istalgan fan uchun.') + '</small></span><b aria-hidden="true">→</b></a>';
  }
  function sozlamaHtml(m) {
    var z = m.sozlama;
    function sel(k, nom, l) { return '<label class="mq-kichik"><span>' + T(nom) + '</span><select data-soz="' + k + '">' + l.map(function (x) { return '<option value="' + x[0] + '"' + (z[k] === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label>'; }
    return '<details class="mq-sozlama"><summary>⚙ ' + T('Fayl ko‘rinishi') + '</summary>' + sel('shrift', 'Shrift o‘lchami', [[14, '14'], [12, '12']]) + sel('oraliq', 'Qator oralig‘i', [[1.5, '1,5'], [1.15, '1,15'], [1, '1']]) +
      sel('hoshiya', 'Hoshiya', [['standart', T('Chap 3 sm, o‘ng 1,5 sm, tepa-past 2 sm')], ['tor', T('Chap 3 sm, o‘ng 1 sm, tepa-past 2 sm')], ['teng', T('Har tomondan 2 sm')]]) +
      '<label class="mq-belgila"><input type="checkbox" data-soz="raqam"' + (z.raqam ? ' checked' : '') + '> ' + T('Sahifa raqami') + '</label></details>';
  }
  /* Obunachilar uchun: taqdimot va fayl sozlamalari (bepul nusxada qulf ko‘rsatiladi) */
  function obuna() { return !!(window.QULF && QULF.ochiq); }
  function qulfTugma(nom) { return '<a class="tugma ikkinchi mq-obuna" href="#/ilmiy/obuna">🔒 ' + T(nom) + ' · ' + T('obunada') + '</a>'; }
  /* Obunadagi vositalar: obunasiz kuniga 1 marta. kalit — ishning o‘zi: shu ishni qayta olish sanalmaydi */
  function sinovKun() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function sinovXesh(s) { var h = 5381; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function obunaBlok() { return window.QULF ? QULF.blok() : ''; }
  var sinov = {
    mumkin: function (nom, kalit) {
      if (obuna()) return true;
      try { var x = JSON.parse(localStorage.getItem('propc-sinov-' + nom)); return !x || x.kun !== sinovKun() || x.ish === sinovXesh(kalit); } catch (e) { return true; }
    },
    yoz: function (nom, kalit) { if (obuna()) return; try { localStorage.setItem('propc-sinov-' + nom, JSON.stringify({ kun: sinovKun(), ish: sinovXesh(kalit) })); } catch (e) {} },
    belgi: function () { return obuna() ? '' : '<em class="sinov-belgi">🔒 ' + T('Kuniga 1 marta bepul') + '</em>'; },
    izoh: function () { return obuna() ? '' : '<div class="sinov-izoh"><p>🔒 <b>' + T('Kuniga 1 marta bepul.') + '</b> ' + T('Obunada cheksiz.') + '</p><details><summary>' + T('Obuna bo‘lish') + '</summary>' + obunaBlok() + '</details></div>'; },
    tugadi: function () { return '<div class="sinov-izoh tugadi"><p>🔒 <b>' + T('Bugungi bepul imkoniyat ishlatildi.') + '</b> ' + T('Ertaga yana 1 marta bepul, obunada cheksiz.') + '</p></div>' + obunaBlok(); }
  };
  function varaqHtml(m) { var X = I(); return hujjat(m).map(function (p) { return p.t || p.b ? '<p class="mq-' + p.u + '">' + (p.b ? '<b>' + X.esc(p.b) + '</b>' : '') + X.esc(p.t) + '</p>' : ''; }).join(''); }
  /* PDF: faqat maqola chop etiladi (brauzerning «PDF sifatida saqlash»i) */
  function chop(m) {
    if (!window.print) return false;
    var h = HOSHIYA[m.sozlama.hoshiya], mm = function (t) { return Math.round(t / 56.7) + 'mm'; };
    var d = document.createElement('div'); d.id = 'mqChop'; d.className = 'mq-varaq'; d.lang = m.til; d.innerHTML = varaqHtml(m);
    var st = document.createElement('style'); st.id = 'mqChopUslub';
    st.textContent = '@page{size:A4;margin:' + mm(h[0]) + ' ' + mm(h[1]) + ' ' + mm(h[2]) + ' ' + mm(h[3]) + '}#mqChop{display:none}@media print{body>*:not(#mqChop){display:none!important}body{background:#fff}#mqChop{display:block!important;border:0;box-shadow:none;padding:0;margin:0;font-size:' + m.sozlama.shrift + 'pt;line-height:' + m.sozlama.oraliq + '}}';
    function tozalash() { d.remove(); st.remove(); window.removeEventListener('afterprint', tozalash); window.removeEventListener('hashchange', tozalash); }
    var eski = document.getElementById('mqChop'); if (eski) eski.remove(); var es = document.getElementById('mqChopUslub'); if (es) es.remove();
    document.body.appendChild(d); document.head.appendChild(st);
    window.addEventListener('afterprint', tozalash); window.addEventListener('hashchange', tozalash);
    try { window.print(); } catch (e) { tozalash(); return false; }
    return true;
  }
  if (/[?&]bolim=maqola/.test(location.search) && !location.hash) location.hash = '#/maqola';
  /* «Tekshirish va himoya» sahifasi uchun: qoralama matni, gapni almashtirish, manba qo‘shish */
  var TANA = ['annot', 'kirish', 'usul', 'natija', 'xulosa'];
  function matnOl() { var m = oqi(); return { mavzu: m.mavzu || '', matn: TANA.map(function (k) { return m[k].trim(); }).filter(Boolean).join('\n\n') }; }
  function gapAlmashtir(eski, yangi) {
    var m = oqi();
    for (var i = 0; i < TANA.length; i++) if (m[TANA[i]].indexOf(eski) >= 0) { m[TANA[i]] = m[TANA[i]].replace(eski, function () { return yangi; }); yoz(m); return true; }
    return false;
  }
  function tkManbaQosh(q) {
    var m = oqi(), l = manbalar(m.manba), url = (q.match(/https?:\/\/\S+/) || [q])[0];
    for (var i = 0; i < l.length; i++) if (l[i].indexOf(url) >= 0) return i + 1;
    m.manba = m.manba.replace(/\s+$/, '') + (l.length ? '\n' : '') + q; yoz(m);
    return l.length + 1;
  }
  window.MAQOLA = {
    karta: karta, matn: matnOl, almashtir: gapAlmashtir, manbaQosh: tkManbaQosh,
    loyihalar: loyihalar, ochLoyiha: ochLoyiha, ochirLoyiha: ochirLoyiha, yangiLoyiha: yangiLoyiha, flush: flush, joriy: oqi, obuna: obuna, sinov: sinov,
    api: { yuborUla: yuborUla, yuborTugma: yuborTugma, faylUlashTurlari: faylUlashTurlari, ANDROID_IZOH: ANDROID_IZOH, PDF: PDF, PPTX: PPTX, qulfTugma: qulfTugma, tutuq: tutuq, zip: zip, xml: xml, docxTuzi: docxTuzi, faylYukla: faylYukla, faylNomi: faylNomi, hujjat: hujjat, kalitlar: kalitlar, manbalar: manbalar, DOCX: DOCX },
    sahifa: function (q) {
      yangila();
      if (q === 'korish') return korish();
      var n = +q;
      if (!(n >= 1 && n <= JAMI)) { n = oqi().qadam; if (!(n >= 1 && n <= JAMI)) n = 1; try { history.replaceState(history.state, '', '#/maqola/' + n); } catch (e) {} }
      qadamSahifa(n);
    },
    /* sinov uchun */
    ich: { doiQidir: doiQidir, manbaUslub: manbaMatn, mualliflar: mualliflar, takrorManba: takrorManba, takrorGap: takrorGap, crossYozuv: crossYozuv, IBORA: IBORA, qoyMatn: qoyMatn, tutuq: tutuq, qoralamaMatn: qoralamaMatn, qoralamaOqi: qoralamaOqi, QOLIP: QOLIP, qolipMatn: qolipMatn, havolalar: havolalar, tekshir: tekshir, docxQism: docxQism, zip: zip, manbaMatn: manbaMatn, hujjat: hujjat, sozSon: sozSon }
  };
})();
