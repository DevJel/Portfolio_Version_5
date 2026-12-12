import { json, requireAdmin } from "../_auth.js";

const DEFAULTS = {
  id: "main",
  full_name: "Jelvan Ricolcol",
  headline: "AI Engineer · Full Stack Developer · HR Tech Builder",
  tagline: "I ship systems teams actually run — multi-agent CEO platforms, email workspaces, HRIS, LMS, and Cloudflare-native products.",
  location: "Philippines · Remote",
  email: "rjelvan.bdm@operavaglobal.com",
  phone: "",
  website: "https://jelvan-portfolio-v5.pages.dev",
  github_url: "https://github.com/DevJel",
  linkedin_url: "",
  about_md: "",
  skills_json: "[]",
  experience_json: "[]",
  education_json: "[]",
  resume_url: "",
  availability: "Available for select projects",
};

function asJsonArray(v, fallback = "[]") {
  if (Array.isArray(v)) return JSON.stringify(v);
  if (typeof v === "string") {
    try {
      const p = JSON.parse(v);
      if (Array.isArray(p)) return JSON.stringify(p);
    } catch {
      /* treat as comma list for skills only handled client-side */
    }
    return v.trim() ? v : fallback;
  }
  return fallback;
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const isAdmin = await requireAdmin(env, request);
  // Public may read published profile; admin always
  if (!env.DB) {
    return json({ ok: true, profile: DEFAULTS, source: "defaults" });
  }
  let row = await env.DB.prepare(`SELECT * FROM portfolio_profile WHERE id = 'main'`).first();
  if (!row) {
    if (isAdmin) {
      return json({ ok: true, profile: DEFAULTS, source: "defaults" });
    }
    return json({ ok: true, profile: DEFAULTS, source: "defaults" });
  }
  return json({ ok: true, profile: row, source: "db" });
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

  const now = new Date().toISOString();
  const existing = await env.DB.prepare(`SELECT * FROM portfolio_profile WHERE id = 'main'`).first();
  const base = existing || DEFAULTS;

  const profile = {
    full_name: String(body.full_name ?? base.full_name).trim() || DEFAULTS.full_name,
    headline: String(body.headline ?? base.headline).trim(),
    tagline: String(body.tagline ?? base.tagline).trim(),
    location: String(body.location ?? base.location).trim(),
    email: String(body.email ?? base.email).trim(),
    phone: String(body.phone ?? base.phone).trim(),
    website: String(body.website ?? base.website).trim(),
    github_url: String(body.github_url ?? base.github_url).trim(),
    linkedin_url: String(body.linkedin_url ?? base.linkedin_url).trim(),
    about_md: String(body.about_md ?? base.about_md),
    skills_json: body.skills_json !== undefined ? asJsonArray(body.skills_json) : base.skills_json || "[]",
    experience_json:
      body.experience_json !== undefined ? asJsonArray(body.experience_json) : base.experience_json || "[]",
    education_json:
      body.education_json !== undefined ? asJsonArray(body.education_json) : base.education_json || "[]",
    resume_url: String(body.resume_url ?? base.resume_url).trim(),
    availability: String(body.availability ?? base.availability).trim(),
  };

  if (existing) {
    await env.DB.prepare(
      `UPDATE portfolio_profile SET
        full_name=?, headline=?, tagline=?, location=?, email=?, phone=?,
        website=?, github_url=?, linkedin_url=?, about_md=?,
        skills_json=?, experience_json=?, education_json=?,
        resume_url=?, availability=?, updated_at=?
       WHERE id='main'`
    )
      .bind(
        profile.full_name,
        profile.headline,
        profile.tagline,
        profile.location,
        profile.email,
        profile.phone,
        profile.website,
        profile.github_url,
        profile.linkedin_url,
        profile.about_md,
        profile.skills_json,
        profile.experience_json,
        profile.education_json,
        profile.resume_url,
        profile.availability,
        now
      )
      .run();
  } else {
    await env.DB.prepare(
      `INSERT INTO portfolio_profile (
        id, full_name, headline, tagline, location, email, phone, website,
        github_url, linkedin_url, about_md, skills_json, experience_json,
        education_json, resume_url, availability, updated_at
      ) VALUES ('main',?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
    )
      .bind(
        profile.full_name,
        profile.headline,
        profile.tagline,
        profile.location,
        profile.email,
        profile.phone,
        profile.website,
        profile.github_url,
        profile.linkedin_url,
        profile.about_md,
        profile.skills_json,
        profile.experience_json,
        profile.education_json,
        profile.resume_url,
        profile.availability,
        now
      )
      .run();
  }

  return json({ ok: true, profile: { id: "main", ...profile, updated_at: now } });
}
