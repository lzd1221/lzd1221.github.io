// Keep authored panel seams and signage, layer scanned steel in tangent space.
// CC0 texture sets https://polyhaven.com/a/metal_plate and https://polyhaven.com/a/metal_plate_02
export async function installSurfaces(THREE, game, title, renderer) {
  const loader = new THREE.TextureLoader();
  const anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  async function scan(name) {
    return Promise.all(['Diffuse', 'nor_gl', 'arm'].map(async kind => {
      const url = new URL('./surfaces/' + name + '-' + kind + '.jpg', import.meta.url);
      const t = await loader.loadAsync(url.href);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = kind === 'Diffuse' ? anisotropy : 1;
      if (kind === 'Diffuse') t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }));
  }
  const scans = await Promise.allSettled([scan('metal_plate'), scan('metal_plate_02')]);
  const seen = new Set();
  function layer(m) {
    if (!m?.isMeshStandardMaterial || seen.has(m)) return;
    seen.add(m);
    const type = m.userData.surface;
    if (!['floor', 'wall', 'metal'].includes(type)) return;
    const floor = type === 'floor', trim = type === 'metal';
    const maps = scans[floor ? 0 : 1].value;
    if (!maps) return; // Offline or interrupted downloads leave the base material intact.
    const [albedo, normal, arm] = maps;
    const scale = m.map ? m.map.repeat.clone() : new THREE.Vector2(1, 1);
    scale.multiplyScalar(floor ? 2.4 : trim ? 0.39 : 0.89);
    const prev = m.onBeforeCompile;
    const key = m.customProgramCacheKey();
    m.customProgramCacheKey = () => key + '-steel-' + type;
    m.normalMap = normal;
    m.normalScale.setScalar(floor ? 0.64 : trim ? 0.55 : 1.5);
    if (m.map) m.map.anisotropy = anisotropy;
    m.onBeforeCompile = (shader, r) => {
      prev.call(m, shader, r);
      shader.uniforms.steelColor = {value: albedo};
      shader.uniforms.steelArm = {value: arm};
      shader.uniforms.steelScale = {value: scale};
      shader.vertexShader = 'uniform vec2 steelScale;\n' + shader.vertexShader.replace(
        '#include <uv_vertex>', '#include <uv_vertex>\nvNormalMapUv *= steelScale;');
      shader.fragmentShader = 'uniform sampler2D steelColor, steelArm;\n' + shader.fragmentShader
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec3 wear = texture2D(steelArm,vNormalMapUv).rgb;
          vec3 plate = texture2D(steelColor,vNormalMapUv).rgb;
          float grain = dot(plate,vec3(.299,.587,.114));
          diffuseColor.rgb *= mix(vec3(1.), clamp(vec3(grain)*${floor ? '19.' : '13.'} + plate*.95,vec3(.36),vec3(2.65)), ${trim ? '.32' : '.75'}) * wear.r;
        `)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
          roughnessFactor = clamp(mix(roughnessFactor,wear.g,${trim ? '.24' : '.55'}) - ${floor ? '.115' : '.025'},.16,.91);
        `)
        .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
          metalnessFactor = mix(metalnessFactor,wear.b,.24);
        `);
    };
    m.needsUpdate = true;
  }
  for (const scene of [game, title]) scene.traverse(o => {
    if (Array.isArray(o.material)) o.material.forEach(layer);
    else layer(o.material);
  });
}
