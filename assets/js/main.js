/* CHI 2027 Workshop site: multimodal remote patient care */
(() => {
  "use strict";

  const DEADLINE = "2027-02-13T11:59:59Z"; // February 12, 2027, 23:59 AoE (UTC-12)
  const WIDE_NAV = "(min-width: 1140px)"; // keep in step with the header breakpoint in style.css

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* Submission deadline: countdown chip, and a muted box once it has passed */
  function setupDeadline() {
    const remaining = Date.parse(DEADLINE) - Date.now();
    const days = Math.floor(remaining / 864e5);
    let label = "";
    if (remaining > 0) {
      if (days >= 2) label = `${days} days left`;
      else if (days === 1) label = "1 day left";
      else label = "Last day";
    }
    $$("[data-countdown]").forEach((el) => (el.textContent = label));
    $$(".deadline").forEach((box) => box.classList.toggle("is-past", remaining <= 0));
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
    window.matchMedia(WIDE_NAV).addEventListener("change", (e) => {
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
     page has scrolled, and moves the hero photo and text at their own speeds. */
  function setupMotion() {
    window.__motionReady = true;
    if (!document.documentElement.classList.contains("js-motion")) return;

    // Copy the three-node mark into each section head, so CSS can draw its
    // line and pop its nodes (the parts of a <use> cannot be animated).
    const nodes = document.getElementById("i-nodes");
    if (nodes) {
      $$(".head-mark").forEach((svg) => {
        const use = $("use", svg);
        if (!use) return;
        svg.setAttribute("viewBox", nodes.getAttribute("viewBox"));
        nodes.childNodes.forEach((n) => svg.appendChild(n.cloneNode(true)));
        use.remove();
      });
    }

    $$("[data-reveal='stagger']").forEach((group) =>
      Array.from(group.children).forEach((child, i) => child.style.setProperty("--i", i))
    );

    // Reveal an element once its top passes 90% of the viewport height.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );
    $$("[data-reveal]").forEach((el) => io.observe(el));

    const hero = $(".hero");
    const media = $(".hero-media");
    const content = $(".hero-content");
    const title = $(".hero-title");
    if (!hero || !media || !content || !title) return;
    // The photo scrolls a little slower than the page, like a fixed background,
    // and the text a little faster than the photo, so the two separate.
    // Phones skip the photo drift: their toolbars resize the viewport mid-scroll.
    const wide = window.matchMedia("(min-width: 768px)");
    let queued = false;
    const update = () => {
      queued = false;
      const y = window.scrollY;
      const h = hero.offsetHeight;
      // 0 at the top of the page, 1 once half the hero has scrolled away.
      title.style.setProperty("--p", Math.min(1, y / (h * 0.5)).toFixed(3));
      if (y > h) return;
      media.style.transform = wide.matches ? `translate3d(0, ${(y * 0.35).toFixed(1)}px, 0)` : "";
      content.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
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

  setupDeadline();
  setupHeader();
  setupMotion();
})();
