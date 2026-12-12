import { json } from "../_auth.js";

export async function onRequestGet(context) {
  const { env } = context;
  if (!env.DB) {
    return json({
      ok: true,
      projects: [],
      research: [],
      profile: null,
      note: "DB not bound — static homepage content only",
    });
  }

  const projects = await env.DB.prepare(
    `SELECT id, slug, title, tag, category, summary, stack, repo_url, live_url, featured, body_md, published_at
     FROM projects WHERE status = 'published'
     ORDER BY featured DESC, sort_order ASC, published_at DESC`
  ).all();

  const research = await env.DB.prepare(
    `SELECT id, slug, title, summary, tags, body_md, published_at
     FROM research WHERE status = 'published'
     ORDER BY published_at DESC`
  ).all();

  const profile = await env.DB.prepare(`SELECT * FROM portfolio_profile WHERE id = 'main'`).first();

  return json({
    ok: true,
    projects: projects.results || [],
    research: research.results || [],
    profile: profile || null,
  });
}
