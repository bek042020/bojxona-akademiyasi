import type { CaseStudy } from './types';

/** Barcha summalar va sanalar shartli o‘quv vaziyatlaridir. */
export const cases: CaseStudy[] = [
  {
    id: 'case-1', module: 2, title: 'Hisobdagi bitta ortiqcha raqam', tag: 'Texnik xato',
    scenario: '“Atlas Import” korxonasi 18 mln so‘m to‘lagan. Tekshiruvda hisoblash dasturidagi texnik xato aniqlanib, qonun bo‘yicha 14,5 mln so‘m to‘lanishi lozimligi tasdiqlandi. Tegishli muddat o‘tmagan, summa BHM chegarasidan yuqori deb olingan. Barcha summalar bir xil valyutada.',
    question: {
      id: 'case-q1', module: 2, article: 354, kind: 'calculation',
      prompt: 'Qaysi hisob va huquqiy yondashuv to‘g‘ri?',
      choices: [
        { id: 'a', text: '3,5 mln so‘m ortiqcha; texnik xato asosida, dalillar va tartib tekshiriladi', reason: '18 − 14,5 = 3,5 mln. Texnik xato 354-moddada qaytarish asoslaridan biri sifatida ko‘rsatilgan.' },
        { id: 'b', text: '18 mln so‘mning hammasi ortiqcha', reason: '14,5 mln so‘m qonun bo‘yicha lozim summa; faqat undan ortiq qism aniqlanadi.' },
        { id: 'c', text: '3,5 mln so‘m bor, lekin texnik xato hech qachon asos bo‘lmaydi', reason: 'Texnik xato bevosita 354-moddada sanab o‘tilgan asosdir.' },
        { id: 'd', text: '3,5 mln so‘m arizasiz va tekshiruvsiz darhol bankka tushishi kafolatlangan', reason: 'Asosning mavjudligi tartib-taomil yoki zarur dalillarni bekor qilmaydi va to‘lov sanasiga kafolat bermaydi.' },
      ],
      correctId: 'a', explanation: 'Yechim: 18 − 14,5 = 3,5 mln so‘m. Ortiqcha to‘lovning sababi — hisoblashdagi texnik xato. Tuzatish hisob-kitobi va to‘lov hujjati misol tariqasida dalil bo‘lishi mumkin. Qaytarish uchun 353–357-moddalardagi tegishli talablar birgalikda bajariladi.',
    },
  },
  {
    id: 'case-2', module: 1, title: 'Xato kech aniqlansa', tag: 'Umumiy muddat',
    scenario: 'Tovar to‘lov nazarda tutilgan bojxona rejimiga joylashtirilganiga 3 yil 1 oy bo‘ldi. Oddiy ortiqcha to‘lov bo‘yicha ariza endi berilmoqda. Xato bir hafta oldin aniqlangan. Bu vaziyatga 1 yillik rejim/sertifikat, reeksport yoki reimport istisnolari tegishli emas deb olingan.',
    question: {
      id: 'case-q2', module: 1, article: 353, kind: 'scenario',
      prompt: '353-modda doirasida mazkur arizaga qanday baho beriladi?',
      choices: [
        { id: 'a', text: 'Xato aniqlangan kundan yangi 3 yil boshlanadi', reason: 'Qonundagi boshlanish hodisasi xato aniqlangan kun emas; tegishli to‘lov nazarda tutilgan rejimga joylashtirish sanasidir.' },
        { id: 'b', text: 'Tegishli 3 yillik muddat o‘tganidan keyin berilgani sababli qaytarilmaydi', reason: '353-modda tegishli muddatdan keyin berilgan ariza bo‘yicha qaytarmaslikni nazarda tutadi.' },
        { id: 'c', text: 'Har qanday ortiqcha to‘lovda muddat cheklanmagan', reason: '353-modda umumiy va maxsus muddatlarni belgilaydi.' },
        { id: 'd', text: 'Ariza yozilishi muddatni avtomatik tiklaydi', reason: 'Muddati o‘tganidan keyin ariza yozish o‘tgan muddatni avtomatik tiklamaydi.' },
      ],
      correctId: 'b', explanation: 'Bu misolda umumiy 3 yillik muddat qo‘llanadi. U xato aniqlangan kundan emas, tovarni to‘lov nazarda tutilgan rejimga joylashtirish sanasidan hisoblanadi. Ariza 3 yil 1 oydan keyin berilgani uchun 353-moddadagi muddatdan kechikish sharti mavjud.',
    },
  },
  {
    id: 'case-3', module: 1, title: 'Aynan chegaraning o‘zida', tag: '20% BHM',
    scenario: 'Mashq uchun BHM 500 000 so‘m deb olinadi; bu amaldagi BHM haqidagi ma’lumot emas. Ortiqcha summa 100 000 so‘m. Qaytarish asosi bor va tegishli muddat o‘tmagan deb olingan.',
    question: {
      id: 'case-q3', module: 1, article: 353, kind: 'calculation',
      prompt: 'Aynan 20 foizga teng summa qaytarish chegarasiga tushadimi?',
      choices: [
        { id: 'a', text: 'Yo‘q, faqat 20 foizdan kichik summalar qaytarilmaydi', reason: 'Normada “kichik bo‘lsa” emas, “oshmasa” deyilgan. Tenglik ham kiradi.' },
        { id: 'b', text: '100 000 so‘mning 20 foizi qaytariladi', reason: 'Qonunda ortiqcha summaning 20 foizini qaytarish formulasi mavjud emas.' },
        { id: 'c', text: 'Ha, 100 000 = 500 000 × 0,2; bu summa qaytarilmaydi', reason: 'Qaytarilmaydigan chegara ≤20% BHM bo‘lib, tenglik holatini qamrab oladi.' },
        { id: 'd', text: 'Faqat muddat bor bo‘lsa, summa chegarasi hisobga olinmaydi', reason: 'Muddat va summa chegarasi alohida shartlardir; bittasining bajarilishi ikkinchisini bekor qilmaydi.' },
      ],
      correctId: 'c', explanation: 'Yechim: 500 000 × 0,2 = 100 000. Ortiqcha summa chegaraga teng, undan katta emas. “BHMning yigirma foizidan oshmasa” degan qoida aynan shu holatni ham qamrab oladi.',
    },
  },
  {
    id: 'case-4', module: 1, title: 'Sertifikat sakkizinchi oyda', tag: 'Maxsus 1 yil',
    scenario: 'Tovar to‘lov nazarda tutilgan import rejimiga joylashtirilganiga 8 oy bo‘ldi. Erkin savdo rejimi tiklandi va lozim darajada rasmiylashtirilgan kelib chiqish sertifikati bojxona organiga taqdim etildi. Ortiqcha summa aniqlangan, qolgan shartlar ham bajarilgan deb olingan.',
    question: {
      id: 'case-q4', module: 1, article: 353, kind: 'scenario',
      prompt: 'Qaysi muddat va boshlanish hodisasi qo‘llanadi?',
      choices: [
        { id: 'a', text: 'Sertifikat berilgan kundan yangi 3 yil', reason: 'Bu maxsus holat uchun 1 yil nazarda tutilgan; sertifikat sanasi yangi uch yillik muddat boshlamaydi.' },
        { id: 'b', text: 'Rejim tiklangan kundan 10 ish kuni ichida pul tushishi shart', reason: '10 ish kuni bu maxsus bir yillik qoida emas va mablag‘ tushishiga kafolat bermaydi.' },
        { id: 'c', text: 'Tovar sotilgan kundan 2 yil', reason: 'Tovar sotilgan sana mazkur qoida uchun boshlanish hodisasi emas.' },
        { id: 'd', text: 'To‘lov nazarda tutilgan rejimga joylashtirish sanasidan 1 yil; 8 oy bu muddat ichida', reason: '353-moddadagi maxsus qoida tegishli rejim va rasmiylashtirilgan sertifikat shartlari bilan aynan shu boshlanishga bog‘langan.' },
      ],
      correctId: 'd', explanation: 'Sertifikatning o‘zi yangi muddat ochmaydi. Bir yillik hisob 353-moddada belgilangan to‘lanish yoki undirilish paytidan — tegishli to‘lov nazarda tutilgan rejimga joylashtirish sanasidan yuradi. 8 oy bir yil ichida; shu bilan birga rejim, sertifikat va boshqa shartlar tekshiriladi.',
    },
  },
  {
    id: 'case-5', module: 5, title: 'Rozilik hisobni o‘zgartiradi', tag: 'Qarz va penya',
    scenario: 'Ortiqcha to‘lov 15 mln so‘m. Bojxona to‘lovlari bo‘yicha qarz 4 mln so‘m, penya 0,5 mln so‘m, foiz 0. Barcha summalar bir xil valyutada. Dastlab to‘lovchi qoplashga rozilik bermagan; keyin roziligini bildirgan deb ikki holatni solishtiring.',
    question: {
      id: 'case-q5', module: 5, article: 357, kind: 'calculation',
      prompt: 'Roziliksiz va rozilik berilgan holatlarning qaysi taqqoslanishi to‘g‘ri?',
      choices: [
        { id: 'a', text: 'Roziliksiz avtomatik chegirilmaydi; rozilik bilan 4,5 mln qoplanib, 10,5 mln hisobiy qoldiq qoladi', reason: '357-modda rozilikni talab qiladi. Rozilik bo‘lganda 15 − (4 + 0,5) = 10,5 mln.' },
        { id: 'b', text: 'Ikkala holatda ham majburan 4,5 mln chegiriladi', reason: 'Bu mazkur norma bo‘yicha qarzni qoplashdagi rozilik talabini e’tiborsiz qoldiradi.' },
        { id: 'c', text: 'Rozilik bo‘lsa faqat asosiy qarz qoplanadi, penya hisobga olinmaydi', reason: 'Norma bojxona to‘lovlari bilan birga penya yoki foizlar bo‘yicha qarzdorlikni ham qamrab oladi.' },
        { id: 'd', text: 'Rozilik bo‘lmasa, qarz o‘z-o‘zidan bekor bo‘ladi', reason: 'Rozilik yo‘qligi qarzni bekor qilmaydi; faqat mazkur hisobdan avtomatik qoplash qo‘llanmaydi.' },
      ],
      correctId: 'a', explanation: 'Rozilik yo‘q: hisoblagich qarzni chegirmaydi, lekin qarz saqlanib qoladi va to‘liq qaytarishga kafolat berilmaydi. Rozilik bor: jami qarzdorlik 4,5 mln, qoplanadigan summa 4,5 mln, qoldiq 10,5 mln so‘m. Qaytarishning qolgan shartlari alohida tekshiriladi.',
    },
  },
  {
    id: 'case-6', module: 4, title: 'Qaror va to‘lov — ikki bosqich', tag: '10 ish kuni',
    scenario: 'Ariza kelib tushdi va zarur hujjatlar bir kunda to‘liq taqdim etildi. O‘quvchi 10 kalendar kundan keyingi sanani belgilab, “Pul aynan shu kuni tushadi”, deb aytdi. Rasmiy ish kunlari va bayramlar kalendari tekshirilmagan.',
    question: {
      id: 'case-q6', module: 4, article: 356, kind: 'scenario',
      prompt: 'O‘quvchining xulosasini qanday to‘g‘rilaysiz?',
      choices: [
        { id: 'a', text: 'Faqat “10” sonini “20”ga almashtirish yetarli', reason: '20 kun avtomatik qoida emas. Ish kunlari, qaror bosqichi va shartli uzaytirish alohida tushuntirilishi kerak.' },
        { id: 'b', text: 'Ertasi kundan 10 ish kuni qaror uchun; zarur tekshiruvda ko‘pi bilan yana 10 ish kuni, pul tushish sanasi kafolatlanmaydi', reason: 'Bu boshlanish, kun turi, bosqich va uzaytirish shartini to‘g‘ri ajratadi.' },
        { id: 'c', text: '10 kalendar kuni — barcha vaziyatda yakuniy pul tushish sanasi', reason: 'Normada ish kunlari va qaror haqida gap bor; barcha vaziyatlar uchun pul tushish sanasi belgilanmagan.' },
        { id: 'd', text: 'Qaror faqat qo‘shimcha tekshiruvdan keyin qabul qilinadi', reason: 'Qo‘shimcha tekshiruv faqat zarurat tug‘ilganda; u har bir ariza uchun majburiy bosqich emas.' },
      ],
      correctId: 'b', explanation: 'Hisob ariza va zarur hujjatlar mavjud bo‘lgan kunning ertasidan boshlanadi. 10 ish kuni qaror qabul qilish uchun. Ijobiy qarordan keyin yozma xabar, taqqoslash dalolatnomasi va mablag‘ni qaytarish tartibi bor. Tekshirilmagan kalendar asosida aniq tushish sanasi va’da qilinmaydi.',
    },
  },
  {
    id: 'case-7', module: 3, title: 'Arizani to‘g‘ri manzilga', tag: 'Hujjat va organ',
    scenario: '“Ziyo Tex” to‘lovchi korxonasining ortiqcha mablag‘i B bojxona organining shaxsiy g‘azna hisobvarag‘iga kiritilgan. Korxona o‘ziga eng yaqin A organiga faqat bank hisob raqamini yozib yubormoqchi. Qaytarish asosi — bojxona qiymatiga kiritilgan tuzatish.',
    question: {
      id: 'case-q7', module: 3, article: 355, kind: 'scenario',
      prompt: '355-modda bo‘yicha qanday tayyorgarlik to‘g‘ri?',
      choices: [
        { id: 'a', text: 'A organi yaqin bo‘lgani uchun boshqa dalillar kerak emas', reason: 'Manzil mezoni yaqinlik emas; qaytarish huquqini tasdiqlovchi dalillar ham talab etiladi.' },
        { id: 'b', text: 'Istalgan bankka og‘zaki aytish yetarli', reason: 'Ariza tegishli bojxona organiga beriladi va unga tasdiqlovchi hujjatlar ilova qilinadi.' },
        { id: 'c', text: 'B organiga ariza; tuzatish va ortiqcha to‘lov holatini tasdiqlovchi hujjatlar', reason: 'B organi mablag‘ kiritilgan hisobvaraq egasi. Dalillar qiymat tuzatishi va ortiqcha to‘lovga aloqador bo‘lishi kerak.' },
        { id: 'd', text: 'Faqat bank hisob raqami har qanday qaytarish huquqini isbotlaydi', reason: 'Hisob raqami qaytarish manzilini bildirishi mumkin, ammo ortiqcha to‘lovning sababini isbotlamaydi.' },
      ],
      correctId: 'c', explanation: 'Ariza mablag‘ tushgan shaxsiy g‘azna hisobvarag‘i egasi bo‘lgan B organiga topshiriladi. Tuzatish hisob-kitobi va to‘lov hujjatlari misol tariqasida asosni tasdiqlashi mumkin. Bu namunalar yopiq hujjatlar ro‘yxati emas.',
    },
  },
  {
    id: 'case-8', module: 1, title: 'Reeksportning o‘z shartlari bor', tag: 'Maxsus rejim',
    scenario: 'Import rejimiga joylashtirish ma’lum qilinganidan 18 oy o‘tgach, uskunaning bir qismi amalda reeksport qilindi. Ushbu qism ishlatilmagan va ta’mirlanmagan, qaytarishning boshqa tegishli shartlari bajarilgan deb olingan. Qolgan qismi O‘zbekistonda qoldi.',
    question: {
      id: 'case-q8', module: 1, article: 35, kind: 'scenario',
      prompt: '35-modda bilan bog‘liq qaysi xulosa to‘g‘ri?',
      choices: [
        { id: 'a', text: '18 oy o‘tgani uchun 2 yillik muddat albatta buzilgan', reason: '18 oy 24 oylik ikki yil muddatidan kam; berilgan vaqt sharti buzilmagan.' },
        { id: 'b', text: 'Mamlakatda qolgan qism uchun ham avtomatik qaytariladi', reason: 'Qaytarish amalda reeksport qilingan qismga taalluqli; qolgan qism o‘z-o‘zidan unga qo‘shilmaydi.' },
        { id: 'c', text: 'Amalda reeksport talab qilinmaydi, reja tuzish yetarli', reason: '35-modda haqiqatan amalga oshirilgan reeksportga taalluqli; rejaning o‘zi kifoya emas.' },
        { id: 'd', text: '18 oy 2 yil ichida; qaytarish amalda reeksport qilingan qismga tegishli bo‘lishi mumkin', reason: 'Berilgan shartlarda vaqt mezoni bajarilgan, lekin qaytariladigan qism amaldagi reeksport bilan chegaralanadi.' },
      ],
      correctId: 'd', explanation: '18 oy ikki yil ichida. 35-modda bo‘yicha tegishli boj va soliqlar amalda reeksport qilingan qismga nisbatan qaytariladi. Ishlatilmaganlik va ta’mirlanmaganlik shartlari ham muhim; nuqsonni aniqlash uchun zarur foydalanishga oid istisno mavjud. Bu oddiy ariza muddati bilan almashtirilmaydi.',
    },
  },
];
