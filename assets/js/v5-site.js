(() => {
  const toggle = document.getElementById("menu-toggle");
  const panel = document.getElementById("mobile-nav");
  if (toggle && panel) {
    const setOpen = (open) => {
      panel.hidden = !open;
      panel.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => setOpen(panel.hidden));
    panel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  const video = document.querySelector("video");
  const videoError = document.getElementById("video-error");
  if (video && videoError) {
    video.addEventListener("error", () => {
      videoError.hidden = false;
    });
  }

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    status.className = "form-status";

    const data = new FormData(form);
    if (data.get("website")) {
      status.textContent = "Thanks — message received.";
      status.classList.add("ok");
      form.reset();
      return;
    }

    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      topic: String(data.get("topic") || "A project"),
      message: String(data.get("message") || "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      status.textContent = "Please fill in name, email, and message.";
      status.classList.add("err");
      return;
    }

    submitBtn.disabled = true;
    status.textContent = "Sending…";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || body.message || "Could not send. Try email instead.");
      }
      status.textContent = body.message || "Message sent. I’ll reply soon.";
      status.classList.add("ok");
      form.reset();
    } catch (err) {
      status.textContent =
        (err && err.message) ||
        "Could not reach the contact API. Email rjelvan.bdm@operavaglobal.com directly.";
      status.classList.add("err");
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
