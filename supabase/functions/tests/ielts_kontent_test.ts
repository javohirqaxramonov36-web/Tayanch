import assert from "node:assert/strict";
import {
  ieltsKontent,
  type KontentBogliqlik,
} from "../ielts-kontent/handler.ts";

const sayt = "https://tayanchedu.uz";
const audio = "uz/ielts/mashq/listening/audio/Mock 03.mp3";

function sorov(
  fayl = audio,
  sarlavhalar: Record<string, string> = {},
  method = "GET",
) {
  const url = new URL("https://sinov.supabase.co/functions/v1/ielts-kontent");
  url.searchParams.set("fayl", fayl);
  return new Request(url, {
    method,
    headers: { Origin: sayt, ...sarlavhalar },
  });
}

function bogliqlik(holat: Awaited<ReturnType<KontentBogliqlik["huquq"]>>) {
  const sorovlar: [string, string, string | null][] = [];
  const d: KontentBogliqlik = {
    originlar: [sayt],
    huquq: () => Promise.resolve(holat),
    obyekt: (yol, method, range) => {
      sorovlar.push([yol, method, range]);
      return Promise.resolve(
        new Response(method === "HEAD" ? null : "sound", {
          status: range ? 206 : 200,
          headers: range
            ? { "Content-Range": "bytes 0-4/15", "Accept-Ranges": "bytes" }
            : {},
        }),
      );
    },
  };
  return { d, sorovlar };
}

const sessiya = { Authorization: "Bearer sinov" };

Deno.test("Hisobsiz, yaroqsiz, faol obunasiz va xato holatda fayl olinmaydi", async () => {
  for (
    const [holat, status] of [["anon", 401], ["free", 403], [
      "xato",
      503,
    ]] as const
  ) {
    const { d, sorovlar } = bogliqlik(holat);
    assert.equal((await ieltsKontent(sorov(audio, sessiya), d)).status, status);
    assert.equal(sorovlar.length, 0);
  }
  const { d, sorovlar } = bogliqlik("pro");
  assert.equal((await ieltsKontent(sorov(), d)).status, 401);
  assert.equal(sorovlar.length, 0);
});

Deno.test("Faol Pro audioni bayt oralig‘i bilan oladi, javob keshlanmaydi", async () => {
  const { d, sorovlar } = bogliqlik("pro");
  const r = await ieltsKontent(
    sorov(audio, { ...sessiya, Range: "bytes=0-4" }),
    d,
  );
  assert.equal(r.status, 206);
  assert.equal(r.headers.get("Content-Type"), "audio/mpeg");
  assert.equal(r.headers.get("Cache-Control"), "private, no-store");
  assert.equal(r.headers.get("Content-Range"), "bytes 0-4/15");
  assert.deepEqual(sorovlar, [[audio, "GET", "bytes=0-4"]]);
  assert.equal(await r.text(), "sound");
});

Deno.test("Faol Pro HTML, test JSON va ajratilgan build assetini oladi", async () => {
  const { d } = bogliqlik("pro");
  for (
    const [fayl, tur] of [
      ["uz/ielts/reading/index.html", "text/html; charset=utf-8"],
      ["ielts-mock/katalog.json", "application/json; charset=utf-8"],
      ["_ielts-pro/Test.2a.js", "text/javascript; charset=utf-8"],
      ["_ielts-pro/font.ttf", "font/ttf"],
      ["_ielts-pro/asset.wasm", "application/wasm"],
    ]
  ) {
    const r = await ieltsKontent(sorov(fayl, sessiya), d);
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("Content-Type"), tur);
  }
});

Deno.test("Boshqa yo‘l, yaroqsiz fayl va noma’lum origin rad etiladi", async () => {
  const { d, sorovlar } = bogliqlik("pro");
  for (
    const fayl of [
      "uz/sat/index.html",
      "uz/ielts/../reading.json",
      "ielts-mock/data.sql",
    ]
  ) {
    assert.equal((await ieltsKontent(sorov(fayl, sessiya), d)).status, 404);
  }
  assert.equal(
    (await ieltsKontent(
      sorov(audio, { ...sessiya, Origin: "https://boshqa.example" }),
      d,
    )).status,
    403,
  );
  assert.equal(
    (await ieltsKontent(
      sorov(audio, { ...sessiya, Range: "bytes=0-1,2-3" }),
      d,
    )).status,
    416,
  );
  assert.equal(sorovlar.length, 0);
});

Deno.test("Preflight, HEAD va rad etilgan HTTP usuli", async () => {
  const { d, sorovlar } = bogliqlik("pro");
  const preflight = await ieltsKontent(sorov(audio, {}, "OPTIONS"), d);
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), sayt);
  const head = await ieltsKontent(sorov(audio, sessiya, "HEAD"), d);
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  assert.equal(
    (await ieltsKontent(sorov(audio, sessiya, "POST"), d)).status,
    405,
  );
  assert.deepEqual(sorovlar, [[audio, "HEAD", null]]);
});
