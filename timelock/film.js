import * as T from './three.module.js';

// Linear HDR scene -> half-resolution ambient occlusion & lens glow -> display.
export function createFilm(renderer) {
  const direct = (s,c) => renderer.render(s,c);
  if (!renderer.capabilities.isWebGL2 || !renderer.extensions.has('EXT_color_buffer_float')) return direct;
  const depth = new T.DepthTexture(1,1);
  const target = new T.WebGLRenderTarget(1,1, {type:T.HalfFloatType, depthTexture:depth, samples:2});
  const light = new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false});
  const size = new T.Vector2(), texel = new T.Vector2(), lens = new T.Vector2();
  const uniforms = {
    beauty:{value:target.texture}, zbuf:{value:depth}, effects:{value:light.texture},
    pixel:{value:texel}, lens:{value:lens}, clipRange:{value:new T.Vector2()}
  };
  const shader = (fragmentShader, toneMapped) => new T.ShaderMaterial({
    uniforms, depthTest:false,depthWrite:false,toneMapped,
    vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: 'varying vec2 v; uniform vec2 pixel,lens,clipRange; uniform sampler2D beauty,zbuf,effects;\n'+fragmentShader
  });
  const gather = shader(`
    vec3 viewPoint(vec2 p){
      float z = texture2D(zbuf,p).r;
      float d = clipRange.x / (1. - z * clipRange.y);
      return vec3((2.*p-1.)*lens,-1.)*d;
    }
    void main(){
      vec3 pos=viewPoint(v);
      vec3 normal=normalize(cross(dFdx(pos),dFdy(pos)));
      float radius=clamp(-pos.z*.085,.014,.78);
      vec2 extent=min(vec2(.09),radius/(-2.*pos.z*lens));
      vec2 dir=vec2(.866,.5);
      float occ=0.;
      vec3 glow=vec3(0.);
      for(int i=0;i<16;i++){
        float f=(float(i)+.5)/16.;
        dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
        vec3 delta=viewPoint(v+dir*extent*f)-pos;
        float dist=max(length(delta),.00001);
        occ+=max(0.,dot(normal,delta)/dist-.092)*(1.-smoothstep(.0,radius,dist));
        vec3 rgb=texture2D(beauty,v+dir*pixel*(1.+f*f*19.)).rgb;
        glow+=min(max(rgb-vec3(.93),vec3(0.)),vec3(3.5))*(1.-.75*f);
      }
      gl_FragColor=vec4(glow*.10,clamp(1.-occ*.18,.46,1.));
    }`,false);
  const composite = shader(`
    void main(){
      vec3 base=texture2D(beauty,v).rgb;
      vec4 fx=vec4(0.);
      for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
        vec2 offset=vec2(float(i),float(j))*pixel*2.;
        fx+=texture2D(effects,v+offset);
      }
      fx/=9.;
      vec3 col=base*fx.a+fx.rgb*.24;
      vec2 q=v-.5;
      col*=1.04-.48*dot(q,q);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,true);
  const quad = new T.Mesh(new T.PlaneGeometry(2,2), gather);
  quad.frustumCulled=false;
  const ortho = new T.OrthographicCamera(-1,1,1,-1,0,1);
  const rooms = new WeakMap();
  function localLights(scene, camera) {
    if (!rooms.has(scene)) {
      rooms.set(scene, {
        lights: scene.children.filter(o => o.isPointLight),
        key: scene.children.find(o=>o.isDirectionalLight && o.castShadow)
      });
    }
    const {lights,key}=rooms.get(scene);
    if (lights.length < 8) return;
    // Constant shader light count, even at room boundaries.
    const z=camera.position.z;
    lights.sort((a,b)=>Math.abs(a.position.z-z)-Math.abs(b.position.z-z));
    lights.forEach((l,i)=>{l.visible=i<6;});
    if (key) {
      const center=Math.round((z-3)*8)/8;
      key.position.z=center+8;
      key.target.position.z=center;
      key.castShadow=enabled;
    }
  }
  let enabled=true;
  const nativeRatio=renderer.getPixelRatio();
  function resolution(){
    const area=Math.max(1,innerWidth*innerHeight);
    renderer.setPixelRatio(enabled ? Math.min(nativeRatio,Math.sqrt(4096000/area)) :
      Math.min(.8,Math.sqrt(1152000/area)));
  }
  try { enabled=localStorage.getItem('tl-film')!=='off'; } catch {}
  resolution();
  window.addEventListener('resize',resolution);
  const control=document.querySelector('#quality');
  function label(){
    control.querySelector('span').textContent=(enabled?'电影光影':'轻量模式')+' · F8';
    control.setAttribute('aria-pressed',String(enabled));
  }
  control.disabled=false;
  label();
  function toggle(){
    enabled=!enabled;
    resolution();
    label();
    try { localStorage.setItem('tl-film',enabled?'on':'off'); } catch {}
    const note=document.createElement('div');
    note.style.cssText='position:fixed;z-index:999;right:24px;top:86px;background:#08151fe8;color:white;padding:12px 20px;pointer-events:none';
    note.textContent=enabled?'电影光影 · 已开启':'轻量模式 · 已开启';
    document.body.append(note);
    setTimeout(()=>note.remove(),1600);
  }
  control.addEventListener('click',toggle);
  window.addEventListener('keydown', e=>{
    if(e.code!=='F8'||e.repeat) return;
    e.preventDefault();
    toggle();
  });
  return (scene,camera)=>{
    localLights(scene,camera);
    if(!enabled) return direct(scene,camera);
    renderer.getDrawingBufferSize(size);
    const k=Math.min(1,2560/size.x,1600/size.y);
    const w=Math.max(2,Math.round(size.x*k)), h=Math.max(2,Math.round(size.y*k));
    target.setSize(w,h);
    light.setSize(Math.ceil(w/2),Math.ceil(h/2));
    texel.set(1/w,1/h);
    lens.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5]);
    uniforms.clipRange.value.set(camera.near,1-camera.near/camera.far);
    renderer.setRenderTarget(target);
    direct(scene,camera);
    renderer.setRenderTarget(light);
    quad.material=gather;
    direct(quad,ortho);
    renderer.setRenderTarget(null);
    quad.material=composite;
    direct(quad,ortho);
  };
}
