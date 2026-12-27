# Avtomatik sinxron: sayt ⇄ Mac

Muallif qarori (2026-12-01): Mac'dagi fayllar doim sayt bilan bir xil bo'lsin; saytga chiqarish faqat muallif belgilagan PR'lar uchun avtomatik.

## Sayt → Mac (har 15 daqiqada)

`scripts/mac/sinxron.sh`, macOS launchd agenti `uz.tayanch.sinxron` (Claude limiti sarflanmaydi). O'rnatilgan nusxa `~/Tayanch/00-ai/sinxron/sinxron.sh`, log `~/Tayanch/00-ai/sinxron/sinxron.log`.

1. `git fetch`, asosiy checkout (`~/Tayanch/Tayanch-SAT prep`) `main` da va kuzatiladigan fayllarda o'zgarish yo'q bo'lsa: `git merge --ff-only origin/main`. Aks holda yangilamaydi va bildirishnoma beradi. Hech narsani o'chirmaydi, branch almashtirmaydi; push faqat A1 asset branch'iga (6-band).
2. `package-lock.json` o'zgarsa `npm ci` (xato bo'lsa keyingi safar qayta urinadi).
3. Skriptlarning o'zi: `main` dagi `scripts/mac/sinxron.sh` yoki `a1-dist-tekshir.mjs` o'zgarsa, o'rnatilgan nusxa yangilanadi va yangi `sinxron.sh` darhol ishga tushadi.
4. Sayt tekshiruvi (GitHub API kalitsiz, ochiq repo): oxirgi `deploy.yml` `main` dagi commit uchun muvaffaqiyatli tugaganmi, A1 kurs (`/uz/sat/kurs/matematika/algebra/a1/`) 200 qaytaradimi, oxirgi avto-merge xato bermadimi.
5. A1 kurs avtomatik qayta chiqarish (2026-12-01 dan, 6-band).
6. Kuniga bir marta `~/Tayanch/00-ai/saytga-chiqmagan.md`: ochiq PR'lar va saytda yo'q commit yoki saqlanmagan o'zgarishi bor worktree'lar.

Muammo bo'lsa macOS bildirishnomasi "Tayanch sinxron" keladi, bir holat uchun bir marta (holat `~/Tayanch/00-ai/sinxron/holat/`). Internet yo'qligi 2 soatdan oshgandagina xabar beradi.

### A1 kurs nashri va tiklash

Standart `deploy.yml` buildi A1 ning ochiq nazariyasini `src/data/sat-kurs/a1/` dan oladi. Pages joylashdan oldin o‘nta kurs sahifasini tekshiradi. Mashq savollari va javoblari Supabase’da qoladi. Mac sinxroni quyidagi tartibda faqat 404 holatida zaxira tiklashni bajaradi:

- Shart: A1 sahifasi 404, oxirgi `deploy.yml` aynan `origin/main` commiti uchun muvaffaqiyatli tugagan, shu commit uchun hali urinilmagan (`holat/a1-urinish`).
- `holat/a1-qurish` da `origin/main` commitidan vaqtinchalik worktree, `npm ci`, `TAYANCH_KURS_NASHR=1` bilan build (`TAYANCH_MUALLIF` = `git config user.name`, Python + sympy `00-ai/sinxron/a1-venv` da, Supabase ochiq qiymatlari `gh variable get` dan, hech qayerga yozilmaydi).
- IELTS nashr paketi (`scripts/ielts-import/pages-package.py --cache`): arxivlar `~/Tayanch/00-ai/sinxron/kesh/ielts/` da saqlanadi va SHA-256 pin bilan mos bo'lsa qayta yuklanmaydi; uzilgan yuklash shu joydan davom etadi (6 urinish), bir vaqtda faqat bitta jarayon yozadi (`.lock`). Pin'dan chiqqan teglar keshdan o'chiriladi. Sinov: `python3 scripts/ielts-import/pages-package-sinov.py`. Keshni tozalash xavfsiz: keyingi ishga tushishda qayta yuklanadi.
- Tekshiruv: A1 sahifasi bor, `dist/` da xususiy fayl yo'q, `a1-dist-tekshir.mjs` xususiy paketdagi savol matnlaridan birortasi `dist/` da yo'qligini ko'radi (faqat son chiqaradi).
- Oraliqda `main` o'zgarmagan bo'lsa: `dist/` alohida repo commit, `pages-a1-<main SHA>` ga push, `gh workflow run deploy.yml -f pages_asset_sha=...`, bildirishnoma "A1 kurs qayta chiqarilmoqda".
- Xato bo'lsa bildirishnoma, vaqtinchalik fayllar o'chiriladi; shu commit uchun qayta urinish yo'q. Qayta urinish: `holat/a1-urinish` ni o'chirib `launchctl kickstart`. Sinov: `TAYANCH_A1_MAJBURIY=1 TAYANCH_SINXRON_MANBA=1 bash scripts/mac/sinxron.sh` (A1 saytda bo'lsa ham qayta chiqaradi).

Shundan kelib chiqadi: **asosiy checkout'da kod yozilmaydi** (avvaldan qoida). Unda branch almashtirilsa yoki fayl o'zgartirilsa, sinxron to'xtaydi va bildirishnoma keladi.

O'rnatish, yangilash, o'chirish:

```bash
bash scripts/mac/ornat.sh
bash scripts/mac/ornat.sh --olib-tashla
```

Qo'lda hozir ishga tushirish: `launchctl kickstart gui/$(id -u)/uz.tayanch.sinxron`.

## Mac → sayt (faqat yorliqli PR)

`.github/workflows/avto-merge.yml`, GitHub'da ishlaydi (Mac o'chiq bo'lsa ham).

PR'ga `avto-merge` yorlig'ini qo'yish = muallif tasdig'i. Shart: qoralama emas, `main` ga, shu repodan, GitHub'da merge holati `CLEAN` va boshqa hamma tekshiruv yashil. `main` dan ortda qolgan PR yangilanguncha navbatdagi tayyor PR ko'rib chiqiladi. Workflow tanlangan PR'ni `main` bilan birlashgan holda `repo-tekshir`, `npm test` va `npm run build` dan o'tkazadi. Merge oldidan PR holati va commit yana tekshiriladi. Merge muvaffaqiyatli bo'lsa, `deploy.yml` ishga tushadi va PR'ga izoh yoziladi.

- Bir ishga tushishda bitta PR; `deploy.yml` ishlayotgan bo'lsa kutadi. Ishga tushish: har 15 daqiqada, CI yoki deploy tugaganda, qo'lda. Yorliq qo'yilishi o'zi ishga tushirmaydi: `pull_request_target` ochiq repoda GitHub tomonidan bloklangan (startup_failure, 2026-12-05 da olib tashlandi). CI yashil bo'lgach yorliq qo'yilsa, PR ko'pi bilan 15 daqiqada jadval bilan olinadi; tezroq kerak bo'lsa: `gh workflow run avto-merge.yml`.
- Yorliqsiz PR'larga tegmaydi. Lokal, push qilinmagan ish saytga hech qachon o'zi chiqmaydi.

Sinalmagan (PR merge bo'lgach birinchi haqiqiy yorliqli PR'da ko'riladi): GITHUB_TOKEN'ning `contents: write` va `actions: write` ruxsatlari repo sozlamasida cheklanmaganmi, `statusCheckRollup` filtri.
