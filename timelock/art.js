// TIMELOCK · cinematic hard-surface art kit (procedural, no external assets)
// Adds batched industrial architecture, fixtures, decals, contact shadows, environment reflections
// and close-up detail helpers. Purely visual: none of these meshes join collision or raycast lists.
import * as THREE from './three.module.js';
import { glowSprite, makeHazardMaterial } from './gfx.js?v=02';

const TAU = Math.PI * 2;
const UP = new THREE.Vector3(0, 1, 0);
const _dummy = new THREE.Object3D();
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _qA = new THREE.Quaternion();

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_CYL = new THREE.CylinderGeometry(1, 1, 1, 12, 1);
const PLANE_CACHE = new Map();

function cachedPlane(w, h) {
  const key = w.toFixed(3) + 'x' + h.toFixed(3);
  let g = PLANE_CACHE.get(key);
  if (!g) {
    g = new THREE.PlaneGeometry(w, h);
    PLANE_CACHE.set(key, g);
  }
  return g;
}

function std(color, metalness = 0.78, roughness = 0.38, emissive = 0x000000, ei = 0, envI = 0.85, surface = 'metal') {
  const m = new THREE.MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity: ei });
  m.envMapIntensity = envI;
  if (surface && metalness >= 0.35 && ei < 1.2) m.userData.surface = surface;
  return m;
}

let _palette = null;
let _paletteShared = null;

export function getArtPalette(shared) {
  if (_palette && _paletteShared === shared) return _palette;
  const glowColor = (hex, mul = 1.25) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mul) });
  const P = {
    _shared: shared,
    // structural metals (tagged 'metal' for the external surfaces module)
    armor: std(0x2b3744, 0.8, 0.4, 0x060b10, 0.35, 0.85),
    armorLight: std(0x50616f, 0.84, 0.33, 0x070e14, 0.3, 0.9),
    armorWarm: std(0x56463e, 0.74, 0.42, 0x120a06, 0.25, 0.75),
    gunmetal: std(0x1a222b, 0.78, 0.42, 0x04080c, 0.3, 0.7),
    dark: std(0x0d131a, 0.6, 0.55, 0x020508, 0.3, 0.5),
    deeper: std(0x05090d, 0.3, 0.72, 0x000000, 0, 0.3, null),
    steel: std(0x8b9ba9, 0.9, 0.27, 0x070e14, 0.3, 1.0),
    chrome: std(0xb7c6d3, 0.96, 0.15, 0x0b1720, 0.25, 1.15),
    copper: std(0x96593a, 0.88, 0.38, 0x1b0a05, 0.25, 0.9),
    brass: std(0x9a7c4c, 0.9, 0.34, 0x1a1206, 0.25, 0.9),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0e1217, metalness: 0.05, roughness: 0.9, envMapIntensity: 0.3 }),
    hazard: makeHazardMaterial(shared, 2, 1, { emissiveIntensity: 0.1 }),
    // self-lit surfaces (never handed to the PBR surface swapper)
    glowWhite: glowColor(0xe6f2fa, 1.2),
    glowCool: glowColor(0xb9e0f7, 1.25),
    glowCyan: glowColor(0x66dff2, 1.15),
    glowCyanDim: glowColor(0x1c6f85, 1.0),
    glowAmber: glowColor(0xffb055, 1.25),
    glowAmberDim: glowColor(0x7e4c18, 1.0),
    glowWarm: glowColor(0xffe1b8, 1.25),
    glowRed: glowColor(0xff5a44, 1.2),
    glowRedDim: glowColor(0x6e1e15, 1.0),
    glowViolet: glowColor(0xa98cff, 1.1),
    glowGreen: glowColor(0x7dffc0, 1.05),
  };
  _palette = P;
  _paletteShared = shared;
  return P;
}

// ============================================================================
// Instanced batching — every box / pipe using the same material collapses into 1 draw call.
// ============================================================================
export class DecorBatch {
  constructor() {
    this.boxes = new Map();
    this.cyls = new Map();
  }

  box(mat, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) {
    let arr = this.boxes.get(mat);
    if (!arr) { arr = []; this.boxes.set(mat, arr); }
    arr.push({ x, y, z, w, h, d, rx, ry, rz });
    return this;
  }

  cyl(mat, ax, ay, az, bx, by, bz, r) {
    let arr = this.cyls.get(mat);
    if (!arr) { arr = []; this.cyls.set(mat, arr); }
    arr.push({ ax, ay, az, bx, by, bz, r });
    return this;
  }

  build(parent, opts = {}) {
    // Keep the boxes on opposite sides of a closed door in separate bounds.
    if (opts.name === 'game-architecture' && !opts.section) {
      const zones = Array.from({length:6}, () => new DecorBatch());
      for (const kind of ['boxes','cyls']) {
        for (const [mat,items] of this[kind]) for (const it of items) {
          const z = it.z ?? (it.az + it.bz) / 2;
          const pool = zones[[4,-6,-24,-38,-47].filter(edge=>z<edge).length][kind];
          if (!pool.has(mat)) pool.set(mat,[]);
          pool.get(mat).push(it);
        }
        this[kind].clear();
      }
      return zones.flatMap(zone=>zone.build(parent,{...opts,section:true}));
    }
    const out = [];
    for (const [mat, items] of this.boxes) {
      if (!items.length) continue;
      const mesh = new THREE.InstancedMesh(UNIT_BOX, mat, items.length);
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        _dummy.position.set(it.x, it.y, it.z);
        _dummy.rotation.set(it.rx, it.ry, it.rz);
        _dummy.scale.set(it.w, it.h, it.d);
        _dummy.updateMatrix();
        mesh.setMatrixAt(i, _dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.castShadow = opts.castShadow !== false;
      mesh.receiveShadow = opts.receiveShadow !== false;
      mesh.frustumCulled = true;
      mesh.name = (opts.name || 'decor') + '-boxes';
      if (opts.parentGroup) mesh.userData.batch = true;
      parent.add(mesh);
      out.push(mesh);
    }
    for (const [mat, items] of this.cyls) {
      if (!items.length) continue;
      const mesh = new THREE.InstancedMesh(UNIT_CYL, mat, items.length);
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        _vA.set(it.bx - it.ax, it.by - it.ay, it.bz - it.az);
        const len = _vA.length();
        if (len < 1e-4) { _vA.set(0, 1, 0); }
        _dummy.position.set((it.ax + it.bx) / 2, (it.ay + it.by) / 2, (it.az + it.bz) / 2);
        _qA.setFromUnitVectors(UP, _vA.normalize());
        _dummy.quaternion.copy(_qA);
        _dummy.scale.set(it.r, Math.max(len, 0.001), it.r);
        _dummy.updateMatrix();
        mesh.setMatrixAt(i, _dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.castShadow = opts.castShadow !== false;
      mesh.receiveShadow = opts.receiveShadow !== false;
      mesh.frustumCulled = true;
      mesh.name = (opts.name || 'decor') + '-cyl';
      parent.add(mesh);
      out.push(mesh);
    }
    this.boxes.clear();
    this.cyls.clear();
    return out;
  }
}

// Chamfered armour plate (ExtrudeGeometry with bevel). Use sparingly for hero pieces.
export function addArmorPlate(parent, mat, o = {}) {
  const { w = 1, h = 1, d = 0.08, bevel = 0.028, cut = 0.035, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true, receive = true } = o;
  const hw = w / 2, hh = h / 2;
  const c = Math.min(cut, hw * 0.45, hh * 0.45);
  const b = Math.min(bevel, Math.min(hw, hh) * 0.2, d * 0.45);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + c, -hh);
  shape.lineTo(hw - c, -hh);
  shape.lineTo(hw, -hh + c);
  shape.lineTo(hw, hh - c);
  shape.lineTo(hw - c, hh);
  shape.lineTo(-hw + c, hh);
  shape.lineTo(-hw, hh - c);
  shape.lineTo(-hw, -hh + c);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.005, d - b * 2),
    bevelEnabled: b > 0,
    bevelThickness: b,
    bevelSize: b * 0.85,
    bevelSegments: 2,
    curveSegments: 1,
    steps: 1,
  });
  geo.translate(0, 0, -Math.max(0.005, d - b * 2) / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

// ============================================================================
// Text / paint decals (transparent, worn, no bloom)
// ============================================================================
function fitFont(g, text, maxW, maxH, weight, family) {
  let size = Math.round(maxH);
  for (let i = 0; i < 6; i++) {
    g.font = `${weight} ${size}px ${family}`;
    const w = g.measureText(text).width;
    if (w <= maxW) break;
    size = Math.max(12, Math.round(size * (maxW / w) * 0.96));
  }
  return size;
}

function erodePaint(g, w, h, amount = 0.4, scale = 1) {
  g.save();
  g.globalCompositeOperation = 'destination-out';
  const n = Math.round(90 * amount);
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(0,0,0,${0.25 + Math.random() * 0.65})`;
    g.fillRect(Math.random() * w, Math.random() * h, (3 + Math.random() * 34) * scale, (1 + Math.random() * 4) * scale);
  }
  for (let i = 0; i < Math.round(10 * amount); i++) {
    g.strokeStyle = `rgba(0,0,0,${0.25 + Math.random() * 0.5})`;
    g.lineWidth = (0.8 + Math.random() * 2.2) * scale;
    const x = Math.random() * w, y = Math.random() * h;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (Math.random() - 0.5) * 80 * scale, y + (Math.random() - 0.5) * 14 * scale);
    g.stroke();
  }
  // chipped vertical peel streaks
  for (let i = 0; i < Math.round(7 * amount); i++) {
    const x = Math.random() * w;
    const y = Math.random() * h * 0.6;
    g.fillStyle = `rgba(0,0,0,${0.15 + Math.random() * 0.3})`;
    g.fillRect(x, y, (2 + Math.random() * 5) * scale, (14 + Math.random() * 46) * scale);
  }
  g.restore();
}

export function makeStencilMaterial(text, o = {}) {
  const { color = '198,214,222', opacity = 1, aspect = 2, weight = 900, family = '"Arial Black","Impact","Microsoft YaHei",sans-serif', spacing = 0.04, worn = 0.4 } = o;
  const h = 256;
  const w = Math.max(128, Math.min(2048, Math.round(h * aspect)));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.clearRect(0, 0, w, h);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  try { g.letterSpacing = `${(spacing * 100).toFixed(1)}px`; } catch (e) { /* older canvas */ }
  const size = fitFont(g, text, w * 0.9, h * 0.78, weight, family);
  g.font = `${weight} ${size}px ${family}`;
  g.fillStyle = `rgba(${color},0.96)`;
  g.fillText(text, w / 2, h * 0.52);
  g.font = `${weight} ${size}px ${family}`;
  if (worn > 0) erodePaint(g, w, h, worn, Math.min(1.4, w / 900));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return new THREE.MeshBasicMaterial({
    map: tex, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide,
    toneMapped: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
  });
}

export function addStencilPlane(parent, text, o = {}) {
  const { w = 2, h = 1, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = false } = o;
  const mat = makeStencilMaterial(text, { ...o, aspect: w / h });
  const mesh = new THREE.Mesh(cachedPlane(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.renderOrder = 2;
  parent.add(mesh);
  return mesh;
}

// Small engraved technical lettering (used on the hero pistol / armour plates)
export function makeEngravingMaterial(text, o = {}) {
  const { color = '212,228,236', opacity = 0.9, aspect = 6, weight = 700, family = '"Consolas","Microsoft YaHei",monospace', spacing = 0.12 } = o;
  const h = 96;
  const w = Math.max(128, Math.min(1024, Math.round(h * aspect)));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.clearRect(0, 0, w, h);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  try { g.letterSpacing = `${(spacing * 40).toFixed(1)}px`; } catch (e) { /* older canvas */ }
  const size = fitFont(g, text, w * 0.92, h * 0.62, weight, family);
  g.font = `${weight} ${size}px ${family}`;
  g.fillStyle = `rgba(${color},0.92)`;
  g.fillText(text, w / 2, h * 0.52);
  // micro wear
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 14; i++) {
    g.fillStyle = `rgba(0,0,0,${0.25 + Math.random() * 0.45})`;
    g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 10, 1 + Math.random() * 2);
  }
  g.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return new THREE.MeshBasicMaterial({
    map: tex, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide,
    toneMapped: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
  });
}

// ----------------------------------------------------------------------------
// Worn floor / wall paint markings
// ----------------------------------------------------------------------------
const _decalMats = new Map();

function decalCanvas(kind, tint) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 512);
  if (kind === 'hazardBand') {
    c.height = 128;
    g.fillStyle = '#0b0d10';
    g.fillRect(0, 0, 512, 128);
    g.fillStyle = tint || '#e6aa3a';
    for (let x = -128; x < 640; x += 96) {
      g.beginPath();
      g.moveTo(x, 128); g.lineTo(x + 48, 128); g.lineTo(x + 48 + 128, 0); g.lineTo(x + 128, 0);
      g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(0,0,0,0.18)';
    for (let y = 0; y < 128; y += 10) g.fillRect(0, y, 512, 2);
    erodePaint(g, 512, 128, 0.85, 0.9);
  } else if (kind === 'line') {
    c.height = 64;
    g.fillStyle = tint || 'rgba(210,220,224,0.9)';
    g.fillRect(0, 14, 512, 34);
    erodePaint(g, 512, 64, 0.8, 0.7);
    g.clearRect(0, 0, 12, 64);
    g.clearRect(500, 0, 12, 64);
  } else if (kind === 'chevron') {
    c.width = 256; c.height = 512;
    g.strokeStyle = tint || 'rgba(224,178,74,0.92)';
    g.lineWidth = 44;
    g.lineJoin = 'miter';
    for (const oy of [190, 330]) {
      g.beginPath();
      g.moveTo(54, oy + 70); g.lineTo(128, oy - 24); g.lineTo(202, oy + 70);
      g.stroke();
    }
    erodePaint(g, 256, 512, 0.75, 0.9);
  } else if (kind === 'hatch') {
    g.strokeStyle = tint || 'rgba(220,172,66,0.85)';
    g.lineWidth = 16;
    for (let i = -512; i < 1024; i += 64) {
      g.beginPath(); g.moveTo(i, 512); g.lineTo(i + 512, 0); g.stroke();
    }
    erodePaint(g, 512, 512, 0.7, 1.0);
  } else if (kind === 'grid') {
    g.strokeStyle = tint || 'rgba(200,214,222,0.55)';
    g.lineWidth = 5;
    for (let i = 0; i <= 512; i += 128) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
    }
    erodePaint(g, 512, 512, 0.65, 1.0);
  } else if (kind === 'ring') {
    g.strokeStyle = tint || 'rgba(220,172,66,0.85)';
    g.lineWidth = 26;
    for (let a = 0; a < TAU; a += 0.55) {
      g.beginPath(); g.arc(256, 256, 208, a, a + 0.44); g.stroke();
    }
    erodePaint(g, 512, 512, 0.75, 1.0);
  } else if (kind === 'bars') {
    g.fillStyle = tint || 'rgba(220,222,224,0.75)';
    for (let i = 0; i < 4; i++) g.fillRect(20 + i * 122, 10, 46, 492);
    erodePaint(g, 512, 512, 0.7, 1.0);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function getDecalMaterial(kind, opts = {}) {
  const key = kind + '|' + (opts.tint || '');
  let mat = _decalMats.get(key);
  if (!mat) {
    mat = new THREE.MeshBasicMaterial({
      map: decalCanvas(kind, opts.tint || ''),
      transparent: true,
      opacity: opts.opacity ?? 1,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: true,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    _decalMats.set(key, mat);
  }
  return mat;
}

export function addFloorDecal(parent, kind, o = {}) {
  const { x = 0, z = 0, w = 1, h = 1, rot = 0, y = 0.034, opacity } = o;
  const mat = getDecalMaterial(kind, o);
  const mesh = new THREE.Mesh(cachedPlane(w, h), mat);
  mesh.position.set(x, y, z);
  mesh.rotation.set(-Math.PI / 2, 0, rot || 0);
  mesh.renderOrder = 1;
  if (opacity != null) {
    mesh.material = mat.clone();
    mesh.material.opacity = opacity;
  }
  parent.add(mesh);
  return mesh;
}

// Soft contact shadows (baked AO blobs under crates / pedestals / hero props)
let _shadowTex = null;
const _shadowMats = {};
function getShadowTexture() {
  if (_shadowTex) return _shadowTex;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);
  const gr = g.createRadialGradient(128, 128, 8, 128, 128, 126);
  gr.addColorStop(0, 'rgba(0,0,0,0.92)');
  gr.addColorStop(0.42, 'rgba(0,0,0,0.62)');
  gr.addColorStop(0.75, 'rgba(0,0,0,0.2)');
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  _shadowTex = new THREE.CanvasTexture(c);
  _shadowTex.anisotropy = 2;
  return _shadowTex;
}

function shadowMaterial(level = 'md') {
  if (_shadowMats[level]) return _shadowMats[level];
  const op = level === 'deep' ? 0.78 : level === 'soft' ? 0.42 : 0.6;
  const mat = new THREE.MeshBasicMaterial({
    map: getShadowTexture(), transparent: true, opacity: op, depthWrite: false,
    color: 0x000000, toneMapped: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  _shadowMats[level] = mat;
  return mat;
}

export function addContactShadow(parent, x, z, w, d, o = {}) {
  const mesh = new THREE.Mesh(cachedPlane(w, d), shadowMaterial(o.level || 'md'));
  mesh.position.set(x, o.y ?? 0.027, z);
  mesh.rotation.set(-Math.PI / 2, 0, o.rot || 0);
  mesh.renderOrder = 1;
  parent.add(mesh);
  return mesh;
}

// ============================================================================
// Procedural PBR environment for PMREM reflections
// ============================================================================
export function createEnvironment(renderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x05090e);
  const geos = [];
  const mats = [];
  const panel = (hex, mul, w, h, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mul), side: THREE.DoubleSide, toneMapped: false });
    const geo = new THREE.PlaneGeometry(w, h);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    envScene.add(mesh);
    geos.push(geo);
    mats.push(mat);
  };
  // overhead cool softboxes along the hall
  for (const z of [-10, -4, 2, 8]) panel(0xd8ecff, 2.35, 5.4, 1.25, 0, 10, z, Math.PI / 2, 0, 0);
  // side cool fill panels
  panel(0xbfe0ff, 1.7, 2.0, 9.0, -11, 4.5, -3, 0, Math.PI / 2, 0);
  panel(0x9ad8ff, 1.25, 3.0, 8.0, 12, 4.5, -5, 0, -Math.PI / 2, 0);
  // warm practical accents
  panel(0xffb265, 1.45, 5.0, 2.2, -8, 2.2, -10, 0, 0.5, 0);
  panel(0xffd7a0, 1.05, 2.4, 1.4, 8, 5.5, 4, 0, -0.8, 0);
  // cyan / amber strip accents
  panel(0x62dcff, 1.4, 0.35, 8.0, 11, 3.0, 4, 0, -Math.PI / 2, 0);
  panel(0x62dcff, 1.15, 0.3, 7.0, -10, 3.0, 5, 0, Math.PI / 2, 0);
  panel(0xff8a4a, 1.2, 0.3, 6.0, 4, 2.8, -13, 0, 0, 0);
  // distant horizon band for readable silhouettes on metals
  panel(0x1c3a52, 1.0, 26, 2.2, 0, 1.3, -14, 0, 0, 0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.045, 0.1, 60);
  pmrem.dispose();
  for (const g of geos) g.dispose();
  for (const m of mats) m.dispose();
  return rt.texture;
}

// ============================================================================
// Fixtures & service details
// ============================================================================
export function addLinearFixture(parent, batch, P, o = {}) {
  const {
    x = 0, y = 4.9, z = 0, len = 3.0, along = 'x', ceilingY = null,
    colorMat = P.glowCool, housingMat = P.dark, glowColor = 0xbfe4ff, glow = 0.11, glowScale = 1,
  } = o;
  const L = len;
  const hx = along === 'x' ? L + 0.36 : 0.32;
  const hz = along === 'x' ? 0.32 : L + 0.36;
  batch.box(housingMat, x, y, z, hx, 0.15, hz);
  batch.box(P.steel, x, y + 0.085, z, hx + 0.08, 0.035, hz + 0.08);
  if (along === 'x') {
    batch.box(P.gunmetal, x - L / 2 - 0.22, y, z, 0.09, 0.2, 0.36);
    batch.box(P.gunmetal, x + L / 2 + 0.22, y, z, 0.09, 0.2, 0.36);
  } else {
    batch.box(P.gunmetal, x, y, z - L / 2 - 0.22, 0.36, 0.2, 0.09);
    batch.box(P.gunmetal, x, y, z + L / 2 + 0.22, 0.36, 0.2, 0.09);
  }
  if (ceilingY != null && ceilingY > y + 0.15) {
    const off = L * 0.33;
    if (along === 'x') {
      batch.cyl(P.gunmetal, x - off, y + 0.1, z, x - off, ceilingY, z, 0.018);
      batch.cyl(P.gunmetal, x + off, y + 0.1, z, x + off, ceilingY, z, 0.018);
    } else {
      batch.cyl(P.gunmetal, x, y + 0.1, z - off, x, ceilingY, z - off, 0.018);
      batch.cyl(P.gunmetal, x, y + 0.1, z + off, x, ceilingY, z + off, 0.018);
    }
  }
  const diff = new THREE.Mesh(cachedPlane(along === 'x' ? L - 0.08 : 0.17, along === 'x' ? 0.17 : L - 0.08), colorMat);
  diff.position.set(x, y - 0.079, z);
  diff.rotation.x = Math.PI / 2;
  parent.add(diff);
  if (glow > 0) {
    const sp = glowSprite(P._shared, glowColor, Math.max(1.2, L * 0.4) * glowScale, glow);
    sp.position.set(x, y - 0.13, z);
    parent.add(sp);
  }
}

export function addVent(batch, parent, P, o = {}) {
  const { x = 0, y = 0, z = 0, w = 1.4, h = 0.8, facing = 'z+', frameMat = P.gunmetal, slatMat = P.armor } = o;
  const depth = 0.09;
  const axis = facing[0];
  const dir = facing[1] === '-' ? -1 : 1;
  const n = Math.max(4, Math.round(h / 0.085));
  if (axis === 'z') {
    batch.box(frameMat, x, y, z + dir * depth / 2, w + 0.12, h + 0.12, depth);
    const rec = new THREE.Mesh(cachedPlane(w * 0.86, h * 0.86), P.deeper);
    rec.position.set(x, y, z + dir * (depth + 0.004));
    if (dir < 0) rec.rotation.y = Math.PI;
    parent.add(rec);
    for (let i = 0; i < n; i++) {
      const sy = y - h * 0.37 + (i / Math.max(1, n - 1)) * h * 0.74;
      batch.box(slatMat, x, sy, z + dir * (depth + 0.018), w * 0.82, 0.028, 0.035, 0, dir * 0.38, 0);
    }
    batch.box(P.steel, x, y + h / 2 + 0.03, z + dir * (depth + 0.012), w + 0.2, 0.045, 0.055);
    batch.box(P.steel, x, y - h / 2 - 0.03, z + dir * (depth + 0.012), w + 0.2, 0.045, 0.055);
  } else {
    batch.box(frameMat, x + dir * depth / 2, y, z, depth, h + 0.12, w + 0.12);
    const rec = new THREE.Mesh(cachedPlane(w * 0.86, h * 0.86), P.deeper);
    rec.position.set(x + dir * (depth + 0.004), y, z);
    rec.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    parent.add(rec);
    for (let i = 0; i < n; i++) {
      const sy = y - h * 0.37 + (i / Math.max(1, n - 1)) * h * 0.74;
      batch.box(slatMat, x + dir * (depth + 0.018), sy, z, 0.035, 0.028, w * 0.82, 0, 0, -dir * 0.38);
    }
    batch.box(P.steel, x + dir * (depth + 0.012), y + h / 2 + 0.03, z, 0.055, 0.045, w + 0.2);
    batch.box(P.steel, x + dir * (depth + 0.012), y - h / 2 - 0.03, z, 0.055, 0.045, w + 0.2);
  }
}

export function pipeRun(batch, P, pts, r, mat = P.steel, collarMat = P.gunmetal) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    batch.cyl(mat, a[0], a[1], a[2], b[0], b[1], b[2], r);
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const L = Math.hypot(dx, dy, dz);
    if (L > 0.6) {
      for (const t of [0.08, 0.92]) {
        const px = a[0] + dx * t, py = a[1] + dy * t, pz = a[2] + dz * t;
        const ux = dx / L, uy = dy / L, uz = dz / L;
        batch.cyl(collarMat, px - ux * 0.035, py - uy * 0.035, pz - uz * 0.035, px + ux * 0.035, py + uy * 0.035, pz + uz * 0.035, r * 1.42);
      }
    }
  }
}

// ============================================================================
// Crate / enemy / boss detail passes
// ============================================================================
export function decorateCrates(crates, shared) {
  if (!crates || !crates.length) return;
  const P = getArtPalette(shared);
  const batch = new DecorBatch();
  const scene = crates[0].parent || null;
  for (const mesh of crates) {
    const gp = mesh.geometry && mesh.geometry.parameters;
    if (!gp) continue;
    const size = gp.width || 1.4;
    const height = gp.height || 1.3;
    const depth = gp.depth || size;
    const ry = mesh.rotation.y || 0;
    // top armour plate + straps (children of the crate, inherit rotation)
    addArmorPlate(mesh, P.armorLight, { w: size * 0.78, h: depth * 0.78, d: 0.055, bevel: 0.022, cut: 0.03, x: 0, y: height / 2 + 0.03, z: 0, rx: -Math.PI / 2, cast: false, receive: true });
    addArmorPlate(mesh, P.gunmetal, { w: size * 0.46, h: depth * 0.46, d: 0.03, bevel: 0.012, cut: 0.02, x: 0, y: height / 2 + 0.068, z: 0, rx: -Math.PI / 2, cast: false, receive: true });
    // recessed handle slots on the two long sides (visible as layered detail)
    for (const s of [-1, 1]) {
      const hd = new MeshBox(0.5, 0.1, 0.035, P.deeper);
      hd.position.set(0, height * 0.18, s * (depth / 2 + 0.012));
      mesh.add(hd);
    }
    // corner bolts / skids via a small child batch (2 instanced draws total across all crates? no, per mesh)
    const cb = new DecorBatch();
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        cb.box(P.steel, sx * size * 0.36, height / 2 + 0.01, sz * depth * 0.36, 0.055, 0.055, 0.055);
        cb.box(P.gunmetal, sx * size * 0.5, -height / 2 + 0.035, sz * depth * 0.4, 0.09, 0.07, depth * 0.5);
      }
    }
    cb.box(P.hazard, 0, -height * 0.34, depth / 2 + 0.012, size * 0.9, 0.14, 0.03);
    cb.box(P.glowAmberDim, size * 0.3, height * 0.36, depth / 2 + 0.016, 0.18, 0.035, 0.02);
    cb.build(mesh, { name: 'crate-detail', castShadow: false, receiveShadow: true });
    // world-space contact shadow
    if (scene) {
      addContactShadow(scene, mesh.position.x, mesh.position.z, size * 1.75, depth * 1.75, { level: 'deep', rot: ry });
    }
  }
  void batch;
}

function MeshBox(w, h, d, mat) {
  const m = new THREE.Mesh(UNIT_BOX, mat);
  m.scale.set(w, h, d);
  m.castShadow = false;
  m.receiveShadow = true;
  return m;
}

// Ground enemy: layered shoulder plates, back power unit, pistons, cables & vents.
// mats = { body, dark, trim, eye } (materials unique to this enemy so freeze tinting stays local)
export function decorateGroundEnemy(g, mats) {
  const { body, dark, trim } = mats;
  // shoulder / hip armour plates
  for (const sx of [-1, 1]) {
    addArmorPlate(g, body, { w: 0.4, h: 0.52, d: 0.05, bevel: 0.022, cut: 0.03, x: sx * 0.72, y: 1.3, z: 0.24, rx: -Math.PI / 2, cast: false });
    addArmorPlate(g, dark, { w: 0.2, h: 0.66, d: 0.045, bevel: 0.018, cut: 0.025, x: sx * 0.74, y: 0.86, z: 0.18, ry: sx * Math.PI / 2, cast: false });
  }
  addArmorPlate(g, dark, { w: 0.62, h: 0.58, d: 0.05, bevel: 0.02, cut: 0.03, x: 0, y: 1.05, z: 0.445, cast: false });
  // forehead plate
  addArmorPlate(g, body, { w: 0.44, h: 0.16, d: 0.04, bevel: 0.016, cut: 0.02, x: 0, y: 1.72, z: 0.17, rx: -0.25, cast: false });
  const b = new DecorBatch();
  // back power unit
  b.box(dark, 0, 1.02, -0.5, 0.74, 0.62, 0.26);
  b.box(body, 0, 1.2, -0.6, 0.56, 0.2, 0.18);
  for (let i = 0; i < 3; i++) b.box(trim, -0.22 + i * 0.22, 0.86, -0.64, 0.05, 0.24, 0.04);
  // hip / knee pistons
  for (const sx of [-0.82, 0.82]) {
    b.cyl(dark, sx, 0.62, -0.28, sx, 1.1, -0.2, 0.045);
    b.cyl(trim, sx, 0.72, -0.26, sx, 0.9, -0.23, 0.06);
    b.box(body, sx * 0.92, 0.72, 0.1, 0.06, 0.36, 0.72);
  }
  // cables from back unit to shoulders
  for (const sx of [-1, 1]) {
    b.cyl(dark, sx * 0.3, 1.3, -0.46, sx * 0.62, 1.2, -0.12, 0.026);
    b.cyl(dark, sx * 0.62, 1.2, -0.12, sx * 0.7, 1.1, 0.18, 0.026);
  }
  // antenna + sensor mast
  b.cyl(dark, 0.24, 1.72, 0.0, 0.27, 2.08, -0.04, 0.017);
  b.box(trim, 0.27, 2.1, -0.04, 0.045, 0.045, 0.045);
  // toe tread blocks
  for (const sx of [-0.56, 0.56]) {
    for (const z of [-0.38, 0, 0.38]) b.box(dark, sx, 0.09, z, 0.38, 0.08, 0.24);
  }
  b.build(g, { name: 'enemy-ground-detail', castShadow: false, receiveShadow: true });
}

export function decorateDrone(g, mats) {
  const { body, dark, trim, eye } = mats;
  const b = new DecorBatch();
  // upper armour carapace
  addArmorPlate(g, body, { w: 0.78, h: 0.54, d: 0.055, bevel: 0.025, cut: 0.04, x: 0, y: 0.24, z: -0.08, rx: -Math.PI / 2, cast: false });
  for (const sx of [-1, 1]) {
    addArmorPlate(g, dark, { w: 0.22, h: 0.54, d: 0.045, bevel: 0.018, cut: 0.03, x: sx * 0.68, y: 0.06, z: 0.0, ry: sx * Math.PI / 2, cast: false });
    // side engine pods
    b.cyl(dark, sx * 0.86, 0.0, -0.12, sx * 0.86, 0.0, 0.34, 0.105);
    b.cyl(trim, sx * 0.86, 0.0, 0.26, sx * 0.86, 0.0, 0.34, 0.125);
    b.cyl(dark, sx * 0.86, -0.02, 0.34, sx * 0.86, -0.02, 0.4, 0.07);
    // winglets / stabiliser fins
    b.box(body, sx * 0.78, 0.3, -0.28, 0.36, 0.04, 0.24, 0, 0, sx * 0.28);
    // sensor pods under body
    b.cyl(dark, sx * 0.3, -0.32, 0.1, sx * 0.3, -0.5, 0.16, 0.055);
    b.cyl(trim, sx * 0.3, -0.5, 0.16, sx * 0.3, -0.53, 0.17, 0.065);
  }
  // ventral camera array
  b.box(dark, 0, -0.36, 0.28, 0.24, 0.2, 0.26);
  b.cyl(eye, 0, -0.38, 0.42, 0, -0.38, 0.48, 0.07);
  // dorsal antenna + rear vent block
  b.box(dark, 0, 0.3, -0.46, 0.36, 0.26, 0.22);
  for (let i = 0; i < 3; i++) b.box(trim, -0.12 + i * 0.12, 0.3, -0.585, 0.045, 0.2, 0.03);
  b.cyl(dark, -0.3, 0.38, -0.34, -0.36, 0.72, -0.42, 0.015);
  b.box(trim, -0.36, 0.74, -0.42, 0.04, 0.04, 0.04);
  // dorsal cooling fins
  for (let i = 0; i < 4; i++) b.box(body, -0.27 + i * 0.18, 0.33, 0.12, 0.035, 0.14, 0.46);
  b.build(g, { name: 'enemy-drone-detail', castShadow: false, receiveShadow: true });
}

// Boss extra armour & machinery (shared palette is fine: the boss cannot be frozen)
export function decorateBoss(g, shared) {
  const P = getArtPalette(shared);
  const b = new DecorBatch();
  // leg armour + hydraulic pistons
  for (const sx of [-1.55, 1.55]) {
    addArmorPlate(g, P.armorLight, { w: 0.95, h: 1.25, d: 0.09, bevel: 0.035, cut: 0.05, x: sx, y: 1.72, z: 0.52, cast: false });
    addArmorPlate(g, P.armorWarm, { w: 0.9, h: 0.55, d: 0.09, bevel: 0.03, cut: 0.04, x: sx, y: 0.76, z: 1.22, rx: -0.2, cast: false });
    for (const k of [-0.3, 0.3]) {
      b.cyl(P.chrome, sx + k, 0.62, -0.86, sx + k, 1.78, -0.72, 0.062);
      b.cyl(P.gunmetal, sx + k, 1.0, -0.8, sx + k, 1.34, -0.76, 0.095);
      b.cyl(P.gunmetal, sx + k, 0.56, -0.87, sx + k, 0.68, -0.85, 0.11);
    }
    b.box(P.armor, sx * 1.76, 1.3, 0.5, 0.26, 1.1, 0.52, 0, 0, 0);
    b.box(P.glowCyanDim, sx * 1.9, 1.72, 0.76, 0.05, 0.34, 0.05);
  }
  // torso layered chest plates framing the core
  addArmorPlate(g, P.armor, { w: 1.5, h: 0.62, d: 0.1, bevel: 0.04, cut: 0.06, x: -1.42, y: 5.72, z: 1.3, ry: 0.28, cast: false });
  addArmorPlate(g, P.armor, { w: 1.5, h: 0.62, d: 0.1, bevel: 0.04, cut: 0.06, x: 1.42, y: 5.72, z: 1.3, ry: -0.28, cast: false });
  addArmorPlate(g, P.armorLight, { w: 2.9, h: 0.6, d: 0.11, bevel: 0.04, cut: 0.06, x: 0, y: 6.28, z: 1.33, cast: false });
  addArmorPlate(g, P.armorWarm, { w: 2.0, h: 0.42, d: 0.09, bevel: 0.03, cut: 0.05, x: 0, y: 3.4, z: 1.24, cast: false });
  // hazard markings on feet/shoulders
  for (const sx of [-3.18, 3.18]) {
    addArmorPlate(g, P.armorLight, { w: 1.75, h: 0.34, d: 0.1, bevel: 0.03, cut: 0.04, x: sx, y: 5.76, z: 1.2, rx: 0.3, cast: false });
    b.box(P.hazard, sx, 6.36, 1.34, 1.6, 0.17, 0.05);
    // pod cooling fins
    for (let i = 0; i < 4; i++) b.box(P.dark, sx - 0.63 + i * 0.42, 7.24, 0.35, 0.09, 0.22, 1.1);
    // pod power lines
    b.cyl(P.copper, sx * 0.82, 6.92, -0.55, sx * 1.1, 7.18, -1.05, 0.04);
  }
  // shoulder vents and torso side vents
  for (const sx of [-2.36, 2.36]) {
    for (let i = 0; i < 4; i++) b.box(P.deeper, sx, 4.55 + i * 0.2, 1.26, 0.55, 0.08, 0.08);
    b.box(P.glowCyanDim, sx * 0.92, 5.15, 1.36, 0.04, 0.7, 0.04);
  }
  // head crest & jaw details
  addArmorPlate(g, P.armorLight, { w: 1.05, h: 0.28, d: 0.08, bevel: 0.025, cut: 0.04, x: 0, y: 7.68, z: 0.34, cast: false });
  addArmorPlate(g, P.dark, { w: 0.86, h: 0.18, d: 0.07, bevel: 0.02, cut: 0.03, x: 0, y: 6.82, z: 0.96, cast: false });
  // back cooling stacks + cables
  for (const sx of [-1.0, 0, 1.0]) {
    b.box(P.dark, sx, 7.1, -1.75, 0.55, 1.1, 0.5);
    for (let i = 0; i < 4; i++) b.box(P.steel, sx, 6.78 + i * 0.22, -2.008, 0.46, 0.055, 0.03);
  }
  for (const sx of [-1.9, -0.9, 0.9, 1.9]) {
    b.cyl(P.copper, sx, 7.5, -1.35, sx * 1.2, 6.0, -0.72, 0.035);
  }
  // shoulder rivets / bolts (small repeated details)
  for (const sx of [-3.18, 3.18]) {
    for (const dx of [-0.72, 0, 0.72]) {
      b.cyl(P.chrome, sx + dx, 7.27, 0.86, sx + dx, 7.27, 0.94, 0.045);
      b.cyl(P.chrome, sx + dx, 5.96, 0.86, sx + dx, 5.96, 0.94, 0.04);
    }
  }
  b.build(g, { name: 'boss-detail', castShadow: false, receiveShadow: true });
  // stencil markings on the big shoulder pods & feet
  addStencilPlane(g, '00', { w: 1.15, h: 0.5, x: -3.18, y: 6.62, z: 1.335, opacity: 0.52, color: '215,226,232', worn: 0.5, spacing: 0.06 });
  addStencilPlane(g, '00', { w: 1.15, h: 0.5, x: 3.18, y: 6.62, z: 1.335, opacity: 0.52, color: '215,226,232', worn: 0.5, spacing: 0.06 });
  addStencilPlane(g, 'T-0', { w: 0.7, h: 0.26, x: -1.55, y: 0.76, z: 1.39, opacity: 0.45, color: '24,20,16', worn: 0.4, spacing: 0.04, rx: -0.2 });
  addStencilPlane(g, 'T-0', { w: 0.7, h: 0.26, x: 1.55, y: 0.76, z: 1.39, opacity: 0.45, color: '24,20,16', worn: 0.4, spacing: 0.04, rx: -0.2 });
}

// ============================================================================
// Game-wide layered architecture set dressing (pure decoration: no colliders,
// no raycast targets, batched into a handful of InstancedMesh draw calls).
// ============================================================================
export function buildGameArchitecture(scene, shared) {
  const P = getArtPalette(shared);
  const batch = new DecorBatch();

  const fixture = (o) => addLinearFixture(scene, batch, P, o);
  const vent = (o) => addVent(batch, scene, P, o);
  const decal = (kind, o) => addFloorDecal(scene, kind, o);
  const shadow = (x, z, w, d, o = {}) => addContactShadow(scene, x, z, w, d, o);
  const stencil = (text, x, y, z, w, h, ry, o = {}) => addStencilPlane(scene, text, { x, y, z, w, h, ry, ...o });
  const pipes = (pts, r, mat = P.steel, collarMat = P.gunmetal) => pipeRun(batch, P, pts, r, mat, collarMat);

  const pilasterX = (sign, faceX, z, o = {}) => {
    const { w = 0.62, d = 0.24, y0 = 0.32, h = 4.6, accent = P.glowCyan, plate = true, base = true } = o;
    batch.box(P.dark, sign * (faceX - d * 0.32), y0 + h / 2, z, d * 0.62, h + 0.12, w + 0.22);
    batch.box(P.armor, sign * (faceX - d * 0.72), y0 + h / 2, z, d * 0.95, h, w);
    if (base) {
      batch.box(P.gunmetal, sign * (faceX - d * 0.6), y0 + 0.16, z, d * 1.3, 0.36, w * 1.32);
      batch.box(P.hazard, sign * (faceX - d * 0.6), y0 + 0.42, z, d * 1.3, 0.155, w * 1.22);
    }
    if (plate) {
      addArmorPlate(scene, P.armorLight, {
        w: w * 0.72, h: h * 0.9, d: 0.06, bevel: 0.022, cut: 0.035,
        x: sign * (faceX - d - 0.016), y: y0 + h / 2, z, ry: sign > 0 ? -Math.PI / 2 : Math.PI / 2, cast: false,
      });
    }
    batch.box(accent, sign * (faceX - d - 0.085), y0 + h * 0.56, z + w * 0.28, 0.035, h * 0.48, 0.05);
    for (const sy of [y0 + h * 0.2, y0 + h * 0.8]) {
      for (const sz of [-w * 0.24, w * 0.24]) {
        batch.cyl(P.steel, sign * (faceX - d - 0.052), sy, z + sz, sign * (faceX - d - 0.1), sy, z + sz, 0.028);
      }
    }
  };

  const pilasterZ = (inward, faceZ, x, o = {}) => {
    const { w = 0.62, d = 0.24, y0 = 0.32, h = 4.6, accent = P.glowCyan, plate = true, base = true } = o;
    batch.box(P.dark, x, y0 + h / 2, faceZ + inward * d * 0.32, w + 0.22, h + 0.12, d * 0.62);
    batch.box(P.armor, x, y0 + h / 2, faceZ + inward * d * 0.72, w, h, d * 0.95);
    if (base) {
      batch.box(P.gunmetal, x, y0 + 0.16, faceZ + inward * d * 0.6, w * 1.32, 0.36, d * 1.3);
      batch.box(P.hazard, x, y0 + 0.42, faceZ + inward * d * 0.6, w * 1.22, 0.155, d * 1.3);
    }
    if (plate) {
      addArmorPlate(scene, P.armorLight, {
        w: w * 0.72, h: h * 0.9, d: 0.06, bevel: 0.022, cut: 0.035,
        x, y: y0 + h / 2, z: faceZ + inward * (d + 0.016), ry: inward < 0 ? Math.PI : 0, cast: false,
      });
    }
    batch.box(accent, x + w * 0.28, y0 + h * 0.56, faceZ + inward * (d + 0.085), 0.05, h * 0.48, 0.035);
    for (const sy of [y0 + h * 0.2, y0 + h * 0.8]) {
      for (const sx of [-w * 0.24, w * 0.24]) {
        batch.cyl(P.steel, x + sx, sy, faceZ + inward * (d + 0.052), x + sx, sy, faceZ + inward * (d + 0.1), 0.028);
      }
    }
  };

  // ==========================================================================
  // 01 · TRAINING HALL (hero room: layered gate wall, truss ceiling, warm/cool pools)
  // ==========================================================================
  pilasterX(-1, 7.0, 5.25, { h: 4.9, y0: 0.3, w: 0.6 });
  pilasterX(1, 7.0, 5.25, { h: 4.9, y0: 0.3, w: 0.6 });
  pilasterX(-1, 7.0, 13.75, { h: 4.9, y0: 0.3, w: 0.6 });
  pilasterX(1, 7.0, 14.05, { h: 4.9, y0: 0.3, w: 0.6 });
  pilasterZ(-1, 15.0, -4.4, { h: 4.9, y0: 0.3, w: 0.7 });
  pilasterZ(-1, 15.0, 4.4, { h: 4.9, y0: 0.3, w: 0.7 });

  batch.box(P.gunmetal, -6.92, 0.29, 9.5, 0.16, 0.5, 10.2);
  batch.box(P.gunmetal, 6.92, 0.29, 9.5, 0.16, 0.5, 10.2);
  batch.box(P.armor, -6.83, 0.585, 9.5, 0.06, 0.09, 10.1);
  batch.box(P.armor, 6.83, 0.585, 9.5, 0.06, 0.09, 10.1);
  batch.box(P.gunmetal, 0, 0.29, 14.92, 13.2, 0.5, 0.16);
  batch.box(P.armor, 0, 0.585, 14.84, 13.1, 0.09, 0.06);
  batch.box(P.dark, -6.91, 5.15, 9.5, 0.18, 0.28, 10.5);
  batch.box(P.dark, 6.91, 5.15, 9.5, 0.18, 0.28, 10.5);
  batch.box(P.dark, 0, 5.15, 14.91, 13.6, 0.28, 0.18);

  for (const z of [5.35, 8.9, 12.4, 14.25]) {
    batch.box(P.dark, 0, 5.02, z, 13.6, 0.28, 0.32);
    batch.box(P.gunmetal, 0, 4.895, z, 13.6, 0.045, 0.46);
    batch.box(P.steel, 0, 4.862, z, 13.6, 0.02, 0.05);
  }
  for (const x of [-4.9, -1.7, 1.7, 4.9]) batch.box(P.gunmetal, x, 5.18, 9.5, 0.22, 0.22, 10.8);
  pipes([[-5.7, 5.2, 4.5], [-5.7, 5.2, 14.4]], 0.05, P.steel);
  pipes([[-5.45, 5.26, 4.5], [-5.45, 5.26, 14.4]], 0.034, P.copper);
  pipes([[5.65, 5.22, 4.5], [5.65, 5.22, 14.4]], 0.058, P.steel);
  pipes([[5.42, 5.28, 4.5], [5.42, 5.28, 14.4]], 0.03, P.copper);
  for (const z of [6.2, 9.9, 13.2]) {
    batch.box(P.gunmetal, -5.7, 5.12, z, 0.66, 0.06, 0.1);
    batch.box(P.gunmetal, 5.65, 5.14, z, 0.66, 0.06, 0.1);
  }
  fixture({ x: 0, y: 4.87, z: 7.25, len: 3.2, along: 'x', ceilingY: 5.38, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.11 });
  fixture({ x: 0, y: 4.87, z: 11.4, len: 3.2, along: 'x', ceilingY: 5.38, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.11 });
  fixture({ x: 0, y: 5.02, z: 4.95, len: 2.4, along: 'x', ceilingY: 5.38, colorMat: P.glowWarm, glowColor: 0xffd6a0, glow: 0.07 });
  vent({ x: -7.0, y: 4.35, z: 5.9, w: 1.5, h: 0.62, facing: 'x+' });
  vent({ x: 7.0, y: 4.32, z: 12.45, w: 1.4, h: 0.6, facing: 'x-' });
  vent({ x: -5.65, y: 4.42, z: 15.0, w: 1.25, h: 0.56, facing: 'z-' });
  batch.box(P.gunmetal, 0, 4.57, 14.82, 8.8, 0.07, 0.3);
  for (const [yy, zz, rr, mm] of [[4.64, 14.76, 0.022, P.copper], [4.65, 14.84, 0.018, P.steel], [4.63, 14.9, 0.016, P.steel]]) batch.cyl(mm, -4.2, yy, zz, 4.2, yy, zz, rr);
  for (const x of [-3.6, 0, 3.6]) batch.box(P.gunmetal, x, 4.7, 14.8, 0.08, 0.32, 0.36);

  // gate wall / portal (front wall at z = 4.15)
  for (const sx of [-1, 1]) {
    batch.box(P.dark, sx * 2.12, 2.1, 4.32, 1.28, 4.05, 0.32);
    batch.box(P.gunmetal, sx * 2.16, 0.28, 4.38, 1.34, 0.56, 0.52);
    batch.box(P.armor, sx * 2.12, 2.25, 4.42, 0.98, 3.25, 0.44);
    batch.box(P.hazard, sx * 2.12, 0.72, 4.44, 1.0, 0.18, 0.46);
    for (let i = 0; i < 4; i++) batch.box(P.dark, sx * 2.12, 1.05 + i * 0.66, 4.648, 0.62, 0.07, 0.025);
    batch.box(P.glowCyan, sx * 1.6, 2.35, 4.64, 0.05, 2.85, 0.045);
    batch.box(P.glowAmberDim, sx * 2.66, 2.35, 4.54, 0.05, 2.55, 0.035);
    batch.cyl(P.chrome, sx * 2.78, 0.52, 4.46, sx * 2.78, 3.62, 4.46, 0.055);
    batch.cyl(P.gunmetal, sx * 2.78, 1.95, 4.46, sx * 2.78, 2.22, 4.46, 0.09);
    batch.cyl(P.gunmetal, sx * 2.78, 0.5, 4.46, sx * 2.78, 0.66, 4.46, 0.095);
    addArmorPlate(scene, P.armorLight, { w: 0.84, h: 3.42, d: 0.09, bevel: 0.035, cut: 0.05, x: sx * 2.12, y: 2.16, z: 4.64 });
    addArmorPlate(scene, P.armor, { w: 0.5, h: 1.5, d: 0.085, bevel: 0.028, cut: 0.04, x: sx * 2.0, y: 2.3, z: 4.705 });
    for (const sy of [0.72, 1.6, 3.55]) for (const sz of [-0.32, 0.32]) batch.cyl(P.steel, sx * (2.12 + sz), sy, 4.68, sx * (2.12 + sz), sy, 4.75, 0.036);
  }
  batch.box(P.dark, 0, 4.25, 4.3, 6.45, 0.9, 0.34);
  batch.box(P.gunmetal, 0, 3.9, 4.48, 5.7, 0.14, 0.52);
  batch.box(P.hazard, 0, 3.78, 4.52, 5.5, 0.13, 0.5);
  batch.box(P.glowAmber, 0, 4.63, 4.66, 3.2, 0.05, 0.05);
  addArmorPlate(scene, P.armorLight, { w: 6.15, h: 0.74, d: 0.11, bevel: 0.04, cut: 0.07, x: 0, y: 4.27, z: 4.63 });
  addArmorPlate(scene, P.armor, { w: 4.7, h: 0.4, d: 0.09, bevel: 0.03, cut: 0.05, x: 0, y: 4.86, z: 4.56 });
  for (const x of [-2.55, -1.7, -0.85, 0, 0.85, 1.7, 2.55]) batch.cyl(P.steel, x, 4.27, 4.7, x, 4.27, 4.76, 0.04);
  pipes([[-6.5, 4.96, 4.28], [6.5, 4.96, 4.28]], 0.045, P.copper);
  pipes([[-6.2, 5.12, 4.36], [6.2, 5.12, 4.36]], 0.036, P.steel);
  for (const x of [-5.2, -2.9, 2.9, 5.2]) batch.box(P.gunmetal, x, 5.0, 4.3, 0.14, 0.42, 0.22);
  const gateGlow = glowSprite(shared, 0xffc070, 2.0, 0.13);
  gateGlow.position.set(0, 4.64, 4.74);
  scene.add(gateGlow);
  stencil('01', -4.35, 2.45, 4.17, 2.5, 1.95, 0, { opacity: 0.36, color: '202,216,224', worn: 0.5, spacing: 0.02 });
  stencil('T-ZERO', 4.45, 2.6, 4.17, 3.0, 0.72, 0, { opacity: 0.3, color: '202,216,224', worn: 0.5, spacing: 0.1 });
  stencil('CAUTION', 4.45, 1.78, 4.17, 2.5, 0.42, 0, { opacity: 0.55, color: '232,180,80', worn: 0.55, spacing: 0.14 });
  decal('hazardBand', { x: 0, z: 4.72, w: 6.2, h: 0.42, opacity: 0.82 });
  decal('line', { x: -2.7, z: 9.55, w: 0.12, h: 9.3, opacity: 0.42 });
  decal('line', { x: 2.7, z: 9.55, w: 0.12, h: 9.3, opacity: 0.42 });
  decal('chevron', { x: 0, z: 10.35, w: 1.1, h: 2.4, opacity: 0.32 });
  decal('chevron', { x: 0, z: 8.15, w: 1.1, h: 2.4, opacity: 0.27 });
  decal('hatch', { x: 4.8, z: 12.0, w: 2.2, h: 2.2, opacity: 0.15 });
  decal('line', { x: -6.56, z: 9.6, w: 0.07, h: 10.0, opacity: 0.28 });
  decal('line', { x: 6.56, z: 9.6, w: 0.07, h: 10.0, opacity: 0.28 });
  shadow(2.9, 5.04, 1.55, 1.05, { level: 'md' });

  // ==========================================================================
  // 02 · COOLANT DUCT
  // ==========================================================================
  pilasterX(-1, 2.8, 3.2, { w: 0.4, d: 0.16, y0: 0.1, h: 4.5 });
  pilasterX(1, 2.8, 3.2, { w: 0.4, d: 0.16, y0: 0.1, h: 4.5 });
  pilasterX(-1, 2.8, -5.45, { w: 0.4, d: 0.16, y0: -0.5, h: 5.25 });
  pilasterX(1, 2.8, -5.45, { w: 0.4, d: 0.16, y0: -0.5, h: 5.25 });
  for (const z of [3.25, -5.6]) {
    batch.box(P.dark, 0, 4.62, z, 5.5, 0.28, 0.2);
    batch.box(P.gunmetal, 0, 4.46, z, 5.5, 0.05, 0.32);
  }
  pipes([[-2.66, 4.64, 3.8], [-2.66, 4.64, -5.8]], 0.045, P.steel);
  pipes([[2.66, 4.68, 3.8], [2.66, 4.68, -5.8]], 0.055, P.copper);
  for (const z of [-5.1, 3.55, -2.4]) {
    batch.box(P.gunmetal, -2.66, 4.58, z, 0.34, 0.28, 0.28);
    batch.box(P.gunmetal, 2.66, 4.62, z, 0.34, 0.3, 0.28);
  }
  for (const [sx, zz, mat, col] of [[-1, 3.35, P.glowWarm, 0xffd6a0], [1, -4.75, P.glowCyan, 0x9fe6ff], [-1, -4.4, P.glowAmber, 0xffc070]]) {
    const xw = sx * 2.8;
    batch.box(P.gunmetal, xw - sx * 0.1, 3.55, zz, 0.2, 0.46, 0.36);
    const lens = new THREE.Mesh(cachedPlane(0.15, 0.28), mat);
    lens.position.set(xw - sx * 0.202, 3.55, zz);
    lens.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    scene.add(lens);
    const gl = glowSprite(shared, col, 0.8, 0.1);
    gl.position.set(xw - sx * 0.3, 3.55, zz);
    scene.add(gl);
  }
  stencil('02', 2.742, 2.55, -2.7, 1.7, 1.2, -Math.PI / 2, { opacity: 0.36, color: '202,216,224', worn: 0.5, spacing: 0.02 });
  stencil('KEEP CLEAR', -2.742, 3.15, -3.2, 1.7, 0.36, Math.PI / 2, { opacity: 0.44, color: '232,180,80', worn: 0.55, spacing: 0.1 });
  decal('hazardBand', { x: 0, z: -5.72, w: 5.2, h: 0.34, opacity: 0.8 });
  decal('hazardBand', { x: 0, z: 3.56, w: 5.2, h: 0.3, opacity: 0.68 });
  decal('chevron', { x: 0, z: 3.0, w: 0.85, h: 1.5, opacity: 0.3 });
  decal('chevron', { x: 0, z: -4.0, w: 0.85, h: 1.5, opacity: 0.28 });
  decal('line', { x: -2.5, z: -1.0, w: 0.075, h: 9.0, opacity: 0.36 });
  decal('line', { x: 2.5, z: -1.0, w: 0.075, h: 9.0, opacity: 0.36 });

  // ==========================================================================
  // 03 · SECURITY HALL (arena)
  // ==========================================================================
  pilasterX(-1, 8.0, -10.6, { w: 0.62, d: 0.26, y0: 0.32, h: 4.85 });
  pilasterX(-1, 8.0, -19.3, { w: 0.62, d: 0.26, y0: 0.32, h: 4.85 });
  pilasterX(1, 8.0, -15.0, { w: 0.62, d: 0.26, y0: 0.32, h: 4.85 });
  pilasterX(1, 8.0, -22.55, { w: 0.62, d: 0.26, y0: 0.32, h: 4.85 });
  pilasterZ(-1, -6.15, -4.85, { w: 0.58, d: 0.2, y0: 0.32, h: 4.9, accent: P.glowAmber });
  pilasterZ(-1, -6.15, 4.85, { w: 0.58, d: 0.2, y0: 0.32, h: 4.9, accent: P.glowAmber });
  for (const s of [-1, 1]) {
    batch.box(P.gunmetal, s * 7.93, 0.3, -15.0, 0.16, 0.52, 17.4);
    batch.box(P.armor, s * 7.84, 0.6, -15.0, 0.06, 0.1, 17.3);
    batch.box(P.dark, s * 7.92, 4.62, -15.0, 0.2, 0.3, 17.6);
    batch.box(P.gunmetal, s * 7.86, 4.48, -15.0, 0.07, 0.08, 17.6);
    batch.box(P.dark, s * 7.93, 5.58, -15.0, 0.24, 0.3, 17.9);
    batch.box(P.gunmetal, s * 7.82, 5.42, -15.0, 0.06, 0.07, 17.9);
  }
  for (const sx of [-1, 1]) {
    batch.box(P.gunmetal, sx * 5.4, 0.3, -6.07, 4.8, 0.52, 0.16);
    batch.box(P.armor, sx * 5.4, 0.6, -5.99, 4.8, 0.1, 0.06);
    batch.box(P.dark, sx * 5.4, 4.62, -6.07, 4.85, 0.3, 0.2);
    batch.box(P.gunmetal, sx * 5.4, 4.48, -5.99, 4.85, 0.08, 0.07);
    batch.box(P.dark, sx * 5.4, 5.58, -6.06, 4.9, 0.3, 0.24);
  }
  for (const z of [-7.4, -12.6, -17.8, -22.8]) {
    batch.box(P.dark, 0, 5.18, z, 15.7, 0.34, 0.38);
    batch.box(P.gunmetal, 0, 5.0, z, 15.7, 0.05, 0.52);
    batch.box(P.steel, 0, 4.965, z, 15.7, 0.02, 0.05);
  }
  for (const x of [-5.9, -2.9, 2.9, 5.9]) batch.box(P.gunmetal, x, 5.46, -15.0, 0.22, 0.26, 16.8);
  fixture({ x: 0, y: 4.95, z: -9.9, len: 3.4, along: 'x', ceilingY: 5.78, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.1 });
  fixture({ x: 0, y: 4.95, z: -15.0, len: 3.8, along: 'x', ceilingY: 5.78, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.11 });
  fixture({ x: 0, y: 4.95, z: -20.2, len: 3.4, along: 'x', ceilingY: 5.78, colorMat: P.glowWarm, glowColor: 0xffd6a0, glow: 0.07 });
  pipes([[-7.2, 5.36, -23.2], [-7.2, 5.36, -6.8]], 0.075, P.steel);
  pipes([[-6.98, 5.49, -23.2], [-6.98, 5.49, -6.8]], 0.04, P.copper);
  pipes([[7.2, 5.36, -23.2], [7.2, 5.36, -6.8]], 0.075, P.steel);
  pipes([[6.98, 5.49, -23.2], [6.98, 5.49, -6.8]], 0.04, P.copper);
  for (const z of [-10, -15, -20]) {
    batch.box(P.gunmetal, -7.2, 5.26, z, 0.62, 0.06, 0.1);
    batch.box(P.gunmetal, 7.2, 5.26, z, 0.62, 0.06, 0.1);
  }
  vent({ x: -8.0, y: 4.15, z: -10.3, w: 1.4, h: 0.56, facing: 'x+' });
  vent({ x: 8.0, y: 4.15, z: -21.4, w: 1.4, h: 0.56, facing: 'x-' });
  // wall service cabinets + conduit drops
  batch.box(P.gunmetal, -7.86, 2.3, -11.3, 0.26, 1.35, 1.0);
  addArmorPlate(scene, P.armor, { w: 0.85, h: 1.15, d: 0.06, bevel: 0.022, cut: 0.035, x: -7.69, y: 2.3, z: -11.3, ry: Math.PI / 2, cast: false });
  for (let i = 0; i < 3; i++) batch.box(i === 1 ? P.glowAmberDim : P.glowCyanDim, -7.63, 2.72 - i * 0.14, -11.6 + i * 0.22, 0.035, 0.05, 0.14);
  batch.box(P.gunmetal, 7.86, 2.2, -7.6, 0.26, 1.25, 0.9);
  addArmorPlate(scene, P.armor, { w: 0.76, h: 1.05, d: 0.06, bevel: 0.022, cut: 0.035, x: 7.69, y: 2.2, z: -7.6, ry: -Math.PI / 2, cast: false });
  for (let i = 0; i < 3; i++) batch.box(i === 0 ? P.glowAmberDim : P.glowCyanDim, 7.63, 2.58 - i * 0.14, -7.85 + i * 0.2, 0.035, 0.05, 0.13);
  pipes([[-7.88, 2.98, -11.3], [-7.88, 4.4, -11.3], [-7.88, 4.4, -12.2]], 0.03, P.steel);
  pipes([[7.88, 2.83, -7.6], [7.88, 4.4, -7.6], [7.88, 4.4, -8.3]], 0.03, P.steel);
  stencil('03', -7.8, 2.35, -9.0, 2.0, 1.55, Math.PI / 2, { opacity: 0.34, color: '202,216,224', worn: 0.5, spacing: 0.02 });
  stencil('EXIT', -7.8, 4.02, -7.5, 1.25, 0.32, Math.PI / 2, { opacity: 0.48, color: '232,180,80', worn: 0.5, spacing: 0.12 });
  decal('hazardBand', { x: 0, z: -6.95, w: 5.4, h: 0.36, opacity: 0.7 });
  decal('line', { x: -2.85, z: -15.2, w: 0.12, h: 16.1, opacity: 0.36 });
  decal('line', { x: 2.85, z: -15.2, w: 0.12, h: 16.1, opacity: 0.36 });
  for (const z of [-9.9, -14.6, -18.9]) decal('chevron', { x: 0, z, w: 1.2, h: 2.5, opacity: 0.3 });
  decal('ring', { x: 0, z: -15.0, w: 8.2, h: 8.2, opacity: 0.13 });
  decal('hazardBand', { x: 0, z: -22.85, w: 12.0, h: 0.38, opacity: 0.72 });
  decal('grid', { x: 0, z: -20.9, w: 3.6, h: 3.6, opacity: 0.07 });
  decal('line', { x: -7.5, z: -15.0, w: 0.07, h: 16.8, opacity: 0.25 });
  decal('line', { x: 7.5, z: -15.0, w: 0.07, h: 16.8, opacity: 0.25 });

  // ==========================================================================
  // 04 · QUANTUM WELL (abyss)
  // ==========================================================================
  for (const [sign, zlist] of [[-1, [-24.25, -32.0, -35.1, -37.35]], [1, [-24.25, -27.6, -34.1, -37.35]]]) {
    for (const z of zlist) pilasterX(sign, 8.0, z, { w: 0.46, d: 0.26, y0: -0.8, h: 7.6, base: false, accent: sign < 0 ? P.glowCyan : P.glowAmber });
  }
  for (const s of [-1, 1]) {
    batch.box(P.gunmetal, s * 7.84, 4.95, -31.0, 0.36, 0.24, 13.4);
    batch.box(P.armor, s * 7.65, 4.83, -31.0, 0.06, 0.06, 13.4);
    batch.box(P.steel, s * 7.64, 5.68, -31.0, 0.05, 0.05, 13.4);
    batch.box(P.steel, s * 7.64, 5.3, -31.0, 0.035, 0.035, 13.4);
    batch.box(P.hazard, s * 7.64, 4.98, -31.0, 0.04, 0.12, 13.2);
    for (let z = -24.5; z >= -37.6; z -= 1.3) {
      batch.cyl(P.gunmetal, s * 7.64, 5.05, z, s * 7.64, 5.7, z, 0.027);
      batch.box(P.gunmetal, s * 7.79, 4.8, z, 0.42, 0.06, 0.12);
    }
    pipes([[s * 7.72, 4.4, -37.5], [s * 7.72, 4.4, -24.5]], 0.085, P.steel);
    pipes([[s * 7.56, 4.56, -37.5], [s * 7.56, 4.56, -24.5]], 0.045, P.copper);
    for (let z = -25.4; z >= -37; z -= 3.2) batch.box(P.gunmetal, s * 7.74, 4.68, z, 0.5, 0.08, 0.14);
  }
  for (const z of [-26.0, -30.2, -34.4, -37.0]) {
    batch.box(P.dark, 0, 7.14, z, 15.7, 0.42, 0.42);
    batch.box(P.gunmetal, 0, 6.9, z, 15.7, 0.06, 0.56);
  }
  for (const x of [-6.2, -3.3, 3.3, 6.2]) batch.box(P.gunmetal, x, 7.25, -31.0, 0.22, 0.3, 13.0);
  pipes([[-7.2, 7.28, -37.2], [-7.2, 7.28, -24.8]], 0.07, P.steel);
  pipes([[7.2, 7.28, -37.2], [7.2, 7.28, -24.8]], 0.07, P.steel);
  pipes([[-6.95, 7.35, -37.2], [-6.95, 7.35, -24.8]], 0.035, P.copper);
  pipes([[6.95, 7.35, -37.2], [6.95, 7.35, -24.8]], 0.035, P.copper);
  fixture({ x: 0, y: 6.3, z: -28.7, len: 3.4, along: 'x', ceilingY: 7.38, colorMat: P.glowCool, glowColor: 0x9fdcff, glow: 0.09 });
  fixture({ x: 0, y: 6.3, z: -33.4, len: 3.4, along: 'x', ceilingY: 7.38, colorMat: P.glowCool, glowColor: 0x9fdcff, glow: 0.09 });
  fixture({ x: 0, y: 6.4, z: -36.2, len: 2.2, along: 'x', ceilingY: 7.38, colorMat: P.glowWarm, glowColor: 0xffd6a0, glow: 0.06 });
  vent({ x: -8.0, y: 3.95, z: -33.55, w: 1.35, h: 0.55, facing: 'x+' });
  for (let i = 0; i < 3; i++) batch.box(i === 1 ? P.glowAmberDim : P.glowCyanDim, 7.84, 5.95, -29.4 + i * 0.22, 0.05, 0.1, 0.16);
  stencil('04', 7.8, 2.35, -26.2, 1.7, 1.4, -Math.PI / 2, { opacity: 0.34, color: '202,216,224', worn: 0.5, spacing: 0.02 });
  stencil('04', -7.8, 2.3, -30.7, 1.6, 1.35, Math.PI / 2, { opacity: 0.32, color: '202,216,224', worn: 0.55, spacing: 0.02 });
  stencil('DANGER', 7.8, 3.9, -35.5, 1.25, 0.3, -Math.PI / 2, { opacity: 0.5, color: '232,110,86', worn: 0.55, spacing: 0.12 });

  // ==========================================================================
  // 05 · OPTICAL ARRAY (mirror room)
  // ==========================================================================
  pilasterX(-1, 8.0, -38.72, { w: 0.5, d: 0.22, y0: 0.32, h: 4.85, accent: P.glowViolet });
  pilasterX(-1, 8.0, -46.25, { w: 0.5, d: 0.22, y0: 0.32, h: 4.85, accent: P.glowViolet });
  pilasterX(1, 8.0, -38.72, { w: 0.5, d: 0.22, y0: 0.32, h: 4.85, accent: P.glowCyan });
  pilasterX(1, 8.0, -46.25, { w: 0.5, d: 0.22, y0: 0.32, h: 4.85, accent: P.glowCyan });
  for (const s of [-1, 1]) {
    batch.box(P.gunmetal, s * 7.93, 0.3, -42.5, 0.16, 0.52, 8.6);
    batch.box(P.armor, s * 7.84, 0.6, -42.5, 0.06, 0.1, 8.5);
    batch.box(P.dark, s * 7.92, 4.62, -42.5, 0.2, 0.3, 8.8);
    batch.box(P.gunmetal, s * 7.86, 4.48, -42.5, 0.07, 0.08, 8.8);
    batch.box(P.dark, s * 7.93, 5.58, -42.5, 0.24, 0.3, 8.8);
  }
  for (const sx of [-1, 1]) {
    batch.box(P.gunmetal, sx * 5.2, 0.3, -46.93, 4.8, 0.52, 0.16);
    batch.box(P.armor, sx * 5.2, 0.6, -46.86, 4.8, 0.1, 0.06);
    batch.box(P.dark, sx * 5.2, 4.62, -46.93, 4.85, 0.3, 0.2);
    batch.box(P.gunmetal, sx * 5.2, 4.48, -46.86, 4.85, 0.08, 0.07);
  }
  // ceiling truss + main fixture
  for (const z of [-39.7, -45.2]) {
    batch.box(P.dark, 0, 5.18, z, 15.7, 0.34, 0.38);
    batch.box(P.gunmetal, 0, 5.0, z, 15.7, 0.05, 0.52);
  }
  for (const x of [-5.7, -2.5, 2.5, 5.7]) batch.box(P.gunmetal, x, 5.46, -42.5, 0.2, 0.26, 8.4);
  fixture({ x: 0, y: 5.04, z: -42.5, len: 3.4, along: 'x', ceilingY: 5.78, colorMat: P.glowViolet, glowColor: 0xb9a4ff, glow: 0.1 });
  pipes([[-7.2, 5.36, -46.5], [-7.2, 5.36, -38.5]], 0.07, P.steel);
  pipes([[7.2, 5.36, -46.5], [7.2, 5.36, -38.5]], 0.07, P.steel);
  pipes([[-6.98, 5.49, -46.5], [-6.98, 5.49, -38.5]], 0.035, P.copper);
  pipes([[6.98, 5.49, -46.5], [6.98, 5.49, -38.5]], 0.035, P.copper);
  for (const z of [-40.8, -44.2]) {
    batch.box(P.gunmetal, -7.2, 5.26, z, 0.62, 0.06, 0.1);
    batch.box(P.gunmetal, 7.2, 5.26, z, 0.62, 0.06, 0.1);
  }
  vent({ x: -8.0, y: 4.38, z: -39.45, w: 0.9, h: 0.46, facing: 'x+' });
  vent({ x: 8.0, y: 4.35, z: -45.15, w: 0.9, h: 0.46, facing: 'x-' });
  // emitter feeder conduits routed above the wall signage
  pipes([[-7.9, 2.95, -45.55], [-7.9, 4.35, -45.55], [-7.9, 4.35, -39.6], [-7.9, 2.9, -39.6]], 0.032, P.steel);
  pipes([[-7.94, 4.45, -45.55], [-7.94, 4.45, -40.0]], 0.025, P.copper);
  batch.box(P.gunmetal, -4.4, 5.16, -42.5, 0.08, 0.3, 0.36);
  batch.box(P.gunmetal, -7.9, 2.35, -45.55, 0.22, 1.1, 0.7);
  for (let i = 0; i < 3; i++) batch.box(i === 1 ? P.glowViolet : P.glowCyanDim, -7.77, 2.62 - i * 0.14, -45.76 + i * 0.18, 0.03, 0.05, 0.12);
  batch.box(P.gunmetal, 7.9, 2.3, -39.6, 0.22, 1.05, 0.7);
  for (let i = 0; i < 3; i++) batch.box(i === 0 ? P.glowViolet : P.glowCyanDim, 7.77, 2.55 - i * 0.14, -39.78 + i * 0.17, 0.03, 0.05, 0.12);
  stencil('05', 7.8, 2.95, -45.3, 1.15, 0.95, -Math.PI / 2, { opacity: 0.38, color: '202,216,224', worn: 0.5, spacing: 0.02 });
  stencil('LASER', -7.8, 2.5, -39.7, 1.0, 0.32, Math.PI / 2, { opacity: 0.46, color: '232,180,80', worn: 0.55, spacing: 0.12 });
  decal('hazardBand', { x: 0, z: -46.6, w: 5.6, h: 0.32, opacity: 0.72 });
  decal('hazardBand', { x: 0, z: -38.42, w: 5.2, h: 0.28, opacity: 0.6 });
  decal('line', { x: -6.65, z: -42.5, w: 0.07, h: 8.0, opacity: 0.3 });
  decal('line', { x: 6.65, z: -42.5, w: 0.07, h: 8.0, opacity: 0.3 });
  decal('grid', { x: 0, z: -42.5, w: 4.0, h: 4.0, opacity: 0.06 });
  decal('chevron', { x: 0, z: -45.9, w: 0.9, h: 1.6, opacity: 0.26 });
  shadow(-7.3, -43.6, 2.0, 1.9, { level: 'md' });
  shadow(3.4, -40.4, 1.8, 1.8, { level: 'md' });
  shadow(-3.6, -40.4, 1.25, 1.25, { level: 'md' });
  shadow(-3.6, -43.6, 1.25, 1.25, { level: 'md' });

  // ==========================================================================
  // 00 · UNIT ZERO HANGAR (boss arena)
  // ==========================================================================
  const bossPil = [
    [-1, -48.75], [-1, -55.7], [-1, -62.9], [-1, -69.25],
    [1, -48.75], [1, -54.25], [1, -61.75], [1, -68.6],
  ];
  for (const [s, z] of bossPil) {
    pilasterX(s, 8.0, z, { w: 0.68, d: 0.32, y0: 0.35, h: 8.3, accent: s < 0 ? P.glowRed : P.glowCyan });
    // top diagonal brace
    batch.box(P.dark, s * 7.78, 8.35, z, 0.34, 0.22, 0.95, 0, s * 0.55, 0);
  }
  for (const s of [-1, 1]) {
    batch.box(P.gunmetal, s * 7.92, 0.34, -58.5, 0.18, 0.62, 22.0);
    batch.box(P.armor, s * 7.82, 0.69, -58.5, 0.07, 0.12, 21.9);
    batch.box(P.dark, s * 7.9, 5.75, -58.5, 0.24, 0.34, 22.2);
    batch.box(P.gunmetal, s * 7.83, 5.6, -58.5, 0.08, 0.09, 22.2);
    batch.box(P.dark, s * 7.9, 8.78, -58.5, 0.3, 0.4, 22.4);
    batch.box(P.hazard, s * 7.78, 5.45, -58.5, 0.04, 0.14, 21.6);
  }
  // ceiling heavy trusses / gantries
  for (const z of [-49.2, -53.2, -56.8, -60.4, -64.0, -67.6, -69.6]) {
    batch.box(P.dark, 0, 8.9, z, 15.6, 0.5, 0.5);
    batch.box(P.gunmetal, 0, 8.58, z, 15.6, 0.07, 0.7);
    batch.box(P.steel, 0, 8.53, z, 15.6, 0.025, 0.08);
  }
  for (const x of [-6.1, -2.5, 2.5, 6.1]) batch.box(P.gunmetal, x, 8.72, -58.5, 0.28, 0.3, 21.6);
  // overhead crane rail & hoist cluster
  batch.box(P.steel, 0, 8.3, -51.6, 13.5, 0.16, 0.2);
  batch.box(P.steel, 0, 8.3, -67.2, 13.5, 0.16, 0.2);
  batch.box(P.dark, 0, 8.15, -51.6, 1.5, 0.3, 0.55);
  batch.box(P.hazard, 0, 8.04, -51.6, 1.5, 0.12, 0.56);
  for (const x of [-4.8, 4.8]) batch.cyl(P.chrome, x, 8.25, -51.6, x, 8.25, -67.2, 0.028);
  // hanging high-bay fixtures (cool white over the arena, warm accents near the frame)
  fixture({ x: -4.4, y: 7.75, z: -53.4, len: 2.8, along: 'z', ceilingY: 9.15, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.1 });
  fixture({ x: 4.4, y: 7.75, z: -53.4, len: 2.8, along: 'z', ceilingY: 9.15, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.1 });
  fixture({ x: 0, y: 7.85, z: -58.9, len: 4.0, along: 'x', ceilingY: 9.15, colorMat: P.glowWarm, glowColor: 0xffd6a0, glow: 0.1 });
  fixture({ x: 0, y: 7.85, z: -66.2, len: 3.2, along: 'x', ceilingY: 9.15, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.08 });
  // ceiling service pipes & cable trays
  pipes([[-7.15, 8.72, -69.3], [-7.15, 8.72, -47.8]], 0.095, P.steel);
  pipes([[-6.88, 8.86, -69.3], [-6.88, 8.86, -47.8]], 0.05, P.copper);
  pipes([[7.15, 8.72, -69.3], [7.15, 8.72, -47.8]], 0.095, P.steel);
  pipes([[6.88, 8.86, -69.3], [6.88, 8.86, -47.8]], 0.05, P.copper);
  for (const z of [-51, -57, -63, -68.5]) {
    batch.box(P.gunmetal, -7.1, 8.62, z, 0.72, 0.08, 0.12);
    batch.box(P.gunmetal, 7.1, 8.62, z, 0.72, 0.08, 0.12);
  }
  for (const x of [-3.4, 3.4]) {
    batch.box(P.gunmetal, x, 8.8, -58.5, 0.42, 0.08, 14.0);
  }
  for (let i = 0; i < 3; i++) {
    batch.cyl(i === 1 ? P.copper : P.steel, -3.25 + i * 0.1, 8.86, -65.2, -3.25 + i * 0.1, 8.86, -51.8, 0.028);
    batch.cyl(i === 1 ? P.copper : P.steel, 3.25 - i * 0.1, 8.86, -65.2, 3.25 - i * 0.1, 8.86, -51.8, 0.028);
  }
  // side-wall service towers / transformer racks
  for (const s of [-1, 1]) {
    const zc = s < 0 ? -67.6 : -63.6;
    batch.box(P.dark, s * 7.84, 4.9, zc, 0.42, 8.6, 1.25);
    batch.box(P.armor, s * 7.58, 5.2, zc, 0.16, 7.6, 0.95);
    for (let i = 0; i < 5; i++) batch.box(P.gunmetal, s * 7.47, 2.2 + i * 1.25, zc, 0.1, 0.42, 0.7);
    for (let i = 0; i < 4; i++) batch.cyl(P.copper, s * 7.5, 1.3 + i * 0.42, zc - 0.5 + i * 0.08, s * 7.5, 6.6, zc - 0.5 + i * 0.08, 0.036);
    for (let i = 0; i < 3; i++) batch.box(i === 1 ? P.glowRed : P.glowCyanDim, s * 7.42, 5.9 + i * 0.22, zc + 0.36, 0.04, 0.08, 0.18);
    batch.box(P.hazard, s * 7.62, 1.05, zc, 0.07, 0.2, 1.1);
    const beacon = glowSprite(shared, 0xff5a3c, 1.7, 0.16);
    beacon.position.set(s * 7.32, 8.55, zc);
    scene.add(beacon);
  }
  vent({ x: -8.0, y: 5.0, z: -57.2, w: 1.6, h: 0.62, facing: 'x+' });
  vent({ x: 8.0, y: 5.0, z: -51.2, w: 1.6, h: 0.62, facing: 'x-' });
  vent({ x: 8.0, y: 5.0, z: -64.6, w: 1.6, h: 0.62, facing: 'x-' });
  // rear service stacks flanking the UNIT ZERO sign
  for (const s of [-1, 1]) {
    batch.box(P.dark, s * 5.95, 5.2, -69.72, 1.25, 6.2, 0.5);
    batch.box(P.armor, s * 5.95, 5.3, -69.42, 0.95, 5.6, 0.18);
    for (let i = 0; i < 5; i++) batch.box(P.gunmetal, s * 5.95, 2.7 + i * 1.1, -69.3, 0.78, 0.09, 0.14);
    for (let i = 0; i < 3; i++) batch.cyl(i === 0 ? P.copper : P.steel, s * (5.6 + i * 0.32), 2.2, -69.2, s * (5.6 + i * 0.32), 8.25, -69.2, 0.055);
    for (let i = 0; i < 3; i++) batch.box(i === 1 ? P.glowAmberDim : P.glowRedDim, s * 5.95, 6.2 + i * 0.22, -69.14, 0.6, 0.05, 0.035);
  }
  stencil('00', 7.8, 6.55, -66.2, 2.6, 1.85, -Math.PI / 2, { opacity: 0.3, color: '202,216,224', worn: 0.55, spacing: 0.02 });
  stencil('00', -7.8, 6.55, -58.6, 3.0, 2.05, Math.PI / 2, { opacity: 0.3, color: '202,216,224', worn: 0.55, spacing: 0.02 });
  stencil('CAUTION', 7.8, 3.75, -65.4, 2.4, 0.42, -Math.PI / 2, { opacity: 0.5, color: '232,180,80', worn: 0.55, spacing: 0.12 });
  stencil('DANGER', -7.8, 4.0, -47.85, 1.2, 0.34, Math.PI / 2, { opacity: 0.5, color: '232,110,86', worn: 0.55, spacing: 0.12 });
  decal('hazardBand', { x: 0, z: -48.65, w: 5.8, h: 0.38, opacity: 0.75 });
  decal('hazardBand', { x: 0, z: -68.35, w: 11.0, h: 0.4, opacity: 0.6 });
  decal('line', { x: -6.25, z: -58.5, w: 0.12, h: 20.4, opacity: 0.34 });
  decal('line', { x: 6.25, z: -58.5, w: 0.12, h: 20.4, opacity: 0.34 });
  decal('chevron', { x: 0, z: -56.3, w: 1.3, h: 2.7, opacity: 0.26 });
  decal('chevron', { x: 0, z: -62.0, w: 1.3, h: 2.7, opacity: 0.26 });
  decal('hatch', { x: -6.0, z: -50.6, w: 2.0, h: 2.0, opacity: 0.13 });
  decal('hatch', { x: 6.0, z: -66.3, w: 2.0, h: 2.0, opacity: 0.13 });
  decal('grid', { x: 0, z: -58.5, w: 5.0, h: 5.0, opacity: 0.055 });
  decal('line', { x: -7.55, z: -58.5, w: 0.07, h: 21.2, opacity: 0.24 });
  decal('line', { x: 7.55, z: -58.5, w: 0.07, h: 21.2, opacity: 0.24 });

  batch.build(scene, { name: 'game-architecture', castShadow: true, receiveShadow: true });
}

// __NEXT__
