# Avtomatik sinxron: sayt ⇄ Mac

Muallif qarori (2026-12-01): Mac'dagi fayllar doim sayt bilan bir xil bo'lsin; saytga chiqarish faqat muallif belgilagan PR'lar uchun avtomatik.

## Sayt → Mac (har 15 daqiqada)

`scripts/mac/sinxron.sh`, macOS launchd agenti `uz.tayanch.sinxron` (Claude limiti sarflanmaydi). O'rnatilgan nusxa `~/Tayanch/00-ai/sinxron/sinxron.sh`, log `~/Tayanch/00-ai/sinxron/sinxron.log`.

1. `git fetch`, asosiy checkout (`~/Tayanch/Tayanch-SAT prep`) `main` da va kuzatiladigan fayllarda o'zgarish yo'q bo'lsa: `git merge --ff-only origin/main`. Aks holda yangilamaydi va bildirishnoma beradi. Hech narsani o'chirmaydi, push qilmaydi, branch almashtirmaydi.
2. `package-lock.json` o'zgarsa `npm ci` (xato bo'lsa keyingi safar qayta urinadi).
3. Skriptning o'zi: `main` dagi `scripts/mac/sinxron.sh` o'zgarsa, o'rnatilgan nusxa yangilanadi.
4. Sayt tekshiruvi (GitHub API kalitsiz, ochiq repo): oxirgi `deploy.yml` `main` dagi commit uchun muvaffaqiyatli tugaganmi, A1 kurs (`/uz/sat/kurs/matematika/algebra/a1/`) 200 qaytaradimi, oxirgi avto-merge xato bermadimi.
5. Kuniga bir marta `~/Tayanch/00-ai/saytga-chiqmagan.md`: ochiq PR'lar va saytda yo'q commit yoki saqlanmagan o'zgarishi bor worktree'lar.

Muammo bo'lsa macOS bildirishnomasi "Tayanch sinxron" keladi, bir holat uchun bir marta (holat `~/Tayanch/00-ai/sinxron/holat/`). Internet yo'qligi 2 soatdan oshgandagina xabar beradi.

Shundan kelib chiqadi: **asosiy checkout'da kod yozilmaydi** (avvaldan qoida). Unda branch almashtirilsa yoki fayl o'zgartirilsa, sinxron to'xtaydi va bildirishnoma keladi.

O'rnatish, yangilash, o'chirish:

```bash
bash scripts/mac/ornat.sh
bash scripts/mac/ornat.sh --olib-tashla
```

Qo'lda hozir ishga tushirish: `launchctl kickstart gui/$(id -u)/uz.tayanch.sinxron`.

## Mac → sayt (faqat yorliqli PR)

`.github/workflows/avto-merge.yml`, GitHub'da ishlaydi (Mac o'chiq bo'lsa ham).

PR'ga `avto-merge` yorlig'ini qo'yish = muallif tasdig'i. Shart: qoralama emas, `main` ga, shu repodan, konfliktsiz, boshqa hamma tekshiruv yashil. Keyin workflow PR'ni `main` bilan birlashgan holda `repo-tekshir`, `npm test`, `npm run build` dan o'tkazadi, merge qiladi (`--match-head-commit`: tekshiruvdan keyin yangi commit tushsa merge bo'lmaydi), `deploy.yml` ni ishga tushiradi va PR'ga izoh yozadi.

- Bir ishga tushishda bitta PR; `deploy.yml` ishlayotgan bo'lsa kutadi. Ishga tushish: har 15 daqiqada, yorliq qo'yilganda, CI yoki deploy tugaganda, qo'lda.
- Yorliqsiz PR'larga tegmaydi. Lokal, push qilinmagan ish saytga hech qachon o'zi chiqmaydi.
- Har merge A1 kursni saytdan chiqaradi (oddiy build `TAYANCH_KURS_NASHR=0`). Mac'dagi sinxron buni ko'rib bildirishnoma beradi; tiklash hozircha qo'lda (HANDOFF "Nashr holati").

Sinalmagan (PR merge bo'lgach birinchi haqiqiy yorliqli PR'da ko'riladi): GITHUB_TOKEN'ning `contents: write` va `actions: write` ruxsatlari repo sozlamasida cheklanmaganmi, `statusCheckRollup` filtri.
