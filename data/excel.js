/* «Excel 0 dan» kursi — bepul qism (1-dars). Bu fayl yig‘ilgan: tahrir manbada (platforma-excel/kurs.js). */
(function () {
PLATFORMA.mazmun['excel'] = { "bolimlar": [
 {
  "nomi": "Boshlash",
  "mavzular": [
   {
    "id": "ex-tanishuv",
    "nomi": "Excel bilan tanishuv: katak, ustun, qator",
    "qisqa": "Excel oynasi, katak manzili, Enter va Tab.",
    "video": {
     "src": "https://propc.uz/video/excel-01-tanishuv.mp4",
     "poster": "video/excel-01-tanishuv.jpg",
     "izoh": "1-video: Excel bilan tanishuv (1,5 daqiqa)"
    },
    "dars": [
     {
      "s": "Excel oynasi",
      "m": "<p><b>Excel</b> — jadval bilan ishlaydigan dastur: ro‘yxat, hisob-kitob, hisobot.</p><ul><li><b>Lenta</b> — tepadagi tugmalar (Bosh sahifa, Qo‘yish, Formulalar …).</li><li><b>Formula satri</b> — lenta ostidagi uzun qator.</li><li><b>Kataklar</b> — o‘rtadagi ish maydoni.</li><li><b>Varaq</b> — pastdagi «Varaq1» (Лист1).</li></ul>",
      "t": {
       "s": "Katakda yozilgan narsa yana qayerda ko‘rinadi?",
       "v": [
        "Formula satrida",
        "Varaq nomida",
        "Sarlavhada"
       ],
       "j": 0,
       "i": "Formula satri tanlangan katak ichini ko‘rsatadi."
      }
     },
     {
      "s": "Ustun va qator",
      "m": "<p><b>Ustun</b> tepadan pastga ketadi, nomi — <b>harf</b>: A, B, C …</p><p><b>Qator</b> chapdan o‘ngga ketadi, nomi — <b>raqam</b>: 1, 2, 3 …</p>",
      "t": {
       "s": "Qatorlar nima bilan belgilanadi?",
       "v": [
        "Raqamlar bilan",
        "Harflar bilan",
        "Ranglar bilan"
       ],
       "j": 0,
       "i": ""
      },
      "q": "Harf — ustun, raqam — qator."
     },
     {
      "s": "Katak manzili",
      "m": "<p>Ustun va qator kesishgan joy — <b>katak</b>. Manzil: avval harf, keyin raqam. <b>B3</b> — B ustun, 3-qator. Manzil chap tepadagi kichik oynada chiqadi.</p>",
      "t": {
       "s": "C ustun va 5-qator kesishgan katak?",
       "v": [
        "C5",
        "5C",
        "C:5"
       ],
       "j": 0,
       "i": ""
      }
     },
     {
      "s": "Yozish: Enter va Tab",
      "m": "<p>Katakni bosib yozing. <b>Enter</b> — pastki katakka, <b>Tab</b> — o‘ng tomondagi katakka o‘tadi.</p>",
      "t": {
       "s": "O‘ng tomondagi katakka o‘tish uchun?",
       "v": [
        "Tab",
        "Enter",
        "Shift"
       ],
       "j": 0,
       "i": ""
      }
     }
    ],
    "amaliyotlar": [
     {
      "id": "test",
      "tur": "test",
      "nomi": "Excel bilan tanishuv: test",
      "savollar": [
       {
        "s": "Excel nima uchun ishlatiladi?",
        "v": [
         "Jadval va hisob-kitob uchun",
         "Rasm chizish uchun",
         "Internetga kirish uchun",
         "Musiqa tinglash uchun"
        ],
        "j": 0,
        "i": ""
       },
       {
        "s": "B3 manzilidagi «3» nimani bildiradi?",
        "v": [
         "Qator raqamini",
         "Ustun raqamini",
         "Varaq raqamini",
         "Sahifa raqamini"
        ],
        "j": 0,
        "i": ""
       },
       {
        "s": "D ustun va 7-qator kesishgan katak?",
        "v": [
         "D7",
         "7D",
         "D-7",
         "DD7"
        ],
        "j": 0,
        "i": ""
       },
       {
        "s": "Enter bosilganda kursor qayerga o‘tadi?",
        "v": [
         "Pastki katakka",
         "O‘ng katakka",
         "Yuqoriga",
         "Joyida qoladi"
        ],
        "j": 0,
        "i": ""
       },
       {
        "s": "Tab bosilganda kursor qayerga o‘tadi?",
        "v": [
         "O‘ng katakka",
         "Pastga",
         "Chapga",
         "Yangi varaqqa"
        ],
        "j": 0,
        "i": ""
       },
       {
        "s": "Ustunlar qanday belgilanadi?",
        "v": [
         "Lotin harflari bilan",
         "Raqamlar bilan",
         "Ranglar bilan",
         "Nomlanmaydi"
        ],
        "j": 0,
        "i": ""
       }
      ]
     },
     {
      "id": "moslash",
      "tur": "moslash",
      "nomi": "Atamalarni moslang",
      "yoriq": "Har biriga mosini tanlang.",
      "juftlar": [
       [
        "Lenta",
        "tepadagi tugmalar"
       ],
       [
        "Formula satri",
        "katak ichidagi yozuv"
       ],
       [
        "B3",
        "katak manzili"
       ],
       [
        "Enter",
        "pastga o‘tish"
       ],
       [
        "Tab",
        "o‘ngga o‘tish"
       ]
      ]
     },
     {
      "id": "amal-ish",
      "tur": "siamal",
      "qoshimcha": true,
      "nomi": "Amaliy ish",
      "izoh": "O‘zingiz bajarasiz, natija avtomatik tekshiriladi.",
      "vazifalar": [
       {
        "k": "tartib",
        "nomi": "Katakka yozish tartibi",
        "daraja": 1,
        "s": "B3 katagiga «9» yozib, keyingi qatorga o‘tish qadamlarini <b>to‘g‘ri tartibda</b> joylang.",
        "qadamlar": [
         "Excel’ni oching",
         "«Пустая книга» (bo‘sh kitob) ni tanlang",
         "B3 katagini bosing",
         "9 raqamini yozing",
         "Enter tugmasini bosing"
        ],
        "i": "Avval katak tanlanadi, keyin yoziladi, Enter esa tasdiqlab pastga o‘tkazadi."
       },
       {
        "k": "xato",
        "nomi": "Excel oynasi haqida",
        "daraja": 1,
        "s": "Gaplardan <b>2 tasi noto‘g‘ri</b>. Ularni toping.",
        "gaplar": [
         "Ustunlar harflar bilan belgilanadi.",
         "Qatorlar raqamlar bilan belgilanadi.",
         "B3 degani — B qatori va 3-ustun.",
         "Katak — ustun va qator kesishgan joy.",
         "Tab tugmasi pastki katakka o‘tkazadi."
        ],
        "xato": [
         2,
         4
        ],
        "i": "B3 — B ustuni, 3-qator. Tab o‘ngga, Enter pastga o‘tkazadi."
       },
       {
        "k": "hisob",
        "nomi": "Manzillarni sanang",
        "daraja": 1,
        "s": "Javobni raqam bilan yozing.",
        "savollar": [
         [
          "A ustunidan D ustunigacha nechta ustun bor?",
          4,
          "ta"
         ],
         [
          "B2 dan B6 gacha nechta katak bor?",
          5,
          "ta"
         ]
        ],
        "i": "A, B, C, D — 4 ta; B2, B3, B4, B5, B6 — 5 ta.",
        "maslahat": "Harf va raqamlarni barmoq bilan sanang."
       }
      ]
     }
    ]
   },
   {
    "id": "ex-yozish",
    "nomi": "Yozish, tahrirlash va saqlash",
    "qisqa": "Matn va son yozish, tuzatish, bekor qilish, faylni saqlash.",
    "yopiq": true
   },
   {
    "id": "ex-toldirish",
    "nomi": "Belgilash, nusxalash va avtoto‘ldirish",
    "qisqa": "Diapazon, Ctrl+C/Ctrl+V, ko‘chirish va to‘ldirish dastagi.",
    "yopiq": true
   }
  ]
 },
 {
  "nomi": "Jadval tayyorlash va tartiblash",
  "mavzular": [
   {
    "id": "ex-jadval",
    "nomi": "Jadval tayyorlash: chegara, rang, sarlavha",
    "qisqa": "Sarlavhani birlashtirish, qalin yozuv, rang va chegaralar.",
    "yopiq": true
   },
   {
    "id": "ex-eni",
    "nomi": "Ustun va qatorni kengaytirish, toraytirish",
    "qisqa": "Kenglik, balandlik, ##### belgisi va matnni o‘rash.",
    "yopiq": true
   },
   {
    "id": "ex-qator",
    "nomi": "Qator va ustun qo‘shish, o‘chirish",
    "qisqa": "Jadvalga yangi qator, keraksizini olib tashlash, jadvalni tozalash.",
    "yopiq": true
   },
   {
    "id": "ex-format",
    "nomi": "Sonlar ko‘rinishi: so‘m, foiz, sana",
    "qisqa": "Minglarni ajratish, foiz, kasr va sana formati.",
    "yopiq": true
   }
  ]
 },
 {
  "nomi": "Formula va funksiyalar",
  "mavzular": [
   {
    "id": "ex-formula",
    "nomi": "Formulalar: + − * /",
    "qisqa": "Katak manzili bilan hisoblash va amallar tartibi.",
    "yopiq": true
   },
   {
    "id": "ex-sum",
    "nomi": "SUM va Avtosumma",
    "qisqa": "Diapazon yig‘indisi: =SUM, Σ tugmasi, Alt + =.",
    "yopiq": true
   },
   {
    "id": "ex-statistika",
    "nomi": "AVERAGE, MIN, MAX, COUNT",
    "qisqa": "O‘rtacha, eng katta, eng kichik va sanash funksiyalari.",
    "yopiq": true
   },
   {
    "id": "ex-dollar",
    "nomi": "$ belgisi: qotirilgan manzil",
    "qisqa": "Nisbiy va mutlaq manzil, F4 tugmasi.",
    "yopiq": true
   },
   {
    "id": "ex-if",
    "nomi": "IF — shartga qarab tanlash",
    "qisqa": "Agar … bo‘lsa, aks holda: =IF va ЕСЛИ.",
    "yopiq": true
   },
   {
    "id": "ex-mantiq",
    "nomi": "AND, OR, IFERROR",
    "qisqa": "Bir nechta shart va xatoni chiroyli ko‘rsatish.",
    "yopiq": true
   },
   {
    "id": "ex-countif",
    "nomi": "COUNTIF va SUMIF",
    "qisqa": "Shartga mos kataklarni sanash va qo‘shish.",
    "yopiq": true
   },
   {
    "id": "ex-vlookup",
    "nomi": "VLOOKUP — ro‘yxatdan izlash",
    "qisqa": "Mahsulot nomi bo‘yicha narxini avtomatik topish.",
    "yopiq": true
   },
   {
    "id": "ex-matn",
    "nomi": "Matn funksiyalari: LEFT, RIGHT, LEN, CONCAT",
    "qisqa": "Matndan belgi olish, uzunlik, katta harf va ulash.",
    "yopiq": true
   },
   {
    "id": "ex-sana",
    "nomi": "Sana va yaxlitlash: TODAY, YEAR, ROUND",
    "qisqa": "Bugungi sana, yosh hisoblash va sonlarni yaxlitlash.",
    "yopiq": true
   }
  ]
 },
 {
  "nomi": "Ma’lumot bilan ishlash",
  "mavzular": [
   {
    "id": "ex-saralash",
    "nomi": "Saralash va filtr",
    "qisqa": "Ro‘yxatni tartiblash va keraklisini ajratib ko‘rish.",
    "yopiq": true
   },
   {
    "id": "ex-shartli",
    "nomi": "Shartli formatlash",
    "qisqa": "Shartga mos kataklarni o‘zi bo‘yaydi.",
    "yopiq": true
   },
   {
    "id": "ex-diagramma",
    "nomi": "Diagramma",
    "qisqa": "Ustunli va doiraviy diagramma bilan natijani ko‘rsatish.",
    "yopiq": true
   },
   {
    "id": "ex-varaq",
    "nomi": "Varaqlar, chop etish va PDF",
    "qisqa": "Yangi varaq, nomlash, chop etishga tayyorlash.",
    "yopiq": true
   },
   {
    "id": "ex-loyiha",
    "nomi": "Yakuniy ish: do‘kon hisoboti",
    "qisqa": "O‘rganilganlarni bitta jadvalda qo‘llash.",
    "yopiq": true
   }
  ]
 }
] };
})();
