/* CHI 2027 Workshop site: multimodal remote patient care */
(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Settings
     ARXIV_ID: paste the arXiv identifier once the preprint is live, for
     example "2612.01234". Every arXiv button on the page will point to it.
     ------------------------------------------------------------------------ */
  const ARXIV_ID = "";
  const DEADLINE = "2027-02-13T11:59:59Z"; // February 12, 2027, 23:59 AoE (UTC-12)

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* arXiv links ------------------------------------------------------------ */
  function setupArxiv() {
    const url = ARXIV_ID ? `https://arxiv.org/abs/${ARXIV_ID}` : "";
    $$("[data-arxiv]").forEach((a) => {
      if (url) {
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
      } else {
        a.href = "#paper";
        a.title = "The arXiv preprint is coming soon";
      }
    });
    const note = $("[data-arxiv-note]");
    if (note && url) {
      note.textContent = "arXiv: ";
      const link = document.createElement("a");
      link.href = url;
      link.textContent = ARXIV_ID;
      note.appendChild(link);
    }
  }

  /* Key dates and countdown ------------------------------------------------- */
  function setupDates() {
    const now = Date.now();
    const remaining = Date.parse(DEADLINE) - now;
    const days = Math.floor(remaining / 864e5);
    let short = "";
    let sentence = "";
    if (remaining > 0) {
      if (days >= 2) short = `${days} days left`;
      else if (days === 1) short = "1 day left";
      else short = "Last day";
      sentence = days >= 1 ? `${short}.` : "Today is the last day to submit.";
    }

    $$("[data-countdown]").forEach((el) => {
      el.textContent = el.closest(".dates") ? short : sentence;
    });

    if (remaining <= 0) {
      const line = $(".hero-deadline");
      if (line) line.textContent = "Submissions closed on February 12, 2027.";
    }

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
    const links = $$(".site-nav a[href^='#']");
    const linkFor = new Map(links.map((a) => [a.hash.slice(1), a]));
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          links.forEach((a) => a.removeAttribute("aria-current"));
          const link = linkFor.get(id);
          if (link) link.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    $$(".hero, main > section").forEach((s) => spy.observe(s));
  }

  /* Copy BibTeX ---------------------------------------------------------- */
  function setupCopy() {
    $$("[data-copy]").forEach((btn) => {
      const label = btn.querySelector("span");
      let timer = 0;
      btn.addEventListener("click", async () => {
        const source = $(btn.dataset.copy);
        const text = source.textContent;
        let copied = false;
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch (err) {
          copied = legacyCopy(text);
        }
        if (!copied) selectText(source);
        label.textContent = copied ? "Copied" : "Text selected";
        clearTimeout(timer);
        timer = setTimeout(() => (label.textContent = "Copy"), 2000);
      });
    });
  }

  function legacyCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  function selectText(node) {
    const range = document.createRange();
    range.selectNodeContents(node);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  /* Schedule: link time bar segments with agenda rows -------------------- */
  function setupTimebars() {
    $$(".seg[data-item]").forEach((seg) => {
      const row = document.getElementById(seg.dataset.item);
      if (!row) return;
      const on = () => {
        seg.classList.add("is-hot");
        row.classList.add("is-hot");
      };
      const off = () => {
        seg.classList.remove("is-hot");
        row.classList.remove("is-hot");
      };
      [seg, row].forEach((el) => {
        el.addEventListener("pointerenter", on);
        el.addEventListener("pointerleave", off);
      });
    });
  }

  /* Motion ------------------------------------------------------------------
     Entrance and scroll motion are styled in CSS under html.js-motion. This
     marks elements as they come into view and lets the hero photo drift. */
  function setupMotion() {
    window.__motionReady = true;
    if (!document.documentElement.classList.contains("js-motion")) return;

    $$("[data-reveal='stagger']").forEach((group) =>
      Array.from(group.children).forEach((child, i) => child.style.setProperty("--i", i))
    );
    $$(".timebar").forEach((bar) => $$(".seg", bar).forEach((seg, i) => seg.style.setProperty("--i", i)));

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
    $$(".pathway, .crosscut, .timebar, [data-reveal]").forEach((el) => io.observe(el));

    // The photo scrolls a little slower than the page, like a fixed background.
    const hero = $(".hero");
    const media = $(".hero-media");
    if (!hero || !media || !window.matchMedia("(min-width: 768px)").matches) return;
    let queued = false;
    const drift = () => {
      queued = false;
      const y = window.scrollY;
      if (y <= hero.offsetHeight) media.style.transform = `translate3d(0, ${(y * 0.35).toFixed(1)}px, 0)`;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(drift);
      },
      { passive: true }
    );
    drift();
  }

  setupArxiv();
  setupDates();
  setupHeader();
  setupCopy();
  setupTimebars();
  setupMotion();
})();
