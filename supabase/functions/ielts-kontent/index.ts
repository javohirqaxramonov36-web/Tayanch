// Gateway JWT o'rniga obuna RPC'si foydalanadi, OPTIONS autentifikatsiyasiz ishlaydi.
import { sozlamaniOl } from "../_shared/sozlama.ts";
import { ieltsKontent } from "./handler.ts";

const s = sozlamaniOl((nom) => Deno.env.get(nom));
const ochiqKalit = Deno.env.get("SUPABASE_ANON_KEY");
const bucket = "ielts-xususiy-kontent";

Deno.serve((req) =>
  ieltsKontent(req, {
    originlar: s.originlar,
    huquq: async (jwt) => {
      if (!s.supabaseUrl || !ochiqKalit || !s.serviceKey) return "xato";
      const r = await fetch(`${s.supabaseUrl}/rest/v1/rpc/ielts_pro_status`, {
        method: "POST",
        headers: {
          apikey: ochiqKalit,
          Authorization: `Bearer ${jwt}`,
          "Content-Type": "application/json",
        },
        body: "{}",
      });
      if (r.status === 401) return "anon";
      if (!r.ok) return "xato";
      const holat = await r.json();
      if (holat?.pro === true) return "pro";
      return holat?.pro === false ? "free" : "xato";
    },
    obyekt: (yol, method, range) => {
      const headers = new Headers({
        apikey: s.serviceKey!,
        Authorization: `Bearer ${s.serviceKey}`,
      });
      if (range) headers.set("Range", range);
      const fayl = yol.split("/").map(encodeURIComponent).join("/");
      return fetch(
        `${s.supabaseUrl}/storage/v1/object/authenticated/${bucket}/${fayl}`,
        {
          method,
          headers,
          redirect: "error",
        },
      );
    },
  })
);
