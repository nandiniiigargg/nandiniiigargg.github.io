// Home page: intro greetings, scroll-driven hero, work stack, opening head,
// active services, process road, stats, contact swap.

document.addEventListener("DOMContentLoaded", () => {
  const reduce = window.REDUCE_MOTION;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const root = document.documentElement;
  let vw = window.innerWidth, vh = window.innerHeight, pinOk = false;
  const checkPin = () => {
    vw = window.innerWidth; vh = window.innerHeight;
    pinOk = !reduce && vw > 1000 && vh >= 640;
    root.classList.toggle("pin-ok", pinOk);
  };
  checkPin();

  /* ---------- Intro: cycle greetings, then lift away ---------- */
  const intro = document.querySelector(".intro");
  const greetings = ["Namaste", "Hello", "Vanakkam", "Hola", "Bonjour", "Sat Sri Akal", "Ciao", "Konnichiwa", "Namaskar", "Hey there"];
  const finishIntro = () => {
    if (!intro) return;
    intro.classList.add("done");
    setTimeout(() => intro.classList.add("gone"), 950);
    sessionStorage.setItem("introSeen", "1");
  };
  if (intro) {
    if (reduce || sessionStorage.getItem("introSeen")) {
      intro.classList.add("gone");
    } else {
      const word = document.getElementById("intro-word");
      const count = document.getElementById("intro-count");
      let i = 0;
      const timer = setInterval(() => {
        i++;
        if (i >= greetings.length) { clearInterval(timer); finishIntro(); return; }
        word.textContent = greetings[i];
        word.classList.remove("flip"); void word.offsetWidth; word.classList.add("flip");
        count.textContent = String(i + 1).padStart(2, "0");
      }, 210);
      intro.addEventListener("click", () => { clearInterval(timer); finishIntro(); });
    }
  }

  /* ---------- Hero card words ---------- */
  const words = ["Strategy", "Brands", "Services", "Stories", "Systems", "Research"];
  const wordEl = document.getElementById("reel-words");
  if (wordEl && !reduce) {
    let w = 0;
    setInterval(() => {
      w = (w + 1) % words.length;
      wordEl.textContent = words[w];
      wordEl.classList.remove("glitch"); void wordEl.offsetWidth; wordEl.classList.add("glitch");
    }, 1700);
  }
  document.querySelectorAll("[data-video]").forEach((b) =>
    b.addEventListener("click", () => window.openVideo && window.openVideo(b.dataset.video))
  );

  /* ---------- Hero: pinned scroll sequence ---------- */
  const hero = document.getElementById("hero");
  const stage = document.getElementById("hero-stage");
  const card = document.getElementById("reel-card");
  const first = document.querySelector(".hn-first");
  const last = document.querySelector(".hn-last");
  const fades = [...document.querySelectorAll(".hero-sub, .scroll-badge")];
  const helloL = document.querySelector(".hw-left");
  const helloR = document.querySelector(".hw-right");
  let mx = 0, my = 0;
  const canTilt = !reduce && window.matchMedia("(hover: hover)").matches;
  if (canTilt) {
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX / vw - 0.5;
      my = e.clientY / vh - 0.5;
      queue();
    });
  }
  const clearHero = () => {
    [card, first, last, helloL, helloR, ...fades].forEach((el) => el && (el.style.transform = "", el.style.opacity = ""));
  };
  const updateHero = () => {
    if (!hero || !card) return;
    if (!pinOk) {
      clearHero();
      if (canTilt) {
        card.style.setProperty("--ry", `${-12 + mx * 18}deg`);
        card.style.setProperty("--rx", `${8 - my * 14}deg`);
      }
      return;
    }
    const r = hero.getBoundingClientRect();
    const t = clamp(-r.top / (hero.offsetHeight - vh));
    const t1 = ss(0, 0.45, t), t2 = ss(0.04, 0.6, t), t3 = ss(0.55, 0.8, t);

    const sr = stage.getBoundingClientRect();
    const cy = sr.top + card.offsetTop + card.offsetHeight / 2;
    const dy = (vh / 2 - cy) * t2;
    const end = Math.min((0.64 * vw) / card.offsetWidth, (0.72 * vh) / card.offsetHeight);
    const sc = 1 + (end - 1) * t2;
    const k = 1 - t2;
    card.style.transform =
      `translateX(-50%) translateY(${dy}px) perspective(900px) ` +
      `rotateX(${(8 - my * 14) * k}deg) rotateY(${(-12 + mx * 18) * k}deg) rotate(${-6 * k}deg) scale(${sc})`;

    first.style.transform = `translate(${-t1 * 48}vw, ${-t1 * 30}vh) rotate(${-3 - t1 * 10}deg)`;
    first.style.opacity = 1 - t1;
    last.style.transform = `translate(${t1 * 48}vw, ${t1 * 30}vh) rotate(${-3 + t1 * 10}deg)`;
    last.style.opacity = 1 - t1;
    const f = 1 - ss(0, 0.22, t);
    fades.forEach((el) => { el.style.opacity = f; el.style.transform = `translateY(${(1 - f) * 40}px)`; });

    helloL.style.opacity = t3;
    helloL.style.transform = `translate(${(t3 - 1) * 80}px, -50%) rotate(-6deg)`;
    helloR.style.opacity = t3;
    helloR.style.transform = `translate(${(1 - t3) * 80}px, -50%) rotate(-6deg)`;
  };

  /* ---------- Work stack ---------- */
  const stack = document.getElementById("work-stack");
  let cards = [];
  if (stack) {
    const strip = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent; };
    const excerpt = (html) => {
      const sentences = strip(html).match(/[^.!?]+[.!?]+/g) || [strip(html)];
      let out = "";
      for (const s of sentences) { if ((out + s).length > 230 && out) break; out += s; }
      return out.trim();
    };
    PROJECT_ORDER.forEach((slug, i) => {
      const p = PROJECTS[slug];
      const a = document.createElement("a");
      a.className = "wcard";
      a.href = `project-${slug}.html`;
      a.style.setProperty("--c", CARD_COLORS[i % CARD_COLORS.length]);
      a.style.setProperty("--i", i);
      const chips = p.tags.map((t) => `<span class="chip">${t}</span>`).join("");
      a.innerHTML = `
        <div class="wcard-info">
          <div class="wcard-top"><span>${p.category}</span><div class="wcard-tags">${chips}</div></div>
          <div class="wcard-num">${String(i + 1).padStart(2, "0")}</div>
          <h3>${p.name}</h3>
          <div class="wcard-tagline">${p.tagline}</div>
          <p class="wcard-desc">${excerpt(p.description)}</p>
          <span class="wcard-cta">View project <span>&#8599;</span></span>
        </div>
        <div class="wcard-media"><img src="${p.cover}" alt="${p.name} cover" loading="lazy" /></div>`;
      stack.appendChild(a);
    });
    cards = [...stack.querySelectorAll(".wcard")];
  }
  const updateStack = () => {
    if (reduce) return;
    const stacked = vw > 1000;
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (!stacked || !next) { c.style.transform = ""; c.style.filter = ""; return; }
      const gap = next.getBoundingClientRect().top - c.getBoundingClientRect().top;
      const t = clamp(1 - gap / c.offsetHeight);
      c.style.transform = `scale(${1 - t * 0.05})`;
      c.style.filter = `brightness(${1 - t * 0.25})`;
    });
  };

  /* ---------- Services: the row in the middle lights up ---------- */
  const svcs = [...document.querySelectorAll(".svc")];
  const updateSvcs = () => {
    let best = null, bestD = Infinity;
    svcs.forEach((s) => {
      const r = s.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - vh * 0.5);
      if (d < bestD && r.bottom > 0 && r.top < vh) { bestD = d; best = s; }
    });
    svcs.forEach((s) => s.classList.toggle("active", s === best && bestD < vh * 0.35));
  };

  /* ---------- About: the head opens to show skills ---------- */
  const about = document.getElementById("about");
  const head = document.getElementById("head");
  const photo = document.getElementById("photo-card");
  const tag = document.getElementById("photo-tag-text");
  const updateHead = () => {
    if (!head) return;
    let open;
    if (reduce) open = 1;
    else if (pinOk) {
      const r = about.getBoundingClientRect();
      const t = clamp(-r.top / (about.offsetHeight - vh));
      open = ss(0.1, 0.38, t) * (1 - ss(0.84, 1, t));
    } else {
      const r = photo.getBoundingClientRect();
      const c = (r.top + r.height / 2) / vh;
      open = 1 - ss(0.12, 0.42, Math.abs(c - 0.5));
    }
    head.style.setProperty("--open", open.toFixed(3));
    if (tag) tag.textContent = open > 0.5 ? "A peek inside my head" : "Hey, that's me";
  };

  /* ---------- Process: section opens up, marker drives the road ---------- */
  const process = document.querySelector(".process");
  const road = document.getElementById("road");
  const path = document.getElementById("road-path");
  const marker = document.getElementById("road-marker");
  const len = path ? path.getTotalLength() : 0;
  const updateProcess = () => {
    if (process && !reduce) {
      const r = process.getBoundingClientRect();
      const v = clamp((vh - r.top) / (vh * 0.75));
      process.style.setProperty("--wipe", `${((1 - ss(0, 1, v)) * (vw > 760 ? 8 : 4)).toFixed(2)}%`);
    }
    if (road && path && marker && vw > 1000) {
      const r = road.getBoundingClientRect();
      const t = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.4));
      const pt = path.getPointAtLength(len * t);
      const box = path.ownerSVGElement.getBoundingClientRect();
      marker.style.left = `${box.left - r.left + (pt.x * box.width) / 1000}px`;
      marker.style.top = `${box.top - r.top + (pt.y * box.height) / 260}px`;
    }
  };

  /* ---------- Nav: highlight the section in view ---------- */
  const navLinks = [...document.querySelectorAll(".nav-links a[data-section]")];
  const sections = navLinks.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);
  const updateNav = () => {
    const y = window.scrollY + vh * 0.35;
    let current = "top";
    sections.forEach((s) => { if (s.id !== "top" && s.offsetTop <= y) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.section === current));
  };

  /* ---------- One loop for everything scroll-linked ---------- */
  let queued = false;
  const update = () => {
    queued = false;
    updateHero(); updateStack(); updateSvcs(); updateHead(); updateProcess(); updateNav();
  };
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", () => { checkPin(); queue(); });
  update();

  /* ---------- Stats count up ---------- */
  const statIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      statIO.unobserve(e.target);
      const el = e.target;
      const m = el.textContent.match(/^(\d+)(.*)$/);
      if (!m || reduce) return;
      const end = +m[1], suffix = m[2], t0 = performance.now();
      const tick = (now) => {
        const p = clamp((now - t0) / 1300);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll(".stat b").forEach((b) => statIO.observe(b));

  /* ---------- Contact: swapping last line ---------- */
  const swap = document.getElementById("swap-word");
  const lines = ["earn its place.", "feel human.", "actually work.", "stick around.", "make sense."];
  if (swap && !reduce) {
    let s = 0;
    setInterval(() => {
      swap.classList.add("out");
      setTimeout(() => {
        s = (s + 1) % lines.length;
        swap.textContent = lines[s];
        swap.classList.remove("out");
        swap.classList.add("in-word");
        setTimeout(() => swap.classList.remove("in-word"), 400);
      }, 300);
    }, 2600);
  }
});
