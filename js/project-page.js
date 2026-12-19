// Project detail pages: filled in from PROJECTS (projects-data.js).
document.addEventListener("DOMContentLoaded", async () => {
  const slug = document.body.getAttribute("data-project");
  const project = PROJECTS[slug];
  if (!project) return;

  const idx = PROJECT_ORDER.indexOf(slug);
  const color = CARD_COLORS[idx % CARD_COLORS.length];
  document.documentElement.style.setProperty("--c", color);
  document.title = project.name + ": Nandini Garg";

  const decode = (s) => s.replace(/&amp;/g, "&");
  document.getElementById("p-num").textContent = String(idx + 1).padStart(2, "0");
  document.getElementById("p-cat").textContent = decode(project.category);
  document.getElementById("p-heading").textContent = project.name;
  document.getElementById("p-tagline").textContent = project.tagline;
  document.getElementById("p-description").innerHTML = project.description;
  document.getElementById("p-role").innerHTML = project.role;

  const tagsEl = document.getElementById("p-tags");
  project.tags.forEach((t) => {
    const span = document.createElement("span");
    span.textContent = t;
    tagsEl.appendChild(span);
  });

  const videoWrap = document.getElementById("p-video");
  if (project.video) {
    videoWrap.innerHTML = `<video src="${project.video}" controls playsinline preload="metadata"></video>`;
    videoWrap.style.display = "block";
  } else if (project.driveVideo) {
    videoWrap.innerHTML = `<div class="drive-video-frame"><iframe src="${project.driveVideo}" allow="autoplay" allowfullscreen></iframe></div>`;
    videoWrap.style.display = "block";
  }

  const linksEl = document.getElementById("p-links");
  (project.links || []).forEach((l) => {
    const a = document.createElement("a");
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener";
    a.className = "p-link";
    a.innerHTML = `${l.label} <span>&#8599;</span>`;
    linksEl.appendChild(a);
  });

  // Next project
  const nextSlug = PROJECT_ORDER[(idx + 1) % PROJECT_ORDER.length];
  const nextLink = document.getElementById("p-next");
  nextLink.href = `project-${nextSlug}.html`;
  nextLink.style.setProperty("--c", CARD_COLORS[(idx + 1) % CARD_COLORS.length]);
  nextLink.querySelector(".next-name").textContent = PROJECTS[nextSlug].name;

  // Gallery
  try {
    const res = await fetch("images/manifest.json");
    const manifest = await res.json();
    const files = manifest[slug] || [];
    const gallery = document.getElementById("p-gallery");
    files.forEach((fname) => {
      const img = document.createElement("img");
      img.src = `images/${slug}/${fname}`;
      img.alt = `${project.name} project file`;
      img.loading = "lazy";
      img.setAttribute("data-lightbox", "");
      gallery.appendChild(img);
    });
    document.getElementById("p-count").textContent = files.length;
    if (window.initLightbox) window.initLightbox();
  } catch (e) {
    console.error("Failed to load gallery", e);
  }
});
