document.addEventListener("DOMContentLoaded", async () => {
  const slug = document.body.getAttribute("data-project");
  const project = PROJECTS[slug];
  if (!project) return;

  document.title = project.name + ": Nandini Garg";

  document.getElementById("p-eyebrow").textContent = project.category.replace(/&amp;/g, "&");
  document.getElementById("p-heading").textContent = project.name;
  document.getElementById("p-tagline").textContent = project.tagline;
  document.getElementById("p-description").innerHTML = project.description;
  if (project.heroPhoto) {
    const desc = document.getElementById("p-description");
    const row = document.createElement("div");
    row.className = "project-intro";
    desc.parentNode.insertBefore(row, desc);
    row.appendChild(desc);
    const fig = document.createElement("figure");
    fig.className = "project-photo";
    fig.innerHTML = `<img src="${project.heroPhoto.src}" alt="${project.heroPhoto.alt}" data-lightbox>${project.heroPhoto.caption ? `<figcaption>${project.heroPhoto.caption}</figcaption>` : ""}`;
    row.appendChild(fig);
  }
  document.getElementById("p-role").innerHTML = "<strong>Role</strong>" + project.role;

  const tagsEl = document.getElementById("p-tags");
  project.tags.forEach((t) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = t;
    tagsEl.appendChild(span);
  });

  if (project.video) {
    const videoWrap = document.getElementById("p-video");
    videoWrap.innerHTML = `<video src="${project.video}" controls playsinline preload="metadata"></video>`;
    videoWrap.style.display = "block";
  } else if (project.driveVideo) {
    const videoWrap = document.getElementById("p-video");
    videoWrap.innerHTML = `<div class="drive-video-frame"><iframe src="${project.driveVideo}" allow="autoplay" allowfullscreen></iframe></div>`;
    videoWrap.style.display = "block";
  }

  if (project.pitch) {
    let src = project.pitch.split("#")[0];
    if (/canva\.com/.test(src) && !/[?&]embed/.test(src)) src += (src.includes("?") ? "&" : "?") + "embed";
    const pitch = document.createElement("div");
    pitch.className = "pitch-embed";
    pitch.innerHTML = `
      <div class="site-embed-head">
        <div>
          <span class="eyebrow">Investor Pitch</span>
          <h2>The pitch</h2>
          <p class="pitch-hint">Click through it the way we presented it live: use the arrows, or click the slide.</p>
        </div>
        <a class="btn btn-outline" href="${project.pitchLink || project.pitch}" target="_blank" rel="noopener">Open full screen <span>&#8599;</span></a>
      </div>
      <div class="drive-video-frame"><iframe src="${src}" title="${project.name} investor pitch" loading="lazy" allowfullscreen allow="fullscreen"></iframe></div>`;
    const videoWrap = document.getElementById("p-video");
    videoWrap.parentNode.insertBefore(pitch, videoWrap);
  }

  if (project.website) {
    const w = project.website;
    const sec = document.createElement("div");
    sec.className = "site-embed";
    const logins = (w.logins || [])
      .map((l) => `<li><span>${l.who}</span><code>${l.detail}</code></li>`)
      .join("");
    sec.innerHTML = `
      <div class="site-embed-head">
        <div>
          <span class="eyebrow">Live Website</span>
          <h2>Try the prototype</h2>
        </div>
        <a class="btn btn-solid" href="${w.url}" target="_blank" rel="noopener">Open full site <span>&#8599;</span></a>
      </div>
      <div class="browser-frame">
        <div class="browser-bar"><i></i><i></i><i></i><span>${w.label || w.url}</span></div>
        <iframe src="${w.url}" title="${project.name} website" loading="lazy"></iframe>
      </div>
      ${logins ? `<ul class="site-logins"><li class="site-logins-title">Demo logins</li>${logins}</ul>` : ""}`;
    const videoWrap = document.getElementById("p-video");
    videoWrap.parentNode.insertBefore(sec, videoWrap);
  }

  const linksEl = document.getElementById("p-links");
  if (project.links && project.links.length) {
    project.links.forEach((l) => {
      const a = document.createElement("a");
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "btn btn-outline";
      a.innerHTML = `${l.label} <span>&#8599;</span>`;
      linksEl.appendChild(a);
    });
  }

  // prev/next
  const idx = PROJECT_ORDER.indexOf(slug);
  const nextSlug = PROJECT_ORDER[(idx + 1) % PROJECT_ORDER.length];
  const nextProject = PROJECTS[nextSlug];
  const nextLink = document.getElementById("p-next");
  nextLink.href = `project-${nextSlug}.html`;
  nextLink.querySelector(".next-name").textContent = nextProject.name;

  // gallery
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
    if (!files.length) document.querySelector(".gallery-head").style.display = "none";

    // re-init lightbox for dynamically added images
    if (window.initLightbox) window.initLightbox();
  } catch (e) {
    console.error("Failed to load gallery", e);
  }
});
