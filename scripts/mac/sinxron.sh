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
#   4. Kuniga bir marta: saytga chiqmagan ishlar hisoboti (00-ai/saytga-chiqmagan.md).
# Hech narsani o'chirmaydi, push qilmaydi, branch almashtirmaydi.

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

# Skriptning o'zi ham eng yangi bo'lsin: main'dagi nusxa o'zgarsa, keyingi ishga tushishda u ishlaydi.
if [ "$MAIN_YANGI" = 1 ] && [ -f scripts/mac/sinxron.sh ] && ! cmp -s scripts/mac/sinxron.sh "$UY/sinxron.sh"; then
  cp scripts/mac/sinxron.sh "$UY/sinxron.sh.yangi" && chmod +x "$UY/sinxron.sh.yangi" && mv -f "$UY/sinxron.sh.yangi" "$UY/sinxron.sh"
  log "sinxron.sh main'dagi nusxaga yangilandi"
fi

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

a1_kod="$(curl -s -o /dev/null -w '%{http_code}' -m 20 "$SAYT$A1_YOL" 2>/dev/null)"
case "$a1_kod" in
  200) tozala a1 ;;
  404) bildir a1 "A1 kurs saytda yo'q: tiklash kerak (HANDOFF \"Nashr holati\")" ;;
  *) log "A1 tekshiruvi: javob $a1_kod (internet?)" ;;
esac

am="$(curl -fsS -m 20 "$API/actions/workflows/avto-merge.yml/runs?per_page=1" 2>/dev/null)"
if [ -n "$am" ]; then
  am_natija="$(jq -r '.workflow_runs[0].conclusion // empty' <<<"$am")"
  am_url="$(jq -r '.workflow_runs[0].html_url // empty' <<<"$am")"
  if [ "$am_natija" = "failure" ]; then bildir avtomerge "Avto-merge xato berdi: $am_url"; else tozala avtomerge; fi
fi

# ---------- 4. Kunlik hisobot: saytga chiqmagan ishlar ----------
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
