/* CHI 2027 Workshop site: multimodal remote patient care */
(() => {
  "use strict";

  const DEADLINE = "2027-02-13T11:59:59Z"; // February 12, 2027, 23:59 AoE (UTC-12)

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* Key dates: countdown chip, past and next dates ------------------------- */
  function setupDates() {
    const now = Date.now();
    const remaining = Date.parse(DEADLINE) - now;
    const days = Math.floor(remaining / 864e5);
    let label = "";
    if (remaining > 0) {
      if (days >= 2) label = `${days} days left`;
      else if (days === 1) label = "1 day left";
      else label = "Last day";
    }
    $$("[data-countdown]").forEach((el) => (el.textContent = label));

    let nextMarked = false;
    $$(".dates li[data-until]").forEach((li) => {
      if (Date.parse(li.dataset.until) < now) li.classList.add("is-past");
      else if (!nextMarked) {
        li.classList.add("is-next");
        nextMarked = true;
      }
    });
  }

  /* Header, mobile menu, scroll spy ----------------------------------------- */
  function setupHeader() {
    const header = $("#header");
    const toTop = $(".to-top");
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 12);
      toTop.classList.toggle("is-visible", y > 900);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const toggle = $(".nav-toggle");
    const nav = $("#site-nav");
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
    window.matchMedia("(min-width: 1080px)").addEventListener("change", (e) => {
      if (e.matches) setOpen(false);
    });

    // Highlight the nav link of the section in the middle of the viewport.
    // A section without its own link can name one with data-nav.
    const links = $$(".site-nav a[href^='#']");
    const linkFor = new Map(links.map((a) => [a.hash.slice(1), a]));
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.dataset.nav || entry.target.id;
          links.forEach((a) => a.removeAttribute("aria-current"));
          const link = linkFor.get(id);
          if (link) link.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$(".hero, main > section").forEach((s) => spy.observe(s));
  }

  /* Motion ------------------------------------------------------------------
     Entrance and scroll motion are styled in CSS under html.js-motion. This
     marks elements as they come into view, tells the hero title how far the
     page has scrolled, and lets the hero photo drift. */
  function setupMotion() {
    window.__motionReady = true;
    if (!document.documentElement.classList.contains("js-motion")) return;

    $$("[data-reveal='stagger']").forEach((group) =>
      Array.from(group.children).forEach((child, i) => child.style.setProperty("--i", i))
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 }
    );
    $$("[data-reveal]").forEach((el) => io.observe(el));

    const hero = $(".hero");
    const media = $(".hero-media");
    const title = $(".hero-title");
    if (!hero || !media || !title) return;
    // The photo scrolls a little slower than the page, like a fixed background.
    const drifts = window.matchMedia("(min-width: 768px)").matches;
    let queued = false;
    const update = () => {
      queued = false;
      const y = window.scrollY;
      const h = hero.offsetHeight;
      // 0 at the top of the page, 1 once half the hero has scrolled away.
      title.style.setProperty("--p", Math.min(1, y / (h * 0.5)).toFixed(3));
      if (drifts && y <= h) media.style.transform = `translate3d(0, ${(y * 0.35).toFixed(1)}px, 0)`;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }

  setupDates();
  setupHeader();
  setupMotion();
})();
