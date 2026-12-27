import { bearerToken, corsSarlavhalari, jsonJavob } from "../_shared/http.ts";

const turlar = new Map([
  ["html", "text/html; charset=utf-8"],
  ["json", "application/json; charset=utf-8"],
  ["js", "text/javascript; charset=utf-8"],
  ["css", "text/css; charset=utf-8"],
  ["mp3", "audio/mpeg"],
  ["m4a", "audio/mp4"],
  ["ogg", "audio/ogg"],
  ["wav", "audio/wav"],
  ["webm", "video/webm"],
  ["png", "image/png"],
  ["jpg", "image/jpeg"],
  ["jpeg", "image/jpeg"],
  ["webp", "image/webp"],
  ["avif", "image/avif"],
  ["svg", "image/svg+xml"],
  ["woff", "font/woff"],
  ["woff2", "font/woff2"],
  ["ttf", "font/ttf"],
  ["wasm", "application/wasm"],
]);

const andozalar = ["uz/ielts/", "ielts-mock/", "_ielts-pro/"];

export interface KontentBogliqlik {
  originlar: readonly string[];
  huquq: (jwt: string) => Promise<"pro" | "free" | "anon" | "xato">;
  obyekt: (
    yol: string,
    method: string,
    range: string | null,
  ) => Promise<Response>;
}

function fayl(manzil: URL): { yol: string; tur: string } | null {
  const yol = manzil.searchParams.get("fayl") ?? "";
  if (yol.length > 512 || !andozalar.some((asos) => yol.startsWith(asos))) {
    return null;
  }
  if (
    !yol.split("/").every((qism) =>
      /^[\p{L}\p{N}_-][\p{L}\p{N}_. ()-]*$/u.test(qism)
    )
  ) return null;
  const tur = turlar.get(yol.split(".").at(-1)?.toLowerCase() ?? "");
  return tur ? { yol, tur } : null;
}

export async function ieltsKontent(
  req: Request,
  d: KontentBogliqlik,
): Promise<Response> {
  const cors = corsSarlavhalari(req.headers.get("Origin"), d.originlar);
  if (!cors) return jsonJavob(403, { error: "forbidden_origin" });
  if (cors.Vary) {
    cors["Access-Control-Allow-Methods"] = "GET, HEAD, OPTIONS";
    cors["Access-Control-Allow-Headers"] = "authorization, apikey, range";
    cors["Access-Control-Expose-Headers"] =
      "accept-ranges, content-length, content-range";
  }
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: cors });
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    return jsonJavob(405, { error: "method_not_allowed" }, {
      ...cors,
      Allow: "GET, HEAD, OPTIONS",
    });
  }

  const jwt = bearerToken(req.headers.get("Authorization"));
  if (!jwt) return jsonJavob(401, { error: "not_signed_in" }, cors);
  const soralgan = fayl(new URL(req.url));
  if (!soralgan) return jsonJavob(404, { error: "not_found" }, cors);
  const range = req.headers.get("Range");
  if (range && !/^bytes=(?:\d+-\d*|-\d+)$/.test(range)) {
    return jsonJavob(416, { error: "invalid_range" }, cors);
  }

  try {
    const huquq = await d.huquq(jwt);
    if (huquq === "anon") {
      return jsonJavob(401, { error: "not_signed_in" }, cors);
    }
    if (huquq === "free") {
      return jsonJavob(403, { error: "pro_required" }, cors);
    }
    if (huquq === "xato") {
      return jsonJavob(503, { error: "content_unavailable" }, cors);
    }

    const r = await d.obyekt(soralgan.yol, req.method, range);
    if (r.status === 404) return jsonJavob(404, { error: "not_found" }, cors);
    const headers = new Headers({
      ...cors,
      "Cache-Control": "private, no-store",
      "Content-Type": soralgan.tur,
      "X-Content-Type-Options": "nosniff",
    });
    for (const nom of ["accept-ranges", "content-range"]) {
      const sarlavha = r.headers.get(nom);
      if (sarlavha) headers.set(nom, sarlavha);
    }
    if (r.status === 416) return new Response(null, { status: 416, headers });
    if (!r.ok) return jsonJavob(503, { error: "content_unavailable" }, cors);
    const uzunlik = r.headers.get("content-length");
    if (uzunlik && !r.headers.has("content-encoding")) {
      headers.set("content-length", uzunlik);
    }
    return new Response(req.method === "HEAD" ? null : r.body, {
      status: r.status,
      headers,
    });
  } catch {
    return jsonJavob(503, { error: "content_unavailable" }, cors);
  }
}
