# IELTS mock import for local review

The importer reads `imtihon-data.js` as JSON from collections 01 and 02. It checks that question numbers and answer keys are present, converts only media referenced by the player, and leaves the source files intact. `--redact` removes a supplied name from test text. It can be repeated for spelling variants. The media conversion drops source metadata. Review the actual images and audio separately for names embedded in the media.

```sh
python3 scripts/ielts-import/import.py --source-root /path/to/Tayanch
npm run build
npm run preview -- --host 127.0.0.1 --port 4356
```

Open `/uz/ielts/mashq/mock/`. The generated `public/ielts-mock/` directory is ignored by Git and must stay in a local worktree. An ordinary checkout with no export has no mock routes or catalogue link. Do not deploy a build generated from the local export; use it to review question keys and media.

The source notes flag five sections for answer key review. These display a provisional result. Partial sets and sets with nonstandard question totals do not display an estimated band. The source also marks third-party material for local use, and the Listening maps in collection 01, mocks 14 and 15, still carry a source watermark.
