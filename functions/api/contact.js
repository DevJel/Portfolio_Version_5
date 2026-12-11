/**
 * Portfolio V5 — Contact form endpoint
 * Cloudflare Pages Function: POST /api/contact
 *
 * Stores messages in D1 (Turso/libSQL-compatible schema).
 * Optional MAILER service binding for email delivery.
 */

const MAX_NAME = 120;
const MAX_EMAIL = 200;
const MAX_TOPIC = 80;
const MAX_MESSAGE = 4000;
const RATE_LIMIT = 8; // per IP per hour

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extra,
    },
  });
}

function corsHeaders(origin, allowed) {
  const ok = !origin || allowed.some((a) => origin === a || a === "*");
  return {
    "access-control-allow-origin": ok ? origin || "*" : allowed[0] || "*",
    "access-control-allow-methods": "POST, OPTIONS",
    "access-control-allow-headers": "content-type",
    "access-control-max-age": "86400",
  };
}

function bad(msg, status = 400) {
  return json({ ok: false, error: msg }, status);
}

function uid() {
  return crypto.randomUUID();
}

export async function onRequestOptions(context) {
  const origin = context.request.headers.get("origin") || "";
  const site = context.env.SITE_ORIGIN || "https://portfolio.jelvan.pro";
  const allowed = [site, "http://localhost:8080", "http://localhost:8788", "http://127.0.0.1:8080"];
  return new Response(null, { status: 204, headers: corsHeaders(origin, allowed) });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get("origin") || "";
  const site = env.SITE_ORIGIN || "https://portfolio.jelvan.pro";
  const allowed = [site, "http://localhost:8080", "http://localhost:8788", "http://127.0.0.1:8080"];
  const cors = corsHeaders(origin, allowed);

  let body;
  try {
    body = await request.json();
  } catch {
    return bad("Invalid JSON", 400);
  }

  // Honeypot — bots fill hidden fields
  if (body.website || body.company_url || body._gotcha) {
    return json({ ok: true, id: "ok" }, 200, cors); // silent success
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const topic = String(body.topic || "A project").trim();
  const message = String(body.message || "").trim();

  if (!name || name.length > MAX_NAME) return bad("Name is required (max 120 chars)");
  if (!email || email.length > MAX_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return bad("Valid email is required");
  if (topic.length > MAX_TOPIC) return bad("Topic too long");
  if (!message || message.length > MAX_MESSAGE) return bad("Message is required (max 4000 chars)");

  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const ua = (request.headers.get("user-agent") || "").slice(0, 400);

  // Rate limit via D1 if available
  if (env.DB) {
    try {
      const key = `ip:${ip}`;
      const row = await env.DB.prepare("SELECT count, window_start FROM contact_rate WHERE key = ?")
        .bind(key)
        .first();
      const now = new Date();
      let count = 1;
      if (row) {
        const start = new Date(row.window_start);
        const hourMs = 60 * 60 * 1000;
        if (now - start < hourMs) {
          count = row.count + 1;
          if (count > RATE_LIMIT) {
            return json({ ok: false, error: "Too many requests. Try again later." }, 429, cors);
          }
          await env.DB.prepare("UPDATE contact_rate SET count = ? WHERE key = ?")
            .bind(count, key)
            .run();
        } else {
          await env.DB.prepare("UPDATE contact_rate SET count = 1, window_start = ? WHERE key = ?")
            .bind(now.toISOString(), key)
            .run();
        }
      } else {
        await env.DB.prepare("INSERT INTO contact_rate (key, count, window_start) VALUES (?, 1, ?)")
          .bind(key, now.toISOString())
          .run();
      }
    } catch (e) {
      // non-fatal
      console.warn("rate limit check failed", e);
    }
  }

  const id = uid();
  const createdAt = new Date().toISOString();

  if (env.DB) {
    try {
      await env.DB.prepare(
        `INSERT INTO contact_messages (id, name, email, topic, message, ip, user_agent, created_at, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new')`
      )
        .bind(id, name, email, topic, message, ip, ua, createdAt)
        .run();
    } catch (e) {
      console.error("DB insert failed", e);
      return json({ ok: false, error: "Could not save message." }, 500, cors);
    }
  }

  // Optional email via MAILER Worker binding
  if (env.MAILER && typeof env.MAILER.fetch === "function") {
    try {
      await env.MAILER.fetch("https://mailer/internal/send", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          to: env.CONTACT_TO || "hello@work.jelvan.pro",
          replyTo: email,
          subject: `[Portfolio V5] ${topic} — ${name}`,
          text: `From: ${name} <${email}>\nTopic: ${topic}\nIP: ${ip}\n\n${message}`,
        }),
      });
    } catch (e) {
      console.warn("mailer failed", e);
      // message already stored
    }
  }

  return json({ ok: true, id }, 200, cors);
}
