/* Platforma sozlamalari va kurslar ro‘yxati.
   Platforma nomini o‘zgartirish uchun faqat «nomi» qatorini tahrirlang.
   Yangi kurs qo‘shish: kurslar ro‘yxatiga bitta yozuv qo‘shing va
   data/<kurs-id>.js faylida PLATFORMA.mazmun['<kurs-id>'] = {...} yozing. */
window.PLATFORMA = {
  nomi: 'ProPC.uz',
  shior: 'Kompyuterni o‘rganing',
  muallif: 'Toshmatov Muhammad',
  /* Bepul darsdan keyin chiqadigan «Kanalga qo‘shiling» tugmasi manzili. Bo‘sh ('') qilinsa tugma chiqmaydi. */
  kanal: 'https://t.me/Kelajak_AI',
  kurslar: [
    { id: 'kompyuter-0dan', nomi: 'Kompyuterni 0 dan: 14 kunlik yo‘l', belgi: 'kompyuter', rang: '#ea580c',
      tavsif: 'Har kuni bitta amaliy dars: Gmail, Telegram, Word, Excel, PDF, davlat xizmatlari, firibgarlikdan himoya va sun’iy intellekt.' },
    { id: 'excel', nomi: 'Excel 0 dan: video darslar', belgi: 'jadval', rang: '#107c41',
      tavsif: 'Katakdan boshlab jadval, formulalar, SUM, IF, VLOOKUP, saralash va diagrammagacha. Har darsda amaliy ish va test.' },
    { id: 'kompyuter-savodxonligi', nomi: 'Kompyuter savodxonligi', belgi: 'kompyuter', rang: '#0f766e',
      tavsif: 'Axborot, kompyuter qismlari, fayllar, ofis dasturlari va internet xavfsizligi.' },
    { id: 'texnika', nomi: 'Texnika qanday yasaladi', belgi: 'texnika', rang: '#0369a1',
      tavsif: 'Robot, smartfon va dron: nimadan yasaladi, qanday yig‘iladi va qaysi dasturlar bilan boshqariladi.' },
    { id: 'web', nomi: 'Web dasturlash', belgi: 'web', rang: '#dc2626',
      tavsif: 'HTML va CSS yordamida o‘z veb-sahifangizni yarating.' },
    { id: 'python', nomi: 'Python', belgi: 'python', rang: '#2563eb',
      tavsif: 'Eng mashhur dasturlash tillaridan biri bilan tanishamiz.' },
    { id: 'suniy-intellekt', nomi: 'Sun’iy intellekt', belgi: 'ai', rang: '#7c3aed',
      tavsif: 'Sun’iy intellekt nima, qanday ishlaydi va undan to‘g‘ri foydalanish.' },
    { id: 'kichiklar', nomi: 'Kichiklar uchun', belgi: 'kichik', rang: '#65a30d',
      tavsif: 'Bolalar uchun kompyuter bilan birinchi tanishuv: o‘yin va rasmlar bilan.' },
    { id: 'scratch-logo', nomi: 'Scratch va LOGO', belgi: 'bloklar', rang: '#d97706',
      tavsif: 'Toshbaqa buyruqlari va Scratch bloklari bilan algoritm tuzishni o‘rganamiz.' },
    { id: 'tez-yozish', nomi: 'Tez yozish', belgi: 'klaviatura', rang: '#475569',
      tavsif: 'O‘n barmoq bilan klaviaturada tez va xatosiz yozish mashqlari.' },
    { id: 'maqola', nomi: 'Ilmiy maqola yozish', belgi: 'maqola', rang: '#7c3aed',
      tavsif: 'Istalgan fandan: mavzu tanlashdan adabiyotlar ro‘yxatigacha. Maqolangizni ustaxonada bo‘lim-bo‘lim yozib, Word fayl qilib oling.' }
  ],
  /* O‘quvchilar fikri: faqat haqiqiy fikrlar, o‘quvchi roziligi bilan. Ism o‘rniga bosh harflar. */
  fikrlar: [
    { matn: 'Zo‘r! Kompyuterim yo‘q edi, o‘zim zo‘r o‘rganyapman.', kim: 'B.A., o‘quvchi' }
  ],
  mazmun: {}
};
