// TIMELOCK · procedural graphics toolkit (no external assets)
// Base PBR-ish textures & material factories. Materials are tagged with userData.surface = 'floor' | 'wall'
// so the optional ./surfaces.js module can swap in higher-grade surface maps.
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

function cloneTiled(tex, rx, ry) {
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(Math.max(0.25, rx), Math.max(0.25, ry));
  t.needsUpdate = true;
  return t;
}

function noise(g, w, h, amount, alpha = 0.06, maxSize = 2.6) {
  for (let i = 0; i < amount; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const s = Math.random() * maxSize + 0.6;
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

// ----------------------------------------------------------------------------
// Floor: 2x2 heavy deck plates with tread detail, bolts, seams & grime.
// Colour + bump canvases are painted in lock-step so relief lines up with colour.
// ----------------------------------------------------------------------------
function drawFloorPair(g, gb, w, h) {
  g.fillStyle = '#0a1118';
  g.fillRect(0, 0, w, h);
  gb.fillStyle = '#777777';
  gb.fillRect(0, 0, w, h);

  const cell = w / 2;
  for (let cx = 0; cx < 2; cx++) {
    for (let cy = 0; cy < 2; cy++) {
      const x = cx * cell, y = cy * cell;
      // main plate
      const grd = g.createLinearGradient(x, y, x + cell, y + cell);
      grd.addColorStop(0, (cx + cy) % 2 ? '#182633' : '#141f2b');
      grd.addColorStop(0.55, '#101a24');
      grd.addColorStop(1, '#0b131b');
      g.fillStyle = grd;
      g.fillRect(x + 5, y + 5, cell - 10, cell - 10);
      gb.fillStyle = (cx + cy) % 2 ? '#8e8e8e' : '#868686';
      gb.fillRect(x + 5, y + 5, cell - 10, cell - 10);

      // outer bevel highlight
      g.strokeStyle = 'rgba(118,158,186,0.4)';
      g.lineWidth = 2;
      g.strokeRect(x + 9, y + 9, cell - 18, cell - 18);
      gb.strokeStyle = '#c8c8c8';
      gb.lineWidth = 2;
      gb.strokeRect(x + 9, y + 9, cell - 18, cell - 18);
      // recessed seam shadow
      g.strokeStyle = 'rgba(2,5,8,0.9)';
      g.lineWidth = 5;
      g.strokeRect(x + 14, y + 14, cell - 28, cell - 28);
      gb.strokeStyle = '#3c3c3c';
      gb.lineWidth = 5;
      gb.strokeRect(x + 14, y + 14, cell - 28, cell - 28);

      // inner utility plate
      const ix = x + cell * 0.17, iy = y + cell * 0.17, iw = cell * 0.66, ih = cell * 0.66;
      const g2 = g.createLinearGradient(ix, iy, ix + iw, iy + ih);
      g2.addColorStop(0, '#1a2836');
      g2.addColorStop(1, '#0e1822');
      g.fillStyle = g2;
      g.fillRect(ix, iy, iw, ih);
      g.strokeStyle = 'rgba(4,8,12,0.95)';
      g.lineWidth = 4;
      g.strokeRect(ix, iy, iw, ih);
      g.strokeStyle = 'rgba(120,160,188,0.3)';
      g.lineWidth = 1.5;
      g.strokeRect(ix + 5, iy + 5, iw - 10, ih - 10);
      gb.fillStyle = '#8d8d8d';
      gb.fillRect(ix, iy, iw, ih);
      gb.strokeStyle = '#c5c5c5';
      gb.lineWidth = 2;
      gb.strokeRect(ix + 3, iy + 3, iw - 6, ih - 6);

      // diamond tread strips
      const stripes = 3;
      for (let s = 0; s < stripes; s++) {
        const sy = iy + ih * (0.2 + s * 0.3);
        const sx = ix + iw * 0.1, sw = iw * 0.8, sh = ih * 0.14;
        g.fillStyle = 'rgba(6,11,16,0.4)';
        g.fillRect(sx, sy, sw, sh);
        gb.fillStyle = '#5f5f5f';
        gb.fillRect(sx, sy, sw, sh);
        const step = 13;
        for (let px = sx + 6; px < sx + sw - 4; px += step) {
          for (let py = sy + 4; py < sy + sh - 3; py += 7) {
            const off = ((Math.round((px - sx) / step) + Math.round((py - sy) / 7)) % 2) * 5;
            g.save();
            g.translate(px + off, py);
            g.rotate(Math.PI / 4);
            g.fillStyle = 'rgba(128,168,196,0.22)';
            g.fillRect(-2.4, -2.4, 4.8, 4.8);
            g.restore();
            gb.save();
            gb.translate(px + off, py);
            gb.rotate(Math.PI / 4);
            gb.fillStyle = '#d2d2d2';
            gb.fillRect(-2.2, -2.2, 4.4, 4.4);
            gb.restore();
          }
        }
      }

      // corner bolts
      for (const [bx, by] of [[x + 28, y + 28], [x + cell - 28, y + 28], [x + 28, y + cell - 28], [x + cell - 28, y + cell - 28]]) {
        g.fillStyle = '#03070b';
        g.beginPath(); g.arc(bx, by, 6.5, 0, TAU); g.fill();
        g.fillStyle = 'rgba(150,190,215,0.6)';
        g.beginPath(); g.arc(bx - 1.6, by - 1.6, 3, 0, TAU); g.fill();
        gb.fillStyle = '#2c2c2c';
        gb.beginPath(); gb.arc(bx, by, 7.5, 0, TAU); gb.fill();
        gb.fillStyle = '#e0e0e0';
        gb.beginPath(); gb.arc(bx - 1.2, by - 1.2, 3.4, 0, TAU); gb.fill();
      }
      // lifting eye / drain cap
      g.strokeStyle = 'rgba(130,170,195,0.28)';
      g.lineWidth = 3;
      g.beginPath(); g.arc(x + cell * 0.84, y + cell * 0.84, 9, 0, TAU); g.stroke();
      gb.strokeStyle = '#bcbcbc';
      gb.lineWidth = 3;
      gb.beginPath(); gb.arc(x + cell * 0.84, y + cell * 0.84, 9, 0, TAU); gb.stroke();
    }
  }

  // deep expansion seams
  g.strokeStyle = '#020509';
  g.lineWidth = 10;
  g.strokeRect(0, 0, w, h);
  g.beginPath(); g.moveTo(cell, 0); g.lineTo(cell, h); g.moveTo(0, cell); g.lineTo(w, cell); g.lineWidth = 8; g.stroke();
  g.strokeStyle = 'rgba(104,146,174,0.22)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(cell - 6, 0); g.lineTo(cell - 6, h); g.moveTo(0, cell - 6); g.lineTo(w, cell - 6); g.stroke();
  gb.strokeStyle = '#2a2a2a';
  gb.lineWidth = 10;
  gb.strokeRect(0, 0, w, h);
  gb.beginPath(); gb.moveTo(cell, 0); gb.lineTo(cell, h); gb.moveTo(0, cell); gb.lineTo(w, cell); gb.lineWidth = 9; gb.stroke();

  // stains, scratches & foot-traffic wear
  for (let i = 0; i < 9; i++) {
    const x = Math.random() * w, y = Math.random() * h, r = 22 + Math.random() * 48;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(2,5,8,0.36)');
    gr.addColorStop(1, 'rgba(2,5,8,0)');
    g.fillStyle = gr;
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  }
  noise(g, w, h, 3600, 0.075, 2.2);
  for (let i = 0; i < 36; i++) {
    const x = Math.random() * w, y = Math.random() * h;
    const dx = (Math.random() - 0.5) * 110, dy = (Math.random() - 0.5) * 48;
    g.strokeStyle = `rgba(176,212,232,${Math.random() * 0.11})`;
    g.lineWidth = Math.random() * 1.6 + 0.4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.stroke();
    gb.strokeStyle = `rgba(40,40,40,${Math.random() * 0.45})`;
    gb.lineWidth = Math.random() * 1.5 + 0.5;
    gb.beginPath(); gb.moveTo(x, y); gb.lineTo(x + dx, y + dy); gb.stroke();
  }
}

// ----------------------------------------------------------------------------
// Wall: layered armour columns, beams, vents, rivets & grime.
// ----------------------------------------------------------------------------
function drawWallPair(g, gb, w, h) {
  g.fillStyle = '#0a1118';
  g.fillRect(0, 0, w, h);
  gb.fillStyle = '#707070';
  gb.fillRect(0, 0, w, h);

  const cols = 4;
  const cw = w / cols;
  for (let i = 0; i < cols; i++) {
    const x = i * cw;
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, i % 2 ? '#182633' : '#131f2a');
    grd.addColorStop(0.5, '#0f1821');
    grd.addColorStop(1, '#080e15');
    g.fillStyle = grd;
    g.fillRect(x + 5, 0, cw - 10, h);
    gb.fillStyle = i % 2 ? '#888888' : '#808080';
    gb.fillRect(x + 5, 0, cw - 10, h);

    // column seams
    g.fillStyle = 'rgba(2,5,9,0.92)';
    g.fillRect(x, 0, 8, h);
    g.fillStyle = 'rgba(110,150,178,0.24)';
    g.fillRect(x + 8, 0, 2, h);
    gb.fillStyle = '#303030';
    gb.fillRect(x, 0, 8, h);
    gb.fillStyle = '#c0c0c0';
    gb.fillRect(x + 8, 0, 2, h);

    // upper recessed armour cassette
    const ux = x + 26, uy = h * 0.15, uw = cw - 52, uh = h * 0.33;
    const ug = g.createLinearGradient(ux, uy, ux + uw, uy + uh);
    ug.addColorStop(0, '#1c2a38');
    ug.addColorStop(1, '#101a24');
    g.fillStyle = ug;
    g.fillRect(ux, uy, uw, uh);
    g.strokeStyle = 'rgba(3,7,11,0.95)';
    g.lineWidth = 4;
    g.strokeRect(ux, uy, uw, uh);
    g.strokeStyle = 'rgba(138,178,204,0.36)';
    g.lineWidth = 2;
    g.strokeRect(ux + 6, uy + 6, uw - 12, uh - 12);
    g.fillStyle = 'rgba(4,9,14,0.5)';
    for (let k = 0; k < 4; k++) g.fillRect(ux + uw * 0.18, uy + uh * 0.3 + k * uh * 0.13, uw * 0.64, 5);
    gb.fillStyle = '#969696';
    gb.fillRect(ux, uy, uw, uh);
    gb.strokeStyle = '#d0d0d0';
    gb.lineWidth = 3;
    gb.strokeRect(ux + 4, uy + 4, uw - 8, uh - 8);
    gb.fillStyle = '#3a3a3a';
    for (let k = 0; k < 4; k++) gb.fillRect(ux + uw * 0.18, uy + uh * 0.3 + k * uh * 0.13, uw * 0.64, 5);

    // lower maintenance hatch
    const lx = x + 30, ly = h * 0.6, lw = cw - 60, lh = h * 0.22;
    g.fillStyle = 'rgba(8,14,20,0.9)';
    g.fillRect(lx, ly, lw, lh);
    g.strokeStyle = 'rgba(100,140,168,0.32)';
    g.lineWidth = 2;
    g.strokeRect(lx + 2, ly + 2, lw - 4, lh - 4);
    g.fillStyle = '#0a121a';
    g.beginPath(); g.arc(lx + lw - 16, ly + lh / 2, 6, 0, TAU); g.fill();
    gb.fillStyle = '#565656';
    gb.fillRect(lx, ly, lw, lh);
    gb.strokeStyle = '#bdbdbd';
    gb.lineWidth = 2;
    gb.strokeRect(lx + 2, ly + 2, lw - 4, lh - 4);
    gb.fillStyle = '#2b2b2b';
    gb.beginPath(); gb.arc(lx + lw - 16, ly + lh / 2, 6, 0, TAU); gb.fill();

    // rivets down the rail
    for (let k = 0; k < 7; k++) {
      const ry = h * 0.1 + k * h * 0.13;
      for (const rx of [x + 17, x + cw - 17]) {
        g.fillStyle = 'rgba(3,7,11,0.92)';
        g.beginPath(); g.arc(rx, ry, 4.2, 0, TAU); g.fill();
        g.fillStyle = 'rgba(142,180,206,0.46)';
        g.beginPath(); g.arc(rx - 1.1, ry - 1.1, 1.9, 0, TAU); g.fill();
        gb.fillStyle = '#2c2c2c';
        gb.beginPath(); gb.arc(rx, ry, 4.8, 0, TAU); gb.fill();
        gb.fillStyle = '#e2e2e2';
        gb.beginPath(); gb.arc(rx - 1, ry - 1, 2.1, 0, TAU); gb.fill();
      }
    }
  }

  // horizontal structural beams top & bottom
  g.fillStyle = 'rgba(3,8,13,0.95)';
  g.fillRect(0, 0, w, 26);
  g.fillRect(0, h - 46, w, 46);
  const beam = g.createLinearGradient(0, 26, 0, 42);
  beam.addColorStop(0, '#243a4c');
  beam.addColorStop(0.5, '#1a2c3c');
  beam.addColorStop(1, '#0d1822');
  g.fillStyle = beam;
  g.fillRect(0, 26, w, 16);
  g.fillStyle = 'rgba(150,190,214,0.36)';
  g.fillRect(0, 26, w, 2);
  gb.fillStyle = '#2c2c2c';
  gb.fillRect(0, 0, w, 26);
  gb.fillRect(0, h - 46, w, 46);
  gb.fillStyle = '#d2d2d2';
  gb.fillRect(0, 26, w, 16);

  // warning tick band
  for (let i = 0; i < 16; i++) {
    g.fillStyle = i % 2 ? 'rgba(232,164,66,0.44)' : 'rgba(8,13,18,0.7)';
    g.fillRect(i * (w / 16), 43, w / 16, 6);
  }

  // grime gradient rising from the floor
  const grime = g.createLinearGradient(0, h * 0.78, 0, h);
  grime.addColorStop(0, 'rgba(2,5,8,0)');
  grime.addColorStop(1, 'rgba(2,5,8,0.6)');
  g.fillStyle = grime;
  g.fillRect(0, h * 0.78, w, h * 0.22);

  noise(g, w, h, 2200, 0.06, 2.2);
  for (let i = 0; i < 22; i++) {
    const x = Math.random() * w, y = Math.random() * h;
    g.strokeStyle = `rgba(170,206,226,${Math.random() * 0.08})`;
    g.lineWidth = Math.random() + 0.4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() - 0.5) * 22, y + Math.random() * 90); g.stroke();
    gb.strokeStyle = `rgba(35,35,35,${Math.random() * 0.4})`;
    gb.beginPath(); gb.moveTo(x, y); gb.lineTo(x + (Math.random() - 0.5) * 22, y + Math.random() * 90); gb.stroke();
  }
}

function drawHazard(g, w, h) {
  g.fillStyle = '#0a0c0e';
  g.fillRect(0, 0, w, h);
  const stripe = 36;
  g.fillStyle = '#f0b43e';
  for (let x = -h; x < w + h; x += stripe * 2) {
    g.beginPath();
    g.moveTo(x, h);
    g.lineTo(x + stripe, h);
    g.lineTo(x + stripe + h, 0);
    g.lineTo(x + h, 0);
    g.closePath();
    g.fill();
  }
  g.fillStyle = 'rgba(0,0,0,0.2)';
  for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2);
  // worn paint
  for (let i = 0; i < 26; i++) {
    g.fillStyle = `rgba(10,12,14,${Math.random() * 0.35})`;
    g.fillRect(Math.random() * w, Math.random() * h, 4 + Math.random() * 22, 2 + Math.random() * 8);
  }
}

function drawGlow(g, w, h) {
  const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.2, 'rgba(255,255,255,0.66)');
  grd.addColorStop(0.48, 'rgba(255,255,255,0.18)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
}

function drawDust(g, w, h) {
  const grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.6)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);
}

function drawRing(g, w, h) {
  const cx = w / 2, cy = h / 2;
  g.clearRect(0, 0, w, h);
  const grd = g.createRadialGradient(cx, cy, w * 0.3, cx, cy, w * 0.49);
  grd.addColorStop(0, 'rgba(255,255,255,0)');
  grd.addColorStop(0.45, 'rgba(255,255,255,0.92)');
  grd.addColorStop(0.7, 'rgba(255,255,255,0.3)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.arc(cx, cy, w * 0.49, 0, TAU);
  g.fill();
}

let _shared = null;

export function createSharedTextures() {
  if (_shared) return _shared;

  const fColor = makeCanvas(512, 512), fBump = makeCanvas(512, 512);
  drawFloorPair(fColor.getContext('2d'), fBump.getContext('2d'), 512, 512);
  const wColor = makeCanvas(512, 512), wBump = makeCanvas(512, 512);
  drawWallPair(wColor.getContext('2d'), wBump.getContext('2d'), 512, 512);

  const hazardC = makeCanvas(256, 64);
  drawHazard(hazardC.getContext('2d'), 256, 64);
  const glowC = makeCanvas(128, 128);
  drawGlow(glowC.getContext('2d'), 128, 128);
  const dustC = makeCanvas(64, 64);
  drawDust(dustC.getContext('2d'), 64, 64);
  const ringC = makeCanvas(128, 128);
  drawRing(ringC.getContext('2d'), 128, 128);

  _shared = {
    floor: toTexture(fColor),
    floorBump: toTexture(fBump, { srgb: false }),
    wall: toTexture(wColor),
    wallBump: toTexture(wBump, { srgb: false }),
    hazard: toTexture(hazardC),
    glow: toTexture(glowC, { repeat: false }),
    dust: toTexture(dustC, { repeat: false }),
    ring: toTexture(ringC, { repeat: false }),
  };
  return _shared;
}

// ----------------------------------------------------------------------------
// Material factories
// ----------------------------------------------------------------------------
export function makeFloorMaterial(shared, w, d, opts = {}) {
  const rx = w / 2.8, ry = d / 2.8;
  const m = new THREE.MeshStandardMaterial({
    map: cloneTiled(shared.floor, rx, ry),
    bumpMap: cloneTiled(shared.floorBump, rx, ry),
    bumpScale: opts.bumpScale ?? 0.045,
    color: opts.color ?? 0xdde8f2,
    metalness: opts.metalness ?? 0.68,
    roughness: opts.roughness ?? 0.42,
    emissive: new THREE.Color(opts.emissive ?? 0x050d15),
    emissiveIntensity: opts.emissiveIntensity ?? 0.5,
    envMapIntensity: opts.envMapIntensity ?? 0.6,
  });
  m.userData.surface = 'floor';
  return m;
}

export function makeWallMaterial(shared, span, h, opts = {}) {
  const rx = span / 2.6, ry = h / 2.6;
  const m = new THREE.MeshStandardMaterial({
    map: cloneTiled(shared.wall, rx, ry),
    bumpMap: cloneTiled(shared.wallBump, rx, ry),
    bumpScale: opts.bumpScale ?? 0.04,
    color: opts.color ?? 0xbfd0e0,
    metalness: opts.metalness ?? 0.5,
    roughness: opts.roughness ?? 0.56,
    emissive: new THREE.Color(opts.emissive ?? 0x050d15),
    emissiveIntensity: opts.emissiveIntensity ?? 0.5,
    envMapIntensity: opts.envMapIntensity ?? 0.45,
  });
  m.userData.surface = 'wall';
  return m;
}

export function makeHazardMaterial(shared, rx = 1, ry = 1, opts = {}) {
  return new THREE.MeshStandardMaterial({
    map: cloneTiled(shared.hazard, rx, ry),
    color: opts.color ?? 0xffffff,
    metalness: 0.28,
    roughness: 0.6,
    emissive: new THREE.Color(0xc27a1e),
    emissiveIntensity: opts.emissiveIntensity ?? 0.12,
    envMapIntensity: 0.4,
  });
}

export function makeSignTexture({ title, sub = '', accent = '#6ff3ff', danger = false }) {
  const w = 1024, h = 256;
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  g.clearRect(0, 0, w, h);
  g.fillStyle = danger ? 'rgba(20,7,6,0.78)' : 'rgba(3,10,17,0.78)';
  roundRect(g, 8, 8, w - 16, h - 16, 14);
  g.fill();
  g.strokeStyle = danger ? 'rgba(255,106,86,0.6)' : 'rgba(111,243,255,0.42)';
  g.lineWidth = 3;
  g.stroke();
  g.fillStyle = danger ? '#ff6a58' : accent;
  g.fillRect(30, 40, 9, h - 80);
  // corner brackets
  g.strokeStyle = danger ? 'rgba(255,106,86,0.85)' : accent;
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(w - 58, 26); g.lineTo(w - 26, 26); g.lineTo(w - 26, 58);
  g.moveTo(w - 58, h - 26); g.lineTo(w - 26, h - 26); g.lineTo(w - 26, h - 58);
  g.stroke();

  let fs = Math.round(h * 0.4);
  const family = '"Microsoft YaHei","PingFang SC","Noto Sans SC","Heiti SC",sans-serif';
  const mono = '"Consolas","SFMono-Regular","Menlo",monospace';
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  for (let i = 0; i < 4; i++) {
    g.font = `900 ${fs}px ${family}`;
    if (g.measureText(title).width <= w - 120) break;
    fs = Math.round(fs * 0.9);
  }
  g.fillStyle = danger ? '#ffe4df' : '#ebfcff';
  g.shadowColor = danger ? 'rgba(255,90,70,0.35)' : 'rgba(80,200,230,0.3)';
  g.shadowBlur = 8;
  g.fillText(title, 64, sub ? h * 0.41 : h * 0.5);
  g.shadowBlur = 0;
  if (sub) {
    g.font = `600 ${Math.round(h * 0.15)}px ${mono}`;
    try { g.letterSpacing = '3px'; } catch (e) { /* older canvas */ }
    g.fillStyle = danger ? '#ff9585' : accent;
    g.fillText(sub, 66, h * 0.745);
  }
  // subtle wear/scratches over the sign
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 26; i++) {
    g.fillStyle = `rgba(0,0,0,${Math.random() * 0.22})`;
    g.fillRect(Math.random() * w, Math.random() * h, 6 + Math.random() * 60, 1 + Math.random() * 2.4);
  }
  g.globalCompositeOperation = 'source-over';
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
    toneMapped: true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
}

export function makeSignPlane(desc, width, height) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), makeSignMaterial(desc));
  mesh.renderOrder = 3;
  return mesh;
}

export function glowSprite(shared, color, scale = 1, opacity = 0.55) {
  const mat = new THREE.SpriteMaterial({
    map: shared.glow,
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: true,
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
    opacity: opts.opacity ?? 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    toneMapped: true,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.userData.drift = opts.drift ?? 0.1;
  return points;
}
