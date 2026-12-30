// TIMELOCK · 零号实验室 — single-player 3D FPS puzzle (three.js r160, no build step)
import * as THREE from './three.module.js';
import { SFX } from './audio.js';
import { createTitleScene } from './titleScene.js?v=02';
import {
  createSharedTextures, makeFloorMaterial, makeWallMaterial, makeHazardMaterial,
  makeSignPlane, makeSignMaterial, glowSprite, makeDustPoints,
} from './gfx.js?v=02';
import * as ART from './art.js';
import { installSurfaces } from './surfaces.js';
import { createFilm } from './film.js';
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js';

// ============================================================================
// 0. Constants / utilities / DOM
// ============================================================================
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));
const TAU = Math.PI * 2;
const DEG = Math.PI / 180;
const UP = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

const EYE = 1.62;
const P_RADIUS = 0.36;
const P_HEIGHT = 1.78;
const GRAVITY = 24;
const JUMP_V = 7.6;
const WALK_SPEED = 5.4;
const SPRINT_SPEED = 8.4;
const MAX_NAILS = 2;
const MAG_SIZE = 12;
const RELOAD_TIME = 1.15;
const SAVE_KEY = 'timelock_lab0_save_v1';
const CP_MAX = 5;
const CP_POS = [
  { x: 0, z: 12.5, yaw: 0, label: '训练区' },
  { x: 0, z: 2.2, yaw: 0, label: '冷却风道' },
  { x: 0, z: -8.0, yaw: 0, label: '守卫区' },
  { x: 0, z: -22.5, yaw: 0, label: '量子井' },
  { x: 0, z: -39.5, yaw: 0, label: '光学阵列' },
  { x: 0, z: -49.7, yaw: 0, label: '零号机库' },
];

const UI = {
  canvas: $('gl'),
  bootError: $('bootError'),
  bootErrorMsg: $('bootErrorMsg'),
  hud: $('hud'),
  objective: $('objective'),
  area: $('area'),
  cpInfo: $('cpInfo'),
  bossBar: $('bossBar'),
  bossHpText: $('bossHpText'),
  bossSegs: Array.from(document.querySelectorAll('.boss-track i')),
  toast: $('toast'),
  hint: $('hint'),
  prompt: $('prompt'),
  lockHint: $('lockHint'),
  hpFill: $('hpFill'),
  hpNum: $('hpNum'),
  hpTrack: document.querySelector('.hp-track'),
  nails: Array.from(document.querySelectorAll('#nails i')),
  nailInfo: $('nailInfo'),
  ammo: $('ammo'),
  reloadTip: $('reloadTip'),
  hitmark: $('hitmark'),
  crosshair: $('crosshair'),
  dmg: $('dmg'),
  freezeTint: $('freezeTint'),
  menu: $('menu'),
  btnStart: $('btnStart'),
  btnStartText: $('btnStartText'),
  btnReset: $('btnReset'),
  pause: $('pause'),
  pauseInfo: $('pauseInfo'),
  btnResume: $('btnResume'),
  btnRestart: $('btnRestart'),
  btnMenu: $('btnMenu'),
  death: $('death'),
  btnRespawn: $('btnRespawn'),
  victory: $('victory'),
  victoryStats: $('victoryStats'),
  btnAgain: $('btnAgain'),
  btnVictoryMenu: $('btnVictoryMenu'),
};

function showBootError(msg) {
  if (!UI.bootError) return;
  if (msg && UI.bootErrorMsg) UI.bootErrorMsg.textContent = msg;
  UI.bootError.classList.remove('hidden');
}

// ============================================================================
// 1. State
// ============================================================================
const sfx = new SFX();

const state = {
  screen: 'menu',       // menu | playing | paused | dead | victory
  locked: false,
  cp: 0,
  deaths: 0,
  playTime: 0,
  worldTime: 0,
  victory: false,
};

const flags = {
  tutorialTargets: 0,
  tutorialDroneDead: false,
  tutorialDoorOpen: false,
  arenaActive: false,
  enemiesCleared: false,
  laserSolved: false,
  bossStarted: false,
  bossActive: false,
};

const player = {
  pos: new THREE.Vector3(0, 0, 12.5),
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  grounded: true,
  groundedOn: null,
  health: 100,
  ammo: MAG_SIZE,
  reloading: false,
  reloadT: 0,
  lastHurt: -99,
};

const keys = new Set();
let yawPitchDirty = false;

// transient visual state
let hurtFlash = 0;
let shake = 0;
let landT = 0;
let crossKickT = 0;
let hitmarkTimer = 0;
let muzzleT = 0;
let muzzleIsFreeze = false;
let weaponRecoil = 0;
let weaponFreezeKick = 0;
let swayX = 0;
let swayY = 0;
let mouseSwayX = 0;
let mouseSwayY = 0;
let bobPhase = 0;
let bobAmp = 0;
let deathTimer = 0;
let toastTimer = 0;
let hintTimer = 0;
let promptCache = '';
let toastCache = '';
let lastToastKey = '';
let lastToastTime = -99;
let debugHold = false;
let victoryT = 0;
let titleTime = 0;
let lastFrame = performance.now();

// ============================================================================
// 2. Renderer / scenes
// ============================================================================
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({
    canvas: UI.canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false,
    stencil: false,
  });
} catch (err) {
  renderer = null;
}
if (!renderer) {
  showBootError('当前浏览器无法创建 WebGL 上下文。请开启硬件加速，或换用最新版 Chrome / Edge 打开。');
  throw new Error('WebGL context unavailable');
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const title = createTitleScene();
const renderFilm = createFilm(renderer);
title.resize(window.innerWidth, window.innerHeight);

const gameScene = new THREE.Scene();
gameScene.background = new THREE.Color(0x02070d);
gameScene.fog = new THREE.FogExp2(0x030b14, 0.015);

const camera = new THREE.PerspectiveCamera(72, window.innerWidth / Math.max(1, window.innerHeight), 0.04, 190);
camera.rotation.order = 'YXZ';
gameScene.add(camera);

// ============================================================================
// 3. Materials / textures
// ============================================================================
const T = createSharedTextures();

const PICK_MAT = new THREE.MeshBasicMaterial({
  transparent: true, opacity: 0, depthWrite: false, colorWrite: false, side: THREE.DoubleSide,
});

function stdMat(color, metalness = 0.75, roughness = 0.38, emissive = 0x000000, ei = 0) {
  const m = new THREE.MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity: ei });
  const metallic = metalness >= 0.35 && ei < 1.2;
  m.envMapIntensity = metallic ? 0.85 : 0.4;
  if (metallic) m.userData.surface = 'metal';
  return m;
}

const MAT = {
  metalDark: stdMat(0x111923, 0.85, 0.42, 0x02070c, 0.5),
  metalMid: stdMat(0x243342, 0.8, 0.36, 0x050d14, 0.55),
  metalLight: stdMat(0x5b7184, 0.9, 0.28, 0x08131c, 0.5),
  steel: stdMat(0xa9bac8, 1.0, 0.18, 0x0c1a22, 0.5),
  darkCable: stdMat(0x080d12, 0.2, 0.85),
  cyanEdge: new THREE.MeshBasicMaterial({ color: 0x66f2ff, toneMapped: false }),
  cyanDim: new THREE.MeshBasicMaterial({ color: 0x1b8fae, toneMapped: false }),
  whiteEdge: new THREE.MeshBasicMaterial({ color: 0xd9f8ff, toneMapped: false }),
  amberEdge: new THREE.MeshBasicMaterial({ color: 0xffb24a, toneMapped: false }),
  amberDim: new THREE.MeshBasicMaterial({ color: 0x9a5a18, toneMapped: false }),
  redEdge: new THREE.MeshBasicMaterial({ color: 0xff4b36, toneMapped: false }),
  redDim: new THREE.MeshBasicMaterial({ color: 0x7a1f18, toneMapped: false }),
  greenEdge: new THREE.MeshBasicMaterial({ color: 0x7dffc0, toneMapped: false }),
  violetEdge: new THREE.MeshBasicMaterial({ color: 0xb59aff, toneMapped: false }),
  ice: new THREE.MeshBasicMaterial({
    color: 0x86f2ff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
  }),
  iceLine: new THREE.LineBasicMaterial({
    color: 0xb8fbff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  }),
};

// ============================================================================
// 4. World registries & generic helpers
// ============================================================================
const solids = [];
const worldHits = [];
let entityHits = [];
let crateList = [];

let tutorialDoor = null;
let bossDoor = null;
let consoleObj = null;
let fan = null;
let tutorialTargets = [];
let enemies = [];
let platformA = null;
let platformB = null;
let mirrors = [];
let laserGroup = null;
let laserSegments = [];
let laserSprites = [];
let receiverObj = null;
let emitterObj = null;
let boss = null;
let bossEntity = null;
const bossMissiles = [];
const enemyBolts = [];
const frozen = [];
let tutorialLights = [];
let coreLightRefs = {};
let shadowDir = null;
let gameDust = null;
let windPoints = null;
let windPositions = null;
let windData = [];

function boxCollider(x0, x1, y0, y1, z0, z1, owner = null) {
  const c = { minX: x0, maxX: x1, minY: y0, maxY: y1, minZ: z0, maxZ: z1, enabled: true, owner };
  solids.push(c);
  return c;
}

function addSolidBox(w, h, d, x, y, z, mat, opt = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = !!opt.cast;
  mesh.receiveShadow = !!opt.receive;
  gameScene.add(mesh);
  if (opt.hit !== false) worldHits.push(mesh);
  if (opt.collide !== false) {
    const c = boxCollider(x - w / 2, x + w / 2, y - h / 2, y + h / 2, z - d / 2, z + d / 2, null);
    mesh.userData.solid = c;
  }
  return mesh;
}

function addFloorSlab(x0, x1, z0, z1, opt = {}) {
  const w = x1 - x0, d = z1 - z0;
  const mat = makeFloorMaterial(T, w, d, opt);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.4, d), mat);
  mesh.position.set((x0 + x1) / 2, -0.2, (z0 + z1) / 2);
  mesh.receiveShadow = true;
  gameScene.add(mesh);
  worldHits.push(mesh);
  boxCollider(x0, x1, -0.4, 0, z0, z1);
  return mesh;
}

function addWall(x0, x1, z0, z1, h, opt = {}) {
  const w = Math.abs(x1 - x0), d = Math.abs(z1 - z0);
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const y0 = opt.y0 ?? 0;
  const mat = makeWallMaterial(T, Math.max(w, d), h, opt);
  const mesh = addSolidBox(w, h, d, cx, y0 + h / 2, cz, mat, {
    collide: opt.collide !== false,
    hit: opt.hit !== false,
    receive: true,
    cast: false,
  });
  return mesh;
}

function addCeiling(x0, x1, z0, z1, y, opt = {}) {
  const w = x1 - x0, d = z1 - z0;
  const mat = makeWallMaterial(T, Math.max(w, d), Math.max(w, d), {
    color: opt.color ?? 0x52677a, metalness: 0.45, roughness: 0.7, emissive: 0x030a11, emissiveIntensity: 0.8,
  });
  const mesh = addSolidBox(w, 0.25, d, (x0 + x1) / 2, y + 0.125, (z0 + z1) / 2, mat, { collide: false, hit: true });
  return mesh;
}

function addDecoBox(w, h, d, x, y, z, mat, ry = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  gameScene.add(mesh);
  return mesh;
}

function addCylinderBetween(a, b, radius, mat, radial = 10, hit = false) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radial, 1), mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
  gameScene.add(mesh);
  if (hit) worldHits.push(mesh);
  return mesh;
}

function addLightStrip(x, y, z, w, h, d, mat, glow = 0) {
  const m = addDecoBox(w, h, d, x, y, z, mat);
  if (glow > 0) {
    // restrained bloom: fixtures carry the glow now, strips only add a faint halo
    const s = glowSprite(T, mat.color.getHex(), glow * 0.78, 0.15);
    s.position.set(x, y, z);
    gameScene.add(s);
  }
  return m;
}

function addSignAt(desc, x, y, z, w, h, rotY) {
  const sign = makeSignPlane(desc, w, h);
  sign.position.set(x, y, z);
  sign.rotation.y = rotY;
  gameScene.add(sign);
  return sign;
}

function addCrate(x, z, size = 1.4, height = 1.3, rot = 0) {
  const mat = stdMat(0x263440, 0.72, 0.48, 0x071018, 0.5);
  const mesh = addSolidBox(size, height, size, x, height / 2, z, mat, { cast: true, receive: true });
  mesh.rotation.y = rot;
  // hazard band
  const band = addDecoBox(size * 1.02, 0.18, size * 1.02, x, height * 0.72, z, makeHazardMaterial(T, 2, 1, { emissiveIntensity: 0.2 }), rot);
  band.castShadow = false;
  // corner frames
  const frameMat = MAT.metalDark;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = x + Math.cos(rot) * sx * size * 0.5 - Math.sin(rot) * sz * size * 0.5;
      const fz = z + Math.sin(rot) * sx * size * 0.5 + Math.cos(rot) * sz * size * 0.5;
      addDecoBox(0.09, height + 0.04, 0.09, fx, height / 2, fz, frameMat);
    }
  }
  addDecoBox(0.24, 0.05, 0.02, x, height * 0.86, z + size / 2 + 0.012, MAT.amberEdge, rot);
  crateList.push(mesh);
  return mesh;
}

// ============================================================================
// 5. Lighting
// ============================================================================
function addPointLight(color, intensity, distance, x, y, z, decay = 2) {
  const l = new THREE.PointLight(color, intensity, distance, decay);
  l.position.set(x, y, z);
  gameScene.add(l);
  return l;
}

function buildLighting() {
  // Base ambient is intentionally modest: the PMREM environment + local practicals carry mid-tones,
  // while shadowed areas keep a cool, readable floor instead of crushing to black.
  gameScene.add(new THREE.HemisphereLight(0x7ea6d0, 0x070a0f, 0.62));

  const dir = new THREE.DirectionalLight(0xc6dcf5, 2.15);
  dir.position.set(8, 18, 8);
  dir.castShadow = true;
  dir.shadow.mapSize.set(2048, 2048);
  dir.shadow.camera.left = -13;
  dir.shadow.camera.right = 13;
  dir.shadow.camera.top = 13;
  dir.shadow.camera.bottom = -13;
  dir.shadow.camera.near = 1;
  dir.shadow.camera.far = 50;
  dir.shadow.bias = -0.00045;
  dir.shadow.normalBias = 0.025;
  gameScene.add(dir);
  gameScene.add(dir.target);
  shadowDir = dir;

  // low warm counter-light for form separation and a hint of amber on steel edges
  const rim = new THREE.DirectionalLight(0xffa66b, 0.34);
  rim.position.set(-8, 7, -12);
  rim.target.position.set(0, 0, 8);
  gameScene.add(rim, rim.target);

  tutorialLights = [
    addPointLight(0xa9dcff, 76, 22, 0, 4.65, 9.4, 2),
    addPointLight(0xffb877, 44, 15, 0, 3.5, 5.1, 2),
  ];
  // corridor (amber at the entrance, cold light beyond the big fan)
  addPointLight(0xffb060, 42, 14, 0, 3.9, 2.6, 2);
  addPointLight(0x6fdcff, 56, 16, 0, 3.9, -4.2, 2);
  // arena
  addPointLight(0x69d6ff, 100, 27, 0, 4.7, -14.6, 2);
  addPointLight(0x86ddff, 38, 18, 0, 4.7, -9.4, 2);
  addPointLight(0xff8d4a, 44, 18, 0, 4.7, -20.6, 2);
  // abyss
  addPointLight(0x58b8ff, 82, 30, 0, 5.8, -31.0, 2);
  // mirror room
  addPointLight(0xa98cff, 62, 22, 0, 4.8, -42.5, 2);
  addPointLight(0x5fdcff, 24, 14, 0, 4.7, -40.4, 2);
  // boss arena
  addPointLight(0xff8a55, 118, 34, 0, 7.8, -60.6, 2);
  addPointLight(0x8bdcff, 58, 24, 0, 5.2, -50.8, 2);
  addPointLight(0xff5a3a, 42, 20, 0, 6.8, -67.2, 2);
  // weapon fill (keeps the hero pistol readable in dark corners)
  const fill = addPointLight(0xcfe6ff, 0.78, 4.2, 0, 0, 0);
  fill.position.set(0.12, 0.22, 0.3);
  camera.add(fill);
}

// ============================================================================
// 6. Lab architecture
// ============================================================================
function createDoor({ x, y, z, w, h, d, accent, label = '01' }) {
  const P = ART.getArtPalette(T);
  const group = new THREE.Group();
  group.position.set(x, y, z);
  const panelMat = stdMat(0x2b3844, 0.72, 0.4, 0x050b11, 0.35);
  const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), panelMat);
  panel.castShadow = true;
  panel.receiveShadow = true;
  group.add(panel);
  worldHits.push(panel); // only the base slab joins bullet raycasts; the layered detail is visual only

  const batch = new ART.DecorBatch();
  for (const s of [-1, 1]) {
    // stepped, chamfered armour leaves on both faces
    ART.addArmorPlate(group, P.armorLight, { w: w * 0.86, h: h * 0.8, d: 0.055, bevel: 0.022, cut: 0.05, x: 0, y: 0.03, z: s * (d / 2 + 0.032), ry: s > 0 ? 0 : Math.PI });
    ART.addArmorPlate(group, P.armor, { w: w * 0.56, h: h * 0.56, d: 0.045, bevel: 0.018, cut: 0.04, x: 0, y: 0.03, z: s * (d / 2 + 0.072), ry: s > 0 ? 0 : Math.PI });
    batch.box(P.hazard, 0, h * 0.3, s * (d / 2 + 0.066), w * 0.68, h * 0.085, 0.028);
    batch.box(P.hazard, 0, -h * 0.3, s * (d / 2 + 0.066), w * 0.68, h * 0.085, 0.028);
    for (const sx of [-w * 0.445, w * 0.445]) {
      batch.box(P.gunmetal, sx, 0, s * (d / 2 + 0.07), w * 0.055, h * 0.88, 0.08);
      batch.box(accent, sx * 0.9, 0, s * (d / 2 + 0.114), w * 0.017, h * 0.62, 0.028);
    }
    for (const sy of [-h * 0.42, h * 0.42]) {
      for (const sx of [-w * 0.36, -w * 0.18, w * 0.18, w * 0.36]) {
        batch.cyl(P.steel, sx, sy, s * (d / 2 + 0.045), sx, sy, s * (d / 2 + 0.092), 0.034);
      }
    }
    for (const k of [-1, 1]) batch.box(P.gunmetal, k * w * 0.27, 0, s * (d / 2 + 0.098), w * 0.035, h * 0.36, 0.035, 0, 0, k * 0.55);
    // central lock block + status pip
    batch.box(P.deeper, 0, -h * 0.03, s * (d / 2 + 0.096), w * 0.16, h * 0.13, 0.02);
    batch.box(accent, 0, -h * 0.03, s * (d / 2 + 0.109), w * 0.075, h * 0.035, 0.022);
    batch.box(P.steel, 0, -h * 0.03, s * (d / 2 + 0.115), w * 0.03, h * 0.01, 0.014);
    batch.cyl(P.gunmetal, 0, h * 0.0, s * (d / 2 + 0.03), 0, h * 0.0, s * (d / 2 + 0.13), 0.085);
  }
  for (const sx of [-w * 0.47, w * 0.47]) {
    for (const sy of [-h * 0.455, 0, h * 0.455]) batch.box(P.armorLight, sx, sy, 0, w * 0.045, h * 0.11, d * 1.16);
  }
  batch.build(group, { name: 'door-detail', castShadow: false, receiveShadow: true });

  const labMat = ART.makeStencilMaterial(label, { color: '204,218,226', opacity: 0.34, aspect: (w * 0.44) / (h * 0.17), weight: 900, worn: 0.55, spacing: 0.05 });
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.44, h * 0.17), labMat);
    m.position.set(0, h * 0.15, s * (d / 2 + 0.102));
    m.rotation.y = s > 0 ? 0 : Math.PI;
    m.renderOrder = 2;
    group.add(m);
  }
  const halo = glowSprite(T, accent.color.getHex(), 1.8, 0.1);
  halo.position.set(0, 0.1, d / 2 + 0.15);
  group.add(halo);

  gameScene.add(group);
  const collider = boxCollider(x - w / 2, x + w / 2, y - h / 2, y + h / 2, z - d / 2, z + d / 2);
  return { group, panel, collider, open: false, amount: 0, baseY: y, travel: h + 0.15, x, y, z, w, h };
}

function setDoorOpen(door, open, instant = false) {
  if (!door) return;
  door.open = open;
  door.collider.enabled = !open;
  if (instant) {
    door.amount = open ? door.travel : 0;
    door.group.position.y = door.baseY + door.amount;
  }
}

function updateDoors(dt) {
  for (const d of [tutorialDoor, bossDoor]) {
    if (!d) continue;
    const target = d.open ? d.travel : 0;
    d.amount = damp(d.amount, target, 5.2, dt);
    d.group.position.y = d.baseY + d.amount;
  }
}

function buildLab() {
  // ---------------------------------------------------------------- tutorial
  addFloorSlab(-7, 7, 4, 15, { color: 0xdfeaf5, emissiveIntensity: 0.6 });
  addWall(-7.15, 7.15, 15.0, 15.3, 5.4);
  addWall(-7.3, -7.0, 4, 15, 5.4);
  addWall(7.0, 7.3, 4, 15, 5.4);
  addWall(-7.0, -1.5, 3.85, 4.15, 5.4);
  addWall(1.5, 7.0, 3.85, 4.15, 5.4);
  addSolidBox(3.0, 1.8, 0.3, 0, 4.5, 4.0, makeWallMaterial(T, 3, 1.8), { collide: false, hit: true, receive: true });
  addCeiling(-7.0, 7.0, 4.0, 15.0, 5.4);

  addSignAt({ title: '零号实验室', sub: 'LAB ZERO · TRAINING SECTOR', accent: '#6ff3ff' }, 0, 3.65, 14.84, 5.8, 1.45, Math.PI);
  addSignAt({ title: '停摆协议', sub: 'TIMELOCK PROTOCOL · 00', accent: '#ffb057' }, -6.84, 3.45, 9.8, 3.8, 0.95, Math.PI / 2);
  addSignAt({ title: '训练区', sub: 'TRAINING', accent: '#6ff3ff' }, 6.84, 3.35, 9.8, 3.4, 0.85, -Math.PI / 2);

  for (const z of [6.4, 9.5, 12.6]) {
    addLightStrip(-6.985, 3.3, z, 0.05, 2.4, 0.12, MAT.cyanEdge);
    addLightStrip(6.985, 3.3, z + 1.0, 0.05, 2.4, 0.12, MAT.amberEdge);
  }
  for (const z of [14.985]) {
    addLightStrip(-3.4, 3.3, z, 0.12, 2.4, 0.05, MAT.cyanDim);
    addLightStrip(3.4, 3.3, z, 0.12, 2.4, 0.05, MAT.cyanDim);
  }
  // ceiling light bars are now real suspended fixtures added by the art pass (art.js)
  addCylinderBetween(new THREE.Vector3(-6.8, 4.55, 4.4), new THREE.Vector3(-6.8, 4.55, 14.7), 0.075, MAT.metalLight, 10);
  addCylinderBetween(new THREE.Vector3(-6.62, 4.82, 4.4), new THREE.Vector3(-6.62, 4.82, 14.7), 0.045, MAT.darkCable, 8);
  addCylinderBetween(new THREE.Vector3(6.8, 4.5, 4.4), new THREE.Vector3(6.8, 4.5, 14.7), 0.09, MAT.metalMid, 10);
  // floor lane accents
  addDecoBox(0.05, 0.02, 10.4, -4.7, 0.012, 9.5, MAT.cyanDim);
  addDecoBox(0.05, 0.02, 10.4, 4.7, 0.012, 9.5, MAT.cyanDim);
  for (let i = 0; i < 5; i++) {
    addDecoBox(0.7, 0.02, 0.07, 0, 0.012, 13.2 - i * 1.5, MAT.cyanDim);
  }

  // tutorial door frame + door
  addDecoBox(0.3, 3.76, 0.52, -1.62, 1.88, 4.0, MAT.metalMid);
  addDecoBox(0.3, 3.76, 0.52, 1.62, 1.88, 4.0, MAT.metalMid);
  addDecoBox(0.055, 3.4, 0.08, -1.44, 1.8, 3.74, MAT.cyanEdge);
  addDecoBox(0.055, 3.4, 0.08, 1.44, 1.8, 3.74, MAT.cyanEdge);
  tutorialDoor = createDoor({ x: 0, y: 1.8, z: 4.0, w: 3.0, h: 3.6, d: 0.22, accent: MAT.cyanEdge, label: '01' });
  setDoorOpen(tutorialDoor, false, true);

  // tutorial crates
  addCrate(-5.3, 8.9, 1.5, 1.35, 0.12);
  addCrate(5.4, 6.2, 1.25, 1.15, -0.1);
  addCrate(-5.9, 12.2, 1.2, 1.1, 0.25);

  // tutorial console
  addSolidBox(0.95, 1.0, 0.6, 2.9, 0.5, 5.0, MAT.metalMid, { cast: true, receive: true });
  addDecoBox(1.02, 0.08, 0.68, 2.9, 1.02, 5.0, MAT.metalLight);
  addDecoBox(0.86, 0.5, 0.06, 2.9, 1.3, 5.14, stdMat(0x0a131b, 0.6, 0.35, 0x041018, 0.6));
  const cLocked = makeSignPlane({ title: '训练闸门', sub: 'LOCKED · 0 / 3', accent: '#ffb057', danger: true }, 0.82, 0.42);
  cLocked.position.set(2.9, 1.335, 5.18);
  cLocked.rotation.x = -0.5;
  gameScene.add(cLocked);
  const cReady = makeSignPlane({ title: '训练闸门', sub: 'READY · PRESS E', accent: '#6ff3ff' }, 0.82, 0.42);
  cReady.position.set(2.9, 1.335, 5.181);
  cReady.rotation.x = -0.5;
  cReady.visible = false;
  gameScene.add(cReady);
  const cGlow = glowSprite(T, 0xffb057, 1.6, 0.35);
  cGlow.position.set(2.9, 1.14, 5.36);
  gameScene.add(cGlow);
  consoleObj = { pos: new THREE.Vector3(2.9, 0, 5.0), ready: false, locked: cLocked, readyScreen: cReady, glow: cGlow };

  // ---------------------------------------------------------------- corridor
  addFloorSlab(-2.8, 2.8, -6, 4, { color: 0xd5e2ef, emissiveIntensity: 0.55 });
  addWall(-3.1, -2.8, -6, 4, 5.0);
  addWall(2.8, 3.1, -6, 4, 5.0);
  addCeiling(-2.8, 2.8, -6, 4, 5.0);
  addSignAt({ title: '冷却风道', sub: 'THERMAL DUCT · FREEZE THE FAN', accent: '#6ff3ff' }, -2.78, 3.35, 2.25, 3.0, 0.8, Math.PI / 2);
  for (const z of [2.5, -1.0, -4.4]) {
    addLightStrip(-2.775, 2.6, z, 0.04, 2.1, 0.1, z > 0 ? MAT.amberEdge : MAT.cyanEdge);
    addLightStrip(2.775, 2.6, z - 0.8, 0.04, 2.1, 0.1, z > 0 ? MAT.amberDim : MAT.cyanDim);
  }
  addDecoBox(0.06, 0.02, 9.4, -2.48, 0.012, -1.0, MAT.amberDim);
  addDecoBox(0.06, 0.02, 9.4, 2.48, 0.012, -1.0, MAT.amberDim);
  addCylinderBetween(new THREE.Vector3(-2.6, 4.62, -5.6), new THREE.Vector3(-2.6, 4.62, 3.7), 0.07, MAT.metalLight, 10);
  addCylinderBetween(new THREE.Vector3(2.6, 4.68, -5.6), new THREE.Vector3(2.6, 4.68, 3.7), 0.055, MAT.metalMid, 8);

  // ---------------------------------------------------------------- arena
  addFloorSlab(-8, 8, -24, -6, { color: 0xdae7f4, emissiveIntensity: 0.55 });
  addWall(-8.3, -8.0, -24, -6, 5.8);
  addWall(8.0, 8.3, -24, -6, 5.8);
  addWall(-8.0, -2.8, -6.15, -5.85, 5.8);
  addWall(2.8, 8.0, -6.15, -5.85, 5.8);
  addSolidBox(5.6, 1.6, 0.3, 0, 5.0, -6.0, makeWallMaterial(T, 5.6, 1.6), { collide: false, hit: true, receive: true });
  addCeiling(-8, 8, -24, -6, 5.8);

  addSignAt({ title: '守卫区', sub: 'SECURITY CHECKPOINT', accent: '#ffb057' }, -7.84, 3.5, -15.0, 4.6, 1.15, Math.PI / 2);
  addSignAt({ title: '冻结后击碎', sub: 'FREEZE · THEN SHATTER', accent: '#ffb057', danger: true }, 7.84, 3.5, -11.2, 4.4, 1.1, -Math.PI / 2);
  addSignAt({ title: 'T-0', sub: 'CONTAINMENT LEVEL 3', accent: '#6ff3ff' }, 7.84, 3.5, -18.6, 3.8, 0.95, -Math.PI / 2);
  for (const z of [-8.4, -12.6, -16.8, -21.0]) {
    addLightStrip(-7.985, 2.9, z, 0.05, 2.6, 0.13, MAT.cyanEdge);
    addLightStrip(7.985, 2.9, z - 1.1, 0.05, 2.6, 0.13, MAT.amberEdge);
  }
  addCylinderBetween(new THREE.Vector3(-7.75, 4.75, -23.2), new THREE.Vector3(-7.75, 4.75, -6.7), 0.085, MAT.metalMid, 10);
  addCylinderBetween(new THREE.Vector3(-7.52, 5.05, -23.2), new THREE.Vector3(-7.52, 5.05, -6.7), 0.045, MAT.darkCable, 8);
  addCylinderBetween(new THREE.Vector3(7.75, 4.75, -23.2), new THREE.Vector3(7.75, 4.75, -6.7), 0.085, MAT.metalMid, 10);
  addCylinderBetween(new THREE.Vector3(7.52, 5.05, -23.2), new THREE.Vector3(7.52, 5.05, -6.7), 0.045, MAT.darkCable, 8);
  // floor guidance chevrons
  for (let i = 0; i < 5; i++) {
    addDecoBox(1.1, 0.02, 0.09, 0, 0.012, -9.4 - i * 2.5, MAT.cyanDim);
  }
  // arena crates
  addCrate(-5.4, -11.6, 1.7, 1.45, 0.12);
  addCrate(5.35, -13.4, 1.45, 1.3, -0.15);
  addCrate(-4.9, -19.6, 1.55, 1.35, 0.2);
  addCrate(4.7, -21.0, 1.35, 1.25, -0.1);
  // hazard lip at abyss edge
  addDecoBox(16, 0.03, 0.2, 0, 0.015, -23.86, makeHazardMaterial(T, 12, 1, { emissiveIntensity: 0.3 }));

  // ---------------------------------------------------------------- abyss
  addWall(-8.3, -8.0, -38, -24, 15.4, { y0: -8 });
  addWall(8.0, 8.3, -38, -24, 15.4, { y0: -8 });
  addCeiling(-8, 8, -38, -24, 7.4, { color: 0x2e3f50 });
  addSignAt({ title: '量子井', sub: 'QUANTUM WELL · USE THE PLATFORMS', accent: '#6ff3ff' }, -7.84, 3.9, -27.0, 4.2, 1.05, Math.PI / 2);
  addSignAt({ title: '深渊', sub: 'DATA ABYSS · NO FLOOR', accent: '#ffb057', danger: true }, 7.84, 4.3, -31.0, 3.8, 0.95, -Math.PI / 2);
  for (const z of [-26.5, -29.5, -32.5, -35.5]) {
    addLightStrip(-7.985, 2.2, z, 0.05, 2.8, 0.12, MAT.cyanEdge);
    addLightStrip(7.985, 2.2, z, 0.05, 2.8, 0.12, MAT.amberEdge);
  }
  addCylinderBetween(new THREE.Vector3(-7.75, 5.5, -37.4), new THREE.Vector3(-7.75, 5.5, -24.6), 0.09, MAT.metalMid, 10);
  addCylinderBetween(new THREE.Vector3(7.75, 5.5, -37.4), new THREE.Vector3(7.75, 5.5, -24.6), 0.09, MAT.metalMid, 10);
  addDecoBox(16, 0.03, 0.2, 0, 0.015, -38.08, makeHazardMaterial(T, 12, 1, { emissiveIntensity: 0.3 }));
  // pit energy glow
  const pitMat = new THREE.MeshBasicMaterial({
    color: 0x0f5d86, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
  });
  const pit = new THREE.Mesh(new THREE.PlaneGeometry(15.6, 13.6), pitMat);
  pit.rotation.x = -Math.PI / 2;
  pit.position.set(0, -7.7, -31);
  gameScene.add(pit);
  const pitGlow = glowSprite(T, 0x2c9bd6, 15, 0.28);
  pitGlow.position.set(0, -6.6, -31);
  gameScene.add(pitGlow);
  const pitGlow2 = glowSprite(T, 0x37d9ff, 7, 0.2);
  pitGlow2.position.set(0, -4.6, -31);
  gameScene.add(pitGlow2);
  coreLightRefs.pitGlow = pitGlow;
  // static mid island (2.0 deep so both platform transfers are forgiving)
  const islandMat = makeFloorMaterial(T, 3.2, 2.0, { color: 0xd4e6f2, emissiveIntensity: 0.7 });
  const island = addSolidBox(3.2, 0.4, 2.0, 0, -0.2, -31.7, islandMat, { cast: true, receive: true });
  addDecoBox(3.24, 0.03, 0.08, 0, 0.015, -30.72, MAT.cyanEdge);
  addDecoBox(3.24, 0.03, 0.08, 0, 0.015, -32.68, MAT.cyanEdge);
  addDecoBox(0.08, 0.03, 1.96, -1.58, 0.015, -31.7, MAT.cyanEdge);
  addDecoBox(0.08, 0.03, 1.96, 1.58, 0.015, -31.7, MAT.cyanEdge);
  const isGlow = glowSprite(T, 0x3fd4ff, 2.6, 0.25);
  isGlow.position.set(0, -0.55, -31.7);
  gameScene.add(isGlow);
  addDecoBox(1.6, 0.06, 0.95, 0, -0.45, -31.7, MAT.metalDark);

  // ---------------------------------------------------------------- mirror room
  addFloorSlab(-8, 8, -47, -38, { color: 0xdfe4f2, emissiveIntensity: 0.55 });
  addWall(-8.3, -8.0, -47, -38, 5.8);
  addWall(8.0, 8.3, -47, -38, 5.8);
  addWall(-8.0, -1.6, -47.15, -46.85, 5.8);
  addWall(1.6, 8.0, -47.15, -46.85, 5.8);
  addSolidBox(3.2, 2.2, 0.3, 0, 4.7, -47.0, makeWallMaterial(T, 3.2, 2.2), { collide: false, hit: true, receive: true });
  addCeiling(-8, 8, -47, -38, 5.8);

  addSignAt({ title: '光学阵列', sub: 'OPTICAL ARRAY · ALIGN THE BEAM', accent: '#b59aff' }, -7.84, 3.45, -42.6, 4.8, 1.2, Math.PI / 2);
  addSignAt({ title: '旋转反射镜', sub: 'PRESS E TO ROTATE 90°', accent: '#b59aff' }, 7.84, 3.35, -42.4, 4.4, 1.1, -Math.PI / 2);
  for (const z of [-39.2, -41.6, -44.0, -46.4]) {
    addLightStrip(-7.985, 2.8, z, 0.05, 2.4, 0.11, MAT.violetEdge);
    addLightStrip(7.985, 2.8, z - 0.8, 0.05, 2.4, 0.11, MAT.cyanEdge);
  }
  addCylinderBetween(new THREE.Vector3(-7.75, 4.8, -46.5), new THREE.Vector3(-7.75, 4.8, -38.5), 0.08, MAT.metalMid, 10);
  addCylinderBetween(new THREE.Vector3(7.75, 4.8, -46.5), new THREE.Vector3(7.75, 4.8, -38.5), 0.08, MAT.metalMid, 10);
  for (let i = 0; i < 4; i++) {
    addDecoBox(2.0, 0.02, 0.07, 0, 0.012, -39.4 - i * 1.9, MAT.violetEdge).material = MAT.cyanDim;
  }

  // ---------------------------------------------------------------- boss arena
  addFloorSlab(-8, 8, -70, -47, { color: 0xe6dcd4, emissiveIntensity: 0.5 });
  addWall(-8.3, -8.0, -70, -47, 9.2);
  addWall(8.0, 8.3, -70, -47, 9.2);
  addWall(-8.0, 8.0, -70.3, -70.0, 9.2);
  addSolidBox(16.3, 3.4, 0.3, 0, 7.5, -47.0, makeWallMaterial(T, 16.3, 3.4, { color: 0x9a8c84 }), { collide: false, hit: true, receive: true });
  addCeiling(-8, 8, -70, -47, 9.2);

  addSignAt({ title: '零号守卫', sub: 'UNIT ZERO · REDIRECT THE MISSILES', accent: '#ff7657', danger: true }, 0, 7.55, -69.82, 7.2, 1.8, 0);
  addSignAt({ title: '导弹反击', sub: 'FREEZE MISSILE → AIM CORE → LMB', accent: '#ffb057' }, -7.84, 3.9, -51.8, 4.4, 1.1, Math.PI / 2);
  addSignAt({ title: '核心暴露', sub: 'CORE EXPOSED · 3 HITS', accent: '#ffb057', danger: true }, 7.84, 4.4, -58.0, 4.2, 1.05, -Math.PI / 2);
  for (const z of [-49.4, -53.4, -57.4, -61.4, -65.4, -69.0]) {
    addLightStrip(-7.985, 3.2, z, 0.05, 2.6, 0.12, z < -60 ? MAT.redEdge : MAT.cyanEdge);
    addLightStrip(7.985, 3.2, z - 1.0, 0.05, 2.6, 0.12, z < -60 ? MAT.redDim : MAT.amberEdge);
  }
  for (const [x, z] of [[-5.0, -50.2], [5.0, -50.2], [-5.0, -66.8], [5.0, -66.8]]) {
    addLightStrip(x, 8.95, z, 2.2, 0.07, 0.24, MAT.redEdge, 2.6);
  }
  // high ceiling trusses
  for (const z of [-50.5, -56.5, -62.5, -68.5]) {
    addDecoBox(16.0, 0.3, 0.4, 0, 8.95, z, MAT.metalDark);
  }
  for (const x of [-4.2, 4.2]) {
    addDecoBox(0.32, 0.36, 22.4, x, 8.6, -58.5, MAT.metalMid);
  }
  addCylinderBetween(new THREE.Vector3(-7.7, 6.6, -69.4), new THREE.Vector3(-7.7, 6.6, -47.6), 0.1, MAT.metalMid, 10);
  addCylinderBetween(new THREE.Vector3(7.7, 6.6, -69.4), new THREE.Vector3(7.7, 6.6, -47.6), 0.1, MAT.metalMid, 10);
  // floor hazard ring + lanes
  const ringMark = new THREE.Mesh(new THREE.RingGeometry(3.3, 3.62, 72), makeHazardMaterial(T, 14, 1, { emissiveIntensity: 0.22 }));
  ringMark.rotation.x = -Math.PI / 2;
  ringMark.position.set(0, 0.014, -58.2);
  gameScene.add(ringMark);
  addDecoBox(0.07, 0.02, 20.4, -6.3, 0.012, -58.5, MAT.cyanDim);
  addDecoBox(0.07, 0.02, 20.4, 6.3, 0.012, -58.5, MAT.cyanDim);
  addDecoBox(0.07, 0.02, 20.4, -2.9, 0.012, -58.5, MAT.cyanDim);
  addDecoBox(0.07, 0.02, 20.4, 2.9, 0.012, -58.5, MAT.cyanDim);
  // cover crates in boss arena
  addCrate(-4.7, -52.3, 1.9, 1.45, 0.1);
  addCrate(4.7, -52.3, 1.9, 1.45, -0.1);
  addCrate(-4.3, -57.3, 1.7, 1.3, 0.2);
  addCrate(4.3, -57.3, 1.7, 1.3, -0.2);
  // boss body collider (player collision only; projectiles may pass)
  bossCollider = boxCollider(-3.0, 3.0, 0, 6.0, -66.7, -62.2);
  bossCollider.skipProjectile = true;
  // boss door
  bossDoor = createDoor({ x: 0, y: 1.85, z: -47.0, w: 3.2, h: 3.7, d: 0.24, accent: MAT.amberEdge, label: '05' });
  setDoorOpen(bossDoor, false, true);
  addDecoBox(0.28, 3.86, 0.5, -1.72, 1.93, -47.0, MAT.metalMid);
  addDecoBox(0.28, 3.86, 0.5, 1.72, 1.93, -47.0, MAT.metalMid);

  // ---------------------------------------------------------------- atmosphere
  gameDust = makeDustPoints(T, 420, { minX: -7.2, maxX: 7.2, minY: 0.3, maxY: 5.2, minZ: -69.5, maxZ: 14.5 }, { size: 0.06, opacity: 0.38, color: 0xa6e6ff });
  gameScene.add(gameDust);

  // ceiling pipes and small industrial clutter along rooms
  const pipeSegs = [
    [-6.9, 5.22, 5.0, -6.9, 5.22, 13.5, 0.05],
    [4.6, 5.3, 5.0, 4.6, 5.3, 14.0, 0.06],
    [-7.2, 5.5, -7.0, -7.2, 5.5, -23.0, 0.08],
    [7.2, 5.5, -7.0, 7.2, 5.5, -23.0, 0.08],
    [-7.2, 4.9, -39.2, -7.2, 4.9, -46.2, 0.07],
    [7.2, 4.9, -39.2, 7.2, 4.9, -46.2, 0.07],
    [-7.2, 8.2, -48.2, -7.2, 8.2, -69.0, 0.09],
    [7.2, 8.2, -48.2, 7.2, 8.2, -69.0, 0.09],
  ];
  for (const p of pipeSegs) {
    addCylinderBetween(new THREE.Vector3(p[0], p[1], p[2]), new THREE.Vector3(p[3], p[4], p[5]), p[6], MAT.metalMid, 8);
  }
}

function buildLaserDevices() {
  // emitter (west wall of mirror room)
  const emitterMat = stdMat(0x2b3a47, 0.85, 0.34, 0x071018, 0.5);
  addSolidBox(1.2, 2.2, 1.35, -7.3, 1.1, -43.6, emitterMat, { cast: true, receive: true });
  addDecoBox(1.3, 0.22, 1.5, -7.3, 2.28, -43.6, MAT.metalLight);
  addDecoBox(0.95, 0.18, 1.1, -7.3, 0.1, -43.6, MAT.metalDark);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.34, 24), MAT.metalLight);
  lens.rotation.z = Math.PI / 2;
  lens.position.set(-6.58, 1.8, -43.6);
  gameScene.add(lens);
  const lensCore = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.36, 20), new THREE.MeshBasicMaterial({ color: 0xff7a52, toneMapped: false }));
  lensCore.rotation.z = Math.PI / 2;
  lensCore.position.set(-6.56, 1.8, -43.6);
  gameScene.add(lensCore);
  addDecoBox(0.06, 1.6, 0.8, -6.71, 1.2, -43.6, MAT.metalDark);
  const eGlow = glowSprite(T, 0xff6a45, 2.0, 0.55);
  eGlow.position.set(-6.45, 1.8, -43.6);
  gameScene.add(eGlow);
  emitterObj = { pos: new THREE.Vector2(-6.42, -43.6), glow: eGlow, lensCore };

  // receiver (east side)
  const recMat = stdMat(0x2e3d4a, 0.85, 0.32, 0x071018, 0.5);
  addSolidBox(1.05, 2.4, 1.05, 3.4, 1.2, -40.4, recMat, { cast: true, receive: true });
  addDecoBox(1.25, 0.2, 1.25, 3.4, 2.46, -40.4, MAT.metalLight);
  addDecoBox(1.2, 0.16, 1.2, 3.4, 0.09, -40.4, MAT.metalDark);
  const recRingMat = new THREE.MeshBasicMaterial({ color: 0xff5a40, toneMapped: false });
  const recRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.07, 12, 40), recRingMat);
  recRing.rotation.y = Math.PI / 2;
  recRing.position.set(2.86, 1.8, -40.4);
  gameScene.add(recRing);
  const recInner = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.035, 8, 32), MAT.metalDark);
  recInner.rotation.y = Math.PI / 2;
  recInner.position.set(2.85, 1.8, -40.4);
  gameScene.add(recInner);
  // four clamp arms
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + Math.PI / 4;
    const arm = addDecoBox(0.33, 0.08, 0.08, 2.98, 1.8 + Math.sin(a) * 0.46, -40.4 + Math.cos(a) * 0.46, MAT.metalLight);
    arm.rotation.x = a;
  }
  const rGlow = glowSprite(T, 0xff5a40, 2.6, 0.5);
  rGlow.position.set(2.78, 1.8, -40.4);
  gameScene.add(rGlow);
  receiverObj = { pos: new THREE.Vector2(3.35, -40.4), ringMat: recRingMat, glow: rGlow, solved: false };

  // mirrors
  const specs = [
    { x: -3.6, z: -40.4 },
    { x: -3.6, z: -43.6 },
  ];
  for (const s of specs) {
    const root = new THREE.Group();
    root.position.set(s.x, 0, s.z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.62, 0.16, 24), MAT.metalDark);
    base.position.y = 0.08;
    base.castShadow = true;
    base.receiveShadow = true;
    root.add(base);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 1.05, 18), MAT.metalMid);
    post.position.y = 0.66;
    post.castShadow = true;
    root.add(post);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 18), MAT.metalLight);
    collar.position.y = 1.13;
    root.add(collar);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.03, 8, 40), MAT.cyanEdge);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.18;
    root.add(ring);
    const halo = glowSprite(T, 0x8fe8ff, 1.9, 0.3);
    halo.position.set(0, 1.8, 0);
    root.add(halo);

    const head = new THREE.Group();
    head.position.y = 1.8;
    head.rotation.y = Math.PI / 4;
    root.add(head);
    const mirrorMat = stdMat(0xd2ebf7, 1.0, 0.05, 0x144656, 0.45);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.16, 0.055), mirrorMat);
    glass.castShadow = true;
    head.add(glass);
    const frameMat = stdMat(0x516576, 0.9, 0.3);
    for (const sy of [-0.62, 0.62]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.085, 0.12), frameMat);
      bar.position.y = sy;
      head.add(bar);
    }
    for (const sx of [-0.62, 0.62]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.085, 1.32, 0.12), frameMat);
      bar.position.x = sx;
      head.add(bar);
    }
    const backRib = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 0.16), MAT.metalDark);
    backRib.position.z = -0.1;
    head.add(backRib);
    // front facing indicator (thin cyan chevron on the reflective face)
    const faceGlow = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.035, 0.02), MAT.cyanEdge);
    faceGlow.position.z = 0.05;
    head.add(faceGlow);
    gameScene.add(root);
    boxCollider(s.x - 0.42, s.x + 0.42, 0, 1.35, s.z - 0.42, s.z + 0.42);
    mirrors.push({
      pos: new THREE.Vector3(s.x, 0, s.z),
      beam: new THREE.Vector2(s.x, s.z),
      root,
      head,
      state: 0,
      targetRot: Math.PI / 4,
      name: '反射镜',
    });
  }

  // laser beam segment pool
  laserGroup = new THREE.Group();
  gameScene.add(laserGroup);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xffe3d2, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
  });
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xff4a2f, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
  });
  receiverObj.coreMat = coreMat;
  receiverObj.beamGlowMat = glowMat;
  const segGeo = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true);
  for (let i = 0; i < 10; i++) {
    const seg = new THREE.Group();
    const core = new THREE.Mesh(segGeo, coreMat);
    core.scale.set(0.027, 1, 0.027);
    seg.add(core);
    const glow = new THREE.Mesh(segGeo, glowMat);
    glow.scale.set(0.095, 1, 0.095);
    seg.add(glow);
    seg.visible = false;
    laserGroup.add(seg);
    laserSegments.push(seg);
  }
  // hit flares at emitter and receiver
  const s1 = glowSprite(T, 0xff6a45, 1.4, 0.55);
  const s2 = glowSprite(T, 0xff6a45, 1.4, 0.55);
  gameScene.add(s1, s2);
  laserSprites = [s1, s2];
}

// ============================================================================
// 7. FX pools (sprites / rings / tracers / nails)
// ============================================================================
const fxPool = [];
let fxCursor = 0;
const ringPool = [];
let ringCursor = 0;
const tracers = [];
let tracerCursor = 0;
const nailGeo = new THREE.OctahedronGeometry(0.16, 0);
const nailMat = new THREE.MeshBasicMaterial({ color: 0xbffcff, toneMapped: false });
const nailRingMat = new THREE.MeshBasicMaterial({
  color: 0x7ff4ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending,
  depthWrite: false, toneMapped: false,
});

function initFx() {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  for (let i = 0; i < 170; i++) {
    const mat = new THREE.SpriteMaterial({
      map: T.glow, color: 0xffffff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    gameScene.add(sp);
    fxPool.push({ sp, mat, active: false, life: 0, maxLife: 0, vel: new THREE.Vector3(), grav: 0, drag: 0, size0: 0.2, size1: 0.05, opacity0: 1 });
  }
  for (let i = 0; i < 12; i++) {
    const mat = new THREE.SpriteMaterial({
      map: T.ring, color: 0x9ff8ff, transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    gameScene.add(sp);
    ringPool.push({ sp, mat, active: false, life: 0, maxLife: 0.5, size0: 0.5, size1: 3.2, opacity0: 0.9 });
  }
  for (let i = 0; i < 12; i++) {
    const group = new THREE.Group();
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffe0a0, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending,
      depthWrite: false, toneMapped: false,
    });
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xffb050, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending,
      depthWrite: false, toneMapped: false,
    });
    const core = new THREE.Mesh(geo, coreMat);
    const glow = new THREE.Mesh(geo, glowMat);
    group.add(core, glow);
    group.visible = false;
    gameScene.add(group);
    tracers.push({ group, core, glow, coreMat, glowMat, active: false, life: 0, maxLife: 0.08, width: 0.02 });
  }
}

function burst(pos, color, count = 8, power = 2.4, size = 0.28, life = 0.45, opts = {}) {
  for (let i = 0; i < count; i++) {
    let f = null;
    for (let k = 0; k < fxPool.length; k++) {
      fxCursor = (fxCursor + 1) % fxPool.length;
      if (!fxPool[fxCursor].active) { f = fxPool[fxCursor]; break; }
    }
    if (!f) f = fxPool[fxCursor];
    f.active = true;
    f.sp.visible = true;
    f.sp.position.copy(pos);
    if (opts.spread) f.sp.position.add(new THREE.Vector3((Math.random() - 0.5) * opts.spread, (Math.random() - 0.5) * opts.spread, (Math.random() - 0.5) * opts.spread));
    const dir = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
    if (dir.lengthSq() < 0.001) dir.set(0, 1, 0);
    dir.normalize();
    if (opts.up) dir.y = Math.abs(dir.y) + opts.up;
    dir.normalize().multiplyScalar(power * (0.35 + Math.random() * 0.8));
    if (opts.ringDir) dir.addScaledVector(opts.ringDir, power * 0.4);
    f.vel.copy(dir);
    f.maxLife = life * (0.7 + Math.random() * 0.6);
    f.life = f.maxLife;
    f.grav = opts.grav ?? 1.5;
    f.drag = opts.drag ?? 0.6;
    f.size0 = size * (0.65 + Math.random() * 0.8);
    f.size1 = f.size0 * 0.15;
    f.opacity0 = opts.opacity ?? 0.9;
    f.mat.color.setHex(color);
    f.mat.opacity = f.opacity0;
    f.mat.rotation = Math.random() * TAU;
    f.sp.scale.setScalar(f.size0);
  }
}

function freezeRing(pos, color = 0x9ff8ff, scale = 3.2) {
  ringCursor = (ringCursor + 1) % ringPool.length;
  const r = ringPool[ringCursor];
  r.active = true;
  r.sp.visible = true;
  r.sp.position.copy(pos);
  r.life = 0.45;
  r.maxLife = 0.45;
  r.size0 = 0.45;
  r.size1 = scale;
  r.opacity0 = 0.95;
  r.mat.color.setHex(color);
  r.mat.opacity = 0.95;
  r.sp.scale.setScalar(r.size0);
}

function updateFx(dt) {
  for (const f of fxPool) {
    if (!f.active) continue;
    f.life -= dt;
    if (f.life <= 0) { f.active = false; f.sp.visible = false; continue; }
    f.vel.y -= f.grav * dt;
    f.vel.multiplyScalar(Math.max(0, 1 - f.drag * dt));
    f.sp.position.addScaledVector(f.vel, dt);
    const k = f.life / f.maxLife;
    f.mat.opacity = f.opacity0 * k;
    f.sp.scale.setScalar(lerp(f.size1, f.size0, k));
  }
  for (const r of ringPool) {
    if (!r.active) continue;
    r.life -= dt;
    if (r.life <= 0) { r.active = false; r.sp.visible = false; continue; }
    const k = 1 - r.life / r.maxLife;
    r.sp.scale.setScalar(lerp(r.size0, r.size1, 1 - Math.pow(1 - k, 2.2)));
    r.mat.opacity = r.opacity0 * (1 - k) * (1 - k);
  }
  for (const t of tracers) {
    if (!t.active) continue;
    t.life -= dt;
    if (t.life <= 0) { t.active = false; t.group.visible = false; continue; }
    const k = t.life / t.maxLife;
    t.coreMat.opacity = 0.95 * k;
    t.glowMat.opacity = 0.22 * k;
  }
}

function spawnTracer(from, to, color, width = 0.022, life = 0.085, glowColor = null) {
  let found = null;
  for (let k = 0; k < tracers.length; k++) {
    tracerCursor = (tracerCursor + 1) % tracers.length;
    if (!tracers[tracerCursor].active) { found = tracers[tracerCursor]; break; }
  }
  if (!found) found = tracers[tracerCursor];
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = dir.length();
  if (len < 0.01) return;
  dir.normalize();
  found.active = true;
  found.group.visible = true;
  found.life = life;
  found.maxLife = life;
  found.width = width;
  found.coreMat.color.setHex(color);
  found.coreMat.opacity = 0.95;
  found.glowMat.color.setHex(glowColor ?? color);
  found.glowMat.opacity = 0.22;
  found.group.position.copy(from).addScaledVector(dir, len * 0.5);
  found.group.quaternion.setFromUnitVectors(Z_AXIS, dir);
  found.core.scale.set(width, width, len);
  found.glow.scale.set(width * 3.4, width * 3.4, len);
}

function createNailMarker(pos) {
  const g = new THREE.Group();
  g.position.copy(pos);
  const octa = new THREE.Mesh(nailGeo, nailMat);
  octa.scale.set(0.8, 1.7, 0.8);
  g.add(octa);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.022, 6, 32), nailRingMat);
  ring.rotation.x = Math.PI / 2;
  g.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.012, 6, 32), nailRingMat);
  ring2.rotation.x = Math.PI / 2;
  g.add(ring2);
  const glow = glowSprite(T, 0x6ff3ff, 1.7, 0.5);
  g.add(glow);
  g.userData = { octa, rings: [ring, ring2], glow, ph: Math.random() * TAU };
  return g;
}

function updateNailMarkers(t) {
  for (const en of frozen) {
    const n = en.nail;
    if (!n) continue;
    const u = n.userData;
    n.rotation.y = t * 1.6 + u.ph;
    u.octa.position.y = Math.sin(t * 2.4 + u.ph) * 0.04;
    for (let i = 0; i < u.rings.length; i++) {
      const s = 1 + 0.14 * Math.sin(t * 3.0 + u.ph + i * 1.4);
      u.rings[i].scale.setScalar(s);
    }
    u.glow.material.opacity = 0.42 + 0.16 * Math.sin(t * 3.4 + u.ph);
  }
}

// ============================================================================
// 8. Entity helpers / freeze system
// ============================================================================
function makeIceShell(geo) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, MAT.ice));
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), MAT.iceLine));
  g.visible = false;
  return g;
}

function collectTints(root) {
  const tints = [];
  const seen = new Set();
  root.traverse((o) => {
    if (o.isMesh && o.material && o.material.isMeshStandardMaterial && !seen.has(o.material)) {
      seen.add(o.material);
      tints.push({ mat: o.material, emissive: o.material.emissive.getHex(), intensity: o.material.emissiveIntensity });
    }
  });
  return tints;
}

function applyEntityTint(e, on) {
  if (!e.tints) return;
  for (const t of e.tints) {
    if (on) {
      t.mat.emissive.setHex(0x37e6ff);
      t.mat.emissiveIntensity = Math.max(1.25, t.intensity);
    } else {
      t.mat.emissive.setHex(t.emissive);
      t.mat.emissiveIntensity = t.intensity;
    }
  }
  if (e.ice) e.ice.visible = on;
}

function setEntityHits(e, on) {
  if (!e || !e.hitMeshes) return;
  if (on) {
    for (const m of e.hitMeshes) {
      m.userData.entity = e;
      if (!entityHits.includes(m)) entityHits.push(m);
    }
  } else {
    for (const m of e.hitMeshes) {
      if (m.userData.entity === e) m.userData.entity = null;
    }
    entityHits = entityHits.filter((m) => !e.hitMeshes.includes(m));
  }
}

function freezeEntity(e, point) {
  if (!e || !e.alive || !e.freezable || e.frozen) return false;
  if (frozen.length >= MAX_NAILS) {
    toastOnce('nailsFull', '停摆钉已满 · 左键解除或按 Q 全解', 'warn', 1700);
    sfx.play('denied');
    return false;
  }
  e.frozen = true;
  applyEntityTint(e, true);
  const marker = createNailMarker(point);
  gameScene.add(marker);
  const entry = { entity: e, nail: marker, point: point.clone(), name: e.displayName || '目标' };
  e.frozenEntry = entry;
  frozen.push(entry);
  sfx.play('freeze');
  burst(point, 0x8ff6ff, 10, 2.6, 0.26, 0.45, { grav: 0.5 });
  burst(point, 0xffffff, 4, 1.4, 0.18, 0.3, { grav: 0.2 });
  freezeRing(point, 0xa8f8ff, 2.8);
  if (e.onFreeze) e.onFreeze();
  updateNailHud();
  showHitmark(0x9ff6ff);
  return true;
}

function unfreezeEntity(entry, silent = false) {
  const idx = frozen.indexOf(entry);
  if (idx < 0) return;
  frozen.splice(idx, 1);
  const e = entry.entity;
  if (e.frozenEntry === entry) e.frozenEntry = null;
  e.frozen = false;
  if (entry.nail) gameScene.remove(entry.nail);
  if (e.alive) {
    applyEntityTint(e, false);
    if (e.onUnfreeze) e.onUnfreeze(silent);
  }
  if (!silent) {
    burst(entry.point, 0x9fefff, 6, 1.6, 0.18, 0.32, { grav: 0.2 });
    sfx.play('unfreeze');
  }
  updateNailHud();
}

function unfreezeAll(silent = false) {
  if (!frozen.length) return;
  const entries = frozen.slice();
  for (const en of entries) unfreezeEntity(en, true);
  if (!silent) {
    sfx.play('unfreeze');
    for (const en of entries) burst(en.point, 0x9fefff, 4, 1.4, 0.16, 0.3, { grav: 0.2 });
  }
  updateNailHud();
}

// Raycast against world + entities
const gameRaycaster = new THREE.Raycaster();
const _rayDir = new THREE.Vector3();

function castGameRay(origin, dir, maxDist = 95) {
  gameRaycaster.set(origin, dir);
  gameRaycaster.near = 0;
  gameRaycaster.far = maxDist;
  const targets = worldHits.concat(entityHits);
  const hits = gameRaycaster.intersectObjects(targets, false);
  if (!hits.length) return null;
  const h = hits[0];
  let ent = null;
  let o = h.object;
  while (o) {
    if (o.userData && o.userData.entity) { ent = o.userData.entity; break; }
    o = o.parent;
  }
  const normal = h.face
    ? h.face.normal.clone().transformDirection(h.object.matrixWorld).normalize()
    : dir.clone().negate();
  return { point: h.point.clone(), normal, entity: ent, object: h.object, distance: h.distance };
}

function spark(point, color = 0xffc070, big = false) {
  burst(point, color, big ? 10 : 5, big ? 2.6 : 1.8, big ? 0.2 : 0.14, 0.3, { grav: 2.2 });
  sparkRing(point, color, big ? 1.2 : 0.8);
}

function sparkRing(point, color, scale) {
  ringCursor = (ringCursor + 1) % ringPool.length;
  const r = ringPool[ringCursor];
  r.active = true;
  r.sp.visible = true;
  r.sp.position.copy(point);
  r.life = 0.22;
  r.maxLife = 0.22;
  r.size0 = 0.12;
  r.size1 = scale;
  r.opacity0 = 0.7;
  r.mat.color.setHex(color);
  r.mat.opacity = 0.7;
  r.sp.scale.setScalar(0.12);
}

// ============================================================================
// 9. Tutorial targets
// ============================================================================
function createTutorialTargets() {
  tutorialTargets = [];
  const defs = [
    { x: -2.8, y: 2.3, z: 8.6, kind: 'target', color: 0xffb060, name: '训练靶' },
    { x: 2.6, y: 2.65, z: 8.8, kind: 'target', color: 0xffb060, name: '训练靶' },
    { x: 0.0, y: 2.45, z: 6.6, kind: 'trainingDrone', color: 0xff9a4a, name: '护盾靶机' },
  ];
  for (const d of defs) {
    const g = new THREE.Group();
    g.position.set(d.x, d.y, d.z);
    const frameMat = stdMat(0x4c6173, 0.88, 0.3, 0x091820, 0.5);
    const coreMat = stdMat(0x3a1a08, 0.35, 0.35, d.color, 2.6);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.06, 10, 36), frameMat);
    ring.castShadow = true;
    g.add(ring);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.25, 0), coreMat);
    core.scale.set(0.9, 1.3, 0.9);
    g.add(core);
    const glow = glowSprite(T, d.color, 1.7, 0.42);
    g.add(glow);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 0.06), frameMat);
      fin.position.set(Math.cos(a) * 0.58, Math.sin(a) * 0.58, 0);
      fin.rotation.z = a;
      g.add(fin);
    }
    if (d.kind === 'trainingDrone') {
      const shieldMat = new THREE.MeshBasicMaterial({ color: 0x62e6ff, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
      for (const r of [0.72, 0.86]) {
        const sr = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 6, 44), shieldMat);
        g.add(sr);
      }
      const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 1), new THREE.MeshBasicMaterial({ color: 0x3bd5ff, wireframe: true, transparent: true, opacity: 0.3, toneMapped: false }));
      g.add(cage);
    }
    const proxy = new THREE.Mesh(new THREE.SphereGeometry(d.kind === 'trainingDrone' ? 0.72 : 0.62, 10, 8), PICK_MAT);
    g.add(proxy);
    gameScene.add(g);

    const e = {
      kind: d.kind,
      alive: true,
      frozen: false,
      freezable: d.kind === 'trainingDrone',
      displayName: d.name,
      group: g,
      hitMeshes: [proxy],
      home: g.position.clone(),
      phase: Math.random() * TAU,
      tints: collectTints(g),
      ice: null,
    };
    if (d.kind === 'trainingDrone') {
      e.ice = makeIceShell(new THREE.IcosahedronGeometry(0.66, 1));
      e.ice.position.copy(g.position);
      gameScene.add(e.ice);
      e.ice.visible = false;
    }
    e.update = (dt, t) => {
      if (!e.alive || e.frozen) return;
      g.position.y = e.home.y + Math.sin(t * 1.5 + e.phase) * 0.12;
      g.rotation.y = Math.sin(t * 0.8 + e.phase) * 0.5;
      g.rotation.z = Math.sin(t * 0.6 + e.phase) * 0.08;
      if (e.ice) e.ice.position.copy(g.position);
    };
    setEntityHits(e, true);
    tutorialTargets.push(e);
  }
}

function onTutorialProgress() {
  updateObjective();
  if (flags.tutorialTargets >= 3 && consoleObj && !consoleObj.ready) {
    consoleObj.ready = true;
    consoleObj.locked.visible = false;
    consoleObj.readyScreen.visible = true;
    consoleObj.glow.material.color.setHex(0x6ff3ff);
    sfx.play('ready');
    toast('训练完成 · 靠近控制台按 E 开启闸门', 2600, 'good');
    burst(new THREE.Vector3(2.9, 1.3, 5.25), 0x7ff4ff, 8, 1.6, 0.2, 0.5, { grav: 0.3 });
  }
}

function destroyTutorialTarget(e, point) {
  if (!e.alive) return;
  e.alive = false;
  setEntityHits(e, false);
  gameScene.remove(e.group);
  if (e.ice) { gameScene.remove(e.ice); e.ice = null; }
  flags.tutorialTargets++;
  if (e.kind === 'trainingDrone') flags.tutorialDroneDead = true;
  const p = point || e.group.position.clone();
  burst(p, 0xffb867, 16, 3.2, 0.32, 0.5, { grav: 1.4 });
  burst(p, 0x9ff6ff, 6, 2.0, 0.22, 0.4, { grav: 0.6 });
  freezeRing(p, 0xffc070, 1.8);
  sfx.play('target');
  showHitmark(0xffc070);
  onTutorialProgress();
}

function trainingDroneShieldHit(e, point) {
  spark(point, 0x7fe8ff, true);
  sfx.play('armor');
  showHitmark(0x7fe8ff);
  toastOnce('needFreezeTarget', '护盾靶机：先右键冻结，再左键击碎', 'warn', 1800);
}

function openTutorialDoor() {
  if (flags.tutorialDoorOpen) return;
  flags.tutorialDoorOpen = true;
  setDoorOpen(tutorialDoor, true);
  sfx.play('door');
  burst(new THREE.Vector3(0, 2.0, 4.0), 0x8ff6ff, 10, 2.0, 0.24, 0.6, { grav: 0.2, spread: 1.6 });
  toast('训练闸门已开启 · 进入冷却风道', 2400, 'good');
  updateObjective();
}

function resetTutorial(done) {
  flags.tutorialTargets = done ? 3 : 0;
  flags.tutorialDroneDead = false;
  for (const e of tutorialTargets) {
    if (done) {
      e.alive = false;
      e.frozen = false;
      e.group.visible = false;
      if (e.ice) e.ice.visible = false;
      setEntityHits(e, false);
    } else {
      e.alive = true;
      e.frozen = false;
      e.group.visible = true;
      e.group.position.copy(e.home);
      applyEntityTint(e, false);
      if (e.ice) { e.ice.visible = false; e.ice.position.copy(e.home); }
      setEntityHits(e, true);
    }
  }
  if (consoleObj) {
    consoleObj.ready = done;
    consoleObj.locked.visible = !done;
    consoleObj.readyScreen.visible = done;
    consoleObj.glow.material.color.setHex(done ? 0x6ff3ff : 0xffb057);
  }
  flags.tutorialDoorOpen = done;
  setDoorOpen(tutorialDoor, done, true);
}

// ============================================================================
// 10. Ceiling fan + wind
// ============================================================================
function buildFan() {
  const g = new THREE.Group();
  g.position.set(0, 4.56, 0.4);
  const housingMat = stdMat(0x334655, 0.88, 0.3, 0x07121a, 0.5);
  const bladeMat = stdMat(0x405767, 0.9, 0.28, 0x08161e, 0.45);
  const hubMat = stdMat(0x1a252f, 0.85, 0.35, 0x050d13, 0.5);
  const casing = new THREE.Mesh(new THREE.CylinderGeometry(2.27, 2.27, 0.36, 44, 1, true), housingMat);
  casing.material.side = THREE.DoubleSide;
  casing.position.y = 0.14;
  g.add(casing);
  const topRing = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.11, 12, 48), housingMat);
  topRing.rotation.x = Math.PI / 2;
  topRing.position.y = 0.02;
  g.add(topRing);
  const innerGlowRing = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.028, 8, 48), MAT.amberEdge);
  innerGlowRing.rotation.x = Math.PI / 2;
  innerGlowRing.position.y = -0.04;
  g.add(innerGlowRing);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.4, 22), hubMat);
  hub.position.y = -0.12;
  g.add(hub);
  const hubCap = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 10, 0, TAU, 0, Math.PI / 2), MAT.amberEdge);
  hubCap.rotation.x = Math.PI;
  hubCap.position.y = -0.34;
  g.add(hubCap);
  const warningGlow = glowSprite(T, 0xffb057, 2.2, 0.3);
  warningGlow.position.y = -0.35;
  g.add(warningGlow);

  const bladesRoot = new THREE.Group();
  g.add(bladesRoot);
  for (let i = 0; i < 5; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i / 5) * TAU;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.055, 0.46), bladeMat);
    blade.position.set(1.03, -0.1, 0);
    blade.rotation.x = 0.34;
    pivot.add(blade);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.48), MAT.amberEdge);
    tip.position.set(1.86, -0.1, 0);
    tip.rotation.x = 0.34;
    pivot.add(tip);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.09, 0.12), hubMat);
    strut.position.set(0.45, -0.08, 0);
    pivot.add(strut);
    bladesRoot.add(pivot);
  }
  // blade guard ring under the fan
  const guard = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.035, 8, 48), housingMat);
  guard.rotation.x = Math.PI / 2;
  guard.position.y = -0.28;
  g.add(guard);
  // spokes
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 3.92), housingMat);
    spoke.position.y = -0.28;
    spoke.rotation.y = a;
    g.add(spoke);
  }

  const proxy = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.85, 24), PICK_MAT);
  proxy.position.y = -0.15;
  g.add(proxy);
  const ice = new THREE.Group();
  const iceCyl = new THREE.Mesh(new THREE.CylinderGeometry(2.16, 2.16, 0.5, 36, 1, true), MAT.ice);
  iceCyl.position.y = -0.08;
  ice.add(iceCyl);
  const iceRing = new THREE.Mesh(new THREE.TorusGeometry(2.14, 0.09, 8, 44), new THREE.MeshBasicMaterial({ color: 0x9ff8ff, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  iceRing.rotation.x = Math.PI / 2;
  iceRing.position.y = -0.08;
  ice.add(iceRing);
  ice.visible = false;
  g.add(ice);
  gameScene.add(g);

  fan = {
    kind: 'fan', alive: true, frozen: false, freezable: true, displayName: '风扇',
    group: g, bladesRoot, ice, hitMeshes: [proxy], tints: collectTints(g),
    update(dt) {
      if (fan.frozen) return;
      bladesRoot.rotation.y += dt * 4.4;
      warningGlow.material.opacity = 0.24 + Math.sin(state.worldTime * 5) * 0.08;
    },
  };
  setEntityHits(fan, true);

  // wind streak particles
  const count = 150;
  const arr = new Float32Array(count * 3);
  windData = [];
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * 4.8;
    const y = 0.25 + Math.random() * 4.0;
    const z = -2.2 + Math.random() * 6.1;
    arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
    windData.push({ speed: 7 + Math.random() * 6 });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const mat = new THREE.PointsMaterial({
    map: T.dust, color: 0xd8f2ff, size: 0.09, transparent: true, opacity: 0.42,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false,
  });
  windPoints = new THREE.Points(geo, mat);
  windPoints.frustumCulled = false;
  gameScene.add(windPoints);
  windPositions = arr;
}

function updateWind(dt) {
  if (!windPoints || !windPositions) return;
  const active = !fan.frozen;
  windPoints.material.opacity = damp(windPoints.material.opacity, active ? 0.42 : 0, 5, dt);
  if (windPoints.material.opacity < 0.01) return;
  for (let i = 0; i < windData.length; i++) {
    let z = windPositions[i * 3 + 2] + windData[i].speed * dt;
    if (z > 3.95) {
      z = -2.25;
      windPositions[i * 3] = (Math.random() - 0.5) * 4.8;
      windPositions[i * 3 + 1] = 0.25 + Math.random() * 4.0;
    }
    windPositions[i * 3 + 2] = z;
  }
  windPoints.geometry.attributes.position.needsUpdate = true;
}

// ============================================================================
// 11. Moving platforms over the quantum well
// ============================================================================
function createPlatforms() {
  const make = (spec, seed) => {
    const g = new THREE.Group();
    g.position.set(spec.x, 0, spec.zNear);
    const slabMat = makeFloorMaterial(T, 3.2, 3.2, { color: 0xd2e6f4, emissiveIntensity: 0.78 });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.4, 3.2), slabMat);
    slab.position.y = -0.212;
    slab.castShadow = true;
    slab.receiveShadow = true;
    g.add(slab);
    // top rim strips
    for (const s of [-1, 1]) {
      const a = new THREE.Mesh(new THREE.BoxGeometry(3.12, 0.03, 0.075), MAT.cyanEdge);
      a.position.set(0, 0.014, s * 1.55);
      g.add(a);
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.03, 3.1), MAT.cyanEdge);
      b.position.set(s * 1.55, 0.014, 0);
      g.add(b);
      // side hazard skirts
      const c = new THREE.Mesh(new THREE.BoxGeometry(3.16, 0.16, 0.05), makeHazardMaterial(T, 2, 1, { emissiveIntensity: 0.25 }));
      c.position.set(0, -0.14, s * 1.62);
      g.add(c);
      const d = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 3.14), makeHazardMaterial(T, 2, 1, { emissiveIntensity: 0.25 }));
      d.position.set(s * 1.62, -0.14, 0);
      g.add(d);
    }
    // underside frame + thrusters
    const frameMat = stdMat(0x1b2732, 0.85, 0.35, 0x050c12, 0.45);
    const under = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 2.2), frameMat);
    under.position.y = -0.48;
    g.add(under);
    const cross1 = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.12, 0.3), frameMat);
    cross1.position.y = -0.43;
    g.add(cross1);
    const cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 3.0), frameMat);
    cross2.position.y = -0.43;
    g.add(cross2);
    for (const [tx, tz] of [[-1.15, -1.15], [1.15, -1.15], [-1.15, 1.15], [1.15, 1.15]]) {
      const thr = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.27, 0.24, 16), frameMat);
      thr.position.set(tx, -0.5, tz);
      g.add(thr);
      const jet = glowSprite(T, 0x57d8ff, 1.25, 0.55);
      jet.position.set(tx, -0.68, tz);
      g.add(jet);
    }
    const halo = glowSprite(T, 0x3fd4ff, 5.2, 0.22);
    halo.position.y = -0.55;
    g.add(halo);
    // ice shell
    const iceGeo = new THREE.BoxGeometry(3.3, 0.64, 3.3);
    const ice = new THREE.Group();
    ice.add(new THREE.Mesh(iceGeo, MAT.ice));
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(iceGeo), MAT.iceLine);
    ice.add(edges);
    ice.position.y = -0.2;
    ice.visible = false;
    g.add(ice);
    // pick proxy
    const proxy = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.05, 3.3), PICK_MAT);
    proxy.position.y = -0.06;
    g.add(proxy);
    gameScene.add(g);

    const collider = boxCollider(spec.x - 1.6, spec.x + 1.6, -0.4, 0, spec.zNear - 1.6, spec.zNear + 1.6, null);

    const p = {
      kind: 'platform', alive: true, frozen: false, freezable: true, displayName: '平台',
      group: g, collider, spec, time: 0, z: spec.zNear, deltaZ: 0, ice,
      hitMeshes: [proxy], tints: collectTints(g), seed,
    };
    collider.owner = p;
    p.calcZ = () => {
      const u = ((p.time / spec.period + spec.phase) % 1 + 1) % 1;
      return spec.zNear + (spec.zFar - spec.zNear) * (0.5 - 0.5 * Math.cos(u * TAU));
    };
    p.setZ = (z) => {
      p.z = z;
      p.deltaZ = 0;
      p.group.position.z = z;
      collider.minZ = z - 1.6;
      collider.maxZ = z + 1.6;
    };
    p.reset = () => {
      p.time = 0;
      p.deltaZ = 0;
      p.setZ(p.calcZ());
    };
    p.update = (dt) => {
      if (p.frozen) { p.deltaZ = 0; return; }
      p.time += dt;
      const nz = p.calcZ();
      p.deltaZ = nz - p.z;
      p.z = nz;
      p.group.position.z = nz;
      collider.minZ = nz - 1.6;
      collider.maxZ = nz + 1.6;
    };
    setEntityHits(p, true); // register the pick proxy before returning so RMB freeze works at any checkpoint
    return p;
  };
  platformA = make({ x: 0, zNear: -26.2, zFar: -29.4, period: 6.4, phase: 0 }, 1);
  platformB = make({ x: 0, zNear: -33.6, zFar: -36.0, period: 5.2, phase: 0.32 }, 2);
  platformA.reset();
  platformB.reset();
}

function resetPlatforms() {
  if (platformA) platformA.reset();
  if (platformB) platformB.reset();
}

// ============================================================================
// 12. Enemies + enemy bolts
// ============================================================================
const boltGeo = new THREE.SphereGeometry(0.13, 12, 10);
const boltMat = new THREE.MeshBasicMaterial({ color: 0xff6b48, toneMapped: false });

function pointInSolid(x, y, z, margin = 0.02) {
  for (const s of solids) {
    if (!s.enabled || s.skipProjectile) continue;
    if (x > s.minX - margin && x < s.maxX + margin && y > s.minY - margin && y < s.maxY + margin && z > s.minZ - margin && z < s.maxZ + margin) {
      return true;
    }
  }
  return false;
}

function clearEnemyBolts() {
  for (const b of enemyBolts) gameScene.remove(b.group);
  enemyBolts.length = 0;
}

function fireEnemyBolt(e, origin, damage) {
  const g = new THREE.Group();
  g.position.copy(origin);
  const core = new THREE.Mesh(boltGeo, boltMat);
  g.add(core);
  const glow = glowSprite(T, 0xff5a3c, 1.25, 0.7);
  g.add(glow);
  gameScene.add(g);
  const target = new THREE.Vector3(player.pos.x, player.pos.y + 1.05, player.pos.z);
  const vel = target.sub(origin).normalize().multiplyScalar(e.boltSpeed || 7.4);
  enemyBolts.push({ group: g, vel, life: 4.5, damage });
  sfx.play('enemyShoot');
}

function updateEnemyBolts(dt) {
  for (let i = enemyBolts.length - 1; i >= 0; i--) {
    const b = enemyBolts[i];
    b.life -= dt;
    b.group.position.addScaledVector(b.vel, dt);
    const p = b.group.position;
    const pc = _tmpA.set(player.pos.x, player.pos.y + 1.02, player.pos.z);
    if (p.distanceTo(pc) < 0.68) {
      burst(p, 0xff7a55, 8, 2.2, 0.24, 0.35, { grav: 1.2 });
      gameScene.remove(b.group);
      enemyBolts.splice(i, 1);
      damagePlayer(b.damage, 'bolt');
      continue;
    }
    if (b.life <= 0 || p.y < 0.03 || p.y > 6.0 || pointInSolid(p.x, p.y, p.z, 0.04)) {
      spark(p, 0xffa070);
      gameScene.remove(b.group);
      enemyBolts.splice(i, 1);
    }
  }
}

function createGroundEnemy(def) {
  const g = new THREE.Group();
  g.position.set(def.x, 0, def.z);
  const mBody = stdMat(0x2c3b49, 0.82, 0.36, 0x07131b, 0.55);
  const mDark = stdMat(0x0f161d, 0.6, 0.5, 0x02070b, 0.4);
  const mTrim = stdMat(0x0d2b35, 0.5, 0.35, 0x36e0ff, 1.8);
  const mEye = stdMat(0x3a0b07, 0.35, 0.3, 0xff4a32, 3.2);
  const mk = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    g.add(m);
    return m;
  };
  for (const sx of [-0.56, 0.56]) {
    mk(new THREE.BoxGeometry(0.34, 0.52, 1.2), mDark, sx, 0.32, 0);
    for (const z of [-0.4, 0, 0.4]) mk(new THREE.CylinderGeometry(0.17, 0.17, 0.37, 14), mBody, sx, 0.24, z, 0, 0, Math.PI / 2);
    mk(new THREE.BoxGeometry(0.4, 0.08, 1.3), mBody, sx, 0.62, 0);
  }
  mk(new THREE.BoxGeometry(0.94, 0.36, 0.82), mBody, 0, 0.55, 0);
  mk(new THREE.BoxGeometry(1.08, 0.62, 0.84), mBody, 0, 0.98, 0);
  mk(new THREE.BoxGeometry(0.82, 0.12, 0.7), mDark, 0, 1.32, -0.02);
  mk(new THREE.BoxGeometry(0.4, 0.46, 0.12), mDark, -0.32, 1.02, 0.42, -0.15, 0, 0);
  mk(new THREE.BoxGeometry(0.4, 0.46, 0.12), mDark, 0.32, 1.02, 0.42, -0.15, 0, 0);
  mk(new THREE.BoxGeometry(0.22, 0.24, 0.1), mEye, 0, 1.0, 0.47);
  const coreGlow = glowSprite(T, 0xff5a3a, 1.35, 0.55);
  coreGlow.position.set(0, 1.0, 0.58);
  g.add(coreGlow);
  mk(new THREE.BoxGeometry(0.52, 0.28, 0.44), mDark, 0, 1.56, 0.06);
  mk(new THREE.BoxGeometry(0.4, 0.085, 0.05), mEye, 0, 1.58, 0.29);
  mk(new THREE.BoxGeometry(0.08, 0.24, 0.08), mDark, 0.21, 1.82, 0.0);
  mk(new THREE.BoxGeometry(0.05, 0.05, 0.05), mTrim, 0.21, 1.96, 0.0);
  const eyeGlow = glowSprite(T, 0xff5a3a, 1.0, 0.5);
  eyeGlow.position.set(0, 1.58, 0.36);
  g.add(eyeGlow);
  for (const sx of [-0.68, 0.68]) {
    mk(new THREE.BoxGeometry(0.24, 0.26, 0.42), mBody, sx, 1.14, 0.02);
    mk(new THREE.CylinderGeometry(0.065, 0.075, 0.6, 12), mDark, sx, 1.06, 0.44, Math.PI / 2, 0, 0);
    mk(new THREE.CylinderGeometry(0.085, 0.085, 0.1, 12), mTrim, sx, 1.06, 0.72, Math.PI / 2, 0, 0);
    mk(new THREE.BoxGeometry(0.28, 0.06, 0.06), mTrim, sx, 1.24, 0.24);
  }
  mk(new THREE.BoxGeometry(0.05, 0.3, 0.06), mTrim, -0.55, 0.95, 0.2);
  mk(new THREE.BoxGeometry(0.05, 0.3, 0.06), mTrim, 0.55, 0.95, 0.2);
  const ice = makeIceShell(new THREE.SphereGeometry(1.15, 16, 12));
  ice.position.y = 1.0;
  g.add(ice);
  ice.visible = false;
  const proxy = new THREE.Mesh(new THREE.SphereGeometry(1.0, 12, 10), PICK_MAT);
  proxy.position.set(0, 1.08, 0.08);
  g.add(proxy);
  // extra armour, power pack, pistons & cables (reuses this enemy's unique materials for freeze tinting)
  ART.decorateGroundEnemy(g, { body: mBody, dark: mDark, trim: mTrim, eye: mEye });
  gameScene.add(g);

  const e = {
    kind: 'enemy', type: 'ground', alive: true, frozen: false, freezable: true, displayName: '守卫',
    group: g, hitMeshes: [proxy], ice, tints: collectTints(g),
    home: new THREE.Vector3(def.x, 0, def.z), yBase: 0,
    patrolAmpX: def.ampX ?? 1.4, patrolAmpZ: def.ampZ ?? 0.6,
    speed: def.speed ?? 0.5, phase: def.phase ?? 0, fireT: def.fireT ?? 1.8,
    fireInterval: def.interval ?? 2.7, boltSpeed: 7.4,
  };
  e.resetPos = () => {
    const t = state.worldTime;
    g.position.set(e.home.x + Math.sin(t * e.speed + e.phase) * e.patrolAmpX, 0, e.home.z + Math.sin(t * e.speed * 0.8 + e.phase * 1.7) * e.patrolAmpZ);
  };
  e.update = (dt, t) => {
    if (!e.alive || e.frozen) return;
    const px = e.home.x + Math.sin(t * e.speed + e.phase) * e.patrolAmpX;
    const pz = e.home.z + Math.sin(t * e.speed * 0.8 + e.phase * 1.7) * e.patrolAmpZ;
    g.position.set(px, 0, pz);
    const dx = player.pos.x - px;
    const dz = player.pos.z - pz;
    g.rotation.y = Math.atan2(dx, dz);
    if (!(flags.arenaActive && state.screen === 'playing')) return;
    const dist = Math.hypot(dx, dz);
    if (dist > 30) return;
    e.fireT -= dt;
    if (e.fireT <= 0) {
      e.fireT = e.fireInterval + Math.random() * 0.55;
      const origin = new THREE.Vector3(px, 1.08, pz).addScaledVector(new THREE.Vector3(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y)), 0.75);
      fireEnemyBolt(e, origin, 9);
    }
  };
  return e;
}

function createDrone(def) {
  const g = new THREE.Group();
  g.position.set(def.x, def.y, def.z);
  const mBody = stdMat(0x2d3c4a, 0.85, 0.34, 0x08151d, 0.55);
  const mDark = stdMat(0x10171e, 0.65, 0.45, 0x02070b, 0.4);
  const mTrim = stdMat(0x0d2b35, 0.5, 0.35, 0x36e0ff, 1.8);
  const mEye = stdMat(0x3a0b07, 0.35, 0.3, 0xff4a32, 3.2);
  const mk = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    g.add(m);
    return m;
  };
  const pod = mk(new THREE.SphereGeometry(0.44, 18, 12), mBody, 0, 0, 0);
  pod.scale.set(1.16, 0.7, 1.16);
  mk(new THREE.TorusGeometry(0.5, 0.06, 10, 32), mDark, 0, -0.02, 0, Math.PI / 2, 0, 0);
  mk(new THREE.BoxGeometry(0.36, 0.24, 0.52), mDark, 0, 0.1, -0.08);
  mk(new THREE.SphereGeometry(0.17, 14, 10), mEye, 0, 0.0, 0.48);
  const eyeGlow = glowSprite(T, 0xff5a3a, 1.4, 0.6);
  eyeGlow.position.set(0, 0.0, 0.6);
  g.add(eyeGlow);
  for (const sx of [-0.56, 0.56]) {
    mk(new THREE.BoxGeometry(0.22, 0.16, 0.42), mBody, sx, -0.08, 0.04);
    mk(new THREE.CylinderGeometry(0.05, 0.06, 0.42, 10), mDark, sx, -0.08, 0.44, Math.PI / 2, 0, 0);
    mk(new THREE.BoxGeometry(0.06, 0.05, 0.28), mTrim, sx, 0.04, 0.1);
  }
  mk(new THREE.BoxGeometry(0.5, 0.04, 0.06), mTrim, 0, 0.22, 0.28);
  const rotor = new THREE.Group();
  rotor.position.y = 0.34;
  g.add(rotor);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.03, 8, 40), mBody);
  ring.rotation.x = Math.PI / 2;
  rotor.add(ring);
  const blade = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.025, 0.11), mDark);
  rotor.add(blade);
  const blade2 = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.025, 0.11), mDark);
  blade2.rotation.y = Math.PI / 2;
  rotor.add(blade2);
  mk(new THREE.CylinderGeometry(0.08, 0.12, 0.24, 10), mDark, 0, 0.24, 0);
  mk(new THREE.BoxGeometry(0.05, 0.3, 0.05), mDark, 0, -0.36, 0.1);
  mk(new THREE.BoxGeometry(0.14, 0.05, 0.14), mTrim, 0, -0.5, 0.1);
  const ice = makeIceShell(new THREE.IcosahedronGeometry(0.82, 1));
  g.add(ice);
  ice.visible = false;
  const proxy = new THREE.Mesh(new THREE.SphereGeometry(0.92, 12, 10), PICK_MAT);
  proxy.position.y = 0.04;
  g.add(proxy);
  // layered carapace, engine pods, fins & sensor cluster
  ART.decorateDrone(g, { body: mBody, dark: mDark, trim: mTrim, eye: mEye });
  gameScene.add(g);

  const e = {
    kind: 'enemy', type: 'drone', alive: true, frozen: false, freezable: true, displayName: '无人机',
    group: g, hitMeshes: [proxy], ice, tints: collectTints(g), rotor, eyeGlow,
    home: new THREE.Vector3(def.x, def.y, def.z), yBase: def.y,
    patrolAmpX: def.ampX ?? 1.6, patrolAmpZ: def.ampZ ?? 0.6,
    speed: def.speed ?? 0.55, phase: def.phase ?? 0, fireT: def.fireT ?? 1.9,
    fireInterval: def.interval ?? 2.7, boltSpeed: 8.0,
  };
  e.resetPos = () => {
    g.position.set(e.home.x, e.yBase, e.home.z);
  };
  e.update = (dt, t) => {
    if (!e.alive || e.frozen) return;
    const px = e.home.x + Math.sin(t * e.speed + e.phase) * e.patrolAmpX;
    const pz = e.home.z + Math.sin(t * e.speed * 0.7 + e.phase * 1.6) * e.patrolAmpZ;
    const py = e.yBase + Math.sin(t * 1.8 + e.phase) * 0.22;
    g.position.set(px, py, pz);
    rotor.rotation.y += dt * 15;
    const dx = player.pos.x - px;
    const dz = player.pos.z - pz;
    g.rotation.y = Math.atan2(dx, dz);
    g.rotation.z = Math.sin(t * 2.1 + e.phase) * 0.045;
    if (!(flags.arenaActive && state.screen === 'playing')) return;
    const dist = Math.hypot(dx, dz);
    if (dist > 32) return;
    e.fireT -= dt;
    if (e.fireT <= 0) {
      e.fireT = e.fireInterval + Math.random() * 0.55;
      const origin = new THREE.Vector3(px, py - 0.02, pz).addScaledVector(new THREE.Vector3(Math.sin(g.rotation.y), 0, Math.cos(g.rotation.y)), 0.6);
      fireEnemyBolt(e, origin, 8);
    }
  };
  return e;
}

function createEnemies() {
  enemies = [
    createGroundEnemy({ x: -3.8, z: -17.5, ampX: 1.4, ampZ: 0.55, speed: 0.55, phase: 0.4, fireT: 1.6, interval: 2.7 }),
    createGroundEnemy({ x: 4.0, z: -15.3, ampX: 0.85, ampZ: 0.5, speed: 0.48, phase: 2.1, fireT: 2.2, interval: 2.9 }),
    createDrone({ x: -4.4, y: 3.5, z: -13.1, ampX: 1.7, ampZ: 0.65, speed: 0.6, phase: 1.1, fireT: 1.9, interval: 2.6 }),
    createDrone({ x: 4.3, y: 3.75, z: -19.2, ampX: 1.5, ampZ: 0.5, speed: 0.52, phase: 3.0, fireT: 2.5, interval: 2.8 }),
  ];
  for (const e of enemies) setEntityHits(e, true);
}

function resetArena(cleared, active) {
  flags.arenaActive = !!active;
  flags.enemiesCleared = !!cleared;
  clearEnemyBolts();
  for (const e of enemies) {
    if (e.frozenEntry) unfreezeEntity(e.frozenEntry, true);
    e.frozen = false;
    applyEntityTint(e, false);
    if (cleared) {
      e.alive = false;
      e.group.visible = false;
      setEntityHits(e, false);
    } else {
      e.alive = true;
      e.group.visible = true;
      e.fireT = 1.1 + Math.random() * 1.4;
      if (e.resetPos) e.resetPos();
      applyEntityTint(e, false);
      setEntityHits(e, true);
    }
  }
}

function shatterEnemy(e, point) {
  if (!e || !e.alive) return;
  e.alive = false;
  e.frozen = false;
  setEntityHits(e, false);
  gameScene.remove(e.group);
  const p = (point || e.group.position.clone()).clone();
  if (!point) p.y += 1.0;
  burst(p, 0x8ff4ff, 16, 3.4, 0.34, 0.55, { grav: 1.2 });
  burst(p, 0xffb060, 10, 2.6, 0.28, 0.5, { grav: 1.6 });
  freezeRing(p, 0x9ff8ff, 3.4);
  freezeRing(p, 0xffc070, 2.2);
  sfx.play('shatter');
  showHitmark(0x9ff6ff);
  addShake(0.16);
  afterEnemyKilled();
}

function enemyArmorHit(e, point) {
  spark(point, 0xffb060, true);
  sfx.play('armor');
  showHitmark(0xffb060);
  toastOnce('enemyArmor', '守卫装甲：先右键冻结，再左键击碎', 'warn', 1800);
}

function afterEnemyKilled() {
  if (!flags.arenaActive || flags.enemiesCleared) return;
  if (!enemies.length || enemies.some((e) => e.alive)) return;
  flags.enemiesCleared = true;
  flags.arenaActive = false;
  clearEnemyBolts();
  sfx.play('ready');
  toast('守卫清除 · 前往量子井边缘', 2600, 'good');
  updateObjective();
}

// ============================================================================
// 13. Boss: UNIT ZERO + guided missile counterattack
// ============================================================================
let bossCollider = null;
const _tmpA = new THREE.Vector3();
const _tmpB = new THREE.Vector3();
const _tmpC = new THREE.Vector3();
const _tmpD = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _axis1 = new THREE.Vector3();

const missileGeoBody = new THREE.CylinderGeometry(0.14, 0.17, 0.95, 12);
const missileGeoNose = new THREE.ConeGeometry(0.17, 0.42, 12);
const missileGeoFin = new THREE.BoxGeometry(0.5, 0.045, 0.26);
const missileGeoProxy = new THREE.SphereGeometry(0.86, 12, 10);

function steerDir(cur, desired, maxStep) {
  const dot = clamp(cur.dot(desired), -1, 1);
  const ang = Math.acos(dot);
  if (ang < 1e-4) return;
  const step = Math.min(ang, maxStep);
  _axis1.crossVectors(cur, desired);
  if (_axis1.lengthSq() < 1e-8) {
    _axis1.set(1, 0, 0).cross(cur);
    if (_axis1.lengthSq() < 1e-6) _axis1.set(0, 1, 0).cross(cur);
  }
  _axis1.normalize();
  _q1.setFromAxisAngle(_axis1, step);
  cur.applyQuaternion(_q1).normalize();
}

function buildBoss() {
  const g = new THREE.Group();
  g.position.set(0, 0, -64.5);
  const mBody = stdMat(0x343f4a, 0.85, 0.36, 0x091018, 0.55);
  const mDark = stdMat(0x131a21, 0.7, 0.46, 0x03080c, 0.45);
  const mArmor = stdMat(0x4a3b35, 0.72, 0.42, 0x160a06, 0.38);
  const mTrim = stdMat(0x3a140c, 0.5, 0.38, 0xff6a3c, 1.9);
  const mCyan = stdMat(0x0c2b34, 0.5, 0.35, 0x36e0ff, 1.5);
  const mEye = stdMat(0x3a0704, 0.35, 0.3, 0xff4a2e, 3.4);
  const hazardMat = makeHazardMaterial(T, 3, 1, { emissiveIntensity: 0.24 });
  const mk = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    g.add(m);
    return m;
  };

  // legs / feet
  for (const sx of [-1.55, 1.55]) {
    mk(new THREE.BoxGeometry(1.05, 2.1, 1.3), mBody, sx, 1.55, -0.15);
    mk(new THREE.BoxGeometry(1.5, 0.55, 2.05), mDark, sx, 0.3, 0.35);
    mk(new THREE.BoxGeometry(1.2, 0.44, 1.55), mArmor, sx, 2.18, 0.16);
    mk(new THREE.BoxGeometry(0.92, 0.5, 0.24), mDark, sx, 0.42, 1.34);
    for (let i = 0; i < 3; i++) mk(new THREE.BoxGeometry(0.06, 0.36, 0.06), mTrim, sx - 0.34 + i * 0.34, 1.2, 0.52);
    mk(new THREE.BoxGeometry(1.34, 0.2, 0.06), hazardMat, sx, 0.68, 1.28);
    mk(new THREE.BoxGeometry(0.24, 1.9, 1.65), mArmor, sx + Math.sign(sx) * 0.62, 1.7, -0.2);
    mk(new THREE.BoxGeometry(0.08, 0.9, 0.08), mCyan, sx + Math.sign(sx) * 0.76, 1.6, 0.4);
  }
  // hip + waist
  mk(new THREE.BoxGeometry(4.3, 1.0, 1.75), mDark, 0, 2.95, -0.12);
  mk(new THREE.BoxGeometry(3.1, 0.5, 1.4), mBody, 0, 3.5, -0.05);
  mk(new THREE.BoxGeometry(2.2, 0.24, 0.1), mTrim, 0, 3.0, 0.8);
  // torso
  mk(new THREE.BoxGeometry(4.8, 3.0, 2.5), mBody, 0, 5.02, 0);
  mk(new THREE.BoxGeometry(4.25, 0.65, 2.7), mArmor, 0, 6.4, 0.02);
  mk(new THREE.BoxGeometry(1.2, 2.5, 0.55), mArmor, -2.28, 4.95, 1.1, 0, 0.27, 0);
  mk(new THREE.BoxGeometry(1.2, 2.5, 0.55), mArmor, 2.28, 4.95, 1.1, 0, -0.27, 0);
  mk(new THREE.BoxGeometry(2.95, 0.55, 0.55), mDark, 0, 5.86, 1.2);
  mk(new THREE.BoxGeometry(2.7, 0.6, 0.55), mDark, 0, 3.15, 1.1);
  mk(new THREE.BoxGeometry(0.55, 1.9, 0.28), mBody, -2.18, 4.9, 1.2, 0, 0.25, 0);
  mk(new THREE.BoxGeometry(0.55, 1.9, 0.28), mBody, 2.18, 4.9, 1.2, 0, -0.25, 0);
  mk(new THREE.BoxGeometry(0.08, 1.5, 0.08), mCyan, -1.72, 5.0, 1.32);
  mk(new THREE.BoxGeometry(0.08, 1.5, 0.08), mCyan, 1.72, 5.0, 1.32);
  mk(new THREE.CylinderGeometry(0.92, 1.05, 0.5, 20), mDark, 0, 6.92, 0.05);
  // back assembly
  mk(new THREE.BoxGeometry(2.8, 1.5, 0.9), mDark, 0, 6.7, -1.25);
  mk(new THREE.BoxGeometry(1.4, 0.6, 0.5), mBody, -1.8, 7.0, -1.2);
  mk(new THREE.BoxGeometry(1.4, 0.6, 0.5), mBody, 1.8, 7.0, -1.2);
  mk(new THREE.BoxGeometry(0.16, 1.6, 0.3), mArmor, -1.55, 7.7, -1.0, 0, 0, 0.22);
  mk(new THREE.BoxGeometry(0.16, 1.6, 0.3), mArmor, 1.55, 7.7, -1.0, 0, 0, -0.22);
  mk(new THREE.BoxGeometry(2.2, 0.12, 0.1), mTrim, 0, 7.25, -0.82);

  // shoulders + missile pods
  const podPositions = [];
  for (const sx of [-3.18, 3.18]) {
    mk(new THREE.BoxGeometry(1.75, 1.75, 2.25), mDark, sx, 6.22, 0);
    mk(new THREE.BoxGeometry(2.05, 0.82, 2.55), mArmor, sx, 6.82, 0.04);
    mk(new THREE.BoxGeometry(1.72, 0.2, 2.6), hazardMat, sx, 6.36, 0.05);
    for (let i = 0; i < 3; i++) {
      mk(new THREE.CylinderGeometry(0.17, 0.17, 0.72, 14), mDark, sx - 0.46 + i * 0.46, 6.2, 1.28, Math.PI / 2, 0, 0);
      mk(new THREE.CylinderGeometry(0.22, 0.22, 0.09, 16), mTrim, sx - 0.46 + i * 0.46, 6.2, 1.64, Math.PI / 2, 0, 0);
    }
    mk(new THREE.BoxGeometry(1.58, 0.32, 0.2), mBody, sx, 5.9, 1.58);
    mk(new THREE.BoxGeometry(0.3, 0.6, 1.5), mArmor, sx + Math.sign(sx) * 0.95, 6.55, -0.1);
    mk(new THREE.BoxGeometry(0.08, 1.1, 0.08), mCyan, sx + Math.sign(sx) * 1.02, 5.95, 0.6);
    podPositions.push(new THREE.Vector3(sx, 6.25, -62.72));
  }
  // arms
  for (const sx of [-3.6, 3.6]) {
    mk(new THREE.SphereGeometry(0.58, 16, 12), mDark, sx, 5.45, 0.1);
    mk(new THREE.BoxGeometry(0.98, 1.8, 1.2), mBody, sx + Math.sign(sx) * 0.12, 4.68, 0.08);
    mk(new THREE.BoxGeometry(1.08, 1.7, 1.3), mDark, sx + Math.sign(sx) * 0.24, 3.05, 0.56);
    mk(new THREE.BoxGeometry(1.2, 0.95, 1.35), mArmor, sx + Math.sign(sx) * 0.24, 2.08, 0.72);
    for (let i = 0; i < 3; i++) mk(new THREE.BoxGeometry(0.07, 0.3, 0.07), mTrim, sx + Math.sign(sx) * 0.24 - 0.3 + i * 0.3, 3.3, 1.24);
    mk(new THREE.BoxGeometry(0.5, 0.38, 0.2), mTrim, sx + Math.sign(sx) * 0.24, 3.05, 1.22);
  }
  // head
  mk(new THREE.BoxGeometry(1.42, 0.95, 1.3), mDark, 0, 7.18, 0.3);
  mk(new THREE.BoxGeometry(1.02, 0.17, 0.08), mEye, 0, 7.2, 0.98);
  mk(new THREE.BoxGeometry(0.18, 0.9, 0.22), mArmor, -0.82, 7.72, 0.18, 0, 0, 0.34);
  mk(new THREE.BoxGeometry(0.18, 0.9, 0.22), mArmor, 0.82, 7.72, 0.18, 0, 0, -0.34);
  mk(new THREE.BoxGeometry(0.7, 0.14, 0.2), mBody, 0, 7.62, 0.65);
  mk(new THREE.BoxGeometry(0.3, 0.06, 0.06), mCyan, 0, 7.56, 0.9);
  const eyeGlow = glowSprite(T, 0xff5a3a, 2.4, 0.55);
  eyeGlow.position.set(0, 7.2, 1.12);
  g.add(eyeGlow);

  // chest core
  const coreMat = stdMat(0x3a1608, 0.35, 0.3, 0xff7a3a, 3.1);
  const core = mk(new THREE.SphereGeometry(0.62, 24, 18), coreMat, 0, 4.3, 1.36);
  core.castShadow = false;
  mk(new THREE.TorusGeometry(1.02, 0.16, 14, 48), mDark, 0, 4.3, 1.3);
  mk(new THREE.TorusGeometry(1.3, 0.07, 12, 48), mTrim, 0, 4.3, 1.26);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * TAU + TAU / 8;
    mk(new THREE.BoxGeometry(0.42, 0.16, 0.5), mDark, Math.cos(a) * 1.18, 4.3 + Math.sin(a) * 1.18, 1.26, 0, 0, a + Math.PI / 2);
  }
  const coreGlow = glowSprite(T, 0xff8a4f, 4.6, 0.5);
  coreGlow.position.set(0, 4.3, 1.72);
  g.add(coreGlow);
  const coreGlow2 = glowSprite(T, 0xffe0b0, 2.2, 0.55);
  coreGlow2.position.set(0, 4.3, 1.8);
  g.add(coreGlow2);

  // shield bubble + rings
  const shieldMat = new THREE.MeshBasicMaterial({
    color: 0x7fe6ff, transparent: true, opacity: 0.025, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
  });
  const shield = new THREE.Mesh(new THREE.SphereGeometry(5.6, 28, 18), shieldMat);
  shield.scale.set(1.06, 0.88, 0.82);
  shield.position.set(0, 4.2, 0.5);
  g.add(shield);
  const shieldRingMat = new THREE.MeshBasicMaterial({
    color: 0x7fe6ff, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending,
    depthWrite: false, toneMapped: false,
  });
  const shieldRings = [];
  for (let i = 0; i < 2; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.25, 0.028, 6, 80), shieldRingMat);
    ring.position.set(0, 4.2, 0.5);
    ring.rotation.x = Math.PI / 2 + (i === 0 ? 0.22 : -0.16);
    ring.rotation.y = i === 0 ? 0.1 : -0.24;
    g.add(ring);
    shieldRings.push(ring);
  }

  // missile pod muzzle flashes
  const podFlashes = [];
  for (const sx of [-3.18, 3.18]) {
    const fl = glowSprite(T, 0xffc070, 3.0, 0);
    fl.position.set(sx, 6.25, 1.9);
    g.add(fl);
    podFlashes.push(fl);
  }

  // pick proxy
  const proxy = new THREE.Mesh(new THREE.BoxGeometry(8.3, 7.8, 4.6), PICK_MAT);
  proxy.position.set(0, 3.95, 0.3);
  g.add(proxy);
  // extra armour, hydraulics, vents, cooling stacks and stencils (visual only; pick proxy untouched)
  ART.decorateBoss(g, T);
  gameScene.add(g);

  boss = {
    group: g, core, coreMat, coreGlow, coreGlow2, shieldMat, shieldRings, eyeGlow, podFlashes,
    corePos: new THREE.Vector3(0, 4.3, -63.13),
    pods: podPositions,
    hp: 3, active: false, enraged: false, fireT: 2.4, podIndex: 0, shieldFlash: 0,
  };
  bossEntity = {
    kind: 'boss', alive: true, frozen: false, freezable: false, displayName: '零号守卫',
    hitMeshes: [proxy], freezeDenied: '机甲护盾：停摆钉无法冻结',
  };
  setEntityHits(bossEntity, true);
}

function spawnBossMissile() {
  if (!boss || !boss.active || flags.victory) return null;
  if (bossMissiles.filter((m) => !m.reflected).length >= 3) return null;
  const idx = boss.podIndex % 2;
  boss.podIndex++;
  const origin = boss.pods[idx].clone();
  const g = new THREE.Group();
  g.position.copy(origin);
  const mBody = stdMat(0x3a4652, 0.86, 0.3, 0x08141c, 0.5);
  const mNose = stdMat(0x3a0c07, 0.4, 0.3, 0xff5a3a, 2.9);
  const mFin = stdMat(0x1a232c, 0.7, 0.45, 0x050b10, 0.4);
  const mStripe = stdMat(0x0d2b35, 0.5, 0.35, 0x36e0ff, 1.9);
  const body = new THREE.Mesh(missileGeoBody, mBody);
  body.rotation.x = Math.PI / 2;
  body.position.z = -0.05;
  body.castShadow = true;
  g.add(body);
  const nose = new THREE.Mesh(missileGeoNose, mNose);
  nose.rotation.x = Math.PI / 2;
  nose.position.z = 0.6;
  g.add(nose);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.09, 12), mStripe);
  band.rotation.x = Math.PI / 2;
  band.position.z = 0.2;
  g.add(band);
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(missileGeoFin, mFin);
    fin.position.z = -0.42;
    fin.rotation.z = i * Math.PI / 2 + Math.PI / 4;
    g.add(fin);
  }
  const engineMat = new THREE.SpriteMaterial({
    map: T.glow, color: 0xffb060, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const engine = new THREE.Sprite(engineMat);
  engine.scale.setScalar(1.5);
  engine.position.z = -0.66;
  g.add(engine);
  const auraMat = new THREE.SpriteMaterial({
    map: T.glow, color: 0xff5a3c, transparent: true, opacity: 0.55,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const aura = new THREE.Sprite(auraMat);
  aura.scale.setScalar(2.2);
  g.add(aura);
  const ice = makeIceShell(new THREE.IcosahedronGeometry(0.68, 1));
  g.add(ice);
  ice.visible = false;
  const proxy = new THREE.Mesh(missileGeoProxy, PICK_MAT);
  g.add(proxy);
  gameScene.add(g);

  const target = _tmpA.set(player.pos.x, player.pos.y + 1.1, player.pos.z);
  const dir = target.clone().sub(origin).normalize();
  const e = {
    kind: 'missile', alive: true, frozen: false, freezable: true, displayName: '导弹',
    reflected: false, targetCore: false,
    group: g, dir, speed: boss.enraged ? 6.7 : 5.3, turn: boss.enraged ? 1.5 : 1.05, life: 11,
    hitMeshes: [proxy], ice, tints: collectTints(g), aura, engine, auraMat, engineMat,
    onFreeze() {
      if (this.aura) this.aura.material.color.setHex(0x6ff3ff);
      if (this.engine) this.engine.visible = false;
    },
    onUnfreeze() {
      if (this.reflected) return;
      if (this.aura) this.aura.material.color.setHex(0xff5a3c);
      if (this.engine) this.engine.visible = true;
    },
  };
  g.quaternion.setFromUnitVectors(Z_AXIS, dir);
  setEntityHits(e, true);
  bossMissiles.push(e);
  if (boss.podFlashes && boss.podFlashes[idx]) boss.podFlashes[idx].material.opacity = 0.95;
  sfx.play('missile');
  burst(origin, 0xffb060, 5, 1.8, 0.22, 0.3, { grav: 0.2 });
  return e;
}

function removeMissile(m) {
  if (!m) return;
  if (m.frozenEntry) unfreezeEntity(m.frozenEntry, true);
  setEntityHits(m, false);
  m.alive = false;
  m.frozen = false;
  gameScene.remove(m.group);
  const i = bossMissiles.indexOf(m);
  if (i >= 0) bossMissiles.splice(i, 1);
}

function clearBossMissiles() {
  const list = bossMissiles.slice();
  for (const m of list) removeMissile(m);
}

function missileUnfrozenHit(e, point) {
  spark(point, 0xffb060, true);
  sfx.play('armor');
  showHitmark(0xffb060);
  toastOnce('missileFrozenFirst', '导弹：先右键冻结，再瞄准核心左键反射', 'warn', 1800);
}

function reflectMissile(entry) {
  const m = entry.entity;
  unfreezeEntity(entry, true);
  if (!m.alive || m.reflected) return;
  m.reflected = true;
  m.freezable = false;
  m.life = 2.7;
  m.speed = 30;
  const aim = camera.getWorldDirection(_tmpA).normalize();
  m.dir.copy(aim);
  m.targetCore = true; // reflected missiles are guided back into the exposed core
  m.group.quaternion.setFromUnitVectors(Z_AXIS, m.dir);
  setEntityHits(m, false);
  if (m.aura) { m.aura.material.color.setHex(0x7ff4ff); m.aura.material.opacity = 0.8; }
  if (m.engine) { m.engine.visible = true; m.engine.material.color.setHex(0x7ff4ff); }
  sfx.play('reflect');
  burst(m.group.position, 0x9ff6ff, 12, 2.8, 0.28, 0.4, { grav: 0.2 });
  freezeRing(m.group.position, 0x9ff8ff, 2.6);
  showHitmark(0xffe0a0);
  addShake(0.12);
  toastOnce('reflectGood', '导弹已锁定核心 · 反击！', 'good', 1300);
}

function updateMissiles(dt) {
  for (let i = bossMissiles.length - 1; i >= 0; i--) {
    const m = bossMissiles[i];
    if (!m.alive || m.frozen) continue;
    const pos = m.group.position;
    if (m.reflected) {
      const toCore = _tmpC.copy(boss.corePos).sub(pos);
      const d = toCore.length();
      if (m.targetCore) steerDir(m.dir, toCore.normalize(), 10.5 * dt);
      pos.addScaledVector(m.dir, m.speed * dt);
      m.group.quaternion.setFromUnitVectors(Z_AXIS, m.dir);
      if (boss.active && (d < 1.35 || pos.distanceTo(boss.corePos) < 1.15)) {
        hitBossCore(pos.clone());
        removeMissile(m);
        continue;
      }
      if (Math.random() < dt * 40) burst(pos, 0x9ff4ff, 1, 0.5, 0.22, 0.22, { opacity: 0.7 });
      m.life -= dt;
      if (m.life <= 0 || pos.y < 0.1 || Math.abs(pos.x) > 7.9 || pos.z < -69.8 || pos.z > -47.2) {
        burst(pos, 0x9ff4ff, 8, 2.0, 0.26, 0.34, { grav: 0.4 });
        removeMissile(m);
      }
      continue;
    }
    // hostile homing missile
    const target = _tmpC.set(player.pos.x, player.pos.y + 1.05, player.pos.z);
    const desired = _tmpD.copy(target).sub(pos).normalize();
    steerDir(m.dir, desired, m.turn * dt);
    pos.addScaledVector(m.dir, m.speed * dt);
    m.group.quaternion.setFromUnitVectors(Z_AXIS, m.dir);
    m.life -= dt;
    if (Math.random() < dt * 22) burst(pos, 0xff9a5a, 1, 0.55, 0.22, 0.28, { grav: 0, opacity: 0.7 });
    if (pos.distanceTo(target) < 1.2) {
      burst(pos, 0xff9a5a, 16, 3.2, 0.34, 0.5, { grav: 1.0 });
      removeMissile(m);
      damagePlayer(26, 'missile');
      addShake(0.55);
      continue;
    }
    if (m.life <= 0 || pos.y < 0.08 || pointInSolid(pos.x, pos.y, pos.z, 0.02)) {
      burst(pos, 0xff9a5a, 10, 2.6, 0.3, 0.4, { grav: 1.0 });
      removeMissile(m);
    }
  }
}

function updateBoss(dt) {
  if (!boss) return;
  const t = state.worldTime;
  boss.coreMat.emissiveIntensity = 2.8 + Math.sin(t * 3.4) * 0.65;
  boss.coreGlow.material.opacity = 0.4 + Math.sin(t * 3.4) * 0.1;
  boss.coreGlow2.material.opacity = 0.48 + Math.sin(t * 4.1 + 1) * 0.12;
  boss.eyeGlow.material.opacity = 0.45 + Math.sin(t * 2.2) * 0.12;
  boss.shieldFlash = Math.max(0, boss.shieldFlash - dt * 3.2);
  boss.shieldMat.opacity = damp(boss.shieldMat.opacity, boss.active ? 0.028 + boss.shieldFlash * 0.22 : 0.012, 7, dt);
  boss.shieldRings[0].rotation.z = t * 0.14;
  boss.shieldRings[1].rotation.z = -t * 0.1;
  for (const fl of boss.podFlashes) fl.material.opacity = Math.max(0, fl.material.opacity - dt * 5.5);

  if (!boss.active || flags.victory || state.screen !== 'playing') return;
  boss.fireT -= dt;
  if (boss.fireT <= 0) {
    if (bossMissiles.filter((m) => !m.reflected).length < 3) {
      spawnBossMissile();
      boss.fireT = (boss.enraged ? 1.6 : 2.35) + Math.random() * 0.45;
    } else {
      boss.fireT = 0.4;
    }
  }
}

function bossShieldHit(point) {
  spark(point, 0x7fe8ff, true);
  sfx.play('armor');
  showHitmark(0x7fe8ff);
  if (boss) boss.shieldFlash = 1.0;
  toastOnce('bossShield', '护盾吸收常规火力 · 冻结导弹后瞄准核心反射', 'warn', 2400);
}

function hitBossCore(point) {
  if (!boss || !boss.active || flags.victory) return;
  boss.hp = Math.max(0, boss.hp - 1);
  boss.shieldFlash = 1.6;
  addShake(0.65);
  const p = boss.corePos.clone();
  burst(p, 0x9ff6ff, 24, 5.2, 0.42, 0.72, { grav: 0.8 });
  burst(p, 0xffb060, 28, 6.4, 0.5, 0.78, { grav: 1.2 });
  freezeRing(p, 0xffc070, 6.5);
  freezeRing(p, 0x9ff8ff, 9.0);
  sfx.play('bossHit');
  showHitmark(0xffc070);
  updateBossHud();
  if (boss.hp <= 0) {
    victory();
    return;
  }
  boss.enraged = boss.hp <= 1;
  sfx.play('bossAlarm');
  toast(`核心受损 ${boss.hp}/3 · 机甲进入过载`, 2500, 'warn');
  updateObjective();
}

function startBossFight(initial) {
  if (!boss) return;
  flags.bossStarted = true;
  flags.bossActive = true;
  boss.active = true;
  boss.hp = 3;
  boss.enraged = false;
  boss.fireT = 2.5;
  boss.podIndex = 0;
  boss.shieldFlash = 0;
  boss.group.position.set(0, 0, -64.5);
  boss.group.rotation.set(0, 0, 0);
  boss.coreMat.emissive.setHex(0xff7a3a);
  boss.coreMat.emissiveIntensity = 3.1;
  boss.coreGlow.visible = true;
  boss.coreGlow2.visible = true;
  boss.eyeGlow.visible = true;
  clearBossMissiles();
  if (bossDoor) setDoorOpen(bossDoor, false);
  UI.bossBar.classList.remove('hidden');
  updateBossHud();
  updateObjective();
  if (initial) {
    sfx.play('bossWake');
    addShake(0.4);
    toast('零号守卫苏醒 · 右键冻结导弹，瞄准核心后左键反击', 3400, 'danger');
  }
}

// ============================================================================
// 14. First-person pistol + camera
// ============================================================================
const WEAPON_BASE = { px: 0.30, py: -0.245, pz: -0.52, rx: 0.02, ry: 0.075, rz: -0.02 };
let weaponRoot = null;
let weaponMag = null;
let weaponMuzzle = null;
let weaponFlash = null;
let weaponMagBaseY = 0;
let weaponSprintT = 0;

function buildWeapon() {
  weaponRoot = new THREE.Group();
  weaponRoot.position.set(WEAPON_BASE.px, WEAPON_BASE.py, WEAPON_BASE.pz);
  weaponRoot.rotation.set(WEAPON_BASE.rx, WEAPON_BASE.ry, WEAPON_BASE.rz);
  weaponRoot.scale.setScalar(0.88);
  camera.add(weaponRoot);

  const mSteelDark = stdMat(0x364654, 0.66, 0.34, 0x091620, 0.6);
  const mSteel = stdMat(0xaec1d0, 0.8, 0.22, 0x0e1c25, 0.45);
  const mChrome = stdMat(0xc2d0dc, 0.96, 0.14, 0x0c1a23, 0.3);
  const mBrass = stdMat(0x9c7e4c, 0.9, 0.32, 0x1a1206, 0.25);
  const mDark = stdMat(0x161e26, 0.44, 0.54, 0x03080c, 0.35);
  const mRubber = stdMat(0x161b21, 0.06, 0.9, 0x020406, 0.3);
  const mCyan = stdMat(0x0c2f3a, 0.35, 0.3, 0x40ebff, 2.4);
  const mAmber = stdMat(0x3a2208, 0.35, 0.3, 0xff9a3a, 1.8);
  const mGlove = stdMat(0x1d2732, 0.08, 0.85, 0x030609, 0.3);
  const mSleeve = stdMat(0x121a22, 0.06, 0.92, 0x020406, 0.25);
  // stronger studio reflections on the close-up hero metal
  mSteelDark.envMapIntensity = 1.0;
  mSteel.envMapIntensity = 1.2;
  mChrome.envMapIntensity = 1.35;
  mBrass.envMapIntensity = 1.05;

  const wadd = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    if (geo.type === 'BoxGeometry') {
      const {width:w,height:h,depth:d}=geo.parameters;
      geo = new RoundedBoxGeometry(w,h,d,1,Math.min(.006,.27*Math.min(w,h,d)));
    }
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.scale.set(sx, sy, sz);
    m.castShadow = false;
    m.receiveShadow = false;
    parent.add(m);
    return m;
  };

  // --- slide & frame ---
  wadd(weaponRoot, new THREE.BoxGeometry(0.086, 0.096, 0.36), mSteelDark, 0, 0.032, -0.07);
  wadd(weaponRoot, new THREE.BoxGeometry(0.052, 0.024, 0.31), mSteel, 0, 0.09, -0.07);
  wadd(weaponRoot, new THREE.BoxGeometry(0.074, 0.062, 0.07), mSteelDark, 0, 0.032, -0.262);
  // rear serrations
  for (let i = 0; i < 6; i++) {
    wadd(weaponRoot, new THREE.BoxGeometry(0.091, 0.056, 0.008), mDark, 0, 0.052, 0.062 + i * 0.013);
  }
  // ejection port (right side)
  wadd(weaponRoot, new THREE.BoxGeometry(0.006, 0.03, 0.08), mDark, 0.045, 0.064, -0.025);
  wadd(weaponRoot, new THREE.BoxGeometry(0.007, 0.012, 0.075), mSteel, 0.0465, 0.048, -0.025);
  // chamfered side armour plates, accent channels, clock emblem & engraved lettering
  for (const sx of [-1, 1]) {
    ART.addArmorPlate(weaponRoot, mSteel, {
      w: 0.245, h: 0.062, d: 0.012, bevel: 0.0045, cut: 0.008,
      x: sx * 0.0562, y: 0.037, z: -0.075, ry: sx > 0 ? Math.PI / 2 : -Math.PI / 2, cast: false, receive: false,
    });
    wadd(weaponRoot, new THREE.BoxGeometry(0.0028, 0.009, 0.112), mCyan, sx * 0.0642, 0.041, -0.098);
    wadd(weaponRoot, new THREE.BoxGeometry(0.0028, 0.007, 0.028), mAmber, sx * 0.0642, 0.061, 0.032);
    // clock emblem
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.004, 8, 22), mCyan);
    ring.position.set(sx * 0.0648, 0.041, 0.03);
    ring.rotation.y = Math.PI / 2;
    weaponRoot.add(ring);
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.0028, 0.0125, 0.0028), mCyan);
    hand.position.set(sx * 0.0662, 0.044, 0.03);
    hand.rotation.x = 0.6;
    weaponRoot.add(hand);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0032, 8, 6), mAmber);
    dot.position.set(sx * 0.0666, 0.041, 0.03);
    weaponRoot.add(dot);
    // engraved slide markings
    const eng = new THREE.Mesh(
      new THREE.PlaneGeometry(0.09, 0.015),
      ART.makeEngravingMaterial('TIMELOCK · T-0', { aspect: 0.09 / 0.015, color: '216,230,238', opacity: 0.9 })
    );
    eng.position.set(sx * 0.0631, 0.059, -0.082);
    eng.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    eng.renderOrder = 3;
    weaponRoot.add(eng);
  }
  // top-rib engraving (readable from the first-person angle)
  const engTop = new THREE.Mesh(
    new THREE.PlaneGeometry(0.11, 0.0145),
    ART.makeEngravingMaterial('停摆 · T-0 · 0160', { aspect: 0.11 / 0.0145, color: '212,228,238', opacity: 0.82, family: '"Microsoft YaHei","Consolas",sans-serif', weight: 800 })
  );
  engTop.position.set(0, 0.1025, -0.055);
  engTop.rotation.x = -Math.PI / 2;
  engTop.renderOrder = 3;
  weaponRoot.add(engTop);
  // frame
  wadd(weaponRoot, new THREE.BoxGeometry(0.08, 0.052, 0.26), mDark, 0, -0.024, -0.045);
  // under-barrel rail
  wadd(weaponRoot, new THREE.BoxGeometry(0.05, 0.032, 0.17), mDark, 0, -0.062, -0.155);
  for (let i = 0; i < 4; i++) wadd(weaponRoot, new THREE.BoxGeometry(0.056, 0.014, 0.012), mSteelDark, 0, -0.062, -0.095 - i * 0.038);

  // --- freeze emitter coils under the barrel ---
  wadd(weaponRoot, new THREE.BoxGeometry(0.04, 0.034, 0.12), mDark, 0, -0.048, -0.225);
  for (const z of [-0.18, -0.215, -0.25]) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.006, 6, 22), mCyan);
    coil.position.set(0, 0.038, z);
    weaponRoot.add(coil);
  }

  // --- barrel & muzzle ---
  const barrel = wadd(weaponRoot, new THREE.CylinderGeometry(0.023, 0.023, 0.19, 16), mDark, 0, 0.038, -0.268, Math.PI / 2);
  barrel.castShadow = false;
  wadd(weaponRoot, new THREE.CylinderGeometry(0.032, 0.032, 0.07, 16), mSteel, 0, 0.038, -0.358, Math.PI / 2);
  const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.006, 8, 22), mCyan);
  muzzleRing.position.set(0, 0.038, -0.395);
  weaponRoot.add(muzzleRing);
  wadd(weaponRoot, new THREE.CylinderGeometry(0.033, 0.033, 0.016, 16), mSteelDark, 0, 0.038, -0.332, Math.PI / 2);
  const bore = new THREE.Mesh(new THREE.CircleGeometry(0.017, 16), new THREE.MeshBasicMaterial({ color: 0x020508 }));
  bore.position.set(0, 0.038, -0.3955);
  bore.rotation.y = Math.PI;
  weaponRoot.add(bore);
  // compensator ports, chrome crown, collar & barrel bands
  for (const z of [-0.335, -0.36, -0.383]) {
    wadd(weaponRoot, new THREE.BoxGeometry(0.02, 0.012, 0.015), mDark, 0, 0.069, z);
    wadd(weaponRoot, new THREE.BoxGeometry(0.012, 0.02, 0.015), mDark, -0.032, 0.04, z);
    wadd(weaponRoot, new THREE.BoxGeometry(0.012, 0.02, 0.015), mDark, 0.032, 0.04, z);
  }
  const crown = new THREE.Mesh(new THREE.TorusGeometry(0.0275, 0.0052, 8, 22), mChrome);
  crown.position.set(0, 0.038, -0.391);
  weaponRoot.add(crown);
  const brakeCollar = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.006, 8, 22), mChrome);
  brakeCollar.position.set(0, 0.038, -0.322);
  weaponRoot.add(brakeCollar);
  for (const z of [-0.285, -0.305]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.0255, 0.0045, 6, 20), mChrome);
    band.position.set(0, 0.038, z);
    weaponRoot.add(band);
  }

  // --- rear & front sights ---
  wadd(weaponRoot, new THREE.BoxGeometry(0.02, 0.03, 0.016), mDark, -0.024, 0.118, 0.085);
  wadd(weaponRoot, new THREE.BoxGeometry(0.02, 0.03, 0.016), mDark, 0.024, 0.118, 0.085);
  wadd(weaponRoot, new THREE.BoxGeometry(0.03, 0.012, 0.018), mDark, 0, 0.112, 0.085);
  wadd(weaponRoot, new THREE.BoxGeometry(0.013, 0.03, 0.02), mDark, 0, 0.114, -0.252);
  wadd(weaponRoot, new THREE.BoxGeometry(0.009, 0.009, 0.006), mCyan, 0, 0.132, -0.258);
  // fibre-optic rear dots & protective front sight wings
  wadd(weaponRoot, new THREE.BoxGeometry(0.0085, 0.0085, 0.006), mCyan, -0.021, 0.132, 0.076);
  wadd(weaponRoot, new THREE.BoxGeometry(0.0085, 0.0085, 0.006), mCyan, 0.021, 0.132, 0.076);
  wadd(weaponRoot, new THREE.BoxGeometry(0.006, 0.034, 0.028), mSteelDark, -0.028, 0.122, -0.252, 0, 0, 0.22);
  wadd(weaponRoot, new THREE.BoxGeometry(0.006, 0.034, 0.028), mSteelDark, 0.028, 0.122, -0.252, 0, 0, -0.22);
  // hammer
  wadd(weaponRoot, new THREE.BoxGeometry(0.04, 0.036, 0.05), mSteel, 0, 0.064, 0.127, -0.25);
  const hammerRing = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.005, 6, 18), mSteel);
  hammerRing.position.set(0, 0.085, 0.145);
  hammerRing.rotation.y = Math.PI / 2;
  weaponRoot.add(hammerRing);

  // --- trigger guard & trigger ---
  const guard = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.006, 8, 24), mSteelDark);
  guard.position.set(0, -0.072, -0.022);
  guard.rotation.y = Math.PI / 2;
  weaponRoot.add(guard);
  wadd(weaponRoot, new THREE.BoxGeometry(0.018, 0.046, 0.012), mSteel, 0, -0.068, 0.0, 0.3);
  // controls, slide-stop lever, take-down pin, magazine release & a hint of brass in the port
  wadd(weaponRoot, new THREE.BoxGeometry(0.006, 0.018, 0.05), mBrass, 0.0405, 0.063, -0.026);
  wadd(weaponRoot, new THREE.BoxGeometry(0.0055, 0.014, 0.075), mSteel, -0.0632, 0.012, -0.02);
  wadd(weaponRoot, new THREE.BoxGeometry(0.008, 0.026, 0.02), mSteel, -0.0642, 0.018, 0.026);
  const takePin = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.008, 14), mChrome);
  takePin.rotation.z = Math.PI / 2;
  takePin.position.set(-0.0638, -0.009, 0.018);
  weaponRoot.add(takePin);
  wadd(weaponRoot, new THREE.BoxGeometry(0.007, 0.011, 0.034), mAmber, -0.0636, 0.066, 0.046);
  const magRelease = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 12), mSteel);
  magRelease.rotation.z = Math.PI / 2;
  magRelease.position.set(-0.053, -0.075, 0.052);
  weaponRoot.add(magRelease);

  // --- grip (angled) ---
  const grip = new THREE.Group();
  grip.position.set(0, -0.062, 0.05);
  grip.rotation.x = -0.29;
  weaponRoot.add(grip);
  wadd(grip, new THREE.BoxGeometry(0.076, 0.2, 0.1), mRubber, 0, -0.1, 0);
  wadd(grip, new THREE.BoxGeometry(0.07, 0.17, 0.028), mDark, 0, -0.09, -0.055);
  wadd(grip, new THREE.BoxGeometry(0.05, 0.03, 0.18), mDark, 0, -0.012, 0.0);
  for (let i = 0; i < 7; i++) {
    wadd(grip, new THREE.BoxGeometry(0.08, 0.008, 0.022), mDark, 0, -0.03 - i * 0.026, 0.048);
  }
  for (const sx of [-1, 1]) {
    wadd(grip, new THREE.BoxGeometry(0.0045, 0.105, 0.014), mCyan, sx * 0.039, -0.115, -0.01);
    wadd(grip, new THREE.BoxGeometry(0.0045, 0.05, 0.06), mSteelDark, sx * 0.039, -0.07, 0.02);
    for (const gy of [-0.036, -0.168]) {
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.011, 12), mSteel);
      screw.rotation.z = Math.PI / 2;
      screw.position.set(sx * 0.0405, gy, 0.007);
      grip.add(screw);
    }
  }
  const lanyard = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.0042, 6, 16), mChrome);
  lanyard.position.set(0, -0.204, 0.035);
  grip.add(lanyard);
  // --- magazine (animated) ---
  weaponMag = new THREE.Group();
  weaponMag.position.set(0, -0.145, 0.0);
  grip.add(weaponMag);
  weaponMagBaseY = weaponMag.position.y;
  wadd(weaponMag, new THREE.BoxGeometry(0.068, 0.22, 0.086), mSteelDark, 0, -0.095, 0);
  wadd(weaponMag, new THREE.BoxGeometry(0.08, 0.024, 0.1), mSteel, 0, -0.212, 0);
  for (const sx of [-1, 1]) {
    wadd(weaponMag, new THREE.BoxGeometry(0.004, 0.13, 0.02), mAmber, sx * 0.0365, -0.08, 0);
    wadd(weaponMag, new THREE.BoxGeometry(0.004, 0.036, 0.05), mDark, sx * 0.0365, 0.0, 0);
  }

  // --- glove + sleeve ---
  const sleeveEnd = new THREE.Vector3(0.025, -0.17, 0.11);
  const sleeveStart = new THREE.Vector3(0.16, -0.55, 0.32);
  const dir = sleeveEnd.clone().sub(sleeveStart);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.078, dir.length(), 14), mSleeve);
  sleeve.position.copy(sleeveStart).addScaledVector(dir, 0.5);
  sleeve.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
  weaponRoot.add(sleeve);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.06, 14), mDark);
  cuff.position.copy(sleeveEnd).addScaledVector(dir.clone().normalize(), -0.035);
  cuff.quaternion.copy(sleeve.quaternion);
  weaponRoot.add(cuff);
  const cuffStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.0595, 0.0595, 0.012, 14), mCyan);
  cuffStripe.position.copy(cuff.position);
  cuffStripe.quaternion.copy(cuff.quaternion);
  weaponRoot.add(cuffStripe);
  const glove = new THREE.Mesh(new THREE.SphereGeometry(0.078, 16, 12), mGlove);
  glove.scale.set(0.85, 1.08, 1.0);
  glove.position.set(0.012, -0.155, 0.1);
  weaponRoot.add(glove);
  // knuckle guard plate & seam on the glove
  wadd(weaponRoot, new THREE.BoxGeometry(0.05, 0.02, 0.058), mSteelDark, 0.022, -0.089, 0.088, 0.16);
  wadd(weaponRoot, new THREE.BoxGeometry(0.016, 0.009, 0.032), mCyan, 0.04, -0.075, 0.088, 0.16);
  // fingers wrapping the grip front
  for (let i = 0; i < 4; i++) {
    const finger = wadd(weaponRoot, new THREE.BoxGeometry(0.072, 0.024, 0.032), mGlove, 0.006, -0.105 - i * 0.032, 0.004, -0.12);
    finger.rotation.z = -0.08;
  }
  // thumb
  wadd(weaponRoot, new THREE.BoxGeometry(0.03, 0.07, 0.035), mGlove, -0.045, -0.095, 0.05, -0.25, 0, 0.25);

  // muzzle marker + flash
  // The rear of the slide stays in view even during recoil.
  wadd(weaponRoot,new THREE.BoxGeometry(.068,.072,.009),mSteelDark,0,.038,.113);
  wadd(weaponRoot,new THREE.BoxGeometry(.052,.057,.004),mDark,0,.038,.119);
  for(const x of [-.021,.021]) for(const y of [.015,.061]) {
    wadd(weaponRoot,new THREE.CylinderGeometry(.0036,.0036,.003,10),mSteel,x,y,.122,Math.PI/2);
    wadd(weaponRoot,new THREE.CylinderGeometry(.0018,.0018,.003,6),mDark,x,y,.1225,Math.PI/2);
  }
  for(let i=0;i<6;i++){
    wadd(weaponRoot,new THREE.BoxGeometry(.045,.003,.004),mDark,0,.103,-.192+i*.012);
  }
  wadd(weaponRoot,new THREE.PlaneGeometry(.034,.019),
    ART.makeEngravingMaterial('T–0',{aspect:1.8,opacity:.94}),0,.042,.122);
  wadd(weaponRoot,new THREE.BoxGeometry(.02,.0025,.002),mCyan,0,.028,.122);
  weaponMuzzle = new THREE.Object3D();
  weaponMuzzle.position.set(0, 0.038, -0.42);
  weaponRoot.add(weaponMuzzle);
  const flashMat = new THREE.SpriteMaterial({
    map: T.glow, color: 0xffc070, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  weaponFlash = new THREE.Sprite(flashMat);
  weaponFlash.position.set(0, 0.04, -0.47);
  weaponFlash.scale.setScalar(0.62);
  weaponFlash.visible = false;
  weaponRoot.add(weaponFlash);

  weaponRoot.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = false;
      o.receiveShadow = false;
      o.frustumCulled = false;
    }
  });
}

function triggerMuzzle(color, freeze) {
  muzzleT = 0.065;
  muzzleIsFreeze = freeze;
  if (!weaponFlash) return;
  weaponFlash.material.color.setHex(color);
  weaponFlash.material.opacity = 1;
  weaponFlash.visible = true;
  weaponFlash.material.rotation = Math.random() * TAU;
  const s = (freeze ? 0.85 : 0.62) * (0.85 + Math.random() * 0.35);
  weaponFlash.scale.setScalar(s);
}

function updateWeapon(dt) {
  if (!weaponRoot) return;
  const moving = player.grounded && Math.hypot(player.vel.x, player.vel.z) > 0.6;
  const sprinting = moving && (keys.has('ShiftLeft') || keys.has('ShiftRight'));
  weaponSprintT = damp(weaponSprintT, sprinting ? 1 : 0, 8, dt);
  weaponRecoil = damp(weaponRecoil, 0, 14, dt);
  weaponFreezeKick = damp(weaponFreezeKick, 0, 13, dt);
  swayX = damp(swayX, 0, 7.5, dt);
  swayY = damp(swayY, 0, 7.5, dt);

  const reloadP = player.reloading ? clamp(player.reloadT / RELOAD_TIME, 0, 1) : 0;
  const rl = player.reloading ? Math.sin(Math.PI * reloadP) : 0;

  const bobX = Math.sin(bobPhase) * 0.012 * bobAmp;
  const bobY = Math.abs(Math.cos(bobPhase)) * 0.012 * bobAmp;
  const px = WEAPON_BASE.px + swayX + bobX + 0.045 * rl - 0.03 * weaponSprintT;
  const py = WEAPON_BASE.py + swayY - bobY - 0.18 * rl - 0.055 * weaponSprintT + Math.sin(bobPhase * 2) * 0.006 * bobAmp;
  const pz = WEAPON_BASE.pz + weaponRecoil * 0.085 + weaponFreezeKick * 0.05;
  weaponRoot.position.set(px, py, pz);
  weaponRoot.rotation.set(
    WEAPON_BASE.rx + weaponRecoil * 0.17 - 0.52 * rl - 0.12 * weaponSprintT + swayY * 1.4,
    WEAPON_BASE.ry + swayX * 1.9 + 0.16 * rl,
    WEAPON_BASE.rz + swayX * 2.6 + 0.34 * rl + weaponFreezeKick * 0.1
  );
  if (weaponMag) {
    weaponMag.position.y = weaponMagBaseY - 0.25 * rl;
    weaponMag.rotation.x = 0.32 * rl;
    weaponMag.rotation.z = -0.12 * rl;
  }
  if (weaponFlash) {
    if (muzzleT > 0) {
      muzzleT -= dt;
      weaponFlash.material.opacity = clamp(muzzleT / 0.065, 0, 1);
      weaponFlash.visible = true;
      weaponFlash.material.color.setHex(muzzleIsFreeze ? 0x7ff4ff : 0xffc070);
    } else {
      weaponFlash.visible = false;
    }
  }
}

function syncCamera(dt) {
  // shake
  shake = Math.max(0, shake - dt * 2.6);
  const sk = shake * shake;
  const t = state.worldTime;
  const sx = (Math.sin(t * 77.3) + Math.sin(t * 131.7) * 0.5) * 0.016 * sk;
  const sy = (Math.sin(t * 61.1) + Math.cos(t * 97.3) * 0.5) * 0.012 * sk;
  const sr = Math.sin(t * 87.9) * 0.018 * sk;
  if (landT > 0) landT = Math.max(0, landT - dt);
  const landDip = landT > 0 ? Math.sin((landT / 0.18) * Math.PI) * 0.075 : 0;
  const bobY = Math.sin(bobPhase * 2) * 0.03 * bobAmp;
  camera.position.set(player.pos.x + sx, player.pos.y + EYE + bobY - landDip + sy * 0.35, player.pos.z + sy);
  camera.rotation.set(player.pitch + sy * 0.5, player.yaw + sx * 0.5, sr);
  updateWeapon(dt);
  camera.updateMatrixWorld(true);
}

// ============================================================================
// 15. Player movement, collision, damage
// ============================================================================
const _aabb = { minX: 0, maxX: 0, minY: 0, maxY: 0, minZ: 0, maxZ: 0 };

function setPlayerAABB() {
  _aabb.minX = player.pos.x - P_RADIUS;
  _aabb.maxX = player.pos.x + P_RADIUS;
  _aabb.minY = player.pos.y;
  _aabb.maxY = player.pos.y + P_HEIGHT;
  _aabb.minZ = player.pos.z - P_RADIUS;
  _aabb.maxZ = player.pos.z + P_RADIUS;
}

function overlapsAABB(s) {
  return _aabb.minX < s.maxX && _aabb.maxX > s.minX &&
    _aabb.minY < s.maxY && _aabb.maxY > s.minY &&
    _aabb.minZ < s.maxZ && _aabb.maxZ > s.minZ;
}

function resolveHorizontal(axis) {
  setPlayerAABB();
  for (const s of solids) {
    if (!s.enabled || !overlapsAABB(s)) continue;
    if (axis === 'x') {
      if (player.vel.x > 0) player.pos.x = s.minX - P_RADIUS - 0.0005;
      else if (player.vel.x < 0) player.pos.x = s.maxX + P_RADIUS + 0.0005;
      else player.pos.x = player.pos.x < (s.minX + s.maxX) / 2 ? s.minX - P_RADIUS - 0.0005 : s.maxX + P_RADIUS + 0.0005;
      player.vel.x = 0;
    } else {
      if (player.vel.z > 0) player.pos.z = s.minZ - P_RADIUS - 0.0005;
      else if (player.vel.z < 0) player.pos.z = s.maxZ + P_RADIUS + 0.0005;
      else player.pos.z = player.pos.z < (s.minZ + s.maxZ) / 2 ? s.minZ - P_RADIUS - 0.0005 : s.maxZ + P_RADIUS + 0.0005;
      player.vel.z = 0;
    }
    setPlayerAABB();
  }
}

function resolveVertical(wasGrounded) {
  setPlayerAABB();
  if (player.vel.y > 0) {
    for (const s of solids) {
      if (!s.enabled || !overlapsAABB(s)) continue;
      player.pos.y = s.minY - P_HEIGHT - 0.0005;
      player.vel.y = 0;
      setPlayerAABB();
    }
    player.grounded = false;
    player.groundedOn = null;
    return;
  }
  let best = null;
  for (const s of solids) {
    if (!s.enabled || !overlapsAABB(s)) continue;
    // when a moving platform slides level with static ground, prefer the static ground so the player
    // is never accidentally carried away from an island/ledge; the platform takes over once it is the only support
    if (!best || s.maxY > best.maxY + 1e-5 || (Math.abs(s.maxY - best.maxY) <= 1e-5 && !s.owner && best.owner)) best = s;
  }
  if (best) {
    player.pos.y = best.maxY;
    player.vel.y = 0;
    player.grounded = true;
    player.groundedOn = best;
    if (!wasGrounded) {
      landT = 0.18;
    }
  } else {
    player.grounded = false;
    player.groundedOn = null;
  }
}

function updatePlayer(dt) {
  let f = 0, r = 0;
  if (keys.has('KeyW')) f += 1;
  if (keys.has('KeyS')) f -= 1;
  if (keys.has('KeyD')) r += 1;
  if (keys.has('KeyA')) r -= 1;
  const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
  let wx = -sinY * f + cosY * r;
  let wz = -cosY * f - sinY * r;
  const wl = Math.hypot(wx, wz);
  if (wl > 0.001) { wx /= wl; wz /= wl; } else { wx = 0; wz = 0; }
  const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const speed = sprint ? SPRINT_SPEED : WALK_SPEED;
  const accel = player.grounded ? 13 : 4.5;
  player.vel.x = damp(player.vel.x, wx * speed, accel, dt);
  player.vel.z = damp(player.vel.z, wz * speed, accel, dt);

  // ride moving platform
  if (player.groundedOn && player.groundedOn.owner && player.groundedOn.owner.kind === 'platform' && !player.groundedOn.owner.frozen) {
    const dz = player.groundedOn.owner.deltaZ || 0;
    if (dz !== 0) {
      player.pos.z += dz;
    }
  }

  player.vel.y -= GRAVITY * dt;
  if (player.vel.y < -34) player.vel.y = -34;
  const wasGrounded = player.grounded;
  player.pos.x += player.vel.x * dt;
  resolveHorizontal('x');
  player.pos.z += player.vel.z * dt;
  resolveHorizontal('z');
  player.pos.y += player.vel.y * dt;
  resolveVertical(wasGrounded);

  // wind barrier in the cooling duct. A safe pocket (z 2.15..4) lets the player enter, record the
  // checkpoint and aim at the ceiling fan; the gale only blocks the stretch in front of the fan.
  if (fan && !fan.frozen && player.pos.z > -2.35 && player.pos.z < 2.15) {
    const zMax = 2.55;
    if (player.pos.z < zMax) player.pos.z = Math.min(zMax, player.pos.z + 10.5 * dt);
  }

  // out of bounds / pit
  if (player.pos.y < -4.3) {
    die();
    return;
  }
  // walking animation bob phase
  const hsp = Math.hypot(player.vel.x, player.vel.z);
  if (player.grounded && hsp > 0.6) {
    bobPhase += dt * (sprint ? 12.0 : 9.2) * clamp(hsp / WALK_SPEED, 0.6, 1.5);
  }
  bobAmp = damp(bobAmp, player.grounded && hsp > 0.6 ? 1 : 0, 8, dt);
}

function addShake(v) {
  shake = clamp(Math.max(shake, v), 0, 1);
}

function damagePlayer(amount, source = '') {
  if (state.screen !== 'playing' || flags.victory) return;
  player.health = Math.max(0, player.health - amount);
  player.lastHurt = state.worldTime;
  hurtFlash = 1;
  addShake(0.4 + Math.min(0.3, amount / 100));
  sfx.play('hurt');
  updateHealthHud();
  if (player.health <= 0) {
    die();
  }
}

function startReload() {
  if (state.screen !== 'playing' || player.reloading || player.ammo >= MAG_SIZE) return;
  player.reloading = true;
  player.reloadT = 0;
  sfx.play('reload');
  updateAmmoHud();
}

// ============================================================================
// 16. Laser beam logic / mirror puzzle
// ============================================================================
const laserState = { active: false, arcs: [] };
const _shootDir = new THREE.Vector3();
const _fromVec = new THREE.Vector3();

function rayCircleXZ(ox, oz, dx, dz, cx, cz, r) {
  const fx = ox - cx, fz = oz - cz;
  const b = 2 * (fx * dx + fz * dz);
  const c = fx * fx + fz * fz - r * r;
  const disc = b * b - 4 * c;
  if (disc < 0) return Infinity;
  const sq = Math.sqrt(disc);
  const t1 = (-b - sq) / 2;
  const t2 = (-b + sq) / 2;
  if (t2 <= 0) return Infinity;
  return t1 > 0 ? t1 : Infinity;
}

function computeLaser() {
  let ox = emitterObj.pos.x, oz = emitterObj.pos.y;
  let dx = 1, dz = 0;
  const arcs = [];
  let active = false;
  for (let step = 0; step < 6; step++) {
    let bestT = Infinity;
    let kind = null;
    let mirrorHit = null;
    for (const m of mirrors) {
      const t = rayCircleXZ(ox, oz, dx, dz, m.beam.x, m.beam.y, 0.46);
      if (t > 0.08 && t < bestT) { bestT = t; kind = 'mirror'; mirrorHit = m; }
    }
    const tR = rayCircleXZ(ox, oz, dx, dz, receiverObj.pos.x, receiverObj.pos.y, 0.62);
    if (tR > 0.08 && tR < bestT) { bestT = tR; kind = 'receiver'; mirrorHit = null; }
    let tWall = Infinity;
    if (Math.abs(dx) > 1e-5) {
      const tx = ((dx > 0 ? 7.9 : -7.9) - ox) / dx;
      if (tx > 0) tWall = Math.min(tWall, tx);
    }
    if (Math.abs(dz) > 1e-5) {
      const tz = ((dz > 0 ? -38.05 : -46.8) - oz) / dz;
      if (tz > 0) tWall = Math.min(tWall, tz);
    }
    if (kind && bestT < tWall) {
      const hx = ox + dx * bestT;
      const hz = oz + dz * bestT;
      arcs.push([ox, oz, hx, hz]);
      if (kind === 'receiver') { active = true; break; }
      const nx = mirrorHit.state === 0 ? Math.SQRT1_2 : -Math.SQRT1_2;
      const nz = Math.SQRT1_2;
      const dot = dx * nx + dz * nz;
      dx = dx - 2 * dot * nx;
      dz = dz - 2 * dot * nz;
      ox = hx + dx * 0.03;
      oz = hz + dz * 0.03;
    } else {
      arcs.push([ox, oz, ox + dx * tWall, oz + dz * tWall]);
      break;
    }
  }
  return { arcs, active };
}

function updateLaser(silent = false) {
  if (!emitterObj || !receiverObj) return;
  const res = computeLaser();
  laserState.arcs = res.arcs;
  laserState.active = res.active;
  const solved = flags.laserSolved;
  const coreColor = solved ? 0xc8fbff : 0xffe3d2;
  const glowColor = solved ? 0x35d8ff : 0xff4a2f;
  receiverObj.coreMat.color.setHex(coreColor);
  receiverObj.beamGlowMat.color.setHex(glowColor);
  receiverObj.ringMat.color.setHex(solved ? 0x6fffc0 : 0xff5a40);
  receiverObj.glow.material.color.setHex(solved ? 0x6fffc0 : 0xff5a40);
  emitterObj.glow.material.color.setHex(solved ? 0x6ff3ff : 0xff6a45);
  for (const seg of laserSegments) seg.visible = false;
  for (let i = 0; i < res.arcs.length && i < laserSegments.length; i++) {
    const a = res.arcs[i];
    const sx = a[0], sz = a[1], ex = a[2], ez = a[3];
    const dir = _tmpA.set(ex - sx, 0, ez - sz);
    const len = dir.length();
    if (len < 0.03) continue;
    const seg = laserSegments[i];
    seg.visible = true;
    seg.position.set((sx + ex) / 2, 1.8, (sz + ez) / 2);
    seg.quaternion.setFromUnitVectors(UP, dir.normalize());
    seg.scale.set(1, len, 1);
  }
  if (res.arcs.length) {
    const first = res.arcs[0];
    const last = res.arcs[res.arcs.length - 1];
    laserSprites[0].position.set(first[0], 1.8, first[1]);
    laserSprites[1].position.set(last[2], 1.8, last[3]);
    laserSprites[0].visible = true;
    laserSprites[1].visible = true;
    laserSprites[0].material.color.setHex(solved ? 0x6ff3ff : 0xff7a55);
    laserSprites[1].material.color.setHex(solved ? 0x7dffc0 : 0xff7a55);
  } else {
    laserSprites[0].visible = false;
    laserSprites[1].visible = false;
  }
  if (res.active && !flags.laserSolved && !silent) {
    solveLaser();
  }
}

function solveLaser() {
  if (flags.laserSolved) return;
  flags.laserSolved = true;
  updateLaser(true);
  setDoorOpen(bossDoor, true);
  sfx.play('laser');
  sfx.play('door');
  addShake(0.14);
  const p = new THREE.Vector3(2.9, 1.8, -40.4);
  burst(p, 0xffc070, 18, 2.8, 0.3, 0.65, { grav: 0.15 });
  burst(p, 0x9ff6ff, 12, 2.0, 0.24, 0.5, { grav: 0.15 });
  freezeRing(p, 0x7dffc0, 4.2);
  showHitmark(0x7dffc0);
  toast('激光回路接通 · 机库闸门开启', 3200, 'good');
  updateObjective();
}

// ============================================================================
// 17. Shooting, freezing, entity bullet reactions, interaction
// ============================================================================
let crossTimer = 0;

function kickCrosshair() {
  UI.crosshair.classList.add('kick');
  clearTimeout(crossTimer);
  crossTimer = setTimeout(() => UI.crosshair.classList.remove('kick'), 75);
}

function showHitmark(color = 0x9ff6ff) {
  if (!UI.hitmark) return;
  UI.hitmark.style.color = '#' + new THREE.Color(color).getHexString();
  UI.hitmark.classList.add('show');
  clearTimeout(hitmarkTimer);
  hitmarkTimer = setTimeout(() => UI.hitmark.classList.remove('show'), 150);
}

function shatterTrainingDrone(e, point) {
  e.alive = false;
  setEntityHits(e, false);
  gameScene.remove(e.group);
  if (e.ice) {
    e.ice.visible = false;
    e.ice.position.copy(e.home);
  }
  flags.tutorialTargets++;
  flags.tutorialDroneDead = true;
  const p = point || e.group.position.clone();
  burst(p, 0x8ff4ff, 18, 3.4, 0.34, 0.55, { grav: 1.0 });
  burst(p, 0xffc070, 10, 2.4, 0.28, 0.5, { grav: 1.4 });
  freezeRing(p, 0x9ff8ff, 2.6);
  sfx.play('shatter');
  showHitmark(0x9ff6ff);
  addShake(0.14);
  onTutorialProgress();
}

function handleBulletEntity(e, res) {
  if (!e || !e.alive) { spark(res.point, 0xffc070); return; }
  if (e.frozen) {
    const entry = e.frozenEntry;
    if (!entry) { spark(res.point, 0x9ff6ff); return; }
    if (e.kind === 'enemy') {
      unfreezeEntity(entry, true);
      shatterEnemy(e, res.point);
    } else if (e.kind === 'trainingDrone') {
      unfreezeEntity(entry, true);
      shatterTrainingDrone(e, res.point);
    } else if (e.kind === 'missile') {
      reflectMissile(entry);
    } else {
      unfreezeEntity(entry, false);
      showHitmark(0x9ff6ff);
      if (e.kind === 'platform') toastOnce('platUnfreeze', '平台恢复移动', '', 1100);
      else if (e.kind === 'fan') toastOnce('fanUnfreeze', '风扇恢复运转 · 气流重启', 'warn', 1500);
    }
    return;
  }
  switch (e.kind) {
    case 'target': destroyTutorialTarget(e, res.point); break;
    case 'boss': bossShieldHit(res.point); break;
    case 'trainingDrone': trainingDroneShieldHit(e, res.point); break;
    case 'enemy': enemyArmorHit(e, res.point); break;
    case 'missile': missileUnfrozenHit(e, res.point); break;
    case 'fan':
    case 'platform':
      spark(res.point, 0xffb060);
      sfx.play('armor');
      showHitmark(0xffb060);
      toastOnce('freezeDevice', '该装置需用右键冻结', 'warn', 1400);
      break;
    default:
      spark(res.point, 0xffb060);
      sfx.play('impact');
      break;
  }
}

function pickFrozenMissileEntry() {
  if (!boss || !boss.active || flags.victory) return null;
  const list = frozen.filter((f) => f.entity && f.entity.kind === 'missile' && f.entity.alive && !f.entity.reflected);
  if (!list.length) return null;
  let best = list[0];
  let bd = Infinity;
  for (const f of list) {
    const d = f.entity.group.position.distanceToSquared(boss.corePos);
    if (d < bd) { bd = d; best = f; }
  }
  return best;
}

function findFrozenMissileForCore() {
  const entry = pickFrozenMissileEntry();
  if (!entry) return null;
  const aim = camera.getWorldDirection(_shootDir).normalize();
  const toCore = _tmpB.copy(boss.corePos).sub(camera.position).normalize();
  // aim-assist cone: with a frozen missile in play, looking at the glowing core fires the counterattack
  if (aim.dot(toCore) < Math.cos(18 * DEG)) return null;
  return entry;
}

function launchFrozenMissile(entry) {
  weaponRecoil = 1;
  triggerMuzzle(0x7ff4ff, true);
  addShake(0.04);
  kickCrosshair();
  sfx.play('shoot');
  const from = weaponMuzzle.getWorldPosition(new THREE.Vector3());
  spawnTracer(from, entry.entity.group.position.clone(), 0xa8f6ff, 0.03, 0.12, 0x35d8ff);
  reflectMissile(entry);
}

function shoot() {
  if (state.screen !== 'playing') return;
  // apply the newest mouse-look angles before evaluating the aim, so a flick-and-click is never one frame stale
  syncCamera(0);
  gameScene.updateMatrixWorld(true);
  // Guaranteed counterattack: if any missile is frozen and the crosshair is on/near the core, LMB launches it.
  // This works even while reloading or with an empty magazine (the frozen missile is the ammunition).
  const autoReflect = findFrozenMissileForCore();
  if (autoReflect) {
    launchFrozenMissile(autoReflect);
    return;
  }
  if (player.reloading) return;
  if (player.ammo <= 0) {
    sfx.play('empty');
    startReload();
    return;
  }
  player.ammo--;
  weaponRecoil = 1;
  triggerMuzzle(0xffc070, false);
  addShake(0.035);
  kickCrosshair();
  sfx.play('shoot');
  const origin = _tmpA.copy(camera.position);
  const dir = camera.getWorldDirection(_shootDir).normalize();
  const from = weaponMuzzle.getWorldPosition(new THREE.Vector3());
  const res = castGameRay(origin.clone(), dir.clone(), 95);
  const hitPoint = res ? res.point.clone() : origin.clone().addScaledVector(dir, 72);
  spawnTracer(from, hitPoint, 0xffd28a, 0.022, 0.08, 0xffa64a);
  if (res) {
    if (res.entity) {
      // Fallback guarantee: if the shot would land on the boss while a missile is frozen, treat it as the counterattack.
      if (res.entity.kind === 'boss') {
        const entry = pickFrozenMissileEntry();
        if (entry) {
          launchFrozenMissile(entry);
          updateAmmoHud();
          if (player.ammo <= 0) startReload();
          return;
        }
      }
      handleBulletEntity(res.entity, res);
    } else {
      spark(res.point, 0xffc070);
      sfx.play('impact');
    }
  }
  updateAmmoHud();
  if (player.ammo <= 0) startReload();
}

function freezeShot() {
  if (state.screen !== 'playing') return;
  // apply the newest mouse-look angles before casting the freeze ray
  syncCamera(0);
  gameScene.updateMatrixWorld(true);
  weaponFreezeKick = 1;
  triggerMuzzle(0x7ff4ff, true);
  addShake(0.03);
  kickCrosshair();
  const origin = _tmpA.copy(camera.position);
  const dir = camera.getWorldDirection(_shootDir).normalize();
  const from = weaponMuzzle.getWorldPosition(new THREE.Vector3());
  const res = castGameRay(origin.clone(), dir.clone(), 95);
  const hitPoint = res ? res.point.clone() : origin.clone().addScaledVector(dir, 80);
  spawnTracer(from, hitPoint, 0xa8f6ff, 0.03, 0.12, 0x35d8ff);
  if (!res) {
    sfx.play('freezeMiss');
    return;
  }
  const e = res.entity;
  if (!e) {
    spark(res.point, 0x8fe8ff);
    sfx.play('freezeMiss');
    return;
  }
  if (!e.freezable) {
    spark(res.point, 0x8fe8ff);
    sfx.play('denied');
    toastOnce('notFreezable', e.freezeDenied || '该物体无法冻结', 'warn', 1500);
    return;
  }
  if (e.frozen) {
    sfx.play('denied');
    toastOnce('alreadyFrozen', '已冻结 · 左键解除，Q 全部解除', 'warn', 1400);
    return;
  }
  if (frozen.length >= MAX_NAILS) {
    sfx.play('denied');
    toastOnce('nailsFull', '停摆钉已满 · 左键解除或按 Q 全解', 'warn', 1700);
    updateNailHud();
    return;
  }
  freezeEntity(e, res.point);
}

function handleInteract() {
  if (state.screen !== 'playing') return;
  if (consoleObj && !flags.tutorialDoorOpen) {
    const dc = Math.hypot(player.pos.x - consoleObj.pos.x, player.pos.z - consoleObj.pos.z);
    if (dc < 2.7) {
      if (flags.tutorialTargets >= 3) {
        openTutorialDoor();
      } else {
        sfx.play('denied');
        toastOnce('trainingLocked', `训练未完成：击毁全部训练靶（${flags.tutorialTargets}/3）`, 'warn', 1900);
      }
      return;
    }
  }
  let best = null;
  let bd = 3.2;
  for (const m of mirrors) {
    const d = Math.hypot(player.pos.x - m.pos.x, player.pos.z - m.pos.z);
    if (d < bd) { bd = d; best = m; }
  }
  if (best) {
    if (flags.laserSolved) {
      sfx.play('denied');
      toastOnce('laserLocked', '光路已锁定 · 穿过机库闸门', '', 1500);
      return;
    }
    best.state = best.state === 0 ? 1 : 0;
    sfx.play('mirror');
    const p = new THREE.Vector3(best.pos.x, 1.8, best.pos.z);
    burst(p, 0xb59aff, 8, 1.7, 0.2, 0.4, { grav: 0.1 });
    sparkRing(p, 0xb59aff, 1.6);
    updateLaser(false);
    updateObjective();
  }
}

// ============================================================================
// 18. HUD helpers, toasts, objective / hint / prompt
// ============================================================================
const toastThrottle = new Map();

function setText(el, txt) {
  if (el && el._txt !== txt) {
    el._txt = txt;
    el.textContent = txt;
  }
}

function toast(msg, ms = 2200, cls = '') {
  if (!UI.toast) return;
  UI.toast.textContent = msg;
  UI.toast.className = 'show' + (cls ? ' ' + cls : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { UI.toast.className = ''; }, ms);
}

function toastOnce(key, msg, cls = '', ms = 1600) {
  const now = performance.now();
  const prev = toastThrottle.get(key) || 0;
  if (now - prev < Math.max(700, ms * 0.75)) return;
  toastThrottle.set(key, now);
  toast(msg, ms, cls);
}

function updateHealthHud() {
  const hp = clamp(player.health, 0, 100);
  setText(UI.hpNum, String(Math.round(hp)));
  UI.hpFill.style.width = hp.toFixed(1) + '%';
  UI.hpTrack.classList.toggle('low', hp <= 30);
}

function updateAmmoHud() {
  setText(UI.ammo, String(player.ammo).padStart(2, '0'));
  UI.reloadTip.classList.toggle('hidden', !player.reloading);
}

function updateNailHud() {
  UI.nails.forEach((el, i) => el.classList.toggle('on', i < frozen.length));
  const info = frozen.length === 0 ? '就绪' : frozen.map((f) => f.name).join(' / ');
  setText(UI.nailInfo, info);
  UI.freezeTint.style.opacity = frozen.length === 0 ? '0' : (frozen.length >= 2 ? '0.85' : '0.45');
}

function updateCpInfo() {
  setText(UI.cpInfo, String(state.cp).padStart(2, '0') + ' / 0' + CP_MAX);
}

function updateBossHud() {
  if (!boss) return;
  const hp = Math.max(0, boss.hp);
  setText(UI.bossHpText, `${hp} / 3`);
  UI.bossSegs.forEach((el, i) => el.classList.toggle('on', i < hp));
  UI.bossBar.classList.toggle('hidden', !(flags.bossStarted && !flags.victory));
}

function updateHudAll() {
  updateHealthHud();
  updateAmmoHud();
  updateNailHud();
  updateCpInfo();
  updateBossHud();
  updateObjective();
}

function areaForZ(z) {
  if (z > 4) return '零号实验室 · 训练区';
  if (z > -6) return '冷却风道 · THERMAL DUCT';
  if (z > -24) return '守卫区 · SECURITY';
  if (z > -38) return '量子井 · QUANTUM WELL';
  if (z > -47) return '光学阵列 · OPTICAL ARRAY';
  return '零号机库 · UNIT ZERO';
}

function currentObjectiveText() {
  if (flags.victory) return '实验完成';
  if (state.cp === 0) {
    if (flags.tutorialTargets < 2) return `击毁训练靶 ${flags.tutorialTargets}/3 · 第 3 个需先冻结`;
    if (flags.tutorialTargets < 3) return `冻结护盾靶机，再左键击碎（${flags.tutorialTargets}/3）`;
    if (!flags.tutorialDoorOpen) return '靠近控制台按 E 开启训练闸门';
    return '穿过闸门，进入冷却风道';
  }
  if (state.cp === 1) {
    return fan && fan.frozen ? '气流已停 · 穿过冷却风道' : '右键冻结顶置风扇，关闭逆向气流';
  }
  if (state.cp === 2) {
    if (!flags.enemiesCleared) {
      const n = enemies.filter((e) => e.alive).length;
      return `清除守卫：先冻结再击碎（剩余 ${n}）`;
    }
    return '前往量子井边缘';
  }
  if (state.cp === 3) {
    if (!flags.enemiesCleared) return '前往量子井边缘';
    return '冻结移动平台，越过量子井';
  }
  if (state.cp === 4) {
    return flags.laserSolved ? '进入零号机库' : '旋转两面反射镜，使激光击中接收器';
  }
  if (state.cp === 5) {
    if (flags.bossActive && boss) return `冻结导弹，瞄准核心后左键反射（核心 ${boss.hp}/3）`;
    return '实验完成';
  }
  return '';
}

function updateHint() {
  if (state.screen !== 'playing') {
    if (UI.hint.classList.contains('show')) UI.hint.classList.remove('show');
    UI.hint._txt = '';
    return;
  }
  let hint = '';
  if (state.cp === 0) {
    if (flags.tutorialTargets < 3) hint = '左键射击普通训练靶；护盾靶机需先右键冻结，再左键击碎';
    else if (!flags.tutorialDoorOpen) hint = '靠近控制台按 E 开启训练闸门';
  } else if (state.cp === 1) {
    hint = fan && fan.frozen ? '风扇已冻结 · 通过后按 Q 可回收停摆钉' : '对准顶置风扇按右键冻结，气流停止后即可通过';
  } else if (state.cp === 2) {
    if (!flags.enemiesCleared) {
      hint = frozen.some((f) => f.entity && f.entity.kind === 'enemy') ? '左键击碎已冻结的守卫（停摆钉会自动回收）' : '守卫装甲坚硬：先右键冻结，再左键击碎';
    }
  } else if (state.cp === 3) {
    hint = frozen.some((f) => f.entity && f.entity.kind === 'platform') ? '跳上平台后按 Q 解冻，随平台移动到对岸' : '右键冻结近处的移动平台，跳上后按 Q 解冻';
  } else if (state.cp === 4) {
    hint = flags.laserSolved ? '机库闸门已开启 · 进入机甲实验室' : '靠近反射镜按 E 旋转 90°；右键无法冻结反射镜';
  } else if (state.cp === 5) {
    hint = frozen.some((f) => f.entity && f.entity.kind === 'missile') ? '瞄准机甲发光核心，按左键发射已冻结的导弹' : '右键冻结来袭导弹；再把准星移向核心并按左键反击';
  }
  setText(UI.hint, hint);
  UI.hint.classList.toggle('show', !!hint);
}

function updatePrompt() {
  let html = '';
  if (state.screen === 'playing') {
    if (consoleObj && !flags.tutorialDoorOpen && Math.hypot(player.pos.x - consoleObj.pos.x, player.pos.z - consoleObj.pos.z) < 2.7) {
      html = flags.tutorialTargets >= 3
        ? '<kbd>E</kbd> 启动训练闸门'
        : `<kbd>E</kbd> 控制台 · 训练靶 ${flags.tutorialTargets}/3`;
    } else {
      let best = null;
      let bd = 3.2;
      for (const m of mirrors) {
        const d = Math.hypot(player.pos.x - m.pos.x, player.pos.z - m.pos.z);
        if (d < bd) { bd = d; best = m; }
      }
      if (best) html = flags.laserSolved ? '<kbd>E</kbd> 光路已锁定' : '<kbd>E</kbd> 旋转反射镜';
    }
  }
  if (html !== promptCache) {
    promptCache = html;
    UI.prompt.innerHTML = html;
    UI.prompt.classList.toggle('show', !!html);
  }
}

function updateObjective() {
  setText(UI.objective, currentObjectiveText());
  setText(UI.area, areaForZ(player.pos.z));
  updateHint();
  updatePrompt();
}

// ============================================================================
// 19. Save / checkpoints / death / respawn / victory
// ============================================================================
function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    const cp = data && data.cp;
    if (Number.isInteger(cp) && cp >= 1 && cp <= CP_MAX) return { cp };
  } catch (e) { /* storage unavailable */ }
  return null;
}

function writeSave(cp) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ cp, at: Date.now(), v: 1 }));
  } catch (e) { /* ignore */ }
}

function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
}

function setCheckpoint(cp) {
  if (state.cp >= cp) return;
  state.cp = cp;
  writeSave(cp);
  sfx.play('checkpoint');
  toast(`检查点已记录 · ${CP_POS[cp].label}`, 2200, 'good');
  updateCpInfo();
  if (cp === 2) {
    if (fan && fan.frozenEntry) unfreezeEntity(fan.frozenEntry, true);
    resetArena(false, true);
    updateNailHud();
  } else if (cp === 3) {
    flags.enemiesCleared = true;
    flags.arenaActive = false;
    clearEnemyBolts();
  } else if (cp === 4) {
    unfreezeAll(true);
    updateNailHud();
  }
  updateObjective();
}

function triggerBossStart() {
  if (state.cp !== 4 || !flags.laserSolved) return;
  state.cp = 5;
  writeSave(5);
  sfx.play('checkpoint');
  updateCpInfo();
  startBossFight(true);
  updateHudAll();
}

function updateCheckpoints() {
  if (state.screen !== 'playing') return;
  if (state.cp === 0 && flags.tutorialDoorOpen && player.pos.z < 3.1) {
    setCheckpoint(1);
  } else if (state.cp === 1 && player.pos.z < -6.45) {
    setCheckpoint(2);
  } else if (state.cp === 2 && flags.enemiesCleared && player.pos.z < -22.4) {
    setCheckpoint(3);
  } else if (state.cp === 3 && player.pos.z < -38.8) {
    setCheckpoint(4);
  } else if (state.cp === 4 && flags.laserSolved && player.pos.z < -48.25) {
    triggerBossStart();
  }
}

function restoreAtCheckpoint(cp) {
  cp = clamp(cp | 0, 0, CP_MAX);
  state.cp = cp;
  state.victory = false;
  flags.victory = false;
  // release transient objects
  if (frozen.length) unfreezeAll(true);
  clearEnemyBolts();
  clearBossMissiles();
  // flags derived from checkpoint
  flags.tutorialTargets = cp >= 1 ? 3 : 0;
  flags.tutorialDoorOpen = cp >= 1;
  flags.tutorialDroneDead = cp >= 1;
  flags.enemiesCleared = cp >= 3;
  flags.arenaActive = cp === 2;
  flags.laserSolved = cp >= 5;
  flags.bossStarted = cp >= 5;
  flags.bossActive = cp >= 5;
  // entities
  resetTutorial(cp >= 1);
  if (fan) {
    fan.frozen = false;
    fan.frozenEntry = null;
    applyEntityTint(fan, false);
  }
  resetArena(cp >= 3, cp === 2);
  resetPlatforms();
  for (const m of mirrors) {
    m.state = cp >= 5 ? 1 : 0;
    m.targetRot = m.state === 0 ? Math.PI / 4 : -Math.PI / 4;
    m.head.rotation.y = m.targetRot;
  }
  if (bossDoor) setDoorOpen(bossDoor, false, true);
  updateLaser(true);
  if (cp >= 5) {
    startBossFight(false);
  } else {
    if (boss) {
      boss.active = false;
      boss.hp = 3;
      boss.enraged = false;
      boss.shieldFlash = 0;
      boss.shieldMat.opacity = 0.012;
      boss.group.position.set(0, 0, -64.5);
      boss.group.rotation.set(0, 0, 0);
      boss.coreMat.emissive.setHex(0xff7a3a);
      boss.coreMat.emissiveIntensity = 3.1;
      boss.coreGlow.visible = true;
      boss.coreGlow2.visible = true;
      boss.eyeGlow.visible = true;
      if (boss.podFlashes) for (const f of boss.podFlashes) f.material.opacity = 0;
    }
    flags.bossActive = false;
    flags.bossStarted = false;
    UI.bossBar.classList.add('hidden');
  }
  // player reset
  const spawn = CP_POS[cp];
  player.pos.set(spawn.x, 0, spawn.z);
  player.vel.set(0, 0, 0);
  player.yaw = spawn.yaw;
  player.pitch = 0;
  player.grounded = true;
  player.groundedOn = null;
  player.health = 100;
  player.ammo = MAG_SIZE;
  player.reloading = false;
  player.reloadT = 0;
  player.lastHurt = -99;
  keys.clear();
  hurtFlash = 0;
  shake = 0;
  landT = 0;
  bobAmp = 0;
  bobPhase = 0;
  weaponRecoil = 0;
  weaponFreezeKick = 0;
  swayX = 0;
  swayY = 0;
  muzzleT = 0;
  crossKickT = 0;
  if (UI.dmg) UI.dmg.style.opacity = '0';
  if (UI.hitmark) UI.hitmark.classList.remove('show');
  if (UI.crosshair) UI.crosshair.classList.remove('kick');
  updateHudAll();
  syncCamera(0);
}

function die() {
  if (state.screen !== 'playing') return;
  if (flags.victory) return;
  state.screen = 'dead';
  state.deaths++;
  keys.clear();
  sfx.play('death');
  clearTimeout(deathTimer);
  UI.death.classList.remove('hidden');
  UI.prompt.classList.remove('show');
  promptCache = '';
  UI.hint.classList.remove('show');
  UI.lockHint.classList.add('hidden');
  if (document.pointerLockElement === UI.canvas) document.exitPointerLock();
  deathTimer = setTimeout(respawn, 1600);
}

function respawn() {
  if (state.screen !== 'dead') return;
  clearTimeout(deathTimer);
  restoreAtCheckpoint(state.cp);
  state.screen = 'playing';
  UI.death.classList.add('hidden');
  lastFrame = performance.now();
  syncCamera(0);
  requestLock();
  updateLockHint();
  updateHudAll();
}

function victory() {
  if (state.victory || flags.victory) return;
  flags.victory = true;
  state.victory = true;
  flags.bossActive = false;
  if (boss) boss.active = false;
  state.screen = 'victory';
  keys.clear();
  clearEnemyBolts();
  clearBossMissiles();
  if (frozen.length) unfreezeAll(true);
  clearSave();
  sfx.play('victory');
  const cp = boss ? boss.corePos.clone() : new THREE.Vector3(0, 4.3, -63.1);
  burst(cp, 0x9ff6ff, 26, 5.4, 0.44, 0.8, { grav: 0.6 });
  burst(cp, 0xffb060, 28, 6.4, 0.5, 0.85, { grav: 0.9 });
  freezeRing(cp, 0x9ff8ff, 10.5);
  freezeRing(cp, 0xffc070, 7.0);
  addShake(0.9);
  if (document.pointerLockElement === UI.canvas) document.exitPointerLock();
  UI.prompt.classList.remove('show');
  promptCache = '';
  UI.hint.classList.remove('show');
  UI.lockHint.classList.add('hidden');
  victoryT = 0;
  const mm = String(Math.floor(state.playTime / 60)).padStart(2, '0');
  const ss = String(Math.floor(state.playTime % 60)).padStart(2, '0');
  setText(UI.victoryStats, `用时 ${mm}:${ss} · 死亡 ${state.deaths} 次 · 停摆钉 ${MAX_NAILS} 枚`);
  UI.victory.classList.remove('hidden');
  updateHudAll();
}

function updateVictoryFx(dt) {
  victoryT += dt;
  state.worldTime += dt;
  if (boss) {
    const k = clamp(victoryT / 1.7, 0, 1);
    boss.group.rotation.x = -0.16 * k * k;
    boss.group.position.y = -0.55 * k * k;
    boss.coreMat.emissiveIntensity = Math.max(0.1, 3.1 * (1 - k));
    boss.coreGlow.material.opacity = Math.max(0, 0.45 * (1 - k));
    boss.coreGlow2.material.opacity = Math.max(0, 0.5 * (1 - k));
    boss.eyeGlow.material.opacity = Math.max(0, 0.5 * (1 - k));
    boss.shieldMat.opacity = Math.max(0, boss.shieldMat.opacity - dt * 0.12);
    boss.shieldRings[0].rotation.z += dt * 0.6;
    boss.shieldRings[1].rotation.z -= dt * 0.5;
    if (victoryT < 2.4 && Math.random() < dt * 12) {
      const p = _tmpA.set((Math.random() - 0.5) * 4.2, 2 + Math.random() * 5, -64 + (Math.random() - 0.5) * 2.6);
      burst(p, Math.random() < 0.5 ? 0xffb060 : 0x9ff6ff, 5, 2.6, 0.3, 0.6, { grav: 0.7 });
    }
  }
  updateFx(dt);
  camera.position.set(player.pos.x, player.pos.y + EYE + Math.sin(state.worldTime * 0.8) * 0.04, player.pos.z);
  camera.rotation.set(player.pitch - 0.025, player.yaw, 0);
  camera.updateMatrixWorld(true);
}

// ============================================================================
// 20. Game update loop helpers
// ============================================================================
function updateGame(dt) {
  state.playTime += dt;
  state.worldTime += dt;
  for (const e of tutorialTargets) if (e.alive && e.update) e.update(dt, state.worldTime);
  for (const e of enemies) if (e.alive && e.update) e.update(dt, state.worldTime);
  if (fan) fan.update(dt);
  if (platformA) platformA.update(dt);
  if (platformB) platformB.update(dt);
  for (const m of mirrors) {
    const target = m.state === 0 ? Math.PI / 4 : -Math.PI / 4;
    m.head.rotation.y = damp(m.head.rotation.y, target, 11, dt);
  }
  updateDoors(dt);
  updatePlayer(dt);
  if (state.screen !== 'playing') return;
  updateEnemyBolts(dt);
  if (state.screen !== 'playing') return;
  updateMissiles(dt);
  if (state.screen !== 'playing') { updateFx(dt); return; }

  // reload timer
  if (player.reloading) {
    player.reloadT += dt;
    if (player.reloadT >= RELOAD_TIME) {
      player.reloading = false;
      player.reloadT = 0;
      player.ammo = MAG_SIZE;
      sfx.play('reloadDone');
      updateAmmoHud();
    }
  }
  // slow health regen after avoiding damage
  if (player.health > 0 && player.health < 100 && state.worldTime - player.lastHurt > 5.0) {
    player.health = Math.min(100, player.health + 7 * dt);
    updateHealthHud();
  }
  hurtFlash = Math.max(0, hurtFlash - dt * 2.4);
  UI.dmg.style.opacity = hurtFlash.toFixed(3);

  // laser pulse look
  if (receiverObj) {
    receiverObj.beamGlowMat.opacity = 0.25 + Math.sin(state.worldTime * 5.2) * 0.045;
    receiverObj.glow.material.opacity = (flags.laserSolved ? 0.5 : 0.38) + Math.sin(state.worldTime * 4.0) * 0.08;
    if (emitterObj) emitterObj.glow.material.opacity = 0.45 + Math.sin(state.worldTime * 4.4) * 0.08;
    receiverObj.coreMat.opacity = 0.9 + Math.sin(state.worldTime * 5.2) * 0.06;
  }
  if (gameDust) {
    gameDust.rotation.y = Math.sin(state.worldTime * 0.05) * 0.02;
    gameDust.position.y = Math.sin(state.worldTime * 0.25) * 0.08;
  }
  if (coreLightRefs.pitGlow) coreLightRefs.pitGlow.material.opacity = 0.24 + Math.sin(state.worldTime * 0.9) * 0.05;

  updateWind(dt);
  updateNailMarkers(state.worldTime);
  updateBoss(dt);
  if (state.screen !== 'playing') { updateFx(dt); return; }
  updateCheckpoints();
  updateObjective();
  syncCamera(dt);
  updateFx(dt);
}

// ============================================================================
// 21. Flow: menu / start / pause / pointer lock
// ============================================================================
function hideAllOverlays() {
  for (const el of [UI.menu, UI.pause, UI.death, UI.victory]) {
    if (el) el.classList.add('hidden');
  }
}

function updateMenuButtons() {
  const save = readSave();
  if (save) {
    setText(UI.btnStartText, `继续实验 · 检查点 ${String(save.cp).padStart(2, '0')}`);
    UI.btnReset.classList.remove('hidden');
  } else {
    setText(UI.btnStartText, '开始实验');
    UI.btnReset.classList.add('hidden');
  }
}

function startRun(cp, fresh) {
  sfx.init();
  clearTimeout(deathTimer);
  hideAllOverlays();
  if (fresh) {
    clearSave();
    state.cp = 0;
  }
  state.deaths = 0;
  state.playTime = 0;
  state.screen = 'playing';
  restoreAtCheckpoint(cp);
  state.screen = 'playing';
  UI.hud.classList.remove('hidden');
  UI.pause.classList.add('hidden');
  UI.death.classList.add('hidden');
  UI.victory.classList.add('hidden');
  UI.bossBar.classList.toggle('hidden', !(flags.bossStarted && !flags.victory));
  updateLockHint();
  lastFrame = performance.now();
  requestLock();
}

function goMenu() {
  clearTimeout(deathTimer);
  state.screen = 'menu';
  keys.clear();
  if (document.pointerLockElement === UI.canvas) document.exitPointerLock();
  hideAllOverlays();
  UI.hud.classList.add('hidden');
  UI.menu.classList.remove('hidden');
  UI.lockHint.classList.add('hidden');
  UI.prompt.classList.remove('show');
  UI.hint.classList.remove('show');
  promptCache = '';
  updateMenuButtons();
  lastFrame = performance.now();
}

function pauseGame() {
  if (state.screen !== 'playing') return;
  state.screen = 'paused';
  keys.clear();
  setText(UI.pauseInfo, `检查点 ${String(state.cp).padStart(2, '0')} / 0${CP_MAX} · ${CP_POS[state.cp].label}`);
  UI.pause.classList.remove('hidden');
  UI.prompt.classList.remove('show');
  UI.hint.classList.remove('show');
  UI.lockHint.classList.add('hidden');
  promptCache = '';
  if (document.pointerLockElement === UI.canvas) document.exitPointerLock();
  lastFrame = performance.now();
}

function updateLockHint() {
  if (!UI.lockHint) return;
  UI.lockHint.classList.toggle('hidden', !(state.screen === 'playing' && !state.locked));
}

function lockFailed() {
  if (state.screen === 'paused') {
    setText(UI.pauseInfo, '鼠标锁定被浏览器暂缓，请再点一次「继续实验」');
  } else if (state.screen === 'playing') {
    updateLockHint();
  }
}

function requestLock() {
  if (document.pointerLockElement === UI.canvas) return;
  if (state.screen !== 'playing' && state.screen !== 'paused') return;
  try {
    const p = UI.canvas.requestPointerLock();
    if (p && typeof p.catch === 'function') p.catch(() => lockFailed());
  } catch (e) {
    lockFailed();
  }
}

// ============================================================================
// 22. Input events
// ============================================================================
function onResize() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  title.resize(w, h);
}

document.addEventListener('pointerlockchange', () => {
  state.locked = document.pointerLockElement === UI.canvas;
  updateLockHint();
  if (state.locked) {
    if (state.screen === 'paused') {
      state.screen = 'playing';
      UI.pause.classList.add('hidden');
      lastFrame = performance.now();
      syncCamera(0);
      updateObjective();
    }
  } else if (state.screen === 'playing') {
    pauseGame();
  }
});
document.addEventListener('pointerlockerror', () => { lockFailed(); });

document.addEventListener('mousemove', (ev) => {
  if (state.screen !== 'playing' || !state.locked) return;
  const mx = ev.movementX || 0;
  const my = ev.movementY || 0;
  player.yaw -= mx * 0.0021;
  player.pitch = clamp(player.pitch - my * 0.0021, -1.45, 1.45);
  swayX = clamp(swayX - mx * 0.00026, -0.035, 0.035);
  swayY = clamp(swayY + my * 0.00026, -0.03, 0.03);
});

function onKeyDown(ev) {
  sfx.init();
  if (state.screen !== 'playing') return;
  if (ev.code === 'Space' || ev.code === 'Tab') ev.preventDefault();
  keys.add(ev.code);
  if (ev.repeat) return;
  if (ev.code === 'Space') {
    if (player.grounded) {
      player.vel.y = JUMP_V;
      player.grounded = false;
      player.groundedOn = null;
      landT = 0;
    }
  } else if (ev.code === 'KeyR') {
    startReload();
  } else if (ev.code === 'KeyQ') {
    unfreezeAll(false);
  } else if (ev.code === 'KeyE') {
    handleInteract();
  }
}

function onKeyUp(ev) {
  keys.delete(ev.code);
}

window.addEventListener('keydown', onKeyDown);
window.addEventListener('keyup', onKeyUp);
window.addEventListener('blur', () => keys.clear());
window.addEventListener('pointerdown', () => sfx.init(), { passive: true });
window.addEventListener('resize', onResize);

document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.screen === 'playing') pauseGame();
});

function onCanvasMouseDown(ev) {
  sfx.init();
  if (state.screen !== 'playing') return;
  if (!state.locked) {
    requestLock();
    return;
  }
  if (ev.button === 0) shoot();
  else if (ev.button === 2) freezeShot();
}
UI.canvas.addEventListener('mousedown', onCanvasMouseDown);
UI.canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());

UI.btnStart.addEventListener('click', () => {
  sfx.init();
  sfx.play('ui');
  const save = readSave();
  if (save) startRun(save.cp, false);
  else startRun(0, true);
});
UI.btnReset.addEventListener('click', () => {
  sfx.init();
  sfx.play('ui');
  startRun(0, true);
});
UI.btnResume.addEventListener('click', () => {
  sfx.init();
  requestLock();
});
UI.btnRestart.addEventListener('click', () => {
  sfx.init();
  sfx.play('ui');
  startRun(0, true);
});
UI.btnMenu.addEventListener('click', () => {
  sfx.init();
  sfx.play('ui');
  goMenu();
});
UI.btnRespawn.addEventListener('click', () => {
  sfx.init();
  respawn();
});
UI.btnAgain.addEventListener('click', () => {
  sfx.init();
  sfx.play('ui');
  startRun(0, true);
});
UI.btnVictoryMenu.addEventListener('click', () => {
  sfx.init();
  sfx.play('ui');
  goMenu();
});

// ============================================================================
// 23. Main loop
// ============================================================================
function animate(now) {
  requestAnimationFrame(animate);
  const raw = (now - lastFrame) / 1000;
  lastFrame = now;
  const dt = clamp(Number.isFinite(raw) && raw > 0 ? raw : 0.016, 0, 0.05);
  if (state.screen === 'menu') {
    title.update(dt);
    renderFilm(title.scene, title.camera);
    return;
  }
  if (state.screen === 'playing' && !debugHold) {
    updateGame(dt);
  } else if (state.screen === 'victory') {
    updateVictoryFx(dt);
  }
  const far = tutorialDoor.amount < .001 && camera.position.z > 4.1 ? 17 :
    bossDoor.amount < .001 && camera.position.z > -46.8 ? Math.max(26,camera.position.z+53) : 105;
  if (far !== camera.far) {
    camera.far = far;
    camera.updateProjectionMatrix();
  }
  renderFilm(gameScene, camera);
}

// ============================================================================
// 24. Boot
// ============================================================================
function boot() {
  buildLighting();
  buildLab();
  buildLaserDevices();
  buildFan();
  createTutorialTargets();
  createPlatforms();
  createEnemies();
  buildBoss();
  buildWeapon();
  initFx();

  // --- cinematic environment reflections: procedural studio -> PMREM (shared by game + title) ---
  const envTex = ART.createEnvironment(renderer);
  gameScene.environment = envTex;
  title.scene.environment = envTex;

  // --- layered hard-surface architecture, fixtures, markings & contact shadows (visual only) ---
  ART.buildGameArchitecture(gameScene, T);
  ART.decorateCrates(crateList, T);

  // --- external PBR surface pack (./surfaces.js), installed synchronously once the scenes are fully built ---
  if (typeof installSurfaces === 'function') {
    try {
      installSurfaces(THREE, gameScene, title.scene, renderer).catch(console.error);
    } catch (err) {
      console.error('installSurfaces failed:', err);
    }
  }

  restoreAtCheckpoint(0);
  state.screen = 'menu';
  UI.hud.classList.add('hidden');
  UI.menu.classList.remove('hidden');
  UI.pause.classList.add('hidden');
  UI.death.classList.add('hidden');
  UI.victory.classList.add('hidden');
  UI.bossBar.classList.add('hidden');
  UI.lockHint.classList.add('hidden');
  updateMenuButtons();
  updateLockHint();
  window.__timelockReady = true;
  lastFrame = performance.now();
  requestAnimationFrame(animate);
}

// Debug / automated test hooks (not shown in UI, does not alter gameplay rules)
window.__timelock = {
  state,
  flags,
  player,
  get boss() { return boss; },
  get enemies() { return enemies; },
  get tutorialTargets() { return tutorialTargets; },
  get mirrors() { return mirrors; },
  get frozen() { return frozen; },
  get bossMissiles() { return bossMissiles; },
  get enemyBolts() { return enemyBolts; },
  debug: {
    hold(v) { debugHold = !!v; },
    step(dt = 1 / 60, n = 1) {
      for (let i = 0; i < n; i++) {
        if (state.screen === 'playing') updateGame(dt);
        else if (state.screen === 'victory') updateVictoryFx(dt);
      }
    },
    startAt(cp = 0, fresh = false) { startRun(cp, fresh); return state.screen; },
    teleport(x, y, z) {
      player.pos.set(x, y, z);
      player.vel.set(0, 0, 0);
      player.grounded = true;
      player.groundedOn = null;
      syncCamera(0);
    },
    lookAt(x, y, z) {
      const dx = x - camera.position.x;
      const dy = y - camera.position.y;
      const dz = z - camera.position.z;
      player.yaw = Math.atan2(-dx, -dz);
      player.pitch = clamp(Math.atan2(dy, Math.hypot(dx, dz)), -1.45, 1.45);
      syncCamera(0);
      camera.updateMatrixWorld(true);
    },
    fire() { gameScene.updateMatrixWorld(true); shoot(); },
    freeze() { gameScene.updateMatrixWorld(true); freezeShot(); },
    interact() { handleInteract(); },
    q() { unfreezeAll(false); },
    reload() { startReload(); },
    respawn() { respawn(); },
    key(code, down = true) { if (down) keys.add(code); else keys.delete(code); },
    bossDoor() { return bossDoor ? { open: bossDoor.open, amount: bossDoor.amount } : null; },
    platformInfo() {
      return [platformA, platformB].map((p) => (p ? { z: +p.z.toFixed(2), frozen: p.frozen } : null));
    },
    snapshot() {
      return {
        screen: state.screen,
        cp: state.cp,
        locked: state.locked,
        x: +player.pos.x.toFixed(2),
        y: +player.pos.y.toFixed(2),
        z: +player.pos.z.toFixed(2),
        yaw: +player.yaw.toFixed(3),
        pitch: +player.pitch.toFixed(3),
        grounded: player.grounded,
        groundedOnPlatform: !!(player.groundedOn && player.groundedOn.owner && player.groundedOn.owner.kind === 'platform'),
        health: Math.round(player.health),
        ammo: player.ammo,
        reloading: player.reloading,
        frozen: frozen.map((f) => f.name),
        frozenCount: frozen.length,
        tutorialTargets: flags.tutorialTargets,
        consoleReady: !!(consoleObj && consoleObj.ready),
        tutorialDoorFlag: flags.tutorialDoorOpen,
        tutorialDoorCollider: !!(tutorialDoor && tutorialDoor.collider.enabled),
        fanFrozen: !!(fan && fan.frozen),
        enemiesAlive: enemies.filter((e) => e.alive).length,
        enemiesCleared: flags.enemiesCleared,
        arenaActive: flags.arenaActive,
        laserSolved: flags.laserSolved,
        mirrorStates: mirrors.map((m) => m.state),
        bossDoorCollider: !!(bossDoor && bossDoor.collider.enabled),
        bossActive: flags.bossActive,
        bossHp: boss ? boss.hp : -1,
        bossMissiles: bossMissiles.map((m) => ({ reflected: !!m.reflected, frozen: !!m.frozen, z: +m.group.position.z.toFixed(2), x: +m.group.position.x.toFixed(2), y: +m.group.position.y.toFixed(2) })),
        enemyBolts: enemyBolts.length,
        victory: !!state.victory,
        deaths: state.deaths,
        time: +state.playTime.toFixed(2),
        platforms: [platformA, platformB].map((p) => (p ? +p.z.toFixed(2) : null)),
        save: readSave(),
      };
    },
  },
};

try {
  boot();
} catch (err) {
  console.error(err);
  showBootError('初始化失败：' + (err && err.message ? err.message : String(err)));
  window.__timelockReady = true;
}
