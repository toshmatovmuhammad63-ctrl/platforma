/* Shaxsiy kabinet: daraja, faollik, kurslar, yutuqlar, natijalar tarixi, obuna va sertifikatlar.
   To‘liq platformada (server) natijalar bulutga saqlanadi: bitta kod bilan kirgan hamma qurilma bitta kabinetni ko‘radi.
   Bepul saytda hammasi shu brauzerda saqlanadi. ilova.js PLATFORMA_ICH orqali ichki ma’lumotni beradi. */
(function () {
  'use strict';
  var HOLAT_KALIT = 'platforma-kabinet-v1';

  /* ---------- Tarjimalar: [ruscha, inglizcha] ---------- */
  var L = {
    'Shaxsiy kabinet': ['Личный кабинет', 'My dashboard'],
    'Kurslar': ['Курсы', 'Courses'],
    '{0}-daraja': ['Уровень {0}', 'Level {0}'],
    'Keyingi darajagacha {0} XP': ['До следующего уровня {0} XP', '{0} XP to the next level'],
    'Eng yuqori daraja': ['Наивысший уровень', 'Top level'],
    'Boshlovchi': ['Новичок', 'Beginner'], 'Izlanuvchi': ['Исследователь', 'Explorer'], 'Bilimdon': ['Знаток', 'Achiever'],
    'Usta': ['Мастер', 'Skilled'], 'Ekspert': ['Эксперт', 'Expert'], 'Professional': ['Профессионал', 'Professional'], 'Ustoz': ['Наставник', 'Master'],
    '{0} kun ketma-ket': ['{0} дн. подряд', '{0}-day streak'],
    'yulduz': ['звёзд', 'stars'],
    'Bulutda saqlangan': ['Сохранено в облаке', 'Saved to the cloud'],
    'Saqlanmoqda…': ['Сохраняем…', 'Saving…'],
    'Internet yo‘q: keyin saqlanadi': ['Нет интернета: сохраним позже', 'Offline: will save later'],
    'Shu qurilmada saqlanadi': ['Сохраняется на этом устройстве', 'Saved on this device'],
    'mavzu bajarildi': ['тем пройдено', 'topics done'],
    'amaliyot bajarildi': ['практик выполнено', 'practices done'],
    'o‘rtacha natija': ['средний результат', 'average score'],
    'faol kun': ['активных дней', 'active days'],
    'Obuna': ['Подписка', 'Subscription'],
    'To‘liq platforma faol': ['Полная платформа активна', 'Full platform active'],
    '{0} gacha': ['до {0}', 'until {0}'],
    'Muddatsiz': ['Бессрочно', 'No expiry'],
    '{0} kun qoldi': ['Осталось {0} дн.', '{0} days left'],
    'Bugun tugaydi': ['Заканчивается сегодня', 'Ends today'],
    'Kirish kodi': ['Код доступа', 'Access code'],
    'Qurilmalar': ['Устройства', 'Devices'],
    'Uzaytirish': ['Продлить', 'Renew'],
    'Shu qurilmadan chiqish': ['Выйти на этом устройстве', 'Sign out on this device'],
    'Bepul rejim': ['Бесплатный режим', 'Free mode'],
    'To‘liq platformada:': ['В полной платформе:', 'With the full platform:'],
    'barcha mavzular, o‘yinlar va virtual kompyuter topshiriqlari': ['все темы, игры и задания виртуального компьютера', 'all topics, games and virtual computer tasks'],
    'natijalar bulutda: telefon va kompyuterda bir xil kabinet': ['результаты в облаке: один кабинет на телефоне и компьютере', 'results in the cloud: one dashboard on phone and computer'],
    'kurs tugagach, tekshiriladigan raqamli sertifikat': ['после курса — сертификат с номером для проверки', 'a numbered, verifiable certificate after each course'],
    'Obuna bo‘lish': ['Оформить подписку', 'Subscribe'],
    'Kodim bor': ['У меня есть код', 'I have a code'],
    'Faollik': ['Активность', 'Activity'],
    'So‘nggi 16 hafta': ['Последние 16 недель', 'Last 16 weeks'],
    'Bu hafta: {0} XP': ['На этой неделе: {0} XP', 'This week: {0} XP'],
    'Eng uzun seriya: {0} kun': ['Самая длинная серия: {0} дн.', 'Longest streak: {0} days'],
    'Kam': ['Меньше', 'Less'], 'Ko‘p': ['Больше', 'More'],
    'Du': ['Пн', 'Mo'], 'Chor': ['Ср', 'We'], 'Ju': ['Пт', 'Fr'],
    'Kurslar bo‘yicha': ['Прогресс по курсам', 'Course progress'],
    '{0} / {1} mavzu': ['{0} / {1} тем', '{0} / {1} topics'],
    'Boshlash': ['Начать', 'Start'], 'Davom etish': ['Продолжить', 'Continue'], 'Takrorlash': ['Повторить', 'Review'],
    'Sertifikat olish': ['Получить сертификат', 'Get certificate'],
    'Sertifikatni ko‘rish': ['Открыть сертификат', 'View certificate'],
    '🔒 Sertifikat to‘liq platformada': ['🔒 Сертификат — в полной платформе', '🔒 Certificate is in the full platform'],
    'Yutuqlar': ['Достижения', 'Achievements'],
    '{0} / {1} ta ochildi': ['Открыто {0} из {1}', '{0} of {1} unlocked'],
    'Natijalar tarixi': ['История результатов', 'Results history'],
    'Hali natija yo‘q. Birinchi amaliyotni bajaring!': ['Результатов пока нет. Выполните первую практику!', 'No results yet. Do your first practice!'],
    'Hammasini ko‘rsatish ({0})': ['Показать все ({0})', 'Show all ({0})'],
    '{0} marta': ['{0} раз', '{0}×'],
    'Sertifikatlar': ['Сертификаты', 'Certificates'],
    'Sozlamalar': ['Настройки', 'Settings'],
    'Ismni o‘zgartirish': ['Изменить имя', 'Change name'],
    'Saqlash': ['Сохранить', 'Save'],
    'Boshqa profil': ['Другой профиль', 'Another profile'],
    'O‘qituvchi uchun natijalar': ['Результаты для учителя', 'Results for teachers'],
    'Natijalar nusxasi': ['Копия результатов', 'Results backup'],
    'Nusxani yuklab olish': ['Скачать копию', 'Download backup'],
    'Nusxadan tiklash': ['Восстановить из копии', 'Restore from backup'],
    'Nusxadagi natijalar shu profilga qo‘shildi.': ['Результаты из копии добавлены в этот профиль.', 'Backup results were added to this profile.'],
    'Bu fayl platforma nusxasi emas.': ['Этот файл не копия платформы.', 'This file is not a platform backup.'],
    'Chiqish': ['Выйти', 'Sign out'],
    'Shu qurilmada profildan chiqasizmi? Natijalar saqlanib qoladi.': ['Выйти из профиля на этом устройстве? Результаты сохранятся.', 'Sign out of the profile on this device? Results stay saved.'],
    'Bulutda «{0}» nomli kabinet bor.': ['В облаке есть кабинет «{0}».', 'There is a cloud dashboard named “{0}”.'],
    'Shu profilni unga ulash mumkin (natijalar qo‘shiladi) yoki uni alohida ochish mumkin.': ['Можно привязать к нему этот профиль (результаты сложатся) или открыть его отдельно.', 'You can link this profile to it (results are combined) or open it separately.'],
    'Shu profilni ulash': ['Привязать этот профиль', 'Link this profile'],
    '«{0}» ni ochish': ['Открыть «{0}»', 'Open “{0}”'],
    'Bulutdagi kabinetingiz': ['Ваш кабинет в облаке', 'Your cloud dashboard'],
    '{0} · {1} XP — o‘sha natijalar bilan davom eting': ['{0} · {1} XP — продолжите с этими результатами', '{0} · {1} XP — continue with those results'],
    'Bu qurilmadagi profil bulutga ulanmagan. Bulutga «{0}» ulangan.': ['Этот профиль не привязан к облаку. К облаку привязан «{0}».', 'This profile is not linked to the cloud. “{0}” is linked.'],
    'Sertifikat': ['Сертификат', 'Certificate'],
    'Sertifikatdagi ism va familiya': ['Имя и фамилия в сертификате', 'Full name on the certificate'],
    'Ismni to‘liq va to‘g‘ri yozing: sertifikatda shunday chiqadi.': ['Напишите полное имя правильно: так оно будет в сертификате.', 'Write your full name correctly: it will appear like this.'],
    'Sertifikatni yaratish': ['Создать сертификат', 'Create certificate'],
    'Bekor qilish': ['Отмена', 'Cancel'],
    'Yuklab olish (PNG)': ['Скачать (PNG)', 'Download (PNG)'],
    'Chop etish yoki PDF': ['Печать или PDF', 'Print or PDF'],
    'Tekshirish havolasini nusxalash': ['Копировать ссылку проверки', 'Copy verification link'],
    'Nusxalandi': ['Скопировано', 'Copied'],
    'Yopish': ['Закрыть', 'Close'],
    'Sertifikat yaratilmadi. Internetni tekshirib, qayta urinib ko‘ring.': ['Не удалось создать сертификат. Проверьте интернет и попробуйте снова.', 'Could not create the certificate. Check the internet and try again.'],
    'Yangi yutuq: {0}': ['Новое достижение: {0}', 'New achievement: {0}'],
    'Ochilgan: {0}': ['Получено: {0}', 'Unlocked: {0}'],
    /* sertifikat matni */
    'SERTIFIKAT': ['СЕРТИФИКАТ', 'CERTIFICATE'],
    'kursni muvaffaqiyatli tamomlaganligi haqida': ['об успешном завершении курса', 'of successful course completion'],
    'Ushbu sertifikat': ['Настоящий сертификат подтверждает, что', 'This is to certify that'],
    'kursini to‘liq o‘zlashtirganini tasdiqlaydi': ['полностью освоил(а) курс', 'has fully completed the course'],
    '{0} ta mavzu · o‘rtacha natija {1}% · {2} XP': ['{0} тем · средний результат {1}% · {2} XP', '{0} topics · average score {1}% · {2} XP'],
    'Berilgan sana': ['Дата выдачи', 'Date of issue'],
    'Sertifikat raqami': ['Номер сертификата', 'Certificate No.'],
    'Tekshirish': ['Проверка', 'Verify at'],
    'Muallif va o‘qituvchi': ['Автор и преподаватель', 'Author and instructor'],
    'Platforma muallifi': ['Автор платформы', 'Platform author'],
    'PROPC.uz platformasi': ['Платформа PROPC.uz', 'PROPC.uz platform'],
    'Onlayn o‘quv platformasi': ['Онлайн-платформа обучения', 'Online learning platform'],
    'Haqiqiyligini tekshiring': ['Проверьте подлинность', 'Verify authenticity'],
    'Telefon kamerasi bilan QR kodni skanerlang': ['Отсканируйте QR-код камерой телефона', 'Scan the QR code with your phone camera'],
    'Ushbu sertifikat egasi': ['Владелец сертификата', 'This certifies that'],
    'quyidagi kursni muvaffaqiyatli tamomladi:': ['успешно окончил(а) курс:', 'has successfully completed the course:'],
    'o‘rtacha natija': ['средний результат', 'average score'],
    'Informatika o‘qituvchisi, AI mutaxassisi': ['Учитель информатики, AI-специалист', 'Computer science teacher, AI specialist'],
    'Toshkent viloyati Ohangaron shahar 5-maktab': ['Ташкентская обл., г. Ахангаран, школа № 5', 'School No. 5, Ohangaron, Tashkent region'],
    /* haftalik reyting */
    'Haftalik reyting': ['Рейтинг недели', 'Weekly ranking'],
    'So‘nggi 7 kun': ['Последние 7 дней', 'Last 7 days'],
    'Reyting yuklanmoqda…': ['Загрузка рейтинга…', 'Loading the ranking…'],
    'Bu hafta hali hech kim XP yig‘magan. Birinchi bo‘ling!': ['На этой неделе ещё никто не набрал XP. Будьте первым!', 'No one has earned XP this week yet. Be the first!'],
    'Siz: {0}-o‘rin, {1} XP': ['Вы: {0}-е место, {1} XP', 'You: place {0}, {1} XP'],
    'Siz hali reytingda yo‘qsiz: bitta dars o‘qing.': ['Вас пока нет в рейтинге: пройдите один урок.', 'You are not ranked yet: finish one lesson.'],
    'Reytingda ismim ko‘rinmasin': ['Не показывать моё имя в рейтинге', 'Hide my name from the ranking'],
    'Reyting hozir ochilmadi.': ['Рейтинг сейчас недоступен.', 'The ranking is unavailable right now.'],
    'siz': ['вы', 'you'],
    /* profil rasmi */
    'Rasm qo‘yish': ['Добавить фото', 'Add photo'],
    'Rasmni almashtirish': ['Сменить фото', 'Change photo'],
    'Rasmni olib tashlash': ['Удалить фото', 'Remove photo'],
    'Rasmingiz haftalik reytingda boshqa o‘quvchilarga ham ko‘rinadi. O‘zingizning yoki chiroyli rasm tanlang. Davom etasizmi?': ['Ваше фото увидят другие ученики в рейтинге недели. Выберите своё или красивое фото. Продолжить?', 'Other learners will see your photo in the weekly ranking. Pick your own or a nice picture. Continue?'],
    'Rasm saqlanmadi. Boshqa rasm tanlab ko‘ring.': ['Фото не сохранилось. Попробуйте другое.', 'The photo was not saved. Try another one.'],
    'Rasm yuklanmoqda…': ['Фото загружается…', 'Uploading the photo…'],
    'Profil rasmini olib tashlaysizmi?': ['Удалить фото профиля?', 'Remove your profile photo?'],
    'Kalendar': ['Календарь', 'Calendar'],
    'Oldingi oy': ['Предыдущий месяц', 'Previous month'],
    'Keyingi oy': ['Следующий месяц', 'Next month'],
    'Shu oyda: {0} faol kun, {1} XP': ['В этом месяце: {0} активных дней, {1} XP', 'This month: {0} active days, {1} XP']
  };
  function t(uz) {
    var i = window.TIL ? TIL.tillar.indexOf(TIL.kod) - 1 : -1, r = i >= 0 && L[uz] ? L[uz][i] : uz, a = arguments;
    return a.length > 1 ? r.replace(/\{(\d)\}/g, function (_, n) { return a[+n + 1]; }) : r;
  }

  /* ---------- Yutuqlar ro‘yxati ---------- */
  var YUTUQ = [
    { id: 'ilk', nom: ['Birinchi qadam', 'Первый шаг', 'First step'], izoh: ['Birinchi amaliyotni bajaring', 'Выполните первую практику', 'Complete your first practice'], d: 1, k: 'amal', n: 1, b: 'qadam' },
    { id: 'dars10', nom: ['Kitobxon', 'Книголюб', 'Bookworm'], izoh: ['10 ta darsni o‘qing', 'Прочитайте 10 уроков', 'Read 10 lessons'], d: 1, k: 'dars', n: 10, b: 'kitob' },
    { id: 'seriya3', nom: ['Barqaror', 'Стабильность', 'Steady'], izoh: ['3 kun ketma-ket o‘qing', 'Занимайтесь 3 дня подряд', 'Learn 3 days in a row'], d: 1, k: 'seriya', n: 3, b: 'olov' },
    { id: 'xp500', nom: ['500 XP', '500 XP', '500 XP'], izoh: ['500 XP to‘plang', 'Наберите 500 XP', 'Earn 500 XP'], d: 1, k: 'xp', n: 500, b: 'chaqmoq' },
    { id: 'mavzu10', nom: ['Mavzu ustasi', 'Мастер тем', 'Topic master'], izoh: ['10 ta mavzuni to‘liq bajaring', 'Полностью пройдите 10 тем', 'Fully complete 10 topics'], d: 2, k: 'mavzu', n: 10, b: 'bayroq' },
    { id: 'alo10', nom: ['A’lochi', 'Отличник', 'Top student'], izoh: ['10 ta amaliyotni 100% bajaring', 'Выполните 10 практик на 100%', 'Score 100% on 10 practices'], d: 2, k: 'alo', n: 10, b: 'nishon' },
    { id: 'seriya7', nom: ['Bir hafta', 'Целая неделя', 'Full week'], izoh: ['7 kun ketma-ket o‘qing', 'Занимайтесь 7 дней подряд', 'Learn 7 days in a row'], d: 2, k: 'seriya', n: 7, b: 'olov' },
    { id: 'yulduz50', nom: ['Yulduzlar yo‘li', 'Звёздный путь', 'Star path'], izoh: ['50 ta yulduz yig‘ing', 'Соберите 50 звёзд', 'Collect 50 stars'], d: 2, k: 'yulduz', n: 50, b: 'yulduz' },
    { id: 'xp2000', nom: ['2000 XP', '2000 XP', '2000 XP'], izoh: ['2000 XP to‘plang', 'Наберите 2000 XP', 'Earn 2000 XP'], d: 2, k: 'xp', n: 2000, b: 'chaqmoq' },
    { id: 'kurs1', nom: ['Bitiruvchi', 'Выпускник', 'Graduate'], izoh: ['Bitta kursni to‘liq tamomlang', 'Полностью завершите один курс', 'Fully complete one course'], d: 3, k: 'kurs', n: 1, b: 'shapka' },
    { id: 'mavzu50', nom: ['Bilim qal’asi', 'Крепость знаний', 'Knowledge fortress'], izoh: ['50 ta mavzuni to‘liq bajaring', 'Полностью пройдите 50 тем', 'Fully complete 50 topics'], d: 3, k: 'mavzu', n: 50, b: 'qala' },
    { id: 'seriya30', nom: ['Temir iroda', 'Железная воля', 'Iron will'], izoh: ['30 kun ketma-ket o‘qing', 'Занимайтесь 30 дней подряд', 'Learn 30 days in a row'], d: 3, k: 'seriya', n: 30, b: 'olov' },
    { id: 'xp5000', nom: ['5000 XP', '5000 XP', '5000 XP'], izoh: ['5000 XP to‘plang', 'Наберите 5000 XP', 'Earn 5000 XP'], d: 3, k: 'xp', n: 5000, b: 'toj' },
    { id: 'kurs3', nom: ['Ko‘p qirrali', 'Разносторонний', 'All-rounder'], izoh: ['3 ta kursni tamomlang', 'Завершите 3 курса', 'Complete 3 courses'], d: 3, k: 'kurs', n: 3, b: 'kubok' }
  ];
  function yNom(y) { var i = window.TIL ? TIL.tillar.indexOf(TIL.kod) : 0; return y.nom[i < 0 ? 0 : i]; }
  function yIzoh(y) { var i = window.TIL ? TIL.tillar.indexOf(TIL.kod) : 0; return y.izoh[i < 0 ? 0 : i]; }

  var BELGI_YO = {
    qadam: 'M8 22c2-1 3-4 3-7s-1-5-3-5-3 2-3 5 1 6 3 7Zm8-6c2-1 3-4 3-7s-1-5-3-5-3 2-3 5 1 6 3 7Z',
    kitob: 'M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5Zm16 0c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5Z',
    olov: 'M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.8 1.2 2.8 2.3 3.2C10.6 9.2 11 6 12 3Z',
    chaqmoq: 'M13 2 5 13.5h6L10 22l9-12.5h-6.2Z',
    bayroq: 'M6 3v18M6 4h11l-2.5 4L17 12H6',
    nishon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
    yulduz: 'm12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9Z',
    shapka: 'M2 9.5 12 5l10 4.5-10 4.5Zm4 2.3V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.2l-6 2.7ZM21 10v5',
    qala: 'M4 21V9h3V6h2v3h2V6h2v3h2V6h2v3h3v12h-6v-5a2 2 0 0 0-4 0v5Z',
    toj: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5Z',
    kubok: 'M7 4h10v4a5 5 0 0 1-10 0Zm0 2H4a3 3 0 0 0 3 4m10-4h3a3 3 0 0 1-3 4M12 13v4m-4 3h8l-1-3H9Z'
  };
  var DARAJA_RANG = { 1: ['#e7b98f', '#a8693a', '#7a4520'], 2: ['#f1f5f9', '#a5b1c2', '#64748b'], 3: ['#fde68a', '#d99a1e', '#9a6a08'] };
  function medal(y, bor, n) {
    var r = DARAJA_RANG[y.d], g = 'mg' + y.id + (n || '');
    return '<svg viewBox="0 0 64 72" class="medal' + (bor ? '' : ' yopiq') + '" aria-hidden="true"><defs>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + r[0] + '"/><stop offset=".55" stop-color="' + r[1] + '"/><stop offset="1" stop-color="' + r[2] + '"/></linearGradient>' +
      '<linearGradient id="' + g + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="M20 44 14 70l10-5 6 7 2-26Z" fill="#0f766e"/><path d="M44 44l6 26-10-5-6 7-2-26Z" fill="#115e59"/>' +
      '<path d="M32 3 55 16v26L32 55 9 42V16Z" fill="url(#' + g + ')" stroke="' + r[2] + '" stroke-width="1.5"/>' +
      '<path d="M32 9 50 19v20L32 49 14 39V19Z" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/>' +
      '<path d="M32 3 55 16v6L32 9 9 22v-6Z" fill="url(#' + g + 'l)"/>' +
      '<g transform="translate(20 17)"><path d="' + BELGI_YO[y.b] + '" fill="#fff" fill-opacity=".92" stroke="' + r[2] + '" stroke-opacity=".35" stroke-width=".8" stroke-linejoin="round"/></g></svg>';
  }

  /* ---------- Hisoblash ---------- */
  function I() { return window.PLATFORMA_ICH; }
  function sanaKalit(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function sanaYoz(s) { var d = String(s || '').slice(0, 10).split('-'); return d.length === 3 ? d[2] + '.' + d[1] + '.' + d[0] : ''; }
  function f(x) { var j = x && (x.engJami || x.jami); return j ? (x.eng || 0) / j : 0; }
  function xpHisob(o) {
    var n = 0;
    Object.keys(o.dars || {}).forEach(function (k) { if (o.dars[k]) n += 20; });
    Object.keys(o.tekshir || {}).forEach(function (k) { if (o.tekshir[k] === true) n += 5; });
    Object.keys(o.amal || {}).forEach(function (k) { n += Math.round(Math.min(1, f(o.amal[k])) * 100); });
    return n;
  }
  /* Ikki nusxani qo‘shish (kabinet.py dagi qosh() bilan bir xil qoida) */
  function qosh(a, b) {
    a = a || {}; b = b || {};
    var r = {}, k;
    for (k in a) r[k] = a[k];
    for (k in b) if (['dars', 'amal', 'tekshir', 'kunlar', 'yutuq', 'xp', 'ism', 'eski', 'eskiOk'].indexOf(k) < 0 && !(k in r)) r[k] = b[k];
    r.dars = {}; [a.dars, b.dars].forEach(function (x) { for (var k in x || {}) if (x[k]) r.dars[k] = x[k]; });
    r.tekshir = {}; [a.tekshir, b.tekshir].forEach(function (x) { for (var k in x || {}) r.tekshir[k] = !!r.tekshir[k] || !!x[k]; });
    r.amal = {}; for (k in a.amal || {}) r.amal[k] = a.amal[k];
    for (k in b.amal || {}) {
      var v = b.amal[k], e = r.amal[k];
      if (!v || typeof v !== 'object') continue;
      if (!e) { r.amal[k] = v; continue; }
      var y = {}, s = f(v) > f(e) ? v : e, q; for (q in s) y[q] = s[q];
      y.marta = Math.max(e.marta || 0, v.marta || 0); y.sana = String(e.sana || '') > String(v.sana || '') ? e.sana : v.sana;
      r.amal[k] = y;
    }
    r.kunlar = {}; [a.kunlar, b.kunlar].forEach(function (x) { for (var k in x || {}) r.kunlar[k] = Math.max(r.kunlar[k] || 0, +x[k] || 0); });
    r.yutuq = {}; [a.yutuq, b.yutuq].forEach(function (x) { for (var k in x || {}) r.yutuq[k] = r.yutuq[k] && r.yutuq[k] < x[k] ? r.yutuq[k] : x[k]; });
    r.xp = Math.max(a.xp || 0, b.xp || 0, xpHisob(r));
    if (a.eski || b.eski) { r.eski = {}; [a.eski, b.eski].forEach(function (x) { for (var k in x || {}) r.eski[k] = 1; }); }
    if (a.eskiOk || b.eskiOk) r.eskiOk = 1;
    /* maqola loyihalari: har biri alohida, keyinroq o‘zgartirilgani (yoki o‘chirilgani) qoladi */
    if (a.loyihalar || b.loyihalar) { r.loyihalar = {}; [a.loyihalar, b.loyihalar].forEach(function (x) { for (var k in x || {}) { var v = x[k]; if (v && typeof v === 'object' && (!r.loyihalar[k] || (+v.v || 0) > (+r.loyihalar[k].v || 0))) r.loyihalar[k] = v; } }); }
    r.ism = a.ism || b.ism;
    return r;
  }
  function birlashtir(S, m) { var r = qosh(S, m); for (var k in r) S[k] = r[k]; }

  function seriyalar(kunlar) {
    var bor = kunlar || {}, d = new Date(), joriy = 0, eng = 0, ket = 0;
    if (!(sanaKalit(d) in bor)) d.setDate(d.getDate() - 1);
    while (sanaKalit(d) in bor) { joriy++; d.setDate(d.getDate() - 1); }
    Object.keys(bor).sort().forEach(function (k, i, a) {
      if (i && (new Date(k + 'T12:00') - new Date(a[i - 1] + 'T12:00')) / 864e5 === 1) ket++; else ket = 1;
      if (ket > eng) eng = ket;
    });
    return { joriy: joriy, eng: Math.max(eng, joriy) };
  }
  var CHEGARA = [0, 100, 250, 500, 900, 1400, 2000, 2800, 3800, 5000, 6500, 8500, 11000, 14000, 18000];
  var UNVON = ['Boshlovchi', 'Boshlovchi', 'Izlanuvchi', 'Izlanuvchi', 'Bilimdon', 'Bilimdon', 'Usta', 'Usta', 'Ekspert', 'Ekspert', 'Professional', 'Professional', 'Ustoz', 'Ustoz', 'Ustoz'];
  function daraja(xp) {
    var i = 0; while (i + 1 < CHEGARA.length && xp >= CHEGARA[i + 1]) i++;
    var keyingi = CHEGARA[i + 1];
    return { n: i + 1, unvon: UNVON[i], qoldi: keyingi ? keyingi - xp : 0, foiz: keyingi ? Math.round((xp - CHEGARA[i]) * 100 / (keyingi - CHEGARA[i])) : 100 };
  }
  function umumiy() {
    var X = I(), S = X.S, P = window.PLATFORMA, r = { mavzu: 0, mavzuJami: 0, amal: 0, alo: 0, yulduz: 0, dars: 0, kurs: 0, ball: 0, jami: 0, kurslar: [] };
    Object.keys(S.amal || {}).forEach(function (k) { var a = S.amal[k]; r.amal++; if (f(a) >= 1) r.alo++; r.yulduz += X.yulduz(a.eng, a.engJami || a.jami); r.ball += f(a); r.jami++; });
    Object.keys(S.dars || {}).forEach(function (k) { if (S.dars[k]) r.dars++; });
    P.kurslar.forEach(function (k) {
      var x = X.kursHisob(k.id); if (!x.tayyor && !x.yopiq) return;
      r.mavzu += x.tugadi; r.mavzuJami += x.tayyor + x.yopiq;
      var tugadi = x.tayyor > 0 && !x.yopiq && x.tugadi === x.tayyor;
      if (tugadi) r.kurs++;
      var b = 0, j = 0, pre = k.id + '/';
      Object.keys(S.amal || {}).forEach(function (q) { if (q.indexOf(pre) === 0) { b += Math.min(1, f(S.amal[q])); j++; } });
      r.kurslar.push({ k: k, x: x, tugadi: tugadi, ortacha: j ? Math.round(b * 100 / j) : 0, boshlandi: j > 0 || Object.keys(S.dars || {}).some(function (q) { return q.indexOf(pre) === 0; }) });
    });
    r.ortacha = r.jami ? Math.round(r.ball * 100 / r.jami) : 0;
    r.seriya = seriyalar(S.kunlar);
    r.kunlar = Object.keys(S.kunlar || {}).length;
    return r;
  }
  function yQiymat(y, u, S) { return { amal: u.amal, dars: u.dars, seriya: u.seriya.eng, xp: S.xp || 0, mavzu: u.mavzu, alo: u.alo, yulduz: u.yulduz, kurs: u.kurs }[y.k] || 0; }
  /* Yangi ochilgan yutuqlarni yozib qo‘yadi; ochilganlar ro‘yxatini qaytaradi */
  function yutuqTekshir(xabar) {
    var X = I(), S = X.S; if (S === X.BOSH) return [];
    var u = umumiy(), yangi = [];
    S.yutuq = S.yutuq || {};
    YUTUQ.forEach(function (y) { if (!S.yutuq[y.id] && yQiymat(y, u, S) >= y.n) { S.yutuq[y.id] = sanaKalit(new Date()); yangi.push(y); } });
    if (yangi.length && xabar) yangi.forEach(function (y, i) { setTimeout(function () { toast(medal(y, true, 't') + '<span><small>' + t('Yangi yutuq: {0}', '') + '</small><b>' + X.esc(yNom(y)) + '</b></span>'); }, 400 + i * 1800); });
    return yangi;
  }
  function toast(ich) {
    var e = document.createElement('div'); e.className = 'kb-toast'; e.innerHTML = ich;
    document.body.appendChild(e); setTimeout(function () { e.classList.add('ket'); }, 3200); setTimeout(function () { e.remove(); }, 3800);
  }

  /* ---------- Bulut bilan sinxronlash ---------- */
  var BULUT = null, holat = 'mahalliy', vaqt = null, jim = false, oxirgiSaqlash = 0;
  function bulutda() { return !!(window.QULF && QULF.server && QULF.ochiq); }
  function ulanganmi() { var X = I(); return bulutda() && X.DB.bulut && X.DB.bulut === X.DB.joriy && X.S !== X.BOSH; }
  function holatYoz(h) { holat = h; var e = document.getElementById('kbSinx'); if (e) e.outerHTML = sinxHtml(); }
  function sinxHtml() {
    var m = { tayyor: ['ok', t('Bulutda saqlangan')], yuborilmoqda: ['kut', t('Saqlanmoqda…')], oflayn: ['yoq', t('Internet yo‘q: keyin saqlanadi')], mahalliy: ['', t('Shu qurilmada saqlanadi')] }[ulanganmi() ? holat : 'mahalliy'] || ['', ''];
    return '<span class="kb-chip kb-sinx ' + m[0] + '" id="kbSinx"><i aria-hidden="true"></i>' + m[1] + '</span>';
  }
  function jonat(beacon) {
    var X = I(); if (!ulanganmi()) return;
    clearTimeout(vaqt); vaqt = null;
    var tana = JSON.stringify({ ism: X.S.ism, malumot: X.S });
    /* juda katta bo‘lsa, loyihalar shu qurilmada qoladi: natijalar baribir saqlansin */
    if (X.S.loyihalar && new Blob([tana]).size > 390000) { var m = {}; for (var k in X.S) if (k !== 'loyihalar') m[k] = X.S[k]; tana = JSON.stringify({ ism: X.S.ism, malumot: m }); }
    if (beacon && navigator.sendBeacon) { try { navigator.sendBeacon('kabinet/saqla', new Blob([tana], { type: 'application/json' })); } catch (e) {} return; }
    holatYoz('yuborilmoqda');
    fetch('kabinet/saqla', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: tana })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (j) {
        oxirgiSaqlash = Date.now();
        try { localStorage.setItem(HOLAT_KALIT, JSON.stringify({ kutadi: false, vaqt: oxirgiSaqlash })); } catch (e) {}
        if (j && j.malumot && X.S !== X.BOSH && X.DB.bulut === X.DB.joriy) { jim = true; birlashtir(X.S, j.malumot); X.saqla(); jim = false; if (!j.malumot.eskiOk) X.eskiTekshir(true); }
        if (BULUT) { BULUT.malumot = j.malumot; BULUT.ism = X.S.ism; }
        holatYoz('tayyor');
      })
      .catch(function () { try { localStorage.setItem(HOLAT_KALIT, JSON.stringify({ kutadi: true })); } catch (e) {} holatYoz('oflayn'); });
  }
  function ozgardi() {
    if (jim) return;
    var X = I(); if (X.S === X.BOSH) return;
    jim = true; if (yutuqTekshir(true).length) X.saqla(); jim = false;
    if (BULUT && bulutda() && !X.DB.bulut) return ula();   /* profil endi tanlandi — bulutga ulaymiz */
    if (!ulanganmi()) return;
    clearTimeout(vaqt); vaqt = setTimeout(jonat, 2500);
  }
  function normal(s) { return String(s || '').toLowerCase().replace(/[‘’ʻʼ`']/g, '').replace(/\s+/g, ' ').trim(); }
  function bulutIsmi() { return BULUT && BULUT.ism; }
  function bulutBor() { return !!(BULUT && BULUT.malumot && (Object.keys(BULUT.malumot.amal || {}).length || Object.keys(BULUT.malumot.dars || {}).length)); }
  /* Bulutdagi natijani shu qurilmaga ulash. Qaror kerak bo‘lsa (ismlar har xil) kabinetda tanlov chiqadi. */
  function ula() {
    var X = I(); if (!BULUT || X.S === X.BOSH) return;
    var DB = X.DB;
    if (DB.bulut && !DB.oq[DB.bulut]) DB.bulut = null;
    if (!DB.bulut) {
      if (bulutBor() && normal(BULUT.ism) && normal(BULUT.ism) !== normal(X.S.ism)) return;   /* tanlov kabinetda */
      DB.bulut = DB.joriy;
    }
    if (DB.bulut !== DB.joriy) return;
    if (BULUT.malumot) { jim = true; birlashtir(X.S, BULUT.malumot); yutuqTekshir(false); X.saqla(); jim = false; if (!BULUT.malumot.eskiOk) X.eskiTekshir(true); }
    jonat();
  }
  function boshla() {
    if (!bulutda()) return;
    fetch('kabinet/malumot', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (j) {
        BULUT = j; holat = 'tayyor'; ula();
        var h = (location.hash || '#/').replace(/^#\/?/, '');
        if (/^(profil|natijalar|kabinet)/.test(h) || document.body.classList.contains('eshikda')) I().yonalt();
      })
      .catch(function () { holat = 'oflayn'; });
    window.addEventListener('online', function () { var k; try { k = JSON.parse(localStorage.getItem(HOLAT_KALIT)); } catch (e) {} if (k && k.kutadi) jonat(); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && vaqt) jonat(true); });
    window.addEventListener('pagehide', function () { if (vaqt) jonat(true); });
  }
  /* Bulutdagi kabinetni yangi profil sifatida ochish */
  function bulutniOch() {
    var X = I(), m = BULUT.malumot || {}, id = 'o' + Date.now().toString(36);
    X.DB.oq[id] = qosh({ ism: BULUT.ism || 'O‘quvchi', yaratildi: new Date().toISOString(), dars: {}, amal: {}, tekshir: {}, xp: 0 }, m);
    X.DB.bulut = id;
    X.tanla(id);
  }

  /* ---------- Kirish sahifasidagi «Bulutdagi kabinetingiz» ---------- */
  function kirishKarta() {
    var X = I();
    if (!bulutda() || !bulutBor() || (X.DB.bulut && X.DB.oq[X.DB.bulut])) return '';
    return '<button type="button" class="kb-bulut-kir" id="kbBulutKir"><span class="kb-bulut-b" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 18a5 5 0 1 1 1.2-9.9A6 6 0 0 1 19.6 10 4 4 0 0 1 18 18Z"/><path d="m9.5 13 2 2 3.5-4"/></svg></span><span><b>' + t('Bulutdagi kabinetingiz') + '</b><small>' + X.esc(t('{0} · {1} XP — o‘sha natijalar bilan davom eting', BULUT.ism || '—', BULUT.malumot.xp || 0)) + '</small></span><span class="pt-strelka" aria-hidden="true">→</span></button>';
  }
  function kirishUla() { var b = document.getElementById('kbBulutKir'); if (b) b.addEventListener('click', bulutniOch); }

  /* ---------- Kabinet sahifasi ---------- */
  var tarixHammasi = false;
  /* Profil rasmi: faqat bulutga ulangan kabinetda; telefonda 256×256 JPEG qilib kichraytiriladi */
  function rasmBor() { return ulanganmi() && BULUT && BULUT.rasm; }
  function rasmTugmalar() {
    if (!ulanganmi()) return '';
    return '<div class="kb-rasm-t"><label class="kb-rasm-b">📷 ' + t(rasmBor() ? 'Rasmni almashtirish' : 'Rasm qo‘yish') + '<input type="file" id="kbRasm" accept="image/*" hidden></label>' +
      (rasmBor() ? '<button type="button" class="kb-rasm-b ikki" id="kbRasmOchir">' + t('Rasmni olib tashlash') + '</button>' : '') + '</div>';
  }
  function rasmKichrayt(fayl, tayyor) {
    var u = URL.createObjectURL(fayl), im = new Image();
    im.onload = function () {
      var o = 256, c = document.createElement('canvas'), k = Math.min(im.width, im.height); c.width = c.height = o;
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, o, o);
      x.drawImage(im, (im.width - k) / 2, (im.height - k) / 2, k, k, 0, 0, o, o); URL.revokeObjectURL(u);
      var q = 0.85, d = c.toDataURL('image/jpeg', q); while (d.length > 100000 && q > 0.4) { q -= 0.15; d = c.toDataURL('image/jpeg', q); }
      tayyor(d);
    };
    im.onerror = function () { URL.revokeObjectURL(u); tayyor(null); };
    im.src = u;
  }
  function rasmYubor(tana) {
    return fetch('kabinet/rasm', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(tana) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw 0; return j; }); });
  }
  function avatar(ism) { return String(ism || '?').split(' ').filter(Boolean).slice(0, 2).map(function (s) { return s[0]; }).join('').toUpperCase(); }
  function halqa(p, rang) {
    var r = 26, c = 2 * Math.PI * r;
    return '<svg viewBox="0 0 64 64" class="kb-halqa" aria-hidden="true"><circle cx="32" cy="32" r="' + r + '" fill="none" stroke="#e8edf3" stroke-width="7"/><circle cx="32" cy="32" r="' + r + '" fill="none" stroke="' + rang + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (c * p / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle">' + p + '%</text></svg>';
  }
  /* Faollik: haqiqiy oylik kalendar (kun raqamlari, bugun belgilangan, oylar orasida o‘tish) */
  var OYLAR = { uz: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'],
    ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  var HAFTA = { uz: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'], ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] };
  var kalOfset = 0;
  function tk() { return window.TIL && OYLAR[TIL.kod] ? TIL.kod : 'uz'; }
  function kalendarHtml(S) {
    var kun = S.kunlar || {}, bugun = new Date(), max = 1, L = tk();
    Object.keys(kun).forEach(function (k) { if (kun[k] > max) max = kun[k]; });
    var oy = new Date(bugun.getFullYear(), bugun.getMonth() - kalOfset, 1), y = oy.getFullYear(), m = oy.getMonth();
    var boshKun = (oy.getDay() + 6) % 7, kunlarSoni = new Date(y, m + 1, 0).getDate(), oyXp = 0, faol = 0, h = '';
    for (var i = 0; i < boshKun; i++) h += '<span class="kk bo"></span>';
    for (var d = 1; d <= kunlarSoni; d++) {
      var dt = new Date(y, m, d), k = sanaKalit(dt), v = k in kun ? +kun[k] || 0 : -1, kel = dt > bugun;
      var dar = v < 0 ? 0 : v === 0 ? 1 : Math.min(4, 1 + Math.ceil(v * 3 / max)); if (v > 0) { oyXp += v; faol++; }
      var bu = dt.toDateString() === bugun.toDateString();
      h += '<span class="kk d' + dar + (bu ? ' bugun' : '') + (kel ? ' kel' : '') + '" title="' + sanaYoz(k) + (v > 0 ? ' · ' + v + ' XP' : '') + '"><b>' + d + '</b>' + (v > 0 ? '<small>' + v + '</small>' : '') + '</span>';
    }
    var eng = 11;
    return '<div class="kb-kal-bosh"><button type="button" class="kb-kal-t" data-kal="1"' + (kalOfset >= eng ? ' disabled' : '') + ' aria-label="' + t('Oldingi oy') + '">‹</button>' +
      '<b>' + OYLAR[L][m] + ' ' + y + '</b><button type="button" class="kb-kal-t" data-kal="-1"' + (kalOfset <= 0 ? ' disabled' : '') + ' aria-label="' + t('Keyingi oy') + '">›</button></div>' +
      '<div class="kb-kal">' + HAFTA[L].map(function (x, j) { return '<span class="kh' + (j > 4 ? ' dam' : '') + '">' + x + '</span>'; }).join('') + h + '</div>' +
      '<p class="kb-kal-oy">' + t('Shu oyda: {0} faol kun, {1} XP', faol, oyXp) + '</p>';
  }
  function faollikHtml(S) {
    var kun = S.kunlar || {}, bugun = new Date(), hafta = 0, d;
    var dushanba = new Date(bugun); dushanba.setDate(dushanba.getDate() - ((dushanba.getDay() + 6) % 7));
    for (d = new Date(dushanba); d <= bugun; d.setDate(d.getDate() + 1)) hafta += kun[sanaKalit(d)] || 0;
    var s = seriyalar(kun);
    return '<section class="kb-blok kb-faollik"><div class="kb-blok-bosh"><h2>' + t('Faollik') + '</h2><span class="kb-kichik">' + t('Kalendar') + '</span></div>' +
      '<div id="kbKal">' + kalendarHtml(S) + '</div>' +
      '<div class="kb-faol-past"><span>' + t('Bu hafta: {0} XP', hafta) + '</span><span>' + t('Eng uzun seriya: {0} kun', s.eng) + '</span><span class="kb-shkala">' + t('Kam') + '<i class="d1"></i><i class="d2"></i><i class="d3"></i><i class="d4"></i>' + t('Ko‘p') + '</span></div></section>';
  }
  function obunaHtml() {
    var X = I(), esc = X.esc;
    if (bulutda()) {
      var tg = (BULUT && BULUT.tugash) || QULF.tugash || 0, qoldi = tg ? Math.ceil((tg * 1000 - Date.now()) / 864e5) : null;
      return '<section class="kb-blok kb-obuna faol"><div class="kb-blok-bosh"><h2>' + t('Obuna') + '</h2><span class="kb-chip ok"><i aria-hidden="true"></i>' + t('To‘liq platforma faol') + '</span></div>' +
        '<div class="kb-obuna-ich"><div class="kb-ob-katta"><b>' + (tg ? t('{0} gacha', sanaYoz(sanaKalit(new Date(tg * 1000)))) : t('Muddatsiz')) + '</b>' +
        (qoldi !== null ? '<span class="' + (qoldi <= 5 ? 'oz' : '') + '">' + (qoldi <= 0 ? t('Bugun tugaydi') : t('{0} kun qoldi', qoldi)) + '</span>' : '') + '</div>' +
        '<dl>' + (BULUT ? '<dt>' + t('Kirish kodi') + '</dt><dd><code>' + esc(BULUT.kod) + '</code></dd><dt>' + t('Qurilmalar') + '</dt><dd>' + BULUT.qurilma + ' / ' + BULUT.limit + '</dd>' : '') + '</dl></div>' +
        '<div class="kb-tugmalar"><a class="tugma" data-sotib href="' + QULF.havola + '">' + t('Uzaytirish') + '</a><a class="tugma ikkinchi" href="chiqish">' + t('Shu qurilmadan chiqish') + '</a></div></section>';
    }
    return '<section class="kb-blok kb-obuna"><div class="kb-blok-bosh"><h2>' + t('Obuna') + '</h2><span class="kb-chip">' + t('Bepul rejim') + '</span></div>' +
      '<p class="kb-ob-matn">' + t('To‘liq platformada:') + '</p><ul class="kb-afzal"><li>' + t('barcha mavzular, o‘yinlar va virtual kompyuter topshiriqlari') + '</li><li>' + t('natijalar bulutda: telefon va kompyuterda bir xil kabinet') + '</li><li>' + t('kurs tugagach, tekshiriladigan raqamli sertifikat') + '</li></ul>' +
      (QULF.narxlar ? QULF.narxlar() : '') +
      '<div class="kb-tugmalar"><a class="tugma" data-sotib href="' + QULF.havola + '"' + (QULF.server ? '' : ' target="_blank" rel="noopener"') + '>' + t('Obuna bo‘lish') + '</a><a class="tugma ikkinchi" href="' + QULF.kodHavola + '">' + t('Kodim bor') + '</a></div></section>';
  }
  /* Haftalik reyting: faqat to‘liq platformada, server so‘nggi 7 kunlik XP ni hisoblaydi */
  function reytingHtml(S) {
    if (!bulutda()) return '';
    return '<section class="kb-blok kb-reyting"><div class="kb-blok-bosh"><h2>' + t('Haftalik reyting') + '</h2><span class="kb-kichik">' + t('So‘nggi 7 kun') + '</span></div>' +
      '<div id="kbReytingIch"><p class="kb-kichik">' + t('Reyting yuklanmoqda…') + '</p></div>' +
      '<label class="kb-belgi"><input type="checkbox" id="kbReytingYashir"' + (S.reytingYashir ? ' checked' : '') + '> ' + t('Reytingda ismim ko‘rinmasin') + '</label></section>';
  }
  function reytingYukla() {
    var e = document.getElementById('kbReytingIch'); if (!e) return;
    var esc = I().esc, medal = { 1: '🥇', 2: '🥈', 3: '🥉' };
    fetch('kabinet/reyting', { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (j) {
        if (!document.body.contains(e)) return;
        var top = j.top || [];
        e.innerHTML = (top.length ? '<ol class="kb-reyting-royxat">' + top.map(function (x) {
          return '<li' + (x.men ? ' class="men"' : '') + '><span class="kr-o">' + (medal[x.o] || x.o) + '</span><span class="kr-av" aria-hidden="true">' + (x.rasm ? '<img src="kabinet/r/' + esc(x.rasm) + '" alt="" width="32" height="32" loading="lazy">' : esc(avatar(x.ism))) + '</span><span class="kr-ism">' + esc(x.ism) + (x.men ? ' <small>(' + t('siz') + ')</small>' : '') + '</span><b>' + x.xp + ' XP</b></li>';
        }).join('') + '</ol>' : '<p class="kb-kichik">' + t('Bu hafta hali hech kim XP yig‘magan. Birinchi bo‘ling!') + '</p>') +
          '<p class="kb-reyting-men">' + (j.men ? t('Siz: {0}-o‘rin, {1} XP', j.men.o, j.men.xp) : t('Siz hali reytingda yo‘qsiz: bitta dars o‘qing.')) + '</p>';
      })
      .catch(function () { if (document.body.contains(e)) e.innerHTML = '<p class="kb-kichik">' + t('Reyting hozir ochilmadi.') + '</p>'; });
  }
  function sertTop(kid) { return ((BULUT && BULUT.sertifikatlar) || []).filter(function (s) { return s.kurs === kid; })[0]; }
  function kurslarHtml(u) {
    var X = I(), esc = X.esc;
    return '<section class="kb-blok"><div class="kb-blok-bosh"><h2>' + t('Kurslar bo‘yicha') + '</h2></div><div class="kb-kurslar">' + u.kurslar.map(function (q) {
      var jami = q.x.tayyor + q.x.yopiq, p = X.foiz(q.x.tugadi, jami), sr = sertTop(q.k.id), tugma;
      if (q.tugadi && bulutda()) tugma = '<button type="button" class="tugma kb-sert-tugma" data-kurs="' + q.k.id + '">' + (sr ? t('Sertifikatni ko‘rish') : t('Sertifikat olish')) + '</button>';
      else if (q.x.tugadi && q.x.tugadi === q.x.tayyor && q.x.yopiq) tugma = '<a class="kb-qulf" data-sotib href="' + QULF.havola + '"' + (QULF.server ? '' : ' target="_blank" rel="noopener"') + '>' + t('🔒 Sertifikat to‘liq platformada') + '</a>';
      else tugma = '<a class="tugma ikkinchi" href="#/k/' + q.k.id + '">' + (q.tugadi ? t('Takrorlash') : q.boshlandi ? t('Davom etish') : t('Boshlash')) + '</a>';
      return '<article class="kb-kurs' + (q.tugadi ? ' tugadi' : '') + '">' + halqa(p, q.tugadi ? '#16a34a' : (q.k.rang || '#0d9488')) +
        '<div class="kb-kurs-m"><a href="#/k/' + q.k.id + '"><b>' + esc(X.kNomi(q.k)) + '</b></a><small>' + t('{0} / {1} mavzu', q.x.tugadi, jami) + (q.ortacha ? ' · ' + q.ortacha + '%' : '') + '</small>' + tugma + '</div></article>';
    }).join('') + '</div></section>';
  }
  function yutuqlarHtml(u, S) {
    var X = I(), bor = YUTUQ.filter(function (y) { return S.yutuq && S.yutuq[y.id]; }).length;
    return '<section class="kb-blok"><div class="kb-blok-bosh"><h2>' + t('Yutuqlar') + '</h2><span class="kb-kichik">' + t('{0} / {1} ta ochildi', bor, YUTUQ.length) + '</span></div><div class="kb-yutuqlar">' + YUTUQ.map(function (y) {
      var o = S.yutuq && S.yutuq[y.id], v = Math.min(y.n, yQiymat(y, u, S));
      return '<div class="kb-yutuq' + (o ? ' bor' : '') + '" title="' + X.esc(yIzoh(y)) + '">' + medal(y, !!o) + '<b>' + X.esc(yNom(y)) + '</b><small>' + (o ? t('Ochilgan: {0}', sanaYoz(o)) : X.esc(yIzoh(y))) + '</small>' +
        (o ? '' : '<span class="chiziq"><i style="width:' + Math.round(v * 100 / y.n) + '%"></i></span><small class="kb-son">' + v + ' / ' + y.n + '</small>') + '</div>';
    }).join('') + '</div></section>';
  }
  var NOMLAR = null;
  function nomlar() {
    if (NOMLAR) return NOMLAR;
    var X = I(), P = window.PLATFORMA; NOMLAR = {};
    P.kurslar.forEach(function (k) { X.mavzular(k.id).forEach(function (m) { (m.t.amaliyotlar || []).forEach(function (a) { NOMLAR[k.id + '/' + m.t.id + '/' + a.id] = { k: k, m: m.t, a: a }; }); }); });
    return NOMLAR;
  }
  function tarixHtml(S) {
    var X = I(), esc = X.esc, N = nomlar();
    var l = Object.keys(S.amal || {}).map(function (k) { return { k: k, a: S.amal[k], n: N[k] }; }).filter(function (x) { return x.n; })
      .sort(function (a, b) { return String(b.a.sana || '').localeCompare(String(a.a.sana || '')); });
    var h = '<section class="kb-blok"><div class="kb-blok-bosh"><h2>' + t('Natijalar tarixi') + '</h2></div>';
    if (!l.length) return h + '<p class="kb-bosh-matn">' + t('Hali natija yo‘q. Birinchi amaliyotni bajaring!') + '</p></section>';
    var korsat = tarixHammasi ? l : l.slice(0, 8);
    h += '<ul class="kb-tarix">' + korsat.map(function (x) {
      var p = Math.round(Math.min(1, f(x.a)) * 100), y = X.yulduz(x.a.eng, x.a.engJami || x.a.jami), q = x.k.split('/');
      return '<li><a href="#/a/' + q.map(encodeURIComponent).join('/') + '"><span class="kb-t-foiz ' + (p >= 90 ? 'a' : p >= 70 ? 'b' : p >= 40 ? 'c' : 'd') + '">' + p + '%</span><span class="kb-t-m"><b>' + esc(x.n.a.nomi || x.n.m.nomi) + '</b><small>' + esc(X.kNomi(x.n.k)) + ' · ' + esc(x.n.m.nomi) + '</small></span><span class="kb-t-o">' + X.yulduzHtml(y) + '<small>' + sanaYoz(x.a.sana) + (x.a.marta > 1 ? ' · ' + t('{0} marta', x.a.marta) : '') + '</small></span></a></li>';
    }).join('') + '</ul>';
    if (!tarixHammasi && l.length > 8) h += '<button type="button" class="havola-tugma kb-hammasi" id="kbHammasi">' + t('Hammasini ko‘rsatish ({0})', l.length) + '</button>';
    return h + '</section>';
  }
  function sertlarHtml() {
    var l = (BULUT && BULUT.sertifikatlar) || []; if (!l.length) return '';
    var X = I();
    return '<section class="kb-blok"><div class="kb-blok-bosh"><h2>' + t('Sertifikatlar') + '</h2></div><ul class="kb-sertlar">' + l.map(function (s) {
      return '<li><span class="kb-sert-b" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><circle cx="16" cy="15" r="3"/><path d="m14.5 17.5-1 4 2.5-1.2 2.5 1.2-1-4M7 8h10M7 11h6"/></svg></span><span class="kb-t-m"><b>' + X.esc(s.kursNomi) + '</b><small>' + X.esc(s.ism) + ' · ' + sanaYoz(s.sana) + ' · ' + X.esc(s.id) + '</small></span><button type="button" class="tugma ikkinchi kb-sert-tugma" data-kurs="' + X.esc(s.kurs) + '">' + t('Sertifikatni ko‘rish') + '</button></li>';
    }).join('') + '</ul></section>';
  }
  function sozlamaHtml(S) {
    var X = I();
    return '<section class="kb-blok kb-sozlama"><div class="kb-blok-bosh"><h2>' + t('Sozlamalar') + '</h2></div>' +
      '<form class="ism-ozgar" id="kbIsm"><label>' + t('Ismni o‘zgartirish') + '<input name="ism" maxlength="40" required minlength="2" autocomplete="name" value="' + X.esc(S.ism) + '"></label><button class="tugma ikkinchi" type="submit">' + t('Saqlash') + '</button></form>' +
      '<div class="kb-tugmalar"><button class="tugma ikkinchi" id="kbAlmashtir" type="button">' + t('Boshqa profil') + '</button><a class="tugma ikkinchi" href="#/oqituvchi">' + t('O‘qituvchi uchun natijalar') + '</a></div>' +
      '<div class="kb-nusxa"><span>' + t('Natijalar nusxasi') + '</span><button class="havola-tugma" id="kbYukla" type="button">' + t('Nusxani yuklab olish') + '</button><label class="havola-tugma">' + t('Nusxadan tiklash') + '<input type="file" id="kbTikla" accept=".json,application/json" hidden></label></div>' +
      (window.GKIRISH ? GKIRISH.karta('kabinet') : '') +
      '<div class="kb-tugmalar"><button class="tugma ikkinchi xavfli" id="kbChiqish" type="button">' + t('Chiqish') + '</button></div></section>';
  }
  function tanlovHtml() {
    var X = I();
    if (!bulutda() || !BULUT || X.DB.bulut === X.DB.joriy) return '';
    if (X.DB.bulut && X.DB.oq[X.DB.bulut]) return '<div class="kb-tanlov"><p>' + X.esc(t('Bu qurilmadagi profil bulutga ulanmagan. Bulutga «{0}» ulangan.', X.DB.oq[X.DB.bulut].ism)) + '</p><div class="kb-tugmalar"><button type="button" class="tugma" id="kbUlaBu">' + t('Shu profilni ulash') + '</button></div></div>';
    return '<div class="kb-tanlov"><p><b>' + X.esc(t('Bulutda «{0}» nomli kabinet bor.', BULUT.ism)) + '</b> ' + t('Shu profilni unga ulash mumkin (natijalar qo‘shiladi) yoki uni alohida ochish mumkin.') + '</p><div class="kb-tugmalar"><button type="button" class="tugma" id="kbUlaBu">' + t('Shu profilni ulash') + '</button><button type="button" class="tugma ikkinchi" id="kbOchBulut">' + X.esc(t('«{0}» ni ochish', BULUT.ism)) + '</button></div></div>';
  }

  function sahifa() {
    var X = I(), S = X.S;
    if (S === X.BOSH) return X.kirish();
    yutuqTekshir(false);
    var u = umumiy(), dj = daraja(S.xp || 0);
    var h = X.yolak([[T('Kurslar'), '#/'], [t('Shaxsiy kabinet')]]) + tanlovHtml() +
      '<section class="kb-qahramon"><div class="kb-q-fon" aria-hidden="true"></div>' +
      '<div class="kb-av-quti"><div class="kb-avatar" aria-hidden="true">' + (rasmBor() ? '<img src="kabinet/r/' + BULUT.rasm + '" alt="" width="96" height="96">' : S.grasm ? '<img src="' + X.esc(S.grasm) + '" alt="" width="96" height="96" referrerpolicy="no-referrer">' : X.esc(avatar(S.ism))) + '<span class="kb-dr">' + dj.n + '</span></div>' + rasmTugmalar() + '</div>' +
      '<div class="kb-q-m"><span class="kb-q-yorliq">' + t('Shaxsiy kabinet') + '</span><h1>' + X.esc(S.ism) + '</h1>' +
      '<p class="kb-unvon">' + t('{0}-daraja', dj.n) + ' · ' + t(dj.unvon) + '</p>' +
      '<div class="kb-xp"><span class="kb-xp-ch"><i style="width:' + dj.foiz + '%"></i></span><small>' + (S.xp || 0) + ' XP · ' + (dj.qoldi ? t('Keyingi darajagacha {0} XP', dj.qoldi) : t('Eng yuqori daraja')) + '</small></div>' +
      '<div class="kb-chiplar"><span class="kb-chip olov">🔥 ' + t('{0} kun ketma-ket', u.seriya.joriy) + '</span><span class="kb-chip">★ ' + u.yulduz + ' ' + t('yulduz') + '</span>' + sinxHtml() + '</div></div></section>' +
      '<div class="kb-stat"><div><b>' + u.mavzu + '<small>/' + u.mavzuJami + '</small></b><span>' + t('mavzu bajarildi') + '</span></div><div><b>' + u.amal + '</b><span>' + t('amaliyot bajarildi') + '</span></div><div><b>' + u.ortacha + '%</b><span>' + t('o‘rtacha natija') + '</span></div><div><b>' + u.kunlar + '</b><span>' + t('faol kun') + '</span></div></div>' +
      '<div class="kb-panjara"><div class="kb-ustun">' + faollikHtml(S) + kurslarHtml(u) + tarixHtml(S) + '</div>' +
      '<div class="kb-ustun kb-yon">' + obunaHtml() + reytingHtml(S) + sertlarHtml() + yutuqlarHtml(u, S) + sozlamaHtml(S) + '</div></div>';
    X.sahifa(h, t('Shaxsiy kabinet'));
    document.body.classList.add('kabinetda');
    ulaHodisalar();
  }
  function ulaHodisalar() {
    var X = I(), ilova = document.getElementById('ilova');
    function b(id, fn) { var e = document.getElementById(id); if (e) e.addEventListener(e.tagName === 'FORM' ? 'submit' : e.type === 'file' ? 'change' : 'click', fn); }
    b('kbHammasi', function () { tarixHammasi = true; sahifa(); });
    var kr = document.getElementById('kbRasm');
    if (kr) {
      kr.parentNode.addEventListener('click', function (e) { if (e.target === kr) return; if (!confirm(t('Rasmingiz haftalik reytingda boshqa o‘quvchilarga ham ko‘rinadi. O‘zingizning yoki chiroyli rasm tanlang. Davom etasizmi?'))) e.preventDefault(); });
      kr.addEventListener('change', function () {
        var f = kr.files && kr.files[0]; if (!f) return;
        kr.parentNode.firstChild.textContent = t('Rasm yuklanmoqda…');
        rasmKichrayt(f, function (d) {
          if (!d) { alert(t('Rasm saqlanmadi. Boshqa rasm tanlab ko‘ring.')); return sahifa(); }
          rasmYubor({ rasm: d }).then(function (j) { BULUT.rasm = j.rasm; sahifa(); }).catch(function () { alert(t('Rasm saqlanmadi. Boshqa rasm tanlab ko‘ring.')); sahifa(); });
        });
      });
    }
    b('kbRasmOchir', function () { if (!confirm(t('Profil rasmini olib tashlaysizmi?'))) return; rasmYubor({ ochir: true }).then(function () { BULUT.rasm = null; sahifa(); }).catch(function () {}); });
    b('kbReytingYashir', function () { X.S.reytingYashir = this.checked; X.saqla(); ozgardi(); });
    reytingYukla();
    var kal = document.getElementById('kbKal');
    if (kal) kal.addEventListener('click', function (e) { var b = e.target.closest('[data-kal]'); if (!b || b.disabled) return; kalOfset = Math.max(0, Math.min(11, kalOfset + +b.getAttribute('data-kal'))); kal.innerHTML = kalendarHtml(I().S); });
    if (window.GKIRISH) GKIRISH.ula();
    b('kbIsm', function (e) { e.preventDefault(); var v = this.elements.ism.value.trim().replace(/\s+/g, ' '); if (v.length < 2) return; X.S.ism = v.slice(0, 40); X.saqla(); X.tepaYangila(); sahifa(); });
    b('kbAlmashtir', function () { X.chiq(); X.kirish('Kim o‘qiydi?'); });
    b('kbChiqish', function () { if (!confirm(t('Shu qurilmada profildan chiqasizmi? Natijalar saqlanib qoladi.'))) return; X.chiq(); location.hash = '#/'; X.yonalt(); });
    b('kbUlaBu', function () { X.DB.bulut = X.DB.joriy; ula(); sahifa(); });
    b('kbOchBulut', bulutniOch);
    b('kbYukla', function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ platforma: 'informatika', versiya: 1, sana: new Date().toISOString(), profil: X.S }, null, 1)], { type: 'application/json' }));
      a.download = 'natijalar-' + String(X.S.ism).replace(/[^\wА-Яа-яЁё‘’ʻʼ'-]+/g, '_') + '-' + sanaKalit(new Date()) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
    });
    b('kbTikla', function () {
      var fl = this.files && this.files[0]; if (!fl) return;
      var r = new FileReader();
      r.onload = function () {
        var d; try { d = JSON.parse(r.result); } catch (e) {}
        if (!d || d.platforma !== 'informatika' || !d.profil || typeof d.profil !== 'object') return alert(t('Bu fayl platforma nusxasi emas.'));
        jim = true; birlashtir(X.S, d.profil); yutuqTekshir(false); X.saqla(); jim = false; if (!d.profil.eskiOk) X.eskiTekshir(true); ozgardi();
        alert(t('Nusxadagi natijalar shu profilga qo‘shildi.')); sahifa();
      };
      r.readAsText(fl);
    });
    Array.prototype.forEach.call(ilova.querySelectorAll('.kb-sert-tugma'), function (e) { e.addEventListener('click', function () { sertOyna(e.getAttribute('data-kurs')); }); });
  }

  /* ---------- Sertifikat ---------- */
  function oyna(ich, cls) {
    var o = document.createElement('div'); o.className = 'kb-oyna-fon';
    o.innerHTML = '<div class="kb-oyna ' + (cls || '') + '" role="dialog" aria-modal="true">' + ich + '</div>';
    document.body.appendChild(o);
    function yop() { o.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') yop(); }
    document.addEventListener('keydown', esc);
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('[data-yop]')) yop(); });
    return { el: o, yop: yop };
  }
  function sertOyna(kid) {
    var X = I(), u = umumiy(), q = u.kurslar.filter(function (x) { return x.k.id === kid; })[0]; if (!q) return;
    var bor = sertTop(kid);
    if (bor) return sertKorsat(bor, q);
    var o = oyna('<h2>' + t('Sertifikat') + ' — ' + X.esc(X.kNomi(q.k)) + '</h2><form id="kbSertF"><label class="kb-label">' + t('Sertifikatdagi ism va familiya') + '<input name="ism" required minlength="3" maxlength="60" autocomplete="name" value="' + X.esc(X.S.ism) + '"></label><p class="kb-kichik">' + t('Ismni to‘liq va to‘g‘ri yozing: sertifikatda shunday chiqadi.') + '</p><p class="kb-xato" id="kbSertX"></p><div class="kb-tugmalar"><button class="tugma" type="submit">' + t('Sertifikatni yaratish') + '</button><button class="tugma ikkinchi" type="button" data-yop>' + t('Bekor qilish') + '</button></div></form>');
    var fm = o.el.querySelector('#kbSertF'); fm.elements.ism.focus();
    fm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ism = fm.elements.ism.value.trim().replace(/\s+/g, ' '); if (ism.length < 3) return;
      var bt = fm.querySelector('[type=submit]'); bt.disabled = true;
      fetch('kabinet/sertifikat', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kurs: kid, kursNomi: X.kNomi(q.k), ism: ism, foiz: q.ortacha, mavzu: q.x.tayyor }) })
        .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
        .then(function (j) { BULUT.sertifikatlar = j.sertifikatlar; o.yop(); sahifa(); sertKorsat(sertTop(kid), q); })
        .catch(function () { bt.disabled = false; o.el.querySelector('#kbSertX').textContent = t('Sertifikat yaratilmadi. Internetni tekshirib, qayta urinib ko‘ring.'); });
    });
  }
  /* Tekshirish manzili: js/qulf.js dagi QULF.tekshirAsos (masalan 'https://app.propc.uz/platforma/'); bo‘sh bo‘lsa — hozirgi sayt */
  function tekshirHavola(id) { var a = window.QULF && QULF.tekshirAsos; return (a || location.origin + location.pathname.replace(/[^/]*$/, '')) + 's/' + id; }
  function sertKorsat(s, q) {
    var X = I();
    var o = oyna('<div class="kb-sert-rasm" id="kbSertJoy"><span class="kb-kichik">…</span></div><div class="kb-tugmalar"><button class="tugma" type="button" id="kbSertPng">' + t('Yuklab olish (PNG)') + '</button><button class="tugma ikkinchi" type="button" id="kbSertChop">' + t('Chop etish yoki PDF') + '</button><button class="tugma ikkinchi" type="button" id="kbSertNus">' + t('Tekshirish havolasini nusxalash') + '</button><button class="tugma ikkinchi" type="button" data-yop>' + t('Yopish') + '</button></div>', 'keng');
    sertChiz(s, q).then(function (cv) {
      var url = cv.toDataURL('image/png'), joy = o.el.querySelector('#kbSertJoy');
      joy.innerHTML = '<img src="' + url + '" alt="' + X.esc(t('Sertifikat') + ': ' + s.ism + ', ' + s.kursNomi) + '">';
      o.el.querySelector('#kbSertPng').addEventListener('click', function () { var a = document.createElement('a'); a.href = url; a.download = 'sertifikat-' + s.id + '.png'; document.body.appendChild(a); a.click(); a.remove(); });
      o.el.querySelector('#kbSertChop').addEventListener('click', function () {
        var c = document.createElement('div'); c.className = 'kb-chop'; c.innerHTML = '<img src="' + url + '" alt="">';
        document.body.appendChild(c); document.body.classList.add('chopda');
        var img = c.querySelector('img');
        function chop() { setTimeout(function () { window.print(); setTimeout(function () { document.body.classList.remove('chopda'); c.remove(); }, 500); }, 50); }
        if (img.complete) chop(); else img.onload = chop;
      });
    });
    o.el.querySelector('#kbSertNus').addEventListener('click', function () {
      var b = this, v = tekshirHavola(s.id);
      function ok() { b.textContent = t('Nusxalandi') + ' ✓'; }
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(ok, function () { prompt('', v); }); else prompt('', v);
    });
  }
  /* QR kod kutubxonasi (js/qrcode.js, MIT, Kazuhiko Arase) — faqat sertifikat chizilganda yuklanadi */
  var qrVada = null;
  function qrYukla() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    if (!qrVada) qrVada = new Promise(function (ok) { var s = document.createElement('script'); s.src = 'js/qrcode.js'; s.onload = function () { ok(window.qrcode || null); }; s.onerror = function () { qrVada = null; ok(null); }; document.head.appendChild(s); });
    return qrVada;
  }
  function qrChiz(c, qrc, matn, x, y, o) {
    var q = qrc(0, 'M'); q.addData(matn); q.make();
    var n = q.getModuleCount(), m = o / n;
    c.fillStyle = '#fff'; c.fillRect(x, y, o, o);
    c.fillStyle = '#0b1f2a';
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(Math.floor(x + k * m), Math.floor(y + r * m), Math.ceil(m), Math.ceil(m));
  }
  /* Zamonaviy sertifikat: chapda to‘q panel (logo, QR kod, raqam), o‘ngda ism, kurs, natija, sana va imzo joyi. A4 yotiq (2000×1414). */
  function sertChiz(s, q) {
    var W = 2000, H = 1414, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), X = I();
    var shriftlar = document.fonts && document.fonts.load ? Promise.all(['800 80px Inter', '700 30px Inter', '600 30px Inter', '400 26px Inter'].map(function (x) { return document.fonts.load(x, 'Aa‘ʻЯё'); })).catch(function () {}) : Promise.resolve();
    return Promise.all([shriftlar, qrYukla()]).then(function (n) {
      var qrc = n[1], SANS = 'Inter, "Segoe UI", Arial, sans-serif', havola = tekshirHavola(s.id), P = 640;
      /* fon */
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H);
      /* chap panel */
      var g = c.createLinearGradient(0, 0, P, H); g.addColorStop(0, '#0b1f2a'); g.addColorStop(.55, '#0f3d3e'); g.addColorStop(1, '#0f766e');
      c.fillStyle = g; c.fillRect(0, 0, P, H);
      c.save(); c.globalAlpha = .08; c.strokeStyle = '#ffffff'; c.lineWidth = 2;
      for (var i = -H; i < P; i += 44) { c.beginPath(); c.moveTo(i, H); c.lineTo(i + H, 0); c.stroke(); }
      c.restore();
      /* logo */
      c.save(); c.translate(90, 100); yumaloq(c, 0, 0, 88, 88, 22); var lg = c.createLinearGradient(0, 0, 88, 88); lg.addColorStop(0, '#14b8a6'); lg.addColorStop(1, '#2563eb'); c.fillStyle = lg; c.fill();
      c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineJoin = 'round'; c.scale(3.67, 3.67);
      yumaloq(c, 3.5, 4.5, 17, 11, 2.5); c.lineWidth = 1.7; c.stroke(); c.beginPath(); c.moveTo(9, 19.5); c.lineTo(15, 19.5); c.moveTo(12, 15.5); c.lineTo(12, 19.5); c.moveTo(8.5, 8.5); c.lineTo(11, 10.5); c.lineTo(8.5, 12.5); c.moveTo(13, 12.5); c.lineTo(15.5, 12.5); c.stroke(); c.restore();
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      c.fillStyle = '#fff'; c.font = '800 44px ' + SANS; c.fillText('PROPC.uz', 200, 145);
      c.fillStyle = '#99f6e4'; c.font = '600 22px ' + SANS; c.fillText(t('Onlayn o‘quv platformasi'), 200, 180);
      /* QR */
      var qo = 380, qx = (P - qo) / 2, qy = 560;
      c.fillStyle = '#fff'; yumaloq(c, qx - 26, qy - 26, qo + 52, qo + 52, 28); c.fill();
      if (qrc) { try { qrChiz(c, qrc, havola, qx, qy, qo); } catch (e) { qrc = null; } }
      if (!qrc) { c.fillStyle = '#0b1f2a'; c.font = '600 24px ' + SANS; c.textAlign = 'center'; c.fillText(s.id, P / 2, qy + qo / 2); c.textAlign = 'left'; }
      c.textAlign = 'center';
      c.fillStyle = '#fff'; c.font = '700 28px ' + SANS; c.fillText(t('Haqiqiyligini tekshiring'), P / 2, qy + qo + 90);
      c.fillStyle = '#ccfbf1'; c.font = '400 23px ' + SANS; c.fillText(t('Telefon kamerasi bilan QR kodni skanerlang'), P / 2, qy + qo + 128);
      c.fillStyle = '#94a3b8'; c.font = '600 20px ' + SANS; c.fillText(t('Sertifikat raqami'), P / 2, H - 150);
      c.fillStyle = '#fff'; c.font = '700 34px ' + SANS; c.fillText(s.id, P / 2, H - 104);
      /* o‘ng qism: burchakda yengil fon belgisi */
      c.save(); c.globalAlpha = .045; c.strokeStyle = '#0f766e'; c.lineWidth = 26; c.lineCap = 'round'; c.lineJoin = 'round'; c.translate(W - 470, 120); c.scale(17, 17);
      yumaloq(c, 3.5, 4.5, 17, 11, 2.5); c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.moveTo(9, 19.5); c.lineTo(15, 19.5); c.moveTo(12, 15.5); c.lineTo(12, 19.5); c.moveTo(8.5, 8.5); c.lineTo(11, 10.5); c.lineTo(8.5, 12.5); c.moveTo(13, 12.5); c.lineTo(15.5, 12.5); c.stroke(); c.restore();
      var L = P + 130, R = W - 120;
      c.textAlign = 'left';
      c.fillStyle = '#0f766e'; c.font = '800 28px ' + SANS; harfliChap(c, t('SERTIFIKAT'), L, 240, 10);
      c.fillStyle = '#0f172a'; c.font = '400 36px ' + SANS; c.fillText(t('Ushbu sertifikat egasi'), L, 350);
      var o = 112; c.font = '800 ' + o + 'px ' + SANS; while (c.measureText(s.ism).width > R - L && o > 56) { o -= 4; c.font = '800 ' + o + 'px ' + SANS; }
      c.fillStyle = '#0b1f2a'; c.fillText(s.ism, L, 350 + o + 24);
      var y = 350 + o + 80;
      c.fillStyle = '#14b8a6'; c.fillRect(L, y, 120, 8);
      c.fillStyle = '#475569'; c.font = '400 34px ' + SANS; c.fillText(t('quyidagi kursni muvaffaqiyatli tamomladi:'), L, y + 100);
      var ko = 56; c.font = '800 ' + ko + 'px ' + SANS; while (c.measureText(s.kursNomi).width > R - L && ko > 34) { ko -= 2; c.font = '800 ' + ko + 'px ' + SANS; }
      c.fillStyle = '#0f172a'; c.fillText(s.kursNomi, L, y + 185);
      /* natija kartalari */
      var kartalar = [[String(s.mavzu || (q && q.x.tayyor) || 0), T('mavzu')], [s.foiz + '%', t('o‘rtacha natija')], [String(X.S.xp || 0), 'XP']];
      var ky = y + 250, kw = 260, kh = 150;
      kartalar.forEach(function (k, i) {
        var kx = L + i * (kw + 26);
        c.fillStyle = '#f0fdfa'; yumaloq(c, kx, ky, kw, kh, 22); c.fill(); c.strokeStyle = '#ccfbf1'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#0f766e'; c.font = '800 58px ' + SANS; c.fillText(k[0], kx + 30, ky + 80);
        c.fillStyle = '#475569'; c.font = '600 23px ' + SANS; c.fillText(k[1], kx + 30, ky + 120);
      });
      /* past: sana va imzo */
      var py = H - 190;
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 2; c.beginPath(); c.moveTo(L, py - 90); c.lineTo(R, py - 90); c.stroke();
      c.fillStyle = '#64748b'; c.font = '600 22px ' + SANS; c.fillText(t('Berilgan sana'), L, py - 30);
      c.fillStyle = '#0f172a'; c.font = '700 36px ' + SANS; c.fillText(sanaYoz(s.sana), L, py + 16);
      c.fillStyle = '#64748b'; c.font = '600 20px ' + SANS; c.fillText(havola.replace(/^https?:\/\//, ''), L, py + 60);
      /* imzo joyi (muallifning haqiqiy imzosi rasmi keyin qo‘yilishi mumkin) */
      var ix = R - 300;
      c.strokeStyle = '#94a3b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(ix - 260, py - 4); c.lineTo(R, py - 4); c.stroke();
      c.textAlign = 'right'; c.fillStyle = '#0f172a'; c.font = '700 30px ' + SANS; c.fillText('Toshmatov Muhammad To‘lqin o‘g‘li', R, py + 40);
      c.fillStyle = '#64748b'; c.font = '600 22px ' + SANS; c.fillText(t('Platforma muallifi') + ' · PROPC.uz', R, py + 74);
      c.textAlign = 'left';
      return cv;
    });
  }
  function harfliChap(c, s, x, y, ora) { for (var i = 0; i < s.length; i++) { c.fillText(s[i], x, y); x += c.measureText(s[i]).width + ora; } }
  function yumaloq(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function harfli(c, s, x, y, ora) { var w = 0, i; for (i = 0; i < s.length; i++) w += c.measureText(s[i]).width + ora; w -= ora; var sx = x - w / 2, al = c.textAlign; c.textAlign = 'left'; for (i = 0; i < s.length; i++) { c.fillText(s[i], sx, y); sx += c.measureText(s[i]).width + ora; } c.textAlign = al; }
  function chiziqBezak(c, x, y) { c.save(); c.strokeStyle = '#c9a24a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 260, y); c.lineTo(x - 30, y); c.moveTo(x + 30, y); c.lineTo(x + 260, y); c.stroke(); c.translate(x, y); c.rotate(Math.PI / 4); c.fillStyle = '#c9a24a'; c.fillRect(-10, -10, 20, 20); c.restore(); }
  function muhr(c, x, y, SANS) {
    var R = 150, i;
    c.save(); c.translate(x, y);
    c.beginPath(); for (i = 0; i < 72; i++) { var a = i * Math.PI / 36, r = i % 2 ? R : R + 12; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath();
    var g = c.createRadialGradient(-40, -50, 10, 0, 0, R + 12); g.addColorStop(0, '#fde68a'); g.addColorStop(.55, '#d4a12a'); g.addColorStop(1, '#8a6410'); c.fillStyle = g; c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 18; c.shadowOffsetY = 6; c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, R - 18, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, R - 62, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#5b3f06'; c.font = '700 21px ' + SANS; c.textAlign = 'center'; c.textBaseline = 'middle';
    var matn = ('ProPC.uz • ' + t('SERTIFIKAT') + ' • ').toUpperCase(), qad = Math.PI * 2 / matn.length;
    for (i = 0; i < matn.length; i++) { c.save(); c.rotate(-Math.PI / 2 + i * qad); c.translate(R - 40, 0); c.rotate(Math.PI / 2); c.fillText(matn[i], 0, 0); c.restore(); }
    c.fillStyle = '#fff'; c.beginPath(); for (i = 0; i < 10; i++) { var b = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 24 : 58; c.lineTo(Math.cos(b) * rr, Math.sin(b) * rr); } c.closePath();
    c.fillStyle = 'rgba(255,255,255,.92)'; c.fill(); c.strokeStyle = '#8a6410'; c.lineWidth = 2; c.stroke();
    c.restore();
  }

  window.KABINET = { sahifa: sahifa, boshla: boshla, ozgardi: ozgardi, kirishKarta: kirishKarta, kirishUla: kirishUla, qosh: qosh, sertChiz: sertChiz, daraja: daraja, seriyalar: seriyalar, _bulut: function (b) { if (b !== undefined) BULUT = b; return BULUT; } };
})();
