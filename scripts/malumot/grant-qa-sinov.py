"""Grant catalog QA sinovi: synthetic fixtures only; does not edit public data.

Run: python3 scripts/malumot/grant-qa-sinov.py
"""
import contextlib
import csv
import importlib.util
import io
import json
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path

sys.dont_write_bytecode = True
SCRIPT = Path(__file__).with_name("grant-qa.py")
spec = importlib.util.spec_from_file_location("grant_qa", SCRIPT)
qa = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = qa
spec.loader.exec_module(qa)

AS_OF = date(2026, 12, 24)


def fact(value="confirmed", holat="tasdiqlangan", source="https://example.edu/fees",
         checked="2026-12-24", turi="muddatli", quote="official wording"):
    d = {"turi": turi, "holat": holat}
    if value is not qa.MISSING:
        d["qiymat"] = value
    if source is not qa.MISSING:
        d["source_url"] = source
    if checked is not qa.MISSING:
        d["tekshirilgan_sana"] = checked
    if quote is not qa.MISSING:
        d["manba_iborasi"] = quote
    return d


def clean_grant(slug="clean-grant", **overrides):
    g = {
        "slug": slug,
        "nom": "Synthetic Grant",
        "nimani_qoplaydi": fact("Kontrakt va yashash xarajatlari qoplanadi."),
        "deadline": fact("2027-01-31"),
        "ariza_toifasi": fact("pullik"),
        "ariza_tolovi": fact("100 USD ariza to'lovi"),
        "ariza_xarajatlari": {
            "universitet": fact("100 USD"),
            "grant": fact("Alohida grant to'lovi yo'q"),
            "oldindan": fact("Yo'q"),
        },
        "qabul_holati": {
            "sikl": fact("2027 sikl"),
            "holat": fact("ochiq"),
            "boshlanishi": fact("2026-12-01"),
            "yakuni": fact("2027-01-31"),
        },
        "oqish_tili": fact("Ingliz tili"),
    }
    g.update(overrides)
    return g


def issues_for(grant, category, as_of=AS_OF):
    rep = qa.analyze_grants([grant], as_of)
    return [i for i in rep["issues"] if i["category"] == category]


class CatalogQaTests(unittest.TestCase):
    def test_clean_grant_has_no_issues(self):
        rep = qa.analyze_grants([clean_grant()], AS_OF)
        self.assertEqual(rep["issues"], [])
        self.assertEqual(rep["totals"]["issue_rows"], 0)
        self.assertEqual(rep["totals"]["active_in_catalog"], 1)

    def test_unknown_fee_distinguishes_absent_null_pending_unknown_verified(self):
        # absent: no fee fields at all
        g = clean_grant("fee-absent")
        for k in ("ariza_toifasi", "ariza_tolovi", "ariza_xarajatlari"):
            g.pop(k, None)
        issue = issues_for(g, "unknown_admission_fee")[0]
        self.assertEqual(issue["state"], "absent")
        self.assertIn("not assumed 0", issue["reason"])
        self.assertNotIn("bepul", issue["reason"])

        # explicit qiymat null
        g = clean_grant("fee-null")
        g["ariza_toifasi"] = fact(None)
        g.pop("ariza_tolovi", None)
        g.pop("ariza_xarajatlari", None)
        issue = issues_for(g, "unknown_admission_fee")[0]
        self.assertEqual(issue["state"], "null")
        self.assertIn("explicit null", issue["reason"])

        # draft with official website source/date is pending, not verified
        g = clean_grant("fee-pending")
        g["ariza_toifasi"] = fact("pullik", holat="qoralama")
        g.pop("ariza_tolovi", None)
        g.pop("ariza_xarajatlari", None)
        issue = issues_for(g, "unknown_admission_fee")[0]
        self.assertEqual(issue["state"], "pending")
        self.assertFalse(qa.eval_fact(g["ariza_toifasi"], AS_OF)["verified"])

        # topilmadi with official URL/date is unknown, not verified
        g = clean_grant("fee-unknown")
        g["ariza_toifasi"] = fact(qa.MISSING, holat="topilmadi")
        g["ariza_tolovi"] = fact(qa.MISSING, holat="topilmadi")
        issue = issues_for(g, "unknown_admission_fee")[0]
        self.assertEqual(issue["state"], "unknown")
        self.assertFalse(qa.eval_fact(g["ariza_toifasi"], AS_OF)["verified"])
        self.assertIn("not assumed 0", issue["reason"])

        # explicit verified "bepul" is known free, not unknown and not an issue
        g = clean_grant("fee-free-known")
        g["ariza_toifasi"] = fact("bepul")
        g.pop("ariza_tolovi", None)
        self.assertEqual(issues_for(g, "unknown_admission_fee"), [])

    def test_unapproved_or_bad_source_date_never_marked_verified(self):
        # qoralama + official https source_url + valid date -> still not verified
        f = fact("7.0", holat="qoralama")
        ev = qa.eval_fact(f, AS_OF)
        self.assertFalse(ev["verified"])
        self.assertEqual(ev["state"], "pending")

        # topilmadi + official https source_url + valid date -> unknown, not verified
        f = fact(qa.MISSING, holat="topilmadi")
        ev = qa.eval_fact(f, AS_OF)
        self.assertFalse(ev["verified"])
        self.assertEqual(ev["state"], "unknown")

        # approved but missing official source_url -> unverified + evidence issue
        g = clean_grant("missing-source", oqish_tili=fact("Ingliz tili", source=qa.MISSING))
        issue = issues_for(g, "unknown_teaching_language")[0]
        self.assertEqual(issue["state"], "unverified")
        ev_issue = issues_for(g, "missing_verified_source_or_date")[0]
        self.assertEqual(ev_issue["state"], "unverified")
        self.assertIn("missing official source_url", ev_issue["reason"])

        # approved but missing date -> unverified
        g = clean_grant("missing-date", oqish_tili=fact("Ingliz tili", checked=qa.MISSING))
        ev_issue = issues_for(g, "missing_verified_source_or_date")[0]
        self.assertEqual(ev_issue["state"], "unverified")
        self.assertIn("missing tekshirilgan_sana", ev_issue["reason"])

        # future date relative to as-of -> unverified
        g = clean_grant("future-date", oqish_tili=fact("Ingliz tili", checked="2027-01-01"))
        ev_issue = issues_for(g, "missing_verified_source_or_date")[0]
        self.assertEqual(ev_issue["state"], "unverified")
        self.assertIn("future tekshirilgan_sana", ev_issue["reason"])

        # official URL without date in intake -> pending/unverified, not verified
        g = clean_grant("intake-missing-date")
        g["qabul_holati"].pop("holat")
        g["qabul_holati"]["holat"] = fact("ochiq", checked=qa.MISSING)
        issue = issues_for(g, "unknown_intake_status")[0]
        self.assertEqual(issue["state"], "unverified")
        self.assertFalse(qa.eval_fact(g["qabul_holati"]["holat"], AS_OF)["verified"])

        # qoralama fact with official URL/date -> missing_verified_source_or_date pending
        g = clean_grant("draft-official", oqish_tili=fact("Ingliz tili", holat="qoralama"))
        ev_issue = issues_for(g, "missing_verified_source_or_date")[0]
        self.assertEqual(ev_issue["state"], "pending")
        self.assertIn("not verified", ev_issue["reason"])

        # topilmadi with no source_url is unknown (not verified), date present
        g = clean_grant("unknown-nosource")
        g["oqish_tili"] = fact(qa.MISSING, holat="topilmadi", source=qa.MISSING)
        ev_issue = issues_for(g, "missing_verified_source_or_date")[0]
        self.assertEqual(ev_issue["state"], "unknown")
        self.assertIn("topilmadi", ev_issue["reason"])
        self.assertFalse(qa.eval_fact(g["oqish_tili"], AS_OF)["verified"])

        # topilmadi WITH official source/date is tracked as unknown field, not as missing source/date evidence
        g = clean_grant("unknown-with-source", oqish_tili=fact(qa.MISSING, holat="topilmadi"))
        self.assertEqual(issues_for(g, "missing_verified_source_or_date"), [])
        self.assertEqual(issues_for(g, "unknown_teaching_language")[0]["state"], "unknown")

    def test_stale_depends_on_configurable_as_of(self):
        g = clean_grant("stale", oqish_tili=fact("Ingliz tili", checked="2026-10-01"))
        issue = issues_for(g, "unknown_teaching_language", date(2026, 12, 24))[0]
        self.assertEqual(issue["state"], "stale")
        self.assertEqual(issues_for(g, "unknown_teaching_language", date(2026, 10, 10)), [])
        ev_issue = issues_for(g, "missing_verified_source_or_date", date(2026, 12, 24))[0]
        self.assertEqual(ev_issue["state"], "stale")
        self.assertIn("stale", ev_issue["reason"])

    def test_intake_states_absent_null_unknown_pending_and_resolved(self):
        g = clean_grant("intake-absent")
        g.pop("qabul_holati")
        self.assertEqual(issues_for(g, "unknown_intake_status")[0]["state"], "absent")

        g = clean_grant("intake-null", qabul_holati=None)
        self.assertEqual(issues_for(g, "unknown_intake_status")[0]["state"], "null")

        g = clean_grant("intake-unknown")
        g["qabul_holati"] = {
            "sikl": fact(qa.MISSING, holat="topilmadi"),
            "holat": fact(qa.MISSING, holat="topilmadi"),
        }
        issue = issues_for(g, "unknown_intake_status")[0]
        self.assertEqual(issue["state"], "unknown")
        self.assertIn("tekshirilmoqda", issue["reason"])

        g = clean_grant("intake-pending-draft")
        g["qabul_holati"]["holat"] = fact("ochiq", holat="qoralama")
        issue = issues_for(g, "unknown_intake_status")[0]
        self.assertEqual(issue["state"], "pending")
        self.assertFalse(qa.eval_fact(g["qabul_holati"]["holat"], AS_OF)["verified"])

        g = clean_grant("intake-checking")
        g["qabul_holati"]["holat"] = fact("tekshirilmoqda")
        self.assertEqual(issues_for(g, "unknown_intake_status")[0]["state"], "pending")

        # muallif holat is not accepted by arizaHolati.yangiFakt for status
        g = clean_grant("intake-author-status")
        g["qabul_holati"]["holat"] = fact("ochiq", holat="muallif")
        self.assertEqual(issues_for(g, "unknown_intake_status")[0]["state"], "unverified")

        # resolved statuses are not backlog issues
        for slug, holat, start, end, as_of in [
            ("closed", "yopiq", "2026-09-01", "2026-10-01", AS_OF),
            ("open", "ochiq", "2026-12-01", "2027-01-31", AS_OF),
            ("upcoming", "ochiq", "2027-01-05", "2027-01-31", AS_OF),
            ("ended-by-asof", "ochiq", "2026-12-01", "2027-01-31", date(2027, 2, 1)),
            ("not-announced", "elon_qilinmagan", "2026-09-01", "2026-10-01", AS_OF),
        ]:
            g = clean_grant("intake-" + slug)
            g["qabul_holati"] = {"sikl": fact("cycle"), "holat": fact(holat)}
            if start:
                g["qabul_holati"]["boshlanishi"] = fact(start)
            if end:
                g["qabul_holati"]["yakuni"] = fact(end)
            self.assertEqual(issues_for(g, "unknown_intake_status", as_of), [], slug)

    def test_intake_keyingi_multi_batch_mirrors_qabulHolati_exactly(self):
        def win(cycle, holat, start=None, end=None):
            w = {"sikl": fact(cycle), "holat": fact(holat)}
            if start is not None:
                w["boshlanishi"] = fact(start)
            if end is not None:
                w["yakuni"] = fact(end)
            return w

        # Prior batch closed + next batch open => whole grant is open.
        g = clean_grant("keyingi-open")
        g["qabul_holati"] = win("Batch 1", "yopiq", "2026-08-01", "2026-09-30")
        g["qabul_holati"]["keyingi"] = [win("Batch 2", "ochiq", "2026-12-15", "2027-01-15")]
        self.assertEqual(qa.qabul_holati_ui(g["qabul_holati"], AS_OF), "ochiq")
        self.assertEqual(issues_for(g, "unknown_intake_status"), [])
        rep = qa.analyze_grants([g], AS_OF)
        self.assertEqual(rep["ui_classifier_summary"]["active_intake_status"]["ochiq"], 1)

        # Prior batch closed + next batch upcoming/kutilmoqda => grant is upcoming.
        g = clean_grant("keyingi-upcoming")
        g["qabul_holati"] = win("Batch 1", "yopiq", "2026-08-01", "2026-09-30")
        g["qabul_holati"]["keyingi"] = [win("Batch 2", "kutilmoqda", "2027-01-05", "2027-02-01")]
        self.assertEqual(qa.qabul_holati_ui(g["qabul_holati"], AS_OF), "kutilmoqda")
        self.assertEqual(issues_for(g, "unknown_intake_status"), [])
        rep = qa.analyze_grants([g], AS_OF)
        self.assertEqual(rep["ui_classifier_summary"]["active_intake_status"]["kutilmoqda"], 1)

        # Primary closed + another window still checking => qabulHolati() is tekshirilmoqda
        # (special yopiq + others checking rule), so strict backlog reports pending.
        g = clean_grant("keyingi-checking")
        g["qabul_holati"] = win("Batch 1", "yopiq", "2026-08-01", "2026-09-30")
        g["qabul_holati"]["keyingi"] = [win("Batch 2", "tekshirilmoqda")]
        self.assertEqual(qa.qabul_holati_ui(g["qabul_holati"], AS_OF), "tekshirilmoqda")
        issue = issues_for(g, "unknown_intake_status")[0]
        self.assertEqual(issue["state"], "pending")
        self.assertIn("multi-batch", issue["reason"])
        self.assertEqual(issue["details"]["effective_status"], "tekshirilmoqda")
        self.assertEqual(issue["details"]["primary_status"], "yopiq")
        self.assertEqual(issue["details"]["keyingi_statuses"], ["tekshirilmoqda"])

    def test_ui_classifiers_and_active_only_summary(self):
        # arizaTolovTuri: only fresh approved ariza_toifasi counts; drafts/stale/muallif -> nomalum
        base = clean_grant("ui-fee")
        self.assertEqual(qa.ariza_tolov_turi_ui(base, AS_OF), "pullik")
        base["ariza_toifasi"] = fact("imtiyoz")
        self.assertEqual(qa.ariza_tolov_turi_ui(base, AS_OF), "imtiyoz")
        base["ariza_toifasi"] = fact("pullik", holat="qoralama")
        self.assertEqual(qa.ariza_tolov_turi_ui(base, AS_OF), "nomalum")
        base["ariza_toifasi"] = fact("pullik", holat="muallif")
        self.assertEqual(qa.ariza_tolov_turi_ui(base, AS_OF), "nomalum")
        base["ariza_toifasi"] = fact("pullik", checked="2026-09-01")  # stale
        self.assertEqual(qa.ariza_tolov_turi_ui(base, AS_OF), "nomalum")
        base.pop("ariza_toifasi")
        self.assertEqual(qa.ariza_tolov_turi_ui(base, AS_OF), "nomalum")

        # toliqQoplaydimi: visible approved/muallif + true; draft/absent -> false
        self.assertTrue(qa.toliq_qoplaydi_ui(clean_grant(toliq_qoplaydi=fact(True))))
        self.assertTrue(qa.toliq_qoplaydi_ui(clean_grant(toliq_qoplaydi=fact(True, holat="muallif"))))
        self.assertFalse(qa.toliq_qoplaydi_ui(clean_grant(toliq_qoplaydi=fact(True, holat="qoralama"))))
        self.assertFalse(qa.toliq_qoplaydi_ui(clean_grant()))

        # Active-only summary excludes hidden grants and labels itself separately from issues.
        active = clean_grant("active-ui", qabul_holati={
            "sikl": fact("2027 sikl"), "holat": fact("ochiq"),
            "boshlanishi": fact("2026-12-01"), "yakuni": fact("2027-01-31"),
        }, toliq_qoplaydi=fact(True))
        hidden = clean_grant("hidden-ui", nimani_qoplaydi=fact(qa.MISSING, holat="topilmadi"))
        hidden["ariza_toifasi"] = fact("bepul")
        rep = qa.analyze_grants([active, hidden], AS_OF)
        ui = rep["ui_classifier_summary"]
        self.assertEqual(ui["total_grants"], 2)
        self.assertEqual(ui["active_in_catalog"], 1)
        self.assertEqual(ui["hidden_from_catalog"], 1)
        self.assertEqual(ui["active_fee_classification"]["pullik"], 1)
        self.assertEqual(ui["active_fee_classification"]["bepul"], 0)
        self.assertEqual(ui["active_intake_status"]["ochiq"], 1)
        self.assertEqual(ui["active_full_funding"], {"true": 1, "false": 0})
        self.assertIn("not strict backlog", qa.format_stdout(rep).splitlines()[2])

    def test_teaching_language_states(self):
        g = clean_grant("lang-absent")
        g.pop("oqish_tili")
        self.assertEqual(issues_for(g, "unknown_teaching_language")[0]["state"], "absent")

        g = clean_grant("lang-null", oqish_tili=None)
        self.assertEqual(issues_for(g, "unknown_teaching_language")[0]["state"], "null")

        g = clean_grant("lang-unknown", oqish_tili=fact(qa.MISSING, holat="topilmadi"))
        self.assertEqual(issues_for(g, "unknown_teaching_language")[0]["state"], "unknown")

        g = clean_grant("lang-pending", oqish_tili=fact("Ingliz tili", holat="qoralama"))
        self.assertEqual(issues_for(g, "unknown_teaching_language")[0]["state"], "pending")

        self.assertEqual(issues_for(clean_grant(), "unknown_teaching_language"), [])

    def test_full_funding_review_candidates_and_schema_conflict(self):
        def full(text, **extra):
            g = clean_grant("full", nimani_qoplaydi=fact(text),
                            toliq_qoplaydi=fact(True, source="https://example.edu/full"))
            g.update(extra)
            return g

        self.assertEqual(issues_for(full("Kontrakt, yashash va sug'urta to'liq qoplanadi."),
                                    "full_funding_review_candidate"), [])
        # "avtomatik emas" is eligibility, not a coverage exclusion
        self.assertEqual(issues_for(full("Kontrakt va yashash; grant taklifi avtomatik emas."),
                                    "full_funding_review_candidate"), [])

        for marker_text, expected in [
            ("Kontrakt qisman qoplanadi.", "partial"),
            ("Aviachipta qoplanmaydi.", "not_covered"),
            ("Ovqat chegirmali.", "discounted"),
            ("Sug'urta kafolatlanmaydi.", "not_guaranteed"),
            ("Bu to'liq emas.", "not_full"),
            ("Shaxsiy xarajatlar va depozit alohida.", "separate_cost"),
            ("Aviachipta va sug'urta tasdiqlanmagan.", "unconfirmed_coverage"),
        ]:
            issue = issues_for(full(marker_text), "full_funding_review_candidate")[0]
            self.assertEqual(issue["state"], "review_candidate")
            self.assertIn("review candidate", issue["reason"])
            self.assertIn("not proven inconsistency", issue["reason"])
            self.assertIn(expected, issue["reason"])
            self.assertEqual(issues_for(full(marker_text), "full_funding_schema_conflict"), [])

        # Definite sxema.ts rule: toliq_ehtiyoj + toliq_qoplaydi.qiymat=true is forbidden.
        g = full("Kontrakt qoplanadi.", toliq_ehtiyoj=True)
        schema_issue = issues_for(g, "full_funding_schema_conflict")[0]
        self.assertEqual(schema_issue["state"], "schema_conflict")
        self.assertIn("toliq_ehtiyoj", schema_issue["reason"])
        self.assertIn("schema", schema_issue["reason"])

        # draft full-funding claim is not a UI/approved claim, but is pending evidence
        g = clean_grant("full-draft", toliq_qoplaydi=fact(True, holat="qoralama"))
        self.assertEqual(issues_for(g, "full_funding_review_candidate"), [])
        self.assertEqual(issues_for(g, "missing_verified_source_or_date")[0]["state"], "pending")

        # claimed full funding with unverified covered items is a review candidate, not proven inconsistency
        g = clean_grant("full-no-covered", toliq_qoplaydi=fact(True),
                        nimani_qoplaydi=fact(qa.MISSING, holat="topilmadi"))
        issue = issues_for(g, "full_funding_review_candidate")[0]
        self.assertEqual(issue["state"], "review_candidate")
        self.assertIn("nimani_qoplaydi", issue["reason"])
        self.assertIn("not proven inconsistency", issue["reason"])

    def test_retired_entry_wrongly_active_and_single_cycle_review_only(self):
        g = clean_grant("retired-active")
        g["nom"] = "Historic Grant (new admissions stopped)"
        g["deadline"] = fact("Fall 2027 dan boshlab grant taklif qilinmaydi. will no longer be offered")
        issue = issues_for(g, "retired_entry_active")[0]
        self.assertEqual(issue["state"], "retired_active")
        self.assertIn("admissions_stopped", issue["reason"])

        # retired evidence but hidden/inactive in catalog (nimani topilmadi)
        g = clean_grant("retired-hidden", nimani_qoplaydi=fact(qa.MISSING, holat="topilmadi"))
        g["nom"] = "Historic Grant (yangi qabul to'xtatilgan)"
        g["qabul_holati"] = {"sikl": fact("Fall 2027 - dastur tugatilgan"), "holat": fact("yopiq")}
        self.assertEqual(issues_for(g, "retired_entry_active"), [])
        rep = qa.analyze_grants([g], AS_OF)
        audit = rep["diagnostics"]["retired_detected"]
        self.assertEqual(len(audit), 1)
        self.assertFalse(audit[0]["active_in_catalog"])

        # contract/tuition waiver cancellation is not program retirement
        g = clean_grant("waiver-not-retired", nimani_qoplaydi=fact("Ikki yillik kontrakt bekor qilinadi."))
        self.assertEqual(issues_for(g, "retired_entry_active"), [])
        self.assertEqual(issues_for(g, "review_only_single_cycle_cancellation"), [])

        # historic call/guide is not permanent retirement
        g = clean_grant("historic-call-not-retired")
        g["deadline"] = fact("2026/27 tarixiy chaqiruv o'tgan, 2027/28 aniqlashtiriladi")
        self.assertEqual(issues_for(g, "retired_entry_active"), [])
        self.assertEqual(issues_for(g, "review_only_single_cycle_cancellation"), [])

        # Helmut-style single-cycle selection cancellation: review-only, NOT retired_active.
        g = clean_grant("selection-cancelled", nom="Helmut Veith Stipend")
        g["qabul_muddati"] = fact("2026 tanlovi bekor qilingan")
        g["nimani_qoplaydi"] = fact("Tarixiy stipendiya va kontrakt waiver, 2026 tanlov bekor")
        self.assertEqual(issues_for(g, "retired_entry_active"), [])
        review = issues_for(g, "review_only_single_cycle_cancellation")[0]
        self.assertEqual(review["state"], "review_only")
        self.assertIn("NOT permanent retirement", review["reason"])
        self.assertIn("does not qualify as retired_active", review["reason"])
        self.assertFalse(review["details"]["permanent_retirement"])
        rep = qa.analyze_grants([g], AS_OF)
        self.assertEqual(rep["diagnostics"]["retired_detected"], [])
        self.assertEqual(len(rep["diagnostics"]["single_cycle_cancellation_detected"]), 1)
        self.assertTrue(rep["diagnostics"]["single_cycle_cancellation_detected"][0]["active_in_catalog"])

    def test_cli_requires_explicit_out_dir(self):
        with tempfile.TemporaryDirectory() as td:
            td = Path(td)
            data_dir = td / "grants"
            data_dir.mkdir()
            (data_dir / "clean.json").write_text(
                json.dumps(clean_grant(), ensure_ascii=False), encoding="utf-8")
            with contextlib.redirect_stderr(io.StringIO()):
                with self.assertRaises(SystemExit) as cm:
                    qa.main(["--as-of", "2026-12-24", "--data-dir", str(data_dir)])
            self.assertEqual(cm.exception.code, 2)
            self.assertEqual(sorted(p.name for p in td.iterdir()), ["grants"])

    def test_cli_deterministic_outputs_and_csv(self):
        grants = [
            clean_grant("z-clean"),
            clean_grant("a-fee-absent"),
            clean_grant("b-retired"),
            clean_grant("c-full"),
        ]
        for k in ("ariza_toifasi", "ariza_tolovi", "ariza_xarajatlari"):
            grants[1].pop(k)
        grants[2]["nom"] = "Retired program (discontinued)"
        grants[2]["deadline"] = fact("will no longer be offered")
        grants[3]["toliq_qoplaydi"] = fact(True)
        grants[3]["nimani_qoplaydi"] = fact("Aviachipta qoplanmaydi; kontrakt qoplangan.")

        with tempfile.TemporaryDirectory() as td:
            td = Path(td)
            data_dir = td / "grants"
            data_dir.mkdir()
            for g in grants:
                (data_dir / (g["slug"] + ".json")).write_text(
                    json.dumps(g, ensure_ascii=False), encoding="utf-8")
            out_dir = td / "qa-output"
            jout = out_dir / "backlog.json"
            cout = out_dir / "backlog.csv"
            buf1 = io.StringIO()
            with contextlib.redirect_stdout(buf1):
                rc = qa.main(["--as-of", "2026-12-24", "--data-dir", str(data_dir),
                              "--out-dir", str(out_dir)])
            self.assertEqual(rc, 0)
            first_json = jout.read_bytes()
            first_csv = cout.read_bytes()
            first_stdout = buf1.getvalue()

            buf2 = io.StringIO()
            with contextlib.redirect_stdout(buf2):
                qa.main(["--as-of", "2026-12-24", "--data-dir", str(data_dir),
                         "--out-dir", str(out_dir)])
            self.assertEqual(first_json, jout.read_bytes())
            self.assertEqual(first_csv, cout.read_bytes())
            self.assertEqual(first_stdout, buf2.getvalue())

            report = json.loads(first_json)
            self.assertEqual(report["as_of"], "2026-12-24")
            self.assertEqual(report["totals"]["grants"], 4)
            self.assertEqual(report["totals"]["category_totals"]["unknown_admission_fee"], 1)
            self.assertEqual(report["totals"]["category_totals"]["full_funding_review_candidate"], 1)
            self.assertEqual(report["totals"]["category_totals"]["full_funding_schema_conflict"], 0)
            self.assertEqual(report["totals"]["category_totals"]["retired_entry_active"], 1)
            self.assertEqual(report["ui_classifier_summary"]["active_in_catalog"], 4)
            self.assertEqual(report["ui_classifier_summary"]["active_fee_classification"]["nomalum"], 1)
            self.assertEqual(report["ui_classifier_summary"]["active_full_funding"]["true"], 1)
            order = {c: n for n, c in enumerate(qa.CATEGORY_ORDER)}
            keys = [(order[i["category"]], i["slug"]) for i in report["issues"]]
            self.assertEqual(keys, sorted(keys))
            self.assertIn("a-fee-absent", first_stdout)
            self.assertIn("totals by category", first_stdout)

            rows = list(csv.DictReader(io.StringIO(first_csv.decode("utf-8"))))
            self.assertEqual(len(rows), report["totals"]["issue_rows"])
            self.assertEqual(list(rows[0].keys()),
                             ["as_of", "slug", "category", "state", "reason", "fields"])
            self.assertTrue(all(r["as_of"] == "2026-12-24" for r in rows))

            # configurable as-of: old fact becomes stale on a later as-of
            grants[0]["oqish_tili"] = fact("Ingliz tili", checked="2026-12-24")
            (data_dir / "z-clean.json").write_text(json.dumps(grants[0], ensure_ascii=False), encoding="utf-8")
            out_dir2 = td / "later-output"
            jout2 = out_dir2 / "backlog.json"
            with contextlib.redirect_stdout(io.StringIO()):
                qa.main(["--as-of", "2027-03-01", "--data-dir", str(data_dir),
                         "--out-dir", str(out_dir2)])
            later = json.loads(jout2.read_text(encoding="utf-8"))
            self.assertEqual(later["totals"]["category_totals"]["unknown_teaching_language"], 4)
            stale_issues = [i for i in later["issues"]
                            if i["category"] == "unknown_teaching_language" and i["slug"] == "z-clean"]
            self.assertEqual(stale_issues[0]["state"], "stale")


class MultiCountryRouteTest(unittest.TestCase):
    def test_route_fees_and_parent_overlap(self):
        comp = lambda v: {"toifa": fact(v), "izoh": fact("fee details")}
        a = {"slug":"paid","hostlar":[{"davlat":"tailand"}],"universitet_tolovi":comp("pullik"),"grant_tolovi":comp("nomalum")}
        b = {"slug":"unknown","hostlar":[{"davlat":"yaponiya"}],"universitet_tolovi":comp("bepul"),"grant_tolovi":comp("nomalum")}
        c = {"slug":"free","hostlar":[{"davlat":"niderlandiya"}],"universitet_tolovi":comp("bepul"),"grant_tolovi":comp("talab_qilinmaydi")}
        self.assertEqual(qa.route_fee_ui(a,AS_OF),"pullik")
        self.assertEqual(qa.route_fee_ui(b,AS_OF),"nomalum")
        self.assertEqual(qa.route_fee_ui(c,AS_OF),"bepul")
        g=clean_grant(yonalishlar=[a,b,c])
        r=qa.analyze_grants([g],AS_OF)["ui_classifier_summary"]
        self.assertEqual(r["active_in_catalog"],1)
        self.assertEqual(len(r["route_parents"]["clean-grant"]),3)
        self.assertEqual(r["route_filter_fee_counts"]["pullik"],1)
        self.assertEqual(r["route_filter_fee_counts"]["nomalum"],1)
        self.assertEqual(r["route_filter_fee_counts"]["bepul"],1)

if __name__ == "__main__":
    unittest.main()
