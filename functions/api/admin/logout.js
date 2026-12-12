import { json, sha256Hex, parseCookies, clearSessionCookie } from "../_auth.js";

export async function onRequestPost(context) {
  const { request, env } = context;
  if (env.DB) {
    const cookies = parseCookies(request.headers.get("cookie") || "");
    const token = cookies.v5_admin;
    if (token) {
      const tokenHash = await sha256Hex(token);
      await env.DB.prepare(`DELETE FROM admin_sessions WHERE token_hash = ?`).bind(tokenHash).run();
    }
  }
  return json({ ok: true }, 200, { "set-cookie": clearSessionCookie() });
}
