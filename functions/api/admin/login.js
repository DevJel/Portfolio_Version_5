import { json, sha256Hex, sessionCookie } from "../_auth.js";

const SESSION_DAYS = 7;

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.DB) return json({ ok: false, error: "Database not configured" }, 503);
  if (!env.ADMIN_PASSWORD) return json({ ok: false, error: "ADMIN_PASSWORD secret not set" }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  const password = String(body.password || "");
  const email = String(body.email || "").trim().toLowerCase();
  const expectedEmail = (env.ADMIN_EMAIL || "").trim().toLowerCase();

  if (expectedEmail && email !== expectedEmail) {
    return json({ ok: false, error: "Invalid credentials" }, 401);
  }
  if (password !== env.ADMIN_PASSWORD) {
    return json({ ok: false, error: "Invalid credentials" }, 401);
  }

  const token = crypto.randomUUID() + crypto.randomUUID().replace(/-/g, "");
  const tokenHash = await sha256Hex(token);
  const id = crypto.randomUUID();
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5).toISOString();
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "";
  const ua = (request.headers.get("user-agent") || "").slice(0, 400);

  await env.DB.prepare(
    `INSERT INTO admin_sessions (id, token_hash, expires_at, ip, user_agent) VALUES (?, ?, ?, ?, ?)`
  )
    .bind(id, tokenHash, expires, ip, ua)
    .run();

  return json(
    { ok: true, expires_at: expires },
    200,
    { "set-cookie": sessionCookie(token, SESSION_DAYS * 86400) }
  );
}
