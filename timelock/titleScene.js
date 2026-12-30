// TIMELOCK · live 3D title diorama (rendered in real time behind the menu)
import * as THREE from './three.module.js';
import {
  createSharedTextures, makeFloorMaterial, makeWallMaterial, makeHazardMaterial,
  makeSignPlane, glowSprite, makeDustPoints,
} from './gfx.js';

function std(color, metalness = 0.75, roughness = 0.35, emissive = 0x000000, ei = 0) {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity: ei });
}

function beamBetween(p1, p2, radius, mat) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 8, 1, true), mat);
  mesh.position.copy(p1).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  return mesh;
}

function lightShaft(top, bottom, rTop, rBottom, color, opacity) {
  const dir = new THREE.Vector3().subVectors(bottom, top);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(rTop, rBottom, len, 28, 1, true);
  const mat = new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(top).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  return mesh;
}

export function createTitleScene() {
  const T = createSharedTextures();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x02060c);
  scene.fog = new THREE.FogExp2(0x030d18, 0.022);

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / Math.max(1, window.innerHeight), 0.08, 140);
  camera.position.set(0.85, 2.55, 12.9);
  camera.lookAt(0.95, 2.7, -3.6);

  // ---------- lights ----------
  scene.add(new THREE.HemisphereLight(0x86c4ff, 0x05080e, 0.72));
  const dir = new THREE.DirectionalLight(0xa9d9ff, 2.3);
  dir.position.set(-7, 13, 9);
  dir.target.position.set(1.6, 1.4, -3.2);
  dir.castShadow = true;
  dir.shadow.mapSize.set(2048, 2048);
  dir.shadow.camera.left = -16;
  dir.shadow.camera.right = 16;
  dir.shadow.camera.top = 16;
  dir.shadow.camera.bottom = -10;
  dir.shadow.camera.near = 1;
  dir.shadow.camera.far = 45;
  dir.shadow.bias = -0.0005;
  dir.shadow.normalBias = 0.03;
  scene.add(dir, dir.target);

  const coreLight = new THREE.PointLight(0x37e6ff, 240, 36, 2);
  coreLight.position.set(2.6, 3.5, -2.4);
  scene.add(coreLight);
  const warmLight = new THREE.PointLight(0xff9a4a, 120, 28, 2);
  warmLight.position.set(-7.5, 3.8, -5.2);
  scene.add(warmLight);
  const backLight = new THREE.PointLight(0x2a7dff, 150, 30, 2);
  backLight.position.set(8.5, 6.2, -10.6);
  scene.add(backLight);
  const heroSpot = new THREE.SpotLight(0x8fe8ff, 900, 42, 0.48, 0.85, 1.5);
  heroSpot.position.set(2.2, 10.4, 3.5);
  heroSpot.target.position.set(2.6, 2.6, -3.8);
  scene.add(heroSpot, heroSpot.target);

  // ---------- hall ----------
  const floorMat = makeFloorMaterial(T, 44, 28, { color: 0xdde9f5, metalness: 0.8, roughness: 0.38, emissive: 0x081723, emissiveIntensity: 0.7 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(44, 30), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -1.5);
  floor.receiveShadow = true;
  scene.add(floor);

  const backMat = makeWallMaterial(T, 44, 14, { color: 0xa8c0d6, metalness: 0.5, roughness: 0.6 });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(44, 14), backMat);
  backWall.position.set(0, 7, -12.8);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const sideMat = makeWallMaterial(T, 30, 14, { color: 0x8ea6bc, metalness: 0.5, roughness: 0.62 });
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), sideMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-17, 7, -1.5);
  scene.add(leftWall);
  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), sideMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(17, 7, -1.5);
  scene.add(rightWall);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(44, 32), std(0x070d14, 0.4, 0.8));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 10.6, -1.5);
  scene.add(ceiling);

  // ceiling trusses
  const trussMat = std(0x101923, 0.8, 0.45);
  for (let z = -10; z <= 8; z += 4.5) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(36, 0.32, 0.42), trussMat);
    beam.position.set(0, 9.9, z);
    scene.add(beam);
  }
  for (const x of [-12, -5, 5.5, 12]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.4, 26), trussMat);
    beam.position.set(x, 9.55, -1);
    scene.add(beam);
  }

  // hanging light bars
  const barMat = new THREE.MeshBasicMaterial({ color: 0xcff4ff, toneMapped: false });
  const barPositions = [
    [-6.5, 8.7, 3.5, 5.5], [1.5, 8.75, 2.0, 4.6], [8.5, 8.75, 3.5, 5.5],
    [-8.0, 8.75, -4.8, 5.0], [8.0, 8.75, -5.2, 4.6],
  ];
  for (const [x, y, z, len] of barPositions) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.2), barMat);
    bar.position.set(x, y, z);
    scene.add(bar);
    const housing = new THREE.Mesh(new THREE.BoxGeometry(len + 0.5, 0.2, 0.5), trussMat);
    housing.position.set(x, y + 0.14, z);
    scene.add(housing);
    for (const dx of [-len * 0.36, len * 0.36]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 6), trussMat);
      cable.position.set(x + dx, y + 0.8, z);
      scene.add(cable);
    }
  }

  // back wall vertical strips
  const stripDim = new THREE.MeshBasicMaterial({ color: 0x1c6f8c, toneMapped: false });
  const stripHot = new THREE.MeshBasicMaterial({ color: 0x8ff4ff, toneMapped: false });
  for (const x of [-15, -11, -7, 6.8, 11, 14.6]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.12, 8.6, 0.08), x > 5 && x < 12 ? stripHot : stripDim);
    strip.position.set(x, 5.6, -12.68);
    scene.add(strip);
  }
  // horizontal service pipes on the back wall
  const pipeMat = std(0x5c6b7a, 0.9, 0.35);
  for (const [y, r] of [[8.7, 0.14], [9.25, 0.09], [1.2, 0.11]]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 43, 12), pipeMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(0, y, -12.45);
    scene.add(pipe);
  }

  // signs
  const sign = makeSignPlane({ title: '零号实验室', sub: 'LAB ZERO · TIMELOCK PROTOCOL', accent: '#6ff3ff' }, 5.8, 1.45);
  sign.position.set(11.0, 7.35, -12.55);
  scene.add(sign);
  const sign2 = makeSignPlane({ title: '时间泄漏', sub: 'TEMPORAL LEAK · CONTAINMENT 00', accent: '#ffb057', danger: true }, 4.4, 1.1);
  sign2.position.set(-8.6, 4.35, -12.55);
  scene.add(sign2);

  // floor acceleration lanes
  const laneMat = new THREE.MeshBasicMaterial({ color: 0x43c9ea, toneMapped: false });
  for (const x of [0.45, 4.75]) {
    const lane = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.02, 12.8), laneMat);
    lane.position.set(x, 0.012, 2.6);
    scene.add(lane);
  }
  for (let i = 0; i < 7; i++) {
    const z = 8.4 - i * 1.7;
    for (const x of [0.45, 4.75]) {
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 0.07), laneMat);
      tick.position.set(x + (x < 1 ? 0.24 : -0.24), 0.013, z);
      scene.add(tick);
    }
  }

  // ---------- hero: frozen clock core ----------
  const hero = new THREE.Group();
  hero.position.set(2.6, 0, -3.8);
  scene.add(hero);

  const pedestalMat = std(0x18232e, 0.85, 0.35);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.82, 2.05, 0.52, 56), pedestalMat);
  pedestal.position.y = 0.26;
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  hero.add(pedestal);

  const pedRing = new THREE.Mesh(new THREE.TorusGeometry(1.86, 0.045, 10, 96), new THREE.MeshBasicMaterial({ color: 0x6ff3ff, toneMapped: false }));
  pedRing.rotation.x = Math.PI / 2;
  pedRing.position.y = 0.535;
  hero.add(pedRing);

  const hazardMat = makeHazardMaterial(T, 14, 1, { emissiveIntensity: 0.3 });
  const hazardRing = new THREE.Mesh(new THREE.RingGeometry(2.12, 2.58, 72), hazardMat);
  hazardRing.rotation.x = -Math.PI / 2;
  hazardRing.position.y = 0.016;
  hero.add(hazardRing);

  const clock = new THREE.Group();
  clock.position.set(0, 3.45, 0);
  hero.add(clock);

  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.64, 0.105, 16, 110), std(0x738897, 0.95, 0.24, 0x0a2a33, 0.5));
  outerRing.castShadow = true;
  clock.add(outerRing);
  const outerGlow = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.03, 8, 110), new THREE.MeshBasicMaterial({ color: 0x64f2ff, toneMapped: false }));
  outerGlow.position.z = 0.09;
  clock.add(outerGlow);
  const outerDark = new THREE.Mesh(new THREE.TorusGeometry(2.86, 0.035, 8, 110), std(0x2a3947, 0.9, 0.3));
  clock.add(outerDark);

  // tick marks
  const tickMatBright = new THREE.MeshBasicMaterial({ color: 0xb9fbff, toneMapped: false });
  const tickMatDim = new THREE.MeshBasicMaterial({ color: 0x2e8ba5, toneMapped: false });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const major = i % 2 === 0;
    const tick = new THREE.Mesh(new THREE.BoxGeometry(major ? 0.075 : 0.045, major ? 0.36 : 0.2, 0.05), major ? tickMatBright : tickMatDim);
    tick.position.set(Math.sin(a) * 2.64, Math.cos(a) * 2.64, 0.1);
    tick.rotation.z = -a;
    clock.add(tick);
  }

  // stopped clock hands (10:10)
  const handMat = std(0xc7e6f2, 0.85, 0.22, 0x2f9db5, 1.1);
  function hand(length, width, angle, z) {
    const geo = new THREE.BoxGeometry(width, length, 0.055);
    geo.translate(0, length / 2 - 0.12, 0);
    const m = new THREE.Mesh(geo, handMat);
    m.rotation.z = angle;
    m.position.z = z;
    m.castShadow = true;
    clock.add(m);
    return m;
  }
  hand(1.5, 0.115, 0.86, 0.17);
  hand(2.08, 0.085, -0.9, 0.14);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.16, 24), std(0x9fb6c5, 0.95, 0.22, 0x2d94ac, 0.9));
  cap.rotation.x = Math.PI / 2;
  cap.position.z = 0.16;
  clock.add(cap);
  const capDot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd08a, toneMapped: false }));
  capDot.position.z = 0.27;
  clock.add(capDot);

  // gyro rings
  const gyro1 = new THREE.Mesh(new THREE.TorusGeometry(1.86, 0.035, 8, 96), new THREE.MeshBasicMaterial({ color: 0x5eefff, toneMapped: false }));
  gyro1.rotation.x = 1.15;
  clock.add(gyro1);
  const gyro2 = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.03, 8, 80), new THREE.MeshBasicMaterial({ color: 0xffb461, toneMapped: false }));
  gyro2.rotation.y = 0.9;
  gyro2.rotation.x = 0.4;
  clock.add(gyro2);
  const gyro3 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.018, 6, 88), std(0x4c6274, 0.9, 0.3));
  gyro3.rotation.x = 0.55;
  gyro3.rotation.y = 0.35;
  clock.add(gyro3);

  // core orb
  const coreMat = new THREE.MeshStandardMaterial({ color: 0x0a2a35, metalness: 0.35, roughness: 0.22, emissive: 0x35c9ee, emissiveIntensity: 1.75 });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 2), coreMat);
  clock.add(core);
  const coreInner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.25, 1), new THREE.MeshStandardMaterial({ color: 0xffd9a8, metalness: 0.2, roughness: 0.3, emissive: 0xffb15e, emissiveIntensity: 1.9 }));
  clock.add(coreInner);

  const glowBig = glowSprite(T, 0x38e4ff, 7.2, 0.34);
  glowBig.position.set(0, 0, 0.4);
  clock.add(glowBig);
  const glowSmall = glowSprite(T, 0xffd9a8, 2.1, 0.42);
  glowSmall.position.set(0, 0, 0.5);
  clock.add(glowSmall);

  const floorGlow = glowSprite(T, 0x2fd8ff, 9.5, 0.24);
  floorGlow.position.set(0, 0.62, 0.2);
  hero.add(floorGlow);

  // floating frozen shards
  const shardGroup = new THREE.Group();
  hero.add(shardGroup);
  const shardMats = [
    std(0x7fd8e8, 0.35, 0.25, 0x27c8e6, 1.25),
    std(0xbfe9f2, 0.3, 0.2, 0x3dd7f0, 1.0),
    std(0xffb46b, 0.35, 0.3, 0xff8a3a, 1.1),
  ];
  const shardGeos = [
    new THREE.IcosahedronGeometry(0.26, 0),
    new THREE.OctahedronGeometry(0.3, 0),
    new THREE.BoxGeometry(0.22, 0.36, 0.16),
    new THREE.TetrahedronGeometry(0.3, 0),
    new THREE.IcosahedronGeometry(0.17, 0),
  ];
  const shards = [];
  for (let i = 0; i < 14; i++) {
    const ang = (i / 14) * Math.PI * 2 + Math.random() * 0.5;
    const rad = 2.45 + Math.random() * 1.7;
    const g = new THREE.Group();
    const geo = shardGeos[i % shardGeos.length];
    const m = new THREE.Mesh(geo, shardMats[i % 3 === 0 ? 2 : i % 2]);
    m.castShadow = true;
    g.add(m);
    const aura = glowSprite(T, i % 4 === 0 ? 0xffb060 : 0x5eefff, 1.1 + Math.random() * 0.8, 0.38);
    g.add(aura);
    if (i % 2 === 0) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.017, 6, 36), new THREE.MeshBasicMaterial({ color: 0x8ff6ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      ring.rotation.set(Math.random() * 1.4, Math.random() * 1.4, 0);
      g.add(ring);
    }
    const base = new THREE.Vector3(Math.cos(ang) * rad * 0.86, 3.45 + Math.sin(ang * 1.7) * 1.9 + Math.random() * 0.5, 1.2 + Math.sin(ang) * 1.1);
    g.position.copy(base);
    g.userData = { base, phase: Math.random() * 6.28, speed: 0.35 + Math.random() * 0.35, spin: (Math.random() - 0.5) * 0.7 };
    shardGroup.add(g);
    shards.push(g);
  }

  // ---------- red laser accents (right back) ----------
  const pA = new THREE.Vector3(14.2, 2.55, -1.6);
  const pB = new THREE.Vector3(7.5, 2.55, -6.5);
  const pC = new THREE.Vector3(9.3, 2.55, -9.7);
  const pD = new THREE.Vector3(14.5, 2.55, -11.2);
  const beamCoreMat = new THREE.MeshBasicMaterial({ color: 0xffe2d4, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const beamGlowMat = new THREE.MeshBasicMaterial({ color: 0xff4a32, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const beams = [];
  for (const [a, b] of [[pA, pB], [pB, pC], [pC, pD]]) {
    const c = beamBetween(a, b, 0.022, beamCoreMat);
    const g = beamBetween(a, b, 0.085, beamGlowMat);
    scene.add(c, g);
    beams.push(c, g);
  }
  for (const p of [pB, pC]) {
    const mirror = new THREE.Group();
    mirror.position.set(p.x, p.y - 1.25, p.z);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 1.05, 16), pedestalMat);
    post.position.y = 0.52;
    post.castShadow = true;
    mirror.add(post);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05), std(0xa9d8e8, 1, 0.08, 0x1d6c84, 0.7));
    plate.position.y = 1.25;
    plate.rotation.y = p === pB ? -0.72 : 0.62;
    plate.rotation.x = 0.16;
    mirror.add(plate);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.14), std(0x40525f, 0.9, 0.3));
    frame.position.y = 1.25;
    frame.rotation.y = plate.rotation.y;
    mirror.add(frame);
    const halo = glowSprite(T, 0xff6a4a, 1.7, 0.5);
    halo.position.y = 1.25;
    mirror.add(halo);
    scene.add(mirror);
  }

  // ---------- atmosphere ----------
  scene.add(lightShaft(new THREE.Vector3(2.4, 9.6, -3.2), new THREE.Vector3(2.6, 0.6, -3.8), 0.3, 3.2, 0x7fe6ff, 0.055));
  scene.add(lightShaft(new THREE.Vector3(-6.5, 9.4, 1.5), new THREE.Vector3(-5.5, 0.4, -1.5), 0.25, 2.8, 0xffb46b, 0.034));
  scene.add(lightShaft(new THREE.Vector3(9.5, 9.4, 0.5), new THREE.Vector3(8.5, 0.4, -2.5), 0.25, 2.6, 0x7fe6ff, 0.03));

  const hazeMat = new THREE.SpriteMaterial({ map: T.glow, color: 0x1f7ea3, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const hazes = [];
  for (let i = 0; i < 5; i++) {
    const s = new THREE.Sprite(hazeMat.clone());
    s.material.opacity = 0.028 + i * 0.007;
    s.position.set(-10 + i * 5.5, 2.2 + Math.random() * 1.4, -9.5 + i * 0.4);
    s.scale.set(21, 9.5, 1);
    scene.add(s);
    hazes.push(s);
  }

  const bokehs = [];
  for (let i = 0; i < 10; i++) {
    const col = i % 3 === 0 ? 0xffbe78 : 0x7feaff;
    const b = glowSprite(T, col, 0.35 + Math.random() * 0.9, 0.045 + Math.random() * 0.04);
    b.position.set(-4 + Math.random() * 10, 1 + Math.random() * 5.5, 3.5 + Math.random() * 7.5);
    b.userData = { baseX: b.position.x, baseY: b.position.y, ph: Math.random() * 6.28, sp: 0.2 + Math.random() * 0.3 };
    scene.add(b);
    bokehs.push(b);
  }

  const dust = makeDustPoints(T, 560, { minX: -15, maxX: 15, minY: 0.3, maxY: 9.6, minZ: -11.5, maxZ: 9.5 }, { size: 0.065, opacity: 0.5, color: 0xa8ecff });
  scene.add(dust);
  const dustAttr = dust.geometry.attributes.position;
  const dustPhase = new Float32Array(dustAttr.count);
  for (let i = 0; i < dustAttr.count; i++) dustPhase[i] = Math.random() * 6.28;

  let t = 0;
  function update(dt) {
    t += dt;
    // camera drift
    camera.position.set(0.85 + Math.sin(t * 0.17) * 0.55, 2.55 + Math.sin(t * 0.23) * 0.1, 12.9 + Math.sin(t * 0.11) * 0.25);
    camera.lookAt(0.95 + Math.sin(t * 0.13) * 0.14, 2.72 + Math.sin(t * 0.19) * 0.07, -3.6);

    // stopped clock wobbles slightly, gyros keep leaking time
    clock.rotation.z = Math.sin(t * 0.3) * 0.012;
    clock.position.y = 3.45 + Math.sin(t * 0.8) * 0.06;
    gyro1.rotation.z = t * 0.32;
    gyro1.rotation.y = Math.sin(t * 0.4) * 0.25;
    gyro2.rotation.z = -t * 0.42;
    gyro2.rotation.x = 0.4 + Math.sin(t * 0.55) * 0.3;
    gyro3.rotation.z = t * 0.18;
    const pulse = 1 + Math.sin(t * 2.1) * 0.035;
    core.scale.setScalar(pulse);
    coreInner.scale.setScalar(1 + Math.sin(t * 3.3) * 0.1);
    coreLight.intensity = 195 + Math.sin(t * 2.1) * 45;
    glowBig.material.opacity = 0.3 + Math.sin(t * 2.1) * 0.055;
    glowSmall.material.opacity = 0.36 + Math.sin(t * 3.0) * 0.1;
    floorGlow.material.opacity = 0.21 + Math.sin(t * 1.4) * 0.04;
    outerGlow.material.color.setHSL(0.52, 1, 0.66 + Math.sin(t * 1.8) * 0.07);
    heroSpot.intensity = 860 + Math.sin(t * 1.3) * 100;
    warmLight.intensity = 112 + Math.sin(t * 1.7 + 1) * 20;

    for (const g of shards) {
      const u = g.userData;
      g.position.y = u.base.y + Math.sin(t * u.speed + u.phase) * 0.16;
      g.position.x = u.base.x + Math.sin(t * u.speed * 0.6 + u.phase) * 0.06;
      g.rotation.y += dt * u.spin * 0.35;
      g.rotation.x += dt * u.spin * 0.2;
    }
    for (const b of bokehs) {
      const u = b.userData;
      b.position.x = u.baseX + Math.sin(t * u.sp + u.ph) * 0.6;
      b.position.y = u.baseY + Math.sin(t * u.sp * 1.3 + u.ph) * 0.35;
      b.material.opacity = 0.05 + 0.035 * (0.5 + 0.5 * Math.sin(t * u.sp * 2 + u.ph));
    }
    for (let i = 0; i < hazes.length; i++) {
      hazes[i].position.x += Math.sin(t * 0.08 + i) * dt * 0.05;
    }
    beamGlowMat.opacity = 0.26 + Math.sin(t * 5.2) * 0.035 + Math.sin(t * 13.1) * 0.015;

    // drifting dust
    for (let i = 0; i < dustAttr.count; i++) {
      let y = dustAttr.getY(i) + dt * (0.05 + 0.035 * Math.sin(dustPhase[i]));
      if (y > 9.7) y = 0.3;
      dustAttr.setY(i, y);
      dustAttr.setX(i, dustAttr.getX(i) + Math.sin(t * 0.3 + dustPhase[i]) * dt * 0.035);
    }
    dustAttr.needsUpdate = true;

    camera.updateMatrixWorld();
  }

  function resize(w, h) {
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }

  return { scene, camera, update, resize, duration: t };
}
