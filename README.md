# Bojxona Akademiyasi — 49-bob

O‘zbekiston Respublikasi Bojxona kodeksining **“Bojxona to‘lovlari summalarini qaytarish”** bobini mustaqil o‘rganish uchun interaktiv ta’lim sayti. Platforma 353–357-moddalar hamda ular havola qiladigan reeksport va reimport qoidalarini tushuntiradi.

Loyiha **React + TypeScript + Vite + Tailwind CSS** asosida yaratilgan. Darslar, hisoblagichlar, mashqlar va testlar brauzerning o‘zida ishlaydi. Mahalliy nusxada akkaunt ochish, server bazasi, pullik API yoki API kaliti talab etilmaydi.

## Tarkibi

- 5 ta dars: maqsadlar, oddiy tushuntirish, qonun normasi, misol, mashq va nazorat savollari.
- Ortiqcha summa, BHM chegarasi va qarzdorlik bo‘yicha hisoblagichlar.
- Muddatni tanlash hamda qaytarish jarayonini tartiblash mashqlari.
- 8 ta vaziyatli masala.
- Har modul uchun 6 tadan, jami 30 ta savoldan iborat test banki.
- Yakuniy testda har moduldan 3 tadan, jami 15 ta savol; savollar va javob variantlari aralashtiriladi.
- Natijalar, o‘zlashtirish holati va davom ettirish imkoniyati.
- Qidiriladigan atamalar va rasmiy manbalar.

Mazmuniy asos sifatida foydalanuvchining 20 slaydli taqdimoti va qonun matni o‘rganildi. Taqdimotdagi 120 − 100 = 20 mln so‘m misoli, 15 − 4 − 0,5 = 10,5 mln so‘m hisob-kitobi, besh moddali xarita, muddatlar va arizadan qaytarishgacha bo‘lgan jarayon interaktiv darslarga moslashtirildi. Huquqiy normalar Lex.uz bilan qayta solishtirildi.

## 1. Windowsda tayyor saytni ochish

Bu eng qisqa yo‘l. Tayyor `dist` papkasi bilan **npm paketlarini o‘rnatish shart emas**.

1. Arxivni oddiy papkaga to‘liq chiqaring, masalan: `D:\BojxonaAkademiyasi`.
2. Kompyuterda **Node.js 22.13.0 yoki yangiroq** bo‘lsin. Rasmiy yuklab olish sahifasi: <https://nodejs.org/>. O‘rnatilgandan keyin ochiq terminalni yopib, qayta oching.
3. `START_READY.cmd` faylini ikki marta bosing.
4. Server tayyor bo‘lgach, sayt brauzerda ochiladi: <http://127.0.0.1:4173>.
5. Saytdan foydalanayotganda terminal oynasini ochiq qoldiring. To‘xtatish uchun shu oynada `Ctrl+C` bosing.

Tayyor server faqat shu kompyuterdagi `127.0.0.1:4173` manzilida ishlaydi. O‘quv funksiyalaridan internet bo‘lmaganida ham foydalanish mumkin; Lex.uz manbasini ochish uchun internet kerak.

`dist/index.html` faylini to‘g‘ridan-to‘g‘ri ikki marta bosish o‘rniga yuqoridagi ishga tushirish faylidan foydalaning: brauzer JavaScript modullarini mahalliy HTTP manzilidan yuklashi kerak.

### Buyruq orqali ochish

PowerShell yoki CMDni loyiha papkasida oching:

```powershell
node --version
node scripts/serve-built.mjs --open
```

Brauzerni avtomatik ochmasdan serverni ishga tushirish:

```powershell
node scripts/serve-built.mjs
```

## 2. Manba kodini tahrirlab ishlash

Loyihani VS Code yoki PyCharmda papka sifatida ochishingiz mumkin. Terminal ham loyiha papkasida bo‘lishi kerak.

```powershell
npm ci
npm run dev
```

Terminal chiqargan **Local** manzilini brauzerda oching. Odatda bu `http://localhost:5173`; band bo‘lsa Vite boshqa portni tanlashi mumkin. Koddagi o‘zgarishlar brauzerga avtomatik uzatiladi.

Windowsda `START_DEV.cmd` fayli ham shu ishni bajaradi: `node_modules` bo‘lmasa `npm ci` bajaradi, so‘ng dasturchi serverini ishga tushirib brauzerni ochadi. Birinchi o‘rnatishda paketlarni olish uchun internet kerak.

PowerShell `npm.ps1` bajarilishini cheklasa, Windowsning `.cmd` variantidan foydalaning:

```powershell
npm.cmd ci
npm.cmd run dev
```

### Tekshirish va yangi build yaratish

```powershell
npm run check
npm test
npm run build
```

| Buyruq | Vazifasi |
| --- | --- |
| `npm ci` | Qulflangan versiyalar asosida paketlarni o‘rnatadi. |
| `npm run dev` | Kod tahrirlash uchun Vite serverini ishga tushiradi. |
| `npm run check` | TypeScript turlarini tekshiradi. |
| `npm test` | Loyihadagi avtomatlashtirilgan testlarni bajaradi. |
| `npm run build` | TypeScript tekshiruvidan keyin tayyor saytni `dist` papkasiga yig‘adi. |
| `npm run preview` | Vite orqali tayyor buildni ko‘rsatadi; o‘rnatilgan paketlar kerak. |
| `node scripts/serve-built.mjs` | Tayyor `dist` papkasini npm paketlarisiz, faqat Node.js bilan ochadi. |

Kod yoki o‘quv ma’lumoti o‘zgartirilgach, `START_READY.cmd` eski `dist` nusxasini ko‘rsatadi. Yangilanishni unda ko‘rish uchun avval **`npm run build`** bajaring va sahifani yangilang.

## 3. Mazmunni qayerdan o‘zgartirish mumkin?

| Fayl | Mazmuni |
| --- | --- |
| `src/data/lessons.ts` | Beshta darsning maqsadi, tushuntirishi, tushunchalari, misoli va mashqi. |
| `src/data/questions.ts` | Yakuniy test va dars nazorat savollarining banki. |
| `src/data/cases.ts` | Vaziyatli masalalar, javob variantlari va yechimlar. |
| `src/data/sources.ts` | Qonun normalari, rasmiy manba havolalari, tekshirilgan sana va atamalar. |
| `src/data/types.ts` | Dars, savol, vaziyat va manbaning TypeScript tuzilmalari. |
| `src/lib/calculations.ts` | Hisoblagichlarning hisoblash va tekshirish qoidalari. |
| `src/lib/learning.ts` | O‘quv natijalari va testga oid yordamchi mantiq. |
| `src/components/` | Sayt sahifalari va qayta ishlatiladigan interfeys qismlari. |

### Savol tahrirlash qoidalari

Har savolning `id` qiymati takrorlanmasin. `module` qiymati 1–5 oralig‘ida bo‘lsin. `article` tegishli manbadagi modda raqamiga mos kelsin. `correctId` variantlardan birining `id` qiymatiga teng bo‘lishi kerak.

`explanation` umumiy yechimni, har bir variantdagi `reason` esa shu variant nega to‘g‘ri yoki noto‘g‘ri ekanini tushuntiradi. Javoblar tartibi aralashtirilgani sababli to‘g‘ri javobni ekrandagi o‘rniga qarab emas, barqaror `id` orqali belgilang.

Yakuniy test har moduldan 3 tadan savol tanlashi uchun har bir modulda kamida 3 ta savol saqlang. Hozirgi bankda har modul uchun 6 tadan savol mavjud. Ma’lumotlarni o‘zgartirgach, `npm run check`, `npm test` va `npm run build` buyruqlarini bajaring.

### Huquqiy matnni yangilash

Asosiy manba — O‘zbekiston Respublikasining Bojxona kodeksi: <https://lex.uz/docs/-2876354>.

Sayt mazmuni **2026-yil 7-dekabr** kuni Lex.uz bilan solishtirilgan. Keyingi qonunchilik o‘zgarishlari avtomatik yuklanmaydi. Qonun tahriri o‘zgarsa, avval rasmiy matnni tekshiring; so‘ng `sources.ts`, tegishli darslar, savollar, vaziyatlar va hisoblash qoidalarini birgalikda yangilang. Tekshirish sanasini faqat qayta tekshiruvdan keyin o‘zgartiring.

“Qonun normasi” asl norma bilan, “Oddiy tushuntirish” esa o‘quv talqini bilan ishlash uchun ajratilgan. Saytdagi to‘qima vaziyatlar **shartli o‘quv misollari** hisoblanadi.

## 4. Natijalar va davom ettirish

Natijalar **localStorage** orqali shu brauzerda saqlanadi. Darslar, bajarilgan mashqlar va test natijalari sahifa yangilanganda saqlanib qoladi. Davom ettirish tugmasi oldingi o‘quv joyiga qaytishga yordam beradi.

Saqlash brauzer va sayt manziliga bog‘liq. Masalan, `localhost:5173`, `127.0.0.1:4173` va joylashtirilgan sayt alohida natijalarga ega. Boshqa qurilma yoki brauzerga natijalar avtomatik ko‘chmaydi. Brauzerning sayt ma’lumotlari o‘chirilsa yoki maxfiy oyna yopilsa, natijalar yo‘qolishi mumkin.

“Mening natijalarim” bo‘limidagi qayta boshlash tugmasi tasdiqlash oynasini chiqaradi. O‘chirish faqat foydalanuvchi tasdiqlagach amalga oshiriladi.

## 5. O‘quv hisoblagichlarining chegaralari

- BHMni foydalanuvchi o‘zi kiritadi. Mashqdagi raqamlar **amaldagi BHM qiymati** deb ko‘rsatilmaydi.
- Barcha hisob qiymatlari bir xil valyutada bo‘lishi kerak.
- Hisoblangan ortiqcha summa qaytarish huquqiga avtomatik kafolat bermaydi: huquqiy asos, muddat, dalillar va boshqa talablar ham tekshiriladi.
- Rozilik bo‘lmasa, qarzdorlik ortiqcha mablag‘dan avtomatik chegirilmaydi. Bu qarzni bekor qilmaydi va summaning darhol to‘liq qaytarilishini kafolatlamaydi.
- 10 ish kuni — qaror qabul qilish muddati. Sayt pul bankka tushadigan aniq sanani va’da qilmaydi va rasmiy bayramlar kalendari bo‘yicha huquqiy sana hisoblamaydi.
- O‘quv platformasi davlat organiga ariza yubormaydi va haqiqiy bojxona hisobvaraqlariga ulanmaydi.

## 6. Tekshiruvlar

Amalda bajarilgan tekshiruvlar, ularning natijalari va qolgan cheklovlar **`QA.md`** faylida qayd etiladi. Yuqoridagi buyruqlarni keltirishning o‘zi ularni bajarganlik haqidagi da’vo emas.

Windowsga mo‘ljallangan `.cmd` fayllar berilgan. Windowsda muammo chiqsa, xato matni va `node --version` natijasi sababni aniqlashga yordam beradi.

## 7. Tez-tez uchraydigan holatlar

**“node topilmadi”** — Node.js o‘rnatilganini tekshiring, so‘ng yangi terminal oynasini oching.

**“dist/index.html topilmadi”** — arxivni to‘liq chiqaring. Faqat manba kodi mavjud bo‘lsa, `npm ci` va `npm run build` bajaring.

**“4173-port band”** — saytning oldingi terminali ochiq bo‘lsa, unda `Ctrl+C` bosing. Yoki <http://127.0.0.1:4173> manzilida avval ishga tushirilgan nusxadan foydalaning. Server mavjud jarayonni majburan to‘xtatmaydi.

**“O‘zgarish ko‘rinmayapti”** — tahrirlash uchun `npm run dev`dan foydalaning. Tayyor nusxa uchun qayta `npm run build` bajaring va brauzerni yangilang.

**“Natijalar boshqa brauzerda yo‘q”** — saqlash mahalliy brauzerga bog‘liq; markaziy foydalanuvchi bazasi mavjud emas.

## Loyiha tuzilishi

```text
src/data/           Darslar, savollar, vaziyatlar, normalar va atamalar
src/components/     Interfeys va sahifalar
src/lib/            Hisoblash va o‘quv mantiqi
public/             Statik resurslar
tests/              Avtomatlashtirilgan tekshiruvlar
scripts/            Tayyor saytni ochish yordamchisi
dist/               Tayyor foydalaniladigan build
START_READY.cmd     Windowsda tayyor saytni ochish
START_DEV.cmd       Windowsda tahrirlash rejimini ochish
QA.md               Amalda bajarilgan tekshiruvlar
```
