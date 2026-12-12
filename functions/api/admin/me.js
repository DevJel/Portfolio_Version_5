import { json, requireAdmin, clearSessionCookie } from "../_auth.js";

export async function onRequestGet(context) {
  const { request, env } = context;
  const session = await requireAdmin(env, request);
  if (!session) {
    return json({ ok: false, authenticated: false }, 401, {
      "set-cookie": clearSessionCookie(),
    });
  }
  return json({
    ok: true,
    authenticated: true,
    expires_at: session.expires_at,
    admin_email: env.ADMIN_EMAIL || null,
  });
}
