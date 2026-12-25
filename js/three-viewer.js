/* ==========================================================================
   three-viewer.js
   Builds a stylized, procedurally-generated 3D model for the selected organ,
   renders it full-screen with auto-rotate + drag/zoom controls, and overlays
   clickable AR-style hotspots that are kept in sync with the 3D scene.

   NOTE: Models are stylized low-poly representations built entirely from
   Three.js primitives (no external asset files needed), so the whole demo
   works offline and can later be swapped for real scanned/authored glTF
   models or upgraded to WebXR without touching the surrounding page code.
   ========================================================================== */

import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js";

const params = new URLSearchParams(window.location.search);
const organId = ORGANS[params.get("organ")] ? params.get("organ") : "heart";
const organ = ORGANS[organId];

/* ---------------------------------------------------------------------- */
/* Populate static page chrome (title, sidebar, nav) before the 3D setup   */
/* ---------------------------------------------------------------------- */
document.getElementById("organ-name").textContent = organ.name;
document.getElementById("organ-system-badge").textContent = organ.system;
document.title = `${organ.name} — AR Viewer | Human Anatomy Explorer`;

function fillSidebar() {
  const s = organ.sidebar;
  document.getElementById("sidebar-content").innerHTML = `
    <div class="sidebar-row"><h5>Organ Name</h5><p>${organ.name}</p></div>
    <div class="sidebar-row"><h5>Body System</h5><p>${organ.system}</p></div>
    <div class="sidebar-row"><h5>Function</h5><p>${s.function}</p></div>
    <div class="sidebar-row"><h5>Location</h5><p>${s.location}</p></div>
    <div class="sidebar-row"><h5>Average Size</h5><p>${s.size}</p></div>
    <div class="sidebar-row"><h5>Main Parts</h5><ul>${s.parts.map(p => `<li>${p}</li>`).join("")}</ul></div>
    <div class="sidebar-row"><h5>Diseases</h5><ul>${s.diseases.map(d => `<li>${d}</li>`).join("")}</ul></div>
    <div class="sidebar-row"><h5>Interesting Fact</h5><p>${s.fact}</p></div>
    <div class="sidebar-row"><h5>Importance</h5><p>${s.importance}</p></div>
  `;
}
fillSidebar();

// Previous / Next navigation
const idx = ORGAN_ORDER.indexOf(organId);
const prevId = ORGAN_ORDER[(idx - 1 + ORGAN_ORDER.length) % ORGAN_ORDER.length];
const nextId = ORGAN_ORDER[(idx + 1) % ORGAN_ORDER.length];
document.getElementById("prev-organ").href = `ar-viewer.html?organ=${prevId}`;
document.getElementById("next-organ").href = `ar-viewer.html?organ=${nextId}`;
document.getElementById("prev-organ").title = `Previous: ${ORGANS[prevId].name}`;
document.getElementById("next-organ").title = `Next: ${ORGANS[nextId].name}`;

// Sidebar toggle
const sidebar = document.getElementById("info-sidebar");
document.getElementById("sidebar-toggle").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

/* ---------------------------------------------------------------------- */
/* Three.js scene setup                                                    */
/* ---------------------------------------------------------------------- */
const stage = document.getElementById("ar-stage");
const canvas = document.getElementById("viewer-canvas");

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b1220, 0.06);

const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 100);
camera.position.set(0, 0.4, 4.2);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(stage.clientWidth, stage.clientHeight);

// Lighting: soft blue-white studio setup
scene.add(new THREE.AmbientLight(0xbcd6ff, 0.65));
const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
keyLight.position.set(3, 4, 5);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight(0x42A5F5, 0.9);
rimLight.position.set(-4, -2, -3);
scene.add(rimLight);

// Ground glow disc for depth
const glow = new THREE.Mesh(
  new THREE.CircleGeometry(2.4, 48),
  new THREE.MeshBasicMaterial({ color: 0x1565C0, transparent: true, opacity: 0.08 })
);
glow.rotation.x = -Math.PI / 2;
glow.position.y = -1.6;
scene.add(glow);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.4;
controls.minDistance = 2.2;
controls.maxDistance = 7;
controls.enablePan = false;

// Stop auto-rotate once the user takes control, resume after a pause
let userInteracting = false;
let resumeTimer = null;
controls.addEventListener("start", () => {
  userInteracting = true;
  controls.autoRotate = false;
  clearTimeout(resumeTimer);
});
controls.addEventListener("end", () => {
  userInteracting = false;
  resumeTimer = setTimeout(() => { controls.autoRotate = true; }, 3500);
});

/* ---------------------------------------------------------------------- */
/* Procedural organ builders                                               */
/* ---------------------------------------------------------------------- */

// Deterministic pseudo-noise so organic shapes look the same every load
function pseudoNoise(x, y, z) {
  return Math.sin(x * 4.1 + y * 2.3) * Math.cos(y * 3.7 + z * 1.9) * Math.sin(z * 3.1 + x * 1.4);
}

function organicBlob({ radius = 1, detail = 3, noise = 0.18, scale = [1, 1, 1], color }) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = pseudoNoise(v.x, v.y, v.z) * noise;
    v.addScaledVector(v.clone().normalize(), n);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  geo.scale(scale[0], scale[1], scale[2]);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.05 });
  return new THREE.Mesh(geo, mat);
}

function buildBrain() {
  const group = new THREE.Group();
  const brain = organicBlob({ radius: 1, detail: 3, noise: 0.14, scale: [1.05, 0.85, 1.15], color: 0xF2A6B5 });
  group.add(brain);
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.2, 0.6, 16),
    new THREE.MeshStandardMaterial({ color: 0xE58BA0, roughness: 0.5 })
  );
  stem.position.set(0, -0.75, -0.1);
  group.add(stem);
  return group;
}

function buildHeart() {
  // Lathe profile approximates a rounded, tapered heart silhouette
  const points = [];
  const profile = [
    [0.0, 1.05], [0.55, 0.95], [0.72, 0.55], [0.6, 0.05],
    [0.42, -0.4], [0.2, -0.85], [0.0, -1.15]
  ];
  profile.forEach(([r, y]) => points.push(new THREE.Vector2(r, y)));
  const geo = new THREE.LatheGeometry(points, 32);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xE4536B, roughness: 0.35, metalness: 0.08 }));
  mesh.scale.set(0.8, 0.8, 0.8);
  const group = new THREE.Group();
  group.add(mesh);
  const aorta = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.07, 12, 24, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xC7405A, roughness: 0.4 })
  );
  aorta.position.set(0, 0.85, 0);
  aorta.rotation.set(Math.PI / 2, 0, 0);
  group.add(aorta);
  return group;
}

function buildLungs() {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xF2A0A0, roughness: 0.5 });
  [-1, 1].forEach(side => {
    const lung = organicBlob({ radius: 0.75, detail: 2, noise: 0.1, scale: [0.85, 1.3, 0.75], color: 0xF2A0A0 });
    lung.position.set(side * 0.62, -0.1, 0);
    lung.rotation.z = side * 0.15;
    group.add(lung);
  });
  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.7, 16), mat);
  trachea.position.set(0, 0.75, 0);
  group.add(trachea);
  [-1, 1].forEach(side => {
    const bronchus = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.55, 12), mat);
    bronchus.position.set(side * 0.3, 0.35, 0);
    bronchus.rotation.z = side * 0.6;
    group.add(bronchus);
  });
  return group;
}

function buildLiver() {
  return organicBlob({ radius: 1, detail: 2, noise: 0.16, scale: [1.35, 0.8, 0.95], color: 0xB5651D });
}

function buildKidneys() {
  const group = new THREE.Group();
  [-1, 1].forEach(side => {
    const geo = new THREE.TorusGeometry(0.55, 0.32, 16, 32, Math.PI * 1.4);
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x8B3A3A, roughness: 0.45 }));
    mesh.position.set(side * 0.55, 0, 0);
    mesh.rotation.set(0, side > 0 ? Math.PI * 0.65 : -Math.PI * 0.35, 0);
    mesh.scale.set(0.9, 1.15, 0.9);
    group.add(mesh);
  });
  return group;
}

function buildStomach() {
  const group = new THREE.Group();
  const body = organicBlob({ radius: 0.95, detail: 2, noise: 0.1, scale: [1.1, 0.9, 0.85], color: 0xE08A5A });
  body.rotation.z = 0.4;
  group.add(body);
  const pylorus = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.24, 0.5, 16),
    new THREE.MeshStandardMaterial({ color: 0xC96C3E, roughness: 0.5 })
  );
  pylorus.position.set(0.65, -0.55, 0);
  pylorus.rotation.z = 0.9;
  group.add(pylorus);
  return group;
}

function tubeAlongCurve(curvePoints, radius, color, closed = false) {
  const curve = new THREE.CatmullRomCurve3(curvePoints, closed);
  const geo = new THREE.TubeGeometry(curve, 220, radius, 12, closed);
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.5 }));
}

function buildSmallIntestine() {
  const pts = [];
  const turns = 4.5;
  const pointsPerTurn = 24;
  const total = Math.floor(turns * pointsPerTurn);
  for (let i = 0; i <= total; i++) {
    const t = i / pointsPerTurn;
    const angle = t * Math.PI * 2;
    const radius = 0.85;
    const y = 0.9 - t * 0.42;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius * 0.6));
  }
  return tubeAlongCurve(pts, 0.16, 0xE7B38A);
}

function buildLargeIntestine() {
  const w = 1.0, h = 1.1;
  const pts = [
    new THREE.Vector3(-w, h, 0), new THREE.Vector3(w, h, 0.1),
    new THREE.Vector3(w, h * 0.2, -0.1), new THREE.Vector3(w * 0.9, -h, 0.1),
    new THREE.Vector3(-w * 0.3, -h * 1.05, 0), new THREE.Vector3(-w, -h * 0.6, 0.1),
    new THREE.Vector3(-w * 1.05, h * 0.3, -0.1), new THREE.Vector3(-w, h, 0)
  ];
  return tubeAlongCurve(pts, 0.24, 0xC97B5A, true);
}

function buildPancreas() {
  const group = new THREE.Group();
  const geo = new THREE.CylinderGeometry(0.22, 0.42, 1.9, 16);
  geo.rotateZ(Math.PI / 2);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xD9A441, roughness: 0.5 }));
  mesh.rotation.y = 0.25;
  group.add(mesh);
  return group;
}

function buildSkeleton() {
  const group = new THREE.Group();
  const boneMat = new THREE.MeshStandardMaterial({ color: 0xEDE6D6, roughness: 0.55 });

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), boneMat);
  skull.position.set(0, 1.5, 0);
  group.add(skull);

  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.7, 12), boneMat);
  spine.position.set(0, 0.55, -0.1);
  group.add(spine);

  for (let i = 0; i < 5; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.03, 8, 24, Math.PI * 1.1), boneMat);
    rib.position.set(0, 1.05 - i * 0.16, -0.1);
    rib.rotation.set(Math.PI / 2, 0, Math.PI / 2);
    group.add(rib);
  }

  const pelvis = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.12, 12, 24, Math.PI), boneMat);
  pelvis.position.set(0, -0.35, -0.05);
  pelvis.rotation.set(Math.PI / 2, 0, 0);
  group.add(pelvis);

  [-1, 1].forEach(side => {
    const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.1, 12), boneMat);
    femur.position.set(side * 0.22, -1.05, 0);
    group.add(femur);
  });

  return group;
}

const BUILDERS = {
  brain: buildBrain,
  heart: buildHeart,
  lungs: buildLungs,
  liver: buildLiver,
  kidneys: buildKidneys,
  stomach: buildStomach,
  "small-intestine": buildSmallIntestine,
  "large-intestine": buildLargeIntestine,
  pancreas: buildPancreas,
  skeleton: buildSkeleton
};

const organMesh = (BUILDERS[organId] || buildHeart)();
organMesh.position.y = organId === "skeleton" ? -0.2 : 0;
scene.add(organMesh);

/* ---------------------------------------------------------------------- */
/* Hotspots: 3D anchor points projected into 2D screen-space overlay divs  */
/* ---------------------------------------------------------------------- */
const hotspotLayer = document.getElementById("hotspot-layer");
const popupLayer = document.getElementById("popup-layer");
let activePopup = null;

const hotspotEls = organ.tags.map((tag, i) => {
  const el = document.createElement("button");
  el.className = "hotspot";
  el.type = "button";
  el.dataset.num = i + 1;
  el.setAttribute("aria-label", `Show info about ${tag.title}`);
  hotspotLayer.appendChild(el);

  const popup = document.createElement("div");
  popup.className = "hotspot-popup";
  popup.innerHTML = `
    <button class="popup-close" aria-label="Close">✕</button>
    <h4><span aria-hidden="true">${tag.icon}</span> ${tag.title}</h4>
    <p>${tag.text}</p>
  `;
  popupLayer.appendChild(popup);

  function togglePopup() {
    if (activePopup && activePopup !== popup) activePopup.classList.remove("visible");
    popup.classList.toggle("visible");
    activePopup = popup.classList.contains("visible") ? popup : null;
  }
  el.addEventListener("click", togglePopup);
  popup.querySelector(".popup-close").addEventListener("click", () => {
    popup.classList.remove("visible");
    activePopup = null;
  });

  return { el, popup, worldPos: new THREE.Vector3(tag.pos.x, tag.pos.y, tag.pos.z) };
});

const vector = new THREE.Vector3();
function updateHotspots() {
  hotspotEls.forEach(({ el, popup, worldPos }) => {
    vector.copy(worldPos).applyMatrix4(organMesh.matrixWorld).project(camera);
    const x = (vector.x * 0.5 + 0.5) * stage.clientWidth;
    const y = (-vector.y * 0.5 + 0.5) * stage.clientHeight;
    const behind = vector.z > 1;
    el.style.display = behind ? "none" : "block";
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;
    if (behind) popup.classList.remove("visible");
  });
}

/* ---------------------------------------------------------------------- */
/* Resize + render loop                                                    */
/* ---------------------------------------------------------------------- */
function onResize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener("resize", onResize);

const loadingEl = document.getElementById("viewer-loading");
let firstFrame = true;

function animate() {
  requestAnimationFrame(animate);
  organMesh.rotation.y += userInteracting ? 0 : 0; // rotation handled by OrbitControls autoRotate
  controls.update();
  updateHotspots();
  renderer.render(scene, camera);
  if (firstFrame) {
    firstFrame = false;
    loadingEl.style.opacity = "0";
    setTimeout(() => loadingEl.style.display = "none", 400);
  }
}
animate();
