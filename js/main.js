// Shared behaviour for every page: nav, reveal, cursor, lightbox.
const CARD_COLORS = ["#45e0b1", "#ff3d7f", "#e6ff3c", "#8d6bff", "#ff7b2b", "#6fb6ff"];
document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.REDUCE_MOTION = reduceMotion;

  // Nav background on scroll
  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
      toggle.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.classList.remove("open");
      })
    );
  }

  // Scroll reveal (also used for elements added later)
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add("in");
          io.unobserve(el);
          if (el.style.transitionDelay) setTimeout(() => (el.style.transitionDelay = ""), 1500);
        }
      });
    },
    { threshold: 0.12 }
  );
  window.observeReveal = (root) =>
    (root || document).querySelectorAll(".reveal:not(.in)").forEach((el) => {
      // stagger siblings in grids and lists so they arrive one after another
      const parent = el.parentElement;
      const sibs = parent ? [...parent.children].filter((c) => c.classList.contains("reveal")) : [];
      if (sibs.length > 2) el.style.transitionDelay = `${(sibs.indexOf(el) % 6) * 90}ms`;
      io.observe(el);
    });
  window.observeReveal();

  // Smooth, gliding wheel scroll (mouse and trackpad on desktop only)
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let target = window.scrollY, current = window.scrollY, running = false;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    const step = () => {
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.5) { current = target; running = false; }
      window.scrollTo({ top: current, behavior: "instant" });
      if (running) requestAnimationFrame(step);
    };
    window.addEventListener("wheel", (e) => {
      if (e.ctrlKey || document.body.style.overflow === "hidden") return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.target.closest && e.target.closest("iframe, .lightbox, .nav-links.open")) return;
      e.preventDefault();
      if (!running) { target = current = window.scrollY; }
      const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      target = Math.max(0, Math.min(max(), target + d));
      if (!running) { running = true; requestAnimationFrame(step); }
    }, { passive: false });
    // keyboard, scrollbar and link jumps take over cleanly
    window.addEventListener("scroll", () => { if (!running) target = current = window.scrollY; }, { passive: true });
  }

  // Custom cursor (mouse only)
  const cursor = document.querySelector(".cursor");
  if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cursor.classList.add("on");
      cursor.classList.toggle("big", !!e.target.closest("a, button, summary, [data-lightbox]"));
    });
    document.addEventListener("mouseleave", () => cursor.classList.remove("on"));
  }

  // Lightbox for images and videos
  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const media = lightbox.querySelector(".lightbox-media");
    const open = (html) => {
      media.innerHTML = html;
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      lightbox.classList.remove("open");
      media.innerHTML = "";
      document.body.style.overflow = "";
    };
    window.openVideo = (src) =>
      open(`<video src="${src}" controls autoplay playsinline></video>`);

    window.initLightbox = function () {
      document.querySelectorAll("[data-lightbox]").forEach((img) => {
        if (img.dataset.lightboxBound) return;
        img.dataset.lightboxBound = "1";
        img.addEventListener("click", () => {
          const el = document.createElement("img");
          el.src = img.getAttribute("src");
          el.alt = img.getAttribute("alt") || "";
          media.innerHTML = "";
          media.appendChild(el);
          lightbox.classList.add("open");
          document.body.style.overflow = "hidden";
        });
      });
    };
    window.initLightbox();

    lightbox.querySelector(".lightbox-close").addEventListener("click", close);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target === media) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
