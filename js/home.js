document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("tile-grid");
  if (!grid) return;

  PROJECT_ORDER.forEach((slug, i) => {
    const p = PROJECTS[slug];
    const a = document.createElement("a");
    a.className = "tile reveal";
    a.href = `project-${slug}.html`;

    a.innerHTML = `
      <div class="tile-media"><img src="${p.cover}" alt="${p.name} cover" /></div>
      <div class="tile-info">
        <div>
          <span class="tile-num">${String(i + 1).padStart(2, "0")} / ${PROJECT_ORDER.length}</span>
          <h3>${p.name}</h3>
          <div class="tile-cat">${p.category.replace(/&amp;/g, "&")}</div>
          <div class="tile-tagline">${p.tagline}</div>
        </div>
        <span class="tile-arrow">&#8599;</span>
      </div>
    `;
    grid.appendChild(a);
  });

  // re-run reveal observer for newly added tiles
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  grid.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Contact heading: the last line keeps changing
  const swap = document.getElementById("swap-word");
  const lines = ["earn its place.", "feel human.", "actually work.", "stick around.", "make sense."];
  if (swap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
