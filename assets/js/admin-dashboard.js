(() => {
  const $ = (id) => document.getElementById(id);

  async function api(path, opts = {}) {
    const res = await fetch(path, {
      credentials: "same-origin",
      headers: { "content-type": "application/json", Accept: "application/json", ...(opts.headers || {}) },
      ...opts,
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      location.href = "/admin/";
      throw new Error("Unauthorized");
    }
    if (!res.ok) throw new Error(data.error || data.message || "Request failed");
    return data;
  }

  function parseStack(s) {
    return String(s || "")
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);
  }

  function stackText(raw) {
    try {
      const a = typeof raw === "string" ? JSON.parse(raw) : raw;
      return Array.isArray(a) ? a.join(", ") : String(raw || "");
    } catch {
      return String(raw || "");
    }
  }

  // Auth gate
  (async () => {
    try {
      await api("/api/admin/me");
      await loadAll();
    } catch {
      location.href = "/admin/";
    }
  })();

  $("logout-btn")?.addEventListener("click", async () => {
    try {
      await api("/api/admin/logout", { method: "POST", body: "{}" });
    } catch {}
    location.href = "/admin/";
  });

  // Tabs
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      $(`panel-${tab.dataset.tab}`)?.classList.add("active");
    });
  });

  async function loadAll() {
    await Promise.all([loadProjects(), loadResearch(), loadProfile()]);
  }

  // —— Projects ——
  async function loadProjects() {
    const data = await api("/api/admin/projects");
    const list = $("project-list");
    if (!list) return;
    const rows = data.projects || [];
    if (!rows.length) {
      list.innerHTML = `<p style="color:var(--muted)">No projects yet. Create one above.</p>`;
      return;
    }
    list.innerHTML = rows
      .map(
        (p) => `
      <article class="item" data-id="${p.id}">
        <div><strong>${escapeHtml(p.title)}</strong>
          <span class="badge ${p.status === "published" ? "pub" : "draft"}">${p.status}</span>
          ${p.featured ? '<span class="badge pub">featured</span>' : ""}
        </div>
        <div class="meta">${escapeHtml(p.tag || p.category || "")} · ${escapeHtml(p.slug)}</div>
        <p style="margin:0;color:var(--muted);font-size:.9rem">${escapeHtml(p.summary || "")}</p>
        <div class="actions">
          <button type="button" class="btn btn-ghost" data-edit-project="${p.id}">Edit</button>
          <button type="button" class="btn btn-ghost" data-del-project="${p.id}">Delete</button>
        </div>
      </article>`
      )
      .join("");

    list.querySelectorAll("[data-edit-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = rows.find((x) => x.id === btn.getAttribute("data-edit-project"));
        if (!p) return;
        $("p-id").value = p.id;
        $("p-title").value = p.title || "";
        $("p-slug").value = p.slug || "";
        $("p-tag").value = p.tag || "";
        $("p-category").value = p.category || "";
        $("p-summary").value = p.summary || "";
        $("p-stack").value = stackText(p.stack);
        $("p-repo").value = p.repo_url || "";
        $("p-live").value = p.live_url || "";
        $("p-body").value = p.body_md || "";
        $("p-status").value = p.status || "draft";
        $("p-featured").checked = !!p.featured;
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    list.querySelectorAll("[data-del-project]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this project?")) return;
        await api(`/api/admin/projects?id=${encodeURIComponent(btn.getAttribute("data-del-project"))}`, {
          method: "DELETE",
        });
        await loadProjects();
      });
    });
  }

  $("project-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = $("p-status-msg");
    msg.textContent = "Saving…";
    msg.className = "form-status";
    const payload = {
      id: $("p-id").value || undefined,
      title: $("p-title").value.trim(),
      slug: $("p-slug").value.trim(),
      tag: $("p-tag").value.trim(),
      category: $("p-category").value.trim(),
      summary: $("p-summary").value.trim(),
      stack: parseStack($("p-stack").value),
      repo_url: $("p-repo").value.trim(),
      live_url: $("p-live").value.trim(),
      body_md: $("p-body").value,
      status: $("p-status").value,
      featured: $("p-featured").checked,
    };
    try {
      if (payload.id) await api("/api/admin/projects", { method: "PUT", body: JSON.stringify(payload) });
      else await api("/api/admin/projects", { method: "POST", body: JSON.stringify(payload) });
      msg.textContent = "Saved.";
      msg.classList.add("ok");
      resetProjectForm();
      await loadProjects();
    } catch (err) {
      msg.textContent = err.message;
      msg.classList.add("err");
    }
  });

  function resetProjectForm() {
    $("project-form").reset();
    $("p-id").value = "";
  }
  $("p-reset")?.addEventListener("click", resetProjectForm);

  // —— Research ——
  async function loadResearch() {
    const data = await api("/api/admin/research");
    const list = $("research-list");
    if (!list) return;
    const rows = data.research || [];
    if (!rows.length) {
      list.innerHTML = `<p style="color:var(--muted)">No research posts yet.</p>`;
      return;
    }
    list.innerHTML = rows
      .map(
        (r) => `
      <article class="item">
        <div><strong>${escapeHtml(r.title)}</strong>
          <span class="badge ${r.status === "published" ? "pub" : "draft"}">${r.status}</span>
        </div>
        <div class="meta">${escapeHtml(r.slug)}</div>
        <p style="margin:0;color:var(--muted);font-size:.9rem">${escapeHtml(r.summary || "")}</p>
        <div class="actions">
          <button type="button" class="btn btn-ghost" data-edit-research="${r.id}">Edit</button>
          <button type="button" class="btn btn-ghost" data-del-research="${r.id}">Delete</button>
        </div>
      </article>`
      )
      .join("");

    list.querySelectorAll("[data-edit-research]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = rows.find((x) => x.id === btn.getAttribute("data-edit-research"));
        if (!r) return;
        $("r-id").value = r.id;
        $("r-title").value = r.title || "";
        $("r-slug").value = r.slug || "";
        $("r-summary").value = r.summary || "";
        $("r-tags").value = stackText(r.tags);
        $("r-body").value = r.body_md || "";
        $("r-status").value = r.status || "draft";
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    list.querySelectorAll("[data-del-research]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("Delete this research item?")) return;
        await api(`/api/admin/research?id=${encodeURIComponent(btn.getAttribute("data-del-research"))}`, {
          method: "DELETE",
        });
        await loadResearch();
      });
    });
  }

  $("research-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = $("r-status-msg");
    msg.textContent = "Saving…";
    msg.className = "form-status";
    const payload = {
      id: $("r-id").value || undefined,
      title: $("r-title").value.trim(),
      slug: $("r-slug").value.trim(),
      summary: $("r-summary").value.trim(),
      tags: parseStack($("r-tags").value),
      body_md: $("r-body").value,
      status: $("r-status").value,
    };
    try {
      if (payload.id) await api("/api/admin/research", { method: "PUT", body: JSON.stringify(payload) });
      else await api("/api/admin/research", { method: "POST", body: JSON.stringify(payload) });
      msg.textContent = "Saved.";
      msg.classList.add("ok");
      $("research-form").reset();
      $("r-id").value = "";
      await loadResearch();
    } catch (err) {
      msg.textContent = err.message;
      msg.classList.add("err");
    }
  });
  $("r-reset")?.addEventListener("click", () => {
    $("research-form").reset();
    $("r-id").value = "";
  });

  // —— Profile ——
  async function loadProfile() {
    const data = await api("/api/admin/profile");
    const p = data.profile || {};
    $("pr-name").value = p.full_name || "";
    $("pr-email").value = p.email || "";
    $("pr-headline").value = p.headline || "";
    $("pr-tagline").value = p.tagline || "";
    $("pr-location").value = p.location || "";
    $("pr-availability").value = p.availability || "";
    $("pr-phone").value = p.phone || "";
    $("pr-resume").value = p.resume_url || "";
    $("pr-website").value = p.website || "";
    $("pr-github").value = p.github_url || "";
    $("pr-linkedin").value = p.linkedin_url || "";
    $("pr-about").value = p.about_md || "";
    $("pr-skills").value = prettyJson(p.skills_json);
    $("pr-experience").value = prettyJson(p.experience_json);
    $("pr-education").value = prettyJson(p.education_json);
  }

  function prettyJson(raw) {
    try {
      const v = typeof raw === "string" ? JSON.parse(raw || "[]") : raw;
      return JSON.stringify(v ?? [], null, 2);
    } catch {
      return raw || "[]";
    }
  }

  function ensureJson(text, label) {
    const t = String(text || "").trim() || "[]";
    try {
      const v = JSON.parse(t);
      if (!Array.isArray(v)) throw new Error(`${label} must be a JSON array`);
      return v;
    } catch (e) {
      throw new Error(e.message || `Invalid JSON in ${label}`);
    }
  }

  $("profile-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = $("pr-status-msg");
    msg.textContent = "Saving…";
    msg.className = "form-status";
    try {
      const payload = {
        full_name: $("pr-name").value.trim(),
        email: $("pr-email").value.trim(),
        headline: $("pr-headline").value.trim(),
        tagline: $("pr-tagline").value.trim(),
        location: $("pr-location").value.trim(),
        availability: $("pr-availability").value.trim(),
        phone: $("pr-phone").value.trim(),
        resume_url: $("pr-resume").value.trim(),
        website: $("pr-website").value.trim(),
        github_url: $("pr-github").value.trim(),
        linkedin_url: $("pr-linkedin").value.trim(),
        about_md: $("pr-about").value,
        skills_json: ensureJson($("pr-skills").value, "Skills"),
        experience_json: ensureJson($("pr-experience").value, "Experience"),
        education_json: ensureJson($("pr-education").value, "Education"),
      };
      await api("/api/admin/profile", { method: "PUT", body: JSON.stringify(payload) });
      msg.textContent = "Profile & resume info saved.";
      msg.classList.add("ok");
    } catch (err) {
      msg.textContent = err.message;
      msg.classList.add("err");
    }
  });

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&")
      .replace(/</g, "<")
      .replace(/>/g, ">")
      .replace(/"/g, """);
  }
})();
