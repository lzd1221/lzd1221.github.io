// TIMELOCK · cinematic title diorama — a deep industrial containment hall rendered live behind the menu.
import * as THREE from './three.module.js';
import {
  createSharedTextures, makeFloorMaterial, makeWallMaterial, makeHazardMaterial,
  makeSignPlane, glowSprite, makeDustPoints,
} from './gfx.js?v=02';
import {
  getArtPalette, DecorBatch, addArmorPlate, addLinearFixture, addVent, addStencilPlane,
  addFloorDecal, addContactShadow, pipeRun,
} from './art.js';

const TAU = Math.PI * 2;

function localStd(color, metalness = 0.8, roughness = 0.36, emissive = 0x000000, ei = 0, envI = 0.85) {
  const m = new THREE.MeshStandardMaterial({ color, metalness, roughness, emissive, emissiveIntensity: ei });
  m.envMapIntensity = envI;
  if (metalness >= 0.35 && ei < 1.2) m.userData.surface = 'metal';
  return m;
}

function beamBetween(p1, p2, radius, mat) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 8, 1, true), mat);
  mesh.position.copy(p1).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

function lightShaft(top, bottom, rTop, rBottom, color, opacity) {
  const dir = new THREE.Vector3().subVectors(bottom, top);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(rTop, rBottom, len, 28, 1, true);
  const mat = new THREE.MeshBasicMaterial({
    color, transparent: true, opacity, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: true,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(top).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

export function createTitleScene() {
  const T = createSharedTextures();
  const P = getArtPalette(T);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x03070c);
  scene.fog = new THREE.FogExp2(0x040b13, 0.0155);

  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / Math.max(1, window.innerHeight), 0.08, 150);
  camera.position.set(0.85, 2.55, 12.8);
  camera.lookAt(1.25, 2.72, -3.2);

  const batch = new DecorBatch();

  // ---------------------------------------------------------------- lights
  scene.add(new THREE.HemisphereLight(0x7b9ec4, 0x06090e, 0.52));

  const key = new THREE.DirectionalLight(0xa9c9e8, 1.6);
  key.position.set(-5, 15, 7);
  key.target.position.set(1.4, 1.2, -3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -19;
  key.shadow.camera.right = 19;
  key.shadow.camera.top = 17;
  key.shadow.camera.bottom = -11;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 48;
  key.shadow.bias = -0.00045;
  key.shadow.normalBias = 0.03;
  scene.add(key, key.target);

  const rim = new THREE.DirectionalLight(0xff9d5a, 0.6);
  rim.position.set(11, 6, -10);
  rim.target.position.set(1.5, 1.6, -3.5);
  scene.add(rim, rim.target);

  const heroSpot = new THREE.SpotLight(0xbfe4ff, 1050, 46, 0.44, 0.85, 1.6);
  heroSpot.position.set(2.8, 10.4, 2.0);
  heroSpot.target.position.set(2.65, 2.9, -3.8);
  scene.add(heroSpot, heroSpot.target);

  const coreLight = new THREE.PointLight(0x6fe0ff, 170, 28, 2);
  coreLight.position.set(2.65, 3.6, -2.2);
  scene.add(coreLight);
  const warmLight = new THREE.PointLight(0xffa050, 88, 26, 2);
  warmLight.position.set(-7.4, 3.6, -4.2);
  scene.add(warmLight);
  const rimCyan = new THREE.PointLight(0x3d9dff, 55, 26, 2);
  rimCyan.position.set(10.5, 5.4, -9.2);
  scene.add(rimCyan);

  // ---------------------------------------------------------------- hall shell
  const floorMat = makeFloorMaterial(T, 46, 34, { color: 0xdbe6f0, metalness: 0.7, roughness: 0.4, emissive: 0x050d15, emissiveIntensity: 0.35, envMapIntensity: 0.62 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(46, 34), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -1.5);
  floor.receiveShadow = true;
  scene.add(floor);

  const backMat = makeWallMaterial(T, 46, 14, { color: 0xa9bccf, metalness: 0.52, roughness: 0.54, emissive: 0x040c14, emissiveIntensity: 0.4, envMapIntensity: 0.42 });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(46, 14), backMat);
  backWall.position.set(0, 7, -14);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const sideMat = makeWallMaterial(T, 32, 14, { color: 0x93a9bd, metalness: 0.52, roughness: 0.56, emissive: 0x040c13, emissiveIntensity: 0.4, envMapIntensity: 0.4 });
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(32, 14), sideMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-18, 7, -2.5);
  scene.add(leftWall);
  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(32, 14), sideMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(18, 7, -2.5);
  scene.add(rightWall);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(46, 34), localStd(0x0b1016, 0.45, 0.7, 0x02050a, 0.2, 0.3));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, 11.2, -1.5);
  scene.add(ceiling);

  // ---------------------------------------------------------------- back wall architecture
  for (const x of [-16.2, -11.8, -7.6, -3.8, 0.2, 4.45, 14.5, 16.8]) {
    batch.box(P.dark, x, 5.9, -13.82, 0.68, 11.8, 0.42);
    batch.box(P.armor, x, 5.9, -13.64, 0.5, 11.5, 0.22);
    batch.box(P.gunmetal, x, 1.5, -13.55, 0.62, 3.0, 0.12);
    batch.box(P.steel, x, 1.5, -13.48, 0.08, 2.8, 0.04);
  }
  // back wall dado + cornice + service tray + pipes
  batch.box(P.gunmetal, 0, 0.36, -13.88, 35.6, 0.72, 0.24);
  batch.box(P.armor, 0, 0.74, -13.8, 35.4, 0.1, 0.08);
  batch.box(P.dark, 0, 11.45, -13.84, 35.8, 0.5, 0.32);
  batch.box(P.gunmetal, 0, 11.18, -13.72, 35.8, 0.08, 0.12);
  batch.box(P.gunmetal, 0, 5.82, -13.62, 35.4, 0.08, 0.34);
  for (const [yy, zz, rr, mm] of [[5.9, -13.54, 0.03, P.copper], [5.92, -13.62, 0.025, P.steel], [5.88, -13.7, 0.02, P.steel]]) {
    batch.cyl(mm, -17.4, yy, zz, 17.4, yy, zz, rr);
  }
  for (const x of [-13.4, -4.9, 4.0, 12.8]) batch.box(P.gunmetal, x, 5.95, -13.58, 0.14, 0.42, 0.42);
  pipeRun(batch, P, [[-17.2, 10.15, -13.52], [17.2, 10.15, -13.52]], 0.095, P.steel);
  pipeRun(batch, P, [[-17.2, 10.48, -13.6], [17.2, 10.48, -13.6]], 0.055, P.copper);
  pipeRun(batch, P, [[-17.0, 10.76, -13.68], [17.0, 10.76, -13.68]], 0.035, P.steel);
  pipeRun(batch, P, [[-12.9, 0.6, -13.5], [-12.9, 10.1, -13.5]], 0.06, P.copper);
  pipeRun(batch, P, [[15.1, 0.6, -13.5], [15.1, 10.1, -13.5]], 0.06, P.copper);
  pipeRun(batch, P, [[-12.65, 0.6, -13.58], [-12.65, 9.8, -13.58]], 0.036, P.steel);
  pipeRun(batch, P, [[15.34, 0.6, -13.58], [15.34, 9.8, -13.58]], 0.036, P.steel);
  for (const x of [-12.9, 15.1]) for (let y = 2.2; y < 10; y += 2.6) batch.box(P.gunmetal, x, y, -13.66, 0.3, 0.12, 0.22);

  // signage & giant hall number
  const sign = makeSignPlane({ title: '零号实验室', sub: 'LAB ZERO · TIMELOCK PROTOCOL', accent: '#76e6ff' }, 5.4, 1.35);
  sign.position.set(11.35, 7.75, -13.86);
  scene.add(sign);
  addStencilPlane(scene, '00', { x: 6.85, y: 9.62, z: -13.84, w: 3.2, h: 1.95, opacity: 0.24, color: '196,214,224', worn: 0.55, spacing: 0.03 });
  addStencilPlane(scene, 'T-0', { x: 11.3, y: 4.42, z: -13.86, w: 2.4, h: 0.66, opacity: 0.3, color: '196,214,224', worn: 0.55, spacing: 0.12 });
  addVent(batch, scene, P, { x: -10.2, y: 4.55, z: -14.0, w: 1.7, h: 0.72, facing: 'z+' });
  addVent(batch, scene, P, { x: 13.4, y: 4.1, z: -14.0, w: 1.5, h: 0.62, facing: 'z+' });

  // side walls: pilasters & pipes for parallax
  for (const s of [-1, 1]) {
    for (const z of [-11.5, -6.5, -1.2, 4.2, 8.6]) {
      batch.box(P.dark, s * 17.82, 5.6, z, 0.44, 11.2, 0.72);
      batch.box(P.armor, s * 17.6, 5.6, z, 0.24, 10.9, 0.52);
      batch.box(P.gunmetal, s * 17.86, 0.42, z, 0.3, 0.84, 1.0);
    }
    batch.box(P.gunmetal, s * 17.9, 0.34, -2.5, 0.22, 0.68, 31.4);
    batch.box(P.dark, s * 17.88, 11.3, -2.5, 0.3, 0.46, 31.6);
    pipeRun(batch, P, [[s * 17.55, 10.55, -17], [s * 17.55, 10.55, 12]], 0.085, P.steel);
    pipeRun(batch, P, [[s * 17.38, 10.25, -17], [s * 17.38, 10.25, 12]], 0.045, P.copper);
  }

  // ---------------------------------------------------------------- ceiling structure
  for (const z of [-11.6, -7.6, -3.6, 0.6, 4.8, 9.0]) {
    batch.box(P.dark, 0, 10.74, z, 36.2, 0.44, 0.46);
    batch.box(P.gunmetal, 0, 10.46, z, 36.2, 0.06, 0.62);
    batch.box(P.steel, 0, 10.4, z, 36.2, 0.02, 0.08);
  }
  for (const x of [-13.2, -6.4, 0.6, 7.6, 14.2]) {
    batch.box(P.gunmetal, x, 10.95, -1.2, 0.28, 0.3, 26.0);
    batch.box(P.steel, x, 10.8, -1.2, 0.06, 0.03, 26.0);
  }
  pipeRun(batch, P, [[-16.4, 10.5, 12.5], [-16.4, 10.5, -13]], 0.09, P.steel);
  pipeRun(batch, P, [[16.4, 10.5, 12.5], [16.4, 10.5, -13]], 0.09, P.steel);
  pipeRun(batch, P, [[-16.1, 10.68, 12.5], [-16.1, 10.68, -13]], 0.04, P.copper);
  for (const z of [-10, -3, 4, 10]) {
    batch.box(P.gunmetal, -16.4, 10.36, z, 0.64, 0.08, 0.14);
    batch.box(P.gunmetal, 16.4, 10.36, z, 0.64, 0.08, 0.14);
  }
  addLinearFixture(scene, batch, P, { x: 2.65, y: 9.48, z: -1.4, len: 4.8, along: 'z', ceilingY: 11.15, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.085 });
  addLinearFixture(scene, batch, P, { x: -7.6, y: 9.95, z: 2.6, len: 4.2, along: 'x', ceilingY: 11.15, colorMat: P.glowWarm, glowColor: 0xffd6a0, glow: 0.05 });
  addLinearFixture(scene, batch, P, { x: 9.4, y: 9.95, z: 4.2, len: 3.8, along: 'x', ceilingY: 11.15, colorMat: P.glowCool, glowColor: 0xbfe4ff, glow: 0.07 });
  addLinearFixture(scene, batch, P, { x: -10.6, y: 9.95, z: -6.6, len: 4.0, along: 'x', ceilingY: 11.15, colorMat: P.glowWarm, glowColor: 0xffcf9a, glow: 0.045 });

  // ---------------------------------------------------------------- containment rig (hero)
  const hero = new THREE.Group();
  hero.position.set(2.65, 0, -3.8);
  scene.add(hero);

  // pedestal: stepped octagonal base
  const plinth1 = new THREE.Mesh(new THREE.CylinderGeometry(2.42, 2.58, 0.24, 8), P.dark);
  plinth1.position.y = 0.12; plinth1.rotation.y = Math.PI / 8; plinth1.castShadow = true; plinth1.receiveShadow = true; hero.add(plinth1);
  const plinth2 = new THREE.Mesh(new THREE.CylinderGeometry(2.02, 2.22, 0.5, 8), P.armor);
  plinth2.position.y = 0.48; plinth2.rotation.y = Math.PI / 8; plinth2.castShadow = true; plinth2.receiveShadow = true; hero.add(plinth2);
  const hazardBand = new THREE.Mesh(new THREE.CylinderGeometry(2.06, 2.12, 0.2, 8), makeHazardMaterial(T, 18, 1, { emissiveIntensity: 0.1 }));
  hazardBand.position.y = 0.38; hazardBand.rotation.y = Math.PI / 8; hero.add(hazardBand);
  const plinthTop = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.86, 0.16, 8), P.gunmetal);
  plinthTop.position.y = 0.8; plinthTop.rotation.y = Math.PI / 8; plinthTop.castShadow = true; hero.add(plinthTop);
  const pedestalGlow = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.035, 8, 64), P.glowCyanDim);
  pedestalGlow.rotation.x = Math.PI / 2; pedestalGlow.position.y = 0.89; hero.add(pedestalGlow);
  // pedestal tie-down bolts
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + Math.PI / 8;
    batch.cyl(P.steel, 2.65 + Math.cos(a) * 2.22, 0.255, -3.8 + Math.sin(a) * 2.22, 2.65 + Math.cos(a) * 2.22, 0.32, -3.8 + Math.sin(a) * 2.22, 0.07);
  }
  addContactShadow(scene, 2.65, -3.8, 8.6, 7.8, { level: 'deep', y: 0.014 });
  addFloorDecal(scene, 'ring', { x: 2.65, z: -3.8, w: 7.2, h: 7.2, y: 0.024, opacity: 0.3 });

  // heavy gantry cradle framing the clock core
  for (const sx of [-1, 1]) {
    const cx = 2.65 + sx * 3.05;
    batch.box(P.dark, cx, 3.4, -4.95, 1.05, 6.8, 1.15);
    batch.box(P.armor, cx, 3.4, -4.36, 0.85, 6.4, 0.22);
    addArmorPlate(scene, P.armorLight, { w: 0.7, h: 5.9, d: 0.09, bevel: 0.035, cut: 0.06, x: cx, y: 3.45, z: -4.2 });
    batch.box(P.hazard, cx, 0.48, -4.22, 0.9, 0.24, 0.14);
    for (const y of [1.0, 2.0, 4.9, 5.9]) batch.box(P.gunmetal, cx, y, -4.24, 0.95, 0.12, 0.14);
    batch.cyl(P.chrome, 2.65 + sx * 2.3, 0.95, -4.5, 2.65 + sx * 2.3, 6.1, -4.5, 0.08);
    batch.cyl(P.gunmetal, 2.65 + sx * 2.3, 3.2, -4.5, 2.65 + sx * 2.3, 3.65, -4.5, 0.13);
    for (let i = 0; i < 3; i++) batch.box(P.glowCyanDim, cx - sx * 0.44, 2.0 + i * 0.22, -4.24, 0.035, 0.1, 0.04);
  }
  batch.box(P.dark, 2.65, 6.95, -4.88, 7.2, 0.72, 1.2);
  batch.box(P.gunmetal, 2.65, 6.56, -4.8, 7.0, 0.08, 1.34);
  batch.box(P.hazard, 2.65, 6.6, -4.16, 5.4, 0.2, 0.05);
  addArmorPlate(scene, P.armorLight, { w: 6.5, h: 0.52, d: 0.1, bevel: 0.035, cut: 0.06, x: 2.65, y: 7.3, z: -4.25 });
  for (let i = 0; i < 7; i++) batch.cyl(P.steel, 0.4 + i * 0.75, 7.3, -4.17, 0.4 + i * 0.75, 7.3, -4.08, 0.045);
  // feed cables from cradle to ceiling
  for (const sx of [-1, 1]) {
    pipeRun(batch, P, [[2.65 + sx * 2.7, 7.05, -4.8], [2.65 + sx * 3.2, 8.6, -5.2], [2.65 + sx * 3.2, 10.5, -5.2]], 0.06, P.copper);
    pipeRun(batch, P, [[2.65 + sx * 3.35, 7.0, -4.75], [2.65 + sx * 3.8, 8.4, -5.1], [2.65 + sx * 3.8, 10.5, -5.1]], 0.035, P.steel);
  }

  const clock = new THREE.Group();
  clock.position.set(0, 3.45, 0.15);
  hero.add(clock);

  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.12, 18, 120), P.armorLight);
  outerRing.castShadow = true;
  clock.add(outerRing);
  const outerGroove = new THREE.Mesh(new THREE.TorusGeometry(2.82, 0.035, 8, 120), P.gunmetal);
  clock.add(outerGroove);
  const innerGlowRing = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.022, 8, 120), P.glowCyanDim);
  clock.add(innerGlowRing);
  // brushed secondary ring with bolts
  const hb = new DecorBatch();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
    hb.box(P.gunmetal, Math.sin(a) * 2.63, Math.cos(a) * 2.63, 0.12, 0.36, 0.26, 0.34, 0, 0, -a);
    hb.cyl(P.chrome, Math.sin(a) * 2.63, Math.cos(a) * 2.63, 0.2, Math.sin(a) * 2.63, Math.cos(a) * 2.63, 0.31, 0.048);
  }
  // clock ticks (major chrome / minor brass)
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const major = i % 2 === 0;
    hb.box(major ? P.chrome : P.brass, Math.sin(a) * 2.6, Math.cos(a) * 2.6, 0.18, major ? 0.07 : 0.04, major ? 0.34 : 0.18, 0.055, 0, 0, -a);
  }
  hb.build(clock, { name: 'title-clock-detail', castShadow: false, receiveShadow: true });

  const gyro1 = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.042, 12, 100), P.chrome);
  gyro1.rotation.x = 0.95;
  gyro1.castShadow = true;
  clock.add(gyro1);
  const gyro2 = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.032, 10, 88), P.brass);
  gyro2.rotation.set(0.45, 0.65, 0.2);
  clock.add(gyro2);
  const gyro3 = new THREE.Mesh(new THREE.TorusGeometry(2.06, 0.022, 8, 100), P.steel);
  gyro3.rotation.x = 0.55; gyro3.rotation.y = 0.35;
  clock.add(gyro3);

  // stopped clock hands (10:10) with luminous inlay
  function addHand(len, w, angle, z) {
    const g = new THREE.Group();
    g.position.z = z;
    g.rotation.z = angle;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.06), P.steel);
    m.position.y = len / 2 - 0.14;
    m.castShadow = true;
    g.add(m);
    const inlay = new THREE.Mesh(new THREE.BoxGeometry(w * 0.3, len * 0.7, 0.022), P.glowCyanDim);
    inlay.position.set(0, len * 0.4, 0.045);
    g.add(inlay);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 0.18, 0.07), P.chrome);
    tip.position.y = len - 0.14;
    g.add(tip);
    clock.add(g);
    return g;
  }
  addHand(1.55, 0.12, 0.86, 0.23);
  addHand(2.12, 0.09, -0.9, 0.2);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.22, 28), P.chrome);
  hub.rotation.x = Math.PI / 2;
  hub.position.z = 0.24;
  clock.add(hub);
  const hubDot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffc27a }));
  hubDot.position.z = 0.36;
  clock.add(hubDot);

  // core orb + containment clamps
  const coreMat = localStd(0x0c222c, 0.45, 0.2, 0x54d6f0, 1.55, 1.0);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 4), coreMat);
  core.castShadow = true;
  clock.add(core);
  const coreInnerMat = localStd(0x2a1508, 0.3, 0.3, 0xffb460, 1.7, 0.8);
  const coreInner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.25, 2), coreInnerMat);
  clock.add(coreInner);
  const clampRing = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.05, 10, 48), P.gunmetal);
  clampRing.position.z = 0.32;
  clock.add(clampRing);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const bx = Math.cos(a) * 0.66, by = Math.sin(a) * 0.66;
    const clamp = new THREE.Group();
    clamp.position.set(bx, by, 0.32);
    clamp.rotation.z = a;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.2), P.steel);
    arm.position.x = 0.16;
    arm.castShadow = true;
    clamp.add(arm);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.25), P.gunmetal);
    clamp.add(grip);
    clock.add(clamp);
  }
  const glowBig = glowSprite(T, 0x4de0ff, 5.6, 0.23);
  glowBig.position.z = 0.35;
  clock.add(glowBig);
  const glowWarm = glowSprite(T, 0xffceae, 1.9, 0.3);
  glowWarm.position.z = 0.5;
  clock.add(glowWarm);

  // frozen seconds drifting around the rig
  const shardGroup = new THREE.Group();
  hero.add(shardGroup);
  const crystalMat = localStd(0x89c9d8, 0.25, 0.18, 0x2b97b2, 0.65, 0.9);
  const crystalMat2 = localStd(0xa8d8e2, 0.3, 0.16, 0x3aaac4, 0.55, 1.0);
  const crystalWarm = localStd(0xc9a57d, 0.3, 0.22, 0xd28644, 0.6, 0.8);
  const shardGeos = [
    new THREE.IcosahedronGeometry(0.26, 0),
    new THREE.OctahedronGeometry(0.3, 0),
    new THREE.BoxGeometry(0.22, 0.38, 0.16),
    new THREE.TetrahedronGeometry(0.3, 0),
    new THREE.IcosahedronGeometry(0.17, 0),
  ];
  const shards = [];
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * TAU + Math.random() * 0.5;
    const rad = 2.55 + Math.random() * 1.75;
    const g = new THREE.Group();
    const m = new THREE.Mesh(shardGeos[i % shardGeos.length], i % 4 === 0 ? crystalWarm : (i % 2 ? crystalMat : crystalMat2));
    m.castShadow = true;
    g.add(m);
    const halo = glowSprite(T, i % 4 === 0 ? 0xffb060 : 0x5fdcf4, 0.85 + Math.random() * 0.5, 0.17);
    g.add(halo);
    if (i % 2 === 0) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.016, 6, 36), new THREE.MeshBasicMaterial({ color: 0x7fe2f4, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
      ring.rotation.set(Math.random() * 1.4, Math.random() * 1.4, 0);
      g.add(ring);
    }
    const base = new THREE.Vector3(Math.cos(ang) * rad * 0.86, 3.45 + Math.sin(ang * 1.7) * 1.9 + Math.random() * 0.45, 0.7 + Math.sin(ang) * 1.25);
    g.position.copy(base);
    g.userData = { base, phase: Math.random() * TAU, speed: 0.3 + Math.random() * 0.3, spin: (Math.random() - 0.5) * 0.6 };
    shardGroup.add(g);
    shards.push(g);
  }

  // ---------------------------------------------------------------- red laser gantries (right background)
  const pA = new THREE.Vector3(14.3, 2.45, -3.0);
  const pB = new THREE.Vector3(8.15, 2.45, -6.7);
  const pC = new THREE.Vector3(9.85, 2.45, -9.5);
  const pD = new THREE.Vector3(14.5, 2.4, -10.9);
  const beamCoreMat = new THREE.MeshBasicMaterial({ color: 0xffd8c8, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: true });
  const beamGlowMat = new THREE.MeshBasicMaterial({ color: 0xff4a2e, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: true });
  for (const [a, b] of [[pA, pB], [pB, pC], [pC, pD]]) {
    scene.add(beamBetween(a, b, 0.02, beamCoreMat));
    scene.add(beamBetween(a, b, 0.075, beamGlowMat));
  }
  for (const p of [pB, pC]) {
    const mirror = new THREE.Group();
    mirror.position.set(p.x, 0, p.z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.18, 20), P.dark);
    base.position.y = 0.09; base.castShadow = true; base.receiveShadow = true; mirror.add(base);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 1.35, 16), P.armor);
    post.position.y = 0.78; post.castShadow = true; mirror.add(post);
    const plate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 0.07), P.chrome);
    plate.position.y = 1.95; plate.rotation.y = p === pB ? -0.7 : 0.6; plate.rotation.x = 0.14; plate.castShadow = true; mirror.add(plate);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.1, 0.16), P.gunmetal);
    frame.position.y = 1.95; frame.rotation.y = plate.rotation.y; mirror.add(frame);
    const halo = glowSprite(T, 0xff6a4a, 1.15, 0.22);
    halo.position.y = 1.95; mirror.add(halo);
    scene.add(mirror);
    addContactShadow(scene, p.x, p.z, 1.9, 1.9, { level: 'md', y: 0.016 });
  }
  // emitter conduit tower (off-frame right)
  batch.box(P.dark, 15.4, 2.2, -5.4, 1.5, 4.4, 1.9);
  batch.box(P.armor, 14.62, 2.3, -5.4, 0.2, 3.8, 1.6);
  batch.box(P.hazard, 15.4, 0.55, -4.44, 1.4, 0.24, 0.08);
  for (let i = 0; i < 3; i++) batch.box(P.glowRedDim, 14.5, 2.0 + i * 0.2, -5.9 + i * 0.4, 0.03, 0.08, 0.16);
  addContactShadow(scene, 15.2, -5.4, 3.0, 3.2, { level: 'md', y: 0.016 });

  // ---------------------------------------------------------------- left machinery silhouettes (depth behind overlay)
  for (const [x, z, r, h, m] of [[-13.4, -8.6, 0.95, 6.6, P.armorWarm], [-15.2, -10.2, 0.75, 7.6, P.armor], [-10.9, -10.8, 0.6, 5.2, P.gunmetal]]) {
    batch.cyl(m, x, 0, z, x, h, z, r);
    batch.cyl(P.dark, x, h + 0.25, z, x, h + 0.7, z, r * 0.72);
    batch.cyl(P.gunmetal, x, h * 0.42, z, x, h * 0.42 + 0.36, z, r * 1.08);
    batch.cyl(P.gunmetal, x, h * 0.78, z, x, h * 0.78 + 0.28, z, r * 1.06);
  }
  pipeRun(batch, P, [[-13.4, 5.2, -8.6], [-13.4, 1.1, -8.6], [-10.9, 1.1, -8.6]], 0.11, P.steel);
  pipeRun(batch, P, [[-10.9, 4.1, -10.8], [-10.9, 1.5, -10.8], [-8.4, 1.5, -10.8]], 0.07, P.copper);
  batch.box(P.dark, -9.6, 1.1, -9.6, 2.4, 2.2, 1.9);
  batch.box(P.hazard, -9.6, 1.35, -8.64, 2.4, 0.22, 0.06);
  batch.box(P.armor, -9.6, 2.25, -9.6, 2.1, 0.2, 1.6);
  for (let i = 0; i < 3; i++) batch.box(P.glowAmberDim, -10.3 + i * 0.7, 1.78, -8.62, 0.22, 0.06, 0.03);
  addContactShadow(scene, -9.6, -9.6, 3.6, 3.2, { level: 'deep', y: 0.016 });

  // ---------------------------------------------------------------- cargo & maintenance clutter
  function cargo(x, z, w, h, d, ry, mat) {
    batch.box(mat, x, h / 2, z, w, h, d, ry);
    batch.box(P.gunmetal, x, h * 0.2, z, w * 1.03, h * 0.12, d * 1.03, ry);
    batch.box(P.dark, x, h * 0.84, z, w * 1.02, h * 0.08, d * 1.02, ry);
    batch.box(P.hazard, x, h * 0.6, z, w * 1.01, 0.16, d * 1.01, ry);
    batch.box(P.steel, x - Math.cos(ry) * w * 0.3, h + 0.05, z + Math.sin(ry) * w * 0.3, 0.1, 0.08, d * 0.8, ry);
    batch.box(P.steel, x + Math.cos(ry) * w * 0.3, h + 0.05, z - Math.sin(ry) * w * 0.3, 0.1, 0.08, d * 0.8, ry);
    addContactShadow(scene, x, z, w * 1.9, d * 1.9, { level: 'deep', y: 0.016, rot: ry });
  }
  cargo(8.2, 5.9, 2.3, 1.55, 1.8, 0.12, P.armorWarm);
  cargo(10.75, 7.1, 1.7, 1.05, 1.6, -0.2, P.armor);
  cargo(-8.9, 4.9, 2.0, 1.15, 1.7, 0.18, P.gunmetal);
  cargo(-11.6, 2.2, 1.5, 0.9, 1.4, -0.12, P.armorWarm);
  // low rail near foreground right
  for (let i = 0; i < 5; i++) batch.cyl(P.gunmetal, 6.9 + i * 1.1, 0.02, 9.4, 6.9 + i * 1.1, 0.95, 9.4, 0.035);
  batch.cyl(P.steel, 6.8, 0.95, 9.4, 11.4, 0.95, 9.4, 0.035);
  batch.cyl(P.steel, 6.8, 0.55, 9.4, 11.4, 0.55, 9.4, 0.025);

  // ---------------------------------------------------------------- floor markings
  addFloorDecal(scene, 'line', { x: 0.05, z: 5.2, w: 0.16, h: 11.6, y: 0.022, opacity: 0.5 });
  addFloorDecal(scene, 'line', { x: 5.25, z: 5.2, w: 0.16, h: 11.6, y: 0.022, opacity: 0.5 });
  addFloorDecal(scene, 'hazardBand', { x: 2.65, z: 0.35, w: 7.4, h: 0.36, y: 0.023, opacity: 0.66 });
  addFloorDecal(scene, 'chevron', { x: 2.65, z: 3.3, w: 1.25, h: 2.7, y: 0.023, opacity: 0.27 });
  addFloorDecal(scene, 'chevron', { x: 2.65, z: 7.2, w: 1.25, h: 2.7, y: 0.023, opacity: 0.22 });
  addFloorDecal(scene, 'hatch', { x: -5.6, z: 7.9, w: 2.8, h: 2.8, y: 0.022, opacity: 0.13 });
  addFloorDecal(scene, 'line', { x: -16.9, z: 5.4, w: 0.09, h: 13.2, y: 0.022, opacity: 0.26 });
  addFloorDecal(scene, 'line', { x: 16.9, z: 5.4, w: 0.09, h: 13.2, y: 0.022, opacity: 0.26 });
  addFloorDecal(scene, 'grid', { x: 9.6, z: 0.6, w: 4.2, h: 4.2, y: 0.022, opacity: 0.07 });

  // build all batched architecture in one go
  batch.build(scene, { name: 'title-architecture', castShadow: true, receiveShadow: true });

  // ---------------------------------------------------------------- atmosphere (subtle, no screen-filling glare)
  scene.add(lightShaft(new THREE.Vector3(2.65, 10.9, -1.4), new THREE.Vector3(2.65, 0.45, -3.7), 0.32, 3.5, 0x8fe0ff, 0.026));
  scene.add(lightShaft(new THREE.Vector3(-7.6, 10.9, 2.6), new THREE.Vector3(-6.8, 0.4, 0.4), 0.28, 2.8, 0xffb060, 0.015));
  scene.add(lightShaft(new THREE.Vector3(9.4, 10.9, 4.2), new THREE.Vector3(9.2, 0.4, 2.6), 0.24, 2.4, 0x9fe4ff, 0.018));

  const hazeMat = new THREE.SpriteMaterial({ map: T.glow, color: 0x1a6382, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: true });
  const hazes = [];
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Sprite(hazeMat.clone());
    s.material.opacity = 0.024 + i * 0.005;
    s.position.set(-10 + i * 6.6, 2.3 + Math.random() * 0.9, -10.2 + i * 0.3);
    s.scale.set(22, 9.5, 1);
    scene.add(s);
    hazes.push(s);
  }

  const dust = makeDustPoints(T, 520, { minX: -17, maxX: 17, minY: 0.25, maxY: 10.3, minZ: -12.8, maxZ: 11.2 }, { size: 0.055, opacity: 0.36, color: 0xabdcff });
  scene.add(dust);
  const dustAttr = dust.geometry.attributes.position;
  const dustPhase = new Float32Array(dustAttr.count);
  for (let i = 0; i < dustAttr.count; i++) dustPhase[i] = Math.random() * TAU;

  let t = 0;
  function update(dt) {
    t += dt;
    camera.position.set(0.85 + Math.sin(t * 0.16) * 0.5, 2.55 + Math.sin(t * 0.21) * 0.075, 12.8 + Math.sin(t * 0.1) * 0.2);
    camera.lookAt(1.25 + Math.sin(t * 0.12) * 0.12, 2.72 + Math.sin(t * 0.18) * 0.055, -3.2);

    // time is stopped inside the clock, leaking around it
    clock.rotation.z = Math.sin(t * 0.26) * 0.01;
    clock.position.y = 3.45 + Math.sin(t * 0.72) * 0.045;
    gyro1.rotation.z = t * 0.24;
    gyro1.rotation.x = 0.95 + Math.sin(t * 0.33) * 0.2;
    gyro2.rotation.z = -t * 0.32;
    gyro2.rotation.x = 0.45 + Math.sin(t * 0.45) * 0.22;
    gyro2.rotation.y = 0.65 + Math.sin(t * 0.3) * 0.2;
    gyro3.rotation.z = t * 0.15;
    const pulse = 1 + Math.sin(t * 1.9) * 0.024;
    core.scale.setScalar(pulse);
    coreInner.scale.setScalar(1 + Math.sin(t * 2.7) * 0.08);
    coreLight.intensity = 165 + Math.sin(t * 1.9) * 36;
    glowBig.material.opacity = 0.2 + Math.sin(t * 1.9) * 0.035;
    glowWarm.material.opacity = 0.25 + Math.sin(t * 2.7) * 0.07;
    heroSpot.intensity = 990 + Math.sin(t * 1.1) * 85;
    warmLight.intensity = 86 + Math.sin(t * 1.5 + 1) * 13;
    coreLight.position.y = 3.6 + Math.sin(t * 0.72) * 0.045;

    for (const g of shards) {
      const u = g.userData;
      g.position.y = u.base.y + Math.sin(t * u.speed + u.phase) * 0.15;
      g.position.x = u.base.x + Math.sin(t * u.speed * 0.6 + u.phase) * 0.055;
      g.rotation.y += dt * u.spin * 0.32;
      g.rotation.x += dt * u.spin * 0.18;
    }
    beamGlowMat.opacity = 0.145 + Math.sin(t * 4.6) * 0.022 + Math.sin(t * 11.3) * 0.01;
    beamCoreMat.opacity = 0.78 + Math.sin(t * 5.1) * 0.06;
    for (let i = 0; i < hazes.length; i++) hazes[i].position.x += Math.sin(t * 0.07 + i) * dt * 0.04;

    for (let i = 0; i < dustAttr.count; i++) {
      let y = dustAttr.getY(i) + dt * (0.045 + 0.03 * Math.sin(dustPhase[i]));
      if (y > 10.35) y = 0.25;
      dustAttr.setY(i, y);
      dustAttr.setX(i, dustAttr.getX(i) + Math.sin(t * 0.28 + dustPhase[i]) * dt * 0.03);
    }
    dustAttr.needsUpdate = true;
    camera.updateMatrixWorld();
  }

  function resize(w, h) {
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }

  return { scene, camera, update, resize };
}
