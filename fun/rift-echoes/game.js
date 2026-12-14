"use strict";
(() => {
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
  function label(t, x, y, size, color = c.light, align = "center", family = "Microsoft YaHei", weight = 500) {
    const outline = g === ctx && size >= 13 && color !== "#06071b";
    g.font = weight + " " + size + 'px "' + family + '",sans-serif';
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
    const arc = (n, r, offset, size) => {
      for (let i = 0; i < n; i++) {
        const a = offset + i * 2 * Math.PI / n;
        put(r * Math.cos(a), r * Math.sin(a), size, 3 * i);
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
  var keys = ["KeyW", "KeyA", "KeyS", "KeyD", "Space", "KeyJ", "KeyK", "KeyQ", "KeyE", "KeyR", "KeyF", "KeyV", "ShiftLeft", "Digit1", "Digit2", "Tab", "KeyT", "KeyI", "KeyM"];
  var ui = { zone: "裂隙试炼", title: "裂 隙 回 响", sub: "R I F T   E C H O E S", hero: "裂空者", dash: "疾风步", move: "移动", dodge: "闪避", pause: "暂停", resume: "按 ESC 继续", safe: "无敌", fps: "性能", rest: "已暂停" };

  // src/data/skills.ts
  function skill(name, windup, active, recovery, multiplier, shape, range, angle, stop, push, color, cd = 0, hits = 1, step2 = 0) {
    return { name, windup, active, recovery, multiplier, shape, range, angle, stop, push, color, cd, hits, step: step2 };
  }
  var ice = "#67edff";
  var gold = "#ffc071";
  var purple = "#bd87ff";
  var jade = "#57ffcd";
  var chain = [
    skill("横斩", 5, 3, 8, 1, "arc", 148, 155, 4, 3, ice, 0, 1, 15),
    skill("回旋斩", 6, 4, 9, 1.15, "arc", 162, 280, 5, 4, ice, 0, 1, 18),
    skill("上挑", 7, 4, 12, 1.3, "rect", 175, 145, 6, 2, jade, 0, 1, 16),
    skill("裂地斩", 9, 5, 16, 1.75, "circle", 196, 360, 8, 11, gold, 0, 1, 22),
    skill("蓄力斩", 10, 6, 16, 1.8, "arc", 214, 205, 7, 12, gold, 0, 1, 48),
    skill("月弧剑气", 8, 16, 8, 1.5, "rect", 512, 146, 3, 5, ice, 150),
    skill("燕返", 5, 23, 8, 0.8, "circle", 136, 360, 3, 1.4, purple, 300, 3),
    skill("升龙斩", 5, 5, 10, 1.9, "circle", 156, 360, 6, 2, jade, 220, 1, 35),
    skill("后撤斩", 3, 4, 12, 1.2, "arc", 210, 185, 5, 7, purple, 240),
    skill("五连绝影", 8, 21, 15, 1.1, "circle", 305, 360, 3, 1, gold, 0, 5),
    skill("凌空斩", 3, 4, 6, 0.9, "circle", 172, 360, 3, 1, jade),
    skill("追月斩", 3, 4, 6, 0.9, "circle", 185, 360, 4, 1, ice),
    skill("坠星", 4, 5, 14, 1.6, "circle", 214, 360, 8, 14, gold),
    skill("突进斩", 4, 6, 9, 1.4, "rect", 125, 125, 5, 5, ice, 180),
    skill("千刃", 12, 67, 16, 0.7, "circle", 900, 360, 2, 0.5, purple, 0, 12),
    skill("一闪", 3, 3, 15, 4.2, "rect", 320, 165, 8, 14, gold)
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

  // src/core/input.ts
  var Input = class {
    constructor() {
      this.down = new Uint8Array(keys.length);
      this.until = new Float64Array(keys.length).fill(-1);
      this.dirs = new Uint8Array(cfg.history);
      this.times = new Float64Array(cfg.history).fill(-Infinity);
      this.head = 0;
      this.frame = 0;
      this.motion = -1;
      this.motionUntil = 0;
      this.lastTap = -1;
      this.lastTime = -Infinity;
      this.sprintUntil = 0;
    }
    get x() {
      return this.down[3] - this.down[1];
    }
    get y() {
      return this.down[2] - this.down[0];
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
        const d = 5 + this.x - 3 * this.y;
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
    let last = performance.now(), start = last, acc = 0, count = 0, fps = 0, ms = 0;
    const tick = 1e3 / cfg.hz;
    function render(t) {
      const begin = performance.now();
      acc = Math.min(tick * cfg.catchUp, acc + Math.max(0, t - last));
      last = t;
      while (acc >= tick) {
        step2();
        acc -= tick;
      }
      if (t - start >= 500) {
        fps = Math.round(count * 1e3 / (t - start));
        start = t;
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
  var ctx2;
  var bus;
  var noise;
  function unlock() {
    if (!window.AudioContext) return;
    try {
      if (!ctx2) {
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
        ctx2 = ac;
      }
      if (ctx2.state === "suspended") void ctx2.resume();
    } catch {
    }
  }
  function note(freq, end, duration, level, delay = 0, kind = "sine") {
    if (!ctx2) return;
    const t = ctx2.currentTime + delay, gain = ctx2.createGain();
    gain.gain.setValueAtTime(1e-4, t);
    gain.gain.linearRampToValueAtTime(level, t + 3e-3);
    gain.gain.exponentialRampToValueAtTime(1e-4, t + duration);
    gain.connect(bus);
    if (kind === "noise") {
      const src = ctx2.createBufferSource(), filter = ctx2.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(freq, t);
      filter.frequency.exponentialRampToValueAtTime(end, t + duration);
      src.buffer = noise;
      src.connect(filter).connect(gain);
      src.start(t);
      src.stop(t + duration);
    } else {
      const src = ctx2.createOscillator();
      src.type = kind;
      src.frequency.setValueAtTime(freq, t);
      src.frequency.exponentialRampToValueAtTime(end, t + duration);
      src.connect(gain);
      src.start(t);
      src.stop(t + duration);
    }
  }
  function play(name, w) {
    if (!ctx2) return;
    if (name === "swing") {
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
      this.cleared = 0;
      this.found = 0;
      this.auto = false;
      this.revision = 0;
      this.land = lands[(tier - 1) % lands.length];
      const rand2 = randomStream(seed2 ^ Math.imul(tier, 7919));
      const start = [0, 3, 12, 15][rand2(4)], end = 15 - start;
      const pool = [0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 3, 3, 4, 4];
      for (let id = 0; id < 16; id++) {
        const kind = id === start ? 0 : id === end ? 1 : pool.splice(rand2(pool.length), 1)[0];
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
      this.target = this.rooms[start];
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
    search(start) {
      const next = this.next, q = this.queue;
      next.fill(-1);
      next[start] = start;
      q[0] = start;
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
    nearest(x, y) {
      const n = this.search(this.index(x, y));
      for (let i = 0; i < n; i++) {
        const id = this.queue[i];
        for (const r of this.rooms) if (!r.done && r.kind === (this.cleared === 8 ? 1 : 0) && this.index(r.x, r.y) === id) {
          this.route(r);
          return;
        }
      }
    }
    clear(x, y) {
      if (!this.active) return;
      this.active.done = true;
      this.active = null;
      this.cleared++;
      this.nearest(x, y);
    }
    waypoint(x, y) {
      const id = this.index(x, y), n = this.next[id];
      if (n < 0) return id;
      const ox = id % cols * tile + 50 - x, oy = Math.floor(id / cols) * tile + 50 - y;
      if (Math.abs(n - id) === 1 && Math.abs(oy) > 25 || Math.abs(n - id) === cols && Math.abs(ox) > 25) return id;
      return n;
    }
  };

  // src/entities/player.ts
  var clamp = (x, min, max) => Math.max(min, Math.min(x, max));
  var mix = (a, b, t) => a + (b - a) * t;
  var Player = class {
    constructor() {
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
    move(x, y) {
      const map = this.atlas;
      if (!map) {
        this.x = clamp(this.x + x, cfg.margin, cfg.w - cfg.margin);
        this.y = clamp(this.y + y, cfg.north, cfg.h - cfg.south);
        return;
      }
      if (map.valid(this.x + x, this.y)) this.x += x;
      if (map.valid(this.x, this.y + y)) this.y += y;
    }
    slide(angle, distance) {
      this.move(Math.cos(angle) * distance, Math.sin(angle) * distance);
    }
    step(k2, moveScale = 1) {
      this.px = this.x;
      this.py = this.y;
      this.pz = this.z;
      this.pcx = this.cx;
      this.pcy = this.cy;
      for (const g2 of this.trail) if (g2.age) g2.age--;
      if (this.cool && !--this.cool && ++this.charges < cfg.charges) this.cool = cfg.recharge;
      let vx = k2.x, vy = k2.y;
      if (this.atlas?.auto) {
        if (vx || vy || this.atlas.active) this.atlas.auto = false;
        else {
          const cell = this.atlas.waypoint(this.x, this.y);
          vx = cell % cols * tile + 50 - this.x;
          vy = Math.floor(cell / cols) * tile + 50 - this.y;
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
      let speed = len ? cfg.speed * moveScale : 0;
      if (this.dash) {
        const g2 = this.trail[k2.frame % cfg.trail];
        g2.x = this.x;
        g2.y = this.y;
        g2.z = this.z;
        g2.face = this.face;
        g2.age = cfg.trail;
        speed = cfg.distance * (2 * this.dash - 1) / cfg.dashFrames ** 2;
        this.z = 10 * Math.sin(Math.PI * --this.dash / cfg.dashFrames);
      } else if (len) this.stride += 0.29;
      this.move(this.dx * speed, this.dy * speed);
      const tx = this.x + this.dx * cfg.lead, ty = this.y * cfg.projection + this.dy * cfg.lead - cfg.offset;
      this.cx = clamp(mix(this.cx, clamp(this.cx, tx - cfg.deadX, tx + cfg.deadX), 0.2), 640, (this.atlas ? world : cfg.w) - 640);
      this.cy = clamp(mix(this.cy, clamp(this.cy, ty - cfg.deadY, ty + cfg.deadY), 0.2), Math.max(360, this.y * cfg.projection - 212), (this.atlas ? world : cfg.h) * cfg.projection - 360);
    }
  };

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

  // src/render/hero.ts
  var aura = layer(200, 200, () => glow(100, 100, 98, "#4deeffac"));
  function poly2(color, ...coords) {
    poly(color, ...coords);
    g.lineJoin = "round";
    g.strokeStyle = "#070917";
    g.lineWidth = 0.95;
    g.stroke();
  }
  function limb(x, y, u, v, w, tint) {
    line(x, y, u, v, c.night, w + 4);
    line(x, y, u, v, tint, w);
  }
  var unit = (n) => clamp(n, 0, 1);
  function sword(x, y, ang, len, tint) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    line(-15, 0, 13, 0, c.night, 7);
    line(-12, 0, 13, 0, c.gold, 3);
    poly2("#a6daff", 12, 0, 19, -6, len, -4, len - 18, 3, 20, 6);
    poly2(tint, 13, 0, len, -4, len - 18, 3, 20, 6);
    line(18, -5, len, -4, c.white, 2);
    poly2(c.gold, 7, -15, 18, 0, 7, 15, 12, 0);
    diamond(13, 0, 5, 4, c.light);
    diamond(13, 0, 3, 2, c.azure);
    g.restore();
  }
  function hero(x, y, face, stride, scale, immune, f2, time2 = 0, role = f2?.role ?? 0, gear2 = f2?.j?.data.gear ?? []) {
    const id = f2?.move ?? -1, s = f2?.moves[id], frame = f2?.frame ?? 0;
    const t = s ? frame - s.windup - 1 : -1;
    const charge = (f2?.charge ?? 0) / rules.charge;
    const wind = s ? unit(frame / s.windup) : charge;
    const active = s ? unit((t + 1) / s.active) : 0;
    const returnT = s ? unit((t - s.active + 1) / s.recovery) : 0;
    const heavy = id === 4 /* Heavy */ || id === 3 /* Slam */ || id === 12 /* Dive */;
    const rise = id === 2 /* Lift */ || id === 7 /* Rise */;
    const rapid = s && s.hits > 1, beat = f2?.beat ?? 0;
    const strike = s && t >= 0 ? rapid && active < 1 ? 0.72 + 0.28 * Math.cos(t * 1.5) : 1 - returnT ** 1.5 : 0;
    const load = wind * (1 - unit(strike * 3)) * (1 - returnT);
    const hurt = (f2?.hurt ?? 0) / rules.stun, run = Math.sin(stride);
    const tilt = (heavy ? 0.5 : 0.34) * strike - 0.24 * load - 0.55 * hurt + (immune && !s ? 0.52 : 0);
    const dip = (heavy ? 10 : 5) * strike + (rise ? 14 : 7) * load + Math.abs(run) * 2 - 2 * Math.sin(time2 * 0.058);
    const hip = -62 + dip;
    const tint = s?.color ?? (charge ? "#ffc869" : c.ice);
    const yaw = f2 ? Math.atan2(Math.sin(f2.angle) * 0.74, Math.abs(Math.cos(f2.angle))) : 0;
    const dir = rise ? 1 : heavy ? -1 : id === 1 /* Spin */ || id === 11 /* Sky2 */ || rapid && beat % 2 ? 1 : -1;
    const sweep2 = (rise || heavy ? 1.35 : 1.13) * dir;
    const swing = rapid ? unit((t - beat * s.active / s.hits) / (s.active / s.hits)) : active;
    const follow = t < 0 ? sweep2 * wind : sweep2 * (swing * -0.95);
    const angle = mix(-0.56, (rise || heavy ? yaw * 0.45 : yaw) + follow, s ? 1 - returnT : charge);
    g.save();
    g.translate(x, y);
    g.scale(face * scale, scale);
    g.lineCap = "round";
    if (immune || charge) {
      g.globalCompositeOperation = "lighter";
      g.globalAlpha *= 0.38 + charge * 0.5;
      g.drawImage(aura, -95, -138);
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
    }
    const edge = (i, base) => gear2[i] ? colors[gear2[i].quality] : base;
    const body = gear2[3]?.base ?? -1, head = gear2[2]?.base ?? -1;
    const cloth = ["#175478", "#902f50", "#261f46"][body] ?? ["#007bc5", "#8432c8", "#cc3628"][role];
    const steel = ["#e9d5ad", "#db6b44", "#64618b"][body] ?? ["#74ceff", "#f58cfa", "#ffaf1a"][role];
    const trim2 = edge(3, c.gold), skin = ["#e0a47b", "#f0bd95", "#ac704e"][role];
    const hair = ["#31252b", "#ece5da", "#3e2d29"][role], black = "#121421";
    const wave = Math.sin(time2 * 0.11) * 4, drag = strike * 18 + Math.abs(run) * 9;
    g.save();
    g.translate(0, hip);
    g.rotate(tilt * 0.5);
    poly2(black, -13, -40, -31, 9, -53 - drag, 43 + wave, -21, 39, 7, 49, 13, -32);
    poly2(cloth, -12, -39, -48 - drag, 40 + wave, -24, 32, -9, 42, 6, -4, 7, -35);
    poly2("#0e152752", -9, -31, -27, 31, -11, 27, 4, -7);
    line(-13, -34, -46 - drag, 39 + wave, trim2, 1.4);
    g.restore();
    for (const sign of [-1, 1]) {
      const foot = sign * (14 + strike * 11 + run * 16 + load * 4);
      const ankle = -5 - Math.max(0, sign * run) * 15 - (f2?.air ? sign === 1 ? 12 : 5 : 0);
      const knee = foot * 0.63 + 5 + dip * 0.58, ky = hip * 0.52 - Math.max(0, sign * run) * 7;
      limb(sign * 6, hip, knee, ky, 11, "#323346");
      line(sign * 6 + 4, hip, knee + 4, ky, "#55516a", 2);
      limb(knee, ky, foot, ankle, 8, "#352632");
      poly2(steel, knee - 5, ky, knee + 6, ky, foot + 3, ankle - 5, foot, ankle - 8);
      diamond(knee, ky, 7, 9, black);
      diamond(knee, ky, 6, 7, steel);
      line(knee - 4, ky - 2, knee + 4, ky - 2, trim2, 1);
      poly2(black, foot - 6, ankle - 6, foot + 4, ankle - 5, foot + 12, ankle + 1, foot + 11, ankle + 5, foot - 6, ankle + 5);
      line(foot - 5, ankle + 3, foot + 10, ankle + 3, steel, 1.4);
    }
    g.translate(0, hip);
    g.rotate(tilt);
    const off = gear2[1]?.base ?? (role === 2 ? 1 : -1), ox = -27 - strike * 9, oy = 1 - load * 9;
    limb(-13, -34, -24, -18, 8, cloth);
    limb(-24, -18, ox, oy, 7, steel);
    ellipse(ox, oy, 5, 6, skin);
    const broad = role === 2 ? 21 : role === 1 ? 14 : 17;
    poly2(black, -broad, -34, 0, -45, broad, -34, 12, -5, 22, 15, 3, 10, -22, 19, -12, -5);
    poly2(cloth, -broad, -34, 1, -42, broad, -34, 10, -4, 17, 12, 1, 7, -18, 16, -10, -4);
    if (role === 1 || body === 1) {
      poly2(cloth, -11, -10, -29, 43, -7, 37, 2, 14, 15, 39, 24, 35, 10, -9);
      line(-10, 0, -22, 39, trim2, 2);
      line(7, 1, 19, 35, trim2, 2);
    }
    poly2(steel, -broad, -36, -5, -38, 4, -32, 12, -39, broad, -34, 12, -22, 3, -17, -12, -23);
    poly2("#101a3066", -broad, -36, 2, -29, 3, -17, -12, -23);
    for (let i = 0; i < 3; i++) {
      const q = -21 + i * 5;
      poly2(body === 1 ? cloth : "#343043", -12, q, 3, q + 4, 12, q, 10, q + 5, 3, q + 8, -11, q + 5);
      line(-11, q, 3, q + 4, body === 0 ? steel : trim2, body === 0 ? 3 : 1);
      line(3, q + 4, 12, q, steel, 1.3);
    }
    line(-12, -2, 11, -5, "#472833", 6);
    diamond(2, -4, 5, 4, trim2);
    diamond(2, -4, 3, 2, black);
    for (const sign of [-1, 1]) {
      const u = sign * broad, w = body === 0 || role === 2 ? 13 : 9;
      poly2(black, u - sign * 8, -30, u - sign * 4, -42, u + sign * w, -39, u + sign * (w + 2), -27, u, -25);
      poly2(steel, u - sign * 7, -32, u - sign * 3, -41, u + sign * w, -38, u + sign * w, -30, u, -27);
      line(u - sign * 3, -40, u + sign * w, -38, trim2, 2);
      if (body === 2 || body === 0) diamond(u + sign * 5, -40, 4, 11, steel);
    }
    poly2(cloth, -9, -39, -44 - drag, -46 + wave, -67 - drag, -40 + wave, -39 - drag, -52 + wave, 2, -45);
    line(-12, -43, -43 - drag, -48 + wave, trim2, 1);
    g.save();
    g.translate(2, -52 + hurt * 5);
    g.rotate(-tilt * 0.75);
    line(-1, 6, 0, 13, skin, 9);
    if (role === 1) poly2(hair, -7, -6, -15, 0, -23, 24, -9, 15, 0, 3);
    ellipse(0, -1, 10, 12, hair);
    poly2(skin, -7, -4, 5, -9, 9, -4, 9, 1, 11, 4, 9, 5, 8, 9, 4, 11, -3, 8, -7, 4);
    poly2("#833c3669", -6, -3, 0, -5, -1, 4, 4, 11, -4, 8);
    ellipse(-6, 2, 2, 3, skin);
    line(2, -1, 7, -2, hair, 1.7);
    line(3, 1, 7, 0.4, black, 1.4);
    ellipse(5, 0.8, 0.65, 0.65, c.white);
    line(4, 7, 8, 6, "#7e4035", 1);
    if (role === 2) poly2(hair, -5, 1, 2, 6, 9, 5, 6, 14, -3, 9);
    poly2(hair, -9, 6, -12, -8, -5, -14, 6, -13, 12, -6, 5, -8, 0, -2, 0, -6, -6, 2, -5, -3);
    for (let i = 0; i < 3; i++) line(-8 + i * 3, -6, 1 + i * 3, -12, "#ffffff4d", 1);
    const rim = edge(2, c.gold);
    if (head === 0) {
      poly2(rim, -11, -13, -5, -8, 1, -18, 6, -9, 11, -14, 9, -5, -9, -3);
      diamond(2, -9, 2, 4, c.azure);
    } else if (head === 1) {
      poly2("#9eb4ce", -11, 5, -12, -8, -4, -15, 6, -14, 12, -4, -2, -3, -1, 8, -7, 11);
      poly2("#46546d", -10, -6, -3, -11, -5, 7, -9, 5);
      line(-11, -4, 11, -5, rim, 2);
      line(8, -4, 10, 4, rim, 2);
    } else if (head === 2) {
      poly2("#343057", -15, 14, -13, -9, 0, -19, 13, -9, 15, 10, 8, -4, 4, -9, -5, -3, -4, 9);
      line(-13, 12, -5, -4, rim, 2);
      line(-5, -4, 4, -10, rim, 2);
      line(4, -10, 13, -6, rim, 2);
    }
    g.restore();
    for (let i = 0; i < 4; i++) line(-13 + i * 2, -34, -16 + i * 2, -28, black, 0.8);
    if (gear2[5]) {
      const gem = gear2[5].base;
      line(-8, -40, 4, -24, edge(5, trim2), 1.5);
      line(4, -24, 12, -39, edge(5, trim2), 1.5);
      const col = ["#65ffec", "#d48bff", "#ffcb48"][gem];
      glow(4, -24, 14, col + "ac");
      diamond(4, -24, 5, 7, black);
      diamond(4, -24, 4, 6, col);
    }
    const sx = broad, sy = -31;
    const handX = sx + Math.cos(angle) * (18 + strike * 17) - load * 9;
    const handY = sy + Math.sin(angle) * 23 + 18 - load * 14;
    const elbowX = (sx + handX) / 2 - 4, elbowY = (sy + handY) / 2 + 15 - strike * 8;
    limb(sx, sy, elbowX, elbowY, 8, cloth);
    limb(elbowX, elbowY, handX, handY, 7, steel);
    line(elbowX, elbowY - 2, handX, handY - 2, trim2, 1.5);
    const weapon = gear2[0]?.base ?? role, metal = edge(0, c.gold);
    if (!weapon) sword(handX, handY, angle, 78 + strike * 20, gear2[0] ? metal : tint);
    else {
      g.save();
      g.translate(handX, handY);
      g.rotate(angle - 0.36 + strike * 0.36);
      line(-39, 0, 59, 0, c.night, 8);
      line(-39, 0, 59, 0, metal, 4);
      if (weapon === 1) {
        ellipse(58, 0, 17, 12, metal, 3);
        diamond(59, 0, 24, 9, "#bf74ff");
        diamond(59, 0, 17, 4, c.white);
        glow(59, 0, 37, "#cf89ffac");
      } else {
        poly2("#805344", 43, -20, 67, -25, 67, 25, 43, 20);
        line(67, -25, 67, 25, metal, 5);
        diamond(54, 0, 6, 12, metal);
      }
      g.restore();
    }
    ellipse(handX, handY, 5, 6, "#382534");
    line(handX - 3, handY - 2, handX + 3, handY - 3, skin, 3);
    if (gear2[4]) {
      const col = ["#ffd17a", "#89faff", "#ff525c"][gear2[4].base];
      glow(handX, handY, 22, col + "ba");
      ellipse(handX, handY, 9, 9, edge(4, trim2), 1.5);
      diamond(handX + 9 * Math.cos(time2 * 0.07), handY + 9 * Math.sin(time2 * 0.07), 3, 4, col);
    }
    if (off >= 0) {
      const u = ox + (f2?.guard ? 52 : 0), v = oy - 8, rim2 = edge(1, c.gold);
      if (off === 1) {
        poly2(rim2, u - 20, v - 19, u, v - 29, u + 20, v - 19, u + 16, v + 11, u, v + 30, u - 16, v + 11);
        diamond(u, v, 18, 25, "#483144");
        diamond(u, v, 10, 16, rim2);
        diamond(u, v, 5, 10, cloth);
      } else if (off === 0) {
        ellipse(u, v, 19, 23, rim2);
        ellipse(u, v, 16, 20, "#3a657d");
        diamond(u, v, 12, 19, "#90f7ff");
        diamond(u, v, 7, 15, c.white);
      } else {
        for (let i = 0; i < 3; i++) poly2(i === 1 ? rim2 : "#a6eee5", u, v, u - 20 - i * 15, v - 39 + i * 12, u - 15, v - 3);
        diamond(u, v, 5, 10, rim2);
      }
    }
    if (f2?.guard || f2?.plate) ellipse(0, -8, 50, 60, c.gold, 3);
    if (charge) {
      glow(handX, handY, 30 + 40 * charge, "#ffac3390");
      diamond(handX, handY, 3, 7 + charge * 17, c.light);
    }
    if (immune && !s) ellipse(0, -4, 47, 53, c.ice, 2);
    g.restore();
  }

  // src/ui/hud.ts
  var red = "#ff5471";
  var gold2 = "#ffcb72";
  var bar = [0, 4 /* Heavy */, 5 /* Wave */, 6 /* Swallow */, 7 /* Rise */, 9 /* Finish */, 14 /* Storm */];
  var trim = layer(1280, 720, () => {
    g.drawImage(vignette, 0, 0);
    poly("#060814ed", 0, 0, 339, 0, 303, 83, 0, 100);
    poly("#ffcd29", 0, 89, 305, 77, 296, 85, 0, 95);
    poly("#08091af2", 457, 18, 839, 18, 812, 57, 436, 57);
    poly("#fa384a", 455, 18, 472, 18, 450, 57, 435, 57);
    poly("#070917ec", 0, 604, 355, 597, 331, 720, 0, 720);
    poly("#070917e8", 1052, 608, 1280, 594, 1280, 720, 1020, 720);
    poly("#f2c334", 0, 601, 348, 592, 336, 598, 0, 608);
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
    label(ui.title, 104, 49, 27, "#ffdf58", "left", "Microsoft YaHei", 900);
    label(ui.sub, 105, 77, 10, c.gold, "left", "Georgia");
    label("Tab  全图    ·    H  招式表    ·    Esc  暂停", 1230, 48, 15, c.light, "right");
    label("WASD   移动", 1075, 640, 15, c.dim, "left");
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
      label("寻宝 +" + (f2.j.stats.寻宝 + rules.loot[f2.rank] + f2.j.reward) + "%", 1185, 248, 14, gold2);
      if (f2.runes || f2.shield) label(f2.runes + (f2.shield ? "  护盾 " + f2.shield : ""), 175, 590, 17, gold2);
    }
    label(f2.hp + " / " + f2.maxHp, 303, 617, 15, c.light, "right");
    meter(43, 642, 260, f2.hp / f2.maxHp, red, 10);
    meter(84, 677, 174, f2.energy / 100, c.ice);
    label(String(f2.energy), 301, 677, 14, c.ice, "right");
    for (let i = 0; i < (f2.role === 1 ? 3 : 5); i++) diamond(341, 617 + i * 16, 5, 7, i < (f2.role === 1 ? f2.runes.length : f2.points) ? gold2 : c.line);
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
    for (let i = 0; i < 12; i++) {
      g.rotate(tau / 12);
      poly("#0b0d1c", -24, -19, 3, -51, 23, -12, 0, 14);
    }
    g.restore();
    const color = f2.rank >= 4 ? gold2 : c.ice;
    label(rules.ranks[f2.rank], 1185, 118, 49, color, "center", "Georgia", 700);
    meter(1136, 152, 98, Math.min(1, (f2.score - rules.thresholds[f2.rank]) / ((rules.thresholds[f2.rank + 1] ?? 261) - rules.thresholds[f2.rank])), color, 3);
    label(rules.bonusLabel + " +" + Math.round(rules.bonus[f2.rank] * 100) + "%", 1185, 174, 14, c.light);
    if (f2.combo) label(f2.combo + " " + rules.hit, 1185, 212, 22, gold2);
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
      meter(425, 104, 430, b.broken ? b.broken / rules.breakTime[2] : b.armor / rules.armor[2], b.broken ? c.ice : gold2, 3);
    }
    if (f2.atlas && !f2.atlas.active) {
      const a = f2.atlas;
      label((a.auto ? "X 停止" : "X 自动前往") + "　·　" + ["下一战区", "首领", "宝匣", "涌泉", "祭台"][a.target.kind] + "　/　Tab 选择目的地", 640, 77, 17, c.ice);
    }
    if (f2.frost) label("霜冻  ·  移速 -40%", 640, 519, 17, c.ice);
    if (f2.slow) {
      label("完美闪避   ·   J 一闪", 640, 567, 20, c.ice);
    } else if (!f2.started || f2.duration) {
      g.fillStyle = "#0b0c20de";
      g.fillRect(410, 548, 460, 37);
      label(!f2.started ? f2.role ? role.intro : rules.prompt : f2.notice, 640, 567, 17, c.gold);
    } else if (f2.move >= 0 || f2.charge) {
      label(f2.charge ? "蓄力  " + Math.round(100 * f2.charge / rules.charge) + "%" : f2.moves[f2.move].name, 640, 582, 20, f2.charge ? gold2 : f2.moves[f2.move].color);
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
        label("战区 " + f2.wave + " / 9    ·   击破 " + f2.kills + "   ·   最高 " + f2.best + " 连击", 640, 350, 21, gold2);
        label(rules.retry, 640, 411, 19, c.ice);
      } else if (pause2 === 2) {
        label(role.name + "   /   招 式 表", 640, 76, 28, c.light);
        for (let i = 0; i < rules.help.length; i++) {
          const y = 146 + i * 48;
          label(f2.role && i < 7 ? role.skills[i] + "  " + rules.keys[i] : rules.help[i][0], 278, y, 17, c.ice, "left");
          label(f2.role && i < 7 ? (f2.role === 1 ? ["远程电弧，按住连续施法", "蓄力范围轰击", "穿透直线，附加灼印", "周身三段冰霜，减速敌人", "震起附近敌人", "积累两枚符文后引爆，三系齐全伤害更高", "满法力时全屏雷暴"] : ["近身四段重击", "按下前 12 帧格挡，成功后 J 反击", "远程穿透", "连续三次盾冲", "震起附近敌人", "五颗星发动山崩", "满怒发动，获得 5 秒无敌"])[i] : rules.help[i][1], 507, y, 16, c.light, "left");
          line(278, y + 22, 1004, y + 22, "#42456777");
        }
        label("H  或  Esc  返回", 640, 656, 16, gold2);
      } else {
        label(ui.rest, 640, 277, 38, c.light);
        label("H  招式表     M  声音 " + (mute2 ? "关" : "开") + "     B  震屏 " + (shake2 ? "开" : "关") + "     F1  性能", 640, 360, 17, c.ice);
        label(ui.resume + "　 ·　 Enter 返回营地", 640, 427, 19, c.gold);
      }
    }
  }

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
    get reward() {
      return this.risk ? 45 : 0;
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
      const gold5 = Math.ceil((this.ilvl + 2) * (type + 1) * 3 * (1 + this.stats.金币 / 100));
      this.data.gold += gold5;
      this.earned += gold5;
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
      return chain.map((base, i) => {
        const s = { ...base };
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
      this.chapter = -1;
      this.form = 0;
    }
    get z() {
      return Math.sin(this.air / rules.launch * Math.PI) * 83;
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
      this.numbers = Array.from({ length: 64 }, () => ({ x: 0, y: 0, age: 0, damage: 0, crit: false, heavy: false }));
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
      this.beams = Array.from({ length: 18 }, () => ({ x: 0, y: 0, life: 0, q: 0, name: "" }));
      this.frost = 0;
      this.echo = 0;
      this.bossTime = 0;
      this.traps = Array.from({ length: 26 }, () => ({ x: 0, y: 0, life: 0, radius: 0, total: 55 }));
      this.fork = -1;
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
        this.potions = j.risk === 4 ? 1 : 3;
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
    explore(p2, k2) {
      const a = this.atlas, j = this.j;
      this.move = this.queued = -1;
      this.grace = this.air = this.charge = 0;
      p2.step(k2, 1.75 * (1 + j.stats.移速 / 100));
      k2.frame++;
      if (!p2.dash) p2.z = 0;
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
          if (a.target === r) {
            a.auto = false;
            a.nearest(p2.x, p2.y);
          }
        }
        return;
      }
    }
    decide(option, p2) {
      const j = this.j;
      if (!j || this.fork < 0 || option < 0 || option > 2) return;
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
        n = Math.max(1, Math.round(n * (1 + 0.22 * (j.tier - 1)) * (j.risk === 1 ? 1.2 : 1) * (j.route[1] === 2 ? 1.2 : 1) * (j.key(5) ? 1.2 : 1) * (j.role === 2 && j.path === 1 ? 1.15 : 1) * Math.max(0.4, 1 - a.减伤 / 100) * 220 / (220 + a.护甲)));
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
      }
    }
    environment(p2, k2) {
      const j = this.j;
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
      if ((j.risk === 2 || j.route[2] === 2) && j.frames % 145 === 0) this.trap(p2.x, p2.y, 89);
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
        this.ripple(a.x, a.y * cfg.projection, foes[this.chapter].color, a.radius, true);
        if (!p2.immune && !this.hurt && Math.hypot(a.x - p2.x, a.y - p2.y) < a.radius) {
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
          const scale = (1 + 0.54 * (t - 1)) * (1 + 0.19 * (t - 1));
          e.chapter = this.chapter;
          e.form = duel ? 3 : (i + this.wave - 1) % 3;
          e.cool = i * 5;
          const hp = (duel ? 780 : rules.maxHp[e.type]) * scale * (this.j.risk === 3 ? 1.35 : 1) * (duel ? 1 + (t - 1) * 0.18 : 1 + (this.wave - 1) * 0.046);
          e.armor = rules.armor[e.type] * (1 + 0.065 * (t - 1));
          e.hp = e.max = e.lag = Math.round(hp);
          e.armor *= this.j.risk === 3 ? 1.35 : 1;
        }
        e.place(p2.x + (duel ? 245 : offset[0]) * (p2.x > (this.atlas?.active?.x ?? cfg.w / 2) ? -1 : 1), p2.y + offset[1] * (p2.y < 500 ? -1 : 1));
      }
      if (duel) {
        this.tell(this.title + "  ·  重击破防", 84);
        this.sound("boss", 1);
      }
      if (this.wave > 1) this.hp = Math.min(this.maxHp, this.hp + Math.round(this.maxHp * 0.07));
    }
    ripple(x, y, color, size, ring2 = false, angle = 0) {
      const a = this.impacts[this.burst++ % this.impacts.length];
      a.x = x;
      a.y = y;
      a.angle = angle;
      a.age = ring2 ? 22 : 12;
      a.color = color;
      a.size = size;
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
      for (const e of this.ghosts) {
        if (!e.hp) continue;
        const x = e.x - p2.x, y = e.y - p2.y, d = Math.hypot(x, y);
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
      }
      if (id === 12 /* Dive */) {
        this.air = 0;
        this.airQueue = 0;
        this.pendingDive = false;
      }
      this.aim(p2, k2, id === 6 /* Swallow */ || id === 13 /* Dash */ ? 440 : s.range + s.step + 60);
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
      const crit = id === 15 /* Counter */ || !this.role && j?.path === 1 && air || !this.role && j?.path === 2 && this.strength === 1 || Math.random() < rules.crit + ((j?.stats.暴击 || 0) + (j?.route[1] === 2 ? 20 : 0) + (j?.support(id, 10) ? 18 : 0)) / 100;
      let mult = s.multiplier + 2 * this.strength;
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
            this.ripple(e.x, e.y * 0.7, "#dcffff", 152, true);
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
          this.ripple(e.x, e.y * 0.7, "#ff6523", 130, true);
        }
        if (crit && j.support(id, 8)) {
          p2.charges = cfg.charges;
          p2.cool = 0;
        }
        if (crit && !j.role && j.path === 0) for (let i = 0; i < this.cd.length; i++) this.cd[i] = Math.max(0, this.cd[i] - 30);
      }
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
          this.ripple(e.x, e.y * cfg.projection, "#ffd681", 155, true);
        }
      }
      const heavy = s.stop >= 7 || last && s.hits > 1 || broken || crit;
      if (e.type !== 2 || e.broken || !e.hp) {
        e.wind = 0;
        e.swipe = 0;
        e.cool = 15;
        e.angle = angle;
        e.push = (e.hp ? s.push : Math.max(8, s.push)) * (e.type === 2 ? 0.17 : 1) * (1 + this.strength * 0.5);
        if (id === 2 /* Lift */ || id === 7 /* Rise */ || id === 9 /* Finish */ && last) e.air = rules.launch;
        if (id === 10 /* Sky */ || id === 11 /* Sky2 */) e.air = 19;
        if (id === 3 /* Slam */ || id === 12 /* Dive */) {
          e.air = 0;
          this.ripple(e.x, e.y * cfg.projection, s.color, 95, true);
        }
        if (id === 7 /* Rise */) {
          this.air = 34;
          this.airHits = 0;
        }
      }
      e.reel = heavy ? 17 : 12;
      if (!e.hp) {
        this.kills++;
        e.fall = 36;
        e.wind = 0;
        this.scatter(x, y, "#ff426c", angle, 22, true);
        if (j) {
          const before = j.data.level, item = j.kill(e.type, this.rank);
          this.heal(j.stats.击杀回复 + (j.data.level - before) * 10);
          if (item) {
            const a = this.beams[this.kills % this.beams.length];
            a.x = e.x;
            a.y = e.y * 0.7;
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
      }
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
      const force = last && s.hits > 1 ? 8 : clamp(s.stop + (heavy ? 2 : 0) + Number(!e.hp), 2, 8);
      if (!this.freeze) this.sound("strike", force);
      this.shakeAngle = angle;
      this.shake = 14;
      this.power = Math.max(this.power, force);
      this.freeze = Math.max(this.freeze, force);
      if (heavy) this.flash = 3;
      const n = this.numbers[this.next++ % this.numbers.length];
      n.x = x + (this.next % 3 - 1) * 24;
      n.y = y - 48;
      n.age = 38;
      n.damage = damage;
      n.crit = crit;
      n.heavy = heavy;
      this.ripple(x, y, heavy ? "#ffc56a" : s.color, heavy ? 96 : 64, false, angle + (this.combo % 2 ? 0.6 : -0.6));
      this.scatter(x, y, s.color, angle, heavy ? 25 : 15);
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
        if (this.role === 2) this.guard = 12;
        return this.air ? 12 /* Dive */ : 4 /* Heavy */;
      }
      if (k2.take(5)) return this.counter ? 15 /* Counter */ : 0 /* Cut */;
      return -1;
    }
    attack(p2, k2) {
      const request = this.request(k2);
      const airborne = this.move === 7 /* Rise */ || this.air > 0;
      if (airborne && request === 0 /* Cut */) this.airQueue = Math.min(2, this.airQueue + 1);
      else if (airborne && (request === 4 /* Heavy */ || request === 12 /* Dive */)) this.pendingDive = true;
      else if (request >= 0 && (this.queued < 0 || request !== 0 /* Cut */)) this.queued = request;
      if (this.move >= 0 && this.connected && this.move <= 4 /* Heavy */ && this.queued >= 4 /* Heavy */) {
        const s2 = this.moves[this.move];
        if (this.frame >= s2.windup + s2.active + Math.ceil(s2.recovery * 0.35)) {
          this.move = -1;
          this.grace = 0;
        }
      }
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
        p2.slide(this.angle, Math.max(0, Math.min(s.step / 4, d - 60)));
      }
      if (id === 14 /* Storm */ || id === 9 /* Finish */ || id === 15 /* Counter */) p2.immune = true;
      if (t >= 0 && t < s.active) {
        const beat = Math.floor(t * s.hits / s.active);
        if (this.beat !== beat) {
          this.beat = beat;
          this.serial++;
          if (id === 6 /* Swallow */ && beat > 0) this.aim(p2, k2, 450);
          if (id === 3 /* Slam */ || id === 12 /* Dive */) this.ripple(p2.x, p2.y * cfg.projection, s.color, s.range, true);
          if (id === 9 /* Finish */ || id === 14 /* Storm */) {
            this.ripple(p2.x, p2.y * cfg.projection - 45, s.color, beat === s.hits - 1 ? 380 : 240, false, beat * 2.4);
            if (beat === s.hits - 1) {
              this.ripple(p2.x, p2.y * cfg.projection, s.color, id === 14 /* Storm */ ? 575 : 320, true);
              this.scatter(p2.x, p2.y * cfg.projection - 40, s.color, 0, 44, true);
              this.sound("break", 1);
            }
            this.sound("swing", 4);
          }
        }
        if (id === 6 /* Swallow */ && this.role !== 1 || id === 13 /* Dash */ || id === 8 /* Retreat */ || id === 15 /* Counter */) {
          p2.immune = true;
          const a = this.trails[this.shadow++ % this.trails.length];
          a.x = p2.x;
          a.y = p2.y;
          a.face = p2.face;
          a.age = 12;
          p2.slide(this.angle, id === 8 /* Retreat */ ? -37.5 : id === 15 /* Counter */ ? 57 : id === 13 /* Dash */ ? 30 : 21);
        }
        const range = id === 5 /* Wave */ ? Math.min(1, ((t + 1) * s.hits - this.beat * s.active) / s.active) * s.range : s.range;
        for (const e of this.ghosts) if (e.hp && e.mark !== this.serial && inside(e.x - p2.x, e.y - p2.y, this.angle, s.shape, range, s.angle)) this.hit(e, p2);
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
        if (e.air) e.air--;
        if (e.chill) e.chill--;
        if (e.ice) {
          e.ice--;
          continue;
        }
        if (e.broken && !--e.broken) e.armor = rules.armor[e.type];
        if (e.push > 0.1) {
          e.place(e.x + Math.cos(e.angle) * e.push, e.y + Math.sin(e.angle) * e.push);
          e.push *= 0.8;
        }
        if (e.broken || e.air || !boss && e.reel > 3) continue;
        const x = p2.x - e.x, y = p2.y - e.y, d = Math.hypot(x, y) || 1;
        if (e.cool) e.cool--;
        if (e.swipe) {
          e.swipe--;
          continue;
        }
        if (e.wind) {
          if (!--e.wind) {
            e.swipe = 9;
            e.cool = Math.round((boss ? e.hp < e.max * 0.5 ? 22 : 40 : mob.cool) * (this.j?.risk === 4 ? 0.65 : 1));
            const move2 = e.action;
            const touches = (u, v) => inside(u, v, e.angle, move2.shape, move2.range, move2.angle);
            const hit = touches(x, y);
            const escaped = p2.dash && p2.immune && touches(this.dodgeX - e.x, this.dodgeY - e.y);
            if (move2.effect === "rush") e.place(e.x + Math.cos(e.angle) * move2.range * 0.72, e.y + Math.sin(e.angle) * move2.range * 0.72);
            if (move2.effect === "mine") this.trap(e.x + x, e.y + y, boss ? 106 : 72);
            if (hit && this.guard) {
              this.defend();
              this.guard = 0;
              this.charge = 0;
              this.move = this.queued = -1;
            } else if ((hit || escaped) && p2.immune && p2.dash && !this.slow) {
              this.defend();
            } else if (hit && !p2.immune && !this.hurt) {
              if (Math.random() < Math.min(0.6, (this.j?.stats.格挡率 || 0) / 100)) {
                this.tell("格挡");
                continue;
              }
              this.wound(move2.damage);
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
              this.scatter(p2.x, p2.y * cfg.projection - 38, "#ff5677", e.angle, 14);
              for (let i = 0; i < 5; i++) p2.slide(e.angle, move2.effect === "pull" ? -21 : move2.effect === "push" ? 28 : boss ? 7 : 3);
            }
          }
        } else {
          e.pattern = e.swing % 3;
          const next = e.action;
          const reach = e.chapter < 0 ? boss ? e.swing % 3 === 1 ? 320 : 155 : 80 : next.range * 0.83;
          const retreat = next.shape === "ring" && d < next.angle + 20;
          if (d < reach && (!retreat || ++e.cast >= 26) && !e.cool && threats < mob.limit) {
            e.cast = 0;
            e.pattern = e.swing++ % 3;
            e.angle = Math.atan2(y, x);
            e.wind = e.action.wind;
            threats++;
            if (boss) this.sound("boss", 0.4);
          } else {
            const ranged = e.chapter >= 0 && !boss && next.range > 350;
            const speed = retreat ? -3 : d > (boss ? 115 : ranged && e.swing === 0 ? 205 : 72) ? rules.speed[e.type] * (this.j?.risk === 1 ? 1.3 : 1) * (this.j?.route[0] === 2 && this.wave < 6 ? 1.35 : 1) * (next.effect === "rush" ? 1.42 : 1) * (e.chill ? 0.4 : 1) : d < 54 ? -mob.speed : 0;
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
    step(p2, k2) {
      if (!this.hp || this.j?.finished || this.fork >= 0) return;
      for (const a of this.beams) if (a.life) a.life--;
      if (!this.started) {
        for (let i = 0; i <= 11; i++) if (k2.down[i] || k2.until[i] > k2.frame) this.started = true;
        if (!this.started) return;
      }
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
      if (this.atlas && !this.atlas.active) {
        this.explore(p2, k2);
        return;
      }
      if (this.counter) this.counter--;
      if (this.air) this.air--;
      const dashing = p2.dash > 0;
      p2.step(k2, this.hurt || this.move === 14 /* Storm */ || this.move === 9 /* Finish */ ? 0 : (this.move >= 0 || this.charge ? 0.32 : 1) * (this.frost ? 0.6 : 1) * (1 + (this.j?.stats.移速 || 0) / 100));
      if (this.j && p2.cool === cfg.recharge) p2.cool = Math.ceil(cfg.recharge / (1 + this.j.stats.闪避恢复 / 100));
      if (this.plate) p2.immune = true;
      if (!dashing && p2.dash) {
        this.dodgeX = p2.px;
        this.dodgeY = p2.py;
      }
      if (dashing || p2.dash || this.hurt) {
        this.move = this.queued = -1;
        this.charge = this.grace = this.air = 0;
      } else this.attack(p2, k2);
      if (!p2.dash) p2.z = this.move === 12 /* Dive */ ? 66 * clamp(1 - this.frame / 5, 0, 1) : this.air ? Math.min(66, this.air * 8, (35 - this.air) * 10) : 0;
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
          this.tell("战区肃清   ·   X 引路    Tab 地图", 90);
          this.move = this.queued = -1;
          this.air = this.charge = 0;
          for (const t of this.traps) t.life = 0;
        }
        if (this.j && [2, 5, 8].includes(this.wave)) {
          this.fork = [2, 5, 8].indexOf(this.wave);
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
  var gold3 = "#ffb32b";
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
        cut(gold3, -24, -44, -32, -77, -12, -61, 0, -87, 13, -62, 32, -76, 22, -44);
        poly("#b8431a", -22, -48, -27, -67, -10, -54, 17, -47);
        diamond(0, -58, 5, 10, hot);
      }
      function gear2(r, n = 10) {
        g.save();
        for (let i = 0; i < n; i++) {
          g.rotate(tau / n);
          rod(0, r - 5, 0, r + 5, 8, gold3);
        }
        dot(0, 0, r, r, mid);
        dot(0, 0, r * 0.73, r * 0.73, ink2);
        dot(0, 0, r * 0.54, r * 0.54, gold3);
        for (let i = 0; i < n; i++) {
          g.rotate(tau / n);
          line(0, 0, 0, r * 0.86, ink2, 2);
        }
        g.restore();
      }
      function flame() {
        cut(hot, -18, 18, -27, -13, -13, -5, -17, -45, 2, -25, 10, -63, 22, -27, 17, -12, 32, -20, 20, 16, 0, 28);
        poly(white, -13, 9, -7, -20, 1, -6, 12, -32, 13, 9, 0, 21);
      }
      function bell() {
        cut(gold3, -29, 16, -20, -3, -18, -24, 0, -34, 18, -24, 23, -3, 29, 16);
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
            rod(19, 8, 43, -11, 8, red2);
            cut(red2, 37, -6, 30, -39 - k2, 46, -22, 57, -45 - k2, 62, -22, 52, -4);
          });
          dot(0, 5, 32, 21, mid);
          both(() => eye(13, -10, 9));
          jaw(-12, 13, 4);
          break;
        case 1:
          cut(hot, -29, 0, -63, -27, -55, 0, -65, 23);
          rod(9, -15, 23, -48, 3, mid);
          rod(23, -48, 48, -42, 3, mid);
          dot(48, -36, 9, 9, gold3);
          cut(mid, -41, 0, -8, -33, 37, -13, 18, 1, 43, 13 + k2, 2, 27, -26, 19);
          eye(5, -11, 11);
          jaw(11, 6, 4);
          hatch(-20, 1, 4);
          break;
        case 2:
          robe(navy);
          arms(bone);
          at(0, -32, 0.81, skull);
          cut(red2, -23, -39, -13, -59, 18, -53, 32, -35, 4, -42);
          rod(47, -45, 47, 23, 5, bone);
          cut(hot, 23, 11, 47, 23, 69, 8, 60, 27, 47, 34, 29, 25);
          break;
        case 3:
          robe(navy);
          arms(gold3);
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
          dot(0, -19, 26, 19, gold3);
          rod(-29, -11, 29, -11, 4, gold3);
          glare(-4);
          diamond(0, 11, 10, 8, ink2);
          break;
        case 9:
          for (let i = 0; i < 5; i++) {
            dot(i * 14 - 34, 17 - i * i * 2, 14, 16, mid);
            diamond(i * 14 - 34, 17 - i * i * 2, 6, 10, hot);
          }
          at(22, -23 - k2, 1, flame);
          eye(24, -24 - k2, 14);
          break;
        case 10:
          spikes(-6, 4, 15, gold3);
          both(() => at(24, 20, 0.68, () => gear2(17, 6)));
          cut(mid, -45, -16, 45, -16, 34, 16, -34, 16);
          rod(-45, -16, 45, -16, 6, gold3);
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
          cut(gold3, 29, -16, 59, -14, 75 + k2, 28, 29, 8);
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
          at(0, 2, 1, flame);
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
          at(0, 11, 0.78, flame);
          glare(0);
          break;
        case 17:
          at(0, -1, 1, flame);
          dot(0, 9, 30, 25, navy);
          for (let i = -2; i < 3; i++) rod(i * 9, 1, i * 9, 19, 4, hot);
          break;
        case 18:
          robe(red2);
          at(0, -34, 0.83, bell);
          glare(-36);
          rod(28, -69, 42, 30, 5, gold3);
          cut(red2, 28, -68, 72, -52, 58, -35, 78, -12, 32, -24);
          diamond(48, -43, 9, 14, gold3);
          break;
        case 19:
          wings();
          robe(red2);
          arms(gold3);
          at(0, -36, 1.16, skull);
          crown();
          at(0, 8, 0.53, flame);
          cut(gold3, 40, -4, 46, -82, 67, -46, 54, -4);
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
          rod(22, 36, 59, -62, 4, gold3);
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
          poly(gold3, 20, -15, 46, -6, 23, -3);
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
          spikes(-7, 3, 12, gold3);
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
          both(() => diamond(0, -36, 8, 17, gold3));
          break;
        case 31:
          dot(0, -32, 46, 46, gold3);
          dot(0, -32, 40, 40, ink2);
          robe(navy);
          arms();
          cut(gold3, -19, -34, 0, -91, 20, -34, 0, -16);
          eye(0, -38, 12);
          both(() => diamond(48 + k2, -42 - k2, 10, 20, hot));
          diamond(0, 4, 12, 26, gold3);
          break;
        case 32:
          rod(0, -16, 0, 31, 6, bone);
          cut(red2, -49, -3, -31, -27, 0, -45, 32, -28, 51, -3);
          for (let i = -2; i <= 2; i++) line(0, -43, i * 17, -5, ink2, 2);
          eye(0, -4, 14);
          rod(0, 30, 16, 26, 6, bone);
          break;
        case 33:
          for (let i = -1; i <= 1; i++) rod(i * 10, 9, i * 16 + k2, 32, 3, gold3);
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
    cache.set(key, result);
    return result;
  }

  // src/render/combat.ts
  var red3 = "#ff5471";
  var gold4 = "#ffbd61";
  var unit2 = (t) => clamp(t, 0, 1);
  function warning(e) {
    if (!e.hp || !e.wind && !e.swipe) return;
    const s = e.action, a = s.angle * Math.PI / 360, range = s.range;
    if (s.effect === "rush" && e.swipe) return;
    const amount = e.wind ? 1 - e.wind / s.wind : 1;
    const color = foes[Math.max(0, e.chapter)].color;
    g.save();
    g.translate(e.x, e.y * cfg.projection);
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
    const size = rules.radius[e.type], recoil = e.reel / 17, sign = Math.cos(e.angle) >= 0 ? 1 : -1;
    const death = e.hp ? 0 : 1 - e.fall / 36;
    const lunge = e.swipe ? Math.sin(e.swipe / 9 * Math.PI) * 24 : e.wind ? -8 : 0;
    g.save();
    g.translate(e.x, e.y * cfg.projection);
    ellipse(0, 0, 24 * size, 9, c.shade);
    g.translate(lunge * Math.cos(e.angle), Math.sin(time2 * 0.055 + e.x * 0.01) * 4 - e.z + lunge * Math.sin(e.angle) * 0.7);
    g.save();
    g.globalAlpha = (1 - death) ** 2;
    g.translate(0, -38 * size + (e.broken ? 14 : 0) - Math.sin(death * Math.PI) * 22);
    g.rotate(sign * ((e.type === 2 && !e.broken ? 0.14 : 0.52) * recoil + death * 2 + e.air * 0.019) - (e.wind ? 0.12 : 0));
    const squash = e.flash ? 0.19 : Math.sin(recoil * Math.PI * 2) * -0.11;
    g.scale(size * (1 + squash), size * (1 - squash));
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
      line(-20, -20, -3, 0, gold4, 2);
      line(-3, 0, 17, -21, gold4, 2);
      diamond(Math.sin(time2 * 0.12) * 21, -67, 3, 6, gold4);
    }
    g.restore();
    if (e.ice || e.chill) ellipse(0, -40, 42, 51, c.ice, 2);
    if (e.burn) label("焰 " + e.burn, 42, -60, 14, gold4);
    if (e.hp) {
      const w = e.type ? 38 : 24, y = -size * (e.type === 2 ? 125 : 106);
      if (e.type !== 2) {
        line(-w - 1, y, w + 1, y, c.night, 8);
        line(-w, y, -w + 2 * w * e.lag / e.max, y, c.light, 5);
        line(-w, y, -w + 2 * w * e.hp / e.max, y, red3, 5);
        if (e.armor) line(-w, y + 6, -w + 2 * w * e.armor / rules.armor[e.type], y + 6, gold4, 2);
        if (e.chapter >= 0 && !e.wind) label(e.broken ? "破防" : foes[e.chapter].names[e.form], 0, y - 17, 14, c.light);
      }
      if (e.wind) label(e.action.name + " !", 0, y - 17, 17, "#ffdf76");
    }
    g.restore();
  }
  function crescent(radius, start, end, width, tint) {
    g.save();
    g.globalCompositeOperation = "lighter";
    const n = 32;
    for (let layer3 = 0; layer3 < 3; layer3++) {
      g.beginPath();
      for (let i = 0; i <= n; i++) {
        const f2 = i / n, a = start + (end - start) * f2, r = radius * (0.84 + 0.16 * f2);
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      for (let i = n; i >= 0; i--) {
        const f2 = i / n, a = start + (end - start) * f2, r = radius * (0.84 + 0.16 * f2) - width * Math.sin(f2 * Math.PI * 0.97) * (layer3 === 0 ? 2 : layer3 === 1 ? 1 : 0.22);
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      g.fillStyle = layer3 === 0 ? tint + "48" : layer3 === 1 ? tint + "b0" : c.white;
      g.fill();
    }
    const dir = end > start ? 1 : -1;
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.arc(0, 0, radius + 3 + i * 3, start + (end - start) * (0.2 + i * 0.08), end - dir * 0.04 * i, dir < 0);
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
      g.strokeStyle = gold4;
      g.lineWidth = 4;
      g.stroke();
      g.restore();
    }
    const id = f2.move;
    if (id < 0) return;
    const s = f2.moves[id], a = f2.frame - s.windup - 1;
    if (a < 0) return;
    const progress = unit2((a + 1) / s.active);
    if (f2.role) {
      power(f2, x, y, a, progress);
      return;
    }
    g.save();
    g.translate(x, y - 37);
    g.globalAlpha = unit2(1 - (a - s.active + 1) / 8);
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
    const appear = unit2(f2.frame / s.windup);
    g.save();
    g.translate(x, y - 53);
    g.scale(1, 0.74);
    g.globalCompositeOperation = "lighter";
    g.globalAlpha = appear * unit2(1 - (t - s.active) / s.recovery);
    ellipse(0, 0, radius, radius, s.color + "66", 1);
    ellipse(0, 0, radius + 8, radius + 8, s.color + "38", 2);
    for (let i = 0; i < s.hits; i++) {
      g.save();
      g.rotate(tau * i / s.hits + f2.frame * 0.016);
      const progress = unit2((t - i * s.active / s.hits) / 6);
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
    for (const n of f2.numbers) if (n.age) {
      g.globalAlpha = Math.min(1, n.age / 12);
      const t = 38 - n.age, size = (n.heavy ? 34 : 24) * (1 + 0.42 * Math.exp(-t * 0.19)), y = n.y - Math.sin(unit2(t / 23) * Math.PI) * 17;
      const val = String(n.damage) + (n.crit ? "!" : "");
      g.save();
      g.translate(n.x, y);
      g.transform(1, 0, -0.22, 1, 0, 0);
      g.font = "900 " + size + "px Arial";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.strokeStyle = "#070817";
      g.lineWidth = 6;
      g.strokeText(val, 0, 1);
      label(val, 0, 0, size, n.crit ? "#ffdb53" : n.heavy ? "#ffe1ad" : c.white, "center", "Arial", 900);
      g.restore();
    }
    g.globalAlpha = 1;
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
  var tabs = ["航图", "天赋", "符印", "装备与锻造", "委托", "角色"];
  var pinX = [94, 217, 340, 463, 586, 586, 463, 340, 217, 94];
  var pinY = [144, 190, 126, 179, 130, 289, 335, 277, 328, 280];
  var num = (n) => String(n).padStart(2, "0");
  var btn = (action, text, cls = "", disabled = false) => '<button data-do="' + action + '" class="' + cls + '" ' + (disabled ? "disabled" : "") + ">" + text + "</button>";
  var meter2 = (n, max) => '<div class="bar"><i style="width:' + Math.min(100, n / max * 100) + '%"></i></div>';
  var roleCard = (id, gear2) => layer(270, 182, () => {
    const color = ["#0dc0ef", "#b268ff", "#ff9336"][id];
    g.fillStyle = color;
    g.fillRect(0, 0, 270, 182);
    for (let i = 0; i < 47; i++) for (let j = 0; j < 32; j++) ellipse(i * 6, j * 6, 1.7, 1.7, "#080b2944");
    g.save();
    g.translate(130, 85);
    for (let i = 0; i < 39; i++) {
      g.rotate(tau / 39);
      g.fillStyle = i % 2 ? "#090b2280" : "#fffadac7";
      g.beginPath();
      g.moveTo(32 + i % 5 * 10, 0);
      g.lineTo(190, 3);
      g.lineTo(190, 16);
      g.fill();
    }
    g.restore();
    hero(126, 341, 1, 0, 2.45, false, void 0, 0, id, gear2);
    g.font = "italic 900 20px Arial";
    g.fillStyle = "#090b18";
    g.fillRect(0, 0, 59, 29);
    g.fillStyle = "#fff3cf";
    g.fillText("#0" + (id + 1), 7, 21);
  });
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
      const hot = ["KeyM", "KeyT", "KeyG", "KeyI", "KeyL", "KeyC"].indexOf(code);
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
        case "tab":
          this.page = n;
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
          j.risk = (j.risk + 1) % hazards.length;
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
        root.innerHTML = '<div class="eyebrow">R I F T &nbsp; E C H O E S &emsp; / &emsp; 失 名 之 海</div><h1 style="margin-top:15px">裂 隙 回 响</h1><div class="cards">' + classes.map((r, i) => {
          const save = this.saves[i];
          return btn("role" + i, "<canvas></canvas><h2>" + r.name + "</h2><p>" + r.intro + "</p><b>" + (save ? "继续旅程 · Lv." + save.level + " / 已通关 " + save.cleared + " 章" : "开启旅程　→") + "</b>");
        }).join("") + "</div><p>每个职业拥有独立存档　 ·　 ← → 选择　 Enter 确认</p><small>" + this.warning + "</small>";
        root.querySelectorAll("canvas").forEach((el, i) => {
          el.width = 270;
          el.height = 182;
          el.getContext("2d").drawImage(roleCard(i, this.saves[i]?.gear), 0, 0);
          const style = el.parentElement.style;
          style.setProperty("--col", classes[i].tint);
          style.setProperty("--a", classes[i].tint + "32");
        });
      } else {
        const ready = tasks.filter((t, i) => !d.claimed.includes(i) && d.records[t[2]] >= t[3]).length;
        const content = [this.map, this.tree, this.gems, this.bag, this.quests, this.character, this.summary][this.page].call(this);
        root.innerHTML = '<header><div class="row"><h2>' + role.name + "</h2><strong>Lv. " + d.level + '</strong><div style="width:145px"><small>' + (d.level === 30 ? "满级" : d.xp + " / " + needed(d.level) + " 经验") + "</small>" + meter2(d.xp, needed(d.level)) + '</div></div><div class="row"><b>金币　' + d.gold + "　</b><strong>星砂　" + d.dust + "　</strong>" + btn("roles", "切换角色") + "</div></header><nav>" + tabs.map((t, i) => btn("tab" + i, t + " " + ["M", "T", "G", "I", "L", "C"][i] + (i === 1 && j.free ? " · " + j.free : i === 4 && ready ? " · " + ready : ""), this.page === i ? "on" : "")).join("") + "</nav>" + content + '<footer><span id="toast">' + (this.msg || this.warning || "方向键 / Tab 选择　 ·　 Enter 确认　 ·　 Esc 返回") + '</span><div class="row">' + (this.page === 0 ? "<small>回响营地　 /　 进度自动保存</small>" : btn("camp", "返回航图")) + "</div></footer>";
        if (this.page === 0) root.querySelector("canvas").getContext("2d").drawImage(chart(), 0, 0);
        if (this.page === 0) {
          const row = root.querySelector("#lineup"), ctx3 = row.getContext("2d");
          for (let i = 0; i < 4; i++) {
            const s = i === 3 ? 0.69 : 0.51;
            ctx3.drawImage(monster((j.tier - 1) % 10, i), 50 + 100 * i - 100 * s, 60 - 110 * s, s * 200, s * 180);
          }
        }
        if (this.page === 3) root.querySelector("canvas").getContext("2d").drawImage(layer(232, 208, () => {
          glow(110, 102, 106, role.tint + "40");
          ellipse(99, 192, 68, 11, role.tint + "66", 2);
          hero(99, 190, 1, 0, 1.23, false, void 0, 0, d.role, d.gear);
        }), 0, 0);
      }
      const focus = root.querySelector('[data-do="' + this.focus + '"]:not(:disabled)') ?? root.querySelector("button:not(:disabled)");
      focus?.focus({ preventScroll: true });
      focus?.scrollIntoView({ block: "nearest" });
    }
    map() {
      const j = this.run, d = this.d, m = j.endless ? ["无尽深海", "回声未息", "深入海床。每深入一层，敌人都会变强，装备以最高档位掉落。", "深海守望者"] : missions[j.tier - 1];
      const h = hazards[j.risk], pack2 = foes[(j.tier - 1) % 10];
      return '<div class="layout"><div class="panel map"><canvas width="720" height="478"></canvas><div class="row spread"><h3>失名之海</h3><span class="eyebrow">' + num(d.cleared) + " / 10</span></div>" + missions.map((m2, i) => btn("map" + (i + 1), "<i><span>" + (i < d.cleared ? "✓" : num(i + 1)) + "</span></i>" + m2[0], "pin " + (i === j.tier - 1 ? "on" : ""), i > d.cleared).replace("<button", '<button style="left:' + (pinX[i] - 54) + "px;top:" + (pinY[i] - 31) + 'px"')).join("") + '<div class="row push spread"><small>主线航程　·　随机地图 · 八处战区 · 三次选路 · 一场首领战</small>' + btn("map" + (d.depth + 11), d.cleared === 10 ? "深海 " + (d.depth + 1) + " 层" : "通关解锁深海", j.endless ? "on" : "", d.cleared < 10) + '</div></div><div class="panel dossier"><div class="eyebrow">' + (j.endless ? "深海 " + (j.tier - 10) : "第 " + num(j.tier) + " 章") + "　 /　" + m[0] + "</div><h2>" + m[1] + "</h2><p>" + m[2] + '</p><canvas width="400" height="92" id="lineup"></canvas><div class="roster">' + [...pack2.names, m[3]].map((n) => "<b>" + n + "</b>").join("") + '</div><small style="color:' + pack2.color + '">' + pack2.signature + " · " + pack2.hint + "</small><small>物品等级 " + j.ilvl + " ± 2　 ·　 " + (j.tier > d.cleared ? "首通必出传奇" : "首领保底稀有") + "</small><hr>" + btn("risk", "航线词缀　" + h[0] + "　 ↻") + "<small>" + h[1] + "　" + (j.risk ? "寻宝 +45%" : "点击可增加风险与收益") + "</small>" + btn("launch", "进入裂隙　→", "cta push") + "</div></div>";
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
        const old = d.gear[item.slot], base = baseRoll(item);
        const sum = (i, key) => i ? (baseRoll(i).stat === key ? baseRoll(i).value : 0) + i.mods.reduce((n, m) => n + (affixes[m.id].stat === key ? m.value : 0) + (bonus(m).stat === key ? bonus(m).value : 0), 0) + (key === "攻击" && !i.slot ? i.level : 0) : 0;
        const delta = (key) => {
          const n = sum(item, key) - sum(old, key);
          return n ? '<span class="delta" style="color:' + (n > 0 ? "#72ffc7" : "#ff8484") + '">' + key + (n > 0 ? " +" : " ") + n + (valueText(key, n).endsWith("%") ? "%" : "") + "</span>" : "";
        };
        const keys2 = /* @__PURE__ */ new Set([base.stat, "攻击", ...item.mods.map((m) => affixes[m.id].stat)]);
        if (old) {
          keys2.add(baseRoll(old).stat);
          old.mods.forEach((m) => keys2.add(affixes[m.id].stat));
        }
        for (const m of [...item.mods, ...old?.mods || []]) if (bonus(m).stat) keys2.add(bonus(m).stat);
        info = '<div class="row spread"><h3 style="color:' + colors[item.quality] + '">' + nameOf(item) + "</h3><small>" + rarities[item.quality] + "　Lv." + item.level + "</small></div><strong>" + slots[item.slot] + "　" + valueText(base.stat, base.value) + (item.slot ? "" : "　攻击 +" + item.level) + "</strong>" + (item.quality === 3 ? "<b>" + legends[item.slot][1] + "</b>" : "") + '<div class="stack" style="gap:4px">' + item.mods.map((m, i) => btn("mod" + i, "<small>" + (i % 2 ? "后" : "前") + " · T" + m.tier + "</small> " + affixes[m.id].name + "　+" + m.value + (valueText(affixes[m.id].stat, m.value).endsWith("%") ? "%" : "") + (bonus(m).stat ? "　" + valueText(bonus(m).stat, bonus(m).value) : "") + (item.lock === i ? "　◆ 锁定" : ""), "mod " + (i === this.mod ? "on" : ""))).join("") + "</div>" + (this.selected >= 0 ? '<div class="row wrap"><small>对比 ' + (old ? nameOf(old) : "空槽") + "</small>" + Array.from(keys2).map(delta).join("") + '</div><div class="row">' + btn("equip", "穿戴", "cta fill") + btn("sell", "分解 +" + price(item) + " 金 / " + (1 + item.quality) + " 砂", "", item.lock >= 0) + "</div>" : btn("unequip", "卸下装备", "cell")) + '<div class="row push">' + [0, 1, 2].map((i) => btn("craft" + i, i === 2 && item.lock === this.mod ? "解锁" : ["重铸", "升阶", "锁定"][i] + "<br><small>" + [12, 25, 18][i] * item.level + " 金 / " + [1, 3, 1][i] + " 砂</small>", "cell fill", i === 1 ? item.quality >= 2 : !item.mods.length)).join("") + "</div>";
      }
      return '<div class="layout" style="grid-template-columns:1.18fr 1fr"><div class="panel"><h3>穿戴中</h3><div class="row"><canvas width="232" height="208" style="width:216px;height:194px"></canvas><div class="grid fill" style="grid-template-columns:1fr 1fr">' + d.gear.map((v, i) => cell(v, -1 - i)).join("") + '</div></div><div class="row spread"><h3>背包　' + d.bag.length + ' / 60</h3><small>满包自动分解低价值未锁装备</small></div><div class="grid list" style="grid-template-columns:1fr 1fr">' + d.bag.map(cell).join("") + '</div></div><div class="panel list details" style="gap:8px;padding:16px">' + info + "</div></div>";
    }
    quests() {
      const d = this.d;
      return '<div class="panel" style="height:480px"><div class="row spread"><h3>港口委托</h3><p>每项额外奖励 1 天赋点、4 星砂和等额经验</p></div><div class="grid list" style="grid-template-columns:repeat(3,1fr)">' + tasks.map(([name, desc, key, total, gold5], i) => {
        const have = Math.min(total, d.records[key] || 0), done = d.claimed.includes(i);
        return '<div class="task"><div class="row spread"><b>' + name + "</b><small>" + have + " / " + total + "</small></div><p>" + desc + "</p>" + meter2(have, total) + '<div class="row spread" style="margin-top:10px"><small>' + gold5 + " 金币</small>" + btn("claim" + i, done ? "已交付" : have === total ? "领取" : "进行中", "cell", done || have < total) + "</div></div>";
      }).join("") + "</div></div>";
    }
    character() {
      const j = this.run, d = this.d, r = classes[d.role];
      return '<div class="layout"><div class="panel"><h3>战斗属性</h3><p>攻击 ' + j.power + "　生命 " + j.hp + '　基础暴击率 5%　暴击伤害基础 150%</p><div class="grid list" style="grid-template-columns:repeat(3,1fr)">' + Object.keys(j.stats).map((k2) => '<span class="task" style="padding:7px;color:' + (j.stats[k2] ? r.tint : "#9ba5bd") + '">' + valueText(k2, j.stats[k2]) + "</span>").join("") + '</div></div><div class="panel"><h3>' + r.name + "　/　" + (r.paths[d.master]?.[0] ?? "未专精") + "</h3><p>" + r.intro + "</p><p>" + (r.paths[d.master]?.[1] ?? "完成第一章后，可在天赋页免费切换专精。") + '</p><hr><small>装备和天赋的同类增益相加，符印独立乘算。伤害加成以百分比显示。切换职业保留各自进度。</small><div class="row push">' + btn("export", "导出存档") + btn("restore", "导入存档") + "</div></div></div>";
    }
    summary() {
      const f2 = this.result, j = f2.j, won = j.finished;
      return '<div class="layout" style="grid-template-columns:1fr 1fr"><div class="panel dossier"><div class="eyebrow">R I F T　/　' + num(j.tier) + "</div><h2>" + (won ? j.tier === 10 ? "终章 · 失名之海" : "航线已清除" : f2.hp ? "提前返航" : "潮水淹没了航迹") + "</h2><p>" + (won ? j.tier === 10 ? ending : j.tier === 1 ? "第一盏航灯重新亮起。职业专精现已解锁，前往天赋页选择你的道路。" : "海图上又出现了一条银线。回到营地整备，继续航行。" : "已保留本场经验、装备和金币。穿戴战利品、分配天赋后可再次挑战。") + "</p><hr><p>击破 " + f2.kills + "　最高 " + f2.best + " 连击　用时 " + Math.round(j.frames / 60) + " 秒<br>金币 +" + j.earned + "　自动分解 " + j.sold + ' 件</p><div class="row push">' + btn("camp", "返回航图", "cta") + btn("tab3", "整理装备") + btn("tab1", "天赋 +" + j.free) + '</div></div><div class="panel"><h3>战利品　' + j.loot.length + '</h3><div class="list stack">' + j.loot.map((i) => '<div class="row spread"><span style="color:' + colors[i.quality] + '">' + rarities[i.quality] + " · " + nameOf(i) + "</span><small>" + slots[i.slot] + "　Lv." + i.level + "</small></div>").join("") + "</div></div></div>";
    }
  };

  // src/render/inlay.ts
  function inlay(a) {
    const { tone, edge } = a.land, t = (a.tier - 1) % 10, rand2 = randomStream(a.seed);
    return layer(1210, 850, () => {
      g.translate(605, 425);
      g.scale(1, 0.7);
      const rim = edge + "bf", lit = tone + "98", dark = "#080b1f80";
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
            line(x, -600, x, 600, dark, 32);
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
              poly(dark, 36, 53, 0, h, 0, 0);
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
              line(x + d, -600, x + d, 600, dark, 18);
              line(x + d, -600, x + d, 600, "#bc8f5b99", 8);
            }
          }
          for (let i = 0; i < 9; i++) {
            let x = rand2(1100) - 550, y = rand2(1100) - 550;
            for (let j = 0; j < 8; j++) {
              const u = x + rand2(110) - 52, v = y + rand2(72);
              line(x, y, u, v, dark, 12);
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
            ellipse(0, 127, 202, 202, dark, 5);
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
            for (let y = -19; y < 18; y += 6) line(-16, y, rand2(14) + 2, y, dark, 2);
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
            line(x, -600, x, 600, dark, 28);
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
  var wood = "#774735";
  var brass = "#c18a50";
  var cream = "#ffe3a1";
  var red4 = "#a82d3c";
  function scenery(id, tone) {
    return layer(260, 280, () => {
      g.translate(130, 242);
      const rand2 = randomStream(id + 987);
      const beam = (x, y, u, v, w = 10, c2 = wood) => {
        line(x, y, u, v, ink3, w + 3);
        line(x, y, u, v, c2, w);
        line(x - 1, y - 1, u - 1, v - 1, "#ffedbf66", w * 0.24);
      };
      const block = (x, y, w, h, c2 = wood) => {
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
          poly(wood, -99, -55, 94, -53, 61, 0, -58, 0);
          for (let i = 0; i < 5; i++) beam(-90 + 7 * i, -47 + i * 10, 86 - 6 * i, -47 + i * 10, 7, i ? wood : brass);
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
            for (let i = 0; i < 6; i++) line(s * 9, -116 + i * 6, s * 49, -127 + i * 6, wood, 2);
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
        for (let j = 0; j < 14; j++) for (let i = 0; i < 20; i++) {
          const r = 0.4 + Math.sin((i + j) * 0.2) ** 2;
          ellipse(i * 5 + j % 2 * 2.5, j * 5, r, r, "#08051746");
        }
        if (t === 8) for (let i = 0; i < 6; i++) ellipse(rand2(100), rand2(70), 3, 1.6, "#ff949784");
        if (t === 1 || t === 7 || t === 3) for (let i = 0; i < 6; i++) diamond(rand2(100), rand2(70), 2, 3, land.tone + "64");
        g.fillStyle = "#05091a" + (25 + rand2(23)).toString(16);
        g.fillRect(0, 0, 100, 70);
      }));
      this.seal = inlay(map);
      for (let i = 0; i < cells.length; i++) if (cells[i] === 1 && rand2(7) === 0 && (!cells[i - 1] || !cells[i + 1] || !cells[i + cols] || !cells[i - cols]))
        this.decor.push({ x: i % cols * 100 + 50, y: Math.floor(i / cols) * 70 + 35, i: rand2(4), s: 0.4 + rand2(40) / 100 });
      for (const r of map.rooms) {
        const put = (x, y, i, s) => this.decor.push({ x: r.x + x, y: r.y * 0.7 + y, i, s });
        put(0, -r.h * 0.355, 0, r.kind > 1 ? 0.65 : 1.08);
        for (const sign of [-1, 1]) {
          put(sign * r.w * (0.59 + rand2(18) / 100), -r.h * (0.22 + rand2(15) / 100), sign < 0 ? 1 : 3, 0.94);
          put(sign * r.w * 0.83, r.h * 0.17, 2, 0.67);
          put(sign * r.w * 0.57, r.h * 0.32, rand2(2) + 2, 0.57);
          for (let j = 0; j < 5; j++) put(sign * (r.w + rand2(60)), rand2(r.h) - r.h * 0.6, rand2(4), 0.45 + rand2(56) / 100);
        }
      }
      this.decor.sort((a, b) => a.y - b.y);
    }
    draw(cx, cy, time2, x, y) {
      const a = this.map, { land, cells } = a;
      for (let j = Math.floor(cy / 70); j <= Math.floor(cy / 70) + 11; j++) for (let i = Math.floor(cx / 100); i <= Math.floor(cx / 100) + 13; i++) {
        const id = i + j * cols, u = i * 100, v = j * 70, kind = i < cols ? cells[id] || 0 : 0;
        g.drawImage(this.textures[kind * 8 + ((id * 13 ^ id >> 4 ^ a.seed) & 7)], u, v);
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
        if (r.kind < 2) g.drawImage(this.seal, u - 605, v - 425);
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
      for (const o of this.decor) {
        if (o.x < cx - 140 || o.x > cx + 1420 || o.y < cy - 45 || o.y > cy + 980) continue;
        g.globalAlpha = Math.abs(o.x - x) < 116 * o.s && y < o.y + 96 && y > o.y - 220 * o.s ? 0.32 : 1;
        g.drawImage(this.sprites[o.i], o.x - 130 * o.s, o.y - 242 * o.s, 260 * o.s, 280 * o.s);
      }
      g.globalAlpha = 1;
      if (!a.active) {
        let n = a.index(x, y / 0.7);
        for (let j = 0; j < 16 && a.next[n] >= 0 && a.next[n] !== n; j++) {
          n = a.next[n];
          const u = n % cols * 100 + 50, v = Math.floor(n / cols) * 70 + 35;
          glow(u, v, 26, "#77ffe590");
          diamond(u, v, 5, 6 + 3 * Math.sin(time2 * 0.09 - j), "#dbfff7");
        }
      }
    }
  };
  var left = 131;
  var top = 61;
  var unit3 = 6.5;
  function destination(a, x, y) {
    return a.rooms.find((r) => !r.done && (r.kind !== 1 || a.cleared === 8) && Math.hypot(x - left - r.x * 0.065, y - top - r.y * 0.065) < 30);
  }
  function chart2(a, x, y) {
    g.fillStyle = "#060a1af9";
    g.fillRect(0, 0, 1280, 720);
    for (let i = 0; i < a.cells.length; i++) if (a.cells[i]) {
      g.fillStyle = a.cells[i] === 2 ? a.land.ground : a.land.edge;
      g.fillRect(left + i % cols * unit3, top + Math.floor(i / cols) * unit3, 7, 7);
    }
    let n = a.index(x, y);
    while (a.next[n] >= 0 && a.next[n] !== n) {
      n = a.next[n];
      diamond(left + (n % cols + 0.5) * unit3, top + (Math.floor(n / cols) + 0.5) * unit3, 2, 2, "#98fff4");
    }
    for (const r of a.rooms) {
      const u = left + r.x * 0.065, v = top + r.y * 0.065, col = r.done ? "#969da9" : colors2[r.kind];
      ellipse(u, v, 17, 17, "#11152a");
      ellipse(u, v, 17, 17, col, 1);
      label(r.done ? "✓" : names[r.kind][0], u, v, 15, col);
      if (a.target === r) ellipse(u, v, 23, 23, "#fff", 2);
    }
    diamond(left + x * 0.065, top + y * 0.065, 6, 10, "#fff");
    const text = (s, v, c2 = "#ced9f1", size = 17) => label(s, 801, v, size, c2, "left");
    text(a.land.name + "   /   全域航图", 96, a.land.tone, 29);
    text("战区 " + a.cleared + "/8     支线 " + a.found + "/7", 150);
    ["战区　接近中心迎战", "首领　八处战区肃清后解锁", "宝匣　稀有或更高品质装备", "涌泉　恢复生命并补充药剂", "祭台　星砂与职业资源"].forEach((s, i) => text(s, 220 + i * 42, colors2[i]));
    text("白菱形为当前位置", 449);
    text("目标　" + title(a, a.target), 500, "#fff", 21);
    text(a.active ? "战斗结束后可选择目的地" : "点击未探索图标自动前往", 550, a.land.tone);
    text("Tab / Esc  返回　　X  跟随路线", 597);
    text("航图编号  " + a.seed.toString(16).toUpperCase(), 646, "#95a2bf", 14);
  }

  // src/main.ts
  var sea;
  var camp = new Camp();
  var p = new Player();
  var f = new Fight(p);
  var k = new Input();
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
    k.clear();
    victory = 0;
    pause = 0;
    time = 0;
    p = new Player();
    f = new Fight(p, current);
    sea = new Sea(f.atlas);
    f.sound = sound;
  };
  function input(e) {
    if (camp.key(e)) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (f.j?.finished) return;
    if (f.fork >= 0) {
      e.preventDefault();
      if (e.type === "keydown" && !e.repeat && /^Digit[123]$/.test(e.code)) branch(+e.code[5] - 1);
      return;
    }
    const a = f.atlas;
    if (a && (e.code === "Tab" || e.code === "KeyX")) {
      e.preventDefault();
      if (e.type === "keydown" && !e.repeat) {
        if (e.code === "Tab" && (!pause || pause === 3)) {
          pause = pause ? 0 : 3;
          k.clear();
        }
        if (e.code === "KeyX" && !a.active && !pause) a.auto = !a.auto;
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
  surface.onclick = (e) => {
    if (camp.open) return;
    const x = e.offsetX * 1280 / surface.clientWidth, y = e.offsetY * 720 / surface.clientHeight;
    if (pause === 3 && f.atlas && !f.atlas.active) {
      const r = destination(f.atlas, x, y);
      if (r) {
        f.atlas.route(r);
        f.atlas.auto = true;
        pause = 0;
      }
      return;
    }
    if (f.fork < 0) return;
    if (y >= 270 && y < 460 && x >= 144 && x < 1134) branch(Math.floor((x - 144) / 330));
  };
  window.addEventListener("keydown", input);
  window.addEventListener("keyup", input);
  function leave() {
    k.clear();
    if (!f.j?.finished && f.fork < 0 && !camp.open && f.started && f.hp && !pause) pause = 1;
  }
  window.addEventListener("blur", leave);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) leave();
  });
  function step() {
    if (camp.open || pause || f.fork >= 0) return;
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
    const before = f.kills, found = f.atlas?.found;
    f.step(p, k);
    time++;
    if (before !== f.kills || found !== f.atlas?.found) camp.save();
  }
  function byDepth(a, b) {
    return a.y - b.y;
  }
  function draw(a, fps, ms) {
    if (camp.open && time < 0) return;
    if (camp.open) time = -1;
    if (pause || f.freeze || !f.hp) a = 1;
    const x = mix(p.px, p.x, a), y = mix(p.py, p.y, a) * cfg.projection, z = mix(p.pz, p.z, a);
    const cx = Math.round(mix(p.pcx, p.cx, a)) - 640, cy = Math.round(mix(p.pcy, p.cy, a)) - 360;
    const scale = 1;
    const impulse = shake ? f.power * (f.shake / 14) ** 2 * Math.cos((14 - f.shake) * 2.65) : 0;
    const zoom = 1 + (shake ? f.shake * f.power * 21e-5 : 0) + (f.move === 14 /* Storm */ ? 0.035 : 0);
    g.save();
    g.translate(640 + impulse * Math.cos(f.shakeAngle), 360 + impulse * Math.sin(f.shakeAngle + 0.4));
    g.scale(zoom, zoom);
    g.translate(-640, -360);
    if (!sea) g.drawImage(floor, cx, cy, 1280, 720, 0, 0, 1280, 720);
    g.translate(-cx, -cy);
    sea?.draw(cx, cy, time, x, y);
    if (f.j) {
      g.fillStyle = ["#ff813d12", "#46baff13", "#bc67ff14"][f.j.tier % 3];
      g.fillRect(cx, cy, 1280, 720);
      for (const t of f.traps) if (t.life) sigil(f.chapter, t.x, t.y, t.radius, 1 - t.life / t.total);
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
      g.fillRect(cx, cy, 1280, 720);
    }
    for (const e of f.ghosts) warning(e);
    blades(f, x, y - z);
    g.globalAlpha = 1 - z / 105;
    ellipse(x, y, 28 - z * 0.16, 10 - z * 0.06, c.shade);
    g.globalAlpha = 1;
    ellipse(x, y, 32, 13, "#7de3ff99", 1);
    for (const t of p.trail) if (t.age) {
      g.globalAlpha = t.age / cfg.trail * 0.25;
      hero(t.x, t.y * cfg.projection - t.z, t.face, 0, scale, false, void 0, 0, f.role, f.j?.data.gear);
    }
    for (const t of f.trails) if (t.age) {
      g.globalAlpha = t.age / 30;
      hero(t.x, t.y * cfg.projection, t.face, 1, scale, false, void 0, 0, f.role, f.j?.data.gear);
    }
    g.globalAlpha = 1;
    f.ghosts.sort(byDepth);
    for (const e of f.ghosts) if ((e.hp || e.fall) && e.y * cfg.projection <= y) ghost(e, time);
    hero(x, y - z, p.face, p.moving ? p.stride : 0, scale, p.immune, f, time);
    for (const e of f.ghosts) if ((e.hp || e.fall) && e.y * cfg.projection > y) ghost(e, time);
    slash(f, x, y - z);
    effects(f);
    g.restore();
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
    if (!camp.open) hud(p, f, pause === 3 ? 0 : pause, debug ? fps + " FPS   " + ms.toFixed(2) + " ms   HITSTOP " + f.freeze + "f   XY " + Math.round(p.x) + "," + Math.round(p.y) : "", mute, shake);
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
      label("岔路  ·  " + ["离港", "潮心", "首领前夜"][f.fork], 640, 171, 34, c.light);
      label("选择一条航线，效果持续到本章结束", 640, 222, 18, c.dim);
      for (let i = 0; i < 3; i++) {
        const x2 = 309 + i * 330, desc = forks[f.fork][i * 2 + 1];
        g.fillStyle = "#151f39";
        g.fillRect(x2 - 154, 270, 308, 190);
        g.strokeStyle = c.gold;
        g.strokeRect(x2 - 154, 270, 308, 190);
        label("0" + (i + 1), x2, 301, 16, c.gold);
        label(forks[f.fork][i * 2], x2, 346, 23, c.light);
        label(desc.slice(0, 16), x2, 397, 16, c.ice);
        label(desc.slice(16), x2, 422, 16, c.ice);
      }
      label("按 1 / 2 / 3 或点击选择", 640, 535, 17, c.gold);
    }
  }
  loop(step, draw);
})();
