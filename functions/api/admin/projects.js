import { json, requireAdmin, slugify } from "../_auth.js";

function parseStack(v) {
  if (Array.isArray(v)) return JSON.stringify(v.map(String));
  if (typeof v === "string") {
    const parts = v.split(",").map((s) => s.trim()).filter(Boolean);
    return JSON.stringify(parts);
  }
  return "[]";
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!(await requireAdmin(env, request))) return json({ ok: false, error: "Unauthorized" }, 401);
  if (!env.DB) return json({ ok: false, error: "No DB" }, 503);
  const { results } = await env.DB.prepare(
    `SELECT * FROM projects ORDER BY featured DESC, sort_order ASC, updated_at DESC`
  ).all();
  return json({ ok: true, projects: results || [] });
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

  // unique slug
  const existing = await env.DB.prepare(`SELECT id FROM projects WHERE slug = ?`).bind(slug).first();
  if (existing) slug = `${slug}-${id.slice(0, 6)}`;

  await env.DB.prepare(
    `INSERT INTO projects (
      id, slug, title, tag, category, summary, stack, repo_url, live_url,
      featured, status, body_md, sort_order, created_at, updated_at, published_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      slug,
      title,
      String(body.tag || "").trim(),
      String(body.category || "Project").trim(),
      String(body.summary || "").trim(),
      parseStack(body.stack),
      String(body.repo_url || "").trim(),
      String(body.live_url || "").trim(),
      body.featured ? 1 : 0,
      status,
      String(body.body_md || ""),
      Number(body.sort_order) || 0,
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
  const row = await env.DB.prepare(`SELECT * FROM projects WHERE id = ?`).bind(id).first();
  if (!row) return json({ ok: false, error: "Not found" }, 404);

  const title = String(body.title ?? row.title).trim();
  let slug = slugify(body.slug || row.slug || title);
  const status = body.status === "published" ? "published" : body.status === "draft" ? "draft" : row.status;
  const now = new Date().toISOString();
  let published_at = row.published_at;
  if (status === "published" && !published_at) published_at = now;
  if (status === "draft") published_at = null;

  const clash = await env.DB.prepare(`SELECT id FROM projects WHERE slug = ? AND id != ?`)
    .bind(slug, id)
    .first();
  if (clash) slug = `${slug}-${id.slice(0, 6)}`;

  await env.DB.prepare(
    `UPDATE projects SET
      slug = ?, title = ?, tag = ?, category = ?, summary = ?, stack = ?,
      repo_url = ?, live_url = ?, featured = ?, status = ?, body_md = ?,
      sort_order = ?, updated_at = ?, published_at = ?
     WHERE id = ?`
  )
    .bind(
      slug,
      title,
      String(body.tag ?? row.tag).trim(),
      String(body.category ?? row.category).trim(),
      String(body.summary ?? row.summary).trim(),
      body.stack !== undefined ? parseStack(body.stack) : row.stack,
      String(body.repo_url ?? row.repo_url).trim(),
      String(body.live_url ?? row.live_url).trim(),
      body.featured !== undefined ? (body.featured ? 1 : 0) : row.featured,
      status,
      body.body_md !== undefined ? String(body.body_md) : row.body_md,
      body.sort_order !== undefined ? Number(body.sort_order) || 0 : row.sort_order,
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
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) return json({ ok: false, error: "id required" }, 400);
  await env.DB.prepare(`DELETE FROM projects WHERE id = ?`).bind(id).run();
  return json({ ok: true });
}
