# 7-qavat — Ravon nutq (MVP, 2026-12-21)

Muallif tasdiqlagan: o'zbekcha va inglizcha kundalik nutq, 7 qiziqish sohasi, asoschi birinchi faol foydalanuvchi. Bepul va bitta umumiy sahifa `/uz/ravon-nutq/`; mavjud Tayanch menyusi va dizayn poydevori. Qavat urg'usi malina (nutq tokenlari), Onest shrift, o'qishga qulay tekis sirtlar.

- Har Toshkent kuni tanlangan qiziqishlarga qarab matn tavsiya etiladi; 7 mavzu × 2 til. Original mashq matnlari, dolzarb xabarlar emas. Matnni yashirish va qayta gapirish savoli bor.
- Beshta mashqni bajarilgan deb belgilash foydalanuvchi nazoratida; taymerning o'zi progress bermaydi. Taymer boshlash/pauza/tiklash holatlari.
- Shadowing faqat brauzerda mos til ovozi mavjud bo'lsa ishlaydi. O'zbekcha ovoz hamma qurilmada mavjud emas.
- Mikrofon ruxsati bilan 3 daqiqagacha MediaRecorder, tinglash, yuklash, o'chirish. Audio saqlash IndexedDB; serverga yuborilmaydi, qurilmalararo sinxron emas.
- Progress, til va qiziqishlar `tayanch:ravon-nutq:v1` localStorage. Barcha 5 mashq bajarilgan kun to'liq deb sanaladi.
- AI tahlil, yangi maqolalarni avtomatik qo'shish va yangi rasmiy grant yangiliklari keyingi bosqichda. Matnlarni muallif ko'rib chiqadi.
- Klaviatura: native checkbox, select, button, audio; telefon: bir ustun. Haqiqiy mikrofon, brauzer a11y va ekran ko'rigi lokal muhit cheklovlari tufayli hali tasdiqlanmagan.
