/* =========================================================
   Awareness in Awaso — shared script
   Header and footer are defined once here and injected into
   every page, so menu/footer edits only happen in one place.
   ========================================================= */

const SITE = {
  name: "Awareness in Awaso",
  tagline: "Cybersecurity Awareness Campaign",
  email: "ogoemeka619@gmail.com",
  pages: [
    { href: "index.html",   label: "Home" },
    { href: "learn.html",   label: "Stay Safe" },
    { href: "quiz.html",    label: "Take the Quiz" },
    { href: "team.html",    label: "Our Team" },
    { href: "gallery.html", label: "Gallery" },
    { href: "report.html",  label: "Report a Scam" },
  ],
};

const shieldSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`;

function buildHeader() {
  const current = location.pathname.split("/").pop() || "index.html";
  const links = SITE.pages
    .map(p => `<li><a href="${p.href}"${p.href === current ? ' class="active" aria-current="page"' : ""}>${p.label}</a></li>`)
    .join("");
  return `
  <div class="container nav">
    <a class="brand" href="index.html">
      <span class="brand-logo">${shieldSvg}</span>
      <span>${SITE.name}<small>${SITE.tagline}</small></span>
    </a>
    <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
    </button>
    <ul class="nav-links">${links}</ul>
  </div>`;
}

function buildFooter() {
  const year = new Date().getFullYear();
  return `
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="brand" href="index.html" style="margin-bottom:14px">
          <span class="brand-logo">${shieldSvg}</span>
          <span>${SITE.name}<small>${SITE.tagline}</small></span>
        </a>
        <p>Helping families, traders, students and elders in our communities spot scams,
        protect their phones and Mobile Money, and stay safe online.</p>
        <p>A project by students of the University of Mines and Technology, Tarkwa.</p>
        <p>Contact: Okafor George</p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>${SITE.pages.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Get help</h4>
        <ul>
          <li>Cyber Security Authority: <a href="tel:292">call <strong>292</strong></a> or <a href="sms:292">text <strong>292</strong></a></li>
          <li>CSA WhatsApp: <a href="https://wa.me/233501603111" target="_blank" rel="noopener"><strong>0501 603 111</strong></a></li>
          <li>Ghana Police emergency: <a href="tel:191"><strong>191</strong></a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">© ${year} ${SITE.name}</div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const footer = document.querySelector(".site-footer");
  if (header) header.innerHTML = buildHeader();
  if (footer) footer.innerHTML = buildFooter();

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Reveal-on-scroll
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(el => io.observe(el));
  } else {
    items.forEach(el => el.classList.add("visible"));
  }

  // Animated counters: <strong data-count="500" data-suffix="+">
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 50));
    const tick = () => {
      n = Math.min(target, n + step);
      el.textContent = n + suffix;
      if (n < target) requestAnimationFrame(tick);
    };
    tick();
  });

  // Question form -> opens the visitor's email app (no server needed)
  const form = document.querySelector("#ask-form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent(`[${SITE.name}] ${data.get("topic")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n— ${data.get("name")}`);
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      document.querySelector(".form-success").style.display = "block";
    });
  }
});
