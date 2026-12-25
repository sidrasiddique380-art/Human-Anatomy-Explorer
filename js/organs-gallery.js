/* ==========================================================================
   organs-gallery.js — builds the organ cards + system filter chips
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("organ-grid");
  const toolbar = document.getElementById("gallery-toolbar");
  if (!grid) return;

  const systems = ["All Systems", ...new Set(ORGAN_ORDER.map(id => ORGANS[id].system))];

  // Build filter chips
  systems.forEach((system, i) => {
    const chip = document.createElement("button");
    chip.className = "filter-chip" + (i === 0 ? " active" : "");
    chip.textContent = system;
    chip.dataset.system = system;
    chip.addEventListener("click", () => {
      toolbar.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      renderCards(system);
    });
    toolbar.appendChild(chip);
  });

  function renderCards(filter) {
    grid.innerHTML = "";
    ORGAN_ORDER.forEach(id => {
      const organ = ORGANS[id];
      if (filter && filter !== "All Systems" && organ.system !== filter) return;

      const card = document.createElement("article");
      card.className = "organ-card reveal in-view";
      card.innerHTML = `
        <div class="organ-card-media" style="background:${organ.color}22;">
          <span class="organ-card-system">${organ.system}</span>
          <span aria-hidden="true">${organ.icon}</span>
        </div>
        <div class="organ-card-body">
          <h3>${organ.name}</h3>
          <p>${organ.shortDesc}</p>
          <a class="btn btn-ar" href="ar-viewer.html?organ=${organ.id}">View in AR</a>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  renderCards("All Systems");
});
