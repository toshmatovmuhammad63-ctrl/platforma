# Reliz 2026-12-24 — qisqa topshiriq (handoff)

Shu `release-2412` shoxchasi (platforma va attestatsiya-bot repolarida bir xil nomda) quyidagilarni o‘z ichiga oladi. `main` ga hali chiqmagan — foydalanuvchining «ha» javobidan keyingina chiqariladi.

## Ichida nima bor
1. **Dizayn va yo‘l ko‘rsatish** (`dizayn` shoxchasidan): tepada har sahifada «Orqaga · Bosh sahifa · Chiqish» paneli (`#yolPanel`, `yolak()`/`panelHtml()` js/ilova.js), bosh sahifada «Qayerdan boshlayman?» (3 qadam), kurs sahifasida keyingi qadam tugmasi va «Kurs xaritasi», darsda serif o‘rniga Inter shrift, mavzu oxirida Oldingi/Kurs xaritasi/Keyingi, o‘yinda (telefon) ham shu tugmalar.
2. **Bepul sinov** (foydalanuvchi «Ha» dedi): faqat `kompyuter-0dan/k0-yoqish` (14 kunlik kursning 1-kuni) va `kompyuter-savodxonligi/kompyuter-ishi/ixtirochi` o‘yini bepul. `js/qulf.js` → `Q.demo`, `Q.bepul()`; ilova.js → `qulfli()`, `amalQulf()`; laboratoriyalar va virtual kompyuter `!QULF.ochiq` da qulf. `SON = {mavzu:152, oyin:11, vk:24}`. Obunachilarga hammasi ochiq.
   - Eslatma: qulflangan, avval bepul bo‘lgan 33 mavzu matni hali bepul sayt fayllarida bor (faqat interfeys qulflaydi). `platforma_ajrat.js` qoidasi eski («1-bob bepul») — uni yangilamasdan qayta ishga tushirmang.
3. **Amaliyot v2** (`amaliyot-v2` bundle): Kompyuter ixtirochisi o‘yini va Scratch amaliyoti tuzatishlari, sw v26.
4. **Domen** (`domen` shoxchasi): CNAME `propc.uz`, canonical, sitemap, robots, qulf.js TOLIQ = `https://app.propc.uz/platforma/`.
5. **Pastki qator**: «© 2026 PROPC.uz — Toshmatov Muhammad · Telegram · Instagram»; maktab va lavozim olib tashlandi (ofertadagi rasmiy ma’lumot qoldirildi). Server sahifalari (kabinet.py, platforma_sayt.py) ham.
6. **Sertifikat**: zamonaviy, QR kod tekshirish sahifasini ochadi (`js/qrcode.js` — qrcode-generator 1.4.4, MIT). Manzil: `QULF.tekshirAsos` (bo‘sh = hozirgi sayt).

7. **sw.js v27** (`js/qrcode.js` qo‘shildi) va Scratch yo‘riqnoma oynasi boshqa sahifaga o‘tganda yopiladi.

## Hali qilinmagan
- Robot/telefon/dron loyihalari va darslari (`loyihalar` shoxchasi, boshqa sessiya) — qo‘shilmagan: 2026-12-24 da bu shoxcha GitHub’dagi ikkala repoda ham yo‘q edi (yuklanmagan). Qo‘shilganda: yangi mavzular qulfda bo‘ladi (Q.demo ga kiritilmasa), `SON.mavzu` ni yangilang.
- `QULF.tekshirAsos = 'https://app.propc.uz/platforma/'` — faqat app.propc.uz Render’da ishlaganidan keyin.
- Imzo: sertifikatdagi imzo chizig‘i bo‘sh (foydalanuvchi rasm yuborsa qo‘yiladi).

## Qanday chiqariladi
1. Ikkala repoda `release-2412` ni oling, kerak bo‘lsa `loyihalar` ni merge qiling.
2. Sinov: telefon (390px) va kompyuter (1280px), bepul rejim (platforma repo) va to‘liq rejim (attestatsiya-bot/platforma_fayl, `holat` → `{ochiq:true}`).
3. **Muhim:** CNAME tufayli, `https://propc.uz` DNS ishlamasa GitHub Pages sayti ochilmay qoladi. Avval propc.uz ochilishini tekshiring.
4. Foydalanuvchining «ha» javobidan keyin: platforma va attestatsiya-bot `main` ga push (Render avtomatik yangilanadi).
5. Keyin foydalanuvchi qiladigan 3 qadam (bittadan ayting): GitHub Pages → Enforce HTTPS; Render → Environment `PLATFORMA_URL=https://app.propc.uz/platforma/`; Google Search Console → propc.uz Domain property (DNS TXT) va sitemap.

Ish izohlari: `/mnt/project-files/.task-notes/cmsg_011Uxe2VRKYjXPBS4AqamyPgWMW2n1QsXakmSyKPaL11fr/working-notes.md`, sinov skriptlari `/mnt/project-files/platforma-dizayn/tartib/`.
