// POST /api/subscribe — simpan email pembaca Kilas ke KV (tanpa pihak ketiga).
// Binding: env.SUBS (KV namespace "kilas_subs").
const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};
const out = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: JSON_HEADERS });

const EMAIL_RE = /^[^@\s]{1,64}@[^@\s.]+\.[a-z]{2,}$/i;

export async function onRequestPost({ request, env }) {
  if (!env.SUBS) return out({ ok: false, error: "kv_not_bound" }, 500);

  let email = "";
  try {
    const ct = (request.headers.get("content-type") || "").toLowerCase();
    if (ct.includes("application/json")) {
      email = (await request.json()).email || "";
    } else {
      email = (await request.formData()).get("email") || "";
    }
  } catch {
    return out({ ok: false, error: "bad_request" }, 400);
  }

  email = String(email).trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return out({ ok: false, error: "invalid_email" }, 400);
  }

  // throttle kasar: satu IP satu kali per menit
  const ip = request.headers.get("cf-connecting-ip") || "0";
  const rlKey = `rl:${ip}`;
  if (await env.SUBS.get(rlKey)) return out({ ok: false, error: "slow_down" }, 429);
  await env.SUBS.put(rlKey, "1", { expirationTtl: 60 });

  const key = `sub:${email}`;
  if (await env.SUBS.get(key)) return out({ ok: true, already: true });

  const rec = {
    email,
    ts: new Date().toISOString(),
    country: request.headers.get("cf-ipcountry") || "",
    ua: (request.headers.get("user-agent") || "").slice(0, 180),
    ref: (request.headers.get("referer") || "").slice(0, 200),
  };
  await env.SUBS.put(key, JSON.stringify(rec));
  const count = Number((await env.SUBS.get("count")) || 0) + 1;
  await env.SUBS.put("count", String(count));

  return out({ ok: true, count });
}

export async function onRequestGet() {
  return out({ ok: false, error: "method_not_allowed" }, 405);
}
