const ICONS = {
  cistercian: `
    <svg viewBox="0 0 200 260" fill="none" role="img" aria-label="Cistercian numeral 2026 emblem" xmlns="http://www.w3.org/2000/svg">
      <!-- Subtle split-segment ghost grid -->
      <g stroke="#f1f2f5" stroke-width="11" stroke-linecap="square" opacity="0.1">
        <line x1="100" y1="30" x2="170" y2="30" />
        <line x1="100" y1="100" x2="170" y2="100" />
        <line x1="100" y1="30" x2="131.5" y2="61.5" />
        <line x1="138.5" y1="68.5" x2="170" y2="100" />
        <line x1="100" y1="100" x2="131.5" y2="68.5" />
        <line x1="138.5" y1="61.5" x2="170" y2="30" />
        <line x1="100" y1="30" x2="30" y2="30" />
        <line x1="30" y1="30" x2="30" y2="100" />
        <line x1="100" y1="30" x2="68.5" y2="61.5" />
        <line x1="61.5" y1="68.5" x2="30" y2="100" />
        <line x1="100" y1="100" x2="68.5" y2="68.5" />
        <line x1="61.5" y1="61.5" x2="30" y2="30" />
        <line x1="100" y1="230" x2="170" y2="230" />
        <line x1="100" y1="160" x2="170" y2="160" />
        <line x1="170" y1="160" x2="170" y2="230" />
        <line x1="100" y1="230" x2="131.5" y2="198.5" />
        <line x1="138.5" y1="191.5" x2="170" y2="160" />
        <line x1="100" y1="160" x2="131.5" y2="191.5" />
        <line x1="138.5" y1="198.5" x2="170" y2="230" />
        <line x1="100" y1="230" x2="30" y2="230" />
        <line x1="30" y1="160" x2="30" y2="230" />
        <line x1="100" y1="230" x2="68.5" y2="198.5" />
        <line x1="61.5" y1="191.5" x2="30" y2="160" />
        <line x1="100" y1="160" x2="68.5" y2="191.5" />
        <line x1="61.5" y1="198.5" x2="30" y2="230" />
      </g>
      <!-- Active strokes for 2026 (2000 + 20 + 6) -->
      <line x1="30" y1="160" x2="100" y2="160" stroke="#f1f2f5" stroke-width="12" stroke-linecap="square" />
      <line x1="30" y1="100" x2="100" y2="100" stroke="#f1f2f5" stroke-width="12" stroke-linecap="square" />
      <line x1="170" y1="30" x2="170" y2="100" stroke="#e06a45" stroke-width="12" stroke-linecap="square" />
      <!-- Central vertical stave -->
      <line x1="100" y1="30" x2="100" y2="230" stroke="#f1f2f5" stroke-width="12" stroke-linecap="square" />
    </svg>
  `,
  terminal: `
    <svg viewBox="0 0 120 88" fill="none" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="76" rx="8" stroke="#343b4d" stroke-width="2" />
      <path d="M26 34L42 46L26 58" stroke="#e06a45" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <line x1="50" y1="58" x2="78" y2="58" stroke="#f1f2f5" stroke-width="4" stroke-linecap="round" />
    </svg>
  `,
  grid: `
    <svg viewBox="0 0 100 100" fill="none" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="30" height="30" rx="4" stroke="#f1f2f5" stroke-width="3" />
      <rect x="56" y="14" width="30" height="30" rx="4" stroke="#e06a45" stroke-width="3" />
      <rect x="14" y="56" width="30" height="30" rx="4" stroke="#343b4d" stroke-width="3" />
      <rect x="56" y="56" width="30" height="30" rx="4" stroke="#f1f2f5" stroke-width="3" />
    </svg>
  `,
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderStage(project) {
  if (project.image) {
    return `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.name)} preview" loading="lazy" />`;
  }
  return ICONS[project.icon] || ICONS.grid;
}

function renderTile(project, idx) {
  const index = project.index || String(idx + 1).padStart(2, "0");
  const status = project.status || "live";
  const tagsHtml = Array.isArray(project.tags)
    ? `<ul class="tile-tags">${project.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>`
    : "";

  return `
    <a class="project-tile" href="${escapeHtml(project.url)}">
      <div class="tile-meta">
        <span class="tile-index-wrap">
          <span class="tile-index">${escapeHtml(index)}</span>
          <span class="tile-host">${escapeHtml(project.subdomain || project.url)}</span>
        </span>
        <span class="tile-status">
          <span class="status-dot" aria-hidden="true"></span>
          ${escapeHtml(status)}
        </span>
      </div>
      <div class="tile-stage">${renderStage(project)}</div>
      <div class="tile-head">
        <h2 class="tile-title">${escapeHtml(project.name)}</h2>
        <span class="tile-arrow" aria-hidden="true">&#8599;</span>
      </div>
      <p class="tile-desc">${escapeHtml(project.description)}</p>
      ${tagsHtml}
    </a>
  `;
}

async function hydrateProjects() {
  const grid = document.getElementById("projects-grid");
  const countEl = document.getElementById("project-count");
  if (!grid) return;

  try {
    const res = await fetch("./projects.json", { cache: "no-cache" });
    if (!res.ok) return;
    const projects = await res.json();
    if (!Array.isArray(projects) || projects.length === 0) return;

    grid.dataset.count = String(projects.length);
    grid.innerHTML = projects.map(renderTile).join("");

    if (countEl) {
      const padded = String(projects.length).padStart(2, "0");
      countEl.textContent = `${padded} ${projects.length === 1 ? "Project" : "Projects"}`;
    }
  } catch {
    // Keep pre-rendered static HTML fallback if offline or opened via file://
  }
}

hydrateProjects();
