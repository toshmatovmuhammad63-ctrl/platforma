/* Interfeys tillari: o‘zbekcha (asosiy), ruscha, inglizcha.
   T('o‘zbekcha matn', a, b) — tanlangan tildagi tarjimani qaytaradi; {0}, {1} o‘rniga a, b qo‘yiladi.
   Tarjima topilmasa o‘zbekcha matnning o‘zi chiqadi. Dars matnlari hozircha o‘zbekcha. */
(function () {
  'use strict';
  var KALIT = 'platforma-til';
  var TILLAR = ['uz', 'ru', 'en'];
  /* [ruscha, inglizcha] */
  var L = {
    'Kirish': ['Войти', 'Sign in'],
    'Kurslar': ['Курсы', 'Courses'],
    'Profil': ['Профиль', 'Profile'],
    'Yo‘l': ['Путь', 'Breadcrumb'],
    'Bildirishnomalar': ['Уведомления', 'Notifications'],
    'Yangi bildirishnoma yo‘q': ['Новых уведомлений нет', 'No new notifications'],
    'Yangi': ['Новое', 'New'],
    'Yopish': ['Закрыть', 'Close'],
    'Interfeys tili': ['Язык интерфейса', 'Interface language'],
    'Informatika platformasi': ['Платформа информатики', 'Computer Science Platform'],
    'O‘qing. O‘ylang. Bajaring.': ['Читай. Думай. Делай.', 'Read. Think. Do.'],

    /* Bosh sahifa */
    'Bepul qism · 1-bob ochiq': ['Бесплатная часть · 1-я глава открыта', 'Free part · Chapter 1 is open'],
    'To‘liq platforma ochiq': ['Полная платформа открыта', 'Full platform unlocked'],
    'Informatikani qiziqarli o‘rganing': ['Изучайте информатику с интересом', 'Learn computer science the fun way'],
    'Darslar, o‘yinlar, virtual kompyuter va laboratoriyalar. Javoblar darhol tekshiriladi, natijalar shu qurilmada saqlanadi.':
      ['Уроки, игры, виртуальный компьютер и лаборатории. Ответы проверяются сразу, результаты сохраняются на этом устройстве.',
       'Lessons, games, a virtual computer and labs. Answers are checked instantly; results are saved on this device.'],
    'Salom, <b>{0}</b>! Sizda <b>{1} XP</b>.': ['Привет, <b>{0}</b>! У вас <b>{1} XP</b>.', 'Hi, <b>{0}</b>! You have <b>{1} XP</b>.'],
    'Davom etish': ['Продолжить', 'Continue'],
    'To‘liq versiya': ['Полная версия', 'Full version'],
    'Mavzu qidirish': ['Поиск темы', 'Search topics'],
    'Mavzu qidirish, masalan: protsessor': ['Поиск темы, например: процессор', 'Search topics, e.g. processor'],
    'Hech narsa topilmadi.': ['Ничего не найдено.', 'Nothing found.'],
    'Laboratoriyalar': ['Лаборатории', 'Labs'],
    'O‘yinlar': ['Игры', 'Games'],
    'Amaliy ishlar': ['Практические работы', 'Hands-on work'],
    'mavzu': ['тем', 'topics'],
    'kurs': ['курсов', 'courses'],
    'o‘yin': ['игр', 'games'],
    'amaliyot': ['практик', 'practices'],
    '{0} ta mavzu': ['{0} тем', '{0} topics'],
    '{0} ta mavzu, {1} tasi bepul': ['{0} тем, {1} бесплатно', '{0} topics, {1} free'],
    '{0} ta amaliyot': ['{0} практик', '{0} practices'],
    '{0} ta savol': ['{0} вопросов', '{0} questions'],
    '{0}% bajarildi': ['{0}% выполнено', '{0}% done'],
    'Tez kunda': ['Скоро', 'Coming soon'],
    'Ochish': ['Открыть', 'Open'],
    '▶ Ochish': ['▶ Открыть', '▶ Open'],
    'O‘ynash': ['Играть', 'Play'],
    'Kod yozish': ['Писать код', 'Write code'],
    'Chizish': ['Рисовать', 'Draw'],
    'Yozish': ['Печатать', 'Type'],
    'Boshlash': ['Начать', 'Start'],
    'Python laboratoriyasi': ['Лаборатория Python', 'Python lab'],
    'Istalgan dasturni yozing va ishga tushiring.': ['Пишите и запускайте любые программы.', 'Write and run any program.'],
    'Web laboratoriyasi': ['Веб-лаборатория', 'Web lab'],
    'HTML, CSS va JavaScript yozing — sahifa yonida jonli ko‘rinadi.': ['Пишите HTML, CSS и JavaScript — страница видна рядом вживую.', 'Write HTML, CSS and JavaScript and see the page live.'],
    'LOGO laboratoriyasi': ['Лаборатория LOGO', 'LOGO lab'],
    'Toshbaqaga buyruq bering — u chizib ko‘rsatadi.': ['Давайте команды черепашке — она нарисует.', 'Give the turtle commands and it draws.'],
    'Virtual kompyuter': ['Виртуальный компьютер', 'Virtual computer'],
    'Papkalar, matn, elektron jadval, Python, rasm va kalkulyator. {0} ta topshiriq o‘zi tekshiriladi.':
      ['Папки, текст, таблицы, Python, рисунок и калькулятор. {0} заданий проверяются автоматически.',
       'Folders, text, spreadsheets, Python, paint and a calculator. {0} tasks are checked automatically.'],
    'Bajarildi: {0}.': ['Выполнено: {0}.', 'Done: {0}.'],
    '▶ Kompyuterni yoqish': ['▶ Включить компьютер', '▶ Turn on the computer'],

    /* Kurs sahifasi */
    'Bu kurs tayyorlanmoqda.': ['Этот курс готовится.', 'This course is being prepared.'],
    'Darslar tez orada qo‘shiladi. Hozircha boshqa kurslarni o‘qib turing.': ['Уроки скоро появятся. Пока изучайте другие курсы.', 'Lessons are coming soon. Try the other courses meanwhile.'],
    'Kurslarga qaytish': ['Назад к курсам', 'Back to courses'],
    'amaliyot / savol': ['практик / вопросов', 'practices / questions'],
    'bajarildi': ['выполнено', 'done'],
    'Hammasini ko‘rsatish ({0})': ['Показать все ({0})', 'Show all ({0})'],
    '🔒 To‘liq platformada': ['🔒 В полной версии', '🔒 In the full platform'],
    'Bajarildi': ['Выполнено', 'Done'],
    '{0}-bob': ['Глава {0}', 'Chapter {0}'],

    /* Mavzu sahifasi */
    '{0}-mavzu': ['Тема {0}', 'Topic {0}'],
    'Bu mavzu tez orada qo‘shiladi.': ['Эта тема скоро появится.', 'This topic is coming soon.'],
    'Mavzular ro‘yxatiga qaytish': ['К списку тем', 'Back to topics'],
    'Dars': ['Урок', 'Lesson'],
    'Hammasini bir sahifada': ['Всё на одной странице', 'All on one page'],
    'Bittadan ko‘rsatish': ['По одному шагу', 'One step at a time'],
    '← Oldingi': ['← Назад', '← Previous'],
    'Keyingi →': ['Далее →', 'Next →'],
    '{0} ta qadam': ['{0} шагов', '{0} steps'],
    'Dars o‘qilgan ✓': ['Урок прочитан ✓', 'Lesson read ✓'],
    'Darsni tugatdim ✓': ['Урок пройден ✓', 'I finished the lesson ✓'],
    'Avval savolga javob bering': ['Сначала ответьте на вопрос', 'Answer the question first'],
    'Tekshirib ko‘ring': ['Проверьте себя', 'Check yourself'],
    'Qoida': ['Правило', 'Rule'],
    'Bu savolga avval javob bergansiz.': ['Вы уже отвечали на этот вопрос.', 'You have answered this before.'],
    'Unday emas.': ['Не так.', 'Not quite.'],
    'Yana bir bor o‘ylab ko‘ring.': ['Подумайте ещё раз.', 'Think again.'],
    'To‘g‘ri!': ['Верно!', 'Correct!'],
    'Amaliyotlar': ['Практика', 'Practice'],
    '{0}-amaliyot': ['{0}-я практика', 'Practice {0}'],
    'Hali bajarilmagan': ['Ещё не выполнено', 'Not done yet'],
    'Keyingi mavzu: {0} →': ['Следующая тема: {0} →', 'Next topic: {0} →'],
    'Kurs mavzulariga qaytish': ['К темам курса', 'Back to course topics'],

    /* Amaliyot turlari */
    'Test': ['Тест', 'Quiz'],
    'To‘g‘ri yoki noto‘g‘ri': ['Верно или неверно', 'True or false'],
    'Moslashtirish': ['Сопоставление', 'Matching'],
    'O‘yin': ['Игра', 'Game'],
    'Amaliy: LOGO': ['Практика: LOGO', 'Hands-on: LOGO'],
    'Javobni yozing': ['Напишите ответ', 'Type the answer'],
    'Amaliy: kod yozish': ['Практика: код', 'Hands-on: code'],
    'Amaliy: Python dasturi': ['Практика: Python', 'Hands-on: Python'],
    'Amaliy: tez yozish': ['Практика: быстрая печать', 'Hands-on: touch typing'],
    'Rasmli savollar': ['Вопросы с картинками', 'Picture questions'],
    'Saralash': ['Сортировка', 'Sorting'],
    'Tartiblash': ['Упорядочивание', 'Ordering'],
    'Sichqoncha mashqi': ['Упражнение с мышью', 'Mouse exercise'],
    'Klaviatura mashqi': ['Упражнение с клавиатурой', 'Keyboard exercise'],
    'Robot yo‘li': ['Путь робота', 'Robot path'],
    'Xotira o‘yini': ['Игра на память', 'Memory game'],
    'Amaliyot': ['Практика', 'Practice'],

    /* Test va natija */
    '{0}-savol / {1}': ['Вопрос {0} / {1}', 'Question {0} / {1}'],
    'To‘g‘ri': ['Верно', 'True'],
    'Noto‘g‘ri': ['Неверно', 'False'],
    'Noto‘g‘ri.': ['Неверно.', 'Wrong.'],
    'Keyingi savol →': ['Следующий вопрос →', 'Next question →'],
    'Natijani ko‘rish': ['Посмотреть результат', 'See the result'],
    'Xato qilingan savollar ({0})': ['Вопросы с ошибками ({0})', 'Questions with mistakes ({0})'],
    'To‘g‘ri javob:': ['Правильный ответ:', 'Correct answer:'],
    'Ajoyib! Hammasi to‘g‘ri.': ['Отлично! Всё верно.', 'Excellent! All correct.'],
    'Juda yaxshi natija!': ['Очень хороший результат!', 'Great result!'],
    'Yaxshi. Darsni yana bir ko‘zdan kechirib, qayta urinib ko‘ring.': ['Хорошо. Просмотрите урок ещё раз и попробуйте снова.', 'Good. Review the lesson and try again.'],
    'Darsni qaytadan o‘qib, yana urinib ko‘ring. Albatta chiqadi!': ['Перечитайте урок и попробуйте снова. Обязательно получится!', 'Read the lesson again and retry. You will get it!'],
    'Eng yaxshi natija: {0} / {1}': ['Лучший результат: {0} / {1}', 'Best result: {0} / {1}'],
    'Qayta urinish': ['Ещё раз', 'Try again'],
    'Mavzuga qaytish': ['Назад к теме', 'Back to topic'],
    'Har bir qatorga mos javobni tanlang.': ['Выберите подходящий ответ для каждой строки.', 'Choose the matching answer for each row.'],
    '— tanlang —': ['— выберите —', '— choose —'],
    'Tekshirish': ['Проверить', 'Check'],
    'Avval javoblarni tanlang.': ['Сначала выберите ответы.', 'Choose the answers first.'],
    '{0} / {1} to‘g‘ri.': ['{0} / {1} верно.', '{0} / {1} correct.'],
    '{0}-vazifa / {1}': ['Задание {0} / {1}', 'Task {0} / {1}'],
    'O‘tkazib yuborish': ['Пропустить', 'Skip'],
    'Keyingi vazifa →': ['Следующее задание →', 'Next task →'],
    'O‘yinni oxirigacha o‘ynang — natija o‘zi saqlanadi.': ['Пройдите игру до конца — результат сохранится сам.', 'Play to the end; the result saves automatically.'],
    'To‘liq ekranda ochish': ['Открыть на весь экран', 'Open full screen'],
    'Saqlandi! Natija: {0} / {1}': ['Сохранено! Результат: {0} / {1}', 'Saved! Result: {0} / {1}'],
    ' ({0} ta xato)': [' ({0} ошибок)', ' ({0} mistakes)'],
    ' — xatosiz!': [' — без ошибок!', ' — no mistakes!'],

    /* Kirish va profil */
    'Xush kelibsiz!': ['Добро пожаловать!', 'Welcome!'],
    'Kim o‘qiydi?': ['Кто учится?', 'Who is learning?'],
    'Ismingizni yozing. Natijalaringiz, XP va yulduzlaringiz shu ism bilan saqlanadi.':
      ['Напишите своё имя. Результаты, XP и звёзды сохранятся под этим именем.', 'Type your name. Your results, XP and stars are saved under it.'],
    'Ism va familiya': ['Имя и фамилия', 'Full name'],
    'Masalan: Aliyev Sardor': ['Например: Алиев Сардор', 'For example: Sardor Aliyev'],
    'Sinf': ['Класс', 'Class'],
    'Masalan: 7-B': ['Например: 7-Б', 'For example: 7B'],
    'Boshlash →': ['Начать →', 'Start →'],
    'Yoki shu qurilmadagi o‘quvchini tanlang': ['Или выберите ученика на этом устройстве', 'Or pick a student on this device'],
    'O‘quvchi': ['Ученик', 'Student'],
    'yulduz': ['звёзд', 'stars'],
    'mavzu bajarildi': ['тем выполнено', 'topics done'],
    '{0} — {1} / {2} mavzu': ['{0} — {1} / {2} тем', '{0} — {1} / {2} topics'],
    'Boshqa o‘quvchi': ['Другой ученик', 'Switch student'],
    'O‘qituvchi uchun natijalar': ['Результаты для учителя', 'Results for the teacher'],
    'O‘qituvchi uchun': ['Для учителя', 'For the teacher'],
    'O‘quvchilar natijalari': ['Результаты учеников', 'Student results'],
    'Shu qurilmada o‘qigan barcha o‘quvchilar. Natijalar faqat shu brauzerda saqlanadi.':
      ['Все ученики, занимавшиеся на этом устройстве. Результаты хранятся только в этом браузере.', 'All students who studied on this device. Results are stored only in this browser.'],
    'Hali hech kim o‘qimagan.': ['Пока никто не занимался.', 'Nobody has studied yet.'],
    'O‘rtacha natija': ['Средний результат', 'Average score'],
    'Oxirgi faollik': ['Последняя активность', 'Last activity'],
    'O‘chirish': ['Удалить', 'Delete'],
    'Excel uchun yuklab olish (CSV)': ['Скачать для Excel (CSV)', 'Download for Excel (CSV)'],
    '{0} natijalari o‘chiriladi. Davom etasizmi?': ['Результаты {0} будут удалены. Продолжить?', '{0}’s results will be deleted. Continue?'],
    'Sahifa topilmadi': ['Страница не найдена', 'Page not found'],
    'Bosh sahifaga': ['На главную', 'Home'],

    /* Qulf (pullik qism) */
    '🔒 To‘liq platforma': ['🔒 Полная платформа', '🔒 Full platform'],
    'Bepul qismda har kursning birinchi bobi ochiq. To‘liq platformada yana <b>{0}</b> ta mavzu, <b>{1}</b> ta o‘yin va virtual kompyuterning <b>{2}</b> ta topshirig‘i bor.':
      ['В бесплатной части открыта первая глава каждого курса. В полной версии ещё <b>{0}</b> тем, <b>{1}</b> игр и <b>{2}</b> заданий виртуального компьютера.',
       'The free part opens the first chapter of every course. The full platform adds <b>{0}</b> topics, <b>{1}</b> games and <b>{2}</b> virtual computer tasks.'],
    'Davomini ochish': ['Открыть полную версию', 'Unlock the rest'],
    'Kodim bor': ['У меня есть код', 'I have a code'],
    '🔒 Bu qism to‘liq platformada': ['🔒 Эта часть в полной версии', '🔒 This part is in the full platform'],
    'Obuna Telegram bot orqali olinadi. To‘lov tasdiqlangach, bot sizga kirish kodini yuboradi.':
      ['Подписка оформляется через Telegram-бот. После подтверждения оплаты бот пришлёт код доступа.', 'Subscribe through the Telegram bot. Once payment is confirmed, the bot sends you an access code.'],
    '🔒 Yana {0} ta topshiriq to‘liq platformada.': ['🔒 Ещё {0} заданий в полной версии.', '🔒 {0} more tasks in the full platform.'],
    'To‘liq platforma ochiq: <b>{0}</b> gacha.': ['Полная платформа открыта до <b>{0}</b>.', 'Full platform unlocked until <b>{0}</b>.'],
    'To‘liq platforma ochiq.': ['Полная платформа открыта.', 'Full platform unlocked.'],
    'Shu qurilmadan chiqish': ['Выйти на этом устройстве', 'Sign out on this device'],
    'so‘m': ['сум', 'UZS'],
    'Muddatsiz': ['Бессрочно', 'Lifetime'],
    '1 yil': ['1 год', '1 year'],
    '{0} oy': ['{0} мес.', '{0} mo'],
    '{0} kun': ['{0} дн.', '{0} days'],
    'Eng qulay': ['Выгодно', 'Best value'],
    'oyiga {0}': ['{0} в месяц', '{0} per month'],
    'Telegram orqali obuna bo‘lish': ['Оформить в Telegram', 'Subscribe via Telegram'],
    'To‘lov tasdiqlangach, bot kirish kodini yuboradi. Kodni «Kodim bor» tugmasi orqali kiriting.':
      ['После подтверждения оплаты бот пришлёт код. Введите его через кнопку «У меня есть код».', 'After payment is confirmed, the bot sends a code. Enter it with “I have a code”.'],
    'Mavzu tartibi': ['Порядок темы', 'Topic steps'],
    'Amaliyotga o‘tish →': ['К практике →', 'Go to practice →'],
    'Darsni o‘qib bo‘lgach, bilimingizni shu amaliyotlarda mustahkamlang.': ['После урока закрепите знания в этих практиках.', 'After the lesson, reinforce what you learned with these practices.'],
    'Narxlar': ['Цены', 'Pricing'],
    'Kompyuter qanday ishlaydi?': ['Как работает компьютер?', 'How does a computer work?'],
    'Kompyuterni yig‘': ['Собери компьютер', 'Build a computer'],
    'Yangiliklar': ['Новости', 'News'],
    'Hammasi': ['Все', 'All'],
    'Barcha yangiliklar': ['Все новости', 'All news'],
    'Platformadagi yangiliklar, yangi darslar va onlayn darslarga takliflar.': ['Новости платформы, новые уроки и приглашения на онлайн-уроки.', 'Platform news, new lessons and invitations to online classes.'],
    'Qo‘shilish': ['Присоединиться', 'Join'],
    'Batafsil': ['Подробнее', 'Details'],
    'E’lon': ['Объявление', 'Announcement'],
    'To‘liq platformani oching': ['Откройте полную платформу', 'Unlock the full platform']
  };
  /* Kurs nomlari va tavsiflari */
  var KURS = {
    'kompyuter-savodxonligi': [['Компьютерная грамотность', 'Информация, устройство компьютера, файлы, офисные программы и безопасность в интернете.'], ['Computer literacy', 'Information, computer parts, files, office apps and staying safe online.']],
    'web': [['Веб-программирование', 'Создайте свою веб-страницу с помощью HTML и CSS.'], ['Web development', 'Build your own web page with HTML and CSS.']],
    'python': [['Python', 'Знакомимся с одним из самых популярных языков программирования.'], ['Python', 'Meet one of the most popular programming languages.']],
    'suniy-intellekt': [['Искусственный интеллект', 'Что такое ИИ, как он работает и как им правильно пользоваться.'], ['Artificial intelligence', 'What AI is, how it works and how to use it well.']],
    'kichiklar': [['Для малышей', 'Первое знакомство с компьютером для младших школьников: с играми и картинками.'], ['For little ones', 'A first meeting with the computer for young pupils, with games and pictures.']],
    'scratch-logo': [['Scratch и LOGO', 'Учимся составлять алгоритмы с командами черепашки и блоками Scratch.'], ['Scratch and LOGO', 'Learn to build algorithms with turtle commands and Scratch blocks.']],
    'tez-yozish': [['Быстрая печать', 'Упражнения для быстрой и безошибочной печати десятью пальцами.'], ['Touch typing', 'Exercises to type fast and accurately with ten fingers.']]
  };
  function ol() { try { var t = localStorage.getItem(KALIT); if (TILLAR.indexOf(t) >= 0) return t; } catch (e) {} return 'uz'; }
  var joriy = ol();
  function T(uz) {
    var r = uz, i = TILLAR.indexOf(joriy) - 1, a = arguments;
    if (i >= 0 && L[uz]) r = L[uz][i];
    return a.length > 1 ? r.replace(/\{(\d)\}/g, function (_, n) { return a[+n + 1]; }) : r;
  }
  window.T = T;
  window.TIL = {
    tillar: TILLAR,
    get kod() { return joriy; },
    qoy: function (t) { if (TILLAR.indexOf(t) < 0 || t === joriy) return; joriy = t; try { localStorage.setItem(KALIT, t); } catch (e) {} document.documentElement.lang = t; document.dispatchEvent(new CustomEvent('til-ozgardi')); },
    kurs: function (k, maydon) { var i = TILLAR.indexOf(joriy) - 1, x = KURS[k.id]; return i >= 0 && x ? x[i][maydon === 'tavsif' ? 1 : 0] : k[maydon]; },
    /* Bildirishnoma matni: {uz:'..', ru:'..', en:'..'} — tanlangan til bo‘lmasa o‘zbekchasi */
    matn: function (o) { return o ? (typeof o === 'string' ? o : o[joriy] || o.uz || '') : ''; }
  };
  document.documentElement.lang = joriy;
})();
