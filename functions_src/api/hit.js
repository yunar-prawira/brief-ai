// POST /api/hit — penghitung tampilan halaman sederhana (sementara, sampai
// Cloudflare Web Analytics aktif). Satu tulis KV per tampilan; batas gratis
// KV 1.000 tulis/hari, jadi ini cuma untuk angka awal, bukan analitik penuh.
// Binding: env.SUBS (KV namespace "kilas_subs").
const CORS = {
  "access-control-allow-origin": "*",
  "cache-control": "no-store",
};

export async function onRequestPost({ request, env }) {
  if (!env.SUBS) return new Response(null, { status: 204, headers: CORS });

  let path = "/";
  try {
    const body = await request.json();
    path = String(body.path || "/");
  } catch {
    path = "/";
  }
  path = path.slice(0, 120).replace(/[^A-Za-z0-9/_.-]/g, "") || "/";

  const day = new Date().toISOString().slice(0, 10);
  const key = `hit:${day}:${path}`;
  try {
    const n = Number((await env.SUBS.get(key)) || 0) + 1;
    await env.SUBS.put(key, String(n), { expirationTtl: 60 * 60 * 24 * 120 });
  } catch {
    // kuota KV habis -> diamkan, jangan ganggu pembaca
  }
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestGet() {
  return new Response(null, { status: 405, headers: CORS });
}
