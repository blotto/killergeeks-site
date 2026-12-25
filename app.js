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
  primes: `
    <svg viewBox="0 0 200 150" fill="none" role="img" aria-label="Prime Studio polar galaxy emblem" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#f1f2f5" stroke-width="1.4" opacity="0.14">
        <circle cx="100" cy="75" r="22" />
        <circle cx="100" cy="75" r="42" stroke-dasharray="4 4" />
        <circle cx="100" cy="75" r="62" />
        <line x1="28" y1="75" x2="172" y2="75" />
        <line x1="100" y1="12" x2="100" y2="138" />
      </g>
      <path d="M100 75 C112 66 122 72 118 86 C112 102 86 105 76 90 C63 70 76 42 102 36 C132 30 156 54 152 86" stroke="#f1f2f5" stroke-width="2.2" stroke-linecap="round" opacity="0.45" />
      <circle cx="100" cy="75" r="4.5" fill="#e06a45" />
      <circle cx="117" cy="64" r="3.5" fill="#f1f2f5" />
      <circle cx="118" cy="86" r="4" fill="#e06a45" />
      <circle cx="88" cy="98" r="3.5" fill="#f1f2f5" />
      <circle cx="71" cy="74" r="4" fill="#f1f2f5" />
      <circle cx="82" cy="46" r="4.5" fill="#e06a45" />
      <circle cx="115" cy="36" r="3.5" fill="#f1f2f5" />
      <circle cx="145" cy="54" r="4.5" fill="#e06a45" />
      <circle cx="152" cy="86" r="4" fill="#f1f2f5" />
      <circle cx="132" cy="118" r="3.5" fill="#f1f2f5" />
      <circle cx="64" cy="112" r="4" fill="#e06a45" />
    </svg>
  `,
  play: `
    <svg viewBox="0 0 200 150" fill="none" role="img" aria-label="KillerGeeks Play arcade and dungeon quest emblem" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#f1f2f5" stroke-width="1.5" opacity="0.14">
        <path d="M100 22L168 58L100 94L32 58Z" />
        <path d="M66 40L134 76" />
        <path d="M134 40L66 76" />
      </g>
      <path d="M56 72L84 57L100 66L122 54L144 65" stroke="#f1f2f5" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.88" />
      <circle cx="56" cy="72" r="5" fill="#34b37e" />
      <polygon points="92,98 116,112 92,126" fill="#e06a45" />
      <rect x="78" y="90" width="44" height="44" rx="9" stroke="#f1f2f5" stroke-width="2" opacity="0.4" />
      <polygon points="144,56 151,65 144,74 137,65" fill="#e06a45" />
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
