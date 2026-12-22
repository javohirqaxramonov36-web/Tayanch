# Admission Tracker — first PR

## Review scope
The English tracker is reachable via Top Admission and its sidebar. It uses the existing design tokens and account state adapter. The six starter opportunities and visible Tayanch scholarship entries are catalog options, not automatic personal applications. No personal records from the owner's separate macOS app are included.

### Source and deadline review
Starter entries are proposals for owner/admin review as part of this PR. Sources checked 2026-12-22:
- Stipendium Hungaricum: [2027/28 call](https://stipendiumhungaricum.hu/news/apply-for-the-2027-2028-stipendium-hungaricum-scholarship-programme/) — January 15, 2027, 14:00 CET; Sending Partner deadlines can differ.
- KFUPM: [SAT track](https://admissions.kfupm.edu.sa/en/important-dates/track-detail/sat-track) — registration February 1–11, 2027, minimum SAT 1350, current or prior two high school graduation years. Admission is not a funding guarantee.
- Brunei: [MFA scholarship listing](https://www.mfa.gov.bn/Pages/Scholarship.aspx) links to the 2027/28 portal; closing date not confirmed from the public listing.
- Türkiye: [criteria](https://turkiyeburslari.gov.tr/scholarshipsprograms) — general undergraduate criteria only; confirm current cycle, degree-specific rules, health-sciences exception, and age cutoff.
- CSC China: [Campus China](https://www.campuschina.org/) — institution and route vary; date unconfirmed.
- Qatar University: [scholarships](https://www.qu.edu.qa/en-us/students/admission/scholarships) — international undergraduate scholarship, high-school average criterion and listed benefits; date unconfirmed.

Catalog entries with no valid current, approved structured date have no countdown. Starter dates are calendar-day countdowns, not an exact cutoff timer. Personal overrides are labeled and preserved when catalog dates change. Do not treat funding labels, profile comparisons, or generic checklist items as admission or award assurances. Document items are planning prompts, not certified exhaustive requirements.

## Storage
Browser key: `tayanch:admission-tracker:v1` (up to 50 application records and one optional profile, 30 tasks per application; size guard). The existing consent/import path and per-record merge/tombstones use `user_state` with existing owner-only RLS. Shared devices retain their browser copy after sign-out, as with other Tayanch progress. No new sharing endpoint, document upload, or email delivery introduced. The browser data and optional account sync are separate from the independent macOS app.

## Checks
- `npm test` includes pure tracker logic (date math, priority, rule-based checks, storage sanitization, CSV escaping).
- `npm run sinxron:tekshir` includes tracker consent, persistence and tombstone tests against the mock server.
- `npm run check`; `npm run build`.
- Browser smoke test in local preview: add, toggle checklist, select stage, calendar, comparison, reload, and remove test record.
- Existing GitHub a11y workflow must pass; automated full-width/dark/light contrast and authenticated live account testing remain review gates. Do not merge before review and successful CI.

## Subsequent PRs
Admin catalog review queue, source monitoring with approval, configurable 30/14/7/3/1-day reminders, email delivery and weekly digest, optional explicitly shared views, more verified criteria and institution-specific checklists. No AI, auto-submissions, or private document storage.
