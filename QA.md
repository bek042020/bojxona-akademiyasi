# Tekshiruv hisoboti

Sana: **07.12.2026**. Loyiha: **Bojxona Akademiyasi — 49-bob**.

## Avtomatlashtirilgan tekshiruvlar

`npm test`: **36 ta test muvaffaqiyatli, 0 ta xato**.

Testlar quyidagilarni tekshiradi:

- Nol, bo‘sh, manfiy, noto‘g‘ri, cheksiz, eksponent ko‘rinishidagi va ruxsat etilgan maksimal qiymatdan katta kiritishlar.
- So‘m va tiyin bilan hisoblash, kam to‘lovni ortiqcha to‘lovga aylantirmaslik.
- BHMning 20 foizidan past, aynan teng va undan yuqori summalar; BHM nol bo‘lishiga yo‘l qo‘ymaslik.
- Rozilik bor va yo‘qligi; qarz, penya, foiz yig‘indisi; qarz ortiqcha summadan katta bo‘lgandagi qoldiq.
- 30 savollik bank, har modul uchun 6 tadan savol, to‘rtta variant va har bir variantning izohi.
- Dars, savol va vaziyat identifikatorlarining takrorlanmasligi; manba va modda bog‘lanishlari.
- 15 ta takrorlanmaydigan savol tanlanishi, har moduldan 3 tadan savol olinishi.
- Variantlar aralashganda javob identifikatorlari saqlanishi.
- Barcha to‘g‘ri, barcha xato, javobsiz va aralash javoblarni haqiqiy hisoblash.
- Yangi natijalar to‘plamining bo‘shligi va mustaqilligi.
- Sananing Toshkent vaqtida aniq `kun.oy.yil` ko‘rinishida chiqishi.

`npm run check`: TypeScript tekshiruvi muvaffaqiyatli.

`npm run build`: ishlab chiqarish uchun Vite buildi muvaffaqiyatli yaratilgan. Topshiriladigan `dist` yakuniy manba kodidan yig‘iladi.

## Brauzerda amalda bajarilgan tekshiruvlar

Tekshiruv Chrome brauzeridagi mahalliy ishlab chiqish nusxasida bajarildi.

| Tekshiruv | Kuzatilgan natija |
| --- | --- |
| Bosh sahifa, besh dars va asosiy bo‘limlar | Sahifalar ochildi, sarlavha va mazmunlar ko‘rindi. |
| Ortiqcha summa: −1 kiritish | Tushunarli xato xabari chiqdi. |
| Ortiqcha summa: 0 va 0 | “Ortiqcha to‘lov aniqlanmadi”, 0 so‘m chiqdi. |
| BHM: 400 000 va 80 000 | Aynan tenglik qaytarilmaydigan chegara sifatida ko‘rsatildi. |
| 15 mln ortiqcha; 4 mln qarz; 0,5 mln penya; 0 foiz; roziliksiz | Qoplash 0, ortiqcha qoldiq 15 mln, qarzdorlik 4,5 mln bo‘lib qoldi. |
| Xuddi shu qiymatlar, rozilik bilan | Qoplash 4,5 mln, qoldiq 10,5 mln chiqdi. |
| 15 mln ortiqcha; 20 mln qarz; 0,5 mln penya; rozilik bilan | Qoldiq 0, qolgan qarzdorlik 5,5 mln chiqdi. |
| Muddat mashqi | Umumiy, sertifikat, reeksport va reimportning muddati hamda boshlanish hodisasi to‘g‘ri tanlanib tekshirildi. |
| Jarayonni tartiblash | Asosiy va ijobiy tarmoq tartiblandi; yuqoriga/pastga tugmalari va Enter ishladi. |
| Darsdagi mashq va uchta nazorat savoli | To‘g‘ri/xato izohlari ko‘rindi; javob tuzatildi; darsni yakunlash 20% ko‘rsatkichni yaratdi. |
| Vaziyatli masala | Texnik xato vaziyatida javob va hisob-kitob izohi ochildi. |
| Atama qidirish | “bhm” qidiruvi BHM izohini topdi. |
| 15 savollik yakuniy test | 15 noyob savol va 3/3/3/3/3 modul taqsimoti kuzatildi. Sinovda ataylab birinchi variantlar tanlanganda 2/15 natija chiqdi; tahlilda 2 to‘g‘ri va 13 xato ko‘rsatildi. |
| Test davomida sahifani yangilash | Tanlangan javob va 2-savoldagi joriy joy saqlandi. |
| Natijalar sahifasini yangilash | Dars, besh laboratoriya mashqi va yakuniy test urinishining natijasi saqlandi. |
| Laboratoriyada qisman davom ettirish | Muddatlar yorlig‘i va 1/4 yechilgan vaziyat sahifa yangilangandan keyin saqlandi. |
| Natijalarni tozalash | Tasdiqlash oynasi chiqdi; bekor qilish natijalarni saqladi; tasdiqlash 0/5 va bo‘sh test tarixini qaytardi. |
| Mobil menyu | Ochish, yopish va klaviatura orqali darsga o‘tish ishladi. Yopiq menyu ko‘rinmas va fokusdan chiqarilgan. |
| Mobil testni bekor qilish | Tasdiqlashdan keyin boshlash sahifasi qaytdi. |
| Ariza namunasini yuklash | Brauzer matn fayli yuklanishini qayd etdi; namuna davlat organiga yuborilmaganligi ko‘rsatildi. |
| Sayt konsoli | Sayt manziliga tegishli xato va ogohlantirish xabarlari topilmadi. Brauzer kengaytmasining alohida xizmat xabarlari sayt xatosi sifatida hisoblanmadi. |

## Ko‘rinish va foydalanish qulayligi

- Kompyuter ko‘rinishi brauzer skrinshoti orqali tekshirildi.
- **390 × 844** va **768 × 1024** o‘lchamdagi ichki brauzer oynalarida moslashuvchan ko‘rinish tekshirildi. Bu haqiqiy telefon qurilmasidagi test emas.
- Bosh sahifa, mobil laboratoriya, ariza darsi va test oynasida gorizontal sahifa chiqib ketishi aniqlanmadi. O‘lchovda 390 pikselli oynaning scrollbar hisobga olingan eni 375 piksel, mazmun eni ham 375 piksel bo‘ldi.
- Mobil menyu, katta tugmalar, ko‘rinadigan fokus, klaviatura bilan tartiblash va rang bilan birga matnli javoblar mavjud.
- Kamaytirilgan animatsiya sozlamasi uchun CSS qoidalari qo‘shilgan. Bu to‘liq WCAG auditi yoki yordamchi texnologiyalarning barcha turlarida sinov o‘tkazilganini bildirmaydi.

## Mazmun tekshiruvi

- Foydalanuvchi taqdim etgan qonun matni va 20 slaydli taqdimot o‘rganildi.
- Lex.uz’dagi 353–357 hamda bog‘liq 35, 58 va 59-moddalar 07.12.2026 sanasida solishtirildi.
- Umumiy va maxsus muddatlar, boshlanish hodisalari, sakkiz asos, BHM tengligi, hujjatlarning ochiq ro‘yxati, qaror muddati, rozilik, foiz va indeksatsiya farqlari tekshirildi.
- Hisoblagichlar qaytarish huquqi haqida avtomatik huquqiy qaror bermaydi.

## Qolgan amaliy cheklovlar

- Windows `.cmd` fayllari va server yordamchisi berilgan. Server kodi `node --check` bilan tekshirilgan; Windows kompyuterida amalda ishga tushirish bajarilmagan.
- Safari, Firefox va haqiqiy telefon qurilmasida alohida sinov bajarilmagan.
- Natijalar bir brauzer va sayt manzilida saqlanadi. Qurilmalar o‘rtasida sinxronlash va o‘qituvchi uchun markaziy baza yo‘q.
- BHM va qonun tahriri avtomatik yangilanmaydi. Rasmiy ish/bayram kalendari bo‘yicha qaytarish sanasi hisoblanmaydi.
- Haqiqiy ariza yuborish, davlat tizimlariga ulanish va to‘lov amallari mavjud emas; bu mustaqil o‘quv platformasi.

## Tekshiruvlarni takrorlash

```powershell
npm ci
npm run check
npm test
npm run build
```
