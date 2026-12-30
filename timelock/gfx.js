// TIMELOCK · shared procedural graphics helpers (no external assets)
import * as THREE from './three.module.js';

const TAU = Math.PI * 2;

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(canvas, { srgb = true, repeat = true } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  t.anisotropy = 4;
  return t;
}

function noise(g, w, h, amount, alpha = 0.06) {
  for (let i = 0; i < amount; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const s = Math.random() * 2 + 0.6;
    const v = Math.random() > 0.5 ? 255 : 0;
    g.fillStyle = `rgba(${v},${v},${v},${Math.random() * alpha})`;
    g.fillRect(x, y, s, s);
  }
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.lineTo(x + w - r, y);
  g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r);
  g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r);
  g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
}

function drawFloor(g, w, h) {
  g.fillStyle = '#0a121b';
  g.fillRect(0, 0, w, h);
  const cell = w / 2;
  for (let cx = 0; cx < 2; cx++) {
    for (let cy = 0; cy < 2; cy++) {
      const x = cx * cell, y = cy * cell;
      const grd = g.createLinearGradient(x, y, x + cell, y + cell);
      grd.addColorStop(0, cy === cx ? '#152230' : '#111c28');
      grd.addColorStop(1, '#0c151f');
      g.fillStyle = grd;
      g.fillRect(x + 4, y + 4, cell - 8, cell - 8);
      // inner plate outline
      g.strokeStyle = 'rgba(64,104,134,0.42)';
      g.lineWidth = 2;
      g.strokeRect(x + 18, y + 18, cell - 36, cell - 36);
      // corner bolts
      for (const [bx, by] of [[x + 30, y + 30], [x + cell - 30, y + 30], [x + 30, y + cell - 30], [x + cell - 30, y + cell - 30]]) {
        g.fillStyle = '#04090f';
        g.beginPath(); g.arc(bx, by, 6, 0, TAU); g.fill();
        g.fillStyle = 'rgba(120,165,195,0.55)';
        g.beginPath(); g.arc(bx - 1.5, by - 1.5, 3, 0, TAU); g.fill();
      }
      // vent slits
      g.fillStyle = 'rgba(2,7,12,0.55)';
      for (let k = 0; k < 5; k++) g.fillRect(x + cell * 0.32, y + cell * 0.36 + k * 12, cell * 0.36, 4);
      // subtle arrow marks
      g.strokeStyle = 'rgba(95,180,215,0.18)';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(x + cell * 0.5 - 16, y + cell * 0.78);
      g.lineTo(x + cell * 0.5 + 16, y + cell * 0.78);
      g.lineTo(x + cell * 0.5, y + cell * 0.78 - 14);
      g.stroke();
    }
  }
  // seams
  g.strokeStyle = '#02060a';
  g.lineWidth = 10;
  g.strokeRect(0, 0, w, h);
  g.beginPath();
  g.moveTo(cell, 0); g.lineTo(cell, h);
  g.moveTo(0, cell); g.lineTo(w, cell);
  g.lineWidth = 8;
  g.stroke();
  g.strokeStyle = 'rgba(90,140,170,0.25)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(cell - 5, 0); g.lineTo(cell - 5, h);
  g.moveTo(0, cell - 5); g.lineTo(w, cell - 5);
  g.stroke();
  noise(g, w, h, 2600, 0.07);
  // scuffs
  for (let i = 0; i < 26; i++) {
    g.strokeStyle = `rgba(160,200,220,${Math.random() * 0.07})`;
    g.lineWidth = Math.random() * 1.6 + 0.4;
    g.beginPath();
    const x = Math.random() * w, y = Math.random() * h;
    g.moveTo(x, y);
    g.lineTo(x + (Math.random() - 0.5) * 90, y + (Math.random() - 0.5) * 40);
    g.stroke();
  }
}

function drawWall(g, w, h) {
  g.fillStyle = '#0b131c';
  g.fillRect(0, 0, w, h);
  // panel columns
  const cols = 4;
  const cw = w / cols;
  for (let i = 0; i < cols; i++) {
    const x = i * cw;
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, i % 2 ? '#152230' : '#111c28');
    grd.addColorStop(0.55, '#0d1620');
    grd.addColorStop(1, '#080e15');
    g.fillStyle = grd;
    g.fillRect(x + 6, 0, cw - 12, h);
    // vertical rib
    g.fillStyle = 'rgba(2,6,10,0.8)';
    g.fillRect(x, 0, 8, h);
    g.fillStyle = 'rgba(80,120,150,0.25)';
    g.fillRect(x + 8, 0, 2, h);
    // inset panel
    g.strokeStyle = 'rgba(70,110,140,0.38)';
    g.lineWidth = 3;
    g.strokeRect(x + 28, h * 0.18, cw - 56, h * 0.34);
    // small rivets
    for (let k = 0; k < 6; k++) {
      const ry = h * 0.22 + k * h * 0.055;
      for (const rx of [x + 18, x + cw - 18]) {
        g.fillStyle = 'rgba(3,8,13,0.9)';
        g.beginPath(); g.arc(rx, ry, 4, 0, TAU); g.fill();
        g.fillStyle = 'rgba(130,170,200,0.4)';
        g.beginPath(); g.arc(rx - 1, ry - 1, 1.8, 0, TAU); g.fill();
      }
    }
    // lower vent
    g.fillStyle = 'rgba(3,8,13,0.7)';
    const vx = x + cw * 0.3, vy = h * 0.66;
    for (let k = 0; k < 4; k++) g.fillRect(vx, vy + k * 12, cw * 0.4, 5);
  }
  // horizontal beam bands
  g.fillStyle = 'rgba(3,8,13,0.92)';
  g.fillRect(0, 0, w, 26);
  g.fillRect(0, h - 40, w, 40);
  g.fillStyle = '#1b2c3b';
  g.fillRect(0, 26, w, 12);
  g.fillStyle = '#263d4f';
  g.fillRect(0, 26, w, 3);
  // warning stripe accents
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? 'rgba(255,176,74,0.5)' : 'rgba(8,13,18,0.7)';
    g.fillRect(i * (w / 8), 40, w / 8, 7);
  }
  noise(g, w, h, 1800, 0.06);
  for (let i = 0; i < 20; i++) {
    g.strokeStyle = `rgba(160,200,220,${Math.random() * 0.07})`;
    g.lineWidth = Math.random() + 0.4;
    const x = Math.random() * w, y = Math.random() * h;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (Math.random() - 0.5) * 24, y + Math.random() * 80);
    g.stroke();
  }
}

function drawHazard(g, w, h) {
  g.fillStyle = '#0a0c0e';
  g.fillRect(0, 0, w, h);
  const stripe = 36;
  g.fillStyle = '#ffc247';
  for (let x = -h; x < w + h; x += stripe * 2) {
    g.beginPath();
    g.moveTo(x, h);
    g.lineTo(x + stripe, h);
    g.lineTo(x + stripe + h, 0);
    g.lineTo(x + h, 0);
    g.closePath();
    g.fill();
  }
  g.fillStyle = 'rgba(0,0,0,0.16)';
  for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2);
}

function drawGlow(g, w, h) {
  const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.22, 'rgba(255,255,255,0.72)');
  grd.addColorStop(0.5, 'rgba(255,255,255,0.22)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
}

function drawDust(g, w, h) {
  const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.65)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
}

function drawRing(g, w, h) {
  const cx = w / 2, cy = h / 2;
  g.clearRect(0, 0, w, h);
  const grd = g.createRadialGradient(cx, cy, w * 0.28, cx, cy, w * 0.48);
  grd.addColorStop(0, 'rgba(255,255,255,0)');
  grd.addColorStop(0.45, 'rgba(255,255,255,0.95)');
  grd.addColorStop(0.7, 'rgba(255,255,255,0.35)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.arc(cx, cy, w * 0.48, 0, TAU);
  g.fill();
}

let _shared = null;

export function createSharedTextures() {
  if (_shared) return _shared;
  const floor = toTexture((() => { const c = makeCanvas(512, 512); drawFloor(c.getContext('2d'), 512, 512); return c; })());
  const wall = toTexture((() => { const c = makeCanvas(512, 512); drawWall(c.getContext('2d'), 512, 512); return c; })());
  const hazard = toTexture((() => { const c = makeCanvas(256, 64); drawHazard(c.getContext('2d'), 256, 64); return c; })());
  const glow = toTexture((() => { const c = makeCanvas(128, 128); drawGlow(c.getContext('2d'), 128, 128); return c; })(), { repeat: false });
  const dust = toTexture((() => { const c = makeCanvas(64, 64); drawDust(c.getContext('2d'), 64, 64); return c; })(), { repeat: false });
  const ring = toTexture((() => { const c = makeCanvas(128, 128); drawRing(c.getContext('2d'), 128, 128); return c; })(), { repeat: false });
  _shared = { floor, wall, hazard, glow, dust, ring };
  return _shared;
}

function tileClone(tex, rx, ry, rot = 0) {
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(Math.max(0.25, rx), Math.max(0.25, ry));
  if (rot) t.rotation = rot;
  t.needsUpdate = true;
  return t;
}

export function makeFloorMaterial(shared, w, d, opts = {}) {
  const map = tileClone(shared.floor, w / 2.6, d / 2.6);
  return new THREE.MeshStandardMaterial({
    map,
    color: opts.color ?? 0xe6f0fa,
    metalness: opts.metalness ?? 0.72,
    roughness: opts.roughness ?? 0.46,
    emissive: new THREE.Color(opts.emissive ?? 0x06121c),
    emissiveIntensity: opts.emissiveIntensity ?? 0.55,
  });
}

export function makeWallMaterial(shared, span, h, opts = {}) {
  const map = tileClone(shared.wall, span / 2.4, h / 2.4);
  return new THREE.MeshStandardMaterial({
    map,
    color: opts.color ?? 0xbfd0e0,
    metalness: opts.metalness ?? 0.52,
    roughness: opts.roughness ?? 0.58,
    emissive: new THREE.Color(opts.emissive ?? 0x050d15),
    emissiveIntensity: opts.emissiveIntensity ?? 0.55,
  });
}

export function makeHazardMaterial(shared, rx = 1, ry = 1, opts = {}) {
  const map = tileClone(shared.hazard, rx, ry);
  return new THREE.MeshStandardMaterial({
    map,
    color: opts.color ?? 0xffffff,
    metalness: 0.35,
    roughness: 0.55,
    emissive: new THREE.Color(0xff9a30),
    emissiveIntensity: opts.emissiveIntensity ?? 0.22,
  });
}

export function makeSignTexture({ title, sub = '', accent = '#6ff3ff', danger = false }) {
  const w = 1024, h = 256;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  g.clearRect(0, 0, w, h);
  g.fillStyle = danger ? 'rgba(22,6,6,0.82)' : 'rgba(3,11,18,0.82)';
  roundRect(g, 8, 8, w - 16, h - 16, 16);
  g.fill();
  g.strokeStyle = danger ? 'rgba(255,102,84,0.65)' : 'rgba(111,243,255,0.48)';
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = danger ? '#ff5b4a' : accent;
  g.fillRect(30, 38, 10, h - 76);
  // corner brackets
  g.strokeStyle = danger ? 'rgba(255,91,74,0.9)' : accent;
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(w - 58, 26); g.lineTo(w - 26, 26); g.lineTo(w - 26, 58);
  g.moveTo(w - 58, h - 26); g.lineTo(w - 26, h - 26); g.lineTo(w - 26, h - 58);
  g.stroke();

  let fs = Math.round(h * 0.42);
  const family = '"Microsoft YaHei","PingFang SC","Noto Sans SC","Heiti SC",sans-serif';
  const mono = '"Consolas","SFMono-Regular","Menlo",monospace';
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  let tw = 1;
  for (let i = 0; i < 4; i++) {
    g.font = `900 ${fs}px ${family}`;
    tw = g.measureText(title).width;
    if (tw <= w - 120) break;
    fs = Math.round(fs * 0.9);
  }
  g.fillStyle = danger ? '#ffe3de' : '#ecfdff';
  g.shadowColor = danger ? 'rgba(255,80,60,0.5)' : 'rgba(80,220,255,0.45)';
  g.shadowBlur = 14;
  g.fillText(title, 64, sub ? h * 0.41 : h * 0.5);
  g.shadowBlur = 0;
  if (sub) {
    g.font = `600 ${Math.round(h * 0.155)}px ${mono}`;
    try { g.letterSpacing = '4px'; } catch (e) { /* older canvas */ }
    g.fillStyle = danger ? '#ff8b7b' : accent;
    g.fillText(sub, 66, h * 0.745);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function makeSignMaterial(desc) {
  return new THREE.MeshBasicMaterial({
    map: makeSignTexture(desc),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
}

export function makeSignPlane(desc, width, height) {
  const mat = makeSignMaterial(desc);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.renderOrder = 3;
  return mesh;
}

export function glowSprite(shared, color, scale = 1, opacity = 0.7) {
  const mat = new THREE.SpriteMaterial({
    map: shared.glow,
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.setScalar(scale);
  return s;
}

export function makeDustPoints(shared, count, bounds, opts = {}) {
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = bounds.minX + Math.random() * (bounds.maxX - bounds.minX);
    pos[i * 3 + 1] = bounds.minY + Math.random() * (bounds.maxY - bounds.minY);
    pos[i * 3 + 2] = bounds.minZ + Math.random() * (bounds.maxZ - bounds.minZ);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({
    map: shared.dust,
    color: opts.color ?? 0x9fe6ff,
    size: opts.size ?? 0.07,
    transparent: true,
    opacity: opts.opacity ?? 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    toneMapped: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.userData.drift = opts.drift ?? 0.1;
  return points;
}
