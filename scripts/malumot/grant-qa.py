#!/usr/bin/env python3
"""Top Admission grant catalog QA (Python 3 standard library only).

Reads public grant JSON and audits it against the verify/classifier rules in
src/lib/topAdmission/{sxema,fakt,arizaHolati,grantKatalog}.ts.
Deterministic for a given --as-of date. Unknown facts are never treated as
zero/free/verified; unapproved evidence is never treated as verified.
Does not edit data or site files; JSON/CSV go only to the explicit --out-dir.
"""
from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from datetime import date
from pathlib import Path

CATEGORY_ORDER = [
    "unknown_admission_fee",
    "unknown_intake_status",
    "unknown_teaching_language",
    "missing_verified_source_or_date",
    "full_funding_schema_conflict",
    "full_funding_review_candidate",
    "review_only_single_cycle_cancellation",
    "retired_entry_active",
]
# Same order as arizaHolati.ts / grantKatalog.ts enums.
TOLOV_TURLARI_ORDER = ["bepul", "pullik", "imtiyoz", "nomalum"]
QABUL_HOLATLARI_ORDER = ["ochiq", "yopiq", "kutilmoqda", "elon_qilinmagan", "tekshirilmoqda"]
APPROVED = {"tasdiqlangan", "muallif"}
FRESHNESS_DAYS = {"muddatli": 60, "barqaror": 180}
QABUL_HOLATLARI = set(QABUL_HOLATLARI_ORDER)
TOLOV_TURLARI = set(TOLOV_TURLARI_ORDER)
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

MISSING = object()


def parse_date(value):
    if not isinstance(value, str) or not DATE_RE.match(value):
        return None
    try:
        return date.fromisoformat(value)
    except ValueError:
        return None


def is_https(value):
    return isinstance(value, str) and value.startswith("https://") and len(value) > 8


def eval_fact(value, as_of):
    """Return a state dict for one JSON field/fact.

    States distinguish absent, null, unknown (holat=topilmadi), pending
    (holat=qoralama), unverified/stale (approval lacks usable official
    source/date) and verified (approved + fresh official source/date).
    """
    if value is MISSING:
        return {"state": "absent", "detail": "field absent", "verified": False, "value": None, "raw_holat": None}
    if value is None:
        return {"state": "null", "detail": "explicit null", "verified": False, "value": None, "raw_holat": None}
    if not isinstance(value, dict) or not isinstance(value.get("holat"), str) or not isinstance(value.get("turi"), str):
        return {"state": "unverified", "detail": "malformed fact object", "verified": False, "value": None, "raw_holat": None}

    holat = value["holat"]
    turi = value["turi"]
    if holat == "topilmadi":
        return {"state": "unknown", "detail": "holat=topilmadi (unknown; not verified)", "verified": False, "value": None, "raw_holat": holat}
    if holat == "qoralama":
        return {"state": "pending", "detail": "holat=qoralama (pending; not verified)", "verified": False, "value": value.get("qiymat"), "raw_holat": holat}
    if holat not in APPROVED:
        return {"state": "unverified", "detail": "unknown holat %r" % holat, "verified": False, "value": value.get("qiymat"), "raw_holat": holat}

    if "qiymat" not in value:
        return {"state": "absent", "detail": "qiymat absent in %s fact" % holat, "verified": False, "value": None, "raw_holat": holat}
    qiymat = value["qiymat"]
    if qiymat is None:
        return {"state": "null", "detail": "qiymat=null in %s fact" % holat, "verified": False, "value": None, "raw_holat": holat}
    if isinstance(qiymat, str) and not qiymat.strip():
        return {"state": "unverified", "detail": "empty qiymat in %s fact" % holat, "verified": False, "value": qiymat, "raw_holat": holat}

    if turi not in FRESHNESS_DAYS:
        return {"state": "unverified", "detail": "invalid turi %r" % turi, "verified": False, "value": qiymat, "raw_holat": holat}
    if not is_https(value.get("source_url")):
        detail = "missing official source_url" if not value.get("source_url") else "invalid source_url (not https)"
        return {"state": "unverified", "detail": detail, "verified": False, "value": qiymat, "raw_holat": holat}
    checked = parse_date(value.get("tekshirilgan_sana"))
    if checked is None:
        detail = "missing tekshirilgan_sana" if not value.get("tekshirilgan_sana") else "invalid tekshirilgan_sana"
        return {"state": "unverified", "detail": detail, "verified": False, "value": qiymat, "raw_holat": holat}
    if checked > as_of:
        return {"state": "unverified", "detail": "future tekshirilgan_sana %s > as_of %s" % (checked, as_of), "verified": False, "value": qiymat, "raw_holat": holat}
    age = (as_of - checked).days
    if age > FRESHNESS_DAYS[turi]:
        return {"state": "stale", "detail": "stale tekshirilgan_sana %s (%d days > %d for %s)" % (checked, age, FRESHNESS_DAYS[turi], turi), "verified": False, "value": qiymat, "raw_holat": holat}
    if holat == "tasdiqlangan" and not (isinstance(value.get("manba_iborasi"), str) and value["manba_iborasi"].strip()):
        return {"state": "unverified", "detail": "missing manba_iborasi (official quote)", "verified": False, "value": qiymat, "raw_holat": holat}
    return {"state": "verified", "detail": "holat=%s; fresh official source+date" % holat, "verified": True, "value": qiymat, "raw_holat": holat}


def get_fact(obj, key, as_of):
    if not isinstance(obj, dict) or key not in obj:
        return eval_fact(MISSING, as_of)
    return eval_fact(obj[key], as_of)


def field_desc(name, ev):
    if ev["state"] == "verified":
        return "%s=verified(%s)" % (name, ev["raw_holat"])
    return "%s=%s" % (name, ev["detail"])


def fee_issue(grant, as_of):
    e_type = get_fact(grant, "ariza_toifasi", as_of)
    e_price = get_fact(grant, "ariza_tolovi", as_of)
    has_ax = "ariza_xarajatlari" in grant and grant["ariza_xarajatlari"] is not None
    type_known = e_type["state"] == "verified" and e_type["value"] in ("bepul", "pullik", "imtiyoz")
    price_known = e_price["state"] == "verified" and e_price["value"] not in (None, "")
    known = type_known and (e_type["value"] == "bepul" or price_known)
    if known:
        return None

    desc = field_desc("ariza_toifasi", e_type) + "; " + field_desc("ariza_tolovi", e_price)
    ax_desc = "ariza_xarajatlari present" if has_ax else "ariza_xarajatlari absent"
    states = [e_type["state"], e_price["state"]]

    if type_known and not price_known:
        pstate = e_price["state"]
        state = pstate if pstate in ("absent", "null", "pending", "unverified", "stale", "unknown") else "unknown"
        reason = "%s; ariza_toifasi=%s verified but fee detail is %s (amount unknown; not assumed 0); %s" % (desc, e_type["value"], e_price["detail"], ax_desc)
        return make_issue(grant["slug"], "unknown_admission_fee", state, reason, ["ariza_toifasi", "ariza_tolovi"] + (["ariza_xarajatlari"] if has_ax else []), {"ariza_toifasi": e_type["state"], "ariza_tolovi": e_price["state"]})

    if "pending" in states:
        state = "pending"
        reason = "%s; pending verification (official website evidence alone is not verified); %s" % (desc, ax_desc)
    elif "unverified" in states or "stale" in states:
        bad = "unverified" if "unverified" in states else "stale"
        state = bad
        reason = "%s; evidence not verified as of %s; %s" % (desc, as_of, ax_desc)
    elif "null" in states:
        state = "null"
        reason = "%s; explicit null fee value (unknown, not 0); %s" % (desc, ax_desc)
    elif e_type["state"] == "absent" and e_price["state"] == "absent":
        state = "absent"
        reason = "%s; admission fee fields absent -> unknown (not assumed 0); %s" % (desc, ax_desc)
    else:
        state = "unknown"
        reason = "%s; admission fee type/detail unknown (not assumed 0); %s" % (desc, ax_desc)
    return make_issue(grant["slug"], "unknown_admission_fee", state, reason,
                      ["ariza_toifasi", "ariza_tolovi"] + (["ariza_xarajatlari"] if has_ax else []),
                      {"ariza_toifasi": e_type["state"], "ariza_tolovi": e_price["state"]})


def make_issue(slug, category, state, reason, fields=None, details=None):
    return {
        "slug": slug,
        "category": category,
        "state": state,
        "reason": reason,
        "fields": sorted(set(fields or [])),
        "details": details or {},
    }


def ts_yangi_fakt(f, as_of):
    """Mirror yangiFakt() in src/lib/topAdmission/arizaHolati.ts.

    Uses only approved facts with source/date, date <= as_of, and not stale.
    Like the TS helper, a malformed date does not become stale (NaN age);
    callers that need a real date separately use ts_sana()/parse_date().
    """
    if not isinstance(f, dict) or f.get("holat") != "tasdiqlangan":
        return False
    if not f.get("source_url") or not f.get("tekshirilgan_sana"):
        return False
    ds = f.get("tekshirilgan_sana")
    today = as_of.isoformat()
    if not isinstance(ds, str) or ds > today:
        return False
    checked = parse_date(ds)
    limit = FRESHNESS_DAYS.get(f.get("turi"))
    if checked is not None and limit is not None and (as_of - checked).days > limit:
        return False
    return True


def ts_sana(f, as_of):
    """Mirror sana() in arizaHolati.ts."""
    if not ts_yangi_fakt(f, as_of):
        return None
    v = f.get("qiymat")
    return v if parse_date(v) is not None else None


def oyna_holati(q, as_of):
    """Mirror oynaHolati() in src/lib/topAdmission/arizaHolati.ts."""
    if not isinstance(q, dict) or not ts_yangi_fakt(q.get("sikl"), as_of) or not ts_yangi_fakt(q.get("holat"), as_of):
        return "tekshirilmoqda"
    h = q["holat"].get("qiymat")
    if h not in QABUL_HOLATLARI:
        return "tekshirilmoqda"
    b = ts_sana(q.get("boshlanishi"), as_of)
    y = ts_sana(q.get("yakuni"), as_of)
    today = as_of.isoformat()
    if b and y and y < b:
        return "tekshirilmoqda"
    if h == "tekshirilmoqda" or h == "elon_qilinmagan":
        return h
    if h == "yopiq":
        return "yopiq"
    if y and today > y:
        return "yopiq"
    if b and today < b:
        return "kutilmoqda"
    if h == "kutilmoqda" and not b and not y:
        return "kutilmoqda"
    if b and y and (h == "ochiq" or h == "kutilmoqda"):
        return "ochiq"
    if h == "ochiq" and y and today <= y:
        return "ochiq"
    if h == "ochiq" and q["holat"].get("tekshirilgan_sana") == today:
        return "ochiq"
    return "tekshirilmoqda"


def qabul_holati_ui(q, as_of):
    """Mirror qabulHolati() including keyingi[] in arizaHolati.ts."""
    primary = oyna_holati(q, as_of)
    others = [oyna_holati(w, as_of) for w in (q.get("keyingi") or [])] if isinstance(q, dict) else []
    if primary == "ochiq" or "ochiq" in others:
        return "ochiq"
    if primary == "kutilmoqda" or "kutilmoqda" in others:
        return "kutilmoqda"
    if primary == "yopiq" and "tekshirilmoqda" in others:
        return "tekshirilmoqda"
    return primary


def ariza_tolov_turi_ui(grant, as_of):
    """Mirror arizaTolovTuri() in arizaHolati.ts (returns nomalum fallback)."""
    f = grant.get("ariza_toifasi")
    if ts_yangi_fakt(f, as_of):
        v = f.get("qiymat")
        if isinstance(v, str) and v in TOLOV_TURLARI:
            return v
    return "nomalum"


def route_fee_ui(route, as_of):
    """Mirror routeFee(): known paid dominates; unknown cannot become free."""
    result = []
    for key in ("universitet_tolovi", "grant_tolovi"):
        comp = route.get(key) or {}
        toifa, izoh = comp.get("toifa"), comp.get("izoh")
        if not ts_yangi_fakt(toifa, as_of) or not toifa.get("manba_iborasi") or not ts_yangi_fakt(izoh, as_of) or not izoh.get("manba_iborasi"):
            result.append("nomalum")
        elif toifa.get("qiymat") == "talab_qilinmaydi":
            result.append("bepul")
        else:
            result.append(ariza_tolov_turi_ui({"ariza_toifasi": toifa}, as_of))
    return next(k for k in ("pullik", "nomalum", "imtiyoz", "bepul") if k in result)


def route_full_ui(route, as_of):
    fact = route.get("toliq_qoplaydi")
    return bool(not route.get("kuzatuv") and ts_yangi_fakt(fact, as_of) and fact.get("manba_iborasi") and fact.get("qiymat") is True)


def route_rows(grant, as_of):
    return [{"slug": r["slug"], "hostlar": [h["davlat"] for h in r.get("hostlar", [])],
             "fee": route_fee_ui(r, as_of), "intake": qabul_holati_ui(r.get("grant_qabuli"), as_of),
             "full": route_full_ui(r, as_of)} for r in grant.get("yonalishlar", [])]


def toliq_qoplaydi_ui(grant):
    """Mirror toliqQoplaydimi() in grantKatalog.ts."""
    f = grant.get("toliq_qoplaydi")
    return isinstance(f, dict) and f.get("holat") in APPROVED and f.get("qiymat") is True


def intake_issue(grant, as_of):
    key = "qabul_holati"
    if key not in grant:
        return make_issue(grant["slug"], "unknown_intake_status", "absent",
                          "qabul_holati absent; current intake status unknown (absent)", [key], {key: "absent"})
    q = grant[key]
    if q is None:
        return make_issue(grant["slug"], "unknown_intake_status", "null",
                          "qabul_holati explicit null; current intake status unknown (null)", [key], {key: "null"})
    if not isinstance(q, dict):
        return make_issue(grant["slug"], "unknown_intake_status", "unverified",
                          "qabul_holati malformed; current intake status pending verification", [key], {key: "malformed"})

    keyingi = q.get("keyingi") if isinstance(q.get("keyingi"), list) else []
    windows = [q] + [w for w in keyingi if isinstance(w, dict)]
    primary_status = oyna_holati(q, as_of)
    other_statuses = [oyna_holati(w, as_of) for w in keyingi]
    status = qabul_holati_ui(q, as_of)
    details = {"primary_status": primary_status, "keyingi_statuses": other_statuses, "effective_status": status}

    if status != "tekshirilmoqda":
        # Resolved statuses are not strict-QA issues.
        return None

    e_sikl = get_fact(q, "sikl", as_of)
    e_holat = get_fact(q, "holat", as_of)
    desc = field_desc("qabul_holati.sikl", e_sikl) + "; " + field_desc("qabul_holati.holat", e_holat)
    if keyingi:
        desc += "; keyingi=[%s]" % ", ".join(other_statuses)
    all_states = []
    for w in windows:
        all_states.append(get_fact(w, "sikl", as_of)["state"])
        all_states.append(get_fact(w, "holat", as_of)["state"])

    if "pending" in all_states:
        state = "pending"
        reason = "%s; draft/checking evidence -> effective status tekshirilmoqda (pending; unapproved evidence not verified)" % desc
    elif "null" in all_states:
        state = "null"
        reason = "%s; explicit null intake fact -> effective status tekshirilmoqda (unknown/null)" % desc
    elif "unverified" in all_states or "stale" in all_states:
        state = "unverified" if "unverified" in all_states else "stale"
        reason = "%s; no fresh confirmed official source/date -> effective status tekshirilmoqda (unverified as of %s)" % (desc, as_of)
    elif "unknown" in all_states:
        state = "unknown"
        reason = "%s; intake fact not found -> effective status tekshirilmoqda (unknown)" % desc
    elif "absent" in all_states:
        state = "absent"
        reason = "%s; required intake fact absent -> effective status tekshirilmoqda (absent)" % desc
    elif all(ts_yangi_fakt(w.get("sikl"), as_of) and ts_yangi_fakt(w.get("holat"), as_of) for w in windows):
        state = "pending"
        if keyingi and primary_status != "tekshirilmoqda":
            reason = "%s; multi-batch qabulHolati(primary=%s, keyingi=[%s]) -> effective status tekshirilmoqda (pending)" % (
                desc, primary_status, ", ".join(other_statuses))
        elif e_holat["value"] == "tekshirilmoqda":
            reason = "%s; official status tekshirilmoqda (pending/unknown intake)" % desc
        else:
            reason = "%s; confirmed status/window insufficient -> effective status tekshirilmoqda (pending)" % desc
    else:
        state = "unverified"
        reason = "%s; effective status tekshirilmoqda (unverified)" % desc
    details.update({"sikl": e_sikl["state"], "holat": e_holat["state"]})
    fields = ["qabul_holati.sikl", "qabul_holati.holat", "qabul_holati.boshlanishi", "qabul_holati.yakuni"]
    if keyingi:
        fields.append("qabul_holati.keyingi")
    return make_issue(grant["slug"], "unknown_intake_status", state, reason, fields, details)


def language_issue(grant, as_of):
    key = "oqish_tili"
    ev = get_fact(grant, key, as_of)
    if ev["state"] == "verified":
        return None
    base = field_desc(key, ev)
    if ev["state"] == "absent":
        reason = base + "; teaching language unknown (absent)"
    elif ev["state"] == "unknown":
        reason = base + "; teaching language unknown (topilmadi; not verified)"
    elif ev["state"] == "null":
        reason = base + "; teaching language unknown (explicit null)"
    elif ev["state"] == "pending":
        reason = base + "; teaching language pending verification (official URL/date alone not verified)"
    else:
        reason = base + "; teaching language evidence not verified as of %s" % as_of
    return make_issue(grant["slug"], "unknown_teaching_language", ev["state"], reason,
                      [key], {key: ev["state"]})


def iter_facts(obj, path=""):
    if isinstance(obj, dict):
        if isinstance(obj.get("holat"), str) and isinstance(obj.get("turi"), str):
            yield path or "/", obj
            # A fact normally has no nested facts; still do not recurse into its fields.
            return
        for k in sorted(obj):
            yield from iter_facts(obj[k], path + "/" + k)
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            yield from iter_facts(item, "%s[%d]" % (path, i))


def missing_evidence_issue(grant, as_of):
    problems = []
    for path, fact in iter_facts(grant):
        holat = fact.get("holat")
        ev = eval_fact(fact, as_of)
        if holat == "topilmadi":
            missing_bits = []
            if not is_https(fact.get("source_url")):
                missing_bits.append("source_url absent" if not fact.get("source_url") else "source_url not https")
            if parse_date(fact.get("tekshirilgan_sana")) is None:
                missing_bits.append("tekshirilgan_sana absent" if not fact.get("tekshirilgan_sana") else "tekshirilgan_sana invalid")
            if missing_bits:
                problems.append((path, "unknown",
                                 "%s: holat=topilmadi (unknown, not verified) and %s" % (path, ", ".join(missing_bits))))
        elif holat == "qoralama":
            problems.append((path, "pending",
                             "%s: holat=qoralama (pending verification; not verified despite any official website source_url/date)" % path))
        elif holat in APPROVED:
            if ev["state"] != "verified":
                st = ev["state"] if ev["state"] in ("absent", "null", "unverified", "stale") else "unverified"
                problems.append((path, st, "%s: holat=%s but %s" % (path, holat, ev["detail"])))
        else:
            problems.append((path, "unverified", "%s: invalid/unknown holat %r" % (path, holat)))
    if not problems:
        return None
    state_priority = ["pending", "unverified", "stale", "null", "absent", "unknown"]
    present = {st for _, st, _ in problems}
    state = next((s for s in state_priority if s in present), "unverified")
    reason = "%d fact evidence issue(s): %s" % (len(problems), "; ".join(r for _, _, r in problems))
    return make_issue(grant["slug"], "missing_verified_source_or_date", state, reason,
                      [p for p, _, _ in problems],
                      {"evidence_issues": [{"path": p, "state": st, "reason": r} for p, st, r in problems]})


FUNDING_MARKERS = [
    ("partial", re.compile(r"\bqisman\b", re.I)),
    ("not_covered", re.compile(r"qoplanmaydi\b|not\s+covered|uncovered", re.I)),
    ("discounted", re.compile(r"chegirmali\b|discounted\b", re.I)),
    ("not_guaranteed", re.compile(r"kafolatlanmaydi\b|not\s+guaranteed", re.I)),
    ("not_full", re.compile(r"to[‘'’ʻ]liq\s+emas|full\s+ride\s+emas|not\s+a\s+full", re.I)),
    ("separate_cost", re.compile(r"(?:xarajatlar?|depozit|to[‘'’ʻ]lovlar?)[^.;]{0,80}\balohida\b|\balohida\b[^.;]{0,80}(?:xarajat|depozit)", re.I)),
    ("unconfirmed_coverage", re.compile(
        r"(?:aviachipta|sug[‘'’ʻ]urta|ovqat|turar\s+joy|yashash|kontrakt|xarajatlar?)[^.;]{0,90}(?:tasdiqlanmagan|tekshirilishi\s+kerak|aniq\s+emas|noma[‘'’ʻ]?lum)"
        r"|tasdiqlanmagan[^.;]{0,60}(?:aviachipta|sug[‘'’ʻ]urta|ovqat|turar\s+joy|yashash|kontrakt|xarajatlar?)", re.I)),
]


def snippet(text, start, end):
    a = max(0, start - 35)
    b = min(len(text), end + 35)
    return text[a:b].replace("\n", " ").strip()


def funding_schema_issue(grant, as_of):
    """Definite schema violation from sxema.ts superRefine()."""
    full = grant.get("toliq_qoplaydi")
    if grant.get("toliq_ehtiyoj") is True and isinstance(full, dict) and full.get("qiymat") is True:
        return make_issue(
            grant["slug"], "full_funding_schema_conflict", "schema_conflict",
            "definite schema conflict: toliq_ehtiyoj=true forbids toliq_qoplaydi.qiymat=true (sxema.ts superRefine)",
            ["toliq_ehtiyoj", "toliq_qoplaydi"],
            {"schema_rule": "toliq_ehtiyoj && toliq_qoplaydi.qiymat === true"},
        )
    return None


def funding_review_issue(grant, as_of):
    """Regex/heuristic funding matches are review candidates only.

    They are NOT proven inconsistency: the wording may describe a separate
    expense, a condition, or an unrelated rule and needs manual checking.
    """
    if not toliq_qoplaydi_ui(grant):
        return None
    matches = []
    gaps = []
    e_cov = get_fact(grant, "nimani_qoplaydi", as_of)
    if e_cov["state"] != "verified" or not isinstance(e_cov["value"], str) or not e_cov["value"].strip():
        gaps.append("claimed full funding but nimani_qoplaydi is %s (covered items not verified/usable for review)" % e_cov["state"])
    else:
        text = e_cov["value"]
        for kind, rx in FUNDING_MARKERS:
            for m in rx.finditer(text):
                matches.append({"kind": kind, "match": m.group(0), "snippet": snippet(text, m.start(), m.end())})
                break  # one example per marker kind keeps output deterministic/short
    if not gaps and not matches:
        return None
    bits = list(gaps)
    bits.extend("%s: \"%s\"" % (m["kind"], m["snippet"]) for m in matches)
    reason = ("review candidate (not proven inconsistency; manual check needed): "
              "toliqQoplaydimi=true and covered items contain marker(s): " + "; ".join(bits))
    return make_issue(grant["slug"], "full_funding_review_candidate", "review_candidate", reason,
                      ["toliq_qoplaydi", "nimani_qoplaydi"],
                      {"matches": matches, "review_only": True,
                       "note": "regex/heuristic candidate only; not a proven inconsistency"})


# Only explicit permanent retirement wording qualifies as retired_active.
RETIRED_MARKERS = [
    ("program_ended", re.compile(r"dastur\s+tugatilgan|program\s+ended|discontinued", re.I)),
    ("admissions_stopped", re.compile(
        r"yangi\s+qabul\s+to[‘'’ʻ]xtatilgan|no\s+longer\s+(?:be\s+)?offered|not\s+offered\s+anymore|taklif\s+qilinmaydi", re.I)),
]
# Single-cycle selection cancellation is NOT permanent retirement.
SINGLE_CYCLE_CANCELLATION_MARKERS = [
    ("selection_cancelled", re.compile(r"tanlov(?:i)?\s+(?:bekor|to[‘'’ʻ]xtatil|tugatil)", re.I)),
]


def iter_strings(obj, path=""):
    if isinstance(obj, str):
        yield path or "/", obj
    elif isinstance(obj, dict):
        for k in sorted(obj):
            yield from iter_strings(obj[k], path + "/" + k)
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            yield from iter_strings(item, "%s[%d]" % (path, i))


def fact_visible(fact):
    # Mirrors faktKorinadimi in src/lib/topAdmission/fakt.ts.
    return isinstance(fact, dict) and fact.get("holat") in APPROVED


def catalog_active(grant):
    # Mirrors grantKorinadimi in src/lib/topAdmission/grantKatalog.ts.
    return fact_visible(grant.get("nimani_qoplaydi")) and (
        fact_visible(grant.get("deadline")) or grant.get("katalog_kuzatuv") is True
    )


def marker_matches(grant, markers):
    found = []
    seen = set()
    for path, text in iter_strings(grant):
        for kind, rx in markers:
            m = rx.search(text)
            if m:
                key = (kind, path)
                if key not in seen:
                    seen.add(key)
                    found.append({"kind": kind, "path": path, "match": m.group(0),
                                  "snippet": snippet(text, m.start(), m.end())})
    return found


def retired_matches(grant):
    return marker_matches(grant, RETIRED_MARKERS)


def single_cycle_matches(grant):
    return marker_matches(grant, SINGLE_CYCLE_CANCELLATION_MARKERS)


def retired_audit(grant):
    matches = retired_matches(grant)
    if not matches:
        return None
    return {"slug": grant["slug"], "active_in_catalog": catalog_active(grant), "matches": matches}


def single_cycle_audit(grant):
    matches = single_cycle_matches(grant)
    if not matches:
        return None
    return {"slug": grant["slug"], "active_in_catalog": catalog_active(grant), "matches": matches}


def retired_issue(grant, audit):
    if not audit or not audit["active_in_catalog"]:
        return None
    bits = "; ".join("%s at %s (\"%s\")" % (m["kind"], m["path"], m["snippet"]) for m in audit["matches"])
    reason = ("explicitly permanently retired/discontinued entry is still active in catalog "
              "(nimani_qoplaydi and deadline approved or katalog_kuzatuv=true): " + bits)
    return make_issue(grant["slug"], "retired_entry_active", "retired_active", reason,
                      sorted({m["path"] for m in audit["matches"]}),
                      {"markers": audit["matches"], "active_in_catalog": True})


def single_cycle_issue(grant, audit):
    if not audit:
        return None
    bits = "; ".join("%s at %s (\"%s\")" % (m["kind"], m["path"], m["snippet"]) for m in audit["matches"])
    reason = ("review only: single-cycle selection cancellation, NOT permanent retirement; "
              "active_in_catalog=%s; does not qualify as retired_active: %s"
              % (str(audit["active_in_catalog"]).lower(), bits))
    return make_issue(grant["slug"], "review_only_single_cycle_cancellation", "review_only", reason,
                      sorted({m["path"] for m in audit["matches"]}),
                      {"markers": audit["matches"], "active_in_catalog": audit["active_in_catalog"],
                       "review_only": True, "permanent_retirement": False})


def analyze_grants(grants, as_of):
    issues = []
    retired = []
    single_cycle = []
    active_count = 0
    ui_summary = {
        "scope": "active_in_catalog_only (grantKorinadimi)",
        "note": "Mirrors UI classifiers arizaTolovTuri/qabulHolati/toliqQoplaydimi only; separate from stricter backlog issue counts.",
        "classifiers": {
            "fee": "arizaTolovTuri(grant.ariza_toifasi, as_of)",
            "intake": "qabulHolati(grant.qabul_holati, as_of) including keyingi[]",
            "full_funding": "toliqQoplaydimi(grant)",
        },
        "total_grants": len(grants),
        "active_in_catalog": 0,
        "hidden_from_catalog": 0,
        "active_fee_classification": {k: 0 for k in TOLOV_TURLARI_ORDER},
        "active_intake_status": {k: 0 for k in QABUL_HOLATLARI_ORDER},
        "active_full_funding": {"true": 0, "false": 0},
        "route_parents": {}, "route_filter_fee_counts": {k:0 for k in TOLOV_TURLARI_ORDER},
        "route_filter_intake_counts": {k:0 for k in QABUL_HOLATLARI_ORDER},
    }
    for grant in sorted(grants, key=lambda g: g["slug"]):
        active = catalog_active(grant)
        if active:
            active_count += 1
            rows = route_rows(grant, as_of)
            if rows:
                ui_summary["route_parents"][grant["slug"]] = rows
                # Parent route labels can be mixed. Filter counts are non-exclusive, counted once per parent.
                for fee in {r["fee"] for r in rows}:
                    ui_summary["route_filter_fee_counts"][fee] += 1
                for intake in {r["intake"] for r in rows}:
                    ui_summary["route_filter_intake_counts"][intake] += 1
                fee = rows[0]["fee"] if all(r["fee"] == rows[0]["fee"] for r in rows) else "nomalum"
                intake = rows[0]["intake"] if all(r["intake"] == rows[0]["intake"] for r in rows) else "tekshirilmoqda"
                full = any(r["full"] for r in rows)
            else:
                fee = ariza_tolov_turi_ui(grant, as_of)
                intake = qabul_holati_ui(grant.get("qabul_holati"), as_of)
                full = toliq_qoplaydi_ui(grant)
            ui_summary["active_fee_classification"][fee] += 1
            ui_summary["active_intake_status"][intake] += 1
            ui_summary["active_full_funding"]["true" if full else "false"] += 1
        rows = route_rows(grant, as_of)
        if rows:
            fee_unknown = [r["slug"] for r in rows if r["fee"] == "nomalum"]
            intake_unknown = [r["slug"] for r in rows if r["intake"] == "tekshirilmoqda"]
            if fee_unknown:
                issues.append(make_issue(grant["slug"], "unknown_admission_fee", "unknown", "Route-specific fee unknown; not zero: " + ", ".join(fee_unknown), ["yonalishlar"], {"routes": fee_unknown}))
            if intake_unknown:
                issues.append(make_issue(grant["slug"], "unknown_intake_status", "pending", "Route-specific intake not confirmed: " + ", ".join(intake_unknown), ["yonalishlar"], {"routes": intake_unknown}))
            unknown_lang = [r["slug"] for r in grant.get("yonalishlar", []) if get_fact(r,"oqish_tili",as_of)["state"] != "verified"]
            if unknown_lang:
                issues.append(make_issue(grant["slug"], "unknown_teaching_language", "unknown", "Route-specific language not confirmed: " + ", ".join(unknown_lang), ["yonalishlar"], {"routes": unknown_lang}))
        for fn in ((missing_evidence_issue, funding_schema_issue, funding_review_issue) if rows else
                   (fee_issue, intake_issue, language_issue, missing_evidence_issue, funding_schema_issue, funding_review_issue)):
            issue = fn(grant, as_of)
            if issue:
                issues.append(issue)
        ra = retired_audit(grant)
        if ra:
            retired.append(ra)
            ri = retired_issue(grant, ra)
            if ri:
                issues.append(ri)
        sa = single_cycle_audit(grant)
        if sa:
            single_cycle.append(sa)
            si = single_cycle_issue(grant, sa)
            if si:
                issues.append(si)

    ui_summary["active_in_catalog"] = active_count
    ui_summary["hidden_from_catalog"] = len(grants) - active_count

    cat_index = {c: i for i, c in enumerate(CATEGORY_ORDER)}
    issues.sort(key=lambda x: (cat_index[x["category"]], x["slug"]))
    retired.sort(key=lambda x: x["slug"])
    single_cycle.sort(key=lambda x: x["slug"])

    by_cat = {c: [] for c in CATEGORY_ORDER}
    for issue in issues:
        by_cat[issue["category"]].append(issue)
    category_totals = {c: len(by_cat[c]) for c in CATEGORY_ORDER}
    state_counts = {}
    for c in CATEGORY_ORDER:
        sc = {}
        for issue in by_cat[c]:
            sc[issue["state"]] = sc.get(issue["state"], 0) + 1
        state_counts[c] = dict(sorted(sc.items()))
    return {
        "schema_version": 1,
        "as_of": as_of.isoformat(),
        "dataset": "",
        "ui_classifier_summary": ui_summary,
        "totals": {
            "grants": len(grants),
            "active_in_catalog": active_count,
            "hidden_from_catalog": len(grants) - active_count,
            "category_totals": category_totals,
            "category_state_counts": state_counts,
            "issue_rows": len(issues),
            "slugs_with_issues": len({i["slug"] for i in issues}),
            "issue_rows_note": "Strict QA review rows; unknown fee detail/regex candidates can differ from active-only UI classifier summary.",
        },
        "issues": issues,
        "diagnostics": {
            "retired_detected": retired,
            "single_cycle_cancellation_detected": single_cycle,
        },
    }


def write_outputs(report, json_out, csv_out):
    json_out = Path(json_out)
    csv_out = Path(csv_out)
    json_out.parent.mkdir(parents=True, exist_ok=True)
    csv_out.parent.mkdir(parents=True, exist_ok=True)
    with json_out.open("w", encoding="utf-8", newline="\n") as f:
        json.dump(report, f, ensure_ascii=False, indent=2, sort_keys=True)
        f.write("\n")
    with csv_out.open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow(["as_of", "slug", "category", "state", "reason", "fields"])
        for issue in report["issues"]:
            w.writerow([report["as_of"], issue["slug"], issue["category"], issue["state"],
                        issue["reason"], ";".join(issue["fields"])])


def format_stdout(report):
    lines = []
    t = report["totals"]
    ui = report["ui_classifier_summary"]
    lines.append("as_of: %s" % report["as_of"])
    lines.append("dataset: %s" % report["dataset"])
    lines.append("=== active-only UI classifier summary (not strict backlog) ===")
    lines.append("grants: %d (active_in_catalog=%d, hidden_from_catalog=%d)" % (
        ui["total_grants"], ui["active_in_catalog"], ui["hidden_from_catalog"]))
    lines.append("active fee (arizaTolovTuri): " + ", ".join(
        "%s=%d" % (k, ui["active_fee_classification"][k]) for k in TOLOV_TURLARI_ORDER))
    lines.append("active intake (qabulHolati incl. keyingi[]): " + ", ".join(
        "%s=%d" % (k, ui["active_intake_status"][k]) for k in QABUL_HOLATLARI_ORDER))
    lines.append("active full funding (toliqQoplaydimi): true=%d, false=%d" % (
        ui["active_full_funding"]["true"], ui["active_full_funding"]["false"]))
    lines.append("Multi-country route parents (non-exclusive route filter counts): %d" % len(ui.get("route_parents", {})))
    for slug, rows in ui.get("route_parents", {}).items():
        lines.append("  %s: %s" % (slug, ", ".join("%s=%s/%s" % (r["slug"], r["fee"], r["intake"]) for r in rows)))
    lines.append("=== strict QA backlog (unknown fee detail/unknown facts/evidence/review rows) ===")
    lines.append("totals by category (affected grants):")
    for c in CATEGORY_ORDER:
        states = ", ".join("%s=%d" % (k, v) for k, v in t["category_state_counts"][c].items())
        suffix = " [%s]" % states if states else ""
        lines.append("  %s: %d%s" % (c, t["category_totals"][c], suffix))
    lines.append("issue_rows: %d; slugs_with_issues: %d" % (t["issue_rows"], t["slugs_with_issues"]))
    retired = report["diagnostics"]["retired_detected"]
    if retired:
        lines.append("permanent retired detected: %s" % ", ".join(
            "%s(active=%s)" % (r["slug"], str(r["active_in_catalog"]).lower()) for r in retired))
    single = report["diagnostics"]["single_cycle_cancellation_detected"]
    if single:
        lines.append("single-cycle cancellation review-only: %s" % ", ".join(
            "%s(active=%s)" % (r["slug"], str(r["active_in_catalog"]).lower()) for r in single))
    lines.append("issues:")
    current = None
    for issue in report["issues"]:
        if issue["category"] != current:
            current = issue["category"]
            lines.append("[%s]" % current)
        lines.append("%s\t%s\t%s" % (issue["slug"], issue["state"], issue["reason"]))
    return "\n".join(lines)

def load_grants(data_dir):
    data_dir = Path(data_dir)
    if not data_dir.is_dir():
        raise SystemExit("data dir not found: %s" % data_dir)
    grants = []
    seen = set()
    for path in sorted(data_dir.glob("*.json")):
        with path.open(encoding="utf-8") as f:
            data = json.load(f)
        slug = data.get("slug")
        if not isinstance(slug, str) or not slug:
            raise SystemExit("grant missing slug: %s" % path)
        if slug in seen:
            raise SystemExit("duplicate slug: %s" % slug)
        seen.add(slug)
        grants.append(data)
    return grants


def display_dataset_path(data_dir, repo_root):
    try:
        return str(Path(data_dir).resolve().relative_to(Path(repo_root).resolve()))
    except ValueError:
        return str(data_dir)


def main(argv=None):
    repo_root = Path(__file__).resolve().parents[2]
    parser = argparse.ArgumentParser(description="Audit Top Admission grant catalog JSON")
    parser.add_argument("--as-of", required=True, help="as-of date YYYY-MM-DD (configurable)")
    parser.add_argument("--data-dir", default=str(repo_root / "src/data/topAdmission/grantlar"))
    parser.add_argument("--out-dir", required=True,
                        help="local output directory for backlog.json and backlog.csv "
                             "(for example ignored tekshiruv/top-admission/grant-qa)")
    args = parser.parse_args(argv)
    as_of = parse_date(args.as_of)
    if as_of is None:
        parser.error("--as-of must be a real YYYY-MM-DD date")
    out_dir = Path(args.out_dir)
    grants = load_grants(args.data_dir)
    report = analyze_grants(grants, as_of)
    report["dataset"] = display_dataset_path(args.data_dir, repo_root)
    write_outputs(report, out_dir / "backlog.json", out_dir / "backlog.csv")
    print(format_stdout(report))
    return 0


if __name__ == "__main__":
    sys.exit(main())
