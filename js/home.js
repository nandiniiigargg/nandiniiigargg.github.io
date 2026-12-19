// Home page: intro greetings, hero card, work stack, process road, contact swap.

document.addEventListener("DOMContentLoaded", () => {
  const reduce = window.REDUCE_MOTION;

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

  /* ---------- Hero card: cycling words + tilt ---------- */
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
  const card = document.getElementById("reel-card");
  if (card && !reduce && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener("mousemove", (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      card.style.setProperty("--ry", `${-12 + x * 18}deg`);
      card.style.setProperty("--rx", `${8 - y * 14}deg`);
    });
  }
  document.querySelectorAll("[data-video]").forEach((b) =>
    b.addEventListener("click", () => window.openVideo && window.openVideo(b.dataset.video))
  );

  /* ---------- Work stack ---------- */
  const stack = document.getElementById("work-stack");
  if (stack) {
    const strip = (html) => {
      const d = document.createElement("div");
      d.innerHTML = html;
      return d.textContent;
    };
    const excerpt = (html) => {
      const t = strip(html);
      const sentences = t.match(/[^.!?]+[.!?]+/g) || [t];
      let out = "";
      for (const s of sentences) {
        if ((out + s).length > 230 && out) break;
        out += s;
      }
      return out.trim();
    };
    PROJECT_ORDER.forEach((slug, i) => {
      const p = PROJECTS[slug];
      const c = CARD_COLORS[i % CARD_COLORS.length];
      const a = document.createElement("a");
      a.className = "wcard";
      a.href = `project-${slug}.html`;
      a.style.setProperty("--c", c);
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

    // Cards underneath shrink slightly as the next one slides over
    if (!reduce) {
      const cards = [...stack.querySelectorAll(".wcard")];
      const shrink = () => {
        if (window.innerWidth <= 1000) { cards.forEach((c) => (c.style.transform = "")); return; }
        cards.forEach((c, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const gap = next.getBoundingClientRect().top - c.getBoundingClientRect().top;
          const h = c.offsetHeight;
          const t = Math.min(1, Math.max(0, 1 - gap / h));
          c.style.transform = `scale(${1 - t * 0.05})`;
          c.style.filter = `brightness(${1 - t * 0.25})`;
        });
      };
      window.addEventListener("scroll", shrink, { passive: true });
      window.addEventListener("resize", shrink);
      shrink();
    }
  }

  /* ---------- Process road: marker follows scroll ---------- */
  const road = document.getElementById("road");
  const path = document.getElementById("road-path");
  const marker = document.getElementById("road-marker");
  if (road && path && marker) {
    const svg = path.ownerSVGElement;
    const len = path.getTotalLength();
    const place = () => {
      const r = road.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.4)));
      const pt = path.getPointAtLength(len * t);
      const box = svg.getBoundingClientRect();
      const sx = box.width / 1000, sy = box.height / 260;
      marker.style.left = `${box.left - r.left + pt.x * sx}px`;
      marker.style.top = `${box.top - r.top + pt.y * sy}px`;
    };
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    place();
  }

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

  /* ---------- Nav: highlight the section in view ---------- */
  const navLinks = [...document.querySelectorAll(".nav-links a[data-section]")];
  const sections = navLinks.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);
  const setActive = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = "top";
    sections.forEach((s) => { if (s.id !== "top" && s.offsetTop <= y) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.section === current));
  };
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();
});
