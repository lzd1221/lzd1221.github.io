"use strict";
(() => {
  // src/render/space.ts
  var { cos, sin, PI } = Math;
  var TAU = PI * 2;
  var rgb = (s) => parseInt(s.slice(1, 7), 16);
  var gold = 16759643;
  var black = 1450034;
  function plus(a, b, t = 1) {
    return [a[0] + t * b[0], a[1] + t * b[1], a[2] + t * b[2]];
  }
  var vert = `
attribute vec3 pos;
attribute float paint;
attribute float shade;
uniform vec3 eye,right,up,front;
varying vec3 pigment,world;
varying float distanceZ,style;
void main(){
 vec3 d=pos-eye;
 float z=dot(d,front);
 gl_Position=vec4(dot(d,right)*1.03125,dot(d,up)*1.8333333,z*1.004-20.04,z);
 pigment=mod(floor(paint/vec3(65536.,256.,1.)),256.)/255.;
 world=pos;distanceZ=z;style=shade;
}`;
  var frag = `
precision highp float;
varying vec3 pigment,world;
varying float distanceZ,style;
uniform vec3 eye,haze,origin;
uniform sampler2D shadow;
uniform float time,climate;
uniform vec2 cut;
float swells(vec2 p){
 vec2 a=vec2(p.x+.22*p.y,p.y-.2*p.x);
 float t=time*.012;
 return .28*sin(a.x*2.+t)+.16*sin(a.x*3.5+a.y*2.-t*1.2)+.09*sin(a.y*6.+t*.78)+.055*sin(a.x*12.+a.y*4.-t*2.)+.026*sin(a.y*22.+a.x*6.+t*2.6);
}
float shadowTap(vec2 uv,float h){
 vec2 d=texture2D(shadow,uv).rg;
 return step(h+0.0034,d.r+d.g/255.);
}
float hash(vec2 p){return fract(sin(dot(mod(p,8192.),vec2(41.3,289.1)))*4731.4);}
float noise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);
}
void main(){
 if(cut.x>0. && style>=0. && distanceZ<cut.x && world.z>cut.y+8.){
   vec2 q=(gl_FragCoord.xy-vec2(557.,322.))/vec2(270.,215.);
   float r=length(q);
   if(r<.80||(r<1.12&&hash(floor(gl_FragCoord.xy*.5))>(r-.8)*3.125))discard;
 }
 vec3 c=pigment;
 if(style<0.){
   vec3 ray=normalize(world-eye);
   float h=ray.z;
   vec3 sun=normalize(vec3(1.,.085,.050));
   float r=length(ray-sun);
   vec2 uv=ray.xy/(.13+abs(h));
   uv.y*=.68;
   float cloud=noise(uv*1.3+time*.00016)*.52+noise(uv*3.7)*.27+noise(uv*10.)*.14+noise(uv*25.)*.07;
   c=mix(haze,vec3(.04,.095,.225),smoothstep(-.06,.42,h+cloud*.065));
   c+=vec3(.92,.48,.18)*exp(-r*4.)*(.9+cloud*.6);
   c+=vec3(1.,.93,.67)*(1.-smoothstep(.042,.045,r));
   c+=vec3(1.,.39,.08)*exp(-r*8.)*.61;
   c=mix(c,vec3(.17,.22,.35)+.32*haze,smoothstep(.52,.74,cloud)*.68*smoothstep(-.035,.07,h));
   float a=atan(ray.y,ray.x);
   float m=.078+.034*sin(a*15.)+.017*sin(a*26.)+.009*sin(a*58.)+.006*sin(a*115.);
   if(h<m)c=mix(c,haze*.76,.5*smoothstep(.035,.24,r));
   c=mix(c,haze*.86,smoothstep(.0,.11,-h));
   if(h<m*.55+.02*cos(a*19.))c=mix(c,haze*.58,.66*smoothstep(.045,.21,r));
 }else{
   if(style<4.){
     if(style>2.5){
       vec2 p=world.xy*.015;
       float n=swells(p);
       vec3 N=normalize(vec3((n-swells(p+vec2(.051,0)))*5.,(n-swells(p+vec2(0,.051)))*4.,1.));
       vec3 V=normalize(eye-world),R=reflect(-V,N);
       float fres=pow(1.-clamp(dot(N,V),0.,1.),3.);
       float glare=max(0.,dot(R,normalize(vec3(.96,.085,.13))));
       c=mix(c*(.63+n*.36),haze*vec3(.78,.9,1.),fres*.8);
       c+=vec3(1.,.74,.37)*(.58*pow(glare,30.)+2.4*pow(glare,330.));
       c+=vec3(.15,.22,.22)*smoothstep(.34,.66,n);
     }else if(style>1.8){
       vec2 p=world.xy;
       float row=floor(p.y/24.);
       vec2 st=vec2((p.x+row*71.)/186.,p.y/24.);
       vec2 f=fract(st);
       c*=.85+.25*hash(floor(st))+.12*noise(p*vec2(.035,.62));
       if(min(f.x,1.-f.x)<.006||f.y<.05)c*=.53;
       if(f.y>.963)c+=.045;
       float grain=noise(vec2(p.x*.022,p.y*.72+sin(p.x*.06)*.8));
       c*=.80+.34*grain;
       float wet=smoothstep(.34,.72,noise(p*.012)+grain*.12);
       vec3 v=normalize(eye-world);
       float shine=max(0.,dot(normalize(vec3(-v.x,-v.y,v.z)),normalize(vec3(.95,.1,.43))));
       c+=vec3(.85,.54,.24)*pow(shine,14.)*wet*.58;
       c+=haze*wet*.2;
       if(length((min(f,1.-f)-vec2(.045,.22))*vec2(7.75,1.))<.047)c*=.43;
       if(climate==1.||climate==3.||climate==4.||climate==7.){
          vec2 cell=vec2((p.x+floor(p.y/72.)*59.)/121.,p.y/72.);
          vec2 r=fract(cell);
          c=pigment*(.77+.21*hash(floor(cell))+.14*grain);
          if(min(min(r.x,1.-r.x),min(r.y,1.-r.y))<.017)c*=.46;
          c+=haze*wet*.23;
       }
     }else c*=style;
     vec2 q=(world.xy-origin.xy-world.z*vec2(.86,-.48))/2680.+.5;
     if(min(min(q.x,q.y),min(1.-q.x,1.-q.y))>.002){
       float h=(world.z+300.)/1400.;
       float shade=0.;
       for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
         shade+=shadowTap(q+vec2(float(i),float(j))*.00082,h)/9.;
       c*=mix(vec3(1.09,1.02,.94),vec3(.47,.57,.76),shade);
     }
     c=mix(c,haze,smoothstep(350.,2980.,distanceZ)*.97);
   }
 }
 gl_FragColor=vec4(c,1.);
}`;
  var Space = class {
    constructor() {
      this.canvas = document.createElement("canvas");
      this.origin = [0, 0, 0];
      this.data = new Float32Array(5e5);
      this.n = 0;
      this.eye = [0, 0, 0];
      this.front = [1, 0, 0];
      this.right = [0, 1, 0];
      this.up = [0, 0, 1];
      this.canvas.width = 1280;
      this.canvas.height = 720;
      const gl = this.canvas.getContext("webgl", { alpha: false, antialias: true });
      if (!gl) throw Error("WebGL unavailable");
      this.gl = gl;
      const pg = this.program = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]]) {
        const sh2 = gl.createShader(type);
        gl.shaderSource(sh2, src);
        gl.compileShader(sh2);
        if (!gl.getShaderParameter(sh2, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh2));
        gl.attachShader(pg, sh2);
      }
      gl.bindAttribLocation(pg, 0, "pos");
      gl.linkProgram(pg);
      if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pg));
      gl.useProgram(pg);
      gl.enable(gl.DEPTH_TEST);
      const sh = this.shadow = gl.createProgram();
      for (const [type, src] of [
        [gl.VERTEX_SHADER, `attribute vec3 pos;uniform vec3 origin;varying float h;
    void main(){h=(pos.z+300.)/1400.;gl_Position=vec4((pos.xy-origin.xy-pos.z*vec2(.86,-.48))/1340.,1.-2.*h,1.);}`],
        [gl.FRAGMENT_SHADER, `precision highp float;varying float h;
    void main(){gl_FragColor=vec4(floor(h*255.)/255.,fract(h*255.),0.,1.);}`]
      ]) {
        const a = gl.createShader(type);
        gl.shaderSource(a, src);
        gl.compileShader(a);
        gl.attachShader(sh, a);
      }
      gl.bindAttribLocation(sh, 0, "pos");
      gl.linkProgram(sh);
      this.texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1024, 1024, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      this.buffer = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.buffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.texture, 0);
      gl.bindRenderbuffer(gl.RENDERBUFFER, gl.createRenderbuffer());
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, 1024, 1024);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, gl.getParameter(gl.RENDERBUFFER_BINDING));
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error("shadow framebuffer");
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      for (const [key, size2, offset] of [["pos", 3, 0], ["paint", 1, 12], ["shade", 1, 16]]) {
        const id = gl.getAttribLocation(pg, key);
        gl.vertexAttribPointer(id, size2, gl.FLOAT, false, 20, offset);
        gl.enableVertexAttribArray(id);
      }
    }
    camera(eye, yaw, pitch, t, haze, chapter) {
      this.n = 0;
      this.eye = eye;
      this.front = [cos(yaw) * cos(pitch), sin(yaw) * cos(pitch), -sin(pitch)];
      this.right = [-sin(yaw), cos(yaw), 0];
      this.up = [cos(yaw) * sin(pitch), sin(yaw) * sin(pitch), cos(pitch)];
      const gl = this.gl;
      for (const [key, val] of Object.entries({ eye, right: this.right, up: this.up, front: this.front, haze })) gl.uniform3fv(gl.getUniformLocation(this.program, key), val);
      this.origin = plus(eye, this.front, 535);
      gl.uniform3fv(gl.getUniformLocation(this.program, "origin"), this.origin);
      gl.uniform1f(gl.getUniformLocation(this.program, "time"), t);
      gl.uniform1f(gl.getUniformLocation(this.program, "climate"), chapter);
      const far = plus(eye, this.front, 4400);
      const sky = (i, j) => plus(plus(far, this.right, i * 4600), this.up, j * 2600);
      this.quad(sky(-1, -1), sky(1, -1), sky(1, 1), sky(-1, 1), 0, -1);
    }
    project(x, y, z) {
      const dx = x - this.eye[0], dy = y - this.eye[1], dz = z - this.eye[2];
      const dot = (v) => dx * v[0] + dy * v[1] + dz * v[2], d = dot(this.front);
      return [640 + 660 * dot(this.right) / d, 360 - 660 * dot(this.up) / d, d];
    }
    draw(scenery2, dist, height) {
      const gl = this.gl;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER, this.data.subarray(0, this.n), gl.DYNAMIC_DRAW);
      gl.bindTexture(gl.TEXTURE_2D, null);
      gl.useProgram(this.shadow);
      gl.uniform3fv(gl.getUniformLocation(this.shadow, "origin"), this.origin);
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.buffer);
      gl.viewport(0, 0, 1024, 1024);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 6, this.n / 5 - 6);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, 1280, 720);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.useProgram(this.program);
      const clip = gl.getUniformLocation(this.program, "cut");
      gl.uniform2f(clip, dist, height);
      gl.drawArrays(gl.TRIANGLES, 0, scenery2 / 5);
      gl.uniform2f(clip, 0, 0);
      gl.drawArrays(gl.TRIANGLES, scenery2 / 5, (this.n - scenery2) / 5);
    }
    tri(a, b, c2, col, shade = 0) {
      if (this.n + 15 > this.data.length) {
        const old = this.data;
        this.data = new Float32Array(old.length * 2);
        this.data.set(old);
      }
      if (!shade) {
        const x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], u = c2[0] - a[0], v = c2[1] - a[1], w = c2[2] - a[2];
        const l = y * w - z * v, m = z * u - x * w, h = x * v - y * u;
        shade = 0.44 + 0.72 * Math.max(0, (h * 0.78 - l * 0.37 - m * 0.5) / (Math.sqrt(l * l + m * m + h * h) || 1));
      }
      const d = this.data;
      for (const v of [a, b, c2]) {
        d[this.n++] = v[0];
        d[this.n++] = v[1];
        d[this.n++] = v[2];
        d[this.n++] = col;
        d[this.n++] = shade;
      }
    }
    quad(a, b, c2, d, col, shade = 0) {
      this.tri(a, b, c2, col, shade);
      this.tri(a, c2, d, col, shade);
    }
    box(x, y, z, w, d, h, col, top2 = 1) {
      const a = [x - w / 2, y - d / 2, z], b = [x + w / 2, y - d / 2, z], c2 = [x + w / 2, y + d / 2, z], e = [x - w / 2, y + d / 2, z];
      const v = [0, 0, h], A = plus(a, v), B = plus(b, v), C = plus(c2, v), E = plus(e, v);
      this.quad(A, B, C, E, col, top2);
      this.quad(a, b, B, A, col, 0.85);
      this.quad(b, c2, C, B, col, 0.52);
      this.quad(c2, e, E, C, col, 0.41);
      this.quad(e, a, A, E, col, 0.74);
    }
    cone(x, y, z, r, s, h, col, n = 8, lit = 0) {
      let a = [x + r, y, z], b = [x + s, y, z + h];
      for (let i = 1; i <= n; i++) {
        const u = cos(i * TAU / n), v = sin(i * TAU / n), c2 = [x + r * u, y + r * v, z], d = [x + s * u, y + s * v, z + h];
        this.quad(a, c2, d, b, col, lit);
        if (s) this.tri(b, d, [x, y, z + h], col, lit || 1);
        a = c2;
        b = d;
      }
    }
    limb(a, b, w, col, lit = 0) {
      const u = b[0] - a[0], v = b[1] - a[1], h = b[2] - a[2], l = Math.hypot(u, v) || 1;
      const r = u || v ? [-v * w / l, u * w / l, 0] : [w, 0, 0], t = [-h * u * w / l, -h * v * w / l, l * w];
      const mag = Math.hypot(...t) || 1;
      const q = u || v ? [t[0] * w / mag, t[1] * w / mag, t[2] * w / mag] : [0, w, 0];
      const edge = [plus(a, r), plus(a, q), plus(a, r, -1), plus(a, q, -1)];
      const end = [plus(b, r), plus(b, q), plus(b, r, -1), plus(b, q, -1)];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        this.quad(edge[i], edge[j], end[j], end[i], col, lit);
      }
      this.quad(end[0], end[1], end[2], end[3], col, lit);
    }
    ring(x, y, z, r, w, col, start2 = 0, end = TAU, lit = 5) {
      const n = Math.max(6, Math.ceil((end - start2) * 6));
      const point = (t, s) => [x + cos(t) * s, y + sin(t) * s, z];
      for (let i = 0; i < n; i++) {
        const a = start2 + (end - start2) * i / n, b = start2 + (end - start2) * (i + 1) / n;
        this.quad(point(a, r), point(b, r), point(b, r - w), point(a, r - w), col, lit);
      }
    }
  };

  // src/rpg/terraces.ts
  var rise = 84;
  var covers = (d, x, y) => Math.abs(x - d.x) <= d.w && Math.abs(y - d.y) <= d.h;
  var Terraces = class {
    constructor(rooms, rand2) {
      this.decks = [];
      this.bridges = [];
      for (const corner of [0, 2, 8, 10]) {
        const vertical = !!rand2(2);
        for (let pair2 = 0; pair2 < 2; pair2++) {
          const i = corner + pair2 * (vertical ? 1 : 4);
          const a = rooms[i], b = rooms[i + (vertical ? 4 : 1)];
          const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
          this.bridges.push({ a, b, x, y, vertical, claimed: false });
          const add = (x2, y2, w, h, z, span = false) => this.decks.push({ x: x2, y: y2, w, h, z, span });
          for (const room of [a, b]) {
            const sign = room === a ? 1 : -1;
            const { x: u, y: v, w, h } = room;
            const wing = Math.min(w - 107, 340 + rand2(64)), rear = Math.min(h - 85, 275 + rand2(50));
            const width = w < 500 ? 70 : 101;
            for (const side of [-1, 1]) {
              const bottom = Math.min(h - 30, 210 + rand2(110));
              add(u + wing * side, v + (bottom - rear) / 2, width, (rear + bottom) / 2, rise);
            }
            if (w > 500 && (room.id + corner) % 3 !== 0) {
              const gap = 46 + room.id % 4 * 8, half = (wing + width - gap) / 2;
              for (const s of [-1, 1]) add(u + s * (gap + half), v - rear, half, 64, rise);
              if (vertical && sign < 0) add(x, v - rear, 105, 83, rise);
            } else add(u, v - rear, wing + width, 64, rise);
            if (vertical) {
              const base2 = sign < 0 ? -rear : Math.min(h - 105, 205);
              if (sign > 0) add(u, v + base2, wing + width, 68, rise);
              add(x, v + base2, 109, 85, rise * 2);
            } else add(u + wing * sign, y, 99, 125, rise * 2);
          }
          if (vertical) {
            const from = a.y + Math.min(a.h - 105, 205), to = b.y - Math.min(b.h - 85, 275);
            add(x, (from + to) / 2, 74, (to - from) / 2, rise * 2, true);
          } else {
            const from = a.x + Math.min(380, a.w - 107), to = b.x - Math.min(380, b.w - 107);
            add((from + to) / 2, y, (to - from) / 2, 86, rise * 2, true);
          }
        }
      }
      this.decks.sort((a, b) => a.z - b.z || a.y - b.y);
    }
    support(x, y, ceiling) {
      if (ceiling < rise) return 0;
      for (let i = this.decks.length - 1; i >= 0; i--) {
        const d = this.decks[i];
        if (d.z <= ceiling && covers(d, x, y)) return d.z;
      }
      return 0;
    }
    crossing(x, y) {
      return this.bridges.find((b) => b.vertical ? Math.abs(x - b.x) <= 111 && y >= b.a.y && y <= b.b.y : Math.abs(y - b.y) <= 126 && x >= b.a.x && x <= b.b.x);
    }
  };

  // src/data/lands.ts
  var lands = [
    { ground: "#58483d", edge: "#987651", void: "#092b39", tone: "#5af5da", name: "雾港", things: ["灯塔", "渔舟", "缆桩", "货箱"], relic: "领航罗盘", zones: ["碎浪船台", "网匠小径", "潮汐水闸", "瞭望灯堤"], width: 2 },
    { ground: "#45566a", edge: "#91bed7", void: "#122039", tone: "#99edff", name: "盐栈", things: ["盐笋", "风车", "晾盐架", "盐桶"], relic: "六棱盐核", zones: ["风蚀堰", "晾盐田", "白露湾", "结晶池"], width: 1 },
    { ground: "#45362f", edge: "#9d6328", void: "#180f10", tone: "#ffb337", name: "矿脉", things: ["井架", "矿车", "琥珀簇", "矿灯"], relic: "矿工铭牌", zones: ["矿层断面", "升降井", "废弃支洞", "熔炼台"], width: 1 },
    { ground: "#373c3b", edge: "#81806b", void: "#071d20", tone: "#98ffd0", name: "骨渡", things: ["巨兽肋骨", "残碑", "枯树", "渡魂幡"], relic: "渡船铜钱", zones: ["白骨滩", "沉棺河", "渡魂岗", "无名冢"], width: 2 },
    { ground: "#402a2c", edge: "#af5740", void: "#240e1a", tone: "#ff7142", name: "王庭", things: ["王旗", "熔炉", "王座", "断柱"], relic: "赤金印戒", zones: ["铸冕厅", "断剑庭", "猩红阶", "灰烬甬道"], width: 2 },
    { ground: "#342c4d", edge: "#856bb2", void: "#110d25", tone: "#ce9aff", name: "书库", things: ["藏书架", "悬浮书", "烛台", "羽笔墨瓶"], relic: "禁书残页", zones: ["禁卷架", "抄写室", "静默回廊", "星语藏阁"], width: 1 },
    { ground: "#213c59", edge: "#608bb6", void: "#101733", tone: "#56caff", name: "天台", things: ["避雷塔", "蓝焰盆", "云帆", "蓄电线圈"], relic: "雷云棱镜", zones: ["云层裂口", "聚雷台", "浮空梯", "风暴眼"], width: 1 },
    { ground: "#413d57", edge: "#988759", void: "#161432", tone: "#ffe496", name: "祭坛", things: ["浑天仪", "星石", "日晷", "月环"], relic: "星盘指针", zones: ["星砂带", "断月坛", "双子座", "观星台"], width: 2 },
    { ground: "#43303f", edge: "#99565d", void: "#170f21", tone: "#ff789a", name: "长街", things: ["瓦屋", "纸灯笼", "拱门", "樱树"], relic: "旧城门牌", zones: ["纸灯巷", "浮桥市", "樱门街", "旧宅前庭"], width: 1 },
    { ground: "#38333b", edge: "#987155", void: "#1a1117", tone: "#ffbf70", name: "钟楼", things: ["齿轮", "钟摆", "大钟", "时针塔"], relic: "时轮钥匙", zones: ["轮轴厅", "钟摆室", "逆时扇区", "报时台"], width: 2 }
  ];

  // src/rpg/atlas.ts
  var tile = 100;
  var cols = 92;
  var world = tile * cols;
  function randomStream(seed2) {
    let s = seed2 >>> 0;
    return (n) => {
      s = Math.imul(s, 1664525) + 1013904223 >>> 0;
      return Math.floor(s / 4294967296 * n);
    };
  }
  var dirs = [-1, 1, -cols, cols];
  var Atlas = class {
    constructor(tier, seed2 = Math.floor(Math.random() * 4294967296)) {
      this.tier = tier;
      this.seed = seed2;
      this.rooms = [];
      this.cells = new Uint8Array(cols * cols);
      // Shortest route to a point of interest, computed once per destination change.
      this.next = new Int32Array(cols * cols);
      this.queue = new Int32Array(cols * cols);
      this.links = [];
      this.active = null;
      this.treasures = 0;
      this.cleared = 0;
      this.found = 0;
      this.auto = false;
      this.revision = 0;
      this.follow = false;
      this.pinned = null;
      // Minimise the total remaining ground distance, including the final boss leg.
      this.costs = /* @__PURE__ */ new Map();
      this.land = lands[(tier - 1) % lands.length];
      const rand2 = randomStream(seed2 ^ Math.imul(tier, 7919));
      const start2 = [0, 3, 12, 15][rand2(4)], end = 15 - start2;
      const pool = [0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 3, 3, 4, 4];
      for (let id = 0; id < 16; id++) {
        const kind = id === start2 ? 0 : id === end ? 1 : pool.splice(rand2(pool.length), 1)[0];
        const u = id % 4 * 23 + 10 + rand2(3), v = Math.floor(id / 4) * 23 + 10 + rand2(3);
        const w = kind > 1 ? 3 + rand2(2) : 6 + rand2(2), h = kind > 1 ? 3 + rand2(2) : 6 + rand2(2);
        this.rooms.push({ id, x: u * tile + 50, y: v * tile + 50, w: w * tile, h: h * tile, kind, done: false, name: kind === 1 ? "首领封印" : this.land.zones[(id + Math.floor(id / 4) + seed2) % 4] });
        for (let y = -h; y <= h; y++) for (let x = -w; x <= w; x++) this.cells[u + x + (v + y) * cols] = 2;
        for (let k2 = 0; k2 < 5; k2++) {
          const x = rand2(2 * w - 3) - w + 2, y = rand2(2) ? -h - 1 : h + 1;
          this.carve(u + x, v + y, 1 + rand2(2));
        }
      }
      const edges = [];
      for (let i = 0; i < 16; i++) {
        if (i % 4 !== 3) edges.push([i, i + 1]);
        if (i < 12) edges.push([i, i + 4]);
      }
      const style = (tier - 1) % 10;
      const priority = ([i, j]) => {
        const east = j === i + 1, col = i % 4, row = Math.floor(i / 4);
        switch (style) {
          case 0:
            return Number(east && row % 2 === 0);
          case 1:
            return Number(!east && col % 2 === 1);
          case 2:
            return Number(east === (row % 2 === 0));
          case 3:
            return Number(!east && col === 2);
          case 4:
            return Number(east ? row === 1 : col === 1);
          case 5:
            return Number(east);
          case 6:
            return Number([5, 6, 9, 10].includes(i) || [5, 6, 9, 10].includes(j));
          case 7:
            return Number(east ? row === 1 || row === 2 : col === 1 || col === 2);
          case 8:
            return Number(!east);
          default:
            return Number(east ? row === 0 || row === 3 : col === 0 || col === 3);
        }
      };
      const groups = this.rooms.map((r) => r.id), extra = [];
      while (edges.length) {
        const choices = edges.filter((e) => priority(e));
        const pool2 = choices.length ? choices : edges;
        const pair2 = pool2[rand2(pool2.length)];
        edges.splice(edges.indexOf(pair2), 1);
        const a = groups[pair2[0]], b = groups[pair2[1]];
        if (a === b) {
          extra.push(pair2);
          continue;
        }
        for (let n = 0; n < 16; n++) if (groups[n] === a) groups[n] = b;
        this.links.push(pair2);
      }
      this.links.push(...extra.slice(0, [3, 2, 1, 2, 4, 2, 3, 5, 2, 4][style] + rand2(3)));
      for (const [i, j] of this.links) {
        const a = this.rooms[i], b = this.rooms[j], horizontal = j === i + 1;
        let x = Math.floor(a.x / tile), y = Math.floor(a.y / tile);
        const u = Math.floor(b.x / tile), v = Math.floor(b.y / tile);
        const width = this.land.width + rand2(2);
        const bend = priority([i, j]) && [0, 4, 5, 8, 9].includes(style) ? 0 : rand2(11) - 5;
        const lineTo = (xx, yy) => {
          while (x !== xx || y !== yy) {
            if (x !== xx) x += Math.sign(xx - x);
            else y += Math.sign(yy - y);
            this.carve(x, y, width);
          }
        };
        if (horizontal) {
          lineTo(x + 8, y);
          lineTo(x, y + bend);
          lineTo(u - 8, y);
          lineTo(x, v);
        } else {
          lineTo(x, y + 8);
          lineTo(x + bend, y);
          lineTo(x, v - 8);
          lineTo(u, y);
        }
        lineTo(u, v);
      }
      this.terraces = new Terraces(this.rooms, rand2);
      this.target = this.rooms[start2];
      this.active = this.target;
      this.route(this.target);
    }
    carve(x, y, r) {
      for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) {
        if (y + i < 1 || y + i >= cols - 1 || x + j < 1 || x + j >= cols - 1) continue;
        const idx = (y + i) * cols + x + j;
        if (!this.cells[idx]) this.cells[idx] = 1;
      }
    }
    index(x, y) {
      return Math.floor(x / tile) + cols * Math.floor(y / tile);
    }
    valid(x, y) {
      if (this.active) return Math.abs(x - this.active.x) < this.active.w + 20 && Math.abs(y - this.active.y) < this.active.h + 20;
      return !!(this.cells[this.index(x - 17, y - 17)] && this.cells[this.index(x + 17, y - 17)] && this.cells[this.index(x - 17, y + 17)] && this.cells[this.index(x + 17, y + 17)]);
    }
    search(start2) {
      const next = this.next, q = this.queue;
      next.fill(-1);
      next[start2] = start2;
      q[0] = start2;
      let tail = 1;
      for (let i = 0; i < tail; i++) for (const d of dirs) {
        const n = q[i] + d;
        if (this.cells[n] && next[n] < 0) {
          q[tail++] = n;
          next[n] = q[i];
        }
      }
      return tail;
    }
    route(r) {
      this.target = r;
      this.search(this.index(r.x, r.y));
      this.revision++;
    }
    objective(kind, x, y) {
      const rooms = this.rooms.filter((r) => !r.done && r.kind === kind);
      if (!rooms.length) return false;
      this.search(this.index(x, y));
      const distance = (r) => {
        let n = this.index(r.x, r.y), d = 0;
        while (this.next[n] >= 0 && this.next[n] !== n) {
          n = this.next[n];
          d++;
        }
        return d;
      };
      this.pinned = rooms.sort((a, b) => distance(a) - distance(b))[0];
      this.route(this.pinned);
      this.auto = true;
      return true;
    }
    distances(from) {
      const cached = this.costs.get(from);
      if (cached) return cached;
      this.search(from);
      const result = this.rooms.map((r) => {
        let id = this.index(r.x, r.y), n = 0;
        while (this.next[id] >= 0 && id !== this.next[id]) {
          n++;
          id = this.next[id];
        }
        return n;
      });
      this.costs.set(from, result);
      return result;
    }
    nearest(x, y) {
      if (this.pinned && !this.pinned.done) {
        this.route(this.pinned);
        return;
      }
      this.pinned = null;
      const left2 = this.rooms.filter((r) => !r.done && !r.kind), boss = this.rooms.find((r) => r.kind === 1);
      if (!left2.length) {
        this.route(boss);
        return;
      }
      const start2 = this.distances(this.index(x, y));
      const graph = left2.map((r) => this.distances(this.index(r.x, r.y)));
      const cache2 = /* @__PURE__ */ new Map();
      const routeCost = (i, mask) => {
        if (!mask) return graph[i][boss.id];
        const key = i * 256 + mask, known = cache2.get(key);
        if (known !== void 0) return known;
        let best = Infinity;
        for (let k2 = 0; k2 < left2.length; k2++) if (mask & 1 << k2)
          best = Math.min(best, graph[i][left2[k2].id] + routeCost(k2, mask ^ 1 << k2));
        cache2.set(key, best);
        return best;
      };
      const all = (1 << left2.length) - 1;
      const costs = left2.map((r, i) => start2[r.id] + routeCost(i, all ^ 1 << i));
      this.route(left2[costs.indexOf(Math.min(...costs))]);
    }
    clear(x, y) {
      if (!this.active) return;
      this.active.done = true;
      this.active = null;
      this.cleared++;
      this.nearest(x, y);
      this.auto = this.follow || !!this.pinned;
    }
    // Test the swept player box against solid tile corners, not just the centre ray.
    visible(x, y, id) {
      const u = id % cols * tile + 50, v = Math.floor(id / cols) * tile + 50;
      const steps = Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y)) / 12);
      for (let i = 1; i <= steps; i++) {
        const a = x + (u - x) * i / steps, b = y + (v - y) * i / steps;
        if (!this.valid(a, b) || !this.valid(a + Math.sign(u - x) * 5, b - Math.sign(v - y) * 5) || !this.valid(a - Math.sign(u - x) * 5, b + Math.sign(v - y) * 5)) return false;
      }
      return true;
    }
    waypoint(x, y) {
      let n = this.index(x, y);
      const path = [n];
      for (let i = 0; i < 16 && this.next[n] >= 0 && this.next[n] !== n; i++) {
        n = this.next[n];
        path.push(n);
      }
      for (let i = path.length - 1; i > 0; i--) if (this.visible(x, y, path[i])) return path[i];
      return path[0];
    }
  };

  // src/render/coast.ts
  var roof = 2634314;
  var ivory = 14727554;
  var wood = 7753798;
  var flame = 16767621;
  var fog = [[0.52, 0.62, 0.73], [0.67, 0.79, 0.91], [0.42, 0.26, 0.22], [0.25, 0.46, 0.48], [0.64, 0.31, 0.22], [0.4, 0.32, 0.56], [0.32, 0.52, 0.78], [0.34, 0.31, 0.54], [0.54, 0.3, 0.45], [0.48, 0.4, 0.31]];
  function beacon(s, x, y, z, k2, t, c2) {
    const b = s.box.bind(s), p2 = s.cone.bind(s);
    p2(x, y, z, 85, 74, 32, black);
    if (k2 === 0) {
      for (let i = 0; i < 6; i++) {
        const w = 71 - i * 5;
        p2(x, y, z + 32 + 64 * i, w, w - 5, 64, i % 2 ? 12009780 : ivory, 12);
        b(x - w + 2, y, z + 46 + 64 * i, 6, 16, 30, roof);
        b(x - w - 1, y, z + 49 + 64 * i, 3, 9, 23, i % 2 ? flame : 2437703, 5);
        p2(x, y, z + 31 + 64 * i, w + 3, w + 3, 6, 6308668, 12);
      }
      p2(x, y, z + 416, 62, 62, 16, black, 12);
      p2(x, y, z + 432, 38, 38, 70, flame, 8, 5);
      for (let i = 0; i < 8; i++) p2(x + 40 * cos(i * TAU / 8), y + 40 * sin(i * TAU / 8), z + 432, 5, 5, 70, black, 4);
      for (let i = 0; i < 12; i++) {
        const pt = (j, h) => [x + 61 * cos(j * TAU / 12), y + 61 * sin(j * TAU / 12), z + h];
        s.limb(pt(i, 432), pt(i, 459), 2, black);
        s.limb(pt(i, 459), pt(i + 1, 459), 2, gold);
      }
      p2(x, y, z + 502, 68, 5, 71, roof);
      p2(x, y, z + 570, 6, 2, 55, gold);
      return;
    }
    for (let i = -2; i <= 2; i++) {
      const h = 302 - 58 * Math.abs(i), u = x + i * 55;
      if (k2 === 1 || k2 === 6) {
        p2(u, y, z, 35, 25, h, c2, 5);
        p2(u, y, z + h, 25, 0, 83, 13959167, 5);
      }
      if (k2 === 2 || k2 === 5) {
        b(u, y, z, 51, 65, h, wood);
        for (let j = 10; j < h - 30; j += 40) {
          b(u, y, z + j, 55, 69, 6, gold);
          for (let m = 0; m < 4; m++) b(u - 18 + m * 12, y + 34, z + j + 5, 10, 6, 21 + (m * 13 + j) % 12, [roof, c2, ivory, 9517108][m]);
        }
      }
      if (k2 === 3 || k2 === 4 || k2 === 8) {
        p2(u, y, z, 22, 15, h, k2 === 3 ? ivory : 8073521);
        if (k2 === 3) p2(u, y, z + h, 16, 0, 92, ivory);
        else for (let j = 0; j < 3; j++) p2(u, y, z + h + j * 35, 64 - j * 10, 4, 43, roof, 4);
      }
    }
    if (k2 === 7 || k2 === 9) {
      p2(x, y, z, 68, 35, 196, roof);
      for (let i = 0; i < 24; i++) {
        const a = i * TAU / 24 + t * 6e-3, u = x + sin(a) * 126, v = z + 291 + cos(a) * 126;
        s.limb([u, y, v], [x + sin(a + 0.265) * 126, y, z + 291 + cos(a + 0.265) * 126], 9, gold);
        if (k2 === 9) b(u, y, v, 20, 18, 22, ivory);
        else if (i % 3 === 0) s.limb([u, y, v], [x, y, z + 291], 3, gold);
      }
      p2(x, y, z + 248, 0, 50, 43, c2, 6, 5);
      p2(x, y, z + 291, 50, 0, 66, c2, 6, 5);
    }
  }
  function ship(s, x, y, t) {
    const z = -65 + sin(0.025 * t + x) * 6;
    s.box(x, y, z, 150, 388, 80, wood);
    s.box(x, y, z + 75, 161, 400, 12, black);
    for (const i of [-1, 1]) {
      const v = y + 85 * i, h = z + 360 + i * 38;
      s.cone(x, v, z + 82, 8, 5, h - z, wood, 6);
      for (const sign of [-1, 1]) {
        s.limb([x, v, h + 41], [x + sign * 78, y + sign * 180, z + 76], 2.1, black);
        s.limb([x + sign * 121, v, h], [x + sign * 78, y + sign * 180, z + 76], 1.4, ivory);
        s.limb([x + sign * 121, v, h], [x, v, h + 44], 1.4, black);
        for (let n = 0; n < 8; n++) s.box(x + sign * 76, y - 164 + n * 45, z + 47, 3, 18, 22, n % 3 ? roof : flame);
      }
      s.limb([x - 121, v, h], [x + 121, v, h], 8, wood);
      for (let j = 0; j < 8; j++) {
        const edge = (n, r) => [x + r * (108 - n * 3), v + sin(n * 0.39) * 34 + r * (108 - n * 3) * 0.61, h - 5 - n * 22];
        s.quad(edge(j, -1), edge(j, 1), edge(j + 1, 1), edge(j + 1, -1), j === 3 ? 11815225 : 15978648, 0.95);
      }
      s.tri([x, v, h + 72], [x, v, h + 31], [x + 95, v + sin(t * 0.08) * 12, h + 59], 14307894, 1);
    }
  }
  function coast(s, a, p2, t) {
    const k2 = (a.tier - 1) % 10, c2 = rgb(a.land.tone), ground = rgb(a.land.ground), edge = rgb(a.land.edge);
    const X = p2.x, Y = p2.y;
    for (let i = 0; i < 39; i++) {
      const a2 = i * TAU / 39;
      if ((i < 3 || i > 37) && !k2) continue;
      const r = 2780 + sin(i * 937) * 340, h = 170 + 110 * cos(i * 27) + 50 * sin(i * 17);
      const u = X + cos(a2) * r, v = Y + sin(a2) * r;
      s.cone(u, v, -90, 309, 117, h, 2108742, 6);
      if (i % 3 === 0 || k2 === 5 || k2 === 8) {
        for (let j = -2; j <= 2; j++) {
          const m = 172 + cos(j * 34 + i) * 73;
          s.box(u + 43 * j, v, h - 100, 53, 70, m, roof);
          s.cone(u + 43 * j, v, h - 100 + m, 43, 0, 112, black, 4);
        }
      } else s.cone(u, v, h - 95, 121, 0, h * 0.67, 3556961, 5);
    }
    const hidden = (x, y, r) => {
      const dx = x - X, dy = y - Y, d = dx * s.front[0] + dy * s.front[1];
      return d < 8 && d > -740 && Math.abs(dx * s.right[0] + dy * s.right[1]) < r + 61;
    };
    s.quad([X - 3650, Y - 3650, -60], [X + 3650, Y - 3650, -60], [X + 3650, Y + 3650, -60], [X - 3650, Y + 3650, -60], rgb(a.land.void), 3);
    for (let j = Math.max(0, Math.floor(Y / 100) - 25); j <= Math.min(cols - 1, Math.floor(Y / 100) + 25); j++) {
      let first = -1;
      for (let i = Math.max(0, Math.floor(X / 100) - 25); i <= Math.min(cols - 1, Math.floor(X / 100) + 25); i++) {
        const id = j * cols + i, x = i * 100 + 50, y = j * 100 + 50;
        if (!a.cells[id]) continue;
        if (first < 0) first = i;
        if (!a.cells[id + 1] || i === Math.min(cols - 1, Math.floor(X / 100) + 25)) {
          s.box(50 * (first + i + 1), y, -51, (i - first + 1) * 100, 100, 51, ground, 2);
          first = -1;
        }
        if (a.cells[id - 1] && a.cells[id + 1] && a.cells[id - cols] && a.cells[id + cols]) continue;
        if ((i + j) % 3 === 0 && !hidden(x, y, 25)) {
          s.box(x, y, -57, 24, 24, 110, black);
          s.box(x, y, 50, 28, 28, 8, edge);
          if (id % 4 === 0) {
            s.cone(x, y, 58, 8, 8, 78, wood, 5);
            s.cone(x, y, 136, 17, 13, 29, flame, 6, 5);
            s.cone(x, y, 165, 22, 0, 18, roof, 6);
          }
        }
      }
    }
    for (const r of a.rooms) {
      const x = r.x, y = r.y;
      if (Math.hypot(x - X, y - Y) > 3200) continue;
      const w = r.w + 82, h = r.h + 82;
      for (let i = 0; i < 12; i++) {
        const a2 = i * TAU / 12 + 0.23, u = x + cos(a2) * w * 1.32, v = y + sin(a2) * h * 1.32;
        if (hidden(u, v, 83) || a2 < 0.5 || a2 > 5.91 || Math.hypot(u - X, v - Y) > 2100) continue;
        const size2 = 98 + 62 * sin(i * 46 + r.id);
        if (k2 === 0) {
          if (!i || i % 3) continue;
          for (let j = 0; j < 4; j++) {
            const px = u + j % 2 * 53, py = v + Math.floor(j / 2) * 53;
            s.box(px, py, -23, 49, 49, 64, wood);
            s.limb([px - 22, py - 25, 36], [px + 22, py - 25, -5], 4, ivory);
          }
        } else if (k2 === 1 || k2 === 6 || k2 === 7) {
          for (let j = 0; j < 3; j++) {
            const px = u + 44 * j, top2 = size2 * (j + 1) * 0.94;
            s.cone(px, v, -62, 36, 31, top2, edge, 5);
            s.cone(px, v, top2 - 62, 32, 0, 88, c2, 5);
          }
        } else if (k2 === 2 || k2 === 3) {
          s.cone(u, v, -62, 110, 62, size2, black, 6);
          for (let j = -1; j <= 1; j++) s.limb([u, v, size2 - 76], [u + j * 64, v - 32, size2 + 55], 14, k2 === 3 ? ivory : c2);
        } else {
          s.box(u, v, -60, 105, 116, size2 * 1.8, roof);
          for (let j = 0; j < 3; j++) s.cone(u, v, size2 * 1.8 - 60 + j * 30, 106 - j * 21, 19, 48, k2 === 8 ? 11220544 : black, 4);
          for (let j = -1; j <= 1; j++) s.box(u + j * 26, v - 59, size2 * 1.8 - 111, 12, 3, 29, c2);
        }
      }
      if (!k2) {
        for (const side of [-1, 1]) {
          const u = x + w * 0.74, v = y + h * side * 0.72;
          if (hidden(u, v, 60)) continue;
          for (let i = 0; i < 3; i++) {
            const px = u + 33 * i, py = v + 19 * (i % 2);
            s.cone(px, py, 0, 16, 19, 23, wood);
            s.cone(px, py, 23, 19, 16, 22, wood);
            for (const z of [5, 33]) s.cone(px, py, z, 19, 19, 4, black);
          }
          s.box(u - 50, v, 0, 16, 16, 151, wood);
          s.limb([u - 50, v, 145], [u - 50, v - 52, 145], 5, black);
          s.cone(u - 50, v - 43, 108, 10, 14, 30, flame, 6, 5);
        }
      }
      if (!hidden(x + w, y - h * 0.52, 132)) beacon(s, x + w, y - h * 0.52, -50, k2, t, c2);
      if (!k2 && !hidden(x + w + 160, y + h * 0.55, 190)) ship(s, x + w + 160, y + h * 0.55, t);
      for (const sign of [-1, 1]) {
        for (let j = 0; j < 5; j++) {
          const u = x - w * 0.8 + j * w * 0.4, v = y + h * sign;
          if (hidden(u, v, 78) || j === 2) continue;
          s.box(u, v, -55, 69, 69, 170, black);
          s.cone(u, v, 115, 39, 30, 72, edge, 6);
          s.cone(u, v, 187, 37, 18, 43, c2, 6, 5);
          s.cone(u, v, 230, 48, 0, 56, roof, 6);
          if (j === 0 || j === 3) {
            for (let n = 0; n < 9; n++) {
              const rope = (q, h2) => [u + w * 0.4 * q / 9, v, h2 - 34 * sin(q * PI / 9)];
              for (const h2 of [119, 80]) s.limb(rope(n, h2), rope(n + 1, h2), 3, ivory);
            }
          }
        }
      }
      if (r.kind < 2) {
        if (k2 && k2 !== 8) {
          for (let i = 0; i < 12; i++) {
            const a2 = i * TAU / 12, rad = k2 === 9 && i % 2 === 0 ? 306 : 251;
            const pt = (r2, t2) => [x + r2 * cos(a2 + t2), y + r2 * sin(a2 + t2), 1.6];
            s.quad(pt(235, -0.02), pt(235, 0.02), pt(rad, 0.09), pt(rad, -0.09), c2, 0.74);
          }
        }
        s.ring(x, y, 1, 252, 4, edge);
        s.ring(x, y, 1, 232, 2, ivory);
        for (let i = 0; i < 16; i++) {
          const angle = i * TAU / 16;
          const pt = (d, off = 0) => [x + cos(angle + off) * d, y + sin(angle + off) * d, 1.1];
          s.tri(pt(212, -0.038), pt(212, 0.038), pt(i % 4 ? 185 : 93), edge, 0.93);
        }
      }
      if (r === a.active) for (const sign of [-1, 1]) {
        s.box(x + sign * (r.w + 20), y, 1, 4, r.h * 2 + 40, 3, c2, 5);
        s.box(x, y + sign * (r.h + 20), 1, r.w * 2 + 40, 4, 3, c2, 5);
      }
      if (!r.done && r !== a.active) {
        const light = [15955810, 16726095, gold, 6684611, 14583807][r.kind];
        s.cone(x, y, 0, 53, 46, 22, black);
        s.ring(x, y, 23, 44, 5, light);
        s.cone(x, y, 44, 0, 29, 50, light, 5, 5);
        s.cone(x, y, 94, 29, 0, 51, light, 5, 5);
        s.cone(x, y, 145, 3, 1, 333, light, 4, 5);
      }
    }
    for (const d of a.terraces.decks) {
      const { x, y, w, h, z } = d;
      if (Math.abs(x - X) > w + 1900 || Math.abs(y - Y) > h + 1900) continue;
      if (z > p2.z + 15 && Math.abs(X - x) < w + 45 && Math.abs(Y - y) < h + 45) continue;
      s.box(x, y, z - 21, 2 * w, 2 * h, 21, d.span ? 9857352 : edge, 2);
      const color = z === 168 ? gold : c2;
      for (const sign of [-1, 1]) {
        if (w > h) s.box(x, y + sign * h, z - 12, w * 2, 5, 6, color, 5);
        else s.box(x + sign * w, y, z - 12, 5, h * 2, 6, color, 5);
        if (!d.span) {
          const u = x + sign * (w - 18), v = y + sign * (h - 18);
          if (!hidden(u, v, 24)) s.box(u, v, 0, 20, 20, z - 20, black);
        }
      }
    }
    for (const b of a.terraces.bridges) if (!b.claimed && Math.hypot(X - b.x, Y - b.y) < 2300) {
      s.box(b.x, b.y, 169, 67, 49, 42, wood);
      s.box(b.x, b.y, 196, 70, 51, 6, gold, 5);
    }
    if (!a.active) {
      const id = a.waypoint(X, Y), dx = id % cols * 100 + 50 - X, dy = Math.floor(id / cols) * 100 + 50 - Y, len = Math.hypot(dx, dy);
      for (let i = 54 + t % 52; i < len; i += 52) s.cone(X + i * dx / len, Y + i * dy / len, 6, 9, 0, 16, 8650733, 5, 5);
    }
  }

  // src/data/foes.ts
  function move(name, shape, range, angle, wind, damage, effect = "") {
    return { name, shape, range, angle, wind, damage, effect };
  }
  var bite = (n, r = 116, w = 120, e = "") => move(n, "arc", r, w, 29, 6, e);
  var bolt = (n, w = 75, e = "") => move(n, "rect", 390, w, 41, 7, e);
  var rush = (n, r = 265) => move(n, "rect", r, 86, 35, 8, "rush");
  var pulse = (n, r = 151, e = "") => move(n, "circle", r, 360, 40, 8, e);
  var sweep = (n, r, w, e = "") => move(n, "arc", r, w, 36, 17, e);
  var lance = (n, w, e = "") => move(n, "rect", 490, w, 39, 19, e);
  var quake = (n, r, e = "") => move(n, "circle", r, 360, 48, 21, e);
  var ring = (n, r) => move(n, "ring", r, 106, 49, 20);
  var pack = (names2, color, attacks, signature, hint) => ({ names: names2, color, attacks, signature, hint });
  var foes = [
    pack(["铁钳蟹", "引灯鱼", "缆绳水手"], "#36ecd6", [
      bite("合钳", 123, 155),
      rush("破浪"),
      bolt("拖网", 92, "pull"),
      lance("沉锚索", 106, "pull"),
      sweep("巨锚横扫", 232, 204),
      ring("晚钟余波", 328)
    ], "港湾涨潮", "躲开锚索，钟声外环留有内圈空位"),
    pack(["盐棘螺", "雪翼鳐", "晶背蜥"], "#98e7ff", [
      pulse("盐刺", 142, "frost"),
      bolt("冰棱", 68, "frost"),
      rush("滑行", 311),
      sweep("寒潮吐息", 348, 72, "frost"),
      lance("冰川突进", 128, "rush"),
      quake("碎盐", 208, "frost")
    ], "六角盐牢", "寒霜使人减速，趁盐牢合拢前离开中心"),
    pack(["掘金鼹", "熔砂虫", "失控矿车"], "#ffac35", [
      bite("凿击", 132, 83, "push"),
      bolt("熔砂", 84, "mine"),
      rush("脱轨", 342),
      lance("贯岩钻", 140, "rush"),
      quake("爆破井", 190, "mine"),
      sweep("扬尘重砸", 266, 117, "push")
    ], "双轨爆破", "沿两轨之间移动，提防延迟爆破"),
    pack(["骨犬", "渡魂灯", "残骸骑士"], "#90ffb8", [
      rush("扑咬", 221),
      bolt("汲魂", 64, "leech"),
      bite("骨镰", 164, 187, "pull"),
      ring("忘川", 352),
      sweep("噬魂", 241, 165, "leech"),
      lance("勾魂桨", 103, "pull")
    ], "亡者渡河", "躲开吸血扇面，沿渡河咒的空隙横移"),
    pack(["炭火蝠", "炉心魔", "焚旗卫"], "#ff6031", [
      rush("飞火"),
      pulse("炉爆", 154, "mine"),
      bite("焰旗横扫", 156, 213),
      quake("加冕烈焰", 240, "mine"),
      sweep("灼金巨剑", 308, 142),
      lance("王旗冲锋", 157, "rush")
    ], "王冠火雨", "火雨按王冠尖角落下，冲锋后绕背"),
    pack(["书页怪", "墨水眼", "羽笔术士"], "#da95ff", [
      bite("截页", 142, 160),
      pulse("墨池", 170, "pull"),
      bolt("改写", 60, "drain"),
      lance("删节线", 79, "drain"),
      ring("禁书结界", 356),
      sweep("翻页", 317, 168, "push")
    ], "禁卷折页", "闪开直线以保留资源，远离两侧书页"),
    pack(["电爪鸦", "浮空线圈", "驭风精"], "#41caff", [
      rush("俯冲", 321),
      pulse("短路", 179, "drain"),
      bolt("逆风", 115, "push"),
      lance("雷影穿梭", 94, "rush"),
      lance("极电束", 175, "drain"),
      quake("风压", 286, "push")
    ], "镜像落雷", "双影沿交叉线放电，朝斜角闪避"),
    pack(["星砂虫", "蚀月兽", "悬星眼"], "#ffe359", [
      pulse("星尘", 122, "mine"),
      bite("月牙", 165, 224, "leech"),
      bolt("引力", 82, "pull"),
      quake("引力坍缩", 312, "pull"),
      ring("日食", 395),
      sweep("彗星扇", 388, 62, "mine")
    ], "行星连珠", "引力后贴近祭司，避开环形日食"),
    pack(["纸伞妖", "灯笼鬼", "狐面客"], "#ff638d", [
      pulse("开伞", 166, "push"),
      bolt("鬼火", 87, "mine"),
      rush("掠影", 299),
      sweep("扇舞", 223, 259),
      lance("飞花步", 112, "rush"),
      sweep("回风", 330, 108, "pull")
    ], "旧路重演", "回声追踪之前的脚步，持续移动"),
    pack(["齿轮蛛", "撞钟壳", "发条哨兵"], "#ffbd66", [
      rush("滚齿", 246),
      pulse("鸣震", 177, "frost"),
      bolt("校时", 72, "drain"),
      sweep("分针切割", 381, 83, "frost"),
      quake("停摆", 222, "drain"),
      lance("逆时回卷", 130, "pull")
    ], "第十三响", "钟面逐格引爆，先避开脚下的终响")
  ];
  function pattern(t, stage, tick, put) {
    const arc = (n, r, offset, size2) => {
      for (let i = 0; i < n; i++) {
        const a = offset + i * 2 * Math.PI / n;
        put(r * Math.cos(a), r * Math.sin(a), size2, 3 * i);
      }
    };
    switch (t) {
      case 0:
        for (let i = -3; i <= 3; i++) put(i * 107, i * 27, 72, 5 * (i + 3));
        break;
      case 1:
        arc(6, 147, 0, 71);
        put(0, 0, 90, 24);
        break;
      case 2:
        for (const s of [-1, 1]) for (let i = -2; i <= 2; i++) put(s * 117, 114 * i, 73, (i + 2) * 6);
        break;
      case 3:
        for (let i = -3; i <= 3; i++) put(i % 2 * 137, i * 99, 70, 4 * (3 - i));
        break;
      case 4:
        for (let i = -3; i <= 3; i++) put(i * 86, Math.abs(i % 2) * 126, 85, 5 * Math.abs(i));
        break;
      case 5:
        for (const s of [-1, 1]) for (let i = 0; i < 5; i++) put(s * (278 - 60 * i), i * 68 - 142, 64, 5 * i);
        break;
      case 6:
        for (let i = -2; i <= 2; i++) {
          put(i * 135, 0, 78, 0);
          if (i) put(0, i * 135, 78, 12);
        }
        break;
      case 7:
        arc(7, 185, tick * 0.04, 75);
        put(0, 0, 90, 8);
        break;
      case 8:
        put(0, 0, 106, 0);
        break;
      case 9:
        arc(12, 242, -Math.PI / 2, 68);
        put(0, 0, 112, 12);
        break;
    }
    if (stage === 2 && t !== 8) put(0, 0, 84, 41);
  }

  // src/data/tides.ts
  var tides = [
    ["惊雷", "命中弹射至附近一敌，造成 55% 伤害", "#8fe7ff"],
    ["葬火", "击杀引爆尸骸，造成其生命上限 32% 的伤害", "#ff9966"],
    ["碎冰", "每第四次命中释放冰环，冻结杂兵并伤害周围敌人", "#98bbff"],
    ["蚀刻", "每次命中永久削弱目标，最多增伤 50%", "#e6abff"],
    ["潮汐", "暴击削减所有技能 0.5 秒冷却", "#ffda7c"],
    ["夺魂", "每五次命中回复 5% 生命并充能 15 点", "#80f4b1"],
    ["猎鲸", "对领主和精英增伤 35%", "#ffcd97"],
    ["余烬", "对生命低于 40% 的目标伤害翻倍", "#ff8866"],
    ["天坠", "重击与空中攻击造成双倍伤害", "#8ceaff"]
  ];
  var elites = ["", "雷狱", "吸血", "结晶", "狂怒"];
  var aura = ["", "#bb99ff", "#ff6572", "#78efff", "#ffae49"];

  // src/render/palette.ts
  var c = { bg: "#0b0e14", tile: "#141a24", grid: "#1e2735", ice: "#7de3ff", gold: "#dcb985", light: "#fff3d6", dim: "#929bb6", violet: "#b590ff", white: "#ecffff", night: "#070918", dark: "#100f24", shade: "#04041199", line: "#645c88", azure: "#4fa8ff" };

  // src/render/draw.ts
  var canvas = document.querySelector("canvas");
  var ctx = canvas.getContext("2d", { alpha: false });
  var g = ctx;
  function layer(w, h, paint) {
    const el = document.createElement("canvas");
    el.width = w;
    el.height = h;
    const prev = g;
    g = el.getContext("2d");
    paint();
    g = prev;
    return el;
  }
  var tau = Math.PI * 2;
  function ellipse(x, y, w, h, color, stroke = 0) {
    g.beginPath();
    g.ellipse(x, y, w, h, 0, 0, tau);
    if (stroke) {
      g.strokeStyle = color;
      g.lineWidth = stroke;
      g.stroke();
    } else {
      g.fillStyle = color;
      g.fill();
    }
  }
  function poly(color, ...xy) {
    g.beginPath();
    g.moveTo(xy[0], xy[1]);
    for (let i = 2; i < xy.length; i += 2) g.lineTo(xy[i], xy[i + 1]);
    g.closePath();
    g.fillStyle = color;
    g.fill();
  }
  function line(x, y, u, v, color, w = 1) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(u, v);
    g.strokeStyle = color;
    g.lineWidth = w;
    g.stroke();
  }
  function diamond(x, y, w, h, color) {
    g.beginPath();
    g.moveTo(x - w, y);
    g.lineTo(x, y - h);
    g.lineTo(x + w, y);
    g.lineTo(x, y + h);
    g.closePath();
    g.fillStyle = color;
    g.fill();
  }
  function glow(x, y, r, color) {
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, color);
    grad.addColorStop(1, color.slice(0, 7) + "00");
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function label(t, x, y, size2, color = c.light, align = "center", family = "Microsoft YaHei", weight = 500) {
    const outline = g === ctx && size2 >= 13 && color !== "#06071b";
    g.font = weight + " " + size2 + 'px "' + family + '",sans-serif';
    g.fillStyle = color;
    g.textAlign = align;
    g.textBaseline = "middle";
    if (outline) {
      g.save();
      g.lineJoin = "round";
      g.lineWidth = 3;
      g.strokeStyle = "#090818e6";
      g.strokeText(t, x, y);
      g.restore();
    }
    g.fillText(t, x, y);
  }

  // src/data/skills.ts
  function skill(name, windup, active, recovery, multiplier, shape, range, angle, stop, push, color, cd = 0, hits = 1, step2 = 0) {
    return { name, windup, active, recovery, multiplier, shape, range, angle, stop, push, color, cd, hits, step: step2 };
  }
  var ice = "#67edff";
  var gold2 = "#ffc071";
  var purple = "#bd87ff";
  var jade = "#57ffcd";
  var chain = [
    skill("横斩", 5, 3, 8, 1, "arc", 148, 155, 4, 3, ice, 0, 1, 15),
    skill("回旋斩", 6, 4, 9, 1.15, "arc", 162, 280, 5, 4, ice, 0, 1, 18),
    skill("上挑", 7, 4, 12, 1.3, "rect", 175, 145, 6, 2, jade, 0, 1, 16),
    skill("裂地斩", 9, 5, 16, 1.75, "circle", 196, 360, 8, 11, gold2, 0, 1, 22),
    skill("蓄力斩", 10, 6, 16, 1.8, "arc", 214, 205, 7, 12, gold2, 0, 1, 48),
    skill("月弧剑气", 8, 16, 8, 1.5, "rect", 512, 146, 3, 5, ice, 150),
    skill("燕返", 5, 23, 8, 0.8, "circle", 136, 360, 3, 1.4, purple, 300, 3),
    skill("升龙斩", 5, 5, 10, 1.9, "circle", 156, 360, 6, 2, jade, 220, 1, 35),
    skill("后撤斩", 3, 4, 12, 1.2, "arc", 210, 185, 5, 7, purple, 240),
    skill("五连绝影", 8, 21, 15, 1.1, "circle", 305, 360, 3, 1, gold2, 0, 5),
    skill("凌空斩", 3, 4, 6, 0.9, "circle", 172, 360, 3, 1, jade),
    skill("追月斩", 3, 4, 6, 0.9, "circle", 185, 360, 4, 1, ice),
    skill("坠星", 4, 5, 14, 1.6, "circle", 214, 360, 8, 14, gold2),
    skill("突进斩", 4, 6, 9, 1.4, "rect", 125, 125, 5, 5, ice, 180),
    skill("千刃", 12, 67, 16, 0.7, "circle", 900, 360, 2, 0.5, purple, 0, 12),
    skill("一闪", 3, 3, 15, 4.2, "rect", 320, 165, 8, 14, gold2)
  ];
  var rules = {
    hp: 120,
    attack: 11,
    crit: 0.05,
    critBonus: 1.5,
    launch: 28,
    stun: 9,
    grace: 6,
    thresholds: [0, 25, 60, 110, 180, 260],
    ranks: ["D", "C", "B", "A", "S", "SS"],
    bonus: [0, 0.06, 0.12, 0.2, 0.3, 0.42],
    loot: [0, 5, 10, 18, 28, 45],
    goal: 10,
    respawn: 68,
    spawn: [[116, 0], [-205, -102], [250, -180], [-290, 108], [330, 98], [-365, -223]],
    ghost: { hp: 26, speed: 1.85, damage: 6, reach: 105, windup: 34, cool: 68, angle: 110, limit: 3 },
    names: ["游魂", "裂甲卫", "烬冠领主"],
    maxHp: [26, 96, 620],
    armor: [0, 48, 140],
    radius: [1, 1.22, 1.8],
    speed: [1.85, 1.53, 2.15],
    breakTime: [0, 95, 180],
    charge: 40,
    bossMoves: [
      { name: "烬爪", shape: "arc", range: 212, angle: 150, wind: 32, damage: 18 },
      { name: "碎星冲", shape: "rect", range: 405, angle: 116, wind: 38, damage: 20 },
      { name: "焚地", shape: "circle", range: 236, angle: 360, wind: 52, damage: 25 }
    ],
    prompt: "按住 J 连斩   ·   R 挑空后接 J J K   ·   H 查看招式",
    attackLabel: "四连斩",
    enemy: "游魂",
    kills: "击破",
    wave: "波次",
    retry: "按 Enter 重新挑战",
    dead: "挑战结束",
    hit: "连击",
    ready: "试炼达成",
    bonusLabel: "伤害",
    bar: ["连斩", "蓄力", "剑气", "燕返", "升龙", "绝影", "千刃"],
    keys: ["J", "K", "Q", "E", "R", "F", "V"],
    help: [
      ["J  连按或按住", "横斩 → 回旋 → 上挑 → 裂地。命中后可提前接技能。"],
      ["K  按下再松开", "轻点重斩，按住至金光闪耀再松开，重创敌人架势。"],
      ["Q  月弧剑气", "向前放出穿透剑波。移动时按住 Shift 辅助瞄准。"],
      ["E  燕返", "连续三次穿袭。也可输入 ↓ ↘ → + J。"],
      ["R  升龙斩", "命中后按 J J K 空中追击。也可输入 → ↓ ↘ + J。"],
      ["F  五连绝影", "命中攒满五颗星，近身发动五连斩，最后一击挑空。"],
      ["V  千刃", "锋锐满 100 后可发动。时停十二斩，每段航线一次。"],
      ["空格  闪避", "红区出手瞬间闪避，进入时缓。此时按 J 触发一闪。"],
      ["方向秘技", "同方向双击接 J 突进。↓ ↙ ← + K 后撤反击。"],
      ["破防", "击空金色架势条，敌人会停手并额外承受 50% 伤害。"]
    ]
  };

  // src/data/balance.ts
  var cfg = {
    hz: 60,
    catchUp: 3,
    w: 2400,
    h: 1800,
    projection: 0.7,
    deadX: 80,
    deadY: 60,
    lead: 40,
    speed: 5,
    dashFrames: 12,
    invincible: 8,
    distance: 168,
    charges: 2,
    recharge: 66,
    buffer: 8,
    history: 24,
    offset: 110,
    margin: 125,
    north: 265,
    south: 160,
    trail: 12,
    seed: 9271
  };
  var keys = ["KeyW", "KeyA", "KeyS", "KeyD", "Space", "KeyJ", "KeyK", "KeyQ", "KeyE", "KeyR", "KeyF", "KeyV", "ShiftLeft", "Digit1", "Digit2", "Tab", "KeyT", "KeyI", "KeyM", "KeyL"];
  var ui = { zone: "裂隙试炼", title: "裂 隙 回 响", sub: "R I F T   E C H O E S", hero: "裂空者", dash: "疾风步", move: "移动", dodge: "闪避", pause: "暂停", resume: "按 ESC 继续", safe: "无敌", fps: "性能", rest: "已暂停" };

  // src/entities/player.ts
  var clamp = (x, min, max) => Math.max(min, Math.min(x, max));
  var mix = (a, b, t) => a + (b - a) * t;
  var Player = class {
    constructor() {
      this.floor = 0;
      this.vz = 0;
      this.falling = false;
      this.landed = 0;
      this.jumped = false;
      this.drop = false;
      this.grace = 0;
      this.x = cfg.w / 2;
      this.y = cfg.h / 2;
      this.z = 0;
      this.px = this.x;
      this.py = this.y;
      this.pz = 0;
      this.cx = this.x;
      this.cy = this.y * cfg.projection - cfg.offset;
      this.pcx = this.cx;
      this.pcy = this.cy;
      this.dx = 1;
      this.dy = 0;
      this.face = 1;
      this.moving = false;
      this.stride = 0;
      this.sprint = 0;
      this.dash = 0;
      this.immune = false;
      this.charges = cfg.charges;
      this.cool = 0;
      this.trail = Array.from({ length: cfg.trail }, () => ({ x: 0, y: 0, z: 0, face: 1, age: 0 }));
    }
    enter(atlas) {
      this.atlas = atlas;
      this.x = this.px = atlas.target.x;
      this.y = this.py = atlas.target.y;
      this.cx = this.pcx = this.x;
      this.cy = this.pcy = this.y * cfg.projection - cfg.offset;
    }
    get height() {
      return Math.max(0, this.z - this.floor);
    }
    canStand(x, y) {
      const a = this.atlas;
      return a.valid(x, y) || !a.active && this.z >= 168 && a.terraces.support(x, y, 168) === 168;
    }
    jump() {
      this.falling = true;
      this.vz = 11.4;
      this.jumped = true;
      this.drop = false;
      this.grace = 0;
      if (this.atlas?.auto) {
        this.atlas.auto = this.atlas.follow = false;
        this.atlas.pinned = null;
      }
    }
    // One-way decks catch descending feet, leaving the ground lane open below.
    gravity(k2, canJump) {
      const a = this.atlas;
      this.jumped = false;
      if (this.landed) this.landed--;
      if (this.grace) this.grace--;
      const ground = !a || a.valid(this.x, this.y);
      if (canJump && (!this.falling || this.grace) && k2.take(19)) {
        if (k2.down[12] && this.floor && ground) {
          this.drop = true;
          this.falling = true;
          this.vz = -3;
          this.grace = 0;
        } else if (!k2.down[12] || !this.floor) this.jump();
      }
      if (a?.auto && ground && this.floor > 0) {
        this.drop = true;
        this.falling = true;
      }
      const under = this.drop ? 0 : a?.terraces.support(this.x, this.y, this.z + 0.01) ?? 0;
      if (!this.falling && this.floor > under) {
        this.falling = true;
        this.grace = 5;
        this.vz = 0;
      }
      if (!this.falling) {
        this.z = this.floor;
        return;
      }
      this.vz -= 0.54;
      this.z += this.vz;
      if (this.vz <= 0 && this.z <= under) {
        this.z = this.floor = under;
        this.vz = 0;
        this.falling = this.drop = false;
        this.landed = 7;
        this.grace = 0;
      } else if (this.floor > under) this.floor = under;
    }
    move(x, y) {
      const map = this.atlas;
      if (!map) {
        this.x = clamp(this.x + x, cfg.margin, cfg.w - cfg.margin);
        this.y = clamp(this.y + y, cfg.north, cfg.h - cfg.south);
        return;
      }
      if (this.canStand(this.x + x, this.y)) this.x += x;
      if (this.canStand(this.x, this.y + y)) this.y += y;
    }
    slide(angle, distance) {
      this.move(Math.cos(angle) * distance, Math.sin(angle) * distance);
    }
    step(k2, moveScale = 1, canJump = true) {
      this.px = this.x;
      this.py = this.y;
      this.pz = this.z;
      this.pcx = this.cx;
      this.pcy = this.cy;
      for (const g2 of this.trail) if (g2.age) g2.age--;
      if (this.cool && !--this.cool && ++this.charges < cfg.charges) this.cool = cfg.recharge;
      let vx = k2.x, vy = k2.y;
      if (this.atlas?.auto) {
        if (vx || vy || this.atlas.active) {
          this.atlas.auto = this.atlas.follow = false;
          this.atlas.pinned = null;
        } else {
          const bridge = this.atlas.terraces.crossing(this.x, this.y);
          if (bridge && !this.atlas.valid(this.x, this.y)) {
            const t = this.atlas.target;
            const goB = bridge.vertical ? t.y > bridge.y : t.x > bridge.x;
            vx = bridge.vertical ? bridge.x - this.x : goB ? 100 : -100;
            vy = bridge.vertical ? goB ? 100 : -100 : bridge.y - this.y;
          } else {
            const cell = this.atlas.waypoint(this.x, this.y);
            vx = cell % cols * tile + 50 - this.x;
            vy = Math.floor(cell / cols) * tile + 50 - this.y;
          }
        }
      }
      const len = Math.hypot(vx, vy);
      this.moving = !!len;
      if (!this.dash && len) {
        this.dx = vx / len;
        this.dy = vy / len;
        if (Math.abs(vx) > 0.1) this.face = Math.sign(vx);
      }
      if (moveScale && !this.dash && this.charges && k2.take(4)) {
        this.dash = cfg.dashFrames;
        this.charges--;
        this.cool || (this.cool = cfg.recharge);
      }
      this.immune = this.dash > cfg.dashFrames - cfg.invincible;
      const sprint = this.atlas && !this.atlas.auto && !this.falling && !this.dash && moveScale >= 1 && len && k2.down[12] && k2.until[19] <= k2.frame;
      this.sprint = mix(this.sprint, sprint ? 1 : 0, sprint ? 0.095 : 0.26);
      let speed = len ? cfg.speed * moveScale * (1 + 0.38 * this.sprint) : 0;
      if (this.atlas?.auto) speed = Math.min(len, speed * 1.25);
      if (this.dash) {
        const g2 = this.trail[k2.frame % cfg.trail];
        g2.x = this.x;
        g2.y = this.y;
        g2.z = this.z;
        g2.face = this.face;
        g2.age = cfg.trail;
        speed = cfg.distance * (2 * this.dash - 1) / cfg.dashFrames ** 2;
        this.dash--;
      } else if (len) this.stride += 0.29;
      this.move(this.dx * speed, this.dy * speed);
      this.gravity(k2, canJump && !this.dash && moveScale > 0);
      const tx = this.x + this.dx * cfg.lead, ty = this.y * cfg.projection + this.dy * cfg.lead - cfg.offset - this.floor - this.height * 0.34;
      this.cx = clamp(mix(this.cx, clamp(this.cx, tx - cfg.deadX, tx + cfg.deadX), 0.2), 640, (this.atlas ? world : cfg.w) - 640);
      this.cy = clamp(mix(this.cy, clamp(this.cy, ty - cfg.deadY, ty + cfg.deadY), 0.2), Math.max(360, this.y * cfg.projection - this.floor - 212), (this.atlas ? world : cfg.h) * cfg.projection - 360);
    }
  };

  // src/data/realm.ts
  var classes = [
    { name: "裂空者", tint: "#7de3ff", resource: "锋锐", intro: "用燕返穿过敌群，在空中追斩。暴击额外获得一颗连击星。", skills: ["连斩", "蓄力", "剑气", "燕返", "升龙", "绝影", "千刃"], paths: [
      ["夜行", "暴击后立刻削减所有冷却 0.5 秒，暴击率 +15%"],
      ["天隼", "升龙冷却减半，空中命中必定暴击，落地重击伤害 +60%"],
      ["断岳", "重击蓄力时间减半，满蓄必定暴击，重击额外削减 40 架势"],
      ["剑雨", "Q 化为三段贯穿剑雨，冷却减半，单段伤害降低 40%"],
      ["血契", "K 消耗当前生命 10%，伤害翻倍，F 每次命中恢复 3% 生命"],
      ["折光", "E 增至五段，最后一段命中刷新 Q 并获得一层闪避"]
    ] },
    { name: "雷语者", tint: "#d59bff", resource: "法力", intro: "远程普攻。Q 火、E 冰、R 雷刻下符文，F 引爆两枚以上符文。", skills: ["电弧", "陨火", "火矛", "霜环", "天雷", "裂变", "雷暴"], paths: [
      ["火葬", "火矛和陨火附加三层灼印，五层炸裂造成 350% 伤害"],
      ["永冬", "霜环冻结普通敌人，冻结与破防时再增伤 80%"],
      ["天象", "天雷连击三次，引爆三种不同符文时立即刷新全部冷却"],
      ["磁暴", "每次普攻命中追加一枚雷符，F 命中会麻痹普通敌人"],
      ["蒸腾", "Q 附加两层灼印，E 消耗全部灼印，每层追加 150% 伤害"],
      ["星落", "K 变为四次陨石轰击，半径扩大，蓄力加成分摊至四击"]
    ] },
    { name: "磐石", tint: "#ffc178", resource: "怒气", intro: "护甲和生命更高。按下 K 的前 12 帧格挡，格挡后 J 反击。受击积怒。", skills: ["盾击", "格挡", "震波", "盾冲", "震地", "山崩", "铁壁"], paths: [
      ["镜甲", "格挡回复 12% 生命，反击无视距离并命中整片战场"],
      ["怒焰", "怒气越高，伤害越高，满怒时增伤 90%，但承伤增加 15%"],
      ["壁垒", "护甲的 15% 转为攻击力，格挡或破防获得 20% 最大生命护盾"],
      ["攻城", "E 每击额外破架 25，命中已破防敌人时立即刷新 R"],
      ["震源", "R 产生四轮余震，击中时积累额外怒气，冷却延长"],
      ["熔盾", "普攻击中获得 2% 生命上限的护盾，K 燃尽护盾追加伤害"]
    ] }
  ];
  var missions = [
    ["海雾港", "迟到的钟声", "码头的钟已沉海七年。今夜它响了，送信人却只留下半张海图。", "守钟人"],
    ["沉盐栈桥", "拾盐者", "循盐迹找到失事的邮船。船上装着从人们梦中被偷走的名字。", "霜鳞"],
    ["琥珀矿井", "无名工契", "矿工用名字换取永生。撕毁督工手中的契约，取回第一枚钟芯。", "赤铜督工"],
    ["白骨渡", "无人撑船", "渡船认出了你，却喊出另一个人的名字。去河心寻找失散的船夫。", "溺王"],
    ["烬火王庭", "灰烬遗嘱", "国王自愿交出名字以平息海潮。夺回王冠中的第二枚钟芯。", "烬冠领主"],
    ["倒悬书库", "缺失的一页", "记录钟声的书页被倒着誊写。找到抄写员，查清谁在改写历史。", "藏页者"],
    ["蓝焰天台", "两次日落", "天文学家看见了另一个明天。熄灭蓝焰，切断裂隙的光源。", "双影"],
    ["沉星祭坛", "最后的船票", "最后一张船票签着你的名字。将第三枚钟芯从祭坛取下。", "星祭司"],
    ["逆流长街", "归途", "那名送信人正是昨日的你。穿过逆流，敲响通往海底的门。", "回声使者"],
    ["零时钟楼", "第十三响", "把三枚钟芯装回钟楼。在第十三响之前，击碎吞噬名字的回声。", "无名之潮"]
  ];
  var ending = "第十三响没有到来。海面升起几千盏灯，每一盏都念出一个归人的名字。你把最后一封信塞进自家门缝，信封上终于有了落款。";
  var hazards = [["平静", "无额外危险"], ["凶潮", "敌人移速 +30%，伤害 +20%"], ["裂火", "周期出现延迟爆炸的火池"], ["坚壳", "敌人生命与架势 +35%"], ["极夜", "敌人攻击间隔缩短 35%，药剂仅 1 瓶"]];
  var tasks = [
    ["试刀", "击败 10 名敌人", "kills", 10, 100],
    ["余烬", "首次击败首领", "boss", 1, 140],
    ["回响学徒", "装备 3 次战利品", "equip", 3, 120],
    ["凌空", "空中攻击命中 12 次", "air", 12, 160],
    ["锻炉之心", "完成 3 次打造", "forge", 3, 280],
    ["一线生机", "完美闪避或格挡 3 次", "dodge", 3, 240],
    ["猎鲸", "打破 8 次架势", "break", 8, 230],
    ["连星", "一次连击达到 35 段", "combo", 35, 320],
    ["危险航线", "完成 3 场加险航行", "risk", 3, 450],
    ["藏品", "获得 3 件传奇", "legend", 3, 500],
    ["归港", "通关全部十章", "chapter", 10, 900],
    ["深海来信", "完成深海第 5 层", "depth", 5, 1400]
  ];
  var slots = ["武器", "副手", "头盔", "护甲", "戒指", "护符"];
  var bases = [
    ["星铁剑", "引雷杖", "断潮锤"],
    ["琉璃镜", "铜盾", "风羽刃"],
    ["雾冠", "银盔", "星纱兜帽"],
    ["鲸骨甲", "织火衣", "夜幕铠"],
    ["月牙戒", "盐晶环", "血珀戒"],
    ["潮汐坠", "渡鸦符", "灯塔石"]
  ];
  var rarities = ["普通", "精良", "稀有", "传奇"];
  var colors = ["#d2dbea", "#72bdff", "#ffda73", "#ff995e"];
  var legends = [
    ["回声铸刃", "普攻第四段额外触发两次斩击"],
    ["潮镜", "完美闪避与格挡重置三个技能冷却"],
    ["星落", "每次终结额外留下 2 颗星或 1 枚符文"],
    ["不熄甲", "每章首次致命伤害改为恢复半血"],
    ["赤月", "暴击吸取 8% 伤害为生命"],
    ["钟摆", "终极技每段航线可再次施放，仍需满资源"]
  ];
  var tags = ["普攻", "重击", "剑波", "突袭", "升空", "终结", "终极", "反击"];
  var group = [0, 0, 0, 0, 1, 2, 3, 4, 3, 5, 4, 4, 4, 3, 6, 7];
  var gems = [
    ["空槽", "没有辅助"],
    ["复奏", "多命中一次，每击伤害降低 25%"],
    ["散射", "扩大 40% 范围与宽度，伤害降低 10%"],
    ["嗜血", "命中回复 3% 伤害的生命"],
    ["碎岩", "架势伤害翻倍"],
    ["处决", "目标生命低于 35% 时伤害翻倍"],
    ["急速", "起手与收招缩短 30%，伤害降低 12%"],
    ["蓄能", "命中多获得 5 资源"],
    ["震荡", "暴击时重置闪避充能"],
    ["寒狱", "命中减速 1 秒"],
    ["穿心", "暴击率 +18%，暴击倍率降低 20 个百分点"],
    ["焚印", "命中叠一层灼印，五层引爆"]
  ];
  var routes = [
    ["锋刃", "普攻", "暴击", "攻势", "暴伤", "命中回血", "锋芒", "双刃", "暴击率 +24%，最大生命降低 18%"],
    ["风行", "移速", "突袭", "冷却", "升空", "闪避恢复", "轻羽", "凌云", "空中追击与突袭伤害 +85%，普攻伤害降低 25%"],
    ["山岳", "护甲", "生命", "格挡率", "减伤", "破架", "铁骨", "磐心", "护甲翻倍，移速降低 12%"],
    ["星火", "剑波", "资源", "终极", "终结", "技能", "燃魂", "极昼", "终结额外命中两次，普攻不再积累资源"],
    ["潮汐", "重击", "破架", "破防增伤", "范围", "反击", "狂澜", "巨力", "重击全周覆盖，技能冷却增加 25%"],
    ["归航", "金币", "寻宝", "经验", "击杀回复", "首领", "宝库", "赌徒", "掉落稀有度 +65%，受到的伤害增加 20%"]
  ];
  var attr = { 攻击: 3, 生命: 18, 护甲: 15, 攻势: 8, 暴击: 4, 暴伤: 14, 移速: 5, 冷却: 5, 范围: 6, 资源: 14, 命中回血: 1, 击杀回复: 5, 减伤: 4, 格挡率: 5, 闪避恢复: 10, 破架: 18, 破防增伤: 20, 技能: 10, 金币: 14, 经验: 12, 寻宝: 14, 首领: 13, 普攻: 12, 重击: 18, 剑波: 18, 突袭: 18, 升空: 18, 终结: 18, 终极: 18, 反击: 24 };
  var flats = ["攻击", "生命", "护甲", "命中回血", "击杀回复"];
  var pair = ["暴击", "护甲", "破架", "暴伤", "暴伤", "暴击", "闪避恢复", "技能", "破架", "终极", "生命", "金币", "护甲", "反击", "移速", "破防增伤", "首领", "冷却", "寻宝", "金币", "经验", "攻势", "命中回血", "破架", "范围", "移速", "暴伤", "资源", "首领", "格挡率"];
  var affixes = Object.keys(attr).flatMap((stat, i) => [
    { stat, side: 0, bonus: "", name: ["烈日", "深海", "苍白", "雷鸣", "幽夜"][i % 5] + "之" + stat },
    { stat, side: 1, bonus: pair[i], name: ["远航", "星火", "新月", "余震", "巡礼"][i % 5] + "·" + stat }
  ]);
  var innate = ["攻击", "剑波", "重击", "暴击", "护甲", "突袭", "冷却", "格挡率", "资源", "生命", "技能", "减伤", "暴伤", "寻宝", "命中回血", "终结", "升空", "首领"];
  var forks = [
    ["避风灯塔", "生命回满，额外获得 2 瓶药剂。", "献祭航灯", "失去当前生命的 30%，本章伤害提高 25%。", "走私码头", "额外获得一件精良以上装备，下一段敌人移速提高 35%。"],
    ["铸钟工坊", "获得 8 星砂和本章等级 × 10 金币。", "覆霜峡湾", "本章所有命中附加减速。", "深井祭台", "本章暴击率 +20%，承受的伤害提高 20%。"],
    ["守夜人的盾", "获得相当于最大生命 60% 的护盾。", "失名者之剑", "本章对破防目标伤害翻倍。", "海妖赌约", "额外获得一件稀有以上装备，首领战中持续出现火池。"]
  ];

  // src/render/mesh.ts
  var mesh = { "body0": [[0, 0, 8, 6.47, 0, 6.47, 10.46, 0, 2.47, 10.46, 0, -2.47, 6.47, 0, -6.47, 0, 0, -8, -6.47, 0, -6.47, -10.46, 0, -2.47, -10.46, 0, 2.47, -6.47, 0, 6.47, 0, 10, 7, 5.29, 10, 5.66, 8.56, 10, 2.16, 8.56, 10, -2.16, 5.29, 10, -5.66, 0, 10, -7, -5.29, 10, -5.66, -8.56, 10, -2.16, -8.56, 10, 2.16, -5.29, 10, 5.66, 0, 21, 9, 7.64, 21, 7.28, 12.36, 21, 2.78, 12.36, 21, -2.78, 7.64, 21, -7.28, 0, 21, -9, -7.64, 21, -7.28, -12.36, 21, -2.78, -12.36, 21, 2.78, -7.64, 21, 7.28, 0, 31, 10, 8.82, 31, 8.09, 14.27, 31, 3.09, 14.27, 31, -3.09, 8.82, 31, -8.09, 0, 31, -10, -8.82, 31, -8.09, -14.27, 31, -3.09, -14.27, 31, 3.09, -8.82, 31, 8.09, 0, 38, 7, 6.47, 38, 5.66, 10.46, 38, 2.16, 10.46, 38, -2.16, 6.47, 38, -5.66, 0, 38, -7, -6.47, 38, -5.66, -10.46, 38, -2.16, -10.46, 38, 2.16, -6.47, 38, 5.66, 0, 41, 6, 3.53, 41, 4.85, 5.71, 41, 1.85, 5.71, 41, -1.85, 3.53, 41, -4.85, 0, 41, -6, -3.53, 41, -4.85, -5.71, 41, -1.85, -5.71, 41, 1.85, -3.53, 41, 4.85, 0, 37, 5, 2.94, 37, 4.05, 4.76, 37, 1.55, 4.76, 37, -1.55, 2.94, 37, -4.05, 0, 37, -5, -2.94, 37, -4.05, -4.76, 37, -1.55, -4.76, 37, 1.55, -2.94, 37, 4.05, 0, 48, 5, 2.35, 48, 4.05, 3.8, 48, 1.55, 3.8, 48, -1.55, 2.35, 48, -4.05, 0, 48, -5, -2.35, 48, -4.05, -3.8, 48, -1.55, -3.8, 48, 1.55, -2.35, 48, 4.05, 0, 35, 9, 5.88, 35, 7.28, 9.51, 35, 2.78, 9.51, 35, -2.78, 5.88, 35, -7.28, 0, 35, -9, -5.88, 35, -7.28, -9.51, 35, -2.78, -9.51, 35, 2.78, -5.88, 35, 7.28, 0, 39, 10, 8.82, 39, 8.09, 14.27, 39, 3.09, 14.27, 39, -3.09, 8.82, 39, -8.09, 0, 39, -10, -8.82, 39, -8.09, -14.27, 39, -3.09, -14.27, 39, 3.09, -8.82, 39, 8.09, 0, 44, 8, 5.88, 44, 6.47, 9.51, 44, 2.47, 9.51, 44, -2.47, 5.88, 44, -6.47, 0, 44, -8, -5.88, 44, -6.47, -9.51, 44, -2.47, -9.51, 44, 2.47, -5.88, 44, 6.47, 0, 42, 6, 3.53, 42, 4.85, 5.71, 42, 1.85, 5.71, 42, -1.85, 3.53, 42, -4.85, 0, 42, -6, -3.53, 42, -4.85, -5.71, 42, -1.85, -5.71, 42, 1.85, -3.53, 42, 4.85, -0.3, 33, 11, -9, 37, 8, -15, 31, 4, -12, 23, 7, -3, 21, 10, -0.3, 33, 8, -9, 37, 5, -15, 31, 1, -12, 23, 4, -3, 21, 7, -0.4, 31, 11.6, -11, 36, 8.8, -9, 33, 9.6, -0.5, 28, 11.5, -0.4, 31, 10.95, -11, 36, 8.15, -9, 33, 8.95, -0.5, 28, 10.85, -4, 22, 10.3, -11, 24, 8, -12, 26, 7.7, -4, 22, 9.65, -11, 24, 7.35, -12, 26, 7.05, 0, 8, 8.8, -10, 11, 5.3, -10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, -10, 11, 4, -10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, -10, 15, 5.3, -10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, -10, 15, 4, -10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, -10, 19, 5.3, -10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, -10, 19, 4, -10, 22, 4.5, 0, 19.5, 8.1, -6, 4, 7, -12, 6, 3, -17, -11, 4, -9, -6, 8, -6, 4, 5, -12, 6, 1, -17, -11, 2, -9, -6, 6, 0.3, 33, 11, 9, 37, 8, 15, 31, 4, 12, 23, 7, 3, 21, 10, 0.3, 33, 8, 9, 37, 5, 15, 31, 1, 12, 23, 4, 3, 21, 7, 0.4, 31, 11.6, 11, 36, 8.8, 9, 33, 9.6, 0.5, 28, 11.5, 0.4, 31, 10.95, 11, 36, 8.15, 9, 33, 8.95, 0.5, 28, 10.85, 4, 22, 10.3, 11, 24, 8, 12, 26, 7.7, 4, 22, 9.65, 11, 24, 7.35, 12, 26, 7.05, 0, 8, 8.8, 10, 11, 5.3, 10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, 10, 11, 4, 10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, 10, 15, 5.3, 10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, 10, 15, 4, 10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, 10, 19, 5.3, 10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, 10, 19, 4, 10, 22, 4.5, 0, 19.5, 8.1, 6, 4, 7, 12, 6, 3, 17, -11, 4, 9, -6, 8, 6, 4, 5, 12, 6, 1, 17, -11, 2, 9, -6, 6, 0, 1, 9, 7.05, 1, 7.28, 11.41, 1, 2.78, 11.41, 1, -2.78, 7.05, 1, -7.28, 0, 1, -9, -7.05, 1, -7.28, -11.41, 1, -2.78, -11.41, 1, 2.78, -7.05, 1, 7.28, 0, 7, 9, 7.05, 7, 7.28, 11.41, 7, 2.78, 11.41, 7, -2.78, 7.05, 7, -7.28, 0, 7, -9, -7.05, 7, -7.28, -11.41, 7, -2.78, -11.41, 7, 2.78, -7.05, 7, 7.28, 0, 1, 9.3, 7.23, 1, 7.52, 11.7, 1, 2.87, 11.7, 1, -2.87, 7.23, 1, -7.52, 0, 1, -9.3, -7.23, 1, -7.52, -11.7, 1, -2.87, -11.7, 1, 2.87, -7.23, 1, 7.52, 0, 2, 9.3, 7.23, 2, 7.52, 11.7, 2, 2.87, 11.7, 2, -2.87, 7.23, 2, -7.52, 0, 2, -9.3, -7.23, 2, -7.52, -11.7, 2, -2.87, -11.7, 2, 2.87, -7.23, 2, 7.52, 0, 0, 9.1, 0.1, 0, 9, 0, 0, 8.9, -0.1, 0, 9, 0, 4, 11, 4, 4, 9, 0, 4, 7, -4, 4, 9, 0, 8, 9.1, 0.1, 8, 9, 0, 8, 8.9, -0.1, 8, 9, 0, 2, 11.1, 0.1, 2, 11, 0, 2, 10.9, -0.1, 2, 11, 0, 4, 12, 2, 4, 11, 0, 4, 10, -2, 4, 11, 0, 6, 11.1, 0.1, 6, 11, 0, 6, 10.9, -0.1, 6, 11], [0, 11, 10, 15, 1, 12, 11, 15, 3, 12, 2, 15, 4, 13, 3, 15, 5, 14, 4, 15, 5, 16, 15, 15, 6, 17, 16, 15, 8, 17, 7, 15, 9, 18, 8, 15, 0, 19, 9, 15, 11, 20, 10, 15, 12, 21, 11, 15, 13, 22, 12, 15, 13, 24, 23, 15, 14, 25, 24, 15, 16, 25, 15, 15, 17, 26, 16, 15, 18, 27, 17, 15, 18, 29, 28, 15, 19, 20, 29, 15, 21, 30, 20, 15, 22, 31, 21, 15, 23, 32, 22, 15, 23, 34, 33, 15, 24, 35, 34, 15, 26, 35, 25, 15, 27, 36, 26, 15, 28, 37, 27, 15, 28, 39, 38, 15, 29, 30, 39, 15, 30, 41, 40, 15, 31, 42, 41, 15, 33, 42, 32, 15, 34, 43, 33, 15, 35, 44, 34, 15, 35, 46, 45, 15, 36, 47, 46, 15, 38, 47, 37, 15, 39, 48, 38, 15, 30, 49, 39, 15, 40, 51, 50, 15, 41, 52, 51, 15, 43, 52, 42, 15, 44, 53, 43, 15, 45, 54, 44, 15, 45, 56, 55, 15, 46, 57, 56, 15, 48, 57, 47, 15, 49, 58, 48, 15, 40, 59, 49, 15, 1, 0, 4, 15, 53, 55, 57, 15, 60, 71, 70, 5, 61, 72, 71, 5, 63, 72, 62, 5, 64, 73, 63, 5, 65, 74, 64, 5, 65, 76, 75, 5, 66, 77, 76, 5, 68, 77, 67, 5, 69, 78, 68, 5, 60, 79, 69, 5, 66, 62, 60, 5, 77, 78, 73, 5, 81, 90, 80, 3, 82, 91, 81, 3, 83, 92, 82, 3, 83, 94, 93, 3, 84, 95, 94, 3, 86, 95, 85, 3, 87, 96, 86, 3, 88, 97, 87, 3, 88, 99, 98, 3, 89, 90, 99, 3, 90, 101, 100, 3, 91, 102, 101, 3, 93, 102, 92, 3, 94, 103, 93, 3, 95, 104, 94, 3, 95, 106, 105, 3, 96, 107, 106, 3, 98, 107, 97, 3, 99, 108, 98, 3, 90, 109, 99, 3, 100, 111, 110, 3, 101, 112, 111, 3, 103, 112, 102, 3, 104, 113, 103, 3, 105, 114, 104, 3, 105, 116, 115, 3, 106, 117, 116, 3, 108, 117, 107, 3, 109, 118, 108, 3, 100, 119, 109, 3, 81, 80, 84, 3, 113, 115, 117, 3, 121, 122, 123, 2, 128, 126, 125, 2, 125, 121, 120, 2, 126, 122, 121, 2, 122, 128, 123, 2, 123, 129, 124, 2, 124, 125, 120, 2, 130, 132, 133, 4, 136, 134, 137, 4, 134, 131, 130, 4, 131, 136, 132, 4, 132, 137, 133, 4, 133, 134, 130, 4, 138, 140, 139, 7, 143, 141, 142, 7, 139, 141, 138, 7, 140, 142, 139, 7, 140, 141, 143, 7, 147, 145, 144, 2, 151, 149, 150, 2, 145, 148, 144, 2, 145, 150, 149, 2, 146, 151, 150, 2, 144, 151, 147, 2, 155, 153, 152, 2, 159, 157, 158, 2, 153, 156, 152, 2, 153, 158, 157, 2, 154, 159, 158, 2, 152, 159, 155, 2, 163, 161, 160, 2, 167, 165, 166, 2, 161, 164, 160, 2, 161, 166, 165, 2, 162, 167, 166, 2, 160, 167, 163, 2, 169, 171, 168, 3, 175, 173, 172, 3, 172, 169, 168, 3, 169, 174, 170, 3, 170, 175, 171, 3, 175, 168, 171, 3, 179, 178, 177, 2, 182, 183, 184, 2, 177, 181, 176, 2, 178, 182, 177, 2, 178, 184, 183, 2, 179, 185, 184, 2, 180, 181, 185, 2, 186, 188, 187, 4, 190, 192, 193, 4, 187, 190, 186, 4, 187, 192, 191, 4, 188, 193, 192, 4, 189, 190, 193, 4, 194, 195, 196, 7, 199, 198, 197, 7, 197, 195, 194, 7, 198, 196, 195, 7, 196, 197, 194, 7, 201, 203, 200, 2, 207, 205, 204, 2, 204, 201, 200, 2, 201, 206, 202, 2, 202, 207, 203, 2, 207, 200, 203, 2, 209, 211, 208, 2, 215, 213, 212, 2, 212, 209, 208, 2, 209, 214, 210, 2, 210, 215, 211, 2, 215, 208, 211, 2, 217, 219, 216, 2, 223, 221, 220, 2, 220, 217, 216, 2, 217, 222, 218, 2, 218, 223, 219, 2, 223, 216, 219, 2, 227, 225, 224, 3, 231, 229, 230, 3, 225, 228, 224, 3, 225, 230, 229, 3, 226, 231, 230, 3, 224, 231, 227, 3, 233, 242, 232, 1, 234, 243, 233, 1, 235, 244, 234, 1, 236, 245, 235, 1, 237, 246, 236, 1, 238, 247, 237, 1, 239, 248, 238, 1, 240, 249, 239, 1, 241, 250, 240, 1, 232, 251, 241, 1, 233, 232, 236, 1, 249, 250, 251, 1, 253, 262, 252, 4, 254, 263, 253, 4, 255, 264, 254, 4, 256, 265, 255, 4, 257, 266, 256, 4, 258, 267, 257, 4, 259, 268, 258, 4, 260, 269, 259, 4, 261, 270, 260, 4, 252, 271, 261, 4, 253, 252, 256, 4, 269, 270, 271, 4, 273, 276, 272, 4, 273, 278, 277, 4, 275, 278, 274, 4, 275, 276, 279, 4, 276, 281, 280, 4, 278, 281, 277, 4, 278, 283, 282, 4, 276, 283, 279, 4, 275, 273, 272, 4, 281, 283, 280, 4, 285, 288, 284, 8, 285, 290, 289, 8, 287, 290, 286, 8, 287, 288, 291, 8, 288, 293, 292, 8, 290, 293, 289, 8, 290, 295, 294, 8, 288, 295, 291, 8, 287, 285, 284, 8, 293, 295, 292, 8, 0, 1, 11, 15, 1, 2, 12, 15, 3, 13, 12, 15, 4, 14, 13, 15, 5, 15, 14, 15, 5, 6, 16, 15, 6, 7, 17, 15, 8, 18, 17, 15, 9, 19, 18, 15, 0, 10, 19, 15, 11, 21, 20, 15, 12, 22, 21, 15, 13, 23, 22, 15, 13, 14, 24, 15, 14, 15, 25, 15, 16, 26, 25, 15, 17, 27, 26, 15, 18, 28, 27, 15, 18, 19, 29, 15, 19, 10, 20, 15, 21, 31, 30, 15, 22, 32, 31, 15, 23, 33, 32, 15, 23, 24, 34, 15, 24, 25, 35, 15, 26, 36, 35, 15, 27, 37, 36, 15, 28, 38, 37, 15, 28, 29, 39, 15, 29, 20, 30, 15, 30, 31, 41, 15, 31, 32, 42, 15, 33, 43, 42, 15, 34, 44, 43, 15, 35, 45, 44, 15, 35, 36, 46, 15, 36, 37, 47, 15, 38, 48, 47, 15, 39, 49, 48, 15, 30, 40, 49, 15, 40, 41, 51, 15, 41, 42, 52, 15, 43, 53, 52, 15, 44, 54, 53, 15, 45, 55, 54, 15, 45, 46, 56, 15, 46, 47, 57, 15, 48, 58, 57, 15, 49, 59, 58, 15, 40, 50, 59, 15, 0, 9, 6, 15, 9, 8, 6, 15, 8, 7, 6, 15, 6, 5, 0, 15, 5, 4, 0, 15, 4, 3, 2, 15, 2, 1, 4, 15, 59, 50, 51, 15, 51, 52, 53, 15, 53, 54, 55, 15, 55, 56, 57, 15, 57, 58, 53, 15, 58, 59, 53, 15, 59, 51, 53, 15, 60, 61, 71, 5, 61, 62, 72, 5, 63, 73, 72, 5, 64, 74, 73, 5, 65, 75, 74, 5, 65, 66, 76, 5, 66, 67, 77, 5, 68, 78, 77, 5, 69, 79, 78, 5, 60, 70, 79, 5, 60, 69, 68, 5, 68, 67, 66, 5, 66, 65, 64, 5, 64, 63, 62, 5, 62, 61, 60, 5, 60, 68, 66, 5, 66, 64, 62, 5, 79, 70, 71, 5, 71, 72, 79, 5, 72, 73, 78, 5, 79, 72, 78, 5, 73, 74, 77, 5, 74, 75, 76, 5, 77, 74, 76, 5, 81, 91, 90, 3, 82, 92, 91, 3, 83, 93, 92, 3, 83, 84, 94, 3, 84, 85, 95, 3, 86, 96, 95, 3, 87, 97, 96, 3, 88, 98, 97, 3, 88, 89, 99, 3, 89, 80, 90, 3, 90, 91, 101, 3, 91, 92, 102, 3, 93, 103, 102, 3, 94, 104, 103, 3, 95, 105, 104, 3, 95, 96, 106, 3, 96, 97, 107, 3, 98, 108, 107, 3, 99, 109, 108, 3, 90, 100, 109, 3, 100, 101, 111, 3, 101, 102, 112, 3, 103, 113, 112, 3, 104, 114, 113, 3, 105, 115, 114, 3, 105, 106, 116, 3, 106, 107, 117, 3, 108, 118, 117, 3, 109, 119, 118, 3, 100, 110, 119, 3, 80, 89, 86, 3, 89, 88, 86, 3, 88, 87, 86, 3, 86, 85, 80, 3, 85, 84, 80, 3, 84, 83, 82, 3, 82, 81, 84, 3, 119, 110, 111, 3, 111, 112, 113, 3, 113, 114, 115, 3, 115, 116, 117, 3, 117, 118, 113, 3, 118, 119, 113, 3, 119, 111, 113, 3, 124, 120, 123, 2, 120, 121, 123, 2, 125, 129, 128, 2, 128, 127, 126, 2, 125, 126, 121, 2, 126, 127, 122, 2, 122, 127, 128, 2, 123, 128, 129, 2, 124, 129, 125, 2, 130, 131, 132, 4, 136, 135, 134, 4, 134, 135, 131, 4, 131, 135, 136, 4, 132, 136, 137, 4, 133, 137, 134, 4, 139, 142, 141, 7, 140, 143, 142, 7, 140, 138, 141, 7, 147, 146, 145, 2, 151, 148, 149, 2, 145, 149, 148, 2, 145, 146, 150, 2, 146, 147, 151, 2, 144, 148, 151, 2, 155, 154, 153, 2, 159, 156, 157, 2, 153, 157, 156, 2, 153, 154, 158, 2, 154, 155, 159, 2, 152, 156, 159, 2, 163, 162, 161, 2, 167, 164, 165, 2, 161, 165, 164, 2, 161, 162, 166, 2, 162, 163, 167, 2, 160, 164, 167, 2, 169, 170, 171, 3, 175, 174, 173, 3, 172, 173, 169, 3, 169, 173, 174, 3, 170, 174, 175, 3, 175, 172, 168, 3, 177, 176, 179, 2, 176, 180, 179, 2, 184, 185, 181, 2, 181, 182, 184, 2, 177, 182, 181, 2, 178, 183, 182, 2, 178, 179, 184, 2, 179, 180, 185, 2, 180, 176, 181, 2, 186, 189, 188, 4, 190, 191, 192, 4, 187, 191, 190, 4, 187, 188, 192, 4, 188, 189, 193, 4, 189, 186, 190, 4, 197, 198, 195, 7, 198, 199, 196, 7, 196, 199, 197, 7, 201, 202, 203, 2, 207, 206, 205, 2, 204, 205, 201, 2, 201, 205, 206, 2, 202, 206, 207, 2, 207, 204, 200, 2, 209, 210, 211, 2, 215, 214, 213, 2, 212, 213, 209, 2, 209, 213, 214, 2, 210, 214, 215, 2, 215, 212, 208, 2, 217, 218, 219, 2, 223, 222, 221, 2, 220, 221, 217, 2, 217, 221, 222, 2, 218, 222, 223, 2, 223, 220, 216, 2, 227, 226, 225, 3, 231, 228, 229, 3, 225, 229, 228, 3, 225, 226, 230, 3, 226, 227, 231, 3, 224, 228, 231, 3, 233, 243, 242, 1, 234, 244, 243, 1, 235, 245, 244, 1, 236, 246, 245, 1, 237, 247, 246, 1, 238, 248, 247, 1, 239, 249, 248, 1, 240, 250, 249, 1, 241, 251, 250, 1, 232, 242, 251, 1, 232, 241, 238, 1, 241, 240, 238, 1, 240, 239, 238, 1, 238, 237, 232, 1, 237, 236, 232, 1, 236, 235, 234, 1, 234, 233, 236, 1, 251, 242, 247, 1, 242, 243, 247, 1, 243, 244, 245, 1, 245, 246, 243, 1, 246, 247, 243, 1, 247, 248, 251, 1, 248, 249, 251, 1, 253, 263, 262, 4, 254, 264, 263, 4, 255, 265, 264, 4, 256, 266, 265, 4, 257, 267, 266, 4, 258, 268, 267, 4, 259, 269, 268, 4, 260, 270, 269, 4, 261, 271, 270, 4, 252, 262, 271, 4, 252, 261, 258, 4, 261, 260, 258, 4, 260, 259, 258, 4, 258, 257, 252, 4, 257, 256, 252, 4, 256, 255, 254, 4, 254, 253, 256, 4, 271, 262, 267, 4, 262, 263, 267, 4, 263, 264, 265, 4, 265, 266, 263, 4, 266, 267, 263, 4, 267, 268, 271, 4, 268, 269, 271, 4, 273, 277, 276, 4, 273, 274, 278, 4, 275, 279, 278, 4, 275, 272, 276, 4, 276, 277, 281, 4, 278, 282, 281, 4, 278, 279, 283, 4, 276, 280, 283, 4, 275, 274, 273, 4, 281, 282, 283, 4, 285, 289, 288, 8, 285, 286, 290, 8, 287, 291, 290, 8, 287, 284, 288, 8, 288, 289, 293, 8, 290, 294, 293, 8, 290, 291, 295, 8, 288, 292, 295, 8, 287, 286, 285, 8, 293, 294, 295, 8]], "head0": [[0, -10, 7.6, 1.35, -10, 7.2, 2.34, -10, 6.1, 2.7, -10, 4.6, 2.34, -10, 3.1, 1.35, -10, 2, 0, -10, 1.6, -1.35, -10, 2, -2.34, -10, 3.1, -2.7, -10, 4.6, -2.34, -10, 6.1, -1.35, -10, 7.2, 0, -7, 8.4, 3.25, -7, 7.48, 5.63, -7, 4.95, 6.5, -7, 1.5, 5.63, -7, -1.95, 3.25, -7, -4.48, 0, -7, -5.4, -3.25, -7, -4.48, -5.63, -7, -1.95, -6.5, -7, 1.5, -5.63, -7, 4.95, -3.25, -7, 7.48, 0, -1, 9, 4.05, -1, 7.93, 7.01, -1, 5, 8.1, -1, 1, 7.01, -1, -3, 4.05, -1, -5.93, 0, -1, -7, -4.05, -1, -5.93, -7.01, -1, -3, -8.1, -1, 1, -7.01, -1, 5, -4.05, -1, 7.93, 0, 6, 8.3, 4, 6, 7.19, 6.93, 6, 4.15, 8, 6, 0, 6.93, 6, -4.15, 4, 6, -7.19, 0, 6, -8.3, -4, 6, -7.19, -6.93, 6, -4.15, -8, 6, -0, -6.93, 6, 4.15, -4, 6, 7.19, 0, 10, 6, 2.5, 10, 5.2, 4.33, 10, 3, 5, 10, 0, 4.33, 10, -3, 2.5, 10, -5.2, 0, 10, -6, -2.5, 10, -5.2, -4.33, 10, -3, -5, 10, -0, -4.33, 10, 3, -2.5, 10, 5.2, -7.8, -4.3, 0.9, -7.71, -4.3, 0.85, -7.71, -4.3, 0.75, -7.8, -4.3, 0.7, -7.89, -4.3, 0.75, -7.89, -4.3, 0.85, -7.8, -1, 2.5, -6.41, -1, 1.65, -6.41, -1, -0.05, -7.8, -1, -0.9, -9.19, -1, -0.05, -9.19, -1, 1.65, -7.8, 2.3, 0.9, -7.71, 2.3, 0.85, -7.71, 2.3, 0.75, -7.8, 2.3, 0.7, -7.89, 2.3, 0.75, -7.89, 2.3, 0.85, -1, 0.4, 9.1, -7, 2, 6.4, -5, -0.9, 8.2, -2, -1.3, 9.2, -1, 0.4, 8.45, -7, 2, 5.75, -5, -0.9, 7.55, -2, -1.3, 8.55, -1.6, 0.1, 9.3, -5.9, 1.2, 7.9, -4, -0.6, 8.9, -2, -0.75, 9.3, -1.6, 0.1, 8.65, -5.9, 1.2, 7.25, -4, -0.6, 8.25, -2, -0.75, 8.65, -3.35, -0.9, 9.1, -3.26, -0.9, 9.05, -3.26, -0.9, 8.95, -3.35, -0.9, 8.9, -3.44, -0.9, 8.95, -3.44, -0.9, 9.05, -3.35, 0.1, 9.65, -2.59, 0.1, 9.32, -2.59, 0.1, 8.68, -3.35, 0.1, 8.35, -4.11, 0.1, 8.68, -4.11, 0.1, 9.32, -3.35, 1.1, 9.1, -3.26, 1.1, 9.05, -3.26, 1.1, 8.95, -3.35, 1.1, 8.9, -3.44, 1.1, 8.95, -3.44, 1.1, 9.05, -0.9, 1.1, 9.2, -6, 3.4, 7.2, -7, 2.6, 6.4, -1, 2.4, 9.2, -0.9, 1.1, 8.55, -6, 3.4, 6.55, -7, 2.6, 5.75, -1, 2.4, 8.55, -6, -2, 6.9, -7.4, -1, 4.9, -5, -6, 6.4, -6, -2, 6.25, -7.4, -1, 4.25, -5, -6, 5.75, 7.8, -4.3, 0.9, 7.89, -4.3, 0.85, 7.89, -4.3, 0.75, 7.8, -4.3, 0.7, 7.71, -4.3, 0.75, 7.71, -4.3, 0.85, 7.8, -1, 2.5, 9.19, -1, 1.65, 9.19, -1, -0.05, 7.8, -1, -0.9, 6.41, -1, -0.05, 6.41, -1, 1.65, 7.8, 2.3, 0.9, 7.89, 2.3, 0.85, 7.89, 2.3, 0.75, 7.8, 2.3, 0.7, 7.71, 2.3, 0.75, 7.71, 2.3, 0.85, 1, 0.4, 9.1, 7, 2, 6.4, 5, -0.9, 8.2, 2, -1.3, 9.2, 1, 0.4, 8.45, 7, 2, 5.75, 5, -0.9, 7.55, 2, -1.3, 8.55, 1.6, 0.1, 9.3, 5.9, 1.2, 7.9, 4, -0.6, 8.9, 2, -0.75, 9.3, 1.6, 0.1, 8.65, 5.9, 1.2, 7.25, 4, -0.6, 8.25, 2, -0.75, 8.65, 3.35, -0.9, 9.1, 3.44, -0.9, 9.05, 3.44, -0.9, 8.95, 3.35, -0.9, 8.9, 3.26, -0.9, 8.95, 3.26, -0.9, 9.05, 3.35, 0.1, 9.65, 4.11, 0.1, 9.32, 4.11, 0.1, 8.68, 3.35, 0.1, 8.35, 2.59, 0.1, 8.68, 2.59, 0.1, 9.32, 3.35, 1.1, 9.1, 3.44, 1.1, 9.05, 3.44, 1.1, 8.95, 3.35, 1.1, 8.9, 3.26, 1.1, 8.95, 3.26, 1.1, 9.05, 0.9, 1.1, 9.2, 6, 3.4, 7.2, 7, 2.6, 6.4, 1, 2.4, 9.2, 0.9, 1.1, 8.55, 6, 3.4, 6.55, 7, 2.6, 5.75, 1, 2.4, 8.55, 6, -2, 6.9, 7.4, -1, 4.9, 5, -6, 6.4, 6, -2, 6.25, 7.4, -1, 4.25, 5, -6, 5.75, 0, -4.8, 9, 0.1, -4.8, 8.9, 0, -4.8, 8.8, -0.1, -4.8, 8.9, 0, -2.2, 10.9, 1.25, -2.2, 8.9, 0, -2.2, 6.9, -1.25, -2.2, 8.9, 0, 0.4, 9, 0.1, 0.4, 8.9, 0, 0.4, 8.8, -0.1, 0.4, 8.9, -2.8, -5.3, 8.6, 0.4, -5, 9, 2.3, -5.4, 8.6, -0.3, -5.9, 8.9, -2.8, -5.3, 7.95, 0.4, -5, 8.35, 2.3, -5.4, 7.95, -0.3, -5.9, 8.25], [1, 12, 0, 5, 2, 13, 1, 5, 3, 14, 2, 5, 4, 15, 3, 5, 5, 16, 4, 5, 6, 17, 5, 5, 6, 19, 18, 5, 7, 20, 19, 5, 8, 21, 20, 5, 9, 22, 21, 5, 10, 23, 22, 5, 11, 12, 23, 5, 13, 24, 12, 5, 14, 25, 13, 5, 15, 26, 14, 5, 16, 27, 15, 5, 17, 28, 16, 5, 18, 29, 17, 5, 18, 31, 30, 5, 19, 32, 31, 5, 20, 33, 32, 5, 21, 34, 33, 5, 22, 35, 34, 5, 23, 24, 35, 5, 25, 36, 24, 5, 26, 37, 25, 5, 27, 38, 26, 5, 28, 39, 27, 5, 29, 40, 28, 5, 30, 41, 29, 5, 30, 43, 42, 5, 31, 44, 43, 5, 32, 45, 44, 5, 33, 46, 45, 5, 34, 47, 46, 5, 35, 36, 47, 5, 36, 49, 48, 5, 37, 50, 49, 5, 38, 51, 50, 5, 40, 51, 39, 5, 41, 52, 40, 5, 42, 53, 41, 5, 42, 55, 54, 5, 43, 56, 55, 5, 44, 57, 56, 5, 46, 57, 45, 5, 47, 58, 46, 5, 36, 59, 47, 5, 2, 1, 10, 5, 57, 58, 51, 5, 60, 67, 66, 5, 61, 68, 67, 5, 63, 68, 62, 5, 63, 70, 69, 5, 65, 70, 64, 5, 60, 71, 65, 5, 67, 72, 66, 5, 68, 73, 67, 5, 68, 75, 74, 5, 70, 75, 69, 5, 71, 76, 70, 5, 71, 72, 77, 5, 62, 61, 60, 5, 76, 77, 73, 5, 78, 80, 81, 0, 84, 82, 85, 0, 82, 79, 78, 0, 79, 84, 80, 0, 80, 85, 81, 0, 85, 78, 81, 0, 86, 88, 89, 7, 92, 90, 93, 7, 90, 87, 86, 7, 87, 92, 88, 7, 88, 93, 89, 7, 93, 86, 89, 7, 95, 100, 94, 0, 96, 101, 95, 0, 96, 103, 102, 0, 98, 103, 97, 0, 99, 104, 98, 0, 99, 100, 105, 0, 100, 107, 106, 0, 102, 107, 101, 0, 103, 108, 102, 0, 103, 110, 109, 0, 105, 110, 104, 0, 100, 111, 105, 0, 96, 95, 94, 0, 110, 111, 107, 0, 112, 114, 113, 6, 119, 117, 118, 6, 113, 116, 112, 6, 114, 117, 113, 6, 114, 119, 118, 6, 112, 119, 115, 6, 120, 121, 122, 14, 125, 124, 123, 14, 123, 121, 120, 14, 121, 125, 122, 14, 122, 123, 120, 14, 126, 133, 132, 5, 128, 133, 127, 5, 129, 134, 128, 5, 129, 136, 135, 5, 130, 137, 136, 5, 126, 137, 131, 5, 133, 138, 132, 5, 134, 139, 133, 5, 134, 141, 140, 5, 136, 141, 135, 5, 137, 142, 136, 5, 137, 138, 143, 5, 127, 126, 130, 5, 142, 143, 139, 5, 144, 146, 145, 0, 148, 150, 151, 0, 145, 148, 144, 0, 145, 150, 149, 0, 146, 151, 150, 0, 144, 151, 147, 0, 152, 154, 153, 7, 156, 158, 159, 7, 153, 156, 152, 7, 153, 158, 157, 7, 154, 159, 158, 7, 152, 159, 155, 7, 161, 166, 160, 0, 162, 167, 161, 0, 162, 169, 168, 0, 164, 169, 163, 0, 165, 170, 164, 0, 165, 166, 171, 0, 166, 173, 172, 0, 168, 173, 167, 0, 169, 174, 168, 0, 169, 176, 175, 0, 171, 176, 170, 0, 166, 177, 171, 0, 162, 161, 160, 0, 176, 177, 173, 0, 178, 180, 181, 6, 185, 183, 182, 6, 182, 179, 178, 6, 183, 180, 179, 6, 180, 185, 181, 6, 185, 178, 181, 6, 186, 188, 187, 14, 191, 189, 190, 14, 187, 189, 186, 14, 187, 191, 190, 14, 188, 189, 191, 14, 192, 197, 196, 5, 194, 197, 193, 5, 194, 199, 198, 5, 192, 199, 195, 5, 197, 200, 196, 5, 197, 202, 201, 5, 199, 202, 198, 5, 199, 200, 203, 5, 194, 192, 195, 5, 200, 202, 203, 5, 207, 205, 204, 1, 211, 209, 210, 1, 204, 209, 208, 1, 206, 209, 205, 1, 206, 211, 210, 1, 204, 211, 207, 1, 1, 13, 12, 5, 2, 14, 13, 5, 3, 15, 14, 5, 4, 16, 15, 5, 5, 17, 16, 5, 6, 18, 17, 5, 6, 7, 19, 5, 7, 8, 20, 5, 8, 9, 21, 5, 9, 10, 22, 5, 10, 11, 23, 5, 11, 0, 12, 5, 13, 25, 24, 5, 14, 26, 25, 5, 15, 27, 26, 5, 16, 28, 27, 5, 17, 29, 28, 5, 18, 30, 29, 5, 18, 19, 31, 5, 19, 20, 32, 5, 20, 21, 33, 5, 21, 22, 34, 5, 22, 23, 35, 5, 23, 12, 24, 5, 25, 37, 36, 5, 26, 38, 37, 5, 27, 39, 38, 5, 28, 40, 39, 5, 29, 41, 40, 5, 30, 42, 41, 5, 30, 31, 43, 5, 31, 32, 44, 5, 32, 33, 45, 5, 33, 34, 46, 5, 34, 35, 47, 5, 35, 24, 36, 5, 36, 37, 49, 5, 37, 38, 50, 5, 38, 39, 51, 5, 40, 52, 51, 5, 41, 53, 52, 5, 42, 54, 53, 5, 42, 43, 55, 5, 43, 44, 56, 5, 44, 45, 57, 5, 46, 58, 57, 5, 47, 59, 58, 5, 36, 48, 59, 5, 0, 11, 1, 5, 11, 10, 1, 5, 10, 9, 3, 5, 9, 8, 4, 5, 8, 7, 5, 5, 7, 6, 5, 5, 5, 4, 8, 5, 4, 3, 9, 5, 3, 2, 10, 5, 59, 48, 49, 5, 49, 50, 59, 5, 50, 51, 58, 5, 59, 50, 58, 5, 51, 52, 56, 5, 52, 53, 55, 5, 53, 54, 55, 5, 55, 56, 52, 5, 56, 57, 51, 5, 60, 61, 67, 5, 61, 62, 68, 5, 63, 69, 68, 5, 63, 64, 70, 5, 65, 71, 70, 5, 60, 66, 71, 5, 67, 73, 72, 5, 68, 74, 73, 5, 68, 69, 75, 5, 70, 76, 75, 5, 71, 77, 76, 5, 71, 66, 72, 5, 60, 65, 62, 5, 65, 64, 62, 5, 64, 63, 62, 5, 77, 72, 73, 5, 73, 74, 75, 5, 75, 76, 73, 5, 78, 79, 80, 0, 84, 83, 82, 0, 82, 83, 79, 0, 79, 83, 84, 0, 80, 84, 85, 0, 85, 82, 78, 0, 86, 87, 88, 7, 92, 91, 90, 7, 90, 91, 87, 7, 87, 91, 92, 7, 88, 92, 93, 7, 93, 90, 86, 7, 95, 101, 100, 0, 96, 102, 101, 0, 96, 97, 103, 0, 98, 104, 103, 0, 99, 105, 104, 0, 99, 94, 100, 0, 100, 101, 107, 0, 102, 108, 107, 0, 103, 109, 108, 0, 103, 104, 110, 0, 105, 111, 110, 0, 100, 106, 111, 0, 94, 99, 96, 0, 99, 98, 96, 0, 98, 97, 96, 0, 111, 106, 107, 0, 107, 108, 109, 0, 109, 110, 107, 0, 112, 115, 114, 6, 119, 116, 117, 6, 113, 117, 116, 6, 114, 118, 117, 6, 114, 115, 119, 6, 112, 116, 119, 6, 123, 124, 121, 14, 121, 124, 125, 14, 122, 125, 123, 14, 126, 127, 133, 5, 128, 134, 133, 5, 129, 135, 134, 5, 129, 130, 136, 5, 130, 131, 137, 5, 126, 132, 137, 5, 133, 139, 138, 5, 134, 140, 139, 5, 134, 135, 141, 5, 136, 142, 141, 5, 137, 143, 142, 5, 137, 132, 138, 5, 126, 131, 130, 5, 130, 129, 128, 5, 128, 127, 130, 5, 143, 138, 139, 5, 139, 140, 141, 5, 141, 142, 139, 5, 144, 147, 146, 0, 148, 149, 150, 0, 145, 149, 148, 0, 145, 146, 150, 0, 146, 147, 151, 0, 144, 148, 151, 0, 152, 155, 154, 7, 156, 157, 158, 7, 153, 157, 156, 7, 153, 154, 158, 7, 154, 155, 159, 7, 152, 156, 159, 7, 161, 167, 166, 0, 162, 168, 167, 0, 162, 163, 169, 0, 164, 170, 169, 0, 165, 171, 170, 0, 165, 160, 166, 0, 166, 167, 173, 0, 168, 174, 173, 0, 169, 175, 174, 0, 169, 170, 176, 0, 171, 177, 176, 0, 166, 172, 177, 0, 160, 165, 162, 0, 165, 164, 162, 0, 164, 163, 162, 0, 177, 172, 173, 0, 173, 174, 175, 0, 175, 176, 173, 0, 178, 179, 180, 6, 185, 184, 183, 6, 182, 183, 179, 6, 183, 184, 180, 6, 180, 184, 185, 6, 185, 182, 178, 6, 187, 190, 189, 14, 187, 188, 191, 14, 188, 186, 189, 14, 192, 193, 197, 5, 194, 198, 197, 5, 194, 195, 199, 5, 192, 196, 199, 5, 197, 201, 200, 5, 197, 198, 202, 5, 199, 203, 202, 5, 199, 196, 200, 5, 194, 193, 192, 5, 200, 201, 202, 5, 207, 206, 205, 1, 211, 208, 209, 1, 204, 205, 209, 1, 206, 210, 209, 1, 206, 207, 211, 1, 204, 208, 211, 1]], "hair0": [[0, -7, 2, 4.7, -7, 0.85, 7.61, -7, -2.15, 7.61, -7, -5.85, 4.7, -7, -8.85, 0, -7, -10, -4.7, -7, -8.85, -7.61, -7, -5.85, -7.61, -7, -2.15, -4.7, -7, 0.85, 0, 3, 8, 5.29, 3, 6.28, 8.56, 3, 1.78, 8.56, 3, -3.78, 5.29, 3, -8.28, 0, 3, -10, -5.29, 3, -8.28, -8.56, 3, -3.78, -8.56, 3, 1.78, -5.29, 3, 6.28, 0, 9, 9, 5.64, 9, 7.28, 9.13, 9, 2.78, 9.13, 9, -2.78, 5.64, 9, -7.28, 0, 9, -9, -5.64, 9, -7.28, -9.13, 9, -2.78, -9.13, 9, 2.78, -5.64, 9, 7.28, -2, 13, 6, 1.53, 13, 4.66, 3.71, 13, 1.16, 3.71, 13, -3.16, 1.53, 13, -6.66, -2, 13, -8, -5.53, 13, -6.66, -7.71, 13, -3.16, -7.71, 13, 1.16, -5.53, 13, 4.66, -3, 14, 1, -2.41, 14, 0.62, -2.05, 14, -0.38, -2.05, 14, -1.62, -2.41, 14, -2.62, -3, 14, -3, -3.59, 14, -2.62, -3.95, 14, -1.62, -3.95, 14, -0.38, -3.59, 14, 0.62, -9, 2, 6.43, -8.76, 2, 6.26, -8.85, 2, 5.98, -9.15, 2, 5.98, -9.24, 2, 6.26, -7, 8, 7.9, -4.15, 8, 5.83, -5.24, 8, 2.47, -8.76, 8, 2.47, -9.85, 8, 5.83, -4, 14, -0.8, -3.81, 14, -0.94, -3.88, 14, -1.16, -4.12, 14, -1.16, -4.19, 14, -0.94, -6, 3.4, 7.21, -5.76, 3.4, 7.04, -5.85, 3.4, 6.76, -6.15, 3.4, 6.76, -6.24, 3.4, 7.04, -4, 8, 8.8, -1.15, 8, 6.73, -2.24, 8, 3.37, -5.76, 8, 3.37, -6.85, 8, 6.73, -1, 15.68, -0.8, -0.81, 15.68, -0.94, -0.88, 15.68, -1.16, -1.12, 15.68, -1.16, -1.19, 15.68, -0.94, -3, 4.8, 7.99, -2.76, 4.8, 7.82, -2.85, 4.8, 7.54, -3.15, 4.8, 7.54, -3.24, 4.8, 7.82, -1, 8, 9.7, 1.85, 8, 7.63, 0.76, 8, 4.27, -2.76, 8, 4.27, -3.85, 8, 7.63, 2, 15.82, -0.8, 2.19, 15.82, -0.94, 2.12, 15.82, -1.16, 1.88, 15.82, -1.16, 1.81, 15.82, -0.94, 0, 2, 7.73, 0.24, 2, 7.56, 0.15, 2, 7.28, -0.15, 2, 7.28, -0.24, 2, 7.56, 2, 8, 9.4, 4.85, 8, 7.33, 3.76, 8, 3.97, 0.24, 8, 3.97, -0.85, 8, 7.33, 5, 14.28, -0.8, 5.19, 14.28, -0.94, 5.12, 14.28, -1.16, 4.88, 14.28, -1.16, 4.81, 14.28, -0.94, 3, 3.4, 6.95, 3.24, 3.4, 6.78, 3.15, 3.4, 6.5, 2.85, 3.4, 6.5, 2.76, 3.4, 6.78, 5, 8, 8.5, 7.85, 8, 6.43, 6.76, 8, 3.07, 3.24, 8, 3.07, 2.15, 8, 6.43, 8, 12.49, -0.8, 8.19, 12.49, -0.94, 8.12, 12.49, -1.16, 7.88, 12.49, -1.16, 7.81, 12.49, -0.94, 6, 4.8, 6.17, 6.24, 4.8, 6, 6.15, 4.8, 5.72, 5.85, 4.8, 5.72, 5.76, 4.8, 6, 8, 8, 7.6, 10.85, 8, 5.53, 9.76, 8, 2.17, 6.24, 8, 2.17, 5.15, 8, 5.53, 11, 12.08, -0.8, 11.19, 12.08, -0.94, 11.12, 12.08, -1.16, 10.88, 12.08, -1.16, 10.81, 12.08, -0.94, -5, 4, 0, -1.2, 4, -2.76, -2.65, 4, -7.24, -7.35, 4, -7.24, -8.8, 4, -2.76, -9, 16, -7.8, -8.81, 16, -7.94, -8.88, 16, -8.16, -9.12, 16, -8.16, -9.19, 16, -7.94, -2, 4, 0, 1.8, 4, -2.76, 0.35, 4, -7.24, -4.35, 4, -7.24, -5.8, 4, -2.76, -6, 19, -7.8, -5.81, 19, -7.94, -5.88, 19, -8.16, -6.12, 19, -8.16, -6.19, 19, -7.94, 1, 4, 0, 4.8, 4, -2.76, 3.35, 4, -7.24, -1.35, 4, -7.24, -2.8, 4, -2.76, -3, 16, -7.8, -2.81, 16, -7.94, -2.88, 16, -8.16, -3.12, 16, -8.16, -3.19, 16, -7.94, 4, 4, 0, 7.8, 4, -2.76, 6.35, 4, -7.24, 1.65, 4, -7.24, 0.2, 4, -2.76, 0, 19, -7.8, 0.19, 19, -7.94, 0.12, 19, -8.16, -0.12, 19, -8.16, -0.19, 19, -7.94], [0, 11, 10, 6, 1, 12, 11, 6, 2, 13, 12, 6, 3, 14, 13, 6, 4, 15, 14, 6, 6, 15, 5, 6, 7, 16, 6, 6, 8, 17, 7, 6, 9, 18, 8, 6, 0, 19, 9, 6, 10, 21, 20, 6, 11, 22, 21, 6, 12, 23, 22, 6, 13, 24, 23, 6, 14, 25, 24, 6, 16, 25, 15, 6, 17, 26, 16, 6, 18, 27, 17, 6, 19, 28, 18, 6, 10, 29, 19, 6, 20, 31, 30, 6, 21, 32, 31, 6, 23, 32, 22, 6, 24, 33, 23, 6, 25, 34, 24, 6, 26, 35, 25, 6, 26, 37, 36, 6, 27, 38, 37, 6, 28, 39, 38, 6, 29, 30, 39, 6, 30, 41, 40, 6, 32, 41, 31, 6, 32, 43, 42, 6, 33, 44, 43, 6, 35, 44, 34, 6, 36, 45, 35, 6, 37, 46, 36, 6, 38, 47, 37, 6, 38, 49, 48, 6, 39, 40, 49, 6, 1, 0, 4, 6, 47, 48, 43, 6, 51, 55, 50, 6, 52, 56, 51, 6, 52, 58, 57, 6, 53, 59, 58, 6, 50, 59, 54, 6, 56, 60, 55, 6, 57, 61, 56, 6, 57, 63, 62, 6, 58, 64, 63, 6, 59, 60, 64, 6, 52, 51, 50, 6, 61, 63, 64, 6, 66, 70, 65, 6, 67, 71, 66, 6, 67, 73, 72, 6, 68, 74, 73, 6, 65, 74, 69, 6, 71, 75, 70, 6, 72, 76, 71, 6, 72, 78, 77, 6, 73, 79, 78, 6, 74, 75, 79, 6, 67, 66, 65, 6, 76, 78, 79, 6, 81, 85, 80, 6, 82, 86, 81, 6, 82, 88, 87, 6, 83, 89, 88, 6, 80, 89, 84, 6, 86, 90, 85, 6, 87, 91, 86, 6, 87, 93, 92, 6, 88, 94, 93, 6, 89, 90, 94, 6, 82, 81, 80, 6, 91, 93, 94, 6, 96, 100, 95, 6, 97, 101, 96, 6, 97, 103, 102, 6, 98, 104, 103, 6, 95, 104, 99, 6, 101, 105, 100, 6, 102, 106, 101, 6, 102, 108, 107, 6, 103, 109, 108, 6, 104, 105, 109, 6, 97, 96, 95, 6, 106, 108, 109, 6, 111, 115, 110, 6, 112, 116, 111, 6, 112, 118, 117, 6, 113, 119, 118, 6, 110, 119, 114, 6, 116, 120, 115, 6, 117, 121, 116, 6, 117, 123, 122, 6, 118, 124, 123, 6, 119, 120, 124, 6, 113, 111, 110, 6, 121, 123, 124, 6, 126, 130, 125, 6, 127, 131, 126, 6, 127, 133, 132, 6, 128, 134, 133, 6, 125, 134, 129, 6, 131, 135, 130, 6, 132, 136, 131, 6, 132, 138, 137, 6, 133, 139, 138, 6, 134, 135, 139, 6, 127, 126, 125, 6, 136, 138, 139, 6, 140, 146, 145, 6, 142, 146, 141, 6, 143, 147, 142, 6, 143, 149, 148, 6, 144, 145, 149, 6, 143, 141, 140, 6, 146, 147, 148, 6, 150, 156, 155, 6, 152, 156, 151, 6, 153, 157, 152, 6, 153, 159, 158, 6, 154, 155, 159, 6, 153, 151, 150, 6, 156, 157, 158, 6, 160, 166, 165, 6, 162, 166, 161, 6, 163, 167, 162, 6, 163, 169, 168, 6, 164, 165, 169, 6, 163, 161, 160, 6, 166, 167, 168, 6, 170, 176, 175, 6, 172, 176, 171, 6, 173, 177, 172, 6, 173, 179, 178, 6, 174, 175, 179, 6, 173, 171, 170, 6, 176, 177, 178, 6, 0, 1, 11, 6, 1, 2, 12, 6, 2, 3, 13, 6, 3, 4, 14, 6, 4, 5, 15, 6, 6, 16, 15, 6, 7, 17, 16, 6, 8, 18, 17, 6, 9, 19, 18, 6, 0, 10, 19, 6, 10, 11, 21, 6, 11, 12, 22, 6, 12, 13, 23, 6, 13, 14, 24, 6, 14, 15, 25, 6, 16, 26, 25, 6, 17, 27, 26, 6, 18, 28, 27, 6, 19, 29, 28, 6, 10, 20, 29, 6, 20, 21, 31, 6, 21, 22, 32, 6, 23, 33, 32, 6, 24, 34, 33, 6, 25, 35, 34, 6, 26, 36, 35, 6, 26, 27, 37, 6, 27, 28, 38, 6, 28, 29, 39, 6, 29, 20, 30, 6, 30, 31, 41, 6, 32, 42, 41, 6, 32, 33, 43, 6, 33, 34, 44, 6, 35, 45, 44, 6, 36, 46, 45, 6, 37, 47, 46, 6, 38, 48, 47, 6, 38, 39, 49, 6, 39, 30, 40, 6, 0, 9, 6, 6, 9, 8, 6, 6, 8, 7, 6, 6, 6, 5, 0, 6, 5, 4, 0, 6, 4, 3, 2, 6, 2, 1, 4, 6, 49, 40, 41, 6, 41, 42, 49, 6, 42, 43, 48, 6, 49, 42, 48, 6, 43, 44, 46, 6, 44, 45, 46, 6, 46, 47, 43, 6, 51, 56, 55, 6, 52, 57, 56, 6, 52, 53, 58, 6, 53, 54, 59, 6, 50, 55, 59, 6, 56, 61, 60, 6, 57, 62, 61, 6, 57, 58, 63, 6, 58, 59, 64, 6, 59, 55, 60, 6, 50, 54, 53, 6, 53, 52, 50, 6, 64, 60, 61, 6, 61, 62, 63, 6, 66, 71, 70, 6, 67, 72, 71, 6, 67, 68, 73, 6, 68, 69, 74, 6, 65, 70, 74, 6, 71, 76, 75, 6, 72, 77, 76, 6, 72, 73, 78, 6, 73, 74, 79, 6, 74, 70, 75, 6, 65, 69, 68, 6, 68, 67, 65, 6, 79, 75, 76, 6, 76, 77, 78, 6, 81, 86, 85, 6, 82, 87, 86, 6, 82, 83, 88, 6, 83, 84, 89, 6, 80, 85, 89, 6, 86, 91, 90, 6, 87, 92, 91, 6, 87, 88, 93, 6, 88, 89, 94, 6, 89, 85, 90, 6, 80, 84, 83, 6, 83, 82, 80, 6, 94, 90, 91, 6, 91, 92, 93, 6, 96, 101, 100, 6, 97, 102, 101, 6, 97, 98, 103, 6, 98, 99, 104, 6, 95, 100, 104, 6, 101, 106, 105, 6, 102, 107, 106, 6, 102, 103, 108, 6, 103, 104, 109, 6, 104, 100, 105, 6, 95, 99, 98, 6, 98, 97, 95, 6, 109, 105, 106, 6, 106, 107, 108, 6, 111, 116, 115, 6, 112, 117, 116, 6, 112, 113, 118, 6, 113, 114, 119, 6, 110, 115, 119, 6, 116, 121, 120, 6, 117, 122, 121, 6, 117, 118, 123, 6, 118, 119, 124, 6, 119, 115, 120, 6, 110, 114, 113, 6, 113, 112, 111, 6, 124, 120, 121, 6, 121, 122, 123, 6, 126, 131, 130, 6, 127, 132, 131, 6, 127, 128, 133, 6, 128, 129, 134, 6, 125, 130, 134, 6, 131, 136, 135, 6, 132, 137, 136, 6, 132, 133, 138, 6, 133, 134, 139, 6, 134, 130, 135, 6, 125, 129, 128, 6, 128, 127, 125, 6, 139, 135, 136, 6, 136, 137, 138, 6, 140, 141, 146, 6, 142, 147, 146, 6, 143, 148, 147, 6, 143, 144, 149, 6, 144, 140, 145, 6, 140, 144, 143, 6, 143, 142, 141, 6, 149, 145, 148, 6, 145, 146, 148, 6, 150, 151, 156, 6, 152, 157, 156, 6, 153, 158, 157, 6, 153, 154, 159, 6, 154, 150, 155, 6, 150, 154, 153, 6, 153, 152, 151, 6, 159, 155, 158, 6, 155, 156, 158, 6, 160, 161, 166, 6, 162, 167, 166, 6, 163, 168, 167, 6, 163, 164, 169, 6, 164, 160, 165, 6, 160, 164, 163, 6, 163, 162, 161, 6, 169, 165, 168, 6, 165, 166, 168, 6, 170, 171, 176, 6, 172, 177, 176, 6, 173, 178, 177, 6, 173, 174, 179, 6, 174, 170, 175, 6, 170, 174, 173, 6, 173, 172, 171, 6, 179, 175, 178, 6, 175, 176, 178, 6]], "body1": [[0, 0, 8, 6.47, 0, 6.47, 10.46, 0, 2.47, 10.46, 0, -2.47, 6.47, 0, -6.47, 0, 0, -8, -6.47, 0, -6.47, -10.46, 0, -2.47, -10.46, 0, 2.47, -6.47, 0, 6.47, 0, 10, 7, 5.29, 10, 5.66, 8.56, 10, 2.16, 8.56, 10, -2.16, 5.29, 10, -5.66, 0, 10, -7, -5.29, 10, -5.66, -8.56, 10, -2.16, -8.56, 10, 2.16, -5.29, 10, 5.66, 0, 21, 9, 5.88, 21, 7.28, 9.51, 21, 2.78, 9.51, 21, -2.78, 5.88, 21, -7.28, 0, 21, -9, -5.88, 21, -7.28, -9.51, 21, -2.78, -9.51, 21, 2.78, -5.88, 21, 7.28, 0, 31, 10, 7.05, 31, 8.09, 11.41, 31, 3.09, 11.41, 31, -3.09, 7.05, 31, -8.09, 0, 31, -10, -7.05, 31, -8.09, -11.41, 31, -3.09, -11.41, 31, 3.09, -7.05, 31, 8.09, 0, 38, 7, 4.7, 38, 5.66, 7.61, 38, 2.16, 7.61, 38, -2.16, 4.7, 38, -5.66, 0, 38, -7, -4.7, 38, -5.66, -7.61, 38, -2.16, -7.61, 38, 2.16, -4.7, 38, 5.66, 0, 41, 6, 3.53, 41, 4.85, 5.71, 41, 1.85, 5.71, 41, -1.85, 3.53, 41, -4.85, 0, 41, -6, -3.53, 41, -4.85, -5.71, 41, -1.85, -5.71, 41, 1.85, -3.53, 41, 4.85, 0, 37, 5, 2.94, 37, 4.05, 4.76, 37, 1.55, 4.76, 37, -1.55, 2.94, 37, -4.05, 0, 37, -5, -2.94, 37, -4.05, -4.76, 37, -1.55, -4.76, 37, 1.55, -2.94, 37, 4.05, 0, 48, 5, 2.35, 48, 4.05, 3.8, 48, 1.55, 3.8, 48, -1.55, 2.35, 48, -4.05, 0, 48, -5, -2.35, 48, -4.05, -3.8, 48, -1.55, -3.8, 48, 1.55, -2.35, 48, 4.05, 0, 35, 9, 5.88, 35, 7.28, 9.51, 35, 2.78, 9.51, 35, -2.78, 5.88, 35, -7.28, 0, 35, -9, -5.88, 35, -7.28, -9.51, 35, -2.78, -9.51, 35, 2.78, -5.88, 35, 7.28, 0, 39, 10, 7.05, 39, 8.09, 11.41, 39, 3.09, 11.41, 39, -3.09, 7.05, 39, -8.09, 0, 39, -10, -7.05, 39, -8.09, -11.41, 39, -3.09, -11.41, 39, 3.09, -7.05, 39, 8.09, 0, 44, 8, 5.88, 44, 6.47, 9.51, 44, 2.47, 9.51, 44, -2.47, 5.88, 44, -6.47, 0, 44, -8, -5.88, 44, -6.47, -9.51, 44, -2.47, -9.51, 44, 2.47, -5.88, 44, 6.47, 0, 42, 6, 3.53, 42, 4.85, 5.71, 42, 1.85, 5.71, 42, -1.85, 3.53, 42, -4.85, 0, 42, -6, -3.53, 42, -4.85, -5.71, 42, -1.85, -5.71, 42, 1.85, -3.53, 42, 4.85, -0.3, 33, 11, -9, 37, 8, -12, 31, 4, -9, 23, 7, -3, 21, 10, -0.3, 33, 8, -9, 37, 5, -12, 31, 1, -9, 23, 4, -3, 21, 7, -0.4, 31, 11.6, -11, 36, 8.8, -9, 33, 9.6, -0.5, 28, 11.5, -0.4, 31, 10.95, -11, 36, 8.15, -9, 33, 8.95, -0.5, 28, 10.85, -4, 22, 10.3, -11, 24, 8, -12, 26, 7.7, -4, 22, 9.65, -11, 24, 7.35, -12, 26, 7.05, 0, 8, 8.8, -10, 11, 5.3, -10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, -10, 11, 4, -10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, -10, 15, 5.3, -10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, -10, 15, 4, -10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, -10, 19, 5.3, -10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, -10, 19, 4, -10, 22, 4.5, 0, 19.5, 8.1, -6, 4, 7, -12, 6, 3, -18, -11, 4, -9, -6, 8, -6, 4, 5, -12, 6, 1, -18, -11, 2, -9, -6, 6, 0.3, 33, 11, 9, 37, 8, 12, 31, 4, 9, 23, 7, 3, 21, 10, 0.3, 33, 8, 9, 37, 5, 12, 31, 1, 9, 23, 4, 3, 21, 7, 0.4, 31, 11.6, 11, 36, 8.8, 9, 33, 9.6, 0.5, 28, 11.5, 0.4, 31, 10.95, 11, 36, 8.15, 9, 33, 8.95, 0.5, 28, 10.85, 4, 22, 10.3, 11, 24, 8, 12, 26, 7.7, 4, 22, 9.65, 11, 24, 7.35, 12, 26, 7.05, 0, 8, 8.8, 10, 11, 5.3, 10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, 10, 11, 4, 10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, 10, 15, 5.3, 10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, 10, 15, 4, 10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, 10, 19, 5.3, 10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, 10, 19, 4, 10, 22, 4.5, 0, 19.5, 8.1, 6, 4, 7, 12, 6, 3, 18, -11, 4, 9, -6, 8, 6, 4, 5, 12, 6, 1, 18, -11, 2, 9, -6, 6, 0, 1, 9, 7.05, 1, 7.28, 11.41, 1, 2.78, 11.41, 1, -2.78, 7.05, 1, -7.28, 0, 1, -9, -7.05, 1, -7.28, -11.41, 1, -2.78, -11.41, 1, 2.78, -7.05, 1, 7.28, 0, 7, 9, 7.05, 7, 7.28, 11.41, 7, 2.78, 11.41, 7, -2.78, 7.05, 7, -7.28, 0, 7, -9, -7.05, 7, -7.28, -11.41, 7, -2.78, -11.41, 7, 2.78, -7.05, 7, 7.28, 0, 1, 9.3, 7.23, 1, 7.52, 11.7, 1, 2.87, 11.7, 1, -2.87, 7.23, 1, -7.52, 0, 1, -9.3, -7.23, 1, -7.52, -11.7, 1, -2.87, -11.7, 1, 2.87, -7.23, 1, 7.52, 0, 2, 9.3, 7.23, 2, 7.52, 11.7, 2, 2.87, 11.7, 2, -2.87, 7.23, 2, -7.52, 0, 2, -9.3, -7.23, 2, -7.52, -11.7, 2, -2.87, -11.7, 2, 2.87, -7.23, 2, 7.52, 0, 0, 9.1, 0.1, 0, 9, 0, 0, 8.9, -0.1, 0, 9, 0, 4, 11, 4, 4, 9, 0, 4, 7, -4, 4, 9, 0, 8, 9.1, 0.1, 8, 9, 0, 8, 8.9, -0.1, 8, 9, 0, 2, 11.1, 0.1, 2, 11, 0, 2, 10.9, -0.1, 2, 11, 0, 4, 12, 2, 4, 11, 0, 4, 10, -2, 4, 11, 0, 6, 11.1, 0.1, 6, 11, 0, 6, 10.9, -0.1, 6, 11], [0, 11, 10, 15, 1, 12, 11, 15, 3, 12, 2, 15, 4, 13, 3, 15, 5, 14, 4, 15, 5, 16, 15, 15, 6, 17, 16, 15, 8, 17, 7, 15, 9, 18, 8, 15, 0, 19, 9, 15, 10, 21, 20, 15, 11, 22, 21, 15, 13, 22, 12, 15, 14, 23, 13, 15, 15, 24, 14, 15, 15, 26, 25, 15, 16, 27, 26, 15, 18, 27, 17, 15, 19, 28, 18, 15, 10, 29, 19, 15, 21, 30, 20, 15, 22, 31, 21, 15, 23, 32, 22, 15, 23, 34, 33, 15, 24, 35, 34, 15, 26, 35, 25, 15, 27, 36, 26, 15, 28, 37, 27, 15, 28, 39, 38, 15, 29, 30, 39, 15, 30, 41, 40, 15, 31, 42, 41, 15, 32, 43, 42, 15, 34, 43, 33, 15, 35, 44, 34, 15, 35, 46, 45, 15, 36, 47, 46, 15, 37, 48, 47, 15, 39, 48, 38, 15, 30, 49, 39, 15, 40, 51, 50, 15, 41, 52, 51, 15, 43, 52, 42, 15, 44, 53, 43, 15, 45, 54, 44, 15, 45, 56, 55, 15, 46, 57, 56, 15, 48, 57, 47, 15, 49, 58, 48, 15, 40, 59, 49, 15, 1, 0, 4, 15, 53, 55, 57, 15, 60, 71, 70, 5, 61, 72, 71, 5, 63, 72, 62, 5, 64, 73, 63, 5, 65, 74, 64, 5, 65, 76, 75, 5, 66, 77, 76, 5, 68, 77, 67, 5, 69, 78, 68, 5, 60, 79, 69, 5, 66, 62, 60, 5, 77, 78, 73, 5, 81, 90, 80, 3, 82, 91, 81, 3, 83, 92, 82, 3, 83, 94, 93, 3, 84, 95, 94, 3, 86, 95, 85, 3, 87, 96, 86, 3, 88, 97, 87, 3, 88, 99, 98, 3, 89, 90, 99, 3, 90, 101, 100, 3, 91, 102, 101, 3, 93, 102, 92, 3, 94, 103, 93, 3, 95, 104, 94, 3, 95, 106, 105, 3, 96, 107, 106, 3, 98, 107, 97, 3, 99, 108, 98, 3, 90, 109, 99, 3, 100, 111, 110, 3, 101, 112, 111, 3, 103, 112, 102, 3, 104, 113, 103, 3, 105, 114, 104, 3, 105, 116, 115, 3, 106, 117, 116, 3, 108, 117, 107, 3, 109, 118, 108, 3, 100, 119, 109, 3, 81, 80, 84, 3, 113, 115, 117, 3, 123, 120, 122, 3, 127, 126, 125, 3, 125, 121, 120, 3, 126, 122, 121, 3, 122, 128, 123, 3, 123, 129, 124, 3, 124, 125, 120, 3, 130, 132, 133, 4, 136, 134, 137, 4, 134, 131, 130, 4, 131, 136, 132, 4, 132, 137, 133, 4, 133, 134, 130, 4, 138, 140, 139, 7, 143, 141, 142, 7, 139, 141, 138, 7, 140, 142, 139, 7, 140, 141, 143, 7, 147, 145, 144, 1, 151, 149, 150, 1, 145, 148, 144, 1, 145, 150, 149, 1, 146, 151, 150, 1, 144, 151, 147, 1, 155, 153, 152, 1, 159, 157, 158, 1, 153, 156, 152, 1, 153, 158, 157, 1, 154, 159, 158, 1, 152, 159, 155, 1, 163, 161, 160, 1, 167, 165, 166, 1, 161, 164, 160, 1, 161, 166, 165, 1, 162, 167, 166, 1, 160, 167, 163, 1, 169, 171, 168, 3, 175, 173, 172, 3, 172, 169, 168, 3, 169, 174, 170, 3, 170, 175, 171, 3, 175, 168, 171, 3, 178, 176, 179, 3, 181, 183, 184, 3, 177, 181, 176, 3, 178, 182, 177, 3, 178, 184, 183, 3, 179, 185, 184, 3, 180, 181, 185, 3, 186, 188, 187, 4, 190, 192, 193, 4, 187, 190, 186, 4, 187, 192, 191, 4, 188, 193, 192, 4, 189, 190, 193, 4, 194, 195, 196, 7, 199, 198, 197, 7, 197, 195, 194, 7, 198, 196, 195, 7, 196, 197, 194, 7, 201, 203, 200, 1, 207, 205, 204, 1, 204, 201, 200, 1, 201, 206, 202, 1, 202, 207, 203, 1, 207, 200, 203, 1, 209, 211, 208, 1, 215, 213, 212, 1, 212, 209, 208, 1, 209, 214, 210, 1, 210, 215, 211, 1, 215, 208, 211, 1, 217, 219, 216, 1, 223, 221, 220, 1, 220, 217, 216, 1, 217, 222, 218, 1, 218, 223, 219, 1, 223, 216, 219, 1, 227, 225, 224, 3, 231, 229, 230, 3, 225, 228, 224, 3, 225, 230, 229, 3, 226, 231, 230, 3, 224, 231, 227, 3, 233, 242, 232, 1, 234, 243, 233, 1, 235, 244, 234, 1, 236, 245, 235, 1, 237, 246, 236, 1, 238, 247, 237, 1, 239, 248, 238, 1, 240, 249, 239, 1, 241, 250, 240, 1, 232, 251, 241, 1, 233, 232, 236, 1, 249, 250, 251, 1, 253, 262, 252, 4, 254, 263, 253, 4, 255, 264, 254, 4, 256, 265, 255, 4, 257, 266, 256, 4, 258, 267, 257, 4, 259, 268, 258, 4, 260, 269, 259, 4, 261, 270, 260, 4, 252, 271, 261, 4, 253, 252, 256, 4, 269, 270, 271, 4, 273, 276, 272, 4, 273, 278, 277, 4, 275, 278, 274, 4, 275, 276, 279, 4, 276, 281, 280, 4, 278, 281, 277, 4, 278, 283, 282, 4, 276, 283, 279, 4, 275, 273, 272, 4, 281, 283, 280, 4, 285, 288, 284, 8, 285, 290, 289, 8, 287, 290, 286, 8, 287, 288, 291, 8, 288, 293, 292, 8, 290, 293, 289, 8, 290, 295, 294, 8, 288, 295, 291, 8, 287, 285, 284, 8, 293, 295, 292, 8, 0, 1, 11, 15, 1, 2, 12, 15, 3, 13, 12, 15, 4, 14, 13, 15, 5, 15, 14, 15, 5, 6, 16, 15, 6, 7, 17, 15, 8, 18, 17, 15, 9, 19, 18, 15, 0, 10, 19, 15, 10, 11, 21, 15, 11, 12, 22, 15, 13, 23, 22, 15, 14, 24, 23, 15, 15, 25, 24, 15, 15, 16, 26, 15, 16, 17, 27, 15, 18, 28, 27, 15, 19, 29, 28, 15, 10, 20, 29, 15, 21, 31, 30, 15, 22, 32, 31, 15, 23, 33, 32, 15, 23, 24, 34, 15, 24, 25, 35, 15, 26, 36, 35, 15, 27, 37, 36, 15, 28, 38, 37, 15, 28, 29, 39, 15, 29, 20, 30, 15, 30, 31, 41, 15, 31, 32, 42, 15, 32, 33, 43, 15, 34, 44, 43, 15, 35, 45, 44, 15, 35, 36, 46, 15, 36, 37, 47, 15, 37, 38, 48, 15, 39, 49, 48, 15, 30, 40, 49, 15, 40, 41, 51, 15, 41, 42, 52, 15, 43, 53, 52, 15, 44, 54, 53, 15, 45, 55, 54, 15, 45, 46, 56, 15, 46, 47, 57, 15, 48, 58, 57, 15, 49, 59, 58, 15, 40, 50, 59, 15, 0, 9, 6, 15, 9, 8, 6, 15, 8, 7, 6, 15, 6, 5, 0, 15, 5, 4, 0, 15, 4, 3, 2, 15, 2, 1, 4, 15, 59, 50, 51, 15, 51, 52, 53, 15, 53, 54, 55, 15, 55, 56, 57, 15, 57, 58, 53, 15, 58, 59, 53, 15, 59, 51, 53, 15, 60, 61, 71, 5, 61, 62, 72, 5, 63, 73, 72, 5, 64, 74, 73, 5, 65, 75, 74, 5, 65, 66, 76, 5, 66, 67, 77, 5, 68, 78, 77, 5, 69, 79, 78, 5, 60, 70, 79, 5, 60, 69, 68, 5, 68, 67, 66, 5, 66, 65, 64, 5, 64, 63, 62, 5, 62, 61, 60, 5, 60, 68, 66, 5, 66, 64, 62, 5, 79, 70, 71, 5, 71, 72, 79, 5, 72, 73, 78, 5, 79, 72, 78, 5, 73, 74, 77, 5, 74, 75, 76, 5, 77, 74, 76, 5, 81, 91, 90, 3, 82, 92, 91, 3, 83, 93, 92, 3, 83, 84, 94, 3, 84, 85, 95, 3, 86, 96, 95, 3, 87, 97, 96, 3, 88, 98, 97, 3, 88, 89, 99, 3, 89, 80, 90, 3, 90, 91, 101, 3, 91, 92, 102, 3, 93, 103, 102, 3, 94, 104, 103, 3, 95, 105, 104, 3, 95, 96, 106, 3, 96, 97, 107, 3, 98, 108, 107, 3, 99, 109, 108, 3, 90, 100, 109, 3, 100, 101, 111, 3, 101, 102, 112, 3, 103, 113, 112, 3, 104, 114, 113, 3, 105, 115, 114, 3, 105, 106, 116, 3, 106, 107, 117, 3, 108, 118, 117, 3, 109, 119, 118, 3, 100, 110, 119, 3, 80, 89, 86, 3, 89, 88, 86, 3, 88, 87, 86, 3, 86, 85, 80, 3, 85, 84, 80, 3, 84, 83, 82, 3, 82, 81, 84, 3, 119, 110, 111, 3, 111, 112, 113, 3, 113, 114, 115, 3, 115, 116, 117, 3, 117, 118, 113, 3, 118, 119, 113, 3, 119, 111, 113, 3, 124, 120, 123, 3, 120, 121, 122, 3, 125, 129, 128, 3, 128, 127, 125, 3, 125, 126, 121, 3, 126, 127, 122, 3, 122, 127, 128, 3, 123, 128, 129, 3, 124, 129, 125, 3, 130, 131, 132, 4, 136, 135, 134, 4, 134, 135, 131, 4, 131, 135, 136, 4, 132, 136, 137, 4, 133, 137, 134, 4, 139, 142, 141, 7, 140, 143, 142, 7, 140, 138, 141, 7, 147, 146, 145, 1, 151, 148, 149, 1, 145, 149, 148, 1, 145, 146, 150, 1, 146, 147, 151, 1, 144, 148, 151, 1, 155, 154, 153, 1, 159, 156, 157, 1, 153, 157, 156, 1, 153, 154, 158, 1, 154, 155, 159, 1, 152, 156, 159, 1, 163, 162, 161, 1, 167, 164, 165, 1, 161, 165, 164, 1, 161, 162, 166, 1, 162, 163, 167, 1, 160, 164, 167, 1, 169, 170, 171, 3, 175, 174, 173, 3, 172, 173, 169, 3, 169, 173, 174, 3, 170, 174, 175, 3, 175, 172, 168, 3, 177, 176, 178, 3, 176, 180, 179, 3, 184, 185, 181, 3, 181, 182, 183, 3, 177, 182, 181, 3, 178, 183, 182, 3, 178, 179, 184, 3, 179, 180, 185, 3, 180, 176, 181, 3, 186, 189, 188, 4, 190, 191, 192, 4, 187, 191, 190, 4, 187, 188, 192, 4, 188, 189, 193, 4, 189, 186, 190, 4, 197, 198, 195, 7, 198, 199, 196, 7, 196, 199, 197, 7, 201, 202, 203, 1, 207, 206, 205, 1, 204, 205, 201, 1, 201, 205, 206, 1, 202, 206, 207, 1, 207, 204, 200, 1, 209, 210, 211, 1, 215, 214, 213, 1, 212, 213, 209, 1, 209, 213, 214, 1, 210, 214, 215, 1, 215, 212, 208, 1, 217, 218, 219, 1, 223, 222, 221, 1, 220, 221, 217, 1, 217, 221, 222, 1, 218, 222, 223, 1, 223, 220, 216, 1, 227, 226, 225, 3, 231, 228, 229, 3, 225, 229, 228, 3, 225, 226, 230, 3, 226, 227, 231, 3, 224, 228, 231, 3, 233, 243, 242, 1, 234, 244, 243, 1, 235, 245, 244, 1, 236, 246, 245, 1, 237, 247, 246, 1, 238, 248, 247, 1, 239, 249, 248, 1, 240, 250, 249, 1, 241, 251, 250, 1, 232, 242, 251, 1, 232, 241, 238, 1, 241, 240, 238, 1, 240, 239, 238, 1, 238, 237, 232, 1, 237, 236, 232, 1, 236, 235, 234, 1, 234, 233, 236, 1, 251, 242, 247, 1, 242, 243, 247, 1, 243, 244, 245, 1, 245, 246, 243, 1, 246, 247, 243, 1, 247, 248, 251, 1, 248, 249, 251, 1, 253, 263, 262, 4, 254, 264, 263, 4, 255, 265, 264, 4, 256, 266, 265, 4, 257, 267, 266, 4, 258, 268, 267, 4, 259, 269, 268, 4, 260, 270, 269, 4, 261, 271, 270, 4, 252, 262, 271, 4, 252, 261, 258, 4, 261, 260, 258, 4, 260, 259, 258, 4, 258, 257, 252, 4, 257, 256, 252, 4, 256, 255, 254, 4, 254, 253, 256, 4, 271, 262, 267, 4, 262, 263, 267, 4, 263, 264, 265, 4, 265, 266, 263, 4, 266, 267, 263, 4, 267, 268, 271, 4, 268, 269, 271, 4, 273, 277, 276, 4, 273, 274, 278, 4, 275, 279, 278, 4, 275, 272, 276, 4, 276, 277, 281, 4, 278, 282, 281, 4, 278, 279, 283, 4, 276, 280, 283, 4, 275, 274, 273, 4, 281, 282, 283, 4, 285, 289, 288, 8, 285, 286, 290, 8, 287, 291, 290, 8, 287, 284, 288, 8, 288, 289, 293, 8, 290, 294, 293, 8, 290, 291, 295, 8, 288, 292, 295, 8, 287, 286, 285, 8, 293, 294, 295, 8]], "head1": [[0, -10, 7.6, 1.35, -10, 7.2, 2.34, -10, 6.1, 2.7, -10, 4.6, 2.34, -10, 3.1, 1.35, -10, 2, 0, -10, 1.6, -1.35, -10, 2, -2.34, -10, 3.1, -2.7, -10, 4.6, -2.34, -10, 6.1, -1.35, -10, 7.2, 0, -7, 8.4, 3.25, -7, 7.48, 5.63, -7, 4.95, 6.5, -7, 1.5, 5.63, -7, -1.95, 3.25, -7, -4.48, 0, -7, -5.4, -3.25, -7, -4.48, -5.63, -7, -1.95, -6.5, -7, 1.5, -5.63, -7, 4.95, -3.25, -7, 7.48, 0, -1, 9, 4.05, -1, 7.93, 7.01, -1, 5, 8.1, -1, 1, 7.01, -1, -3, 4.05, -1, -5.93, 0, -1, -7, -4.05, -1, -5.93, -7.01, -1, -3, -8.1, -1, 1, -7.01, -1, 5, -4.05, -1, 7.93, 0, 6, 8.3, 4, 6, 7.19, 6.93, 6, 4.15, 8, 6, 0, 6.93, 6, -4.15, 4, 6, -7.19, 0, 6, -8.3, -4, 6, -7.19, -6.93, 6, -4.15, -8, 6, -0, -6.93, 6, 4.15, -4, 6, 7.19, 0, 10, 6, 2.5, 10, 5.2, 4.33, 10, 3, 5, 10, 0, 4.33, 10, -3, 2.5, 10, -5.2, 0, 10, -6, -2.5, 10, -5.2, -4.33, 10, -3, -5, 10, -0, -4.33, 10, 3, -2.5, 10, 5.2, -7.8, -4.3, 0.9, -7.71, -4.3, 0.85, -7.71, -4.3, 0.75, -7.8, -4.3, 0.7, -7.89, -4.3, 0.75, -7.89, -4.3, 0.85, -7.8, -1, 2.5, -6.41, -1, 1.65, -6.41, -1, -0.05, -7.8, -1, -0.9, -9.19, -1, -0.05, -9.19, -1, 1.65, -7.8, 2.3, 0.9, -7.71, 2.3, 0.85, -7.71, 2.3, 0.75, -7.8, 2.3, 0.7, -7.89, 2.3, 0.75, -7.89, 2.3, 0.85, -1, 0.4, 9.1, -7, 2, 6.4, -5, -0.9, 8.2, -2, -1.3, 9.2, -1, 0.4, 8.45, -7, 2, 5.75, -5, -0.9, 7.55, -2, -1.3, 8.55, -1.6, 0.1, 9.3, -5.9, 1.2, 7.9, -4, -0.6, 8.9, -2, -0.75, 9.3, -1.6, 0.1, 8.65, -5.9, 1.2, 7.25, -4, -0.6, 8.25, -2, -0.75, 8.65, -3.35, -0.9, 9.1, -3.26, -0.9, 9.05, -3.26, -0.9, 8.95, -3.35, -0.9, 8.9, -3.44, -0.9, 8.95, -3.44, -0.9, 9.05, -3.35, 0.1, 9.65, -2.59, 0.1, 9.32, -2.59, 0.1, 8.68, -3.35, 0.1, 8.35, -4.11, 0.1, 8.68, -4.11, 0.1, 9.32, -3.35, 1.1, 9.1, -3.26, 1.1, 9.05, -3.26, 1.1, 8.95, -3.35, 1.1, 8.9, -3.44, 1.1, 8.95, -3.44, 1.1, 9.05, -0.9, 1.1, 9.2, -6, 3.4, 7.2, -7, 2.6, 6.4, -1, 2.4, 9.2, -0.9, 1.1, 8.55, -6, 3.4, 6.55, -7, 2.6, 5.75, -1, 2.4, 8.55, -6, -2, 6.9, -7.4, -1, 4.9, -5, -6, 6.4, -6, -2, 6.25, -7.4, -1, 4.25, -5, -6, 5.75, 7.8, -4.3, 0.9, 7.89, -4.3, 0.85, 7.89, -4.3, 0.75, 7.8, -4.3, 0.7, 7.71, -4.3, 0.75, 7.71, -4.3, 0.85, 7.8, -1, 2.5, 9.19, -1, 1.65, 9.19, -1, -0.05, 7.8, -1, -0.9, 6.41, -1, -0.05, 6.41, -1, 1.65, 7.8, 2.3, 0.9, 7.89, 2.3, 0.85, 7.89, 2.3, 0.75, 7.8, 2.3, 0.7, 7.71, 2.3, 0.75, 7.71, 2.3, 0.85, 1, 0.4, 9.1, 7, 2, 6.4, 5, -0.9, 8.2, 2, -1.3, 9.2, 1, 0.4, 8.45, 7, 2, 5.75, 5, -0.9, 7.55, 2, -1.3, 8.55, 1.6, 0.1, 9.3, 5.9, 1.2, 7.9, 4, -0.6, 8.9, 2, -0.75, 9.3, 1.6, 0.1, 8.65, 5.9, 1.2, 7.25, 4, -0.6, 8.25, 2, -0.75, 8.65, 3.35, -0.9, 9.1, 3.44, -0.9, 9.05, 3.44, -0.9, 8.95, 3.35, -0.9, 8.9, 3.26, -0.9, 8.95, 3.26, -0.9, 9.05, 3.35, 0.1, 9.65, 4.11, 0.1, 9.32, 4.11, 0.1, 8.68, 3.35, 0.1, 8.35, 2.59, 0.1, 8.68, 2.59, 0.1, 9.32, 3.35, 1.1, 9.1, 3.44, 1.1, 9.05, 3.44, 1.1, 8.95, 3.35, 1.1, 8.9, 3.26, 1.1, 8.95, 3.26, 1.1, 9.05, 0.9, 1.1, 9.2, 6, 3.4, 7.2, 7, 2.6, 6.4, 1, 2.4, 9.2, 0.9, 1.1, 8.55, 6, 3.4, 6.55, 7, 2.6, 5.75, 1, 2.4, 8.55, 6, -2, 6.9, 7.4, -1, 4.9, 5, -6, 6.4, 6, -2, 6.25, 7.4, -1, 4.25, 5, -6, 5.75, 0, -4.8, 9, 0.1, -4.8, 8.9, 0, -4.8, 8.8, -0.1, -4.8, 8.9, 0, -2.2, 10.9, 1.25, -2.2, 8.9, 0, -2.2, 6.9, -1.25, -2.2, 8.9, 0, 0.4, 9, 0.1, 0.4, 8.9, 0, 0.4, 8.8, -0.1, 0.4, 8.9, -2.8, -5.3, 8.6, 0.4, -5, 9, 2.3, -5.4, 8.6, -0.3, -5.9, 8.9, -2.8, -5.3, 7.95, 0.4, -5, 8.35, 2.3, -5.4, 7.95, -0.3, -5.9, 8.25], [1, 12, 0, 5, 2, 13, 1, 5, 3, 14, 2, 5, 4, 15, 3, 5, 5, 16, 4, 5, 6, 17, 5, 5, 6, 19, 18, 5, 7, 20, 19, 5, 8, 21, 20, 5, 9, 22, 21, 5, 10, 23, 22, 5, 11, 12, 23, 5, 13, 24, 12, 5, 14, 25, 13, 5, 15, 26, 14, 5, 16, 27, 15, 5, 17, 28, 16, 5, 18, 29, 17, 5, 18, 31, 30, 5, 19, 32, 31, 5, 20, 33, 32, 5, 21, 34, 33, 5, 22, 35, 34, 5, 23, 24, 35, 5, 25, 36, 24, 5, 26, 37, 25, 5, 27, 38, 26, 5, 28, 39, 27, 5, 29, 40, 28, 5, 30, 41, 29, 5, 30, 43, 42, 5, 31, 44, 43, 5, 32, 45, 44, 5, 33, 46, 45, 5, 34, 47, 46, 5, 35, 36, 47, 5, 36, 49, 48, 5, 37, 50, 49, 5, 38, 51, 50, 5, 40, 51, 39, 5, 41, 52, 40, 5, 42, 53, 41, 5, 42, 55, 54, 5, 43, 56, 55, 5, 44, 57, 56, 5, 46, 57, 45, 5, 47, 58, 46, 5, 36, 59, 47, 5, 2, 1, 10, 5, 57, 58, 51, 5, 60, 67, 66, 5, 61, 68, 67, 5, 63, 68, 62, 5, 63, 70, 69, 5, 65, 70, 64, 5, 60, 71, 65, 5, 67, 72, 66, 5, 68, 73, 67, 5, 68, 75, 74, 5, 70, 75, 69, 5, 71, 76, 70, 5, 71, 72, 77, 5, 62, 61, 60, 5, 76, 77, 73, 5, 78, 80, 81, 0, 84, 82, 85, 0, 82, 79, 78, 0, 79, 84, 80, 0, 80, 85, 81, 0, 85, 78, 81, 0, 86, 88, 89, 7, 92, 90, 93, 7, 90, 87, 86, 7, 87, 92, 88, 7, 88, 93, 89, 7, 93, 86, 89, 7, 95, 100, 94, 0, 96, 101, 95, 0, 96, 103, 102, 0, 98, 103, 97, 0, 99, 104, 98, 0, 99, 100, 105, 0, 100, 107, 106, 0, 102, 107, 101, 0, 103, 108, 102, 0, 103, 110, 109, 0, 105, 110, 104, 0, 100, 111, 105, 0, 96, 95, 94, 0, 110, 111, 107, 0, 112, 114, 113, 6, 119, 117, 118, 6, 113, 116, 112, 6, 114, 117, 113, 6, 114, 119, 118, 6, 112, 119, 115, 6, 120, 121, 122, 14, 125, 124, 123, 14, 123, 121, 120, 14, 121, 125, 122, 14, 122, 123, 120, 14, 126, 133, 132, 5, 128, 133, 127, 5, 129, 134, 128, 5, 129, 136, 135, 5, 130, 137, 136, 5, 126, 137, 131, 5, 133, 138, 132, 5, 134, 139, 133, 5, 134, 141, 140, 5, 136, 141, 135, 5, 137, 142, 136, 5, 137, 138, 143, 5, 127, 126, 130, 5, 142, 143, 139, 5, 144, 146, 145, 0, 148, 150, 151, 0, 145, 148, 144, 0, 145, 150, 149, 0, 146, 151, 150, 0, 144, 151, 147, 0, 152, 154, 153, 7, 156, 158, 159, 7, 153, 156, 152, 7, 153, 158, 157, 7, 154, 159, 158, 7, 152, 159, 155, 7, 161, 166, 160, 0, 162, 167, 161, 0, 162, 169, 168, 0, 164, 169, 163, 0, 165, 170, 164, 0, 165, 166, 171, 0, 166, 173, 172, 0, 168, 173, 167, 0, 169, 174, 168, 0, 169, 176, 175, 0, 171, 176, 170, 0, 166, 177, 171, 0, 162, 161, 160, 0, 176, 177, 173, 0, 178, 180, 181, 6, 185, 183, 182, 6, 182, 179, 178, 6, 183, 180, 179, 6, 180, 185, 181, 6, 185, 178, 181, 6, 186, 188, 187, 14, 191, 189, 190, 14, 187, 189, 186, 14, 187, 191, 190, 14, 188, 189, 191, 14, 192, 197, 196, 5, 194, 197, 193, 5, 194, 199, 198, 5, 192, 199, 195, 5, 197, 200, 196, 5, 197, 202, 201, 5, 199, 202, 198, 5, 199, 200, 203, 5, 194, 192, 195, 5, 200, 202, 203, 5, 207, 205, 204, 1, 211, 209, 210, 1, 204, 209, 208, 1, 206, 209, 205, 1, 206, 211, 210, 1, 204, 211, 207, 1, 1, 13, 12, 5, 2, 14, 13, 5, 3, 15, 14, 5, 4, 16, 15, 5, 5, 17, 16, 5, 6, 18, 17, 5, 6, 7, 19, 5, 7, 8, 20, 5, 8, 9, 21, 5, 9, 10, 22, 5, 10, 11, 23, 5, 11, 0, 12, 5, 13, 25, 24, 5, 14, 26, 25, 5, 15, 27, 26, 5, 16, 28, 27, 5, 17, 29, 28, 5, 18, 30, 29, 5, 18, 19, 31, 5, 19, 20, 32, 5, 20, 21, 33, 5, 21, 22, 34, 5, 22, 23, 35, 5, 23, 12, 24, 5, 25, 37, 36, 5, 26, 38, 37, 5, 27, 39, 38, 5, 28, 40, 39, 5, 29, 41, 40, 5, 30, 42, 41, 5, 30, 31, 43, 5, 31, 32, 44, 5, 32, 33, 45, 5, 33, 34, 46, 5, 34, 35, 47, 5, 35, 24, 36, 5, 36, 37, 49, 5, 37, 38, 50, 5, 38, 39, 51, 5, 40, 52, 51, 5, 41, 53, 52, 5, 42, 54, 53, 5, 42, 43, 55, 5, 43, 44, 56, 5, 44, 45, 57, 5, 46, 58, 57, 5, 47, 59, 58, 5, 36, 48, 59, 5, 0, 11, 1, 5, 11, 10, 1, 5, 10, 9, 3, 5, 9, 8, 4, 5, 8, 7, 5, 5, 7, 6, 5, 5, 5, 4, 8, 5, 4, 3, 9, 5, 3, 2, 10, 5, 59, 48, 49, 5, 49, 50, 59, 5, 50, 51, 58, 5, 59, 50, 58, 5, 51, 52, 56, 5, 52, 53, 55, 5, 53, 54, 55, 5, 55, 56, 52, 5, 56, 57, 51, 5, 60, 61, 67, 5, 61, 62, 68, 5, 63, 69, 68, 5, 63, 64, 70, 5, 65, 71, 70, 5, 60, 66, 71, 5, 67, 73, 72, 5, 68, 74, 73, 5, 68, 69, 75, 5, 70, 76, 75, 5, 71, 77, 76, 5, 71, 66, 72, 5, 60, 65, 62, 5, 65, 64, 62, 5, 64, 63, 62, 5, 77, 72, 73, 5, 73, 74, 75, 5, 75, 76, 73, 5, 78, 79, 80, 0, 84, 83, 82, 0, 82, 83, 79, 0, 79, 83, 84, 0, 80, 84, 85, 0, 85, 82, 78, 0, 86, 87, 88, 7, 92, 91, 90, 7, 90, 91, 87, 7, 87, 91, 92, 7, 88, 92, 93, 7, 93, 90, 86, 7, 95, 101, 100, 0, 96, 102, 101, 0, 96, 97, 103, 0, 98, 104, 103, 0, 99, 105, 104, 0, 99, 94, 100, 0, 100, 101, 107, 0, 102, 108, 107, 0, 103, 109, 108, 0, 103, 104, 110, 0, 105, 111, 110, 0, 100, 106, 111, 0, 94, 99, 96, 0, 99, 98, 96, 0, 98, 97, 96, 0, 111, 106, 107, 0, 107, 108, 109, 0, 109, 110, 107, 0, 112, 115, 114, 6, 119, 116, 117, 6, 113, 117, 116, 6, 114, 118, 117, 6, 114, 115, 119, 6, 112, 116, 119, 6, 123, 124, 121, 14, 121, 124, 125, 14, 122, 125, 123, 14, 126, 127, 133, 5, 128, 134, 133, 5, 129, 135, 134, 5, 129, 130, 136, 5, 130, 131, 137, 5, 126, 132, 137, 5, 133, 139, 138, 5, 134, 140, 139, 5, 134, 135, 141, 5, 136, 142, 141, 5, 137, 143, 142, 5, 137, 132, 138, 5, 126, 131, 130, 5, 130, 129, 128, 5, 128, 127, 130, 5, 143, 138, 139, 5, 139, 140, 141, 5, 141, 142, 139, 5, 144, 147, 146, 0, 148, 149, 150, 0, 145, 149, 148, 0, 145, 146, 150, 0, 146, 147, 151, 0, 144, 148, 151, 0, 152, 155, 154, 7, 156, 157, 158, 7, 153, 157, 156, 7, 153, 154, 158, 7, 154, 155, 159, 7, 152, 156, 159, 7, 161, 167, 166, 0, 162, 168, 167, 0, 162, 163, 169, 0, 164, 170, 169, 0, 165, 171, 170, 0, 165, 160, 166, 0, 166, 167, 173, 0, 168, 174, 173, 0, 169, 175, 174, 0, 169, 170, 176, 0, 171, 177, 176, 0, 166, 172, 177, 0, 160, 165, 162, 0, 165, 164, 162, 0, 164, 163, 162, 0, 177, 172, 173, 0, 173, 174, 175, 0, 175, 176, 173, 0, 178, 179, 180, 6, 185, 184, 183, 6, 182, 183, 179, 6, 183, 184, 180, 6, 180, 184, 185, 6, 185, 182, 178, 6, 187, 190, 189, 14, 187, 188, 191, 14, 188, 186, 189, 14, 192, 193, 197, 5, 194, 198, 197, 5, 194, 195, 199, 5, 192, 196, 199, 5, 197, 201, 200, 5, 197, 198, 202, 5, 199, 203, 202, 5, 199, 196, 200, 5, 194, 193, 192, 5, 200, 201, 202, 5, 207, 206, 205, 1, 211, 208, 209, 1, 204, 205, 209, 1, 206, 210, 209, 1, 206, 207, 211, 1, 204, 208, 211, 1]], "hair1": [[0, -7, 2, 4.7, -7, 0.85, 7.61, -7, -2.15, 7.61, -7, -5.85, 4.7, -7, -8.85, 0, -7, -10, -4.7, -7, -8.85, -7.61, -7, -5.85, -7.61, -7, -2.15, -4.7, -7, 0.85, 0, 3, 8, 5.29, 3, 6.28, 8.56, 3, 1.78, 8.56, 3, -3.78, 5.29, 3, -8.28, 0, 3, -10, -5.29, 3, -8.28, -8.56, 3, -3.78, -8.56, 3, 1.78, -5.29, 3, 6.28, 0, 9, 9, 5.64, 9, 7.28, 9.13, 9, 2.78, 9.13, 9, -2.78, 5.64, 9, -7.28, 0, 9, -9, -5.64, 9, -7.28, -9.13, 9, -2.78, -9.13, 9, 2.78, -5.64, 9, 7.28, -2, 13, 6, 1.53, 13, 4.66, 3.71, 13, 1.16, 3.71, 13, -3.16, 1.53, 13, -6.66, -2, 13, -8, -5.53, 13, -6.66, -7.71, 13, -3.16, -7.71, 13, 1.16, -5.53, 13, 4.66, -3, 14, 1, -2.41, 14, 0.62, -2.05, 14, -0.38, -2.05, 14, -1.62, -2.41, 14, -2.62, -3, 14, -3, -3.59, 14, -2.62, -3.95, 14, -1.62, -3.95, 14, -0.38, -3.59, 14, 0.62, -9, 2, 6.43, -8.76, 2, 6.26, -8.85, 2, 5.98, -9.15, 2, 5.98, -9.24, 2, 6.26, -7, 8, 7.9, -4.15, 8, 5.83, -5.24, 8, 2.47, -8.76, 8, 2.47, -9.85, 8, 5.83, -4, 14, -0.8, -3.81, 14, -0.94, -3.88, 14, -1.16, -4.12, 14, -1.16, -4.19, 14, -0.94, -6, 3.4, 7.21, -5.76, 3.4, 7.04, -5.85, 3.4, 6.76, -6.15, 3.4, 6.76, -6.24, 3.4, 7.04, -4, 8, 8.8, -1.15, 8, 6.73, -2.24, 8, 3.37, -5.76, 8, 3.37, -6.85, 8, 6.73, -1, 15.68, -0.8, -0.81, 15.68, -0.94, -0.88, 15.68, -1.16, -1.12, 15.68, -1.16, -1.19, 15.68, -0.94, -3, 4.8, 7.99, -2.76, 4.8, 7.82, -2.85, 4.8, 7.54, -3.15, 4.8, 7.54, -3.24, 4.8, 7.82, -1, 8, 9.7, 1.85, 8, 7.63, 0.76, 8, 4.27, -2.76, 8, 4.27, -3.85, 8, 7.63, 2, 15.82, -0.8, 2.19, 15.82, -0.94, 2.12, 15.82, -1.16, 1.88, 15.82, -1.16, 1.81, 15.82, -0.94, 0, 2, 7.73, 0.24, 2, 7.56, 0.15, 2, 7.28, -0.15, 2, 7.28, -0.24, 2, 7.56, 2, 8, 9.4, 4.85, 8, 7.33, 3.76, 8, 3.97, 0.24, 8, 3.97, -0.85, 8, 7.33, 5, 14.28, -0.8, 5.19, 14.28, -0.94, 5.12, 14.28, -1.16, 4.88, 14.28, -1.16, 4.81, 14.28, -0.94, 3, 3.4, 6.95, 3.24, 3.4, 6.78, 3.15, 3.4, 6.5, 2.85, 3.4, 6.5, 2.76, 3.4, 6.78, 5, 8, 8.5, 7.85, 8, 6.43, 6.76, 8, 3.07, 3.24, 8, 3.07, 2.15, 8, 6.43, 8, 12.49, -0.8, 8.19, 12.49, -0.94, 8.12, 12.49, -1.16, 7.88, 12.49, -1.16, 7.81, 12.49, -0.94, 6, 4.8, 6.17, 6.24, 4.8, 6, 6.15, 4.8, 5.72, 5.85, 4.8, 5.72, 5.76, 4.8, 6, 8, 8, 7.6, 10.85, 8, 5.53, 9.76, 8, 2.17, 6.24, 8, 2.17, 5.15, 8, 5.53, 11, 12.08, -0.8, 11.19, 12.08, -0.94, 11.12, 12.08, -1.16, 10.88, 12.08, -1.16, 10.81, 12.08, -0.94, -14, -29, -9.7, -13.77, -29, -9.81, -13.71, -29, -10.07, -13.87, -29, -10.27, -14.13, -29, -10.27, -14.29, -29, -10.07, -14.23, -29, -9.81, -9, -10, 1, -6.03, -10, -0.88, -5.3, -10, -5.11, -7.35, -10, -8.5, -10.65, -10, -8.5, -12.7, -10, -5.11, -11.97, -10, -0.88, -8, 5, 5, -5.65, 5, 2.74, -5.08, 5, -2.34, -6.7, 5, -6.41, -9.3, 5, -6.41, -10.92, 5, -2.34, -10.35, 5, 2.74, -6, 11, -2, -5.61, 11, -2.75, -5.51, 11, -4.45, -5.78, 11, -5.8, -6.22, 11, -5.8, -6.49, 11, -4.45, -6.39, 11, -2.75, 14, -29, -9.7, 14.23, -29, -9.81, 14.29, -29, -10.07, 14.13, -29, -10.27, 13.87, -29, -10.27, 13.71, -29, -10.07, 13.77, -29, -9.81, 9, -10, 1, 11.97, -10, -0.88, 12.7, -10, -5.11, 10.65, -10, -8.5, 7.35, -10, -8.5, 5.3, -10, -5.11, 6.03, -10, -0.88, 8, 5, 5, 10.35, 5, 2.74, 10.92, 5, -2.34, 9.3, 5, -6.41, 6.7, 5, -6.41, 5.08, 5, -2.34, 5.65, 5, 2.74, 6, 11, -2, 6.39, 11, -2.75, 6.49, 11, -4.45, 6.22, 11, -5.8, 5.78, 11, -5.8, 5.51, 11, -4.45, 5.61, 11, -2.75], [0, 11, 10, 6, 1, 12, 11, 6, 2, 13, 12, 6, 3, 14, 13, 6, 4, 15, 14, 6, 6, 15, 5, 6, 7, 16, 6, 6, 8, 17, 7, 6, 9, 18, 8, 6, 0, 19, 9, 6, 10, 21, 20, 6, 11, 22, 21, 6, 12, 23, 22, 6, 13, 24, 23, 6, 14, 25, 24, 6, 16, 25, 15, 6, 17, 26, 16, 6, 18, 27, 17, 6, 19, 28, 18, 6, 10, 29, 19, 6, 20, 31, 30, 6, 21, 32, 31, 6, 23, 32, 22, 6, 24, 33, 23, 6, 25, 34, 24, 6, 26, 35, 25, 6, 26, 37, 36, 6, 27, 38, 37, 6, 28, 39, 38, 6, 29, 30, 39, 6, 30, 41, 40, 6, 32, 41, 31, 6, 32, 43, 42, 6, 33, 44, 43, 6, 35, 44, 34, 6, 36, 45, 35, 6, 37, 46, 36, 6, 38, 47, 37, 6, 38, 49, 48, 6, 39, 40, 49, 6, 1, 0, 4, 6, 47, 48, 43, 6, 51, 55, 50, 6, 52, 56, 51, 6, 52, 58, 57, 6, 53, 59, 58, 6, 50, 59, 54, 6, 56, 60, 55, 6, 57, 61, 56, 6, 57, 63, 62, 6, 58, 64, 63, 6, 59, 60, 64, 6, 52, 51, 50, 6, 61, 63, 64, 6, 66, 70, 65, 6, 67, 71, 66, 6, 67, 73, 72, 6, 68, 74, 73, 6, 65, 74, 69, 6, 71, 75, 70, 6, 72, 76, 71, 6, 72, 78, 77, 6, 73, 79, 78, 6, 74, 75, 79, 6, 67, 66, 65, 6, 76, 78, 79, 6, 81, 85, 80, 6, 82, 86, 81, 6, 82, 88, 87, 6, 83, 89, 88, 6, 80, 89, 84, 6, 86, 90, 85, 6, 87, 91, 86, 6, 87, 93, 92, 6, 88, 94, 93, 6, 89, 90, 94, 6, 82, 81, 80, 6, 91, 93, 94, 6, 96, 100, 95, 6, 97, 101, 96, 6, 97, 103, 102, 6, 98, 104, 103, 6, 95, 104, 99, 6, 101, 105, 100, 6, 102, 106, 101, 6, 102, 108, 107, 6, 103, 109, 108, 6, 104, 105, 109, 6, 97, 96, 95, 6, 106, 108, 109, 6, 111, 115, 110, 6, 112, 116, 111, 6, 112, 118, 117, 6, 113, 119, 118, 6, 110, 119, 114, 6, 116, 120, 115, 6, 117, 121, 116, 6, 117, 123, 122, 6, 118, 124, 123, 6, 119, 120, 124, 6, 113, 111, 110, 6, 121, 123, 124, 6, 126, 130, 125, 6, 127, 131, 126, 6, 127, 133, 132, 6, 128, 134, 133, 6, 125, 134, 129, 6, 131, 135, 130, 6, 132, 136, 131, 6, 132, 138, 137, 6, 133, 139, 138, 6, 134, 135, 139, 6, 127, 126, 125, 6, 136, 138, 139, 6, 141, 147, 140, 6, 141, 149, 148, 6, 142, 150, 149, 6, 143, 151, 150, 6, 145, 151, 144, 6, 146, 152, 145, 6, 140, 153, 146, 6, 147, 155, 154, 6, 148, 156, 155, 6, 149, 157, 156, 6, 150, 158, 157, 6, 152, 158, 151, 6, 153, 159, 152, 6, 147, 160, 153, 6, 155, 161, 154, 6, 156, 162, 155, 6, 157, 163, 156, 6, 157, 165, 164, 6, 158, 166, 165, 6, 159, 167, 166, 6, 160, 161, 167, 6, 143, 142, 141, 6, 166, 167, 162, 6, 168, 176, 175, 6, 169, 177, 176, 6, 170, 178, 177, 6, 172, 178, 171, 6, 173, 179, 172, 6, 174, 180, 173, 6, 174, 175, 181, 6, 175, 183, 182, 6, 176, 184, 183, 6, 177, 185, 184, 6, 179, 185, 178, 6, 180, 186, 179, 6, 181, 187, 180, 6, 175, 188, 181, 6, 183, 189, 182, 6, 184, 190, 183, 6, 185, 191, 184, 6, 186, 192, 185, 6, 186, 194, 193, 6, 187, 195, 194, 6, 188, 189, 195, 6, 171, 170, 169, 6, 194, 195, 190, 6, 0, 1, 11, 6, 1, 2, 12, 6, 2, 3, 13, 6, 3, 4, 14, 6, 4, 5, 15, 6, 6, 16, 15, 6, 7, 17, 16, 6, 8, 18, 17, 6, 9, 19, 18, 6, 0, 10, 19, 6, 10, 11, 21, 6, 11, 12, 22, 6, 12, 13, 23, 6, 13, 14, 24, 6, 14, 15, 25, 6, 16, 26, 25, 6, 17, 27, 26, 6, 18, 28, 27, 6, 19, 29, 28, 6, 10, 20, 29, 6, 20, 21, 31, 6, 21, 22, 32, 6, 23, 33, 32, 6, 24, 34, 33, 6, 25, 35, 34, 6, 26, 36, 35, 6, 26, 27, 37, 6, 27, 28, 38, 6, 28, 29, 39, 6, 29, 20, 30, 6, 30, 31, 41, 6, 32, 42, 41, 6, 32, 33, 43, 6, 33, 34, 44, 6, 35, 45, 44, 6, 36, 46, 45, 6, 37, 47, 46, 6, 38, 48, 47, 6, 38, 39, 49, 6, 39, 30, 40, 6, 0, 9, 6, 6, 9, 8, 6, 6, 8, 7, 6, 6, 6, 5, 0, 6, 5, 4, 0, 6, 4, 3, 2, 6, 2, 1, 4, 6, 49, 40, 41, 6, 41, 42, 49, 6, 42, 43, 48, 6, 49, 42, 48, 6, 43, 44, 46, 6, 44, 45, 46, 6, 46, 47, 43, 6, 51, 56, 55, 6, 52, 57, 56, 6, 52, 53, 58, 6, 53, 54, 59, 6, 50, 55, 59, 6, 56, 61, 60, 6, 57, 62, 61, 6, 57, 58, 63, 6, 58, 59, 64, 6, 59, 55, 60, 6, 50, 54, 53, 6, 53, 52, 50, 6, 64, 60, 61, 6, 61, 62, 63, 6, 66, 71, 70, 6, 67, 72, 71, 6, 67, 68, 73, 6, 68, 69, 74, 6, 65, 70, 74, 6, 71, 76, 75, 6, 72, 77, 76, 6, 72, 73, 78, 6, 73, 74, 79, 6, 74, 70, 75, 6, 65, 69, 68, 6, 68, 67, 65, 6, 79, 75, 76, 6, 76, 77, 78, 6, 81, 86, 85, 6, 82, 87, 86, 6, 82, 83, 88, 6, 83, 84, 89, 6, 80, 85, 89, 6, 86, 91, 90, 6, 87, 92, 91, 6, 87, 88, 93, 6, 88, 89, 94, 6, 89, 85, 90, 6, 80, 84, 83, 6, 83, 82, 80, 6, 94, 90, 91, 6, 91, 92, 93, 6, 96, 101, 100, 6, 97, 102, 101, 6, 97, 98, 103, 6, 98, 99, 104, 6, 95, 100, 104, 6, 101, 106, 105, 6, 102, 107, 106, 6, 102, 103, 108, 6, 103, 104, 109, 6, 104, 100, 105, 6, 95, 99, 98, 6, 98, 97, 95, 6, 109, 105, 106, 6, 106, 107, 108, 6, 111, 116, 115, 6, 112, 117, 116, 6, 112, 113, 118, 6, 113, 114, 119, 6, 110, 115, 119, 6, 116, 121, 120, 6, 117, 122, 121, 6, 117, 118, 123, 6, 118, 119, 124, 6, 119, 115, 120, 6, 110, 114, 113, 6, 113, 112, 111, 6, 124, 120, 121, 6, 121, 122, 123, 6, 126, 131, 130, 6, 127, 132, 131, 6, 127, 128, 133, 6, 128, 129, 134, 6, 125, 130, 134, 6, 131, 136, 135, 6, 132, 137, 136, 6, 132, 133, 138, 6, 133, 134, 139, 6, 134, 130, 135, 6, 125, 129, 128, 6, 128, 127, 125, 6, 139, 135, 136, 6, 136, 137, 138, 6, 141, 148, 147, 6, 141, 142, 149, 6, 142, 143, 150, 6, 143, 144, 151, 6, 145, 152, 151, 6, 146, 153, 152, 6, 140, 147, 153, 6, 147, 148, 155, 6, 148, 149, 156, 6, 149, 150, 157, 6, 150, 151, 158, 6, 152, 159, 158, 6, 153, 160, 159, 6, 147, 154, 160, 6, 155, 162, 161, 6, 156, 163, 162, 6, 157, 164, 163, 6, 157, 158, 165, 6, 158, 159, 166, 6, 159, 160, 167, 6, 160, 154, 161, 6, 140, 146, 141, 6, 146, 145, 141, 6, 145, 144, 141, 6, 144, 143, 141, 6, 167, 161, 162, 6, 162, 163, 166, 6, 163, 164, 166, 6, 164, 165, 166, 6, 168, 169, 176, 6, 169, 170, 177, 6, 170, 171, 178, 6, 172, 179, 178, 6, 173, 180, 179, 6, 174, 181, 180, 6, 174, 168, 175, 6, 175, 176, 183, 6, 176, 177, 184, 6, 177, 178, 185, 6, 179, 186, 185, 6, 180, 187, 186, 6, 181, 188, 187, 6, 175, 182, 188, 6, 183, 190, 189, 6, 184, 191, 190, 6, 185, 192, 191, 6, 186, 193, 192, 6, 186, 187, 194, 6, 187, 188, 195, 6, 188, 182, 189, 6, 168, 174, 169, 6, 174, 173, 169, 6, 173, 172, 169, 6, 172, 171, 169, 6, 195, 189, 190, 6, 190, 191, 194, 6, 191, 192, 194, 6, 192, 193, 194, 6]], "body2": [[0, 0, 8, 6.47, 0, 6.47, 10.46, 0, 2.47, 10.46, 0, -2.47, 6.47, 0, -6.47, 0, 0, -8, -6.47, 0, -6.47, -10.46, 0, -2.47, -10.46, 0, 2.47, -6.47, 0, 6.47, 0, 10, 7, 5.29, 10, 5.66, 8.56, 10, 2.16, 8.56, 10, -2.16, 5.29, 10, -5.66, 0, 10, -7, -5.29, 10, -5.66, -8.56, 10, -2.16, -8.56, 10, 2.16, -5.29, 10, 5.66, 0, 21, 9, 9.4, 21, 7.28, 15.22, 21, 2.78, 15.22, 21, -2.78, 9.4, 21, -7.28, 0, 21, -9, -9.4, 21, -7.28, -15.22, 21, -2.78, -15.22, 21, 2.78, -9.4, 21, 7.28, 0, 31, 10, 10.58, 31, 8.09, 17.12, 31, 3.09, 17.12, 31, -3.09, 10.58, 31, -8.09, 0, 31, -10, -10.58, 31, -8.09, -17.12, 31, -3.09, -17.12, 31, 3.09, -10.58, 31, 8.09, 0, 38, 7, 8.23, 38, 5.66, 13.31, 38, 2.16, 13.31, 38, -2.16, 8.23, 38, -5.66, 0, 38, -7, -8.23, 38, -5.66, -13.31, 38, -2.16, -13.31, 38, 2.16, -8.23, 38, 5.66, 0, 41, 6, 3.53, 41, 4.85, 5.71, 41, 1.85, 5.71, 41, -1.85, 3.53, 41, -4.85, 0, 41, -6, -3.53, 41, -4.85, -5.71, 41, -1.85, -5.71, 41, 1.85, -3.53, 41, 4.85, 0, 37, 5, 2.94, 37, 4.05, 4.76, 37, 1.55, 4.76, 37, -1.55, 2.94, 37, -4.05, 0, 37, -5, -2.94, 37, -4.05, -4.76, 37, -1.55, -4.76, 37, 1.55, -2.94, 37, 4.05, 0, 48, 5, 2.35, 48, 4.05, 3.8, 48, 1.55, 3.8, 48, -1.55, 2.35, 48, -4.05, 0, 48, -5, -2.35, 48, -4.05, -3.8, 48, -1.55, -3.8, 48, 1.55, -2.35, 48, 4.05, 0, 35, 9, 5.88, 35, 7.28, 9.51, 35, 2.78, 9.51, 35, -2.78, 5.88, 35, -7.28, 0, 35, -9, -5.88, 35, -7.28, -9.51, 35, -2.78, -9.51, 35, 2.78, -5.88, 35, 7.28, 0, 39, 10, 10.58, 39, 8.09, 17.12, 39, 3.09, 17.12, 39, -3.09, 10.58, 39, -8.09, 0, 39, -10, -10.58, 39, -8.09, -17.12, 39, -3.09, -17.12, 39, 3.09, -10.58, 39, 8.09, 0, 44, 8, 5.88, 44, 6.47, 9.51, 44, 2.47, 9.51, 44, -2.47, 5.88, 44, -6.47, 0, 44, -8, -5.88, 44, -6.47, -9.51, 44, -2.47, -9.51, 44, 2.47, -5.88, 44, 6.47, 0, 42, 6, 3.53, 42, 4.85, 5.71, 42, 1.85, 5.71, 42, -1.85, 3.53, 42, -4.85, 0, 42, -6, -3.53, 42, -4.85, -5.71, 42, -1.85, -5.71, 42, 1.85, -3.53, 42, 4.85, -0.3, 33, 11, -9, 37, 8, -18, 31, 4, -15, 23, 7, -3, 21, 10, -0.3, 33, 8, -9, 37, 5, -18, 31, 1, -15, 23, 4, -3, 21, 7, -0.4, 31, 11.6, -11, 36, 8.8, -9, 33, 9.6, -0.5, 28, 11.5, -0.4, 31, 10.95, -11, 36, 8.15, -9, 33, 8.95, -0.5, 28, 10.85, -4, 22, 10.3, -11, 24, 8, -12, 26, 7.7, -4, 22, 9.65, -11, 24, 7.35, -12, 26, 7.05, 0, 8, 8.8, -10, 11, 5.3, -10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, -10, 11, 4, -10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, -10, 15, 5.3, -10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, -10, 15, 4, -10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, -10, 19, 5.3, -10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, -10, 19, 4, -10, 22, 4.5, 0, 19.5, 8.1, -6, 4, 7, -12, 6, 3, -19, -11, 4, -9, -6, 8, -6, 4, 5, -12, 6, 1, -19, -11, 2, -9, -6, 6, 0.3, 33, 11, 9, 37, 8, 18, 31, 4, 15, 23, 7, 3, 21, 10, 0.3, 33, 8, 9, 37, 5, 18, 31, 1, 15, 23, 4, 3, 21, 7, 0.4, 31, 11.6, 11, 36, 8.8, 9, 33, 9.6, 0.5, 28, 11.5, 0.4, 31, 10.95, 11, 36, 8.15, 9, 33, 8.95, 0.5, 28, 10.85, 4, 22, 10.3, 11, 24, 8, 12, 26, 7.7, 4, 22, 9.65, 11, 24, 7.35, 12, 26, 7.05, 0, 8, 8.8, 10, 11, 5.3, 10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, 10, 11, 4, 10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, 10, 15, 5.3, 10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, 10, 15, 4, 10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, 10, 19, 5.3, 10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, 10, 19, 4, 10, 22, 4.5, 0, 19.5, 8.1, 6, 4, 7, 12, 6, 3, 19, -11, 4, 9, -6, 8, 6, 4, 5, 12, 6, 1, 19, -11, 2, 9, -6, 6, 0, 1, 9, 7.05, 1, 7.28, 11.41, 1, 2.78, 11.41, 1, -2.78, 7.05, 1, -7.28, 0, 1, -9, -7.05, 1, -7.28, -11.41, 1, -2.78, -11.41, 1, 2.78, -7.05, 1, 7.28, 0, 7, 9, 7.05, 7, 7.28, 11.41, 7, 2.78, 11.41, 7, -2.78, 7.05, 7, -7.28, 0, 7, -9, -7.05, 7, -7.28, -11.41, 7, -2.78, -11.41, 7, 2.78, -7.05, 7, 7.28, 0, 1, 9.3, 7.23, 1, 7.52, 11.7, 1, 2.87, 11.7, 1, -2.87, 7.23, 1, -7.52, 0, 1, -9.3, -7.23, 1, -7.52, -11.7, 1, -2.87, -11.7, 1, 2.87, -7.23, 1, 7.52, 0, 2, 9.3, 7.23, 2, 7.52, 11.7, 2, 2.87, 11.7, 2, -2.87, 7.23, 2, -7.52, 0, 2, -9.3, -7.23, 2, -7.52, -11.7, 2, -2.87, -11.7, 2, 2.87, -7.23, 2, 7.52, 0, 0, 9.1, 0.1, 0, 9, 0, 0, 8.9, -0.1, 0, 9, 0, 4, 11, 4, 4, 9, 0, 4, 7, -4, 4, 9, 0, 8, 9.1, 0.1, 8, 9, 0, 8, 8.9, -0.1, 8, 9, 0, 2, 11.1, 0.1, 2, 11, 0, 2, 10.9, -0.1, 2, 11, 0, 4, 12, 2, 4, 11, 0, 4, 10, -2, 4, 11, 0, 6, 11.1, 0.1, 6, 11, 0, 6, 10.9, -0.1, 6, 11], [0, 11, 10, 15, 1, 12, 11, 15, 3, 12, 2, 15, 4, 13, 3, 15, 5, 14, 4, 15, 5, 16, 15, 15, 6, 17, 16, 15, 8, 17, 7, 15, 9, 18, 8, 15, 0, 19, 9, 15, 11, 20, 10, 15, 12, 21, 11, 15, 13, 22, 12, 15, 13, 24, 23, 15, 14, 25, 24, 15, 16, 25, 15, 15, 17, 26, 16, 15, 18, 27, 17, 15, 18, 29, 28, 15, 19, 20, 29, 15, 21, 30, 20, 15, 22, 31, 21, 15, 23, 32, 22, 15, 23, 34, 33, 15, 24, 35, 34, 15, 26, 35, 25, 15, 27, 36, 26, 15, 28, 37, 27, 15, 28, 39, 38, 15, 29, 30, 39, 15, 30, 41, 40, 15, 31, 42, 41, 15, 33, 42, 32, 15, 34, 43, 33, 15, 35, 44, 34, 15, 35, 46, 45, 15, 36, 47, 46, 15, 38, 47, 37, 15, 39, 48, 38, 15, 30, 49, 39, 15, 40, 51, 50, 15, 41, 52, 51, 15, 43, 52, 42, 15, 44, 53, 43, 15, 45, 54, 44, 15, 45, 56, 55, 15, 46, 57, 56, 15, 48, 57, 47, 15, 49, 58, 48, 15, 40, 59, 49, 15, 1, 0, 4, 15, 53, 55, 57, 15, 60, 71, 70, 5, 61, 72, 71, 5, 63, 72, 62, 5, 64, 73, 63, 5, 65, 74, 64, 5, 65, 76, 75, 5, 66, 77, 76, 5, 68, 77, 67, 5, 69, 78, 68, 5, 60, 79, 69, 5, 66, 62, 60, 5, 77, 78, 73, 5, 81, 90, 80, 3, 82, 91, 81, 3, 83, 92, 82, 3, 83, 94, 93, 3, 84, 95, 94, 3, 86, 95, 85, 3, 87, 96, 86, 3, 88, 97, 87, 3, 88, 99, 98, 3, 89, 90, 99, 3, 90, 101, 100, 3, 91, 102, 101, 3, 93, 102, 92, 3, 94, 103, 93, 3, 95, 104, 94, 3, 95, 106, 105, 3, 96, 107, 106, 3, 98, 107, 97, 3, 99, 108, 98, 3, 90, 109, 99, 3, 100, 111, 110, 3, 101, 112, 111, 3, 103, 112, 102, 3, 104, 113, 103, 3, 105, 114, 104, 3, 105, 116, 115, 3, 106, 117, 116, 3, 108, 117, 107, 3, 109, 118, 108, 3, 100, 119, 109, 3, 81, 80, 84, 3, 113, 115, 117, 3, 121, 123, 124, 2, 128, 127, 126, 2, 125, 121, 120, 2, 126, 122, 121, 2, 122, 128, 123, 2, 123, 129, 124, 2, 124, 125, 120, 2, 130, 132, 133, 4, 136, 134, 137, 4, 134, 131, 130, 4, 131, 136, 132, 4, 132, 137, 133, 4, 133, 134, 130, 4, 138, 140, 139, 7, 143, 141, 142, 7, 139, 141, 138, 7, 140, 142, 139, 7, 140, 141, 143, 7, 147, 145, 144, 2, 151, 149, 150, 2, 145, 148, 144, 2, 145, 150, 149, 2, 146, 151, 150, 2, 144, 151, 147, 2, 155, 153, 152, 2, 159, 157, 158, 2, 153, 156, 152, 2, 153, 158, 157, 2, 154, 159, 158, 2, 152, 159, 155, 2, 163, 161, 160, 2, 167, 165, 166, 2, 161, 164, 160, 2, 161, 166, 165, 2, 162, 167, 166, 2, 160, 167, 163, 2, 169, 171, 168, 3, 175, 173, 172, 3, 172, 169, 168, 3, 169, 174, 170, 3, 170, 175, 171, 3, 175, 168, 171, 3, 179, 178, 177, 2, 182, 183, 184, 2, 177, 181, 176, 2, 178, 182, 177, 2, 178, 184, 183, 2, 179, 185, 184, 2, 180, 181, 185, 2, 186, 188, 187, 4, 190, 192, 193, 4, 187, 190, 186, 4, 187, 192, 191, 4, 188, 193, 192, 4, 189, 190, 193, 4, 194, 195, 196, 7, 199, 198, 197, 7, 197, 195, 194, 7, 198, 196, 195, 7, 196, 197, 194, 7, 201, 203, 200, 2, 207, 205, 204, 2, 204, 201, 200, 2, 201, 206, 202, 2, 202, 207, 203, 2, 207, 200, 203, 2, 209, 211, 208, 2, 215, 213, 212, 2, 212, 209, 208, 2, 209, 214, 210, 2, 210, 215, 211, 2, 215, 208, 211, 2, 217, 219, 216, 2, 223, 221, 220, 2, 220, 217, 216, 2, 217, 222, 218, 2, 218, 223, 219, 2, 223, 216, 219, 2, 227, 225, 224, 3, 231, 229, 230, 3, 225, 228, 224, 3, 225, 230, 229, 3, 226, 231, 230, 3, 224, 231, 227, 3, 233, 242, 232, 1, 234, 243, 233, 1, 235, 244, 234, 1, 236, 245, 235, 1, 237, 246, 236, 1, 238, 247, 237, 1, 239, 248, 238, 1, 240, 249, 239, 1, 241, 250, 240, 1, 232, 251, 241, 1, 233, 232, 236, 1, 249, 250, 251, 1, 253, 262, 252, 4, 254, 263, 253, 4, 255, 264, 254, 4, 256, 265, 255, 4, 257, 266, 256, 4, 258, 267, 257, 4, 259, 268, 258, 4, 260, 269, 259, 4, 261, 270, 260, 4, 252, 271, 261, 4, 253, 252, 256, 4, 269, 270, 271, 4, 273, 276, 272, 4, 273, 278, 277, 4, 275, 278, 274, 4, 275, 276, 279, 4, 276, 281, 280, 4, 278, 281, 277, 4, 278, 283, 282, 4, 276, 283, 279, 4, 275, 273, 272, 4, 281, 283, 280, 4, 285, 288, 284, 8, 285, 290, 289, 8, 287, 290, 286, 8, 287, 288, 291, 8, 288, 293, 292, 8, 290, 293, 289, 8, 290, 295, 294, 8, 288, 295, 291, 8, 287, 285, 284, 8, 293, 295, 292, 8, 0, 1, 11, 15, 1, 2, 12, 15, 3, 13, 12, 15, 4, 14, 13, 15, 5, 15, 14, 15, 5, 6, 16, 15, 6, 7, 17, 15, 8, 18, 17, 15, 9, 19, 18, 15, 0, 10, 19, 15, 11, 21, 20, 15, 12, 22, 21, 15, 13, 23, 22, 15, 13, 14, 24, 15, 14, 15, 25, 15, 16, 26, 25, 15, 17, 27, 26, 15, 18, 28, 27, 15, 18, 19, 29, 15, 19, 10, 20, 15, 21, 31, 30, 15, 22, 32, 31, 15, 23, 33, 32, 15, 23, 24, 34, 15, 24, 25, 35, 15, 26, 36, 35, 15, 27, 37, 36, 15, 28, 38, 37, 15, 28, 29, 39, 15, 29, 20, 30, 15, 30, 31, 41, 15, 31, 32, 42, 15, 33, 43, 42, 15, 34, 44, 43, 15, 35, 45, 44, 15, 35, 36, 46, 15, 36, 37, 47, 15, 38, 48, 47, 15, 39, 49, 48, 15, 30, 40, 49, 15, 40, 41, 51, 15, 41, 42, 52, 15, 43, 53, 52, 15, 44, 54, 53, 15, 45, 55, 54, 15, 45, 46, 56, 15, 46, 47, 57, 15, 48, 58, 57, 15, 49, 59, 58, 15, 40, 50, 59, 15, 0, 9, 6, 15, 9, 8, 6, 15, 8, 7, 6, 15, 6, 5, 0, 15, 5, 4, 0, 15, 4, 3, 2, 15, 2, 1, 4, 15, 59, 50, 51, 15, 51, 52, 53, 15, 53, 54, 55, 15, 55, 56, 57, 15, 57, 58, 53, 15, 58, 59, 53, 15, 59, 51, 53, 15, 60, 61, 71, 5, 61, 62, 72, 5, 63, 73, 72, 5, 64, 74, 73, 5, 65, 75, 74, 5, 65, 66, 76, 5, 66, 67, 77, 5, 68, 78, 77, 5, 69, 79, 78, 5, 60, 70, 79, 5, 60, 69, 68, 5, 68, 67, 66, 5, 66, 65, 64, 5, 64, 63, 62, 5, 62, 61, 60, 5, 60, 68, 66, 5, 66, 64, 62, 5, 79, 70, 71, 5, 71, 72, 79, 5, 72, 73, 78, 5, 79, 72, 78, 5, 73, 74, 77, 5, 74, 75, 76, 5, 77, 74, 76, 5, 81, 91, 90, 3, 82, 92, 91, 3, 83, 93, 92, 3, 83, 84, 94, 3, 84, 85, 95, 3, 86, 96, 95, 3, 87, 97, 96, 3, 88, 98, 97, 3, 88, 89, 99, 3, 89, 80, 90, 3, 90, 91, 101, 3, 91, 92, 102, 3, 93, 103, 102, 3, 94, 104, 103, 3, 95, 105, 104, 3, 95, 96, 106, 3, 96, 97, 107, 3, 98, 108, 107, 3, 99, 109, 108, 3, 90, 100, 109, 3, 100, 101, 111, 3, 101, 102, 112, 3, 103, 113, 112, 3, 104, 114, 113, 3, 105, 115, 114, 3, 105, 106, 116, 3, 106, 107, 117, 3, 108, 118, 117, 3, 109, 119, 118, 3, 100, 110, 119, 3, 80, 89, 86, 3, 89, 88, 86, 3, 88, 87, 86, 3, 86, 85, 80, 3, 85, 84, 80, 3, 84, 83, 82, 3, 82, 81, 84, 3, 119, 110, 111, 3, 111, 112, 113, 3, 113, 114, 115, 3, 115, 116, 117, 3, 117, 118, 113, 3, 118, 119, 113, 3, 119, 111, 113, 3, 124, 120, 121, 2, 121, 122, 123, 2, 125, 129, 126, 2, 129, 128, 126, 2, 125, 126, 121, 2, 126, 127, 122, 2, 122, 127, 128, 2, 123, 128, 129, 2, 124, 129, 125, 2, 130, 131, 132, 4, 136, 135, 134, 4, 134, 135, 131, 4, 131, 135, 136, 4, 132, 136, 137, 4, 133, 137, 134, 4, 139, 142, 141, 7, 140, 143, 142, 7, 140, 138, 141, 7, 147, 146, 145, 2, 151, 148, 149, 2, 145, 149, 148, 2, 145, 146, 150, 2, 146, 147, 151, 2, 144, 148, 151, 2, 155, 154, 153, 2, 159, 156, 157, 2, 153, 157, 156, 2, 153, 154, 158, 2, 154, 155, 159, 2, 152, 156, 159, 2, 163, 162, 161, 2, 167, 164, 165, 2, 161, 165, 164, 2, 161, 162, 166, 2, 162, 163, 167, 2, 160, 164, 167, 2, 169, 170, 171, 3, 175, 174, 173, 3, 172, 173, 169, 3, 169, 173, 174, 3, 170, 174, 175, 3, 175, 172, 168, 3, 177, 176, 180, 2, 180, 179, 177, 2, 184, 185, 182, 2, 185, 181, 182, 2, 177, 182, 181, 2, 178, 183, 182, 2, 178, 179, 184, 2, 179, 180, 185, 2, 180, 176, 181, 2, 186, 189, 188, 4, 190, 191, 192, 4, 187, 191, 190, 4, 187, 188, 192, 4, 188, 189, 193, 4, 189, 186, 190, 4, 197, 198, 195, 7, 198, 199, 196, 7, 196, 199, 197, 7, 201, 202, 203, 2, 207, 206, 205, 2, 204, 205, 201, 2, 201, 205, 206, 2, 202, 206, 207, 2, 207, 204, 200, 2, 209, 210, 211, 2, 215, 214, 213, 2, 212, 213, 209, 2, 209, 213, 214, 2, 210, 214, 215, 2, 215, 212, 208, 2, 217, 218, 219, 2, 223, 222, 221, 2, 220, 221, 217, 2, 217, 221, 222, 2, 218, 222, 223, 2, 223, 220, 216, 2, 227, 226, 225, 3, 231, 228, 229, 3, 225, 229, 228, 3, 225, 226, 230, 3, 226, 227, 231, 3, 224, 228, 231, 3, 233, 243, 242, 1, 234, 244, 243, 1, 235, 245, 244, 1, 236, 246, 245, 1, 237, 247, 246, 1, 238, 248, 247, 1, 239, 249, 248, 1, 240, 250, 249, 1, 241, 251, 250, 1, 232, 242, 251, 1, 232, 241, 238, 1, 241, 240, 238, 1, 240, 239, 238, 1, 238, 237, 232, 1, 237, 236, 232, 1, 236, 235, 234, 1, 234, 233, 236, 1, 251, 242, 247, 1, 242, 243, 247, 1, 243, 244, 245, 1, 245, 246, 243, 1, 246, 247, 243, 1, 247, 248, 251, 1, 248, 249, 251, 1, 253, 263, 262, 4, 254, 264, 263, 4, 255, 265, 264, 4, 256, 266, 265, 4, 257, 267, 266, 4, 258, 268, 267, 4, 259, 269, 268, 4, 260, 270, 269, 4, 261, 271, 270, 4, 252, 262, 271, 4, 252, 261, 258, 4, 261, 260, 258, 4, 260, 259, 258, 4, 258, 257, 252, 4, 257, 256, 252, 4, 256, 255, 254, 4, 254, 253, 256, 4, 271, 262, 267, 4, 262, 263, 267, 4, 263, 264, 265, 4, 265, 266, 263, 4, 266, 267, 263, 4, 267, 268, 271, 4, 268, 269, 271, 4, 273, 277, 276, 4, 273, 274, 278, 4, 275, 279, 278, 4, 275, 272, 276, 4, 276, 277, 281, 4, 278, 282, 281, 4, 278, 279, 283, 4, 276, 280, 283, 4, 275, 274, 273, 4, 281, 282, 283, 4, 285, 289, 288, 8, 285, 286, 290, 8, 287, 291, 290, 8, 287, 284, 288, 8, 288, 289, 293, 8, 290, 294, 293, 8, 290, 291, 295, 8, 288, 292, 295, 8, 287, 286, 285, 8, 293, 294, 295, 8]], "head2": [[0, -10, 7.6, 1.35, -10, 7.2, 2.34, -10, 6.1, 2.7, -10, 4.6, 2.34, -10, 3.1, 1.35, -10, 2, 0, -10, 1.6, -1.35, -10, 2, -2.34, -10, 3.1, -2.7, -10, 4.6, -2.34, -10, 6.1, -1.35, -10, 7.2, 0, -7, 8.4, 3.25, -7, 7.48, 5.63, -7, 4.95, 6.5, -7, 1.5, 5.63, -7, -1.95, 3.25, -7, -4.48, 0, -7, -5.4, -3.25, -7, -4.48, -5.63, -7, -1.95, -6.5, -7, 1.5, -5.63, -7, 4.95, -3.25, -7, 7.48, 0, -1, 9, 4.05, -1, 7.93, 7.01, -1, 5, 8.1, -1, 1, 7.01, -1, -3, 4.05, -1, -5.93, 0, -1, -7, -4.05, -1, -5.93, -7.01, -1, -3, -8.1, -1, 1, -7.01, -1, 5, -4.05, -1, 7.93, 0, 6, 8.3, 4, 6, 7.19, 6.93, 6, 4.15, 8, 6, 0, 6.93, 6, -4.15, 4, 6, -7.19, 0, 6, -8.3, -4, 6, -7.19, -6.93, 6, -4.15, -8, 6, -0, -6.93, 6, 4.15, -4, 6, 7.19, 0, 10, 6, 2.5, 10, 5.2, 4.33, 10, 3, 5, 10, 0, 4.33, 10, -3, 2.5, 10, -5.2, 0, 10, -6, -2.5, 10, -5.2, -4.33, 10, -3, -5, 10, -0, -4.33, 10, 3, -2.5, 10, 5.2, -7.8, -4.3, 0.9, -7.71, -4.3, 0.85, -7.71, -4.3, 0.75, -7.8, -4.3, 0.7, -7.89, -4.3, 0.75, -7.89, -4.3, 0.85, -7.8, -1, 2.5, -6.41, -1, 1.65, -6.41, -1, -0.05, -7.8, -1, -0.9, -9.19, -1, -0.05, -9.19, -1, 1.65, -7.8, 2.3, 0.9, -7.71, 2.3, 0.85, -7.71, 2.3, 0.75, -7.8, 2.3, 0.7, -7.89, 2.3, 0.75, -7.89, 2.3, 0.85, -1, 0.4, 9.1, -7, 2, 6.4, -5, -0.9, 8.2, -2, -1.3, 9.2, -1, 0.4, 8.45, -7, 2, 5.75, -5, -0.9, 7.55, -2, -1.3, 8.55, -1.6, 0.1, 9.3, -5.9, 1.2, 7.9, -4, -0.6, 8.9, -2, -0.75, 9.3, -1.6, 0.1, 8.65, -5.9, 1.2, 7.25, -4, -0.6, 8.25, -2, -0.75, 8.65, -3.35, -0.9, 9.1, -3.26, -0.9, 9.05, -3.26, -0.9, 8.95, -3.35, -0.9, 8.9, -3.44, -0.9, 8.95, -3.44, -0.9, 9.05, -3.35, 0.1, 9.65, -2.59, 0.1, 9.32, -2.59, 0.1, 8.68, -3.35, 0.1, 8.35, -4.11, 0.1, 8.68, -4.11, 0.1, 9.32, -3.35, 1.1, 9.1, -3.26, 1.1, 9.05, -3.26, 1.1, 8.95, -3.35, 1.1, 8.9, -3.44, 1.1, 8.95, -3.44, 1.1, 9.05, -0.9, 1.1, 9.2, -6, 3.4, 7.2, -7, 2.6, 6.4, -1, 2.4, 9.2, -0.9, 1.1, 8.55, -6, 3.4, 6.55, -7, 2.6, 5.75, -1, 2.4, 8.55, -6, -2, 6.9, -7.4, -1, 4.9, -5, -6, 6.4, -6, -2, 6.25, -7.4, -1, 4.25, -5, -6, 5.75, 7.8, -4.3, 0.9, 7.89, -4.3, 0.85, 7.89, -4.3, 0.75, 7.8, -4.3, 0.7, 7.71, -4.3, 0.75, 7.71, -4.3, 0.85, 7.8, -1, 2.5, 9.19, -1, 1.65, 9.19, -1, -0.05, 7.8, -1, -0.9, 6.41, -1, -0.05, 6.41, -1, 1.65, 7.8, 2.3, 0.9, 7.89, 2.3, 0.85, 7.89, 2.3, 0.75, 7.8, 2.3, 0.7, 7.71, 2.3, 0.75, 7.71, 2.3, 0.85, 1, 0.4, 9.1, 7, 2, 6.4, 5, -0.9, 8.2, 2, -1.3, 9.2, 1, 0.4, 8.45, 7, 2, 5.75, 5, -0.9, 7.55, 2, -1.3, 8.55, 1.6, 0.1, 9.3, 5.9, 1.2, 7.9, 4, -0.6, 8.9, 2, -0.75, 9.3, 1.6, 0.1, 8.65, 5.9, 1.2, 7.25, 4, -0.6, 8.25, 2, -0.75, 8.65, 3.35, -0.9, 9.1, 3.44, -0.9, 9.05, 3.44, -0.9, 8.95, 3.35, -0.9, 8.9, 3.26, -0.9, 8.95, 3.26, -0.9, 9.05, 3.35, 0.1, 9.65, 4.11, 0.1, 9.32, 4.11, 0.1, 8.68, 3.35, 0.1, 8.35, 2.59, 0.1, 8.68, 2.59, 0.1, 9.32, 3.35, 1.1, 9.1, 3.44, 1.1, 9.05, 3.44, 1.1, 8.95, 3.35, 1.1, 8.9, 3.26, 1.1, 8.95, 3.26, 1.1, 9.05, 0.9, 1.1, 9.2, 6, 3.4, 7.2, 7, 2.6, 6.4, 1, 2.4, 9.2, 0.9, 1.1, 8.55, 6, 3.4, 6.55, 7, 2.6, 5.75, 1, 2.4, 8.55, 6, -2, 6.9, 7.4, -1, 4.9, 5, -6, 6.4, 6, -2, 6.25, 7.4, -1, 4.25, 5, -6, 5.75, 0, -4.8, 9, 0.1, -4.8, 8.9, 0, -4.8, 8.8, -0.1, -4.8, 8.9, 0, -2.2, 10.9, 1.25, -2.2, 8.9, 0, -2.2, 6.9, -1.25, -2.2, 8.9, 0, 0.4, 9, 0.1, 0.4, 8.9, 0, 0.4, 8.8, -0.1, 0.4, 8.9, -2.8, -5.3, 8.6, 0.4, -5, 9, 2.3, -5.4, 8.6, -0.3, -5.9, 8.9, -2.8, -5.3, 7.95, 0.4, -5, 8.35, 2.3, -5.4, 7.95, -0.3, -5.9, 8.25, 0, -13, 8, 1.76, -13, 7.24, 2.85, -13, 5.24, 2.85, -13, 2.76, 1.76, -13, 0.76, 0, -13, 0, -1.76, -13, 0.76, -2.85, -13, 2.76, -2.85, -13, 5.24, -1.76, -13, 7.24, 0, -9, 8.6, 4.11, -9, 7.26, 6.66, -9, 3.76, 6.66, -9, -0.56, 4.11, -9, -4.06, 0, -9, -5.4, -4.11, -9, -4.06, -6.66, -9, -0.56, -6.66, -9, 3.76, -4.11, -9, 7.26, 0, -6.4, 9, 4.35, -6.4, 7.53, 7.04, -6.4, 3.68, 7.04, -6.4, -1.08, 4.35, -6.4, -4.93, 0, -6.4, -6.4, -4.35, -6.4, -4.93, -7.04, -6.4, -1.08, -7.04, -6.4, 3.68, -4.35, -6.4, 7.53, -7, 0, 5, -4, -6, 8, 0, -7, 9.4, -4, -11, 7, -7, -6, 5, -7, 0, 4.35, -4, -6, 7.35, 0, -7, 8.75, -4, -11, 6.35, -7, -6, 4.35, 7, 0, 5, 4, -6, 8, 0, -7, 9.4, 4, -11, 7, 7, -6, 5, 7, 0, 4.35, 4, -6, 7.35, 0, -7, 8.75, 4, -11, 6.35, 7, -6, 4.35], [1, 12, 0, 5, 2, 13, 1, 5, 3, 14, 2, 5, 4, 15, 3, 5, 5, 16, 4, 5, 6, 17, 5, 5, 6, 19, 18, 5, 7, 20, 19, 5, 8, 21, 20, 5, 9, 22, 21, 5, 10, 23, 22, 5, 11, 12, 23, 5, 13, 24, 12, 5, 14, 25, 13, 5, 15, 26, 14, 5, 16, 27, 15, 5, 17, 28, 16, 5, 18, 29, 17, 5, 18, 31, 30, 5, 19, 32, 31, 5, 20, 33, 32, 5, 21, 34, 33, 5, 22, 35, 34, 5, 23, 24, 35, 5, 25, 36, 24, 5, 26, 37, 25, 5, 27, 38, 26, 5, 28, 39, 27, 5, 29, 40, 28, 5, 30, 41, 29, 5, 30, 43, 42, 5, 31, 44, 43, 5, 32, 45, 44, 5, 33, 46, 45, 5, 34, 47, 46, 5, 35, 36, 47, 5, 36, 49, 48, 5, 37, 50, 49, 5, 38, 51, 50, 5, 40, 51, 39, 5, 41, 52, 40, 5, 42, 53, 41, 5, 42, 55, 54, 5, 43, 56, 55, 5, 44, 57, 56, 5, 46, 57, 45, 5, 47, 58, 46, 5, 36, 59, 47, 5, 2, 1, 10, 5, 57, 58, 51, 5, 60, 67, 66, 5, 61, 68, 67, 5, 63, 68, 62, 5, 63, 70, 69, 5, 65, 70, 64, 5, 60, 71, 65, 5, 67, 72, 66, 5, 68, 73, 67, 5, 68, 75, 74, 5, 70, 75, 69, 5, 71, 76, 70, 5, 71, 72, 77, 5, 62, 61, 60, 5, 76, 77, 73, 5, 78, 80, 81, 0, 84, 82, 85, 0, 82, 79, 78, 0, 79, 84, 80, 0, 80, 85, 81, 0, 85, 78, 81, 0, 86, 88, 89, 7, 92, 90, 93, 7, 90, 87, 86, 7, 87, 92, 88, 7, 88, 93, 89, 7, 93, 86, 89, 7, 95, 100, 94, 0, 96, 101, 95, 0, 96, 103, 102, 0, 98, 103, 97, 0, 99, 104, 98, 0, 99, 100, 105, 0, 100, 107, 106, 0, 102, 107, 101, 0, 103, 108, 102, 0, 103, 110, 109, 0, 105, 110, 104, 0, 100, 111, 105, 0, 96, 95, 94, 0, 110, 111, 107, 0, 112, 114, 113, 6, 119, 117, 118, 6, 113, 116, 112, 6, 114, 117, 113, 6, 114, 119, 118, 6, 112, 119, 115, 6, 120, 121, 122, 14, 125, 124, 123, 14, 123, 121, 120, 14, 121, 125, 122, 14, 122, 123, 120, 14, 126, 133, 132, 5, 128, 133, 127, 5, 129, 134, 128, 5, 129, 136, 135, 5, 130, 137, 136, 5, 126, 137, 131, 5, 133, 138, 132, 5, 134, 139, 133, 5, 134, 141, 140, 5, 136, 141, 135, 5, 137, 142, 136, 5, 137, 138, 143, 5, 127, 126, 130, 5, 142, 143, 139, 5, 144, 146, 145, 0, 148, 150, 151, 0, 145, 148, 144, 0, 145, 150, 149, 0, 146, 151, 150, 0, 144, 151, 147, 0, 152, 154, 153, 7, 156, 158, 159, 7, 153, 156, 152, 7, 153, 158, 157, 7, 154, 159, 158, 7, 152, 159, 155, 7, 161, 166, 160, 0, 162, 167, 161, 0, 162, 169, 168, 0, 164, 169, 163, 0, 165, 170, 164, 0, 165, 166, 171, 0, 166, 173, 172, 0, 168, 173, 167, 0, 169, 174, 168, 0, 169, 176, 175, 0, 171, 176, 170, 0, 166, 177, 171, 0, 162, 161, 160, 0, 176, 177, 173, 0, 178, 180, 181, 6, 185, 183, 182, 6, 182, 179, 178, 6, 183, 180, 179, 6, 180, 185, 181, 6, 185, 178, 181, 6, 186, 188, 187, 14, 191, 189, 190, 14, 187, 189, 186, 14, 187, 191, 190, 14, 188, 189, 191, 14, 192, 197, 196, 5, 194, 197, 193, 5, 194, 199, 198, 5, 192, 199, 195, 5, 197, 200, 196, 5, 197, 202, 201, 5, 199, 202, 198, 5, 199, 200, 203, 5, 194, 192, 195, 5, 200, 202, 203, 5, 207, 205, 204, 1, 211, 209, 210, 1, 204, 209, 208, 1, 206, 209, 205, 1, 206, 211, 210, 1, 204, 211, 207, 1, 213, 222, 212, 6, 214, 223, 213, 6, 215, 224, 214, 6, 216, 225, 215, 6, 217, 226, 216, 6, 217, 228, 227, 6, 218, 229, 228, 6, 219, 230, 229, 6, 220, 231, 230, 6, 221, 222, 231, 6, 223, 232, 222, 6, 224, 233, 223, 6, 225, 234, 224, 6, 226, 235, 225, 6, 227, 236, 226, 6, 227, 238, 237, 6, 228, 239, 238, 6, 229, 240, 239, 6, 230, 241, 240, 6, 231, 232, 241, 6, 214, 213, 220, 6, 239, 240, 235, 6, 245, 244, 243, 6, 248, 249, 250, 6, 242, 248, 247, 6, 243, 249, 248, 6, 245, 249, 244, 6, 246, 250, 245, 6, 242, 251, 246, 6, 253, 255, 256, 6, 260, 259, 258, 6, 252, 258, 253, 6, 253, 259, 254, 6, 259, 255, 254, 6, 260, 256, 255, 6, 261, 252, 256, 6, 1, 13, 12, 5, 2, 14, 13, 5, 3, 15, 14, 5, 4, 16, 15, 5, 5, 17, 16, 5, 6, 18, 17, 5, 6, 7, 19, 5, 7, 8, 20, 5, 8, 9, 21, 5, 9, 10, 22, 5, 10, 11, 23, 5, 11, 0, 12, 5, 13, 25, 24, 5, 14, 26, 25, 5, 15, 27, 26, 5, 16, 28, 27, 5, 17, 29, 28, 5, 18, 30, 29, 5, 18, 19, 31, 5, 19, 20, 32, 5, 20, 21, 33, 5, 21, 22, 34, 5, 22, 23, 35, 5, 23, 12, 24, 5, 25, 37, 36, 5, 26, 38, 37, 5, 27, 39, 38, 5, 28, 40, 39, 5, 29, 41, 40, 5, 30, 42, 41, 5, 30, 31, 43, 5, 31, 32, 44, 5, 32, 33, 45, 5, 33, 34, 46, 5, 34, 35, 47, 5, 35, 24, 36, 5, 36, 37, 49, 5, 37, 38, 50, 5, 38, 39, 51, 5, 40, 52, 51, 5, 41, 53, 52, 5, 42, 54, 53, 5, 42, 43, 55, 5, 43, 44, 56, 5, 44, 45, 57, 5, 46, 58, 57, 5, 47, 59, 58, 5, 36, 48, 59, 5, 0, 11, 1, 5, 11, 10, 1, 5, 10, 9, 3, 5, 9, 8, 4, 5, 8, 7, 5, 5, 7, 6, 5, 5, 5, 4, 8, 5, 4, 3, 9, 5, 3, 2, 10, 5, 59, 48, 49, 5, 49, 50, 59, 5, 50, 51, 58, 5, 59, 50, 58, 5, 51, 52, 56, 5, 52, 53, 55, 5, 53, 54, 55, 5, 55, 56, 52, 5, 56, 57, 51, 5, 60, 61, 67, 5, 61, 62, 68, 5, 63, 69, 68, 5, 63, 64, 70, 5, 65, 71, 70, 5, 60, 66, 71, 5, 67, 73, 72, 5, 68, 74, 73, 5, 68, 69, 75, 5, 70, 76, 75, 5, 71, 77, 76, 5, 71, 66, 72, 5, 60, 65, 62, 5, 65, 64, 62, 5, 64, 63, 62, 5, 77, 72, 73, 5, 73, 74, 75, 5, 75, 76, 73, 5, 78, 79, 80, 0, 84, 83, 82, 0, 82, 83, 79, 0, 79, 83, 84, 0, 80, 84, 85, 0, 85, 82, 78, 0, 86, 87, 88, 7, 92, 91, 90, 7, 90, 91, 87, 7, 87, 91, 92, 7, 88, 92, 93, 7, 93, 90, 86, 7, 95, 101, 100, 0, 96, 102, 101, 0, 96, 97, 103, 0, 98, 104, 103, 0, 99, 105, 104, 0, 99, 94, 100, 0, 100, 101, 107, 0, 102, 108, 107, 0, 103, 109, 108, 0, 103, 104, 110, 0, 105, 111, 110, 0, 100, 106, 111, 0, 94, 99, 96, 0, 99, 98, 96, 0, 98, 97, 96, 0, 111, 106, 107, 0, 107, 108, 109, 0, 109, 110, 107, 0, 112, 115, 114, 6, 119, 116, 117, 6, 113, 117, 116, 6, 114, 118, 117, 6, 114, 115, 119, 6, 112, 116, 119, 6, 123, 124, 121, 14, 121, 124, 125, 14, 122, 125, 123, 14, 126, 127, 133, 5, 128, 134, 133, 5, 129, 135, 134, 5, 129, 130, 136, 5, 130, 131, 137, 5, 126, 132, 137, 5, 133, 139, 138, 5, 134, 140, 139, 5, 134, 135, 141, 5, 136, 142, 141, 5, 137, 143, 142, 5, 137, 132, 138, 5, 126, 131, 130, 5, 130, 129, 128, 5, 128, 127, 130, 5, 143, 138, 139, 5, 139, 140, 141, 5, 141, 142, 139, 5, 144, 147, 146, 0, 148, 149, 150, 0, 145, 149, 148, 0, 145, 146, 150, 0, 146, 147, 151, 0, 144, 148, 151, 0, 152, 155, 154, 7, 156, 157, 158, 7, 153, 157, 156, 7, 153, 154, 158, 7, 154, 155, 159, 7, 152, 156, 159, 7, 161, 167, 166, 0, 162, 168, 167, 0, 162, 163, 169, 0, 164, 170, 169, 0, 165, 171, 170, 0, 165, 160, 166, 0, 166, 167, 173, 0, 168, 174, 173, 0, 169, 175, 174, 0, 169, 170, 176, 0, 171, 177, 176, 0, 166, 172, 177, 0, 160, 165, 162, 0, 165, 164, 162, 0, 164, 163, 162, 0, 177, 172, 173, 0, 173, 174, 175, 0, 175, 176, 173, 0, 178, 179, 180, 6, 185, 184, 183, 6, 182, 183, 179, 6, 183, 184, 180, 6, 180, 184, 185, 6, 185, 182, 178, 6, 187, 190, 189, 14, 187, 188, 191, 14, 188, 186, 189, 14, 192, 193, 197, 5, 194, 198, 197, 5, 194, 195, 199, 5, 192, 196, 199, 5, 197, 201, 200, 5, 197, 198, 202, 5, 199, 203, 202, 5, 199, 196, 200, 5, 194, 193, 192, 5, 200, 201, 202, 5, 207, 206, 205, 1, 211, 208, 209, 1, 204, 205, 209, 1, 206, 210, 209, 1, 206, 207, 211, 1, 204, 208, 211, 1, 213, 223, 222, 6, 214, 224, 223, 6, 215, 225, 224, 6, 216, 226, 225, 6, 217, 227, 226, 6, 217, 218, 228, 6, 218, 219, 229, 6, 219, 220, 230, 6, 220, 221, 231, 6, 221, 212, 222, 6, 223, 233, 232, 6, 224, 234, 233, 6, 225, 235, 234, 6, 226, 236, 235, 6, 227, 237, 236, 6, 227, 228, 238, 6, 228, 229, 239, 6, 229, 230, 240, 6, 230, 231, 241, 6, 231, 222, 232, 6, 212, 221, 213, 6, 221, 220, 213, 6, 220, 219, 214, 6, 219, 218, 215, 6, 214, 219, 215, 6, 218, 217, 216, 6, 216, 215, 218, 6, 241, 232, 233, 6, 233, 234, 241, 6, 234, 235, 240, 6, 241, 234, 240, 6, 235, 236, 239, 6, 236, 237, 238, 6, 239, 236, 238, 6, 243, 242, 246, 6, 246, 245, 243, 6, 250, 251, 248, 6, 251, 247, 248, 6, 242, 243, 248, 6, 243, 244, 249, 6, 245, 250, 249, 6, 246, 251, 250, 6, 242, 247, 251, 6, 256, 252, 253, 6, 253, 254, 255, 6, 257, 261, 258, 6, 261, 260, 258, 6, 252, 257, 258, 6, 253, 258, 259, 6, 259, 260, 255, 6, 260, 261, 256, 6, 261, 257, 252, 6]], "hair2": [[0, -7, 2, 4.7, -7, 0.85, 7.61, -7, -2.15, 7.61, -7, -5.85, 4.7, -7, -8.85, 0, -7, -10, -4.7, -7, -8.85, -7.61, -7, -5.85, -7.61, -7, -2.15, -4.7, -7, 0.85, 0, 3, 8, 5.29, 3, 6.28, 8.56, 3, 1.78, 8.56, 3, -3.78, 5.29, 3, -8.28, 0, 3, -10, -5.29, 3, -8.28, -8.56, 3, -3.78, -8.56, 3, 1.78, -5.29, 3, 6.28, 0, 9, 9, 5.64, 9, 7.28, 9.13, 9, 2.78, 9.13, 9, -2.78, 5.64, 9, -7.28, 0, 9, -9, -5.64, 9, -7.28, -9.13, 9, -2.78, -9.13, 9, 2.78, -5.64, 9, 7.28, -2, 13, 6, 1.53, 13, 4.66, 3.71, 13, 1.16, 3.71, 13, -3.16, 1.53, 13, -6.66, -2, 13, -8, -5.53, 13, -6.66, -7.71, 13, -3.16, -7.71, 13, 1.16, -5.53, 13, 4.66, -3, 14, 1, -2.41, 14, 0.62, -2.05, 14, -0.38, -2.05, 14, -1.62, -2.41, 14, -2.62, -3, 14, -3, -3.59, 14, -2.62, -3.95, 14, -1.62, -3.95, 14, -0.38, -3.59, 14, 0.62, -9, 2, 6.43, -8.76, 2, 6.26, -8.85, 2, 5.98, -9.15, 2, 5.98, -9.24, 2, 6.26, -7, 8, 7.9, -4.15, 8, 5.83, -5.24, 8, 2.47, -8.76, 8, 2.47, -9.85, 8, 5.83, -4, 14, -0.8, -3.81, 14, -0.94, -3.88, 14, -1.16, -4.12, 14, -1.16, -4.19, 14, -0.94, -6, 3.4, 7.21, -5.76, 3.4, 7.04, -5.85, 3.4, 6.76, -6.15, 3.4, 6.76, -6.24, 3.4, 7.04, -4, 8, 8.8, -1.15, 8, 6.73, -2.24, 8, 3.37, -5.76, 8, 3.37, -6.85, 8, 6.73, -1, 15.68, -0.8, -0.81, 15.68, -0.94, -0.88, 15.68, -1.16, -1.12, 15.68, -1.16, -1.19, 15.68, -0.94, -3, 4.8, 7.99, -2.76, 4.8, 7.82, -2.85, 4.8, 7.54, -3.15, 4.8, 7.54, -3.24, 4.8, 7.82, -1, 8, 9.7, 1.85, 8, 7.63, 0.76, 8, 4.27, -2.76, 8, 4.27, -3.85, 8, 7.63, 2, 15.82, -0.8, 2.19, 15.82, -0.94, 2.12, 15.82, -1.16, 1.88, 15.82, -1.16, 1.81, 15.82, -0.94, 0, 2, 7.73, 0.24, 2, 7.56, 0.15, 2, 7.28, -0.15, 2, 7.28, -0.24, 2, 7.56, 2, 8, 9.4, 4.85, 8, 7.33, 3.76, 8, 3.97, 0.24, 8, 3.97, -0.85, 8, 7.33, 5, 14.28, -0.8, 5.19, 14.28, -0.94, 5.12, 14.28, -1.16, 4.88, 14.28, -1.16, 4.81, 14.28, -0.94, 3, 3.4, 6.95, 3.24, 3.4, 6.78, 3.15, 3.4, 6.5, 2.85, 3.4, 6.5, 2.76, 3.4, 6.78, 5, 8, 8.5, 7.85, 8, 6.43, 6.76, 8, 3.07, 3.24, 8, 3.07, 2.15, 8, 6.43, 8, 12.49, -0.8, 8.19, 12.49, -0.94, 8.12, 12.49, -1.16, 7.88, 12.49, -1.16, 7.81, 12.49, -0.94, 6, 4.8, 6.17, 6.24, 4.8, 6, 6.15, 4.8, 5.72, 5.85, 4.8, 5.72, 5.76, 4.8, 6, 8, 8, 7.6, 10.85, 8, 5.53, 9.76, 8, 2.17, 6.24, 8, 2.17, 5.15, 8, 5.53, 11, 12.08, -0.8, 11.19, 12.08, -0.94, 11.12, 12.08, -1.16, 10.88, 12.08, -1.16, 10.81, 12.08, -0.94], [0, 11, 10, 6, 1, 12, 11, 6, 2, 13, 12, 6, 3, 14, 13, 6, 4, 15, 14, 6, 6, 15, 5, 6, 7, 16, 6, 6, 8, 17, 7, 6, 9, 18, 8, 6, 0, 19, 9, 6, 10, 21, 20, 6, 11, 22, 21, 6, 12, 23, 22, 6, 13, 24, 23, 6, 14, 25, 24, 6, 16, 25, 15, 6, 17, 26, 16, 6, 18, 27, 17, 6, 19, 28, 18, 6, 10, 29, 19, 6, 20, 31, 30, 6, 21, 32, 31, 6, 23, 32, 22, 6, 24, 33, 23, 6, 25, 34, 24, 6, 26, 35, 25, 6, 26, 37, 36, 6, 27, 38, 37, 6, 28, 39, 38, 6, 29, 30, 39, 6, 30, 41, 40, 6, 32, 41, 31, 6, 32, 43, 42, 6, 33, 44, 43, 6, 35, 44, 34, 6, 36, 45, 35, 6, 37, 46, 36, 6, 38, 47, 37, 6, 38, 49, 48, 6, 39, 40, 49, 6, 1, 0, 4, 6, 47, 48, 43, 6, 51, 55, 50, 6, 52, 56, 51, 6, 52, 58, 57, 6, 53, 59, 58, 6, 50, 59, 54, 6, 56, 60, 55, 6, 57, 61, 56, 6, 57, 63, 62, 6, 58, 64, 63, 6, 59, 60, 64, 6, 52, 51, 50, 6, 61, 63, 64, 6, 66, 70, 65, 6, 67, 71, 66, 6, 67, 73, 72, 6, 68, 74, 73, 6, 65, 74, 69, 6, 71, 75, 70, 6, 72, 76, 71, 6, 72, 78, 77, 6, 73, 79, 78, 6, 74, 75, 79, 6, 67, 66, 65, 6, 76, 78, 79, 6, 81, 85, 80, 6, 82, 86, 81, 6, 82, 88, 87, 6, 83, 89, 88, 6, 80, 89, 84, 6, 86, 90, 85, 6, 87, 91, 86, 6, 87, 93, 92, 6, 88, 94, 93, 6, 89, 90, 94, 6, 82, 81, 80, 6, 91, 93, 94, 6, 96, 100, 95, 6, 97, 101, 96, 6, 97, 103, 102, 6, 98, 104, 103, 6, 95, 104, 99, 6, 101, 105, 100, 6, 102, 106, 101, 6, 102, 108, 107, 6, 103, 109, 108, 6, 104, 105, 109, 6, 97, 96, 95, 6, 106, 108, 109, 6, 111, 115, 110, 6, 112, 116, 111, 6, 112, 118, 117, 6, 113, 119, 118, 6, 110, 119, 114, 6, 116, 120, 115, 6, 117, 121, 116, 6, 117, 123, 122, 6, 118, 124, 123, 6, 119, 120, 124, 6, 113, 111, 110, 6, 121, 123, 124, 6, 126, 130, 125, 6, 127, 131, 126, 6, 127, 133, 132, 6, 128, 134, 133, 6, 125, 134, 129, 6, 131, 135, 130, 6, 132, 136, 131, 6, 132, 138, 137, 6, 133, 139, 138, 6, 134, 135, 139, 6, 127, 126, 125, 6, 136, 138, 139, 6, 0, 1, 11, 6, 1, 2, 12, 6, 2, 3, 13, 6, 3, 4, 14, 6, 4, 5, 15, 6, 6, 16, 15, 6, 7, 17, 16, 6, 8, 18, 17, 6, 9, 19, 18, 6, 0, 10, 19, 6, 10, 11, 21, 6, 11, 12, 22, 6, 12, 13, 23, 6, 13, 14, 24, 6, 14, 15, 25, 6, 16, 26, 25, 6, 17, 27, 26, 6, 18, 28, 27, 6, 19, 29, 28, 6, 10, 20, 29, 6, 20, 21, 31, 6, 21, 22, 32, 6, 23, 33, 32, 6, 24, 34, 33, 6, 25, 35, 34, 6, 26, 36, 35, 6, 26, 27, 37, 6, 27, 28, 38, 6, 28, 29, 39, 6, 29, 20, 30, 6, 30, 31, 41, 6, 32, 42, 41, 6, 32, 33, 43, 6, 33, 34, 44, 6, 35, 45, 44, 6, 36, 46, 45, 6, 37, 47, 46, 6, 38, 48, 47, 6, 38, 39, 49, 6, 39, 30, 40, 6, 0, 9, 6, 6, 9, 8, 6, 6, 8, 7, 6, 6, 6, 5, 0, 6, 5, 4, 0, 6, 4, 3, 2, 6, 2, 1, 4, 6, 49, 40, 41, 6, 41, 42, 49, 6, 42, 43, 48, 6, 49, 42, 48, 6, 43, 44, 46, 6, 44, 45, 46, 6, 46, 47, 43, 6, 51, 56, 55, 6, 52, 57, 56, 6, 52, 53, 58, 6, 53, 54, 59, 6, 50, 55, 59, 6, 56, 61, 60, 6, 57, 62, 61, 6, 57, 58, 63, 6, 58, 59, 64, 6, 59, 55, 60, 6, 50, 54, 53, 6, 53, 52, 50, 6, 64, 60, 61, 6, 61, 62, 63, 6, 66, 71, 70, 6, 67, 72, 71, 6, 67, 68, 73, 6, 68, 69, 74, 6, 65, 70, 74, 6, 71, 76, 75, 6, 72, 77, 76, 6, 72, 73, 78, 6, 73, 74, 79, 6, 74, 70, 75, 6, 65, 69, 68, 6, 68, 67, 65, 6, 79, 75, 76, 6, 76, 77, 78, 6, 81, 86, 85, 6, 82, 87, 86, 6, 82, 83, 88, 6, 83, 84, 89, 6, 80, 85, 89, 6, 86, 91, 90, 6, 87, 92, 91, 6, 87, 88, 93, 6, 88, 89, 94, 6, 89, 85, 90, 6, 80, 84, 83, 6, 83, 82, 80, 6, 94, 90, 91, 6, 91, 92, 93, 6, 96, 101, 100, 6, 97, 102, 101, 6, 97, 98, 103, 6, 98, 99, 104, 6, 95, 100, 104, 6, 101, 106, 105, 6, 102, 107, 106, 6, 102, 103, 108, 6, 103, 104, 109, 6, 104, 100, 105, 6, 95, 99, 98, 6, 98, 97, 95, 6, 109, 105, 106, 6, 106, 107, 108, 6, 111, 116, 115, 6, 112, 117, 116, 6, 112, 113, 118, 6, 113, 114, 119, 6, 110, 115, 119, 6, 116, 121, 120, 6, 117, 122, 121, 6, 117, 118, 123, 6, 118, 119, 124, 6, 119, 115, 120, 6, 110, 114, 113, 6, 113, 112, 111, 6, 124, 120, 121, 6, 121, 122, 123, 6, 126, 131, 130, 6, 127, 132, 131, 6, 127, 128, 133, 6, 128, 129, 134, 6, 125, 130, 134, 6, 131, 136, 135, 6, 132, 137, 136, 6, 132, 133, 138, 6, 133, 134, 139, 6, 134, 130, 135, 6, 125, 129, 128, 6, 128, 127, 125, 6, 139, 135, 136, 6, 136, 137, 138, 6]], "thigh": [[0, -33, 5, 2.94, -33, 4.05, 4.76, -33, 1.55, 4.76, -33, -1.55, 2.94, -33, -4.05, 0, -33, -5, -2.94, -33, -4.05, -4.76, -33, -1.55, -4.76, -33, 1.55, -2.94, -33, 4.05, 0, -23, 6, 3.53, -23, 4.85, 5.71, -23, 1.85, 5.71, -23, -1.85, 3.53, -23, -4.85, 0, -23, -6, -3.53, -23, -4.85, -5.71, -23, -1.85, -5.71, -23, 1.85, -3.53, -23, 4.85, 0, -9, 7.6, 4.29, -9, 6.15, 6.94, -9, 2.35, 6.94, -9, -2.35, 4.29, -9, -6.15, 0, -9, -7.6, -4.29, -9, -6.15, -6.94, -9, -2.35, -6.94, -9, 2.35, -4.29, -9, 6.15, 0, 0, 6, 3.53, 0, 4.85, 5.71, 0, 1.85, 5.71, 0, -1.85, 3.53, 0, -4.85, 0, 0, -6, -3.53, 0, -4.85, -5.71, 0, -1.85, -5.71, 0, 1.85, -3.53, 0, 4.85, 0, 4, 4, 2.35, 4, 3.24, 3.8, 4, 1.24, 3.8, 4, -1.24, 2.35, 4, -3.24, 0, 4, -4, -2.35, 4, -3.24, -3.8, 4, -1.24, -3.8, 4, 1.24, -2.35, 4, 3.24, 0, -14, 7.6, 4.35, -14, 6.15, 7.04, -14, 2.35, 7.04, -14, -2.35, 4.35, -14, -6.15, 0, -14, -7.6, -4.35, -14, -6.15, -7.04, -14, -2.35, -7.04, -14, 2.35, -4.35, -14, 6.15, 0, -10, 7.6, 4.35, -10, 6.15, 7.04, -10, 2.35, 7.04, -10, -2.35, 4.35, -10, -6.15, 0, -10, -7.6, -4.35, -10, -6.15, -7.04, -10, -2.35, -7.04, -10, 2.35, -4.35, -10, 6.15, 0, -14, 7.9, 4.47, -14, 6.39, 7.23, -14, 2.44, 7.23, -14, -2.44, 4.47, -14, -6.39, 0, -14, -7.9, -4.47, -14, -6.39, -7.23, -14, -2.44, -7.23, -14, 2.44, -4.47, -14, 6.39, 0, -13.1, 7.9, 4.47, -13.1, 6.39, 7.23, -13.1, 2.44, 7.23, -13.1, -2.44, 4.47, -13.1, -6.39, 0, -13.1, -7.9, -4.47, -13.1, -6.39, -7.23, -13.1, -2.44, -7.23, -13.1, 2.44, -4.47, -13.1, 6.39], [1, 10, 0, 15, 2, 11, 1, 15, 3, 12, 2, 15, 4, 13, 3, 15, 5, 14, 4, 15, 6, 15, 5, 15, 7, 16, 6, 15, 8, 17, 7, 15, 9, 18, 8, 15, 0, 19, 9, 15, 10, 21, 20, 15, 11, 22, 21, 15, 13, 22, 12, 15, 14, 23, 13, 15, 15, 24, 14, 15, 15, 26, 25, 15, 16, 27, 26, 15, 18, 27, 17, 15, 19, 28, 18, 15, 10, 29, 19, 15, 21, 30, 20, 15, 22, 31, 21, 15, 23, 32, 22, 15, 23, 34, 33, 15, 24, 35, 34, 15, 26, 35, 25, 15, 27, 36, 26, 15, 28, 37, 27, 15, 28, 39, 38, 15, 29, 30, 39, 15, 31, 40, 30, 15, 32, 41, 31, 15, 33, 42, 32, 15, 34, 43, 33, 15, 35, 44, 34, 15, 36, 45, 35, 15, 37, 46, 36, 15, 38, 47, 37, 15, 39, 48, 38, 15, 30, 49, 39, 15, 6, 2, 0, 15, 43, 47, 49, 15, 51, 60, 50, 1, 52, 61, 51, 1, 53, 62, 52, 1, 54, 63, 53, 1, 55, 64, 54, 1, 56, 65, 55, 1, 57, 66, 56, 1, 58, 67, 57, 1, 59, 68, 58, 1, 50, 69, 59, 1, 52, 51, 58, 1, 67, 68, 63, 1, 71, 80, 70, 4, 72, 81, 71, 4, 73, 82, 72, 4, 74, 83, 73, 4, 75, 84, 74, 4, 76, 85, 75, 4, 77, 86, 76, 4, 78, 87, 77, 4, 79, 88, 78, 4, 70, 89, 79, 4, 72, 71, 78, 4, 87, 88, 83, 4, 1, 11, 10, 15, 2, 12, 11, 15, 3, 13, 12, 15, 4, 14, 13, 15, 5, 15, 14, 15, 6, 16, 15, 15, 7, 17, 16, 15, 8, 18, 17, 15, 9, 19, 18, 15, 0, 10, 19, 15, 10, 11, 21, 15, 11, 12, 22, 15, 13, 23, 22, 15, 14, 24, 23, 15, 15, 25, 24, 15, 15, 16, 26, 15, 16, 17, 27, 15, 18, 28, 27, 15, 19, 29, 28, 15, 10, 20, 29, 15, 21, 31, 30, 15, 22, 32, 31, 15, 23, 33, 32, 15, 23, 24, 34, 15, 24, 25, 35, 15, 26, 36, 35, 15, 27, 37, 36, 15, 28, 38, 37, 15, 28, 29, 39, 15, 29, 20, 30, 15, 31, 41, 40, 15, 32, 42, 41, 15, 33, 43, 42, 15, 34, 44, 43, 15, 35, 45, 44, 15, 36, 46, 45, 15, 37, 47, 46, 15, 38, 48, 47, 15, 39, 49, 48, 15, 30, 40, 49, 15, 0, 9, 8, 15, 8, 7, 6, 15, 6, 5, 4, 15, 4, 3, 2, 15, 2, 1, 0, 15, 0, 8, 6, 15, 6, 4, 2, 15, 49, 40, 41, 15, 41, 42, 49, 15, 42, 43, 49, 15, 43, 44, 45, 15, 45, 46, 47, 15, 47, 48, 49, 15, 43, 45, 47, 15, 51, 61, 60, 1, 52, 62, 61, 1, 53, 63, 62, 1, 54, 64, 63, 1, 55, 65, 64, 1, 56, 66, 65, 1, 57, 67, 66, 1, 58, 68, 67, 1, 59, 69, 68, 1, 50, 60, 69, 1, 50, 59, 51, 1, 59, 58, 51, 1, 58, 57, 52, 1, 57, 56, 53, 1, 52, 57, 53, 1, 56, 55, 54, 1, 54, 53, 56, 1, 69, 60, 61, 1, 61, 62, 69, 1, 62, 63, 68, 1, 69, 62, 68, 1, 63, 64, 66, 1, 64, 65, 66, 1, 66, 67, 63, 1, 71, 81, 80, 4, 72, 82, 81, 4, 73, 83, 82, 4, 74, 84, 83, 4, 75, 85, 84, 4, 76, 86, 85, 4, 77, 87, 86, 4, 78, 88, 87, 4, 79, 89, 88, 4, 70, 80, 89, 4, 70, 79, 71, 4, 79, 78, 71, 4, 78, 77, 72, 4, 77, 76, 73, 4, 72, 77, 73, 4, 76, 75, 74, 4, 74, 73, 76, 4, 89, 80, 81, 4, 81, 82, 89, 4, 82, 83, 88, 4, 89, 82, 88, 4, 83, 84, 86, 4, 84, 85, 86, 4, 86, 87, 83, 4]], "shin": [[0, -30, 5, 2.53, -30, 4.05, 4.09, -30, 1.55, 4.09, -30, -1.55, 2.53, -30, -4.05, 0, -30, -5, -2.53, -30, -4.05, -4.09, -30, -1.55, -4.09, -30, 1.55, -2.53, -30, 4.05, 0, -21, 5, 2.35, -21, 4.05, 3.8, -21, 1.55, 3.8, -21, -1.55, 2.35, -21, -4.05, 0, -21, -5, -2.35, -21, -4.05, -3.8, -21, -1.55, -3.8, -21, 1.55, -2.35, -21, 4.05, 0, -10, 6, 3.47, -10, 4.85, 5.61, -10, 1.85, 5.61, -10, -1.85, 3.47, -10, -4.85, 0, -10, -6, -3.47, -10, -4.85, -5.61, -10, -1.85, -5.61, -10, 1.85, -3.47, -10, 4.85, 0, 1, 5, 2.94, 1, 4.05, 4.76, 1, 1.55, 4.76, 1, -1.55, 2.94, 1, -4.05, 0, 1, -5, -2.94, 1, -4.05, -4.76, 1, -1.55, -4.76, 1, 1.55, -2.94, 1, 4.05, 0, -26, 5.6, 3.05, -26, 3.87, 3.8, -26, -0.02, 1.69, -26, -3.14, -1.69, -26, -3.14, -3.8, -26, -0.02, -3.05, -26, 3.87, 0, -13, 7, 4.3, -13, 5.12, 5.36, -13, 0.89, 2.39, -13, -2.5, -2.39, -13, -2.5, -5.36, -13, 0.89, -4.3, -13, 5.12, 0, -7, 7, 4.61, -7, 5.12, 5.75, -7, 0.89, 2.56, -7, -2.5, -2.56, -7, -2.5, -5.75, -7, 0.89, -4.61, -7, 5.12, 0, -8, 7.2, 3.64, -8, 5.82, 5.9, -8, 2.22, 5.9, -8, -2.22, 3.64, -8, -5.82, 0, -8, -7.2, -3.64, -8, -5.82, -5.9, -8, -2.22, -5.9, -8, 2.22, -3.64, -8, 5.82, 0, -6.4, 7.2, 3.64, -6.4, 5.82, 5.9, -6.4, 2.22, 5.9, -6.4, -2.22, 3.64, -6.4, -5.82, 0, -6.4, -7.2, -3.64, -6.4, -5.82, -5.9, -6.4, -2.22, -5.9, -6.4, 2.22, -3.64, -6.4, 5.82, 0, -8, 4.1, 0.1, -8, 4.03, 0.06, -8, 3.92, -0.06, -8, 3.92, -0.1, -8, 4.03, 0, 0, 8, 6.28, 0, 5.24, 3.88, 0, 0.76, -3.88, 0, 0.76, -6.28, 0, 5.24, 0, 8, 4.1, 0.1, 8, 4.03, 0.06, 8, 3.92, -0.06, 8, 3.92, -0.1, 8, 4.03], [0, 11, 10, 1, 1, 12, 11, 1, 3, 12, 2, 1, 4, 13, 3, 1, 5, 14, 4, 1, 5, 16, 15, 1, 6, 17, 16, 1, 8, 17, 7, 1, 9, 18, 8, 1, 0, 19, 9, 1, 11, 20, 10, 1, 12, 21, 11, 1, 13, 22, 12, 1, 13, 24, 23, 1, 14, 25, 24, 1, 16, 25, 15, 1, 17, 26, 16, 1, 18, 27, 17, 1, 18, 29, 28, 1, 19, 20, 29, 1, 21, 30, 20, 1, 22, 31, 21, 1, 23, 32, 22, 1, 23, 34, 33, 1, 24, 35, 34, 1, 26, 35, 25, 1, 27, 36, 26, 1, 28, 37, 27, 1, 28, 39, 38, 1, 29, 30, 39, 1, 2, 1, 8, 1, 33, 35, 37, 1, 40, 48, 47, 2, 41, 49, 48, 2, 42, 50, 49, 2, 44, 50, 43, 2, 45, 51, 44, 2, 46, 52, 45, 2, 40, 53, 46, 2, 48, 54, 47, 2, 49, 55, 48, 2, 49, 57, 56, 2, 51, 57, 50, 2, 52, 58, 51, 2, 52, 60, 59, 2, 53, 54, 60, 2, 42, 41, 45, 2, 58, 59, 60, 2, 62, 71, 61, 4, 63, 72, 62, 4, 64, 73, 63, 4, 65, 74, 64, 4, 66, 75, 65, 4, 67, 76, 66, 4, 68, 77, 67, 4, 69, 78, 68, 4, 70, 79, 69, 4, 61, 80, 70, 4, 63, 62, 69, 4, 78, 79, 74, 4, 82, 86, 81, 2, 82, 88, 87, 2, 84, 88, 83, 2, 85, 89, 84, 2, 85, 86, 90, 2, 86, 92, 91, 2, 88, 92, 87, 2, 89, 93, 88, 2, 89, 95, 94, 2, 86, 95, 90, 2, 83, 82, 81, 2, 92, 93, 94, 2, 0, 1, 11, 1, 1, 2, 12, 1, 3, 13, 12, 1, 4, 14, 13, 1, 5, 15, 14, 1, 5, 6, 16, 1, 6, 7, 17, 1, 8, 18, 17, 1, 9, 19, 18, 1, 0, 10, 19, 1, 11, 21, 20, 1, 12, 22, 21, 1, 13, 23, 22, 1, 13, 14, 24, 1, 14, 15, 25, 1, 16, 26, 25, 1, 17, 27, 26, 1, 18, 28, 27, 1, 18, 19, 29, 1, 19, 10, 20, 1, 21, 31, 30, 1, 22, 32, 31, 1, 23, 33, 32, 1, 23, 24, 34, 1, 24, 25, 35, 1, 26, 36, 35, 1, 27, 37, 36, 1, 28, 38, 37, 1, 28, 29, 39, 1, 29, 20, 30, 1, 0, 9, 1, 1, 9, 8, 1, 1, 8, 7, 2, 1, 7, 6, 3, 1, 2, 7, 3, 1, 6, 5, 4, 1, 4, 3, 6, 1, 39, 30, 31, 1, 31, 32, 33, 1, 33, 34, 35, 1, 35, 36, 37, 1, 37, 38, 33, 1, 38, 39, 33, 1, 39, 31, 33, 1, 40, 41, 48, 2, 41, 42, 49, 2, 42, 43, 50, 2, 44, 51, 50, 2, 45, 52, 51, 2, 46, 53, 52, 2, 40, 47, 53, 2, 48, 55, 54, 2, 49, 56, 55, 2, 49, 50, 57, 2, 51, 58, 57, 2, 52, 59, 58, 2, 52, 53, 60, 2, 53, 47, 54, 2, 40, 46, 41, 2, 46, 45, 41, 2, 45, 44, 43, 2, 43, 42, 45, 2, 60, 54, 58, 2, 54, 55, 57, 2, 55, 56, 57, 2, 57, 58, 54, 2, 62, 72, 71, 4, 63, 73, 72, 4, 64, 74, 73, 4, 65, 75, 74, 4, 66, 76, 75, 4, 67, 77, 76, 4, 68, 78, 77, 4, 69, 79, 78, 4, 70, 80, 79, 4, 61, 71, 80, 4, 61, 70, 62, 4, 70, 69, 62, 4, 69, 68, 63, 4, 68, 67, 64, 4, 63, 68, 64, 4, 67, 66, 65, 4, 65, 64, 67, 4, 80, 71, 72, 4, 72, 73, 80, 4, 73, 74, 79, 4, 80, 73, 79, 4, 74, 75, 77, 4, 75, 76, 77, 4, 77, 78, 74, 4, 82, 87, 86, 2, 82, 83, 88, 2, 84, 89, 88, 2, 85, 90, 89, 2, 85, 81, 86, 2, 86, 87, 92, 2, 88, 93, 92, 2, 89, 94, 93, 2, 89, 90, 95, 2, 86, 91, 95, 2, 81, 85, 84, 2, 84, 83, 81, 2, 95, 91, 94, 2, 91, 92, 94, 2]], "boot": [[0, -6, 14, 3.29, -6, 12.09, 5.33, -6, 7.09, 5.33, -6, 0.91, 3.29, -6, -4.09, 0, -6, -6, -3.29, -6, -4.09, -5.33, -6, 0.91, -5.33, -6, 7.09, -3.29, -6, 12.09, 0, -3, 14.3, 3.35, -3, 12.33, 5.42, -3, 7.18, 5.42, -3, 0.82, 3.35, -3, -4.33, 0, -3, -6.3, -3.35, -3, -4.33, -5.42, -3, 0.82, -5.42, -3, 7.18, -3.35, -3, 12.33, 0, 0, 12, 3.12, 0, 10.28, 5.04, 0, 5.78, 5.04, 0, 0.22, 3.12, 0, -4.28, 0, 0, -6, -3.12, 0, -4.28, -5.04, 0, 0.22, -5.04, 0, 5.78, -3.12, 0, 10.28, 0, 4, 5, 2.7, 4, 4.05, 4.37, 4, 1.55, 4.37, 4, -1.55, 2.7, 4, -4.05, 0, 4, -5, -2.7, 4, -4.05, -4.37, 4, -1.55, -4.37, 4, 1.55, -2.7, 4, 4.05, 0, -3, 14, 2.94, -3, 12.85, 4.76, -3, 9.85, 4.76, -3, 6.15, 2.94, -3, 3.15, 0, -3, 2, -2.94, -3, 3.15, -4.76, -3, 6.15, -4.76, -3, 9.85, -2.94, -3, 12.85, 0, 0.6, 12, 2.65, 0.6, 11.05, 4.28, 0.6, 8.55, 4.28, 0.6, 5.45, 2.65, 0.6, 2.95, 0, 0.6, 2, -2.65, 0.6, 2.95, -4.28, 0.6, 5.45, -4.28, 0.6, 8.55, -2.65, 0.6, 11.05, 0, 2, 9, 1.18, 2, 8.43, 1.9, 2, 6.93, 1.9, 2, 5.07, 1.18, 2, 3.57, 0, 2, 3, -1.18, 2, 3.57, -1.9, 2, 5.07, -1.9, 2, 6.93, -1.18, 2, 8.43], [0, 11, 10, 0, 1, 12, 11, 0, 3, 12, 2, 0, 4, 13, 3, 0, 5, 14, 4, 0, 5, 16, 15, 0, 6, 17, 16, 0, 8, 17, 7, 0, 9, 18, 8, 0, 0, 19, 9, 0, 11, 20, 10, 0, 12, 21, 11, 0, 13, 22, 12, 0, 14, 23, 13, 0, 15, 24, 14, 0, 15, 26, 25, 0, 16, 27, 26, 0, 17, 28, 27, 0, 18, 29, 28, 0, 19, 20, 29, 0, 21, 30, 20, 0, 22, 31, 21, 0, 23, 32, 22, 0, 24, 33, 23, 0, 24, 35, 34, 0, 26, 35, 25, 0, 26, 37, 36, 0, 27, 38, 37, 0, 28, 39, 38, 0, 29, 30, 39, 0, 2, 1, 8, 0, 37, 38, 33, 0, 41, 50, 40, 2, 42, 51, 41, 2, 43, 52, 42, 2, 44, 53, 43, 2, 45, 54, 44, 2, 45, 56, 55, 2, 46, 57, 56, 2, 47, 58, 57, 2, 48, 59, 58, 2, 49, 50, 59, 2, 51, 60, 50, 2, 52, 61, 51, 2, 53, 62, 52, 2, 54, 63, 53, 2, 55, 64, 54, 2, 55, 66, 65, 2, 56, 67, 66, 2, 57, 68, 67, 2, 58, 69, 68, 2, 59, 60, 69, 2, 42, 41, 48, 2, 67, 68, 63, 2, 0, 1, 11, 0, 1, 2, 12, 0, 3, 13, 12, 0, 4, 14, 13, 0, 5, 15, 14, 0, 5, 6, 16, 0, 6, 7, 17, 0, 8, 18, 17, 0, 9, 19, 18, 0, 0, 10, 19, 0, 11, 21, 20, 0, 12, 22, 21, 0, 13, 23, 22, 0, 14, 24, 23, 0, 15, 25, 24, 0, 15, 16, 26, 0, 16, 17, 27, 0, 17, 18, 28, 0, 18, 19, 29, 0, 19, 10, 20, 0, 21, 31, 30, 0, 22, 32, 31, 0, 23, 33, 32, 0, 24, 34, 33, 0, 24, 25, 35, 0, 26, 36, 35, 0, 26, 27, 37, 0, 27, 28, 38, 0, 28, 29, 39, 0, 29, 20, 30, 0, 0, 9, 1, 0, 9, 8, 1, 0, 8, 7, 2, 0, 7, 6, 3, 0, 2, 7, 3, 0, 6, 5, 4, 0, 4, 3, 6, 0, 39, 30, 31, 0, 31, 32, 39, 0, 32, 33, 38, 0, 39, 32, 38, 0, 33, 34, 36, 0, 34, 35, 36, 0, 36, 37, 33, 0, 41, 51, 50, 2, 42, 52, 51, 2, 43, 53, 52, 2, 44, 54, 53, 2, 45, 55, 54, 2, 45, 46, 56, 2, 46, 47, 57, 2, 47, 48, 58, 2, 48, 49, 59, 2, 49, 40, 50, 2, 51, 61, 60, 2, 52, 62, 61, 2, 53, 63, 62, 2, 54, 64, 63, 2, 55, 65, 64, 2, 55, 56, 66, 2, 56, 57, 67, 2, 57, 58, 68, 2, 58, 59, 69, 2, 59, 50, 60, 2, 40, 49, 41, 2, 49, 48, 41, 2, 48, 47, 42, 2, 47, 46, 43, 2, 42, 47, 43, 2, 46, 45, 44, 2, 44, 43, 46, 2, 69, 60, 61, 2, 61, 62, 69, 2, 62, 63, 68, 2, 69, 62, 68, 2, 63, 64, 67, 2, 64, 65, 66, 2, 67, 64, 66, 2]], "arm": [[0, -22, 4, 2.35, -22, 3.24, 3.8, -22, 1.24, 3.8, -22, -1.24, 2.35, -22, -3.24, 0, -22, -4, -2.35, -22, -3.24, -3.8, -22, -1.24, -3.8, -22, 1.24, -2.35, -22, 3.24, 0, -14, 5.7, 3.06, -14, 4.61, 4.95, -14, 1.76, 4.95, -14, -1.76, 3.06, -14, -4.61, 0, -14, -5.7, -3.06, -14, -4.61, -4.95, -14, -1.76, -4.95, -14, 1.76, -3.06, -14, 4.61, 0, -7, 5.2, 3.35, -7, 4.21, 5.42, -7, 1.61, 5.42, -7, -1.61, 3.35, -7, -4.21, 0, -7, -5.2, -3.35, -7, -4.21, -5.42, -7, -1.61, -5.42, -7, 1.61, -3.35, -7, 4.21, 0, 2, 5, 2.94, 2, 4.05, 4.76, 2, 1.55, 4.76, 2, -1.55, 2.94, 2, -4.05, 0, 2, -5, -2.94, 2, -4.05, -4.76, 2, -1.55, -4.76, 2, 1.55, -2.94, 2, 4.05, 0, -16, 5.6, 3.29, -16, 4.53, 5.33, -16, 1.73, 5.33, -16, -1.73, 3.29, -16, -4.53, 0, -16, -5.6, -3.29, -16, -4.53, -5.33, -16, -1.73, -5.33, -16, 1.73, -3.29, -16, 4.53, 0, -13, 5.6, 3.29, -13, 4.53, 5.33, -13, 1.73, 5.33, -13, -1.73, 3.29, -13, -4.53, 0, -13, -5.6, -3.29, -13, -4.53, -5.33, -13, -1.73, -5.33, -13, 1.73, -3.29, -13, 4.53], [0, 11, 10, 15, 1, 12, 11, 15, 3, 12, 2, 15, 4, 13, 3, 15, 5, 14, 4, 15, 5, 16, 15, 15, 6, 17, 16, 15, 8, 17, 7, 15, 9, 18, 8, 15, 0, 19, 9, 15, 11, 20, 10, 15, 12, 21, 11, 15, 13, 22, 12, 15, 13, 24, 23, 15, 14, 25, 24, 15, 16, 25, 15, 15, 17, 26, 16, 15, 18, 27, 17, 15, 18, 29, 28, 15, 19, 20, 29, 15, 20, 31, 30, 15, 21, 32, 31, 15, 22, 33, 32, 15, 24, 33, 23, 15, 25, 34, 24, 15, 25, 36, 35, 15, 26, 37, 36, 15, 27, 38, 37, 15, 29, 38, 28, 15, 20, 39, 29, 15, 6, 2, 0, 15, 33, 35, 37, 15, 41, 50, 40, 1, 42, 51, 41, 1, 43, 52, 42, 1, 44, 53, 43, 1, 45, 54, 44, 1, 46, 55, 45, 1, 47, 56, 46, 1, 48, 57, 47, 1, 49, 58, 48, 1, 40, 59, 49, 1, 46, 42, 40, 1, 53, 57, 59, 1, 0, 1, 11, 15, 1, 2, 12, 15, 3, 13, 12, 15, 4, 14, 13, 15, 5, 15, 14, 15, 5, 6, 16, 15, 6, 7, 17, 15, 8, 18, 17, 15, 9, 19, 18, 15, 0, 10, 19, 15, 11, 21, 20, 15, 12, 22, 21, 15, 13, 23, 22, 15, 13, 14, 24, 15, 14, 15, 25, 15, 16, 26, 25, 15, 17, 27, 26, 15, 18, 28, 27, 15, 18, 19, 29, 15, 19, 10, 20, 15, 20, 21, 31, 15, 21, 22, 32, 15, 22, 23, 33, 15, 24, 34, 33, 15, 25, 35, 34, 15, 25, 26, 36, 15, 26, 27, 37, 15, 27, 28, 38, 15, 29, 39, 38, 15, 20, 30, 39, 15, 0, 9, 8, 15, 8, 7, 0, 15, 7, 6, 0, 15, 6, 5, 4, 15, 4, 3, 6, 15, 3, 2, 6, 15, 2, 1, 0, 15, 39, 30, 31, 15, 31, 32, 33, 15, 33, 34, 35, 15, 35, 36, 37, 15, 37, 38, 33, 15, 38, 39, 33, 15, 39, 31, 33, 15, 41, 51, 50, 1, 42, 52, 51, 1, 43, 53, 52, 1, 44, 54, 53, 1, 45, 55, 54, 1, 46, 56, 55, 1, 47, 57, 56, 1, 48, 58, 57, 1, 49, 59, 58, 1, 40, 50, 59, 1, 40, 49, 48, 1, 48, 47, 46, 1, 46, 45, 44, 1, 44, 43, 42, 1, 42, 41, 40, 1, 40, 48, 46, 1, 46, 44, 42, 1, 59, 50, 51, 1, 51, 52, 53, 1, 53, 54, 55, 1, 55, 56, 57, 1, 57, 58, 59, 1, 59, 51, 53, 1, 53, 55, 57, 1]], "cuff": [[0, -19, 4.4, 2.9, -19, 3.11, 4.1, -19, 0, 2.9, -19, -3.11, 0, -19, -4.4, -2.9, -19, -3.11, -4.1, -19, -0, -2.9, -19, 3.11, 0, -7, 5.9, 4.1, -7, 4.17, 5.8, -7, 0, 4.1, -7, -4.17, 0, -7, -5.9, -4.1, -7, -4.17, -5.8, -7, -0, -4.1, -7, 4.17, 0, -3, 5, 3.25, -3, 3.54, 4.6, -3, 0, 3.25, -3, -3.54, 0, -3, -5, -3.25, -3, -3.54, -4.6, -3, -0, -3.25, -3, 3.54, 0, 1, 4, 2.83, 1, 2.83, 4, 1, 0, 2.83, 1, -2.83, 0, 1, -4, -2.83, 1, -2.83, -4, 1, -0, -2.83, 1, 2.83, 0, -17, 4.9, 2.7, -17, 3.96, 4.37, -17, 1.51, 4.37, -17, -1.51, 2.7, -17, -3.96, 0, -17, -4.9, -2.7, -17, -3.96, -4.37, -17, -1.51, -4.37, -17, 1.51, -2.7, -17, 3.96, 0, -15.5, 4.9, 2.7, -15.5, 3.96, 4.37, -15.5, 1.51, 4.37, -15.5, -1.51, 2.7, -15.5, -3.96, 0, -15.5, -4.9, -2.7, -15.5, -3.96, -4.37, -15.5, -1.51, -4.37, -15.5, 1.51, -2.7, -15.5, 3.96, 0, -6, 6, 3.53, -6, 4.85, 5.71, -6, 1.85, 5.71, -6, -1.85, 3.53, -6, -4.85, 0, -6, -6, -3.53, -6, -4.85, -5.71, -6, -1.85, -5.71, -6, 1.85, -3.53, -6, 4.85, 0, -4, 6, 3.53, -4, 4.85, 5.71, -4, 1.85, 5.71, -4, -1.85, 3.53, -4, -4.85, 0, -4, -6, -3.53, -4, -4.85, -5.71, -4, -1.85, -5.71, -4, 1.85, -3.53, -4, 4.85], [1, 8, 0, 2, 2, 9, 1, 2, 2, 11, 10, 2, 3, 12, 11, 2, 5, 12, 4, 2, 6, 13, 5, 2, 6, 15, 14, 2, 7, 8, 15, 2, 8, 17, 16, 2, 9, 18, 17, 2, 11, 18, 10, 2, 12, 19, 11, 2, 12, 21, 20, 2, 13, 22, 21, 2, 15, 22, 14, 2, 8, 23, 15, 2, 17, 24, 16, 2, 18, 25, 17, 2, 18, 27, 26, 2, 19, 28, 27, 2, 21, 28, 20, 2, 22, 29, 21, 2, 22, 31, 30, 2, 23, 24, 31, 2, 2, 1, 7, 2, 27, 29, 31, 2, 33, 42, 32, 4, 34, 43, 33, 4, 35, 44, 34, 4, 36, 45, 35, 4, 37, 46, 36, 4, 38, 47, 37, 4, 39, 48, 38, 4, 40, 49, 39, 4, 41, 50, 40, 4, 32, 51, 41, 4, 34, 33, 40, 4, 49, 50, 45, 4, 53, 62, 52, 1, 54, 63, 53, 1, 55, 64, 54, 1, 56, 65, 55, 1, 57, 66, 56, 1, 58, 67, 57, 1, 59, 68, 58, 1, 60, 69, 59, 1, 61, 70, 60, 1, 52, 71, 61, 1, 58, 54, 52, 1, 65, 67, 69, 1, 1, 9, 8, 2, 2, 10, 9, 2, 2, 3, 11, 2, 3, 4, 12, 2, 5, 13, 12, 2, 6, 14, 13, 2, 6, 7, 15, 2, 7, 0, 8, 2, 8, 9, 17, 2, 9, 10, 18, 2, 11, 19, 18, 2, 12, 20, 19, 2, 12, 13, 21, 2, 13, 14, 22, 2, 15, 23, 22, 2, 8, 16, 23, 2, 17, 25, 24, 2, 18, 26, 25, 2, 18, 19, 27, 2, 19, 20, 28, 2, 21, 29, 28, 2, 22, 30, 29, 2, 22, 23, 31, 2, 23, 16, 24, 2, 0, 7, 1, 2, 7, 6, 2, 2, 6, 5, 3, 2, 5, 4, 3, 2, 3, 2, 6, 2, 31, 24, 25, 2, 25, 26, 27, 2, 27, 28, 29, 2, 29, 30, 31, 2, 31, 25, 27, 2, 33, 43, 42, 4, 34, 44, 43, 4, 35, 45, 44, 4, 36, 46, 45, 4, 37, 47, 46, 4, 38, 48, 47, 4, 39, 49, 48, 4, 40, 50, 49, 4, 41, 51, 50, 4, 32, 42, 51, 4, 32, 41, 33, 4, 41, 40, 33, 4, 40, 39, 34, 4, 39, 38, 35, 4, 34, 39, 35, 4, 38, 37, 36, 4, 36, 35, 38, 4, 51, 42, 43, 4, 43, 44, 51, 4, 44, 45, 50, 4, 51, 44, 50, 4, 45, 46, 48, 4, 46, 47, 48, 4, 48, 49, 45, 4, 53, 63, 62, 1, 54, 64, 63, 1, 55, 65, 64, 1, 56, 66, 65, 1, 57, 67, 66, 1, 58, 68, 67, 1, 59, 69, 68, 1, 60, 70, 69, 1, 61, 71, 70, 1, 52, 62, 71, 1, 52, 61, 60, 1, 60, 59, 58, 1, 58, 57, 56, 1, 56, 55, 54, 1, 54, 53, 52, 1, 52, 60, 58, 1, 58, 56, 54, 1, 71, 62, 63, 1, 63, 64, 65, 1, 65, 66, 67, 1, 67, 68, 69, 1, 69, 70, 65, 1, 70, 71, 65, 1, 71, 63, 65, 1]], "fist": [[0, -5, 4, 2.12, -5, 2.83, 3, -5, 0, 2.12, -5, -2.83, 0, -5, -4, -2.12, -5, -2.83, -3, -5, -0, -2.12, -5, 2.83, 0, -3, 5, 2.83, -3, 3.54, 4, -3, 0, 2.83, -3, -3.54, 0, -3, -5, -2.83, -3, -3.54, -4, -3, -0, -2.83, -3, 3.54, 0, 3, 5, 3.18, 3, 3.54, 4.5, 3, 0, 3.18, 3, -3.54, 0, 3, -5, -3.18, 3, -3.54, -4.5, 3, -0, -3.18, 3, 3.54, 0, 6, 3, 2.12, 6, 2.12, 3, 6, 0, 2.12, 6, -2.12, 0, 6, -3, -2.12, 6, -2.12, -3, 6, -0, -2.12, 6, 2.12, 1, -3.35, 4.5, 1.09, -3.35, 4.45, 1.09, -3.35, 4.35, 1, -3.35, 4.3, 0.91, -3.35, 4.35, 0.91, -3.35, 4.45, 1, -2, 6, 3.42, -2, 5.2, 3.42, -2, 3.6, 1, -2, 2.8, -1.42, -2, 3.6, -1.42, -2, 5.2, 1, -0.65, 4.5, 1.09, -0.65, 4.45, 1.09, -0.65, 4.35, 1, -0.65, 4.3, 0.91, -0.65, 4.35, 0.91, -0.65, 4.45, 1, -1.35, 4.5, 1.09, -1.35, 4.45, 1.09, -1.35, 4.35, 1, -1.35, 4.3, 0.91, -1.35, 4.35, 0.91, -1.35, 4.45, 1, 0, 6, 3.42, 0, 5.2, 3.42, 0, 3.6, 1, 0, 2.8, -1.42, 0, 3.6, -1.42, 0, 5.2, 1, 1.35, 4.5, 1.09, 1.35, 4.45, 1.09, 1.35, 4.35, 1, 1.35, 4.3, 0.91, 1.35, 4.35, 0.91, 1.35, 4.45, 1, 0.65, 4.5, 1.09, 0.65, 4.45, 1.09, 0.65, 4.35, 1, 0.65, 4.3, 0.91, 0.65, 4.35, 0.91, 0.65, 4.45, 1, 2, 6, 3.42, 2, 5.2, 3.42, 2, 3.6, 1, 2, 2.8, -1.42, 2, 3.6, -1.42, 2, 5.2, 1, 3.35, 4.5, 1.09, 3.35, 4.45, 1.09, 3.35, 4.35, 1, 3.35, 4.3, 0.91, 3.35, 4.35, 0.91, 3.35, 4.45], [0, 9, 8, 1, 1, 10, 9, 1, 3, 10, 2, 1, 4, 11, 3, 1, 4, 13, 12, 1, 5, 14, 13, 1, 7, 14, 6, 1, 0, 15, 7, 1, 9, 16, 8, 1, 10, 17, 9, 1, 10, 19, 18, 1, 11, 20, 19, 1, 13, 20, 12, 1, 14, 21, 13, 1, 14, 23, 22, 1, 15, 16, 23, 1, 17, 24, 16, 1, 18, 25, 17, 1, 18, 27, 26, 1, 19, 28, 27, 1, 21, 28, 20, 1, 22, 29, 21, 1, 22, 31, 30, 1, 23, 24, 31, 1, 2, 1, 7, 1, 27, 29, 31, 1, 33, 38, 32, 2, 34, 39, 33, 2, 34, 41, 40, 2, 36, 41, 35, 2, 37, 42, 36, 2, 37, 38, 43, 2, 38, 45, 44, 2, 40, 45, 39, 2, 41, 46, 40, 2, 41, 48, 47, 2, 43, 48, 42, 2, 38, 49, 43, 2, 34, 33, 32, 2, 45, 47, 49, 2, 51, 56, 50, 2, 52, 57, 51, 2, 52, 59, 58, 2, 54, 59, 53, 2, 55, 60, 54, 2, 55, 56, 61, 2, 56, 63, 62, 2, 58, 63, 57, 2, 59, 64, 58, 2, 59, 66, 65, 2, 61, 66, 60, 2, 56, 67, 61, 2, 52, 51, 50, 2, 63, 65, 67, 2, 69, 74, 68, 2, 70, 75, 69, 2, 70, 77, 76, 2, 72, 77, 71, 2, 73, 78, 72, 2, 73, 74, 79, 2, 74, 81, 80, 2, 76, 81, 75, 2, 77, 82, 76, 2, 77, 84, 83, 2, 79, 84, 78, 2, 74, 85, 79, 2, 70, 69, 68, 2, 81, 83, 85, 2, 0, 1, 9, 1, 1, 2, 10, 1, 3, 11, 10, 1, 4, 12, 11, 1, 4, 5, 13, 1, 5, 6, 14, 1, 7, 15, 14, 1, 0, 8, 15, 1, 9, 17, 16, 1, 10, 18, 17, 1, 10, 11, 19, 1, 11, 12, 20, 1, 13, 21, 20, 1, 14, 22, 21, 1, 14, 15, 23, 1, 15, 8, 16, 1, 17, 25, 24, 1, 18, 26, 25, 1, 18, 19, 27, 1, 19, 20, 28, 1, 21, 29, 28, 1, 22, 30, 29, 1, 22, 23, 31, 1, 23, 16, 24, 1, 0, 7, 1, 1, 7, 6, 2, 1, 6, 5, 3, 1, 5, 4, 3, 1, 3, 2, 6, 1, 31, 24, 25, 1, 25, 26, 27, 1, 27, 28, 29, 1, 29, 30, 31, 1, 31, 25, 27, 1, 33, 39, 38, 2, 34, 40, 39, 2, 34, 35, 41, 2, 36, 42, 41, 2, 37, 43, 42, 2, 37, 32, 38, 2, 38, 39, 45, 2, 40, 46, 45, 2, 41, 47, 46, 2, 41, 42, 48, 2, 43, 49, 48, 2, 38, 44, 49, 2, 32, 37, 36, 2, 36, 35, 32, 2, 35, 34, 32, 2, 49, 44, 45, 2, 45, 46, 47, 2, 47, 48, 49, 2, 51, 57, 56, 2, 52, 58, 57, 2, 52, 53, 59, 2, 54, 60, 59, 2, 55, 61, 60, 2, 55, 50, 56, 2, 56, 57, 63, 2, 58, 64, 63, 2, 59, 65, 64, 2, 59, 60, 66, 2, 61, 67, 66, 2, 56, 62, 67, 2, 50, 55, 54, 2, 54, 53, 50, 2, 53, 52, 50, 2, 67, 62, 63, 2, 63, 64, 65, 2, 65, 66, 67, 2, 69, 75, 74, 2, 70, 76, 75, 2, 70, 71, 77, 2, 72, 78, 77, 2, 73, 79, 78, 2, 73, 68, 74, 2, 74, 75, 81, 2, 76, 82, 81, 2, 77, 83, 82, 2, 77, 78, 84, 2, 79, 85, 84, 2, 74, 80, 85, 2, 68, 73, 72, 2, 72, 71, 68, 2, 71, 70, 68, 2, 85, 80, 81, 2, 81, 82, 83, 2, 83, 84, 85, 2]], "pad0": [[0, -6, 8, 5.66, -6, 5.66, 8, -6, 0, 5.66, -6, -5.66, 0, -6, -8, -5.66, -6, -5.66, -8, -6, -0, -5.66, -6, 5.66, 0, 0, 9, 6.36, 0, 6.36, 9, 0, 0, 6.36, 0, -6.36, 0, 0, -9, -6.36, 0, -6.36, -9, 0, -0, -6.36, 0, 6.36, 0, 6, 7, 4.7, 6, 4.95, 6.64, 6, 0, 4.7, 6, -4.95, 0, 6, -7, -4.7, 6, -4.95, -6.64, 6, -0, -4.7, 6, 4.95, 0, 9, 3, 2.12, 9, 2.12, 3, 9, 0, 2.12, 9, -2.12, 0, 9, -3, -2.12, 9, -2.12, -3, 9, -0, -2.12, 9, 2.12, 0, -6, 9, 5.29, -6, 7.28, 8.56, -6, 2.78, 8.56, -6, -2.78, 5.29, -6, -7.28, 0, -6, -9, -5.29, -6, -7.28, -8.56, -6, -2.78, -8.56, -6, 2.78, -5.29, -6, 7.28, 0, -4, 9, 5.29, -4, 7.28, 8.56, -4, 2.78, 8.56, -4, -2.78, 5.29, -4, -7.28, 0, -4, -9, -5.29, -4, -7.28, -8.56, -4, -2.78, -8.56, -4, 2.78, -5.29, -4, 7.28, 0, -5, 8.1, 0.1, -5, 8, 0, -5, 7.9, -0.1, -5, 8, 0, 0, 10, 3, 0, 8, 0, 0, 6, -3, 0, 8, 0, 5, 8.1, 0.1, 5, 8, 0, 5, 7.9, -0.1, 5, 8], [1, 8, 0, 2, 1, 10, 9, 2, 3, 10, 2, 2, 3, 12, 11, 2, 5, 12, 4, 2, 5, 14, 13, 2, 7, 14, 6, 2, 7, 8, 15, 2, 8, 17, 16, 2, 9, 18, 17, 2, 11, 18, 10, 2, 12, 19, 11, 2, 12, 21, 20, 2, 13, 22, 21, 2, 15, 22, 14, 2, 8, 23, 15, 2, 17, 24, 16, 2, 18, 25, 17, 2, 18, 27, 26, 2, 19, 28, 27, 2, 21, 28, 20, 2, 22, 29, 21, 2, 22, 31, 30, 2, 23, 24, 31, 2, 4, 2, 0, 2, 27, 29, 31, 2, 33, 42, 32, 4, 34, 43, 33, 4, 35, 44, 34, 4, 36, 45, 35, 4, 37, 46, 36, 4, 38, 47, 37, 4, 39, 48, 38, 4, 40, 49, 39, 4, 41, 50, 40, 4, 32, 51, 41, 4, 38, 36, 34, 4, 45, 47, 49, 4, 53, 56, 52, 4, 53, 58, 57, 4, 55, 58, 54, 4, 55, 56, 59, 4, 56, 61, 60, 4, 58, 61, 57, 4, 58, 63, 62, 4, 56, 63, 59, 4, 55, 53, 52, 4, 61, 63, 60, 4, 1, 9, 8, 2, 1, 2, 10, 2, 3, 11, 10, 2, 3, 4, 12, 2, 5, 13, 12, 2, 5, 6, 14, 2, 7, 15, 14, 2, 7, 0, 8, 2, 8, 9, 17, 2, 9, 10, 18, 2, 11, 19, 18, 2, 12, 20, 19, 2, 12, 13, 21, 2, 13, 14, 22, 2, 15, 23, 22, 2, 8, 16, 23, 2, 17, 25, 24, 2, 18, 26, 25, 2, 18, 19, 27, 2, 19, 20, 28, 2, 21, 29, 28, 2, 22, 30, 29, 2, 22, 23, 31, 2, 23, 16, 24, 2, 0, 7, 6, 2, 6, 5, 4, 2, 4, 3, 2, 2, 2, 1, 0, 2, 0, 6, 4, 2, 31, 24, 25, 2, 25, 26, 27, 2, 27, 28, 29, 2, 29, 30, 31, 2, 31, 25, 27, 2, 33, 43, 42, 4, 34, 44, 43, 4, 35, 45, 44, 4, 36, 46, 45, 4, 37, 47, 46, 4, 38, 48, 47, 4, 39, 49, 48, 4, 40, 50, 49, 4, 41, 51, 50, 4, 32, 42, 51, 4, 32, 41, 40, 4, 40, 39, 38, 4, 38, 37, 36, 4, 36, 35, 34, 4, 34, 33, 32, 4, 32, 40, 34, 4, 40, 38, 34, 4, 51, 42, 43, 4, 43, 44, 45, 4, 45, 46, 47, 4, 47, 48, 49, 4, 49, 50, 45, 4, 50, 51, 45, 4, 51, 43, 45, 4, 53, 57, 56, 4, 53, 54, 58, 4, 55, 59, 58, 4, 55, 52, 56, 4, 56, 57, 61, 4, 58, 62, 61, 4, 58, 59, 63, 4, 56, 60, 63, 4, 55, 54, 53, 4, 61, 62, 63, 4]], "shell0": [[0, 14, 11, -13, 19, 7, -12, 22, 7, 0, 16, 11.6, 0, 14, 9, -13, 19, 5, -12, 22, 5, 0, 16, 9.6, 0, 18, 11, -13, 23, 7, -12, 26, 7, 0, 20, 11.6, 0, 18, 9, -13, 23, 5, -12, 26, 5, 0, 20, 9.6, 0, 22, 11, -13, 27, 7, -12, 30, 7, 0, 24, 11.6, 0, 22, 9, -13, 27, 5, -12, 30, 5, 0, 24, 9.6, 0, 26, 11, -13, 31, 7, -12, 34, 7, 0, 28, 11.6, 0, 26, 9, -13, 31, 5, -12, 34, 5, 0, 28, 9.6, 0, 14, 11, 13, 19, 7, 12, 22, 7, 0, 16, 11.6, 0, 14, 9, 13, 19, 5, 12, 22, 5, 0, 16, 9.6, 0, 18, 11, 13, 23, 7, 12, 26, 7, 0, 20, 11.6, 0, 18, 9, 13, 23, 5, 12, 26, 5, 0, 20, 9.6, 0, 22, 11, 13, 27, 7, 12, 30, 7, 0, 24, 11.6, 0, 22, 9, 13, 27, 5, 12, 30, 5, 0, 24, 9.6, 0, 26, 11, 13, 31, 7, 12, 34, 7, 0, 28, 11.6, 0, 26, 9, 13, 31, 5, 12, 34, 5, 0, 28, 9.6], [3, 1, 0, 2, 7, 5, 6, 2, 1, 4, 0, 2, 2, 5, 1, 2, 2, 7, 6, 2, 0, 7, 3, 2, 11, 9, 8, 2, 15, 13, 14, 2, 9, 12, 8, 2, 10, 13, 9, 2, 10, 15, 14, 2, 8, 15, 11, 2, 19, 17, 16, 2, 23, 21, 22, 2, 17, 20, 16, 2, 18, 21, 17, 2, 18, 23, 22, 2, 16, 23, 19, 2, 27, 25, 24, 2, 31, 29, 30, 2, 25, 28, 24, 2, 26, 29, 25, 2, 26, 31, 30, 2, 24, 31, 27, 2, 33, 35, 32, 2, 39, 37, 36, 2, 36, 33, 32, 2, 37, 34, 33, 2, 34, 39, 35, 2, 39, 32, 35, 2, 41, 43, 40, 2, 47, 45, 44, 2, 44, 41, 40, 2, 45, 42, 41, 2, 42, 47, 43, 2, 47, 40, 43, 2, 49, 51, 48, 2, 55, 53, 52, 2, 52, 49, 48, 2, 53, 50, 49, 2, 50, 55, 51, 2, 55, 48, 51, 2, 57, 59, 56, 2, 63, 61, 60, 2, 60, 57, 56, 2, 61, 58, 57, 2, 58, 63, 59, 2, 63, 56, 59, 2, 3, 2, 1, 2, 7, 4, 5, 2, 1, 5, 4, 2, 2, 6, 5, 2, 2, 3, 7, 2, 0, 4, 7, 2, 11, 10, 9, 2, 15, 12, 13, 2, 9, 13, 12, 2, 10, 14, 13, 2, 10, 11, 15, 2, 8, 12, 15, 2, 19, 18, 17, 2, 23, 20, 21, 2, 17, 21, 20, 2, 18, 22, 21, 2, 18, 19, 23, 2, 16, 20, 23, 2, 27, 26, 25, 2, 31, 28, 29, 2, 25, 29, 28, 2, 26, 30, 29, 2, 26, 27, 31, 2, 24, 28, 31, 2, 33, 34, 35, 2, 39, 38, 37, 2, 36, 37, 33, 2, 37, 38, 34, 2, 34, 38, 39, 2, 39, 36, 32, 2, 41, 42, 43, 2, 47, 46, 45, 2, 44, 45, 41, 2, 45, 46, 42, 2, 42, 46, 47, 2, 47, 44, 40, 2, 49, 50, 51, 2, 55, 54, 53, 2, 52, 53, 49, 2, 53, 54, 50, 2, 50, 54, 55, 2, 55, 52, 48, 2, 57, 58, 59, 2, 63, 62, 61, 2, 60, 61, 57, 2, 61, 62, 58, 2, 58, 62, 63, 2, 63, 60, 56, 2]], "hood0": [[0, 4, 11, 5.88, 4, 8.9, 9.51, 4, 3.4, 9.51, 4, -3.4, 5.88, 4, -8.9, 0, 4, -11, -5.88, 4, -8.9, -9.51, 4, -3.4, -9.51, 4, 3.4, -5.88, 4, 8.9, 0, 7, 11, 5.88, 7, 8.9, 9.51, 7, 3.4, 9.51, 7, -3.4, 5.88, 7, -8.9, 0, 7, -11, -5.88, 7, -8.9, -9.51, 7, -3.4, -9.51, 7, 3.4, -5.88, 7, 8.9, -8, 2.4, 6.5, -7.91, 2.4, 6.45, -7.91, 2.4, 6.35, -8, 2.4, 6.3, -8.09, 2.4, 6.35, -8.09, 2.4, 6.45, -8, 8, 8.4, -5.75, 8, 7.4, -5.75, 8, 5.4, -8, 8, 4.4, -10.25, 8, 5.4, -10.25, 8, 7.4, -8, 13.6, 6.5, -7.91, 13.6, 6.45, -7.91, 13.6, 6.35, -8, 13.6, 6.3, -8.09, 13.6, 6.35, -8.09, 13.6, 6.45, -4, 0.2, 8.3, -3.91, 0.2, 8.25, -3.91, 0.2, 8.15, -4, 0.2, 8.1, -4.09, 0.2, 8.15, -4.09, 0.2, 8.25, -4, 8, 10.2, -1.75, 8, 9.2, -1.75, 8, 7.2, -4, 8, 6.2, -6.25, 8, 7.2, -6.25, 8, 9.2, -4, 15.8, 8.3, -3.91, 15.8, 8.25, -3.91, 15.8, 8.15, -4, 15.8, 8.1, -4.09, 15.8, 8.15, -4.09, 15.8, 8.25, 0, -2, 10.1, 0.09, -2, 10.05, 0.09, -2, 9.95, 0, -2, 9.9, -0.09, -2, 9.95, -0.09, -2, 10.05, 0, 8, 12, 2.25, 8, 11, 2.25, 8, 9, 0, 8, 8, -2.25, 8, 9, -2.25, 8, 11, 0, 18, 10.1, 0.09, 18, 10.05, 0.09, 18, 9.95, 0, 18, 9.9, -0.09, 18, 9.95, -0.09, 18, 10.05, 4, 0.2, 8.3, 4.09, 0.2, 8.25, 4.09, 0.2, 8.15, 4, 0.2, 8.1, 3.91, 0.2, 8.15, 3.91, 0.2, 8.25, 4, 8, 10.2, 6.25, 8, 9.2, 6.25, 8, 7.2, 4, 8, 6.2, 1.75, 8, 7.2, 1.75, 8, 9.2, 4, 15.8, 8.3, 4.09, 15.8, 8.25, 4.09, 15.8, 8.15, 4, 15.8, 8.1, 3.91, 15.8, 8.15, 3.91, 15.8, 8.25, 8, 2.4, 6.5, 8.09, 2.4, 6.45, 8.09, 2.4, 6.35, 8, 2.4, 6.3, 7.91, 2.4, 6.35, 7.91, 2.4, 6.45, 8, 8, 8.4, 10.25, 8, 7.4, 10.25, 8, 5.4, 8, 8, 4.4, 5.75, 8, 5.4, 5.75, 8, 7.4, 8, 13.6, 6.5, 8.09, 13.6, 6.45, 8.09, 13.6, 6.35, 8, 13.6, 6.3, 7.91, 13.6, 6.35, 7.91, 13.6, 6.45], [1, 10, 0, 11, 2, 11, 1, 11, 3, 12, 2, 11, 4, 13, 3, 11, 5, 14, 4, 11, 6, 15, 5, 11, 7, 16, 6, 11, 8, 17, 7, 11, 9, 18, 8, 11, 0, 19, 9, 11, 2, 1, 8, 11, 17, 18, 13, 11, 21, 26, 20, 11, 22, 27, 21, 11, 22, 29, 28, 11, 24, 29, 23, 11, 25, 30, 24, 11, 25, 26, 31, 11, 26, 33, 32, 11, 28, 33, 27, 11, 29, 34, 28, 11, 29, 36, 35, 11, 31, 36, 30, 11, 26, 37, 31, 11, 22, 21, 20, 11, 33, 35, 37, 11, 39, 44, 38, 11, 40, 45, 39, 11, 40, 47, 46, 11, 42, 47, 41, 11, 43, 48, 42, 11, 43, 44, 49, 11, 44, 51, 50, 11, 46, 51, 45, 11, 47, 52, 46, 11, 47, 54, 53, 11, 49, 54, 48, 11, 44, 55, 49, 11, 40, 39, 38, 11, 51, 53, 55, 11, 57, 62, 56, 11, 58, 63, 57, 11, 58, 65, 64, 11, 60, 65, 59, 11, 61, 66, 60, 11, 61, 62, 67, 11, 62, 69, 68, 11, 64, 69, 63, 11, 65, 70, 64, 11, 65, 72, 71, 11, 67, 72, 66, 11, 62, 73, 67, 11, 58, 57, 56, 11, 72, 73, 69, 11, 75, 80, 74, 11, 76, 81, 75, 11, 76, 83, 82, 11, 78, 83, 77, 11, 79, 84, 78, 11, 79, 80, 85, 11, 80, 87, 86, 11, 82, 87, 81, 11, 83, 88, 82, 11, 83, 90, 89, 11, 85, 90, 84, 11, 80, 91, 85, 11, 76, 75, 74, 11, 87, 89, 91, 11, 93, 98, 92, 11, 94, 99, 93, 11, 94, 101, 100, 11, 96, 101, 95, 11, 97, 102, 96, 11, 97, 98, 103, 11, 98, 105, 104, 11, 100, 105, 99, 11, 101, 106, 100, 11, 101, 108, 107, 11, 103, 108, 102, 11, 98, 109, 103, 11, 94, 93, 92, 11, 105, 107, 109, 11, 1, 11, 10, 11, 2, 12, 11, 11, 3, 13, 12, 11, 4, 14, 13, 11, 5, 15, 14, 11, 6, 16, 15, 11, 7, 17, 16, 11, 8, 18, 17, 11, 9, 19, 18, 11, 0, 10, 19, 11, 0, 9, 1, 11, 9, 8, 1, 11, 8, 7, 2, 11, 7, 6, 3, 11, 2, 7, 3, 11, 6, 5, 4, 11, 4, 3, 6, 11, 19, 10, 11, 11, 11, 12, 19, 11, 12, 13, 18, 11, 19, 12, 18, 11, 13, 14, 16, 11, 14, 15, 16, 11, 16, 17, 13, 11, 21, 27, 26, 11, 22, 28, 27, 11, 22, 23, 29, 11, 24, 30, 29, 11, 25, 31, 30, 11, 25, 20, 26, 11, 26, 27, 33, 11, 28, 34, 33, 11, 29, 35, 34, 11, 29, 30, 36, 11, 31, 37, 36, 11, 26, 32, 37, 11, 20, 25, 22, 11, 25, 24, 22, 11, 24, 23, 22, 11, 37, 32, 33, 11, 33, 34, 35, 11, 35, 36, 37, 11, 39, 45, 44, 11, 40, 46, 45, 11, 40, 41, 47, 11, 42, 48, 47, 11, 43, 49, 48, 11, 43, 38, 44, 11, 44, 45, 51, 11, 46, 52, 51, 11, 47, 53, 52, 11, 47, 48, 54, 11, 49, 55, 54, 11, 44, 50, 55, 11, 38, 43, 42, 11, 42, 41, 38, 11, 41, 40, 38, 11, 55, 50, 51, 11, 51, 52, 53, 11, 53, 54, 55, 11, 57, 63, 62, 11, 58, 64, 63, 11, 58, 59, 65, 11, 60, 66, 65, 11, 61, 67, 66, 11, 61, 56, 62, 11, 62, 63, 69, 11, 64, 70, 69, 11, 65, 71, 70, 11, 65, 66, 72, 11, 67, 73, 72, 11, 62, 68, 73, 11, 56, 61, 58, 11, 61, 60, 58, 11, 60, 59, 58, 11, 73, 68, 69, 11, 69, 70, 71, 11, 71, 72, 69, 11, 75, 81, 80, 11, 76, 82, 81, 11, 76, 77, 83, 11, 78, 84, 83, 11, 79, 85, 84, 11, 79, 74, 80, 11, 80, 81, 87, 11, 82, 88, 87, 11, 83, 89, 88, 11, 83, 84, 90, 11, 85, 91, 90, 11, 80, 86, 91, 11, 74, 79, 78, 11, 78, 77, 74, 11, 77, 76, 74, 11, 91, 86, 87, 11, 87, 88, 89, 11, 89, 90, 91, 11, 93, 99, 98, 11, 94, 100, 99, 11, 94, 95, 101, 11, 96, 102, 101, 11, 97, 103, 102, 11, 97, 92, 98, 11, 98, 99, 105, 11, 100, 106, 105, 11, 101, 107, 106, 11, 101, 102, 108, 11, 103, 109, 108, 11, 98, 104, 109, 11, 92, 97, 94, 11, 97, 96, 94, 11, 96, 95, 94, 11, 109, 104, 105, 11, 105, 106, 107, 11, 107, 108, 109, 11]], "pendant0": [[-10, 39, 10, 0, 24, 14, 0, 26, 14, -9, 39, 10, -10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, -9, 39, 9.35, 10, 39, 10, 0, 24, 14, 0, 26, 14, 9, 39, 10, 10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, 9, 39, 9.35, 0, 20, 14.1, 0.1, 20, 14, 0, 20, 13.9, -0.1, 20, 14, 0, 26, 16, 4, 26, 14, 0, 26, 12, -4, 26, 14, 0, 32, 14.1, 0.1, 32, 14, 0, 32, 13.9, -0.1, 32, 14], [0, 2, 3, 4, 6, 4, 7, 4, 0, 5, 1, 4, 5, 2, 1, 4, 6, 3, 2, 4, 7, 0, 3, 4, 8, 10, 9, 4, 12, 14, 15, 4, 8, 13, 12, 4, 10, 13, 9, 4, 11, 14, 10, 4, 8, 15, 11, 4, 17, 20, 16, 12, 17, 22, 21, 12, 19, 22, 18, 12, 19, 20, 23, 12, 20, 25, 24, 12, 22, 25, 21, 12, 22, 27, 26, 12, 20, 27, 23, 12, 19, 17, 16, 12, 25, 27, 24, 12, 0, 1, 2, 4, 6, 5, 4, 4, 0, 4, 5, 4, 5, 6, 2, 4, 6, 7, 3, 4, 7, 4, 0, 4, 8, 11, 10, 4, 12, 13, 14, 4, 8, 9, 13, 4, 10, 14, 13, 4, 11, 15, 14, 4, 8, 12, 15, 4, 17, 21, 20, 12, 17, 18, 22, 12, 19, 23, 22, 12, 19, 16, 20, 12, 20, 21, 25, 12, 22, 26, 25, 12, 22, 23, 27, 12, 20, 24, 27, 12, 19, 18, 17, 12, 25, 26, 27, 12]], "pad1": [[0, -6, 8, 4.95, -6, 5.66, 7, -6, 0, 4.95, -6, -5.66, 0, -6, -8, -4.95, -6, -5.66, -7, -6, -0, -4.95, -6, 5.66, 0, 0, 9, 5.66, 0, 6.36, 8, 0, 0, 5.66, 0, -6.36, 0, 0, -9, -5.66, 0, -6.36, -8, 0, -0, -5.66, 0, 6.36, 0, 6, 7, 4.11, 6, 4.95, 5.81, 6, 0, 4.11, 6, -4.95, 0, 6, -7, -4.11, 6, -4.95, -5.81, 6, -0, -4.11, 6, 4.95, 0, 9, 3, 2.12, 9, 2.12, 3, 9, 0, 2.12, 9, -2.12, 0, 9, -3, -2.12, 9, -2.12, -3, 9, -0, -2.12, 9, 2.12, 0, -6, 9, 4.7, -6, 7.28, 7.61, -6, 2.78, 7.61, -6, -2.78, 4.7, -6, -7.28, 0, -6, -9, -4.7, -6, -7.28, -7.61, -6, -2.78, -7.61, -6, 2.78, -4.7, -6, 7.28, 0, -4, 9, 4.7, -4, 7.28, 7.61, -4, 2.78, 7.61, -4, -2.78, 4.7, -4, -7.28, 0, -4, -9, -4.7, -4, -7.28, -7.61, -4, -2.78, -7.61, -4, 2.78, -4.7, -4, 7.28], [0, 9, 8, 2, 1, 10, 9, 2, 3, 10, 2, 2, 4, 11, 3, 2, 4, 13, 12, 2, 5, 14, 13, 2, 7, 14, 6, 2, 0, 15, 7, 2, 9, 16, 8, 2, 10, 17, 9, 2, 10, 19, 18, 2, 11, 20, 19, 2, 13, 20, 12, 2, 14, 21, 13, 2, 14, 23, 22, 2, 15, 16, 23, 2, 17, 24, 16, 2, 18, 25, 17, 2, 18, 27, 26, 2, 19, 28, 27, 2, 21, 28, 20, 2, 22, 29, 21, 2, 22, 31, 30, 2, 23, 24, 31, 2, 2, 1, 7, 2, 27, 29, 31, 2, 33, 42, 32, 4, 34, 43, 33, 4, 35, 44, 34, 4, 36, 45, 35, 4, 37, 46, 36, 4, 38, 47, 37, 4, 39, 48, 38, 4, 40, 49, 39, 4, 41, 50, 40, 4, 32, 51, 41, 4, 34, 33, 40, 4, 49, 50, 45, 4, 0, 1, 9, 2, 1, 2, 10, 2, 3, 11, 10, 2, 4, 12, 11, 2, 4, 5, 13, 2, 5, 6, 14, 2, 7, 15, 14, 2, 0, 8, 15, 2, 9, 17, 16, 2, 10, 18, 17, 2, 10, 11, 19, 2, 11, 12, 20, 2, 13, 21, 20, 2, 14, 22, 21, 2, 14, 15, 23, 2, 15, 8, 16, 2, 17, 25, 24, 2, 18, 26, 25, 2, 18, 19, 27, 2, 19, 20, 28, 2, 21, 29, 28, 2, 22, 30, 29, 2, 22, 23, 31, 2, 23, 16, 24, 2, 0, 7, 1, 2, 7, 6, 2, 2, 6, 5, 3, 2, 5, 4, 3, 2, 3, 2, 6, 2, 31, 24, 25, 2, 25, 26, 27, 2, 27, 28, 29, 2, 29, 30, 31, 2, 31, 25, 27, 2, 33, 43, 42, 4, 34, 44, 43, 4, 35, 45, 44, 4, 36, 46, 45, 4, 37, 47, 46, 4, 38, 48, 47, 4, 39, 49, 48, 4, 40, 50, 49, 4, 41, 51, 50, 4, 32, 42, 51, 4, 32, 41, 33, 4, 41, 40, 33, 4, 40, 39, 34, 4, 39, 38, 35, 4, 34, 39, 35, 4, 38, 37, 36, 4, 36, 35, 38, 4, 51, 42, 43, 4, 43, 44, 51, 4, 44, 45, 50, 4, 51, 44, 50, 4, 45, 46, 48, 4, 46, 47, 48, 4, 48, 49, 45, 4]], "shell1": [[-11, 40, 9, 11, 8, 9, 4, 4, 11, -14, 36, 8, -11, 40, 7, 11, 8, 7, 4, 4, 9, -14, 36, 6, 11, 40, 9, -11, 8, 9, -4, 4, 11, 14, 36, 8, 11, 40, 7, -11, 8, 7, -4, 4, 9, 14, 36, 6], [3, 1, 0, 3, 7, 5, 6, 3, 1, 4, 0, 3, 1, 6, 5, 3, 3, 6, 2, 3, 3, 4, 7, 3, 9, 11, 8, 3, 15, 13, 12, 3, 12, 9, 8, 3, 9, 14, 10, 3, 14, 11, 10, 3, 11, 12, 8, 3, 3, 2, 1, 3, 7, 4, 5, 3, 1, 5, 4, 3, 1, 2, 6, 3, 3, 7, 6, 3, 3, 0, 4, 3, 9, 10, 11, 3, 15, 14, 13, 3, 12, 13, 9, 3, 9, 13, 14, 3, 14, 15, 11, 3, 11, 15, 12, 3]], "hood1": [[0, 3, 11, 5.88, 3, 8.9, 9.51, 3, 3.4, 9.51, 3, -3.4, 5.88, 3, -8.9, 0, 3, -11, -5.88, 3, -8.9, -9.51, 3, -3.4, -9.51, 3, 3.4, -5.88, 3, 8.9, 0, 10, 10, 5.29, 10, 8.09, 8.56, 10, 3.09, 8.56, 10, -3.09, 5.29, 10, -8.09, 0, 10, -10, -5.29, 10, -8.09, -8.56, 10, -3.09, -8.56, 10, 3.09, -5.29, 10, 8.09, 0, 15, 2, 0.59, 15, 1.62, 0.95, 15, 0.62, 0.95, 15, -0.62, 0.59, 15, -1.62, 0, 15, -2, -0.59, 15, -1.62, -0.95, 15, -0.62, -0.95, 15, 0.62, -0.59, 15, 1.62, -8, -11, 4.1, -7.91, -11, 4.05, -7.91, -11, 3.95, -8, -11, 3.9, -8.09, -11, 3.95, -8.09, -11, 4.05, -8, -1, 10, -5.4, -1, 7, -5.4, -1, 1, -8, -1, -2, -10.6, -1, 1, -10.6, -1, 7, -8, 9, 4.1, -7.91, 9, 4.05, -7.91, 9, 3.95, -8, 9, 3.9, -8.09, 9, 3.95, -8.09, 9, 4.05, 8, -11, 4.1, 8.09, -11, 4.05, 8.09, -11, 3.95, 8, -11, 3.9, 7.91, -11, 3.95, 7.91, -11, 4.05, 8, -1, 10, 10.6, -1, 7, 10.6, -1, 1, 8, -1, -2, 5.4, -1, 1, 5.4, -1, 7, 8, 9, 4.1, 8.09, 9, 4.05, 8.09, 9, 3.95, 8, 9, 3.9, 7.91, 9, 3.95, 7.91, 9, 4.05, 0, -3, 10.1, 0.09, -3, 10.05, 0.09, -3, 9.95, 0, -3, 9.9, -0.09, -3, 9.95, -0.09, -3, 10.05, 0, 5, 12, 1.73, 5, 11, 1.73, 5, 9, 0, 5, 8, -1.73, 5, 9, -1.73, 5, 11, 0, 13, 10.1, 0.09, 13, 10.05, 0.09, 13, 9.95, 0, 13, 9.9, -0.09, 13, 9.95, -0.09, 13, 10.05], [1, 10, 0, 11, 2, 11, 1, 11, 3, 12, 2, 11, 3, 14, 13, 11, 4, 15, 14, 11, 6, 15, 5, 11, 7, 16, 6, 11, 8, 17, 7, 11, 8, 19, 18, 11, 9, 10, 19, 11, 11, 20, 10, 11, 12, 21, 11, 11, 13, 22, 12, 11, 13, 24, 23, 11, 14, 25, 24, 11, 16, 25, 15, 11, 17, 26, 16, 11, 18, 27, 17, 11, 18, 29, 28, 11, 19, 20, 29, 11, 2, 1, 8, 11, 27, 28, 23, 11, 30, 37, 36, 11, 31, 38, 37, 11, 33, 38, 32, 11, 33, 40, 39, 11, 35, 40, 34, 11, 30, 41, 35, 11, 37, 42, 36, 11, 38, 43, 37, 11, 38, 45, 44, 11, 40, 45, 39, 11, 41, 46, 40, 11, 41, 42, 47, 11, 34, 32, 30, 11, 45, 46, 47, 11, 48, 55, 54, 11, 50, 55, 49, 11, 51, 56, 50, 11, 51, 58, 57, 11, 52, 59, 58, 11, 48, 59, 53, 11, 55, 60, 54, 11, 56, 61, 55, 11, 56, 63, 62, 11, 58, 63, 57, 11, 59, 64, 58, 11, 59, 60, 65, 11, 52, 50, 48, 11, 63, 64, 65, 11, 67, 72, 66, 4, 68, 73, 67, 4, 69, 74, 68, 4, 70, 75, 69, 4, 71, 76, 70, 4, 66, 77, 71, 4, 73, 78, 72, 4, 74, 79, 73, 4, 75, 80, 74, 4, 76, 81, 75, 4, 77, 82, 76, 4, 72, 83, 77, 4, 68, 67, 66, 4, 82, 83, 79, 4, 1, 11, 10, 11, 2, 12, 11, 11, 3, 13, 12, 11, 3, 4, 14, 11, 4, 5, 15, 11, 6, 16, 15, 11, 7, 17, 16, 11, 8, 18, 17, 11, 8, 9, 19, 11, 9, 0, 10, 11, 11, 21, 20, 11, 12, 22, 21, 11, 13, 23, 22, 11, 13, 14, 24, 11, 14, 15, 25, 11, 16, 26, 25, 11, 17, 27, 26, 11, 18, 28, 27, 11, 18, 19, 29, 11, 19, 10, 20, 11, 0, 9, 1, 11, 9, 8, 1, 11, 8, 7, 2, 11, 7, 6, 3, 11, 2, 7, 3, 11, 6, 5, 4, 11, 4, 3, 6, 11, 29, 20, 21, 11, 21, 22, 29, 11, 22, 23, 28, 11, 29, 22, 28, 11, 23, 24, 26, 11, 24, 25, 26, 11, 26, 27, 23, 11, 30, 31, 37, 11, 31, 32, 38, 11, 33, 39, 38, 11, 33, 34, 40, 11, 35, 41, 40, 11, 30, 36, 41, 11, 37, 43, 42, 11, 38, 44, 43, 11, 38, 39, 45, 11, 40, 46, 45, 11, 41, 47, 46, 11, 41, 36, 42, 11, 30, 35, 34, 11, 34, 33, 32, 11, 32, 31, 30, 11, 47, 42, 45, 11, 42, 43, 45, 11, 43, 44, 45, 11, 48, 49, 55, 11, 50, 56, 55, 11, 51, 57, 56, 11, 51, 52, 58, 11, 52, 53, 59, 11, 48, 54, 59, 11, 55, 61, 60, 11, 56, 62, 61, 11, 56, 57, 63, 11, 58, 64, 63, 11, 59, 65, 64, 11, 59, 54, 60, 11, 48, 53, 52, 11, 52, 51, 50, 11, 50, 49, 48, 11, 65, 60, 63, 11, 60, 61, 63, 11, 61, 62, 63, 11, 67, 73, 72, 4, 68, 74, 73, 4, 69, 75, 74, 4, 70, 76, 75, 4, 71, 77, 76, 4, 66, 72, 77, 4, 73, 79, 78, 4, 74, 80, 79, 4, 75, 81, 80, 4, 76, 82, 81, 4, 77, 83, 82, 4, 72, 78, 83, 4, 66, 71, 68, 4, 71, 70, 68, 4, 70, 69, 68, 4, 83, 78, 79, 4, 79, 80, 81, 4, 81, 82, 79, 4]], "pendant1": [[-10, 39, 10, 0, 24, 14, 0, 26, 14, -9, 39, 10, -10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, -9, 39, 9.35, 10, 39, 10, 0, 24, 14, 0, 26, 14, 9, 39, 10, 10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, 9, 39, 9.35, 0, 20, 14.1, 0.1, 20, 14.03, 0.06, 20, 13.92, -0.06, 20, 13.92, -0.1, 20, 14.03, 0, 26, 16, 3.8, 26, 14.62, 2.35, 26, 12.38, -2.35, 26, 12.38, -3.8, 26, 14.62, 0, 32, 14.1, 0.1, 32, 14.03, 0.06, 32, 13.92, -0.06, 32, 13.92, -0.1, 32, 14.03], [0, 2, 3, 4, 6, 4, 7, 4, 0, 5, 1, 4, 5, 2, 1, 4, 6, 3, 2, 4, 7, 0, 3, 4, 8, 10, 9, 4, 12, 14, 15, 4, 8, 13, 12, 4, 10, 13, 9, 4, 11, 14, 10, 4, 8, 15, 11, 4, 17, 21, 16, 12, 17, 23, 22, 12, 19, 23, 18, 12, 20, 24, 19, 12, 20, 21, 25, 12, 21, 27, 26, 12, 23, 27, 22, 12, 24, 28, 23, 12, 24, 30, 29, 12, 21, 30, 25, 12, 19, 18, 17, 12, 27, 29, 30, 12, 0, 1, 2, 4, 6, 5, 4, 4, 0, 4, 5, 4, 5, 6, 2, 4, 6, 7, 3, 4, 7, 4, 0, 4, 8, 11, 10, 4, 12, 13, 14, 4, 8, 9, 13, 4, 10, 14, 13, 4, 11, 15, 14, 4, 8, 12, 15, 4, 17, 22, 21, 12, 17, 18, 23, 12, 19, 24, 23, 12, 20, 25, 24, 12, 20, 16, 21, 12, 21, 22, 27, 12, 23, 28, 27, 12, 24, 29, 28, 12, 24, 25, 30, 12, 21, 26, 30, 12, 16, 20, 17, 12, 20, 19, 17, 12, 30, 26, 27, 12, 27, 28, 29, 12]], "pad2": [[0, -6, 8, 7.78, -6, 5.66, 11, -6, 0, 7.78, -6, -5.66, 0, -6, -8, -7.78, -6, -5.66, -11, -6, -0, -7.78, -6, 5.66, 0, 0, 9, 8.49, 0, 6.36, 12, 0, 0, 8.49, 0, -6.36, 0, 0, -9, -8.49, 0, -6.36, -12, 0, -0, -8.49, 0, 6.36, 0, 6, 7, 6.46, 6, 4.95, 9.13, 6, 0, 6.46, 6, -4.95, 0, 6, -7, -6.46, 6, -4.95, -9.13, 6, -0, -6.46, 6, 4.95, 0, 9, 3, 2.12, 9, 2.12, 3, 9, 0, 2.12, 9, -2.12, 0, 9, -3, -2.12, 9, -2.12, -3, 9, -0, -2.12, 9, 2.12, 0, -6, 9, 7.05, -6, 7.28, 11.41, -6, 2.78, 11.41, -6, -2.78, 7.05, -6, -7.28, 0, -6, -9, -7.05, -6, -7.28, -11.41, -6, -2.78, -11.41, -6, 2.78, -7.05, -6, 7.28, 0, -4, 9, 7.05, -4, 7.28, 11.41, -4, 2.78, 11.41, -4, -2.78, 7.05, -4, -7.28, 0, -4, -9, -7.05, -4, -7.28, -11.41, -4, -2.78, -11.41, -4, 2.78, -7.05, -4, 7.28, 0, -5, 8.1, 0.1, -5, 8, 0, -5, 7.9, -0.1, -5, 8, 0, 0, 10, 3, 0, 8, 0, 0, 6, -3, 0, 8, 0, 5, 8.1, 0.1, 5, 8, 0, 5, 7.9, -0.1, 5, 8, 0, 2, 9, 6.47, 2, 7.28, 10.46, 2, 2.78, 10.46, 2, -2.78, 6.47, 2, -7.28, 0, 2, -9, -6.47, 2, -7.28, -10.46, 2, -2.78, -10.46, 2, 2.78, -6.47, 2, 7.28, 0, 4, 9, 6.47, 4, 7.28, 10.46, 4, 2.78, 10.46, 4, -2.78, 6.47, 4, -7.28, 0, 4, -9, -6.47, 4, -7.28, -10.46, 4, -2.78, -10.46, 4, 2.78, -6.47, 4, 7.28], [1, 8, 0, 2, 2, 9, 1, 2, 2, 11, 10, 2, 3, 12, 11, 2, 5, 12, 4, 2, 6, 13, 5, 2, 6, 15, 14, 2, 7, 8, 15, 2, 8, 17, 16, 2, 9, 18, 17, 2, 11, 18, 10, 2, 12, 19, 11, 2, 12, 21, 20, 2, 13, 22, 21, 2, 15, 22, 14, 2, 8, 23, 15, 2, 16, 25, 24, 2, 17, 26, 25, 2, 19, 26, 18, 2, 20, 27, 19, 2, 20, 29, 28, 2, 21, 30, 29, 2, 23, 30, 22, 2, 16, 31, 23, 2, 1, 0, 4, 2, 27, 29, 31, 2, 33, 42, 32, 4, 34, 43, 33, 4, 35, 44, 34, 4, 36, 45, 35, 4, 37, 46, 36, 4, 38, 47, 37, 4, 39, 48, 38, 4, 40, 49, 39, 4, 41, 50, 40, 4, 32, 51, 41, 4, 33, 32, 36, 4, 49, 50, 51, 4, 53, 56, 52, 4, 53, 58, 57, 4, 55, 58, 54, 4, 55, 56, 59, 4, 56, 61, 60, 4, 58, 61, 57, 4, 58, 63, 62, 4, 56, 63, 59, 4, 55, 53, 52, 4, 61, 63, 60, 4, 65, 74, 64, 1, 66, 75, 65, 1, 67, 76, 66, 1, 68, 77, 67, 1, 69, 78, 68, 1, 70, 79, 69, 1, 71, 80, 70, 1, 72, 81, 71, 1, 73, 82, 72, 1, 64, 83, 73, 1, 65, 64, 68, 1, 81, 82, 83, 1, 1, 9, 8, 2, 2, 10, 9, 2, 2, 3, 11, 2, 3, 4, 12, 2, 5, 13, 12, 2, 6, 14, 13, 2, 6, 7, 15, 2, 7, 0, 8, 2, 8, 9, 17, 2, 9, 10, 18, 2, 11, 19, 18, 2, 12, 20, 19, 2, 12, 13, 21, 2, 13, 14, 22, 2, 15, 23, 22, 2, 8, 16, 23, 2, 16, 17, 25, 2, 17, 18, 26, 2, 19, 27, 26, 2, 20, 28, 27, 2, 20, 21, 29, 2, 21, 22, 30, 2, 23, 31, 30, 2, 16, 24, 31, 2, 0, 7, 5, 2, 7, 6, 5, 2, 5, 4, 0, 2, 4, 3, 1, 2, 3, 2, 1, 2, 31, 24, 25, 2, 25, 26, 27, 2, 27, 28, 29, 2, 29, 30, 31, 2, 31, 25, 27, 2, 33, 43, 42, 4, 34, 44, 43, 4, 35, 45, 44, 4, 36, 46, 45, 4, 37, 47, 46, 4, 38, 48, 47, 4, 39, 49, 48, 4, 40, 50, 49, 4, 41, 51, 50, 4, 32, 42, 51, 4, 32, 41, 38, 4, 41, 40, 38, 4, 40, 39, 38, 4, 38, 37, 32, 4, 37, 36, 32, 4, 36, 35, 34, 4, 34, 33, 36, 4, 51, 42, 47, 4, 42, 43, 47, 4, 43, 44, 45, 4, 45, 46, 43, 4, 46, 47, 43, 4, 47, 48, 51, 4, 48, 49, 51, 4, 53, 57, 56, 4, 53, 54, 58, 4, 55, 59, 58, 4, 55, 52, 56, 4, 56, 57, 61, 4, 58, 62, 61, 4, 58, 59, 63, 4, 56, 60, 63, 4, 55, 54, 53, 4, 61, 62, 63, 4, 65, 75, 74, 1, 66, 76, 75, 1, 67, 77, 76, 1, 68, 78, 77, 1, 69, 79, 78, 1, 70, 80, 79, 1, 71, 81, 80, 1, 72, 82, 81, 1, 73, 83, 82, 1, 64, 74, 83, 1, 64, 73, 70, 1, 73, 72, 70, 1, 72, 71, 70, 1, 70, 69, 64, 1, 69, 68, 64, 1, 68, 67, 66, 1, 66, 65, 68, 1, 83, 74, 79, 1, 74, 75, 79, 1, 75, 76, 77, 1, 77, 78, 75, 1, 78, 79, 75, 1, 79, 80, 83, 1, 80, 81, 83, 1]], "shell2": [[-8, 18, 9.1, -7.9, 18, 9.03, -7.94, 18, 8.92, -8.06, 18, 8.92, -8.1, 18, 9.03, -8, 30, 14, 1.51, 30, 10.55, -2.12, 30, 4.95, -13.88, 30, 4.95, -17.51, 30, 10.55, -8, 42, 9.1, -7.9, 42, 9.03, -7.94, 42, 8.92, -8.06, 42, 8.92, -8.1, 42, 9.03, 8, 18, 9.1, 8.1, 18, 9.03, 8.06, 18, 8.92, 7.94, 18, 8.92, 7.9, 18, 9.03, 8, 30, 14, 17.51, 30, 10.55, 13.88, 30, 4.95, 2.12, 30, 4.95, -1.51, 30, 10.55, 8, 42, 9.1, 8.1, 42, 9.03, 8.06, 42, 8.92, 7.94, 42, 8.92, 7.9, 42, 9.03], [1, 5, 0, 2, 1, 7, 6, 2, 2, 8, 7, 2, 4, 8, 3, 2, 4, 5, 9, 2, 5, 11, 10, 2, 7, 11, 6, 2, 8, 12, 7, 2, 8, 14, 13, 2, 5, 14, 9, 2, 3, 2, 1, 2, 11, 13, 14, 2, 16, 20, 15, 2, 16, 22, 21, 2, 17, 23, 22, 2, 19, 23, 18, 2, 19, 20, 24, 2, 20, 26, 25, 2, 22, 26, 21, 2, 23, 27, 22, 2, 23, 29, 28, 2, 20, 29, 24, 2, 18, 17, 16, 2, 27, 28, 29, 2, 1, 6, 5, 2, 1, 2, 7, 2, 2, 3, 8, 2, 4, 9, 8, 2, 4, 0, 5, 2, 5, 6, 11, 2, 7, 12, 11, 2, 8, 13, 12, 2, 8, 9, 14, 2, 5, 10, 14, 2, 0, 4, 1, 2, 4, 3, 1, 2, 14, 10, 11, 2, 11, 12, 13, 2, 16, 21, 20, 2, 16, 17, 22, 2, 17, 18, 23, 2, 19, 24, 23, 2, 19, 15, 20, 2, 20, 21, 26, 2, 22, 27, 26, 2, 23, 28, 27, 2, 23, 24, 29, 2, 20, 25, 29, 2, 15, 19, 16, 2, 19, 18, 16, 2, 29, 25, 26, 2, 26, 27, 29, 2]], "hood2": [[0, -11, 4, 7.05, -11, 2.28, 11.41, -11, -2.22, 11.41, -11, -7.78, 7.05, -11, -12.28, 0, -11, -14, -7.05, -11, -12.28, -11.41, -11, -7.78, -11.41, -11, -2.22, -7.05, -11, 2.28, 0, 6, 9, 7.05, 6, 6.9, 11.41, 6, 1.4, 11.41, 6, -5.4, 7.05, 6, -10.9, 0, 6, -13, -7.05, 6, -10.9, -11.41, 6, -5.4, -11.41, 6, 1.4, -7.05, 6, 6.9, 0, 14, 9, 5.29, 14, 7.28, 8.56, 14, 2.78, 8.56, 14, -2.78, 5.29, 14, -7.28, 0, 14, -9, -5.29, 14, -7.28, -8.56, 14, -2.78, -8.56, 14, 2.78, -5.29, 14, 7.28, 0, 19, -2, 0.59, 19, -2.19, 0.95, 19, -2.69, 0.95, 19, -3.31, 0.59, 19, -3.81, 0, 19, -4, -0.59, 19, -3.81, -0.95, 19, -3.31, -0.95, 19, -2.69, -0.59, 19, -2.19, -9, -15, 4.1, -8.91, -15, 4.05, -8.91, -15, 3.95, -9, -15, 3.9, -9.09, -15, 3.95, -9.09, -15, 4.05, -9, -1, 9, -5.54, -1, 6.5, -5.54, -1, 1.5, -9, -1, -1, -12.46, -1, 1.5, -12.46, -1, 6.5, -9, 13, 4.1, -8.91, 13, 4.05, -8.91, 13, 3.95, -9, 13, 3.9, -9.09, 13, 3.95, -9.09, 13, 4.05, 9, -15, 4.1, 9.09, -15, 4.05, 9.09, -15, 3.95, 9, -15, 3.9, 8.91, -15, 3.95, 8.91, -15, 4.05, 9, -1, 9, 12.46, -1, 6.5, 12.46, -1, 1.5, 9, -1, -1, 5.54, -1, 1.5, 5.54, -1, 6.5, 9, 13, 4.1, 9.09, 13, 4.05, 9.09, 13, 3.95, 9, 13, 3.9, 8.91, 13, 3.95, 8.91, 13, 4.05], [0, 11, 10, 3, 1, 12, 11, 3, 2, 13, 12, 3, 3, 14, 13, 3, 4, 15, 14, 3, 6, 15, 5, 3, 7, 16, 6, 3, 8, 17, 7, 3, 9, 18, 8, 3, 0, 19, 9, 3, 10, 21, 20, 3, 11, 22, 21, 3, 12, 23, 22, 3, 13, 24, 23, 3, 14, 25, 24, 3, 16, 25, 15, 3, 17, 26, 16, 3, 18, 27, 17, 3, 19, 28, 18, 3, 10, 29, 19, 3, 21, 30, 20, 3, 22, 31, 21, 3, 23, 32, 22, 3, 24, 33, 23, 3, 25, 34, 24, 3, 25, 36, 35, 3, 26, 37, 36, 3, 27, 38, 37, 3, 28, 39, 38, 3, 29, 30, 39, 3, 1, 0, 4, 3, 33, 37, 39, 3, 40, 47, 46, 3, 42, 47, 41, 3, 43, 48, 42, 3, 43, 50, 49, 3, 45, 50, 44, 3, 40, 51, 45, 3, 47, 52, 46, 3, 48, 53, 47, 3, 48, 55, 54, 3, 50, 55, 49, 3, 51, 56, 50, 3, 51, 52, 57, 3, 42, 41, 40, 3, 56, 57, 53, 3, 58, 65, 64, 3, 60, 65, 59, 3, 61, 66, 60, 3, 61, 68, 67, 3, 63, 68, 62, 3, 58, 69, 63, 3, 65, 70, 64, 3, 66, 71, 65, 3, 66, 73, 72, 3, 68, 73, 67, 3, 69, 74, 68, 3, 69, 70, 75, 3, 60, 59, 58, 3, 74, 75, 71, 3, 0, 1, 11, 3, 1, 2, 12, 3, 2, 3, 13, 3, 3, 4, 14, 3, 4, 5, 15, 3, 6, 16, 15, 3, 7, 17, 16, 3, 8, 18, 17, 3, 9, 19, 18, 3, 0, 10, 19, 3, 10, 11, 21, 3, 11, 12, 22, 3, 12, 13, 23, 3, 13, 14, 24, 3, 14, 15, 25, 3, 16, 26, 25, 3, 17, 27, 26, 3, 18, 28, 27, 3, 19, 29, 28, 3, 10, 20, 29, 3, 21, 31, 30, 3, 22, 32, 31, 3, 23, 33, 32, 3, 24, 34, 33, 3, 25, 35, 34, 3, 25, 26, 36, 3, 26, 27, 37, 3, 27, 28, 38, 3, 28, 29, 39, 3, 29, 20, 30, 3, 0, 9, 6, 3, 9, 8, 6, 3, 8, 7, 6, 3, 6, 5, 0, 3, 5, 4, 0, 3, 4, 3, 2, 3, 2, 1, 4, 3, 39, 30, 31, 3, 31, 32, 33, 3, 33, 34, 37, 3, 34, 35, 37, 3, 35, 36, 37, 3, 37, 38, 39, 3, 39, 31, 33, 3, 40, 41, 47, 3, 42, 48, 47, 3, 43, 49, 48, 3, 43, 44, 50, 3, 45, 51, 50, 3, 40, 46, 51, 3, 47, 53, 52, 3, 48, 54, 53, 3, 48, 49, 55, 3, 50, 56, 55, 3, 51, 57, 56, 3, 51, 46, 52, 3, 40, 45, 42, 3, 45, 44, 42, 3, 44, 43, 42, 3, 57, 52, 53, 3, 53, 54, 55, 3, 55, 56, 53, 3, 58, 59, 65, 3, 60, 66, 65, 3, 61, 67, 66, 3, 61, 62, 68, 3, 63, 69, 68, 3, 58, 64, 69, 3, 65, 71, 70, 3, 66, 72, 71, 3, 66, 67, 73, 3, 68, 74, 73, 3, 69, 75, 74, 3, 69, 64, 70, 3, 58, 63, 60, 3, 63, 62, 60, 3, 62, 61, 60, 3, 75, 70, 71, 3, 71, 72, 73, 3, 73, 74, 71, 3]], "pendant2": [[-10, 39, 10, 0, 24, 14, 0, 26, 14, -9, 39, 10, -10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, -9, 39, 9.35, 10, 39, 10, 0, 24, 14, 0, 26, 14, 9, 39, 10, 10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, 9, 39, 9.35, 0, 20, 14.1, 0.09, 20, 14.05, 0.09, 20, 13.95, 0, 20, 13.9, -0.09, 20, 13.95, -0.09, 20, 14.05, 0, 26, 16, 3.46, 26, 15, 3.46, 26, 13, 0, 26, 12, -3.46, 26, 13, -3.46, 26, 15, 0, 32, 14.1, 0.09, 32, 14.05, 0.09, 32, 13.95, 0, 32, 13.9, -0.09, 32, 13.95, -0.09, 32, 14.05], [0, 2, 3, 4, 6, 4, 7, 4, 0, 5, 1, 4, 5, 2, 1, 4, 6, 3, 2, 4, 7, 0, 3, 4, 8, 10, 9, 4, 12, 14, 15, 4, 8, 13, 12, 4, 10, 13, 9, 4, 11, 14, 10, 4, 8, 15, 11, 4, 17, 22, 16, 12, 18, 23, 17, 12, 18, 25, 24, 12, 20, 25, 19, 12, 21, 26, 20, 12, 21, 22, 27, 12, 22, 29, 28, 12, 24, 29, 23, 12, 25, 30, 24, 12, 25, 32, 31, 12, 27, 32, 26, 12, 22, 33, 27, 12, 18, 17, 16, 12, 32, 33, 29, 12, 0, 1, 2, 4, 6, 5, 4, 4, 0, 4, 5, 4, 5, 6, 2, 4, 6, 7, 3, 4, 7, 4, 0, 4, 8, 11, 10, 4, 12, 13, 14, 4, 8, 9, 13, 4, 10, 14, 13, 4, 11, 15, 14, 4, 8, 12, 15, 4, 17, 23, 22, 12, 18, 24, 23, 12, 18, 19, 25, 12, 20, 26, 25, 12, 21, 27, 26, 12, 21, 16, 22, 12, 22, 23, 29, 12, 24, 30, 29, 12, 25, 31, 30, 12, 25, 26, 32, 12, 27, 33, 32, 12, 22, 28, 33, 12, 16, 21, 18, 12, 21, 20, 18, 12, 20, 19, 18, 12, 33, 28, 29, 12, 29, 30, 31, 12, 31, 32, 29, 12]], "ring": [[0, -1, 6, 3.35, -1, 4.85, 5.42, -1, 1.85, 5.42, -1, -1.85, 3.35, -1, -4.85, 0, -1, -6, -3.35, -1, -4.85, -5.42, -1, -1.85, -5.42, -1, 1.85, -3.35, -1, 4.85, 0, 1.4, 6, 3.35, 1.4, 4.85, 5.42, 1.4, 1.85, 5.42, 1.4, -1.85, 3.35, 1.4, -4.85, 0, 1.4, -6, -3.35, 1.4, -4.85, -5.42, 1.4, -1.85, -5.42, 1.4, 1.85, -3.35, 1.4, 4.85, 0, -3, 6.1, 0.09, -3, 6.05, 0.09, -3, 5.95, 0, -3, 5.9, -0.09, -3, 5.95, -0.09, -3, 6.05, 0, 0, 8, 2.6, 0, 7, 2.6, 0, 5, 0, 0, 4, -2.6, 0, 5, -2.6, 0, 7, 0, 3, 6.1, 0.09, 3, 6.05, 0.09, 3, 5.95, 0, 3, 5.9, -0.09, 3, 5.95, -0.09, 3, 6.05], [1, 10, 0, 13, 2, 11, 1, 13, 3, 12, 2, 13, 4, 13, 3, 13, 5, 14, 4, 13, 6, 15, 5, 13, 7, 16, 6, 13, 8, 17, 7, 13, 9, 18, 8, 13, 0, 19, 9, 13, 2, 1, 8, 13, 17, 18, 13, 13, 21, 26, 20, 13, 22, 27, 21, 13, 22, 29, 28, 13, 24, 29, 23, 13, 25, 30, 24, 13, 25, 26, 31, 13, 26, 33, 32, 13, 27, 34, 33, 13, 29, 34, 28, 13, 29, 36, 35, 13, 30, 37, 36, 13, 26, 37, 31, 13, 22, 21, 20, 13, 35, 36, 37, 13, 1, 11, 10, 13, 2, 12, 11, 13, 3, 13, 12, 13, 4, 14, 13, 13, 5, 15, 14, 13, 6, 16, 15, 13, 7, 17, 16, 13, 8, 18, 17, 13, 9, 19, 18, 13, 0, 10, 19, 13, 0, 9, 1, 13, 9, 8, 1, 13, 8, 7, 2, 13, 7, 6, 3, 13, 2, 7, 3, 13, 6, 5, 4, 13, 4, 3, 6, 13, 19, 10, 11, 13, 11, 12, 19, 13, 12, 13, 18, 13, 19, 12, 18, 13, 13, 14, 16, 13, 14, 15, 16, 13, 16, 17, 13, 13, 21, 27, 26, 13, 22, 28, 27, 13, 22, 23, 29, 13, 24, 30, 29, 13, 25, 31, 30, 13, 25, 20, 26, 13, 26, 27, 33, 13, 27, 28, 34, 13, 29, 35, 34, 13, 29, 30, 36, 13, 30, 31, 37, 13, 26, 32, 37, 13, 20, 25, 24, 13, 24, 23, 20, 13, 23, 22, 20, 13, 37, 32, 35, 13, 32, 33, 35, 13, 33, 34, 35, 13]], "blade": [[0, -15, 2.2, 1.29, -15, 1.78, 2.09, -15, 0.68, 2.09, -15, -0.68, 1.29, -15, -1.78, 0, -15, -2.2, -1.29, -15, -1.78, -2.09, -15, -0.68, -2.09, -15, 0.68, -1.29, -15, 1.78, 0, 12, 2.2, 1.29, 12, 1.78, 2.09, 12, 0.68, 2.09, 12, -0.68, 1.29, 12, -1.78, 0, 12, -2.2, -1.29, 12, -1.78, -2.09, 12, -0.68, -2.09, 12, 0.68, -1.29, 12, 1.78, 0, 6, 0.1, 0.1, 6, 0, 0, 6, -0.1, -0.1, 6, -0, 0, 9, 4, 15, 9, 0, 0, 9, -4, -15, 9, -0, 0, 12, 0.1, 0.1, 12, 0, 0, 12, -0.1, -0.1, 12, -0, 0, -18, 0.1, 0.09, -18, 0.05, 0.09, -18, -0.05, 0, -18, -0.1, -0.09, -18, -0.05, -0.09, -18, 0.05, 0, -14, 3, 2.6, -14, 1.5, 2.6, -14, -1.5, 0, -14, -3, -2.6, -14, -1.5, -2.6, -14, 1.5, 0, -10, 0.1, 0.09, -10, 0.05, 0.09, -10, -0.05, 0, -10, -0.1, -0.09, -10, -0.05, -0.09, -10, 0.05, 0, 10, 2, 4, 10, 0, 0, 10, -2, -4, 10, -0, 0, 17, 2, 6, 17, 0, 0, 17, -2, -6, 17, -0, 0, 68, 1.4, 3.6, 68, 0, 0, 68, -1.4, -3.6, 68, -0, 0, 81, 0.05, 0.05, 81, 0, 0, 81, -0.05, -0.05, 81, -0, 0, 10, 1.7, 0.1, 10, 1.6, 0, 10, 1.5, -0.1, 10, 1.6, 0, 40, 2.6, 1, 40, 1.6, 0, 40, 0.6, -1, 40, 1.6, 0, 70, 1.7, 0.1, 70, 1.6, 0, 70, 1.5, -0.1, 70, 1.6], [1, 10, 0, 1, 2, 11, 1, 1, 3, 12, 2, 1, 4, 13, 3, 1, 5, 14, 4, 1, 6, 15, 5, 1, 7, 16, 6, 1, 8, 17, 7, 1, 9, 18, 8, 1, 0, 19, 9, 1, 0, 8, 6, 1, 13, 15, 17, 1, 21, 24, 20, 4, 21, 26, 25, 4, 23, 26, 22, 4, 23, 24, 27, 4, 24, 29, 28, 4, 26, 29, 25, 4, 26, 31, 30, 4, 24, 31, 27, 4, 22, 20, 23, 4, 29, 31, 28, 4, 33, 38, 32, 9, 34, 39, 33, 9, 35, 40, 34, 9, 36, 41, 35, 9, 37, 42, 36, 9, 32, 43, 37, 9, 39, 44, 38, 9, 40, 45, 39, 9, 41, 46, 40, 9, 42, 47, 41, 9, 43, 48, 42, 9, 38, 49, 43, 9, 36, 34, 32, 9, 45, 47, 49, 9, 51, 54, 50, 9, 51, 56, 55, 9, 53, 56, 52, 9, 53, 54, 57, 9, 54, 59, 58, 9, 56, 59, 55, 9, 56, 61, 60, 9, 54, 61, 57, 9, 58, 63, 62, 9, 60, 63, 59, 9, 60, 65, 64, 9, 58, 65, 61, 9, 52, 50, 53, 9, 63, 65, 62, 9, 67, 70, 66, 7, 68, 71, 67, 7, 69, 72, 68, 7, 66, 73, 69, 7, 71, 74, 70, 7, 72, 75, 71, 7, 73, 76, 72, 7, 70, 77, 73, 7, 69, 67, 66, 7, 75, 77, 74, 7, 1, 11, 10, 1, 2, 12, 11, 1, 3, 13, 12, 1, 4, 14, 13, 1, 5, 15, 14, 1, 6, 16, 15, 1, 7, 17, 16, 1, 8, 18, 17, 1, 9, 19, 18, 1, 0, 10, 19, 1, 0, 9, 8, 1, 8, 7, 6, 1, 6, 5, 2, 1, 5, 4, 2, 1, 4, 3, 2, 1, 2, 1, 6, 1, 1, 0, 6, 1, 19, 10, 13, 1, 10, 11, 13, 1, 11, 12, 13, 1, 13, 14, 15, 1, 15, 16, 17, 1, 17, 18, 13, 1, 18, 19, 13, 1, 21, 25, 24, 4, 21, 22, 26, 4, 23, 27, 26, 4, 23, 20, 24, 4, 24, 25, 29, 4, 26, 30, 29, 4, 26, 27, 31, 4, 24, 28, 31, 4, 22, 21, 20, 4, 29, 30, 31, 4, 33, 39, 38, 9, 34, 40, 39, 9, 35, 41, 40, 9, 36, 42, 41, 9, 37, 43, 42, 9, 32, 38, 43, 9, 39, 45, 44, 9, 40, 46, 45, 9, 41, 47, 46, 9, 42, 48, 47, 9, 43, 49, 48, 9, 38, 44, 49, 9, 32, 37, 36, 9, 36, 35, 34, 9, 34, 33, 32, 9, 49, 44, 45, 9, 45, 46, 47, 9, 47, 48, 49, 9, 51, 55, 54, 9, 51, 52, 56, 9, 53, 57, 56, 9, 53, 50, 54, 9, 54, 55, 59, 9, 56, 60, 59, 9, 56, 57, 61, 9, 54, 58, 61, 9, 58, 59, 63, 9, 60, 64, 63, 9, 60, 61, 65, 9, 58, 62, 65, 9, 52, 51, 50, 9, 63, 64, 65, 9, 67, 71, 70, 7, 68, 72, 71, 7, 69, 73, 72, 7, 66, 70, 73, 7, 71, 75, 74, 7, 72, 76, 75, 7, 73, 77, 76, 7, 70, 74, 77, 7, 69, 68, 67, 7, 75, 76, 77, 7]], "staff": [[0, -42, 1.8, 1.06, -42, 1.46, 1.71, -42, 0.56, 1.71, -42, -0.56, 1.06, -42, -1.46, 0, -42, -1.8, -1.06, -42, -1.46, -1.71, -42, -0.56, -1.71, -42, 0.56, -1.06, -42, 1.46, 0, 56, 1.8, 1.06, 56, 1.46, 1.71, 56, 0.56, 1.71, 56, -0.56, 1.06, 56, -1.46, 0, 56, -1.8, -1.06, 56, -1.46, -1.71, 56, -0.56, -1.71, 56, 0.56, -1.06, 56, 1.46, 0, 45, 2, 1.73, 45, 1, 1.73, 45, -1, 0, 45, -2, -1.73, 45, -1, -1.73, 45, 1, -10, 60, 3, -7.4, 60, 1.5, -7.4, 60, -1.5, -10, 60, -3, -12.6, 60, -1.5, -12.6, 60, 1.5, -6, 79, 0.1, -5.91, 79, 0.05, -5.91, 79, -0.05, -6, 79, -0.1, -6.09, 79, -0.05, -6.09, 79, 0.05, 0, 45, 2, 1.73, 45, 1, 1.73, 45, -1, 0, 45, -2, -1.73, 45, -1, -1.73, 45, 1, 10, 60, 3, 12.6, 60, 1.5, 12.6, 60, -1.5, 10, 60, -3, 7.4, 60, -1.5, 7.4, 60, 1.5, 6, 79, 0.1, 6.09, 79, 0.05, 6.09, 79, -0.05, 6, 79, -0.1, 5.91, 79, -0.05, 5.91, 79, 0.05, 0, 50, 0.1, 0.09, 50, 0.05, 0.09, 50, -0.05, 0, 50, -0.1, -0.09, 50, -0.05, -0.09, 50, 0.05, 0, 64, 6, 5.2, 64, 3, 5.2, 64, -3, 0, 64, -6, -5.2, 64, -3, -5.2, 64, 3, 0, 78, 0.1, 0.09, 78, 0.05, 0.09, 78, -0.05, 0, 78, -0.1, -0.09, 78, -0.05, -0.09, 78, 0.05], [1, 10, 0, 4, 2, 11, 1, 4, 3, 12, 2, 4, 4, 13, 3, 4, 5, 14, 4, 4, 6, 15, 5, 4, 7, 16, 6, 4, 8, 17, 7, 4, 9, 18, 8, 4, 0, 19, 9, 4, 6, 2, 0, 4, 15, 17, 19, 4, 20, 27, 26, 9, 22, 27, 21, 9, 23, 28, 22, 9, 24, 29, 23, 9, 25, 30, 24, 9, 25, 26, 31, 9, 27, 32, 26, 9, 28, 33, 27, 9, 28, 35, 34, 9, 29, 36, 35, 9, 31, 36, 30, 9, 26, 37, 31, 9, 24, 22, 20, 9, 35, 36, 37, 9, 39, 44, 38, 9, 40, 45, 39, 9, 40, 47, 46, 9, 41, 48, 47, 9, 43, 48, 42, 9, 38, 49, 43, 9, 44, 51, 50, 9, 46, 51, 45, 9, 47, 52, 46, 9, 48, 53, 47, 9, 49, 54, 48, 9, 49, 50, 55, 9, 42, 40, 38, 9, 53, 54, 55, 9, 57, 62, 56, 12, 58, 63, 57, 12, 59, 64, 58, 12, 60, 65, 59, 12, 61, 66, 60, 12, 56, 67, 61, 12, 63, 68, 62, 12, 64, 69, 63, 12, 65, 70, 64, 12, 66, 71, 65, 12, 67, 72, 66, 12, 62, 73, 67, 12, 60, 58, 56, 12, 69, 71, 73, 12, 1, 11, 10, 4, 2, 12, 11, 4, 3, 13, 12, 4, 4, 14, 13, 4, 5, 15, 14, 4, 6, 16, 15, 4, 7, 17, 16, 4, 8, 18, 17, 4, 9, 19, 18, 4, 0, 10, 19, 4, 0, 9, 8, 4, 8, 7, 6, 4, 6, 5, 4, 4, 4, 3, 2, 4, 2, 1, 0, 4, 0, 8, 6, 4, 6, 4, 2, 4, 19, 10, 11, 4, 11, 12, 13, 4, 13, 14, 15, 4, 15, 16, 17, 4, 17, 18, 19, 4, 19, 11, 13, 4, 13, 15, 19, 4, 20, 21, 27, 9, 22, 28, 27, 9, 23, 29, 28, 9, 24, 30, 29, 9, 25, 31, 30, 9, 25, 20, 26, 9, 27, 33, 32, 9, 28, 34, 33, 9, 28, 29, 35, 9, 29, 30, 36, 9, 31, 37, 36, 9, 26, 32, 37, 9, 20, 25, 24, 9, 24, 23, 22, 9, 22, 21, 20, 9, 37, 32, 35, 9, 32, 33, 35, 9, 33, 34, 35, 9, 39, 45, 44, 9, 40, 46, 45, 9, 40, 41, 47, 9, 41, 42, 48, 9, 43, 49, 48, 9, 38, 44, 49, 9, 44, 45, 51, 9, 46, 52, 51, 9, 47, 53, 52, 9, 48, 54, 53, 9, 49, 55, 54, 9, 49, 44, 50, 9, 38, 43, 42, 9, 42, 41, 40, 9, 40, 39, 38, 9, 55, 50, 53, 9, 50, 51, 53, 9, 51, 52, 53, 9, 57, 63, 62, 12, 58, 64, 63, 12, 59, 65, 64, 12, 60, 66, 65, 12, 61, 67, 66, 12, 56, 62, 67, 12, 63, 69, 68, 12, 64, 70, 69, 12, 65, 71, 70, 12, 66, 72, 71, 12, 67, 73, 72, 12, 62, 68, 73, 12, 56, 61, 60, 12, 60, 59, 58, 12, 58, 57, 56, 12, 73, 68, 69, 12, 69, 70, 71, 12, 71, 72, 73, 12]], "maul": [[0, -23, 2.7, 1.59, -23, 2.18, 2.57, -23, 0.83, 2.57, -23, -0.83, 1.59, -23, -2.18, 0, -23, -2.7, -1.59, -23, -2.18, -2.57, -23, -0.83, -2.57, -23, 0.83, -1.59, -23, 2.18, 0, 66, 2.7, 1.59, 66, 2.18, 2.57, 66, 0.83, 2.57, 66, -0.83, 1.59, 66, -2.18, 0, 66, -2.7, -1.59, 66, -2.18, -2.57, 66, -0.83, -2.57, 66, 0.83, -1.59, 66, 2.18, 0, 43, 9, 14.85, 43, 6.36, 21, 43, 0, 14.85, 43, -6.36, 0, 43, -9, -14.85, 43, -6.36, -21, 43, -0, -14.85, 43, 6.36, 0, 47, 12, 17.68, 47, 8.49, 25, 47, 0, 17.68, 47, -8.49, 0, 47, -12, -17.68, 47, -8.49, -25, 47, -0, -17.68, 47, 8.49, 0, 62, 12, 17.68, 62, 8.49, 25, 62, 0, 17.68, 62, -8.49, 0, 62, -12, -17.68, 62, -8.49, -25, 62, -0, -17.68, 62, 8.49, 0, 66, 9, 14.85, 66, 6.36, 21, 66, 0, 14.85, 66, -6.36, 0, 66, -9, -14.85, 66, -6.36, -21, 66, -0, -14.85, 66, 6.36, 0, 43, 11.1, 0.1, 43, 11, 0, 43, 10.9, -0.1, 43, 11, 0, 54, 14, 11, 54, 11, 0, 54, 8, -11, 54, 11, 0, 65, 11.1, 0.1, 65, 11, 0, 65, 10.9, -0.1, 65, 11, -19, 39, 0.1, -18.93, 39, 0.07, -18.9, 39, 0, -18.93, 39, -0.07, -19, 39, -0.1, -19.07, 39, -0.07, -19.1, 39, -0, -19.07, 39, 0.07, -19, 54, 13, -11.93, 54, 9.19, -9, 54, 0, -11.93, 54, -9.19, -19, 54, -13, -26.07, 54, -9.19, -29, 54, -0, -26.07, 54, 9.19, -19, 69, 0.1, -18.93, 69, 0.07, -18.9, 69, 0, -18.93, 69, -0.07, -19, 69, -0.1, -19.07, 69, -0.07, -19.1, 69, -0, -19.07, 69, 0.07, 19, 39, 0.1, 19.07, 39, 0.07, 19.1, 39, 0, 19.07, 39, -0.07, 19, 39, -0.1, 18.93, 39, -0.07, 18.9, 39, -0, 18.93, 39, 0.07, 19, 54, 13, 26.07, 54, 9.19, 29, 54, 0, 26.07, 54, -9.19, 19, 54, -13, 11.93, 54, -9.19, 9, 54, -0, 11.93, 54, 9.19, 19, 69, 0.1, 19.07, 69, 0.07, 19.1, 69, 0, 19.07, 69, -0.07, 19, 69, -0.1, 18.93, 69, -0.07, 18.9, 69, -0, 18.93, 69, 0.07], [1, 10, 0, 1, 2, 11, 1, 1, 3, 12, 2, 1, 4, 13, 3, 1, 5, 14, 4, 1, 6, 15, 5, 1, 7, 16, 6, 1, 8, 17, 7, 1, 9, 18, 8, 1, 0, 19, 9, 1, 6, 2, 0, 1, 13, 17, 19, 1, 21, 28, 20, 9, 22, 29, 21, 9, 22, 31, 30, 9, 23, 32, 31, 9, 25, 32, 24, 9, 26, 33, 25, 9, 26, 35, 34, 9, 27, 28, 35, 9, 29, 36, 28, 9, 30, 37, 29, 9, 31, 38, 30, 9, 32, 39, 31, 9, 33, 40, 32, 9, 34, 41, 33, 9, 35, 42, 34, 9, 28, 43, 35, 9, 36, 45, 44, 9, 37, 46, 45, 9, 39, 46, 38, 9, 40, 47, 39, 9, 40, 49, 48, 9, 41, 50, 49, 9, 43, 50, 42, 9, 36, 51, 43, 9, 21, 20, 24, 9, 49, 50, 51, 9, 53, 56, 52, 4, 53, 58, 57, 4, 55, 58, 54, 4, 55, 56, 59, 4, 56, 61, 60, 4, 58, 61, 57, 4, 58, 63, 62, 4, 56, 63, 59, 4, 55, 53, 52, 4, 61, 63, 60, 4, 64, 73, 72, 14, 65, 74, 73, 14, 67, 74, 66, 14, 68, 75, 67, 14, 68, 77, 76, 14, 69, 78, 77, 14, 71, 78, 70, 14, 64, 79, 71, 14, 73, 80, 72, 14, 74, 81, 73, 14, 74, 83, 82, 14, 75, 84, 83, 14, 77, 84, 76, 14, 78, 85, 77, 14, 78, 87, 86, 14, 79, 80, 87, 14, 68, 66, 64, 14, 85, 86, 87, 14, 88, 97, 96, 14, 89, 98, 97, 14, 91, 98, 90, 14, 92, 99, 91, 14, 92, 101, 100, 14, 93, 102, 101, 14, 95, 102, 94, 14, 88, 103, 95, 14, 97, 104, 96, 14, 98, 105, 97, 14, 98, 107, 106, 14, 99, 108, 107, 14, 101, 108, 100, 14, 102, 109, 101, 14, 102, 111, 110, 14, 103, 104, 111, 14, 92, 90, 88, 14, 109, 110, 111, 14, 1, 11, 10, 1, 2, 12, 11, 1, 3, 13, 12, 1, 4, 14, 13, 1, 5, 15, 14, 1, 6, 16, 15, 1, 7, 17, 16, 1, 8, 18, 17, 1, 9, 19, 18, 1, 0, 10, 19, 1, 0, 9, 8, 1, 8, 7, 6, 1, 6, 5, 4, 1, 4, 3, 6, 1, 3, 2, 6, 1, 2, 1, 0, 1, 0, 8, 6, 1, 19, 10, 11, 1, 11, 12, 19, 1, 12, 13, 19, 1, 13, 14, 15, 1, 15, 16, 17, 1, 17, 18, 19, 1, 13, 15, 17, 1, 21, 29, 28, 9, 22, 30, 29, 9, 22, 23, 31, 9, 23, 24, 32, 9, 25, 33, 32, 9, 26, 34, 33, 9, 26, 27, 35, 9, 27, 20, 28, 9, 29, 37, 36, 9, 30, 38, 37, 9, 31, 39, 38, 9, 32, 40, 39, 9, 33, 41, 40, 9, 34, 42, 41, 9, 35, 43, 42, 9, 28, 36, 43, 9, 36, 37, 45, 9, 37, 38, 46, 9, 39, 47, 46, 9, 40, 48, 47, 9, 40, 41, 49, 9, 41, 42, 50, 9, 43, 51, 50, 9, 36, 44, 51, 9, 20, 27, 25, 9, 27, 26, 25, 9, 25, 24, 20, 9, 24, 23, 21, 9, 23, 22, 21, 9, 51, 44, 48, 9, 44, 45, 47, 9, 45, 46, 47, 9, 47, 48, 44, 9, 48, 49, 51, 9, 53, 57, 56, 4, 53, 54, 58, 4, 55, 59, 58, 4, 55, 52, 56, 4, 56, 57, 61, 4, 58, 62, 61, 4, 58, 59, 63, 4, 56, 60, 63, 4, 55, 54, 53, 4, 61, 62, 63, 4, 64, 65, 73, 14, 65, 66, 74, 14, 67, 75, 74, 14, 68, 76, 75, 14, 68, 69, 77, 14, 69, 70, 78, 14, 71, 79, 78, 14, 64, 72, 79, 14, 73, 81, 80, 14, 74, 82, 81, 14, 74, 75, 83, 14, 75, 76, 84, 14, 77, 85, 84, 14, 78, 86, 85, 14, 78, 79, 87, 14, 79, 72, 80, 14, 64, 71, 70, 14, 70, 69, 68, 14, 68, 67, 66, 14, 66, 65, 64, 14, 64, 70, 68, 14, 87, 80, 83, 14, 80, 81, 83, 14, 81, 82, 83, 14, 83, 84, 87, 14, 84, 85, 87, 14, 88, 89, 97, 14, 89, 90, 98, 14, 91, 99, 98, 14, 92, 100, 99, 14, 92, 93, 101, 14, 93, 94, 102, 14, 95, 103, 102, 14, 88, 96, 103, 14, 97, 105, 104, 14, 98, 106, 105, 14, 98, 99, 107, 14, 99, 100, 108, 14, 101, 109, 108, 14, 102, 110, 109, 14, 102, 103, 111, 14, 103, 96, 104, 14, 88, 95, 94, 14, 94, 93, 92, 14, 92, 91, 90, 14, 90, 89, 88, 14, 88, 94, 92, 14, 111, 104, 107, 14, 104, 105, 107, 14, 105, 106, 107, 14, 107, 108, 111, 14, 108, 109, 111, 14]], "guard0": [[0, 26, 2, 9.5, 22.52, 2, 16.45, 13, 2, 19, 0, 2, 16.45, -13, 2, 9.5, -22.52, 2, 0, -26, 2, -9.5, -22.52, 2, -16.45, -13, 2, -19, -0, 2, -16.45, 13, 2, -9.5, 22.52, 2, 0, 26, -3, 9.5, 22.52, -3, 16.45, 13, -3, 19, 0, -3, 16.45, -13, -3, 9.5, -22.52, -3, 0, -26, -3, -9.5, -22.52, -3, -16.45, -13, -3, -19, -0, -3, -16.45, 13, -3, -9.5, 22.52, -3, 0, 22.36, 3, 8.07, 19.36, 3, 13.99, 11.18, 3, 16.15, 0, 3, 13.99, -11.18, 3, 8.07, -19.36, 3, 0, -22.36, 3, -8.07, -19.36, 3, -13.99, -11.18, 3, -16.15, -0, 3, -13.99, 11.18, 3, -8.07, 19.36, 3, 0, 22.36, 1, 8.07, 19.36, 1, 13.99, 11.18, 1, 16.15, 0, 1, 13.99, -11.18, 1, 8.07, -19.36, 1, 0, -22.36, 1, -8.07, -19.36, 1, -13.99, -11.18, 1, -16.15, -0, 1, -13.99, 11.18, 1, -8.07, 19.36, 1, 0, -17, 4.1, 0.05, -17, 4.09, 0.09, -17, 4.05, 0.1, -17, 4, 0.09, -17, 3.95, 0.05, -17, 3.91, 0, -17, 3.9, -0.05, -17, 3.91, -0.09, -17, 3.95, -0.1, -17, 4, -0.09, -17, 4.05, -0.05, -17, 4.09, 0, 0, 8, 6, 0, 7.46, 10.39, 0, 6, 12, 0, 4, 10.39, 0, 2, 6, 0, 0.54, 0, 0, 0, -6, 0, 0.54, -10.39, 0, 2, -12, 0, 4, -10.39, 0, 6, -6, 0, 7.46, 0, 17, 4.1, 0.05, 17, 4.09, 0.09, 17, 4.05, 0.1, 17, 4, 0.09, 17, 3.95, 0.05, 17, 3.91, 0, 17, 3.9, -0.05, 17, 3.91, -0.09, 17, 3.95, -0.1, 17, 4, -0.09, 17, 4.05, -0.05, 17, 4.09], [3, 2, 9, 10, 21, 22, 14, 10, 1, 12, 0, 10, 2, 13, 1, 10, 3, 14, 2, 10, 4, 15, 3, 10, 5, 16, 4, 10, 6, 17, 5, 10, 7, 18, 6, 10, 8, 19, 7, 10, 9, 20, 8, 10, 10, 21, 9, 10, 11, 22, 10, 10, 0, 23, 11, 10, 27, 26, 33, 15, 45, 46, 38, 15, 25, 36, 24, 15, 26, 37, 25, 15, 27, 38, 26, 15, 28, 39, 27, 15, 29, 40, 28, 15, 30, 41, 29, 15, 31, 42, 30, 15, 32, 43, 31, 15, 33, 44, 32, 15, 34, 45, 33, 15, 35, 46, 34, 15, 24, 47, 35, 15, 49, 60, 48, 12, 50, 61, 49, 12, 51, 62, 50, 12, 51, 64, 63, 12, 52, 65, 64, 12, 53, 66, 65, 12, 55, 66, 54, 12, 56, 67, 55, 12, 57, 68, 56, 12, 57, 70, 69, 12, 58, 71, 70, 12, 59, 60, 71, 12, 60, 73, 72, 12, 61, 74, 73, 12, 62, 75, 74, 12, 64, 75, 63, 12, 65, 76, 64, 12, 66, 77, 65, 12, 66, 79, 78, 12, 67, 80, 79, 12, 68, 81, 80, 12, 70, 81, 69, 12, 71, 82, 70, 12, 60, 83, 71, 12, 54, 52, 48, 12, 81, 83, 75, 12, 1, 0, 11, 10, 11, 10, 1, 10, 10, 9, 2, 10, 1, 10, 2, 10, 9, 8, 4, 10, 8, 7, 5, 10, 7, 6, 5, 10, 5, 4, 8, 10, 4, 3, 9, 10, 22, 23, 14, 10, 23, 12, 13, 10, 14, 23, 13, 10, 14, 15, 21, 10, 15, 16, 20, 10, 16, 17, 20, 10, 17, 18, 19, 10, 20, 17, 19, 10, 20, 21, 15, 10, 1, 13, 12, 10, 2, 14, 13, 10, 3, 15, 14, 10, 4, 16, 15, 10, 5, 17, 16, 10, 6, 18, 17, 10, 7, 19, 18, 10, 8, 20, 19, 10, 9, 21, 20, 10, 10, 22, 21, 10, 11, 23, 22, 10, 0, 12, 23, 10, 25, 24, 35, 15, 35, 34, 25, 15, 34, 33, 26, 15, 25, 34, 26, 15, 33, 32, 28, 15, 32, 31, 29, 15, 31, 30, 29, 15, 29, 28, 32, 15, 28, 27, 33, 15, 46, 47, 38, 15, 47, 36, 37, 15, 38, 47, 37, 15, 38, 39, 45, 15, 39, 40, 44, 15, 40, 41, 44, 15, 41, 42, 43, 15, 44, 41, 43, 15, 44, 45, 39, 15, 25, 37, 36, 15, 26, 38, 37, 15, 27, 39, 38, 15, 28, 40, 39, 15, 29, 41, 40, 15, 30, 42, 41, 15, 31, 43, 42, 15, 32, 44, 43, 15, 33, 45, 44, 15, 34, 46, 45, 15, 35, 47, 46, 15, 24, 36, 47, 15, 49, 61, 60, 12, 50, 62, 61, 12, 51, 63, 62, 12, 51, 52, 64, 12, 52, 53, 65, 12, 53, 54, 66, 12, 55, 67, 66, 12, 56, 68, 67, 12, 57, 69, 68, 12, 57, 58, 70, 12, 58, 59, 71, 12, 59, 48, 60, 12, 60, 61, 73, 12, 61, 62, 74, 12, 62, 63, 75, 12, 64, 76, 75, 12, 65, 77, 76, 12, 66, 78, 77, 12, 66, 67, 79, 12, 67, 68, 80, 12, 68, 69, 81, 12, 70, 82, 81, 12, 71, 83, 82, 12, 60, 72, 83, 12, 48, 59, 58, 12, 58, 57, 48, 12, 57, 56, 48, 12, 56, 55, 54, 12, 54, 53, 52, 12, 52, 51, 48, 12, 51, 50, 48, 12, 50, 49, 48, 12, 56, 54, 48, 12, 83, 72, 75, 12, 72, 73, 75, 12, 73, 74, 75, 12, 75, 76, 77, 12, 77, 78, 75, 12, 78, 79, 75, 12, 79, 80, 81, 12, 81, 82, 83, 12, 79, 81, 75, 12]], "guard1": [[0, 26, 2, 16.45, 13, 2, 16.45, -13, 2, 0, -26, 2, -16.45, -13, 2, -16.45, 13, 2, 0, 26, -3, 16.45, 13, -3, 16.45, -13, -3, 0, -26, -3, -16.45, -13, -3, -16.45, 13, -3, 0, 22.36, 3, 13.99, 11.18, 3, 13.99, -11.18, 3, 0, -22.36, 3, -13.99, -11.18, 3, -13.99, 11.18, 3, 0, 22.36, 1, 13.99, 11.18, 1, 13.99, -11.18, 1, 0, -22.36, 1, -13.99, -11.18, 1, -13.99, 11.18, 1, 0, -17, 4.1, 0.09, -17, 4.05, 0.09, -17, 3.95, 0, -17, 3.9, -0.09, -17, 3.95, -0.09, -17, 4.05, 0, 0, 8, 10.39, 0, 6, 10.39, 0, 2, 0, 0, 0, -10.39, 0, 2, -10.39, 0, 6, 0, 17, 4.1, 0.09, 17, 4.05, 0.09, 17, 3.95, 0, 17, 3.9, -0.09, 17, 3.95, -0.09, 17, 4.05], [2, 1, 5, 10, 8, 9, 10, 10, 1, 6, 0, 10, 2, 7, 1, 10, 3, 8, 2, 10, 4, 9, 3, 10, 5, 10, 4, 10, 0, 11, 5, 10, 14, 13, 17, 15, 20, 21, 22, 15, 13, 18, 12, 15, 14, 19, 13, 15, 15, 20, 14, 15, 16, 21, 15, 15, 17, 22, 16, 15, 12, 23, 17, 15, 25, 30, 24, 4, 26, 31, 25, 4, 26, 33, 32, 4, 28, 33, 27, 4, 28, 35, 34, 4, 29, 30, 35, 4, 30, 37, 36, 4, 32, 37, 31, 4, 33, 38, 32, 4, 33, 40, 39, 4, 35, 40, 34, 4, 30, 41, 35, 4, 26, 25, 24, 4, 39, 40, 41, 4, 1, 0, 5, 10, 5, 4, 2, 10, 4, 3, 2, 10, 10, 11, 8, 10, 11, 6, 7, 10, 8, 11, 7, 10, 1, 7, 6, 10, 2, 8, 7, 10, 3, 9, 8, 10, 4, 10, 9, 10, 5, 11, 10, 10, 0, 6, 11, 10, 13, 12, 17, 15, 17, 16, 14, 15, 16, 15, 14, 15, 22, 23, 20, 15, 23, 18, 19, 15, 20, 23, 19, 15, 13, 19, 18, 15, 14, 20, 19, 15, 15, 21, 20, 15, 16, 22, 21, 15, 17, 23, 22, 15, 12, 18, 23, 15, 25, 31, 30, 4, 26, 32, 31, 4, 26, 27, 33, 4, 28, 34, 33, 4, 28, 29, 35, 4, 29, 24, 30, 4, 30, 31, 37, 4, 32, 38, 37, 4, 33, 39, 38, 4, 33, 34, 40, 4, 35, 41, 40, 4, 30, 36, 41, 4, 24, 29, 28, 4, 28, 27, 24, 4, 27, 26, 24, 4, 41, 36, 39, 4, 36, 37, 39, 4, 37, 38, 39, 4]], "guard2": [[0, -8, 1, 1.9, -8, 0.31, 1.18, -8, -0.81, -1.18, -8, -0.81, -1.9, -8, 0.31, 0, 11, 2, 5.71, 11, 0.62, 3.53, 11, -1.62, -3.53, 11, -1.62, -5.71, 11, 0.62, 0, 43, 0.1, 0.1, 43, 0.03, 0.06, 43, -0.08, -0.06, 43, -0.08, -0.1, 43, 0.03, 0, -8, 1, 1.9, -8, 0.31, 1.18, -8, -0.81, -1.18, -8, -0.81, -1.9, -8, 0.31, -5, 11, 2, 0.71, 11, 0.62, -1.47, 11, -1.62, -8.53, 11, -1.62, -10.71, 11, 0.62, -10, 38, 0.1, -9.9, 38, 0.03, -9.94, 38, -0.08, -10.06, 38, -0.08, -10.1, 38, 0.03, 0, -8, 1, 1.9, -8, 0.31, 1.18, -8, -0.81, -1.18, -8, -0.81, -1.9, -8, 0.31, -10, 11, 2, -4.29, 11, 0.62, -6.47, 11, -1.62, -13.53, 11, -1.62, -15.71, 11, 0.62, -20, 33, 0.1, -19.9, 33, 0.03, -19.94, 33, -0.08, -20.06, 33, -0.08, -20.1, 33, 0.03], [1, 5, 0, 10, 1, 7, 6, 10, 3, 7, 2, 10, 4, 8, 3, 10, 4, 5, 9, 10, 5, 11, 10, 10, 7, 11, 6, 10, 8, 12, 7, 10, 8, 14, 13, 10, 5, 14, 9, 10, 2, 1, 0, 10, 11, 13, 14, 10, 15, 21, 20, 10, 17, 21, 16, 10, 18, 22, 17, 10, 19, 23, 18, 10, 19, 20, 24, 10, 20, 26, 25, 10, 22, 26, 21, 10, 23, 27, 22, 10, 24, 28, 23, 10, 24, 25, 29, 10, 17, 16, 15, 10, 26, 27, 28, 10, 30, 36, 35, 10, 32, 36, 31, 10, 33, 37, 32, 10, 34, 38, 33, 10, 34, 35, 39, 10, 35, 41, 40, 10, 37, 41, 36, 10, 38, 42, 37, 10, 39, 43, 38, 10, 39, 40, 44, 10, 32, 31, 30, 10, 41, 42, 43, 10, 1, 6, 5, 10, 1, 2, 7, 10, 3, 8, 7, 10, 4, 9, 8, 10, 4, 0, 5, 10, 5, 6, 11, 10, 7, 12, 11, 10, 8, 13, 12, 10, 8, 9, 14, 10, 5, 10, 14, 10, 0, 4, 3, 10, 3, 2, 0, 10, 14, 10, 11, 10, 11, 12, 13, 10, 15, 16, 21, 10, 17, 22, 21, 10, 18, 23, 22, 10, 19, 24, 23, 10, 19, 15, 20, 10, 20, 21, 26, 10, 22, 27, 26, 10, 23, 28, 27, 10, 24, 29, 28, 10, 24, 20, 25, 10, 15, 19, 18, 10, 18, 17, 15, 10, 29, 25, 28, 10, 25, 26, 28, 10, 30, 31, 36, 10, 32, 37, 36, 10, 33, 38, 37, 10, 34, 39, 38, 10, 34, 30, 35, 10, 35, 36, 41, 10, 37, 42, 41, 10, 38, 43, 42, 10, 39, 44, 43, 10, 39, 35, 40, 10, 30, 34, 33, 10, 33, 32, 30, 10, 44, 40, 43, 10, 40, 41, 43, 10]] };

  // src/render/cel.ts
  var base = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
  function joint(m, x, y, z, pitch = 0, yaw = 0, roll = 0) {
    const a = Math.cos(pitch), b = Math.sin(pitch), c2 = Math.cos(yaw), d = Math.sin(yaw), e = Math.cos(roll), f2 = Math.sin(roll);
    const out = [c2 * e, d * b * e + a * f2, -d * a * e + b * f2, -c2 * f2, -d * b * f2 + a * e, d * a * f2 + b * e, d, -b * c2, a * c2, x, y, z];
    for (let i = 0; i < 12; i += 3) {
      const u = out[i], v = out[i + 1], w = out[i + 2];
      for (let j = 0; j < 3; j++) out[i + j] = m[j] * u + m[j + 3] * v + m[j + 6] * w + (i === 9 ? m[j + 9] : 0);
    }
    return out;
  }
  var sheet = document.createElement("canvas");
  var ctx2 = sheet.getContext("2d");
  var size = 0;
  var scale = 0;
  var output;
  var pixels;
  var zbuf;
  var points = new Float32Array(3e4);
  var shades = [];
  var sink;
  var swatches = [];
  function capture(fn, pose) {
    sink = fn;
    try {
      pose();
    } finally {
      sink = void 0;
    }
  }
  function start(res, palette) {
    if (sink) {
      swatches = palette;
      return;
    }
    scale = res;
    if (size !== 296 * res) {
      size = sheet.width = sheet.height = 296 * res;
      output = ctx2.createImageData(size, size);
      pixels = new Uint32Array(output.data.buffer);
      zbuf = new Float32Array(pixels.length);
    }
    zbuf.fill(-1e3);
    pixels.fill(0);
    for (let i = 0; i < palette.length; i++) {
      const rgb2 = parseInt(palette[i].slice(1), 16);
      shades[i] = [0.39, 0.63, 0.9, 1.12, 1.46].map((light, k2) => {
        const r = Math.min(255, (rgb2 >> 16) * light + Math.max(0, k2 - 3) * 26);
        const green = Math.min(255, (rgb2 >> 8 & 255) * light);
        const b = Math.min(255, (rgb2 & 255) * light + 12 - 3 * k2);
        return 4278190080 | b << 16 | green << 8 | r;
      });
    }
  }
  function part(name, m) {
    if (sink) {
      sink(name, m, swatches);
      return;
    }
    const [v, faces] = mesh[name], p2 = points;
    for (let i = 0; i < v.length; i += 3) {
      const x = v[i], y = v[i + 1], z = v[i + 2];
      p2[i] = (148 + m[9] + x * m[0] + y * m[3] + z * m[6]) * scale;
      p2[i + 1] = (205 - m[10] - x * m[1] - y * m[4] - z * m[7]) * scale;
      p2[i + 2] = m[11] + x * m[2] + y * m[5] + z * m[8];
    }
    for (let i = 0; i < faces.length; i += 4) {
      const a = faces[i] * 3, b = faces[i + 1] * 3, c2 = faces[i + 2] * 3;
      const x = p2[a], y = p2[a + 1], z = p2[a + 2], ux = p2[b] - x, uy = p2[b + 1] - y, uz = p2[b + 2] - z, vx = p2[c2] - x, vy = p2[c2 + 1] - y, vz = p2[c2 + 2] - z;
      const det = ux * vy - uy * vx;
      if (det >= -0.01) continue;
      const left2 = Math.max(0, Math.ceil(x + Math.min(0, ux, vx))), right = Math.min(size - 1, x + Math.max(0, ux, vx));
      const top2 = Math.max(0, Math.ceil(y + Math.min(0, uy, vy))), bottom = Math.min(size - 1, y + Math.max(0, uy, vy));
      const dx = vy / det, dy = -vx / det, ex = -uy / det, ey = ux / det;
      const nx = -(dx * uz + ex * vz) * scale, ny = -(dy * uz + ey * vz) * scale;
      const lum = (0.55 - 0.48 * nx - 0.8 * ny) / Math.sqrt(1 + nx * nx + ny * ny), mat = faces[i + 3];
      const level = mat === 7 || mat === 8 || mat === 12 || mat === 13 ? 3 : lum < -0.28 ? 0 : lum < 0.18 ? 1 : lum < 0.49 ? 2 : lum < 0.94 ? 3 : 4;
      const color = shades[mat][level];
      for (let j = top2; j <= bottom; j++) {
        let u = (left2 - x) * dx + (j - y) * dy, w = (left2 - x) * ex + (j - y) * ey, idx = j * size + left2;
        for (let q = left2; q <= right; q++, idx++, u += dx, w += ex) {
          if (u < -1e-4 || w < -1e-4 || u + w > 1.0001) continue;
          const depth = z + u * uz + w * vz;
          if (depth > zbuf[idx]) {
            zbuf[idx] = depth;
            pixels[idx] = color;
          }
        }
      }
    }
  }
  function finish() {
    if (sink) return;
    const step2 = Math.max(1, Math.round(scale * 0.85)), row = size * step2;
    for (let i = row; i < zbuf.length - row; i++) {
      const z = zbuf[i] + 8;
      if (zbuf[i - step2] > z || zbuf[i + step2] > z || zbuf[i - row] > z || zbuf[i + row] > z) pixels[i] = 4280093705;
    }
    ctx2.putImageData(output, 0, 0);
    drawPose(sheet);
  }
  function drawPose(image) {
    g.drawImage(image, -148, -205, 296, 296);
  }
  function snapshot() {
    const el = document.createElement("canvas");
    el.width = el.height = 296;
    el.getContext("2d").drawImage(sheet, 0, 0, 296, 296);
    return el;
  }

  // src/render/hero.ts
  var ease = (x) => {
    const u = clamp(x, 0, 1);
    return u * u * (3 - 2 * u);
  };
  var { sin: sin2, cos: cos2, PI: PI2 } = Math;
  var Motion = class {
    constructor() {
      this.leanSide = 0;
      this.sideStep = 0;
      this.forwardStep = 1;
      this.arc = 0;
      this.phase = 0;
      this.weight = 0;
      this.turn = 0.57;
      this.roll = 0;
      this.clock = 0;
      this.flow = 0;
      this.spring = 0;
      this.lift = 0;
      this.landing = 0;
      this.history = [];
      this.bank = 0;
    }
    tick(p2, f2) {
      if (f2.freeze) return;
      const speed = Math.hypot(p2.x - p2.px, p2.y - p2.py);
      const moving = p2.moving && !p2.dash && f2.move < 0;
      this.weight = mix(this.weight, moving ? clamp(speed / 4, 0, 1) : 0, moving ? 0.24 : 0.19);
      this.phase += clamp(speed * 0.049, 0.11, 0.36) * this.weight;
      this.clock++;
      const desired = p2.face * (moving ? 1.08 : 0.58);
      this.bank = mix(this.bank, clamp(desired - this.turn, -1, 1), 0.23);
      this.turn = mix(this.turn, desired, f2.move < 0 ? 0.32 : 0.64);
      this.roll = mix(this.roll, p2.dash ? 1 : 0, p2.dash ? 0.55 : 0.29);
      this.arc = mix(this.arc, p2.falling ? clamp(p2.vz / 9, -1, 1) : 0, 0.36);
      this.lift = mix(this.lift, p2.falling ? 1 : 0, 0.34);
      this.landing = sin2(PI2 * p2.landed / 8);
      this.spring = (this.spring + (speed * 0.09 + this.roll - this.flow) * 0.18) * 0.75;
      this.flow += this.spring;
      if (p2.dash || f2.move === 6 /* Swallow */ || f2.move === 15 /* Counter */ || f2.move === 13 /* Dash */ || f2.move === 8 /* Retreat */) {
        this.history.unshift(snapshot());
        if (this.history.length > 12) this.history.pop();
      }
    }
    echo(x, y, age) {
      const img = this.history[Math.min(this.history.length - 1, Math.max(0, 12 - age))];
      if (!img) return;
      g.save();
      g.translate(x, y);
      drawPose(img);
      g.restore();
    }
  };
  function mantle(x, y, d, time2, flow, color, trim2, role) {
    const span = role === 1 ? 54 : role ? 39 : 46, wave = sin2(time2 * 0.13) * 5;
    g.save();
    g.translate(x, y);
    g.scale(d, 1);
    const u = -span - 17 * flow, v = 65 - 17 * flow + wave;
    g.beginPath();
    g.moveTo(-9, -2);
    g.bezierCurveTo(-24, 4, u + 23, v - 21, u, v);
    g.lineTo(u + 15, v - 4);
    g.lineTo(u + 19, v + 4);
    g.lineTo(-6, 72 - 11 * flow);
    g.lineTo(9, 59);
    g.lineTo(11, 4);
    g.closePath();
    g.fillStyle = color;
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = "#100e24";
    g.stroke();
    poly("#120c39a8", -5, 3, u + 13, v - 8, u + 29, v - 14, -10, 61, -2, 33, 8, 54, 8, 10);
    line(u + 21, v, -12, 66 - 11 * flow, trim2, 1.5);
    if (role === 0) {
      const t = -74 - flow * 19, h = -3 - 11 * flow;
      g.beginPath();
      g.moveTo(0, -3);
      g.bezierCurveTo(-31, 13, -49, h + wave * 2, t, h - wave);
      g.lineTo(t + 9, h + 9 - wave);
      g.bezierCurveTo(-39, h + wave * 2 + 9, -35, 18, 0, 6);
      g.closePath();
      g.fillStyle = "#19eafa";
      g.fill();
      g.stroke();
    }
    g.restore();
  }
  function hero(x, y, face, stride, scale2, immune, f2, time2 = 0, role = f2?.role ?? 0, gear2 = f2?.j?.data.gear ?? [], motion2, spatial2 = false) {
    const id = f2?.move ?? -1, s = f2?.moves[id], frame = f2?.frame ?? 0;
    const t = s ? frame - s.windup - 1 : -1, charge = (f2?.charge ?? 0) / rules.charge;
    const prep = s ? ease(frame / s.windup) : charge, release2 = s ? ease((t + 2) / (s.active + 1)) : 0;
    const end = s ? ease((t - s.active + 1) / s.recovery) : 0;
    const heavy = id === 4 /* Heavy */ || id === 3 /* Slam */ || id === 12 /* Dive */;
    const rise2 = id === 2 /* Lift */ || id === 7 /* Rise */, spell = role === 1;
    const repeat = s && s.hits > 1 ? sin2(PI2 * 2 * release2 * s.hits) : 0;
    const strike = (1 - end) * ease((t + 2) / 4), wind = prep * (1 - ease((t + 2) / 4));
    const cast = spell && (id === 4 /* Heavy */ || id === 7 /* Rise */ || id === 14 /* Storm */ || id === 6 /* Swallow */);
    const bash = role === 2 && (id === 0 /* Cut */ || id === 6 /* Swallow */ || id === 15 /* Counter */ || id === 14 /* Storm */);
    const slash2 = id === 0 /* Cut */ || id === 1 /* Spin */ || id === 10 /* Sky */ || id === 11 /* Sky2 */;
    const orbit = id === 14 /* Storm */ || id === 9 /* Finish */;
    const surge = id === 6 /* Swallow */ && !spell || id === 13 /* Dash */ || id === 15 /* Counter */ ? strike : 0;
    const clock = motion2?.clock ?? time2, phase = motion2?.phase ?? stride, run = motion2?.weight ?? (stride ? 1 : 0);
    const dash = motion2?.roll ?? 0, air = motion2?.lift ?? 0, flow = motion2?.flow ?? 0;
    const hurt = (f2?.hurt ?? 0) / rules.stun;
    const breath = sin2(clock * 0.057 + role), walk = cos2(phase) * run;
    const side = spatial2 ? 0 : motion2 ? motion2.turn : face * 0.47;
    const d = spatial2 ? 1 : clamp(side * 2.35, -1, 1);
    const bank = spatial2 ? motion2?.leanSide ?? 0 : motion2?.bank ?? 0;
    const sweep2 = id === 1 /* Spin */ || id === 11 /* Sky2 */ ? -1 : 1;
    const twist = walk * 0.24 + sweep2 * (wind * 0.57 - strike * (role === 0 && slash2 ? 0.85 : 0.42)) + 0.12 * repeat + 0.25 * bank;
    const arcLift = motion2?.arc ?? 0;
    const lean = 0.04 - 0.18 * arcLift + run * 0.26 + dash * 0.61 + (cast ? -0.23 : heavy ? 0.48 : spell ? 0.11 : 0.26) * strike - 0.24 * wind - 0.48 * hurt + 0.32 * surge;
    const brace = f2?.parry ? sin2(PI2 * f2.parry / 15) : 0;
    const hips = 64 - 7 * brace - 9 * (motion2?.landing ?? 0) - 3 * run - 2.6 * run * cos2(phase * 2) - dash * 17 - (bash ? 13 : cast ? -2 : heavy ? 11 : 5) * strike - (rise2 ? 13 : 4) * wind - 6 * hurt - 3 * Math.abs(bank);
    const armor = gear2[3]?.base ?? -1, head = gear2[2]?.base ?? -1;
    const quality = (i, fallback) => gear2[i] ? colors[gear2[i].quality] : fallback;
    const garment = ["#206880", "#db2546", "#533780"][armor] ?? ["#0075cc", "#8230ce", "#bf2932"][role];
    const steel = ["#ffdfa6", "#f56631", "#6863a0"][armor] ?? ["#6ac2ea", "#cd98ff", "#f19722"][role];
    const trim2 = quality(3, "#ffbd42"), off = gear2[1]?.base ?? (role === 2 ? 1 : -1);
    const weapon = gear2[0]?.base ?? role;
    const jewel = ["#34ffe8", "#c871ff", "#ffad29"][gear2[5]?.base ?? 1];
    const ring2 = ["#ffdc40", "#51fff2", "#ff284b"][gear2[4]?.base ?? 0];
    const skin = ["#ea986b", "#ffb68b", "#b86940"][role];
    const hair = ["#24162c", "#fff1da", "#412235"][role];
    const res = scale2 > 1.6 ? 4 : 2;
    start(res, ["#100d20", "#44253b", steel, garment, trim2, skin, hair, "#fff7de", "#54faff", quality(0, "#9beaff"), quality(1, "#ffae40"), quality(2, steel), jewel, ring2, "#af5434", "#30304e"]);
    g.save();
    g.translate(x, y);
    g.scale(scale2, scale2);
    const root2 = joint(base, 0, 0, 0, spatial2 ? 0 : 0.105);
    const pivot = joint(root2, spatial2 ? walk * 2.6 : 0, hips, 0, 0, side + 0.115 * walk, spatial2 ? -0.04 * walk : 0);
    const torso = joint(pivot, 0, breath * 1.25, 0, lean + brace * 0.21, twist - 0.34 * brace, -0.055 * walk + d * (0.075 * wind - 0.09 * strike) - 0.12 * bank);
    const skull = joint(torso, 0, 53, 0, -lean * 0.68 + 0.038 * sin2(clock * 0.054), -twist * 0.68 + 0.18 * run * d + 0.34 * bank, 0.032 * breath);
    mantle(torso[9] + torso[3] * 36, -torso[10] - torso[4] * 36, d, clock, flow, garment, trim2, role);
    if (immune || charge) glow(0, -65, 89, charge ? "#ffac3360" : "#3eeeff58");
    for (const sign of [-1, 1]) {
      const cycle = phase + (sign === 1 ? 0 : PI2);
      const lift = Math.max(0, -sin2(cycle));
      const lateral = spatial2 ? run * cos2(cycle) * 21 * (motion2?.sideStep ?? 0) : 0;
      const forward = sign * (11 + strike * 13 + dash * 17) * (1 - run) + 26 * run * cos2(cycle) * (spatial2 ? motion2?.forwardStep ?? 1 : 1) + air * sign * 12;
      const down = hips - 6 - lift * run * 22 - air * (sign === 1 ? 21 + arcLift * 6 : 10 - arcLift * 6) - dash * (sign === 1 ? 2 : 12);
      const len = clamp(Math.hypot(forward, down, lateral), 8, 61.96);
      const upper = -Math.atan2(forward, down) - Math.acos(clamp((len * len + 124) / (64 * len), -1, 1));
      const flex = Math.acos(clamp((len * len - 1924) / 1920, -1, 1));
      const hip = joint(pivot, sign * 7, 0, 0, upper, 0, Math.atan2(lateral, down) + sign * (0.077 + 0.105 * strike + 0.1 * dash));
      const shin = joint(hip, 0, -32, 0, flex);
      const foot = joint(shin, 0, -30, 0, -upper - flex + lift * run * 0.65 + air * 0.27);
      part("thigh", hip);
      part("shin", shin);
      part("boot", foot);
    }
    part("body" + role, torso);
    if (armor >= 0) part("shell" + armor, torso);
    if (gear2[5]) part("pendant" + gear2[5].base, torso);
    part("head" + role, skull);
    if (head < 1) part("hair" + role, skull);
    if (head >= 0) part("hood" + head, skull);
    const aim = spatial2 ? 0 : f2 ? Math.atan2(sin2(f2.angle) * 0.72, Math.abs(cos2(f2.angle))) : 0;
    for (const sign of [-1, 1]) {
      const main = sign === 1, block = main ? 0 : f2?.guard ? 1 : bash ? strike : 0;
      const follow = main ? strike : 0;
      const lift = main ? wind * (heavy ? 1.94 : spell ? 1.55 : 1.2) : 0;
      const raise = cast ? 2.45 : spell ? 1.69 : bash ? 0.52 : rise2 ? 2.28 : heavy ? 1.03 : 1.39;
      const swing = -0.14 + sign * walk * 0.83 - lift - follow * (raise - aim * 0.54) + (!main ? (spell ? -1.3 : 0.51) * strike - wind * 0.52 : 0);
      const pitch = mix(swing - 1.48 * brace + 0.07 * breath + dash * (main ? 0.84 : -0.51) + hurt * 0.77 + repeat * 0.17, -1.18, block);
      const elbow = main ? -0.95 + 0.76 * follow - 0.26 * wind - 0.22 * run : -0.43 - 0.63 * run - 0.07 * block;
      const roll = -sign * 0.48 * brace + sign * (0.24 + 0.15 * run + 0.19 * wind + strike * (cast ? 0.64 : 0.1) + 0.08 * breath + air * (0.36 - 0.2 * arcLift)) + (main ? 0 : 0.36 * air) + block * 0.38;
      const upper = joint(torso, sign * [15, 13, 18][role], 32, 0, pitch, 0, roll);
      const lower = joint(upper, 0, -21, 0, elbow);
      const hand = joint(lower, 0, -20, 0);
      part("arm", upper);
      part("pad" + (armor < 0 ? role : armor), upper);
      part("cuff", lower);
      part("fist", hand);
      if (main) {
        const rest = weapon === 1 ? 0.34 : weapon === 2 ? 0.64 : 0.94;
        const arc = cast ? -1.45 + 0.28 * repeat : spell ? -0.82 + 0.93 * release2 : rise2 ? 1.35 - release2 * 2.47 : heavy ? -1.76 + release2 * 3.09 : slash2 ? sweep2 * (-1.03 + 1.67 * release2) : bash ? -0.63 : -1.06 + release2 * 1.98;
        const angle = mix(rest, 1.17 + aim * 0.72 + arc, prep * (1 - end)) + 0.13 * walk + dash * 0.88 + 0.04 * breath;
        const grip = spatial2 ? joint(base, hand[9], hand[10], hand[11], -0.64 * brace + (weapon === 1 ? 0.38 : 1.04) - wind * 0.94 + strike * (0.7 + arc * 0.28), 0.15 + twist, -0.36 + brace * 1.47 + strike * (release2 - 0.5) * 2.65) : joint(base, hand[9], hand[10], hand[11], 0.09, twist * 0.71 + 0.15, -angle * d + 0.22 * repeat + (orbit && !role ? release2 * PI2 * 4 : 0));
        part(["blade", "staff", "maul"][weapon], grip);
        if (gear2[4]) {
          part("ring", hand);
          glow(hand[9], -hand[10], 21, ring2 + "b0");
        }
        if (weapon === 1) glow(grip[9] + grip[3] * 64, -grip[10] - grip[4] * 64, 26, jewel + "bf");
      } else if (off >= 0) {
        part("guard" + off, joint(base, hand[9] - 3 + block * 27 * d, hand[10] + (off === 2 ? 0 : 9) - 15 * block, hand[11] + 12 + 34 * block, 0, mix(-0.4, -0.35 * d, block), off === 2 ? 1.16 : 0.18));
      }
    }
    finish();
    if (f2?.plate || f2?.guard) ellipse(0, -65, 49, 65, "#ffce56", 3);
    g.restore();
  }

  // src/render/actors.ts
  function avatar(s, p2, f2, pose, yaw, x, y, z, t) {
    const c2 = cos(yaw), d = sin(yaw);
    const point = (r, h, u) => [x + u * c2 - r * d, y + u * d + r * c2, z + h];
    const cloth = [1150406, 8797105, 11086903][f2.role];
    const support = f2.atlas.terraces.support(x, y, z);
    s.ring(x, y, support + 2, 30, 30, 1579047, 0, TAU, 1);
    s.ring(x, y, support + 2.5, 31, 1.6, p2.immune ? 16777215 : 6999261);
    g.save();
    g.beginPath();
    g.rect(0, 0, 0, 0);
    g.clip();
    let palette = [];
    capture((name, m, swatches2) => {
      if (!palette.length) palette = swatches2.map(rgb);
      const [v, faces] = mesh[name], ps = [];
      for (let i = 0; i < v.length; i += 3) {
        const u = v[i], h = v[i + 1], w = v[i + 2];
        ps.push(point(m[9] + u * m[0] + h * m[3] + w * m[6], m[10] + u * m[1] + h * m[4] + w * m[7], m[11] + u * m[2] + h * m[5] + w * m[8]));
      }
      for (let i = 0; i < faces.length; i += 4) {
        const mat = faces[i + 3];
        s.tri(ps[faces[i]], ps[faces[i + 2]], ps[faces[i + 1]], f2.hurt > 6 ? 16768465 : palette[mat], mat === 8 || mat === 9 || mat === 12 ? 5 : 0);
      }
      if (name === "body" + f2.role) {
        const h = m[10] + 35 * m[4] + 2, u = m[11] + 35 * m[5] - 10;
        const cape = (a, b) => point(a * (13 + b * 6) + sin(t * 0.09 - b * 3) * b * 5, h - b * (56 - 12 * pose.flow) - a * a * b * 6, u - b * (19 + 34 * pose.flow) - b * sin(5 * b + t * 0.13) * 4 - 3 * (1 - a * a));
        for (let j = 0; j < 6; j++) for (let i = -4; i < 4; i++) {
          const l = i / 4, r = (i + 1) / 4, a = j / 6, b = (j + 1) / 6;
          s.quad(cape(l, a), cape(r, a), cape(r, b), cape(l, b), j === 4 || i === -4 || i === 3 ? gold : palette[3] || cloth, 0.69 + 0.21 * cos(i * 1.7));
        }
        if (!f2.role) for (let i = 0; i < 9; i++) {
          const ribbon = (j, k2) => point(-8 - j * 2 + sin(t * 0.12 - j * 0.77) * j, h + 4 - j * 2 + 4 * sin(t * 0.15 - j * 0.84) + k2, u - j * 7);
          s.quad(ribbon(i, 0), ribbon(i, 6), ribbon(i + 1, 6), ribbon(i + 1, 0), 5042175, 1);
        }
      }
    }, () => hero(0, 0, 1, 0, 1, p2.immune, f2, t, f2.role, f2.j?.data.gear, pose, true));
    g.restore();
  }
  function creature(s, e, p2, t) {
    const boss = e.type === 2, id = e.chapter * 4 + e.form, x = e.x, y = e.y;
    const scale2 = (boss ? 1.73 : e.type ? 1.12 : 0.96) * (e.hp ? 1 : e.fall / 36);
    const a = e.wind || e.swipe || e.reel ? e.angle : Math.atan2(p2.y - y, p2.x - x), c2 = cos(a), d = sin(a);
    const beat = sin(t * 0.18 + e.form * 2.3), raise = e.wind ? 1 - e.wind / e.action.wind : 0, hit = e.swipe ? sin(PI * e.swipe / 10) : 0;
    const z = e.z + (e.broken ? -18 : 0) + sin(t * 0.075 + y) * 2;
    const pt = (r, h, u = 0) => {
      const v = (u + hit * 24 - raise * 9 - e.reel * 0.019 * h) * scale2;
      return [x + v * c2 - r * d * scale2, y + v * d + r * c2 * scale2, z + h * scale2];
    };
    const light = e.flash ? 16777215 : rgb(foes[e.chapter].color), bone2 = 16109979;
    const body = e.flash ? 16772832 : e.ice ? 8118015 : [11746342, 5414590, 10965547, 8949880, 11809317, 6764175, 3439291, 9589401, 11021392, 12813620][e.chapter];
    const limb = (a2, b, w, col, lit = 0) => s.limb(a2, b, w * scale2, e.flash ? 16775648 : col, lit);
    const shell = (u, h, v, w, r, depth, col) => {
      const at = (i, j) => pt(u + w * cos(i) * cos(j), h + r * sin(j), v + depth * sin(i) * cos(j));
      for (let n = 0; n < 8; n++) for (let m = -2; m < 2; m++) {
        const a2 = n * PI / 4, b = (n + 1) * PI / 4, l = m * PI / 4, k2 = (m + 1) * PI / 4;
        s.quad(at(a2, l), at(a2, k2), at(b, k2), at(b, l), e.flash ? 16777215 : col);
      }
    };
    const eyes = (h, v) => {
      for (const side of [-1, 1]) limb(pt(side * 3, h, v), pt(side * 12, h + 4, v - 2), 3, light, 5);
    };
    const shadow = boss ? 68 : 39;
    s.ring(x, y, e.level + 1.6, shadow, shadow, 1643808, 0, TAU, 1);
    if (e.elite) s.ring(x, y, e.level + 3, shadow + 8, 4, rgb(aura[e.elite]));
    if ([0, 4, 6, 8, 12, 28, 29, 36, 37].includes(id)) {
      const crab = id === 0 || id === 36;
      for (const i of [-1, 1]) {
        for (let j = -1; j <= 1; j++) {
          const knee = pt(i * (33 + 5 * j), 28 + beat * 4 * j, 18 * j);
          limb(pt(i * 14, 22, j * 9), knee, 6, body);
          limb(knee, pt(i * (45 + j * 5), 3, j * 24 + 5 * beat), 4, black);
        }
        if (crab) {
          const h = 39 + raise * 32 + beat * 3 - hit * 22;
          limb(pt(i * 18, 26, 5), pt(i * 44, h, 22), 9, black);
          shell(i * 44, h, 22, 16, 14, 14, body);
          for (const side of [-1, 1]) limb(pt(i * 44 + side * 10, h + 5, 22), pt(i * 45 + side * 6, h + 27, 36), 7, body);
        }
      }
      shell(0, 30, 0, 33, 22, 30, body);
      if (crab) for (const i of [-1, 1]) {
        for (let j = 0; j < 4; j++) limb(pt(i * (9 + j * 5), 31 - j * 2, 26 - j * 2), pt(i * (15 + j * 4), 42 - j * 2, 11 - j * 3), 2.3, black);
        limb(pt(i * 7, 22, 28), pt(i * 5, 15, 36), 3, bone2);
        limb(pt(i * 43, 39 + raise * 32, 22), pt(i * 38, 68 + raise * 33, 29), 3, gold);
      }
      for (let j = -2; j <= 2; j++) limb(pt(j * 10, 42), pt(j * 14, 62 - (crab ? 8 : 0), -10), 6, id === 4 ? light : gold);
      if (!crab) shell(0, 48, -7, 26, id === 4 ? 37 : 22, 22, id === 12 ? bone2 : black);
      eyes(34, 29);
    } else if ([1, 5, 9, 13, 16, 20, 21, 24, 25, 30, 32, 33].includes(id)) {
      const h = 74 + beat * 7;
      shell(0, h, 0, 27, 24, 36, id === 1 ? 1341067 : body);
      for (const i of [-1, 1]) {
        const wing = pt(i * 68, h + beat * 26 + raise * 27, -16);
        s.tri(pt(i * 15, h, 22), wing, pt(i * 24, h - 11, -41), id === 20 ? bone2 : body, 1);
        limb(pt(i * 15, h, 22), wing, 3, gold);
        if (id === 1) for (let n = 0; n < 4; n++) limb(pt(i * (4 + n * 5), h - 4, 36 - n * 3), pt(i * (3 + n * 5), h - 14, 38 - n * 3), 2, bone2);
      }
      if (id === 1) {
        limb(pt(0, h + 19), pt(0, h + 48, 20), 2, black);
        limb(pt(0, h + 48, 20), pt(0, h + 37, 44), 2, black);
        shell(0, h + 35, 44, 7, 7, 7, gold);
      }
      if (id === 32 || id === 33) s.cone(x, y, z + (h + 10) * scale2, 55 * scale2, 4, 35 * scale2, body);
      if (id === 21 || id === 30) shell(0, h, 33, 12, 13, 8, light);
      eyes(h + 7, 35);
    } else if (id === 10) {
      s.box(x, y, z + 20, 72, 85, 48, body);
      for (const i of [-1, 1]) for (const j of [-1, 1]) shell(37 * i, 18, 29 * j, 9, 16, 16, black);
      eyes(49, 44);
    } else {
      for (const i of [-1, 1]) {
        const step2 = e.wind || e.reel || e.swipe ? 0 : beat * i;
        const knee = pt(i * 11, 29, step2 * 10 + 8), foot = pt(i * 13, 6 + Math.max(0, step2) * 9, step2 * 18);
        limb(pt(i * 11, 55), knee, 11, black);
        limb(knee, foot, 8, body);
        limb(foot, pt(i * 13, 7 + Math.max(0, step2) * 9, step2 * 18 + 13), 8, black);
        const arm = pt(i * 32, 70 + raise * 36 - hit * 20, 24 + hit * 21);
        limb(pt(i * 22, 86), arm, 11, body);
        shell(i * 24, 87, 0, 14, 13, 15, boss ? gold : body);
        if (i === 1) {
          limb(pt(31, 24, 14), pt(34, 129 + raise * 26 - hit * 66, 43 + hit * 43), 4, wood2);
          limb(pt(34, 115 + raise * 26 - hit * 66, 39 + hit * 43), pt(35, 144 + raise * 26 - hit * 66, 52 + hit * 43), 9, light);
        }
      }
      shell(0, 68, 0, 26, 37, 17, body);
      shell(0, 107, 0, 17, 19, 16, id === 2 ? bone2 : black);
      if (id === 2 || id === 34) {
        limb(pt(-20, 117), pt(20, 117), 9, 12526656);
        s.cone(x, y, z + 119 * scale2, 21 * scale2, 10 * scale2, 14 * scale2, black, 8);
        limb(pt(-15, 83, 10), pt(12, 54, 17), 5, black);
        for (let j = 0; j < 4; j++) limb(pt(-6 + j * 4, 93, 14), pt(-5 + j * 4, 99, 15), 1.3, black);
        for (const side of [-1, 1]) limb(pt(side * 5, 113, 17), pt(side * 13, 117, 12), 4, black);
      }
      if (boss) {
        for (let i = -2; i <= 2; i++) limb(pt(i * 8, 116), pt(i * 14, 141 + 8 * cos(i * 3) + e.chapter * 2, 0), 6, gold);
        for (const j of [-1, 1]) limb(pt(23 * j, 90), pt(52 * j, 130, -12), 11, light);
        if (e.chapter % 2) for (let i = 0; i < 10; i++) limb(pt(42 * cos(i * 0.63), 106 + 42 * sin(i * 0.63), -28), pt(42 * cos(i * 0.63 + 0.64), 106 + 42 * sin(i * 0.63 + 0.64), -28), 4, light);
      }
      eyes(106, 16);
    }
  }
  var wood2 = 9588784;

  // src/render/chase.ts
  var turn = (a, b, k2) => a + Math.atan2(sin(b - a), cos(b - a)) * k2;
  var live = (u) => u[2] > 20 && u[0] > 0 && u[0] < 1280 && u[1] > 0 && u[1] < 720;
  var Chase = class {
    constructor() {
      this.s = new Space();
      this.yaw = -0.19;
      this.pitch = 0.36;
      this.facing = 0;
      this.lock = false;
      this.bank = 0;
      this.runPull = 0;
      this.lift = 0;
      this.pull = 0;
      this.stride = 0;
      this.forward = 1;
      this.lateral = 0;
      this.keys = /* @__PURE__ */ new Set();
    }
    cycle(p2, f2) {
      const choices = f2.ghosts.filter((e) => e.hp && Math.abs(e.level - p2.floor) < 45).sort((a, b) => Math.atan2(a.y - p2.y, a.x - p2.x) - Math.atan2(b.y - p2.y, b.x - p2.x));
      if (!choices.length) return;
      this.target = choices[(choices.indexOf(this.target) + 1) % choices.length];
      this.lock = true;
    }
    reset() {
      this.bank = this.runPull = this.lift = this.pull = this.stride = this.lateral = 0;
      this.forward = 1;
      this.keys.clear();
      this.target = void 0;
      this.yaw = -0.19;
      this.pitch = 0.36;
      this.facing = 0;
      this.lock = false;
    }
    orbit(dx, dy) {
      this.yaw += dx;
      this.pitch = clamp(this.pitch + dy, 0.07, 0.92);
      this.lock = false;
    }
    step(p2, f2, k2, mx, my) {
      const axis = (a, b) => Number(this.keys.has(a)) - Number(this.keys.has(b));
      if (this.keys.size) this.orbit(axis("ArrowRight", "ArrowLeft") * 0.049, axis("ArrowDown", "ArrowUp") * 0.022);
      if (!this.target?.hp) this.target = f2.ghosts.filter((e) => e.hp).sort((a, b) => Math.hypot(a.x - p2.x, a.y - p2.y) - Math.hypot(b.x - p2.x, b.y - p2.y))[0];
      if (this.lock && this.target && Math.hypot(this.target.x - p2.x, this.target.y - p2.y) > 24) this.yaw = turn(this.yaw, Math.atan2(this.target.y - p2.y, this.target.x - p2.x), 0.12);
      else if (f2.atlas?.auto && p2.moving) this.yaw = turn(this.yaw, Math.atan2(p2.dy, p2.dx), 0.09);
      k2.rotation = this.yaw + PI / 2;
      if (k2.mouse || k2.frame < k2.aimUntil) {
        let target = this.lock ? this.target : void 0;
        if (!target) {
          let best = 119;
          for (const e of f2.ghosts) if (e.hp) {
            const [u, v, z] = this.s.project(e.x, e.y, e.z + (e.type === 2 ? 119 : 52));
            const d = Math.hypot(u - mx - 640, v - my - 360);
            if (z > 0 && d < best) {
              target = e;
              best = d;
            }
          }
        }
        if (target) {
          k2.mx = target.x;
          k2.my = target.y;
        } else {
          const s = this.s, ray = (i) => s.front[i] + s.right[i] * mx / 660 - s.up[i] * my / 660;
          const d = (s.eye[2] - p2.floor) / Math.max(0.055, -ray(2));
          k2.mx = s.eye[0] + ray(0) * d;
          k2.my = s.eye[1] + ray(1) * d;
        }
      }
      k2.locked = this.lock ? this.target : void 0;
      if (!p2.moving && f2.move < 0 && !p2.dash && k2.until[4] > k2.frame) {
        p2.dx = cos(this.yaw);
        p2.dy = sin(this.yaw);
      }
      const movement = Math.atan2(p2.dy, p2.dx);
      const guard = f2.parry && f2.ghosts.find((e) => e.hp && e.wind);
      const angle = guard ? Math.atan2(guard.y - p2.y, guard.x - p2.x) : f2.move >= 0 || f2.charge ? f2.angle : this.lock && this.target && !p2.dash ? this.yaw : p2.moving ? movement : this.facing;
      if (f2.freeze) return;
      const before = this.facing;
      this.facing = turn(this.facing, angle, f2.move >= 0 || guard ? 0.53 : 0.28);
      this.bank += (clamp((this.facing - before) * 3, -1.15, 1.15) - this.bank) * 0.28;
      this.lateral += (sin(movement - this.facing) - this.lateral) * 0.32;
      this.forward += (cos(movement - this.facing) - this.forward) * 0.32;
      this.runPull += ((p2.dash ? 54 : p2.moving ? 18 + p2.sprint * 41 : 0) - this.runPull) * 0.15;
      this.pull += ((f2.clash ? 61 : this.lock && this.target ? 24 : 0) - this.pull) * 0.21;
      this.lift += (p2.floor + p2.height * 0.43 - this.lift) * 0.22;
      this.stride += Math.hypot(p2.x - p2.px, p2.y - p2.py) * 0.049;
    }
    draw(p2, f2, m, x, y, z, t, view2, shake2) {
      const s = this.s, a = f2.atlas, c2 = cos(this.yaw), d = sin(this.yaw);
      m.leanSide = this.bank;
      m.sideStep = this.lateral;
      m.forwardStep = this.forward;
      const distance = 375 / view2 + this.runPull - this.pull, up = sin(this.pitch), forward = cos(this.pitch);
      const arm = forward * distance - 74 * up;
      s.camera([x - c2 * arm - 76 * d, y - d * arm + 76 * c2, 55 + this.lift + distance * up + 74 * forward + shake2 + sin(this.stride * 2) * 1.75 * m.weight], this.yaw, this.pitch, t, fog[f2.chapter], f2.chapter);
      coast(s, a, p2, t);
      const scenery2 = s.n;
      const hazard = 16734520;
      for (const u of f2.traps) if (u.life) {
        s.ring(u.x, u.y, u.z + 4, u.radius, 5, hazard);
        s.ring(u.x, u.y, u.z + 4, u.radius * (1 - u.life / u.total), 4, gold);
      }
      for (const e of f2.ghosts) if (e.hp || e.fall) {
        if (e.wind || e.swipe) {
          const { shape, angle, range, wind } = e.action, h = e.level + 4, col = e.swipe ? 16777215 : e.wind <= 12 ? 16767831 : hazard;
          const q = (u, v) => [e.x + u * cos(e.angle) - v * sin(e.angle), e.y + u * sin(e.angle) + v * cos(e.angle), h];
          const amount = 1 - e.wind / wind;
          if (shape === "rect") {
            for (const i of [-1, 1]) s.limb(q(-20, i * angle / 2), q(range, i * angle / 2), 3, col, 5);
            for (const r of [range, range * amount]) s.limb(q(r, -angle / 2), q(r, angle / 2), 3, col, 5);
          } else {
            const w = shape === "arc" ? angle * PI / 360 : PI, r = shape === "ring" ? angle : 0;
            for (const u of [range, r + (range - r) * amount]) s.ring(e.x, e.y, h, u, 4, col, e.angle - w, e.angle + w);
            if (r) s.ring(e.x, e.y, h, r, 3, col);
            if (w < PI) for (const i of [-1, 1]) s.limb(q(0, 0), q(range * cos(w), i * range * sin(w)), 2, col, 5);
          }
        }
        creature(s, e, p2, t);
      }
      avatar(s, p2, f2, m, this.facing, x, y, z, t);
      if (f2.move >= 0) {
        const b = f2.moves[f2.move], progress = (f2.frame - b.windup + 3) / (b.active + 9);
        if (progress >= 0 && progress < 1) {
          const hue = rgb(b.color), q = f2.angle + progress * 3.6 - 1.8, r = Math.min(184, b.range) * (0.74 + 0.26 * sin(progress * PI));
          if (b.shape === "circle") s.ring(x, y, p2.floor + 9, b.range * progress, 9, hue);
          if (f2.role === 1 && f2.move < 4) {
            const dist = f2.target ? Math.min(b.range, Math.hypot(f2.target.x - x, f2.target.y - y)) : b.range;
            const bolt3 = (j) => {
              const r2 = dist * j / 10, w = j % 10 ? sin(j * 96 + t * 0.83) * 11 : 0;
              return [x + r2 * cos(f2.angle) - w * sin(f2.angle), y + r2 * sin(f2.angle) + w * cos(f2.angle), z + 94 - j * 3.5 + w];
            };
            for (let i = 0; i < 10; i++) {
              s.limb(bolt3(i), bolt3(i + 1), 5, 9983487, 5);
              s.limb(bolt3(i), bolt3(i + 1), 2, 15005951, 5);
            }
          } else if (b.shape === "rect" && b.range > 240) {
            const ray = (r2) => [x + cos(f2.angle) * r2, y + sin(f2.angle) * r2, z + 77];
            s.limb(ray(38), ray(b.range), 9, hue, 5);
            s.limb(ray(42), ray(b.range), 4, 16777215, 5);
          }
          if (f2.role === 2 && (b.shape === "circle" || f2.move === 3 || f2.move === 4)) {
            for (let j = 0; j < 14; j++) {
              const a2 = f2.angle + j * 0.449, r2 = Math.min(244, b.range) * progress;
              s.cone(x + cos(a2) * r2, y + sin(a2) * r2, p2.floor + 3, 15, 3, (25 + 29 * sin(j * 67) ** 2) * sin(progress * PI), j % 2 ? 13273159 : 7493712, 5);
            }
          }
          if (f2.role === 1 && f2.move === 6) {
            for (let i = 0; i < 18; i++) {
              const angle = i * PI / 9 + t * 0.023, rad = progress * b.range;
              s.cone(x + cos(angle) * rad, y + sin(angle) * rad, p2.floor + 4, 13, 0, 78 * sin(progress * PI), i % 2 ? 7982847 : 12121599, 5);
            }
          }
          if (f2.role === 0 || f2.move >= 10 || f2.role === 2 && f2.move < 3) for (let j = 0; j < 14; j++) {
            const pt = (i, radius) => [x + radius * cos(q - i * 0.105), y + radius * sin(q - i * 0.105), z + 75 + 38 * sin(4 * progress - i * 0.16)];
            const w = 24 - j * 1.6;
            s.quad(pt(j, r), pt(j + 1, r), pt(j + 1, r - w), pt(j, r - w), hue, 5);
            s.quad(pt(j, r + 1), pt(j + 1, r + 1), pt(j + 1, r + 4), pt(j, r + 4), 16774365, 5);
          }
        }
      }
      for (const u of f2.beams) if (u.life) s.cone(u.x, u.depth, u.height, 5, 1, 123, rgb(colors[u.q]), 6, 5);
      for (const r of f2.arcs) s.limb([r.x, (r.y + p2.floor + 46) / 0.7, p2.floor + 50], [r.u, (r.v + p2.floor + 40) / 0.7, p2.floor + 50], 4, rgb(r.color), 5);
      if (f2.parry || f2.clash) {
        const radius = f2.parry ? 57 : 60 + 5 * (33 - f2.clash);
        for (let j = 0; j < 31; j++) {
          const a2 = j * PI * 2 / 31;
          const pos = (r, h2) => [x + cos(a2) * r, y + sin(a2) * r, z + h2];
          const h = 40 + 31 * sin(j * 23.8 + t * 0.14);
          if (f2.parry) s.limb(pos(radius, h), pos(radius + 3, h + 14), 2, gold, 5);
          else s.limb(pos(radius * 0.75, h), pos(radius, h + 19), 2, j % 2 ? gold : 16774613, 5);
        }
      }
      if (f2.charge || f2.shield || f2.guard) {
        const hue = f2.charge ? gold : 6481663;
        for (let j = 0; j < 6; j++) s.ring(x, y, z + 16 + 15 * j, 41 + sin(t * 0.12 + j) * 4, 3, hue, t * 0.05 + j, t * 0.05 + j + 1.2);
      }
      if (f2.move === 14 || f2.move === 9) {
        for (let j = 0; j < 12; j++) {
          const a2 = t * 0.13 + j * PI / 6, r = 120 + sin(t * 0.08 + j) * 88;
          const u = x + r * cos(a2), v = y + r * sin(a2), h = 100 + 64 * sin(a2 * 3);
          const col = [7006975, 11375871, 16759879][f2.role];
          s.limb([u, v, z + h], [x + cos(a2 - 0.53) * r, y + sin(a2 - 0.53) * r, z + h + 62], 6, col, 5);
          if (f2.role === 1 && j % 3 === 0) s.limb([u, v, z + h], [u + 30, v - 56, z + 515], 4, 16777215, 5);
        }
      }
      for (const r of p2.trail) if (r.age) {
        const color = [6549503, 15047679, 16761184][f2.role];
        for (const side of [-1, 1]) s.limb([r.x + side * p2.dy * 17, r.y - side * p2.dx * 17, r.z + 26], [r.x + side * p2.dy * 17 + p2.dx * 21, r.y - side * p2.dx * 17 + p2.dy * 21, r.z + 30], r.age * 0.22, color, 5);
      }
      s.draw(scenery2, distance - 8, p2.floor);
      g.drawImage(s.canvas, 0, 0);
      if ([0, 1, 2, 4, 6, 8].includes(f2.chapter)) {
        const rain = f2.chapter === 0 || f2.chapter === 6, snow = f2.chapter === 1;
        for (let i = 0; i < (rain ? 152 : 67); i++) {
          const n = i * 39.58, h = i % 4 + 1;
          const v = ((i * 191 + t * (rain ? 9 + h * 2 : snow ? h * 0.43 : -h * 0.43) + this.pitch * 600) % 800 + 800) % 800 - 40;
          const u = ((n * 81 - this.yaw * 720 + v * (rain ? -0.21 : 0.06) + sin(i + t * 0.023) * 12) % 1370 + 1370) % 1370 - 45;
          if (rain) line(u, v, u - h * 0.63, v + h * 3, "#bce3ff30", 1);
          else diamond(u, v, h * 0.48, h * 0.81, snow ? "#f4faffb0" : f2.chapter === 8 ? "#f78d9baf" : "#ffb650bc");
        }
      }
      for (const e of f2.ghosts) if (e.hp) {
        const boss = e.type === 2, u = s.project(e.x, e.y, e.z + (boss ? 297 : e.form === 2 ? 161 : 123));
        if (!live(u)) {
          const angle = Math.atan2(e.y - y, e.x - x) - this.yaw;
          const dx = sin(angle) * 465, dy = -cos(angle) * 213;
          diamond(640 + dx, 345 + dy, 6, 9, e.wind ? "#ff4d36" : "#ffbc70");
          continue;
        }
        const [i, j] = u, w = boss ? 54 : 34;
        line(i - w, j, i + w, j, "#100e18", 9);
        line(i - w, j, i - w + 2 * w * e.hp / e.max, j, "#fd5461", 5);
        if (e.wind && e.wind <= 12) {
          diamond(i, j - 41, 14, 14, "#ffd059");
          label("T", i, j - 41, 14, "#06071b");
        }
        const title2 = e.wind ? e.action.name + " !" : boss ? f2.title : (e.elite ? elites[e.elite] + " · " : "") + foes[f2.chapter].names[e.form];
        label(title2, i, j - 17, 14, e.wind || e.elite ? "#ffcb70" : "#fff1d5");
        if (this.lock && this.target === e) diamond(i, j + 14, 5, 7, "#ffdd83");
      }
      for (const n of f2.numbers) if (n.age) {
        const [u, v, h] = s.project(n.x, n.depth, n.height + (38 - n.age) * 1.8);
        if (h < 40) continue;
        if (n.age > 26) {
          glow(u, v + 55, 55, "#ffc26496");
          for (let i = 0; i < 12; i++) {
            const a2 = i * 2.4, r = (39 - n.age) * (3 + i % 4);
            line(u + r * cos(a2), v + 55 + r * sin(a2), u + r * 1.5 * cos(a2), v + 55 + r * 1.5 * sin(a2), i % 2 ? "#fffad7" : "#ffb646", 2);
          }
        }
        label(String(n.damage), u, v, n.heavy ? 29 : 20, n.crit ? "#ffd151" : "#fff8dd");
      }
      for (const b of f2.beams) if (b.life) {
        const u = s.project(b.x, b.depth, b.height + 127);
        if (live(u)) {
          glow(u[0], u[1], 28, colors[b.q] + "88");
          label(b.name, u[0], u[1] - 12, 15, colors[b.q]);
        }
      }
      if (f2.clash) {
        const grad = g.createRadialGradient(640, 360, 180, 640, 360, 700);
        grad.addColorStop(0, "#ffe09a00");
        grad.addColorStop(1, "#ffbc562f");
        g.fillStyle = grad;
        g.fillRect(0, 0, 1280, 720);
      }
      if (!a.active) {
        const n = a.waypoint(x, y), angle = Math.atan2(Math.floor(n / 92) * 100 + 50 - y, n % 92 * 100 + 50 - x) - this.yaw;
        g.save();
        g.translate(640, 119);
        g.rotate(angle);
        line(-9, 8, 0, -8, "#84ffde", 4);
        line(9, 8, 0, -8, "#84ffde", 4);
        g.restore();
      }
      label("方向键 / 中键拖动 旋转　·　C 鼠标环视　·　Z " + (this.lock ? "解锁" : "锁定") + "　·　G 换目标　·　F2 视角", 640, 598, 14, "#f8dfb4");
    }
  };

  // src/rpg/journey.ts
  var nameOf = (item) => item.quality === 3 ? legends[item.slot][0] : bases[item.slot][item.base];
  var valueText = (name, n) => name + " +" + n + (flats.includes(name) ? "" : "%");
  var random = (count) => Math.floor(Math.random() * count);
  var zero = () => Array(16).fill(0);
  function fresh(role) {
    return {
      role,
      level: 1,
      xp: 0,
      gold: 150,
      dust: 3,
      cleared: 0,
      depth: 0,
      master: -1,
      active: 0,
      profiles: [0, 1].map(() => ({ nodes: [], gems: zero() })),
      bag: [],
      gear: Array(6).fill(null),
      records: {},
      claimed: [],
      pity: 0
    };
  }
  function baseRoll(i) {
    const stat = innate[i.slot * 3 + i.base];
    return { stat, value: Math.ceil(attr[stat] * (1 + i.level * 0.075)) };
  }
  function bonus(m) {
    const stat = affixes[m.id].bonus;
    return { stat, value: stat ? Math.max(1, Math.round(attr[stat] * (6 - m.tier) * 0.115)) : 0 };
  }
  var price = (i) => (i.quality + 1) * i.level * 6;
  var needed = (level) => Math.round(50 * level ** 1.5);
  function drawMod(item, side) {
    const pool = affixes.map((_, id2) => id2).filter((id2) => affixes[id2].side === side && !item.mods.some((m) => affixes[m.id].stat === affixes[id2].stat));
    const id = pool[random(pool.length)], tier = 5 - random(Math.min(5, 1 + Math.floor(item.level / 6) + Number(item.quality === 3)));
    return { id, tier, value: Math.max(1, Math.round(attr[affixes[id].stat] * (side ? 0.82 : 1) * (0.63 + 0.31 * (5 - tier) + Math.random() * 0.34))) };
  }
  function fill(item) {
    const count = [0, 2, 4, 6][item.quality];
    while (item.mods.length < count) item.mods.push(drawMod(item, item.mods.length % 2));
  }
  function itemAt(level, quality, slot = random(6)) {
    const item = { base: random(3), slot, quality, level, mods: [], lock: -1 };
    fill(item);
    return item;
  }
  function adjacent(id) {
    const col = id % 7, links = [];
    if (col > 0) links.push(id - 1);
    if (col < 6) links.push(id + 1);
    if (col === 2 || col === 4) {
      if (id < 35) links.push(id + 7);
      if (id >= 7) links.push(id - 7);
    }
    return links;
  }
  function nodeInfo(id) {
    const row = routes[Math.floor(id / 7)], i = id % 7;
    const stat = row[1 + i % 5], amount = attr[stat] * (i === 5 ? 3 : 1);
    return { stat, amount, name: i >= 5 ? row[i + 1] : stat, desc: i === 6 ? row[8] : valueText(stat, amount) };
  }
  var Journey = class {
    constructor(d) {
      this.stats = {};
      this.tier = 1;
      this.risk = 0;
      this.endless = false;
      this.count = 0;
      this.earned = 0;
      this.loot = [];
      this.sold = 0;
      this.finished = false;
      this.frames = 0;
      this.route = [];
      this.data = d;
      this.tier = Math.min(10, d.cleared + 1);
      this.refresh();
    }
    get spec() {
      return this.data.profiles[this.data.active];
    }
    get limit() {
      return 4 + Math.floor(this.data.level * 0.62) + this.data.claimed.length;
    }
    get free() {
      return this.limit - this.spec.nodes.length;
    }
    get ilvl() {
      return Math.min(30, this.tier * 3);
    }
    hazard(n) {
      return !!(this.risk & 1 << n - 1);
    }
    get reward() {
      return [1, 2, 3, 4].filter((n) => this.hazard(n)).length * 45;
    }
    get role() {
      return this.data.role;
    }
    get path() {
      return this.data.master;
    }
    get hp() {
      return Math.round((110 + this.data.level * 10 + this.stats.生命 + (this.role === 2 ? 45 : 0)) * (this.key(0) ? 0.82 : 1));
    }
    get power() {
      return 11 + this.data.level - 1 + this.stats.攻击 + (this.role === 2 && this.path === 2 ? Math.round(this.stats.护甲 * 0.15) : 0);
    }
    key(row) {
      return this.spec.nodes.includes(row * 7 + 6);
    }
    unique(slot) {
      return this.data.gear[slot]?.quality === 3;
    }
    support(id, gem) {
      const n = group[id] * 2;
      return this.spec.gems[n] === gem || this.spec.gems[n + 1] === gem;
    }
    record(name, n = 1) {
      const d = this.data.records;
      d[name] = (d[name] || 0) + n;
    }
    setBest(name, n) {
      this.data.records[name] = Math.max(this.data.records[name] || 0, n);
    }
    refresh() {
      const a = this.stats;
      for (const key of Object.keys(attr)) a[key] = 0;
      if (this.role === 2) a.护甲 += 65;
      for (const i of this.data.gear) if (i) {
        const b = baseRoll(i);
        a[b.stat] += b.value;
        if (i.slot === 0) a.攻击 += i.level;
        for (const m of i.mods) {
          a[affixes[m.id].stat] += m.value;
          const b2 = bonus(m);
          if (b2.stat) a[b2.stat] += b2.value;
        }
      }
      for (const id of this.spec.nodes) if (id % 7 !== 6) {
        const n = nodeInfo(id);
        a[n.stat] += n.amount;
      }
      if (this.key(0)) a.暴击 += 24;
      if (this.key(2)) {
        a.护甲 *= 2;
        a.移速 -= 12;
      }
      if (this.key(5)) a.寻宝 += 65;
      if (this.role === 0 && this.path === 0) a.暴击 += 15;
    }
    toggle(id) {
      const nodes = this.spec.nodes;
      if (nodes.includes(id)) {
        const next = nodes.filter((n) => n !== id);
        const reachable = new Set(next.filter((n) => n % 7 === 0));
        for (const n of reachable) for (const j of adjacent(n)) if (next.includes(j)) reachable.add(j);
        if (reachable.size < next.length) return "先退还依赖这个节点的外圈天赋";
        this.spec.nodes = next;
      } else {
        if (this.free <= 0) return "天赋点不足，升级或完成委托可获得点数";
        if (id % 7 && !adjacent(id).some((n) => nodes.includes(n))) return "从左侧起点或相邻连线点亮";
        if (id % 7 === 6 && nodes.filter((n) => n % 7 === 6).length >= 2) return "至多同时激活两枚基石";
        nodes.push(id);
      }
      this.refresh();
      return "";
    }
    socket(index, gem) {
      if (index % 2 && this.data.level < 5) return "第二孔需要 5 级";
      if (gem && this.spec.gems.includes(gem)) return "每枚符印仅有一份，先从原孔卸下";
      this.spec.gems[index] = gem;
      return "";
    }
    equip(index) {
      const i = this.data.bag[index];
      if (!i) return;
      const old = this.data.gear[i.slot];
      this.data.gear[i.slot] = i;
      if (old) this.data.bag[index] = old;
      else this.data.bag.splice(index, 1);
      this.record("equip");
      this.refresh();
    }
    recycle(index) {
      const i = this.data.bag.splice(index, 1)[0];
      if (!i) return;
      this.data.gold += price(i);
      this.data.dust += 1 + i.quality;
    }
    craft(item, op, index) {
      const cost = [12, 25, 18][op] * item.level, dust = [1, 3, 1][op];
      if (op === 2 && item.lock === index && index >= 0) {
        item.lock = -1;
        return "已解锁";
      }
      if (op !== 1 && !item.mods[index]) return "请选择要操作的词条";
      if (!op && item.lock === index) return "该词条已锁定";
      if (op === 1 && item.quality >= 2) return "稀有已是打造上限，传奇只能通过战利品获得";
      if (this.data.gold < cost || this.data.dust < dust) return "金币或星砂不足，分解闲置装备可以补充";
      this.data.gold -= cost;
      this.data.dust -= dust;
      if (op === 0) item.mods[index] = drawMod(item, index % 2);
      if (op === 1) {
        item.quality++;
        fill(item);
      }
      if (op === 2) item.lock = index;
      this.record("forge");
      this.refresh();
      return "锻造完成";
    }
    add(item) {
      this.loot.push(item);
      if (item.quality === 3) this.record("legend");
      if (this.data.bag.length >= 60) {
        let low = -1;
        this.data.bag.forEach((i, j) => {
          if (i.lock < 0 && i.quality < 3 && (low === -1 || price(i) < price(this.data.bag[low]))) low = j;
        });
        if (low >= 0 && (item.quality === 3 || price(this.data.bag[low]) < price(item))) this.recycle(low);
        else {
          this.data.gold += price(item);
          this.data.dust += item.quality + 1;
          this.sold++;
          return;
        }
        this.sold++;
      }
      this.data.bag.unshift(item);
    }
    drop(rank, floor2 = 0) {
      const bonus2 = 1 + (this.stats.寻宝 + rules.loot[rank] + this.reward) / 100;
      const roll = Math.random() * (62 + 38 * bonus2);
      const q = Math.max(floor2, this.data.pity >= 3 ? 1 : 0, roll < 2 * bonus2 ? 3 : roll < 12 * bonus2 ? 2 : roll < 38 * bonus2 ? 1 : 0);
      this.data.pity = q ? 0 : this.data.pity + 1;
      const i = itemAt(Math.max(1, Math.min(30, this.ilvl + random(5) - 2)), q);
      this.add(i);
      return i;
    }
    gain(xp) {
      const d = this.data;
      if (d.level === 30) return;
      d.xp += xp;
      while (d.xp >= needed(d.level) && d.level < 30) {
        d.xp -= needed(d.level);
        d.level++;
      }
      if (d.level === 30) d.xp = 0;
    }
    kill(type, rank) {
      this.count++;
      this.record("kills");
      const gold8 = Math.ceil((this.ilvl + 2) * (type + 1) * 3 * (1 + this.stats.金币 / 100));
      this.data.gold += gold8;
      this.earned += gold8;
      this.gain(Math.round((4 + this.tier ** 1.45 * 4) * [1, 2, 9][type] * (1 + this.stats.经验 / 100)));
      if (type === 2) {
        this.record("boss");
        if (this.risk) this.record("risk");
        const first = this.tier > this.data.cleared;
        if (this.endless) {
          this.data.depth = Math.max(this.data.depth, this.tier - 10);
          this.setBest("depth", this.data.depth);
        } else {
          this.data.cleared = Math.max(this.data.cleared, this.tier);
          this.setBest("chapter", this.data.cleared);
        }
        this.drop(rank, 2);
        this.drop(rank, first ? 3 : 2);
        if (this.risk === 15) this.drop(rank, 3);
        this.finished = true;
      }
      return type === 2 || this.count === 1 || this.count % 6 === 0 ? this.drop(rank, type === 2 ? 2 : 0) : null;
    }
    claim(id) {
      const d = this.data, t = tasks[id];
      if (d.claimed.includes(id) || (d.records[t[2]] || 0) < t[3]) return;
      d.claimed.push(id);
      d.gold += t[4];
      d.dust += 4;
      this.gain(t[4]);
      this.refresh();
    }
    moves() {
      return chain.map((base2, i) => {
        const s = { ...base2 };
        if (this.role === 1) {
          if (i < 4) {
            s.shape = "rect";
            s.range = 344;
            s.angle = 96;
            s.step = 0;
            s.color = "#dda5ff";
            s.name = ["电弧", "双雷", "雷涌", "落雷"][i];
          }
          if (i === 5 /* Wave */) {
            s.name = "火矛";
            s.color = "#ff8959";
          }
          if (i === 6 /* Swallow */) {
            s.name = "霜环";
            s.range = 242;
            s.cd = 180;
            s.color = "#85efff";
          }
          if (i === 7 /* Rise */) {
            s.name = "天雷";
            s.range = 270;
            if (this.path === 2) {
              s.hits = 3;
              s.active = 10;
            }
          }
          if (i === 9 /* Finish */) s.name = "符文裂变";
          if (i === 4 /* Heavy */) {
            s.name = "陨火";
            s.range = 300;
            s.shape = "circle";
          }
          if (i === 14 /* Storm */) s.name = "雷暴";
        }
        if (this.role === 2) {
          if (i < 4) {
            s.multiplier *= 1.24;
            s.windup += 3;
            s.name = ["盾击", "横扫", "盾压", "撼地"][i];
          }
          if (i === 4 /* Heavy */) s.name = "盾裂";
          if (i === 5 /* Wave */) s.name = "震波";
          if (i === 6 /* Swallow */) s.name = "盾冲";
          if (i === 7 /* Rise */) s.name = "震地";
          if (i === 9 /* Finish */) s.name = "山崩";
          if (i === 14 /* Storm */) s.name = "铁壁";
          if (i === 15 /* Counter */ && this.path === 0) {
            s.range = 2600;
            s.shape = "circle";
          }
          s.color = "#ffc36e";
        }
        if (i === 7 /* Rise */ && this.role === 0 && this.path === 1) s.cd /= 2;
        if (this.role === 0 && this.path === 3 && i === 5 /* Wave */) {
          s.hits = 3;
          s.cd /= 2;
          s.multiplier *= 0.6;
          s.name = "三重剑雨";
          s.color = "#93f5ff";
        }
        if (this.role === 0 && this.path === 5 && i === 6 /* Swallow */) {
          s.hits = 5;
          s.name = "折光连闪";
        }
        if (this.role === 1 && this.path === 5 && i === 4 /* Heavy */) {
          s.hits = 4;
          s.active = 24;
          s.range = 366;
          s.multiplier = 0.85;
          s.name = "群星坠落";
        }
        if (this.role === 2 && this.path === 4 && i === 7 /* Rise */) {
          s.hits = 4;
          s.active = 26;
          s.multiplier = 0.95;
          s.range = 228;
          s.cd = 300;
          s.name = "四重余震";
        }
        if (this.key(4) && i === 4 /* Heavy */) {
          s.shape = "circle";
          s.angle = 360;
        }
        if (this.unique(0) && i === 3 /* Slam */ || this.key(3) && i === 9 /* Finish */) s.hits += 2;
        if (this.support(i, 1)) {
          s.hits++;
          s.multiplier *= 0.75;
          s.active = Math.max(s.active, s.hits * 2);
        }
        if (this.support(i, 2)) {
          s.angle = Math.min(360, s.angle * 1.4);
          s.range *= 1.4;
          s.multiplier *= 0.9;
        }
        if (this.support(i, 6)) {
          s.windup = Math.ceil(s.windup * 0.7);
          s.recovery = Math.ceil(s.recovery * 0.7);
          s.multiplier *= 0.88;
        }
        s.cd = Math.round(s.cd * (this.key(4) ? 1.25 : 1) * Math.max(0.35, 1 - this.stats.冷却 / 100));
        s.range *= 1 + Math.min(0.6, this.stats.范围 / 100);
        return s;
      });
    }
    damage(id, enemy, broken, ratio, energy) {
      const g2 = group[id], a = this.stats;
      let inc = a.攻势 + a[tags[g2]] + (enemy === 2 ? a.首领 : 0) + (broken ? a.破防增伤 : 0) + (g2 >= 2 ? a.技能 : 0);
      if (this.key(1)) inc += g2 === 0 ? -25 : g2 === 3 || g2 === 4 ? 85 : 0;
      if (!this.role && this.path === 1 && id === 12 /* Dive */) inc += 60;
      if (this.role === 2 && this.path === 1) inc += energy * 0.9;
      return (this.route[0] === 1 ? 1.25 : 1) * (this.route[2] === 1 && broken ? 2 : 1) * (1 + inc / 100) * (this.support(id, 5) && ratio < 0.35 ? 2 : 1);
    }
  };

  // src/ui/field.ts
  var gold3 = "#f9d490";
  var milk = "#f6f2e7";
  var dim = "#93a6bf";
  function panel(x, w) {
    g.fillStyle = "#101624";
    g.fillRect(x, 145, w, 378);
    g.lineWidth = 1;
    g.strokeStyle = "#645943";
    g.strokeRect(x, 145, w, 378);
  }
  function show(item, x, title2) {
    panel(x, 375);
    label(title2, x + 24, 175, 16, dim, "left");
    if (!item) {
      label("空位", x + 24, 240, 24, dim, "left");
      return;
    }
    const b = baseRoll(item);
    label(nameOf(item), x + 24, 218, 24, colors[item.quality], "left");
    label(rarities[item.quality] + "   /   " + slots[item.slot] + "   /   Lv." + item.level, x + 24, 252, 15, gold3, "left");
    line(x + 24, 273, x + 347, 273, "#50473a");
    label(valueText(b.stat, b.value) + (item.slot ? "" : "   攻击 +" + item.level), x + 24, 302, 17, milk, "left");
    item.mods.forEach((m, i) => {
      const a = bonus(m);
      label("T" + m.tier + "   " + valueText(affixes[m.id].stat, m.value) + (a.stat ? "    " + valueText(a.stat, a.value) : ""), x + 24, 341 + i * 25, 15, "#94d6ff", "left");
    });
    if (item.quality === 3) label(legends[item.slot][1], x + 24, 494, 14, gold3, "left");
  }
  function field(f2, index) {
    const j = f2.j, bag = j.data.bag, item = bag[index];
    g.fillStyle = "#030710f2";
    g.fillRect(0, 0, 1280, 720);
    label("战 地 行 囊", 640, 60, 32, gold3);
    label("战斗已暂停    /    背包 " + bag.length + " 件    /    本次出海获得 " + j.loot.length + " 件", 640, 105, 16, dim);
    panel(90, 300);
    const start2 = Math.max(0, Math.min(index - 4, bag.length - 9));
    bag.slice(start2, start2 + 9).forEach((a, i) => {
      const y = 174 + i * 40;
      if (i + start2 === index) {
        g.fillStyle = "#344359";
        g.fillRect(96, y - 18, 288, 36);
      }
      label(nameOf(a), 114, y, 16, colors[a.quality], "left");
      label("Lv." + a.level, 367, y, 14, milk, "right");
    });
    if (item) {
      show(item, 410, "准备穿戴");
      show(j.data.gear[item.slot], 805, "当前装备");
      const gear2 = j.data.gear.slice();
      gear2[item.slot] = item;
      const after = new Journey({ ...j.data, gear: gear2 });
      label("攻击   " + j.power + " → " + after.power + "      生命   " + j.hp + " → " + after.hp + "      护甲   " + j.stats.护甲 + " → " + after.stats.护甲 + "      暴击   " + j.stats.暴击 + "% → " + after.stats.暴击 + "%", 640, 555, 18, milk);
    } else label("击败敌人后，战利品会自动收进行囊", 770, 320, 20, milk);
    f2.relics.forEach((id, i) => label(tides[id][0] + "  ·  " + tides[id][1], 640, 589 + i * 23, 14, tides[id][2]));
    label("↑ ↓ 选择装备      Enter 换装      I / Esc 继续战斗", 640, 682, 17, gold3);
  }

  // src/render/sigil.ts
  function sigil(ch, x, y, r, t) {
    const color = foes[ch].color, ink4 = "#080719";
    g.save();
    g.translate(x, y * 0.7);
    g.scale(r / 100, r * 7e-3);
    ellipse(0, 0, 100, 100, "#c200335c");
    ellipse(0, 0, 100, 100, ink4, 7);
    ellipse(0, 0, 100, 100, "#ff5462", 3);
    ellipse(0, 0, 100 * t, 100 * t, "#fffbea", 3);
    g.globalAlpha = 0.55 + t * 0.45;
    switch (ch) {
      case 0:
        for (let i = -1; i <= 1; i++) {
          const v = i * 30;
          g.beginPath();
          g.moveTo(-65, v);
          for (let j = -64; j <= 65; j += 5) g.lineTo(j, v + Math.sin(j * 0.08 + t * 10) * 10);
          g.strokeStyle = color;
          g.lineWidth = 6;
          g.stroke();
        }
        break;
      case 1:
        g.rotate(t);
        for (let i = 0; i < 6; i++) {
          g.rotate(tau / 6);
          diamond(0, 42, 14, 38, color);
          line(0, 11, 0, 68, ink4, 2);
        }
        break;
      case 2:
        for (let i = 0; i < 5; i++) {
          g.rotate(tau / 5);
          poly(color, 0, 0, 14, 30, 7, 39, 30, 77, -4, 37, 5, 29);
        }
        break;
      case 3:
        ellipse(0, -9, 47, 43, color);
        poly(color, -23, 9, 25, 9, 22, 53, -22, 53);
        for (let i = -1; i <= 1; i++) {
          if (i) ellipse(i * 20, -9, 12, 19, ink4);
          line(i * 13, 35, i * 13, 53, ink4, 5);
        }
        break;
      case 4:
        g.scale(1, 0.7 + t * 0.6);
        poly(color, -37, 32, -48, -22, -16, 0, 6, -63, 17, -13, 44, -32, 37, 30, 0, 54);
        diamond(1, 19, 16, 31, "#ffe048");
        break;
      case 5:
        for (const s of [-1, 1]) {
          g.save();
          g.scale(s * (0.32 + 0.68 * Math.abs(Math.cos(t * 5))), 1);
          poly(color, 0, -29, 62, -52, 62, 27, 0, 51);
          for (let i = -1; i <= 1; i++) line(9, i * 17 + 3, 49, i * 17 - 12, ink4, 4);
          g.restore();
        }
        break;
      case 6:
        poly(color, 37, -76, -40, 8, -8, 8, -28, 74, 46, -14, 12, -14);
        break;
      case 7:
        g.rotate(t * 4);
        ellipse(0, 0, 78, 32, color, 4);
        ellipse(0, 0, 32, 78, color, 4);
        diamond(0, 0, 26, 26, color);
        break;
      case 8:
        g.rotate(t * 2);
        for (let i = 0; i < 5; i++) {
          g.rotate(tau / 5);
          ellipse(0, 43, 19, 34, color);
          diamond(0, 42, 5, 23, ink4);
        }
        break;
      case 9:
        for (let i = 0; i < 12; i++) {
          g.rotate(tau / 12);
          line(0, 64, 0, 79, color, 6);
        }
        line(0, 0, 0, -47, color, 8);
        g.rotate(t * tau);
        line(0, 0, 0, -65, color, 6);
        break;
    }
    g.restore();
  }

  // src/core/input.ts
  var Input = class {
    constructor() {
      this.down = new Uint8Array(keys.length);
      this.until = new Float64Array(keys.length).fill(-1);
      this.dirs = new Uint8Array(cfg.history);
      this.times = new Float64Array(cfg.history).fill(-Infinity);
      this.aimUntil = -1;
      this.mouse = false;
      this.mx = 0;
      this.my = 0;
      this.head = 0;
      this.frame = 0;
      this.motion = -1;
      this.motionUntil = 0;
      this.lastTap = -1;
      this.lastTime = -Infinity;
      this.sprintUntil = 0;
      this.rotation = 0;
    }
    get x() {
      return (this.down[3] - this.down[1]) * Math.cos(this.rotation) - (this.down[2] - this.down[0]) * Math.sin(this.rotation);
    }
    get y() {
      return (this.down[3] - this.down[1]) * Math.sin(this.rotation) + (this.down[2] - this.down[0]) * Math.cos(this.rotation);
    }
    event(i, press, t) {
      if (this.down[i] === +press) return;
      this.down[i] = +press;
      if (press) this.until[i] = this.frame + cfg.buffer;
      if (press && (i === 5 || i === 6)) {
        let a = 0, b = 0, c2 = 0, prev = t * cfg.hz / 1e3;
        for (let j = 0; j < cfg.history; j++) {
          const d = this.direction(j, t), stamp = this.times[(this.head + cfg.history - j - 1) % cfg.history];
          if (!d || prev - stamp > 10 || t * cfg.hz / 1e3 - stamp > 20) break;
          if (d === 5) continue;
          prev = stamp;
          if (!a) a = d;
          else if (!b) b = d;
          else {
            c2 = d;
            break;
          }
        }
        this.motion = i === 5 ? a === 3 && b === 2 && c2 === 6 ? 7 : a === 6 && (b === 2 || b === 3 && c2 === 2) ? 6 : this.frame < this.sprintUntil ? 13 : -1 : a === 4 && (b === 2 || b === 1 && c2 === 2) ? 8 : -1;
        this.motionUntil = this.frame + cfg.buffer;
        if (this.motion >= 0) {
          this.times.fill(-Infinity);
          this.sprintUntil = 0;
        }
      }
      if (i < 4 && press) {
        if (i === this.lastTap && t - this.lastTime <= 14e3 / cfg.hz) this.sprintUntil = this.frame + 14;
        this.lastTap = i;
        this.lastTime = t;
      }
      if (i < 4) {
        const d = 5 + this.down[3] - this.down[1] - 3 * (this.down[2] - this.down[0]);
        if (this.dirs[(this.head + cfg.history - 1) % cfg.history] !== d) {
          this.dirs[this.head] = d;
          this.times[this.head] = t * cfg.hz / 1e3;
          this.head = (this.head + 1) % cfg.history;
        }
      }
    }
    // Attack events resolve the motion before a direction key can be released.
    direction(back, nowMs) {
      if (back < 0 || back >= cfg.history) return 0;
      const i = (this.head + cfg.history - 1 - back) % cfg.history;
      return nowMs * cfg.hz / 1e3 - this.times[i] < cfg.history ? this.dirs[i] : 0;
    }
    take(i) {
      if (this.until[i] <= this.frame) return false;
      this.until[i] = -1;
      return true;
    }
    clear() {
      this.locked = void 0;
      this.aimUntil = -1;
      this.mouse = false;
      this.motion = -1;
      this.sprintUntil = 0;
      this.lastTime = -Infinity;
      this.down.fill(0);
      this.until.fill(-1);
      this.times.fill(-Infinity);
      this.dirs.fill(0);
    }
  };

  // src/core/loop.ts
  function loop(step2, draw2) {
    let last = performance.now(), start2 = last, acc = 0, count = 0, fps = 0, ms = 0;
    const tick = 1e3 / cfg.hz;
    function render(t) {
      const begin = performance.now();
      acc = Math.min(tick * cfg.catchUp, acc + Math.max(0, t - last));
      last = t;
      while (acc >= tick) {
        step2();
        acc -= tick;
      }
      if (t - start2 >= 500) {
        fps = Math.round(count * 1e3 / (t - start2));
        start2 = t;
        count = 0;
      }
      draw2(acc / tick, fps, ms);
      count++;
      ms = 0.9 * ms + 0.1 * (performance.now() - begin);
      requestAnimationFrame(render);
    }
    document.addEventListener("visibilitychange", () => {
      last = performance.now();
      acc = 0;
    });
    requestAnimationFrame(render);
  }

  // src/core/audio.ts
  var ctx3;
  var bus;
  var noise;
  function unlock() {
    if (!window.AudioContext) return;
    try {
      if (!ctx3) {
        const ac = new AudioContext();
        bus = ac.createGain();
        bus.gain.value = 0.48;
        const limiter = ac.createDynamicsCompressor();
        limiter.threshold.value = -14;
        limiter.ratio.value = 10;
        limiter.attack.value = 2e-3;
        bus.connect(limiter).connect(ac.destination);
        noise = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        ctx3 = ac;
      }
      if (ctx3.state === "suspended") void ctx3.resume();
    } catch {
    }
  }
  function note(freq, end, duration, level, delay = 0, kind = "sine") {
    if (!ctx3) return;
    const t = ctx3.currentTime + delay, gain = ctx3.createGain();
    gain.gain.setValueAtTime(1e-4, t);
    gain.gain.linearRampToValueAtTime(level, t + 3e-3);
    gain.gain.exponentialRampToValueAtTime(1e-4, t + duration);
    gain.connect(bus);
    if (kind === "noise") {
      const src = ctx3.createBufferSource(), filter = ctx3.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(freq, t);
      filter.frequency.exponentialRampToValueAtTime(end, t + duration);
      src.buffer = noise;
      src.connect(filter).connect(gain);
      src.start(t);
      src.stop(t + duration);
    } else {
      const src = ctx3.createOscillator();
      src.type = kind;
      src.frequency.setValueAtTime(freq, t);
      src.frequency.exponentialRampToValueAtTime(end, t + duration);
      src.connect(gain);
      src.start(t);
      src.stop(t + duration);
    }
  }
  function play(name, w) {
    if (!ctx3) return;
    if (name === "jump") {
      note(160, 560, 0.17, 0.12, 0, "triangle");
      note(650, 2900, 0.16, 0.22, 0, "noise");
    } else if (name === "land") {
      note(104, 45, 0.1, 0.22);
      note(520, 140, 0.12, 0.22, 0, "noise");
    } else if (name === "slam") {
      note(162, 31, 0.38, 0.8);
      note(3300, 86, 0.32, 0.9, 0, "noise");
      note(85, 25, 0.49, 0.64, 0.04, "triangle");
    } else if (name === "swing") {
      note(850 + Math.random() * 520, 6800, 0.16, 0.4, 0, "noise");
      note(470, 80, 0.13, 0.095);
    } else if (name === "strike" || name === "hurt") {
      note(165 + Math.random() * 34, 38, 0.12 + 0.022 * w, 0.52 + 0.045 * w);
      note(2200, 160, 0.16, 0.8, 0, "noise");
      note(6100, 1700, 0.056, 0.6, 0, "noise");
      note(104, 42, 0.2, 0.36, 0.022, "triangle");
      if (w >= 6) {
        note(1180, 840, 0.37, 0.15, 0.012);
        note(1970, 1420, 0.23, 0.08, 0.032);
        note(85, 28, 0.42, 0.6, 0.042);
      }
    } else if (name === "rank") {
      for (let j = 0; j < 3; j++) note((330 + w * 40) * 1.25 ** j, (330 + w * 40) * 1.25 ** j, 0.32, 0.18, j * 0.065, "triangle");
    } else if (name === "break") {
      for (let j = 0; j < 6; j++) note(2900 - j * 290, 500, 0.27, 0.15, j * 0.021, "triangle");
    } else if (name === "boss") {
      note(143, 30, 0.95, w * 0.6, 0, "triangle");
      note(800, 100, 0.45, w * 0.8, 0, "noise");
    }
  }

  // src/render/world.ts
  var seed = cfg.seed;
  function rand() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  var H = cfg.h * cfg.projection;
  function sigil2(x, y, r) {
    g.save();
    g.translate(x, y);
    g.scale(1, cfg.projection);
    for (const radius of [r, r - 6, r - 24, r - 29, r * 0.56, r * 0.53]) ellipse(0, 0, radius, radius, "#706b995c", 1.5);
    for (let i = 0; i < 96; i++) {
      g.rotate(tau / 96);
      line(0, r - 7, 0, r - 11 - i % 3 * 3, "#897eab83", 1.5);
      if (i % 12 === 0) {
        poly("#5b56784a", -19, r * 0.54, 0, r * 0.2, 19, r * 0.54, 0, r - 30);
        line(0, r * 0.46, 0, r - 34, "#9a91b563");
        diamond(0, r - 16, 6, 12, c.line);
        diamond(0, r - 16, 3, 7, c.dark);
        line(0, r * 0.55, r * 0.55, 0, "#837e9c55");
      }
    }
    g.restore();
  }
  var floor = layer(cfg.w, H, () => {
    g.fillStyle = c.bg;
    g.fillRect(0, 0, cfg.w, H);
    for (let j = 0; j < 25; j++) for (let i = -1; i < 17; i++) {
      const x = i * 160 + j % 2 * 80, y = j * 56;
      diamond(x, y, 80, 56, c.grid);
      diamond(x, y, 78, 54, rand() < 0.5 ? c.tile : "#161b29");
      line(x - 77, y, x, y + 54, "#33394a");
      if (rand() < 0.27) {
        let a = x, d = y - 55;
        for (let k2 = 0; k2 < 6; k2++) {
          const nx = a + rand() * 30 - 15, ny = d + rand() * 13;
          line(a, d, nx, ny, c.bg, 1.6);
          a = nx;
          d = ny;
        }
      }
    }
    for (let i = 0; i < 65e3; i++) {
      g.fillStyle = rand() < 0.5 ? "#ffffff0a" : "#0000001c";
      g.fillRect(rand() * cfg.w, rand() * H, rand() * 4, 1);
    }
    glow(1200, 600, 680, "#5a489755");
    sigil2(1200, 630, 237);
    sigil2(1200, 475, 114);
    for (const x of [250, 2150]) for (const y of [230, 1030]) sigil2(x, y, 140);
    for (let i = 0; i < 450; i++) {
      const x = rand() * cfg.w, y = rand() * H, s = rand() * 6;
      if (Math.abs(x - 1200) < 300 && Math.abs(y - 600) < 245) continue;
      diamond(x, y, s * 1.5, s, c.shade);
      poly("#37354e", x - s, y, x, y - s, x + s, y);
    }
    for (const d of [20, 27, 37]) {
      g.strokeStyle = c.line;
      g.strokeRect(d, d, cfg.w - d * 2, H - d * 2);
    }
  });
  function crystal(x, y, h) {
    g.save();
    g.translate(x, y);
    g.scale(h / 100, h / 100);
    poly("#633cca", 0, 0, -19, -55, 4, -100, 19, -63);
    poly("#bd94ff", -19, -55, 4, -100, -3, -44);
    poly("#8551f5", 0, 0, -3, -44, 19, -63);
    poly("#eadcff", 4, -100, 19, -63, 7, -70, -3, -44);
    line(-19, -55, 0, 0, c.violet, 2);
    g.restore();
  }
  var pillar = layer(260, 350, () => {
    g.translate(130, 295);
    for (const [y, w, h] of [[0, 56, 13], [-15, 48, 10], [-25, 37, 73], [-99, 41, 10], [-110, 46, 9]]) {
      poly("#0e1021", -w, y - h, w, y - h, w, y, 0, y + w * 0.4, -w, y);
      poly("#262542", -w, y - h, 0, y - h + w * 0.4, 0, y + w * 0.4, -w, y);
      diamond(0, y - h, w, w * 0.4, "#444065");
      line(-w, y - h, 0, y - h + w * 0.4, "#8980a7", 1.6);
      line(w, y - h, 0, y - h + w * 0.4, "#5a5081", 1.6);
    }
    diamond(0, -48, 10, 30, c.line);
    diamond(0, -48, 7, 25, c.dark);
    diamond(0, -48, 3, 11, c.violet);
    glow(0, -160, 125, "#763bfe99");
    crystal(-19, -121, 48);
    crystal(17, -119, 61);
    crystal(0, -110, 104);
    glow(0, -124, 42, "#d479ff99");
  });
  var gate = layer(480, 390, () => {
    g.translate(240, 350);
    glow(0, -108, 220, "#702dff97");
    for (let i = 0; i < 4; i++) {
      ellipse(0, -i * 7, 100 - i * 8, 31 - i * 3, c.night);
      ellipse(0, -i * 7 - 4, 100 - i * 8, 31 - i * 3, i === 3 ? "#673cc6" : "#393457");
    }
    for (const side of [-1, 1]) {
      g.save();
      g.scale(side, 1);
      poly("#100f22", 40, -17, 76, -115, 53, -174, 92, -223, 85, -169, 112, -126, 78, -14);
      poly("#53497f", 40, -17, 76, -115, 53, -174, 92, -223, 66, -170, 87, -120);
      poly("#292649", 92, -223, 85, -169, 112, -126, 87, -120, 66, -170);
      line(40, -17, 76, -115, c.violet, 2);
      line(53, -174, 92, -223, c.violet, 2);
      diamond(89, -124, 6, 19, c.violet);
      g.restore();
    }
    g.translate(0, -112);
    ellipse(0, 0, 62, 94, "#150d36");
    ellipse(0, 0, 60, 93, c.violet, 3);
    ellipse(0, 0, 54, 86, "#713afa", 2);
    glow(0, 4, 100, "#772bffdd");
    glow(0, 82, 68, "#cc8aff");
    for (let i = 0; i < 33; i++) {
      const x = rand() * 80 - 40;
      line(x, 80 - Math.abs(x) * 0.6, x, -rand() * 75, "#cf8aff42", rand() * 2);
    }
    diamond(0, 0, 15, 82, "#b463ff");
    diamond(0, 0, 7, 82, c.white);
    diamond(0, -107, 13, 26, c.gold);
    diamond(0, -107, 10, 21, c.dark);
    diamond(0, -107, 5, 12, c.light);
  });
  var portal = { x: 1200, y: 475, img: gate, base: 350 };
  var props = [portal];
  for (const x of [112, 760, 1640, 2288]) for (const y of [105, 523, 844, 1230]) {
    props.push({ x, y, img: pillar, base: 295 });
  }
  props.sort((a, d) => a.y - d.y);
  for (const p2 of props) {
    const old = floor.getContext("2d");
    old.drawImage(layer(400, 240, () => {
      glow(200, 120, 120, "#7049ff54");
      ellipse(200, 120, 71, 24, c.shade);
    }), p2.x - 200, p2.y - 120);
  }
  var motes = Array.from({ length: 155 }, () => ({ x: rand() * 1280, y: rand() * 720, v: rand() * 0.45 + 0.14 }));
  var vignette = layer(1280, 720, () => {
    const shade = g.createLinearGradient(0, 0, 0, 720);
    shade.addColorStop(0, "#030516e6");
    shade.addColorStop(0.17, "#03051600");
    shade.addColorStop(0.79, "#03051600");
    shade.addColorStop(1, "#030516ee");
    g.fillStyle = shade;
    g.fillRect(0, 0, 1280, 720);
    const f2 = g.createRadialGradient(640, 345, 235, 640, 345, 725);
    f2.addColorStop(0, "#07071a00");
    f2.addColorStop(0.65, "#07091c70");
    f2.addColorStop(1, "#030410f5");
    g.fillStyle = f2;
    g.fillRect(0, 0, 1280, 720);
  });

  // src/rpg/letters.ts
  var letters = [
    { item: "半只瓷勺", kind: 2, subject: "缺口朝左", scene: "江遥在海图背面画了半只勺子，忽然笑了。「你还记得吗？咱俩小时候总抢这只。你娘在勺沿磕了个口，缺口朝左归你，朝右归我。」", memory: "瓷勺背面有两道极小的刻痕。她竟然量过，你俩的嘴一样大。", a: "今晚再分一碗吧。", b: "我怕我记错了她的样子。", yes: "「我去添水。」她把缺口轻轻转向你。", no: "她找来炭笔。「你说，我画。画错了就重来。」" },
    { item: "退回的信", kind: 3, subject: "查无此人", scene: "船舱里压着七年的退信。每一封都寄往你家，收件人那一栏却是空的。江遥认得信封上的油点。「婶婶总在灶台边写信。海把她的名字吃掉了。」", memory: "最早的一封只有一句话。盐放在蓝罐里，白罐是糖。", a: "陪我拆完它们，好吗？", b: "先送其他人的信。", yes: "两个人拆到天亮。念到那句「少放盐」，你们一起笑出了声。", no: "江遥递来一件雨披。另一件她已经穿好了。" },
    { item: "学徒铜牌", kind: 4, subject: "灯匠的手", scene: "江遥摘下左手的皮套。她的两根手指弯不回去了。「七年前那晚，我拼命去拧生锈的灯轴。灯亮了，最后一班船却没回来。」", memory: "铜牌背面刻着她入行的日期。沉船的第二天，她就来报了到。", a: "把手给我，我帮你暖一暖。", b: "明天我来换灯轴。", yes: "她把手搁进你掌心。你们谁也没再说对不起。", no: "「成。你修，我在下面扶梯子。」" },
    { item: "渡船账簿", kind: 2, subject: "多出来的一人", scene: "账簿上写着，末班船满载四十人，岸上却清点出四十一个孩子。船夫喊你「小满」。那是娘小时候的乳名。你终于知道是谁把座位让给了你。", memory: "第四十一行的墨迹很浅。客人一栏填着「背着另一个孩子的孩子」。", a: "那天我背着的是你。", b: "去给船夫添一盏灯。", yes: "「嗯。」江遥低下头。「你那时一直骗我说，不重。」", no: "你们在灯下补上第四十一行。" },
    { item: "焦黑围裙", kind: 3, subject: "她也会害怕", scene: "王庭的灰里有娘的字。「我下船时腿软得很，怕得连鞋都穿反了。等他长大，别告诉他我是个英雄。他会以为我舍得。」", memory: "围裙里还缝着一枚铜子。那是她留给自己坐下一班船的钱。", a: "江遥，我有点撑不住了。", b: "把这句话念给我听。", yes: "她移到你身边，让你把额头抵在她的肩上。", no: "她读得很慢。在「舍得」两个字之间，换了好几次气。" },
    { item: "抄写员的笔", kind: 4, subject: "七年里的每一天", scene: "倒着读那本书，你看见江遥的笔迹。七年来她每天写一件关于娘的小事。「怕有一天你问起，我只剩一句，她是个好人。」", memory: "第九十页，婶婶打喷嚏会连打三下。第二百页，她讨厌鱼汤，怕刺。", a: "那你自己的事，谁来写？", b: "我们一起把书抄完。", yes: "「你来。」她把笔递给你。「从今天起。」", no: "你写左页，她写右页。两行字在书脊上碰了头。" },
    { item: "蓝玻璃片", kind: 2, subject: "另一扇窗", scene: "蓝焰照出另一个明天。娘在窗下择菜，问你怎么才回来。你伸手推窗，江遥却从玻璃里一点点淡去。「你可以多看一会儿，我在这边等。」", memory: "隔着玻璃，娘指了指你身后。她在用口型说「别叫人等」。", a: "我想要有你的明天。", b: "让我再看她一眼。", yes: "窗子暗下去。江遥的手还在发抖，却牢牢握着你的。", no: "江遥替你举着那片玻璃，直到最后一点蓝光熄灭。" },
    { item: "两张旧票", kind: 3, subject: "回程", scene: "祭坛只肯吐出一张回程票。背面写着，把名字还给海里的人，就能换一个人上岸。你在票角看见娘画的小鱼，那条鱼的尾巴永远只有一半。", memory: "两张票拼在一起，鱼尾刚好完整。票背另有一行字，「别拿你的明天换我的昨天」。", a: "回去以后，咱们开间面馆吧。", b: "先把大家的名字带回去。", yes: "「我只负责洗碗。」江遥说，「你知道我煮的面有多难吃。」", no: "她把空灯一盏盏搬上船。「总得有地方让他们落脚。」" },
    { item: "门环", kind: 4, subject: "寄给昨日的我", scene: "你终于追上那个送信人。他有你的脸，已经走了同一条街无数次。每一次，他都用自己的名字换娘回来。每一次，娘都回到空屋，等一个再也记不起的孩子。", memory: "门环内侧被磨得发亮。原来每一回，她都站在门里，握着门环等你敲门。", a: "江遥，叫一声我的名字。", b: "把海图寄给昨天的我。", yes: "她贴着你耳朵喊了一声。长街尽头，另一个你终于停了下来。", no: "你把海图撕成两半，信封里添了一句「这回记得回家」。" },
    { item: "另一半瓷勺", kind: 2, subject: "第三副碗筷", scene: "钟楼里响起娘最后的留言。「别再给我摆空碗啦。真想我的话，就多下一把面，开着门。夜里靠岸的人，饿起来都像你。」江遥站在门口，手里提着一袋面粉。", memory: "两片瓷勺拼好，里面刻着三个字。慢些吃。", a: "江遥，往后的日子，和我一起过吧。", b: "老朋友，帮我把门撑开。", yes: "她笑着把面粉塞进你怀里。「先说好，缺口朝右的日子归我。」", no: "「好。」她把门撑得很开。第一位客人是个淋透了的送信人。" }
  ];
  var sites = ["", "", "宝匣", "涌泉", "祭台"];
  var keeps = (d, i) => d.records["keepsake" + i] === 1;
  var reply = (d, i) => d.records["reply" + i] || 0;
  function bond(d) {
    let trust = 0, heart = 0, count = 0, items = 0;
    letters.forEach((_, i) => {
      if (keeps(d, i)) {
        trust += 4;
        items++;
      }
      const r = reply(d, i);
      if (r) {
        count++;
        trust += 6;
        if (r === 1) heart++;
      }
    });
    return { trust, heart, count, items };
  }
  function epilogue(d) {
    const { heart, items } = bond(d);
    if (!reply(d, 9)) return "";
    const home = reply(d, 9) === 2 ? "港口多了一间通宵面馆。老友轮着值夜，给晚归的人留一口热汤。" : heart >= 5 ? "第二年春天，你和江遥成了家。她在门框上刻了两个名字，这次谁也不必怕海。" : "江遥答应先一起守过这个冬天。每天收摊，你们都会沿着堤岸多走一段。";
    return home + (items >= 7 && keeps(d, 0) && keeps(d, 9) ? " 开张那晚，一个小孩举起拼好的勺子。你脱口而出「慢些吃」，才发现自己说话的腔调和娘一模一样。" : " 海潮退去，又有人来敲门。你掀起帘子说，进来吧，锅里还有。");
  }
  function remembered(d, i) {
    if (!i || !reply(d, i - 1)) return "";
    return [
      ["汤还热着，她把碗往你这里推了推。", "她带来了那张炭笔画，眼角新添了两道笑纹。"],
      ["拆开的信封晒满了窗台。", "雨披晾在灯塔门口，信都送到了。"],
      ["她这次主动牵住了你的手。", "新灯轴转得很轻，连她的左手也能摇动。"],
      ["她说，今天换我背你吧。", "你们添的灯还亮着，照着河心的小船。"],
      ["她拍拍身边的位置，等你坐下。", "那页纸被她折好，装进了贴身的口袋。"],
      ["你写下第一行。江遥紧张时，会用右手摸左手的小指。", "书抄完了。她特意空出两页，说要等你回来填。"],
      ["她问你，那句关于明天的话还算不算数。", "她的掌心还留着玻璃的印子。"],
      ["她拿来一张小小的铺面图，窗边只画了两把椅子。", "港口的灯排成一条长街，一盏一个名字。"],
      ["你第一次听清自己的名字，原来她一直是这样叫你的。", "门下塞进半张海图，背后多了两个字，收到。"]
    ][i - 1][reply(d, i - 1) - 1];
  }
  function answer(d, i, n) {
    if (!letters[i] || i >= d.cleared || reply(d, i) || i && !reply(d, i - 1) || ![1, 2].includes(n)) return false;
    d.records["reply" + i] = n;
    d.dust += 3;
    return true;
  }

  // src/ui/hud.ts
  var red = "#ff5471";
  var gold4 = "#ffcb72";
  var bar = [0, 4 /* Heavy */, 5 /* Wave */, 6 /* Swallow */, 7 /* Rise */, 9 /* Finish */, 14 /* Storm */];
  var trim = layer(1280, 720, () => {
    g.drawImage(vignette, 0, 0);
    const edge = g.createLinearGradient(0, 0, 335, 0);
    edge.addColorStop(0, "#060d18f5");
    edge.addColorStop(0.75, "#08111bdc");
    edge.addColorStop(1, "#12182400");
    g.fillStyle = edge;
    g.fillRect(0, 0, 335, 181);
    line(32, 88, 271, 88, "#b49358", 1);
    poly("#070e19dc", 433, 16, 847, 16, 811, 60, 469, 60);
    line(468, 60, 812, 60, "#cba46e99");
    const shade = g.createLinearGradient(0, 595, 0, 720);
    shade.addColorStop(0, "#05061a00");
    shade.addColorStop(1, "#040516f7");
    g.fillStyle = shade;
    g.fillRect(0, 595, 1280, 125);
    g.save();
    g.translate(60, 58);
    for (let i = 0; i < 4; i++) {
      g.rotate(Math.PI / 2);
      poly(c.gold, 0, -32, -10, -12, 0, -19, 10, -12);
      poly(c.gold, 0, -15, -5, 0, 0, -6, 5, 0);
    }
    diamond(0, 0, 4, 4, c.light);
    g.restore();
    label(ui.title, 104, 49, 25, "#ffe7b0", "left", "SimSun", 700);
    label(ui.sub, 105, 77, 10, c.gold, "left", "Georgia");
    label("− / +  镜头    ·    Tab  全图    ·    H  招式    ·    Esc  暂停", 1230, 48, 15, c.light, "right");
    label("Shift 奔跑   L 跳跃", 1075, 640, 15, c.dim, "left");
    label("SPACE  闪避", 1075, 670, 15, c.light, "left");
  });
  function meter(x, y, width, value, color, h = 6) {
    line(x, y, x + width, y, c.night, h + 4);
    if (value > 0) line(x, y, x + width * value, y, color, h);
  }
  function icon(id, x, y, color) {
    g.save();
    g.translate(x, y);
    if (id === 4 /* Heavy */ || id === 7 /* Rise */) {
      g.rotate(id === 4 /* Heavy */ ? Math.PI : 0);
      diamond(0, -2, 5, 15, color);
      line(-9, 6, 9, 6, color, 2);
      line(-12, 3, -7, -9, color);
      line(12, 3, 7, -9, color);
    } else if (id === 5 /* Wave */) {
      g.beginPath();
      g.arc(-4, 0, 14, -1.25, 1.25);
      g.quadraticCurveTo(10, 0, 1, -13);
      g.fillStyle = color;
      g.fill();
      diamond(-5, 0, 9, 2, color);
    } else if (id === 9 /* Finish */ || id === 14 /* Storm */) {
      for (let j = 0; j < (id === 9 /* Finish */ ? 5 : 8); j++) {
        g.rotate(tau / (id === 9 /* Finish */ ? 5 : 8));
        diamond(0, -10, 2.6, 7, color);
      }
      diamond(0, 0, 3, 4, color);
    } else {
      g.rotate(0.67);
      for (let i = -1; i <= 1; i++) diamond(i * 7, -i * 2, 2.5, id === 6 /* Swallow */ ? 14 : 15 - 5 * Math.abs(i), color);
    }
    g.restore();
  }
  function hud(p2, f2, pause2, debug2, mute2, shake2) {
    g.drawImage(trim, 0, 0);
    const role = classes[f2.role];
    label(role.name + "  Lv." + (f2.j?.data.level ?? 1), 42, 616, 18, c.light, "left", "SimSun", 700);
    label(role.resource, 42, 677, 13, c.ice, "left");
    if (f2.j) {
      label((f2.j.endless ? "深海 " + (f2.j.tier - 10) : missions[f2.j.tier - 1][0]) + "   ·   1 药剂 ×" + f2.potions, 44, 111, 15, c.light, "left");
      label("I 行囊  ·  " + f2.j.data.bag.length + " / 60", 44, 168, 15, gold4, "left");
      if (f2.atlas && !f2.j.endless) {
        const a = f2.atlas;
        g.fillStyle = "#070d19d4";
        g.fillRect(31, 192, 237, 82);
        line(31, 192, 31, 274, gold4, 2);
        label("主线   " + (a.cleared < 8 ? "肃清战区  " + a.cleared + " / 8" : "击败" + f2.title), 45, 211, 15, gold4, "left");
        label(f2.errand ? "江遥   " + letters[f2.chapter].item + " · " + sites[f2.errand] : "信物   " + letters[f2.chapter].item + "  ✓", 45, 235, 14, c.light, "left");
        label(a.follow ? "X  关闭连续引路" : f2.errand ? "Y  清场后寻物    X  引路" : "X  连续引路    − / +  镜头", 45, 258, 13, c.ice, "left");
      }
      label("寻宝 +" + (f2.j.stats.寻宝 + rules.loot[f2.rank] + f2.j.reward) + "%", 1185, 248, 14, gold4);
      if (f2.runes || f2.shield) label(f2.runes + (f2.shield ? "  护盾 " + f2.shield : ""), 175, 590, 17, gold4);
    }
    label(f2.hp + " / " + f2.maxHp, 303, 617, 15, c.light, "right");
    meter(43, 642, 260, f2.hp / f2.maxHp, red, 10);
    meter(84, 677, 174, f2.energy / 100, c.ice);
    label(String(f2.energy), 301, 677, 14, c.ice, "right");
    for (let i = 0; i < (f2.role === 1 ? 3 : 5); i++) diamond(341, 617 + i * 16, 5, 7, i < (f2.role === 1 ? f2.runes.length : f2.points) ? gold4 : c.line);
    for (let i = 0; i < cfg.charges; i++) {
      const amount = i < p2.charges ? 1 : i === p2.charges ? 1 - p2.cool / cfg.recharge : 0;
      meter(1190 + i * 26, 670, 21, amount, c.ice, 4);
    }
    for (let i = 0; i < bar.length; i++) {
      const id = bar[i], x = 407 + i * 91, s = f2.moves[id];
      const ready = !(f2.cd[id] || i === 5 && (f2.role === 1 ? f2.runes.length < 2 : f2.points < 5) || i === 6 && (f2.energy < 100 || f2.ultimate));
      const using = i === 0 ? f2.move >= 0 && f2.move < 4 : f2.move === id || i === 1 && f2.charge;
      const col = ready ? s.color : c.line;
      g.fillStyle = using ? col + "52" : "#0c1024ef";
      g.fillRect(x - 36, 619, 72, 54);
      g.strokeStyle = using ? c.white : col + "ac";
      g.lineWidth = using ? 2 : 1;
      g.strokeRect(x - 36, 619, 72, 54);
      if (f2.cd[id]) label((f2.cd[id] / 60).toFixed(1), x + 7, 646, 18, c.light);
      else icon(id, x + 6, 646, col);
      label(rules.keys[i], x - 24, 632, 14, ready ? c.white : c.dim, "center", "Arial", 700);
      label(i === 1 && f2.air ? "下砸" : i === 0 && f2.counter ? "一闪" : role.skills[i], x, 691, 14, ready ? c.light : c.dim);
    }
    g.save();
    g.translate(1185, 115);
    ellipse(0, 0, 41, 41, "#0d1420da");
    ellipse(0, 0, 41, 41, "#d2a964", 1);
    for (let i = 0; i < 24; i++) {
      g.rotate(tau / 24);
      line(0, 41, 0, i % 6 ? 44 : 50, "#d2a964", 1.4);
    }
    g.restore();
    const color = f2.rank >= 4 ? gold4 : c.ice;
    label(rules.ranks[f2.rank], 1185, 113, 42, color, "center", "Georgia", 700);
    meter(1136, 160, 98, Math.min(1, (f2.score - rules.thresholds[f2.rank]) / ((rules.thresholds[f2.rank + 1] ?? 261) - rules.thresholds[f2.rank])), color, 3);
    label(rules.bonusLabel + " +" + Math.round(rules.bonus[f2.rank] * 100) + "%", 1185, 174, 14, c.light);
    if (f2.combo) label(f2.combo + " " + rules.hit, 1185, 212, 22, gold4);
    label("战区 " + f2.wave + " / 9      ·     击破 " + f2.kills, 640, 41, 19, c.light);
    for (const sign of [-1, 1]) {
      diamond(640 + sign * 123, 40, 4, 4, c.gold);
      line(640 + sign * 130, 40, 640 + sign * 182, 40, c.line);
    }
    if (f2.boss?.hp) {
      const b = f2.boss;
      g.fillStyle = "#090919de";
      g.fillRect(407, 57, 466, 59);
      label(f2.title + "   " + b.hp + " / " + b.max, 640, 74, 16, c.light);
      meter(425, 93, 430, b.hp / b.max, red, 7);
      meter(425, 104, 430, b.broken ? b.broken / rules.breakTime[2] : b.armor / rules.armor[2], b.broken ? c.ice : gold4, 3);
    }
    if (f2.atlas && !f2.atlas.active) {
      const a = f2.atlas;
      label((a.auto ? "X 停止" : "X 自动前往") + "　·　" + ["下一战区", "首领", "宝匣", "涌泉", "祭台"][a.target.kind] + "　/　Tab 选择目的地", 640, 77, 17, c.ice);
    }
    if (f2.atlas) {
      const floor2 = p2.floor === 168 ? "III  云桥" : p2.floor === 84 ? "II  回廊" : "I  庭院";
      label(floor2 + (p2.falling ? "  ·  空中 J 追击 / K 下砸" : p2.floor ? f2.atlas.valid(p2.x, p2.y) ? "  ·  Shift + L 下落" : "  ·  前往桥头下落" : "  ·  L 跳上回廊"), 44, 139, 14, p2.floor === 168 ? gold4 : c.ice, "left");
      if (f2.chainAir && f2.airStyle) label("AIR  × " + f2.chainAir + (f2.rebound ? "   L 踏空" : ""), 1180, 284, 17, gold4);
    }
    if (f2.frost) label("霜冻  ·  移速 -40%", 640, 519, 17, c.ice);
    if (f2.atlas?.active) {
      label(f2.parry ? "截潮架势" : f2.parryCD ? "T 截潮  " + (f2.parryCD / 60).toFixed(1) + " s" : "T  截潮格挡", 1185, 308, 15, f2.parryCD && !f2.parry ? c.dim : gold4);
      meter(1135, 325, 100, f2.parry ? f2.parry / 12 : 1 - f2.parryCD / 78, f2.parry ? c.ice : gold4, 3);
    }
    if (f2.clash) label("截 潮   ·   J 追击", 640, 554, 23, gold4);
    else if (f2.slow) {
      label(f2.counter ? "完美防守   ·   J 一闪" : "", 640, 567, 20, c.ice);
    } else if (!f2.started || f2.duration) {
      g.fillStyle = "#0b0c20de";
      g.fillRect(410, 548, 460, 37);
      label(!f2.started ? "左键 / J 连击　右键 / K 重击或格挡　R 挑空" : f2.notice, 640, 567, 17, c.gold);
    } else if (f2.move >= 0 || f2.charge) {
      label(f2.charge ? "蓄力  " + Math.round(100 * f2.charge / rules.charge) + "%" : f2.moves[f2.move].name, 640, 582, 20, f2.charge ? gold4 : f2.moves[f2.move].color);
    }
    if (debug2) {
      g.fillStyle = c.night;
      g.fillRect(24, 101, 480, 30);
      label(debug2, 34, 117, 14, c.ice, "left", "Consolas");
    }
    if (!f2.hp || pause2) {
      g.fillStyle = "#05071aee";
      g.fillRect(0, 0, 1280, 720);
      if (!f2.hp) {
        label(rules.dead, 640, 288, 36, c.light);
        label("战区 " + f2.wave + " / 9    ·   击破 " + f2.kills + "   ·   最高 " + f2.best + " 连击", 640, 350, 21, gold4);
        label(rules.retry, 640, 411, 19, c.ice);
      } else if (pause2 === 2) {
        label(role.name + "   /   招 式 表", 640, 76, 28, c.light);
        for (let i = 0; i < rules.help.length; i++) {
          const y = 146 + i * 48;
          label(f2.role && i < 7 ? role.skills[i] + "  " + rules.keys[i] : rules.help[i][0], 278, y, 17, c.ice, "left");
          label(f2.role && i < 7 ? (f2.role === 1 ? ["远程电弧，按住连续施法", "蓄力范围轰击", "穿透直线，附加灼印", "周身三段冰霜，减速敌人", "震起附近敌人", "积累两枚符文后引爆，三系齐全伤害更高", "满法力时全屏雷暴"] : ["近身四段重击", "按下前 12 帧格挡，成功后 J 反击", "远程穿透", "连续三次盾冲", "震起附近敌人", "五颗星发动山崩", "满怒发动，获得 5 秒无敌"])[i] : rules.help[i][1], 507, y, 16, c.light, "left");
          line(278, y + 22, 1004, y + 22, "#42456777");
        }
        label("黄光时按 T 截潮，成功接 J　·　Z 锁定，G 换目标　·　L 跳跃，Shift + L 下落　·　H / Esc 返回", 640, 656, 16, gold4);
      } else {
        label(ui.rest, 640, 277, 38, c.light);
        label("H  招式表     M  声音 " + (mute2 ? "关" : "开") + "     B  震屏 " + (shake2 ? "开" : "关") + "     F1  性能", 640, 360, 17, c.ice);
        label(ui.resume + "　 ·　 Enter 返回营地", 640, 427, 19, c.gold);
      }
    }
  }

  // src/combat/fight.ts
  var mob = rules.ghost;
  var Ghost = class {
    constructor() {
      this.x = 0;
      this.y = 0;
      this.hp = 0;
      this.angle = 0;
      this.wind = 0;
      this.cool = 0;
      this.flash = 0;
      this.push = 0;
      this.fall = 0;
      this.air = 0;
      this.swipe = 0;
      this.type = 0;
      this.max = 0;
      this.lag = 0;
      this.armor = 0;
      this.broken = 0;
      this.reel = 0;
      this.mark = -1;
      this.pattern = 0;
      this.swing = 0;
      this.chill = 0;
      this.burn = 0;
      this.ice = 0;
      this.cast = 0;
      this.elite = 0;
      this.marks = 0;
      this.ward = 0;
      this.level = 0;
      this.bounce = 0;
      this.chapter = -1;
      this.form = 0;
    }
    get z() {
      return this.level + Math.sin(this.bounce / 17 * Math.PI) * 44 + Math.sin(this.air / rules.launch * Math.PI) * 83;
    }
    get action() {
      if (this.chapter >= 0) return foes[this.chapter].attacks[this.type === 2 ? 3 + this.pattern : this.form];
      return this.type === 2 ? { ...rules.bossMoves[this.pattern], effect: this.pattern === 1 ? "rush" : "" } : { name: "", range: mob.reach, angle: mob.angle, shape: "arc", wind: mob.windup, damage: mob.damage, effect: "" };
    }
    place(x, y) {
      if (this.zone) {
        const r = this.zone;
        this.x = clamp(x, r.x - r.w, r.x + r.w);
        this.y = clamp(y, r.y - r.h, r.y + r.h);
        return;
      }
      this.x = clamp(x, cfg.margin, cfg.w - cfg.margin);
      this.y = clamp(y, cfg.north, cfg.h - cfg.south);
    }
    reset(type, wave) {
      this.elite = this.marks = this.ward = 0;
      this.level = this.bounce = 0;
      this.chill = this.burn = this.ice = this.cast = 0;
      this.type = type;
      this.hp = this.max = this.lag = rules.maxHp[type] + Math.floor((wave - 1) / 4) * type * 22;
      this.armor = rules.armor[type];
      this.mark = -1;
      this.cool = this.wind = this.flash = this.air = this.fall = this.push = this.swipe = 0;
      this.reel = this.broken = this.swing = this.pattern = 0;
    }
  };
  function inside(dx, dy, angle, shape, range, width) {
    const f2 = dx * Math.cos(angle) + dy * Math.sin(angle);
    if (shape === "ring") return Math.hypot(dx, dy) >= width && Math.hypot(dx, dy) <= range;
    if (shape === "rect") return f2 >= -20 && f2 <= range && Math.abs(dx * Math.sin(angle) - dy * Math.cos(angle)) <= width / 2;
    const d = Math.hypot(dx, dy);
    return d <= range && (shape === "circle" || f2 >= d * Math.cos(width * Math.PI / 360));
  }
  var Fight = class {
    constructor(p2, j, seed2) {
      this.j = j;
      this.ghosts = rules.spawn.map(() => new Ghost());
      this.numbers = Array.from({ length: 64 }, () => ({ x: 0, y: 0, age: 0, depth: 0, height: 0, damage: 0, crit: false, heavy: false }));
      this.sparks = Array.from({ length: 480 }, () => ({ x: 0, y: 0, vx: 0, vy: 0, age: 0, color: "", shard: false }));
      this.impacts = Array.from({ length: 48 }, () => ({ x: 0, y: 0, angle: 0, age: 0, size: 0, color: "", ring: false }));
      this.trails = Array.from({ length: 14 }, () => ({ x: 0, y: 0, face: 1, age: 0 }));
      this.cd = new Int16Array(chain.length);
      this.next = 0;
      this.particle = 0;
      this.burst = 0;
      this.shadow = 0;
      this.hp = rules.hp;
      this.wave = 0;
      this.kills = 0;
      this.started = false;
      this.wait = 0;
      this.move = -1;
      this.frame = 0;
      this.angle = 0;
      this.last = -1;
      this.grace = 0;
      this.queued = -1;
      this.connected = false;
      this.freeze = 0;
      this.shake = 0;
      this.power = 0;
      this.hurt = 0;
      this.combo = 0;
      this.score = 0;
      this.idle = 0;
      this.previous = null;
      this.prevMove = -1;
      this.stepped = false;
      this.rebound = false;
      this.chainAir = 0;
      this.airStyle = 0;
      this.impact = 0;
      this.impactX = 0;
      this.impactY = 0;
      this.impactKind = "";
      this.spent = 0;
      this.energy = 0;
      this.points = 0;
      this.charge = 0;
      this.strength = 0;
      this.ultimate = false;
      this.air = 0;
      this.airHits = 0;
      this.slow = 0;
      this.clock = 0;
      this.counter = 0;
      this.flash = 0;
      this.beat = 0;
      this.serial = 0;
      this.notice = "";
      this.duration = 0;
      this.boss = null;
      this.target = null;
      this.best = 0;
      this.shakeAngle = 0;
      this.dodgeX = 0;
      this.dodgeY = 0;
      this.airQueue = 0;
      this.pendingDive = false;
      this.sound = () => {
      };
      this.moves = chain;
      this.beams = Array.from({ length: 18 }, () => ({ x: 0, y: 0, life: 0, depth: 0, height: 0, q: 0, name: "" }));
      this.frost = 0;
      this.echo = 0;
      this.bossTime = 0;
      this.traps = Array.from({ length: 26 }, () => ({ x: 0, y: 0, life: 0, radius: 0, total: 55, z: 0 }));
      this.hazardFloor = 0;
      this.relics = [];
      this.draft = [0, 1, 2];
      this.pulses = 0;
      this.arcs = [];
      this.fork = -1;
      this.parry = 0;
      this.parryCD = 0;
      this.clash = 0;
      this.replyTo = null;
      this.shield = 0;
      this.guard = 0;
      this.potions = 3;
      this.revived = false;
      this.casts = 0;
      this.runes = "";
      this.reaction = 0;
      this.plate = 0;
      this.phase = 0;
      if (j) {
        this.atlas = new Atlas(j.tier, seed2);
        p2.enter(this.atlas);
      }
      if (j) {
        this.moves = j.moves();
        this.hp = j.hp;
        this.potions = j.hazard(4) ? 1 : 3;
        const trust = bond(j.data).trust;
        if (trust >= 20) this.shield = Math.round(j.hp * 0.15);
        if (trust >= 50) this.potions++;
        if (trust >= 80) this.energy = 35;
      }
      this.spawn(p2);
    }
    get rank() {
      let i = 0;
      while (this.score >= rules.thresholds[i + 1]) i++;
      return i;
    }
    get chapter() {
      return ((this.j?.tier ?? 1) - 1) % 10;
    }
    get errand() {
      return this.j && !this.j.endless && !keeps(this.j.data, this.chapter) ? letters[this.chapter].kind : 0;
    }
    explore(p2, k2) {
      const a = this.atlas, j = this.j;
      this.move = this.queued = -1;
      this.grace = this.air = this.charge = 0;
      p2.step(k2, 1.75 * (1 + j.stats.移速 / 100));
      k2.frame++;
      this.jumpFX(p2);
      if (p2.floor === 168 && !p2.falling) {
        const bridge = a.terraces.crossing(p2.x, p2.y);
        if (bridge && !bridge.claimed && Math.hypot(p2.x - bridge.x, p2.y - bridge.y) < 92) {
          bridge.claimed = true;
          a.treasures++;
          j.data.dust += 4;
          j.drop(this.rank, 2);
          this.sound("rank", 3);
          this.tell("云桥秘藏   ·   稀有以上装备 +1   星砂 +4", 105);
          this.ripple(p2.x, p2.y * 0.7 - p2.z, "#ffcb58", 152, true);
        }
      }
      if (p2.floor || p2.falling) return;
      for (const r of a.rooms) {
        if (r.done || Math.hypot(p2.x - r.x, p2.y - r.y) > (r.kind > 1 ? 105 : 185)) continue;
        if (r.kind === 1 && a.cleared < 8) {
          if (!this.duration) this.tell("封印未解  ·  还需清理 " + (8 - a.cleared) + " 处战区");
          continue;
        }
        if (r.kind <= 1) {
          a.active = r;
          a.auto = false;
          a.route(r);
          this.spawn(p2);
          if (!r.kind) this.tell(r.name + "   ·   清理战区", 55);
        } else {
          r.done = true;
          a.found++;
          if (r.kind === 2) this.tell(a.land.relic + "   ·   " + nameOf(j.drop(this.rank, 2)), 90);
          if (r.kind === 3) {
            this.potions++;
            this.heal(j.hp * 0.4);
            this.tell("涌泉   ·   回复生命，药剂 +1", 90);
          }
          if (r.kind === 4) {
            j.data.dust += 6;
            this.energy = 100;
            this.tell("共鸣祭台   ·   星砂 +6，资源充满", 90);
          }
          this.ripple(r.x, r.y * 0.7, a.land.tone, 170, true);
          this.sound("rank", 3);
          if (this.errand === r.kind) {
            j.record("keepsake" + this.chapter);
            j.data.dust += 5;
            this.tell("江遥的信物  ·  " + letters[this.chapter].item + "    星砂 +5", 160);
          }
          if (a.target === r) {
            a.auto = a.follow;
            a.nearest(p2.x, p2.y);
          }
        }
        return;
      }
    }
    decide(option, p2) {
      const j = this.j;
      if (!j || this.fork < 0 || option < 0 || option > 2) return;
      this.relics.push(this.draft[option]);
      j.route.push(option);
      if (!this.fork) {
        if (!option) {
          this.hp = j.hp;
          this.potions += 2;
        }
        if (option === 1) this.hp = Math.ceil(this.hp * 0.7);
        if (option === 2) j.drop(this.rank, 1);
      } else if (this.fork === 1 && option === 0) {
        j.data.dust += 8;
        j.data.gold += j.ilvl * 10;
        j.earned += j.ilvl * 10;
      } else if (this.fork === 2) {
        if (!option) this.shield = Math.round(j.hp * 0.6);
        if (option === 2) j.drop(this.rank, 2);
      }
      this.fork = -1;
      if (!this.atlas) this.spawn(p2);
    }
    get maxHp() {
      return this.j?.hp ?? rules.hp;
    }
    get role() {
      return this.j?.role ?? 0;
    }
    get title() {
      return this.j ? this.j.endless ? "深海守望者" : missions[this.j.tier - 1][3] : rules.names[2];
    }
    heal(n) {
      this.hp = Math.min(this.maxHp, this.hp + Math.round(n));
    }
    defend() {
      this.slow = 40;
      this.counter = 60;
      this.energy = Math.min(100, this.energy + 15);
      this.score += 25;
      this.j?.record("dodge");
      if (this.j?.unique(1)) this.cd.fill(0);
      if (this.role === 2 && this.j?.path === 0) this.heal(this.maxHp * 0.12);
      if (this.role === 2 && this.j?.path === 2) this.shield = Math.round(this.maxHp * 0.2);
      this.tell("J 反击", 60);
      this.sound("rank", 4);
    }
    wound(n) {
      const j = this.j;
      if (j) {
        const a = j.stats;
        n = Math.max(1, Math.round(n * (1 + 0.22 * (j.tier - 1)) * (j.hazard(1) ? 1.2 : 1) * (j.route[1] === 2 ? 1.2 : 1) * (j.key(5) ? 1.2 : 1) * (j.role === 2 && j.path === 1 ? 1.15 : 1) * Math.max(0.4, 1 - a.减伤 / 100) * 220 / (220 + a.护甲)));
        if (j.role === 2) this.energy = Math.min(100, this.energy + 15);
        const absorb = Math.min(n, this.shield);
        this.shield -= absorb;
        n -= absorb;
      }
      this.hp = Math.max(0, this.hp - n);
      if (!this.hp && j?.unique(3) && !this.revived) {
        this.revived = true;
        this.heal(j.hp / 2);
        this.tell("不熄甲 · 复苏");
      }
    }
    trap(x, y, radius, delay = 0) {
      const a = this.traps.find((t) => !t.life);
      if (a) {
        a.x = x;
        a.y = y;
        a.radius = radius;
        a.life = a.total = 55 + delay;
        a.z = this.atlas?.terraces.support(x, y, this.hazardFloor) ?? 0;
      }
    }
    environment(p2, k2) {
      const j = this.j;
      this.hazardFloor = p2.floor;
      j.frames++;
      if (k2.take(13) && this.potions && this.hp < j.hp) {
        this.heal(j.hp * 0.45);
        this.potions--;
        this.sound("rank", 1);
      }
      if (this.frost) this.frost--;
      if (this.guard) this.guard--;
      if (this.plate) this.plate--;
      if (this.role === 1 && j.frames % 10 === 0) this.energy = Math.min(100, this.energy + 1);
      if ((j.hazard(2) || j.route[2] === 2) && j.frames % 145 === 0) this.trap(p2.x, p2.y, 89);
      for (const e of this.ghosts) if (e.hp && e.elite === 1 && j.frames % 128 === 0) {
        for (let i = -1; i <= 1; i++) this.trap(p2.x + i * 125, p2.y, 76, 8 * Math.abs(i));
      }
      const b = this.boss;
      if (b?.hp) {
        const stage = b.hp / b.max < 0.3 ? 2 : b.hp / b.max < 0.65 ? 1 : 0;
        if (stage > this.phase) {
          this.phase = stage;
          this.tell("潮涌  ·  第 " + (stage + 1) + " 阶段");
          this.sound("boss", 1);
          b.cool = 0;
        }
        this.bossTime++;
        if (this.echo > 0 && --this.echo % 13 === 0) this.trap(p2.x, p2.y, 82);
        if (this.bossTime === 32 || this.bossTime > 100 && this.bossTime % (149 - 24 * stage) === 32) {
          this.tell(foes[this.chapter].signature, 46);
          pattern(this.chapter, stage, this.bossTime, (u, v, r, d) => this.trap(p2.x + u, p2.y + v, r, d));
          if (this.chapter === 8) this.echo = 52 + stage * 13;
          if (j.tier >= 4 && stage && this.ghosts.filter((e) => e.hp > 0).length < 3) {
            const add = this.ghosts.find((e) => !e.hp && !e.fall);
            if (add) {
              add.reset(0, 1);
              add.chapter = this.chapter;
              add.form = stage;
              add.place(b.x - 85, b.y + 85);
              add.hp = add.lag = add.max = Math.round(26 * (1 + 0.45 * j.tier));
            }
          }
        }
      }
      for (const a of this.traps) if (a.life && !--a.life) {
        this.ripple(a.x, a.y * cfg.projection - a.z, foes[this.chapter].color, a.radius, true);
        if (!p2.immune && !this.hurt && Math.abs(p2.z - a.z) < 35 && Math.hypot(a.x - p2.x, a.y - p2.y) < a.radius) {
          this.wound(15);
          this.hurt = 9;
          this.sound("hurt", 4);
        }
      }
    }
    tell(text, n = 48) {
      this.notice = text;
      this.duration = n;
    }
    spawn(p2) {
      for (const e of this.ghosts) e.zone = this.atlas?.active ?? void 0;
      this.parry = this.clash = this.counter = 0;
      this.replyTo = null;
      this.chainAir = 0;
      this.frost = 0;
      this.wave++;
      if (!this.j || [1, 3, 6, 9].includes(this.wave)) {
        this.ultimate = false;
        this.casts = 0;
      }
      const duel = this.j ? this.wave === 9 : this.wave % 4 === 0;
      this.boss = duel ? this.ghosts[0] : null;
      for (let i = 0; i < (duel ? 1 : Math.min(this.ghosts.length, this.wave + 2)); i++) {
        const e = this.ghosts[i], offset = rules.spawn[i];
        e.reset(duel ? 2 : i === 0 || this.wave >= 3 && i === 3 ? 1 : 0, this.wave);
        if (this.j) {
          const t = this.j.tier;
          const scale2 = (1 + 0.54 * (t - 1)) * (1 + 0.19 * (t - 1));
          e.chapter = this.chapter;
          e.form = duel ? 3 : (i + this.wave - 1) % 3;
          e.cool = i * 5;
          if (!duel && i === 0 && this.wave % 2 === 0) {
            e.elite = 1 + Math.floor(Math.random() * 4);
            if (e.elite === 3) e.ward = 3;
          }
          const hp = (duel ? 780 : rules.maxHp[e.type]) * scale2 * (this.j.hazard(3) ? 1.35 : 1) * (duel ? 1 + (t - 1) * 0.18 : 1 + (this.wave - 1) * 0.046);
          e.armor = rules.armor[e.type] * (1 + 0.065 * (t - 1));
          e.hp = e.max = e.lag = Math.round(hp * (e.elite ? 1.38 : 1));
          e.armor *= this.j.hazard(3) ? 1.35 : 1;
        }
        e.place(p2.x + (duel ? 245 : offset[0]) * (p2.x > (this.atlas?.active?.x ?? cfg.w / 2) ? -1 : 1), p2.y + offset[1] * (p2.y < 500 ? -1 : 1));
      }
      if (duel) {
        this.tell(this.title + "  ·  重击破防", 84);
        this.sound("boss", 1);
      }
      if (this.wave > 1) this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.07));
    }
    ripple(x, y, color, size2, ring2 = false, angle = 0) {
      const a = this.impacts[this.burst++ % this.impacts.length];
      a.x = x;
      a.y = y;
      a.angle = angle;
      a.age = ring2 ? 22 : 12;
      a.color = color;
      a.size = size2;
      a.ring = ring2;
    }
    scatter(x, y, color, angle, count, shards = false) {
      for (let i = 0; i < count; i++) {
        const a = this.sparks[this.particle++ % this.sparks.length], t = angle + (Math.random() - 0.5) * (shards ? 6.28 : 2.8) + (i % 4 === 0 ? Math.PI : 0);
        const v = 3 + Math.random() * 13;
        a.x = x + Math.cos(t) * 6;
        a.y = y + Math.sin(t) * 6;
        a.vx = v * Math.cos(t);
        a.vy = v * Math.sin(t) - 2;
        a.age = shards ? 31 : 16;
        a.color = i % 3 ? color : "#fff3d1";
        a.shard = shards;
      }
    }
    aim(p2, k2, range) {
      this.target = null;
      this.angle = Math.atan2(p2.dy, p2.dx);
      if (k2.locked?.hp && Math.abs(k2.locked.level - p2.floor) < 45) {
        this.angle = Math.atan2(k2.locked.y - p2.y, k2.locked.x - p2.x);
        this.target = this.ghosts.find((e) => e === k2.locked) ?? null;
        p2.face = Math.cos(this.angle) < 0 ? -1 : 1;
        return;
      }
      if (k2.mouse || k2.frame < k2.aimUntil) {
        this.angle = Math.atan2(k2.my - p2.y, k2.mx - p2.x);
        let near = 120;
        for (const e of this.ghosts) {
          const d = Math.hypot(e.x - k2.mx, e.y - k2.my);
          if (e.hp && d < near && Math.abs(e.level - p2.floor) < 45 && Math.hypot(e.x - p2.x, e.y - p2.y) < range) {
            near = d;
            this.target = e;
            this.angle = Math.atan2(e.y - p2.y, e.x - p2.x);
          }
        }
        p2.face = Math.cos(this.angle) < 0 ? -1 : 1;
        return;
      }
      for (const e of this.ghosts) {
        if (!e.hp) continue;
        const x = e.x - p2.x, y = e.y - p2.y, d = Math.hypot(x, y);
        if (Math.abs(e.level - p2.floor) > 45 && this.move !== 14 /* Storm */) continue;
        if (d < range && (!(k2.x || k2.y) || k2.down[12] || x * p2.dx + y * p2.dy >= d * 0.45)) {
          this.angle = Math.atan2(y, x);
          range = d;
          this.target = e;
        }
      }
      p2.face = Math.cos(this.angle) < 0 ? -1 : 1;
    }
    begin(id, p2, k2) {
      this.move = id;
      this.frame = 0;
      this.connected = false;
      this.queued = -1;
      this.grace = 0;
      this.beat = -1;
      this.strength = id === 4 /* Heavy */ ? this.charge / rules.charge : 0;
      this.charge = 0;
      const s = this.moves[id];
      this.cd[id] = s.cd;
      if (id === 4 /* Heavy */ && this.j) {
        if (!this.role && this.j.path === 4) this.hp = Math.max(1, this.hp - Math.ceil(this.hp * 0.1));
        if (this.role === 2 && this.j.path === 5) {
          this.spent = this.shield;
          this.shield = 0;
        }
      }
      if (this.role === 1 && id >= 5 && id <= 7) this.runes = (this.runes + "火冰雷"[id - 5]).slice(-3);
      if (id === 9 /* Finish */) {
        this.points = this.j?.unique(2) ? 2 : 0;
        if (this.role === 1) {
          const kinds = new Set(this.runes).size;
          this.reaction = kinds === 3 ? 3 : this.runes.includes("冰") ? 2 : 1;
          this.tell(["", "熔星", "静滞", "元素裂变"][this.reaction]);
          if (kinds === 3 && this.j?.path === 2) this.cd.fill(0);
          this.runes = this.j?.unique(2) ? this.runes.slice(-1) : "";
        }
      }
      if (id === 14 /* Storm */) {
        this.energy = 0;
        this.ultimate = ++this.casts >= (this.j?.unique(5) ? 2 : 1);
        if (this.role === 2) this.plate = 300;
        this.sound("boss", 1);
      }
      if (id === 15 /* Counter */) this.counter = 0;
      if (id === 10 /* Sky */ || id === 11 /* Sky2 */) {
        this.airHits++;
        this.air = 26;
        p2.vz = 2.7;
        p2.falling = true;
      }
      if (id === 12 /* Dive */) {
        this.air = 0;
        p2.vz = -Math.max(10, (p2.z - p2.floor) / s.windup);
        this.airQueue = 0;
        this.pendingDive = false;
      }
      this.aim(p2, k2, id === 6 /* Swallow */ || id === 13 /* Dash */ ? 440 : s.range + s.step + 60);
      if (id === 15 /* Counter */ && this.replyTo?.hp) {
        this.target = this.replyTo;
        this.angle = Math.atan2(this.target.y - p2.y, this.target.x - p2.x);
      }
      if (id === 15 /* Counter */) this.replyTo = null;
      if (id === 8 /* Retreat */ && this.target === null) this.angle += Math.PI;
      if (id === 7 /* Rise */) {
        this.airQueue = 0;
        this.pendingDive = false;
      }
    }
    hit(e, p2) {
      const id = this.move, s = this.moves[id], last = this.beat === s.hits - 1;
      const j = this.j;
      const air = id === 10 /* Sky */ || id === 11 /* Sky2 */ || id === 12 /* Dive */;
      const aerial = id === 10 /* Sky */ || id === 11 /* Sky2 */;
      const slam = id === 12 /* Dive */ && this.chainAir > 0;
      const crit = id === 15 /* Counter */ || !this.role && j?.path === 1 && air || !this.role && j?.path === 2 && this.strength === 1 || Math.random() < rules.crit + ((j?.stats.暴击 || 0) + (j?.route[1] === 2 ? 20 : 0) + (j?.support(id, 10) ? 18 : 0)) / 100;
      let mult = s.multiplier + 2 * this.strength;
      if (aerial) {
        if (!this.connected) this.chainAir++;
        this.airStyle = 65;
        mult *= 1 + Math.min(0.45, this.chainAir * 0.09);
      }
      if (slam) mult *= 1 + Math.min(0.85, this.chainAir * 0.16);
      if (j) {
        if (!this.role) {
          if (j.path === 4 && id === 4 /* Heavy */) mult *= 2;
          if (j.path === 4 && id === 9 /* Finish */) this.heal(j.hp * 0.03);
          if (j.path === 5 && id === 6 /* Swallow */ && last) {
            this.cd[5 /* Wave */] = 0;
            p2.charges = Math.min(cfg.charges, p2.charges + 1);
          }
        } else if (this.role === 1) {
          if (j.path === 3 && id <= 3 /* Slam */) this.runes = (this.runes + "雷").slice(-3);
          if (j.path === 3 && id === 9 /* Finish */ && e.type !== 2) e.ice = 110;
          if (j.path === 4 && id === 5 /* Wave */) e.burn++;
          if (j.path === 4 && id === 6 /* Swallow */ && e.burn) {
            mult += 1.5 * e.burn;
            e.burn = 0;
            this.ripple(e.x, e.y * 0.7 - e.level, "#dcffff", 152, true);
          }
          if (j.path === 5 && id === 4 /* Heavy */) mult -= 1.5 * this.strength;
        } else {
          if (j.path === 3 && id === 6 /* Swallow */ && e.broken) this.cd[7 /* Rise */] = 0;
          if (j.path === 4 && id === 7 /* Rise */) this.energy = Math.min(100, this.energy + 7);
          if (j.path === 5 && id <= 3 /* Slam */) this.shield = Math.max(this.shield, Math.min(Math.round(j.hp * 0.4), this.shield + Math.ceil(j.hp * 0.02)));
          if (j.path === 5 && id === 4 /* Heavy */) mult += this.spent / j.hp * 12;
        }
        if (air) j.record("air");
        if (j.support(id, 9) || j.route[1] === 1) e.chill = 60;
        if (j.support(id, 11)) e.burn++;
        if (this.role === 1) {
          if (id === 6 /* Swallow */) {
            e.chill = 125;
            if (j.path === 1 && e.type !== 2) e.ice = 85;
          }
          if (id === 5 /* Wave */ || id === 4 /* Heavy */) e.burn += j.path === 0 ? 3 : 1;
          if (id === 9 /* Finish */) {
            mult *= this.reaction === 3 ? 1.9 : this.reaction === 1 ? 1.5 : 1.15;
            if (this.reaction === 2 && e.type !== 2) e.ice = 90;
          }
          if (j.path === 1 && (e.ice || e.broken)) mult *= 1.8;
        }
        if (e.burn >= 5) {
          e.burn -= 5;
          mult += 3.5;
          this.ripple(e.x, e.y * 0.7 - e.level, "#ff6523", 130, true);
        }
        if (crit && j.support(id, 8)) {
          p2.charges = cfg.charges;
          p2.cool = 0;
        }
        if (crit && !j.role && j.path === 0) for (let i = 0; i < this.cd.length; i++) this.cd[i] = Math.max(0, this.cd[i] - 30);
      }
      if (e.ward) {
        e.ward--;
        mult *= 0.45;
        this.ripple(e.x, e.y * 0.7 - e.level, "#78efff", 75, true);
      }
      if (this.relics.includes(3)) mult *= 1 + 0.1 * Math.min(5, e.marks++);
      if (this.relics.includes(4) && crit) for (let i = 0; i < this.cd.length; i++) this.cd[i] = Math.max(0, this.cd[i] - 30);
      if (this.relics.includes(5) && (this.pulses + 1) % 5 === 0) {
        this.heal(this.maxHp * 0.05);
        this.energy = Math.min(100, this.energy + 15);
        this.ripple(p2.x, p2.y * 0.7 - p2.z, "#80f4b1", 91, true);
      }
      if (this.relics.includes(6) && (e.type === 2 || e.elite)) mult *= 1.35;
      if (this.relics.includes(7) && e.hp < 0.4 * e.max) mult *= 2;
      if (this.relics.includes(8) && (air || id === 4 /* Heavy */)) mult *= 2;
      const damage = Math.round((j?.power ?? rules.attack) * mult * (crit ? rules.critBonus + ((j?.stats.暴伤 || 0) - (j?.support(id, 10) ? 20 : 0)) / 100 : 1) * (1 + rules.bonus[this.rank]) * (0.9 + 0.2 * Math.random()) * (e.broken ? 1.5 : 1) * (j?.damage(id, e.type, !!e.broken, e.hp / e.max, this.energy) ?? 1));
      if (j) this.heal(j.stats.命中回血 + damage * ((j.support(id, 3) ? 0.03 : 0) + (crit && j.unique(4) ? 0.08 : 0)));
      const x = e.x, y = e.y * cfg.projection - e.z - 40 * rules.radius[e.type], angle = Math.atan2(e.y - p2.y, e.x - p2.x);
      e.hp = Math.max(0, e.hp - damage);
      e.mark = this.serial;
      e.flash = 4;
      this.connected = true;
      let broken = false;
      if (e.armor) {
        e.armor = Math.max(0, e.armor - (this.role === 2 && j?.path === 3 && id === 6 /* Swallow */ ? 25 : 0) - (id === 4 /* Heavy */ && j?.role === 0 && j.path === 2 ? 40 : 0) - (1 + (j?.stats.破架 || 0) / 100) * (j?.support(id, 4) ? 2 : 1) * (id === 4 /* Heavy */ ? 32 + this.strength * 26 : id === 15 /* Counter */ ? 60 : s.stop * (id === 3 /* Slam */ || id === 12 /* Dive */ ? 3 : 1.5)));
        if (!e.armor && e.hp) {
          j?.record("break");
          if (this.role === 2 && j?.path === 2) this.shield = Math.round(j.hp * 0.2);
          e.broken = rules.breakTime[e.type];
          broken = true;
          this.tell("破防  ·  伤害 +50%");
          this.sound("break", 1);
          this.ripple(e.x, e.y * cfg.projection - e.level, "#ffd681", 155, true);
        }
      }
      const heavy = s.stop >= 7 || last && s.hits > 1 || broken || crit;
      if (e.type !== 2 || e.broken || !e.hp) {
        e.bounce = slam && e.hp > 0 ? 17 : 0;
        e.wind = 0;
        e.swipe = 0;
        e.cool = 15;
        e.angle = angle;
        e.push = (e.hp ? s.push : Math.max(8, s.push)) * (e.type === 2 ? 0.17 : 1) * (1 + this.strength * 0.5);
        if (id === 2 /* Lift */ || id === 7 /* Rise */ || id === 9 /* Finish */ && last) e.air = rules.launch;
        if (id === 10 /* Sky */ || id === 11 /* Sky2 */) e.air = 19;
        if (aerial) {
          e.push = 0.8;
          p2.vz = 2.2;
          this.rebound = this.chainAir <= 2 && !this.stepped;
        }
        if (id === 3 /* Slam */ || id === 12 /* Dive */) {
          e.air = 0;
          this.ripple(e.x, e.y * cfg.projection - e.level, s.color, 95, true);
        }
        if (id === 7 /* Rise */) {
          this.air = 34;
          this.airHits = 0;
          if (!p2.falling) {
            p2.jump();
            p2.vz = 9.6;
          }
        }
      }
      e.reel = heavy ? 17 : 12;
      if (!e.hp) {
        this.defeat(e, x, y, angle);
      }
      this.pulses++;
      if (this.relics.includes(0)) this.echoHit(e, damage * 0.55, 370, 0);
      if (this.relics.includes(2) && this.pulses % 4 === 0) this.echoHit(e, (j?.power ?? 10) * 1.65, 220, 2);
      if (id !== 14 /* Storm */ && !(id < 4 && j?.key(3))) this.energy = Math.min(100, this.energy + Math.round(((id === 2 /* Lift */ ? 10 : id === 3 /* Slam */ ? 12 : 8) + (j?.support(id, 7) ? 5 : 0)) * (1 + (j?.stats.资源 || 0) / 100)));
      if (id !== 9 /* Finish */ && id !== 14 /* Storm */) this.points = Math.min(5, this.points + (crit && j?.role === 0 ? 2 : 1));
      const rank = this.rank;
      this.score += 2 + Number(!!this.previous && this.previous !== e) + 2 * Number(this.prevMove !== -1 && this.prevMove !== id);
      if (this.rank > rank) this.sound("rank", this.rank);
      this.prevMove = id;
      this.previous = e;
      this.idle = 0;
      this.combo++;
      this.best = Math.max(this.best, this.combo);
      j?.setBest("combo", this.best);
      const force = slam ? 11 : aerial ? 4 : last && s.hits > 1 ? 8 : clamp(s.stop + (heavy ? 2 : 0) + Number(!e.hp), 2, 8);
      if (!this.freeze) this.sound("strike", force);
      this.shakeAngle = angle;
      this.shake = 14;
      this.power = Math.max(this.power, force);
      this.freeze = Math.max(this.freeze, force);
      if (heavy) this.flash = 3;
      if ((slam || broken || crit || aerial) && this.impact < 7) {
        this.impact = 14;
        this.impactX = x;
        this.impactY = y;
        this.impactKind = slam ? "CRASH!" : broken ? "BREAK!" : aerial ? "AIR!" : "POW!";
        if (slam) {
          this.sound("slam", 1);
          this.score += 8;
        }
      }
      const n = this.numbers[this.next++ % this.numbers.length];
      n.depth = e.y;
      n.height = e.z + 116;
      n.x = x + (this.next % 3 - 1) * 24;
      n.y = y - 48;
      n.age = 38;
      n.damage = damage;
      n.crit = crit;
      n.heavy = heavy;
      this.ripple(x, y, heavy ? "#ffc56a" : s.color, heavy ? 96 : 64, false, angle + (this.combo % 2 ? 0.6 : -0.6));
      this.scatter(x, y, s.color, angle, heavy ? 25 : 15);
    }
    defeat(e, x, y, angle) {
      const j = this.j;
      this.kills++;
      e.fall = 36;
      e.wind = 0;
      this.scatter(x, y, "#ff426c", angle, 22, true);
      if (j) {
        const before = j.data.level, normal = j.kill(e.type, this.rank), item = e.elite ? j.drop(this.rank, 2) : normal;
        this.heal(j.stats.击杀回复 + (j.data.level - before) * 10);
        if (item) {
          const a = this.beams[this.kills % this.beams.length];
          a.depth = e.y;
          a.height = e.level;
          a.x = e.x;
          a.y = e.y * 0.7 - e.level;
          a.life = 95;
          a.q = item.quality;
          a.name = nameOf(item);
          this.sound("rank", item.quality + 1);
          if (item.quality === 3) {
            this.slow = 24;
            this.tell("传奇  ·  " + a.name);
          }
        }
        if (before !== j.data.level) this.tell("升至 " + j.data.level + " 级   ·   剩余 " + j.free + " 天赋点");
      }
      if (e.type === 2) {
        this.tell("领主已破", 100);
        this.sound("boss", 1);
        this.hp = this.maxHp;
      }
      if (this.relics.includes(1)) this.echoHit(e, e.max * 0.32, 260, 1);
    }
    echoHit(origin, amount, radius, kind) {
      const x = origin.x, y = origin.y * 0.7 - origin.level;
      const color = ["#8fe7ff", "#ff7848", "#98bbff"][kind];
      if (kind) this.ripple(x, y, color, radius, true);
      const dist = (e) => Math.hypot(e.x - x, e.y - origin.y);
      const targets = this.ghosts.filter((e) => e.hp && (kind === 2 || e !== origin) && Math.abs(e.level - origin.level) < 45 && dist(e) <= radius);
      if (!kind) {
        targets.sort((a, b) => dist(a) - dist(b));
        targets.splice(1);
      }
      for (const e of targets) {
        if (!e.hp) continue;
        const u = e.x, v = e.y * 0.7 - e.z - 40, damage = Math.max(1, Math.round(amount));
        if (!kind) this.arcs.push({ x, y: y - 46, u, v, life: 13, color });
        e.hp = Math.max(0, e.hp - damage);
        e.flash = 4;
        if (kind === 2 && e.type !== 2) e.ice = 52;
        Object.assign(this.numbers[this.next++ % this.numbers.length], { depth: e.y, height: e.z + 113, x: u, y: v - 30, age: 32, damage, crit: false, heavy: false });
        this.scatter(u, v, color, 0, 10, true);
        if (!e.hp) this.defeat(e, u, v, Math.atan2(e.y - origin.y, e.x - x));
      }
    }
    request(k2) {
      if (k2.take(11)) {
        if (this.energy === 100 && !this.ultimate) return 14 /* Storm */;
        this.tell(this.ultimate ? "本段航线已使用终极技" : "终极技需要 100 资源");
      }
      if (k2.take(10)) {
        if (this.role === 1 ? this.runes.length >= 2 : this.points >= 5) return 9 /* Finish */;
        this.tell(this.role === 1 ? "先用 Q E R 积攒两枚符文" : "终结需要 5 颗连击星");
      }
      for (let key = 7; key <= 9; key++) if (k2.take(key)) {
        const id = key - 2;
        if (!this.cd[id]) return id;
        this.tell(this.moves[id].name + " 冷却中", 24);
      }
      if (k2.motion >= 0 && k2.motionUntil > k2.frame && !this.cd[k2.motion] && k2.take(k2.motion === 8 /* Retreat */ ? 6 : 5)) {
        const id = k2.motion;
        k2.motion = -1;
        return id;
      }
      if (k2.take(6)) {
        if (this.role === 2 && !this.air) this.guard = 12;
        return this.air ? 12 /* Dive */ : 4 /* Heavy */;
      }
      if (k2.take(5)) return this.counter ? 15 /* Counter */ : 0 /* Cut */;
      return -1;
    }
    attack(p2, k2) {
      if (this.rebound && p2.falling && this.connected && (this.move === 10 /* Sky */ || this.move === 11 /* Sky2 */) && k2.take(19)) {
        this.stepped = true;
        this.rebound = false;
        this.move = this.queued = -1;
        this.airHits = 0;
        this.air = 24;
        this.airQueue = 0;
        this.pendingDive = false;
        p2.vz = 5.2;
        this.sound("jump", 1);
        this.ripple(p2.x, p2.y * 0.7 - p2.z, "#9effff", 94, true);
        this.tell("踏空   ·   追击重置", 28);
      }
      const request = this.request(k2);
      const airborne = this.move === 7 /* Rise */ || this.air > 0;
      if (airborne && request === 0 /* Cut */) this.airQueue = Math.min(2, this.airQueue + 1);
      else if (airborne && (request === 4 /* Heavy */ || request === 12 /* Dive */)) this.pendingDive = true;
      else if (request >= 0 && (this.queued < 0 || request !== 0 /* Cut */)) this.queued = request;
      if (this.move >= 0 && this.connected && this.move <= 4 /* Heavy */ && this.queued >= 4 /* Heavy */) {
        const s2 = this.moves[this.move];
        if (this.frame >= s2.windup + s2.active + Math.ceil(s2.recovery * 0.18)) {
          this.move = -1;
          this.grace = 0;
        }
      }
      if (this.connected && (this.move === 10 /* Sky */ || this.move === 11 /* Sky2 */) && (this.airQueue || this.pendingDive) && this.frame >= this.moves[this.move].windup + this.moves[this.move].active) this.move = -1;
      if (this.move < 0) {
        let id2 = this.queued;
        if (id2 < 0 && this.airQueue && this.air) {
          id2 = 0 /* Cut */;
          this.airQueue--;
        } else if (id2 < 0 && this.pendingDive && this.air) id2 = 12 /* Dive */;
        if (!this.air) {
          this.pendingDive = false;
          this.airQueue = 0;
        }
        if (id2 < 0 && k2.down[5]) id2 = this.counter ? 15 /* Counter */ : 0 /* Cut */;
        if (id2 === 0 /* Cut */) {
          if (this.air) id2 = this.airHits === 0 ? 10 /* Sky */ : this.airHits === 1 ? 11 /* Sky2 */ : 12 /* Dive */;
          else if (this.grace) id2 = (this.last + 1) % 4;
        }
        if (id2 === 4 /* Heavy */ && k2.down[6] && this.charge < rules.charge) {
          this.charge += this.role === 0 && this.j?.path === 2 ? 2 : 1;
          this.aim(p2, k2, 300);
          if (this.charge === rules.charge) this.sound("rank", 4);
          return;
        }
        if (id2 < 0) {
          if (this.grace) this.grace--;
          return;
        }
        if (id2 === 12 /* Dive */ && !this.air) id2 = 4 /* Heavy */;
        this.begin(id2, p2, k2);
      }
      const id = this.move, s = this.moves[id], t = this.frame - s.windup;
      p2.face = Math.cos(this.angle) < 0 ? -1 : 1;
      if (t === -3) this.sound("swing", s.stop);
      if (t < 0 && t >= -4 && s.step) {
        const d = this.target ? Math.hypot(p2.x - this.target.x, p2.y - this.target.y) : 200;
        const chase2 = this.j && this.role !== 1 && id < 4 && this.target && d < 224 && !k2.x && !k2.y;
        p2.slide(this.angle, Math.max(0, Math.min(chase2 ? 19 : s.step / 4, d - (chase2 ? 91 : 60))));
      }
      if (id === 14 /* Storm */ || id === 9 /* Finish */ || id === 15 /* Counter */) p2.immune = true;
      if (t >= 0 && t < s.active) {
        const beat = Math.floor(t * s.hits / s.active);
        if (this.beat !== beat) {
          this.beat = beat;
          this.serial++;
          if (id === 6 /* Swallow */ && beat > 0) this.aim(p2, k2, 450);
          if (id === 3 /* Slam */ || id === 12 /* Dive */) this.ripple(p2.x, p2.y * cfg.projection - p2.floor, s.color, s.range, true);
          if (id === 9 /* Finish */ || id === 14 /* Storm */) {
            this.ripple(p2.x, p2.y * cfg.projection - p2.z - 45, s.color, beat === s.hits - 1 ? 380 : 240, false, beat * 2.4);
            if (beat === s.hits - 1) {
              this.ripple(p2.x, p2.y * cfg.projection - p2.floor, s.color, id === 14 /* Storm */ ? 575 : 320, true);
              this.scatter(p2.x, p2.y * cfg.projection - p2.z - 40, s.color, 0, 44, true);
              this.sound("break", 1);
            }
            this.sound("swing", 4);
          }
        }
        if (id === 6 /* Swallow */ && this.role !== 1 || id === 13 /* Dash */ || id === 8 /* Retreat */ || id === 15 /* Counter */) {
          p2.immune = true;
          const a = this.trails[this.shadow++ % this.trails.length];
          a.x = p2.x;
          a.y = p2.y - p2.z / 0.7;
          a.face = p2.face;
          a.age = 12;
          p2.slide(this.angle, id === 8 /* Retreat */ ? -37.5 : id === 15 /* Counter */ ? 57 : id === 13 /* Dash */ ? 30 : 21);
        }
        const range = id === 5 /* Wave */ ? Math.min(1, ((t + 1) * s.hits - this.beat * s.active) / s.active) * s.range : s.range;
        for (const e of this.ghosts) if (e.hp && e.mark !== this.serial && (id === 14 /* Storm */ || Math.abs(e.level - p2.floor) < 45) && inside(e.x - p2.x, e.y - p2.y, this.angle, s.shape, range, s.angle)) this.hit(e, p2);
      }
      if (++this.frame >= s.windup + s.active + s.recovery) {
        this.last = id;
        this.move = -1;
        this.grace = id < 4 ? rules.grace : 0;
      }
    }
    enemyStep(p2, k2) {
      let threats = 0;
      for (const e of this.ghosts) if (e.wind) threats++;
      for (const e of this.ghosts) {
        if (!e.hp) continue;
        const boss = e.type === 2;
        if (e.bounce) e.bounce--;
        if (e.air) e.air--;
        if (e.chill) e.chill--;
        if (e.ice) {
          e.ice--;
          continue;
        }
        if (e.broken && !--e.broken) e.armor = rules.armor[e.type];
        if (e.push > 0.1) {
          const tx = e.x + Math.cos(e.angle) * e.push, ty = e.y + Math.sin(e.angle) * e.push;
          e.place(tx, ty);
          if (e.push > 4 && !boss && (e.x !== tx || e.y !== ty)) {
            e.angle = Math.atan2(Math.sin(e.angle) * (e.y !== ty ? -1 : 1), Math.cos(e.angle) * (e.x !== tx ? -1 : 1));
            e.push = 3.8;
            e.reel = 17;
            e.bounce = 17;
            this.scatter(e.x, e.y * 0.7 - e.level - 35, "#ffd259", e.angle, 22);
            this.sound("strike", 5);
            this.tell("壁反   ·   J 追击", 34);
          }
          e.push *= 0.8;
        }
        if (e.broken || e.air || e.bounce || !boss && e.reel > 3) continue;
        const x = p2.x - e.x, y = p2.y - e.y, d = Math.hypot(x, y) || 1;
        const deck = this.atlas?.terraces.support(e.x, e.y, p2.floor) ?? 0;
        if (e.level !== deck) {
          e.level += clamp(deck - e.level, -9, 7);
          e.wind = 0;
          e.swipe = 0;
          if (e.level !== deck) continue;
        }
        if (e.cool) e.cool--;
        if (e.swipe) {
          e.swipe--;
          continue;
        }
        if (e.wind) {
          if (!--e.wind) {
            e.swipe = 9;
            e.cool = Math.round((boss ? e.hp < e.max * 0.5 ? 22 : 40 : mob.cool) * (this.j?.hazard(4) ? 0.65 : 1));
            const move2 = e.action;
            const touches = (u, v) => inside(u, v, e.angle, move2.shape, move2.range, move2.angle);
            const hit = touches(x, y) && Math.abs(p2.z - e.level) < (boss ? 115 : move2.shape === "rect" ? 82 : 60);
            const escaped = p2.dash && p2.immune && touches(this.dodgeX - e.x, this.dodgeY - e.y);
            if (move2.effect === "rush") e.place(e.x + Math.cos(e.angle) * move2.range * 0.72, e.y + Math.sin(e.angle) * move2.range * 0.72);
            if (move2.effect === "mine") this.trap(e.x + x, e.y + y, boss ? 106 : 72);
            if (hit && this.parry && !p2.dash) {
              this.parry = 0;
              this.parryCD = 18;
              this.clash = 33;
              this.replyTo = e;
              this.defend();
              this.freeze = 7;
              this.shake = 13;
              this.power = 6;
              this.shakeAngle = e.angle;
              this.hurt = 0;
              this.guard = this.charge = 0;
              this.move = this.queued = -1;
              e.reel = 22;
              e.cool = Math.max(e.cool, 45);
              if (e.armor > 0) {
                e.armor = Math.max(0, e.armor - (boss ? 45 : 60));
                if (!e.armor) {
                  e.broken = rules.breakTime[e.type];
                  this.j?.record("break");
                }
              }
              this.tell("截潮成功   ·   J 反击", 50);
              this.sound("break", 1);
              this.scatter(p2.x, p2.y * 0.7 - p2.z - 47, "#ffe5a4", e.angle, 27, true);
            } else if (hit && this.guard) {
              this.defend();
              this.guard = 0;
              this.charge = 0;
              this.move = this.queued = -1;
            } else if ((hit || escaped) && p2.immune && p2.dash && !this.slow) {
              this.defend();
            } else if (hit && !p2.immune && !this.hurt && this.clash < 24) {
              if (Math.random() < Math.min(0.6, (this.j?.stats.格挡率 || 0) / 100)) {
                this.tell("格挡");
                continue;
              }
              const life = this.hp;
              this.wound(move2.damage * (e.elite === 4 && e.hp < e.max * 0.5 ? 1.6 : 1));
              if (e.elite === 2) e.hp = Math.min(e.max, e.hp + Math.round((life - this.hp) * 1.8));
              if (move2.effect === "leech") e.hp = Math.min(e.max, e.hp + Math.round(e.max * (boss ? 0.035 : 0.18)));
              if (move2.effect === "drain") this.energy = Math.max(0, this.energy - 25);
              if (move2.effect === "frost") this.frost = 95;
              this.hurt = rules.stun;
              this.score = Math.max(0, Math.min(this.score - 30, this.rank ? rules.thresholds[this.rank] - 0.1 : 0));
              this.combo = 0;
              this.move = this.queued = -1;
              this.charge = this.air = this.grace = 0;
              k2.until.fill(-1);
              this.shake = 14;
              this.power = 5;
              this.shakeAngle = e.angle;
              this.sound("hurt", 5);
              this.scatter(p2.x, p2.y * cfg.projection - p2.z - 38, "#ff5677", e.angle, 14);
              for (let i = 0; i < 5; i++) p2.slide(e.angle, move2.effect === "pull" ? -21 : move2.effect === "push" ? 28 : boss ? 7 : 3);
            }
          }
        } else {
          e.pattern = e.swing % 3;
          const next = e.action;
          const reach = e.chapter < 0 ? boss ? e.swing % 3 === 1 ? 320 : 155 : 80 : next.range * 0.83;
          const retreat = next.shape === "ring" && d < next.angle + 20;
          if (Math.abs(p2.floor - e.level) < 45 && d < reach && (!retreat || ++e.cast >= 26) && !e.cool && threats < mob.limit) {
            e.cast = 0;
            e.pattern = e.swing++ % 3;
            e.angle = Math.atan2(y, x);
            e.wind = e.action.wind;
            threats++;
            if (boss) this.sound("boss", 0.4);
          } else {
            const ranged = e.chapter >= 0 && !boss && next.range > 350;
            const speed = Math.abs(e.level - p2.floor) > 44 ? 3.6 : retreat ? -3 : d > (boss ? 115 : ranged && e.swing === 0 ? 205 : 72) ? rules.speed[e.type] * (e.elite === 4 ? 1.65 : 1) * (this.j?.hazard(1) ? 1.3 : 1) * (this.j?.route[0] === 2 && this.wave < 6 ? 1.35 : 1) * (next.effect === "rush" ? 1.42 : 1) * (e.chill ? 0.4 : 1) : d < 54 ? -mob.speed : 0;
            const strafe = ranged && e.cool ? Math.sin(e.cool * 0.05) * 1.4 : 0;
            let u = (x * speed - y * strafe) / d, v = (y * speed + x * strafe) / d;
            for (const other of this.ghosts) if (other !== e && other.hp) {
              const dx = e.x - other.x, dy = e.y - other.y, l = Math.hypot(dx, dy) || 1;
              if (l < 56) {
                u += dx / l;
                v += dy / l;
              }
            }
            e.place(e.x + u, e.y + v);
          }
        }
      }
    }
    jumpFX(p2) {
      if (p2.jumped) {
        this.sound("jump", 1);
        this.ripple(p2.x, p2.y * 0.7 - p2.floor, "#9bfff5", 72, true);
      }
      if (p2.landed === 7) {
        this.sound("land", 1);
        this.scatter(p2.x, p2.y * 0.7 - p2.floor, "#ffdcab", -0.8, 8);
      }
    }
    step(p2, k2) {
      if (!this.hp || this.j?.finished || this.fork >= 0) return;
      if (this.arcs.length) this.arcs = this.arcs.filter((a) => --a.life > 0);
      for (const a of this.beams) if (a.life) a.life--;
      if (!this.started) {
        if (k2.until[16] > k2.frame) this.started = true;
        for (let i = 0; i <= 11; i++) if (k2.down[i] || k2.until[i] > k2.frame) this.started = true;
        if (k2.until[19] > k2.frame) this.started = true;
        if (!this.started) return;
      }
      if (this.impact) this.impact--;
      if (this.airStyle) this.airStyle--;
      if (this.shake && !--this.shake) this.power = 0;
      if (this.flash) this.flash--;
      if (this.duration) this.duration--;
      for (const a of this.impacts) if (a.age) a.age--;
      for (const n of this.numbers) if (n.age) {
        n.age--;
        n.y -= 1.05;
      }
      for (const a of this.sparks) if (a.age) {
        a.age--;
        a.x += a.vx;
        a.y += a.vy;
        a.vx *= 0.92;
        a.vy = a.vy * 0.92 + 0.4;
      }
      for (const a of this.trails) if (a.age) a.age--;
      for (const e of this.ghosts) if (e.flash) e.flash--;
      if (this.freeze) {
        this.freeze--;
        return;
      }
      for (let i = 0; i < this.cd.length; i++) if (this.cd[i]) this.cd[i]--;
      for (const e of this.ghosts) {
        if (e.reel) e.reel--;
        if (e.fall) {
          e.fall--;
          if (e.air) e.air--;
          e.place(e.x + Math.cos(e.angle) * e.push, e.y + Math.sin(e.angle) * e.push);
          e.push *= 0.87;
        }
        if (!e.flash) e.lag = Math.max(e.hp, e.lag - e.max * 0.023);
      }
      if (++this.idle > 135) this.combo = 0;
      this.score = Math.max(0, this.score - (this.idle > 300 ? 9 : 3) / cfg.hz);
      if (this.j) this.environment(p2, k2);
      if (!this.hp) return;
      if (this.hurt) this.hurt--;
      if (this.parryCD) this.parryCD--;
      if (this.parry) this.parry--;
      if (this.clash) this.clash--;
      if (this.atlas && !this.atlas.active) {
        this.explore(p2, k2);
        return;
      }
      if (this.counter && !--this.counter) this.replyTo = null;
      if (k2.take(16) && !this.parryCD && !this.hurt && !p2.falling && !p2.dash && !this.charge && (this.move < 0 || this.move < 4 && this.connected)) {
        this.parry = 12;
        this.parryCD = 78;
        this.move = this.queued = -1;
        this.sound("swing", 3);
      }
      if (this.air) this.air--;
      if (!p2.falling && this.connected && this.move >= 0 && this.move <= 4 /* Heavy */ && k2.until[19] > k2.frame) {
        this.move = this.queued = -1;
        this.grace = this.charge = 0;
      }
      const dashing = p2.dash > 0;
      p2.step(k2, this.hurt || this.move === 14 /* Storm */ || this.move === 9 /* Finish */ ? 0 : (this.move >= 0 || this.charge ? 0.32 : 1) * (this.frost ? 0.6 : 1) * (1 + (this.j?.stats.移速 || 0) / 100), this.move < 0 && !this.charge);
      this.jumpFX(p2);
      if (p2.jumped) {
        this.airHits = this.chainAir = 0;
        this.rebound = this.stepped = false;
      }
      if (p2.falling && this.move !== 12 /* Dive */) this.air = Math.max(2, this.air);
      if (!p2.falling && this.move !== 7 /* Rise */) {
        this.air = 0;
        if (this.move !== 12 /* Dive */) {
          this.chainAir = 0;
          this.rebound = this.stepped = false;
        }
      }
      if (this.j && p2.cool === cfg.recharge) p2.cool = Math.ceil(cfg.recharge / (1 + this.j.stats.闪避恢复 / 100));
      if (this.plate) p2.immune = true;
      if (!dashing && p2.dash) {
        this.dodgeX = p2.px;
        this.dodgeY = p2.py;
      }
      if (dashing || p2.dash || this.hurt || this.parry) {
        this.move = this.queued = -1;
        this.charge = this.grace = this.air = 0;
      } else this.attack(p2, k2);
      if (this.slow) this.slow--;
      if (this.move !== 14 /* Storm */ && !this.freeze) {
        this.clock += this.slow ? 0.35 : 1;
        if (this.clock >= 1) {
          this.clock--;
          this.enemyStep(p2, k2);
        }
      }
      k2.frame++;
      let alive = false;
      for (const e of this.ghosts) if (e.hp) alive = true;
      if (!alive && ++this.wait >= (this.boss ? 132 : rules.respawn)) {
        this.wait = 0;
        if (this.atlas) {
          this.frost = 0;
          this.atlas.clear(p2.x, p2.y);
          this.tell(this.atlas.auto ? "战区肃清   ·   引路中    WASD 接管" : "战区肃清   ·   X 连续引路    Tab 地图", 90);
          this.move = this.queued = -1;
          this.air = this.charge = 0;
          for (const t of this.traps) t.life = 0;
        }
        if (this.j && [2, 5, 8].includes(this.wave)) {
          this.fork = [2, 5, 8].indexOf(this.wave);
          this.draft = [0, 1, 2].map((n) => this.fork * 3 + n);
          for (let n = 2; n > 0; n--) {
            const i = Math.floor(Math.random() * (n + 1));
            [this.draft[n], this.draft[i]] = [this.draft[i], this.draft[n]];
          }
          this.move = this.queued = -1;
          this.air = this.charge = 0;
          for (const t of this.traps) t.life = 0;
          k2.clear();
        } else if (!this.atlas) this.spawn(p2);
      }
    }
  };

  // src/render/powers.ts
  var ink = "#090716";
  var paper = "#fffad9";
  function bolt2(x, y, u, v, t, color) {
    const l = Math.hypot(u - x, v - y) || 1;
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.moveTo(x, y);
      for (let j = 1; j <= 9; j++) {
        const z = j === 9 ? 0 : Math.sin(j * 17.4 + t * 0.63) * Math.min(21, l * 0.09);
        g.lineTo(x + (u - x) * j / 9 + z * (y - v) / l, y + (v - y) * j / 9 + z * (u - x) / l);
      }
      g.lineWidth = [13, 9, 3][i];
      g.strokeStyle = [ink, color, paper][i];
      g.stroke();
    }
  }
  function shard(x, y, w, h, c2) {
    poly(ink, x - w - 3, y - 4, x + 4, y - h - 5, x + w + 3, y - 6, x + 2, y + 11);
    poly(c2, x - w, y - 4, x + 4, y - h, x + w, y - 6, x + 2, y + 8);
    poly(paper, x - w, y - 4, x + 4, y - h, x, y + 4);
  }
  function rock(x, y, r, h) {
    poly(ink, x - r, y - 4, x - r * 0.85, y - h, x + 3, y - h - r * 0.55, x + r, y - h + 4, x + r, y, x - 3, y + 6);
    poly("#ba4a1b", x - r + 3, y - 5, x - r * 0.75, y - h, x + 1, y - h + 5, x, y + 2);
    poly("#ffbb41", x - r * 0.75, y - h, x + 3, y - h - r * 0.45, x + r - 2, y - h + 5, x + 1, y - h + 8);
    line(x + 3, y - 3, x + 7, y - h * 0.52, "#fe7321", 3);
  }
  function shield(x, y, w) {
    g.save();
    g.translate(x, y);
    g.scale(w / 38, w / 38);
    poly(ink, -39, -35, 0, -53, 39, -35, 34, 16, 0, 53, -34, 16);
    poly("#ffbc38", -34, -32, 0, -47, 34, -32, 29, 14, 0, 46, -29, 14);
    poly("#913324", -26, -26, 0, -37, 26, -26, 20, 10, 0, 34, -20, 10);
    poly(paper, -30, -32, 0, -45, 0, 39, -6, -29);
    diamond(0, -6, 12, 18, "#ffeb63");
    g.restore();
  }
  function power(f2, x, y, a, progress) {
    const id = f2.move, s = f2.moves[id], mage = f2.role === 1;
    const big = id === 9 /* Finish */ || id === 14 /* Storm */, ult = id === 14 /* Storm */;
    const spread = ult ? 370 : Math.min(330, s.range);
    const pulse2 = a * s.hits % s.active / s.active;
    const hue = mage ? "#c866ff" : "#ff9e24";
    g.save();
    g.translate(x, y - 18);
    g.lineJoin = "bevel";
    g.globalAlpha = Math.min(1, Math.max(0, 1 - (a - s.active + 1) / 9));
    if (big) {
      ellipse(0, 0, spread, spread * 0.67, hue, 5);
      for (let i = 0; i < (ult ? 10 : 6); i++) {
        const phi = i * tau / (ult ? 10 : 6) + (mage ? f2.frame * 0.021 : 0);
        const u = Math.cos(phi) * spread, v = Math.sin(phi) * spread * 0.67;
        if (mage) {
          if (ult) bolt2(u * 0.8, -700, u, v, a + i * 13, "#51dbff");
          else {
            line(u, v, 0, 0, ink, 8);
            line(u, v, 0, 0, hue, 4);
            shard(u, v, 17, 49 + 12 * Math.cos(a + i), ["#ff6824", "#75eeff", hue][i % 3]);
          }
        } else if (ult) {
          shield(u, v, 27);
          line(u, v - 39, u, v - 118, "#ffbf4988", 8);
        } else rock(u * (0.55 + 0.46 * pulse2), v * (0.55 + 0.46 * pulse2), 20, 56 + 48 * pulse2);
      }
      if (mage) bolt2(0, -530, 0, -62, a, hue);
    } else if (id === 5 /* Wave */) {
      g.scale(1, 0.7);
      g.rotate(f2.angle);
      g.translate(s.range * Math.min(1, (a + 1) * s.hits / s.active - f2.beat), 0);
      if (mage) {
        poly(ink, -208, -6, -92, -34, -107, -9, -34, -26, 20, 0, -92, 35, -68, 10);
        poly("#f94a24", -168, -6, -98, -24, -108, -4, -42, -21, 13, 0, -75, 26, -55, 5);
        diamond(-52, 0, 65, 12, "#ffca31");
        diamond(-41, 0, 48, 6, paper);
      } else for (let i = -2; i <= 2; i++) rock(-25 * Math.abs(i), i * 29, 16, 54 - Math.abs(i) * 9);
    } else if (mage) {
      if (id === 6 /* Swallow */ || id === 12 /* Dive */) {
        const r = spread * (0.65 + 0.35 * pulse2);
        ellipse(0, 0, r, r * 0.7, "#78eeff", 4);
        for (let i = 0; i < 16; i++) shard(Math.cos(i * tau / 16) * r, Math.sin(i * tau / 16) * r * 0.7, 11, 44 + 22 * Math.cos(i * 4 + pulse2 * 4), "#47cfff");
      } else if (id === 4 /* Heavy */) {
        const u = Math.cos(f2.beat * 2.3) * 94, v = Math.sin(f2.beat * 2.3) * 65;
        poly("#fa492c", u - 31, v, u + 117, v - 416, u + 25, v);
        line(u, v, u + 52, v - 180, "#ffe16a", 14);
        ellipse(u, v, 35, 35, ink);
        ellipse(u, v, 30, 30, "#ff6829");
        diamond(u, v, 25, 21, paper);
        ellipse(0, 0, spread * pulse2, spread * 0.7 * pulse2, "#ffac41", 6);
      } else if (id === 7 /* Rise */) {
        for (let i = -1; i <= 1; i++) bolt2(i * 190, -615, i * 150, 28, a + i, "#4eaeff");
      } else {
        const u = Math.cos(f2.angle) * spread, v = Math.sin(f2.angle) * spread * 0.7;
        bolt2(0, -64, u, v - 37, a, hue);
        bolt2(u * 0.5, v * 0.5 - 47, u * 0.85 + 47, v - 107, a + 1, "#80eaff");
      }
    } else if (id === 6 /* Swallow */ || id === 15 /* Counter */ || id === 13 /* Dash */ || id === 8 /* Retreat */) {
      g.rotate(f2.angle);
      for (let i = -3; i <= 3; i++) diamond(-65, i * 16, 100 - Math.abs(i) * 14, 4, "#ffbe31");
      g.rotate(-f2.angle);
      shield(Math.cos(f2.angle) * 62, Math.sin(f2.angle) * 48 - 36, 45);
    } else {
      const circle = s.shape === "circle", n = circle ? 12 : 7;
      for (let i = 0; i < n; i++) {
        const phi = f2.angle + (circle ? i * tau / n : (i / (n - 1) - 0.5) * s.angle * Math.PI / 180);
        const u = Math.cos(phi) * spread, v = Math.sin(phi) * spread * 0.7;
        line(0, 0, u, v, ink, 8);
        line(u * 0.32, v * 0.32, u, v, "#ff8d22", 3);
        rock(u, v, id === 4 /* Heavy */ ? 23 : 14, (id === 7 /* Rise */ ? 95 : 42) * (0.45 + 0.55 * Math.sin(Math.PI * pulse2)));
      }
      if (id <= 2 /* Lift */) shield(Math.cos(f2.angle) * 54, Math.sin(f2.angle) * 35 - 36, 29);
    }
    g.restore();
  }

  // src/render/monsters.ts
  var ink2 = "#09091a";
  var bone = "#ffedbf";
  var white = "#fffef2";
  var red2 = "#ed2844";
  var gold5 = "#ffb32b";
  var navy = "#253552";
  var cache = /* @__PURE__ */ new Map();
  function monster(ch, form, pose = 0) {
    const id = ch * 4 + form, key = id * 3 + pose;
    const prior = cache.get(key);
    if (prior) return prior;
    const result = layer(200, 180, () => {
      if (pose === 2) {
        g.drawImage(monster(ch, form), 0, 0);
        g.globalCompositeOperation = "source-in";
        g.fillStyle = white;
        g.fillRect(0, 0, 200, 180);
        return;
      }
      g.translate(100, 110);
      if (id === 7 || id === 27) g.scale(0.89, 0.89);
      g.lineJoin = "round";
      g.lineCap = "round";
      const hot = foes[ch].color, mid = ["#17778b", "#427cce", "#b04016", "#398967", "#9f162e", "#8245b4", "#284acf", "#b4693d", "#bf255c", "#af5b21"][ch];
      const k2 = pose * 9;
      function cut(c2, ...p2) {
        poly(c2, ...p2);
        g.lineWidth = 3.5;
        g.strokeStyle = ink2;
        g.stroke();
      }
      function dot(x, y, r, h, c2) {
        ellipse(x, y, r, h, c2);
        ellipse(x, y, r, h, ink2, 3);
      }
      function rod(x, y, u, v, w, c2) {
        line(x, y, u, v, ink2, w + 5);
        line(x, y, u, v, c2, w);
        line(x - 1, y - 1, u - 1, v - 1, "#ffffff80", w * 0.24);
      }
      function both(fn) {
        g.save();
        fn();
        g.scale(-1, 1);
        fn();
        g.restore();
      }
      function at(x, y, s, fn, rot = 0) {
        g.save();
        g.translate(x, y);
        g.rotate(rot);
        g.scale(s, s);
        fn();
        g.restore();
      }
      function hatch(x, y, n) {
        for (let i = 0; i < n; i++) line(x + i * 4, y, x + i * 4 - 6, y + 9, ink2, 1.5);
      }
      function eye(x, y, r) {
        dot(x, y, r, r * 0.78, bone);
        ellipse(x, y, r * 0.59, r * 0.72, red2);
        diamond(x, y, 2, r * 0.69, ink2);
        ellipse(x - 2, y - 2, 2, 2, white);
      }
      function glare(y) {
        both(() => {
          poly(ink2, 1, y + 8, 3, y - 3, 20, y - 9, 13, y + 5);
          poly(hot, 3, y + 3, 17, y - 4, 11, y + 3);
        });
      }
      function spikes(y, n, w, c2) {
        for (let i = 0; i < n; i++) {
          const x = (i - (n - 1) / 2) * w;
          cut(c2, x - w * 0.65, y, x * 1.45, y - 29 - Math.cos(i * 3) * 8, x + w * 0.6, y + 3);
        }
      }
      function jaw(x, y, n) {
        line(x, y, x + n * 6, y, ink2, 10);
        for (let i = 0; i < n; i++) poly(white, x + i * 6, y - 4, x + 6 + i * 6, y - 4, x + 3 + i * 6, y + 4);
      }
      function skull() {
        cut(bone, -22, -4, -18, -21, 2, -28, 19, -19, 22, 1, 13, 7, 11, 17, -11, 17, -12, 7);
        poly("#968695", -19, -16, -14, -5, -3, 7, -10, 14, -13, 4, -21, 0);
        glare(-5);
        diamond(0, 4, 3, 5, ink2);
        hatch(-4, 11, 3);
      }
      function legs(n = 3) {
        both(() => {
          for (let i = 0; i < n; i++) {
            const x = 33 + i * 10, y = 19 - i * 9;
            cut(mid, 11, y - 4, x, y - 8, x + 10 + k2, y + 19, x + 1, y + 17, x - 5, y + 2, 15, y + 9);
          }
        });
      }
      function wings(feather = false) {
        both(() => {
          cut(mid, 8, 7, 32, -32 - k2, 66, -48 - k2, 51, -20, 72, -29, 50, 3, 58, 9, 23, 14);
          poly(hot, 17, 2, 34, -27 - k2, 60, -43 - k2, 40, -21);
          if (feather) for (let i = 0; i < 4; i++) cut(i % 2 ? navy : hot, 22 + i * 7, -9, 53 + i * 5, 29 - i * 11 - k2, 25 + i * 4, 14);
          else {
            line(34, -22, 50, 2, ink2, 3);
            line(34, -22, 27, 10, ink2, 3);
          }
        });
      }
      function robe(c2 = mid) {
        cut(c2, -19, -33, 20, -36, 36, -20, 22, 3, 38, 36, 8, 29, -8, 42, -36, 30, -22, -2, -34, -21);
        poly(ink2, -31, -18, 0, 0, -14, 32, -8, 9, -28, 25, -19, 0);
        poly(hot, 4, -4, 26, -22, 14, 0, 26, 25, 11, 15);
        hatch(14, 17, 4);
      }
      function arms(c2 = mid) {
        both(() => {
          rod(20, -18, 39, 6, 12, c2);
          rod(39, 6, 47 + k2, -17 - k2, 10, c2);
          dot(47 + k2, -21 - k2, 10, 11, c2);
          hatch(44 + k2, -24 - k2, 3);
        });
      }
      function crown() {
        cut(gold5, -24, -44, -32, -77, -12, -61, 0, -87, 13, -62, 32, -76, 22, -44);
        poly("#b8431a", -22, -48, -27, -67, -10, -54, 17, -47);
        diamond(0, -58, 5, 10, hot);
      }
      function gear2(r, n = 10) {
        g.save();
        for (let i = 0; i < n; i++) {
          g.rotate(tau / n);
          rod(0, r - 5, 0, r + 5, 8, gold5);
        }
        dot(0, 0, r, r, mid);
        dot(0, 0, r * 0.73, r * 0.73, ink2);
        dot(0, 0, r * 0.54, r * 0.54, gold5);
        for (let i = 0; i < n; i++) {
          g.rotate(tau / n);
          line(0, 0, 0, r * 0.86, ink2, 2);
        }
        g.restore();
      }
      function flame2() {
        cut(hot, -18, 18, -27, -13, -13, -5, -17, -45, 2, -25, 10, -63, 22, -27, 17, -12, 32, -20, 20, 16, 0, 28);
        poly(white, -13, 9, -7, -20, 1, -6, 12, -32, 13, 9, 0, 21);
      }
      function bell() {
        cut(gold5, -29, 16, -20, -3, -18, -24, 0, -34, 18, -24, 23, -3, 29, 16);
        poly(mid, -22, 12, -16, -12, -2, -28, -6, 5, 18, 12);
        rod(-28, 16, 27, 16, 6, bone);
        dot(0, 23, 7, 7, hot);
      }
      function tentacles() {
        both(() => {
          for (let i = 0; i < 3; i++) {
            const x = 23 + i * 16;
            cut(i === 1 ? hot : mid, 4, -4, x, 9, x + 11 + k2, 32 - i * 10, 22 + x, 23 - i * 15, x + 17, 42 - i * 13, x, 43 - i * 6, 9, 22);
            hatch(x - 5, 18 - i * 6, 2);
          }
        });
      }
      function page() {
        cut(bone, -39, -22, -13, -18, 0, -10, 15, -18, 40, -22, 38, 19, 12, 20, 0, 27, -14, 20, -38, 19);
        both(() => {
          for (let j = 0; j < 5; j++) line(7, -6 + j * 6, 32, -12 + j * 6, ink2, 1.6);
        });
        line(0, -10, 0, 24, mid, 4);
      }
      function tail() {
        cut(mid, -11, 16, -42, 15, -59, -4, -50, -29, -72, -17, -64, 12, -37, 31, 2, 30);
        poly(hot, -53, 6, -56, -3, -39, 13, -10, 22);
      }
      switch (id) {
        case 0:
          legs();
          both(() => {
            rod(19, 8, 46, -11, 10, "#a44226");
            at(46, -10, 1, () => {
              cut("#b53d24", -8, 4, -17, -20, -11, -44, -2, -18, 8, -48, 20, -21, 13, -2);
              poly("#fd9251", -9, -33, -5, -13, 8, -8, 15, -22, 9, -39, 0, -14);
              hatch(-6, -8, 4);
            }, pose ? 0.42 : -0.16);
          });
          cut("#803131", -34, 0, -43, -24, -28, -17, -18, -37, -10, -24, 0, -43, 9, -23, 23, -34, 25, -14, 39, -22, 32, 9, 14, 24, -15, 24);
          both(() => {
            poly("#ec6231", 0, -24, 23, -14, 31, 0, 13, -5, 0, 4);
            poly("#ffcf82", 1, -22, 21, -13, 27, -3, 22, -10);
            for (let i = 0; i < 3; i++) rod(7, 9 + i * 6, 25 - i * 4, 4 + i * 7, 2, "#813e31");
            diamond(27, -9, 2, 3, bone);
          });
          glare(-5);
          jaw(-9, 10, 3);
          break;
        case 1:
          cut(mid, -23, 0, -71, -35 + k2, -52, -2, -67, 23 + k2);
          spikes(-14, 5, 11, mid);
          rod(2, -21, 22, -58, 3, mid);
          rod(22, -58, 52, -46, 3, mid);
          dot(52, -38, 7, 8, gold5);
          cut(mid, -46, 0, -13, -34, 23, -28, 46, -6, 9, -3, 48, 21 + k2, 7, 33, -29, 16);
          poly(ink2, -35, 6, -20, -7, 9, 0, 40, 22, 6, 28);
          for (let i = 0; i < 7; i++) {
            const x = 6 + i * 6;
            poly(bone, x, -6, x + 5, -6, x + 2, 5 + i % 3 * 4);
            poly(bone, x, 18 + k2, x + 5, 19 + k2, x + 1, 11 + k2 - i % 2 * 5);
          }
          for (let i = 0; i < 4; i++) line(-10 - i * 6, -20 + i * 4, -17 - i * 6, 4, hot, 1.6);
          eye(12, -17, 7);
          poly(ink2, 0, -27, 24, -14, 30, -24);
          break;
        case 2:
          robe(navy);
          rod(-15, -20, -31, 4, 11, mid);
          rod(-31, 4, -8, 16, 9, bone);
          rod(15, -18, 43, -4, 13, mid);
          both(() => {
            cut("#603634", 4, -21, 21, -38, 35, -26, 35, -16, 18, -18, 9, -9);
            hatch(21, -27, 3);
          });
          at(0, -32, 0.81, skull);
          cut("#831c2c", -32, -39, -25, -64, -13, -55, 1, -71, 16, -57, 34, -62, 20, -40, 4, -42);
          rod(-25, -43, 23, -46, 3, gold5);
          at(43, -4, 1, () => {
            rod(0, -56, 0, 33, 6, "#985037");
            diamond(0, -56, 7, 17, bone);
            cut(mid, -24, 10, 0, 25, 23, 8, 17, 27, 0, 37, -19, 25);
            line(-16, 24, 0, 34, hot, 2);
          }, pose ? 0.86 : 0.21);
          dot(43, -4, 7, 7, bone);
          break;
        case 3:
          robe(navy);
          arms(gold5);
          at(0, -40, 1.14, bell);
          rod(-25, -48, 25, -48, 5, ink2);
          glare(-47);
          at(48 + k2, -11 - k2, 0.82, bell);
          at(-49 - k2, -12 - k2, 0.85, bell);
          for (let i = 0; i < 5; i++) dot(-21 + i * 10, -6 + Math.sin(i * 0.85) * 10, 6, 7, hot);
          break;
        case 4:
          spikes(-11, 4, 13, hot);
          dot(-5, 2, 28, 26, mid);
          at(-5, 2, 0.8, () => gear2(19, 6));
          rod(-26, 26, 36, 22, 13, hot);
          rod(32, 19, 37, -6 - k2, 8, mid);
          eye(39, -8 - k2, 10);
          break;
        case 5:
          wings();
          cut(hot, 0, -34, 23, 6, 2, 24, -4, 47, -11, 19, -26, 1);
          glare(-5);
          diamond(0, 9, 6, 12, white);
          break;
        case 6:
          tail();
          spikes(-4, 4, 11, hot);
          legs(1);
          dot(0, 5, 32, 20, navy);
          cut(hot, 5, 2, 25, -23, 56, -15, 52, 9, 17, 16);
          eye(30, -8, 8);
          jaw(34, 7, 3);
          break;
        case 7:
          tail();
          wings();
          at(0, -22, 1.1, () => spikes(-18, 5, 12, hot));
          cut(mid, -21, 38, -5, 12, -27, -11, -23, -45, 11, -56, 39, -36, 51, -9, 24, -3, 7, -9, 21, 19, 14, 37);
          poly(hot, -18, 31, 1, 7, -12, -9, 5, -8, 16, 20, 11, 35);
          eye(17, -34, 11);
          jaw(16, -11, 5);
          break;
        case 8:
          dot(-4, 3, 28, 31, mid);
          both(() => {
            cut(bone, 15, 25, 24, -4, 49, -9 - k2, 38, 2, 54, 5, 38, 13, 50, 20, 24, 28);
          });
          dot(0, -19, 26, 19, gold5);
          rod(-29, -11, 29, -11, 4, gold5);
          glare(-4);
          diamond(0, 11, 10, 8, ink2);
          break;
        case 9:
          for (let i = 0; i < 5; i++) {
            dot(i * 14 - 34, 17 - i * i * 2, 14, 16, mid);
            diamond(i * 14 - 34, 17 - i * i * 2, 6, 10, hot);
          }
          at(22, -23 - k2, 1, flame2);
          eye(24, -24 - k2, 14);
          break;
        case 10:
          spikes(-6, 4, 15, gold5);
          both(() => at(24, 20, 0.68, () => gear2(17, 6)));
          cut(mid, -45, -16, 45, -16, 34, 16, -34, 16);
          rod(-45, -16, 45, -16, 6, gold5);
          glare(1);
          cut(bone, 36, -15, 71 + k2, -6, 36, 11);
          break;
        case 11:
          both(() => {
            rod(15, 1, 23, 33, 16, navy);
            at(38, -13, 0.92, () => gear2(22));
          });
          cut(mid, -34, -35, 30, -35, 24, 13, -27, 13);
          at(0, -42, 0.9, bell);
          dot(0, -35, 14, 8, ink2);
          line(-10, -36, 10, -36, hot, 4);
          cut(gold5, 29, -16, 59, -14, 75 + k2, 28, 29, 8);
          hatch(44, -9, 5);
          at(-46, 6, 1, () => gear2(24));
          hatch(-12, -12, 7);
          break;
        case 12:
          tail();
          both(() => rod(21, 1, 27 + k2, 30, 7, bone));
          rod(-26, 0, 23, -7, 18, navy);
          for (let i = 0; i < 4; i++) rod(-19 + i * 9, -9, -14 + i * 9, 10, 4, bone);
          at(27, -17, 0.92, skull, 0.26);
          break;
        case 13:
          at(0, 2, 1, flame2);
          at(0, 4, 0.67, skull);
          both(() => rod(9, 14, 19 + k2, 34, 3, hot));
          break;
        case 14:
          robe();
          arms(bone);
          at(0, -33, 0.86, skull);
          rod(-50, -47, -50, 31, 4, bone);
          cut(bone, -56, -48, -30, -61, -4, -48, -30, -50, -52, -35);
          break;
        case 15:
          tentacles();
          robe();
          at(0, -31, 1.24, skull);
          crown();
          both(() => {
            for (let i = 0; i < 3; i++) rod(6, -11 + i * 10, 26, -16 + i * 9, 4, bone);
          });
          rod(-59, -42, -45, 22, 5, bone);
          cut(hot, -62, -32, -79, -55, -76, -76, -55, -60, -54, -33);
          break;
        case 16:
          wings();
          at(0, 11, 0.78, flame2);
          glare(0);
          break;
        case 17:
          at(0, -1, 1, flame2);
          dot(0, 9, 30, 25, navy);
          for (let i = -2; i < 3; i++) rod(i * 9, 1, i * 9, 19, 4, hot);
          break;
        case 18:
          robe(red2);
          at(0, -34, 0.83, bell);
          glare(-36);
          rod(28, -69, 42, 30, 5, gold5);
          cut(red2, 28, -68, 72, -52, 58, -35, 78, -12, 32, -24);
          diamond(48, -43, 9, 14, gold5);
          break;
        case 19:
          wings();
          robe(red2);
          arms(gold5);
          at(0, -36, 1.16, skull);
          crown();
          at(0, 8, 0.53, flame2);
          cut(gold5, 40, -4, 46, -82, 67, -46, 54, -4);
          rod(34, -5, 68, -5, 5, bone);
          break;
        case 20:
          at(0, 0, 1, page, -0.23 + pose * 0.42);
          jaw(-24, 5, 8);
          both(() => eye(13, -7, 7));
          break;
        case 21:
          tentacles();
          dot(0, -9, 29, 29, mid);
          eye(0, -10, 22);
          break;
        case 22:
          robe();
          at(0, -30, 0.65, skull);
          rod(22, 36, 59, -62, 4, gold5);
          cut(bone, 30, 10, 32, -40, 67, -74, 61, -22);
          hatch(41, -34, 4);
          break;
        case 23:
          for (let i = -1; i < 2; i++) at(i * 44, -35 + Math.abs(i) * 15 - k2, 0.69, page, i * 0.54);
          robe(navy);
          eye(0, -43, 23);
          at(0, 11, 1.05, page);
          diamond(0, 15, 11, 17, mid);
          break;
        case 24:
          wings(true);
          cut(navy, -21, 8, -11, -27, 9, -32, 27, -14, 49, -6, 24, 2, 6, 25);
          poly(gold5, 20, -15, 46, -6, 23, -3);
          eye(10, -15, 7);
          break;
        case 25:
          rod(0, -56, 0, 29, 9, navy);
          for (let i = 0; i < 5; i++) dot(0, 19 - i * 12, 24 - i * 2, 8, i % 2 ? mid : hot);
          eye(0, -41, 11);
          break;
        case 26:
          for (let i = 0; i < 6; i++) dot(Math.sin(i) * 8, 29 - i * 11, 9 + i * 5, 8, i % 2 ? mid : hot);
          glare(-24);
          break;
        case 27:
          both(() => at(26, -9 - k2, 0.84, () => {
            wings(true);
            robe(navy);
            at(0, -35, 0.86, skull);
          }));
          cut(hot, 13, -83, -22, 0, 2, -5, -7, 37, 29, -28, 5, -23);
          break;
        case 28:
          legs();
          spikes(-7, 3, 12, gold5);
          dot(0, 1, 26, 23, navy);
          diamond(0, 1, 14, 21, hot);
          break;
        case 29:
          tail();
          legs(1);
          dot(0, 3, 32, 21, mid);
          dot(16, -11, 26, 28, ink2);
          ellipse(21, -17, 21, 23, hot);
          ellipse(29, -24, 20, 21, ink2);
          glare(-1);
          break;
        case 30:
          both(() => {
            rod(0, 0, 44 + k2, 0, 5, mid);
            diamond(44 + k2, 0, 9, 27, hot);
          });
          dot(0, 0, 27, 27, ink2);
          eye(0, 0, 20);
          both(() => diamond(0, -36, 8, 17, gold5));
          break;
        case 31:
          dot(0, -32, 46, 46, gold5);
          dot(0, -32, 40, 40, ink2);
          robe(navy);
          arms();
          cut(gold5, -19, -34, 0, -91, 20, -34, 0, -16);
          eye(0, -38, 12);
          both(() => diamond(48 + k2, -42 - k2, 10, 20, hot));
          diamond(0, 4, 12, 26, gold5);
          break;
        case 32:
          rod(0, -16, 0, 31, 6, bone);
          cut(red2, -49, -3, -31, -27, 0, -45, 32, -28, 51, -3);
          for (let i = -2; i <= 2; i++) line(0, -43, i * 17, -5, ink2, 2);
          eye(0, -4, 14);
          rod(0, 30, 16, 26, 6, bone);
          break;
        case 33:
          for (let i = -1; i <= 1; i++) rod(i * 10, 9, i * 16 + k2, 32, 3, gold5);
          dot(0, -6, 29, 32, red2);
          for (let i = -2; i <= 2; i++) line(-22, i * 9 - 6, 22, i * 9 - 6, mid, 3);
          rod(-14, -37, 14, -37, 6, ink2);
          glare(-6);
          jaw(-12, 10, 4);
          break;
        case 34:
          tail();
          robe();
          cut(white, -24, -61, 0, -43, 24, -61, 18, -26, 0, -9, -20, -23);
          glare(-30);
          diamond(0, -19, 5, 4, red2);
          break;
        case 35:
          both(() => {
            for (let i = 0; i < 4; i++) at(23, 0, 0.88, () => cut(i % 2 ? bone : red2, 0, 31, 0, -24, 20, -52 - k2, 31, -14), 0.36 * i + 0.18);
          });
          robe();
          at(0, -39, 0.99, skull);
          cut(red2, -48, -38, -6, -79, 45, -40, 0, -51);
          diamond(0, 0, 10, 20, bone);
          break;
        case 36:
          legs(4);
          at(0, 0, 1, () => gear2(26), k2 * 0.2);
          eye(0, 0, 10);
          break;
        case 37:
          legs(1);
          bell();
          glare(-6);
          break;
        case 38:
          robe(navy);
          arms();
          at(0, -32, 0.8, () => gear2(24));
          rod(0, -34, 15, -52, 4, ink2);
          rod(0, -34, -9, -43, 3, ink2);
          break;
        case 39:
          tentacles();
          both(() => at(40, -24 - k2, 0.94, () => gear2(23), k2 * 0.2));
          at(0, -31, 1, () => gear2(39, 12));
          dot(0, -31, 30, 30, bone);
          for (let i = 0; i < 12; i++) at(0, -31, 1, () => line(0, 22, 0, 28, ink2, 3), tau * i / 12);
          rod(0, -31, 0, -58, 4, red2);
          rod(0, -31, 21, -25 - k2, 4, ink2);
          eye(0, -31, 10);
          break;
      }
    });
    if (pose !== 2) {
      const ctx4 = result.getContext("2d");
      ctx4.resetTransform();
      ctx4.globalCompositeOperation = "source-atop";
      const tint = ctx4.createLinearGradient(45, 34, 115, 150);
      tint.addColorStop(0, "#ffeab964");
      tint.addColorStop(0.43, "#070e1a08");
      tint.addColorStop(1, "#03091da3");
      ctx4.fillStyle = tint;
      ctx4.fillRect(0, 0, 200, 180);
      ctx4.fillStyle = "#00061630";
      for (let x = 0; x < 200; x += 4) for (let y = 100; y < 180; y += 4) ctx4.fillRect(x + (y % 8 ? 2 : 0), y, 1.5, 1.5);
    }
    cache.set(key, result);
    return result;
  }

  // src/render/combat.ts
  var red3 = "#ff5471";
  var gold6 = "#ffbd61";
  var unit = (t) => clamp(t, 0, 1);
  function warning(e) {
    if (!e.hp || !e.wind && !e.swipe) return;
    const s = e.action, a = s.angle * Math.PI / 360, range = s.range;
    if (s.effect === "rush" && e.swipe) return;
    const amount = e.wind ? 1 - e.wind / s.wind : 1;
    const color = foes[Math.max(0, e.chapter)].color;
    g.save();
    g.translate(e.x, e.y * cfg.projection - e.level);
    g.scale(1, cfg.projection);
    g.rotate(e.angle);
    for (let i = 0; i < 2; i++) {
      const radius = range * (i ? amount : 1);
      g.beginPath();
      if (s.shape === "rect") g.rect(-20, -s.angle / 2, radius + 20, s.angle);
      else if (s.shape === "ring") {
        g.arc(0, 0, s.angle + (range - s.angle) * (i ? amount : 1), 0, tau);
        g.arc(0, 0, s.angle, 0, tau, true);
      } else {
        g.moveTo(0, 0);
        g.arc(0, 0, radius, -a, a);
        g.closePath();
      }
      g.fillStyle = e.swipe ? color + "93" : i ? "#ff314464" : "#ff194927";
      g.fill();
      g.strokeStyle = i ? color : red3;
      g.lineWidth = i ? 3 : 2;
      g.stroke();
      if (i && e.swipe && s.shape === "rect") {
        line(0, 0, radius, 0, "#090917", 16);
        line(0, 0, radius, 0, color, 10);
        diamond(radius * 0.5, 0, radius * 0.55, 4, c.white);
      }
    }
    g.restore();
  }
  function ghost(e, time2) {
    const size2 = rules.radius[e.type], recoil = e.reel / 17, sign = Math.cos(e.angle) >= 0 ? 1 : -1;
    const death = e.hp ? 0 : 1 - e.fall / 36;
    const lunge = e.swipe ? Math.sin(e.swipe / 9 * Math.PI) * 24 : e.wind ? -8 : 0;
    g.save();
    g.translate(e.x, e.y * cfg.projection - e.level);
    ellipse(0, 0, 24 * size2, 9, c.shade);
    if (e.elite && e.hp) {
      const col = aura[e.elite];
      ellipse(0, 0, 49, 18, col + "55");
      ellipse(0, 0, 54, 20, col, 2);
      for (let i = 0; i < 8; i++) diamond(Math.cos(time2 * 0.04 + i * tau / 8) * 54, Math.sin(time2 * 0.04 + i * tau / 8) * 20, 3, 7, col);
      if (e.ward) ellipse(0, -47, 62, 72, col, 2);
    }
    g.translate(lunge * Math.cos(e.angle), Math.sin(time2 * 0.055 + e.x * 0.01) * 4 - e.z + e.level + lunge * Math.sin(e.angle) * 0.7);
    g.save();
    g.globalAlpha = (1 - death) ** 2;
    g.translate(0, -38 * size2 + (e.broken ? 14 : 0) - Math.sin(death * Math.PI) * 22);
    g.rotate(sign * ((e.type === 2 && !e.broken ? 0.14 : 0.52) * recoil + death * 2 + e.air * 0.019) - (e.wind ? 0.12 : 0));
    const squash = e.flash ? 0.19 : Math.sin(recoil * Math.PI * 2) * -0.11;
    g.scale(size2 * (1 + squash), size2 * (1 - squash));
    g.scale(sign, 1);
    const stage = Math.max(0, e.chapter);
    const stance = e.swipe || e.wind > 0 && e.wind < 12 || !e.wind && Math.sin(time2 * 0.09 + e.x * 3e-3) > 0.64 ? 1 : 0;
    if (e.wind) g.rotate(-0.15 * e.wind / e.action.wind);
    g.drawImage(monster(stage, e.form, stance), -100, -110);
    if (e.flash) {
      g.globalAlpha *= e.flash * 0.21;
      g.drawImage(monster(stage, e.form, 2), -100, -110);
    }
    if (e.broken) {
      line(-20, -20, -3, 0, gold6, 2);
      line(-3, 0, 17, -21, gold6, 2);
      diamond(Math.sin(time2 * 0.12) * 21, -67, 3, 6, gold6);
    }
    g.restore();
    if (e.ice || e.chill) ellipse(0, -40, 42, 51, c.ice, 2);
    if (e.burn) label("焰 " + e.burn, 42, -60, 14, gold6);
    if (e.hp) {
      const w = e.type ? 38 : 24, y = -size2 * (e.type === 2 ? 125 : 106);
      if (e.type !== 2) {
        line(-w - 1, y, w + 1, y, c.night, 8);
        line(-w, y, -w + 2 * w * e.lag / e.max, y, c.light, 5);
        line(-w, y, -w + 2 * w * e.hp / e.max, y, red3, 5);
        if (e.armor) line(-w, y + 6, -w + 2 * w * e.armor / rules.armor[e.type], y + 6, gold6, 2);
        if (e.chapter >= 0 && !e.wind) label(e.broken ? "破防" : (e.elite ? elites[e.elite] + " · " : "") + foes[e.chapter].names[e.form], 0, y - 17, 14, aura[e.elite] || c.light);
      }
      if (e.wind) label(e.action.name + " !", 0, y - 17, 17, "#ffdf76");
    }
    g.restore();
  }
  function crescent(radius, start2, end, width, tint) {
    g.save();
    g.globalCompositeOperation = "lighter";
    const n = 32;
    for (let layer3 = 0; layer3 < 3; layer3++) {
      g.beginPath();
      for (let i = 0; i <= n; i++) {
        const f2 = i / n, a = start2 + (end - start2) * f2, r = radius * (0.84 + 0.16 * f2);
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      for (let i = n; i >= 0; i--) {
        const f2 = i / n, a = start2 + (end - start2) * f2, r = radius * (0.84 + 0.16 * f2) - width * Math.sin(f2 * Math.PI * 0.97) * (layer3 === 0 ? 2 : layer3 === 1 ? 1 : 0.22);
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      g.fillStyle = layer3 === 0 ? tint + "48" : layer3 === 1 ? tint + "b0" : c.white;
      g.fill();
    }
    const dir = end > start2 ? 1 : -1;
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.arc(0, 0, radius + 3 + i * 3, start2 + (end - start2) * (0.2 + i * 0.08), end - dir * 0.04 * i, dir < 0);
      g.strokeStyle = i === 0 ? c.white : tint + "77";
      g.lineWidth = i === 0 ? 1.8 : 0.65;
      g.stroke();
    }
    g.restore();
  }
  function slash(f2, x, y) {
    if (f2.charge) {
      g.save();
      g.translate(x, y);
      g.scale(1, 0.65);
      g.beginPath();
      g.arc(0, 0, 52, -Math.PI / 2, tau * f2.charge / rules.charge - Math.PI / 2);
      g.strokeStyle = gold6;
      g.lineWidth = 4;
      g.stroke();
      g.restore();
    }
    const id = f2.move;
    if (id < 0) return;
    const s = f2.moves[id], a = f2.frame - s.windup - 1;
    if (a < 0) return;
    const progress = unit((a + 1) / s.active);
    if (f2.role) {
      power(f2, x, y, a, progress);
      return;
    }
    g.save();
    g.translate(x, y - 37);
    g.globalAlpha = unit(1 - (a - s.active + 1) / 8);
    if (id === 5 /* Wave */) {
      g.scale(1, cfg.projection);
      g.rotate(f2.angle);
      g.translate(Math.min(1, progress * s.hits - f2.beat) * s.range - 98, 0);
      crescent(102, -1.02, 1.02, 26, s.color);
      g.scale(1, -1);
      crescent(89, -0.94, 0.94, 9, s.color);
    } else if (id === 6 /* Swallow */ || id === 13 /* Dash */ || id === 15 /* Counter */ || id === 8 /* Retreat */) {
      g.rotate(Math.atan2(Math.sin(f2.angle) * 0.7, Math.cos(f2.angle)));
      if (id === 8 /* Retreat */) g.scale(-1, 1);
      g.globalCompositeOperation = "lighter";
      for (let i = -4; i <= 4; i++) {
        const h = i * 6;
        line(-184 + Math.abs(h) * 3, h * 1.6, 105 - Math.abs(h) * 2, h * 0.24, i ? s.color + "9b" : c.white, i ? 1.5 : 4);
      }
      crescent(116, -1.38, 1.18, 14, s.color);
    } else if (id === 2 /* Lift */ || id === 7 /* Rise */ || id === 12 /* Dive */ || id === 3 /* Slam */) {
      g.scale(Math.cos(f2.angle) < 0 ? -1 : 1, 1);
      if (id === 12 /* Dive */ || id === 3 /* Slam */) g.scale(1, -1);
      g.translate(12, 12);
      g.rotate(-0.28);
      g.scale(1, 0.83);
      crescent(143, 0.51, -1.35 - progress * 1.3, 26, s.color);
    } else if (id !== 14 /* Storm */) {
      g.scale(1, 0.7);
      g.rotate(f2.angle + (id === 9 /* Finish */ ? f2.beat * 2 : 0));
      const arc = s.angle * Math.PI / 360;
      if (id === 1 /* Spin */ || id === 11 /* Sky2 */) g.scale(1, -1);
      crescent(s.range, -arc, arc * (0.16 + 0.84 * progress), id === 4 /* Heavy */ ? 37 : 19, s.color);
    }
    g.restore();
  }
  function blades(f2, x, y) {
    if (f2.role) return;
    const storm = f2.move === 14 /* Storm */;
    if (!storm && f2.move !== 9 /* Finish */) return;
    const s = f2.moves[f2.move], t = f2.frame - s.windup - 1;
    const radius = storm ? 256 : 175;
    const appear = unit(f2.frame / s.windup);
    g.save();
    g.translate(x, y - 53);
    g.scale(1, 0.74);
    g.globalCompositeOperation = "lighter";
    g.globalAlpha = appear * unit(1 - (t - s.active) / s.recovery);
    ellipse(0, 0, radius, radius, s.color + "66", 1);
    ellipse(0, 0, radius + 8, radius + 8, s.color + "38", 2);
    for (let i = 0; i < s.hits; i++) {
      g.save();
      g.rotate(tau * i / s.hits + f2.frame * 0.016);
      const progress = unit((t - i * s.active / s.hits) / 6);
      if (progress < 1) {
        g.translate(radius * (1.4 - 0.4 * appear - 2 * progress), 0);
        g.rotate(0.3 * (1 - appear));
        glow(0, 0, 46, s.color + "66");
        poly(s.color, -68, 0, 0, -6, 12, 0, 0, 6);
        poly(c.white, -68, 0, 0, -2, 9, 0);
        diamond(9, 0, 5, 16, c.light);
        line(9, 0, 29, 0, s.color, 4);
        diamond(30, 0, 5, 4, c.light);
        if (progress > 0) diamond(90, 0, 136, 3, s.color);
      }
      g.restore();
    }
    g.restore();
  }
  function effects(f2) {
    g.save();
    g.globalCompositeOperation = "lighter";
    for (const a of f2.impacts) if (a.age) {
      g.save();
      g.translate(a.x, a.y);
      if (a.ring) {
        const t = 1 - a.age / 22, r = a.size * (1 - (1 - t) ** 3);
        g.globalAlpha = (1 - t) ** 1.6;
        g.scale(1, 0.65);
        ellipse(0, 0, r, r, a.color, 7 * (1 - t) + 1);
        ellipse(0, 0, r * 0.83, r * 0.83, c.light, 2);
        for (let j = 0; j < 15; j++) {
          g.rotate(2.4);
          line(r * 0.3, 0, r * (0.8 + 0.2 * Math.sin(j)), 4, a.color, 2);
        }
      } else {
        const t = a.age / 12;
        g.rotate(a.angle);
        g.globalAlpha = t;
        const len = a.size * (1.42 - 0.45 * t);
        if (a.size < 150) glow(0, 0, 55, a.color + "88");
        diamond(0, 0, len, 8 * t, a.color);
        diamond(0, 0, len * 1.23, 2.8 * t, c.white);
        g.rotate(1.31);
        diamond(0, 0, len * 0.42, 3 * t, c.light);
        if (a.size < 150) ellipse(0, 0, 4 + 32 * (1 - t), 4 + 32 * (1 - t), c.white, t * 2);
      }
      g.restore();
    }
    for (const a of f2.sparks) if (a.age) {
      g.globalAlpha = Math.min(1, a.age / 10);
      if (a.shard) {
        g.save();
        g.translate(a.x, a.y);
        g.rotate(a.age * 0.19 + a.x);
        diamond(0, 0, 3, 9, a.color);
        g.restore();
      } else line(a.x, a.y, a.x - a.vx * 2.2, a.y - a.vy * 2.2, a.color, 1 + a.age * 0.09);
    }
    g.restore();
    if (f2.impact) {
      const t = 1 - f2.impact / 14, crash = f2.impactKind === "CRASH!";
      const tone = crash ? "#ffae21" : f2.impactKind === "AIR!" ? "#56eaff" : "#ffda58";
      g.save();
      g.translate(f2.impactX, f2.impactY);
      g.globalAlpha = Math.min(1, f2.impact / 6);
      g.rotate(-0.19);
      if (t < 0.55) {
        g.save();
        g.scale(1 + t, 1 + t);
        for (let i = 0; i < 11; i++) {
          g.rotate(tau / 11);
          const l = (i % 2 ? 44 : 64) * (crash ? 1.55 : 1);
          poly("#090a18", 9, -6, l + 8, 0, 10, 6);
          poly(tone, 8, -3, l, 0, 9, 4);
        }
        diamond(0, 0, 19, 24, "#fff5d8");
        g.restore();
      }
      g.translate(43, -78 - t * 33);
      g.transform(1, 0, -0.24, 1, 0, 0);
      g.font = "900 " + (crash ? 34 : 24) + "px Arial";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.lineWidth = 7;
      g.strokeStyle = "#0a0815";
      g.strokeText(f2.impactKind, 0, 2);
      g.fillStyle = tone;
      g.fillText(f2.impactKind, 0, 0);
      g.restore();
    }
    for (const n of f2.numbers) if (n.age) {
      g.globalAlpha = Math.min(1, n.age / 12);
      const t = 38 - n.age, size2 = (n.heavy ? 34 : 24) * (1 + 0.42 * Math.exp(-t * 0.19)), y = n.y - Math.sin(unit(t / 23) * Math.PI) * 17;
      const val = String(n.damage) + (n.crit ? "!" : "");
      g.save();
      g.translate(n.x, y);
      g.transform(1, 0, -0.22, 1, 0, 0);
      g.font = "900 " + size2 + "px Arial";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.strokeStyle = "#070817";
      g.lineWidth = 6;
      g.strokeText(val, 0, 1);
      label(val, 0, 0, size2, n.crit ? "#ffdb53" : n.heavy ? "#ffe1ad" : c.white, "center", "Arial", 900);
      g.restore();
    }
    g.globalAlpha = 1;
  }

  // src/ui/post.ts
  var number = (n) => String(n + 1).padStart(2, "0");
  var button = (act, label2, cls = "") => '<button data-do="' + act + '" class="' + cls + '">' + label2 + "</button>";
  function dusk(count) {
    const lights = Array.from({ length: 45 }, (_, n) => '<path stroke="#ffcf80" opacity="' + (0.19 + n % 4 * 0.11) + '" d="M' + (142 + n * 71 % 69 - 33) + " " + (89 + n * 1.6) + "h" + (2 + n % 11) + '"/>').join("");
    const stars = Array.from({ length: 55 }, (_, n) => '<circle cx="' + n * 223 % 355 + '" cy="' + n * 97 % 76 + '" r="' + (0.4 + n % 3 * 0.28) + '" fill="#ffe6bd" opacity=".66"/>').join("");
    return '<svg class="dusk" viewBox="0 0 360 168" aria-hidden="true"><defs><linearGradient id="night" x2="0" y2="1"><stop stop-color="#111e38"/><stop offset=".51" stop-color="#b47065"/><stop offset=".52" stop-color="#394055"/><stop offset="1" stop-color="#0b2033"/></linearGradient><radialGradient id="ember"><stop stop-color="#ffd580"/><stop offset="1" stop-color="#ffaf5800"/></radialGradient></defs><path fill="url(#night)" d="M0 0h360v168H0z"/>' + stars + '<circle cx="145" cy="69" r="64" fill="url(#ember)"/><circle cx="145" cy="69" r="22" fill="#ffe0a1"/>' + lights + '<path fill="#24283c" d="M0 54l22 4 15 11 18-7 25 10 23-4 50 19H0M360 45l-63 25-24-8-46 18-49 7h182"/><path fill="#111b30" d="M0 67L62 56l28 35 25 4H0M360 53l-45 19-64 13-38 11h147"/><path fill="#0e1626" d="M40 69l6-40h12l5 37M40 29l12-13 13 13z"/><path fill="#ffdc92" d="M47 31h10v7H47zM57 32l201 17v29L57 37z" opacity=".32"/><circle cx="53" cy="34" r="21" fill="url(#ember)"/><path fill="#13192a" d="M160 109h46l-10 7h-26zM182 108V75l-16 29zM185 83v21h14z"/><path fill="#080e1b" d="M360 110l-156 23v10h38v25h8v-25h58v25h52M258 132l7-31 7-5 7 6 6 27M287 130l4-35 9-6 9 9 8 30"/><g fill="#080e1b"><circle cx="272" cy="93" r="7"/><circle cx="300" cy="85" r="8"/></g><path d="M267 100l-28 13 21-2-20 10 31-9" fill="#9e4140"/>' + Array.from({ length: count }, (_, i) => '<circle cx="' + (14 + i * 19) + '" cy="' + (148 - i % 3 * 8) + '" r="12" fill="url(#ember)"/><circle cx="' + (14 + i * 19) + '" cy="' + (148 - i % 3 * 8) + '" r="2" fill="#ffe8a5"/>').join("") + "</svg>";
  }
  function inbox(d, index) {
    const { count, trust, items } = bond(d), l = letters[index], r = reply(d, index);
    const open = index < d.cleared, found = keeps(d, index), next = index === count;
    const relation = reply(d, 9) === 2 ? "挚友" : reply(d, 9) === 1 ? "相伴" : trust >= 50 ? "知己" : trust >= 20 ? "交心" : "故人";
    return '<div class="layout post"><section class="panel">' + dusk(count) + "<h3>江遥　<span>灯匠 · " + relation + "</span></h3><div>信任 " + trust + " / 100　 ·　 信物 " + items + ' / 10</div><div class="bar"><i style="width:' + trust + '%"></i></div><small>找回信物 +4　回信 +6 并获 3 星砂</small>' + ["20　启航护盾 +15% 生命", "50　初始药剂 +1", "80　初始职业资源 +35"].map((x, i) => '<small style="color:' + (trust >= 20 + i * 30 ? "#87f3cd" : "#9caabe") + '">' + (trust >= 20 + i * 30 ? "◆ " : "◇ ") + x + "</small>").join("") + '</section><section class="panel letters">' + letters.map((a, i) => button("letter" + i, number(i) + "　" + (i <= d.cleared ? a.subject : "未抵达") + (reply(d, i) ? "　✓" : i < d.cleared ? "　●" : ""), index === i ? "on" : "")).join("") + '</section><section class="panel paper list"><small>第三副碗筷　 /　 第 ' + number(index) + " 封　 ·　 " + missions[index][0] + "</small><h2>" + l.subject + "</h2>" + (index > d.cleared ? "<p>抵达本章后，江遥会托你寻找一件旧物。</p>" : open ? "<p>" + remembered(d, index) + l.scene + "</p>" : "<p>「七年前，末班船没靠岸。昨晚我听见水底的钟响了。要是你去，替我捎一样东西回来，好吗？」</p><p>主线　肃清八处战区，击败" + missions[index][3] + "后读信。</p>") + (index > d.cleared ? "" : found ? '<p class="memory">' + l.item + "　·　" + l.memory + "</p>" : '<p class="memory">寻物　' + l.item + "　 /　 清场后按 Y 前往" + sites[l.kind] + "，获得 5 星砂。</p>") + (r ? "<p>你说　「" + (r === 1 ? l.a : l.b) + "」<br>" + (r === 1 ? l.yes : l.no) + "</p>" + (index === 9 ? '<p class="memory">' + epilogue(d) + "</p>" : "") + (index < 9 ? button("letter" + (index + 1), "下一封　→") : "") : open && next ? "<small>回信后会记住你的选择</small>" + button("answer1", l.a) + button("answer2", l.b) : open ? button("letter" + count, "先回复第 " + number(count) + " 封信") : "") + (index <= d.cleared && (!found || !open) ? button("mapstory" + index, "前往 " + missions[index][0] + "　→") : "") + "</section></div>";
  }

  // src/rpg/save.ts
  function check(ok) {
    if (!ok) throw Error("存档格式无效");
  }
  function integer(x, max = Number.MAX_SAFE_INTEGER, min = 0) {
    check(Number.isSafeInteger(x) && x >= min && x <= max);
  }
  function gear(i) {
    integer(i.slot, 5);
    integer(i.base, 2);
    integer(i.quality, 3);
    integer(i.level, 30, 1);
    check(Array.isArray(i.mods) && i.mods.length === 2 * i.quality);
    integer(i.lock, i.mods.length - 1, -1);
    i.mods.forEach((m, index) => {
      integer(m.id, affixes.length - 1);
      integer(m.tier, 5, 1);
      integer(m.value, 500, 1);
      check(affixes[m.id].side === index % 2);
    });
  }
  function decode(raw, role) {
    check(raw.length < 2e5);
    const d = JSON.parse(raw);
    check(d.role === role);
    integer(d.level, 30, 1);
    integer(d.cleared, 10);
    integer(d.active, 1);
    integer(d.master, 5, -1);
    integer(d.xp);
    integer(d.depth);
    integer(d.gold);
    integer(d.pity, 3);
    integer(d.dust);
    check(!!d.records && typeof d.records === "object" && !Array.isArray(d.records));
    Object.values(d.records).forEach((v) => integer(v));
    check(Array.isArray(d.claimed) && new Set(d.claimed).size === d.claimed.length);
    d.claimed.forEach((n) => integer(n, tasks.length - 1));
    check(Array.isArray(d.profiles) && d.profiles.length === 2);
    check(Array.isArray(d.gear) && d.gear.length === 6 && Array.isArray(d.bag) && d.bag.length <= 60);
    d.bag.forEach(gear);
    d.gear.forEach((i, n) => {
      if (i !== null) {
        gear(i);
        check(i.slot === n);
      }
    });
    for (const p2 of d.profiles) {
      check(Array.isArray(p2.gems) && p2.gems.length === 16 && Array.isArray(p2.nodes));
      p2.gems.forEach((n, i) => {
        integer(n, gems.length - 1);
        check(!n || p2.gems.indexOf(n) === i && (i % 2 === 0 || d.level >= 5));
      });
      p2.nodes.forEach((n) => integer(n, 41));
      const reachable = new Set(p2.nodes.filter((n) => n % 7 === 0));
      for (const n of reachable) for (const a of adjacent(n)) if (p2.nodes.includes(a)) reachable.add(a);
      check(reachable.size === p2.nodes.length && p2.nodes.filter((n) => n % 7 === 6).length <= 2);
    }
    const j = new Journey(d);
    check(d.profiles.every((p2) => p2.nodes.length <= j.limit));
    return d;
  }

  // src/ui/camp.ts
  var root = document.getElementById("game");
  function resize() {
    root.style.transform = "scale(" + Math.min(innerWidth / 1280, innerHeight / 720) + ") translate(-50%,-50%)";
  }
  resize();
  window.addEventListener("resize", resize);
  var prefix = "riftEchoes.v2.";
  var tabs = ["航图", "天赋", "符印", "装备与锻造", "任务", "角色", "书信与羁绊"];
  var pinX = [94, 217, 340, 463, 586, 586, 463, 340, 217, 94];
  var pinY = [144, 190, 126, 179, 130, 289, 335, 277, 328, 280];
  var num = (n) => String(n).padStart(2, "0");
  var btn = (action, text, cls = "", disabled = false) => '<button data-do="' + action + '" class="' + cls + '" ' + (disabled ? "disabled" : "") + ">" + text + "</button>";
  var meter2 = (n, max) => '<div class="bar"><i style="width:' + Math.min(100, n / max * 100) + '%"></i></div>';
  function roleCard(id, gear2) {
    return layer(350, 330, () => {
      const color = classes[id].tint;
      g.fillStyle = "#080d1a";
      g.fillRect(0, 0, 350, 330);
      glow(176, 145, 255, color + "ae");
      for (let n = 0; n < 107; n++) diamond(n * 599 % 350, n * 857 % 242, 1, n % 4 === 1 ? 2 : 1, "#fff0da88");
      ellipse(174, 132, 93, 93, color + "aa");
      for (const r of [99, 114, 127]) ellipse(174, 132, r, r, "#ffdb9380", 1);
      for (let i = 0; i < 72; i++) {
        const a = i * tau / 72, c2 = Math.cos(a), s = Math.sin(a), r = i % 6 ? 119 : 136;
        line(174 + c2 * 114, 132 + s * 114, 174 + c2 * r, 132 + s * r, "#ffda9199", i % 6 ? 1 : 2);
      }
      for (let j = 0; j < 2; j++) for (let i = 0; i < 25; i++) {
        const x = i * 16 - 10, h = (i * 97 + id * 17 + j * 71) % 63 + Math.abs(x - 175) * 0.36 - j * 42;
        const y = 238 - h;
        g.fillStyle = j ? "#090e1d" : "#162035";
        g.fillRect(x, y, 19, 250);
        g.beginPath();
        g.moveTo(x - 1, y);
        g.lineTo(x + 10, y - 17 - (i % 5 ? 0 : 55));
        g.lineTo(x + 20, y);
        g.fill();
        for (let m = 0; m < 5; m++) if ((i * 33 + m * 5) % 7 < 4) {
          g.fillStyle = "#f8c0839a";
          g.fillRect(x + 6, y + 6 + m * 10, 2, 4);
        }
      }
      g.fillStyle = "#07111e";
      g.fillRect(0, 234, 350, 96);
      for (let i = 0; i < 160; i++) line(i * 127 % 350, 234 + i % 96, i * 127 % 350 + i % 25, 234 + i % 96, color + "44");
      glow(176, 210, 147, color + "72");
      const pose = new Motion();
      pose.turn = [0.79, 0.48, 0.5][id];
      pose.flow = 0.74;
      pose.phase = 1.4;
      pose.weight = 0.22;
      hero(164, 413, 1, 0, 2.78, false, void 0, 21, id, gear2, pose);
      for (let i = 0; i < 44; i++) diamond(i * 263 % 350, 150 + i * 931 % 171, i % 3 * 0.76, i % 3 * 2, "#ffe3a3cc");
      const fade = g.createLinearGradient(0, 205, 0, 330);
      fade.addColorStop(0, "#080d1600");
      fade.addColorStop(1, "#080d16");
      g.fillStyle = fade;
      g.fillRect(0, 205, 350, 125);
    });
  }
  function chart() {
    return layer(720, 478, () => {
      for (let i = 0; i < 275; i++) ellipse(i * 1753 % 720, i * 1861 % 478, i % 3 === 0 ? 1.1 : 0.5, 0.8, "#aac8ff7a");
      for (let i = 1; i < 7; i++) ellipse(342, 235, i * 56, i * 36, "#776bb13b", 1);
      for (let i = 1; i < 10; i++) {
        line(pinX[i - 1], pinY[i - 1], pinX[i], pinY[i], "#b9986880", 2);
      }
      for (let i = 0; i < 10; i++) glow(pinX[i], pinY[i] - 9, 54, "#77b4ff35");
    });
  }
  var Camp = class {
    constructor() {
      this.saves = [null, null, null];
      this.page = -1;
      this.run = new Journey(fresh(0));
      this.msg = "";
      this.warning = "";
      this.selected = 0;
      this.mod = 0;
      this.node = 0;
      this.socket = 0;
      this.focus = "role0";
      this.go = () => {
      };
      this.result = null;
      this.letter = 0;
      this.preview = 0;
      this.previewFrame = 0;
      for (let i = 0; i < 3; i++) try {
        const raw = localStorage.getItem(prefix + i);
        if (raw) this.saves[i] = decode(raw, i);
      } catch {
        this.warning = "本地存档无法读取，请从角色页导入备份";
        try {
          const old = localStorage.getItem(prefix + i);
          if (old) localStorage.setItem(prefix + i + ".backup", old);
        } catch {
        }
      }
      root.onclick = (e) => {
        const a = e.target.closest("button");
        if (a?.dataset.do) {
          unlock();
          this.act(a.dataset.do);
        }
      };
      this.render();
    }
    get open() {
      return !root.hidden;
    }
    get d() {
      return this.run.data;
    }
    animate() {
      if (this.page !== 3 || !this.open || !this.mannequin) return;
      const t = this.previewFrame++, f2 = this.mannequin, d = this.d, color = classes[d.role].tint;
      if (t % 2) return;
      const pose = new Motion();
      pose.clock = t;
      pose.turn = 0.54;
      if (this.preview === 1) {
        pose.weight = 1;
        pose.phase = t * 0.24;
        pose.flow = 0.56;
        pose.turn = 1.04;
      }
      if (this.preview === 2) {
        const move2 = [4, 5, 6][d.role], s = f2.moves[move2];
        f2.frame = Math.floor(t % 112 * 0.5);
        f2.move = f2.frame < s.windup + s.active + s.recovery ? move2 : -1;
      } else f2.move = -1;
      const ctx4 = root.querySelector("canvas").getContext("2d");
      ctx4.clearRect(0, 0, 232, 208);
      ctx4.drawImage(layer(232, 208, () => {
        glow(110, 102, 106, color + "40");
        ellipse(98, 181, 68, 11, color + "66", 2);
        hero(98, 179, 1, 0, [1.18, 1.06, 0.85][this.preview], false, f2, t, d.role, d.gear, pose);
      }), 0, 0);
    }
    save() {
      this.saves[this.d.role] = this.d;
      try {
        localStorage.setItem(prefix + this.d.role, JSON.stringify(this.d));
      } catch {
        this.warning = "本地保存失败，关闭前请导出存档";
      }
    }
    finish(f2) {
      this.result = f2;
      this.save();
      this.page = 6;
      this.focus = "camp";
      this.msg = "";
      this.selected = this.mod = 0;
      this.render();
    }
    key(e) {
      if (!this.open) return false;
      if (e.type !== "keydown" || e.altKey || e.metaKey || e.ctrlKey) return true;
      const code = e.code;
      if (code === "Tab") return true;
      e.preventDefault();
      const focused = document.activeElement;
      if (code === "Enter" || code === "Space") {
        if (!e.repeat) focused?.click();
        return true;
      }
      if (code === "Escape") {
        this.act(this.page === -1 ? "" : this.page === 0 ? "roles" : "camp");
        return true;
      }
      const hot = ["KeyM", "KeyT", "KeyG", "KeyI", "KeyL", "KeyC", "KeyN"].indexOf(code);
      if (hot >= 0 && this.page >= 0) {
        this.act("tab" + hot);
        return true;
      }
      if (!code.startsWith("Arrow")) return true;
      const pos = focused.getBoundingClientRect();
      const dx = +(code === "ArrowRight") - +(code === "ArrowLeft"), dy = +(code === "ArrowDown") - +(code === "ArrowUp");
      let best = Infinity, target;
      root.querySelectorAll("button:not(:disabled)").forEach((b) => {
        const r = b.getBoundingClientRect(), x = r.left - pos.left + (r.width - pos.width) / 2, y = r.top - pos.top + (r.height - pos.height) / 2;
        const forward = x * dx + y * dy, score = forward + Math.abs(dx * y - dy * x) * 3;
        if (forward > 2 && score < best) {
          best = score;
          target = b;
        }
      });
      target?.focus();
      return true;
    }
    get item() {
      return this.selected < 0 ? this.d.gear[-1 - this.selected] : this.d.bag[this.selected];
    }
    act(a) {
      const j = this.run, d = this.d, n = Number(a.match(/-?\d+$/)?.[0] ?? 0), op = a.replace(/-?\d+$/, "");
      this.msg = "";
      this.focus = a;
      switch (op) {
        case "role":
          this.run = new Journey(this.saves[n] ?? fresh(n));
          this.page = 0;
          this.selected = this.mod = this.socket = this.node = 0;
          this.focus = "launch";
          break;
        case "roles":
          this.page = -1;
          this.focus = "role" + d.role;
          break;
        case "pose":
          this.preview = (this.preview + 1) % 3;
          break;
        case "tab":
          this.page = n === 6 ? 7 : n;
          if (n === 6) {
            this.letter = Math.min(9, bond(d).count);
            this.focus = "letter" + this.letter;
          }
          break;
        case "letter":
          this.letter = n;
          this.page = 7;
          break;
        case "mapstory":
          if (n <= d.cleared) {
            this.page = 0;
            j.tier = n + 1;
            j.endless = false;
            this.focus = "launch";
          }
          break;
        case "answer":
          if (answer(d, this.letter, n)) {
            this.msg = "江遥收下了你的回信　 ·　 信任 +6　星砂 +3";
            this.focus = "letter" + this.letter;
          }
          break;
        case "camp":
          this.page = 0;
          this.focus = "launch";
          break;
        case "map":
          j.endless = n > 10;
          j.tier = n;
          this.focus = "launch";
          break;
        case "risk":
          j.risk ^= 1 << n - 1;
          this.msg = hazards[n][1] + "　·　叠满四条，领主额外掉落传奇";
          break;
        case "launch":
          if (j.tier > Math.min(10, d.cleared + 1) && !(d.cleared === 10 && j.tier <= 11 + d.depth)) return;
          this.save();
          root.hidden = true;
          this.result = null;
          this.go(j);
          return;
        case "spec":
          d.active = n;
          j.refresh();
          break;
        case "master":
          if (d.cleared >= 1) {
            d.master = n;
            j.refresh();
          }
          break;
        case "node":
          this.node = n;
          break;
        case "toggle":
          this.msg = j.toggle(this.node);
          this.focus = "node" + this.node;
          break;
        case "reset":
          j.spec.nodes = [];
          j.refresh();
          break;
        case "socket":
          this.socket = n;
          break;
        case "gem":
          this.msg = j.socket(this.socket, n);
          break;
        case "item":
          this.selected = n;
          this.mod = 0;
          break;
        case "mod":
          this.mod = n;
          break;
        case "unequip":
          if (this.selected < 0 && this.item) {
            if (d.bag.length >= 60) this.msg = "背包已满";
            else {
              d.bag.unshift(this.item);
              d.gear[-1 - this.selected] = null;
              this.selected = this.mod = 0;
              j.refresh();
              this.focus = "item0";
            }
          }
          break;
        case "equip":
          j.equip(this.selected);
          this.selected = this.mod = 0;
          this.focus = "item0";
          break;
        case "sell":
          if (this.item && this.item.lock < 0 && this.selected >= 0) {
            if (this.item.quality >= 2 && !confirm("分解" + nameOf(this.item) + "？此操作无法撤销。")) return;
            j.recycle(this.selected);
            this.selected = this.mod = 0;
            this.focus = "item0";
          }
          break;
        case "craft":
          if (this.item) this.msg = j.craft(this.item, n, this.mod);
          break;
        case "claim":
          j.claim(n);
          this.msg = "委托已结算，获得天赋点、经验、金币和星砂";
          break;
        case "export": {
          const url = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: "application/json" }));
          const link = document.createElement("a");
          link.href = url;
          link.download = "裂隙回响-" + classes[d.role].name + ".json";
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1e3);
          break;
        }
        case "restore":
          this.restore();
          return;
      }
      if (this.page === 0 && this.result) {
        this.result = null;
      }
      if (this.page >= 0) this.save();
      this.render();
    }
    restore() {
      const input2 = document.createElement("input");
      input2.type = "file";
      input2.accept = ".json";
      input2.onchange = async () => {
        try {
          const file = input2.files?.[0];
          if (!file || file.size > 2e5) throw Error();
          const data = decode(await file.text(), this.d.role);
          const j = new Journey(data);
          j.moves();
          if (!confirm("以导入文件覆盖当前职业存档？")) return;
          this.run = j;
          this.selected = 0;
          this.page = 0;
          this.save();
          this.msg = "已还原";
        } catch {
          this.msg = "导入失败，请选择本职业的存档文件";
        }
        this.render();
      };
      input2.click();
    }
    render() {
      root.hidden = false;
      const j = this.run, d = this.d, role = classes[d.role];
      root.className = this.page < 0 ? "start" : "";
      root.style.setProperty("--accent", role.tint);
      if (this.page === -1) {
        root.innerHTML = '<div class="eyebrow">◆　 R I F T　 E C H O E S　 ·　 失 名 之 海　 ◆</div><h1 style="margin-top:15px">裂隙回响</h1><div class="cards">' + classes.map((r, i) => {
          const save = this.saves[i];
          return btn("role" + i, '<canvas></canvas><small class="archetype">' + ["I　 /　 近战 · 空中追斩", "II　 /　 远程 · 元素引爆", "III　 /　 重甲 · 格挡反击"][i] + "</small><h2>" + r.name + "</h2><p>" + r.intro + "</p><b>" + (save ? "继续旅程 · Lv." + save.level + " / 已通关 " + save.cleared + " 章" : "开启旅程　→") + "</b>");
        }).join("") + "</div><p>第三人称 3D　 ·　 截潮　 ·　 每个职业独立存档　 ·　 ← → 选择　 Enter 确认</p><small>" + this.warning + "</small>";
        root.querySelectorAll("canvas").forEach((el, i) => {
          el.width = 350;
          el.height = 330;
          el.getContext("2d").drawImage(roleCard(i, this.saves[i]?.gear), 0, 0);
          const style = el.parentElement.style;
          style.setProperty("--col", classes[i].tint);
          style.setProperty("--a", classes[i].tint + "32");
        });
      } else {
        const ready = tasks.filter((t, i) => !d.claimed.includes(i) && d.records[t[2]] >= t[3]).length;
        const content = [this.map, this.tree, this.gems, this.bag, this.quests, this.character, this.summary, this.post][this.page].call(this);
        root.innerHTML = '<header><div class="row"><h2>' + role.name + "</h2><strong>Lv. " + d.level + '</strong><div style="width:145px"><small>' + (d.level === 30 ? "满级" : d.xp + " / " + needed(d.level) + " 经验") + "</small>" + meter2(d.xp, needed(d.level)) + '</div></div><div class="row"><b>金币　' + d.gold + "　</b><strong>星砂　" + d.dust + "　</strong>" + btn("roles", "切换角色") + "</div></header><nav>" + tabs.map((t, i) => btn("tab" + i, t + " " + ["M", "T", "G", "I", "L", "C", "N"][i] + (i === 1 && j.free ? " · " + j.free : i === 4 && ready ? " · " + ready : i === 6 && d.cleared > bond(d).count ? " ●" : ""), this.page === (i === 6 ? 7 : i) ? "on" : "")).join("") + "</nav>" + content + '<footer><span id="toast">' + (this.msg || this.warning || "方向键 / Tab 选择　 ·　 Enter 确认　 ·　 Esc 返回") + '</span><div class="row">' + (this.page === 0 ? "<small>回响营地　 /　 进度自动保存</small>" : btn("camp", "返回航图")) + "</div></footer>";
        if (this.page === 0) root.querySelector("canvas").getContext("2d").drawImage(chart(), 0, 0);
        if (this.page === 0) {
          const row = root.querySelector("#lineup"), ctx4 = row.getContext("2d");
          for (let i = 0; i < 4; i++) {
            const s = i === 3 ? 0.69 : 0.51;
            ctx4.drawImage(monster((j.tier - 1) % 10, i), 50 + 100 * i - 100 * s, 60 - 110 * s, s * 200, s * 180);
          }
        }
        if (this.page === 3) {
          this.mannequin = new Fight(new Player(), j, 3);
          this.previewFrame = 0;
          this.animate();
        }
      }
      const focus = root.querySelector('[data-do="' + this.focus + '"]:not(:disabled)') ?? root.querySelector("button:not(:disabled)");
      focus?.focus({ preventScroll: true });
      focus?.scrollIntoView({ block: "nearest" });
    }
    map() {
      const j = this.run, d = this.d, m = j.endless ? ["无尽深海", "回声未息", "深入海床。每深入一层，敌人都会变强，装备以最高档位掉落。", "深海守望者"] : missions[j.tier - 1];
      const pack2 = foes[(j.tier - 1) % 10];
      return '<div class="layout"><div class="panel map"><canvas width="720" height="478"></canvas><div class="row spread"><h3>失名之海</h3><span class="eyebrow">' + num(d.cleared) + " / 10</span></div>" + missions.map((m2, i) => btn("map" + (i + 1), "<i><span>" + (i < d.cleared ? "✓" : num(i + 1)) + "</span></i>" + m2[0], "pin " + (i === j.tier - 1 ? "on" : ""), i > d.cleared).replace("<button", '<button style="left:' + (pinX[i] - 54) + "px;top:" + (pinY[i] - 31) + 'px"')).join("") + '<div class="row push spread">' + btn("tab6", d.cleared > bond(d).count ? "江遥有新信　·　回信 →" : j.endless ? "江遥的信　·　信任 " + bond(d).trust : "江遥　·　" + (keeps(d, j.tier - 1) ? "已寻回 " : "寻物 ") + letters[j.tier - 1].item + "　 N", "postlink") + btn("map" + (d.depth + 11), d.cleared === 10 ? "深海 " + (d.depth + 1) + " 层" : "通关解锁深海", j.endless ? "on" : "", d.cleared < 10) + '</div></div><div class="panel dossier"><div class="eyebrow">' + (j.endless ? "深海 " + (j.tier - 10) : "第 " + num(j.tier) + " 章") + "　 /　" + m[0] + "</div><h2>" + m[1] + "</h2><p>" + m[2] + '</p><canvas width="400" height="92" id="lineup"></canvas><div class="roster">' + [...pack2.names, m[3]].map((n) => "<b>" + n + "</b>").join("") + '</div><small style="color:' + pack2.color + '">' + pack2.signature + " · " + pack2.hint + "</small><small>物品等级 " + j.ilvl + " ± 2　 ·　 " + (j.tier > d.cleared ? "首通必出传奇" : "首领保底稀有") + '</small><hr><div class="risks">' + hazards.slice(1).map(([name, desc], i) => btn("risk" + (i + 1), name, j.hazard(i + 1) ? "on" : "").replace("<button", '<button title="' + desc + '"')).join("") + "</div><small>词缀可叠加　 ·　 寻宝 +" + j.reward + "%　 ·　 四条额外掉传奇</small>" + btn("launch", "进入裂隙　·　3D　→", "cta push") + "</div></div>";
    }
    presets() {
      return '<div class="row"><small>配置</small>' + ["一", "二"].map((n, i) => btn("spec" + i, n, this.d.active === i ? "on" : "")).join("") + "<small>天赋和符印独立，装备与专精共享</small></div>";
    }
    tree() {
      const j = this.run, d = this.d, id = this.node, n = nodeInfo(id), lit = j.spec.nodes.includes(id);
      const paths = classes[d.role].paths;
      return '<div class="layout"><div class="panel"><div class="row spread"><h3>星脉　 ·　 可用 ' + j.free + " / " + j.limit + "</h3>" + btn("reset", "免费重置") + '</div><div class="stack" style="gap:12px">' + routes.map((row, i) => '<div class="row"><b style="width:46px">' + row[0] + "</b>" + Array.from({ length: 7 }, (_, k2) => {
        const z = i * 7 + k2, lit2 = j.spec.nodes.includes(z), link = !k2 || adjacent(z).some((x) => j.spec.nodes.includes(x));
        return btn("node" + z, (k2 === 6 ? "◇ " : "") + nodeInfo(z).name, "node " + (lit2 ? "lit" : link ? "link" : "") + (z === id ? " on" : "") + (i && (k2 === 2 || k2 === 4) ? " bridge" : ""));
      }).join("") + "</div>").join("") + "</div>" + this.presets() + '</div><div class="panel"><h3>' + routes[Math.floor(id / 7)][0] + "　/　" + n.name + "</h3><strong>" + n.desc + "</strong><small>从左侧向右点亮，可跨竖线转支。末列基石限选两枚。</small>" + btn("toggle", lit ? "退还此点" : "投入 1 点", "cta") + "<hr><b>职业专精　" + (d.cleared ? "免费切换" : "首章通关解锁") + '</b><div class="specs">' + paths.map((p2, i) => btn("master" + i, p2[0], d.master === i ? "on" : "", !d.cleared)).join("") + '</div><div class="list">' + [...paths].sort((a, b) => Number(b === paths[d.master]) - Number(a === paths[d.master])).map((p2, i) => '<p style="font-size:14px"><b>' + p2[0] + "</b>　" + p2[1] + "</p>").join("") + "</div></div></div>";
    }
    gems() {
      const j = this.run;
      return '<div class="layout" style="grid-template-columns:1fr 1.5fr"><div class="panel"><h3>辅助符印</h3><div class="list stack sockets">' + tags.map((t, i) => '<div class="row"><b style="width:65px">' + t + "</b>" + [i * 2, i * 2 + 1].map((k2) => btn("socket" + k2, k2 % 2 && this.d.level < 5 ? "5 级开放" : gems[j.spec.gems[k2]][0], "fill " + (this.socket === k2 ? "on" : ""), !!(k2 % 2 && this.d.level < 5))).join("") + "</div>").join("") + "</div>" + this.presets() + '</div><div class="panel"><h3>' + tags[Math.floor(this.socket / 2)] + "　/　第 " + (1 + this.socket % 2) + ' 孔</h3><p>选择左侧插孔，再装入一枚符印。每套配置中同名符印只能使用一次。</p><div class="grid list stamps" style="grid-template-columns:1fr 1fr">' + gems.map((g2, i) => btn("gem" + i, "<b>" + g2[0] + "</b> " + (i && j.spec.gems.includes(i) ? "· " + tags[Math.floor(j.spec.gems.indexOf(i) / 2)] : "") + "<br><small>" + g2[1] + "</small>", "cell " + (j.spec.gems[this.socket] === i ? "on" : ""))).join("") + "</div></div></div>";
    }
    bag() {
      const d = this.d, item = this.item;
      const cell = (v, i) => btn("item" + i, v ? "<em>" + slots[v.slot] + " · " + v.level + '</em><span style="color:' + colors[v.quality] + '">' + (v.lock >= 0 ? "◆ " : "") + nameOf(v) + "</span>" : slots[-i - 1] + "　—", "cell " + (this.selected === i ? "on" : ""), !v);
      let info = "<p>选择左侧装备查看详情。穿戴后外观同步到实战，职业招式保持不变。</p>";
      if (item) {
        const old = d.gear[item.slot], base2 = baseRoll(item);
        const sum = (i, key) => i ? (baseRoll(i).stat === key ? baseRoll(i).value : 0) + i.mods.reduce((n, m) => n + (affixes[m.id].stat === key ? m.value : 0) + (bonus(m).stat === key ? bonus(m).value : 0), 0) + (key === "攻击" && !i.slot ? i.level : 0) : 0;
        const delta = (key) => {
          const n = sum(item, key) - sum(old, key);
          return n ? '<span class="delta" style="color:' + (n > 0 ? "#72ffc7" : "#ff8484") + '">' + key + (n > 0 ? " +" : " ") + n + (valueText(key, n).endsWith("%") ? "%" : "") + "</span>" : "";
        };
        const keys2 = /* @__PURE__ */ new Set([base2.stat, "攻击", ...item.mods.map((m) => affixes[m.id].stat)]);
        if (old) {
          keys2.add(baseRoll(old).stat);
          old.mods.forEach((m) => keys2.add(affixes[m.id].stat));
        }
        for (const m of [...item.mods, ...old?.mods || []]) if (bonus(m).stat) keys2.add(bonus(m).stat);
        info = '<div class="row spread"><h3 style="color:' + colors[item.quality] + '">' + nameOf(item) + "</h3><small>" + rarities[item.quality] + "　Lv." + item.level + "</small></div><strong>" + slots[item.slot] + "　" + valueText(base2.stat, base2.value) + (item.slot ? "" : "　攻击 +" + item.level) + "</strong>" + (item.quality === 3 ? "<b>" + legends[item.slot][1] + "</b>" : "") + '<div class="stack" style="gap:4px">' + item.mods.map((m, i) => btn("mod" + i, "<small>" + (i % 2 ? "后" : "前") + " · T" + m.tier + "</small> " + affixes[m.id].name + "　+" + m.value + (valueText(affixes[m.id].stat, m.value).endsWith("%") ? "%" : "") + (bonus(m).stat ? "　" + valueText(bonus(m).stat, bonus(m).value) : "") + (item.lock === i ? "　◆ 锁定" : ""), "mod " + (i === this.mod ? "on" : ""))).join("") + "</div>" + (this.selected >= 0 ? '<div class="row wrap"><small>对比 ' + (old ? nameOf(old) : "空槽") + "</small>" + Array.from(keys2).map(delta).join("") + '</div><div class="row">' + btn("equip", "穿戴", "cta fill") + btn("sell", "分解 +" + price(item) + " 金 / " + (1 + item.quality) + " 砂", "", item.lock >= 0) + "</div>" : btn("unequip", "卸下装备", "cell")) + '<div class="row push">' + [0, 1, 2].map((i) => btn("craft" + i, i === 2 && item.lock === this.mod ? "解锁" : ["重铸", "升阶", "锁定"][i] + "<br><small>" + [12, 25, 18][i] * item.level + " 金 / " + [1, 3, 1][i] + " 砂</small>", "cell fill", i === 1 ? item.quality >= 2 : !item.mods.length)).join("") + "</div>";
      }
      return '<div class="layout" style="grid-template-columns:1.18fr 1fr"><div class="panel"><div class="row spread"><h3>穿戴中</h3>' + btn("pose", "动作预览　" + ["待机", "奔跑", "出招"][this.preview] + " ›", "cell") + '</div><div class="row"><canvas width="232" height="208" style="width:216px;height:194px"></canvas><div class="grid fill" style="grid-template-columns:1fr 1fr">' + d.gear.map((v, i) => cell(v, -1 - i)).join("") + '</div></div><div class="row spread"><h3>背包　' + d.bag.length + ' / 60</h3><small>满包自动分解低价值未锁装备</small></div><div class="grid list" style="grid-template-columns:1fr 1fr">' + d.bag.map(cell).join("") + '</div></div><div class="panel list details" style="gap:8px;padding:16px">' + info + "</div></div>";
    }
    post() {
      return inbox(this.d, this.letter);
    }
    quests() {
      const d = this.d;
      return '<div class="panel" style="height:480px"><div class="row spread"><h3>任务簿</h3>' + btn("mapstory" + Math.min(9, d.cleared), d.cleared === 10 ? "主线已完成" : "主线　" + missions[d.cleared][1] + " · 击败" + missions[d.cleared][3]) + btn("tab6", "江遥的信物　" + bond(d).items + "/10") + '<small>以下委托各奖励 1 天赋点、4 星砂与经验</small></div><div class="grid list" style="grid-template-columns:repeat(3,1fr)">' + tasks.map(([name, desc, key, total, gold8], i) => {
        const have = Math.min(total, d.records[key] || 0), done = d.claimed.includes(i);
        return '<div class="task"><div class="row spread"><b>' + name + "</b><small>" + have + " / " + total + "</small></div><p>" + desc + "</p>" + meter2(have, total) + '<div class="row spread" style="margin-top:10px"><small>' + gold8 + " 金币</small>" + btn("claim" + i, done ? "已交付" : have === total ? "领取" : "进行中", "cell", done || have < total) + "</div></div>";
      }).join("") + "</div></div>";
    }
    character() {
      const j = this.run, d = this.d, r = classes[d.role];
      return '<div class="layout"><div class="panel"><h3>战斗属性</h3><p>攻击 ' + j.power + "　生命 " + j.hp + '　基础暴击率 5%　暴击伤害基础 150%</p><div class="grid list" style="grid-template-columns:repeat(3,1fr)">' + Object.keys(j.stats).map((k2) => '<span class="task" style="padding:7px;color:' + (j.stats[k2] ? r.tint : "#9ba5bd") + '">' + valueText(k2, j.stats[k2]) + "</span>").join("") + '</div></div><div class="panel"><h3>' + r.name + "　/　" + (r.paths[d.master]?.[0] ?? "未专精") + "</h3><p>" + r.intro + "</p><p>" + (r.paths[d.master]?.[1] ?? "完成第一章后，可在天赋页免费切换专精。") + '</p><hr><small>装备和天赋的同类增益相加，符印独立乘算。伤害加成以百分比显示。切换职业保留各自进度。</small><div class="row push">' + btn("export", "导出存档") + btn("restore", "导入存档") + "</div></div></div>";
    }
    summary() {
      const f2 = this.result, j = f2.j, won = j.finished;
      return '<div class="layout" style="grid-template-columns:1fr 1fr"><div class="panel dossier"><div class="eyebrow">R I F T　/　' + num(j.tier) + "</div><h2>" + (won ? j.tier === 10 ? "终章 · 失名之海" : "航线已清除" : f2.hp ? "提前返航" : "潮水淹没了航迹") + "</h2><p>" + (won ? j.tier === 10 ? ending : j.tier === 1 ? "第一盏航灯重新亮起。职业专精现已解锁，前往天赋页选择你的道路。" : "海图上又出现了一条银线。回到营地整备，继续航行。" : "已保留本场经验、装备和金币。穿戴战利品、分配天赋后可再次挑战。") + "</p>" + (!j.endless ? '<div class="afterword"><small>灯匠 · 江遥</small><p>' + (won ? letters[j.tier - 1].scene : f2.hp ? "「回来就好。明天潮水还会再涨。你想先拆信，还是喝口汤？」" : "「我把灯芯剪短了半寸。这样烧得久些，你走得再慢，也能看见岸。」") + "</p>" + btn("tab6", won ? "去读信与回信　N" : "看看江遥的信　N") + "</div>" : "") + "<hr><p>击破 " + f2.kills + "　最高 " + f2.best + " 连击　用时 " + Math.round(j.frames / 60) + " 秒<br>金币 +" + j.earned + "　自动分解 " + j.sold + ' 件</p><div class="row push">' + btn("camp", "返回航图", "cta") + btn("tab3", "整理装备") + btn("tab1", "天赋 +" + j.free) + '</div></div><div class="panel"><h3>战利品　' + j.loot.length + '</h3><div class="list stack">' + j.loot.map((i) => '<div class="row spread"><span style="color:' + colors[i.quality] + '">' + rarities[i.quality] + " · " + nameOf(i) + "</span><small>" + slots[i.slot] + "　Lv." + i.level + "</small></div>").join("") + "</div></div></div>";
    }
  };

  // src/render/galleries.ts
  var dark = "#090d1e";
  var gold7 = "#ffd06a";
  function slab(a, d, t, px, py, z, tiles) {
    const high = d.z === 168, land = a.land, color = high ? gold7 : land.tone;
    const x = d.x - d.w, y = (d.y - d.h) * 0.7 - d.z, w = d.w * 2, h = d.h * 1.4;
    g.save();
    g.translate(x, y);
    const near = px > x - 50 && px < x + w + 50 && py - z > y - 40 && py - z < y + h + 132;
    if (z < d.z - 12) g.globalAlpha = near ? 0.21 : d.span ? 0.71 : 0.86;
    const box = (u, v, b, k2, c2) => {
      g.fillStyle = c2;
      g.fillRect(u, v, b, k2);
    };
    if (!d.span) for (const u of [14, w - 14]) {
      box(u - 10, h, 20, d.z, dark);
      box(u - 6, h, 7, d.z, land.edge);
      box(u - 12, h + d.z - 10, 24, 10, dark);
      line(u - 6, h + 21, u - 6, h + d.z - 17, color + "88", 2);
      line(u, h + 46, u + (u < 30 ? 27 : -27), h + 10, dark, 9);
    }
    box(0, 18, w, h + 5, dark);
    box(1, h + 5, w - 2, 14, land.edge);
    box(0, h + 6, w, 13, "#1115299a");
    for (let u = 15; u < w; u += 39) diamond(u, h + 12, 3, 3, color);
    box(-3, -3, w + 6, h + 6, dark);
    box(0, 0, w, h, land.ground);
    g.save();
    g.beginPath();
    g.rect(0, 0, w, h);
    g.clip();
    for (let i = 0; i < w; i += 100) for (let j = 0; j < h; j += 70)
      g.drawImage(tiles[8 + (i + j + a.seed & 7)], i, j);
    g.restore();
    const horizontal = w > h;
    const long = horizontal ? w : h, short = horizontal ? h : w;
    g.save();
    if (!horizontal) g.transform(0, 1, 1, 0, 0, 0);
    for (let i = 0; i < long; i += 52) {
      const size2 = Math.min(50, long - i);
      box(i, 0, size2, short, i % 104 === 0 ? "#ffffff12" : "#06082133");
      line(i, 0, i, short, "#0808189a", 2);
      line(i + 3, 0, i + 3, short, land.edge + "69", 1);
      for (const u of [13, short - 13]) ellipse(i + 6, u, 1.8, 1.8, dark);
    }
    for (const y2 of [0, short - 6]) {
      box(0, y2, long, 6, dark);
      box(0, y2 + 1, long, 2, color);
    }
    if (d.span) {
      box(0, short / 2 - 14, long, 28, "#0909196b");
      for (let u = 50; u < long; u += 104) {
        const v = short / 2;
        line(u - 8, v - 6, u, v, color, 3);
        line(u, v, u - 8, v + 6, color, 3);
        line(u + 25, v - 6, u + 17, v, color, 3);
        line(u + 17, v, u + 25, v + 6, color, 3);
      }
    } else {
      for (const u of [7, long - 7]) box(u, 0, 3, short, land.edge);
      for (let i = 0; i < 3; i++) diamond(long / 2 - 17 + i * 17, short / 2, i === 1 ? 7 : 3, i === 1 ? 11 : 6, color + "b2");
    }
    g.restore();
    if (!d.span) {
      for (const u of [7, w - 7]) {
        box(u - 6, -22, 12, 24, dark);
        box(u - 4, -17, 8, 14, land.edge);
        glow(u, -20, 24, color + "91");
        diamond(u, -21, 5, 10, color);
      }
      line(5, -7, w - 5, -7, dark, 4);
      line(5, -8, w - 5, -8, land.edge, 2);
      if (high && Math.abs(d.x - px) < 700 && Math.abs(d.y - py / 0.7) < 820) {
        const locked = a.active !== null;
        label(locked ? "清场开启" : "云桥  III", w / 2, 20 + 2 * Math.sin(t * 0.04), 14, locked ? "#ffd5bb" : gold7);
      }
    }
    g.restore();
  }
  function galleries(a, cx, cy, t, x, y, z, tiles) {
    const decks = a.terraces.decks.filter((d) => Math.abs(d.x - cx - 640) < d.w + 1e3 && Math.abs(d.y * 0.7 - cy - 360) < d.h * 0.7 + 760);
    for (const d of decks) {
      g.fillStyle = "#06061947";
      g.fillRect(d.x - d.w - 8, (d.y - d.h) * 0.7 + 7, d.w * 2 + 16, d.h * 1.4 + 12);
    }
    for (const d of decks) slab(a, d, t, x, y, z, tiles);
    const pad = decks.find((d) => !d.span && d.z === 168 && Math.abs(d.x - x) < 665 && Math.abs(d.y * 0.7 - y) < 395);
    if (pad && z < 165) {
      const u = pad.x, v = pad.y * 0.7 - (z < 83 ? 0 : 84);
      const color = z < 83 ? a.land.tone : gold7;
      ellipse(u, v, 40, 16, dark);
      ellipse(u, v, 40, 16, color, 2);
      label("L ↑", u, v, 15, color);
      for (let i = 0; i < 3; i++) {
        const h = v - 26 - i * 14 - 5 * Math.sin(t * 0.09);
        line(u - 8, h, u, h - 5, color, 3);
        line(u, h - 5, u + 8, h, color, 3);
      }
    }
    for (const b of a.terraces.bridges) {
      const u = b.x, v = b.y * 0.7 - 168;
      if (b.claimed || Math.abs(u - cx - 640) > 1080 || Math.abs(v - cy - 360) > 680) continue;
      ellipse(u, v, 58, 26, dark);
      ellipse(u, v, 55, 23, gold7, 2);
      const h = v - 45 + 5 * Math.sin(t * 0.07);
      glow(u, h, 77, "#ffba328b");
      diamond(u, h, 22, 33, gold7);
      poly("#fb7126", u, h - 29, u + 19, h, u, h + 29);
      diamond(u, h, 8, 13, "#fff5c1");
      label("云桥秘藏", u, h - 52, 16, gold7);
    }
  }

  // src/render/inlay.ts
  function inlay(a) {
    const { tone, edge } = a.land, t = (a.tier - 1) % 10, rand2 = randomStream(a.seed);
    return layer(1210, 850, () => {
      g.translate(605, 425);
      g.scale(1, 0.7);
      const rim = edge + "bf", lit = tone + "98", dark2 = "#080b1f80";
      const ring2 = (r, w = 3, c2 = rim) => ellipse(0, 0, r, r, c2, w);
      const ray = (r, h, c2 = rim, w = 2) => line(0, r, 0, h, c2, w);
      const repeat = (n, paint) => {
        g.save();
        for (let i = 0; i < n; i++) {
          paint(i);
          g.rotate(tau / n);
        }
        g.restore();
      };
      glow(0, 0, 540, tone + "24");
      switch (t) {
        case 0:
          for (const x of [-351, 351]) {
            line(x, -600, x, 600, dark2, 32);
            line(x, -600, x, 600, rim, 17);
            for (let y = -590; y < 600; y += 18) line(x - 8, y, x + 8, y + 9, "#26142699", 5);
          }
          ring2(248, 4);
          ring2(261, 2);
          ring2(110);
          repeat(32, (i) => {
            ray(265, 280, lit, 3);
            if (i % 4 === 0) {
              const h = i % 8 ? 177 : 304;
              poly(rim, -36, 53, 0, h, 0, 0);
              poly(dark2, 36, 53, 0, h, 0, 0);
            }
          });
          break;
        case 1:
          repeat(6, () => {
            ray(64, 394, lit, 5);
            for (let j = 0; j < 3; j++) {
              const y = 188 + j * 76;
              for (const s of [-1, 1]) line(0, y, s * 64, y + 61, rim, 6);
            }
            line(0, 212, 184, 106, lit, 2);
            diamond(0, 402, 38, 61, rim);
          });
          break;
        case 2:
          for (const x of [-355, 355]) {
            for (let v = -590; v < 600; v += 50) line(x - 82, v, x + 82, v, "#281813ac", 20);
            for (const d of [-55, 55]) {
              line(x + d, -600, x + d, 600, dark2, 18);
              line(x + d, -600, x + d, 600, "#bc8f5b99", 8);
            }
          }
          for (let i = 0; i < 9; i++) {
            let x = rand2(1100) - 550, y = rand2(1100) - 550;
            for (let j = 0; j < 8; j++) {
              const u = x + rand2(110) - 52, v = y + rand2(72);
              line(x, y, u, v, dark2, 12);
              line(x, y, u, v, lit, 3);
              x = u;
              y = v;
            }
          }
          break;
        case 3:
          for (let i = 0; i < 138; i++) {
            const x = rand2(1140) - 570, y = rand2(1140) - 570;
            ellipse(x, y, rand2(89) + 7, rand2(63) + 6, "#09141325");
            line(x, y, x + rand2(53), y - 17, rim, 1);
          }
          repeat(3, () => {
            ellipse(0, 127, 191, 191, rim, 5);
            ellipse(0, 127, 202, 202, dark2, 5);
            diamond(0, 332, 13, 54, lit);
          });
          break;
        case 4:
          line(0, -610, 0, 610, "#870d22aa", 470);
          for (const x of [-220, 220]) {
            line(x, -610, x, 610, "#d79751a8", 6);
            for (let y = -600; y <= 600; y += 48) diamond(x, y, 12, 22, "#ddab64b5");
          }
          repeat(5, () => {
            poly("#ffc07142", -44, 68, 0, 247, 44, 68, 0, 122);
            diamond(0, 159, 9, 67, rim);
          });
          break;
        case 5:
          for (let i = 0; i < 61; i++) {
            g.save();
            g.translate(rand2(1080) - 540, rand2(1060) - 530);
            g.rotate(rand2(12));
            g.fillStyle = "#e7c28f44";
            g.fillRect(-22, -27, 44, 54);
            for (let y = -19; y < 18; y += 6) line(-16, y, rand2(14) + 2, y, dark2, 2);
            g.restore();
          }
          repeat(4, () => {
            line(-265, 265, 265, 265, rim, 5);
            line(-254, 254, 254, 254, lit, 2);
            diamond(265, 265, 19, 19, lit);
          });
          g.rotate(0.785);
          repeat(4, () => line(-242, 242, 242, 242, rim, 4));
          break;
        case 6:
          repeat(3, () => {
            for (const d of [-1, 1]) {
              line(0, 326, d * 280, -160, rim, 7);
              line(0, 302, d * 258, -149, lit, 2);
            }
            poly(lit, 0, 103, 64, 224, 18, 217, 46, 277, -42, 187, 1, 189);
            glow(0, 343, 106, tone + "50");
          });
          break;
        case 7:
          for (let i = 0; i < 4; i++) {
            g.rotate(0.82);
            ellipse(0, 0, 464, 160, rim, 3);
            ellipse(445, 45, 15, 15, lit);
          }
          for (let i = 0; i < 22; i++) {
            const x = rand2(900) - 450, y = rand2(900) - 450;
            diamond(x, y, 4, 9, lit);
            line(x, y, x + rand2(134), y - 66, rim, 1);
          }
          ring2(90);
          break;
        case 8:
          for (const x of [-303, 303]) {
            line(x, -600, x, 600, dark2, 28);
            line(x, -600, x, 600, rim, 8);
            for (let j = 0; j < 7; j++) ellipse(x + rand2(200) - 100, rand2(1070) - 535, 62, 62, "#ae235132");
          }
          repeat(5, () => {
            ellipse(0, 121, 76, 134, "#ff658324");
            ellipse(0, 121, 76, 134, rim, 3);
            ray(0, 154, lit, 3);
            diamond(0, 160, 8, 14, lit);
          });
          break;
        case 9:
          ring2(297);
          ring2(365, 10);
          ring2(385);
          ring2(171);
          repeat(60, (i) => {
            ray(310, i % 5 ? 325 : 352, i % 5 ? rim : lit, i % 5 ? 3 : 12);
            if (!(i % 5)) diamond(0, 385, 20, 36, rim);
          });
          g.rotate(0.58);
          ray(-43, 259, rim, 18);
          g.rotate(1.85);
          ray(-50, 171, lit, 13);
          ring2(31, 8);
      }
    });
  }

  // src/render/scenery.ts
  var ink3 = "#171526";
  var wood3 = "#774735";
  var brass = "#c18a50";
  var cream = "#ffe3a1";
  var red4 = "#a82d3c";
  function scenery(id, tone) {
    return layer(260, 280, () => {
      g.translate(130, 242);
      const rand2 = randomStream(id + 987);
      const beam = (x, y, u, v, w = 10, c2 = wood3) => {
        line(x, y, u, v, ink3, w + 3);
        line(x, y, u, v, c2, w);
        line(x - 1, y - 1, u - 1, v - 1, "#ffedbf66", w * 0.24);
      };
      const block = (x, y, w, h, c2 = wood3) => {
        g.fillStyle = ink3;
        g.fillRect(x - 2, y - 2, w + 4, h + 4);
        g.fillStyle = c2;
        g.fillRect(x, y, w, h);
        g.fillStyle = "#110d245f";
        g.fillRect(x + w * 0.62, y, w * 0.38, h);
        line(x, y, x + w, y, "#fff4cd92", 2);
      };
      const lamp = (x, y, r = 13, c2 = tone) => {
        glow(x, y, r * 4, c2 + "90");
        diamond(x, y, r * 0.6, r, c2);
        diamond(x, y, r * 0.25, r * 0.64, "#fffce0");
      };
      const wheel = (x, y, r, n = 12) => {
        g.save();
        g.translate(x, y);
        ellipse(0, 0, r, r, ink3, 11);
        ellipse(0, 0, r, r, brass, 7);
        for (let i = 0; i < n; i++) {
          g.rotate(tau / n);
          line(0, 0, 0, r, brass, 3);
          diamond(0, r, 5, 11, cream);
        }
        lamp(0, 0, r * 0.3);
        g.restore();
      };
      const foot = () => {
        block(-41, -13, 82, 15);
        block(-32, -22, 64, 11, brass);
      };
      ellipse(-15, 0, 83, 22, "#07081368");
      ellipse(-6, 0, 60, 12, "#04021389");
      switch (id) {
        case 0:
          poly(ink3, -50, 0, -25, -152, 25, -152, 50, 0);
          for (let i = 0; i < 5; i++) {
            const w = 45 - i * 4, y = -30 * i;
            poly(i % 2 ? red4 : "#dfc29a", -w, y, -w + 4, y - 30, w - 4, y - 30, w, y);
            poly("#13132572", w * 0.35, y, w * 0.35 - 2, y - 30, w - 4, y - 30, w, y);
            block(-4, y - 22, 8, 14, ink3);
          }
          block(-45, -156, 90, 10);
          block(-24, -193, 48, 36, ink3);
          poly(red4, -41, -192, 0, -228, 41, -192);
          line(0, -227, 31, -194, brass, 4);
          poly("#ffe89e26", 0, -176, -130, -219, -130, -158);
          lamp(0, -175, 22, "#ffbc44");
          foot();
          break;
        case 1:
          beam(-10, -21, -10, -153, 6);
          poly("#e8c287", -6, -146, 61, -59, -6, -49);
          poly("#b0433b", -17, -124, -18, -57, -69, -56);
          for (let i = 0; i < 5; i++) line(-6, -143 + i * 19, 10 + i * 12, -124 + i * 18, "#70454366", 2);
          poly(wood3, -99, -55, 94, -53, 61, 0, -58, 0);
          for (let i = 0; i < 5; i++) beam(-90 + 7 * i, -47 + i * 10, 86 - 6 * i, -47 + i * 10, 7, i ? wood3 : brass);
          lamp(66, -57, 10, "#ffd385");
          break;
        case 2:
        case 7:
          for (const x of [-23, 19]) {
            const w = id === 7 ? 23 : 12;
            block(x - w, -68, w * 2, 68);
            ellipse(x, -68, w, 8, brass);
            for (const y of [-57, -48, -11]) line(x - w, y, x + w, y, id === 7 ? ink3 : cream, 5);
          }
          if (id === 7) ellipse(19, -68, 20, 6, "#dceaff");
          break;
        case 3:
          for (const [x, y] of [[-63, -53], [0, -53], [-30, -109]]) {
            block(x, y, 57, 54);
            for (let i = 0; i < 4; i++) line(x + i * 14, y, x + i * 14, y + 54, ink3);
            beam(x, y, x + 57, y + 54, 5, brass);
            beam(x + 57, y, x, y + 54, 5, brass);
          }
          break;
        case 4:
        case 10:
        case 29:
          for (let i = -2; i <= 2; i++) {
            const x = i * 21, h = 155 - Math.abs(i) * 39 + rand2(26);
            poly(tone, x - 15, 0, x - 20, -h * 0.7, x * 1.6, -h, x + 16, -h * 0.76, x + 19, 0);
            poly("#10153989", x, 0, x * 1.6, -h, x + 16, -h * 0.76, x + 19, 0);
            line(x - 17, -h * 0.7, x * 1.6, -h, "#fff", 3);
          }
          lamp(0, -85);
          break;
        case 5:
        case 8:
          for (const s of [-1, 1]) beam(49 * s, 0, 17 * s, -161, 15);
          for (let i = 0; i < 5; i++) beam(-45 + 6 * i, -25 - i * 29, 45 - 6 * i, -25 - i * 29, 6);
          if (id === 5) {
            g.translate(0, -128);
            g.rotate(0.5);
            for (let i = 0; i < 4; i++) {
              g.rotate(tau / 4);
              beam(0, 0, 82, 0, 6);
              poly("#c3e3ee", 22, 3, 83, 3, 80, 26, 24, 13);
            }
            wheel(0, 0, 13, 6);
          } else {
            beam(-60, -162, 91, -162);
            line(77, -162, 77, -65, cream, 3);
            wheel(0, -145, 25);
            lamp(77, -57);
          }
          break;
        case 6:
        case 16:
        case 26:
          for (const x of [-48, 48]) beam(x, 0, x, -159);
          beam(-68, -149, 68, -149, 9, brass);
          for (let i = -1; i <= 1; i++) {
            const x = i * 29, y = id === 6 ? -42 : -25 - Math.abs(i) * 23;
            poly(id === 16 ? red4 : id === 6 ? "#abc5cf" : "#347fca", x - 13, -147, x + 13, -147, x + 13, y - 16, x, y, x - 13, y - 16);
            line(x - 11, -143, x - 11, y - 18, cream, 2);
            diamond(x, -102, 8, 22, id === 16 ? cream : tone);
          }
          break;
        case 9:
          for (let i = 0; i < 15; i++) diamond(rand2(94) - 47, -65 - rand2(22), 12, 16, i % 3 ? ink3 : brass);
          block(-56, -67, 112, 49);
          for (const x of [-37, 37]) {
            block(x - 4, -67, 8, 49, brass);
            wheel(x, -14, 13, 6);
          }
          break;
        case 11:
        case 15:
        case 22:
        case 33:
          foot();
          beam(0, -15, 0, -149, 8, brass);
          if (id === 15) {
            poly("#80ac98", 0, -146, 77, -131, 45, -87, 83, -53, 0, -71);
            diamond(27, -108, 13, 22, cream);
          } else for (let i = -1; i <= 1; i++) {
            const x = i * 33, y = -149 + Math.abs(i) * 38;
            beam(0, y + 22, x, y + 22, 5);
            if (id === 33) {
              ellipse(x, y, 18, 24, red4);
              for (let j = -2; j <= 2; j++) line(x - 15, y + j * 7, x + 15, y + j * 7, brass);
              line(x, y + 22, x, y + 46, red4, 4);
            } else block(x - 8, y - 8, 16, 30, brass);
            lamp(x, id === 33 ? y : y - 13, 14, id === 33 ? "#ffb242" : tone);
          }
          break;
        case 12:
          for (let i = 0; i < 5; i++) {
            g.translate(22, -4);
            g.beginPath();
            g.moveTo(-92, 4);
            g.bezierCurveTo(-154, -47, -121, -130, -47, -146);
            g.bezierCurveTo(-100, -116, -127, -55, -70, 1);
            g.fillStyle = "#d1c5a3";
            g.fill();
            g.strokeStyle = ink3;
            g.stroke();
          }
          break;
        case 13:
        case 19:
        case 24:
        case 27:
          foot();
          block(-24, -119, 48, 96, "#565168");
          for (let i = -1; i <= 1; i++) beam(i * 15, -25, i * 15, -120, 5, brass);
          if (id === 24 || id === 27) {
            beam(0, -113, 0, -211, 6);
            for (let i = 0; i < 6; i++) ellipse(0, -109 - i * 12, 42 - i * 4, 8, i % 2 ? brass : tone, 4);
            lamp(0, id === 24 ? -208 : -179);
          } else if (id === 13) {
            block(-33, -145, 66, 107, "#566661");
            diamond(0, -100, 16, 31, ink3);
            lamp(0, -100);
          } else block(-34, -132, 68, 16, brass);
          break;
        case 14:
        case 35:
          beam(0, 0, -13, -85, 22);
          beam(-13, -85, 10, -173);
          for (let i = 0; i < 12; i++) {
            const x = (i % 2 ? 1 : -1) * (35 + rand2(57)), y = -64 - rand2(107);
            beam(-8, -67 - i * 6, x * 0.65, y + 28, 6);
            beam(x * 0.65, y + 28, x, y, 3);
            if (id === 35) for (let j = 0; j < 41; j++) ellipse(x + rand2(58) - 29, y + rand2(43) - 22, 8, 6, ["#962c53", "#cf5374", "#ffb6bf"][Math.floor(j / 14)]);
          }
          break;
        case 17:
        case 25:
        case 42:
          foot();
          block(-23, -76, 46, 55);
          ellipse(0, -78, 55, 17, brass);
          for (let i = 0; i < 12; i++) lamp(rand2(69) - 35, -84 - rand2(41), 10 + rand2(19));
          break;
        case 18:
          foot();
          block(-44, -163, 88, 127, red4);
          for (let i = -3; i <= 3; i++) diamond(i * 15, -154, 8, 73 - Math.abs(i) * 15, brass);
          for (const x of [-46, 46]) block(x - 10, -84, 20, 70, brass);
          block(-38, -63, 76, 26, red4);
          lamp(0, -141);
          break;
        case 20:
          block(-76, -188, 152, 188);
          for (let i = 0; i < 5; i++) {
            const y = -6 - i * 36;
            for (let x = -68; x < 68; x += 9) block(x, y - 30 + rand2(7), 7, 26, [red4, brass, "#637693", "#445653"][rand2(4)]);
            beam(-79, y, 79, y, 6);
          }
          break;
        case 21:
        case 23:
          foot();
          lamp(0, -68, 23);
          if (id === 21) for (const s of [-1, 1]) {
            poly(cream, 0, -119, s * 62, -137, s * 59, -89, 0, -73);
            for (let i = 0; i < 6; i++) line(s * 9, -116 + i * 6, s * 49, -127 + i * 6, wood3, 2);
          }
          else {
            block(-20, -56, 40, 36, ink3);
            poly(cream, 0, -56, 27, -151, 74, -186, 58, -102);
            line(0, -56, 64, -159, brass, 3);
          }
          break;
        case 28:
        case 30:
        case 31:
        case 36:
        case 37:
          foot();
          beam(0, -15, 0, -106);
          if (id === 37) {
            beam(0, -209, 0, -62, 6, cream);
            wheel(0, -65, 41);
            break;
          }
          g.translate(0, -96);
          if (id === 30) g.scale(1, 0.43);
          if (id === 31) {
            ellipse(0, 0, 73, 73, cream);
            ellipse(21, -12, 66, 66, "#1e1837");
            lamp(26, -5);
            break;
          }
          wheel(0, 0, 68, id === 36 ? 24 : 12);
          if (id === 28) for (let i = 0; i < 3; i++) {
            g.rotate(1.05);
            ellipse(0, 0, 84, 24, tone, 3);
          }
          if (id === 30) poly(brass, 0, 0, 0, -171, 55, 0);
          break;
        case 32:
        case 34:
          if (id === 32) {
            block(-86, -128, 172, 127, red4);
            block(-24, -91, 48, 90, ink3);
          }
          for (const s of [-1, 1]) {
            block(s * 64 - 7, -140, 14, 140, red4);
            if (id === 32) for (let i = 0; i < 4; i++) block(s * 45 + i * 6 - 12, -91, 4, 40, cream);
            lamp(s * 83, -88, 14, "#ff8450");
          }
          for (let i = 0; i < 2; i++) {
            const y = -120 - i * 47, w = 114 - 29 * i;
            poly("#25304b", -w, y - 16, -w * 0.6, y - 22, 0, y - 67, w * 0.6, y - 22, w, y - 16, w - 23, y, -w + 23, y);
            for (let x = -w + 8; x < w; x += 8) line(x, y - 9, x * 0.48, y - 38, "#536481", 3);
            beam(-w, y - 7, w, y - 7, 6, brass);
          }
          break;
        case 38:
        case 39:
          if (id === 39) {
            block(-48, -184, 96, 184);
            wheel(0, -114, 49);
            beam(0, -114, 25, -128, 4, cream);
            beam(0, -114, -12, -150, 4, cream);
            foot();
          } else {
            ellipse(0, -34, 18, 22, cream);
            poly(brass, -65, -48, -43, -77, -31, -148, 0, -172, 31, -148, 43, -77, 65, -48);
            for (const y of [-48, -61, -134]) beam(y === -134 ? -34 : -61, y, y === -134 ? 34 : 61, y, 6, cream);
          }
          break;
        case 40:
          block(-40, -58, 80, 58);
          beam(-42, -34, 42, -34, 5, cream);
          for (const x of [-29, 29]) beam(x, 0, x, -57, 6, brass);
          lamp(0, -32);
          break;
        case 41:
          foot();
          ellipse(0, -36, 56, 21, brass);
          ellipse(0, -38, 52, 15, tone);
          lamp(0, -60, 21);
          break;
      }
    });
  }

  // src/render/sea.ts
  var colors2 = ["#ff998a", "#ff5378", "#ffd874", "#6affd9", "#cf9cff"];
  var names = ["战区", "首领", "宝匣", "涌泉", "祭台"];
  var title = (a, r) => r.kind === 2 ? a.land.relic : r.kind > 2 ? names[r.kind] : r.name;
  var Sea = class {
    constructor(map) {
      this.map = map;
      this.decor = [];
      const { land, cells } = map, t = (map.tier - 1) % 10, rand2 = randomStream(map.seed);
      this.tone = land.tone;
      this.sprites = [0, 1, 2, 3, 4, 5, 6].map((i) => scenery(i < 4 ? t * 4 + i : i + 36, i < 4 ? this.tone : colors2[i - 2]));
      this.shadows = this.sprites.map((img) => layer(260, 280, () => {
        g.drawImage(img, 0, 0);
        g.globalCompositeOperation = "source-in";
        g.fillStyle = "#030617";
        g.fillRect(0, 0, 260, 280);
      }));
      this.textures = Array.from({ length: 24 }, (_, id) => layer(100, 70, () => {
        const voided = id < 8;
        g.fillStyle = voided ? land.void : land.ground;
        g.fillRect(0, 0, 100, 70);
        if (!voided) {
          const n = [5, 2, 3, 2, 2, 4, 1, 1, 3, 1][t];
          for (let j = 0; j < n; j++) {
            const y = j * 70 / n, x = rand2(90);
            line(0, y, 100, y, "#0b0c1c85", 2);
            line(0, y + 2, 100, y + 2, land.edge + "69");
            line(x, y, x, y + 70 / n, "#0a081762", 2);
            if (!t || t === 5) {
              for (let k2 = 0; k2 < 7; k2++) line(rand2(60), y + rand2(11), 60 + rand2(40), y + rand2(11), "#17091836");
              for (const u of [x - 5, x + 5]) ellipse(u, y + 6, 1.4, 1.4, "#151329");
            }
          }
          if (t === 4 && id < 16) {
            g.fillStyle = "#94283299";
            g.fillRect(0, 0, 100, 70);
            diamond(50, 35, 20, 24, land.edge + "66");
          }
          if (t === 6) {
            ellipse(50, 35, 43, 28, land.edge + "68", 1);
            diamond(50, 35, 9, 14, land.edge + "78");
          }
        }
        for (let i = 0; i < 240; i++) {
          const x = rand2(100), y = rand2(70);
          g.fillStyle = rand2(2) ? "#07071b24" : "#ffe7bf14";
          g.fillRect(x, y, rand2(6), rand2(3));
          if (i < 7 && voided) line(x, y, x + rand2(34), y - 2, land.tone + "39", 2);
        }
        for (let j = 0; j < 14; j += 2) for (let i = 0; i < 20; i += 2) {
          const r = 0.4 + Math.sin((i + j) * 0.2) ** 2;
          ellipse(i * 5 + j % 2 * 2.5, j * 5, r, r, "#08051746");
        }
        if (t === 8) for (let i = 0; i < 6; i++) ellipse(rand2(100), rand2(70), 3, 1.6, "#ff949784");
        if (t === 1 || t === 7 || t === 3) for (let i = 0; i < 6; i++) diamond(rand2(100), rand2(70), 2, 3, land.tone + "64");
        g.fillStyle = "#05091a" + (35 + rand2(15)).toString(16);
        g.fillRect(0, 0, 100, 70);
      }));
      this.seal = inlay(map);
      for (let i = 0; i < cells.length; i++) if (cells[i] === 1 && rand2(7) === 0 && (!cells[i - 1] || !cells[i + 1] || !cells[i + cols] || !cells[i - cols]))
        this.decor.push({ x: i % cols * 100 + 50, y: Math.floor(i / cols) * 70 + 35, i: rand2(4), s: 0.4 + rand2(40) / 100 });
      for (const r of map.rooms) {
        const put = (x, y, i, s) => this.decor.push({ x: r.x + x, y: r.y * 0.7 + y, i, s });
        put(0, -Math.min(r.h - 85, 300) * 0.7 - 52, 0, r.kind > 1 ? 0.55 : 0.83);
        for (const sign of [-1, 1]) {
          put(sign * r.w * (0.64 + rand2(12) / 100), -r.h * (0.24 + rand2(10) / 100), sign < 0 ? 1 : 3, 0.78);
          put(sign * r.w * 0.83, r.h * 0.17, 2, 0.67);
          put(sign * r.w * 0.67, r.h * 0.32, rand2(2) + 2, 0.49);
          for (let j = 0; j < 5; j++) put(sign * (r.w + rand2(60)), rand2(r.h) - r.h * 0.6, 1 + rand2(3), 0.45 + rand2(45) / 100);
        }
      }
      this.decor.sort((a, b) => a.y - b.y);
    }
    draw(cx, cy, time2, x, y, z) {
      const a = this.map, { land, cells } = a;
      for (let j = Math.floor(cy / 70) - 3; j <= Math.floor(cy / 70) + 14; j++) for (let i = Math.floor(cx / 100) - 4; i <= Math.floor(cx / 100) + 17; i++) {
        const id = i + j * cols, u = i * 100, v = j * 70, kind = i >= 0 && i < cols ? cells[id] || 0 : 0;
        g.drawImage(this.textures[kind * 8 + ((id * 13 ^ id >> 4 ^ a.seed) & 7)], u, v, 100.6, 70.6);
        if (!kind) continue;
        if (!cells[id - 1]) line(u, v, u, v + 70, land.edge, 8);
        if (!cells[id + 1]) line(u + 98, v, u + 98, v + 70, land.edge, 6);
        if (!cells[id - cols]) line(u, v + 2, u + 100, v + 2, land.edge, 6);
        if (!cells[id + cols]) {
          line(u, v + 65, u + 100, v + 65, land.edge, 8);
          line(u, v + 69, u + 100, v + 69, this.tone, 2);
        }
      }
      for (const r of a.rooms) {
        const u = r.x, v = r.y * 0.7;
        if (Math.abs(u - cx - 640) > 1450 || Math.abs(v - cy - 360) > 920) continue;
        if (r.kind < 2) {
          g.globalAlpha = 0.59;
          g.drawImage(this.seal, u - 605, v - 425);
          g.globalAlpha = 1;
          const wet = (a.tier - 1) % 10 === 0 || a.tier === 2;
          for (const sign of [-1, 1]) {
            const lx = u + sign * r.w * 0.62, ly = v + r.h * 0.7 * 0.68;
            const tint = wet ? "#ffae51" : this.tone;
            glow(lx, ly, 232, tint + "35");
            ellipse(lx, ly, 24, 7, "#0607199c");
            line(lx, ly, lx, ly - 60, "#090d1b", 10);
            line(lx - 2, ly, lx - 2, ly - 60, "#926944", 2);
            diamond(lx, ly - 66, 16, 22, "#090c16");
            diamond(lx, ly - 66, 10, 14, tint);
            glow(lx, ly - 66, 74 + 7 * Math.sin(time2 * 0.09 + lx), tint + "a4");
            diamond(lx, ly - 66, 4, 11, "#fff5d6");
            for (let m = 0; m < 17; m++) {
              const w = 3 + Math.sin(m * 65 + time2 * 0.02) * 7;
              line(lx - w, ly + 8 + m * 3, lx + w, ly + 8 + m * 3, tint + "69", 1.5);
            }
          }
        }
        if (a.active === r) {
          g.strokeStyle = this.tone + "97";
          g.lineWidth = 3;
          g.strokeRect(u - r.w - 20, v - r.h * 0.7 - 14, r.w * 2 + 40, r.h * 1.4 + 28);
        } else if (!r.done) {
          const col = colors2[r.kind];
          glow(u, v, 122, col + "66");
          ellipse(u, v, 86, 54, col, 2);
          if (r.kind > 1) g.drawImage(this.sprites[r.kind + 2], u - 130, v - 242);
          diamond(u, v - 141 + 6 * Math.sin(time2 * 0.06), 9, 15, col);
          label(r.kind === 1 && a.cleared < 8 ? "封印 · " + a.cleared + "/8" : title(a, r), u, v - 174, 18, col);
        }
      }
      const upper = z >= 158;
      for (const o of this.decor) if (o.x > cx - 360 && o.x < cx + 1650 && o.y > cy - 240 && o.y < cy + 1010) {
        g.save();
        g.translate(o.x, o.y);
        g.transform(o.s, 0, -0.78 * o.s, -0.34 * o.s, 0, 0);
        g.globalAlpha = 0.28;
        g.drawImage(this.shadows[o.i], -130, -242);
        g.restore();
      }
      if (!upper) galleries(a, cx, cy, time2, x, y, z, this.textures);
      for (const o of this.decor) {
        if (o.x < cx - 475 || o.x > cx + 1755 || o.y < cy - 245 || o.y > cy + 1180) continue;
        g.globalAlpha = Math.abs(o.x - x) < 116 * o.s && y - z < o.y + 132 && y - z > o.y - 225 * o.s ? 0.17 : 1;
        if (!o.i && (a.tier - 1) % 10 === 0) {
          const h = o.y - 175 * o.s, dx = Math.cos(time2 * 9e-3 + o.x) * 580, dy = 150 + Math.sin(time2 * 9e-3 + o.x) * 220;
          const lamp = g.createLinearGradient(o.x, h, o.x + dx, h + dy);
          lamp.addColorStop(0, "#fff3ba88");
          lamp.addColorStop(1, "#ffcc7400");
          g.fillStyle = lamp;
          g.beginPath();
          g.moveTo(o.x, h - 7);
          g.lineTo(o.x + dx - dy * 0.25, h + dy + dx * 0.17);
          g.lineTo(o.x + dx + dy * 0.25, h + dy - dx * 0.17);
          g.lineTo(o.x, h + 7);
          g.fill();
        }
        g.drawImage(this.sprites[o.i], o.x - 130 * o.s, o.y - 242 * o.s, 260 * o.s, 280 * o.s);
      }
      g.globalAlpha = 1;
      for (let i = 0; i < 10; i++) {
        const u = cx - 300 + ((2101 + i * 639 + time2 * 0.24 - cx * 0.63) % 2120 + 2120) % 2120;
        const v = cy - 260 + ((i * 817 - cy * 0.67) % 1250 + 1250) % 1250;
        g.save();
        g.translate(u, v);
        g.scale(1, 0.25);
        glow(0, 0, 410, (a.tier === 1 ? "#aedee9" : this.tone) + "18");
        g.restore();
      }
      if (upper) galleries(a, cx, cy, time2, x, y, z, this.textures);
      if (!a.active && !upper) {
        const n = a.waypoint(x, y / 0.7), dx = n % cols * 100 + 50 - x, dy = Math.floor(n / cols) * 70 + 35 - y;
        const d = Math.hypot(dx, dy);
        for (let i = 45 + time2 * 0.9 % 46; i < d; i += 46) {
          const u = x + dx * i / d, v = y + dy * i / d;
          glow(u, v, 21, "#65e6cb88");
          diamond(u, v, 4, 6, "#e3fff8");
        }
      }
    }
  };
  var left = 131;
  var top = 61;
  var unit2 = 6.5;
  function destination(a, x, y) {
    return a.rooms.find((r) => !r.done && (r.kind !== 1 || a.cleared === 8) && Math.hypot(x - left - r.x * 0.065, y - top - r.y * 0.065) < 30);
  }
  function chart2(a, x, y) {
    g.fillStyle = "#060a1af9";
    g.fillRect(0, 0, 1280, 720);
    for (let i = 0; i < a.cells.length; i++) if (a.cells[i]) {
      g.fillStyle = a.cells[i] === 2 ? a.land.ground : a.land.edge;
      g.fillRect(left + i % cols * unit2, top + Math.floor(i / cols) * unit2, 7, 7);
    }
    for (const b of a.terraces.bridges) {
      const col = b.claimed ? "#676b81" : "#ffce6a";
      const u = left + b.x * 0.065, v = top + b.y * 0.065;
      if (b.vertical) line(u, top + b.a.y * 0.065, u, top + b.b.y * 0.065, col, 3);
      else line(left + b.a.x * 0.065, v, left + b.b.x * 0.065, v, col, 3);
      if (!b.claimed) diamond(u, v, 7, 10, col);
    }
    let n = a.index(x, y);
    while (a.next[n] >= 0 && a.next[n] !== n) {
      n = a.next[n];
      diamond(left + (n % cols + 0.5) * unit2, top + (Math.floor(n / cols) + 0.5) * unit2, 2, 2, "#98fff4");
    }
    for (const r of a.rooms) {
      const u = left + r.x * 0.065, v = top + r.y * 0.065, col = r.done ? "#969da9" : colors2[r.kind];
      ellipse(u, v, 17, 17, "#11152a");
      ellipse(u, v, 17, 17, col, 1);
      label(r.done ? "✓" : names[r.kind][0], u, v, 15, col);
      if (a.target === r) ellipse(u, v, 23, 23, "#fff", 2);
    }
    diamond(left + x * 0.065, top + y * 0.065, 6, 10, "#fff");
    const text = (s, v, c2 = "#ced9f1", size2 = 17) => label(s, 801, v, size2, c2, "left");
    text(a.land.name + "   /   全域航图", 96, a.land.tone, 29);
    text("战区 " + a.cleared + "/8     支线 " + a.found + "/7", 150);
    ["战区　接近中心迎战", "首领　八处战区肃清后解锁", "宝匣　稀有或更高品质装备", "涌泉　恢复生命并补充药剂", "祭台　星砂与职业资源"].forEach((s, i) => text(s, 220 + i * 42, colors2[i]));
    text("白菱形为你　金线为云桥　秘藏 " + a.treasures + "/8", 449, "#ffce6a", 16);
    text("目标　" + title(a, a.target), 500, "#fff", 21);
    text(a.active ? "战斗结束后可选择目的地" : "点击未探索图标自动前往", 550, a.land.tone);
    text("Tab / Esc  返回　　X  跟随路线", 597);
    text("航图编号  " + a.seed.toString(16).toUpperCase(), 646, "#95a2bf", 14);
  }

  // src/main.ts
  var chase;
  var spatial = true;
  var drag = false;
  var bagIndex = 0;
  var view = 0.8;
  try {
    const z = Number(localStorage.getItem("rift.camera"));
    if ([0.7, 0.8, 0.9, 1].includes(z)) view = z;
  } catch {
  }
  var sea;
  var camp = new Camp();
  var p = new Player();
  var f = new Fight(p);
  var k = new Input();
  var motion = new Motion();
  var victory = 0;
  var debug = false;
  var pause = 0;
  var time = 0;
  var mute = false;
  var shake = true;
  function sound(name, w) {
    if (!mute) play(name, w);
  }
  f.sound = sound;
  function returnToCamp() {
    k.clear();
    k.rotation = 0;
    drag = false;
    chase?.keys.clear();
    pause = 0;
    if (f.j) {
      const result = f.j;
      camp.finish(f);
      const next = new Journey(result.data);
      if (!result.finished) {
        next.tier = result.tier;
        next.endless = result.endless;
        next.risk = result.risk;
      }
      if (result.finished && result.tier >= 10) {
        next.tier = 11 + next.data.depth;
        next.endless = true;
      }
      camp.run = next;
    }
  }
  camp.go = (j) => {
    const current = new Journey(j.data);
    current.tier = j.tier;
    current.endless = j.endless;
    current.risk = j.risk;
    camp.run = current;
    motion = new Motion();
    k.clear();
    victory = 0;
    pause = 0;
    time = 0;
    p = new Player();
    f = new Fight(p, current);
    sea = new Sea(f.atlas);
    f.sound = sound;
    if (!chase) try {
      chase = new Chase();
    } catch (err) {
      console.error(err);
      spatial = false;
      f.tell("WebGL 不可用，已使用经典视角", 240);
    }
    chase?.reset();
    if (spatial) {
      const open = [[139, 28], [178, -186], [264, 149]];
      f.ghosts.forEach((e, i) => {
        if (e.hp && open[i]) e.place(p.x + open[i][0], p.y + open[i][1]);
      });
    }
    k.rotation = spatial ? Math.PI / 2 + chase.yaw : 0;
  };
  function input(e) {
    if (camp.key(e)) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (f.j?.finished) return;
    if (e.type === "keyup") chase?.keys.delete(e.code);
    if (!pause && f.fork < 0 && chase) {
      if (e.code === "F2" && e.type === "keydown" && !e.repeat) {
        e.preventDefault();
        spatial = !spatial;
        chase.keys.clear();
        k.clear();
        drag = false;
        k.rotation = spatial ? Math.PI / 2 + chase.yaw : 0;
        return;
      }
      if (spatial && e.code === "KeyC" && e.type === "keydown" && !e.repeat) {
        if (document.pointerLockElement) document.exitPointerLock();
        else Promise.resolve(surface.requestPointerLock()).catch(() => f.tell("请使用中键拖动或方向键"));
        return;
      }
      if (spatial && e.code.startsWith("Arrow")) {
        e.preventDefault();
        if (e.type === "keydown") chase.keys.add(e.code);
        return;
      }
      if (spatial && e.code === "KeyG" && e.type === "keydown" && !e.repeat) {
        chase.cycle(p, f);
        return;
      }
      if (spatial && e.code === "KeyZ" && e.type === "keydown" && !e.repeat) {
        chase.lock = !chase.lock;
        chase.target = void 0;
        return;
      }
    }
    if (f.fork >= 0) {
      e.preventDefault();
      if (e.type === "keydown" && !e.repeat && /^Digit[123]$/.test(e.code)) branch(+e.code[5] - 1);
      return;
    }
    if (f.j && f.hp && (pause === 4 || !pause && e.code === "KeyI")) {
      e.preventDefault();
      if (e.type !== "keydown") return;
      const j = f.j;
      if (!pause) {
        pause = 4;
        bagIndex = 0;
        k.clear();
        return;
      }
      if (e.code === "ArrowDown") bagIndex = Math.min(Math.max(0, j.data.bag.length - 1), bagIndex + 1);
      if (e.code === "ArrowUp") bagIndex = Math.max(0, bagIndex - 1);
      if (e.repeat) return;
      if (e.code === "KeyI" || e.code === "Escape") pause = 0;
      if (e.code === "Enter" && j.data.bag[bagIndex]) {
        j.equip(bagIndex);
        f.hp = Math.min(f.hp, j.hp);
        bagIndex = Math.max(0, Math.min(bagIndex, j.data.bag.length - 1));
        camp.save();
        sound("rank", 2);
      }
      return;
    }
    const a = f.atlas;
    if (a && ["Minus", "Equal", "KeyY"].includes(e.code) && !pause) {
      e.preventDefault();
      if (e.type === "keydown" && !e.repeat) {
        if (e.code === "KeyY") {
          const kind = f.errand;
          if (a.active) f.tell("清场后按 Y 追踪信物");
          else if (!kind || !a.objective(kind, p.x, p.y)) f.tell("本章没有待寻信物");
        } else {
          view = Math.max(0.7, Math.min(1, Math.round((view + (e.code === "Minus" ? -0.1 : 0.1)) * 10) / 10));
          try {
            localStorage.setItem("rift.camera", String(view));
          } catch {
          }
          f.tell("镜头  " + Math.round(view * 100) + "%");
        }
      }
      return;
    }
    if (a && (e.code === "Tab" || e.code === "KeyX")) {
      e.preventDefault();
      if (e.type === "keydown" && !e.repeat) {
        if (e.code === "Tab" && (!pause || pause === 3)) {
          pause = pause ? 0 : 3;
          k.clear();
        }
        if (e.code === "KeyX" && !pause) {
          const enabled = !(a.auto || a.follow || a.pinned);
          a.follow = enabled;
          a.auto = enabled && !a.active;
          if (!enabled) {
            a.pinned = null;
            if (!a.active) a.nearest(p.x, p.y);
          }
          f.tell(enabled ? "连续引路开启 · 遇敌停步" : "引路已关闭");
        }
      }
      return;
    }
    const i = keys.indexOf(e.code);
    if (i < 0 && !["Escape", "F1", "Enter", "KeyH", "KeyB"].includes(e.code)) return;
    e.preventDefault();
    if (e.repeat) return;
    const press = e.type === "keydown";
    if (press) {
      unlock();
      if ((pause === 1 || !f.hp) && e.code === "Enter") {
        returnToCamp();
        return;
      }
      if (e.code === "F1") debug = !debug;
      if (e.code === "KeyM") {
        mute = !mute;
        f.tell(mute ? "声音关闭" : "声音开启");
        return;
      }
      if (e.code === "KeyB") {
        shake = !shake;
        f.tell(shake ? "震屏开启" : "震屏关闭");
        return;
      }
      if (e.code === "KeyH" || e.code === "Escape") {
        pause = e.code === "KeyH" ? pause === 2 ? 0 : 2 : pause ? 0 : 1;
        k.clear();
      }
    }
    if (i >= 0 && !pause) k.event(i, press, e.timeStamp);
  }
  function branch(n) {
    f.decide(n, p);
    k.clear();
    pause = 0;
    camp.save();
  }
  var surface = document.querySelector("canvas");
  var cursorX = 0;
  var cursorY = 0;
  function pointer(e) {
    if (document.pointerLockElement) {
      cursorX = cursorY = 0;
      return;
    }
    const r = surface.getBoundingClientRect();
    cursorX = (e.clientX - r.left) * 1280 / r.width - 640;
    cursorY = (e.clientY - r.top) * 720 / r.height - 360;
  }
  document.addEventListener("mousemove", (e) => {
    if (document.pointerLockElement === surface && chase && !pause && f.fork < 0 && spatial) {
      chase.orbit(e.movementX * 3e-3, e.movementY * 3e-3);
      cursorX = cursorY = 0;
    }
  });
  surface.oncontextmenu = (e) => e.preventDefault();
  surface.onpointermove = (e) => {
    if (document.pointerLockElement) return;
    if (drag && !pause && f.fork < 0) chase?.orbit(e.movementX * 5e-3, e.movementY * 4e-3);
    if (k.mouse) pointer(e);
  };
  surface.onwheel = (e) => {
    if (camp.open || pause || !spatial) return;
    e.preventDefault();
    view = Math.max(0.7, Math.min(1, Math.round((view - Math.sign(e.deltaY) * 0.1) * 10) / 10));
  };
  surface.onpointerdown = (e) => {
    if (spatial && !camp.open && !pause && f.fork < 0 && e.button === 1) {
      e.preventDefault();
      drag = true;
      surface.setPointerCapture(e.pointerId);
      return;
    }
    if (camp.open || pause || f.fork >= 0 || !f.hp || f.j?.finished || !(e.button === 0 || e.button === 2)) return;
    unlock();
    surface.setPointerCapture(e.pointerId);
    pointer(e);
    k.mouse = true;
    k.event(e.button === 0 ? 5 : 6, true, e.timeStamp);
  };
  function release(e) {
    drag = false;
    if (!k.mouse) return;
    k.event(5, false, e.timeStamp);
    k.event(6, false, e.timeStamp);
    k.mouse = false;
    k.aimUntil = k.frame + 8;
  }
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  surface.onclick = (e) => {
    if (camp.open) return;
    const x = e.offsetX * 1280 / surface.clientWidth, y = e.offsetY * 720 / surface.clientHeight;
    if (pause === 3 && f.atlas && !f.atlas.active) {
      const r = destination(f.atlas, x, y);
      if (r) {
        f.atlas.pinned = r;
        f.atlas.route(r);
        f.atlas.auto = true;
        pause = 0;
      }
      return;
    }
    if (f.fork < 0) return;
    if (y >= 220 && y < 527 && x >= 144 && x < 1134) branch(Math.floor((x - 144) / 330));
  };
  window.addEventListener("keydown", input);
  window.addEventListener("keyup", input);
  function leave() {
    drag = false;
    chase?.keys.clear();
    k.clear();
    if (!f.j?.finished && f.fork < 0 && !camp.open && f.started && f.hp && !pause) pause = 1;
  }
  window.addEventListener("blur", leave);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) leave();
  });
  function step() {
    if (camp.open) {
      camp.animate();
      return;
    }
    if (pause || f.fork >= 0) return;
    if (f.j?.finished && victory++ < 78) {
      time++;
      if (victory === 1) sound("rank", 5);
      f.shake = Math.max(0, f.shake - 1);
      f.flash = 0;
      for (const e of f.ghosts) if (e.fall) e.fall = Math.max(0, e.fall - 1);
      for (const a of f.impacts) if (a.age) a.age--;
      for (const a of f.numbers) if (a.age) a.age--;
      for (const a of f.sparks) if (a.age) {
        a.x += a.vx;
        a.y += a.vy;
        a.age--;
      }
      return;
    }
    if (!f.hp || f.j?.finished) {
      returnToCamp();
      return;
    }
    const before = f.kills, found = f.atlas?.found, treasures = f.atlas?.treasures;
    if (spatial && chase) chase.step(p, f, k, cursorX, cursorY);
    else if (k.mouse || k.frame < k.aimUntil) {
      k.mx = p.cx + cursorX / view;
      k.my = (p.cy + cursorY / view + p.floor + 38) / cfg.projection;
    }
    f.step(p, k);
    motion.tick(p, f);
    time++;
    if (treasures !== f.atlas?.treasures || before !== f.kills || found !== f.atlas?.found) camp.save();
  }
  function byDepth(a, b) {
    return a.y - b.y;
  }
  function draw(a, fps, ms) {
    if (document.pointerLockElement && (camp.open || !spatial || pause || f.fork >= 0)) document.exitPointerLock();
    if (camp.open && time < 0) return;
    if (camp.open) time = -1;
    if (pause || f.freeze || !f.hp) a = 1;
    const x = mix(p.px, p.x, a), y = mix(p.py, p.y, a) * cfg.projection, z = mix(p.pz, p.z, a);
    const cx = Math.round(mix(p.pcx, p.cx, a)) - 640, cy = Math.round(mix(p.pcy, p.cy, a)) - 360;
    const scale2 = 1;
    const impulse = shake ? f.power * (f.shake / 14) ** 2 * Math.cos((14 - f.shake) * 2.65) : 0;
    if (spatial && chase && f.j && !camp.open) {
      chase.draw(p, f, motion, x, y / cfg.projection, z, time, view, impulse);
      if (document.pointerLockElement) diamond(640, 360, 3, 3, "#fff8be");
    } else {
      const zoom = (sea ? view : 1) + (shake ? f.shake * f.power * 21e-5 : 0) + (f.move === 14 /* Storm */ ? 0.035 : 0);
      g.save();
      g.translate(640 + impulse * Math.cos(f.shakeAngle), 360 + impulse * Math.sin(f.shakeAngle + 0.4));
      g.scale(zoom, zoom);
      g.translate(-640, -360);
      if (!sea) g.drawImage(floor, cx, cy, 1280, 720, 0, 0, 1280, 720);
      g.translate(-cx, -cy);
      sea?.draw(cx, cy, time, x, y, z);
      if (f.j) {
        const light = g.createRadialGradient(x, y - z, 75, x, y - z, 875);
        light.addColorStop(0, "#ffe7af0b");
        light.addColorStop(0.54, "#07152c35");
        light.addColorStop(1, "#030812ac");
        g.fillStyle = light;
        g.fillRect(cx - 300, cy - 170, 1880, 1060);
        for (const t of f.traps) if (t.life) sigil(f.chapter, t.x, t.y - t.z / 0.7, t.radius, 1 - t.life / t.total);
        for (const a2 of f.beams) if (a2.life) {
          g.globalAlpha = Math.min(1, a2.life / 25);
          const col = colors[a2.q];
          glow(a2.x, a2.y, 40, col + "88");
          line(a2.x, a2.y, a2.x, a2.y - 95, col + "66", 12);
          line(a2.x, a2.y, a2.x, a2.y - 95, col, 2);
          diamond(a2.x, a2.y - 95, 6, 10, col);
          label(a2.name, a2.x, a2.y - 119, 15, col);
        }
        g.globalAlpha = 1;
      }
      if (f.move === 14 /* Storm */ || f.slow || f.move === 9 /* Finish */) {
        g.fillStyle = f.slow ? "#00438766" : f.move === 14 /* Storm */ ? "#100526bd" : "#16091f77";
        g.fillRect(cx - 300, cy - 170, 1880, 1060);
      }
      if (f.j) {
        glow(x, y - z - 48, 168, "#ffda912b");
        for (const e of f.ghosts) if (e.hp && (e.elite || e.wind)) glow(e.x, e.y * 0.7 - e.level - 26, 125, e.wind ? "#ff493551" : "#ffbd3738");
      }
      for (const e of f.ghosts) warning(e);
      blades(f, x, y - z);
      const ground = f.atlas?.terraces.support(x, y / 0.7, z) ?? 0;
      const h = Math.max(0, z - ground);
      g.globalAlpha = Math.max(0.23, 1 - h / 170);
      ellipse(x, y - ground, 27 - h * 0.06, 10 - h * 0.025, c.shade);
      g.globalAlpha = 1;
      ellipse(x, y - ground, 32, 13, "#7de3ff99", 1);
      if (h > 20) line(x, y - ground - 12, x, y - z, "#afffff77", 1);
      for (const t of p.trail) if (t.age) {
        g.globalAlpha = t.age / cfg.trail * 0.25;
        motion.echo(t.x, t.y * cfg.projection - t.z, t.age);
      }
      for (const t of f.trails) if (t.age) {
        g.globalAlpha = t.age / 30;
        motion.echo(t.x, t.y * cfg.projection, t.age);
      }
      g.globalAlpha = 1;
      f.ghosts.sort(byDepth);
      for (const e of f.ghosts) if ((e.hp || e.fall) && e.y * cfg.projection <= y) ghost(e, time);
      hero(x, y - z, p.face, p.moving ? p.stride : 0, scale2, p.immune, f, time, f.role, f.j?.data.gear, motion);
      for (const e of f.ghosts) if ((e.hp || e.fall) && e.y * cfg.projection > y) ghost(e, time);
      slash(f, x, y - z);
      effects(f);
      for (const a2 of f.arcs) {
        let px = a2.x, py = a2.y;
        for (let i = 1; i <= 9; i++) {
          const u = a2.x + (a2.u - a2.x) * i / 9, v = a2.y + (a2.v - a2.y) * i / 9 + (i === 9 ? 0 : Math.sin(i * 17 + time * 0.52) * 16);
          line(px, py, u, v, a2.color + "66", 9);
          line(px, py, u, v, "#eeffff", 2);
          px = u;
          py = v;
        }
      }
      g.restore();
    }
    if (f.hurt || f.flash) {
      g.fillStyle = f.hurt ? "#ff304021" : "#ffd79811";
      g.fillRect(0, 0, 1280, 720);
    }
    for (const m of motes) {
      const u = (m.x + 5120 - cx * 0.4 + Math.sin(time * 0.015 + m.x) * 18) % 1280, v = 720 - (m.y + time * m.v + cy * 0.4) % 720;
      g.globalAlpha = 0.47 + 0.42 * Math.sin(time * 0.05 + m.y);
      g.fillStyle = m.v > 0.45 ? sea?.tone ?? c.violet : c.ice;
      g.fillRect(u | 0, v | 0, m.v > 0.45 ? 2 : 1, m.v > 0.45 ? 3 : 2);
    }
    g.globalAlpha = 1;
    if (!camp.open) hud(p, f, pause >= 3 ? 0 : pause, debug ? fps + " FPS   " + ms.toFixed(2) + " ms   HITSTOP " + f.freeze + "f   XY " + Math.round(p.x) + "," + Math.round(p.y) : "", mute, shake);
    if (!camp.open && pause === 4) field(f, bagIndex);
    if (!camp.open && pause === 3 && f.atlas) chart2(f.atlas, p.x, p.y);
    if (!camp.open && victory) {
      g.fillStyle = "#06091bc9";
      g.fillRect(0, 253, 1280, 146);
      label("航 线 肃 清", 640, 301, 34, c.gold);
      label(f.title + " 已击败   ·   获得 " + f.j.loot.length + " 件战利品", 640, 361, 18, c.ice);
    }
    if (!camp.open && f.fork >= 0) {
      g.fillStyle = "#06091bec";
      g.fillRect(0, 0, 1280, 720);
      label("潮 印  ·  " + ["离港", "潮心", "首领前夜"][f.fork], 640, 112, 34, c.gold);
      label("潮印与航线绑定，持续到本次返航", 640, 168, 18, c.light);
      for (let i = 0; i < 3; i++) {
        const x2 = 309 + i * 330, desc = forks[f.fork][i * 2 + 1], [title2, info, col] = tides[f.draft[i]];
        g.fillStyle = "#121a2a";
        g.fillRect(x2 - 154, 220, 308, 307);
        g.strokeStyle = col;
        g.lineWidth = 1;
        g.strokeRect(x2 - 154, 220, 308, 307);
        glow(x2, 270, 90, col + "45");
        diamond(x2, 265, 24, 30, col);
        diamond(x2, 265, 21, 27, "#101724");
        label(String(i + 1), x2, 265, 20, col);
        label(title2, x2, 319, 27, col);
        label(info.slice(0, 16), x2, 361, 16, c.light);
        label(info.slice(16), x2, 385, 16, c.light);
        line(x2 - 110, 407, x2 + 110, 407, "#615542", 1);
        label(forks[f.fork][i * 2], x2, 436, 18, c.gold);
        label(desc.slice(0, 16), x2, 471, 15, c.dim);
        label(desc.slice(16), x2, 494, 15, c.dim);
      }
      label("按 1 / 2 / 3 或点击选择", 640, 585, 17, c.gold);
    }
  }
  loop(step, draw);
})();
