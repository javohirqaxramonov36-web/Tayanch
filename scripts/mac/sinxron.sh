#!/bin/bash
# Tayanch: Mac'dagi asosiy checkout'ni sayt (origin/main) bilan bir xil tutadi.
# launchd (uz.tayanch.sinxron) har 15 daqiqada ishga tushiradi. O'rnatish: scripts/mac/ornat.sh
# Batafsil: docs/avto-sinxron.md
#
# Har ishga tushishda:
#   1. git fetch, asosiy checkout main'da va toza bo'lsa: fast-forward origin/main ga.
#   2. package-lock.json o'zgargan bo'lsa: npm ci.
#   3. Sayt tekshiruvi: oxirgi deploy main'dagi commit uchun muvaffaqiyatlimi, A1 kurs saytdami,
#      avto-merge workflow xato bermadimi. Muammo bo'lsa macOS bildirishnomasi (holat o'zgarganda bir marta).
#   4. A1 kurs saytdan chiqqan bo'lsa (main'ga har push uni o'chiradi): xususiy paket bilan qurib,
#      tekshirib, pages-a1-<main SHA> ga push qiladi va deploy.yml ni ishga tushiradi (HANDOFF "Nashr holati").
#   5. Kuniga bir marta: saytga chiqmagan ishlar hisoboti (00-ai/saytga-chiqmagan.md).
# Hech narsani o'chirmaydi, branch almashtirmaydi; push faqat pages-a1-* asset branch'iga.
# Sinov: TAYANCH_A1_MAJBURIY=1 A1 saytda bo'lsa ham qayta chiqaradi; TAYANCH_SINXRON_MANBA=1 o'zini yangilamaydi.

set -u
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export LC_ALL=en_US.UTF-8

TAYANCH="${TAYANCH_DIR:-$HOME/Tayanch}"
REPO="${TAYANCH_REPO:-$TAYANCH/Tayanch-SAT prep}"
UY="$TAYANCH/00-ai/sinxron"
HOLAT="$UY/holat"
LOG="$UY/sinxron.log"
HISOBOT="$TAYANCH/00-ai/saytga-chiqmagan.md"
SAYT="https://tayanchedu.uz"
A1_YOL="/uz/sat/kurs/matematika/algebra/a1/"

mkdir -p "$HOLAT"

# Log 1 MB dan oshsa, bitta eski nusxa qoladi.
if [ -f "$LOG" ] && [ "$(stat -f%z "$LOG")" -gt 1048576 ]; then mv -f "$LOG" "$LOG.1"; fi

log() { printf '%s %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*" >> "$LOG"; }

# Holat o'zgarganda bir marta bildirishnoma (har 15 daqiqada takrorlanmaydi).
bildir() {
  local kalit="$1" xabar="$2" fayl="$HOLAT/ogohlantirish-$1"
  log "OGOHLANTIRISH [$kalit] $xabar"
  if [ "$(cat "$fayl" 2>/dev/null)" != "$xabar" ]; then
    printf '%s' "$xabar" > "$fayl"
    osascript - "$xabar" >/dev/null 2>&1 <<'APPLESCRIPT'
on run argv
  display notification (item 1 of argv) with title "Tayanch sinxron"
end run
APPLESCRIPT
  fi
}
tozala() { rm -f "$HOLAT/ogohlantirish-$1"; }
# Holatdan qat'i nazar bildirishnoma (muvaffaqiyat xabarlari uchun).
xabar() {
  log "XABAR $1"
  osascript - "$1" >/dev/null 2>&1 <<'APPLESCRIPT'
on run argv
  display notification (item 1 of argv) with title "Tayanch sinxron"
end run
APPLESCRIPT
}

# Bir vaqtda ikkita nusxa ishlamasin (30 daqiqadan eski qulf eskirgan hisoblanadi).
QULF="$HOLAT/qulf"
if ! mkdir "$QULF" 2>/dev/null; then
  if [ -n "$(find "$QULF" -maxdepth 0 -mmin +30 2>/dev/null)" ]; then
    rm -rf "$QULF"; mkdir "$QULF" || exit 0
  else
    exit 0
  fi
fi
trap 'rm -rf "$QULF"' EXIT

cd "$REPO" 2>/dev/null || { bildir repo "Asosiy papka topilmadi: $REPO"; exit 1; }

# GitHub repo nomi (owner/repo) origin manzilidan.
SLUG="$(git remote get-url origin 2>/dev/null | sed -E 's#^(git@github\.com:|https://github\.com/)##; s#\.git$##')"
API="https://api.github.com/repos/$SLUG"

# ---------- 1. Asosiy checkout'ni yangilash ----------
if git fetch --quiet --prune origin 2>>"$LOG"; then
  rm -f "$HOLAT/fetch-xato"; tozala fetch
else
  n=$(( $(cat "$HOLAT/fetch-xato" 2>/dev/null || echo 0) + 1 )); echo "$n" > "$HOLAT/fetch-xato"
  log "fetch xato ($n-marta ketma-ket)"
  # Internet yo'q bo'lishi odatiy: faqat 2 soat (8 urinish) davom etsa ogohlantiradi.
  [ "$n" -ge 8 ] && bildir fetch "GitHub'ga 2 soatdan beri ulanib bo'lmayapti"
  exit 0
fi

MAIN_SHA="$(git rev-parse origin/main)"
MAIN_YANGI=0
branch="$(git symbolic-ref --short -q HEAD || echo '(detached)')"
if [ "$branch" != "main" ]; then
  bildir branch "Asosiy papka main'da emas ($branch): yangilanmadi"
elif [ -n "$(git status --porcelain --untracked-files=no 2>/dev/null)" ]; then
  bildir ozgarish "Asosiy papkada saqlanmagan o'zgarish bor: yangilanmadi"
else
  tozala branch; tozala ozgarish
  eski="$(git rev-parse HEAD)"
  if [ "$eski" = "$MAIN_SHA" ]; then
    MAIN_YANGI=1; tozala ajralgan; tozala merge
  elif git merge-base --is-ancestor HEAD origin/main; then
    if git merge --ff-only --quiet origin/main >>"$LOG" 2>&1; then
      MAIN_YANGI=1; tozala merge; tozala ajralgan
      log "main yangilandi: ${eski:0:8} -> ${MAIN_SHA:0:8} ($(git rev-list --count "$eski..$MAIN_SHA") commit)"
    else
      bildir merge "Asosiy papkani yangilab bo'lmadi (fayl to'qnashuvi?), log: 00-ai/sinxron/sinxron.log"
    fi
  else
    bildir ajralgan "Lokal main'da saytda yo'q commit bor: yangilanmadi"
  fi
fi

# ---------- 2. npm paketlari ----------
if [ "$MAIN_YANGI" = 1 ] && [ -f package-lock.json ]; then
  lock="$(shasum -a 256 package-lock.json | cut -d' ' -f1)"
  if [ "$lock" != "$(cat "$HOLAT/npm-lock" 2>/dev/null)" ] || [ ! -d node_modules ]; then
    log "npm ci boshlandi"
    if npm ci --no-audit --no-fund --loglevel=error >>"$LOG" 2>&1; then
      echo "$lock" > "$HOLAT/npm-lock"; tozala npm; log "npm ci tugadi"
    else
      bildir npm "npm ci xato berdi (keyingi safar qayta urinadi), log: 00-ai/sinxron/sinxron.log"
    fi
  fi
fi

# Skriptlarning o'zi ham eng yangi bo'lsin: main'dagi nusxa o'zgarsa almashtiriladi; sinxron.sh o'zgargan bo'lsa,
# darhol yangisi ishga tushadi (yangisi o'zi bilan bir xil bo'lgani uchun qayta almashtirmaydi).
if [ "$MAIN_YANGI" = 1 ] && [ -z "${TAYANCH_SINXRON_MANBA:-}" ]; then
  for f in a1-dist-tekshir.mjs sinxron.sh; do
    if [ -f "scripts/mac/$f" ] && ! cmp -s "scripts/mac/$f" "$UY/$f"; then
      cp "scripts/mac/$f" "$UY/$f.yangi" && chmod +x "$UY/$f.yangi" && mv -f "$UY/$f.yangi" "$UY/$f"
      log "$f main'dagi nusxaga yangilandi"
      if [ "$f" = sinxron.sh ]; then rm -rf "$QULF"; trap - EXIT; exec /bin/bash "$UY/sinxron.sh"; fi
    fi
  done
fi
# Tekshiruvchi skript shu skript yonida (o'rnatilganda 00-ai/sinxron/, sinovda scripts/mac/).
SKRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# ---------- 3. Sayt tekshiruvi ----------
# Ochiq repo: GitHub API kalitsiz (soatiga 60 so'rov; bu skript soatiga ~12 ishlatadi).
deploy="$(curl -fsS -m 20 "$API/actions/workflows/deploy.yml/runs?branch=main&per_page=1" 2>/dev/null)"
if [ -n "$deploy" ]; then
  d_sha="$(jq -r '.workflow_runs[0].head_sha // empty' <<<"$deploy")"
  d_status="$(jq -r '.workflow_runs[0].status // empty' <<<"$deploy")"
  d_natija="$(jq -r '.workflow_runs[0].conclusion // empty' <<<"$deploy")"
  d_url="$(jq -r '.workflow_runs[0].html_url // empty' <<<"$deploy")"
  main_yosh=$(( $(date +%s) - $(git log -1 --format=%ct origin/main) ))
  if [ "$d_status" != "completed" ]; then
    log "deploy davom etmoqda (${d_sha:0:8})"
  elif [ "$d_natija" != "success" ]; then
    bildir deploy "Saytga joylash xato bilan tugadi: $d_url"
  elif [ "$d_sha" != "$MAIN_SHA" ] && [ "$main_yosh" -gt 1800 ]; then
    bildir deploy "Sayt main'dan orqada: oxirgi deploy ${d_sha:0:8}, main ${MAIN_SHA:0:8}"
  else
    tozala deploy
  fi
fi

# ---------- 4. A1 kursni avtomatik qayta chiqarish ----------
# deploy.yml push'da kursni flagsiz quradi (xususiy paket CI'da yo'q), shuning uchun main'ga har push A1 ni o'chiradi.
# Tartib HANDOFF "Nashr holati" bilan bir xil. Bitta main commit uchun bitta urinish (holat/a1-urinish);
# qayta urinish uchun shu faylni o'chiring.
A1_QUR="$HOLAT/a1-qurish"
A1_SAH="$HOLAT/a1-sahifa"
a1_tozala() {
  git -C "$REPO" worktree remove --force "$A1_QUR" >/dev/null 2>&1
  rm -rf "$A1_QUR" "$A1_SAH"
  git -C "$REPO" worktree prune >/dev/null 2>&1
}
a1_xato() {
  bildir a1 "A1 kursni qayta chiqarib bo'lmadi: $1. Log: 00-ai/sinxron/sinxron.log"
  a1_tozala
}
a1_tikla() {
  local savollar="${TAYANCH_SAVOLLAR_DIR:-$HOME/Tayanch-savollar}"
  local muallif="${TAYANCH_MUALLIF:-$(git -C "$REPO" config user.name)}"
  local email venv req rh supa_url supa_key uzoq asset
  [ -d "$savollar/content" ] || { a1_xato "xususiy paket topilmadi ($savollar/content)"; return; }
  [ -n "$muallif" ] || { a1_xato "TAYANCH_MUALLIF yoki git user.name yo'q"; return; }
  echo "$MAIN_SHA" > "$HOLAT/a1-urinish"
  log "A1: qayta chiqarish boshlandi (main ${MAIN_SHA:0:8})"
  a1_tozala
  git -C "$REPO" worktree add --detach --quiet "$A1_QUR" "$MAIN_SHA" >>"$LOG" 2>&1 || { a1_xato "worktree ochilmadi"; return; }

  # Kurs validatori uchun Python + sympy (bir marta yaratiladi, requirements o'zgarsa qayta).
  venv="$UY/a1-venv"; req="$A1_QUR/scripts/kurs/requirements.txt"
  rh="$(shasum -a 256 "$req" | cut -d' ' -f1)"
  if [ ! -x "$venv/bin/python" ] || [ "$rh" != "$(cat "$HOLAT/a1-venv-req" 2>/dev/null)" ]; then
    rm -rf "$venv"
    { python3 -m venv "$venv" && "$venv/bin/pip" install -q -r "$req"; } >>"$LOG" 2>&1 || { a1_xato "Python paketlari o'rnatilmadi"; return; }
    echo "$rh" > "$HOLAT/a1-venv-req"
  fi

  (cd "$A1_QUR" && npm ci --no-audit --no-fund --loglevel=error) >>"$LOG" 2>&1 || { a1_xato "npm ci xato"; return; }
  # IELTS arxivlari (~770 MB) bir marta yuklanadi va $UY/kesh/ielts da saqlanadi; SHA-256 pin bilan mos bo'lsa qayta ishlatiladi,
  # uzilgan yuklash shu joydan davom etadi, pin'dan chiqqan teglar o'chiriladi.
  (cd "$A1_QUR" && python3 scripts/ielts-import/pages-package.py --cache "$UY/kesh/ielts") >>"$LOG" 2>&1 || { a1_xato "IELTS nashr paketi olinmadi"; return; }
  # Faqat ochiq (publishable) qiymatlar, deploy.yml dagi bilan bir xil; hech qayerga yozilmaydi.
  supa_url="$(gh variable get PUBLIC_SUPABASE_URL --repo "$SLUG" 2>>"$LOG")"
  supa_key="$(gh variable get PUBLIC_SUPABASE_ANON_KEY --repo "$SLUG" 2>>"$LOG")"
  [ -n "$supa_url" ] && [ -n "$supa_key" ] || { a1_xato "gh variable o'qilmadi (gh auth?)"; return; }
  (cd "$A1_QUR" && TAYANCH_MUALLIF="$muallif" TAYANCH_KURS_NASHR=1 TAYANCH_KURS_PYTHON="$venv/bin/python" \
    TAYANCH_SAVOLLAR_DIR="$savollar" PUBLIC_SUPABASE_URL="$supa_url" PUBLIC_SUPABASE_ANON_KEY="$supa_key" \
    npm run build) >>"$LOG" 2>&1 || { a1_xato "build xato"; return; }

  # Tekshiruv: A1 sahifasi bor, xususiy fayl yo'q, savol matni chiqmagan.
  [ -f "$A1_QUR/dist${A1_YOL}index.html" ] || { a1_xato "build'da A1 sahifasi yo'q (verified_by va TAYANCH_MUALLIF mosmi?)"; return; }
  if find "$A1_QUR/dist" -type f \( -name '*.sql' -o -name 'questions.json' -o -name 'import-receipt.json' -o -name 'lesson.md' \
       -o -name 'REVIEW.md' -o -name 'tasdiqlash.txt' -o -name '.env*' \) -print | grep -q .; then
    a1_xato "dist ichida xususiy fayl bor"; return
  fi
  node "$SKRIPT_DIR/a1-dist-tekshir.mjs" "$savollar/content" "$A1_QUR/dist" >>"$LOG" 2>&1 || { a1_xato "dist'da savol matni topildi yoki tekshiruv ishlamadi"; return; }

  # Oraliqda main o'zgargan bo'lsa, eski build chiqmaydi: keyingi ishga tushishda yangi commit uchun.
  uzoq="$(git -C "$REPO" ls-remote origin refs/heads/main 2>/dev/null | cut -f1)"
  if [ "$uzoq" != "$MAIN_SHA" ]; then
    log "A1: main o'zgardi (${uzoq:0:8}), keyingi safar"; rm -f "$HOLAT/a1-urinish"; a1_tozala; return
  fi
  email="$(git -C "$REPO" config user.email)"
  cp -R "$A1_QUR/dist" "$A1_SAH"
  # Pages downloads the IELTS package pinned by this source revision.
  (cd "$A1_SAH" && git init -q -b pages && git add -A -- . ':(exclude)ielts-mock' && \
    git -c user.name="$muallif" -c user.email="$email" commit -q -m "A1 statik build: main $MAIN_SHA") >>"$LOG" 2>&1 \
    || { a1_xato "asset commit qilinmadi"; return; }
  asset="$(git -C "$A1_SAH" rev-parse HEAD)"
  git -C "$A1_SAH" push -q --force "$(git -C "$REPO" remote get-url origin)" "HEAD:refs/heads/pages-a1-$MAIN_SHA" >>"$LOG" 2>&1 \
    || { a1_xato "pages-a1 branch push qilinmadi"; return; }
  gh workflow run deploy.yml --repo "$SLUG" --ref main -f pages_asset_sha="$asset" >>"$LOG" 2>&1 \
    || { a1_xato "deploy.yml ishga tushmadi"; return; }
  a1_tozala; tozala a1
  xabar "A1 kurs qayta chiqarilmoqda (main ${MAIN_SHA:0:8}), bir necha daqiqada saytda"
}

a1_kod="$(curl -s -o /dev/null -w '%{http_code}' -m 20 "$SAYT$A1_YOL" 2>/dev/null)"
deploy_tayyor=0
[ "${d_status:-}" = "completed" ] && [ "${d_natija:-}" = "success" ] && [ "${d_sha:-}" = "$MAIN_SHA" ] && deploy_tayyor=1
if [ "${TAYANCH_A1_MAJBURIY:-}" = 1 ]; then
  a1_tikla
else
  case "$a1_kod" in
    200) tozala a1 ;;
    404)
      if [ "$deploy_tayyor" != 1 ]; then
        log "A1 saytda yo'q, main deploy'i tugashi kutilmoqda"
      elif [ "$(cat "$HOLAT/a1-urinish" 2>/dev/null)" = "$MAIN_SHA" ]; then
        log "A1 saytda yo'q, shu commit uchun urinish qilingan (qayta: holat/a1-urinish ni o'chiring)"
      else
        a1_tikla
      fi ;;
    *) log "A1 tekshiruvi: javob $a1_kod (internet?)" ;;
  esac
fi

am="$(curl -fsS -m 20 "$API/actions/workflows/avto-merge.yml/runs?per_page=1" 2>/dev/null)"
if [ -n "$am" ]; then
  am_natija="$(jq -r '.workflow_runs[0].conclusion // empty' <<<"$am")"
  am_url="$(jq -r '.workflow_runs[0].html_url // empty' <<<"$am")"
  if [ "$am_natija" = "failure" ]; then bildir avtomerge "Avto-merge xato berdi: $am_url"; else tozala avtomerge; fi
fi

# ---------- 5. Kunlik hisobot: saytga chiqmagan ishlar ----------
bugun="$(date +%Y-%m-%d)"
if [ "$(cat "$HOLAT/hisobot-sana" 2>/dev/null)" != "$bugun" ]; then
  vaqt="$HOLAT/hisobot.tmp"
  tozalash_mumkin=0; qatorlar=""; TILDA='~'
  while IFS= read -r wt; do
    [ "$wt" = "$REPO" ] && continue
    [ -d "$wt" ] || continue
    h="$(git -C "$wt" rev-parse HEAD 2>/dev/null)" || continue
    br="$(git -C "$wt" symbolic-ref --short -q HEAD || echo '(detached)')"
    oldinda="$(git rev-list --count "origin/main..$h" 2>/dev/null || echo '?')"
    ozgargan="$(git -C "$wt" status --porcelain --untracked-files=no 2>/dev/null | wc -l | tr -d ' ')"
    if [ "$oldinda" = "0" ] && [ "$ozgargan" = "0" ]; then
      tozalash_mumkin=$((tozalash_mumkin + 1)); continue
    fi
    if [ "$br" != "(detached)" ] && git rev-parse -q --verify "origin/$br" >/dev/null && git merge-base --is-ancestor "$h" "origin/$br"; then
      push="ha"
    else
      push="yo'q"
    fi
    sana="$(git -C "$wt" log -1 --format=%cd --date=short 2>/dev/null)"
    qatorlar+="| \`${wt/#$HOME/$TILDA}\` | \`$br\` | $oldinda | $ozgargan | $push | $sana |"$'\n'
  done < <(git worktree list --porcelain | sed -n 's/^worktree //p')

  prlar="$(curl -fsS -m 20 "$API/pulls?state=open&per_page=50" 2>/dev/null | jq -r '.[] | "| #\(.number) | \(.title | gsub("\\|"; "/")) | `\(.head.ref)` | \(if .draft then "qoralama" else "tayyor" end) | \([.labels[].name] | join(", ")) |"' 2>/dev/null)"

  {
    echo "# Saytga chiqmagan ishlar"
    echo
    echo "Avtomatik hisobot (\`scripts/mac/sinxron.sh\`, kuniga bir marta). Oxirgi yangilanish: $(date '+%Y-%m-%d %H:%M')."
    echo "Sayt = \`origin/main\` (${MAIN_SHA:0:8}). Asosiy papka: $( [ "$MAIN_YANGI" = 1 ] && echo "sayt bilan bir xil" || echo "YANGILANMAGAN, sinxron.log ga qarang")."
    echo
    echo "## Ochiq PR'lar"
    echo
    echo "\`avto-merge\` yorlig'i qo'yilgan PR CI va build o'tgach o'zi merge bo'ladi (docs/avto-sinxron.md)."
    echo
    if [ -n "$prlar" ]; then
      echo "| PR | Nomi | Branch | Holat | Yorliqlar |"; echo "| --- | --- | --- | --- | --- |"; echo "$prlar"
    else
      echo "Ochiq PR yo'q (yoki GitHub'ga ulanib bo'lmadi)."
    fi
    echo
    echo "## Worktree'lar: saytda yo'q commit yoki saqlanmagan o'zgarish"
    echo
    echo "\"Saytda yo'q\" = \`origin/main\` da bo'lmagan commitlar soni. \"Push\" = branch GitHub'da bormi."
    echo
    if [ -n "$qatorlar" ]; then
      echo "| Papka | Branch | Saytda yo'q | O'zgargan fayl | Push | Oxirgi commit |"; echo "| --- | --- | --- | --- | --- | --- |"; printf '%s' "$qatorlar"
    else
      echo "Yo'q."
    fi
    echo
    echo "Hammasi saytda va o'zgarishsiz (o'chirish mumkin) worktree'lar: $tozalash_mumkin ta."
  } > "$vaqt" && mv -f "$vaqt" "$HISOBOT" && echo "$bugun" > "$HOLAT/hisobot-sana" && log "hisobot yangilandi"
fi

log "tugadi: main ${MAIN_SHA:0:8}, asosiy papka $( [ "$MAIN_YANGI" = 1 ] && echo "bir xil" || echo "yangilanmagan")"
exit 0
