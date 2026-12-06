# IELTS mock import for local review

The importer reads structured tests from collections 01 and 02. Collections 03–06 also need `prepare.py`, which calls the existing Tayanch extraction helpers in `01.ielts tests/_imtihon/qurish/`. Preparation reads HTML as data, uses the supplied answer keys and joins split audio when importing. It records missing sections and question groups in `report.json`. The original files stay in place.

```sh
python3 scripts/ielts-import/prepare.py --source-root /path/to/Tayanch --out /tmp/ielts-prepared --extra-passages
python3 scripts/ielts-import/import.py --source-root /path/to/Tayanch --prepared /tmp/ielts-prepared
npm run build
npm run preview -- --host 127.0.0.1 --port 4356
```

`prepare.py --only 06` refreshes Collection 6 in an existing prepared folder. Restored questions can change the answer positions, so updated mocks start a new attempt. `--extra-passages` includes the separate Reading passages from collection 02. The extra HTML in collection 03 is already covered by collection 06, mock 07.

`prepare.py` also accepts `--ocr` for local scan results of the form `{ "file": "/absolute/path", "result": [{ "text": "…", "confidence": 90 }] }`, and `--keys` for manual transcriptions named by set slug. `--redact` removes a supplied name from test text and can be repeated. Media conversion drops source metadata. Diagrams that are needed for a question must be checked against the source. Two known watermarked maps in collection 01 are excluded with their question groups in the preview. Scoring for automatically converted PDF and OCR sections is provisional.

Open `/uz/ielts/mashq/mock/`. The generated `public/ielts-mock/` directory is ignored by Git and belongs in a local worktree. An ordinary checkout with no export has no mock routes or catalogue link. A local preview export does not establish public distribution rights.

For a public release, stage the approved sections into a clean checkout. The
selection is a JSON object such as `{"01-mock-01":["listening"]}`. Only include
sections cleared for online publication. Use `--include-provisional` to retain the existing answer-key warning for
provisional sections. An empty array includes a catalogue entry with no
playable sections when the source records why it is unavailable. The script
copies only media referenced by the selection. It writes an `ielts-mock`
directory for the checkout's `public/` folder. It performs no upload or deploy.

```sh
python3 scripts/ielts-import/release.py --source /path/to/preview/public/ielts-mock \
  --selection /path/to/approved.json --output /path/to/clean-checkout/public/ielts-mock
```

### Pages

The standard Pages build and the Mac A1 rebuild both load the archives pinned
in `pages-package.json`. Supplements can add new tests or update existing tests
listed under their `replaces` key. For changed question numbering or answer
keys, give only the updated section a new `attemptId` in both the catalogue and
test JSON. To verify local copies in a clean checkout,
pass the supplement archives in pin order:

```sh
python3 scripts/ielts-import/pages-package.py --archive /path/to/base/ielts-mock.zip \
  --supplement-archive /path/to/first/ielts-mock.zip \
  --supplement-archive /path/to/second/ielts-mock.zip
```

The loader downloads any remaining archives. Downloads are retried and resume
where a dropped connection stopped. `--cache DIR` (or `TAYANCH_IELTS_KESH`)
keeps verified archives between runs and reuses them while their SHA-256 matches
the pin; the Mac sync uses `~/Tayanch/00-ai/sinxron/kesh/ielts`. Archives of
tags that are no longer pinned are removed from the cache. The original source
folders stay outside the repository.

`python3 scripts/ielts-import/pages-package-sinov.py` checks resume, cache
reuse, a corrupt cache and pruning against a local test server (no internet).
