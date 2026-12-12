import { json, requireAdmin, slugify } from "../_auth.js";

function parseTags(v) {
  if (Array.isArray(v)) return JSON.stringify(v.map(String));
  if (typeof v === "string") {
    return JSON.stringify(v.split(",").map((s) => s.trim()).filter(Boolean));
  }
  return "[]";
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!(await requireAdmin(env, request))) return json({ ok: false, error: "Unauthorized" }, 401);
  if (!env.DB) return json({ ok: false, error: "No DB" }, 503);
  const { results } = await env.DB.prepare(
    `SELECT * FROM research ORDER BY updated_at DESC`
  ).all();
  return json({ ok: true, research: results || [] });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!(await requireAdmin(env, request))) return json({ ok: false, error: "Unauthorized" }, 401);
  if (!env.DB) return json({ ok: false, error: "No DB" }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  const title = String(body.title || "").trim();
  if (!title) return json({ ok: false, error: "Title required" }, 400);

  const id = crypto.randomUUID();
  let slug = slugify(body.slug || title);
  const status = body.status === "published" ? "published" : "draft";
  const now = new Date().toISOString();
  const published_at = status === "published" ? now : null;

  const existing = await env.DB.prepare(`SELECT id FROM research WHERE slug = ?`).bind(slug).first();
  if (existing) slug = `${slug}-${id.slice(0, 6)}`;

  await env.DB.prepare(
    `INSERT INTO research (id, slug, title, summary, tags, body_md, status, created_at, updated_at, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      slug,
      title,
      String(body.summary || "").trim(),
      parseTags(body.tags),
      String(body.body_md || ""),
      status,
      now,
      now,
      published_at
    )
    .run();

  return json({ ok: true, id, slug });
}

export async function onRequestPut(context) {
  const { request, env } = context;
  if (!(await requireAdmin(env, request))) return json({ ok: false, error: "Unauthorized" }, 401);
  if (!env.DB) return json({ ok: false, error: "No DB" }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  const id = String(body.id || "");
  if (!id) return json({ ok: false, error: "id required" }, 400);
  const row = await env.DB.prepare(`SELECT * FROM research WHERE id = ?`).bind(id).first();
  if (!row) return json({ ok: false, error: "Not found" }, 404);

  const title = String(body.title ?? row.title).trim();
  let slug = slugify(body.slug || row.slug || title);
  const status = body.status === "published" ? "published" : body.status === "draft" ? "draft" : row.status;
  const now = new Date().toISOString();
  let published_at = row.published_at;
  if (status === "published" && !published_at) published_at = now;
  if (status === "draft") published_at = null;

  const clash = await env.DB.prepare(`SELECT id FROM research WHERE slug = ? AND id != ?`)
    .bind(slug, id)
    .first();
  if (clash) slug = `${slug}-${id.slice(0, 6)}`;

  await env.DB.prepare(
    `UPDATE research SET slug=?, title=?, summary=?, tags=?, body_md=?, status=?, updated_at=?, published_at=?
     WHERE id=?`
  )
    .bind(
      slug,
      title,
      String(body.summary ?? row.summary).trim(),
      body.tags !== undefined ? parseTags(body.tags) : row.tags,
      body.body_md !== undefined ? String(body.body_md) : row.body_md,
      status,
      now,
      published_at,
      id
    )
    .run();

  return json({ ok: true, id, slug });
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  if (!(await requireAdmin(env, request))) return json({ ok: false, error: "Unauthorized" }, 401);
  if (!env.DB) return json({ ok: false, error: "No DB" }, 503);
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return json({ ok: false, error: "id required" }, 400);
  await env.DB.prepare(`DELETE FROM research WHERE id = ?`).bind(id).run();
  return json({ ok: true });
}
