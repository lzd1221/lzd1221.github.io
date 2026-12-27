"use strict";
(() => {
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
    const pool2 = affixes.map((_, id2) => id2).filter((id2) => affixes[id2].side === side && !item.mods.some((m) => affixes[m.id].stat === affixes[id2].stat));
    const id = pool2[random(pool2.length)], tier = 5 - random(Math.min(5, 1 + Math.floor(item.level / 6) + Number(item.quality === 3)));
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

  // src/ui/mobile.ts
  var touch = new URLSearchParams(location.search).get("touch") === "1" || matchMedia("(pointer:coarse)").matches || navigator.maxTouchPoints > 0 && innerWidth <= 1180;
  var root = document.documentElement;
  try {
    root.dataset.quality = localStorage.getItem("rift.quality") || "均衡";
  } catch {
  }
  if (touch) document.documentElement.classList.add("phone");
  var button = (id, label2) => '<button data-key="' + id + '">' + label2 + "</button>";
  function info(item) {
    if (!item) return "空位";
    const b = baseRoll(item);
    return '<h3 style="color:' + colors[item.quality] + '">' + nameOf(item) + "</h3>Lv." + item.level + "　" + valueText(b.stat, b.value) + (item.slot ? "" : " 攻击 +" + item.level) + item.mods.map((m) => {
      const a = bonus(m);
      return "<br>T" + m.tier + " " + valueText(affixes[m.id].stat, m.value) + (a.stat ? " " + valueText(a.stat, a.value) : "");
    }).join("") + (item.quality === 3 ? "<br>" + legends[item.slot][1] : "");
  }
  function controls(k2, input2, orbit) {
    const el = document.createElement("div");
    el.id = "pad";
    el.hidden = true;
    document.body.append(el);
    const fingers = /* @__PURE__ */ new Map();
    let selected;
    let state = "", stick;
    function press(code, down) {
      input2(new KeyboardEvent(down ? "keydown" : "keyup", { code }));
    }
    function end(id) {
      const f2 = fingers.get(id);
      if (!f2) return;
      fingers.delete(id);
      f2.node.classList.remove("held");
      if (f2.id === "move") {
        k2.padX = k2.padY = 0;
        stick.style.transform = "";
      } else if (f2.id === "drop") {
        press("KeyL", false);
        press("ShiftLeft", false);
      } else if (f2.id !== "look") press(f2.id, false);
    }
    function release2() {
      for (const id of fingers.keys()) end(id);
    }
    function move2(e) {
      const f2 = fingers.get(e.pointerId);
      if (!f2) return;
      const x = e.clientX - f2.x, y = e.clientY - f2.y;
      if (f2.id === "look") {
        orbit(x * 7e-3, y * 6e-3);
        f2.x = e.clientX;
        f2.y = e.clientY;
      } else if (f2.id === "move") {
        const len = Math.hypot(x, y), r = f2.node.clientWidth * 0.36, d = Math.max(len, r);
        k2.padX = len < 6 ? 0 : x / d;
        k2.padY = len < 6 ? 0 : y / d;
        stick.style.transform = "translate(" + k2.padX * r + "px," + k2.padY * r + "px)";
      }
    }
    el.onpointerdown = (e) => {
      const node = e.target.closest("[data-key]") ?? el;
      const id = node.dataset.key ?? "look";
      if (id === "look" && state !== "play") return;
      if (el.className === "sheet") return;
      e.preventDefault();
      if ([...fingers.values()].some((f2) => f2.id === id)) return;
      el.setPointerCapture(e.pointerId);
      const rect = node.getBoundingClientRect();
      fingers.set(e.pointerId, { id, node, x: id === "move" ? rect.left + rect.width / 2 : e.clientX, y: id === "move" ? rect.top + rect.height / 2 : e.clientY });
      if (id !== "look") node.classList.add("held");
      if (id === "move") move2(e);
      else if (id === "drop") {
        press("ShiftLeft", true);
        press("KeyL", true);
      } else if (id !== "look") press(id, true);
    };
    el.onclick = (e) => {
      if (el.className !== "sheet") return;
      const id = e.target.closest("[data-key]")?.dataset.key;
      if (id === "quality") {
        const q = root.dataset.quality = root.dataset.quality === "高清" ? "流畅" : root.dataset.quality === "流畅" ? "均衡" : "高清";
        el.querySelector("[data-key=quality]").textContent = "画质 · " + q;
        try {
          localStorage.setItem("rift.quality", q);
        } catch {
        }
        return;
      }
      if (id) {
        press(id, true);
        press(id, false);
      }
    };
    el.oncontextmenu = (e) => e.preventDefault();
    el.onpointermove = move2;
    el.onpointerup = el.onpointercancel = el.onlostpointercapture = (e) => end(e.pointerId);
    window.addEventListener("blur", release2);
    window.addEventListener("resize", release2);
    document.addEventListener("visibilitychange", release2);
    const skills = ["KeyQ", "KeyE", "KeyR", "KeyF", "KeyV"];
    const nodes = /* @__PURE__ */ new Map();
    function set(id, str) {
      const node = nodes.get(id);
      if (node.textContent !== str) node.textContent = str;
    }
    return (camp2, f2, p2, pause2, index, locked) => {
      const mode = camp2 || f2.j?.finished ? "off" : f2.fork >= 0 ? "pick" + f2.fork : pause2 === 3 ? "chart" : pause2 === 4 ? "bag" + index + "/" + f2.j?.data.bag.length + "/" + f2.j?.data.bag[index]?.slot : pause2 ? "pause" : "play";
      if (state !== mode || pause2 === 4 && selected !== f2.j?.data.bag[index]) {
        selected = f2.j?.data.bag[index];
        release2();
        state = mode;
        el.hidden = mode === "off";
        document.body.classList.toggle("playing", mode === "play");
        el.className = mode === "play" ? "play" : mode === "chart" ? "chart" : "sheet";
        nodes.clear();
        if (mode === "off") {
          el.innerHTML = "";
          return;
        }
        if (mode === "play") {
          el.innerHTML = '<div id="vitals"><b id="health"></b><i></i><i></i><span id="resource"></span></div><div id="goal"></div><div id="tip"></div><div id="tools">' + button("Tab", "地图") + button("KeyI", "行囊") + button("KeyX", "引路") + button("KeyY", "寻物") + button("Escape", "暂停") + '</div><div data-key="move"><i></i></div><div id="meds">' + button("Digit1", "") + button("KeyZ", "锁定") + button("KeyG", "切换") + button("drop", "下落") + '</div><div id="actions">' + button("KeyJ", "") + button("KeyK", "") + button("Space", "闪避") + button("KeyL", "跳跃") + button("KeyT", "截潮") + '</div><div id="skills">' + skills.map((s) => button(s, "")).join("") + "</div>";
          stick = el.querySelector("[data-key=move] i");
          el.querySelectorAll("[id],[data-key]").forEach((n) => nodes.set(n.id || n.dataset.key, n));
        } else if (mode === "chart") el.innerHTML = button("Tab", "返回战斗");
        else if (mode === "pause") el.innerHTML = "<div><h2>暂停</h2><p>左侧摇杆推到底疾跑，滑动空白处转镜头。<br>长按普攻连击，敌人出手前按截潮，再点普攻反击。<br>清场后点引路继续探索，点地图选择目的地。<br>画质可切换，均衡档在持续低帧时自动简化阴影。</p>" + button("quality", "画质 · " + (root.dataset.quality || "均衡")) + button("Escape", "继续战斗") + button("Enter", "返回营地") + "</div>";
        else if (f2.fork >= 0) el.innerHTML = "<div><h3>潮印 · 选择一份契约</h3><section>" + f2.draft.map((id, i) => {
          const [title2, desc, col] = tides[id];
          return button("Digit" + (i + 1), '<strong style="color:' + col + '">' + title2 + "</strong><p>" + desc + "</p><b>" + forks[f2.fork][i * 2] + "</b><p>" + forks[f2.fork][i * 2 + 1] + "</p>");
        }).join("") + "</section></div>";
        else renderBag();
      }
      function renderBag() {
        const d = f2.j.data, item = d.bag[index];
        el.innerHTML = "<div><h3>战地行囊　" + (item ? index + 1 : 0) + " / " + d.bag.length + "</h3>" + (item ? "<section><article>待装备" + info(item) + "</article><article>已穿戴" + info(d.gear[item.slot]) + "</article></section>" + button("ArrowUp", "上一件") + button("ArrowDown", "下一件") + button("Enter", "穿戴") : "<p>暂无战利品</p>") + button("KeyI", "返回") + f2.relics.map((id) => "<p>" + tides[id][0] + " · " + tides[id][1] + "</p>").join("") + "</div>";
      }
      if (mode !== "play") return;
      const role = classes[f2.role], a = f2.atlas;
      set("health", f2.hp + " / " + f2.maxHp + (f2.shield ? "　盾 " + f2.shield : ""));
      const bars = nodes.get("vitals").querySelectorAll("i");
      bars[0].style.width = f2.hp / f2.maxHp * 100 + "%";
      bars[1].style.width = f2.energy + "%";
      set("resource", role.resource + " " + (f2.role === 1 ? f2.runes || "—" : f2.points + "/5") + "　闪避 " + p2.charges);
      set("goal", (f2.boss?.hp ? f2.title + " " + Math.ceil(f2.boss.hp / f2.boss.max * 100) + "%" : "战区 " + f2.wave + "/9　击破 " + f2.kills) + (f2.combo ? "　" + f2.combo + " 连击" : ""));
      const route = a && !a.active ? a.auto ? "前往" + ["下一战区", "首领", "宝匣", "涌泉", "祭台"][a.target.kind] + " · 摇杆接管" : "清场 · 点引路或地图" : "";
      set("tip", !f2.started ? "左摇杆移动 · 滑屏转向 · 长按普攻" : f2.clash || f2.counter ? "点普攻追击" : f2.duration && !f2.notice.includes("战区肃清") ? f2.notice.replace("按 Y", "点寻物").replace("J 追击", "点普攻追击") : route);
      set("KeyX", a?.follow || a?.auto ? "停止" : "引路");
      const drop = nodes.get("drop");
      if (drop.hidden !== !p2.floor) drop.hidden = !p2.floor;
      set("KeyZ", locked ? "解锁" : "锁定");
      set("Digit1", "药 ×" + f2.potions);
      set("KeyJ", f2.counter ? "一闪" : role.skills[0]);
      set("KeyK", f2.air ? "下砸" : role.skills[1]);
      set("KeyT", f2.parryCD ? (f2.parryCD / 60).toFixed(1) : "截潮");
      skills.forEach((key, i) => {
        const cd = f2.cd[[5, 6, 7, 9, 14][i]];
        set(key, cd ? (cd / 60).toFixed(1) : role.skills[i + 2]);
        nodes.get(key).classList.toggle("dim", !!cd || i === 3 && (f2.role === 1 ? f2.runes.length < 2 : f2.points < 5) || i === 4 && (f2.energy < 100 || !!f2.ultimate));
      });
    };
  }

  // src/render/space.ts
  var { cos, sin, PI } = Math;
  var TAU = PI * 2;
  var rgb = (s) => parseInt(s.slice(1, 7), 16);
  var gold2 = 16759643;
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
uniform float pixelScale,fast;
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
   vec2 q=(gl_FragCoord.xy*pixelScale-vec2(557.,322.))/vec2(270.,215.);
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
   float cloud=noise(uv*1.3+time*.00016)*.52+noise(uv*3.7)*.27;
   if(fast<.5)cloud+=noise(uv*10.)*.14+noise(uv*25.)*.07;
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
       float t=time*.012;
       vec3 phase=vec3(2.*p.x+.44*p.y+t,3.1*p.x+2.77*p.y-t*1.2,6.*p.y-1.2*p.x+t*.78);
       float n=dot(sin(phase),vec3(.28,.16,.09));
       vec3 wave=cos(phase);
       vec3 N=normalize(vec3(-dot(wave,vec3(.14,.124,-.027)),-dot(wave,vec3(.025,.09,.11)),1.));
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
     if(fast<.5&&min(min(q.x,q.y),min(1.-q.x,1.-q.y))>.002){
       float h=(world.z+300.)/1400.;
       float shade=0.;
       vec2 o=vec2(.00051,.00051);
       shade=.25*(shadowTap(q+o,h)+shadowTap(q-o,h)+shadowTap(q+vec2(o.x,-o.y),h)+shadowTap(q+vec2(-o.x,o.y),h));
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
      this.sample = 0;
      this.frames = 0;
      this.reduced = false;
      this.slow = 0;
      this.sizeKey = 0;
      this.mode = "";
      this.uniforms = /* @__PURE__ */ new Map();
      this.canvas.id = "world";
      this.canvas.hidden = true;
      this.resize();
      const gl = this.canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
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
    get fast() {
      return this.mode === "流畅" || this.reduced;
    }
    adapt(mode) {
      const now = performance.now();
      if (mode !== this.mode || mode !== "均衡" || now - this.sample > 1800) {
        if (mode !== this.mode) {
          this.reduced = false;
          this.slow = 0;
        }
        this.sample = now;
        this.frames = 0;
        return;
      }
      this.frames++;
      if (now - this.sample < 1e3) return;
      const fps = 1e3 * this.frames / (now - this.sample);
      if (fps < 35) this.slow = Math.min(2, this.slow + 1);
      else if (fps > 52) this.slow = Math.max(-7, this.slow - 1);
      if (this.slow === 2 && !this.reduced) {
        this.reduced = true;
        this.slow = 0;
      }
      if (this.slow === -7 && this.reduced) {
        this.reduced = false;
        this.slow = 0;
      }
      if (!this.reduced) this.slow = Math.max(0, this.slow);
      this.frames = 0;
      this.sample = now;
    }
    resize() {
      const phone = document.documentElement.classList.contains("phone");
      const w = phone && innerWidth < innerHeight ? Math.min(innerWidth * 1.86, innerHeight * 0.91) : Math.min(innerWidth, innerHeight * (phone ? 2.16 : 16 / 9));
      const max = this.mode === "流畅" ? 1152 : this.mode === "高清" ? 2160 : phone ? 1536 : 1920;
      const width = Math.round(Math.max(this.mode === "高清" ? 1728 : phone && !this.fast ? 1280 : 1024, Math.min(w * devicePixelRatio, max)) / 16) * 16;
      if (width !== this.canvas.width) {
        this.canvas.width = width;
        this.canvas.height = width * 9 / 16;
      }
    }
    uniform(name) {
      if (!this.uniforms.has(name)) this.uniforms.set(name, this.gl.getUniformLocation(this.program, name));
      return this.uniforms.get(name);
    }
    camera(eye, yaw, pitch, t, haze, chapter) {
      if (!this.canvas.isConnected) document.body.append(this.canvas);
      const key = innerWidth * 1e4 + innerHeight;
      const mode = document.documentElement.dataset.quality || "均衡";
      this.adapt(mode);
      if (this.sizeKey !== key || this.mode !== mode) {
        this.mode = mode;
        this.sizeKey = key;
        this.resize();
      }
      this.n = 0;
      this.eye = eye;
      this.front = [cos(yaw) * cos(pitch), sin(yaw) * cos(pitch), -sin(pitch)];
      this.right = [-sin(yaw), cos(yaw), 0];
      this.up = [cos(yaw) * sin(pitch), sin(yaw) * sin(pitch), cos(pitch)];
      const gl = this.gl;
      for (const [key2, val] of Object.entries({ eye, right: this.right, up: this.up, front: this.front, haze })) gl.uniform3fv(this.uniform(key2), val);
      this.origin = plus(eye, this.front, 535);
      gl.uniform3fv(this.uniform("origin"), this.origin);
      gl.uniform1f(this.uniform("time"), t);
      gl.uniform1f(this.uniform("fast"), this.fast ? 1 : 0);
      gl.uniform1f(this.uniform("pixelScale"), 1280 / this.canvas.width);
      gl.uniform1f(this.uniform("climate"), chapter);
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
      if (!this.fast) {
        gl.bindTexture(gl.TEXTURE_2D, null);
        gl.useProgram(this.shadow);
        gl.uniform3fv(gl.getUniformLocation(this.shadow, "origin"), this.origin);
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.buffer);
        gl.viewport(0, 0, 1024, 1024);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 6, this.n / 5 - 6);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.useProgram(this.program);
      }
      gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      const clip = this.uniform("cut");
      gl.uniform2f(clip, dist, height);
      gl.drawArrays(gl.TRIANGLES, 6, scenery2 / 5 - 6);
      gl.uniform2f(clip, 0, 0);
      gl.drawArrays(gl.TRIANGLES, scenery2 / 5, (this.n - scenery2) / 5);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    tri(a, b, c2, col, shade = 0, second, third) {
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
      const i = this.n;
      d[i] = a[0];
      d[i + 1] = a[1];
      d[i + 2] = a[2];
      d[i + 3] = col;
      d[i + 4] = shade;
      d[i + 5] = b[0];
      d[i + 6] = b[1];
      d[i + 7] = b[2];
      d[i + 8] = col;
      d[i + 9] = second ?? shade;
      d[i + 10] = c2[0];
      d[i + 11] = c2[1];
      d[i + 12] = c2[2];
      d[i + 13] = col;
      d[i + 14] = third ?? shade;
      this.n += 15;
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
  var dirs = [-1, 1, -cols, cols, -cols - 1, -cols + 1, cols - 1, cols + 1];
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
      this.distance = new Int32Array(cols * cols);
      this.pending = new Uint8Array(cols * cols);
      this.follow = false;
      this.pinned = null;
      // Favour nearby encounters, with a look-ahead to avoid a long final backtrack.
      this.costs = /* @__PURE__ */ new Map();
      this.goal = -1;
      this.lastRevision = -1;
      this.lastX = -1;
      this.lastY = -1;
      this.land = lands[(tier - 1) % lands.length];
      const rand2 = randomStream(seed2 ^ Math.imul(tier, 7919));
      const start2 = [0, 3, 12, 15][rand2(4)], end = 15 - start2;
      const pool2 = [0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 3, 3, 4, 4];
      for (let id = 0; id < 16; id++) {
        const kind = id === start2 ? 0 : id === end ? 1 : pool2.splice(rand2(pool2.length), 1)[0];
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
        const pool3 = choices.length ? choices : edges;
        const pair2 = pool3[rand2(pool3.length)];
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
    valid(x, y, r = 24) {
      if (this.active) return Math.abs(x - this.active.x) < this.active.w && Math.abs(y - this.active.y) < this.active.h;
      if (x < r || y < r || x >= world - r || y >= world - r) return false;
      return !!(this.cells[this.index(x - r, y - r)] && this.cells[this.index(x + r, y - r)] && this.cells[this.index(x - r, y + r)] && this.cells[this.index(x + r, y + r)]);
    }
    search(start2) {
      const next = this.next, q = this.queue, c2 = this.cells, cost = this.distance, open = this.pending;
      next.fill(-1);
      cost.fill(1e8);
      next[start2] = start2;
      cost[start2] = 0;
      q[0] = start2;
      let tail = 1;
      for (let i = 0; i < tail; i++) {
        const at = q[i % q.length];
        open[at] = 0;
        for (const d of dirs) {
          const n = at + d;
          if (!c2[n]) continue;
          const diag = Math.abs(d) !== 1 && Math.abs(d) !== cols;
          if (diag && (!c2[at + Math.sign(d) * cols] || !c2[n - Math.sign(d) * cols])) continue;
          const edge = !c2[n + 1] || !c2[n - 1] || !c2[n + cols] || !c2[n - cols];
          const value = cost[at] + (diag ? 14 : 10) + (edge ? 4 : 0);
          if (value >= cost[n]) continue;
          cost[n] = value;
          next[n] = at;
          if (!open[n]) {
            open[n] = 1;
            q[tail++ % q.length] = n;
          }
        }
      }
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
        return this.distance[this.index(r.x, r.y)];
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
        return this.distance[this.index(r.x, r.y)];
      });
      if (this.cells[from] === 2 && this.rooms.some((r) => this.index(r.x, r.y) === from)) this.costs.set(from, result);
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
      const cache3 = /* @__PURE__ */ new Map();
      const routeCost = (i, mask) => {
        if (!mask) return graph[i][boss.id];
        const key = i * 256 + mask, known = cache3.get(key);
        if (known !== void 0) return known;
        let best = Infinity;
        for (let k2 = 0; k2 < left2.length; k2++) if (mask & 1 << k2)
          best = Math.min(best, graph[i][left2[k2].id] + routeCost(k2, mask ^ 1 << k2));
        cache3.set(key, best);
        return best;
      };
      const all = (1 << left2.length) - 1;
      const costs = left2.map((r, i) => 1.45 * start2[r.id] + routeCost(i, all ^ 1 << i));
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
    visible(x, y, id) {
      const u = id % cols * tile + 50, v = Math.floor(id / cols) * tile + 50;
      const steps = Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y)) / 13);
      for (let i = 1; i <= steps; i++) {
        if (!this.valid(x + (u - x) * i / steps, y + (v - y) * i / steps, 32)) return false;
      }
      return true;
    }
    waypoint(x, y) {
      if (this.lastRevision === this.revision && Math.abs(this.lastX - x) + Math.abs(this.lastY - y) < 38 && Math.abs(this.goal % cols * tile + 50 - x) + Math.abs(Math.floor(this.goal / cols) * tile + 50 - y) > 44) return this.goal;
      let n = this.index(x, y);
      this.lastRevision = this.revision;
      this.lastX = x;
      this.lastY = y;
      this.goal = n;
      for (let i = 0; i < 24 && this.next[n] >= 0 && this.next[n] !== n; i++) {
        n = this.next[n];
        if (this.visible(x, y, n)) this.goal = n;
        else if (i > 5) break;
      }
      return this.goal;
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
        s.limb(pt(i, 459), pt(i + 1, 459), 2, gold2);
      }
      p2(x, y, z + 502, 68, 5, 71, roof);
      p2(x, y, z + 570, 6, 2, 55, gold2);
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
          b(u, y, z + j, 55, 69, 6, gold2);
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
        s.limb([u, y, v], [x + sin(a + 0.265) * 126, y, z + 291 + cos(a + 0.265) * 126], 9, gold2);
        if (k2 === 9) b(u, y, v, 20, 18, 22, ivory);
        else if (i % 3 === 0) s.limb([u, y, v], [x, y, z + 291], 3, gold2);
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
  function clear(a, x, y, w, h = w) {
    for (let j = Math.floor((y - h - 18) / 100); j <= Math.floor((y + h + 18) / 100); j++)
      for (let i = Math.floor((x - w - 18) / 100); i <= Math.floor((x + w + 18) / 100); i++)
        if (i >= 0 && i < cols && a.cells[j * cols + i]) return false;
    return !a.terraces.decks.some((d) => Math.abs(x - d.x) < w + d.w + 26 && Math.abs(y - d.y) < h + d.h + 26);
  }
  var terrain;
  var owner;
  var region = -1;
  function coast(s, a, p2, t, actors) {
    const k2 = (a.tier - 1) % 10, c2 = rgb(a.land.tone), ground = rgb(a.land.ground), edge = rgb(a.land.edge);
    const X = p2.x, Y = p2.y;
    const key = (s.fast ? 0.5 : 0) + Math.floor(X / 350) + 32 * Math.floor(Y / 350) + 1024 * a.revision;
    const start2 = s.n;
    if (owner === a && key === region && terrain) {
      if (start2 + terrain.length > s.data.length) s.data = new Float32Array((terrain.length + start2) * 2);
      s.data.set(terrain, start2);
      s.n += terrain.length;
    } else {
      for (let i = 0; i < 39; i += s.fast ? 2 : 1) {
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
          if ((i + j) % 3 === 0) {
            const x2 = i * 100 + 50 + (!a.cells[id - 1] ? -70 : !a.cells[id + 1] ? 70 : 0);
            const y2 = j * 100 + 50 + (!a.cells[id - cols] ? -70 : !a.cells[id + cols] ? 70 : 0);
            if (!clear(a, x2, y2, 14)) continue;
            s.box(x2, y2, -57, 24, 24, 110, black);
            s.box(x2, y2, 50, 28, 28, 8, edge);
            if (id % 4 === 0) {
              s.cone(x2, y2, 58, 8, 8, 78, wood, 5);
              s.cone(x2, y2, 136, 17, 13, 29, flame, 6, 5);
              s.cone(x2, y2, 165, 22, 0, 18, roof, 6);
            }
          }
        }
      }
      for (const r of a.rooms) {
        const x = r.x, y = r.y;
        if (Math.hypot(x - X, y - Y) > (s.fast ? 2200 : 3200)) continue;
        const w = r.w + 82, h = r.h + 82;
        for (let i = 0; i < 12; i++) {
          const angle = i * TAU / 12 + 0.23, u = x + cos(angle) * w * 1.32, v = y + sin(angle) * h * 1.32;
          if (!clear(a, u, v, 130) || angle < 0.5 || angle > 5.91 || Math.hypot(u - X, v - Y) > 2100) continue;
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
            const u = x + w * 0.74, v = y + (h + 112) * side;
            if (!clear(a, u, v, 90)) continue;
            s.box(u, v, -65, 180, 145, 65, wood);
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
        if (k2 !== 7 && k2 !== 9 && clear(a, x + w + 163, y - h * 0.52, 152)) beacon(s, x + w + 163, y - h * 0.52, -50, k2, 0, c2);
        for (const sign of [-1, 1]) {
          for (let j = 0; j < 5; j++) {
            const u = x - w * 0.8 + j * w * 0.4, v = y + (h + 95) * sign;
            if (j === 2 || !clear(a, u, v, 50)) continue;
            s.box(u, v, -55, 69, 69, 170, black);
            s.cone(u, v, 115, 39, 30, 72, edge, 6);
            s.cone(u, v, 187, 37, 18, 43, c2, 6, 5);
            s.cone(u, v, 230, 48, 0, 56, roof, 6);
            if ((j === 0 || j === 3) && clear(a, u + w * 0.2, v, w * 0.2 + 50, 50)) {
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
          const light2 = [15955810, 16726095, gold2, 6684611, 14583807][r.kind];
          s.cone(x, y, 0, 53, 46, 22, black);
          s.ring(x, y, 23, 44, 5, light2);
          s.cone(x, y, 44, 0, 29, 50, light2, 5, 5);
          s.cone(x, y, 94, 29, 0, 51, light2, 5, 5);
          s.cone(x, y, 145, 3, 1, 333, light2, 4, 5);
        }
      }
      owner = a;
      region = key;
      terrain = s.data.slice(start2, s.n);
    }
    if (k2 === 7 || k2 === 9) for (const r of a.rooms) {
      const u = r.x + r.w + 245, v = r.y - (r.h + 82) * 0.52;
      if (Math.abs(u - X) < 2500 && Math.abs(v - Y) < 2500 && clear(a, u, v, 152)) beacon(s, u, v, -50, k2, t, c2);
    }
    if (!k2) for (const r of a.rooms) {
      const u = r.x + r.w + 350, v = r.y + r.h * 0.55;
      if (Math.abs(u - X) < 2650 && Math.abs(v - Y) < 2650 && clear(a, u, v, 125, 204)) ship(s, u, v, t);
    }
    s.quad([X - 3650, Y - 3650, -60], [X + 3650, Y - 3650, -60], [X + 3650, Y + 3650, -60], [X - 3650, Y + 3650, -60], rgb(a.land.void), 3);
    for (const d of a.terraces.decks) {
      const { x, y, w, h, z } = d;
      if (Math.abs(x - X) > w + 1900 || Math.abs(y - Y) > h + 1900) continue;
      if (z > p2.z + 10 && Math.abs(X - x) < w + 62 && Math.abs(Y - y) < h + 62) continue;
      if (p2.floor !== z && z < 150 && actors.some((e) => e.hp && e.level < z && Math.abs(e.x - x) < w + 40 && Math.abs(e.y - y) < h + 40)) continue;
      s.box(x, y, z - 21, 2 * w, 2 * h, 21, d.span ? 9857352 : edge, 2);
      const color = z === 168 ? 11636053 : c2;
      if (!d.span) for (const side of [-1, 1]) {
        const u = x + side * (w - 14), v = y + side * (h - 14);
        s.limb([u, v, z - 19], [u - side * Math.min(30, w * 0.55), v - side * Math.min(30, h * 0.55), z - 36], 5, wood);
      }
      for (const sign of [-1, 1]) {
        if (w > h) s.box(x, y + sign * h, z - 12, w * 2, 5, 6, color, 5);
        else s.box(x + sign * w, y, z - 12, 5, h * 2, 6, color, 5);
      }
    }
    for (const b of a.terraces.bridges) if (!b.claimed && Math.hypot(X - b.x, Y - b.y) < 2300) {
      s.box(b.x, b.y, 169, 67, 49, 42, wood);
      s.box(b.x, b.y, 196, 70, 51, 6, gold2, 5);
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

  // src/render/palette.ts
  var c = { bg: "#0b0e14", tile: "#141a24", grid: "#1e2735", ice: "#7de3ff", gold: "#dcb985", light: "#fff3d6", dim: "#929bb6", violet: "#b590ff", white: "#ecffff", night: "#070918", dark: "#100f24", shade: "#04041199", line: "#645c88", azure: "#4fa8ff" };

  // src/render/draw.ts
  var canvas = document.querySelector("canvas");
  var ctx = canvas.getContext("2d", { alpha: true });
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
      const steps = Math.ceil(Math.max(Math.abs(x), Math.abs(y)) / 8);
      if (!steps) return;
      x /= steps;
      y /= steps;
      for (let i = 0; i < steps; i++) {
        if (this.canStand(this.x + x, this.y)) this.x += x;
        if (this.canStand(this.x, this.y + y)) this.y += y;
      }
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
        if (vx || vy || this.atlas.active || k2.until[4] > k2.frame || k2.until[19] > k2.frame) {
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
      const sprint = this.atlas && !this.atlas.auto && !this.falling && !this.dash && moveScale >= 1 && len && (k2.down[12] || Math.hypot(k2.padX, k2.padY) > 0.9) && k2.until[19] <= k2.frame;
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

  // src/render/mesh.ts
  var mesh = { "body0": [[0, 0, 8, 4.21, 0, 7.39, 7.78, 0, 5.66, 10.16, 0, 3.06, 11, 0, 0, 10.16, 0, -3.06, 7.78, 0, -5.66, 4.21, 0, -7.39, 0, 0, -8, -4.21, 0, -7.39, -7.78, 0, -5.66, -10.16, 0, -3.06, -11, 0, -0, -10.16, 0, 3.06, -7.78, 0, 5.66, -4.21, 0, 7.39, 0, 10, 7, 3.44, 10, 6.47, 6.36, 10, 4.95, 8.31, 10, 2.68, 9, 10, 0, 8.31, 10, -2.68, 6.36, 10, -4.95, 3.44, 10, -6.47, 0, 10, -7, -3.44, 10, -6.47, -6.36, 10, -4.95, -8.31, 10, -2.68, -9, 10, -0, -8.31, 10, 2.68, -6.36, 10, 4.95, -3.44, 10, 6.47, 0, 21, 7.8, 4.97, 21, 7.21, 9.19, 21, 5.52, 12.01, 21, 2.98, 13, 21, 0, 12.01, 21, -2.98, 9.19, 21, -5.52, 4.97, 21, -7.21, 0, 21, -7.8, -4.97, 21, -7.21, -9.19, 21, -5.52, -12.01, 21, -2.98, -13, 21, -0, -12.01, 21, 2.98, -9.19, 21, 5.52, -4.97, 21, 7.21, 0, 31, 8.3, 5.74, 31, 7.67, 10.61, 31, 5.87, 13.86, 31, 3.18, 15, 31, 0, 13.86, 31, -3.18, 10.61, 31, -5.87, 5.74, 31, -7.67, 0, 31, -8.3, -5.74, 31, -7.67, -10.61, 31, -5.87, -13.86, 31, -3.18, -15, 31, -0, -13.86, 31, 3.18, -10.61, 31, 5.87, -5.74, 31, 7.67, 0, 38, 6, 4.21, 38, 5.54, 7.78, 38, 4.24, 10.16, 38, 2.3, 11, 38, 0, 10.16, 38, -2.3, 7.78, 38, -4.24, 4.21, 38, -5.54, 0, 38, -6, -4.21, 38, -5.54, -7.78, 38, -4.24, -10.16, 38, -2.3, -11, 38, -0, -10.16, 38, 2.3, -7.78, 38, 4.24, -4.21, 38, 5.54, 0, 41, 6, 2.3, 41, 5.54, 4.24, 41, 4.24, 5.54, 41, 2.3, 6, 41, 0, 5.54, 41, -2.3, 4.24, 41, -4.24, 2.3, 41, -5.54, 0, 41, -6, -2.3, 41, -5.54, -4.24, 41, -4.24, -5.54, 41, -2.3, -6, 41, -0, -5.54, 41, 2.3, -4.24, 41, 4.24, -2.3, 41, 5.54, 0, 37, 5, 1.91, 37, 4.62, 3.54, 37, 3.54, 4.62, 37, 1.91, 5, 37, 0, 4.62, 37, -1.91, 3.54, 37, -3.54, 1.91, 37, -4.62, 0, 37, -5, -1.91, 37, -4.62, -3.54, 37, -3.54, -4.62, 37, -1.91, -5, 37, -0, -4.62, 37, 1.91, -3.54, 37, 3.54, -1.91, 37, 4.62, 0, 48, 5, 1.53, 48, 4.62, 2.83, 48, 3.54, 3.7, 48, 1.91, 4, 48, 0, 3.7, 48, -1.91, 2.83, 48, -3.54, 1.53, 48, -4.62, 0, 48, -5, -1.53, 48, -4.62, -2.83, 48, -3.54, -3.7, 48, -1.91, -4, 48, -0, -3.7, 48, 1.91, -2.83, 48, 3.54, -1.53, 48, 4.62, 0, 34, 8, 2.33, 34, 7.73, 4.5, 34, 6.93, 6.36, 34, 5.66, 7.79, 34, 4, 8.69, 34, 2.07, 9, 34, 0, 8.69, 34, -2.07, 7.79, 34, -4, 6.36, 34, -5.66, 4.5, 34, -6.93, 2.33, 34, -7.73, 0, 34, -8, -2.33, 34, -7.73, -4.5, 34, -6.93, -6.36, 34, -5.66, -7.79, 34, -4, -8.69, 34, -2.07, -9, 34, -0, -8.69, 34, 2.07, -7.79, 34, 4, -6.36, 34, 5.66, -4.5, 34, 6.93, -2.33, 34, 7.73, 0, 36, 9, 3.75, 36, 8.69, 7.25, 36, 7.79, 10.25, 36, 6.36, 12.56, 36, 4.5, 14.01, 36, 2.33, 14.5, 36, 0, 14.01, 36, -2.33, 12.56, 36, -4.5, 10.25, 36, -6.36, 7.25, 36, -7.79, 3.75, 36, -8.69, 0, 36, -9, -3.75, 36, -8.69, -7.25, 36, -7.79, -10.25, 36, -6.36, -12.56, 36, -4.5, -14.01, 36, -2.33, -14.5, 36, -0, -14.01, 36, 2.33, -12.56, 36, 4.5, -10.25, 36, 6.36, -7.25, 36, 7.79, -3.75, 36, 8.69, 0, 39, 9.2, 3.62, 39, 8.89, 7, 39, 7.97, 9.9, 39, 6.51, 12.12, 39, 4.6, 13.52, 39, 2.38, 14, 39, 0, 13.52, 39, -2.38, 12.12, 39, -4.6, 9.9, 39, -6.51, 7, 39, -7.97, 3.62, 39, -8.89, 0, 39, -9.2, -3.62, 39, -8.89, -7, 39, -7.97, -9.9, 39, -6.51, -12.12, 39, -4.6, -13.52, 39, -2.38, -14, 39, -0, -13.52, 39, 2.38, -12.12, 39, 4.6, -9.9, 39, 6.51, -7, 39, 7.97, -3.62, 39, 8.89, 0, 42, 7.1, 2.2, 42, 6.86, 4.25, 42, 6.15, 6.01, 42, 5.02, 7.36, 42, 3.55, 8.21, 42, 1.84, 8.5, 42, 0, 8.21, 42, -1.84, 7.36, 42, -3.55, 6.01, 42, -5.02, 4.25, 42, -6.15, 2.2, 42, -6.86, 0, 42, -7.1, -2.2, 42, -6.86, -4.25, 42, -6.15, -6.01, 42, -5.02, -7.36, 42, -3.55, -8.21, 42, -1.84, -8.5, 42, -0, -8.21, 42, 1.84, -7.36, 42, 3.55, -6.01, 42, 5.02, -4.25, 42, 6.15, -2.2, 42, 6.86, 0, 43, 6.4, 1.6, 43, 6.18, 3.1, 43, 5.54, 4.38, 43, 4.53, 5.37, 43, 3.2, 5.99, 43, 1.66, 6.2, 43, 0, 5.99, 43, -1.66, 5.37, 43, -3.2, 4.38, 43, -4.53, 3.1, 43, -5.54, 1.6, 43, -6.18, 0, 43, -6.4, -1.6, 43, -6.18, -3.1, 43, -5.54, -4.38, 43, -4.53, -5.37, 43, -3.2, -5.99, 43, -1.66, -6.2, 43, -0, -5.99, 43, 1.66, -5.37, 43, 3.2, -4.38, 43, 4.53, -3.1, 43, 5.54, -1.6, 43, 6.18, 0, 41, 5.5, 1.29, 41, 5.31, 2.5, 41, 4.76, 3.54, 41, 3.89, 4.33, 41, 2.75, 4.83, 41, 1.42, 5, 41, 0, 4.83, 41, -1.42, 4.33, 41, -2.75, 3.54, 41, -3.89, 2.5, 41, -4.76, 1.29, 41, -5.31, 0, 41, -5.5, -1.29, 41, -5.31, -2.5, 41, -4.76, -3.54, 41, -3.89, -4.33, 41, -2.75, -4.83, 41, -1.42, -5, 41, -0, -4.83, 41, 1.42, -4.33, 41, 2.75, -3.54, 41, 3.89, -2.5, 41, 4.76, -1.29, 41, 5.31, 0, 33.27, 9.1, 3.42, 33.81, 8.79, 6.6, 34.43, 7.88, 9.33, 35.08, 6.43, 11.43, 35.74, 4.55, 12.75, 36.34, 2.36, 13.2, 36.85, 0, 12.75, 37.23, -2.36, 11.43, 37.46, -4.55, 9.33, 37.53, -6.43, 6.6, 37.42, -7.88, 3.42, 37.15, -8.79, 0, 36.73, -9.1, -3.42, 36.19, -8.79, -6.6, 35.57, -7.88, -9.33, 34.92, -6.43, -11.43, 34.26, -4.55, -12.75, 33.66, -2.36, -13.2, 33.15, -0, -12.75, 32.77, 2.36, -11.43, 32.54, 4.55, -9.33, 32.47, 6.43, -6.6, 32.58, 7.88, -3.42, 32.85, 8.79, 0, 34.12, 9.9, 3.8, 34.72, 9.56, 7.35, 35.4, 8.57, 10.39, 36.13, 7, 12.73, 36.84, 4.95, 14.2, 37.5, 2.56, 14.7, 38.06, 0, 14.2, 38.47, -2.56, 12.73, 38.72, -4.95, 10.39, 38.79, -7, 7.35, 38.66, -8.57, 3.8, 38.35, -9.56, 0, 37.88, -9.9, -3.8, 37.28, -9.56, -7.35, 36.6, -8.57, -10.39, 35.87, -7, -12.73, 35.16, -4.95, -14.2, 34.5, -2.56, -14.7, 33.94, -0, -14.2, 33.53, 2.56, -12.73, 33.28, 4.95, -10.39, 33.21, 7, -7.35, 33.34, 8.57, -3.8, 33.65, 9.56, 0, 35.48, 9.6, 3.52, 36.03, 9.27, 6.8, 36.67, 8.31, 9.62, 37.36, 6.79, 11.78, 38.04, 4.8, 13.14, 38.67, 2.48, 13.6, 39.2, 0, 13.14, 39.61, -2.48, 11.78, 39.86, -4.8, 9.62, 39.94, -6.79, 6.8, 39.83, -8.31, 3.52, 39.55, -9.27, 0, 39.12, -9.6, -3.52, 38.57, -9.27, -6.8, 37.93, -8.31, -9.62, 37.24, -6.79, -11.78, 36.56, -4.8, -13.14, 35.93, -2.48, -13.6, 35.4, -0, -13.14, 34.99, 2.48, -11.78, 34.74, 4.8, -9.62, 34.66, 6.79, -6.8, 34.77, 8.31, -3.52, 35.05, 9.27, 0, 35.25, 8.7, 2.96, 34.89, 8.4, 5.72, 34.67, 7.53, 8.1, 34.6, 6.15, 9.92, 34.69, 4.35, 11.06, 34.92, 2.25, 11.45, 35.3, 0, 11.06, 35.78, -2.25, 9.92, 36.34, -4.35, 8.1, 36.94, -6.15, 5.72, 37.53, -7.53, 2.96, 38.08, -8.4, 0, 38.55, -8.7, -2.96, 38.91, -8.4, -5.72, 39.13, -7.53, -8.1, 39.2, -6.15, -9.92, 39.11, -4.35, -11.06, 38.88, -2.25, -11.45, 38.5, -0, -11.06, 38.02, 2.25, -9.92, 37.46, 4.35, -8.1, 36.86, 6.15, -5.72, 36.27, 7.53, -2.96, 35.72, 8.4, 0, 36.1, 9.5, 3.35, 35.69, 9.18, 6.47, 35.43, 8.23, 9.16, 35.34, 6.72, 11.22, 35.43, 4.75, 12.51, 35.68, 2.46, 12.95, 36.09, 0, 12.51, 36.62, -2.46, 11.22, 37.23, -4.75, 9.16, 37.89, -6.72, 6.47, 38.56, -8.23, 3.35, 39.17, -9.18, 0, 39.71, -9.5, -3.35, 40.11, -9.18, -6.47, 40.37, -8.23, -9.16, 40.46, -6.72, -11.22, 40.37, -4.75, -12.51, 40.12, -2.46, -12.95, 39.71, -0, -12.51, 39.18, 2.46, -11.22, 38.57, 4.75, -9.16, 37.91, 6.72, -6.47, 37.24, 8.23, -3.35, 36.63, 9.18, 0, 37.45, 9.2, 3.07, 37.08, 8.89, 5.93, 36.86, 7.97, 8.38, 36.79, 6.51, 10.26, 36.89, 4.6, 11.45, 37.15, 2.38, 11.85, 37.54, 0, 11.45, 38.05, -2.38, 10.26, 38.64, -4.6, 8.38, 39.26, -6.51, 5.93, 39.88, -7.97, 3.07, 40.46, -8.89, 0, 40.95, -9.2, -3.07, 41.32, -8.89, -5.93, 41.54, -7.97, -8.38, 41.61, -6.51, -10.26, 41.51, -4.6, -11.45, 41.25, -2.38, -11.85, 40.86, -0, -11.45, 40.35, 2.38, -10.26, 39.76, 4.6, -8.38, 39.14, 6.51, -5.93, 38.52, 7.97, -3.07, 37.94, 8.89, 0, 37.22, 8.3, 2.51, 37.63, 8.02, 4.85, 38.11, 7.19, 6.86, 38.65, 5.87, 8.4, 39.19, 4.15, 9.37, 39.7, 2.15, 9.7, 40.16, 0, 9.37, 40.52, -2.15, 8.4, 40.76, -4.15, 6.86, 40.88, -5.87, 4.85, 40.84, -7.19, 2.51, 40.67, -8.02, 0, 40.38, -8.3, -2.51, 39.97, -8.02, -4.85, 39.49, -7.19, -6.86, 38.95, -5.87, -8.4, 38.41, -4.15, -9.37, 37.9, -2.15, -9.7, 37.44, -0, -9.37, 37.08, 2.15, -8.4, 36.84, 4.15, -6.86, 36.72, 5.87, -4.85, 36.76, 7.19, -2.51, 36.93, 8.02, 0, 38.07, 9.1, 2.9, 38.54, 8.79, 5.6, 39.09, 7.88, 7.92, 39.69, 6.43, 9.7, 40.29, 4.55, 10.82, 40.87, 2.36, 11.2, 41.37, 0, 10.82, 41.76, -2.36, 9.7, 42.02, -4.55, 7.92, 42.13, -6.43, 5.6, 42.08, -7.88, 2.9, 41.88, -8.79, 0, 41.53, -9.1, -2.9, 41.06, -8.79, -5.6, 40.51, -7.88, -7.92, 39.91, -6.43, -9.7, 39.31, -4.55, -10.82, 38.73, -2.36, -11.2, 38.23, -0, -10.82, 37.84, 2.36, -9.7, 37.58, 4.55, -7.92, 37.47, 6.43, -5.6, 37.52, 7.88, -2.9, 37.72, 8.79, 0, 39.43, 8.8, 2.61, 39.85, 8.5, 5.05, 40.36, 7.62, 7.14, 40.92, 6.22, 8.75, 41.49, 4.4, 9.76, 42.03, 2.28, 10.1, 42.51, 0, 9.76, 42.9, -2.28, 8.75, 43.16, -4.4, 7.14, 43.28, -6.22, 5.05, 43.25, -7.62, 2.61, 43.08, -8.5, 0, 42.77, -8.8, -2.61, 42.35, -8.5, -5.05, 41.84, -7.62, -7.14, 41.28, -6.22, -8.75, 40.71, -4.4, -9.76, 40.17, -2.28, -10.1, 39.69, -0, -9.76, 39.3, 2.28, -8.75, 39.04, 4.4, -7.14, 38.92, 6.22, -5.05, 38.95, 7.62, -2.61, 39.12, 8.5, 0, 29, 11.9, 0.07, 29, 11.87, 0.1, 29, 11.8, 0.07, 29, 11.73, 0, 29, 11.7, -0.07, 29, 11.73, -0.1, 29, 11.8, -0.07, 29, 11.87, 0, 32, 13.1, 1.56, 32, 12.72, 2.2, 32, 11.8, 1.56, 32, 10.88, 0, 32, 10.5, -1.56, 32, 10.88, -2.2, 32, 11.8, -1.56, 32, 12.72, 0, 35, 11.9, 0.07, 35, 11.87, 0.1, 35, 11.8, 0.07, 35, 11.73, 0, 35, 11.7, -0.07, 35, 11.73, -0.1, 35, 11.8, -0.07, 35, 11.87, 0, 29.9, 12.7, 0.07, 29.9, 12.67, 0.1, 29.9, 12.6, 0.07, 29.9, 12.53, 0, 29.9, 12.5, -0.07, 29.9, 12.53, -0.1, 29.9, 12.6, -0.07, 29.9, 12.67, 0, 32, 13.6, 0.99, 32, 13.31, 1.4, 32, 12.6, 0.99, 32, 11.89, 0, 32, 11.6, -0.99, 32, 11.89, -1.4, 32, 12.6, -0.99, 32, 13.31, 0, 34.1, 12.7, 0.07, 34.1, 12.67, 0.1, 34.1, 12.6, 0.07, 34.1, 12.53, 0, 34.1, 12.5, -0.07, 34.1, 12.53, -0.1, 34.1, 12.6, -0.07, 34.1, 12.67, -0.3, 33, 11, -9, 37, 8.55, -15, 31, 4, -12, 23, 8, -3, 21, 10, -0.3, 33, 8, -9, 37, 5.55, -15, 31, 1, -12, 23, 5, -3, 21, 7, -0.4, 31, 11.6, -11, 36, 9.4, -9, 33, 10.2, -0.5, 28, 11.5, -0.4, 31, 10.95, -11, 36, 8.75, -9, 33, 9.55, -0.5, 28, 10.85, -4, 22, 10.3, -11, 24, 8, -12, 26, 7.7, -4, 22, 9.65, -11, 24, 7.35, -12, 26, 7.05, 0, 8, 8.8, -10, 11, 5.3, -10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, -10, 11, 4, -10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, -10, 15, 5.3, -10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, -10, 15, 4, -10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, -10, 19, 5.3, -10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, -10, 19, 4, -10, 22, 4.5, 0, 19.5, 8.1, -6, 4, 7, -12, 6, 3, -17, -11, 4, -9, -6, 8, -6, 4, 5, -12, 6, 1, -17, -11, 2, -9, -6, 6, 0.3, 33, 11, 9, 37, 8.55, 15, 31, 4, 12, 23, 8, 3, 21, 10, 0.3, 33, 8, 9, 37, 5.55, 15, 31, 1, 12, 23, 5, 3, 21, 7, 0.4, 31, 11.6, 11, 36, 9.4, 9, 33, 10.2, 0.5, 28, 11.5, 0.4, 31, 10.95, 11, 36, 8.75, 9, 33, 9.55, 0.5, 28, 10.85, 4, 22, 10.3, 11, 24, 8, 12, 26, 7.7, 4, 22, 9.65, 11, 24, 7.35, 12, 26, 7.05, 0, 8, 8.8, 10, 11, 5.3, 10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, 10, 11, 4, 10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, 10, 15, 5.3, 10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, 10, 15, 4, 10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, 10, 19, 5.3, 10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, 10, 19, 4, 10, 22, 4.5, 0, 19.5, 8.1, 6, 4, 7, 12, 6, 3, 17, -11, 4, 9, -6, 8, 6, 4, 5, 12, 6, 1, 17, -11, 2, 9, -6, 6, 0, 1, 9, 4.59, 1, 8.31, 8.49, 1, 6.36, 11.09, 1, 3.44, 12, 1, 0, 11.09, 1, -3.44, 8.49, 1, -6.36, 4.59, 1, -8.31, 0, 1, -9, -4.59, 1, -8.31, -8.49, 1, -6.36, -11.09, 1, -3.44, -12, 1, -0, -11.09, 1, 3.44, -8.49, 1, 6.36, -4.59, 1, 8.31, 0, 7, 9, 4.59, 7, 8.31, 8.49, 7, 6.36, 11.09, 7, 3.44, 12, 7, 0, 11.09, 7, -3.44, 8.49, 7, -6.36, 4.59, 7, -8.31, 0, 7, -9, -4.59, 7, -8.31, -8.49, 7, -6.36, -11.09, 7, -3.44, -12, 7, -0, -11.09, 7, 3.44, -8.49, 7, 6.36, -4.59, 7, 8.31, 0, 1, 9.3, 4.71, 1, 8.59, 8.7, 1, 6.58, 11.36, 1, 3.56, 12.3, 1, 0, 11.36, 1, -3.56, 8.7, 1, -6.58, 4.71, 1, -8.59, 0, 1, -9.3, -4.71, 1, -8.59, -8.7, 1, -6.58, -11.36, 1, -3.56, -12.3, 1, -0, -11.36, 1, 3.56, -8.7, 1, 6.58, -4.71, 1, 8.59, 0, 2, 9.3, 4.71, 2, 8.59, 8.7, 2, 6.58, 11.36, 2, 3.56, 12.3, 2, 0, 11.36, 2, -3.56, 8.7, 2, -6.58, 4.71, 2, -8.59, 0, 2, -9.3, -4.71, 2, -8.59, -8.7, 2, -6.58, -11.36, 2, -3.56, -12.3, 2, -0, -11.36, 2, 3.56, -8.7, 2, 6.58, -4.71, 2, 8.59, 0, 0, 9.1, 0.1, 0, 9, 0, 0, 8.9, -0.1, 0, 9, 0, 4, 11, 4, 4, 9, 0, 4, 7, -4, 4, 9, 0, 8, 9.1, 0.1, 8, 9, 0, 8, 8.9, -0.1, 8, 9, 0, 2, 11.1, 0.1, 2, 11, 0, 2, 10.9, -0.1, 2, 11, 0, 4, 12, 2, 4, 11, 0, 4, 10, -2, 4, 11, 0, 6, 11.1, 0.1, 6, 11, 0, 6, 10.9, -0.1, 6, 11, 0, 12, -2, 3.06, 12, -2.23, 5.66, 12, -2.88, 7.39, 12, -3.85, 8, 12, -5, 7.39, 12, -6.15, 5.66, 12, -7.12, 3.06, 12, -7.77, 0, 12, -8, -3.06, 12, -7.77, -5.66, 12, -7.12, -7.39, 12, -6.15, -8, 12, -5, -7.39, 12, -3.85, -5.66, 12, -2.88, -3.06, 12, -2.23, 0, 22, -1, 4.59, 22, -1.3, 8.49, 22, -2.17, 11.09, 22, -3.47, 12, 22, -5, 11.09, 22, -6.53, 8.49, 22, -7.83, 4.59, 22, -8.7, 0, 22, -9, -4.59, 22, -8.7, -8.49, 22, -7.83, -11.09, 22, -6.53, -12, 22, -5, -11.09, 22, -3.47, -8.49, 22, -2.17, -4.59, 22, -1.3, 0, 31, 0, 4.97, 31, -0.38, 9.19, 31, -1.46, 12.01, 31, -3.09, 13, 31, -5, 12.01, 31, -6.91, 9.19, 31, -8.54, 4.97, 31, -9.62, 0, 31, -10, -4.97, 31, -9.62, -9.19, 31, -8.54, -12.01, 31, -6.91, -13, 31, -5, -12.01, 31, -3.09, -9.19, 31, -1.46, -4.97, 31, -0.38, 0, 37, -2, 3.83, 37, -2.23, 7.07, 37, -2.88, 9.24, 37, -3.85, 10, 37, -5, 9.24, 37, -6.15, 7.07, 37, -7.12, 3.83, 37, -7.77, 0, 37, -8, -3.83, 37, -7.77, -7.07, 37, -7.12, -9.24, 37, -6.15, -10, 37, -5, -9.24, 37, -3.85, -7.07, 37, -2.88, -3.83, 37, -2.23, 0, 16, -10, -11, 20, -7, -10, 24, -7.7, 0, 20.6, -10.3, 0, 16, -11, -11, 20, -8, -10, 24, -8.7, 0, 20.6, -11.3, 0, 21, -10, -11, 25, -7, -10, 29, -7.7, 0, 25.6, -10.3, 0, 21, -11, -11, 25, -8, -10, 29, -8.7, 0, 25.6, -11.3, 0, 26, -10, -11, 30, -7, -10, 34, -7.7, 0, 30.6, -10.3, 0, 26, -11, -11, 30, -8, -10, 34, -8.7, 0, 30.6, -11.3, 0, 1.4, 9.7, 4.34, 1.4, 9.12, 8.16, 1.4, 7.43, 11, 1.4, 4.85, 12.51, 1.4, 1.68, 12.51, 1.4, -1.68, 11, 1.4, -4.85, 8.16, 1.4, -7.43, 4.34, 1.4, -9.12, 0, 1.4, -9.7, -4.34, 1.4, -9.12, -8.16, 1.4, -7.43, -11, 1.4, -4.85, -12.51, 1.4, -1.68, -12.51, 1.4, 1.68, -11, 1.4, 4.85, -8.16, 1.4, 7.43, -4.34, 1.4, 9.12, 0, 2.6, 9.7, 4.34, 2.6, 9.12, 8.16, 2.6, 7.43, 11, 2.6, 4.85, 12.51, 2.6, 1.68, 12.51, 2.6, -1.68, 11, 2.6, -4.85, 8.16, 2.6, -7.43, 4.34, 2.6, -9.12, 0, 2.6, -9.7, -4.34, 2.6, -9.12, -8.16, 2.6, -7.43, -11, 2.6, -4.85, -12.51, 2.6, -1.68, -12.51, 2.6, 1.68, -11, 2.6, 4.85, -8.16, 2.6, 7.43, -4.34, 2.6, 9.12, 0, 5.3, 9.7, 4.34, 5.3, 9.12, 8.16, 5.3, 7.43, 11, 5.3, 4.85, 12.51, 5.3, 1.68, 12.51, 5.3, -1.68, 11, 5.3, -4.85, 8.16, 5.3, -7.43, 4.34, 5.3, -9.12, 0, 5.3, -9.7, -4.34, 5.3, -9.12, -8.16, 5.3, -7.43, -11, 5.3, -4.85, -12.51, 5.3, -1.68, -12.51, 5.3, 1.68, -11, 5.3, 4.85, -8.16, 5.3, 7.43, -4.34, 5.3, 9.12, 0, 6.5, 9.7, 4.34, 6.5, 9.12, 8.16, 6.5, 7.43, 11, 6.5, 4.85, 12.51, 6.5, 1.68, 12.51, 6.5, -1.68, 11, 6.5, -4.85, 8.16, 6.5, -7.43, 4.34, 6.5, -9.12, 0, 6.5, -9.7, -4.34, 6.5, -9.12, -8.16, 6.5, -7.43, -11, 6.5, -4.85, -12.51, 6.5, -1.68, -12.51, 6.5, 1.68, -11, 6.5, 4.85, -8.16, 6.5, 7.43, -4.34, 6.5, 9.12, -11.6, -4, -2, -10.42, -4, -2.57, -9.7, -4, -4.07, -9.7, -4, -5.93, -10.42, -4, -7.43, -11.6, -4, -8, -12.78, -4, -7.43, -13.5, -4, -5.93, -13.5, -4, -4.07, -12.78, -4, -2.57, -11.6, -2, 0, -9.25, -2, -0.95, -7.8, -2, -3.45, -7.8, -2, -6.55, -9.25, -2, -9.05, -11.6, -2, -10, -13.95, -2, -9.05, -15.4, -2, -6.55, -15.4, -2, -3.45, -13.95, -2, -0.95, -11.6, 4, 0, -9.25, 4, -0.95, -7.8, 4, -3.45, -7.8, 4, -6.55, -9.25, 4, -9.05, -11.6, 4, -10, -13.95, 4, -9.05, -15.4, 4, -6.55, -15.4, 4, -3.45, -13.95, 4, -0.95, -11.6, 6, -1, -9.84, 6, -1.76, -8.75, 6, -3.76, -8.75, 6, -6.24, -9.84, 6, -8.24, -11.6, 6, -9, -13.36, 6, -8.24, -14.45, 6, -6.24, -14.45, 6, -3.76, -13.36, 6, -1.76, -11.6, 1.1, -9.9, -11.51, 1.1, -9.95, -11.51, 1.1, -10.05, -11.6, 1.1, -10.1, -11.69, 1.1, -10.05, -11.69, 1.1, -9.95, -11.6, 2, -9.4, -10.82, 2, -9.7, -10.82, 2, -10.3, -11.6, 2, -10.6, -12.38, 2, -10.3, -12.38, 2, -9.7, -11.6, 2.9, -9.9, -11.51, 2.9, -9.95, -11.51, 2.9, -10.05, -11.6, 2.9, -10.1, -11.69, 2.9, -10.05, -11.69, 2.9, -9.95, 0, 16, -10, 11, 20, -7, 10, 24, -7.7, 0, 20.6, -10.3, 0, 16, -11, 11, 20, -8, 10, 24, -8.7, 0, 20.6, -11.3, 0, 21, -10, 11, 25, -7, 10, 29, -7.7, 0, 25.6, -10.3, 0, 21, -11, 11, 25, -8, 10, 29, -8.7, 0, 25.6, -11.3, 0, 26, -10, 11, 30, -7, 10, 34, -7.7, 0, 30.6, -10.3, 0, 26, -11, 11, 30, -8, 10, 34, -8.7, 0, 30.6, -11.3, 0, 1.4, 9.7, 4.34, 1.4, 9.12, 8.16, 1.4, 7.43, 11, 1.4, 4.85, 12.51, 1.4, 1.68, 12.51, 1.4, -1.68, 11, 1.4, -4.85, 8.16, 1.4, -7.43, 4.34, 1.4, -9.12, 0, 1.4, -9.7, -4.34, 1.4, -9.12, -8.16, 1.4, -7.43, -11, 1.4, -4.85, -12.51, 1.4, -1.68, -12.51, 1.4, 1.68, -11, 1.4, 4.85, -8.16, 1.4, 7.43, -4.34, 1.4, 9.12, 0, 2.6, 9.7, 4.34, 2.6, 9.12, 8.16, 2.6, 7.43, 11, 2.6, 4.85, 12.51, 2.6, 1.68, 12.51, 2.6, -1.68, 11, 2.6, -4.85, 8.16, 2.6, -7.43, 4.34, 2.6, -9.12, 0, 2.6, -9.7, -4.34, 2.6, -9.12, -8.16, 2.6, -7.43, -11, 2.6, -4.85, -12.51, 2.6, -1.68, -12.51, 2.6, 1.68, -11, 2.6, 4.85, -8.16, 2.6, 7.43, -4.34, 2.6, 9.12, 0, 5.3, 9.7, 4.34, 5.3, 9.12, 8.16, 5.3, 7.43, 11, 5.3, 4.85, 12.51, 5.3, 1.68, 12.51, 5.3, -1.68, 11, 5.3, -4.85, 8.16, 5.3, -7.43, 4.34, 5.3, -9.12, 0, 5.3, -9.7, -4.34, 5.3, -9.12, -8.16, 5.3, -7.43, -11, 5.3, -4.85, -12.51, 5.3, -1.68, -12.51, 5.3, 1.68, -11, 5.3, 4.85, -8.16, 5.3, 7.43, -4.34, 5.3, 9.12, 0, 6.5, 9.7, 4.34, 6.5, 9.12, 8.16, 6.5, 7.43, 11, 6.5, 4.85, 12.51, 6.5, 1.68, 12.51, 6.5, -1.68, 11, 6.5, -4.85, 8.16, 6.5, -7.43, 4.34, 6.5, -9.12, 0, 6.5, -9.7, -4.34, 6.5, -9.12, -8.16, 6.5, -7.43, -11, 6.5, -4.85, -12.51, 6.5, -1.68, -12.51, 6.5, 1.68, -11, 6.5, 4.85, -8.16, 6.5, 7.43, -4.34, 6.5, 9.12, 11.6, -4, -2, 12.78, -4, -2.57, 13.5, -4, -4.07, 13.5, -4, -5.93, 12.78, -4, -7.43, 11.6, -4, -8, 10.42, -4, -7.43, 9.7, -4, -5.93, 9.7, -4, -4.07, 10.42, -4, -2.57, 11.6, -2, 0, 13.95, -2, -0.95, 15.4, -2, -3.45, 15.4, -2, -6.55, 13.95, -2, -9.05, 11.6, -2, -10, 9.25, -2, -9.05, 7.8, -2, -6.55, 7.8, -2, -3.45, 9.25, -2, -0.95, 11.6, 4, 0, 13.95, 4, -0.95, 15.4, 4, -3.45, 15.4, 4, -6.55, 13.95, 4, -9.05, 11.6, 4, -10, 9.25, 4, -9.05, 7.8, 4, -6.55, 7.8, 4, -3.45, 9.25, 4, -0.95, 11.6, 6, -1, 13.36, 6, -1.76, 14.45, 6, -3.76, 14.45, 6, -6.24, 13.36, 6, -8.24, 11.6, 6, -9, 9.84, 6, -8.24, 8.75, 6, -6.24, 8.75, 6, -3.76, 9.84, 6, -1.76, 11.6, 1.1, -9.9, 11.69, 1.1, -9.95, 11.69, 1.1, -10.05, 11.6, 1.1, -10.1, 11.51, 1.1, -10.05, 11.51, 1.1, -9.95, 11.6, 2, -9.4, 12.38, 2, -9.7, 12.38, 2, -10.3, 11.6, 2, -10.6, 10.82, 2, -10.3, 10.82, 2, -9.7, 11.6, 2.9, -9.9, 11.69, 2.9, -9.95, 11.69, 2.9, -10.05, 11.6, 2.9, -10.1, 11.51, 2.9, -10.05, 11.51, 2.9, -9.95, -13, 37, -7, -9, 39, -8, 13, 7, -7, 10, 4, -9, 0, 16, -11, -13, 37, -9, -9, 39, -10, 13, 7, -9, 10, 4, -11, 0, 16, -13, -10, 35.37, -10.5, -9.91, 35.37, -10.55, -9.91, 35.37, -10.65, -10, 35.37, -10.7, -10.09, 35.37, -10.65, -10.09, 35.37, -10.55, -10, 36, -9.9, -9.45, 36, -10.25, -9.45, 36, -10.95, -10, 36, -11.3, -10.55, 36, -10.95, -10.55, 36, -10.25, -10, 36.63, -10.5, -9.91, 36.63, -10.55, -9.91, 36.63, -10.65, -10, 36.63, -10.7, -10.09, 36.63, -10.65, -10.09, 36.63, -10.55, -6.2, 30.37, -11.68, -6.11, 30.37, -11.73, -6.11, 30.37, -11.83, -6.2, 30.37, -11.88, -6.29, 30.37, -11.83, -6.29, 30.37, -11.73, -6.2, 31, -11.08, -5.65, 31, -11.43, -5.65, 31, -12.13, -6.2, 31, -12.48, -6.75, 31, -12.13, -6.75, 31, -11.43, -6.2, 31.63, -11.68, -6.11, 31.63, -11.73, -6.11, 31.63, -11.83, -6.2, 31.63, -11.88, -6.29, 31.63, -11.83, -6.29, 31.63, -11.73, -2.4, 25.37, -12.47, -2.31, 25.37, -12.52, -2.31, 25.37, -12.62, -2.4, 25.37, -12.67, -2.49, 25.37, -12.62, -2.49, 25.37, -12.52, -2.4, 26, -11.87, -1.85, 26, -12.22, -1.85, 26, -12.92, -2.4, 26, -13.27, -2.95, 26, -12.92, -2.95, 26, -12.22, -2.4, 26.63, -12.47, -2.31, 26.63, -12.52, -2.31, 26.63, -12.62, -2.4, 26.63, -12.67, -2.49, 26.63, -12.62, -2.49, 26.63, -12.52, 1.4, 20.37, -12.62, 1.49, 20.37, -12.67, 1.49, 20.37, -12.77, 1.4, 20.37, -12.82, 1.31, 20.37, -12.77, 1.31, 20.37, -12.67, 1.4, 21, -12.02, 1.95, 21, -12.37, 1.95, 21, -13.07, 1.4, 21, -13.42, 0.85, 21, -13.07, 0.85, 21, -12.37, 1.4, 21.63, -12.62, 1.49, 21.63, -12.67, 1.49, 21.63, -12.77, 1.4, 21.63, -12.82, 1.31, 21.63, -12.77, 1.31, 21.63, -12.67, 5.2, 15.37, -12.07, 5.29, 15.37, -12.12, 5.29, 15.37, -12.22, 5.2, 15.37, -12.27, 5.11, 15.37, -12.22, 5.11, 15.37, -12.12, 5.2, 16, -11.47, 5.75, 16, -11.82, 5.75, 16, -12.52, 5.2, 16, -12.87, 4.65, 16, -12.52, 4.65, 16, -11.82, 5.2, 16.63, -12.07, 5.29, 16.63, -12.12, 5.29, 16.63, -12.22, 5.2, 16.63, -12.27, 5.11, 16.63, -12.22, 5.11, 16.63, -12.12, 9, 10.37, -11.01, 9.09, 10.37, -11.06, 9.09, 10.37, -11.16, 9, 10.37, -11.21, 8.91, 10.37, -11.16, 8.91, 10.37, -11.06, 9, 11, -10.41, 9.55, 11, -10.76, 9.55, 11, -11.46, 9, 11, -11.81, 8.45, 11, -11.46, 8.45, 11, -10.76, 9, 11.63, -11.01, 9.09, 11.63, -11.06, 9.09, 11.63, -11.16, 9, 11.63, -11.21, 8.91, 11.63, -11.16, 8.91, 11.63, -11.06], [0, 17, 16, 15, 1, 18, 17, 15, 2, 19, 18, 15, 3, 20, 19, 15, 5, 20, 4, 15, 6, 21, 5, 15, 7, 22, 6, 15, 8, 23, 7, 15, 8, 25, 24, 15, 9, 26, 25, 15, 10, 27, 26, 15, 11, 28, 27, 15, 13, 28, 12, 15, 14, 29, 13, 15, 15, 30, 14, 15, 0, 31, 15, 15, 17, 32, 16, 15, 18, 33, 17, 15, 19, 34, 18, 15, 20, 35, 19, 15, 20, 37, 36, 15, 21, 38, 37, 15, 22, 39, 38, 15, 23, 40, 39, 15, 25, 40, 24, 15, 26, 41, 25, 15, 27, 42, 26, 15, 28, 43, 27, 15, 28, 45, 44, 15, 29, 46, 45, 15, 30, 47, 46, 15, 31, 32, 47, 15, 33, 48, 32, 15, 34, 49, 33, 15, 35, 50, 34, 15, 36, 51, 35, 15, 36, 53, 52, 15, 37, 54, 53, 15, 38, 55, 54, 15, 39, 56, 55, 15, 41, 56, 40, 15, 42, 57, 41, 15, 43, 58, 42, 15, 44, 59, 43, 15, 44, 61, 60, 15, 45, 62, 61, 15, 46, 63, 62, 15, 47, 48, 63, 15, 48, 65, 64, 15, 49, 66, 65, 15, 50, 67, 66, 15, 51, 68, 67, 15, 53, 68, 52, 15, 54, 69, 53, 15, 55, 70, 54, 15, 56, 71, 55, 15, 56, 73, 72, 15, 57, 74, 73, 15, 58, 75, 74, 15, 59, 76, 75, 15, 61, 76, 60, 15, 62, 77, 61, 15, 63, 78, 62, 15, 48, 79, 63, 15, 64, 81, 80, 15, 65, 82, 81, 15, 66, 83, 82, 15, 67, 84, 83, 15, 69, 84, 68, 15, 70, 85, 69, 15, 71, 86, 70, 15, 72, 87, 71, 15, 72, 89, 88, 15, 73, 90, 89, 15, 74, 91, 90, 15, 75, 92, 91, 15, 77, 92, 76, 15, 78, 93, 77, 15, 79, 94, 78, 15, 64, 95, 79, 15, 1, 0, 8, 15, 87, 91, 95, 15, 96, 113, 112, 5, 97, 114, 113, 5, 98, 115, 114, 5, 99, 116, 115, 5, 101, 116, 100, 5, 102, 117, 101, 5, 103, 118, 102, 5, 104, 119, 103, 5, 104, 121, 120, 5, 105, 122, 121, 5, 106, 123, 122, 5, 107, 124, 123, 5, 109, 124, 108, 5, 110, 125, 109, 5, 111, 126, 110, 5, 96, 127, 111, 5, 104, 100, 96, 5, 125, 126, 115, 5, 129, 152, 128, 3, 130, 153, 129, 3, 131, 154, 130, 3, 132, 155, 131, 3, 133, 156, 132, 3, 134, 157, 133, 3, 134, 159, 158, 3, 135, 160, 159, 3, 136, 161, 160, 3, 137, 162, 161, 3, 138, 163, 162, 3, 139, 164, 163, 3, 141, 164, 140, 3, 142, 165, 141, 3, 143, 166, 142, 3, 144, 167, 143, 3, 145, 168, 144, 3, 146, 169, 145, 3, 146, 171, 170, 3, 147, 172, 171, 3, 148, 173, 172, 3, 149, 174, 173, 3, 150, 175, 174, 3, 151, 152, 175, 3, 152, 177, 176, 3, 153, 178, 177, 3, 154, 179, 178, 3, 155, 180, 179, 3, 156, 181, 180, 3, 157, 182, 181, 3, 159, 182, 158, 3, 160, 183, 159, 3, 161, 184, 160, 3, 162, 185, 161, 3, 163, 186, 162, 3, 164, 187, 163, 3, 164, 189, 188, 3, 165, 190, 189, 3, 166, 191, 190, 3, 167, 192, 191, 3, 168, 193, 192, 3, 169, 194, 193, 3, 171, 194, 170, 3, 172, 195, 171, 3, 173, 196, 172, 3, 174, 197, 173, 3, 175, 198, 174, 3, 152, 199, 175, 3, 176, 201, 200, 3, 177, 202, 201, 3, 178, 203, 202, 3, 179, 204, 203, 3, 180, 205, 204, 3, 181, 206, 205, 3, 183, 206, 182, 3, 184, 207, 183, 3, 185, 208, 184, 3, 186, 209, 185, 3, 187, 210, 186, 3, 188, 211, 187, 3, 188, 213, 212, 3, 189, 214, 213, 3, 190, 215, 214, 3, 191, 216, 215, 3, 192, 217, 216, 3, 193, 218, 217, 3, 195, 218, 194, 3, 196, 219, 195, 3, 197, 220, 196, 3, 198, 221, 197, 3, 199, 222, 198, 3, 176, 223, 199, 3, 200, 225, 224, 3, 201, 226, 225, 3, 202, 227, 226, 3, 203, 228, 227, 3, 204, 229, 228, 3, 205, 230, 229, 3, 207, 230, 206, 3, 208, 231, 207, 3, 209, 232, 208, 3, 210, 233, 209, 3, 211, 234, 210, 3, 212, 235, 211, 3, 212, 237, 236, 3, 213, 238, 237, 3, 214, 239, 238, 3, 215, 240, 239, 3, 216, 241, 240, 3, 217, 242, 241, 3, 219, 242, 218, 3, 220, 243, 219, 3, 221, 244, 220, 3, 222, 245, 221, 3, 223, 246, 222, 3, 200, 247, 223, 3, 224, 249, 248, 3, 225, 250, 249, 3, 226, 251, 250, 3, 227, 252, 251, 3, 228, 253, 252, 3, 229, 254, 253, 3, 231, 254, 230, 3, 232, 255, 231, 3, 233, 256, 232, 3, 234, 257, 233, 3, 235, 258, 234, 3, 236, 259, 235, 3, 236, 261, 260, 3, 237, 262, 261, 3, 238, 263, 262, 3, 239, 264, 263, 3, 240, 265, 264, 3, 241, 266, 265, 3, 243, 266, 242, 3, 244, 267, 243, 3, 245, 268, 244, 3, 246, 269, 245, 3, 247, 270, 246, 3, 224, 271, 247, 3, 130, 129, 138, 3, 269, 270, 251, 3, 273, 296, 272, 3, 274, 297, 273, 3, 275, 298, 274, 3, 276, 299, 275, 3, 277, 300, 276, 3, 278, 301, 277, 3, 279, 302, 278, 3, 279, 304, 303, 3, 280, 305, 304, 3, 281, 306, 305, 3, 282, 307, 306, 3, 283, 308, 307, 3, 284, 309, 308, 3, 286, 309, 285, 3, 287, 310, 286, 3, 288, 311, 287, 3, 289, 312, 288, 3, 290, 313, 289, 3, 290, 315, 314, 3, 291, 316, 315, 3, 292, 317, 316, 3, 293, 318, 317, 3, 294, 319, 318, 3, 295, 296, 319, 3, 297, 320, 296, 3, 297, 322, 321, 3, 298, 323, 322, 3, 299, 324, 323, 3, 300, 325, 324, 3, 302, 325, 301, 3, 303, 326, 302, 3, 304, 327, 303, 3, 305, 328, 304, 3, 306, 329, 305, 3, 307, 330, 306, 3, 307, 332, 331, 3, 308, 333, 332, 3, 309, 334, 333, 3, 310, 335, 334, 3, 311, 336, 335, 3, 312, 337, 336, 3, 313, 338, 337, 3, 314, 339, 338, 3, 316, 339, 315, 3, 317, 340, 316, 3, 318, 341, 317, 3, 319, 342, 318, 3, 296, 343, 319, 3, 274, 273, 283, 3, 341, 342, 335, 3, 345, 368, 344, 3, 346, 369, 345, 3, 347, 370, 346, 3, 348, 371, 347, 3, 349, 372, 348, 3, 350, 373, 349, 3, 351, 374, 350, 3, 351, 376, 375, 3, 352, 377, 376, 3, 353, 378, 377, 3, 354, 379, 378, 3, 356, 379, 355, 3, 357, 380, 356, 3, 358, 381, 357, 3, 359, 382, 358, 3, 360, 383, 359, 3, 361, 384, 360, 3, 361, 386, 385, 3, 362, 387, 386, 3, 363, 388, 387, 3, 364, 389, 388, 3, 365, 390, 389, 3, 366, 391, 390, 3, 367, 368, 391, 3, 368, 393, 392, 3, 369, 394, 393, 3, 370, 395, 394, 3, 371, 396, 395, 3, 372, 397, 396, 3, 374, 397, 373, 3, 375, 398, 374, 3, 376, 399, 375, 3, 377, 400, 376, 3, 378, 401, 377, 3, 379, 402, 378, 3, 380, 403, 379, 3, 381, 404, 380, 3, 381, 406, 405, 3, 382, 407, 406, 3, 383, 408, 407, 3, 384, 409, 408, 3, 385, 410, 409, 3, 386, 411, 410, 3, 388, 411, 387, 3, 389, 412, 388, 3, 390, 413, 389, 3, 391, 414, 390, 3, 391, 392, 415, 3, 346, 345, 354, 3, 413, 414, 406, 3, 417, 440, 416, 3, 418, 441, 417, 3, 419, 442, 418, 3, 420, 443, 419, 3, 421, 444, 420, 3, 422, 445, 421, 3, 423, 446, 422, 3, 423, 448, 447, 3, 424, 449, 448, 3, 425, 450, 449, 3, 426, 451, 450, 3, 427, 452, 451, 3, 428, 453, 452, 3, 430, 453, 429, 3, 431, 454, 430, 3, 432, 455, 431, 3, 433, 456, 432, 3, 433, 458, 457, 3, 434, 459, 458, 3, 435, 460, 459, 3, 436, 461, 460, 3, 437, 462, 461, 3, 438, 463, 462, 3, 439, 440, 463, 3, 441, 464, 440, 3, 441, 466, 465, 3, 442, 467, 466, 3, 443, 468, 467, 3, 444, 469, 468, 3, 446, 469, 445, 3, 447, 470, 446, 3, 448, 471, 447, 3, 449, 472, 448, 3, 450, 473, 449, 3, 451, 474, 450, 3, 451, 476, 475, 3, 452, 477, 476, 3, 453, 478, 477, 3, 454, 479, 478, 3, 455, 480, 479, 3, 456, 481, 480, 3, 457, 482, 481, 3, 458, 483, 482, 3, 460, 483, 459, 3, 461, 484, 460, 3, 462, 485, 461, 3, 463, 486, 462, 3, 440, 487, 463, 3, 417, 416, 428, 3, 485, 486, 479, 3, 489, 496, 488, 4, 490, 497, 489, 4, 490, 499, 498, 4, 491, 500, 499, 4, 493, 500, 492, 4, 494, 501, 493, 4, 494, 503, 502, 4, 495, 496, 503, 4, 496, 505, 504, 4, 497, 506, 505, 4, 499, 506, 498, 4, 500, 507, 499, 4, 500, 509, 508, 4, 501, 510, 509, 4, 503, 510, 502, 4, 496, 511, 503, 4, 492, 490, 488, 4, 509, 510, 511, 4, 513, 520, 512, 3, 514, 521, 513, 3, 514, 523, 522, 3, 515, 524, 523, 3, 517, 524, 516, 3, 518, 525, 517, 3, 518, 527, 526, 3, 519, 520, 527, 3, 520, 529, 528, 3, 521, 530, 529, 3, 523, 530, 522, 3, 524, 531, 523, 3, 524, 533, 532, 3, 525, 534, 533, 3, 527, 534, 526, 3, 520, 535, 527, 3, 516, 514, 512, 3, 533, 534, 535, 3, 537, 538, 539, 2, 544, 542, 541, 2, 541, 537, 536, 2, 542, 538, 537, 2, 538, 544, 539, 2, 539, 545, 540, 2, 540, 541, 536, 2, 546, 548, 549, 4, 552, 550, 553, 4, 550, 547, 546, 4, 547, 552, 548, 4, 548, 553, 549, 4, 549, 550, 546, 4, 554, 556, 555, 7, 559, 557, 558, 7, 555, 557, 554, 7, 556, 558, 555, 7, 556, 557, 559, 7, 563, 561, 560, 2, 567, 565, 566, 2, 561, 564, 560, 2, 561, 566, 565, 2, 562, 567, 566, 2, 560, 567, 563, 2, 571, 569, 568, 2, 575, 573, 574, 2, 569, 572, 568, 2, 569, 574, 573, 2, 570, 575, 574, 2, 568, 575, 571, 2, 579, 577, 576, 2, 583, 581, 582, 2, 577, 580, 576, 2, 577, 582, 581, 2, 578, 583, 582, 2, 576, 583, 579, 2, 585, 587, 584, 3, 591, 589, 588, 3, 588, 585, 584, 3, 585, 590, 586, 3, 586, 591, 587, 3, 591, 584, 587, 3, 595, 594, 593, 2, 598, 599, 600, 2, 593, 597, 592, 2, 594, 598, 593, 2, 594, 600, 599, 2, 595, 601, 600, 2, 596, 597, 601, 2, 602, 604, 603, 4, 606, 608, 609, 4, 603, 606, 602, 4, 603, 608, 607, 4, 604, 609, 608, 4, 605, 606, 609, 4, 610, 611, 612, 7, 615, 614, 613, 7, 613, 611, 610, 7, 614, 612, 611, 7, 612, 613, 610, 7, 617, 619, 616, 2, 623, 621, 620, 2, 620, 617, 616, 2, 617, 622, 618, 2, 618, 623, 619, 2, 623, 616, 619, 2, 625, 627, 624, 2, 631, 629, 628, 2, 628, 625, 624, 2, 625, 630, 626, 2, 626, 631, 627, 2, 631, 624, 627, 2, 633, 635, 632, 2, 639, 637, 636, 2, 636, 633, 632, 2, 633, 638, 634, 2, 634, 639, 635, 2, 639, 632, 635, 2, 643, 641, 640, 3, 647, 645, 646, 3, 641, 644, 640, 3, 641, 646, 645, 3, 642, 647, 646, 3, 640, 647, 643, 3, 649, 664, 648, 1, 650, 665, 649, 1, 651, 666, 650, 1, 652, 667, 651, 1, 653, 668, 652, 1, 654, 669, 653, 1, 655, 670, 654, 1, 656, 671, 655, 1, 657, 672, 656, 1, 658, 673, 657, 1, 659, 674, 658, 1, 660, 675, 659, 1, 661, 676, 660, 1, 662, 677, 661, 1, 663, 678, 662, 1, 648, 679, 663, 1, 650, 649, 654, 1, 677, 678, 675, 1, 681, 696, 680, 4, 682, 697, 681, 4, 683, 698, 682, 4, 684, 699, 683, 4, 685, 700, 684, 4, 686, 701, 685, 4, 687, 702, 686, 4, 688, 703, 687, 4, 689, 704, 688, 4, 690, 705, 689, 4, 691, 706, 690, 4, 692, 707, 691, 4, 693, 708, 692, 4, 694, 709, 693, 4, 695, 710, 694, 4, 680, 711, 695, 4, 681, 680, 688, 4, 709, 710, 707, 4, 713, 716, 712, 4, 713, 718, 717, 4, 715, 718, 714, 4, 715, 716, 719, 4, 716, 721, 720, 4, 718, 721, 717, 4, 718, 723, 722, 4, 716, 723, 719, 4, 715, 713, 712, 4, 721, 723, 720, 4, 725, 728, 724, 8, 725, 730, 729, 8, 727, 730, 726, 8, 727, 728, 731, 8, 728, 733, 732, 8, 730, 733, 729, 8, 730, 735, 734, 8, 728, 735, 731, 8, 727, 725, 724, 8, 733, 735, 732, 8, 737, 752, 736, 2, 738, 753, 737, 2, 739, 754, 738, 2, 740, 755, 739, 2, 740, 757, 756, 2, 741, 758, 757, 2, 742, 759, 758, 2, 743, 760, 759, 2, 745, 760, 744, 2, 746, 761, 745, 2, 747, 762, 746, 2, 748, 763, 747, 2, 748, 765, 764, 2, 749, 766, 765, 2, 750, 767, 766, 2, 751, 752, 767, 2, 753, 768, 752, 2, 754, 769, 753, 2, 755, 770, 754, 2, 756, 771, 755, 2, 756, 773, 772, 2, 757, 774, 773, 2, 758, 775, 774, 2, 759, 776, 775, 2, 761, 776, 760, 2, 762, 777, 761, 2, 763, 778, 762, 2, 764, 779, 763, 2, 764, 781, 780, 2, 765, 782, 781, 2, 766, 783, 782, 2, 767, 768, 783, 2, 768, 785, 784, 2, 769, 786, 785, 2, 770, 787, 786, 2, 771, 788, 787, 2, 773, 788, 772, 2, 774, 789, 773, 2, 775, 790, 774, 2, 776, 791, 775, 2, 776, 793, 792, 2, 777, 794, 793, 2, 778, 795, 794, 2, 779, 796, 795, 2, 781, 796, 780, 2, 782, 797, 781, 2, 783, 798, 782, 2, 768, 799, 783, 2, 737, 736, 744, 2, 797, 798, 795, 2, 803, 801, 800, 2, 807, 805, 806, 2, 800, 805, 804, 2, 802, 805, 801, 2, 803, 806, 802, 2, 803, 804, 807, 2, 811, 809, 808, 2, 815, 813, 814, 2, 808, 813, 812, 2, 810, 813, 809, 2, 811, 814, 810, 2, 811, 812, 815, 2, 819, 817, 816, 2, 823, 821, 822, 2, 816, 821, 820, 2, 818, 821, 817, 2, 819, 822, 818, 2, 819, 820, 823, 2, 825, 842, 824, 1, 826, 843, 825, 1, 827, 844, 826, 1, 828, 845, 827, 1, 829, 846, 828, 1, 830, 847, 829, 1, 831, 848, 830, 1, 832, 849, 831, 1, 833, 850, 832, 1, 834, 851, 833, 1, 835, 852, 834, 1, 836, 853, 835, 1, 837, 854, 836, 1, 838, 855, 837, 1, 839, 856, 838, 1, 840, 857, 839, 1, 841, 858, 840, 1, 824, 859, 841, 1, 825, 824, 832, 1, 858, 859, 853, 1, 861, 878, 860, 1, 862, 879, 861, 1, 863, 880, 862, 1, 864, 881, 863, 1, 865, 882, 864, 1, 866, 883, 865, 1, 867, 884, 866, 1, 868, 885, 867, 1, 869, 886, 868, 1, 870, 887, 869, 1, 871, 888, 870, 1, 872, 889, 871, 1, 873, 890, 872, 1, 874, 891, 873, 1, 875, 892, 874, 1, 876, 893, 875, 1, 877, 894, 876, 1, 860, 895, 877, 1, 861, 860, 868, 1, 894, 895, 889, 1, 896, 907, 906, 1, 897, 908, 907, 1, 899, 908, 898, 1, 900, 909, 899, 1, 901, 910, 900, 1, 901, 912, 911, 1, 902, 913, 912, 1, 904, 913, 903, 1, 905, 914, 904, 1, 896, 915, 905, 1, 907, 916, 906, 1, 908, 917, 907, 1, 909, 918, 908, 1, 910, 919, 909, 1, 911, 920, 910, 1, 912, 921, 911, 1, 913, 922, 912, 1, 914, 923, 913, 1, 915, 924, 914, 1, 906, 925, 915, 1, 917, 926, 916, 1, 918, 927, 917, 1, 918, 929, 928, 1, 919, 930, 929, 1, 920, 931, 930, 1, 922, 931, 921, 1, 923, 932, 922, 1, 924, 933, 923, 1, 924, 935, 934, 1, 925, 926, 935, 1, 898, 897, 904, 1, 933, 934, 929, 1, 937, 942, 936, 4, 938, 943, 937, 4, 938, 945, 944, 4, 940, 945, 939, 4, 941, 946, 940, 4, 941, 942, 947, 4, 942, 949, 948, 4, 944, 949, 943, 4, 945, 950, 944, 4, 945, 952, 951, 4, 947, 952, 946, 4, 942, 953, 947, 4, 938, 937, 936, 4, 952, 953, 949, 4, 955, 957, 954, 2, 961, 959, 958, 2, 954, 959, 955, 2, 959, 956, 955, 2, 960, 957, 956, 2, 957, 958, 954, 2, 963, 965, 962, 2, 969, 967, 966, 2, 962, 967, 963, 2, 967, 964, 963, 2, 968, 965, 964, 2, 965, 966, 962, 2, 971, 973, 970, 2, 977, 975, 974, 2, 970, 975, 971, 2, 975, 972, 971, 2, 976, 973, 972, 2, 973, 974, 970, 2, 979, 996, 978, 1, 980, 997, 979, 1, 981, 998, 980, 1, 982, 999, 981, 1, 983, 1e3, 982, 1, 984, 1001, 983, 1, 985, 1002, 984, 1, 986, 1003, 985, 1, 987, 1004, 986, 1, 988, 1005, 987, 1, 989, 1006, 988, 1, 990, 1007, 989, 1, 991, 1008, 990, 1, 992, 1009, 991, 1, 993, 1010, 992, 1, 994, 1011, 993, 1, 995, 1012, 994, 1, 978, 1013, 995, 1, 979, 978, 986, 1, 1012, 1013, 1007, 1, 1015, 1032, 1014, 1, 1016, 1033, 1015, 1, 1017, 1034, 1016, 1, 1018, 1035, 1017, 1, 1019, 1036, 1018, 1, 1020, 1037, 1019, 1, 1021, 1038, 1020, 1, 1022, 1039, 1021, 1, 1023, 1040, 1022, 1, 1024, 1041, 1023, 1, 1025, 1042, 1024, 1, 1026, 1043, 1025, 1, 1027, 1044, 1026, 1, 1028, 1045, 1027, 1, 1029, 1046, 1028, 1, 1030, 1047, 1029, 1, 1031, 1048, 1030, 1, 1014, 1049, 1031, 1, 1015, 1014, 1022, 1, 1048, 1049, 1043, 1, 1050, 1061, 1060, 1, 1051, 1062, 1061, 1, 1052, 1063, 1062, 1, 1054, 1063, 1053, 1, 1055, 1064, 1054, 1, 1055, 1066, 1065, 1, 1056, 1067, 1066, 1, 1058, 1067, 1057, 1, 1059, 1068, 1058, 1, 1050, 1069, 1059, 1, 1061, 1070, 1060, 1, 1062, 1071, 1061, 1, 1063, 1072, 1062, 1, 1064, 1073, 1063, 1, 1065, 1074, 1064, 1, 1066, 1075, 1065, 1, 1067, 1076, 1066, 1, 1068, 1077, 1067, 1, 1069, 1078, 1068, 1, 1060, 1079, 1069, 1, 1071, 1080, 1070, 1, 1072, 1081, 1071, 1, 1072, 1083, 1082, 1, 1073, 1084, 1083, 1, 1074, 1085, 1084, 1, 1076, 1085, 1075, 1, 1077, 1086, 1076, 1, 1078, 1087, 1077, 1, 1078, 1089, 1088, 1, 1079, 1080, 1089, 1, 1052, 1051, 1058, 1, 1087, 1088, 1083, 1, 1091, 1096, 1090, 4, 1092, 1097, 1091, 4, 1092, 1099, 1098, 4, 1094, 1099, 1093, 4, 1095, 1100, 1094, 4, 1095, 1096, 1101, 4, 1096, 1103, 1102, 4, 1098, 1103, 1097, 4, 1099, 1104, 1098, 4, 1099, 1106, 1105, 4, 1101, 1106, 1100, 4, 1096, 1107, 1101, 4, 1091, 1090, 1094, 4, 1105, 1106, 1107, 4, 1112, 1110, 1109, 1, 1115, 1117, 1114, 1, 1109, 1113, 1108, 1, 1109, 1115, 1114, 1, 1111, 1115, 1110, 1, 1112, 1116, 1111, 1, 1112, 1113, 1117, 1, 1118, 1125, 1124, 4, 1120, 1125, 1119, 4, 1121, 1126, 1120, 4, 1121, 1128, 1127, 4, 1123, 1128, 1122, 4, 1118, 1129, 1123, 4, 1125, 1130, 1124, 4, 1126, 1131, 1125, 4, 1126, 1133, 1132, 4, 1128, 1133, 1127, 4, 1129, 1134, 1128, 4, 1129, 1130, 1135, 4, 1120, 1119, 1118, 4, 1134, 1135, 1131, 4, 1136, 1143, 1142, 4, 1138, 1143, 1137, 4, 1139, 1144, 1138, 4, 1139, 1146, 1145, 4, 1141, 1146, 1140, 4, 1136, 1147, 1141, 4, 1143, 1148, 1142, 4, 1144, 1149, 1143, 4, 1144, 1151, 1150, 4, 1146, 1151, 1145, 4, 1146, 1153, 1152, 4, 1147, 1148, 1153, 4, 1138, 1137, 1136, 4, 1149, 1151, 1153, 4, 1154, 1161, 1160, 4, 1155, 1162, 1161, 4, 1157, 1162, 1156, 4, 1157, 1164, 1163, 4, 1159, 1164, 1158, 4, 1154, 1165, 1159, 4, 1161, 1166, 1160, 4, 1162, 1167, 1161, 4, 1162, 1169, 1168, 4, 1164, 1169, 1163, 4, 1165, 1170, 1164, 4, 1165, 1166, 1171, 4, 1156, 1155, 1154, 4, 1167, 1169, 1171, 4, 1172, 1179, 1178, 4, 1174, 1179, 1173, 4, 1175, 1180, 1174, 4, 1175, 1182, 1181, 4, 1177, 1182, 1176, 4, 1172, 1183, 1177, 4, 1179, 1184, 1178, 4, 1180, 1185, 1179, 4, 1180, 1187, 1186, 4, 1182, 1187, 1181, 4, 1182, 1189, 1188, 4, 1183, 1184, 1189, 4, 1174, 1173, 1172, 4, 1185, 1187, 1189, 4, 1190, 1197, 1196, 4, 1192, 1197, 1191, 4, 1193, 1198, 1192, 4, 1193, 1200, 1199, 4, 1195, 1200, 1194, 4, 1190, 1201, 1195, 4, 1197, 1202, 1196, 4, 1197, 1204, 1203, 4, 1198, 1205, 1204, 4, 1200, 1205, 1199, 4, 1201, 1206, 1200, 4, 1201, 1202, 1207, 4, 1194, 1192, 1190, 4, 1205, 1206, 1207, 4, 1208, 1215, 1214, 4, 1210, 1215, 1209, 4, 1211, 1216, 1210, 4, 1211, 1218, 1217, 4, 1213, 1218, 1212, 4, 1208, 1219, 1213, 4, 1215, 1220, 1214, 4, 1216, 1221, 1215, 4, 1216, 1223, 1222, 4, 1218, 1223, 1217, 4, 1219, 1224, 1218, 4, 1219, 1220, 1225, 4, 1210, 1209, 1208, 4, 1224, 1225, 1221, 4, 0, 1, 17, 15, 1, 2, 18, 15, 2, 3, 19, 15, 3, 4, 20, 15, 5, 21, 20, 15, 6, 22, 21, 15, 7, 23, 22, 15, 8, 24, 23, 15, 8, 9, 25, 15, 9, 10, 26, 15, 10, 11, 27, 15, 11, 12, 28, 15, 13, 29, 28, 15, 14, 30, 29, 15, 15, 31, 30, 15, 0, 16, 31, 15, 17, 33, 32, 15, 18, 34, 33, 15, 19, 35, 34, 15, 20, 36, 35, 15, 20, 21, 37, 15, 21, 22, 38, 15, 22, 23, 39, 15, 23, 24, 40, 15, 25, 41, 40, 15, 26, 42, 41, 15, 27, 43, 42, 15, 28, 44, 43, 15, 28, 29, 45, 15, 29, 30, 46, 15, 30, 31, 47, 15, 31, 16, 32, 15, 33, 49, 48, 15, 34, 50, 49, 15, 35, 51, 50, 15, 36, 52, 51, 15, 36, 37, 53, 15, 37, 38, 54, 15, 38, 39, 55, 15, 39, 40, 56, 15, 41, 57, 56, 15, 42, 58, 57, 15, 43, 59, 58, 15, 44, 60, 59, 15, 44, 45, 61, 15, 45, 46, 62, 15, 46, 47, 63, 15, 47, 32, 48, 15, 48, 49, 65, 15, 49, 50, 66, 15, 50, 51, 67, 15, 51, 52, 68, 15, 53, 69, 68, 15, 54, 70, 69, 15, 55, 71, 70, 15, 56, 72, 71, 15, 56, 57, 73, 15, 57, 58, 74, 15, 58, 59, 75, 15, 59, 60, 76, 15, 61, 77, 76, 15, 62, 78, 77, 15, 63, 79, 78, 15, 48, 64, 79, 15, 64, 65, 81, 15, 65, 66, 82, 15, 66, 67, 83, 15, 67, 68, 84, 15, 69, 85, 84, 15, 70, 86, 85, 15, 71, 87, 86, 15, 72, 88, 87, 15, 72, 73, 89, 15, 73, 74, 90, 15, 74, 75, 91, 15, 75, 76, 92, 15, 77, 93, 92, 15, 78, 94, 93, 15, 79, 95, 94, 15, 64, 80, 95, 15, 0, 15, 8, 15, 15, 14, 9, 15, 8, 15, 9, 15, 14, 13, 11, 15, 13, 12, 11, 15, 11, 10, 14, 15, 10, 9, 14, 15, 8, 7, 1, 15, 7, 6, 2, 15, 6, 5, 2, 15, 5, 4, 3, 15, 2, 5, 3, 15, 2, 1, 7, 15, 95, 80, 81, 15, 81, 82, 95, 15, 82, 83, 95, 15, 83, 84, 85, 15, 85, 86, 83, 15, 86, 87, 83, 15, 87, 88, 89, 15, 89, 90, 87, 15, 90, 91, 87, 15, 91, 92, 93, 15, 93, 94, 91, 15, 94, 95, 91, 15, 95, 83, 87, 15, 96, 97, 113, 5, 97, 98, 114, 5, 98, 99, 115, 5, 99, 100, 116, 5, 101, 117, 116, 5, 102, 118, 117, 5, 103, 119, 118, 5, 104, 120, 119, 5, 104, 105, 121, 5, 105, 106, 122, 5, 106, 107, 123, 5, 107, 108, 124, 5, 109, 125, 124, 5, 110, 126, 125, 5, 111, 127, 126, 5, 96, 112, 127, 5, 96, 111, 110, 5, 110, 109, 96, 5, 109, 108, 96, 5, 108, 107, 104, 5, 107, 106, 104, 5, 106, 105, 104, 5, 104, 103, 100, 5, 103, 102, 100, 5, 102, 101, 100, 5, 100, 99, 98, 5, 98, 97, 100, 5, 97, 96, 100, 5, 96, 108, 104, 5, 127, 112, 113, 5, 113, 114, 127, 5, 114, 115, 126, 5, 127, 114, 126, 5, 115, 116, 124, 5, 116, 117, 123, 5, 117, 118, 123, 5, 118, 119, 122, 5, 123, 118, 122, 5, 119, 120, 121, 5, 121, 122, 119, 5, 123, 124, 116, 5, 124, 125, 115, 5, 129, 153, 152, 3, 130, 154, 153, 3, 131, 155, 154, 3, 132, 156, 155, 3, 133, 157, 156, 3, 134, 158, 157, 3, 134, 135, 159, 3, 135, 136, 160, 3, 136, 137, 161, 3, 137, 138, 162, 3, 138, 139, 163, 3, 139, 140, 164, 3, 141, 165, 164, 3, 142, 166, 165, 3, 143, 167, 166, 3, 144, 168, 167, 3, 145, 169, 168, 3, 146, 170, 169, 3, 146, 147, 171, 3, 147, 148, 172, 3, 148, 149, 173, 3, 149, 150, 174, 3, 150, 151, 175, 3, 151, 128, 152, 3, 152, 153, 177, 3, 153, 154, 178, 3, 154, 155, 179, 3, 155, 156, 180, 3, 156, 157, 181, 3, 157, 158, 182, 3, 159, 183, 182, 3, 160, 184, 183, 3, 161, 185, 184, 3, 162, 186, 185, 3, 163, 187, 186, 3, 164, 188, 187, 3, 164, 165, 189, 3, 165, 166, 190, 3, 166, 167, 191, 3, 167, 168, 192, 3, 168, 169, 193, 3, 169, 170, 194, 3, 171, 195, 194, 3, 172, 196, 195, 3, 173, 197, 196, 3, 174, 198, 197, 3, 175, 199, 198, 3, 152, 176, 199, 3, 176, 177, 201, 3, 177, 178, 202, 3, 178, 179, 203, 3, 179, 180, 204, 3, 180, 181, 205, 3, 181, 182, 206, 3, 183, 207, 206, 3, 184, 208, 207, 3, 185, 209, 208, 3, 186, 210, 209, 3, 187, 211, 210, 3, 188, 212, 211, 3, 188, 189, 213, 3, 189, 190, 214, 3, 190, 191, 215, 3, 191, 192, 216, 3, 192, 193, 217, 3, 193, 194, 218, 3, 195, 219, 218, 3, 196, 220, 219, 3, 197, 221, 220, 3, 198, 222, 221, 3, 199, 223, 222, 3, 176, 200, 223, 3, 200, 201, 225, 3, 201, 202, 226, 3, 202, 203, 227, 3, 203, 204, 228, 3, 204, 205, 229, 3, 205, 206, 230, 3, 207, 231, 230, 3, 208, 232, 231, 3, 209, 233, 232, 3, 210, 234, 233, 3, 211, 235, 234, 3, 212, 236, 235, 3, 212, 213, 237, 3, 213, 214, 238, 3, 214, 215, 239, 3, 215, 216, 240, 3, 216, 217, 241, 3, 217, 218, 242, 3, 219, 243, 242, 3, 220, 244, 243, 3, 221, 245, 244, 3, 222, 246, 245, 3, 223, 247, 246, 3, 200, 224, 247, 3, 224, 225, 249, 3, 225, 226, 250, 3, 226, 227, 251, 3, 227, 228, 252, 3, 228, 229, 253, 3, 229, 230, 254, 3, 231, 255, 254, 3, 232, 256, 255, 3, 233, 257, 256, 3, 234, 258, 257, 3, 235, 259, 258, 3, 236, 260, 259, 3, 236, 237, 261, 3, 237, 238, 262, 3, 238, 239, 263, 3, 239, 240, 264, 3, 240, 241, 265, 3, 241, 242, 266, 3, 243, 267, 266, 3, 244, 268, 267, 3, 245, 269, 268, 3, 246, 270, 269, 3, 247, 271, 270, 3, 224, 248, 271, 3, 128, 151, 141, 3, 151, 150, 142, 3, 150, 149, 143, 3, 149, 148, 144, 3, 148, 147, 145, 3, 147, 146, 145, 3, 145, 144, 148, 3, 144, 143, 149, 3, 143, 142, 150, 3, 142, 141, 151, 3, 141, 140, 128, 3, 140, 139, 128, 3, 139, 138, 129, 3, 128, 139, 129, 3, 138, 137, 130, 3, 137, 136, 131, 3, 130, 137, 131, 3, 136, 135, 132, 3, 135, 134, 133, 3, 132, 135, 133, 3, 132, 131, 136, 3, 271, 248, 249, 3, 249, 250, 271, 3, 250, 251, 270, 3, 271, 250, 270, 3, 251, 252, 268, 3, 252, 253, 267, 3, 253, 254, 267, 3, 254, 255, 266, 3, 267, 254, 266, 3, 255, 256, 264, 3, 256, 257, 263, 3, 257, 258, 263, 3, 258, 259, 262, 3, 263, 258, 262, 3, 259, 260, 261, 3, 261, 262, 259, 3, 263, 264, 256, 3, 264, 265, 255, 3, 265, 266, 255, 3, 267, 268, 252, 3, 268, 269, 251, 3, 273, 297, 296, 3, 274, 298, 297, 3, 275, 299, 298, 3, 276, 300, 299, 3, 277, 301, 300, 3, 278, 302, 301, 3, 279, 303, 302, 3, 279, 280, 304, 3, 280, 281, 305, 3, 281, 282, 306, 3, 282, 283, 307, 3, 283, 284, 308, 3, 284, 285, 309, 3, 286, 310, 309, 3, 287, 311, 310, 3, 288, 312, 311, 3, 289, 313, 312, 3, 290, 314, 313, 3, 290, 291, 315, 3, 291, 292, 316, 3, 292, 293, 317, 3, 293, 294, 318, 3, 294, 295, 319, 3, 295, 272, 296, 3, 297, 321, 320, 3, 297, 298, 322, 3, 298, 299, 323, 3, 299, 300, 324, 3, 300, 301, 325, 3, 302, 326, 325, 3, 303, 327, 326, 3, 304, 328, 327, 3, 305, 329, 328, 3, 306, 330, 329, 3, 307, 331, 330, 3, 307, 308, 332, 3, 308, 309, 333, 3, 309, 310, 334, 3, 310, 311, 335, 3, 311, 312, 336, 3, 312, 313, 337, 3, 313, 314, 338, 3, 314, 315, 339, 3, 316, 340, 339, 3, 317, 341, 340, 3, 318, 342, 341, 3, 319, 343, 342, 3, 296, 320, 343, 3, 272, 295, 285, 3, 295, 294, 286, 3, 294, 293, 287, 3, 293, 292, 288, 3, 292, 291, 289, 3, 291, 290, 289, 3, 289, 288, 292, 3, 288, 287, 293, 3, 287, 286, 294, 3, 286, 285, 295, 3, 285, 284, 272, 3, 284, 283, 273, 3, 283, 282, 274, 3, 284, 273, 272, 3, 282, 281, 275, 3, 281, 280, 276, 3, 282, 275, 274, 3, 280, 279, 277, 3, 279, 278, 277, 3, 277, 276, 280, 3, 276, 275, 281, 3, 343, 320, 333, 3, 320, 321, 332, 3, 332, 321, 331, 3, 321, 322, 331, 3, 322, 323, 330, 3, 331, 322, 330, 3, 323, 324, 329, 3, 324, 325, 328, 3, 328, 325, 327, 3, 325, 326, 327, 3, 328, 329, 324, 3, 329, 330, 323, 3, 332, 333, 320, 3, 333, 334, 343, 3, 334, 335, 342, 3, 343, 334, 342, 3, 335, 336, 341, 3, 336, 337, 340, 3, 340, 337, 339, 3, 337, 338, 339, 3, 340, 341, 336, 3, 345, 369, 368, 3, 346, 370, 369, 3, 347, 371, 370, 3, 348, 372, 371, 3, 349, 373, 372, 3, 350, 374, 373, 3, 351, 375, 374, 3, 351, 352, 376, 3, 352, 353, 377, 3, 353, 354, 378, 3, 354, 355, 379, 3, 356, 380, 379, 3, 357, 381, 380, 3, 358, 382, 381, 3, 359, 383, 382, 3, 360, 384, 383, 3, 361, 385, 384, 3, 361, 362, 386, 3, 362, 363, 387, 3, 363, 364, 388, 3, 364, 365, 389, 3, 365, 366, 390, 3, 366, 367, 391, 3, 367, 344, 368, 3, 368, 369, 393, 3, 369, 370, 394, 3, 370, 371, 395, 3, 371, 372, 396, 3, 372, 373, 397, 3, 374, 398, 397, 3, 375, 399, 398, 3, 376, 400, 399, 3, 377, 401, 400, 3, 378, 402, 401, 3, 379, 403, 402, 3, 380, 404, 403, 3, 381, 405, 404, 3, 381, 382, 406, 3, 382, 383, 407, 3, 383, 384, 408, 3, 384, 385, 409, 3, 385, 386, 410, 3, 386, 387, 411, 3, 388, 412, 411, 3, 389, 413, 412, 3, 390, 414, 413, 3, 391, 415, 414, 3, 391, 368, 392, 3, 344, 367, 356, 3, 367, 366, 357, 3, 357, 366, 358, 3, 366, 365, 358, 3, 365, 364, 359, 3, 359, 364, 360, 3, 364, 363, 360, 3, 363, 362, 361, 3, 360, 363, 361, 3, 359, 358, 365, 3, 357, 356, 367, 3, 356, 355, 344, 3, 355, 354, 345, 3, 344, 355, 345, 3, 354, 353, 346, 3, 353, 352, 347, 3, 346, 353, 347, 3, 352, 351, 348, 3, 351, 350, 349, 3, 348, 351, 349, 3, 348, 347, 352, 3, 415, 392, 404, 3, 392, 393, 403, 3, 393, 394, 402, 3, 394, 395, 401, 3, 393, 402, 403, 3, 395, 396, 400, 3, 396, 397, 399, 3, 397, 398, 399, 3, 399, 400, 396, 3, 400, 401, 395, 3, 401, 402, 394, 3, 403, 404, 392, 3, 404, 405, 415, 3, 405, 406, 414, 3, 406, 407, 413, 3, 405, 414, 415, 3, 407, 408, 412, 3, 408, 409, 411, 3, 409, 410, 411, 3, 411, 412, 408, 3, 412, 413, 407, 3, 417, 441, 440, 3, 418, 442, 441, 3, 419, 443, 442, 3, 420, 444, 443, 3, 421, 445, 444, 3, 422, 446, 445, 3, 423, 447, 446, 3, 423, 424, 448, 3, 424, 425, 449, 3, 425, 426, 450, 3, 426, 427, 451, 3, 427, 428, 452, 3, 428, 429, 453, 3, 430, 454, 453, 3, 431, 455, 454, 3, 432, 456, 455, 3, 433, 457, 456, 3, 433, 434, 458, 3, 434, 435, 459, 3, 435, 436, 460, 3, 436, 437, 461, 3, 437, 438, 462, 3, 438, 439, 463, 3, 439, 416, 440, 3, 441, 465, 464, 3, 441, 442, 466, 3, 442, 443, 467, 3, 443, 444, 468, 3, 444, 445, 469, 3, 446, 470, 469, 3, 447, 471, 470, 3, 448, 472, 471, 3, 449, 473, 472, 3, 450, 474, 473, 3, 451, 475, 474, 3, 451, 452, 476, 3, 452, 453, 477, 3, 453, 454, 478, 3, 454, 455, 479, 3, 455, 456, 480, 3, 456, 457, 481, 3, 457, 458, 482, 3, 458, 459, 483, 3, 460, 484, 483, 3, 461, 485, 484, 3, 462, 486, 485, 3, 463, 487, 486, 3, 440, 464, 487, 3, 416, 439, 429, 3, 439, 438, 430, 3, 438, 437, 431, 3, 437, 436, 432, 3, 436, 435, 433, 3, 435, 434, 433, 3, 433, 432, 436, 3, 432, 431, 437, 3, 431, 430, 438, 3, 430, 429, 439, 3, 429, 428, 416, 3, 428, 427, 417, 3, 427, 426, 418, 3, 426, 425, 419, 3, 425, 424, 420, 3, 419, 425, 420, 3, 424, 423, 421, 3, 423, 422, 421, 3, 421, 420, 424, 3, 419, 418, 426, 3, 418, 417, 427, 3, 487, 464, 477, 3, 464, 465, 476, 3, 476, 465, 475, 3, 465, 466, 475, 3, 466, 467, 474, 3, 475, 466, 474, 3, 467, 468, 473, 3, 468, 469, 472, 3, 473, 468, 472, 3, 469, 470, 471, 3, 471, 472, 469, 3, 473, 474, 467, 3, 476, 477, 464, 3, 477, 478, 487, 3, 478, 479, 486, 3, 487, 478, 486, 3, 479, 480, 485, 3, 480, 481, 484, 3, 485, 480, 484, 3, 481, 482, 483, 3, 483, 484, 481, 3, 489, 497, 496, 4, 490, 498, 497, 4, 490, 491, 499, 4, 491, 492, 500, 4, 493, 501, 500, 4, 494, 502, 501, 4, 494, 495, 503, 4, 495, 488, 496, 4, 496, 497, 505, 4, 497, 498, 506, 4, 499, 507, 506, 4, 500, 508, 507, 4, 500, 501, 509, 4, 501, 502, 510, 4, 503, 511, 510, 4, 496, 504, 511, 4, 488, 495, 494, 4, 494, 493, 492, 4, 492, 491, 490, 4, 490, 489, 488, 4, 488, 494, 492, 4, 511, 504, 507, 4, 504, 505, 507, 4, 505, 506, 507, 4, 507, 508, 511, 4, 508, 509, 511, 4, 513, 521, 520, 3, 514, 522, 521, 3, 514, 515, 523, 3, 515, 516, 524, 3, 517, 525, 524, 3, 518, 526, 525, 3, 518, 519, 527, 3, 519, 512, 520, 3, 520, 521, 529, 3, 521, 522, 530, 3, 523, 531, 530, 3, 524, 532, 531, 3, 524, 525, 533, 3, 525, 526, 534, 3, 527, 535, 534, 3, 520, 528, 535, 3, 512, 519, 518, 3, 518, 517, 516, 3, 516, 515, 514, 3, 514, 513, 512, 3, 512, 518, 516, 3, 535, 528, 531, 3, 528, 529, 531, 3, 529, 530, 531, 3, 531, 532, 535, 3, 532, 533, 535, 3, 540, 536, 539, 2, 536, 537, 539, 2, 541, 545, 544, 2, 544, 543, 542, 2, 541, 542, 537, 2, 542, 543, 538, 2, 538, 543, 544, 2, 539, 544, 545, 2, 540, 545, 541, 2, 546, 547, 548, 4, 552, 551, 550, 4, 550, 551, 547, 4, 547, 551, 552, 4, 548, 552, 553, 4, 549, 553, 550, 4, 555, 558, 557, 7, 556, 559, 558, 7, 556, 554, 557, 7, 563, 562, 561, 2, 567, 564, 565, 2, 561, 565, 564, 2, 561, 562, 566, 2, 562, 563, 567, 2, 560, 564, 567, 2, 571, 570, 569, 2, 575, 572, 573, 2, 569, 573, 572, 2, 569, 570, 574, 2, 570, 571, 575, 2, 568, 572, 575, 2, 579, 578, 577, 2, 583, 580, 581, 2, 577, 581, 580, 2, 577, 578, 582, 2, 578, 579, 583, 2, 576, 580, 583, 2, 585, 586, 587, 3, 591, 590, 589, 3, 588, 589, 585, 3, 585, 589, 590, 3, 586, 590, 591, 3, 591, 588, 584, 3, 593, 592, 595, 2, 592, 596, 595, 2, 600, 601, 597, 2, 597, 598, 600, 2, 593, 598, 597, 2, 594, 599, 598, 2, 594, 595, 600, 2, 595, 596, 601, 2, 596, 592, 597, 2, 602, 605, 604, 4, 606, 607, 608, 4, 603, 607, 606, 4, 603, 604, 608, 4, 604, 605, 609, 4, 605, 602, 606, 4, 613, 614, 611, 7, 614, 615, 612, 7, 612, 615, 613, 7, 617, 618, 619, 2, 623, 622, 621, 2, 620, 621, 617, 2, 617, 621, 622, 2, 618, 622, 623, 2, 623, 620, 616, 2, 625, 626, 627, 2, 631, 630, 629, 2, 628, 629, 625, 2, 625, 629, 630, 2, 626, 630, 631, 2, 631, 628, 624, 2, 633, 634, 635, 2, 639, 638, 637, 2, 636, 637, 633, 2, 633, 637, 638, 2, 634, 638, 639, 2, 639, 636, 632, 2, 643, 642, 641, 3, 647, 644, 645, 3, 641, 645, 644, 3, 641, 642, 646, 3, 642, 643, 647, 3, 640, 644, 647, 3, 649, 665, 664, 1, 650, 666, 665, 1, 651, 667, 666, 1, 652, 668, 667, 1, 653, 669, 668, 1, 654, 670, 669, 1, 655, 671, 670, 1, 656, 672, 671, 1, 657, 673, 672, 1, 658, 674, 673, 1, 659, 675, 674, 1, 660, 676, 675, 1, 661, 677, 676, 1, 662, 678, 677, 1, 663, 679, 678, 1, 648, 664, 679, 1, 648, 663, 656, 1, 663, 662, 657, 1, 656, 663, 657, 1, 662, 661, 659, 1, 661, 660, 659, 1, 659, 658, 662, 1, 658, 657, 662, 1, 656, 655, 648, 1, 655, 654, 649, 1, 648, 655, 649, 1, 654, 653, 650, 1, 653, 652, 651, 1, 650, 653, 651, 1, 679, 664, 672, 1, 664, 665, 671, 1, 665, 666, 671, 1, 666, 667, 670, 1, 671, 666, 670, 1, 667, 668, 669, 1, 669, 670, 667, 1, 671, 672, 664, 1, 672, 673, 679, 1, 673, 674, 679, 1, 674, 675, 678, 1, 679, 674, 678, 1, 675, 676, 677, 1, 681, 697, 696, 4, 682, 698, 697, 4, 683, 699, 698, 4, 684, 700, 699, 4, 685, 701, 700, 4, 686, 702, 701, 4, 687, 703, 702, 4, 688, 704, 703, 4, 689, 705, 704, 4, 690, 706, 705, 4, 691, 707, 706, 4, 692, 708, 707, 4, 693, 709, 708, 4, 694, 710, 709, 4, 695, 711, 710, 4, 680, 696, 711, 4, 680, 695, 688, 4, 695, 694, 689, 4, 688, 695, 689, 4, 694, 693, 691, 4, 693, 692, 691, 4, 691, 690, 694, 4, 690, 689, 694, 4, 688, 687, 681, 4, 687, 686, 682, 4, 686, 685, 682, 4, 685, 684, 683, 4, 682, 685, 683, 4, 682, 681, 687, 4, 711, 696, 704, 4, 696, 697, 703, 4, 697, 698, 703, 4, 698, 699, 702, 4, 703, 698, 702, 4, 699, 700, 701, 4, 701, 702, 699, 4, 703, 704, 696, 4, 704, 705, 711, 4, 705, 706, 711, 4, 706, 707, 710, 4, 711, 706, 710, 4, 707, 708, 709, 4, 713, 717, 716, 4, 713, 714, 718, 4, 715, 719, 718, 4, 715, 712, 716, 4, 716, 717, 721, 4, 718, 722, 721, 4, 718, 719, 723, 4, 716, 720, 723, 4, 715, 714, 713, 4, 721, 722, 723, 4, 725, 729, 728, 8, 725, 726, 730, 8, 727, 731, 730, 8, 727, 724, 728, 8, 728, 729, 733, 8, 730, 734, 733, 8, 730, 731, 735, 8, 728, 732, 735, 8, 727, 726, 725, 8, 733, 734, 735, 8, 737, 753, 752, 2, 738, 754, 753, 2, 739, 755, 754, 2, 740, 756, 755, 2, 740, 741, 757, 2, 741, 742, 758, 2, 742, 743, 759, 2, 743, 744, 760, 2, 745, 761, 760, 2, 746, 762, 761, 2, 747, 763, 762, 2, 748, 764, 763, 2, 748, 749, 765, 2, 749, 750, 766, 2, 750, 751, 767, 2, 751, 736, 752, 2, 753, 769, 768, 2, 754, 770, 769, 2, 755, 771, 770, 2, 756, 772, 771, 2, 756, 757, 773, 2, 757, 758, 774, 2, 758, 759, 775, 2, 759, 760, 776, 2, 761, 777, 776, 2, 762, 778, 777, 2, 763, 779, 778, 2, 764, 780, 779, 2, 764, 765, 781, 2, 765, 766, 782, 2, 766, 767, 783, 2, 767, 752, 768, 2, 768, 769, 785, 2, 769, 770, 786, 2, 770, 771, 787, 2, 771, 772, 788, 2, 773, 789, 788, 2, 774, 790, 789, 2, 775, 791, 790, 2, 776, 792, 791, 2, 776, 777, 793, 2, 777, 778, 794, 2, 778, 779, 795, 2, 779, 780, 796, 2, 781, 797, 796, 2, 782, 798, 797, 2, 783, 799, 798, 2, 768, 784, 799, 2, 736, 751, 744, 2, 751, 750, 745, 2, 744, 751, 745, 2, 750, 749, 747, 2, 749, 748, 747, 2, 747, 746, 750, 2, 746, 745, 750, 2, 744, 743, 737, 2, 743, 742, 738, 2, 742, 741, 738, 2, 741, 740, 739, 2, 738, 741, 739, 2, 738, 737, 743, 2, 799, 784, 792, 2, 784, 785, 791, 2, 785, 786, 791, 2, 786, 787, 790, 2, 791, 786, 790, 2, 787, 788, 789, 2, 789, 790, 787, 2, 791, 792, 784, 2, 792, 793, 799, 2, 793, 794, 799, 2, 794, 795, 798, 2, 799, 794, 798, 2, 795, 796, 797, 2, 803, 802, 801, 2, 807, 804, 805, 2, 800, 801, 805, 2, 802, 806, 805, 2, 803, 807, 806, 2, 803, 800, 804, 2, 811, 810, 809, 2, 815, 812, 813, 2, 808, 809, 813, 2, 810, 814, 813, 2, 811, 815, 814, 2, 811, 808, 812, 2, 819, 818, 817, 2, 823, 820, 821, 2, 816, 817, 821, 2, 818, 822, 821, 2, 819, 823, 822, 2, 819, 816, 820, 2, 825, 843, 842, 1, 826, 844, 843, 1, 827, 845, 844, 1, 828, 846, 845, 1, 829, 847, 846, 1, 830, 848, 847, 1, 831, 849, 848, 1, 832, 850, 849, 1, 833, 851, 850, 1, 834, 852, 851, 1, 835, 853, 852, 1, 836, 854, 853, 1, 837, 855, 854, 1, 838, 856, 855, 1, 839, 857, 856, 1, 840, 858, 857, 1, 841, 859, 858, 1, 824, 842, 859, 1, 824, 841, 834, 1, 841, 840, 834, 1, 840, 839, 836, 1, 839, 838, 836, 1, 838, 837, 836, 1, 836, 835, 840, 1, 835, 834, 840, 1, 834, 833, 824, 1, 833, 832, 824, 1, 832, 831, 826, 1, 831, 830, 826, 1, 830, 829, 828, 1, 828, 827, 830, 1, 827, 826, 830, 1, 826, 825, 832, 1, 859, 842, 851, 1, 842, 843, 851, 1, 843, 844, 849, 1, 844, 845, 849, 1, 845, 846, 847, 1, 847, 848, 845, 1, 848, 849, 845, 1, 849, 850, 843, 1, 850, 851, 843, 1, 851, 852, 859, 1, 852, 853, 859, 1, 853, 854, 857, 1, 854, 855, 857, 1, 855, 856, 857, 1, 857, 858, 853, 1, 861, 879, 878, 1, 862, 880, 879, 1, 863, 881, 880, 1, 864, 882, 881, 1, 865, 883, 882, 1, 866, 884, 883, 1, 867, 885, 884, 1, 868, 886, 885, 1, 869, 887, 886, 1, 870, 888, 887, 1, 871, 889, 888, 1, 872, 890, 889, 1, 873, 891, 890, 1, 874, 892, 891, 1, 875, 893, 892, 1, 876, 894, 893, 1, 877, 895, 894, 1, 860, 878, 895, 1, 860, 877, 870, 1, 877, 876, 870, 1, 876, 875, 872, 1, 875, 874, 872, 1, 874, 873, 872, 1, 872, 871, 876, 1, 871, 870, 876, 1, 870, 869, 860, 1, 869, 868, 860, 1, 868, 867, 862, 1, 867, 866, 862, 1, 866, 865, 864, 1, 864, 863, 866, 1, 863, 862, 866, 1, 862, 861, 868, 1, 895, 878, 887, 1, 878, 879, 887, 1, 879, 880, 885, 1, 880, 881, 885, 1, 881, 882, 883, 1, 883, 884, 881, 1, 884, 885, 881, 1, 885, 886, 879, 1, 886, 887, 879, 1, 887, 888, 895, 1, 888, 889, 895, 1, 889, 890, 893, 1, 890, 891, 893, 1, 891, 892, 893, 1, 893, 894, 889, 1, 896, 897, 907, 1, 897, 898, 908, 1, 899, 909, 908, 1, 900, 910, 909, 1, 901, 911, 910, 1, 901, 902, 912, 1, 902, 903, 913, 1, 904, 914, 913, 1, 905, 915, 914, 1, 896, 906, 915, 1, 907, 917, 916, 1, 908, 918, 917, 1, 909, 919, 918, 1, 910, 920, 919, 1, 911, 921, 920, 1, 912, 922, 921, 1, 913, 923, 922, 1, 914, 924, 923, 1, 915, 925, 924, 1, 906, 916, 925, 1, 917, 927, 926, 1, 918, 928, 927, 1, 918, 919, 929, 1, 919, 920, 930, 1, 920, 921, 931, 1, 922, 932, 931, 1, 923, 933, 932, 1, 924, 934, 933, 1, 924, 925, 935, 1, 925, 916, 926, 1, 896, 905, 897, 1, 905, 904, 897, 1, 904, 903, 898, 1, 903, 902, 899, 1, 898, 903, 899, 1, 902, 901, 900, 1, 900, 899, 902, 1, 935, 926, 927, 1, 927, 928, 935, 1, 928, 929, 934, 1, 935, 928, 934, 1, 929, 930, 933, 1, 930, 931, 932, 1, 933, 930, 932, 1, 937, 943, 942, 4, 938, 944, 943, 4, 938, 939, 945, 4, 940, 946, 945, 4, 941, 947, 946, 4, 941, 936, 942, 4, 942, 943, 949, 4, 944, 950, 949, 4, 945, 951, 950, 4, 945, 946, 952, 4, 947, 953, 952, 4, 942, 948, 953, 4, 936, 941, 938, 4, 941, 940, 938, 4, 940, 939, 938, 4, 953, 948, 949, 4, 949, 950, 951, 4, 951, 952, 949, 4, 955, 956, 957, 2, 961, 960, 959, 2, 954, 958, 959, 2, 959, 960, 956, 2, 960, 961, 957, 2, 957, 961, 958, 2, 963, 964, 965, 2, 969, 968, 967, 2, 962, 966, 967, 2, 967, 968, 964, 2, 968, 969, 965, 2, 965, 969, 966, 2, 971, 972, 973, 2, 977, 976, 975, 2, 970, 974, 975, 2, 975, 976, 972, 2, 976, 977, 973, 2, 973, 977, 974, 2, 979, 997, 996, 1, 980, 998, 997, 1, 981, 999, 998, 1, 982, 1e3, 999, 1, 983, 1001, 1e3, 1, 984, 1002, 1001, 1, 985, 1003, 1002, 1, 986, 1004, 1003, 1, 987, 1005, 1004, 1, 988, 1006, 1005, 1, 989, 1007, 1006, 1, 990, 1008, 1007, 1, 991, 1009, 1008, 1, 992, 1010, 1009, 1, 993, 1011, 1010, 1, 994, 1012, 1011, 1, 995, 1013, 1012, 1, 978, 996, 1013, 1, 978, 995, 988, 1, 995, 994, 988, 1, 994, 993, 990, 1, 993, 992, 990, 1, 992, 991, 990, 1, 990, 989, 994, 1, 989, 988, 994, 1, 988, 987, 978, 1, 987, 986, 978, 1, 986, 985, 980, 1, 985, 984, 980, 1, 984, 983, 982, 1, 982, 981, 984, 1, 981, 980, 984, 1, 980, 979, 986, 1, 1013, 996, 1005, 1, 996, 997, 1005, 1, 997, 998, 1003, 1, 998, 999, 1003, 1, 999, 1e3, 1001, 1, 1001, 1002, 999, 1, 1002, 1003, 999, 1, 1003, 1004, 997, 1, 1004, 1005, 997, 1, 1005, 1006, 1013, 1, 1006, 1007, 1013, 1, 1007, 1008, 1011, 1, 1008, 1009, 1011, 1, 1009, 1010, 1011, 1, 1011, 1012, 1007, 1, 1015, 1033, 1032, 1, 1016, 1034, 1033, 1, 1017, 1035, 1034, 1, 1018, 1036, 1035, 1, 1019, 1037, 1036, 1, 1020, 1038, 1037, 1, 1021, 1039, 1038, 1, 1022, 1040, 1039, 1, 1023, 1041, 1040, 1, 1024, 1042, 1041, 1, 1025, 1043, 1042, 1, 1026, 1044, 1043, 1, 1027, 1045, 1044, 1, 1028, 1046, 1045, 1, 1029, 1047, 1046, 1, 1030, 1048, 1047, 1, 1031, 1049, 1048, 1, 1014, 1032, 1049, 1, 1014, 1031, 1024, 1, 1031, 1030, 1024, 1, 1030, 1029, 1026, 1, 1029, 1028, 1026, 1, 1028, 1027, 1026, 1, 1026, 1025, 1030, 1, 1025, 1024, 1030, 1, 1024, 1023, 1014, 1, 1023, 1022, 1014, 1, 1022, 1021, 1016, 1, 1021, 1020, 1016, 1, 1020, 1019, 1018, 1, 1018, 1017, 1020, 1, 1017, 1016, 1020, 1, 1016, 1015, 1022, 1, 1049, 1032, 1041, 1, 1032, 1033, 1041, 1, 1033, 1034, 1039, 1, 1034, 1035, 1039, 1, 1035, 1036, 1037, 1, 1037, 1038, 1035, 1, 1038, 1039, 1035, 1, 1039, 1040, 1033, 1, 1040, 1041, 1033, 1, 1041, 1042, 1049, 1, 1042, 1043, 1049, 1, 1043, 1044, 1047, 1, 1044, 1045, 1047, 1, 1045, 1046, 1047, 1, 1047, 1048, 1043, 1, 1050, 1051, 1061, 1, 1051, 1052, 1062, 1, 1052, 1053, 1063, 1, 1054, 1064, 1063, 1, 1055, 1065, 1064, 1, 1055, 1056, 1066, 1, 1056, 1057, 1067, 1, 1058, 1068, 1067, 1, 1059, 1069, 1068, 1, 1050, 1060, 1069, 1, 1061, 1071, 1070, 1, 1062, 1072, 1071, 1, 1063, 1073, 1072, 1, 1064, 1074, 1073, 1, 1065, 1075, 1074, 1, 1066, 1076, 1075, 1, 1067, 1077, 1076, 1, 1068, 1078, 1077, 1, 1069, 1079, 1078, 1, 1060, 1070, 1079, 1, 1071, 1081, 1080, 1, 1072, 1082, 1081, 1, 1072, 1073, 1083, 1, 1073, 1074, 1084, 1, 1074, 1075, 1085, 1, 1076, 1086, 1085, 1, 1077, 1087, 1086, 1, 1078, 1088, 1087, 1, 1078, 1079, 1089, 1, 1079, 1070, 1080, 1, 1050, 1059, 1051, 1, 1059, 1058, 1051, 1, 1058, 1057, 1052, 1, 1057, 1056, 1053, 1, 1052, 1057, 1053, 1, 1056, 1055, 1054, 1, 1054, 1053, 1056, 1, 1089, 1080, 1081, 1, 1081, 1082, 1089, 1, 1082, 1083, 1088, 1, 1089, 1082, 1088, 1, 1083, 1084, 1086, 1, 1084, 1085, 1086, 1, 1086, 1087, 1083, 1, 1091, 1097, 1096, 4, 1092, 1098, 1097, 4, 1092, 1093, 1099, 4, 1094, 1100, 1099, 4, 1095, 1101, 1100, 4, 1095, 1090, 1096, 4, 1096, 1097, 1103, 4, 1098, 1104, 1103, 4, 1099, 1105, 1104, 4, 1099, 1100, 1106, 4, 1101, 1107, 1106, 4, 1096, 1102, 1107, 4, 1090, 1095, 1094, 4, 1094, 1093, 1092, 4, 1092, 1091, 1094, 4, 1107, 1102, 1103, 4, 1103, 1104, 1107, 4, 1104, 1105, 1107, 4, 1109, 1108, 1112, 1, 1112, 1111, 1110, 1, 1116, 1117, 1115, 1, 1117, 1113, 1114, 1, 1109, 1114, 1113, 1, 1109, 1110, 1115, 1, 1111, 1116, 1115, 1, 1112, 1117, 1116, 1, 1112, 1108, 1113, 1, 1118, 1119, 1125, 4, 1120, 1126, 1125, 4, 1121, 1127, 1126, 4, 1121, 1122, 1128, 4, 1123, 1129, 1128, 4, 1118, 1124, 1129, 4, 1125, 1131, 1130, 4, 1126, 1132, 1131, 4, 1126, 1127, 1133, 4, 1128, 1134, 1133, 4, 1129, 1135, 1134, 4, 1129, 1124, 1130, 4, 1118, 1123, 1120, 4, 1123, 1122, 1120, 4, 1122, 1121, 1120, 4, 1135, 1130, 1131, 4, 1131, 1132, 1133, 4, 1133, 1134, 1131, 4, 1136, 1137, 1143, 4, 1138, 1144, 1143, 4, 1139, 1145, 1144, 4, 1139, 1140, 1146, 4, 1141, 1147, 1146, 4, 1136, 1142, 1147, 4, 1143, 1149, 1148, 4, 1144, 1150, 1149, 4, 1144, 1145, 1151, 4, 1146, 1152, 1151, 4, 1146, 1147, 1153, 4, 1147, 1142, 1148, 4, 1136, 1141, 1140, 4, 1140, 1139, 1136, 4, 1139, 1138, 1136, 4, 1153, 1148, 1149, 4, 1149, 1150, 1151, 4, 1151, 1152, 1153, 4, 1154, 1155, 1161, 4, 1155, 1156, 1162, 4, 1157, 1163, 1162, 4, 1157, 1158, 1164, 4, 1159, 1165, 1164, 4, 1154, 1160, 1165, 4, 1161, 1167, 1166, 4, 1162, 1168, 1167, 4, 1162, 1163, 1169, 4, 1164, 1170, 1169, 4, 1165, 1171, 1170, 4, 1165, 1160, 1166, 4, 1154, 1159, 1158, 4, 1158, 1157, 1154, 4, 1157, 1156, 1154, 4, 1171, 1166, 1167, 4, 1167, 1168, 1169, 4, 1169, 1170, 1171, 4, 1172, 1173, 1179, 4, 1174, 1180, 1179, 4, 1175, 1181, 1180, 4, 1175, 1176, 1182, 4, 1177, 1183, 1182, 4, 1172, 1178, 1183, 4, 1179, 1185, 1184, 4, 1180, 1186, 1185, 4, 1180, 1181, 1187, 4, 1182, 1188, 1187, 4, 1182, 1183, 1189, 4, 1183, 1178, 1184, 4, 1172, 1177, 1176, 4, 1176, 1175, 1172, 4, 1175, 1174, 1172, 4, 1189, 1184, 1185, 4, 1185, 1186, 1187, 4, 1187, 1188, 1189, 4, 1190, 1191, 1197, 4, 1192, 1198, 1197, 4, 1193, 1199, 1198, 4, 1193, 1194, 1200, 4, 1195, 1201, 1200, 4, 1190, 1196, 1201, 4, 1197, 1203, 1202, 4, 1197, 1198, 1204, 4, 1198, 1199, 1205, 4, 1200, 1206, 1205, 4, 1201, 1207, 1206, 4, 1201, 1196, 1202, 4, 1190, 1195, 1194, 4, 1194, 1193, 1192, 4, 1192, 1191, 1190, 4, 1207, 1202, 1205, 4, 1202, 1203, 1205, 4, 1203, 1204, 1205, 4, 1208, 1209, 1215, 4, 1210, 1216, 1215, 4, 1211, 1217, 1216, 4, 1211, 1212, 1218, 4, 1213, 1219, 1218, 4, 1208, 1214, 1219, 4, 1215, 1221, 1220, 4, 1216, 1222, 1221, 4, 1216, 1217, 1223, 4, 1218, 1224, 1223, 4, 1219, 1225, 1224, 4, 1219, 1214, 1220, 4, 1208, 1213, 1210, 4, 1213, 1212, 1210, 4, 1212, 1211, 1210, 4, 1225, 1220, 1221, 4, 1221, 1222, 1223, 4, 1223, 1224, 1221, 4]], "head0": [[0, -9.8, 7.2, 0.38, -9.8, 7.14, 0.75, -9.8, 6.94, 1.08, -9.8, 6.63, 1.35, -9.8, 6.22, 1.56, -9.8, 5.73, 1.68, -9.8, 5.18, 1.73, -9.8, 4.6, 1.68, -9.8, 4.02, 1.56, -9.8, 3.47, 1.35, -9.8, 2.98, 1.08, -9.8, 2.57, 0.75, -9.8, 2.26, 0.38, -9.8, 2.07, 0, -9.8, 2, -0.38, -9.8, 2.07, -0.75, -9.8, 2.26, -1.08, -9.8, 2.57, -1.35, -9.8, 2.98, -1.56, -9.8, 3.47, -1.68, -9.8, 4.02, -1.73, -9.8, 4.6, -1.68, -9.8, 5.18, -1.56, -9.8, 5.73, -1.35, -9.8, 6.22, -1.08, -9.8, 6.63, -0.75, -9.8, 6.94, -0.38, -9.8, 7.14, 0, -8.9, 7.4, 0.66, -8.9, 7.29, 1.29, -8.9, 6.97, 1.86, -8.9, 6.45, 2.33, -8.9, 5.75, 2.68, -8.9, 4.92, 2.9, -8.9, 3.99, 2.98, -8.9, 3.01, 2.9, -8.9, 2.03, 2.68, -8.9, 1.09, 2.33, -8.9, 0.26, 1.86, -8.9, -0.44, 1.29, -8.9, -0.96, 0.66, -8.9, -1.29, 0, -8.9, -1.4, -0.66, -8.9, -1.29, -1.29, -8.9, -0.96, -1.86, -8.9, -0.44, -2.33, -8.9, 0.26, -2.68, -8.9, 1.09, -2.9, -8.9, 2.03, -2.98, -8.9, 3.01, -2.9, -8.9, 3.99, -2.68, -8.9, 4.92, -2.33, -8.9, 5.75, -1.86, -8.9, 6.45, -1.29, -8.9, 6.97, -0.66, -8.9, 7.29, 0, -7.3, 7.53, 1.01, -7.3, 7.45, 1.97, -7.3, 7.07, 2.83, -7.3, 6.38, 3.54, -7.3, 5.44, 4.08, -7.3, 4.34, 4.42, -7.3, 3.13, 4.53, -7.3, 1.85, 4.42, -7.3, 0.59, 4.08, -7.3, -0.6, 3.54, -7.3, -1.67, 2.83, -7.3, -2.57, 1.97, -7.3, -3.24, 1.01, -7.3, -3.66, 0, -7.3, -3.8, -1.01, -7.3, -3.66, -1.97, -7.3, -3.24, -2.83, -7.3, -2.57, -3.54, -7.3, -1.67, -4.08, -7.3, -0.6, -4.42, -7.3, 0.59, -4.53, -7.3, 1.85, -4.42, -7.3, 3.13, -4.08, -7.3, 4.34, -3.54, -7.3, 5.44, -2.83, -7.3, 6.38, -1.97, -7.3, 7.07, -1.01, -7.3, 7.45, 0, -5.8, 7.75, 1.21, -5.8, 7.78, 2.35, -5.8, 7.39, 3.38, -5.8, 6.47, 4.24, -5.8, 5.31, 4.89, -5.8, 4.02, 5.29, -5.8, 2.62, 5.42, -5.8, 1.15, 5.29, -5.8, -0.3, 4.89, -5.8, -1.67, 4.24, -5.8, -2.9, 3.38, -5.8, -3.93, 2.35, -5.8, -4.71, 1.21, -5.8, -5.19, 0, -5.8, -5.35, -1.21, -5.8, -5.19, -2.35, -5.8, -4.71, -3.38, -5.8, -3.93, -4.24, -5.8, -2.9, -4.89, -5.8, -1.67, -5.29, -5.8, -0.3, -5.42, -5.8, 1.15, -5.29, -5.8, 2.62, -4.89, -5.8, 4.02, -4.24, -5.8, 5.31, -3.38, -5.8, 6.47, -2.35, -5.8, 7.39, -1.21, -5.8, 7.78, 0, -4.2, 8.02, 1.37, -4.2, 8.04, 2.67, -4.2, 7.59, 3.83, -4.2, 6.66, 4.8, -4.2, 5.43, 5.54, -4.2, 4, 5.99, -4.2, 2.46, 6.14, -4.2, 0.8, 5.99, -4.2, -0.79, 5.54, -4.2, -2.3, 4.8, -4.2, -3.66, 3.83, -4.2, -4.79, 2.67, -4.2, -5.64, 1.37, -4.2, -6.17, 0, -4.2, -6.35, -1.37, -4.2, -6.17, -2.67, -4.2, -5.64, -3.83, -4.2, -4.79, -4.8, -4.2, -3.66, -5.54, -4.2, -2.3, -5.99, -4.2, -0.79, -6.14, -4.2, 0.8, -5.99, -4.2, 2.46, -5.54, -4.2, 4, -4.8, -4.2, 5.43, -3.83, -4.2, 6.66, -2.67, -4.2, 7.59, -1.37, -4.2, 8.04, 0, -2.6, 8.03, 1.48, -2.6, 7.94, 2.89, -2.6, 7.64, 4.15, -2.6, 6.91, 5.2, -2.6, 5.57, 5.99, -2.6, 3.95, 6.49, -2.6, 2.26, 6.65, -2.6, 0.46, 6.49, -2.6, -1.22, 5.99, -2.6, -2.82, 5.2, -2.6, -4.25, 4.15, -2.6, -5.44, 2.89, -2.6, -6.34, 1.48, -2.6, -6.9, 0, -2.6, -7.09, -1.48, -2.6, -6.9, -2.89, -2.6, -6.34, -4.15, -2.6, -5.44, -5.2, -2.6, -4.25, -5.99, -2.6, -2.82, -6.49, -2.6, -1.22, -6.65, -2.6, 0.46, -6.49, -2.6, 2.26, -5.99, -2.6, 3.95, -5.2, -2.6, 5.57, -4.15, -2.6, 6.91, -2.89, -2.6, 7.64, -1.48, -2.6, 7.94, 0, -1.3, 8.17, 1.54, -1.3, 7.99, 3, -1.3, 7.56, 4.31, -1.3, 6.9, 5.4, -1.3, 5.52, 6.23, -1.3, 3.82, 6.74, -1.3, 1.96, 6.91, -1.3, 0.18, 6.74, -1.3, -1.6, 6.23, -1.3, -3.28, 5.4, -1.3, -4.8, 4.31, -1.3, -6.06, 3, -1.3, -7.01, 1.54, -1.3, -7.6, 0, -1.3, -7.8, -1.54, -1.3, -7.6, -3, -1.3, -7.01, -4.31, -1.3, -6.06, -5.4, -1.3, -4.8, -6.23, -1.3, -3.28, -6.74, -1.3, -1.6, -6.91, -1.3, 0.18, -6.74, -1.3, 1.96, -6.23, -1.3, 3.82, -5.4, -1.3, 5.52, -4.31, -1.3, 6.9, -3, -1.3, 7.56, -1.54, -1.3, 7.99, 0, 0, 7.95, 1.54, 0, 7.71, 3.01, 0, 6.97, 4.32, 0, 6.33, 5.42, 0, 5.11, 6.24, 0, 3.53, 6.76, 0, 1.77, 6.93, 0, 0, 6.76, 0, -1.77, 6.24, 0, -3.45, 5.42, 0, -4.95, 4.32, 0, -6.21, 3.01, 0, -7.15, 1.54, 0, -7.74, 0, 0, -7.94, -1.54, 0, -7.74, -3.01, 0, -7.15, -4.32, 0, -6.21, -5.42, 0, -4.95, -6.24, 0, -3.45, -6.76, 0, -1.77, -6.93, 0, -0, -6.76, 0, 1.77, -6.24, 0, 3.53, -5.42, 0, 5.11, -4.32, 0, 6.33, -3.01, 0, 6.97, -1.54, 0, 7.71, 0, 1.4, 8.22, 1.54, 1.4, 8.17, 3.01, 1.4, 7.65, 4.32, 1.4, 6.58, 5.42, 1.4, 5.17, 6.24, 1.4, 3.58, 6.76, 1.4, 1.82, 6.93, 1.4, 0, 6.76, 1.4, -1.82, 6.24, 1.4, -3.56, 5.42, 1.4, -5.11, 4.32, 1.4, -6.41, 3.01, 1.4, -7.39, 1.54, 1.4, -7.99, 0, 1.4, -8.2, -1.54, 1.4, -7.99, -3.01, 1.4, -7.39, -4.32, 1.4, -6.41, -5.42, 1.4, -5.11, -6.24, 1.4, -3.56, -6.76, 1.4, -1.82, -6.93, 1.4, -0, -6.76, 1.4, 1.82, -6.24, 1.4, 3.58, -5.42, 1.4, 5.17, -4.32, 1.4, 6.58, -3.01, 1.4, 7.65, -1.54, 1.4, 8.17, 0, 2.6, 8.3, 1.56, 2.6, 8.23, 3.03, 2.6, 7.76, 4.36, 2.6, 6.61, 5.46, 2.6, 5.19, 6.3, 2.6, 3.6, 6.81, 2.6, 1.84, 6.99, 2.6, 0, 6.81, 2.6, -1.84, 6.3, 2.6, -3.59, 5.46, 2.6, -5.16, 4.36, 2.6, -6.47, 3.03, 2.6, -7.46, 1.56, 2.6, -8.07, 0, 2.6, -8.28, -1.56, 2.6, -8.07, -3.03, 2.6, -7.46, -4.36, 2.6, -6.47, -5.46, 2.6, -5.16, -6.3, 2.6, -3.59, -6.81, 2.6, -1.84, -6.99, 2.6, -0, -6.81, 2.6, 1.84, -6.3, 2.6, 3.6, -5.46, 2.6, 5.19, -4.36, 2.6, 6.61, -3.03, 2.6, 7.76, -1.56, 2.6, 8.23, 0, 4.8, 8.05, 1.56, 4.8, 7.86, 3.05, 4.8, 7.27, 4.38, 4.8, 6.3, 5.49, 4.8, 5.02, 6.33, 4.8, 3.49, 6.85, 4.8, 1.79, 7.03, 4.8, 0, 6.85, 4.8, -1.79, 6.33, 4.8, -3.49, 5.49, 4.8, -5.02, 4.38, 4.8, -6.29, 3.05, 4.8, -7.25, 1.56, 4.8, -7.85, 0, 4.8, -8.05, -1.56, 4.8, -7.85, -3.05, 4.8, -7.25, -4.38, 4.8, -6.29, -5.49, 4.8, -5.02, -6.33, 4.8, -3.49, -6.85, 4.8, -1.79, -7.03, 4.8, -0, -6.85, 4.8, 1.79, -6.33, 4.8, 3.49, -5.49, 4.8, 5.02, -4.38, 4.8, 6.3, -3.05, 4.8, 7.27, -1.56, 4.8, 7.86, 0, 6.9, 7.45, 1.47, 6.9, 7.26, 2.87, 6.9, 6.71, 4.13, 6.9, 5.82, 5.18, 6.9, 4.65, 5.97, 6.9, 3.23, 6.46, 6.9, 1.66, 6.62, 6.9, 0, 6.46, 6.9, -1.66, 5.97, 6.9, -3.23, 5.18, 6.9, -4.64, 4.13, 6.9, -5.82, 2.87, 6.9, -6.71, 1.47, 6.9, -7.26, 0, 6.9, -7.45, -1.47, 6.9, -7.26, -2.87, 6.9, -6.71, -4.13, 6.9, -5.82, -5.18, 6.9, -4.64, -5.97, 6.9, -3.23, -6.46, 6.9, -1.66, -6.62, 6.9, -0, -6.46, 6.9, 1.66, -5.97, 6.9, 3.23, -5.18, 6.9, 4.65, -4.13, 6.9, 5.82, -2.87, 6.9, 6.71, -1.47, 6.9, 7.26, 0, 8.7, 6.55, 1.28, 8.7, 6.39, 2.49, 8.7, 5.9, 3.57, 8.7, 5.12, 4.48, 8.7, 4.08, 5.16, 8.7, 2.84, 5.59, 8.7, 1.46, 5.73, 8.7, 0, 5.59, 8.7, -1.46, 5.16, 8.7, -2.84, 4.48, 8.7, -4.08, 3.57, 8.7, -5.12, 2.49, 8.7, -5.9, 1.28, 8.7, -6.39, 0, 8.7, -6.55, -1.28, 8.7, -6.39, -2.49, 8.7, -5.9, -3.57, 8.7, -5.12, -4.48, 8.7, -4.08, -5.16, 8.7, -2.84, -5.59, 8.7, -1.46, -5.73, 8.7, -0, -5.59, 8.7, 1.46, -5.16, 8.7, 2.84, -4.48, 8.7, 4.08, -3.57, 8.7, 5.12, -2.49, 8.7, 5.9, -1.28, 8.7, 6.39, 0, 10, 5.1, 0.98, 10, 4.97, 1.92, 10, 4.59, 2.75, 10, 3.99, 3.45, 10, 3.18, 3.98, 10, 2.21, 4.31, 10, 1.13, 4.42, 10, 0, 4.31, 10, -1.13, 3.98, 10, -2.21, 3.45, 10, -3.18, 2.75, 10, -3.99, 1.92, 10, -4.59, 0.98, 10, -4.97, 0, 10, -5.1, -0.98, 10, -4.97, -1.92, 10, -4.59, -2.75, 10, -3.99, -3.45, 10, -3.18, -3.98, 10, -2.21, -4.31, 10, -1.13, -4.42, 10, -0, -4.31, 10, 1.13, -3.98, 10, 2.21, -3.45, 10, 3.18, -2.75, 10, 3.99, -1.92, 10, 4.59, -0.98, 10, 4.97, 0, 11.1, 3.4, 0.56, 11.1, 3.31, 1.08, 11.1, 3.06, 1.56, 11.1, 2.66, 1.95, 11.1, 2.12, 2.25, 11.1, 1.48, 2.43, 11.1, 0.76, 2.5, 11.1, 0, 2.43, 11.1, -0.76, 2.25, 11.1, -1.48, 1.95, 11.1, -2.12, 1.56, 11.1, -2.66, 1.08, 11.1, -3.06, 0.56, 11.1, -3.31, 0, 11.1, -3.4, -0.56, 11.1, -3.31, -1.08, 11.1, -3.06, -1.56, 11.1, -2.66, -1.95, 11.1, -2.12, -2.25, 11.1, -1.48, -2.43, 11.1, -0.76, -2.5, 11.1, -0, -2.43, 11.1, 0.76, -2.25, 11.1, 1.48, -1.95, 11.1, 2.12, -1.56, 11.1, 2.66, -1.08, 11.1, 3.06, -0.56, 11.1, 3.31, 0, 11.5, 0.7, 0.11, 11.5, 0.68, 0.21, 11.5, 0.63, 0.3, 11.5, 0.55, 0.38, 11.5, 0.44, 0.43, 11.5, 0.3, 0.47, 11.5, 0.16, 0.48, 11.5, 0, 0.47, 11.5, -0.16, 0.43, 11.5, -0.3, 0.38, 11.5, -0.44, 0.3, 11.5, -0.55, 0.21, 11.5, -0.63, 0.11, 11.5, -0.68, 0, 11.5, -0.7, -0.11, 11.5, -0.68, -0.21, 11.5, -0.63, -0.3, 11.5, -0.55, -0.38, 11.5, -0.44, -0.43, 11.5, -0.3, -0.47, 11.5, -0.16, -0.48, 11.5, -0, -0.47, 11.5, 0.16, -0.43, 11.5, 0.3, -0.38, 11.5, 0.44, -0.3, 11.5, 0.55, -0.21, 11.5, 0.63, -0.11, 11.5, 0.68, -6.71, -3.2, 0.85, -6.4, -3.2, 0.66, -6.27, -3.2, 0.2, -6.4, -3.2, -0.26, -6.71, -3.2, -0.45, -7.02, -3.2, -0.26, -7.15, -3.2, 0.2, -7.02, -3.2, 0.66, -6.94, -2.1, 1.24, -6.23, -2.1, 0.91, -5.94, -2.1, 0.1, -6.23, -2.1, -0.71, -6.94, -2.1, -1.04, -7.65, -2.1, -0.71, -7.94, -2.1, 0.1, -7.65, -2.1, 0.91, -7.06, 0.2, 1.56, -6.26, 0.2, 1.11, -5.94, 0.2, 0.04, -6.26, 0.2, -1.03, -7.06, 0.2, -1.48, -7.85, 0.2, -1.03, -8.18, 0.2, 0.04, -7.85, 0.2, 1.11, -7.18, 1.84, 1.34, -6.59, 1.84, 1, -6.34, 1.84, 0.18, -6.59, 1.84, -0.64, -7.18, 1.84, -0.98, -7.77, 1.84, -0.64, -8.02, 1.84, 0.18, -7.77, 1.84, 1, -7.06, 2.2, 0.7, -6.77, 2.2, 0.52, -6.66, 2.2, 0.1, -6.77, 2.2, -0.32, -7.06, 2.2, -0.5, -7.34, 2.2, -0.32, -7.46, 2.2, 0.1, -7.34, 2.2, 0.52, -1.2, -0.37, 8.05, -2.51, 0.53, 7.97, -3.94, 0.61, 7.49, -4.92, 0.1, 6.56, -3.26, -0.88, 7.91, -1.2, -0.37, 7.8, -2.51, 0.53, 7.72, -3.94, 0.61, 7.24, -4.92, 0.1, 6.31, -3.26, -0.88, 7.66, -1.58, -0.32, 8.09, -2.62, 0.27, 8.03, -3.8, 0.32, 7.62, -4.46, 0.01, 7.09, -3.28, -0.56, 7.96, -1.58, -0.32, 7.84, -2.62, 0.27, 7.78, -3.8, 0.32, 7.37, -4.46, 0.01, 6.84, -3.28, -0.56, 7.71, -3.09, -0.62, 8.13, -3.03, -0.62, 8.11, -3, -0.62, 8.06, -3, -0.62, 8, -3.03, -0.62, 7.95, -3.09, -0.62, 7.93, -3.15, -0.62, 7.95, -3.19, -0.62, 8, -3.19, -0.62, 8.06, -3.15, -0.62, 8.11, -3.09, -0.04, 8.43, -2.79, -0.04, 8.35, -2.6, -0.04, 8.15, -2.6, -0.04, 7.91, -2.79, -0.04, 7.71, -3.09, -0.04, 7.63, -3.4, -0.04, 7.71, -3.59, -0.04, 7.91, -3.59, -0.04, 8.15, -3.4, -0.04, 8.35, -3.09, 0.54, 8.13, -3.03, 0.54, 8.11, -3, 0.54, 8.06, -3, 0.54, 8, -3.03, 0.54, 7.95, -3.09, 0.54, 7.93, -3.15, 0.54, 7.95, -3.19, 0.54, 8, -3.19, 0.54, 8.06, -3.15, 0.54, 8.11, -2.85, -0.01, 8.5, -2.76, -0.01, 8.45, -2.76, -0.01, 8.35, -2.85, -0.01, 8.3, -2.94, -0.01, 8.35, -2.94, -0.01, 8.45, -2.85, 0.13, 8.52, -2.73, 0.13, 8.46, -2.73, 0.13, 8.34, -2.85, 0.13, 8.28, -2.97, 0.13, 8.34, -2.97, 0.13, 8.46, -2.85, 0.27, 8.5, -2.76, 0.27, 8.45, -2.76, 0.27, 8.35, -2.85, 0.27, 8.3, -2.94, 0.27, 8.35, -2.94, 0.27, 8.45, -1, 1.27, 8.54, -1.3, 2.02, 8.54, -4.03, 2.4, 7.38, -5.74, 1.83, 5.77, -3.94, 1.96, 7.5, -1, 1.27, 8.29, -1.3, 2.02, 8.29, -4.03, 2.4, 7.13, -5.74, 1.83, 5.52, -3.94, 1.96, 7.25, -0, -5.03, 8.48, -0.76, -4.84, 8.52, -2.51, -5.34, 7.97, -0, -5.38, 8.66, -0, -5.03, 8.23, -0.76, -4.84, 8.27, -2.51, -5.34, 7.72, -0, -5.38, 8.41, -0, -5.44, 8.59, -2.45, -5.37, 7.99, -1.09, -5.87, 8.44, -0, -5.94, 8.49, -0, -5.44, 8.34, -2.45, -5.37, 7.74, -1.09, -5.87, 8.19, -0, -5.94, 8.24, -0, -5.28, 8.71, -2.61, -5.33, 8.04, -0, -5.52, 8.69, -0, -5.28, 8.46, -2.61, -5.33, 7.79, -0, -5.52, 8.44, -0.44, -3.28, 9.03, -1.04, -3.24, 8.89, -0.84, -3.53, 8.91, -0.44, -3.28, 8.78, -1.04, -3.24, 8.64, -0.84, -3.53, 8.66, 6.71, -3.2, 0.85, 7.02, -3.2, 0.66, 7.15, -3.2, 0.2, 7.02, -3.2, -0.26, 6.71, -3.2, -0.45, 6.4, -3.2, -0.26, 6.27, -3.2, 0.2, 6.4, -3.2, 0.66, 6.94, -2.1, 1.24, 7.65, -2.1, 0.91, 7.94, -2.1, 0.1, 7.65, -2.1, -0.71, 6.94, -2.1, -1.04, 6.23, -2.1, -0.71, 5.94, -2.1, 0.1, 6.23, -2.1, 0.91, 7.06, 0.2, 1.56, 7.85, 0.2, 1.11, 8.18, 0.2, 0.04, 7.85, 0.2, -1.03, 7.06, 0.2, -1.48, 6.26, 0.2, -1.03, 5.94, 0.2, 0.04, 6.26, 0.2, 1.11, 7.18, 1.84, 1.34, 7.77, 1.84, 1, 8.02, 1.84, 0.18, 7.77, 1.84, -0.64, 7.18, 1.84, -0.98, 6.59, 1.84, -0.64, 6.34, 1.84, 0.18, 6.59, 1.84, 1, 7.06, 2.2, 0.7, 7.34, 2.2, 0.52, 7.46, 2.2, 0.1, 7.34, 2.2, -0.32, 7.06, 2.2, -0.5, 6.77, 2.2, -0.32, 6.66, 2.2, 0.1, 6.77, 2.2, 0.52, 1.2, -0.37, 8.05, 2.51, 0.53, 7.97, 3.94, 0.61, 7.49, 4.92, 0.1, 6.56, 3.26, -0.88, 7.91, 1.2, -0.37, 7.8, 2.51, 0.53, 7.72, 3.94, 0.61, 7.24, 4.92, 0.1, 6.31, 3.26, -0.88, 7.66, 1.58, -0.32, 8.09, 2.62, 0.27, 8.03, 3.8, 0.32, 7.62, 4.46, 0.01, 7.09, 3.28, -0.56, 7.96, 1.58, -0.32, 7.84, 2.62, 0.27, 7.78, 3.8, 0.32, 7.37, 4.46, 0.01, 6.84, 3.28, -0.56, 7.71, 3.09, -0.62, 8.13, 3.15, -0.62, 8.11, 3.19, -0.62, 8.06, 3.19, -0.62, 8, 3.15, -0.62, 7.95, 3.09, -0.62, 7.93, 3.03, -0.62, 7.95, 3, -0.62, 8, 3, -0.62, 8.06, 3.03, -0.62, 8.11, 3.09, -0.04, 8.43, 3.4, -0.04, 8.35, 3.59, -0.04, 8.15, 3.59, -0.04, 7.91, 3.4, -0.04, 7.71, 3.09, -0.04, 7.63, 2.79, -0.04, 7.71, 2.6, -0.04, 7.91, 2.6, -0.04, 8.15, 2.79, -0.04, 8.35, 3.09, 0.54, 8.13, 3.15, 0.54, 8.11, 3.19, 0.54, 8.06, 3.19, 0.54, 8, 3.15, 0.54, 7.95, 3.09, 0.54, 7.93, 3.03, 0.54, 7.95, 3, 0.54, 8, 3, 0.54, 8.06, 3.03, 0.54, 8.11, 2.85, -0.01, 8.5, 2.94, -0.01, 8.45, 2.94, -0.01, 8.35, 2.85, -0.01, 8.3, 2.76, -0.01, 8.35, 2.76, -0.01, 8.45, 2.85, 0.13, 8.52, 2.97, 0.13, 8.46, 2.97, 0.13, 8.34, 2.85, 0.13, 8.28, 2.73, 0.13, 8.34, 2.73, 0.13, 8.46, 2.85, 0.27, 8.5, 2.94, 0.27, 8.45, 2.94, 0.27, 8.35, 2.85, 0.27, 8.3, 2.76, 0.27, 8.35, 2.76, 0.27, 8.45, 1, 1.27, 8.54, 1.3, 2.02, 8.54, 4.03, 2.4, 7.38, 5.74, 1.83, 5.77, 3.94, 1.96, 7.5, 1, 1.27, 8.29, 1.3, 2.02, 8.29, 4.03, 2.4, 7.13, 5.74, 1.83, 5.52, 3.94, 1.96, 7.25, 0, -5.03, 8.48, 0.76, -4.84, 8.52, 2.51, -5.34, 7.97, 0, -5.38, 8.66, 0, -5.03, 8.23, 0.76, -4.84, 8.27, 2.51, -5.34, 7.72, 0, -5.38, 8.41, 0, -5.44, 8.59, 2.45, -5.37, 7.99, 1.09, -5.87, 8.44, 0, -5.94, 8.49, 0, -5.44, 8.34, 2.45, -5.37, 7.74, 1.09, -5.87, 8.19, 0, -5.94, 8.24, 0, -5.28, 8.71, 2.61, -5.33, 8.04, 0, -5.52, 8.69, 0, -5.28, 8.46, 2.61, -5.33, 7.79, 0, -5.52, 8.44, 0.44, -3.28, 9.03, 1.04, -3.24, 8.89, 0.84, -3.53, 8.91, 0.44, -3.28, 8.78, 1.04, -3.24, 8.64, 0.84, -3.53, 8.66, 0, -3.72, 8.56, 0.25, -3.72, 8.5, 0.43, -3.72, 8.35, 0.5, -3.72, 8.13, 0.43, -3.72, 7.91, 0.25, -3.72, 7.76, 0, -3.72, 7.7, -0.25, -3.72, 7.76, -0.43, -3.72, 7.91, -0.5, -3.72, 8.13, -0.43, -3.72, 8.35, -0.25, -3.72, 8.5, 0, -3.24, 9.2, 0.58, -3.24, 9.1, 1.01, -3.24, 8.82, 1.17, -3.24, 8.44, 1.01, -3.24, 8.06, 0.58, -3.24, 7.78, 0, -3.24, 7.68, -0.58, -3.24, 7.78, -1.01, -3.24, 8.06, -1.17, -3.24, 8.44, -1.01, -3.24, 8.82, -0.58, -3.24, 9.1, 0, -2.67, 9.93, 0.47, -2.67, 9.8, 0.82, -2.67, 9.44, 0.95, -2.67, 8.94, 0.82, -2.67, 8.44, 0.47, -2.67, 8.08, 0, -2.67, 7.95, -0.47, -2.67, 8.08, -0.82, -2.67, 8.44, -0.95, -2.67, 8.94, -0.82, -2.67, 9.44, -0.47, -2.67, 9.8, 0, -2.24, 9.7, 0.4, -2.24, 9.59, 0.68, -2.24, 9.31, 0.79, -2.24, 8.91, 0.68, -2.24, 8.52, 0.4, -2.24, 8.23, 0, -2.24, 8.12, -0.4, -2.24, 8.23, -0.68, -2.24, 8.52, -0.79, -2.24, 8.91, -0.68, -2.24, 9.31, -0.4, -2.24, 9.59, 0, 0.6, 8.6, 0.28, 0.6, 8.53, 0.48, 0.6, 8.35, 0.55, 0.6, 8.1, 0.48, 0.6, 7.85, 0.28, 0.6, 7.67, 0, 0.6, 7.6, -0.28, 0.6, 7.67, -0.48, 0.6, 7.85, -0.55, 0.6, 8.1, -0.48, 0.6, 8.35, -0.28, 0.6, 8.53, 0, 1.85, 8.27, 0.37, 1.85, 8.22, 0.63, 1.85, 8.06, 0.73, 1.85, 7.86, 0.63, 1.85, 7.66, 0.37, 1.85, 7.5, 0, 1.85, 7.45, -0.37, 1.85, 7.5, -0.63, 1.85, 7.66, -0.73, 1.85, 7.86, -0.63, 1.85, 8.06, -0.37, 1.85, 8.22], [1, 28, 0, 5, 2, 29, 1, 5, 3, 30, 2, 5, 4, 31, 3, 5, 5, 32, 4, 5, 6, 33, 5, 5, 7, 34, 6, 5, 8, 35, 7, 5, 9, 36, 8, 5, 10, 37, 9, 5, 11, 38, 10, 5, 12, 39, 11, 5, 13, 40, 12, 5, 14, 41, 13, 5, 14, 43, 42, 5, 15, 44, 43, 5, 16, 45, 44, 5, 17, 46, 45, 5, 18, 47, 46, 5, 19, 48, 47, 5, 20, 49, 48, 5, 21, 50, 49, 5, 22, 51, 50, 5, 23, 52, 51, 5, 24, 53, 52, 5, 25, 54, 53, 5, 26, 55, 54, 5, 27, 28, 55, 5, 29, 56, 28, 5, 30, 57, 29, 5, 31, 58, 30, 5, 32, 59, 31, 5, 33, 60, 32, 5, 34, 61, 33, 5, 35, 62, 34, 5, 36, 63, 35, 5, 37, 64, 36, 5, 38, 65, 37, 5, 39, 66, 38, 5, 40, 67, 39, 5, 41, 68, 40, 5, 42, 69, 41, 5, 42, 71, 70, 5, 43, 72, 71, 5, 44, 73, 72, 5, 45, 74, 73, 5, 46, 75, 74, 5, 47, 76, 75, 5, 48, 77, 76, 5, 49, 78, 77, 5, 50, 79, 78, 5, 51, 80, 79, 5, 52, 81, 80, 5, 53, 82, 81, 5, 54, 83, 82, 5, 55, 56, 83, 5, 57, 84, 56, 5, 58, 85, 57, 5, 59, 86, 58, 5, 60, 87, 59, 5, 61, 88, 60, 5, 62, 89, 61, 5, 63, 90, 62, 5, 64, 91, 63, 5, 65, 92, 64, 5, 66, 93, 65, 5, 67, 94, 66, 5, 68, 95, 67, 5, 69, 96, 68, 5, 70, 97, 69, 5, 70, 99, 98, 5, 71, 100, 99, 5, 72, 101, 100, 5, 73, 102, 101, 5, 74, 103, 102, 5, 75, 104, 103, 5, 76, 105, 104, 5, 77, 106, 105, 5, 78, 107, 106, 5, 79, 108, 107, 5, 80, 109, 108, 5, 81, 110, 109, 5, 82, 111, 110, 5, 83, 84, 111, 5, 85, 112, 84, 5, 86, 113, 85, 5, 87, 114, 86, 5, 88, 115, 87, 5, 89, 116, 88, 5, 90, 117, 89, 5, 91, 118, 90, 5, 92, 119, 91, 5, 93, 120, 92, 5, 94, 121, 93, 5, 95, 122, 94, 5, 96, 123, 95, 5, 97, 124, 96, 5, 98, 125, 97, 5, 98, 127, 126, 5, 99, 128, 127, 5, 100, 129, 128, 5, 101, 130, 129, 5, 102, 131, 130, 5, 103, 132, 131, 5, 104, 133, 132, 5, 105, 134, 133, 5, 106, 135, 134, 5, 107, 136, 135, 5, 108, 137, 136, 5, 109, 138, 137, 5, 110, 139, 138, 5, 111, 112, 139, 5, 113, 140, 112, 5, 114, 141, 113, 5, 115, 142, 114, 5, 116, 143, 115, 5, 117, 144, 116, 5, 118, 145, 117, 5, 119, 146, 118, 5, 120, 147, 119, 5, 121, 148, 120, 5, 122, 149, 121, 5, 123, 150, 122, 5, 124, 151, 123, 5, 125, 152, 124, 5, 126, 153, 125, 5, 126, 155, 154, 5, 127, 156, 155, 5, 128, 157, 156, 5, 129, 158, 157, 5, 130, 159, 158, 5, 131, 160, 159, 5, 132, 161, 160, 5, 133, 162, 161, 5, 134, 163, 162, 5, 135, 164, 163, 5, 136, 165, 164, 5, 137, 166, 165, 5, 138, 167, 166, 5, 139, 140, 167, 5, 141, 168, 140, 5, 142, 169, 141, 5, 143, 170, 142, 5, 144, 171, 143, 5, 145, 172, 144, 5, 146, 173, 145, 5, 147, 174, 146, 5, 148, 175, 147, 5, 149, 176, 148, 5, 150, 177, 149, 5, 151, 178, 150, 5, 152, 179, 151, 5, 153, 180, 152, 5, 154, 181, 153, 5, 154, 183, 182, 5, 155, 184, 183, 5, 156, 185, 184, 5, 157, 186, 185, 5, 158, 187, 186, 5, 159, 188, 187, 5, 160, 189, 188, 5, 161, 190, 189, 5, 162, 191, 190, 5, 163, 192, 191, 5, 164, 193, 192, 5, 165, 194, 193, 5, 166, 195, 194, 5, 167, 168, 195, 5, 169, 196, 168, 5, 170, 197, 169, 5, 171, 198, 170, 5, 172, 199, 171, 5, 173, 200, 172, 5, 174, 201, 173, 5, 175, 202, 174, 5, 176, 203, 175, 5, 177, 204, 176, 5, 178, 205, 177, 5, 179, 206, 178, 5, 180, 207, 179, 5, 181, 208, 180, 5, 182, 209, 181, 5, 182, 211, 210, 5, 183, 212, 211, 5, 184, 213, 212, 5, 185, 214, 213, 5, 186, 215, 214, 5, 187, 216, 215, 5, 188, 217, 216, 5, 189, 218, 217, 5, 190, 219, 218, 5, 191, 220, 219, 5, 192, 221, 220, 5, 193, 222, 221, 5, 194, 223, 222, 5, 195, 196, 223, 5, 196, 225, 224, 5, 197, 226, 225, 5, 198, 227, 226, 5, 199, 228, 227, 5, 200, 229, 228, 5, 201, 230, 229, 5, 202, 231, 230, 5, 204, 231, 203, 5, 205, 232, 204, 5, 206, 233, 205, 5, 207, 234, 206, 5, 208, 235, 207, 5, 209, 236, 208, 5, 210, 237, 209, 5, 210, 239, 238, 5, 211, 240, 239, 5, 212, 241, 240, 5, 213, 242, 241, 5, 214, 243, 242, 5, 215, 244, 243, 5, 216, 245, 244, 5, 218, 245, 217, 5, 219, 246, 218, 5, 220, 247, 219, 5, 221, 248, 220, 5, 222, 249, 221, 5, 223, 250, 222, 5, 196, 251, 223, 5, 225, 252, 224, 5, 225, 254, 253, 5, 226, 255, 254, 5, 228, 255, 227, 5, 229, 256, 228, 5, 229, 258, 257, 5, 230, 259, 258, 5, 232, 259, 231, 5, 233, 260, 232, 5, 234, 261, 233, 5, 235, 262, 234, 5, 236, 263, 235, 5, 237, 264, 236, 5, 238, 265, 237, 5, 238, 267, 266, 5, 239, 268, 267, 5, 240, 269, 268, 5, 241, 270, 269, 5, 242, 271, 270, 5, 243, 272, 271, 5, 244, 273, 272, 5, 246, 273, 245, 5, 247, 274, 246, 5, 247, 276, 275, 5, 248, 277, 276, 5, 250, 277, 249, 5, 251, 278, 250, 5, 251, 252, 279, 5, 253, 280, 252, 5, 254, 281, 253, 5, 255, 282, 254, 5, 256, 283, 255, 5, 257, 284, 256, 5, 258, 285, 257, 5, 259, 286, 258, 5, 259, 288, 287, 5, 260, 289, 288, 5, 261, 290, 289, 5, 262, 291, 290, 5, 263, 292, 291, 5, 264, 293, 292, 5, 265, 294, 293, 5, 267, 294, 266, 5, 268, 295, 267, 5, 269, 296, 268, 5, 270, 297, 269, 5, 271, 298, 270, 5, 272, 299, 271, 5, 273, 300, 272, 5, 273, 302, 301, 5, 274, 303, 302, 5, 275, 304, 303, 5, 276, 305, 304, 5, 277, 306, 305, 5, 278, 307, 306, 5, 279, 280, 307, 5, 281, 308, 280, 5, 282, 309, 281, 5, 283, 310, 282, 5, 284, 311, 283, 5, 285, 312, 284, 5, 286, 313, 285, 5, 287, 314, 286, 5, 287, 316, 315, 5, 288, 317, 316, 5, 289, 318, 317, 5, 290, 319, 318, 5, 291, 320, 319, 5, 292, 321, 320, 5, 293, 322, 321, 5, 295, 322, 294, 5, 296, 323, 295, 5, 297, 324, 296, 5, 298, 325, 297, 5, 299, 326, 298, 5, 300, 327, 299, 5, 301, 328, 300, 5, 301, 330, 329, 5, 302, 331, 330, 5, 303, 332, 331, 5, 304, 333, 332, 5, 305, 334, 333, 5, 306, 335, 334, 5, 307, 308, 335, 5, 309, 336, 308, 5, 310, 337, 309, 5, 311, 338, 310, 5, 312, 339, 311, 5, 313, 340, 312, 5, 314, 341, 313, 5, 315, 342, 314, 5, 315, 344, 343, 5, 316, 345, 344, 5, 317, 346, 345, 5, 318, 347, 346, 5, 319, 348, 347, 5, 320, 349, 348, 5, 321, 350, 349, 5, 323, 350, 322, 5, 324, 351, 323, 5, 325, 352, 324, 5, 326, 353, 325, 5, 327, 354, 326, 5, 328, 355, 327, 5, 329, 356, 328, 5, 329, 358, 357, 5, 330, 359, 358, 5, 331, 360, 359, 5, 332, 361, 360, 5, 333, 362, 361, 5, 334, 363, 362, 5, 335, 336, 363, 5, 337, 364, 336, 5, 338, 365, 337, 5, 339, 366, 338, 5, 340, 367, 339, 5, 341, 368, 340, 5, 342, 369, 341, 5, 343, 370, 342, 5, 343, 372, 371, 5, 344, 373, 372, 5, 345, 374, 373, 5, 346, 375, 374, 5, 347, 376, 375, 5, 348, 377, 376, 5, 349, 378, 377, 5, 351, 378, 350, 5, 352, 379, 351, 5, 353, 380, 352, 5, 354, 381, 353, 5, 355, 382, 354, 5, 356, 383, 355, 5, 357, 384, 356, 5, 357, 386, 385, 5, 358, 387, 386, 5, 359, 388, 387, 5, 360, 389, 388, 5, 361, 390, 389, 5, 362, 391, 390, 5, 363, 364, 391, 5, 365, 392, 364, 5, 366, 393, 365, 5, 367, 394, 366, 5, 368, 395, 367, 5, 369, 396, 368, 5, 370, 397, 369, 5, 371, 398, 370, 5, 371, 400, 399, 5, 372, 401, 400, 5, 373, 402, 401, 5, 374, 403, 402, 5, 375, 404, 403, 5, 376, 405, 404, 5, 377, 406, 405, 5, 379, 406, 378, 5, 380, 407, 379, 5, 381, 408, 380, 5, 382, 409, 381, 5, 383, 410, 382, 5, 384, 411, 383, 5, 385, 412, 384, 5, 385, 414, 413, 5, 386, 415, 414, 5, 387, 416, 415, 5, 388, 417, 416, 5, 389, 418, 417, 5, 390, 419, 418, 5, 391, 392, 419, 5, 393, 420, 392, 5, 394, 421, 393, 5, 395, 422, 394, 5, 396, 423, 395, 5, 397, 424, 396, 5, 398, 425, 397, 5, 399, 426, 398, 5, 399, 428, 427, 5, 400, 429, 428, 5, 401, 430, 429, 5, 402, 431, 430, 5, 403, 432, 431, 5, 404, 433, 432, 5, 405, 434, 433, 5, 407, 434, 406, 5, 408, 435, 407, 5, 409, 436, 408, 5, 410, 437, 409, 5, 411, 438, 410, 5, 412, 439, 411, 5, 413, 440, 412, 5, 413, 442, 441, 5, 414, 443, 442, 5, 415, 444, 443, 5, 416, 445, 444, 5, 417, 446, 445, 5, 418, 447, 446, 5, 419, 420, 447, 5, 2, 1, 27, 5, 445, 446, 423, 5, 448, 457, 456, 5, 450, 457, 449, 5, 451, 458, 450, 5, 452, 459, 451, 5, 453, 460, 452, 5, 453, 462, 461, 5, 454, 463, 462, 5, 455, 456, 463, 5, 456, 465, 464, 5, 457, 466, 465, 5, 459, 466, 458, 5, 460, 467, 459, 5, 460, 469, 468, 5, 461, 470, 469, 5, 463, 470, 462, 5, 463, 464, 471, 5, 464, 473, 472, 5, 465, 474, 473, 5, 466, 475, 474, 5, 467, 476, 475, 5, 469, 476, 468, 5, 470, 477, 469, 5, 471, 478, 470, 5, 471, 472, 479, 5, 473, 480, 472, 5, 474, 481, 473, 5, 474, 483, 482, 5, 475, 484, 483, 5, 476, 485, 484, 5, 477, 486, 485, 5, 478, 487, 486, 5, 479, 480, 487, 5, 450, 449, 455, 5, 485, 486, 483, 5, 490, 491, 492, 1, 494, 497, 495, 1, 493, 489, 488, 1, 494, 490, 489, 1, 495, 491, 490, 1, 491, 497, 492, 1, 492, 493, 488, 1, 500, 501, 502, 7, 504, 507, 505, 7, 503, 499, 498, 7, 504, 500, 499, 7, 505, 501, 500, 7, 501, 507, 502, 7, 502, 503, 498, 7, 509, 518, 508, 0, 510, 519, 509, 0, 511, 520, 510, 0, 511, 522, 521, 0, 512, 523, 522, 0, 514, 523, 513, 0, 515, 524, 514, 0, 516, 525, 515, 0, 516, 527, 526, 0, 517, 518, 527, 0, 518, 529, 528, 0, 519, 530, 529, 0, 521, 530, 520, 0, 522, 531, 521, 0, 523, 532, 522, 0, 523, 534, 533, 0, 524, 535, 534, 0, 526, 535, 525, 0, 527, 536, 526, 0, 518, 537, 527, 0, 516, 514, 510, 0, 531, 533, 535, 0, 539, 544, 538, 7, 539, 546, 545, 7, 540, 547, 546, 7, 542, 547, 541, 7, 543, 548, 542, 7, 543, 544, 549, 7, 544, 551, 550, 7, 546, 551, 545, 7, 547, 552, 546, 7, 547, 554, 553, 7, 549, 554, 548, 7, 544, 555, 549, 7, 539, 538, 542, 7, 553, 554, 555, 7, 557, 558, 560, 6, 562, 561, 565, 6, 561, 557, 556, 6, 562, 558, 557, 6, 563, 559, 558, 6, 559, 565, 560, 6, 560, 561, 556, 6, 567, 569, 566, 14, 573, 571, 570, 14, 566, 571, 567, 14, 571, 568, 567, 14, 568, 573, 569, 14, 573, 566, 569, 14, 574, 576, 577, 14, 580, 578, 581, 14, 578, 575, 574, 14, 575, 580, 576, 14, 576, 581, 577, 14, 577, 578, 574, 14, 582, 583, 584, 1, 587, 586, 585, 1, 585, 583, 582, 1, 583, 587, 584, 1, 584, 585, 582, 1, 588, 589, 590, 14, 593, 592, 591, 14, 591, 589, 588, 14, 589, 593, 590, 14, 590, 591, 588, 14, 595, 602, 594, 5, 596, 603, 595, 5, 597, 604, 596, 5, 597, 606, 605, 5, 598, 607, 606, 5, 599, 608, 607, 5, 600, 609, 608, 5, 594, 609, 601, 5, 603, 610, 602, 5, 603, 612, 611, 5, 605, 612, 604, 5, 606, 613, 605, 5, 606, 615, 614, 5, 607, 616, 615, 5, 609, 616, 608, 5, 602, 617, 609, 5, 611, 618, 610, 5, 611, 620, 619, 5, 612, 621, 620, 5, 613, 622, 621, 5, 615, 622, 614, 5, 616, 623, 615, 5, 617, 624, 616, 5, 610, 625, 617, 5, 619, 626, 618, 5, 620, 627, 619, 5, 621, 628, 620, 5, 622, 629, 621, 5, 623, 630, 622, 5, 624, 631, 623, 5, 624, 633, 632, 5, 625, 626, 633, 5, 596, 595, 600, 5, 631, 632, 629, 5, 638, 636, 635, 1, 641, 643, 640, 1, 635, 639, 634, 1, 636, 640, 635, 1, 637, 641, 636, 1, 637, 643, 642, 1, 638, 639, 643, 1, 648, 646, 645, 7, 651, 653, 650, 7, 645, 649, 644, 7, 646, 650, 645, 7, 647, 651, 646, 7, 647, 653, 652, 7, 648, 649, 653, 7, 655, 664, 654, 0, 656, 665, 655, 0, 657, 666, 656, 0, 657, 668, 667, 0, 658, 669, 668, 0, 660, 669, 659, 0, 661, 670, 660, 0, 662, 671, 661, 0, 662, 673, 672, 0, 663, 664, 673, 0, 664, 675, 674, 0, 665, 676, 675, 0, 667, 676, 666, 0, 668, 677, 667, 0, 669, 678, 668, 0, 669, 680, 679, 0, 670, 681, 680, 0, 672, 681, 671, 0, 673, 682, 672, 0, 664, 683, 673, 0, 662, 660, 656, 0, 677, 679, 681, 0, 685, 690, 684, 7, 686, 691, 685, 7, 686, 693, 692, 7, 688, 693, 687, 7, 688, 695, 694, 7, 689, 690, 695, 7, 690, 697, 696, 7, 692, 697, 691, 7, 693, 698, 692, 7, 693, 700, 699, 7, 695, 700, 694, 7, 690, 701, 695, 7, 685, 684, 688, 7, 699, 700, 701, 7, 706, 704, 703, 6, 711, 708, 709, 6, 703, 707, 702, 6, 704, 708, 703, 6, 705, 709, 704, 6, 705, 711, 710, 6, 706, 707, 711, 6, 715, 713, 712, 14, 719, 717, 718, 14, 712, 717, 716, 14, 714, 717, 713, 14, 714, 719, 718, 14, 712, 719, 715, 14, 720, 722, 721, 14, 724, 726, 727, 14, 721, 724, 720, 14, 721, 726, 725, 14, 722, 727, 726, 14, 723, 724, 727, 14, 728, 730, 729, 1, 733, 731, 732, 1, 729, 731, 728, 1, 729, 733, 732, 1, 730, 731, 733, 1, 734, 736, 735, 14, 739, 737, 738, 14, 735, 737, 734, 14, 735, 739, 738, 14, 736, 737, 739, 14, 741, 752, 740, 5, 742, 753, 741, 5, 742, 755, 754, 5, 743, 756, 755, 5, 744, 757, 756, 5, 745, 758, 757, 5, 747, 758, 746, 5, 748, 759, 747, 5, 749, 760, 748, 5, 750, 761, 749, 5, 750, 763, 762, 5, 751, 752, 763, 5, 752, 765, 764, 5, 753, 766, 765, 5, 754, 767, 766, 5, 755, 768, 767, 5, 756, 769, 768, 5, 757, 770, 769, 5, 759, 770, 758, 5, 760, 771, 759, 5, 761, 772, 760, 5, 762, 773, 761, 5, 763, 774, 762, 5, 752, 775, 763, 5, 765, 776, 764, 5, 766, 777, 765, 5, 767, 778, 766, 5, 768, 779, 767, 5, 769, 780, 768, 5, 769, 782, 781, 5, 771, 782, 770, 5, 771, 784, 783, 5, 772, 785, 784, 5, 773, 786, 785, 5, 774, 787, 786, 5, 775, 776, 787, 5, 777, 788, 776, 5, 778, 789, 777, 5, 779, 790, 778, 5, 780, 791, 779, 5, 781, 792, 780, 5, 782, 793, 781, 5, 782, 795, 794, 5, 783, 796, 795, 5, 784, 797, 796, 5, 785, 798, 797, 5, 786, 799, 798, 5, 787, 788, 799, 5, 789, 800, 788, 5, 790, 801, 789, 5, 791, 802, 790, 5, 792, 803, 791, 5, 793, 804, 792, 5, 793, 806, 805, 5, 795, 806, 794, 5, 795, 808, 807, 5, 796, 809, 808, 5, 797, 810, 809, 5, 798, 811, 810, 5, 799, 800, 811, 5, 742, 741, 744, 5, 810, 811, 807, 5, 1, 29, 28, 5, 2, 30, 29, 5, 3, 31, 30, 5, 4, 32, 31, 5, 5, 33, 32, 5, 6, 34, 33, 5, 7, 35, 34, 5, 8, 36, 35, 5, 9, 37, 36, 5, 10, 38, 37, 5, 11, 39, 38, 5, 12, 40, 39, 5, 13, 41, 40, 5, 14, 42, 41, 5, 14, 15, 43, 5, 15, 16, 44, 5, 16, 17, 45, 5, 17, 18, 46, 5, 18, 19, 47, 5, 19, 20, 48, 5, 20, 21, 49, 5, 21, 22, 50, 5, 22, 23, 51, 5, 23, 24, 52, 5, 24, 25, 53, 5, 25, 26, 54, 5, 26, 27, 55, 5, 27, 0, 28, 5, 29, 57, 56, 5, 30, 58, 57, 5, 31, 59, 58, 5, 32, 60, 59, 5, 33, 61, 60, 5, 34, 62, 61, 5, 35, 63, 62, 5, 36, 64, 63, 5, 37, 65, 64, 5, 38, 66, 65, 5, 39, 67, 66, 5, 40, 68, 67, 5, 41, 69, 68, 5, 42, 70, 69, 5, 42, 43, 71, 5, 43, 44, 72, 5, 44, 45, 73, 5, 45, 46, 74, 5, 46, 47, 75, 5, 47, 48, 76, 5, 48, 49, 77, 5, 49, 50, 78, 5, 50, 51, 79, 5, 51, 52, 80, 5, 52, 53, 81, 5, 53, 54, 82, 5, 54, 55, 83, 5, 55, 28, 56, 5, 57, 85, 84, 5, 58, 86, 85, 5, 59, 87, 86, 5, 60, 88, 87, 5, 61, 89, 88, 5, 62, 90, 89, 5, 63, 91, 90, 5, 64, 92, 91, 5, 65, 93, 92, 5, 66, 94, 93, 5, 67, 95, 94, 5, 68, 96, 95, 5, 69, 97, 96, 5, 70, 98, 97, 5, 70, 71, 99, 5, 71, 72, 100, 5, 72, 73, 101, 5, 73, 74, 102, 5, 74, 75, 103, 5, 75, 76, 104, 5, 76, 77, 105, 5, 77, 78, 106, 5, 78, 79, 107, 5, 79, 80, 108, 5, 80, 81, 109, 5, 81, 82, 110, 5, 82, 83, 111, 5, 83, 56, 84, 5, 85, 113, 112, 5, 86, 114, 113, 5, 87, 115, 114, 5, 88, 116, 115, 5, 89, 117, 116, 5, 90, 118, 117, 5, 91, 119, 118, 5, 92, 120, 119, 5, 93, 121, 120, 5, 94, 122, 121, 5, 95, 123, 122, 5, 96, 124, 123, 5, 97, 125, 124, 5, 98, 126, 125, 5, 98, 99, 127, 5, 99, 100, 128, 5, 100, 101, 129, 5, 101, 102, 130, 5, 102, 103, 131, 5, 103, 104, 132, 5, 104, 105, 133, 5, 105, 106, 134, 5, 106, 107, 135, 5, 107, 108, 136, 5, 108, 109, 137, 5, 109, 110, 138, 5, 110, 111, 139, 5, 111, 84, 112, 5, 113, 141, 140, 5, 114, 142, 141, 5, 115, 143, 142, 5, 116, 144, 143, 5, 117, 145, 144, 5, 118, 146, 145, 5, 119, 147, 146, 5, 120, 148, 147, 5, 121, 149, 148, 5, 122, 150, 149, 5, 123, 151, 150, 5, 124, 152, 151, 5, 125, 153, 152, 5, 126, 154, 153, 5, 126, 127, 155, 5, 127, 128, 156, 5, 128, 129, 157, 5, 129, 130, 158, 5, 130, 131, 159, 5, 131, 132, 160, 5, 132, 133, 161, 5, 133, 134, 162, 5, 134, 135, 163, 5, 135, 136, 164, 5, 136, 137, 165, 5, 137, 138, 166, 5, 138, 139, 167, 5, 139, 112, 140, 5, 141, 169, 168, 5, 142, 170, 169, 5, 143, 171, 170, 5, 144, 172, 171, 5, 145, 173, 172, 5, 146, 174, 173, 5, 147, 175, 174, 5, 148, 176, 175, 5, 149, 177, 176, 5, 150, 178, 177, 5, 151, 179, 178, 5, 152, 180, 179, 5, 153, 181, 180, 5, 154, 182, 181, 5, 154, 155, 183, 5, 155, 156, 184, 5, 156, 157, 185, 5, 157, 158, 186, 5, 158, 159, 187, 5, 159, 160, 188, 5, 160, 161, 189, 5, 161, 162, 190, 5, 162, 163, 191, 5, 163, 164, 192, 5, 164, 165, 193, 5, 165, 166, 194, 5, 166, 167, 195, 5, 167, 140, 168, 5, 169, 197, 196, 5, 170, 198, 197, 5, 171, 199, 198, 5, 172, 200, 199, 5, 173, 201, 200, 5, 174, 202, 201, 5, 175, 203, 202, 5, 176, 204, 203, 5, 177, 205, 204, 5, 178, 206, 205, 5, 179, 207, 206, 5, 180, 208, 207, 5, 181, 209, 208, 5, 182, 210, 209, 5, 182, 183, 211, 5, 183, 184, 212, 5, 184, 185, 213, 5, 185, 186, 214, 5, 186, 187, 215, 5, 187, 188, 216, 5, 188, 189, 217, 5, 189, 190, 218, 5, 190, 191, 219, 5, 191, 192, 220, 5, 192, 193, 221, 5, 193, 194, 222, 5, 194, 195, 223, 5, 195, 168, 196, 5, 196, 197, 225, 5, 197, 198, 226, 5, 198, 199, 227, 5, 199, 200, 228, 5, 200, 201, 229, 5, 201, 202, 230, 5, 202, 203, 231, 5, 204, 232, 231, 5, 205, 233, 232, 5, 206, 234, 233, 5, 207, 235, 234, 5, 208, 236, 235, 5, 209, 237, 236, 5, 210, 238, 237, 5, 210, 211, 239, 5, 211, 212, 240, 5, 212, 213, 241, 5, 213, 214, 242, 5, 214, 215, 243, 5, 215, 216, 244, 5, 216, 217, 245, 5, 218, 246, 245, 5, 219, 247, 246, 5, 220, 248, 247, 5, 221, 249, 248, 5, 222, 250, 249, 5, 223, 251, 250, 5, 196, 224, 251, 5, 225, 253, 252, 5, 225, 226, 254, 5, 226, 227, 255, 5, 228, 256, 255, 5, 229, 257, 256, 5, 229, 230, 258, 5, 230, 231, 259, 5, 232, 260, 259, 5, 233, 261, 260, 5, 234, 262, 261, 5, 235, 263, 262, 5, 236, 264, 263, 5, 237, 265, 264, 5, 238, 266, 265, 5, 238, 239, 267, 5, 239, 240, 268, 5, 240, 241, 269, 5, 241, 242, 270, 5, 242, 243, 271, 5, 243, 244, 272, 5, 244, 245, 273, 5, 246, 274, 273, 5, 247, 275, 274, 5, 247, 248, 276, 5, 248, 249, 277, 5, 250, 278, 277, 5, 251, 279, 278, 5, 251, 224, 252, 5, 253, 281, 280, 5, 254, 282, 281, 5, 255, 283, 282, 5, 256, 284, 283, 5, 257, 285, 284, 5, 258, 286, 285, 5, 259, 287, 286, 5, 259, 260, 288, 5, 260, 261, 289, 5, 261, 262, 290, 5, 262, 263, 291, 5, 263, 264, 292, 5, 264, 265, 293, 5, 265, 266, 294, 5, 267, 295, 294, 5, 268, 296, 295, 5, 269, 297, 296, 5, 270, 298, 297, 5, 271, 299, 298, 5, 272, 300, 299, 5, 273, 301, 300, 5, 273, 274, 302, 5, 274, 275, 303, 5, 275, 276, 304, 5, 276, 277, 305, 5, 277, 278, 306, 5, 278, 279, 307, 5, 279, 252, 280, 5, 281, 309, 308, 5, 282, 310, 309, 5, 283, 311, 310, 5, 284, 312, 311, 5, 285, 313, 312, 5, 286, 314, 313, 5, 287, 315, 314, 5, 287, 288, 316, 5, 288, 289, 317, 5, 289, 290, 318, 5, 290, 291, 319, 5, 291, 292, 320, 5, 292, 293, 321, 5, 293, 294, 322, 5, 295, 323, 322, 5, 296, 324, 323, 5, 297, 325, 324, 5, 298, 326, 325, 5, 299, 327, 326, 5, 300, 328, 327, 5, 301, 329, 328, 5, 301, 302, 330, 5, 302, 303, 331, 5, 303, 304, 332, 5, 304, 305, 333, 5, 305, 306, 334, 5, 306, 307, 335, 5, 307, 280, 308, 5, 309, 337, 336, 5, 310, 338, 337, 5, 311, 339, 338, 5, 312, 340, 339, 5, 313, 341, 340, 5, 314, 342, 341, 5, 315, 343, 342, 5, 315, 316, 344, 5, 316, 317, 345, 5, 317, 318, 346, 5, 318, 319, 347, 5, 319, 320, 348, 5, 320, 321, 349, 5, 321, 322, 350, 5, 323, 351, 350, 5, 324, 352, 351, 5, 325, 353, 352, 5, 326, 354, 353, 5, 327, 355, 354, 5, 328, 356, 355, 5, 329, 357, 356, 5, 329, 330, 358, 5, 330, 331, 359, 5, 331, 332, 360, 5, 332, 333, 361, 5, 333, 334, 362, 5, 334, 335, 363, 5, 335, 308, 336, 5, 337, 365, 364, 5, 338, 366, 365, 5, 339, 367, 366, 5, 340, 368, 367, 5, 341, 369, 368, 5, 342, 370, 369, 5, 343, 371, 370, 5, 343, 344, 372, 5, 344, 345, 373, 5, 345, 346, 374, 5, 346, 347, 375, 5, 347, 348, 376, 5, 348, 349, 377, 5, 349, 350, 378, 5, 351, 379, 378, 5, 352, 380, 379, 5, 353, 381, 380, 5, 354, 382, 381, 5, 355, 383, 382, 5, 356, 384, 383, 5, 357, 385, 384, 5, 357, 358, 386, 5, 358, 359, 387, 5, 359, 360, 388, 5, 360, 361, 389, 5, 361, 362, 390, 5, 362, 363, 391, 5, 363, 336, 364, 5, 365, 393, 392, 5, 366, 394, 393, 5, 367, 395, 394, 5, 368, 396, 395, 5, 369, 397, 396, 5, 370, 398, 397, 5, 371, 399, 398, 5, 371, 372, 400, 5, 372, 373, 401, 5, 373, 374, 402, 5, 374, 375, 403, 5, 375, 376, 404, 5, 376, 377, 405, 5, 377, 378, 406, 5, 379, 407, 406, 5, 380, 408, 407, 5, 381, 409, 408, 5, 382, 410, 409, 5, 383, 411, 410, 5, 384, 412, 411, 5, 385, 413, 412, 5, 385, 386, 414, 5, 386, 387, 415, 5, 387, 388, 416, 5, 388, 389, 417, 5, 389, 390, 418, 5, 390, 391, 419, 5, 391, 364, 392, 5, 393, 421, 420, 5, 394, 422, 421, 5, 395, 423, 422, 5, 396, 424, 423, 5, 397, 425, 424, 5, 398, 426, 425, 5, 399, 427, 426, 5, 399, 400, 428, 5, 400, 401, 429, 5, 401, 402, 430, 5, 402, 403, 431, 5, 403, 404, 432, 5, 404, 405, 433, 5, 405, 406, 434, 5, 407, 435, 434, 5, 408, 436, 435, 5, 409, 437, 436, 5, 410, 438, 437, 5, 411, 439, 438, 5, 412, 440, 439, 5, 413, 441, 440, 5, 413, 414, 442, 5, 414, 415, 443, 5, 415, 416, 444, 5, 416, 417, 445, 5, 417, 418, 446, 5, 418, 419, 447, 5, 419, 392, 420, 5, 0, 27, 1, 5, 27, 26, 2, 5, 26, 25, 3, 5, 25, 24, 4, 5, 24, 23, 4, 5, 23, 22, 5, 5, 4, 23, 5, 5, 22, 21, 6, 5, 21, 20, 7, 5, 6, 21, 7, 5, 20, 19, 9, 5, 19, 18, 10, 5, 18, 17, 11, 5, 17, 16, 12, 5, 16, 15, 13, 5, 15, 14, 13, 5, 13, 12, 16, 5, 12, 11, 17, 5, 11, 10, 18, 5, 10, 9, 19, 5, 9, 8, 20, 5, 8, 7, 20, 5, 6, 5, 22, 5, 4, 3, 25, 5, 3, 2, 26, 5, 447, 420, 421, 5, 421, 422, 447, 5, 422, 423, 446, 5, 447, 422, 446, 5, 423, 424, 444, 5, 424, 425, 443, 5, 425, 426, 443, 5, 426, 427, 442, 5, 443, 426, 442, 5, 427, 428, 440, 5, 428, 429, 439, 5, 429, 430, 439, 5, 430, 431, 438, 5, 439, 430, 438, 5, 431, 432, 436, 5, 432, 433, 435, 5, 433, 434, 435, 5, 435, 436, 432, 5, 436, 437, 431, 5, 437, 438, 431, 5, 439, 440, 428, 5, 440, 441, 427, 5, 441, 442, 427, 5, 443, 444, 424, 5, 444, 445, 423, 5, 448, 449, 457, 5, 450, 458, 457, 5, 451, 459, 458, 5, 452, 460, 459, 5, 453, 461, 460, 5, 453, 454, 462, 5, 454, 455, 463, 5, 455, 448, 456, 5, 456, 457, 465, 5, 457, 458, 466, 5, 459, 467, 466, 5, 460, 468, 467, 5, 460, 461, 469, 5, 461, 462, 470, 5, 463, 471, 470, 5, 463, 456, 464, 5, 464, 465, 473, 5, 465, 466, 474, 5, 466, 467, 475, 5, 467, 468, 476, 5, 469, 477, 476, 5, 470, 478, 477, 5, 471, 479, 478, 5, 471, 464, 472, 5, 473, 481, 480, 5, 474, 482, 481, 5, 474, 475, 483, 5, 475, 476, 484, 5, 476, 477, 485, 5, 477, 478, 486, 5, 478, 479, 487, 5, 479, 472, 480, 5, 448, 455, 449, 5, 455, 454, 450, 5, 454, 453, 450, 5, 453, 452, 451, 5, 450, 453, 451, 5, 487, 480, 481, 5, 481, 482, 487, 5, 482, 483, 486, 5, 487, 482, 486, 5, 483, 484, 485, 5, 492, 488, 489, 1, 489, 490, 492, 1, 493, 497, 494, 1, 497, 496, 495, 1, 493, 494, 489, 1, 494, 495, 490, 1, 495, 496, 491, 1, 491, 496, 497, 1, 492, 497, 493, 1, 502, 498, 499, 7, 499, 500, 502, 7, 503, 507, 504, 7, 507, 506, 505, 7, 503, 504, 499, 7, 504, 505, 500, 7, 505, 506, 501, 7, 501, 506, 507, 7, 502, 507, 503, 7, 509, 519, 518, 0, 510, 520, 519, 0, 511, 521, 520, 0, 511, 512, 522, 0, 512, 513, 523, 0, 514, 524, 523, 0, 515, 525, 524, 0, 516, 526, 525, 0, 516, 517, 527, 0, 517, 508, 518, 0, 518, 519, 529, 0, 519, 520, 530, 0, 521, 531, 530, 0, 522, 532, 531, 0, 523, 533, 532, 0, 523, 524, 534, 0, 524, 525, 535, 0, 526, 536, 535, 0, 527, 537, 536, 0, 518, 528, 537, 0, 508, 517, 516, 0, 516, 515, 514, 0, 514, 513, 512, 0, 512, 511, 514, 0, 511, 510, 514, 0, 510, 509, 508, 0, 508, 516, 510, 0, 537, 528, 529, 0, 529, 530, 537, 0, 530, 531, 537, 0, 531, 532, 533, 0, 533, 534, 535, 0, 535, 536, 531, 0, 536, 537, 531, 0, 539, 545, 544, 7, 539, 540, 546, 7, 540, 541, 547, 7, 542, 548, 547, 7, 543, 549, 548, 7, 543, 538, 544, 7, 544, 545, 551, 7, 546, 552, 551, 7, 547, 553, 552, 7, 547, 548, 554, 7, 549, 555, 554, 7, 544, 550, 555, 7, 538, 543, 542, 7, 542, 541, 540, 7, 540, 539, 542, 7, 555, 550, 551, 7, 551, 552, 555, 7, 552, 553, 555, 7, 560, 556, 557, 6, 558, 559, 560, 6, 565, 564, 563, 6, 563, 562, 565, 6, 561, 562, 557, 6, 562, 563, 558, 6, 563, 564, 559, 6, 559, 564, 565, 6, 560, 565, 561, 6, 567, 568, 569, 14, 573, 572, 571, 14, 566, 570, 571, 14, 571, 572, 568, 14, 568, 572, 573, 14, 573, 570, 566, 14, 574, 575, 576, 14, 580, 579, 578, 14, 578, 579, 575, 14, 575, 579, 580, 14, 576, 580, 581, 14, 577, 581, 578, 14, 585, 586, 583, 1, 583, 586, 587, 1, 584, 587, 585, 1, 591, 592, 589, 14, 589, 592, 593, 14, 590, 593, 591, 14, 595, 603, 602, 5, 596, 604, 603, 5, 597, 605, 604, 5, 597, 598, 606, 5, 598, 599, 607, 5, 599, 600, 608, 5, 600, 601, 609, 5, 594, 602, 609, 5, 603, 611, 610, 5, 603, 604, 612, 5, 605, 613, 612, 5, 606, 614, 613, 5, 606, 607, 615, 5, 607, 608, 616, 5, 609, 617, 616, 5, 602, 610, 617, 5, 611, 619, 618, 5, 611, 612, 620, 5, 612, 613, 621, 5, 613, 614, 622, 5, 615, 623, 622, 5, 616, 624, 623, 5, 617, 625, 624, 5, 610, 618, 625, 5, 619, 627, 626, 5, 620, 628, 627, 5, 621, 629, 628, 5, 622, 630, 629, 5, 623, 631, 630, 5, 624, 632, 631, 5, 624, 625, 633, 5, 625, 618, 626, 5, 594, 601, 595, 5, 601, 600, 595, 5, 600, 599, 597, 5, 599, 598, 597, 5, 597, 596, 600, 5, 633, 626, 627, 5, 627, 628, 633, 5, 628, 629, 632, 5, 633, 628, 632, 5, 629, 630, 631, 5, 635, 634, 638, 1, 638, 637, 636, 1, 642, 643, 641, 1, 643, 639, 640, 1, 635, 640, 639, 1, 636, 641, 640, 1, 637, 642, 641, 1, 637, 638, 643, 1, 638, 634, 639, 1, 645, 644, 648, 7, 648, 647, 646, 7, 652, 653, 651, 7, 653, 649, 650, 7, 645, 650, 649, 7, 646, 651, 650, 7, 647, 652, 651, 7, 647, 648, 653, 7, 648, 644, 649, 7, 655, 665, 664, 0, 656, 666, 665, 0, 657, 667, 666, 0, 657, 658, 668, 0, 658, 659, 669, 0, 660, 670, 669, 0, 661, 671, 670, 0, 662, 672, 671, 0, 662, 663, 673, 0, 663, 654, 664, 0, 664, 665, 675, 0, 665, 666, 676, 0, 667, 677, 676, 0, 668, 678, 677, 0, 669, 679, 678, 0, 669, 670, 680, 0, 670, 671, 681, 0, 672, 682, 681, 0, 673, 683, 682, 0, 664, 674, 683, 0, 654, 663, 662, 0, 662, 661, 660, 0, 660, 659, 658, 0, 658, 657, 660, 0, 657, 656, 660, 0, 656, 655, 654, 0, 654, 662, 656, 0, 683, 674, 675, 0, 675, 676, 683, 0, 676, 677, 683, 0, 677, 678, 679, 0, 679, 680, 681, 0, 681, 682, 677, 0, 682, 683, 677, 0, 685, 691, 690, 7, 686, 692, 691, 7, 686, 687, 693, 7, 688, 694, 693, 7, 688, 689, 695, 7, 689, 684, 690, 7, 690, 691, 697, 7, 692, 698, 697, 7, 693, 699, 698, 7, 693, 694, 700, 7, 695, 701, 700, 7, 690, 696, 701, 7, 684, 689, 688, 7, 688, 687, 686, 7, 686, 685, 688, 7, 701, 696, 697, 7, 697, 698, 701, 7, 698, 699, 701, 7, 703, 702, 706, 6, 706, 705, 704, 6, 711, 707, 708, 6, 709, 710, 711, 6, 703, 708, 707, 6, 704, 709, 708, 6, 705, 710, 709, 6, 705, 706, 711, 6, 706, 702, 707, 6, 715, 714, 713, 14, 719, 716, 717, 14, 712, 713, 717, 14, 714, 718, 717, 14, 714, 715, 719, 14, 712, 716, 719, 14, 720, 723, 722, 14, 724, 725, 726, 14, 721, 725, 724, 14, 721, 722, 726, 14, 722, 723, 727, 14, 723, 720, 724, 14, 729, 732, 731, 1, 729, 730, 733, 1, 730, 728, 731, 1, 735, 738, 737, 14, 735, 736, 739, 14, 736, 734, 737, 14, 741, 753, 752, 5, 742, 754, 753, 5, 742, 743, 755, 5, 743, 744, 756, 5, 744, 745, 757, 5, 745, 746, 758, 5, 747, 759, 758, 5, 748, 760, 759, 5, 749, 761, 760, 5, 750, 762, 761, 5, 750, 751, 763, 5, 751, 740, 752, 5, 752, 753, 765, 5, 753, 754, 766, 5, 754, 755, 767, 5, 755, 756, 768, 5, 756, 757, 769, 5, 757, 758, 770, 5, 759, 771, 770, 5, 760, 772, 771, 5, 761, 773, 772, 5, 762, 774, 773, 5, 763, 775, 774, 5, 752, 764, 775, 5, 765, 777, 776, 5, 766, 778, 777, 5, 767, 779, 778, 5, 768, 780, 779, 5, 769, 781, 780, 5, 769, 770, 782, 5, 771, 783, 782, 5, 771, 772, 784, 5, 772, 773, 785, 5, 773, 774, 786, 5, 774, 775, 787, 5, 775, 764, 776, 5, 777, 789, 788, 5, 778, 790, 789, 5, 779, 791, 790, 5, 780, 792, 791, 5, 781, 793, 792, 5, 782, 794, 793, 5, 782, 783, 795, 5, 783, 784, 796, 5, 784, 785, 797, 5, 785, 786, 798, 5, 786, 787, 799, 5, 787, 776, 788, 5, 789, 801, 800, 5, 790, 802, 801, 5, 791, 803, 802, 5, 792, 804, 803, 5, 793, 805, 804, 5, 793, 794, 806, 5, 795, 807, 806, 5, 795, 796, 808, 5, 796, 797, 809, 5, 797, 798, 810, 5, 798, 799, 811, 5, 799, 788, 800, 5, 740, 751, 747, 5, 751, 750, 748, 5, 750, 749, 748, 5, 748, 747, 751, 5, 747, 746, 740, 5, 746, 745, 740, 5, 745, 744, 741, 5, 740, 745, 741, 5, 744, 743, 742, 5, 811, 800, 807, 5, 800, 801, 806, 5, 807, 800, 806, 5, 801, 802, 805, 5, 802, 803, 804, 5, 805, 802, 804, 5, 805, 806, 801, 5, 807, 808, 810, 5, 808, 809, 810, 5]], "hair0": [[0, -6.5, 1.6, 1.32, -6.5, 1.44, 2.55, -6.5, 0.98, 3.61, -6.5, 0.25, 4.42, -6.5, -0.7, 4.93, -6.5, -1.81, 5.1, -6.5, -3, 4.93, -6.5, -4.19, 4.42, -6.5, -5.3, 3.61, -6.5, -6.25, 2.55, -6.5, -6.98, 1.32, -6.5, -7.44, 0, -6.5, -7.6, -1.32, -6.5, -7.44, -2.55, -6.5, -6.98, -3.61, -6.5, -6.25, -4.42, -6.5, -5.3, -4.93, -6.5, -4.19, -5.1, -6.5, -3, -4.93, -6.5, -1.81, -4.42, -6.5, -0.7, -3.61, -6.5, 0.25, -2.55, -6.5, 0.98, -1.32, -6.5, 1.44, 0, -3, 2.91, 1.87, -3, 2.71, 3.61, -3, 2.12, 5.11, -3, 1.18, 6.25, -3, -0.05, 6.97, -3, -1.47, 7.22, -3, -3, 6.97, -3, -4.53, 6.25, -3, -5.95, 5.11, -3, -7.18, 3.61, -3, -8.12, 1.87, -3, -8.71, 0, -3, -8.91, -1.87, -3, -8.71, -3.61, -3, -8.12, -5.11, -3, -7.18, -6.25, -3, -5.95, -6.97, -3, -4.53, -7.22, -3, -3, -6.97, -3, -1.47, -6.25, -3, -0.05, -5.11, -3, 1.18, -3.61, -3, 2.12, -1.87, -3, 2.71, 0, 2, 6.61, 2.05, 2, 6.34, 3.96, 2, 5.56, 5.6, 2, 4.32, 6.86, 2, 2.7, 7.65, 2, 0.82, 7.92, 2, -1.2, 7.65, 2, -3.22, 6.86, 2, -5.11, 5.6, 2, -6.72, 3.96, 2, -7.96, 2.05, 2, -8.74, 0, 2, -9.01, -2.05, 2, -8.74, -3.96, 2, -7.96, -5.6, 2, -6.72, -6.86, 2, -5.11, -7.65, 2, -3.22, -7.92, 2, -1.2, -7.65, 2, 0.82, -6.86, 2, 2.7, -5.6, 2, 4.32, -3.96, 2, 5.56, -2.05, 2, 6.34, 0, 5, 8.45, 2.1, 5, 8.15, 4.06, 5, 7.27, 5.74, 5, 5.86, 7.03, 5, 4.03, 7.84, 5, 1.91, 8.12, 5, -0.38, 7.84, 5, -2.67, 7.03, 5, -4.8, 5.74, 5, -6.62, 4.06, 5, -8.03, 2.1, 5, -8.91, 0, 5, -9.21, -2.1, 5, -8.91, -4.06, 5, -8.03, -5.74, 5, -6.62, -7.03, 5, -4.8, -7.84, 5, -2.67, -8.12, 5, -0.38, -7.84, 5, 1.91, -7.03, 5, 4.03, -5.74, 5, 5.86, -4.06, 5, 7.27, -2.1, 5, 8.15, 0, 8.5, 7.41, 1.93, 8.5, 7.14, 3.73, 8.5, 6.33, 5.28, 8.5, 5.06, 6.46, 8.5, 3.39, 7.21, 8.5, 1.46, 7.46, 8.5, -0.62, 7.21, 8.5, -2.7, 6.46, 8.5, -4.64, 5.28, 8.5, -6.3, 3.73, 8.5, -7.57, 1.93, 8.5, -8.38, 0, 8.5, -8.65, -1.93, 8.5, -8.38, -3.73, 8.5, -7.57, -5.28, 8.5, -6.3, -6.46, 8.5, -4.64, -7.21, 8.5, -2.7, -7.46, 8.5, -0.62, -7.21, 8.5, 1.46, -6.46, 8.5, 3.39, -5.28, 8.5, 5.06, -3.73, 8.5, 6.33, -1.93, 8.5, 7.14, 0, 10.8, 6.1, 1.5, 10.8, 5.86, 2.9, 10.8, 5.18, 4.1, 10.8, 4.08, 5.02, 10.8, 2.65, 5.6, 10.8, 0.99, 5.8, 10.8, -0.8, 5.6, 10.8, -2.59, 5.02, 10.8, -4.25, 4.1, 10.8, -5.68, 2.9, 10.8, -6.78, 1.5, 10.8, -7.46, 0, 10.8, -7.7, -1.5, 10.8, -7.46, -2.9, 10.8, -6.78, -4.1, 10.8, -5.68, -5.02, 10.8, -4.25, -5.6, 10.8, -2.59, -5.8, 10.8, -0.8, -5.6, 10.8, 0.99, -5.02, 10.8, 2.65, -4.1, 10.8, 4.08, -2.9, 10.8, 5.18, -1.5, 10.8, 5.86, 0, 12.1, 3.9, 1.01, 12.1, 3.74, 1.96, 12.1, 3.28, 2.77, 12.1, 2.55, 3.39, 12.1, 1.59, 3.79, 12.1, 0.48, 3.92, 12.1, -0.72, 3.79, 12.1, -1.92, 3.39, 12.1, -3.03, 2.77, 12.1, -3.99, 1.96, 12.1, -4.72, 1.01, 12.1, -5.18, 0, 12.1, -5.34, -1.01, 12.1, -5.18, -1.96, 12.1, -4.72, -2.77, 12.1, -3.99, -3.39, 12.1, -3.03, -3.79, 12.1, -1.92, -3.92, 12.1, -0.72, -3.79, 12.1, 0.48, -3.39, 12.1, 1.59, -2.77, 12.1, 2.55, -1.96, 12.1, 3.28, -1.01, 12.1, 3.74, 0, 12.69, 1.5, 0.26, 12.69, 1.45, 0.5, 12.69, 1.3, 0.71, 12.69, 1.06, 0.87, 12.69, 0.75, 0.97, 12.69, 0.39, 1, 12.69, 0, 0.97, 12.69, -0.39, 0.87, 12.69, -0.75, 0.71, 12.69, -1.06, 0.5, 12.69, -1.3, 0.26, 12.69, -1.45, 0, 12.69, -1.5, -0.26, 12.69, -1.45, -0.5, 12.69, -1.3, -0.71, 12.69, -1.06, -0.87, 12.69, -0.75, -0.97, 12.69, -0.39, -1, 12.69, -0, -0.97, 12.69, 0.39, -0.87, 12.69, 0.75, -0.71, 12.69, 1.06, -0.5, 12.69, 1.3, -0.26, 12.69, 1.45, -2.3, 6.1, 8.6, -2.11, 6.1, 8.49, -2.07, 6.1, 8.23, -2.2, 6.1, 8.03, -2.4, 6.1, 8.03, -2.53, 6.1, 8.23, -2.49, 6.1, 8.49, 0, 7.5, 9.24, 1.39, 7.5, 8.58, 1.74, 7.5, 7.1, 0.77, 7.5, 5.91, -0.77, 7.5, 5.91, -1.74, 7.5, 7.1, -1.39, 7.5, 8.58, 1.3, 9.8, 8.38, 2.79, 9.8, 7.75, 3.15, 9.8, 6.33, 2.12, 9.8, 5.19, 0.48, 9.8, 5.19, -0.55, 9.8, 6.33, -0.19, 9.8, 7.75, 1, 12.1, 4.7, 2.09, 12.1, 4.17, 2.36, 12.1, 2.99, 1.61, 12.1, 2.04, 0.39, 12.1, 2.04, -0.36, 12.1, 2.99, -0.09, 12.1, 4.17, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -0.58, 7.68, 8.39, -0.39, 7.68, 8.28, -0.34, 7.68, 8.03, -0.47, 7.68, 7.82, -0.68, 7.68, 7.82, -0.81, 7.68, 8.03, -0.77, 7.68, 8.28, 2.1, 9.08, 9.04, 3.49, 9.08, 8.38, 3.83, 9.08, 6.9, 2.87, 9.08, 5.71, 1.32, 9.08, 5.71, 0.36, 9.08, 6.9, 0.7, 9.08, 8.38, 2.6, 9.8, 8.21, 4.08, 9.8, 7.58, 4.45, 9.8, 6.16, 3.42, 9.8, 5.02, 1.77, 9.8, 5.02, 0.74, 9.8, 6.16, 1.11, 9.8, 7.58, 1.67, 12.1, 4.62, 2.76, 12.1, 4.09, 3.03, 12.1, 2.91, 2.28, 12.1, 1.96, 1.06, 12.1, 1.96, 0.3, 12.1, 2.91, 0.57, 12.1, 4.09, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 1.06, 6.09, 7.78, 1.25, 6.09, 7.67, 1.29, 6.09, 7.41, 1.16, 6.09, 7.21, 0.95, 6.09, 7.21, 0.82, 6.09, 7.41, 0.87, 6.09, 7.67, 4.01, 7.49, 8.46, 5.4, 7.49, 7.8, 5.75, 7.49, 6.32, 4.78, 7.49, 5.13, 3.24, 7.49, 5.13, 2.28, 7.49, 6.32, 2.62, 7.49, 7.8, 3.83, 9.8, 7.72, 5.31, 9.8, 7.08, 5.68, 9.8, 5.66, 4.65, 9.8, 4.52, 3, 9.8, 4.52, 1.97, 9.8, 5.66, 2.34, 9.8, 7.08, 2.3, 12.1, 4.37, 3.4, 12.1, 3.85, 3.67, 12.1, 2.66, 2.91, 12.1, 1.71, 1.69, 12.1, 1.71, 0.94, 12.1, 2.66, 1.21, 12.1, 3.85, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 2.53, 7.07, 6.79, 2.71, 7.07, 6.68, 2.76, 7.07, 6.42, 2.63, 7.07, 6.22, 2.42, 7.07, 6.22, 2.29, 7.07, 6.42, 2.34, 7.07, 6.68, 5.59, 8.47, 7.51, 6.98, 8.47, 6.85, 7.33, 8.47, 5.37, 6.36, 8.47, 4.19, 4.82, 8.47, 4.19, 3.85, 8.47, 5.37, 4.2, 8.47, 6.85, 4.93, 9.8, 6.92, 6.41, 9.8, 6.29, 6.78, 9.8, 4.86, 5.75, 9.8, 3.72, 4.1, 9.8, 3.72, 3.08, 9.8, 4.86, 3.44, 9.8, 6.29, 2.87, 12.1, 3.98, 3.97, 12.1, 3.45, 4.24, 12.1, 2.27, 3.48, 12.1, 1.32, 2.26, 12.1, 1.32, 1.51, 12.1, 2.27, 1.78, 12.1, 3.45, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 3.75, 8.95, 5.47, 3.94, 8.95, 5.36, 3.99, 8.95, 5.11, 3.86, 8.95, 4.9, 3.65, 8.95, 4.9, 3.52, 8.95, 5.11, 3.56, 8.95, 5.36, 6.72, 10.35, 6.26, 8.11, 10.35, 5.6, 8.45, 10.35, 4.12, 7.49, 10.35, 2.93, 5.94, 10.35, 2.93, 4.98, 10.35, 4.12, 5.33, 10.35, 5.6, 5.85, 9.8, 5.86, 7.34, 9.8, 5.22, 7.7, 9.8, 3.8, 6.67, 9.8, 2.66, 5.03, 9.8, 2.66, 4, 9.8, 3.8, 4.36, 9.8, 5.22, 3.35, 12.1, 3.46, 4.44, 12.1, 2.93, 4.71, 12.1, 1.75, 3.95, 12.1, 0.8, 2.74, 12.1, 0.8, 1.98, 12.1, 1.75, 2.25, 12.1, 2.93, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 4.67, -2.32, 3.9, 4.86, -2.32, 3.79, 4.91, -2.32, 3.53, 4.78, -2.32, 3.33, 4.57, -2.32, 3.33, 4.44, -2.32, 3.53, 4.49, -2.32, 3.79, 7.34, 5, 4.76, 8.73, 5, 4.1, 9.07, 5, 2.62, 8.11, 5, 1.43, 6.57, 5, 1.43, 5.6, 5, 2.62, 5.95, 5, 4.1, 6.54, 9.8, 4.59, 8.03, 9.8, 3.95, 8.4, 9.8, 2.53, 7.37, 9.8, 1.39, 5.72, 9.8, 1.39, 4.69, 9.8, 2.53, 5.06, 9.8, 3.95, 3.7, 12.1, 2.83, 4.8, 12.1, 2.3, 5.07, 12.1, 1.12, 4.31, 12.1, 0.17, 3.1, 12.1, 0.17, 2.34, 12.1, 1.12, 2.61, 12.1, 2.3, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 5.25, -2.35, 2.15, 5.43, -2.35, 2.03, 5.48, -2.35, 1.78, 5.35, -2.35, 1.58, 5.14, -2.35, 1.58, 5.01, -2.35, 1.78, 5.06, -2.35, 2.03, 7.45, 5, 3.08, 8.85, 5, 2.42, 9.19, 5, 0.94, 8.23, 5, -0.24, 6.68, 5, -0.24, 5.72, 5, 0.94, 6.06, 5, 2.42, 6.97, 9.8, 3.17, 8.46, 9.8, 2.54, 8.83, 9.8, 1.12, 7.8, 9.8, -0.02, 6.15, 9.8, -0.02, 5.12, 9.8, 1.12, 5.49, 9.8, 2.54, 3.92, 12.1, 2.13, 5.02, 12.1, 1.61, 5.29, 12.1, 0.42, 4.53, 12.1, -0.53, 3.32, 12.1, -0.53, 2.56, 12.1, 0.42, 2.83, 12.1, 1.61, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 5.44, 0.43, 0.3, 5.63, 0.43, 0.19, 5.67, 0.43, -0.07, 5.54, 0.43, -0.27, 5.34, 0.43, -0.27, 5.21, 0.43, -0.07, 5.25, 0.43, 0.19, 7.12, 5, 1.32, 8.51, 5, 0.66, 8.86, 5, -0.82, 7.89, 5, -2.01, 6.35, 5, -2.01, 5.38, 5, -0.82, 5.73, 5, 0.66, 7.12, 9.8, 1.68, 8.61, 9.8, 1.05, 8.97, 9.8, -0.37, 7.94, 9.8, -1.51, 6.3, 9.8, -1.51, 5.27, 9.8, -0.37, 5.63, 9.8, 1.05, 4, 12.1, 1.4, 5.09, 12.1, 0.87, 5.36, 12.1, -0.31, 4.61, 12.1, -1.26, 3.39, 12.1, -1.26, 2.64, 12.1, -0.31, 2.91, 12.1, 0.87, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 5.25, -7.67, -1.55, 5.43, -7.67, -1.66, 5.48, -7.67, -1.91, 5.35, -7.67, -2.12, 5.14, -7.67, -2.12, 5.01, -7.67, -1.91, 5.06, -7.67, -1.66, 6.43, 5, -0.44, 7.82, 5, -1.1, 8.16, 5, -2.58, 7.2, 5, -3.77, 5.66, 5, -3.77, 4.69, 5, -2.58, 5.04, 5, -1.1, 6.97, 9.8, 0.19, 8.46, 9.8, -0.44, 8.83, 9.8, -1.86, 7.8, 9.8, -3, 6.15, 9.8, -3, 5.12, 9.8, -1.86, 5.49, 9.8, -0.44, 3.92, 12.1, 0.67, 5.02, 12.1, 0.14, 5.29, 12.1, -1.05, 4.53, 12.1, -2, 3.32, 12.1, -2, 2.56, 12.1, -1.05, 2.83, 12.1, 0.14, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 4.67, -5.74, -3.3, 4.86, -5.74, -3.41, 4.91, -5.74, -3.67, 4.78, -5.74, -3.87, 4.57, -5.74, -3.87, 4.44, -5.74, -3.67, 4.49, -5.74, -3.41, 5.49, 5, -2.12, 6.88, 5, -2.78, 7.23, 5, -4.26, 6.26, 5, -5.44, 4.72, 5, -5.44, 3.76, 5, -4.26, 4.1, 5, -2.78, 6.54, 9.8, -1.23, 8.03, 9.8, -1.86, 8.4, 9.8, -3.28, 7.37, 9.8, -4.42, 5.72, 9.8, -4.42, 4.69, 9.8, -3.28, 5.06, 9.8, -1.86, 3.7, 12.1, -0.03, 4.8, 12.1, -0.56, 5.07, 12.1, -1.74, 4.31, 12.1, -2.69, 3.1, 12.1, -2.69, 2.34, 12.1, -1.74, 2.61, 12.1, -0.56, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 3.75, -4.67, -4.87, 3.94, -4.67, -4.99, 3.99, -4.67, -5.24, 3.86, -4.67, -5.45, 3.65, -4.67, -5.45, 3.52, -4.67, -5.24, 3.56, -4.67, -4.99, 4.42, 5, -3.62, 5.81, 5, -4.28, 6.15, 5, -5.76, 5.19, 5, -6.94, 3.64, 5, -6.94, 2.68, 5, -5.76, 3.02, 5, -4.28, 5.85, 9.8, -2.5, 7.34, 9.8, -3.13, 7.7, 9.8, -4.55, 6.67, 9.8, -5.69, 5.03, 9.8, -5.69, 4, 9.8, -4.55, 4.36, 9.8, -3.13, 3.35, 12.1, -0.66, 4.44, 12.1, -1.18, 4.71, 12.1, -2.37, 3.95, 12.1, -3.32, 2.74, 12.1, -3.32, 1.98, 12.1, -2.37, 2.25, 12.1, -1.18, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 2.53, -8, -6.19, 2.71, -8, -6.3, 2.76, -8, -6.56, 2.63, -8, -6.76, 2.42, -8, -6.76, 2.29, -8, -6.56, 2.34, -8, -6.3, 3.29, 5, -4.87, 4.68, 5, -5.53, 5.02, 5, -7.01, 4.06, 5, -8.2, 2.52, 5, -8.2, 1.55, 5, -7.01, 1.9, 5, -5.53, 4.93, 9.8, -3.56, 6.41, 9.8, -4.19, 6.78, 9.8, -5.61, 5.75, 9.8, -6.75, 4.1, 9.8, -6.75, 3.08, 9.8, -5.61, 3.44, 9.8, -4.19, 2.87, 12.1, -1.18, 3.97, 12.1, -1.71, 4.24, 12.1, -2.89, 3.48, 12.1, -3.84, 2.26, 12.1, -3.84, 1.51, 12.1, -2.89, 1.78, 12.1, -1.71, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 1.06, -4.72, -7.18, 1.25, -4.72, -7.29, 1.29, -4.72, -7.54, 1.16, -4.72, -7.75, 0.95, -4.72, -7.75, 0.82, -4.72, -7.54, 0.87, -4.72, -7.29, 2.17, 5, -5.82, 3.56, 5, -6.47, 3.9, 5, -7.96, 2.94, 5, -9.14, 1.39, 5, -9.14, 0.43, 5, -7.96, 0.78, 5, -6.47, 3.83, 9.8, -4.36, 5.31, 9.8, -4.99, 5.68, 9.8, -6.41, 4.65, 9.8, -7.55, 3, 9.8, -7.55, 1.97, 9.8, -6.41, 2.34, 9.8, -4.99, 2.3, 12.1, -1.57, 3.4, 12.1, -2.1, 3.67, 12.1, -3.28, 2.91, 12.1, -4.23, 1.69, 12.1, -4.23, 0.94, 12.1, -3.28, 1.21, 12.1, -2.1, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -0.58, -5.67, -7.79, -0.39, -5.67, -7.9, -0.34, -5.67, -8.16, -0.47, -5.67, -8.36, -0.68, -5.67, -8.36, -0.81, -5.67, -8.16, -0.77, -5.67, -7.9, 1.07, 5, -6.4, 2.46, 5, -7.06, 2.81, 5, -8.54, 1.84, 5, -9.73, 0.3, 5, -9.73, -0.66, 5, -8.54, -0.32, 5, -7.06, 2.6, 9.8, -4.85, 4.08, 9.8, -5.48, 4.45, 9.8, -6.91, 3.42, 9.8, -8.05, 1.77, 9.8, -8.05, 0.74, 9.8, -6.91, 1.11, 9.8, -5.48, 1.67, 12.1, -1.82, 2.76, 12.1, -2.34, 3.03, 12.1, -3.53, 2.28, 12.1, -4.48, 1.06, 12.1, -4.48, 0.3, 12.1, -3.53, 0.57, 12.1, -2.34, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -2.3, -7.71, -8, -2.11, -7.71, -8.11, -2.07, -7.71, -8.37, -2.2, -7.71, -8.57, -2.4, -7.71, -8.57, -2.53, -7.71, -8.37, -2.49, -7.71, -8.11, 0, 5, -6.6, 1.39, 5, -7.26, 1.74, 5, -8.74, 0.77, 5, -9.93, -0.77, 5, -9.93, -1.74, 5, -8.74, -1.39, 5, -7.26, 1.3, 9.8, -5.02, 2.79, 9.8, -5.65, 3.15, 9.8, -7.07, 2.12, 9.8, -8.21, 0.48, 9.8, -8.21, -0.55, 9.8, -7.07, -0.19, 9.8, -5.65, 1, 12.1, -1.9, 2.09, 12.1, -2.43, 2.36, 12.1, -3.61, 1.61, 12.1, -4.56, 0.39, 12.1, -4.56, -0.36, 12.1, -3.61, -0.09, 12.1, -2.43, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -4.02, -4.1, -7.79, -3.83, -4.1, -7.9, -3.79, -4.1, -8.16, -3.92, -4.1, -8.36, -4.13, -4.1, -8.36, -4.26, -4.1, -8.16, -4.21, -4.1, -7.9, -1.07, 5, -6.4, 0.32, 5, -7.06, 0.66, 5, -8.54, -0.3, 5, -9.73, -1.84, 5, -9.73, -2.81, 5, -8.54, -2.46, 5, -7.06, 0, 9.8, -4.85, 1.49, 9.8, -5.48, 1.86, 9.8, -6.91, 0.83, 9.8, -8.05, -0.82, 9.8, -8.05, -1.85, 9.8, -6.91, -1.48, 9.8, -5.48, 0.33, 12.1, -1.82, 1.43, 12.1, -2.34, 1.7, 12.1, -3.53, 0.94, 12.1, -4.48, -0.28, 12.1, -4.48, -1.03, 12.1, -3.53, -0.76, 12.1, -2.34, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -5.66, -6.78, -7.18, -5.47, -6.78, -7.29, -5.42, -6.78, -7.54, -5.55, -6.78, -7.75, -5.76, -6.78, -7.75, -5.89, -6.78, -7.54, -5.85, -6.78, -7.29, -2.17, 5, -5.82, -0.78, 5, -6.47, -0.43, 5, -7.96, -1.39, 5, -9.14, -2.94, 5, -9.14, -3.9, 5, -7.96, -3.56, 5, -6.47, -1.23, 9.8, -4.36, 0.26, 9.8, -4.99, 0.63, 9.8, -6.41, -0.4, 9.8, -7.55, -2.05, 9.8, -7.55, -3.08, 9.8, -6.41, -2.71, 9.8, -4.99, -0.3, 12.1, -1.57, 0.79, 12.1, -2.1, 1.06, 12.1, -3.28, 0.31, 12.1, -4.23, -0.91, 12.1, -4.23, -1.67, 12.1, -3.28, -1.4, 12.1, -2.1, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -7.13, -6.88, -6.19, -6.94, -6.88, -6.3, -6.89, -6.88, -6.56, -7.02, -6.88, -6.76, -7.23, -6.88, -6.76, -7.36, -6.88, -6.56, -7.31, -6.88, -6.3, -3.29, 5, -4.87, -1.9, 5, -5.53, -1.55, 5, -7.01, -2.52, 5, -8.2, -4.06, 5, -8.2, -5.02, 5, -7.01, -4.68, 5, -5.53, -2.33, 9.8, -3.56, -0.84, 9.8, -4.19, -0.48, 9.8, -5.61, -1.5, 9.8, -6.75, -3.15, 9.8, -6.75, -4.18, 9.8, -5.61, -3.81, 9.8, -4.19, -0.87, 12.1, -1.18, 0.22, 12.1, -1.71, 0.49, 12.1, -2.89, -0.26, 12.1, -3.84, -1.48, 12.1, -3.84, -2.24, 12.1, -2.89, -1.97, 12.1, -1.71, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -8.35, -4.07, -4.87, -8.16, -4.07, -4.99, -8.12, -4.07, -5.24, -8.25, -4.07, -5.45, -8.46, -4.07, -5.45, -8.59, -4.07, -5.24, -8.54, -4.07, -4.99, -4.42, 5, -3.62, -3.02, 5, -4.28, -2.68, 5, -5.76, -3.64, 5, -6.94, -5.19, 5, -6.94, -6.15, 5, -5.76, -5.81, 5, -4.28, -3.25, 9.8, -2.5, -1.76, 9.8, -3.13, -1.4, 9.8, -4.55, -2.43, 9.8, -5.69, -4.07, 9.8, -5.69, -5.1, 9.8, -4.55, -4.74, 9.8, -3.13, -1.35, 12.1, -0.66, -0.25, 12.1, -1.18, 0.02, 12.1, -2.37, -0.74, 12.1, -3.32, -1.95, 12.1, -3.32, -2.71, 12.1, -2.37, -2.44, 12.1, -1.18, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -9.27, -7.65, -3.3, -9.09, -7.65, -3.41, -9.04, -7.65, -3.67, -9.17, -7.65, -3.87, -9.38, -7.65, -3.87, -9.51, -7.65, -3.67, -9.46, -7.65, -3.41, -5.49, 5, -2.12, -4.1, 5, -2.78, -3.76, 5, -4.26, -4.72, 5, -5.44, -6.26, 5, -5.44, -7.23, 5, -4.26, -6.88, 5, -2.78, -3.94, 9.8, -1.23, -2.46, 9.8, -1.86, -2.09, 9.8, -3.28, -3.12, 9.8, -4.42, -4.77, 9.8, -4.42, -5.8, 9.8, -3.28, -5.43, 9.8, -1.86, -1.7, 12.1, -0.03, -0.61, 12.1, -0.56, -0.34, 12.1, -1.74, -1.1, 12.1, -2.69, -2.31, 12.1, -2.69, -3.07, 12.1, -1.74, -2.8, 12.1, -0.56, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -9.85, -5.78, -1.55, -9.66, -5.78, -1.66, -9.61, -5.78, -1.91, -9.74, -5.78, -2.12, -9.95, -5.78, -2.12, -10.08, -5.78, -1.91, -10.03, -5.78, -1.66, -6.43, 5, -0.44, -5.04, 5, -1.1, -4.69, 5, -2.58, -5.66, 5, -3.77, -7.2, 5, -3.77, -8.16, 5, -2.58, -7.82, 5, -1.1, -4.37, 9.8, 0.19, -2.89, 9.8, -0.44, -2.52, 9.8, -1.86, -3.55, 9.8, -3, -5.2, 9.8, -3, -6.23, 9.8, -1.86, -5.86, 9.8, -0.44, -1.92, 12.1, 0.67, -0.83, 12.1, 0.14, -0.56, 12.1, -1.05, -1.32, 12.1, -2, -2.53, 12.1, -2, -3.29, 12.1, -1.05, -3.02, 12.1, 0.14, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -10.04, -4.64, 0.3, -9.85, -4.64, 0.19, -9.81, -4.64, -0.07, -9.94, -4.64, -0.27, -10.14, -4.64, -0.27, -10.27, -4.64, -0.07, -10.23, -4.64, 0.19, -7.12, 5, 1.32, -5.73, 5, 0.66, -5.38, 5, -0.82, -6.35, 5, -2.01, -7.89, 5, -2.01, -8.86, 5, -0.82, -8.51, 5, 0.66, -4.52, 9.8, 1.68, -3.03, 9.8, 1.05, -2.67, 9.8, -0.37, -3.7, 9.8, -1.51, -5.34, 9.8, -1.51, -6.37, 9.8, -0.37, -6.01, 9.8, 1.05, -2, 12.1, 1.4, -0.91, 12.1, 0.87, -0.64, 12.1, -0.31, -1.39, 12.1, -1.26, -2.61, 12.1, -1.26, -3.36, 12.1, -0.31, -3.09, 12.1, 0.87, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -9.85, -3.5, 2.15, -9.66, -3.5, 2.03, -9.61, -3.5, 1.78, -9.74, -3.5, 1.58, -9.95, -3.5, 1.58, -10.08, -3.5, 1.78, -10.03, -3.5, 2.03, -7.45, 5, 3.08, -6.06, 5, 2.42, -5.72, 5, 0.94, -6.68, 5, -0.24, -8.23, 5, -0.24, -9.19, 5, 0.94, -8.85, 5, 2.42, -4.37, 9.8, 3.17, -2.89, 9.8, 2.54, -2.52, 9.8, 1.12, -3.55, 9.8, -0.02, -5.2, 9.8, -0.02, -6.23, 9.8, 1.12, -5.86, 9.8, 2.54, -1.92, 12.1, 2.13, -0.83, 12.1, 1.61, -0.56, 12.1, 0.42, -1.32, 12.1, -0.53, -2.53, 12.1, -0.53, -3.29, 12.1, 0.42, -3.02, 12.1, 1.61, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -9.27, -0.25, 3.9, -9.09, -0.25, 3.79, -9.04, -0.25, 3.53, -9.17, -0.25, 3.33, -9.38, -0.25, 3.33, -9.51, -0.25, 3.53, -9.46, -0.25, 3.79, -7.34, 5, 4.76, -5.95, 5, 4.1, -5.6, 5, 2.62, -6.57, 5, 1.43, -8.11, 5, 1.43, -9.07, 5, 2.62, -8.73, 5, 4.1, -3.94, 9.8, 4.59, -2.46, 9.8, 3.95, -2.09, 9.8, 2.53, -3.12, 9.8, 1.39, -4.77, 9.8, 1.39, -5.8, 9.8, 2.53, -5.43, 9.8, 3.95, -1.7, 12.1, 2.83, -0.61, 12.1, 2.3, -0.34, 12.1, 1.12, -1.1, 12.1, 0.17, -2.31, 12.1, 0.17, -3.07, 12.1, 1.12, -2.8, 12.1, 2.3, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -8.35, 3.52, 5.47, -8.16, 3.52, 5.36, -8.12, 3.52, 5.11, -8.25, 3.52, 4.9, -8.46, 3.52, 4.9, -8.59, 3.52, 5.11, -8.54, 3.52, 5.36, -6.72, 5, 6.26, -5.33, 5, 5.6, -4.98, 5, 4.12, -5.94, 5, 2.93, -7.49, 5, 2.93, -8.45, 5, 4.12, -8.11, 5, 5.6, -3.25, 9.8, 5.86, -1.76, 9.8, 5.22, -1.4, 9.8, 3.8, -2.43, 9.8, 2.66, -4.07, 9.8, 2.66, -5.1, 9.8, 3.8, -4.74, 9.8, 5.22, -1.35, 12.1, 3.46, -0.25, 12.1, 2.93, 0.02, 12.1, 1.75, -0.74, 12.1, 0.8, -1.95, 12.1, 0.8, -2.71, 12.1, 1.75, -2.44, 12.1, 2.93, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -7.13, 4.47, 6.79, -6.94, 4.47, 6.68, -6.89, 4.47, 6.42, -7.02, 4.47, 6.22, -7.23, 4.47, 6.22, -7.36, 4.47, 6.42, -7.31, 4.47, 6.68, -5.59, 5.87, 7.51, -4.2, 5.87, 6.85, -3.85, 5.87, 5.37, -4.82, 5.87, 4.19, -6.36, 5.87, 4.19, -7.33, 5.87, 5.37, -6.98, 5.87, 6.85, -2.33, 9.8, 6.92, -0.84, 9.8, 6.29, -0.48, 9.8, 4.86, -1.5, 9.8, 3.72, -3.15, 9.8, 3.72, -4.18, 9.8, 4.86, -3.81, 9.8, 6.29, -0.87, 12.1, 3.98, 0.22, 12.1, 3.45, 0.49, 12.1, 2.27, -0.26, 12.1, 1.32, -1.48, 12.1, 1.32, -2.24, 12.1, 2.27, -1.97, 12.1, 3.45, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -5.66, 6.39, 7.78, -5.47, 6.39, 7.67, -5.42, 6.39, 7.41, -5.55, 6.39, 7.21, -5.76, 6.39, 7.21, -5.89, 6.39, 7.41, -5.85, 6.39, 7.67, -4.01, 7.79, 8.46, -2.62, 7.79, 7.8, -2.28, 7.79, 6.32, -3.24, 7.79, 5.13, -4.78, 7.79, 5.13, -5.75, 7.79, 6.32, -5.4, 7.79, 7.8, -1.23, 9.8, 7.72, 0.26, 9.8, 7.08, 0.63, 9.8, 5.66, -0.4, 9.8, 4.52, -2.05, 9.8, 4.52, -3.08, 9.8, 5.66, -2.71, 9.8, 7.08, -0.3, 12.1, 4.37, 0.79, 12.1, 3.85, 1.06, 12.1, 2.66, 0.31, 12.1, 1.71, -0.91, 12.1, 1.71, -1.67, 12.1, 2.66, -1.4, 12.1, 3.85, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -4.02, 4.95, 8.39, -3.83, 4.95, 8.28, -3.79, 4.95, 8.03, -3.92, 4.95, 7.82, -4.13, 4.95, 7.82, -4.26, 4.95, 8.03, -4.21, 4.95, 8.28, -2.1, 6.35, 9.04, -0.7, 6.35, 8.38, -0.36, 6.35, 6.9, -1.32, 6.35, 5.71, -2.87, 6.35, 5.71, -3.83, 6.35, 6.9, -3.49, 6.35, 8.38, 0, 9.8, 8.21, 1.49, 9.8, 7.58, 1.86, 9.8, 6.16, 0.83, 9.8, 5.02, -0.82, 9.8, 5.02, -1.85, 9.8, 6.16, -1.48, 9.8, 7.58, 0.33, 12.1, 4.62, 1.43, 12.1, 4.09, 1.7, 12.1, 2.91, 0.94, 12.1, 1.96, -0.28, 12.1, 1.96, -1.03, 12.1, 2.91, -0.76, 12.1, 4.09, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 0, 6, -3, 1.8, 6, -3.54, 3.12, 6, -5, 3.6, 6, -7, 3.12, 6, -9, 1.8, 6, -10.46, 0, 6, -11, -1.8, 6, -10.46, -3.12, 6, -9, -3.6, 6, -7, -3.12, 6, -5, -1.8, 6, -3.54, 0, 10, -3, 2, 10, -3.67, 3.46, 10, -5.5, 4, 10, -8, 3.46, 10, -10.5, 2, 10, -12.33, 0, 10, -13, -2, 10, -12.33, -3.46, 10, -10.5, -4, 10, -8, -3.46, 10, -5.5, -2, 10, -3.67, 0, 13.5, -6, 1.55, 13.5, -6.4, 2.68, 13.5, -7.5, 3.1, 13.5, -9, 2.68, 13.5, -10.5, 1.55, 13.5, -11.6, 0, 13.5, -12, -1.55, 13.5, -11.6, -2.68, 13.5, -10.5, -3.1, 13.5, -9, -2.68, 13.5, -7.5, -1.55, 13.5, -6.4, 0, 14.2, -7, 0.8, 14.2, -7.27, 1.39, 14.2, -8, 1.6, 14.2, -9, 1.39, 14.2, -10, 0.8, 14.2, -10.73, 0, 14.2, -11, -0.8, 14.2, -10.73, -1.39, 14.2, -10, -1.6, 14.2, -9, -1.39, 14.2, -8, -0.8, 14.2, -7.27, 0, 7, -3.2, 1.9, 7, -3.79, 3.29, 7, -5.4, 3.8, 7, -7.6, 3.29, 7, -9.8, 1.9, 7, -11.41, 0, 7, -12, -1.9, 7, -11.41, -3.29, 7, -9.8, -3.8, 7, -7.6, -3.29, 7, -5.4, -1.9, 7, -3.79, 0, 8, -3.1, 1.96, 8, -3.7, 3.39, 8, -5.35, 3.92, 8, -7.6, 3.39, 8, -9.85, 1.96, 8, -11.5, 0, 8, -12.1, -1.96, 8, -11.5, -3.39, 8, -9.85, -3.92, 8, -7.6, -3.39, 8, -5.35, -1.96, 8, -3.7], [1, 24, 0, 6, 2, 25, 1, 6, 3, 26, 2, 6, 4, 27, 3, 6, 5, 28, 4, 6, 6, 29, 5, 6, 6, 31, 30, 6, 7, 32, 31, 6, 8, 33, 32, 6, 9, 34, 33, 6, 10, 35, 34, 6, 11, 36, 35, 6, 13, 36, 12, 6, 14, 37, 13, 6, 15, 38, 14, 6, 16, 39, 15, 6, 17, 40, 16, 6, 18, 41, 17, 6, 18, 43, 42, 6, 19, 44, 43, 6, 20, 45, 44, 6, 21, 46, 45, 6, 22, 47, 46, 6, 23, 24, 47, 6, 24, 49, 48, 6, 25, 50, 49, 6, 26, 51, 50, 6, 27, 52, 51, 6, 28, 53, 52, 6, 29, 54, 53, 6, 30, 55, 54, 6, 31, 56, 55, 6, 32, 57, 56, 6, 33, 58, 57, 6, 34, 59, 58, 6, 35, 60, 59, 6, 37, 60, 36, 6, 38, 61, 37, 6, 39, 62, 38, 6, 40, 63, 39, 6, 41, 64, 40, 6, 42, 65, 41, 6, 43, 66, 42, 6, 44, 67, 43, 6, 45, 68, 44, 6, 46, 69, 45, 6, 47, 70, 46, 6, 24, 71, 47, 6, 48, 73, 72, 6, 49, 74, 73, 6, 50, 75, 74, 6, 51, 76, 75, 6, 52, 77, 76, 6, 53, 78, 77, 6, 54, 79, 78, 6, 55, 80, 79, 6, 56, 81, 80, 6, 57, 82, 81, 6, 58, 83, 82, 6, 59, 84, 83, 6, 61, 84, 60, 6, 62, 85, 61, 6, 63, 86, 62, 6, 64, 87, 63, 6, 65, 88, 64, 6, 66, 89, 65, 6, 67, 90, 66, 6, 68, 91, 67, 6, 69, 92, 68, 6, 70, 93, 69, 6, 71, 94, 70, 6, 48, 95, 71, 6, 73, 96, 72, 6, 74, 97, 73, 6, 75, 98, 74, 6, 76, 99, 75, 6, 77, 100, 76, 6, 78, 101, 77, 6, 79, 102, 78, 6, 80, 103, 79, 6, 81, 104, 80, 6, 82, 105, 81, 6, 83, 106, 82, 6, 84, 107, 83, 6, 84, 109, 108, 6, 85, 110, 109, 6, 86, 111, 110, 6, 87, 112, 111, 6, 88, 113, 112, 6, 89, 114, 113, 6, 90, 115, 114, 6, 91, 116, 115, 6, 92, 117, 116, 6, 93, 118, 117, 6, 94, 119, 118, 6, 95, 96, 119, 6, 96, 121, 120, 6, 97, 122, 121, 6, 98, 123, 122, 6, 99, 124, 123, 6, 101, 124, 100, 6, 102, 125, 101, 6, 103, 126, 102, 6, 104, 127, 103, 6, 105, 128, 104, 6, 106, 129, 105, 6, 107, 130, 106, 6, 108, 131, 107, 6, 108, 133, 132, 6, 109, 134, 133, 6, 110, 135, 134, 6, 111, 136, 135, 6, 112, 137, 136, 6, 113, 138, 137, 6, 114, 139, 138, 6, 115, 140, 139, 6, 117, 140, 116, 6, 118, 141, 117, 6, 119, 142, 118, 6, 96, 143, 119, 6, 121, 144, 120, 6, 122, 145, 121, 6, 123, 146, 122, 6, 124, 147, 123, 6, 125, 148, 124, 6, 126, 149, 125, 6, 126, 151, 150, 6, 127, 152, 151, 6, 128, 153, 152, 6, 129, 154, 153, 6, 130, 155, 154, 6, 131, 156, 155, 6, 133, 156, 132, 6, 134, 157, 133, 6, 135, 158, 134, 6, 136, 159, 135, 6, 137, 160, 136, 6, 138, 161, 137, 6, 138, 163, 162, 6, 139, 164, 163, 6, 140, 165, 164, 6, 141, 166, 165, 6, 142, 167, 166, 6, 143, 144, 167, 6, 145, 168, 144, 6, 146, 169, 145, 6, 147, 170, 146, 6, 147, 172, 171, 6, 148, 173, 172, 6, 149, 174, 173, 6, 150, 175, 174, 6, 151, 176, 175, 6, 152, 177, 176, 6, 153, 178, 177, 6, 154, 179, 178, 6, 155, 180, 179, 6, 157, 180, 156, 6, 158, 181, 157, 6, 159, 182, 158, 6, 160, 183, 159, 6, 161, 184, 160, 6, 162, 185, 161, 6, 163, 186, 162, 6, 164, 187, 163, 6, 165, 188, 164, 6, 165, 190, 189, 6, 166, 191, 190, 6, 167, 168, 191, 6, 2, 1, 10, 6, 189, 190, 171, 6, 193, 199, 192, 6, 194, 200, 193, 6, 194, 202, 201, 6, 195, 203, 202, 6, 196, 204, 203, 6, 197, 205, 204, 6, 192, 205, 198, 6, 200, 206, 199, 6, 201, 207, 200, 6, 201, 209, 208, 6, 202, 210, 209, 6, 203, 211, 210, 6, 204, 212, 211, 6, 199, 212, 205, 6, 207, 213, 206, 6, 208, 214, 207, 6, 209, 215, 208, 6, 210, 216, 209, 6, 210, 218, 217, 6, 211, 219, 218, 6, 212, 213, 219, 6, 214, 220, 213, 6, 215, 221, 214, 6, 216, 222, 215, 6, 217, 223, 216, 6, 217, 225, 224, 6, 218, 226, 225, 6, 219, 220, 226, 6, 194, 193, 197, 6, 224, 225, 226, 6, 228, 234, 227, 6, 229, 235, 228, 6, 229, 237, 236, 6, 230, 238, 237, 6, 231, 239, 238, 6, 232, 240, 239, 6, 227, 240, 233, 6, 235, 241, 234, 6, 236, 242, 235, 6, 237, 243, 236, 6, 237, 245, 244, 6, 238, 246, 245, 6, 239, 247, 246, 6, 234, 247, 240, 6, 242, 248, 241, 6, 243, 249, 242, 6, 244, 250, 243, 6, 245, 251, 244, 6, 245, 253, 252, 6, 246, 254, 253, 6, 247, 248, 254, 6, 249, 255, 248, 6, 250, 256, 249, 6, 251, 257, 250, 6, 252, 258, 251, 6, 252, 260, 259, 6, 253, 261, 260, 6, 254, 255, 261, 6, 229, 228, 232, 6, 259, 260, 261, 6, 263, 269, 262, 6, 264, 270, 263, 6, 264, 272, 271, 6, 265, 273, 272, 6, 266, 274, 273, 6, 267, 275, 274, 6, 262, 275, 268, 6, 270, 276, 269, 6, 271, 277, 270, 6, 272, 278, 271, 6, 273, 279, 272, 6, 273, 281, 280, 6, 274, 282, 281, 6, 275, 276, 282, 6, 276, 284, 283, 6, 278, 284, 277, 6, 279, 285, 278, 6, 280, 286, 279, 6, 280, 288, 287, 6, 281, 289, 288, 6, 282, 283, 289, 6, 283, 291, 290, 6, 285, 291, 284, 6, 286, 292, 285, 6, 287, 293, 286, 6, 287, 295, 294, 6, 288, 296, 295, 6, 289, 290, 296, 6, 264, 263, 267, 6, 294, 295, 296, 6, 298, 304, 297, 6, 299, 305, 298, 6, 299, 307, 306, 6, 300, 308, 307, 6, 301, 309, 308, 6, 302, 310, 309, 6, 297, 310, 303, 6, 304, 312, 311, 6, 306, 312, 305, 6, 307, 313, 306, 6, 308, 314, 307, 6, 309, 315, 308, 6, 309, 317, 316, 6, 310, 311, 317, 6, 311, 319, 318, 6, 313, 319, 312, 6, 314, 320, 313, 6, 315, 321, 314, 6, 315, 323, 322, 6, 316, 324, 323, 6, 317, 318, 324, 6, 318, 326, 325, 6, 320, 326, 319, 6, 321, 327, 320, 6, 322, 328, 321, 6, 322, 330, 329, 6, 323, 331, 330, 6, 324, 325, 331, 6, 299, 298, 302, 6, 329, 330, 331, 6, 339, 333, 332, 6, 340, 334, 333, 6, 334, 342, 335, 6, 335, 343, 336, 6, 336, 344, 337, 6, 337, 345, 338, 6, 345, 332, 338, 6, 339, 347, 340, 6, 347, 341, 340, 6, 348, 342, 341, 6, 349, 343, 342, 6, 350, 344, 343, 6, 344, 352, 345, 6, 345, 346, 339, 6, 346, 354, 347, 6, 354, 348, 347, 6, 355, 349, 348, 6, 356, 350, 349, 6, 350, 358, 351, 6, 351, 359, 352, 6, 352, 353, 346, 6, 353, 361, 354, 6, 361, 355, 354, 6, 362, 356, 355, 6, 363, 357, 356, 6, 357, 365, 358, 6, 358, 366, 359, 6, 359, 360, 353, 6, 336, 337, 334, 6, 363, 362, 361, 6, 368, 374, 367, 6, 369, 375, 368, 6, 369, 377, 376, 6, 370, 378, 377, 6, 371, 379, 378, 6, 372, 380, 379, 6, 367, 380, 373, 6, 374, 382, 381, 6, 375, 383, 382, 6, 377, 383, 376, 6, 378, 384, 377, 6, 379, 385, 378, 6, 379, 387, 386, 6, 380, 381, 387, 6, 381, 389, 388, 6, 383, 389, 382, 6, 384, 390, 383, 6, 385, 391, 384, 6, 386, 392, 385, 6, 386, 394, 393, 6, 387, 388, 394, 6, 388, 396, 395, 6, 390, 396, 389, 6, 391, 397, 390, 6, 392, 398, 391, 6, 393, 399, 392, 6, 393, 401, 400, 6, 394, 395, 401, 6, 369, 368, 372, 6, 399, 400, 401, 6, 403, 409, 402, 6, 404, 410, 403, 6, 404, 412, 411, 6, 405, 413, 412, 6, 406, 414, 413, 6, 407, 415, 414, 6, 402, 415, 408, 6, 409, 417, 416, 6, 410, 418, 417, 6, 412, 418, 411, 6, 413, 419, 412, 6, 414, 420, 413, 6, 415, 421, 414, 6, 415, 416, 422, 6, 416, 424, 423, 6, 417, 425, 424, 6, 419, 425, 418, 6, 420, 426, 419, 6, 421, 427, 420, 6, 421, 429, 428, 6, 422, 423, 429, 6, 423, 431, 430, 6, 425, 431, 424, 6, 426, 432, 425, 6, 427, 433, 426, 6, 428, 434, 427, 6, 428, 436, 435, 6, 429, 430, 436, 6, 404, 403, 407, 6, 434, 435, 436, 6, 438, 444, 437, 6, 439, 445, 438, 6, 439, 447, 446, 6, 440, 448, 447, 6, 441, 449, 448, 6, 442, 450, 449, 6, 437, 450, 443, 6, 444, 452, 451, 6, 445, 453, 452, 6, 446, 454, 453, 6, 448, 454, 447, 6, 449, 455, 448, 6, 450, 456, 449, 6, 444, 457, 450, 6, 451, 459, 458, 6, 452, 460, 459, 6, 454, 460, 453, 6, 455, 461, 454, 6, 456, 462, 455, 6, 456, 464, 463, 6, 457, 458, 464, 6, 458, 466, 465, 6, 459, 467, 466, 6, 461, 467, 460, 6, 462, 468, 461, 6, 463, 469, 462, 6, 463, 471, 470, 6, 464, 465, 471, 6, 439, 438, 442, 6, 469, 470, 471, 6, 473, 479, 472, 6, 474, 480, 473, 6, 474, 482, 481, 6, 475, 483, 482, 6, 476, 484, 483, 6, 477, 485, 484, 6, 472, 485, 478, 6, 480, 486, 479, 6, 480, 488, 487, 6, 481, 489, 488, 6, 482, 490, 489, 6, 484, 490, 483, 6, 485, 491, 484, 6, 479, 492, 485, 6, 486, 494, 493, 6, 487, 495, 494, 6, 489, 495, 488, 6, 490, 496, 489, 6, 491, 497, 490, 6, 492, 498, 491, 6, 492, 493, 499, 6, 493, 501, 500, 6, 494, 502, 501, 6, 496, 502, 495, 6, 497, 503, 496, 6, 498, 504, 497, 6, 498, 506, 505, 6, 499, 500, 506, 6, 474, 473, 477, 6, 504, 505, 506, 6, 508, 514, 507, 6, 509, 515, 508, 6, 509, 517, 516, 6, 510, 518, 517, 6, 511, 519, 518, 6, 512, 520, 519, 6, 507, 520, 513, 6, 515, 521, 514, 6, 515, 523, 522, 6, 516, 524, 523, 6, 517, 525, 524, 6, 519, 525, 518, 6, 520, 526, 519, 6, 514, 527, 520, 6, 521, 529, 528, 6, 522, 530, 529, 6, 524, 530, 523, 6, 525, 531, 524, 6, 526, 532, 525, 6, 527, 533, 526, 6, 527, 528, 534, 6, 528, 536, 535, 6, 529, 537, 536, 6, 531, 537, 530, 6, 532, 538, 531, 6, 533, 539, 532, 6, 534, 540, 533, 6, 534, 535, 541, 6, 509, 508, 512, 6, 539, 540, 541, 6, 543, 549, 542, 6, 544, 550, 543, 6, 544, 552, 551, 6, 545, 553, 552, 6, 546, 554, 553, 6, 547, 555, 554, 6, 542, 555, 548, 6, 550, 556, 549, 6, 550, 558, 557, 6, 551, 559, 558, 6, 552, 560, 559, 6, 554, 560, 553, 6, 555, 561, 554, 6, 549, 562, 555, 6, 556, 564, 563, 6, 557, 565, 564, 6, 559, 565, 558, 6, 560, 566, 559, 6, 561, 567, 560, 6, 562, 568, 561, 6, 562, 563, 569, 6, 563, 571, 570, 6, 564, 572, 571, 6, 566, 572, 565, 6, 567, 573, 566, 6, 568, 574, 567, 6, 569, 575, 568, 6, 569, 570, 576, 6, 544, 543, 547, 6, 574, 575, 576, 6, 578, 584, 577, 6, 579, 585, 578, 6, 579, 587, 586, 6, 580, 588, 587, 6, 581, 589, 588, 6, 583, 589, 582, 6, 577, 590, 583, 6, 585, 591, 584, 6, 585, 593, 592, 6, 586, 594, 593, 6, 587, 595, 594, 6, 589, 595, 588, 6, 590, 596, 589, 6, 584, 597, 590, 6, 591, 599, 598, 6, 592, 600, 599, 6, 593, 601, 600, 6, 595, 601, 594, 6, 596, 602, 595, 6, 597, 603, 596, 6, 597, 598, 604, 6, 598, 606, 605, 6, 599, 607, 606, 6, 600, 608, 607, 6, 602, 608, 601, 6, 603, 609, 602, 6, 604, 610, 603, 6, 604, 605, 611, 6, 579, 578, 582, 6, 609, 610, 611, 6, 613, 619, 612, 6, 614, 620, 613, 6, 614, 622, 621, 6, 615, 623, 622, 6, 616, 624, 623, 6, 618, 624, 617, 6, 612, 625, 618, 6, 620, 626, 619, 6, 620, 628, 627, 6, 621, 629, 628, 6, 622, 630, 629, 6, 624, 630, 623, 6, 625, 631, 624, 6, 619, 632, 625, 6, 626, 634, 633, 6, 627, 635, 634, 6, 628, 636, 635, 6, 630, 636, 629, 6, 631, 637, 630, 6, 632, 638, 631, 6, 632, 633, 639, 6, 633, 641, 640, 6, 634, 642, 641, 6, 635, 643, 642, 6, 637, 643, 636, 6, 638, 644, 637, 6, 639, 645, 638, 6, 639, 640, 646, 6, 614, 613, 617, 6, 644, 645, 646, 6, 648, 654, 647, 6, 649, 655, 648, 6, 649, 657, 656, 6, 650, 658, 657, 6, 651, 659, 658, 6, 653, 659, 652, 6, 647, 660, 653, 6, 655, 661, 654, 6, 655, 663, 662, 6, 656, 664, 663, 6, 657, 665, 664, 6, 659, 665, 658, 6, 660, 666, 659, 6, 654, 667, 660, 6, 661, 669, 668, 6, 662, 670, 669, 6, 663, 671, 670, 6, 665, 671, 664, 6, 666, 672, 665, 6, 667, 673, 666, 6, 661, 674, 667, 6, 668, 676, 675, 6, 669, 677, 676, 6, 670, 678, 677, 6, 672, 678, 671, 6, 673, 679, 672, 6, 674, 680, 673, 6, 668, 681, 674, 6, 649, 648, 652, 6, 679, 680, 681, 6, 683, 689, 682, 6, 684, 690, 683, 6, 684, 692, 691, 6, 685, 693, 692, 6, 686, 694, 693, 6, 688, 694, 687, 6, 682, 695, 688, 6, 690, 696, 689, 6, 690, 698, 697, 6, 691, 699, 698, 6, 692, 700, 699, 6, 694, 700, 693, 6, 695, 701, 694, 6, 689, 702, 695, 6, 696, 704, 703, 6, 697, 705, 704, 6, 698, 706, 705, 6, 700, 706, 699, 6, 701, 707, 700, 6, 702, 708, 701, 6, 696, 709, 702, 6, 703, 711, 710, 6, 704, 712, 711, 6, 705, 713, 712, 6, 707, 713, 706, 6, 708, 714, 707, 6, 709, 715, 708, 6, 703, 716, 709, 6, 684, 683, 687, 6, 714, 715, 716, 6, 718, 724, 717, 6, 719, 725, 718, 6, 719, 727, 726, 6, 720, 728, 727, 6, 721, 729, 728, 6, 723, 729, 722, 6, 717, 730, 723, 6, 725, 731, 724, 6, 725, 733, 732, 6, 726, 734, 733, 6, 727, 735, 734, 6, 729, 735, 728, 6, 730, 736, 729, 6, 724, 737, 730, 6, 731, 739, 738, 6, 732, 740, 739, 6, 733, 741, 740, 6, 734, 742, 741, 6, 736, 742, 735, 6, 737, 743, 736, 6, 731, 744, 737, 6, 738, 746, 745, 6, 739, 747, 746, 6, 740, 748, 747, 6, 741, 749, 748, 6, 743, 749, 742, 6, 744, 750, 743, 6, 738, 751, 744, 6, 719, 718, 722, 6, 749, 750, 751, 6, 753, 759, 752, 6, 754, 760, 753, 6, 754, 762, 761, 6, 755, 763, 762, 6, 756, 764, 763, 6, 758, 764, 757, 6, 752, 765, 758, 6, 760, 766, 759, 6, 760, 768, 767, 6, 761, 769, 768, 6, 762, 770, 769, 6, 764, 770, 763, 6, 765, 771, 764, 6, 759, 772, 765, 6, 766, 774, 773, 6, 767, 775, 774, 6, 768, 776, 775, 6, 769, 777, 776, 6, 771, 777, 770, 6, 772, 778, 771, 6, 766, 779, 772, 6, 773, 781, 780, 6, 774, 782, 781, 6, 775, 783, 782, 6, 776, 784, 783, 6, 778, 784, 777, 6, 779, 785, 778, 6, 773, 786, 779, 6, 754, 753, 757, 6, 784, 785, 786, 6, 788, 794, 787, 6, 789, 795, 788, 6, 789, 797, 796, 6, 790, 798, 797, 6, 791, 799, 798, 6, 793, 799, 792, 6, 787, 800, 793, 6, 795, 801, 794, 6, 795, 803, 802, 6, 796, 804, 803, 6, 797, 805, 804, 6, 799, 805, 798, 6, 800, 806, 799, 6, 794, 807, 800, 6, 802, 808, 801, 6, 802, 810, 809, 6, 803, 811, 810, 6, 804, 812, 811, 6, 806, 812, 805, 6, 807, 813, 806, 6, 801, 814, 807, 6, 809, 815, 808, 6, 809, 817, 816, 6, 810, 818, 817, 6, 811, 819, 818, 6, 813, 819, 812, 6, 814, 820, 813, 6, 808, 821, 814, 6, 789, 788, 792, 6, 819, 820, 821, 6, 823, 829, 822, 6, 824, 830, 823, 6, 824, 832, 831, 6, 825, 833, 832, 6, 826, 834, 833, 6, 828, 834, 827, 6, 822, 835, 828, 6, 830, 836, 829, 6, 830, 838, 837, 6, 831, 839, 838, 6, 832, 840, 839, 6, 834, 840, 833, 6, 835, 841, 834, 6, 829, 842, 835, 6, 837, 843, 836, 6, 837, 845, 844, 6, 838, 846, 845, 6, 839, 847, 846, 6, 841, 847, 840, 6, 842, 848, 841, 6, 836, 849, 842, 6, 844, 850, 843, 6, 844, 852, 851, 6, 845, 853, 852, 6, 846, 854, 853, 6, 847, 855, 854, 6, 849, 855, 848, 6, 843, 856, 849, 6, 824, 823, 827, 6, 854, 855, 856, 6, 858, 864, 857, 6, 859, 865, 858, 6, 859, 867, 866, 6, 860, 868, 867, 6, 861, 869, 868, 6, 863, 869, 862, 6, 857, 870, 863, 6, 865, 871, 864, 6, 865, 873, 872, 6, 866, 874, 873, 6, 867, 875, 874, 6, 868, 876, 875, 6, 870, 876, 869, 6, 864, 877, 870, 6, 872, 878, 871, 6, 872, 880, 879, 6, 873, 881, 880, 6, 874, 882, 881, 6, 875, 883, 882, 6, 877, 883, 876, 6, 871, 884, 877, 6, 879, 885, 878, 6, 879, 887, 886, 6, 880, 888, 887, 6, 881, 889, 888, 6, 882, 890, 889, 6, 884, 890, 883, 6, 878, 891, 884, 6, 859, 858, 862, 6, 889, 890, 891, 6, 893, 899, 892, 6, 894, 900, 893, 6, 894, 902, 901, 6, 895, 903, 902, 6, 896, 904, 903, 6, 898, 904, 897, 6, 892, 905, 898, 6, 900, 906, 899, 6, 900, 908, 907, 6, 901, 909, 908, 6, 902, 910, 909, 6, 903, 911, 910, 6, 905, 911, 904, 6, 899, 912, 905, 6, 907, 913, 906, 6, 907, 915, 914, 6, 908, 916, 915, 6, 909, 917, 916, 6, 910, 918, 917, 6, 912, 918, 911, 6, 906, 919, 912, 6, 914, 920, 913, 6, 915, 921, 914, 6, 915, 923, 922, 6, 916, 924, 923, 6, 917, 925, 924, 6, 919, 925, 918, 6, 913, 926, 919, 6, 894, 893, 897, 6, 924, 925, 926, 6, 928, 934, 927, 6, 929, 935, 928, 6, 929, 937, 936, 6, 930, 938, 937, 6, 931, 939, 938, 6, 933, 939, 932, 6, 927, 940, 933, 6, 935, 941, 934, 6, 936, 942, 935, 6, 936, 944, 943, 6, 937, 945, 944, 6, 938, 946, 945, 6, 940, 946, 939, 6, 934, 947, 940, 6, 942, 948, 941, 6, 943, 949, 942, 6, 943, 951, 950, 6, 944, 952, 951, 6, 945, 953, 952, 6, 947, 953, 946, 6, 941, 954, 947, 6, 949, 955, 948, 6, 950, 956, 949, 6, 950, 958, 957, 6, 951, 959, 958, 6, 952, 960, 959, 6, 954, 960, 953, 6, 948, 961, 954, 6, 929, 928, 932, 6, 959, 960, 961, 6, 963, 969, 962, 6, 964, 970, 963, 6, 964, 972, 971, 6, 965, 973, 972, 6, 966, 974, 973, 6, 967, 975, 974, 6, 962, 975, 968, 6, 970, 976, 969, 6, 971, 977, 970, 6, 971, 979, 978, 6, 972, 980, 979, 6, 973, 981, 980, 6, 975, 981, 974, 6, 969, 982, 975, 6, 977, 983, 976, 6, 978, 984, 977, 6, 978, 986, 985, 6, 979, 987, 986, 6, 980, 988, 987, 6, 981, 989, 988, 6, 976, 989, 982, 6, 984, 990, 983, 6, 985, 991, 984, 6, 985, 993, 992, 6, 986, 994, 993, 6, 987, 995, 994, 6, 988, 996, 995, 6, 983, 996, 989, 6, 964, 963, 967, 6, 994, 995, 996, 6, 998, 1004, 997, 6, 999, 1005, 998, 6, 999, 1007, 1006, 6, 1e3, 1008, 1007, 6, 1001, 1009, 1008, 6, 1002, 1010, 1009, 6, 997, 1010, 1003, 6, 1005, 1011, 1004, 6, 1006, 1012, 1005, 6, 1006, 1014, 1013, 6, 1007, 1015, 1014, 6, 1008, 1016, 1015, 6, 1010, 1016, 1009, 6, 1004, 1017, 1010, 6, 1012, 1018, 1011, 6, 1013, 1019, 1012, 6, 1013, 1021, 1020, 6, 1014, 1022, 1021, 6, 1015, 1023, 1022, 6, 1016, 1024, 1023, 6, 1011, 1024, 1017, 6, 1019, 1025, 1018, 6, 1020, 1026, 1019, 6, 1020, 1028, 1027, 6, 1021, 1029, 1028, 6, 1022, 1030, 1029, 6, 1023, 1031, 1030, 6, 1018, 1031, 1024, 6, 999, 998, 1002, 6, 1029, 1030, 1031, 6, 1033, 1039, 1032, 6, 1034, 1040, 1033, 6, 1034, 1042, 1041, 6, 1035, 1043, 1042, 6, 1036, 1044, 1043, 6, 1037, 1045, 1044, 6, 1032, 1045, 1038, 6, 1040, 1046, 1039, 6, 1041, 1047, 1040, 6, 1041, 1049, 1048, 6, 1042, 1050, 1049, 6, 1043, 1051, 1050, 6, 1045, 1051, 1044, 6, 1039, 1052, 1045, 6, 1047, 1053, 1046, 6, 1048, 1054, 1047, 6, 1049, 1055, 1048, 6, 1049, 1057, 1056, 6, 1050, 1058, 1057, 6, 1051, 1059, 1058, 6, 1046, 1059, 1052, 6, 1054, 1060, 1053, 6, 1055, 1061, 1054, 6, 1056, 1062, 1055, 6, 1056, 1064, 1063, 6, 1057, 1065, 1064, 6, 1058, 1066, 1065, 6, 1053, 1066, 1059, 6, 1034, 1033, 1037, 6, 1064, 1065, 1066, 6, 1068, 1074, 1067, 6, 1069, 1075, 1068, 6, 1069, 1077, 1076, 6, 1070, 1078, 1077, 6, 1071, 1079, 1078, 6, 1072, 1080, 1079, 6, 1067, 1080, 1073, 6, 1075, 1081, 1074, 6, 1076, 1082, 1075, 6, 1076, 1084, 1083, 6, 1077, 1085, 1084, 6, 1078, 1086, 1085, 6, 1080, 1086, 1079, 6, 1074, 1087, 1080, 6, 1082, 1088, 1081, 6, 1083, 1089, 1082, 6, 1084, 1090, 1083, 6, 1084, 1092, 1091, 6, 1085, 1093, 1092, 6, 1086, 1094, 1093, 6, 1081, 1094, 1087, 6, 1089, 1095, 1088, 6, 1090, 1096, 1089, 6, 1091, 1097, 1090, 6, 1091, 1099, 1098, 6, 1092, 1100, 1099, 6, 1093, 1101, 1100, 6, 1088, 1101, 1094, 6, 1069, 1068, 1072, 6, 1099, 1100, 1101, 6, 1103, 1109, 1102, 6, 1104, 1110, 1103, 6, 1104, 1112, 1111, 6, 1105, 1113, 1112, 6, 1106, 1114, 1113, 6, 1107, 1115, 1114, 6, 1102, 1115, 1108, 6, 1110, 1116, 1109, 6, 1111, 1117, 1110, 6, 1111, 1119, 1118, 6, 1112, 1120, 1119, 6, 1113, 1121, 1120, 6, 1114, 1122, 1121, 6, 1109, 1122, 1115, 6, 1117, 1123, 1116, 6, 1118, 1124, 1117, 6, 1119, 1125, 1118, 6, 1119, 1127, 1126, 6, 1120, 1128, 1127, 6, 1121, 1129, 1128, 6, 1122, 1123, 1129, 6, 1124, 1130, 1123, 6, 1125, 1131, 1124, 6, 1126, 1132, 1125, 6, 1126, 1134, 1133, 6, 1127, 1135, 1134, 6, 1128, 1136, 1135, 6, 1129, 1130, 1136, 6, 1104, 1103, 1107, 6, 1134, 1135, 1136, 6, 1138, 1144, 1137, 6, 1139, 1145, 1138, 6, 1139, 1147, 1146, 6, 1140, 1148, 1147, 6, 1141, 1149, 1148, 6, 1142, 1150, 1149, 6, 1137, 1150, 1143, 6, 1145, 1151, 1144, 6, 1146, 1152, 1145, 6, 1146, 1154, 1153, 6, 1147, 1155, 1154, 6, 1148, 1156, 1155, 6, 1149, 1157, 1156, 6, 1144, 1157, 1150, 6, 1152, 1158, 1151, 6, 1153, 1159, 1152, 6, 1154, 1160, 1153, 6, 1154, 1162, 1161, 6, 1155, 1163, 1162, 6, 1156, 1164, 1163, 6, 1157, 1158, 1164, 6, 1159, 1165, 1158, 6, 1160, 1166, 1159, 6, 1161, 1167, 1160, 6, 1161, 1169, 1168, 6, 1162, 1170, 1169, 6, 1163, 1171, 1170, 6, 1164, 1165, 1171, 6, 1139, 1138, 1142, 6, 1169, 1170, 1171, 6, 1173, 1184, 1172, 6, 1174, 1185, 1173, 6, 1175, 1186, 1174, 6, 1176, 1187, 1175, 6, 1177, 1188, 1176, 6, 1178, 1189, 1177, 6, 1178, 1191, 1190, 6, 1179, 1192, 1191, 6, 1180, 1193, 1192, 6, 1181, 1194, 1193, 6, 1182, 1195, 1194, 6, 1183, 1184, 1195, 6, 1185, 1196, 1184, 6, 1186, 1197, 1185, 6, 1187, 1198, 1186, 6, 1188, 1199, 1187, 6, 1189, 1200, 1188, 6, 1189, 1202, 1201, 6, 1191, 1202, 1190, 6, 1191, 1204, 1203, 6, 1192, 1205, 1204, 6, 1193, 1206, 1205, 6, 1194, 1207, 1206, 6, 1195, 1196, 1207, 6, 1196, 1209, 1208, 6, 1197, 1210, 1209, 6, 1198, 1211, 1210, 6, 1200, 1211, 1199, 6, 1201, 1212, 1200, 6, 1202, 1213, 1201, 6, 1202, 1215, 1214, 6, 1203, 1216, 1215, 6, 1204, 1217, 1216, 6, 1206, 1217, 1205, 6, 1207, 1218, 1206, 6, 1196, 1219, 1207, 6, 1174, 1173, 1182, 6, 1217, 1218, 1211, 6, 1221, 1232, 1220, 4, 1222, 1233, 1221, 4, 1223, 1234, 1222, 4, 1223, 1236, 1235, 4, 1224, 1237, 1236, 4, 1225, 1238, 1237, 4, 1227, 1238, 1226, 4, 1228, 1239, 1227, 4, 1229, 1240, 1228, 4, 1229, 1242, 1241, 4, 1230, 1243, 1242, 4, 1231, 1232, 1243, 4, 1222, 1221, 1230, 4, 1241, 1242, 1235, 4, 1, 25, 24, 6, 2, 26, 25, 6, 3, 27, 26, 6, 4, 28, 27, 6, 5, 29, 28, 6, 6, 30, 29, 6, 6, 7, 31, 6, 7, 8, 32, 6, 8, 9, 33, 6, 9, 10, 34, 6, 10, 11, 35, 6, 11, 12, 36, 6, 13, 37, 36, 6, 14, 38, 37, 6, 15, 39, 38, 6, 16, 40, 39, 6, 17, 41, 40, 6, 18, 42, 41, 6, 18, 19, 43, 6, 19, 20, 44, 6, 20, 21, 45, 6, 21, 22, 46, 6, 22, 23, 47, 6, 23, 0, 24, 6, 24, 25, 49, 6, 25, 26, 50, 6, 26, 27, 51, 6, 27, 28, 52, 6, 28, 29, 53, 6, 29, 30, 54, 6, 30, 31, 55, 6, 31, 32, 56, 6, 32, 33, 57, 6, 33, 34, 58, 6, 34, 35, 59, 6, 35, 36, 60, 6, 37, 61, 60, 6, 38, 62, 61, 6, 39, 63, 62, 6, 40, 64, 63, 6, 41, 65, 64, 6, 42, 66, 65, 6, 43, 67, 66, 6, 44, 68, 67, 6, 45, 69, 68, 6, 46, 70, 69, 6, 47, 71, 70, 6, 24, 48, 71, 6, 48, 49, 73, 6, 49, 50, 74, 6, 50, 51, 75, 6, 51, 52, 76, 6, 52, 53, 77, 6, 53, 54, 78, 6, 54, 55, 79, 6, 55, 56, 80, 6, 56, 57, 81, 6, 57, 58, 82, 6, 58, 59, 83, 6, 59, 60, 84, 6, 61, 85, 84, 6, 62, 86, 85, 6, 63, 87, 86, 6, 64, 88, 87, 6, 65, 89, 88, 6, 66, 90, 89, 6, 67, 91, 90, 6, 68, 92, 91, 6, 69, 93, 92, 6, 70, 94, 93, 6, 71, 95, 94, 6, 48, 72, 95, 6, 73, 97, 96, 6, 74, 98, 97, 6, 75, 99, 98, 6, 76, 100, 99, 6, 77, 101, 100, 6, 78, 102, 101, 6, 79, 103, 102, 6, 80, 104, 103, 6, 81, 105, 104, 6, 82, 106, 105, 6, 83, 107, 106, 6, 84, 108, 107, 6, 84, 85, 109, 6, 85, 86, 110, 6, 86, 87, 111, 6, 87, 88, 112, 6, 88, 89, 113, 6, 89, 90, 114, 6, 90, 91, 115, 6, 91, 92, 116, 6, 92, 93, 117, 6, 93, 94, 118, 6, 94, 95, 119, 6, 95, 72, 96, 6, 96, 97, 121, 6, 97, 98, 122, 6, 98, 99, 123, 6, 99, 100, 124, 6, 101, 125, 124, 6, 102, 126, 125, 6, 103, 127, 126, 6, 104, 128, 127, 6, 105, 129, 128, 6, 106, 130, 129, 6, 107, 131, 130, 6, 108, 132, 131, 6, 108, 109, 133, 6, 109, 110, 134, 6, 110, 111, 135, 6, 111, 112, 136, 6, 112, 113, 137, 6, 113, 114, 138, 6, 114, 115, 139, 6, 115, 116, 140, 6, 117, 141, 140, 6, 118, 142, 141, 6, 119, 143, 142, 6, 96, 120, 143, 6, 121, 145, 144, 6, 122, 146, 145, 6, 123, 147, 146, 6, 124, 148, 147, 6, 125, 149, 148, 6, 126, 150, 149, 6, 126, 127, 151, 6, 127, 128, 152, 6, 128, 129, 153, 6, 129, 130, 154, 6, 130, 131, 155, 6, 131, 132, 156, 6, 133, 157, 156, 6, 134, 158, 157, 6, 135, 159, 158, 6, 136, 160, 159, 6, 137, 161, 160, 6, 138, 162, 161, 6, 138, 139, 163, 6, 139, 140, 164, 6, 140, 141, 165, 6, 141, 142, 166, 6, 142, 143, 167, 6, 143, 120, 144, 6, 145, 169, 168, 6, 146, 170, 169, 6, 147, 171, 170, 6, 147, 148, 172, 6, 148, 149, 173, 6, 149, 150, 174, 6, 150, 151, 175, 6, 151, 152, 176, 6, 152, 153, 177, 6, 153, 154, 178, 6, 154, 155, 179, 6, 155, 156, 180, 6, 157, 181, 180, 6, 158, 182, 181, 6, 159, 183, 182, 6, 160, 184, 183, 6, 161, 185, 184, 6, 162, 186, 185, 6, 163, 187, 186, 6, 164, 188, 187, 6, 165, 189, 188, 6, 165, 166, 190, 6, 166, 167, 191, 6, 167, 144, 168, 6, 0, 23, 13, 6, 23, 22, 14, 6, 22, 21, 15, 6, 21, 20, 16, 6, 20, 19, 17, 6, 19, 18, 17, 6, 17, 16, 20, 6, 16, 15, 21, 6, 15, 14, 22, 6, 14, 13, 23, 6, 13, 12, 0, 6, 12, 11, 0, 6, 11, 10, 1, 6, 0, 11, 1, 6, 10, 9, 2, 6, 9, 8, 3, 6, 2, 9, 3, 6, 8, 7, 4, 6, 7, 6, 5, 6, 4, 7, 5, 6, 4, 3, 8, 6, 191, 168, 169, 6, 169, 170, 191, 6, 170, 171, 190, 6, 191, 170, 190, 6, 171, 172, 188, 6, 172, 173, 187, 6, 173, 174, 187, 6, 174, 175, 186, 6, 187, 174, 186, 6, 175, 176, 184, 6, 176, 177, 183, 6, 177, 178, 183, 6, 178, 179, 182, 6, 183, 178, 182, 6, 179, 180, 181, 6, 181, 182, 179, 6, 183, 184, 176, 6, 184, 185, 175, 6, 185, 186, 175, 6, 187, 188, 172, 6, 188, 189, 171, 6, 193, 200, 199, 6, 194, 201, 200, 6, 194, 195, 202, 6, 195, 196, 203, 6, 196, 197, 204, 6, 197, 198, 205, 6, 192, 199, 205, 6, 200, 207, 206, 6, 201, 208, 207, 6, 201, 202, 209, 6, 202, 203, 210, 6, 203, 204, 211, 6, 204, 205, 212, 6, 199, 206, 212, 6, 207, 214, 213, 6, 208, 215, 214, 6, 209, 216, 215, 6, 210, 217, 216, 6, 210, 211, 218, 6, 211, 212, 219, 6, 212, 206, 213, 6, 214, 221, 220, 6, 215, 222, 221, 6, 216, 223, 222, 6, 217, 224, 223, 6, 217, 218, 225, 6, 218, 219, 226, 6, 219, 213, 220, 6, 192, 198, 193, 6, 198, 197, 193, 6, 197, 196, 195, 6, 195, 194, 197, 6, 226, 220, 224, 6, 220, 221, 223, 6, 221, 222, 223, 6, 223, 224, 220, 6, 228, 235, 234, 6, 229, 236, 235, 6, 229, 230, 237, 6, 230, 231, 238, 6, 231, 232, 239, 6, 232, 233, 240, 6, 227, 234, 240, 6, 235, 242, 241, 6, 236, 243, 242, 6, 237, 244, 243, 6, 237, 238, 245, 6, 238, 239, 246, 6, 239, 240, 247, 6, 234, 241, 247, 6, 242, 249, 248, 6, 243, 250, 249, 6, 244, 251, 250, 6, 245, 252, 251, 6, 245, 246, 253, 6, 246, 247, 254, 6, 247, 241, 248, 6, 249, 256, 255, 6, 250, 257, 256, 6, 251, 258, 257, 6, 252, 259, 258, 6, 252, 253, 260, 6, 253, 254, 261, 6, 254, 248, 255, 6, 227, 233, 228, 6, 233, 232, 228, 6, 232, 231, 230, 6, 230, 229, 232, 6, 261, 255, 259, 6, 255, 256, 258, 6, 256, 257, 258, 6, 258, 259, 255, 6, 263, 270, 269, 6, 264, 271, 270, 6, 264, 265, 272, 6, 265, 266, 273, 6, 266, 267, 274, 6, 267, 268, 275, 6, 262, 269, 275, 6, 270, 277, 276, 6, 271, 278, 277, 6, 272, 279, 278, 6, 273, 280, 279, 6, 273, 274, 281, 6, 274, 275, 282, 6, 275, 269, 276, 6, 276, 277, 284, 6, 278, 285, 284, 6, 279, 286, 285, 6, 280, 287, 286, 6, 280, 281, 288, 6, 281, 282, 289, 6, 282, 276, 283, 6, 283, 284, 291, 6, 285, 292, 291, 6, 286, 293, 292, 6, 287, 294, 293, 6, 287, 288, 295, 6, 288, 289, 296, 6, 289, 283, 290, 6, 262, 268, 263, 6, 268, 267, 263, 6, 267, 266, 265, 6, 265, 264, 267, 6, 296, 290, 294, 6, 290, 291, 293, 6, 291, 292, 293, 6, 293, 294, 290, 6, 298, 305, 304, 6, 299, 306, 305, 6, 299, 300, 307, 6, 300, 301, 308, 6, 301, 302, 309, 6, 302, 303, 310, 6, 297, 304, 310, 6, 304, 305, 312, 6, 306, 313, 312, 6, 307, 314, 313, 6, 308, 315, 314, 6, 309, 316, 315, 6, 309, 310, 317, 6, 310, 304, 311, 6, 311, 312, 319, 6, 313, 320, 319, 6, 314, 321, 320, 6, 315, 322, 321, 6, 315, 316, 323, 6, 316, 317, 324, 6, 317, 311, 318, 6, 318, 319, 326, 6, 320, 327, 326, 6, 321, 328, 327, 6, 322, 329, 328, 6, 322, 323, 330, 6, 323, 324, 331, 6, 324, 318, 325, 6, 297, 303, 298, 6, 303, 302, 298, 6, 302, 301, 300, 6, 300, 299, 302, 6, 331, 325, 329, 6, 325, 326, 328, 6, 326, 327, 328, 6, 328, 329, 325, 6, 339, 340, 333, 6, 340, 341, 334, 6, 334, 341, 342, 6, 335, 342, 343, 6, 336, 343, 344, 6, 337, 344, 345, 6, 345, 339, 332, 6, 339, 346, 347, 6, 347, 348, 341, 6, 348, 349, 342, 6, 349, 350, 343, 6, 350, 351, 344, 6, 344, 351, 352, 6, 345, 352, 346, 6, 346, 353, 354, 6, 354, 355, 348, 6, 355, 356, 349, 6, 356, 357, 350, 6, 350, 357, 358, 6, 351, 358, 359, 6, 352, 359, 353, 6, 353, 360, 361, 6, 361, 362, 355, 6, 362, 363, 356, 6, 363, 364, 357, 6, 357, 364, 365, 6, 358, 365, 366, 6, 359, 366, 360, 6, 337, 338, 333, 6, 338, 332, 333, 6, 333, 334, 337, 6, 334, 335, 336, 6, 361, 360, 363, 6, 360, 366, 364, 6, 366, 365, 364, 6, 364, 363, 360, 6, 368, 375, 374, 6, 369, 376, 375, 6, 369, 370, 377, 6, 370, 371, 378, 6, 371, 372, 379, 6, 372, 373, 380, 6, 367, 374, 380, 6, 374, 375, 382, 6, 375, 376, 383, 6, 377, 384, 383, 6, 378, 385, 384, 6, 379, 386, 385, 6, 379, 380, 387, 6, 380, 374, 381, 6, 381, 382, 389, 6, 383, 390, 389, 6, 384, 391, 390, 6, 385, 392, 391, 6, 386, 393, 392, 6, 386, 387, 394, 6, 387, 381, 388, 6, 388, 389, 396, 6, 390, 397, 396, 6, 391, 398, 397, 6, 392, 399, 398, 6, 393, 400, 399, 6, 393, 394, 401, 6, 394, 388, 395, 6, 367, 373, 368, 6, 373, 372, 368, 6, 372, 371, 370, 6, 370, 369, 372, 6, 401, 395, 399, 6, 395, 396, 398, 6, 396, 397, 398, 6, 398, 399, 395, 6, 403, 410, 409, 6, 404, 411, 410, 6, 404, 405, 412, 6, 405, 406, 413, 6, 406, 407, 414, 6, 407, 408, 415, 6, 402, 409, 415, 6, 409, 410, 417, 6, 410, 411, 418, 6, 412, 419, 418, 6, 413, 420, 419, 6, 414, 421, 420, 6, 415, 422, 421, 6, 415, 409, 416, 6, 416, 417, 424, 6, 417, 418, 425, 6, 419, 426, 425, 6, 420, 427, 426, 6, 421, 428, 427, 6, 421, 422, 429, 6, 422, 416, 423, 6, 423, 424, 431, 6, 425, 432, 431, 6, 426, 433, 432, 6, 427, 434, 433, 6, 428, 435, 434, 6, 428, 429, 436, 6, 429, 423, 430, 6, 402, 408, 403, 6, 408, 407, 403, 6, 407, 406, 405, 6, 405, 404, 407, 6, 436, 430, 434, 6, 430, 431, 433, 6, 431, 432, 433, 6, 433, 434, 430, 6, 438, 445, 444, 6, 439, 446, 445, 6, 439, 440, 447, 6, 440, 441, 448, 6, 441, 442, 449, 6, 442, 443, 450, 6, 437, 444, 450, 6, 444, 445, 452, 6, 445, 446, 453, 6, 446, 447, 454, 6, 448, 455, 454, 6, 449, 456, 455, 6, 450, 457, 456, 6, 444, 451, 457, 6, 451, 452, 459, 6, 452, 453, 460, 6, 454, 461, 460, 6, 455, 462, 461, 6, 456, 463, 462, 6, 456, 457, 464, 6, 457, 451, 458, 6, 458, 459, 466, 6, 459, 460, 467, 6, 461, 468, 467, 6, 462, 469, 468, 6, 463, 470, 469, 6, 463, 464, 471, 6, 464, 458, 465, 6, 437, 443, 438, 6, 443, 442, 438, 6, 442, 441, 440, 6, 440, 439, 442, 6, 471, 465, 469, 6, 465, 466, 468, 6, 466, 467, 468, 6, 468, 469, 465, 6, 473, 480, 479, 6, 474, 481, 480, 6, 474, 475, 482, 6, 475, 476, 483, 6, 476, 477, 484, 6, 477, 478, 485, 6, 472, 479, 485, 6, 480, 487, 486, 6, 480, 481, 488, 6, 481, 482, 489, 6, 482, 483, 490, 6, 484, 491, 490, 6, 485, 492, 491, 6, 479, 486, 492, 6, 486, 487, 494, 6, 487, 488, 495, 6, 489, 496, 495, 6, 490, 497, 496, 6, 491, 498, 497, 6, 492, 499, 498, 6, 492, 486, 493, 6, 493, 494, 501, 6, 494, 495, 502, 6, 496, 503, 502, 6, 497, 504, 503, 6, 498, 505, 504, 6, 498, 499, 506, 6, 499, 493, 500, 6, 472, 478, 473, 6, 478, 477, 473, 6, 477, 476, 475, 6, 475, 474, 477, 6, 506, 500, 504, 6, 500, 501, 503, 6, 501, 502, 503, 6, 503, 504, 500, 6, 508, 515, 514, 6, 509, 516, 515, 6, 509, 510, 517, 6, 510, 511, 518, 6, 511, 512, 519, 6, 512, 513, 520, 6, 507, 514, 520, 6, 515, 522, 521, 6, 515, 516, 523, 6, 516, 517, 524, 6, 517, 518, 525, 6, 519, 526, 525, 6, 520, 527, 526, 6, 514, 521, 527, 6, 521, 522, 529, 6, 522, 523, 530, 6, 524, 531, 530, 6, 525, 532, 531, 6, 526, 533, 532, 6, 527, 534, 533, 6, 527, 521, 528, 6, 528, 529, 536, 6, 529, 530, 537, 6, 531, 538, 537, 6, 532, 539, 538, 6, 533, 540, 539, 6, 534, 541, 540, 6, 534, 528, 535, 6, 507, 513, 508, 6, 513, 512, 508, 6, 512, 511, 510, 6, 510, 509, 512, 6, 541, 535, 539, 6, 535, 536, 538, 6, 536, 537, 538, 6, 538, 539, 535, 6, 543, 550, 549, 6, 544, 551, 550, 6, 544, 545, 552, 6, 545, 546, 553, 6, 546, 547, 554, 6, 547, 548, 555, 6, 542, 549, 555, 6, 550, 557, 556, 6, 550, 551, 558, 6, 551, 552, 559, 6, 552, 553, 560, 6, 554, 561, 560, 6, 555, 562, 561, 6, 549, 556, 562, 6, 556, 557, 564, 6, 557, 558, 565, 6, 559, 566, 565, 6, 560, 567, 566, 6, 561, 568, 567, 6, 562, 569, 568, 6, 562, 556, 563, 6, 563, 564, 571, 6, 564, 565, 572, 6, 566, 573, 572, 6, 567, 574, 573, 6, 568, 575, 574, 6, 569, 576, 575, 6, 569, 563, 570, 6, 542, 548, 543, 6, 548, 547, 543, 6, 547, 546, 545, 6, 545, 544, 547, 6, 576, 570, 574, 6, 570, 571, 573, 6, 571, 572, 573, 6, 573, 574, 570, 6, 578, 585, 584, 6, 579, 586, 585, 6, 579, 580, 587, 6, 580, 581, 588, 6, 581, 582, 589, 6, 583, 590, 589, 6, 577, 584, 590, 6, 585, 592, 591, 6, 585, 586, 593, 6, 586, 587, 594, 6, 587, 588, 595, 6, 589, 596, 595, 6, 590, 597, 596, 6, 584, 591, 597, 6, 591, 592, 599, 6, 592, 593, 600, 6, 593, 594, 601, 6, 595, 602, 601, 6, 596, 603, 602, 6, 597, 604, 603, 6, 597, 591, 598, 6, 598, 599, 606, 6, 599, 600, 607, 6, 600, 601, 608, 6, 602, 609, 608, 6, 603, 610, 609, 6, 604, 611, 610, 6, 604, 598, 605, 6, 577, 583, 578, 6, 583, 582, 578, 6, 582, 581, 580, 6, 580, 579, 582, 6, 611, 605, 609, 6, 605, 606, 608, 6, 606, 607, 608, 6, 608, 609, 605, 6, 613, 620, 619, 6, 614, 621, 620, 6, 614, 615, 622, 6, 615, 616, 623, 6, 616, 617, 624, 6, 618, 625, 624, 6, 612, 619, 625, 6, 620, 627, 626, 6, 620, 621, 628, 6, 621, 622, 629, 6, 622, 623, 630, 6, 624, 631, 630, 6, 625, 632, 631, 6, 619, 626, 632, 6, 626, 627, 634, 6, 627, 628, 635, 6, 628, 629, 636, 6, 630, 637, 636, 6, 631, 638, 637, 6, 632, 639, 638, 6, 632, 626, 633, 6, 633, 634, 641, 6, 634, 635, 642, 6, 635, 636, 643, 6, 637, 644, 643, 6, 638, 645, 644, 6, 639, 646, 645, 6, 639, 633, 640, 6, 612, 618, 613, 6, 618, 617, 613, 6, 617, 616, 615, 6, 615, 614, 617, 6, 646, 640, 644, 6, 640, 641, 643, 6, 641, 642, 643, 6, 643, 644, 640, 6, 648, 655, 654, 6, 649, 656, 655, 6, 649, 650, 657, 6, 650, 651, 658, 6, 651, 652, 659, 6, 653, 660, 659, 6, 647, 654, 660, 6, 655, 662, 661, 6, 655, 656, 663, 6, 656, 657, 664, 6, 657, 658, 665, 6, 659, 666, 665, 6, 660, 667, 666, 6, 654, 661, 667, 6, 661, 662, 669, 6, 662, 663, 670, 6, 663, 664, 671, 6, 665, 672, 671, 6, 666, 673, 672, 6, 667, 674, 673, 6, 661, 668, 674, 6, 668, 669, 676, 6, 669, 670, 677, 6, 670, 671, 678, 6, 672, 679, 678, 6, 673, 680, 679, 6, 674, 681, 680, 6, 668, 675, 681, 6, 647, 653, 648, 6, 653, 652, 648, 6, 652, 651, 650, 6, 650, 649, 652, 6, 681, 675, 679, 6, 675, 676, 678, 6, 676, 677, 678, 6, 678, 679, 675, 6, 683, 690, 689, 6, 684, 691, 690, 6, 684, 685, 692, 6, 685, 686, 693, 6, 686, 687, 694, 6, 688, 695, 694, 6, 682, 689, 695, 6, 690, 697, 696, 6, 690, 691, 698, 6, 691, 692, 699, 6, 692, 693, 700, 6, 694, 701, 700, 6, 695, 702, 701, 6, 689, 696, 702, 6, 696, 697, 704, 6, 697, 698, 705, 6, 698, 699, 706, 6, 700, 707, 706, 6, 701, 708, 707, 6, 702, 709, 708, 6, 696, 703, 709, 6, 703, 704, 711, 6, 704, 705, 712, 6, 705, 706, 713, 6, 707, 714, 713, 6, 708, 715, 714, 6, 709, 716, 715, 6, 703, 710, 716, 6, 682, 688, 683, 6, 688, 687, 683, 6, 687, 686, 685, 6, 685, 684, 687, 6, 716, 710, 714, 6, 710, 711, 713, 6, 711, 712, 713, 6, 713, 714, 710, 6, 718, 725, 724, 6, 719, 726, 725, 6, 719, 720, 727, 6, 720, 721, 728, 6, 721, 722, 729, 6, 723, 730, 729, 6, 717, 724, 730, 6, 725, 732, 731, 6, 725, 726, 733, 6, 726, 727, 734, 6, 727, 728, 735, 6, 729, 736, 735, 6, 730, 737, 736, 6, 724, 731, 737, 6, 731, 732, 739, 6, 732, 733, 740, 6, 733, 734, 741, 6, 734, 735, 742, 6, 736, 743, 742, 6, 737, 744, 743, 6, 731, 738, 744, 6, 738, 739, 746, 6, 739, 740, 747, 6, 740, 741, 748, 6, 741, 742, 749, 6, 743, 750, 749, 6, 744, 751, 750, 6, 738, 745, 751, 6, 717, 723, 718, 6, 723, 722, 718, 6, 722, 721, 720, 6, 720, 719, 722, 6, 751, 745, 749, 6, 745, 746, 748, 6, 746, 747, 748, 6, 748, 749, 745, 6, 753, 760, 759, 6, 754, 761, 760, 6, 754, 755, 762, 6, 755, 756, 763, 6, 756, 757, 764, 6, 758, 765, 764, 6, 752, 759, 765, 6, 760, 767, 766, 6, 760, 761, 768, 6, 761, 762, 769, 6, 762, 763, 770, 6, 764, 771, 770, 6, 765, 772, 771, 6, 759, 766, 772, 6, 766, 767, 774, 6, 767, 768, 775, 6, 768, 769, 776, 6, 769, 770, 777, 6, 771, 778, 777, 6, 772, 779, 778, 6, 766, 773, 779, 6, 773, 774, 781, 6, 774, 775, 782, 6, 775, 776, 783, 6, 776, 777, 784, 6, 778, 785, 784, 6, 779, 786, 785, 6, 773, 780, 786, 6, 752, 758, 753, 6, 758, 757, 753, 6, 757, 756, 755, 6, 755, 754, 757, 6, 786, 780, 784, 6, 780, 781, 783, 6, 781, 782, 783, 6, 783, 784, 780, 6, 788, 795, 794, 6, 789, 796, 795, 6, 789, 790, 797, 6, 790, 791, 798, 6, 791, 792, 799, 6, 793, 800, 799, 6, 787, 794, 800, 6, 795, 802, 801, 6, 795, 796, 803, 6, 796, 797, 804, 6, 797, 798, 805, 6, 799, 806, 805, 6, 800, 807, 806, 6, 794, 801, 807, 6, 802, 809, 808, 6, 802, 803, 810, 6, 803, 804, 811, 6, 804, 805, 812, 6, 806, 813, 812, 6, 807, 814, 813, 6, 801, 808, 814, 6, 809, 816, 815, 6, 809, 810, 817, 6, 810, 811, 818, 6, 811, 812, 819, 6, 813, 820, 819, 6, 814, 821, 820, 6, 808, 815, 821, 6, 787, 793, 788, 6, 793, 792, 788, 6, 792, 791, 790, 6, 790, 789, 792, 6, 821, 815, 819, 6, 815, 816, 818, 6, 816, 817, 818, 6, 818, 819, 815, 6, 823, 830, 829, 6, 824, 831, 830, 6, 824, 825, 832, 6, 825, 826, 833, 6, 826, 827, 834, 6, 828, 835, 834, 6, 822, 829, 835, 6, 830, 837, 836, 6, 830, 831, 838, 6, 831, 832, 839, 6, 832, 833, 840, 6, 834, 841, 840, 6, 835, 842, 841, 6, 829, 836, 842, 6, 837, 844, 843, 6, 837, 838, 845, 6, 838, 839, 846, 6, 839, 840, 847, 6, 841, 848, 847, 6, 842, 849, 848, 6, 836, 843, 849, 6, 844, 851, 850, 6, 844, 845, 852, 6, 845, 846, 853, 6, 846, 847, 854, 6, 847, 848, 855, 6, 849, 856, 855, 6, 843, 850, 856, 6, 822, 828, 823, 6, 828, 827, 823, 6, 827, 826, 825, 6, 825, 824, 827, 6, 856, 850, 854, 6, 850, 851, 853, 6, 851, 852, 853, 6, 853, 854, 850, 6, 858, 865, 864, 6, 859, 866, 865, 6, 859, 860, 867, 6, 860, 861, 868, 6, 861, 862, 869, 6, 863, 870, 869, 6, 857, 864, 870, 6, 865, 872, 871, 6, 865, 866, 873, 6, 866, 867, 874, 6, 867, 868, 875, 6, 868, 869, 876, 6, 870, 877, 876, 6, 864, 871, 877, 6, 872, 879, 878, 6, 872, 873, 880, 6, 873, 874, 881, 6, 874, 875, 882, 6, 875, 876, 883, 6, 877, 884, 883, 6, 871, 878, 884, 6, 879, 886, 885, 6, 879, 880, 887, 6, 880, 881, 888, 6, 881, 882, 889, 6, 882, 883, 890, 6, 884, 891, 890, 6, 878, 885, 891, 6, 857, 863, 858, 6, 863, 862, 858, 6, 862, 861, 860, 6, 860, 859, 862, 6, 891, 885, 889, 6, 885, 886, 888, 6, 886, 887, 888, 6, 888, 889, 885, 6, 893, 900, 899, 6, 894, 901, 900, 6, 894, 895, 902, 6, 895, 896, 903, 6, 896, 897, 904, 6, 898, 905, 904, 6, 892, 899, 905, 6, 900, 907, 906, 6, 900, 901, 908, 6, 901, 902, 909, 6, 902, 903, 910, 6, 903, 904, 911, 6, 905, 912, 911, 6, 899, 906, 912, 6, 907, 914, 913, 6, 907, 908, 915, 6, 908, 909, 916, 6, 909, 910, 917, 6, 910, 911, 918, 6, 912, 919, 918, 6, 906, 913, 919, 6, 914, 921, 920, 6, 915, 922, 921, 6, 915, 916, 923, 6, 916, 917, 924, 6, 917, 918, 925, 6, 919, 926, 925, 6, 913, 920, 926, 6, 892, 898, 893, 6, 898, 897, 893, 6, 897, 896, 895, 6, 895, 894, 897, 6, 926, 920, 924, 6, 920, 921, 923, 6, 921, 922, 923, 6, 923, 924, 920, 6, 928, 935, 934, 6, 929, 936, 935, 6, 929, 930, 937, 6, 930, 931, 938, 6, 931, 932, 939, 6, 933, 940, 939, 6, 927, 934, 940, 6, 935, 942, 941, 6, 936, 943, 942, 6, 936, 937, 944, 6, 937, 938, 945, 6, 938, 939, 946, 6, 940, 947, 946, 6, 934, 941, 947, 6, 942, 949, 948, 6, 943, 950, 949, 6, 943, 944, 951, 6, 944, 945, 952, 6, 945, 946, 953, 6, 947, 954, 953, 6, 941, 948, 954, 6, 949, 956, 955, 6, 950, 957, 956, 6, 950, 951, 958, 6, 951, 952, 959, 6, 952, 953, 960, 6, 954, 961, 960, 6, 948, 955, 961, 6, 927, 933, 928, 6, 933, 932, 928, 6, 932, 931, 930, 6, 930, 929, 932, 6, 961, 955, 959, 6, 955, 956, 958, 6, 956, 957, 958, 6, 958, 959, 955, 6, 963, 970, 969, 6, 964, 971, 970, 6, 964, 965, 972, 6, 965, 966, 973, 6, 966, 967, 974, 6, 967, 968, 975, 6, 962, 969, 975, 6, 970, 977, 976, 6, 971, 978, 977, 6, 971, 972, 979, 6, 972, 973, 980, 6, 973, 974, 981, 6, 975, 982, 981, 6, 969, 976, 982, 6, 977, 984, 983, 6, 978, 985, 984, 6, 978, 979, 986, 6, 979, 980, 987, 6, 980, 981, 988, 6, 981, 982, 989, 6, 976, 983, 989, 6, 984, 991, 990, 6, 985, 992, 991, 6, 985, 986, 993, 6, 986, 987, 994, 6, 987, 988, 995, 6, 988, 989, 996, 6, 983, 990, 996, 6, 962, 968, 963, 6, 968, 967, 963, 6, 967, 966, 965, 6, 965, 964, 967, 6, 996, 990, 994, 6, 990, 991, 993, 6, 991, 992, 993, 6, 993, 994, 990, 6, 998, 1005, 1004, 6, 999, 1006, 1005, 6, 999, 1e3, 1007, 6, 1e3, 1001, 1008, 6, 1001, 1002, 1009, 6, 1002, 1003, 1010, 6, 997, 1004, 1010, 6, 1005, 1012, 1011, 6, 1006, 1013, 1012, 6, 1006, 1007, 1014, 6, 1007, 1008, 1015, 6, 1008, 1009, 1016, 6, 1010, 1017, 1016, 6, 1004, 1011, 1017, 6, 1012, 1019, 1018, 6, 1013, 1020, 1019, 6, 1013, 1014, 1021, 6, 1014, 1015, 1022, 6, 1015, 1016, 1023, 6, 1016, 1017, 1024, 6, 1011, 1018, 1024, 6, 1019, 1026, 1025, 6, 1020, 1027, 1026, 6, 1020, 1021, 1028, 6, 1021, 1022, 1029, 6, 1022, 1023, 1030, 6, 1023, 1024, 1031, 6, 1018, 1025, 1031, 6, 997, 1003, 998, 6, 1003, 1002, 998, 6, 1002, 1001, 1e3, 6, 1e3, 999, 1002, 6, 1031, 1025, 1029, 6, 1025, 1026, 1028, 6, 1026, 1027, 1028, 6, 1028, 1029, 1025, 6, 1033, 1040, 1039, 6, 1034, 1041, 1040, 6, 1034, 1035, 1042, 6, 1035, 1036, 1043, 6, 1036, 1037, 1044, 6, 1037, 1038, 1045, 6, 1032, 1039, 1045, 6, 1040, 1047, 1046, 6, 1041, 1048, 1047, 6, 1041, 1042, 1049, 6, 1042, 1043, 1050, 6, 1043, 1044, 1051, 6, 1045, 1052, 1051, 6, 1039, 1046, 1052, 6, 1047, 1054, 1053, 6, 1048, 1055, 1054, 6, 1049, 1056, 1055, 6, 1049, 1050, 1057, 6, 1050, 1051, 1058, 6, 1051, 1052, 1059, 6, 1046, 1053, 1059, 6, 1054, 1061, 1060, 6, 1055, 1062, 1061, 6, 1056, 1063, 1062, 6, 1056, 1057, 1064, 6, 1057, 1058, 1065, 6, 1058, 1059, 1066, 6, 1053, 1060, 1066, 6, 1032, 1038, 1033, 6, 1038, 1037, 1033, 6, 1037, 1036, 1035, 6, 1035, 1034, 1037, 6, 1066, 1060, 1064, 6, 1060, 1061, 1063, 6, 1061, 1062, 1063, 6, 1063, 1064, 1060, 6, 1068, 1075, 1074, 6, 1069, 1076, 1075, 6, 1069, 1070, 1077, 6, 1070, 1071, 1078, 6, 1071, 1072, 1079, 6, 1072, 1073, 1080, 6, 1067, 1074, 1080, 6, 1075, 1082, 1081, 6, 1076, 1083, 1082, 6, 1076, 1077, 1084, 6, 1077, 1078, 1085, 6, 1078, 1079, 1086, 6, 1080, 1087, 1086, 6, 1074, 1081, 1087, 6, 1082, 1089, 1088, 6, 1083, 1090, 1089, 6, 1084, 1091, 1090, 6, 1084, 1085, 1092, 6, 1085, 1086, 1093, 6, 1086, 1087, 1094, 6, 1081, 1088, 1094, 6, 1089, 1096, 1095, 6, 1090, 1097, 1096, 6, 1091, 1098, 1097, 6, 1091, 1092, 1099, 6, 1092, 1093, 1100, 6, 1093, 1094, 1101, 6, 1088, 1095, 1101, 6, 1067, 1073, 1068, 6, 1073, 1072, 1068, 6, 1072, 1071, 1070, 6, 1070, 1069, 1072, 6, 1101, 1095, 1099, 6, 1095, 1096, 1098, 6, 1096, 1097, 1098, 6, 1098, 1099, 1095, 6, 1103, 1110, 1109, 6, 1104, 1111, 1110, 6, 1104, 1105, 1112, 6, 1105, 1106, 1113, 6, 1106, 1107, 1114, 6, 1107, 1108, 1115, 6, 1102, 1109, 1115, 6, 1110, 1117, 1116, 6, 1111, 1118, 1117, 6, 1111, 1112, 1119, 6, 1112, 1113, 1120, 6, 1113, 1114, 1121, 6, 1114, 1115, 1122, 6, 1109, 1116, 1122, 6, 1117, 1124, 1123, 6, 1118, 1125, 1124, 6, 1119, 1126, 1125, 6, 1119, 1120, 1127, 6, 1120, 1121, 1128, 6, 1121, 1122, 1129, 6, 1122, 1116, 1123, 6, 1124, 1131, 1130, 6, 1125, 1132, 1131, 6, 1126, 1133, 1132, 6, 1126, 1127, 1134, 6, 1127, 1128, 1135, 6, 1128, 1129, 1136, 6, 1129, 1123, 1130, 6, 1102, 1108, 1103, 6, 1108, 1107, 1103, 6, 1107, 1106, 1105, 6, 1105, 1104, 1107, 6, 1136, 1130, 1134, 6, 1130, 1131, 1133, 6, 1131, 1132, 1133, 6, 1133, 1134, 1130, 6, 1138, 1145, 1144, 6, 1139, 1146, 1145, 6, 1139, 1140, 1147, 6, 1140, 1141, 1148, 6, 1141, 1142, 1149, 6, 1142, 1143, 1150, 6, 1137, 1144, 1150, 6, 1145, 1152, 1151, 6, 1146, 1153, 1152, 6, 1146, 1147, 1154, 6, 1147, 1148, 1155, 6, 1148, 1149, 1156, 6, 1149, 1150, 1157, 6, 1144, 1151, 1157, 6, 1152, 1159, 1158, 6, 1153, 1160, 1159, 6, 1154, 1161, 1160, 6, 1154, 1155, 1162, 6, 1155, 1156, 1163, 6, 1156, 1157, 1164, 6, 1157, 1151, 1158, 6, 1159, 1166, 1165, 6, 1160, 1167, 1166, 6, 1161, 1168, 1167, 6, 1161, 1162, 1169, 6, 1162, 1163, 1170, 6, 1163, 1164, 1171, 6, 1164, 1158, 1165, 6, 1137, 1143, 1138, 6, 1143, 1142, 1138, 6, 1142, 1141, 1140, 6, 1140, 1139, 1142, 6, 1171, 1165, 1169, 6, 1165, 1166, 1168, 6, 1166, 1167, 1168, 6, 1168, 1169, 1165, 6, 1173, 1185, 1184, 6, 1174, 1186, 1185, 6, 1175, 1187, 1186, 6, 1176, 1188, 1187, 6, 1177, 1189, 1188, 6, 1178, 1190, 1189, 6, 1178, 1179, 1191, 6, 1179, 1180, 1192, 6, 1180, 1181, 1193, 6, 1181, 1182, 1194, 6, 1182, 1183, 1195, 6, 1183, 1172, 1184, 6, 1185, 1197, 1196, 6, 1186, 1198, 1197, 6, 1187, 1199, 1198, 6, 1188, 1200, 1199, 6, 1189, 1201, 1200, 6, 1189, 1190, 1202, 6, 1191, 1203, 1202, 6, 1191, 1192, 1204, 6, 1192, 1193, 1205, 6, 1193, 1194, 1206, 6, 1194, 1195, 1207, 6, 1195, 1184, 1196, 6, 1196, 1197, 1209, 6, 1197, 1198, 1210, 6, 1198, 1199, 1211, 6, 1200, 1212, 1211, 6, 1201, 1213, 1212, 6, 1202, 1214, 1213, 6, 1202, 1203, 1215, 6, 1203, 1204, 1216, 6, 1204, 1205, 1217, 6, 1206, 1218, 1217, 6, 1207, 1219, 1218, 6, 1196, 1208, 1219, 6, 1172, 1183, 1173, 6, 1183, 1182, 1173, 6, 1182, 1181, 1175, 6, 1181, 1180, 1176, 6, 1180, 1179, 1176, 6, 1179, 1178, 1177, 6, 1176, 1179, 1177, 6, 1176, 1175, 1181, 6, 1175, 1174, 1182, 6, 1219, 1208, 1209, 6, 1209, 1210, 1219, 6, 1210, 1211, 1218, 6, 1219, 1210, 1218, 6, 1211, 1212, 1216, 6, 1212, 1213, 1215, 6, 1213, 1214, 1215, 6, 1215, 1216, 1212, 6, 1216, 1217, 1211, 6, 1221, 1233, 1232, 4, 1222, 1234, 1233, 4, 1223, 1235, 1234, 4, 1223, 1224, 1236, 4, 1224, 1225, 1237, 4, 1225, 1226, 1238, 4, 1227, 1239, 1238, 4, 1228, 1240, 1239, 4, 1229, 1241, 1240, 4, 1229, 1230, 1242, 4, 1230, 1231, 1243, 4, 1231, 1220, 1232, 4, 1220, 1231, 1221, 4, 1231, 1230, 1221, 4, 1230, 1229, 1223, 4, 1229, 1228, 1224, 4, 1228, 1227, 1224, 4, 1227, 1226, 1225, 4, 1224, 1227, 1225, 4, 1224, 1223, 1229, 4, 1223, 1222, 1230, 4, 1243, 1232, 1233, 4, 1233, 1234, 1243, 4, 1234, 1235, 1242, 4, 1243, 1234, 1242, 4, 1235, 1236, 1240, 4, 1236, 1237, 1239, 4, 1237, 1238, 1239, 4, 1239, 1240, 1236, 4, 1240, 1241, 1235, 4]], "body1": [[0, 0, 8, 4.21, 0, 7.39, 7.78, 0, 5.66, 10.16, 0, 3.06, 11, 0, 0, 10.16, 0, -3.06, 7.78, 0, -5.66, 4.21, 0, -7.39, 0, 0, -8, -4.21, 0, -7.39, -7.78, 0, -5.66, -10.16, 0, -3.06, -11, 0, -0, -10.16, 0, 3.06, -7.78, 0, 5.66, -4.21, 0, 7.39, 0, 10, 7, 3.44, 10, 6.47, 6.36, 10, 4.95, 8.31, 10, 2.68, 9, 10, 0, 8.31, 10, -2.68, 6.36, 10, -4.95, 3.44, 10, -6.47, 0, 10, -7, -3.44, 10, -6.47, -6.36, 10, -4.95, -8.31, 10, -2.68, -9, 10, -0, -8.31, 10, 2.68, -6.36, 10, 4.95, -3.44, 10, 6.47, 0, 21, 7.8, 3.83, 21, 7.21, 7.07, 21, 5.52, 9.24, 21, 2.98, 10, 21, 0, 9.24, 21, -2.98, 7.07, 21, -5.52, 3.83, 21, -7.21, 0, 21, -7.8, -3.83, 21, -7.21, -7.07, 21, -5.52, -9.24, 21, -2.98, -10, 21, -0, -9.24, 21, 2.98, -7.07, 21, 5.52, -3.83, 21, 7.21, 0, 31, 8.3, 4.59, 31, 7.67, 8.49, 31, 5.87, 11.09, 31, 3.18, 12, 31, 0, 11.09, 31, -3.18, 8.49, 31, -5.87, 4.59, 31, -7.67, 0, 31, -8.3, -4.59, 31, -7.67, -8.49, 31, -5.87, -11.09, 31, -3.18, -12, 31, -0, -11.09, 31, 3.18, -8.49, 31, 5.87, -4.59, 31, 7.67, 0, 38, 6, 3.06, 38, 5.54, 5.66, 38, 4.24, 7.39, 38, 2.3, 8, 38, 0, 7.39, 38, -2.3, 5.66, 38, -4.24, 3.06, 38, -5.54, 0, 38, -6, -3.06, 38, -5.54, -5.66, 38, -4.24, -7.39, 38, -2.3, -8, 38, -0, -7.39, 38, 2.3, -5.66, 38, 4.24, -3.06, 38, 5.54, 0, 41, 6, 2.3, 41, 5.54, 4.24, 41, 4.24, 5.54, 41, 2.3, 6, 41, 0, 5.54, 41, -2.3, 4.24, 41, -4.24, 2.3, 41, -5.54, 0, 41, -6, -2.3, 41, -5.54, -4.24, 41, -4.24, -5.54, 41, -2.3, -6, 41, -0, -5.54, 41, 2.3, -4.24, 41, 4.24, -2.3, 41, 5.54, 0, 37, 5, 1.91, 37, 4.62, 3.54, 37, 3.54, 4.62, 37, 1.91, 5, 37, 0, 4.62, 37, -1.91, 3.54, 37, -3.54, 1.91, 37, -4.62, 0, 37, -5, -1.91, 37, -4.62, -3.54, 37, -3.54, -4.62, 37, -1.91, -5, 37, -0, -4.62, 37, 1.91, -3.54, 37, 3.54, -1.91, 37, 4.62, 0, 48, 5, 1.53, 48, 4.62, 2.83, 48, 3.54, 3.7, 48, 1.91, 4, 48, 0, 3.7, 48, -1.91, 2.83, 48, -3.54, 1.53, 48, -4.62, 0, 48, -5, -1.53, 48, -4.62, -2.83, 48, -3.54, -3.7, 48, -1.91, -4, 48, -0, -3.7, 48, 1.91, -2.83, 48, 3.54, -1.53, 48, 4.62, 0, 34, 8, 2.33, 34, 7.73, 4.5, 34, 6.93, 6.36, 34, 5.66, 7.79, 34, 4, 8.69, 34, 2.07, 9, 34, 0, 8.69, 34, -2.07, 7.79, 34, -4, 6.36, 34, -5.66, 4.5, 34, -6.93, 2.33, 34, -7.73, 0, 34, -8, -2.33, 34, -7.73, -4.5, 34, -6.93, -6.36, 34, -5.66, -7.79, 34, -4, -8.69, 34, -2.07, -9, 34, -0, -8.69, 34, 2.07, -7.79, 34, 4, -6.36, 34, 5.66, -4.5, 34, 6.93, -2.33, 34, 7.73, 0, 36, 9, 2.98, 36, 8.69, 5.75, 36, 7.79, 8.13, 36, 6.36, 9.96, 36, 4.5, 11.11, 36, 2.33, 11.5, 36, 0, 11.11, 36, -2.33, 9.96, 36, -4.5, 8.13, 36, -6.36, 5.75, 36, -7.79, 2.98, 36, -8.69, 0, 36, -9, -2.98, 36, -8.69, -5.75, 36, -7.79, -8.13, 36, -6.36, -9.96, 36, -4.5, -11.11, 36, -2.33, -11.5, 36, -0, -11.11, 36, 2.33, -9.96, 36, 4.5, -8.13, 36, 6.36, -5.75, 36, 7.79, -2.98, 36, 8.69, 0, 39, 9.2, 2.85, 39, 8.89, 5.5, 39, 7.97, 7.78, 39, 6.51, 9.53, 39, 4.6, 10.63, 39, 2.38, 11, 39, 0, 10.63, 39, -2.38, 9.53, 39, -4.6, 7.78, 39, -6.51, 5.5, 39, -7.97, 2.85, 39, -8.89, 0, 39, -9.2, -2.85, 39, -8.89, -5.5, 39, -7.97, -7.78, 39, -6.51, -9.53, 39, -4.6, -10.63, 39, -2.38, -11, 39, -0, -10.63, 39, 2.38, -9.53, 39, 4.6, -7.78, 39, 6.51, -5.5, 39, 7.97, -2.85, 39, 8.89, 0, 42, 7.1, 2.2, 42, 6.86, 4.25, 42, 6.15, 6.01, 42, 5.02, 7.36, 42, 3.55, 8.21, 42, 1.84, 8.5, 42, 0, 8.21, 42, -1.84, 7.36, 42, -3.55, 6.01, 42, -5.02, 4.25, 42, -6.15, 2.2, 42, -6.86, 0, 42, -7.1, -2.2, 42, -6.86, -4.25, 42, -6.15, -6.01, 42, -5.02, -7.36, 42, -3.55, -8.21, 42, -1.84, -8.5, 42, -0, -8.21, 42, 1.84, -7.36, 42, 3.55, -6.01, 42, 5.02, -4.25, 42, 6.15, -2.2, 42, 6.86, 0, 43, 6.4, 1.6, 43, 6.18, 3.1, 43, 5.54, 4.38, 43, 4.53, 5.37, 43, 3.2, 5.99, 43, 1.66, 6.2, 43, 0, 5.99, 43, -1.66, 5.37, 43, -3.2, 4.38, 43, -4.53, 3.1, 43, -5.54, 1.6, 43, -6.18, 0, 43, -6.4, -1.6, 43, -6.18, -3.1, 43, -5.54, -4.38, 43, -4.53, -5.37, 43, -3.2, -5.99, 43, -1.66, -6.2, 43, -0, -5.99, 43, 1.66, -5.37, 43, 3.2, -4.38, 43, 4.53, -3.1, 43, 5.54, -1.6, 43, 6.18, 0, 41, 5.5, 1.29, 41, 5.31, 2.5, 41, 4.76, 3.54, 41, 3.89, 4.33, 41, 2.75, 4.83, 41, 1.42, 5, 41, 0, 4.83, 41, -1.42, 4.33, 41, -2.75, 3.54, 41, -3.89, 2.5, 41, -4.76, 1.29, 41, -5.31, 0, 41, -5.5, -1.29, 41, -5.31, -2.5, 41, -4.76, -3.54, 41, -3.89, -4.33, 41, -2.75, -4.83, 41, -1.42, -5, 41, -0, -4.83, 41, 1.42, -4.33, 41, 2.75, -3.54, 41, 3.89, -2.5, 41, 4.76, -1.29, 41, 5.31, 0, 33.27, 9.1, 2.64, 33.7, 8.79, 5.1, 34.22, 7.88, 7.21, 34.79, 6.43, 8.83, 35.37, 4.55, 9.85, 35.93, 2.36, 10.2, 36.43, 0, 9.85, 36.83, -2.36, 8.83, 37.1, -4.55, 7.21, 37.23, -6.43, 5.1, 37.21, -7.88, 2.64, 37.04, -8.79, 0, 36.73, -9.1, -2.64, 36.3, -8.79, -5.1, 35.78, -7.88, -7.21, 35.21, -6.43, -8.83, 34.63, -4.55, -9.85, 34.07, -2.36, -10.2, 33.57, -0, -9.85, 33.17, 2.36, -8.83, 32.9, 4.55, -7.21, 32.77, 6.43, -5.1, 32.79, 7.88, -2.64, 32.96, 8.79, 0, 34.12, 9.9, 3.03, 34.61, 9.56, 5.85, 35.19, 8.57, 8.27, 35.83, 7, 10.13, 36.48, 4.95, 11.3, 37.1, 2.56, 11.7, 37.64, 0, 11.3, 38.07, -2.56, 10.13, 38.36, -4.95, 8.27, 38.49, -7, 5.85, 38.45, -8.57, 3.03, 38.24, -9.56, 0, 37.88, -9.9, -3.03, 37.39, -9.56, -5.85, 36.81, -8.57, -8.27, 36.17, -7, -10.13, 35.52, -4.95, -11.3, 34.9, -2.56, -11.7, 34.36, -0, -11.3, 33.93, 2.56, -10.13, 33.64, 4.95, -8.27, 33.51, 7, -5.85, 33.55, 8.57, -3.03, 33.76, 9.56, 0, 35.48, 9.6, 2.74, 35.92, 9.27, 5.3, 36.46, 8.31, 7.5, 37.06, 6.79, 9.18, 37.67, 4.8, 10.24, 38.26, 2.48, 10.6, 38.78, 0, 10.24, 39.21, -2.48, 9.18, 39.5, -4.8, 7.5, 39.64, -6.79, 5.3, 39.62, -8.31, 2.74, 39.45, -9.27, 0, 39.12, -9.6, -2.74, 38.68, -9.27, -5.3, 38.14, -8.31, -7.5, 37.54, -6.79, -9.18, 36.93, -4.8, -10.24, 36.34, -2.48, -10.6, 35.82, -0, -10.24, 35.39, 2.48, -9.18, 35.1, 4.8, -7.5, 34.96, 6.79, -5.3, 34.98, 8.31, -2.74, 35.15, 9.27, 0, 35.25, 8.7, 2.19, 35, 8.4, 4.22, 34.88, 7.53, 5.98, 34.89, 6.15, 7.32, 35.05, 4.35, 8.16, 35.33, 2.25, 8.45, 35.72, 0, 8.16, 36.19, -2.25, 7.32, 36.7, -4.35, 5.98, 37.23, -6.15, 4.22, 37.74, -7.53, 2.19, 38.19, -8.4, 0, 38.55, -8.7, -2.19, 38.8, -8.4, -4.22, 38.92, -7.53, -5.98, 38.91, -6.15, -7.32, 38.75, -4.35, -8.16, 38.47, -2.25, -8.45, 38.08, -0, -8.16, 37.61, 2.25, -7.32, 37.1, 4.35, -5.98, 36.57, 6.15, -4.22, 36.06, 7.53, -2.19, 35.61, 8.4, 0, 36.1, 9.5, 2.58, 35.8, 9.18, 4.97, 35.64, 8.23, 7.04, 35.64, 6.72, 8.62, 35.79, 4.75, 9.61, 36.09, 2.46, 9.95, 36.51, 0, 9.61, 37.02, -2.46, 8.62, 37.6, -4.75, 7.04, 38.19, -6.72, 4.97, 38.77, -8.23, 2.58, 39.28, -9.18, 0, 39.71, -9.5, -2.58, 40, -9.18, -4.97, 40.16, -8.23, -7.04, 40.16, -6.72, -8.62, 40.01, -4.75, -9.61, 39.71, -2.46, -9.95, 39.29, -0, -9.61, 38.78, 2.46, -8.62, 38.2, 4.75, -7.04, 37.61, 6.72, -4.97, 37.03, 8.23, -2.58, 36.52, 9.18, 0, 37.45, 9.2, 2.29, 37.19, 8.89, 4.43, 37.07, 7.97, 6.26, 37.09, 6.51, 7.66, 37.25, 4.6, 8.55, 37.55, 2.38, 8.85, 37.96, 0, 8.55, 38.46, -2.38, 7.66, 39, -4.6, 6.26, 39.56, -6.51, 4.43, 40.09, -7.97, 2.29, 40.57, -8.89, 0, 40.95, -9.2, -2.29, 41.21, -8.89, -4.43, 41.33, -7.97, -6.26, 41.31, -6.51, -7.66, 41.15, -4.6, -8.55, 40.85, -2.38, -8.85, 40.44, -0, -8.55, 39.94, 2.38, -7.66, 39.4, 4.6, -6.26, 38.84, 6.51, -4.43, 38.31, 7.97, -2.29, 37.83, 8.89, 0, 37.22, 8.3, 1.73, 37.52, 8.02, 3.35, 37.9, 7.19, 4.74, 38.35, 5.87, 5.8, 38.82, 4.15, 6.47, 39.3, 2.15, 6.7, 39.74, 0, 6.47, 40.11, -2.15, 5.8, 40.4, -4.15, 4.74, 40.58, -5.87, 3.35, 40.63, -7.19, 1.73, 40.57, -8.02, 0, 40.38, -8.3, -1.73, 40.08, -8.02, -3.35, 39.7, -7.19, -4.74, 39.25, -5.87, -5.8, 38.78, -4.15, -6.47, 38.3, -2.15, -6.7, 37.86, -0, -6.47, 37.49, 2.15, -5.8, 37.2, 4.15, -4.74, 37.02, 5.87, -3.35, 36.97, 7.19, -1.73, 37.03, 8.02, 0, 38.07, 9.1, 2.12, 38.43, 8.79, 4.1, 38.88, 7.88, 5.8, 39.39, 6.43, 7.1, 39.93, 4.55, 7.92, 40.46, 2.36, 8.2, 40.95, 0, 7.92, 41.36, -2.36, 7.1, 41.66, -4.55, 5.8, 41.83, -6.43, 4.1, 41.87, -7.88, 2.12, 41.77, -8.79, 0, 41.53, -9.1, -2.12, 41.17, -8.79, -4.1, 40.72, -7.88, -5.8, 40.21, -6.43, -7.1, 39.67, -4.55, -7.92, 39.14, -2.36, -8.2, 38.65, -0, -7.92, 38.24, 2.36, -7.1, 37.94, 4.55, -5.8, 37.77, 6.43, -4.1, 37.73, 7.88, -2.12, 37.83, 8.79, 0, 39.43, 8.8, 1.84, 39.74, 8.5, 3.55, 40.15, 7.62, 5.02, 40.62, 6.22, 6.15, 41.12, 4.4, 6.86, 41.63, 2.28, 7.1, 42.09, 0, 6.86, 42.49, -2.28, 6.15, 42.8, -4.4, 5.02, 42.99, -6.22, 3.55, 43.04, -7.62, 1.84, 42.97, -8.5, 0, 42.77, -8.8, -1.84, 42.46, -8.5, -3.55, 42.05, -7.62, -5.02, 41.58, -6.22, -6.15, 41.08, -4.4, -6.86, 40.57, -2.28, -7.1, 40.11, -0, -6.86, 39.71, 2.28, -6.15, 39.4, 4.4, -5.02, 39.21, 6.22, -3.55, 39.16, 7.62, -1.84, 39.23, 8.5, 0, 29, 11.9, 0.07, 29, 11.87, 0.1, 29, 11.8, 0.07, 29, 11.73, 0, 29, 11.7, -0.07, 29, 11.73, -0.1, 29, 11.8, -0.07, 29, 11.87, 0, 32, 13.1, 1.56, 32, 12.72, 2.2, 32, 11.8, 1.56, 32, 10.88, 0, 32, 10.5, -1.56, 32, 10.88, -2.2, 32, 11.8, -1.56, 32, 12.72, 0, 35, 11.9, 0.07, 35, 11.87, 0.1, 35, 11.8, 0.07, 35, 11.73, 0, 35, 11.7, -0.07, 35, 11.73, -0.1, 35, 11.8, -0.07, 35, 11.87, 0, 29.9, 12.7, 0.07, 29.9, 12.67, 0.1, 29.9, 12.6, 0.07, 29.9, 12.53, 0, 29.9, 12.5, -0.07, 29.9, 12.53, -0.1, 29.9, 12.6, -0.07, 29.9, 12.67, 0, 32, 13.6, 0.99, 32, 13.31, 1.4, 32, 12.6, 0.99, 32, 11.89, 0, 32, 11.6, -0.99, 32, 11.89, -1.4, 32, 12.6, -0.99, 32, 13.31, 0, 34.1, 12.7, 0.07, 34.1, 12.67, 0.1, 34.1, 12.6, 0.07, 34.1, 12.53, 0, 34.1, 12.5, -0.07, 34.1, 12.53, -0.1, 34.1, 12.6, -0.07, 34.1, 12.67, -0.3, 33, 11, -9, 37, 8.55, -12, 31, 4, -9, 23, 8, -3, 21, 10, -0.3, 33, 8, -9, 37, 5.55, -12, 31, 1, -9, 23, 5, -3, 21, 7, -0.4, 31, 11.6, -11, 36, 9.4, -9, 33, 10.2, -0.5, 28, 11.5, -0.4, 31, 10.95, -11, 36, 8.75, -9, 33, 9.55, -0.5, 28, 10.85, -4, 22, 10.3, -11, 24, 8, -12, 26, 7.7, -4, 22, 9.65, -11, 24, 7.35, -12, 26, 7.05, 0, 8, 8.8, -10, 11, 5.3, -10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, -10, 11, 4, -10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, -10, 15, 5.3, -10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, -10, 15, 4, -10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, -10, 19, 5.3, -10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, -10, 19, 4, -10, 22, 4.5, 0, 19.5, 8.1, -6, 4, 7, -12, 6, 3, -18, -11, 4, -9, -6, 8, -6, 4, 5, -12, 6, 1, -18, -11, 2, -9, -6, 6, 0.3, 33, 11, 9, 37, 8.55, 12, 31, 4, 9, 23, 8, 3, 21, 10, 0.3, 33, 8, 9, 37, 5.55, 12, 31, 1, 9, 23, 5, 3, 21, 7, 0.4, 31, 11.6, 11, 36, 9.4, 9, 33, 10.2, 0.5, 28, 11.5, 0.4, 31, 10.95, 11, 36, 8.75, 9, 33, 9.55, 0.5, 28, 10.85, 4, 22, 10.3, 11, 24, 8, 12, 26, 7.7, 4, 22, 9.65, 11, 24, 7.35, 12, 26, 7.05, 0, 8, 8.8, 10, 11, 5.3, 10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, 10, 11, 4, 10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, 10, 15, 5.3, 10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, 10, 15, 4, 10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, 10, 19, 5.3, 10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, 10, 19, 4, 10, 22, 4.5, 0, 19.5, 8.1, 6, 4, 7, 12, 6, 3, 18, -11, 4, 9, -6, 8, 6, 4, 5, 12, 6, 1, 18, -11, 2, 9, -6, 6, 0, 1, 9, 4.59, 1, 8.31, 8.49, 1, 6.36, 11.09, 1, 3.44, 12, 1, 0, 11.09, 1, -3.44, 8.49, 1, -6.36, 4.59, 1, -8.31, 0, 1, -9, -4.59, 1, -8.31, -8.49, 1, -6.36, -11.09, 1, -3.44, -12, 1, -0, -11.09, 1, 3.44, -8.49, 1, 6.36, -4.59, 1, 8.31, 0, 7, 9, 4.59, 7, 8.31, 8.49, 7, 6.36, 11.09, 7, 3.44, 12, 7, 0, 11.09, 7, -3.44, 8.49, 7, -6.36, 4.59, 7, -8.31, 0, 7, -9, -4.59, 7, -8.31, -8.49, 7, -6.36, -11.09, 7, -3.44, -12, 7, -0, -11.09, 7, 3.44, -8.49, 7, 6.36, -4.59, 7, 8.31, 0, 1, 9.3, 4.71, 1, 8.59, 8.7, 1, 6.58, 11.36, 1, 3.56, 12.3, 1, 0, 11.36, 1, -3.56, 8.7, 1, -6.58, 4.71, 1, -8.59, 0, 1, -9.3, -4.71, 1, -8.59, -8.7, 1, -6.58, -11.36, 1, -3.56, -12.3, 1, -0, -11.36, 1, 3.56, -8.7, 1, 6.58, -4.71, 1, 8.59, 0, 2, 9.3, 4.71, 2, 8.59, 8.7, 2, 6.58, 11.36, 2, 3.56, 12.3, 2, 0, 11.36, 2, -3.56, 8.7, 2, -6.58, 4.71, 2, -8.59, 0, 2, -9.3, -4.71, 2, -8.59, -8.7, 2, -6.58, -11.36, 2, -3.56, -12.3, 2, -0, -11.36, 2, 3.56, -8.7, 2, 6.58, -4.71, 2, 8.59, 0, 0, 9.1, 0.1, 0, 9, 0, 0, 8.9, -0.1, 0, 9, 0, 4, 11, 4, 4, 9, 0, 4, 7, -4, 4, 9, 0, 8, 9.1, 0.1, 8, 9, 0, 8, 8.9, -0.1, 8, 9, 0, 2, 11.1, 0.1, 2, 11, 0, 2, 10.9, -0.1, 2, 11, 0, 4, 12, 2, 4, 11, 0, 4, 10, -2, 4, 11, 0, 6, 11.1, 0.1, 6, 11, 0, 6, 10.9, -0.1, 6, 11, 0, 12, -2, 3.06, 12, -2.23, 5.66, 12, -2.88, 7.39, 12, -3.85, 8, 12, -5, 7.39, 12, -6.15, 5.66, 12, -7.12, 3.06, 12, -7.77, 0, 12, -8, -3.06, 12, -7.77, -5.66, 12, -7.12, -7.39, 12, -6.15, -8, 12, -5, -7.39, 12, -3.85, -5.66, 12, -2.88, -3.06, 12, -2.23, 0, 22, -1, 3.44, 22, -1.3, 6.36, 22, -2.17, 8.31, 22, -3.47, 9, 22, -5, 8.31, 22, -6.53, 6.36, 22, -7.83, 3.44, 22, -8.7, 0, 22, -9, -3.44, 22, -8.7, -6.36, 22, -7.83, -8.31, 22, -6.53, -9, 22, -5, -8.31, 22, -3.47, -6.36, 22, -2.17, -3.44, 22, -1.3, 0, 31, 0, 3.83, 31, -0.38, 7.07, 31, -1.46, 9.24, 31, -3.09, 10, 31, -5, 9.24, 31, -6.91, 7.07, 31, -8.54, 3.83, 31, -9.62, 0, 31, -10, -3.83, 31, -9.62, -7.07, 31, -8.54, -9.24, 31, -6.91, -10, 31, -5, -9.24, 31, -3.09, -7.07, 31, -1.46, -3.83, 31, -0.38, 0, 37, -2, 2.68, 37, -2.23, 4.95, 37, -2.88, 6.47, 37, -3.85, 7, 37, -5, 6.47, 37, -6.15, 4.95, 37, -7.12, 2.68, 37, -7.77, 0, 37, -8, -2.68, 37, -7.77, -4.95, 37, -7.12, -6.47, 37, -6.15, -7, 37, -5, -6.47, 37, -3.85, -4.95, 37, -2.88, -2.68, 37, -2.23, 0, 16, -10, -8, 20, -7, -7, 24, -7.7, 0, 20.6, -10.3, 0, 16, -11, -8, 20, -8, -7, 24, -8.7, 0, 20.6, -11.3, 0, 21, -10, -8, 25, -7, -7, 29, -7.7, 0, 25.6, -10.3, 0, 21, -11, -8, 25, -8, -7, 29, -8.7, 0, 25.6, -11.3, 0, 26, -10, -8, 30, -7, -7, 34, -7.7, 0, 30.6, -10.3, 0, 26, -11, -8, 30, -8, -7, 34, -8.7, 0, 30.6, -11.3, 0, 1.4, 9.7, 4.34, 1.4, 9.12, 8.16, 1.4, 7.43, 11, 1.4, 4.85, 12.51, 1.4, 1.68, 12.51, 1.4, -1.68, 11, 1.4, -4.85, 8.16, 1.4, -7.43, 4.34, 1.4, -9.12, 0, 1.4, -9.7, -4.34, 1.4, -9.12, -8.16, 1.4, -7.43, -11, 1.4, -4.85, -12.51, 1.4, -1.68, -12.51, 1.4, 1.68, -11, 1.4, 4.85, -8.16, 1.4, 7.43, -4.34, 1.4, 9.12, 0, 2.6, 9.7, 4.34, 2.6, 9.12, 8.16, 2.6, 7.43, 11, 2.6, 4.85, 12.51, 2.6, 1.68, 12.51, 2.6, -1.68, 11, 2.6, -4.85, 8.16, 2.6, -7.43, 4.34, 2.6, -9.12, 0, 2.6, -9.7, -4.34, 2.6, -9.12, -8.16, 2.6, -7.43, -11, 2.6, -4.85, -12.51, 2.6, -1.68, -12.51, 2.6, 1.68, -11, 2.6, 4.85, -8.16, 2.6, 7.43, -4.34, 2.6, 9.12, 0, 5.3, 9.7, 4.34, 5.3, 9.12, 8.16, 5.3, 7.43, 11, 5.3, 4.85, 12.51, 5.3, 1.68, 12.51, 5.3, -1.68, 11, 5.3, -4.85, 8.16, 5.3, -7.43, 4.34, 5.3, -9.12, 0, 5.3, -9.7, -4.34, 5.3, -9.12, -8.16, 5.3, -7.43, -11, 5.3, -4.85, -12.51, 5.3, -1.68, -12.51, 5.3, 1.68, -11, 5.3, 4.85, -8.16, 5.3, 7.43, -4.34, 5.3, 9.12, 0, 6.5, 9.7, 4.34, 6.5, 9.12, 8.16, 6.5, 7.43, 11, 6.5, 4.85, 12.51, 6.5, 1.68, 12.51, 6.5, -1.68, 11, 6.5, -4.85, 8.16, 6.5, -7.43, 4.34, 6.5, -9.12, 0, 6.5, -9.7, -4.34, 6.5, -9.12, -8.16, 6.5, -7.43, -11, 6.5, -4.85, -12.51, 6.5, -1.68, -12.51, 6.5, 1.68, -11, 6.5, 4.85, -8.16, 6.5, 7.43, -4.34, 6.5, 9.12, -11.6, -4, -2, -10.42, -4, -2.57, -9.7, -4, -4.07, -9.7, -4, -5.93, -10.42, -4, -7.43, -11.6, -4, -8, -12.78, -4, -7.43, -13.5, -4, -5.93, -13.5, -4, -4.07, -12.78, -4, -2.57, -11.6, -2, 0, -9.25, -2, -0.95, -7.8, -2, -3.45, -7.8, -2, -6.55, -9.25, -2, -9.05, -11.6, -2, -10, -13.95, -2, -9.05, -15.4, -2, -6.55, -15.4, -2, -3.45, -13.95, -2, -0.95, -11.6, 4, 0, -9.25, 4, -0.95, -7.8, 4, -3.45, -7.8, 4, -6.55, -9.25, 4, -9.05, -11.6, 4, -10, -13.95, 4, -9.05, -15.4, 4, -6.55, -15.4, 4, -3.45, -13.95, 4, -0.95, -11.6, 6, -1, -9.84, 6, -1.76, -8.75, 6, -3.76, -8.75, 6, -6.24, -9.84, 6, -8.24, -11.6, 6, -9, -13.36, 6, -8.24, -14.45, 6, -6.24, -14.45, 6, -3.76, -13.36, 6, -1.76, -11.6, 1.1, -9.9, -11.51, 1.1, -9.95, -11.51, 1.1, -10.05, -11.6, 1.1, -10.1, -11.69, 1.1, -10.05, -11.69, 1.1, -9.95, -11.6, 2, -9.4, -10.82, 2, -9.7, -10.82, 2, -10.3, -11.6, 2, -10.6, -12.38, 2, -10.3, -12.38, 2, -9.7, -11.6, 2.9, -9.9, -11.51, 2.9, -9.95, -11.51, 2.9, -10.05, -11.6, 2.9, -10.1, -11.69, 2.9, -10.05, -11.69, 2.9, -9.95, 0, 16, -10, 8, 20, -7, 7, 24, -7.7, 0, 20.6, -10.3, 0, 16, -11, 8, 20, -8, 7, 24, -8.7, 0, 20.6, -11.3, 0, 21, -10, 8, 25, -7, 7, 29, -7.7, 0, 25.6, -10.3, 0, 21, -11, 8, 25, -8, 7, 29, -8.7, 0, 25.6, -11.3, 0, 26, -10, 8, 30, -7, 7, 34, -7.7, 0, 30.6, -10.3, 0, 26, -11, 8, 30, -8, 7, 34, -8.7, 0, 30.6, -11.3, 0, 1.4, 9.7, 4.34, 1.4, 9.12, 8.16, 1.4, 7.43, 11, 1.4, 4.85, 12.51, 1.4, 1.68, 12.51, 1.4, -1.68, 11, 1.4, -4.85, 8.16, 1.4, -7.43, 4.34, 1.4, -9.12, 0, 1.4, -9.7, -4.34, 1.4, -9.12, -8.16, 1.4, -7.43, -11, 1.4, -4.85, -12.51, 1.4, -1.68, -12.51, 1.4, 1.68, -11, 1.4, 4.85, -8.16, 1.4, 7.43, -4.34, 1.4, 9.12, 0, 2.6, 9.7, 4.34, 2.6, 9.12, 8.16, 2.6, 7.43, 11, 2.6, 4.85, 12.51, 2.6, 1.68, 12.51, 2.6, -1.68, 11, 2.6, -4.85, 8.16, 2.6, -7.43, 4.34, 2.6, -9.12, 0, 2.6, -9.7, -4.34, 2.6, -9.12, -8.16, 2.6, -7.43, -11, 2.6, -4.85, -12.51, 2.6, -1.68, -12.51, 2.6, 1.68, -11, 2.6, 4.85, -8.16, 2.6, 7.43, -4.34, 2.6, 9.12, 0, 5.3, 9.7, 4.34, 5.3, 9.12, 8.16, 5.3, 7.43, 11, 5.3, 4.85, 12.51, 5.3, 1.68, 12.51, 5.3, -1.68, 11, 5.3, -4.85, 8.16, 5.3, -7.43, 4.34, 5.3, -9.12, 0, 5.3, -9.7, -4.34, 5.3, -9.12, -8.16, 5.3, -7.43, -11, 5.3, -4.85, -12.51, 5.3, -1.68, -12.51, 5.3, 1.68, -11, 5.3, 4.85, -8.16, 5.3, 7.43, -4.34, 5.3, 9.12, 0, 6.5, 9.7, 4.34, 6.5, 9.12, 8.16, 6.5, 7.43, 11, 6.5, 4.85, 12.51, 6.5, 1.68, 12.51, 6.5, -1.68, 11, 6.5, -4.85, 8.16, 6.5, -7.43, 4.34, 6.5, -9.12, 0, 6.5, -9.7, -4.34, 6.5, -9.12, -8.16, 6.5, -7.43, -11, 6.5, -4.85, -12.51, 6.5, -1.68, -12.51, 6.5, 1.68, -11, 6.5, 4.85, -8.16, 6.5, 7.43, -4.34, 6.5, 9.12, 11.6, -4, -2, 12.78, -4, -2.57, 13.5, -4, -4.07, 13.5, -4, -5.93, 12.78, -4, -7.43, 11.6, -4, -8, 10.42, -4, -7.43, 9.7, -4, -5.93, 9.7, -4, -4.07, 10.42, -4, -2.57, 11.6, -2, 0, 13.95, -2, -0.95, 15.4, -2, -3.45, 15.4, -2, -6.55, 13.95, -2, -9.05, 11.6, -2, -10, 9.25, -2, -9.05, 7.8, -2, -6.55, 7.8, -2, -3.45, 9.25, -2, -0.95, 11.6, 4, 0, 13.95, 4, -0.95, 15.4, 4, -3.45, 15.4, 4, -6.55, 13.95, 4, -9.05, 11.6, 4, -10, 9.25, 4, -9.05, 7.8, 4, -6.55, 7.8, 4, -3.45, 9.25, 4, -0.95, 11.6, 6, -1, 13.36, 6, -1.76, 14.45, 6, -3.76, 14.45, 6, -6.24, 13.36, 6, -8.24, 11.6, 6, -9, 9.84, 6, -8.24, 8.75, 6, -6.24, 8.75, 6, -3.76, 9.84, 6, -1.76, 11.6, 1.1, -9.9, 11.69, 1.1, -9.95, 11.69, 1.1, -10.05, 11.6, 1.1, -10.1, 11.51, 1.1, -10.05, 11.51, 1.1, -9.95, 11.6, 2, -9.4, 12.38, 2, -9.7, 12.38, 2, -10.3, 11.6, 2, -10.6, 10.82, 2, -10.3, 10.82, 2, -9.7, 11.6, 2.9, -9.9, 11.69, 2.9, -9.95, 11.69, 2.9, -10.05, 11.6, 2.9, -10.1, 11.51, 2.9, -10.05, 11.51, 2.9, -9.95, -13, 37, -7, -9, 39, -8, 13, 7, -7, 10, 4, -9, 0, 16, -11, -13, 37, -9, -9, 39, -10, 13, 7, -9, 10, 4, -11, 0, 16, -13, -10, 35.37, -10.5, -9.91, 35.37, -10.55, -9.91, 35.37, -10.65, -10, 35.37, -10.7, -10.09, 35.37, -10.65, -10.09, 35.37, -10.55, -10, 36, -9.9, -9.45, 36, -10.25, -9.45, 36, -10.95, -10, 36, -11.3, -10.55, 36, -10.95, -10.55, 36, -10.25, -10, 36.63, -10.5, -9.91, 36.63, -10.55, -9.91, 36.63, -10.65, -10, 36.63, -10.7, -10.09, 36.63, -10.65, -10.09, 36.63, -10.55, -6.2, 30.37, -11.68, -6.11, 30.37, -11.73, -6.11, 30.37, -11.83, -6.2, 30.37, -11.88, -6.29, 30.37, -11.83, -6.29, 30.37, -11.73, -6.2, 31, -11.08, -5.65, 31, -11.43, -5.65, 31, -12.13, -6.2, 31, -12.48, -6.75, 31, -12.13, -6.75, 31, -11.43, -6.2, 31.63, -11.68, -6.11, 31.63, -11.73, -6.11, 31.63, -11.83, -6.2, 31.63, -11.88, -6.29, 31.63, -11.83, -6.29, 31.63, -11.73, -2.4, 25.37, -12.47, -2.31, 25.37, -12.52, -2.31, 25.37, -12.62, -2.4, 25.37, -12.67, -2.49, 25.37, -12.62, -2.49, 25.37, -12.52, -2.4, 26, -11.87, -1.85, 26, -12.22, -1.85, 26, -12.92, -2.4, 26, -13.27, -2.95, 26, -12.92, -2.95, 26, -12.22, -2.4, 26.63, -12.47, -2.31, 26.63, -12.52, -2.31, 26.63, -12.62, -2.4, 26.63, -12.67, -2.49, 26.63, -12.62, -2.49, 26.63, -12.52, 1.4, 20.37, -12.62, 1.49, 20.37, -12.67, 1.49, 20.37, -12.77, 1.4, 20.37, -12.82, 1.31, 20.37, -12.77, 1.31, 20.37, -12.67, 1.4, 21, -12.02, 1.95, 21, -12.37, 1.95, 21, -13.07, 1.4, 21, -13.42, 0.85, 21, -13.07, 0.85, 21, -12.37, 1.4, 21.63, -12.62, 1.49, 21.63, -12.67, 1.49, 21.63, -12.77, 1.4, 21.63, -12.82, 1.31, 21.63, -12.77, 1.31, 21.63, -12.67, 5.2, 15.37, -12.07, 5.29, 15.37, -12.12, 5.29, 15.37, -12.22, 5.2, 15.37, -12.27, 5.11, 15.37, -12.22, 5.11, 15.37, -12.12, 5.2, 16, -11.47, 5.75, 16, -11.82, 5.75, 16, -12.52, 5.2, 16, -12.87, 4.65, 16, -12.52, 4.65, 16, -11.82, 5.2, 16.63, -12.07, 5.29, 16.63, -12.12, 5.29, 16.63, -12.22, 5.2, 16.63, -12.27, 5.11, 16.63, -12.22, 5.11, 16.63, -12.12, 9, 10.37, -11.01, 9.09, 10.37, -11.06, 9.09, 10.37, -11.16, 9, 10.37, -11.21, 8.91, 10.37, -11.16, 8.91, 10.37, -11.06, 9, 11, -10.41, 9.55, 11, -10.76, 9.55, 11, -11.46, 9, 11, -11.81, 8.45, 11, -11.46, 8.45, 11, -10.76, 9, 11.63, -11.01, 9.09, 11.63, -11.06, 9.09, 11.63, -11.16, 9, 11.63, -11.21, 8.91, 11.63, -11.16, 8.91, 11.63, -11.06], [0, 17, 16, 15, 1, 18, 17, 15, 2, 19, 18, 15, 3, 20, 19, 15, 5, 20, 4, 15, 6, 21, 5, 15, 7, 22, 6, 15, 8, 23, 7, 15, 8, 25, 24, 15, 9, 26, 25, 15, 10, 27, 26, 15, 11, 28, 27, 15, 13, 28, 12, 15, 14, 29, 13, 15, 15, 30, 14, 15, 0, 31, 15, 15, 17, 32, 16, 15, 18, 33, 17, 15, 19, 34, 18, 15, 20, 35, 19, 15, 20, 37, 36, 15, 21, 38, 37, 15, 22, 39, 38, 15, 23, 40, 39, 15, 25, 40, 24, 15, 26, 41, 25, 15, 27, 42, 26, 15, 28, 43, 27, 15, 28, 45, 44, 15, 29, 46, 45, 15, 30, 47, 46, 15, 31, 32, 47, 15, 33, 48, 32, 15, 34, 49, 33, 15, 35, 50, 34, 15, 36, 51, 35, 15, 36, 53, 52, 15, 37, 54, 53, 15, 38, 55, 54, 15, 39, 56, 55, 15, 41, 56, 40, 15, 42, 57, 41, 15, 43, 58, 42, 15, 44, 59, 43, 15, 44, 61, 60, 15, 45, 62, 61, 15, 46, 63, 62, 15, 47, 48, 63, 15, 48, 65, 64, 15, 49, 66, 65, 15, 50, 67, 66, 15, 51, 68, 67, 15, 53, 68, 52, 15, 54, 69, 53, 15, 55, 70, 54, 15, 56, 71, 55, 15, 56, 73, 72, 15, 57, 74, 73, 15, 58, 75, 74, 15, 59, 76, 75, 15, 61, 76, 60, 15, 62, 77, 61, 15, 63, 78, 62, 15, 48, 79, 63, 15, 64, 81, 80, 15, 65, 82, 81, 15, 66, 83, 82, 15, 67, 84, 83, 15, 69, 84, 68, 15, 70, 85, 69, 15, 71, 86, 70, 15, 72, 87, 71, 15, 72, 89, 88, 15, 73, 90, 89, 15, 74, 91, 90, 15, 75, 92, 91, 15, 77, 92, 76, 15, 78, 93, 77, 15, 79, 94, 78, 15, 64, 95, 79, 15, 1, 0, 8, 15, 87, 91, 95, 15, 96, 113, 112, 5, 97, 114, 113, 5, 98, 115, 114, 5, 99, 116, 115, 5, 101, 116, 100, 5, 102, 117, 101, 5, 103, 118, 102, 5, 104, 119, 103, 5, 104, 121, 120, 5, 105, 122, 121, 5, 106, 123, 122, 5, 107, 124, 123, 5, 109, 124, 108, 5, 110, 125, 109, 5, 111, 126, 110, 5, 96, 127, 111, 5, 104, 100, 96, 5, 125, 126, 115, 5, 129, 152, 128, 3, 130, 153, 129, 3, 131, 154, 130, 3, 132, 155, 131, 3, 133, 156, 132, 3, 134, 157, 133, 3, 134, 159, 158, 3, 135, 160, 159, 3, 136, 161, 160, 3, 137, 162, 161, 3, 138, 163, 162, 3, 139, 164, 163, 3, 141, 164, 140, 3, 142, 165, 141, 3, 143, 166, 142, 3, 144, 167, 143, 3, 145, 168, 144, 3, 146, 169, 145, 3, 146, 171, 170, 3, 147, 172, 171, 3, 148, 173, 172, 3, 149, 174, 173, 3, 150, 175, 174, 3, 151, 152, 175, 3, 152, 177, 176, 3, 153, 178, 177, 3, 154, 179, 178, 3, 155, 180, 179, 3, 156, 181, 180, 3, 157, 182, 181, 3, 159, 182, 158, 3, 160, 183, 159, 3, 161, 184, 160, 3, 162, 185, 161, 3, 163, 186, 162, 3, 164, 187, 163, 3, 164, 189, 188, 3, 165, 190, 189, 3, 166, 191, 190, 3, 167, 192, 191, 3, 168, 193, 192, 3, 169, 194, 193, 3, 171, 194, 170, 3, 172, 195, 171, 3, 173, 196, 172, 3, 174, 197, 173, 3, 175, 198, 174, 3, 152, 199, 175, 3, 176, 201, 200, 3, 177, 202, 201, 3, 178, 203, 202, 3, 179, 204, 203, 3, 180, 205, 204, 3, 181, 206, 205, 3, 183, 206, 182, 3, 184, 207, 183, 3, 185, 208, 184, 3, 186, 209, 185, 3, 187, 210, 186, 3, 188, 211, 187, 3, 188, 213, 212, 3, 189, 214, 213, 3, 190, 215, 214, 3, 191, 216, 215, 3, 192, 217, 216, 3, 193, 218, 217, 3, 195, 218, 194, 3, 196, 219, 195, 3, 197, 220, 196, 3, 198, 221, 197, 3, 199, 222, 198, 3, 176, 223, 199, 3, 200, 225, 224, 3, 201, 226, 225, 3, 202, 227, 226, 3, 203, 228, 227, 3, 204, 229, 228, 3, 205, 230, 229, 3, 207, 230, 206, 3, 208, 231, 207, 3, 209, 232, 208, 3, 210, 233, 209, 3, 211, 234, 210, 3, 212, 235, 211, 3, 212, 237, 236, 3, 213, 238, 237, 3, 214, 239, 238, 3, 215, 240, 239, 3, 216, 241, 240, 3, 217, 242, 241, 3, 219, 242, 218, 3, 220, 243, 219, 3, 221, 244, 220, 3, 222, 245, 221, 3, 223, 246, 222, 3, 200, 247, 223, 3, 224, 249, 248, 3, 225, 250, 249, 3, 226, 251, 250, 3, 227, 252, 251, 3, 228, 253, 252, 3, 229, 254, 253, 3, 231, 254, 230, 3, 232, 255, 231, 3, 233, 256, 232, 3, 234, 257, 233, 3, 235, 258, 234, 3, 236, 259, 235, 3, 236, 261, 260, 3, 237, 262, 261, 3, 238, 263, 262, 3, 239, 264, 263, 3, 240, 265, 264, 3, 241, 266, 265, 3, 243, 266, 242, 3, 244, 267, 243, 3, 245, 268, 244, 3, 246, 269, 245, 3, 247, 270, 246, 3, 224, 271, 247, 3, 130, 129, 138, 3, 269, 270, 251, 3, 273, 296, 272, 3, 274, 297, 273, 3, 275, 298, 274, 3, 276, 299, 275, 3, 277, 300, 276, 3, 278, 301, 277, 3, 279, 302, 278, 3, 279, 304, 303, 3, 280, 305, 304, 3, 281, 306, 305, 3, 282, 307, 306, 3, 283, 308, 307, 3, 284, 309, 308, 3, 286, 309, 285, 3, 287, 310, 286, 3, 288, 311, 287, 3, 289, 312, 288, 3, 289, 314, 313, 3, 290, 315, 314, 3, 291, 316, 315, 3, 292, 317, 316, 3, 293, 318, 317, 3, 294, 319, 318, 3, 295, 296, 319, 3, 297, 320, 296, 3, 297, 322, 321, 3, 298, 323, 322, 3, 299, 324, 323, 3, 300, 325, 324, 3, 302, 325, 301, 3, 303, 326, 302, 3, 304, 327, 303, 3, 305, 328, 304, 3, 306, 329, 305, 3, 307, 330, 306, 3, 307, 332, 331, 3, 308, 333, 332, 3, 309, 334, 333, 3, 310, 335, 334, 3, 311, 336, 335, 3, 312, 337, 336, 3, 313, 338, 337, 3, 314, 339, 338, 3, 316, 339, 315, 3, 317, 340, 316, 3, 318, 341, 317, 3, 319, 342, 318, 3, 296, 343, 319, 3, 273, 272, 284, 3, 342, 343, 335, 3, 344, 369, 368, 3, 346, 369, 345, 3, 347, 370, 346, 3, 348, 371, 347, 3, 349, 372, 348, 3, 350, 373, 349, 3, 351, 374, 350, 3, 351, 376, 375, 3, 352, 377, 376, 3, 353, 378, 377, 3, 354, 379, 378, 3, 356, 379, 355, 3, 357, 380, 356, 3, 358, 381, 357, 3, 359, 382, 358, 3, 360, 383, 359, 3, 361, 384, 360, 3, 361, 386, 385, 3, 362, 387, 386, 3, 363, 388, 387, 3, 364, 389, 388, 3, 365, 390, 389, 3, 366, 391, 390, 3, 367, 368, 391, 3, 368, 393, 392, 3, 369, 394, 393, 3, 370, 395, 394, 3, 371, 396, 395, 3, 372, 397, 396, 3, 374, 397, 373, 3, 375, 398, 374, 3, 376, 399, 375, 3, 377, 400, 376, 3, 378, 401, 377, 3, 379, 402, 378, 3, 380, 403, 379, 3, 381, 404, 380, 3, 381, 406, 405, 3, 382, 407, 406, 3, 383, 408, 407, 3, 384, 409, 408, 3, 385, 410, 409, 3, 386, 411, 410, 3, 388, 411, 387, 3, 389, 412, 388, 3, 390, 413, 389, 3, 391, 414, 390, 3, 391, 392, 415, 3, 346, 345, 344, 3, 413, 414, 396, 3, 417, 440, 416, 3, 418, 441, 417, 3, 419, 442, 418, 3, 420, 443, 419, 3, 421, 444, 420, 3, 422, 445, 421, 3, 423, 446, 422, 3, 423, 448, 447, 3, 424, 449, 448, 3, 425, 450, 449, 3, 426, 451, 450, 3, 427, 452, 451, 3, 428, 453, 452, 3, 429, 454, 453, 3, 431, 454, 430, 3, 432, 455, 431, 3, 432, 457, 456, 3, 433, 458, 457, 3, 434, 459, 458, 3, 435, 460, 459, 3, 436, 461, 460, 3, 437, 462, 461, 3, 438, 463, 462, 3, 416, 463, 439, 3, 441, 464, 440, 3, 442, 465, 441, 3, 442, 467, 466, 3, 443, 468, 467, 3, 445, 468, 444, 3, 446, 469, 445, 3, 447, 470, 446, 3, 448, 471, 447, 3, 449, 472, 448, 3, 450, 473, 449, 3, 451, 474, 450, 3, 451, 476, 475, 3, 452, 477, 476, 3, 453, 478, 477, 3, 454, 479, 478, 3, 455, 480, 479, 3, 456, 481, 480, 3, 457, 482, 481, 3, 458, 483, 482, 3, 460, 483, 459, 3, 461, 484, 460, 3, 462, 485, 461, 3, 463, 486, 462, 3, 440, 487, 463, 3, 418, 417, 438, 3, 485, 486, 466, 3, 489, 496, 488, 4, 490, 497, 489, 4, 490, 499, 498, 4, 491, 500, 499, 4, 493, 500, 492, 4, 494, 501, 493, 4, 494, 503, 502, 4, 495, 496, 503, 4, 496, 505, 504, 4, 497, 506, 505, 4, 499, 506, 498, 4, 500, 507, 499, 4, 500, 509, 508, 4, 501, 510, 509, 4, 503, 510, 502, 4, 496, 511, 503, 4, 492, 490, 488, 4, 509, 510, 511, 4, 513, 520, 512, 3, 514, 521, 513, 3, 514, 523, 522, 3, 515, 524, 523, 3, 517, 524, 516, 3, 518, 525, 517, 3, 518, 527, 526, 3, 519, 520, 527, 3, 520, 529, 528, 3, 521, 530, 529, 3, 523, 530, 522, 3, 524, 531, 523, 3, 524, 533, 532, 3, 525, 534, 533, 3, 527, 534, 526, 3, 520, 535, 527, 3, 516, 514, 512, 3, 533, 534, 535, 3, 539, 536, 538, 3, 543, 542, 541, 3, 541, 537, 536, 3, 542, 538, 537, 3, 538, 544, 539, 3, 539, 545, 540, 3, 540, 541, 536, 3, 546, 548, 549, 4, 552, 550, 553, 4, 550, 547, 546, 4, 547, 552, 548, 4, 548, 553, 549, 4, 549, 550, 546, 4, 554, 556, 555, 7, 559, 557, 558, 7, 555, 557, 554, 7, 556, 558, 555, 7, 556, 557, 559, 7, 563, 561, 560, 1, 567, 565, 566, 1, 561, 564, 560, 1, 561, 566, 565, 1, 562, 567, 566, 1, 560, 567, 563, 1, 571, 569, 568, 1, 575, 573, 574, 1, 569, 572, 568, 1, 569, 574, 573, 1, 570, 575, 574, 1, 568, 575, 571, 1, 579, 577, 576, 1, 583, 581, 582, 1, 577, 580, 576, 1, 577, 582, 581, 1, 578, 583, 582, 1, 576, 583, 579, 1, 585, 587, 584, 3, 591, 589, 588, 3, 588, 585, 584, 3, 585, 590, 586, 3, 586, 591, 587, 3, 591, 584, 587, 3, 594, 592, 595, 3, 597, 599, 600, 3, 593, 597, 592, 3, 594, 598, 593, 3, 594, 600, 599, 3, 595, 601, 600, 3, 596, 597, 601, 3, 602, 604, 603, 4, 606, 608, 609, 4, 603, 606, 602, 4, 603, 608, 607, 4, 604, 609, 608, 4, 605, 606, 609, 4, 610, 611, 612, 7, 615, 614, 613, 7, 613, 611, 610, 7, 614, 612, 611, 7, 612, 613, 610, 7, 617, 619, 616, 1, 623, 621, 620, 1, 620, 617, 616, 1, 617, 622, 618, 1, 618, 623, 619, 1, 623, 616, 619, 1, 625, 627, 624, 1, 631, 629, 628, 1, 628, 625, 624, 1, 625, 630, 626, 1, 626, 631, 627, 1, 631, 624, 627, 1, 633, 635, 632, 1, 639, 637, 636, 1, 636, 633, 632, 1, 633, 638, 634, 1, 634, 639, 635, 1, 639, 632, 635, 1, 643, 641, 640, 3, 647, 645, 646, 3, 641, 644, 640, 3, 641, 646, 645, 3, 642, 647, 646, 3, 640, 647, 643, 3, 649, 664, 648, 1, 650, 665, 649, 1, 651, 666, 650, 1, 652, 667, 651, 1, 653, 668, 652, 1, 654, 669, 653, 1, 655, 670, 654, 1, 656, 671, 655, 1, 657, 672, 656, 1, 658, 673, 657, 1, 659, 674, 658, 1, 660, 675, 659, 1, 661, 676, 660, 1, 662, 677, 661, 1, 663, 678, 662, 1, 648, 679, 663, 1, 650, 649, 654, 1, 677, 678, 675, 1, 681, 696, 680, 4, 682, 697, 681, 4, 683, 698, 682, 4, 684, 699, 683, 4, 685, 700, 684, 4, 686, 701, 685, 4, 687, 702, 686, 4, 688, 703, 687, 4, 689, 704, 688, 4, 690, 705, 689, 4, 691, 706, 690, 4, 692, 707, 691, 4, 693, 708, 692, 4, 694, 709, 693, 4, 695, 710, 694, 4, 680, 711, 695, 4, 681, 680, 688, 4, 709, 710, 707, 4, 713, 716, 712, 4, 713, 718, 717, 4, 715, 718, 714, 4, 715, 716, 719, 4, 716, 721, 720, 4, 718, 721, 717, 4, 718, 723, 722, 4, 716, 723, 719, 4, 715, 713, 712, 4, 721, 723, 720, 4, 725, 728, 724, 8, 725, 730, 729, 8, 727, 730, 726, 8, 727, 728, 731, 8, 728, 733, 732, 8, 730, 733, 729, 8, 730, 735, 734, 8, 728, 735, 731, 8, 727, 725, 724, 8, 733, 735, 732, 8, 737, 752, 736, 1, 738, 753, 737, 1, 739, 754, 738, 1, 740, 755, 739, 1, 740, 757, 756, 1, 741, 758, 757, 1, 742, 759, 758, 1, 743, 760, 759, 1, 745, 760, 744, 1, 746, 761, 745, 1, 747, 762, 746, 1, 748, 763, 747, 1, 748, 765, 764, 1, 749, 766, 765, 1, 750, 767, 766, 1, 751, 752, 767, 1, 753, 768, 752, 1, 754, 769, 753, 1, 755, 770, 754, 1, 756, 771, 755, 1, 756, 773, 772, 1, 757, 774, 773, 1, 758, 775, 774, 1, 759, 776, 775, 1, 761, 776, 760, 1, 762, 777, 761, 1, 763, 778, 762, 1, 764, 779, 763, 1, 764, 781, 780, 1, 765, 782, 781, 1, 766, 783, 782, 1, 767, 768, 783, 1, 768, 785, 784, 1, 769, 786, 785, 1, 770, 787, 786, 1, 771, 788, 787, 1, 773, 788, 772, 1, 774, 789, 773, 1, 775, 790, 774, 1, 776, 791, 775, 1, 776, 793, 792, 1, 777, 794, 793, 1, 778, 795, 794, 1, 779, 796, 795, 1, 781, 796, 780, 1, 782, 797, 781, 1, 783, 798, 782, 1, 768, 799, 783, 1, 737, 736, 744, 1, 797, 798, 795, 1, 803, 801, 800, 1, 807, 805, 806, 1, 800, 805, 804, 1, 802, 805, 801, 1, 803, 806, 802, 1, 803, 804, 807, 1, 811, 809, 808, 1, 815, 813, 814, 1, 808, 813, 812, 1, 810, 813, 809, 1, 811, 814, 810, 1, 811, 812, 815, 1, 819, 817, 816, 1, 823, 821, 822, 1, 816, 821, 820, 1, 818, 821, 817, 1, 819, 822, 818, 1, 819, 820, 823, 1, 825, 842, 824, 1, 826, 843, 825, 1, 827, 844, 826, 1, 828, 845, 827, 1, 829, 846, 828, 1, 830, 847, 829, 1, 831, 848, 830, 1, 832, 849, 831, 1, 833, 850, 832, 1, 834, 851, 833, 1, 835, 852, 834, 1, 836, 853, 835, 1, 837, 854, 836, 1, 838, 855, 837, 1, 839, 856, 838, 1, 840, 857, 839, 1, 841, 858, 840, 1, 824, 859, 841, 1, 825, 824, 832, 1, 858, 859, 853, 1, 861, 878, 860, 1, 862, 879, 861, 1, 863, 880, 862, 1, 864, 881, 863, 1, 865, 882, 864, 1, 866, 883, 865, 1, 867, 884, 866, 1, 868, 885, 867, 1, 869, 886, 868, 1, 870, 887, 869, 1, 871, 888, 870, 1, 872, 889, 871, 1, 873, 890, 872, 1, 874, 891, 873, 1, 875, 892, 874, 1, 876, 893, 875, 1, 877, 894, 876, 1, 860, 895, 877, 1, 861, 860, 868, 1, 894, 895, 889, 1, 896, 907, 906, 1, 897, 908, 907, 1, 899, 908, 898, 1, 900, 909, 899, 1, 901, 910, 900, 1, 901, 912, 911, 1, 902, 913, 912, 1, 904, 913, 903, 1, 905, 914, 904, 1, 896, 915, 905, 1, 907, 916, 906, 1, 908, 917, 907, 1, 909, 918, 908, 1, 910, 919, 909, 1, 911, 920, 910, 1, 912, 921, 911, 1, 913, 922, 912, 1, 914, 923, 913, 1, 915, 924, 914, 1, 906, 925, 915, 1, 917, 926, 916, 1, 918, 927, 917, 1, 918, 929, 928, 1, 919, 930, 929, 1, 920, 931, 930, 1, 922, 931, 921, 1, 923, 932, 922, 1, 924, 933, 923, 1, 924, 935, 934, 1, 925, 926, 935, 1, 898, 897, 904, 1, 933, 934, 929, 1, 937, 942, 936, 4, 938, 943, 937, 4, 938, 945, 944, 4, 940, 945, 939, 4, 941, 946, 940, 4, 941, 942, 947, 4, 942, 949, 948, 4, 944, 949, 943, 4, 945, 950, 944, 4, 945, 952, 951, 4, 947, 952, 946, 4, 942, 953, 947, 4, 938, 937, 936, 4, 952, 953, 949, 4, 955, 957, 954, 1, 961, 959, 958, 1, 954, 959, 955, 1, 959, 956, 955, 1, 960, 957, 956, 1, 957, 958, 954, 1, 963, 965, 962, 1, 969, 967, 966, 1, 962, 967, 963, 1, 967, 964, 963, 1, 968, 965, 964, 1, 965, 966, 962, 1, 971, 973, 970, 1, 977, 975, 974, 1, 970, 975, 971, 1, 975, 972, 971, 1, 976, 973, 972, 1, 973, 974, 970, 1, 979, 996, 978, 1, 980, 997, 979, 1, 981, 998, 980, 1, 982, 999, 981, 1, 983, 1e3, 982, 1, 984, 1001, 983, 1, 985, 1002, 984, 1, 986, 1003, 985, 1, 987, 1004, 986, 1, 988, 1005, 987, 1, 989, 1006, 988, 1, 990, 1007, 989, 1, 991, 1008, 990, 1, 992, 1009, 991, 1, 993, 1010, 992, 1, 994, 1011, 993, 1, 995, 1012, 994, 1, 978, 1013, 995, 1, 979, 978, 986, 1, 1012, 1013, 1007, 1, 1015, 1032, 1014, 1, 1016, 1033, 1015, 1, 1017, 1034, 1016, 1, 1018, 1035, 1017, 1, 1019, 1036, 1018, 1, 1020, 1037, 1019, 1, 1021, 1038, 1020, 1, 1022, 1039, 1021, 1, 1023, 1040, 1022, 1, 1024, 1041, 1023, 1, 1025, 1042, 1024, 1, 1026, 1043, 1025, 1, 1027, 1044, 1026, 1, 1028, 1045, 1027, 1, 1029, 1046, 1028, 1, 1030, 1047, 1029, 1, 1031, 1048, 1030, 1, 1014, 1049, 1031, 1, 1015, 1014, 1022, 1, 1048, 1049, 1043, 1, 1050, 1061, 1060, 1, 1051, 1062, 1061, 1, 1052, 1063, 1062, 1, 1054, 1063, 1053, 1, 1055, 1064, 1054, 1, 1055, 1066, 1065, 1, 1056, 1067, 1066, 1, 1058, 1067, 1057, 1, 1059, 1068, 1058, 1, 1050, 1069, 1059, 1, 1061, 1070, 1060, 1, 1062, 1071, 1061, 1, 1063, 1072, 1062, 1, 1064, 1073, 1063, 1, 1065, 1074, 1064, 1, 1066, 1075, 1065, 1, 1067, 1076, 1066, 1, 1068, 1077, 1067, 1, 1069, 1078, 1068, 1, 1060, 1079, 1069, 1, 1071, 1080, 1070, 1, 1072, 1081, 1071, 1, 1072, 1083, 1082, 1, 1073, 1084, 1083, 1, 1074, 1085, 1084, 1, 1076, 1085, 1075, 1, 1077, 1086, 1076, 1, 1078, 1087, 1077, 1, 1078, 1089, 1088, 1, 1079, 1080, 1089, 1, 1052, 1051, 1058, 1, 1087, 1088, 1083, 1, 1091, 1096, 1090, 4, 1092, 1097, 1091, 4, 1092, 1099, 1098, 4, 1094, 1099, 1093, 4, 1095, 1100, 1094, 4, 1095, 1096, 1101, 4, 1096, 1103, 1102, 4, 1098, 1103, 1097, 4, 1099, 1104, 1098, 4, 1099, 1106, 1105, 4, 1101, 1106, 1100, 4, 1096, 1107, 1101, 4, 1091, 1090, 1094, 4, 1105, 1106, 1107, 4, 1112, 1110, 1109, 1, 1115, 1117, 1114, 1, 1109, 1113, 1108, 1, 1109, 1115, 1114, 1, 1111, 1115, 1110, 1, 1112, 1116, 1111, 1, 1112, 1113, 1117, 1, 1118, 1125, 1124, 4, 1120, 1125, 1119, 4, 1121, 1126, 1120, 4, 1121, 1128, 1127, 4, 1123, 1128, 1122, 4, 1118, 1129, 1123, 4, 1125, 1130, 1124, 4, 1126, 1131, 1125, 4, 1126, 1133, 1132, 4, 1128, 1133, 1127, 4, 1129, 1134, 1128, 4, 1129, 1130, 1135, 4, 1120, 1119, 1118, 4, 1134, 1135, 1131, 4, 1136, 1143, 1142, 4, 1138, 1143, 1137, 4, 1139, 1144, 1138, 4, 1139, 1146, 1145, 4, 1141, 1146, 1140, 4, 1136, 1147, 1141, 4, 1143, 1148, 1142, 4, 1144, 1149, 1143, 4, 1144, 1151, 1150, 4, 1146, 1151, 1145, 4, 1146, 1153, 1152, 4, 1147, 1148, 1153, 4, 1138, 1137, 1136, 4, 1149, 1151, 1153, 4, 1154, 1161, 1160, 4, 1155, 1162, 1161, 4, 1157, 1162, 1156, 4, 1157, 1164, 1163, 4, 1159, 1164, 1158, 4, 1154, 1165, 1159, 4, 1161, 1166, 1160, 4, 1162, 1167, 1161, 4, 1162, 1169, 1168, 4, 1164, 1169, 1163, 4, 1165, 1170, 1164, 4, 1165, 1166, 1171, 4, 1156, 1155, 1154, 4, 1167, 1169, 1171, 4, 1172, 1179, 1178, 4, 1174, 1179, 1173, 4, 1175, 1180, 1174, 4, 1175, 1182, 1181, 4, 1177, 1182, 1176, 4, 1172, 1183, 1177, 4, 1179, 1184, 1178, 4, 1180, 1185, 1179, 4, 1180, 1187, 1186, 4, 1182, 1187, 1181, 4, 1182, 1189, 1188, 4, 1183, 1184, 1189, 4, 1174, 1173, 1172, 4, 1185, 1187, 1189, 4, 1190, 1197, 1196, 4, 1192, 1197, 1191, 4, 1193, 1198, 1192, 4, 1193, 1200, 1199, 4, 1195, 1200, 1194, 4, 1190, 1201, 1195, 4, 1197, 1202, 1196, 4, 1197, 1204, 1203, 4, 1198, 1205, 1204, 4, 1200, 1205, 1199, 4, 1201, 1206, 1200, 4, 1201, 1202, 1207, 4, 1194, 1192, 1190, 4, 1205, 1206, 1207, 4, 1208, 1215, 1214, 4, 1210, 1215, 1209, 4, 1211, 1216, 1210, 4, 1211, 1218, 1217, 4, 1213, 1218, 1212, 4, 1208, 1219, 1213, 4, 1215, 1220, 1214, 4, 1216, 1221, 1215, 4, 1216, 1223, 1222, 4, 1218, 1223, 1217, 4, 1219, 1224, 1218, 4, 1219, 1220, 1225, 4, 1210, 1209, 1208, 4, 1224, 1225, 1221, 4, 0, 1, 17, 15, 1, 2, 18, 15, 2, 3, 19, 15, 3, 4, 20, 15, 5, 21, 20, 15, 6, 22, 21, 15, 7, 23, 22, 15, 8, 24, 23, 15, 8, 9, 25, 15, 9, 10, 26, 15, 10, 11, 27, 15, 11, 12, 28, 15, 13, 29, 28, 15, 14, 30, 29, 15, 15, 31, 30, 15, 0, 16, 31, 15, 17, 33, 32, 15, 18, 34, 33, 15, 19, 35, 34, 15, 20, 36, 35, 15, 20, 21, 37, 15, 21, 22, 38, 15, 22, 23, 39, 15, 23, 24, 40, 15, 25, 41, 40, 15, 26, 42, 41, 15, 27, 43, 42, 15, 28, 44, 43, 15, 28, 29, 45, 15, 29, 30, 46, 15, 30, 31, 47, 15, 31, 16, 32, 15, 33, 49, 48, 15, 34, 50, 49, 15, 35, 51, 50, 15, 36, 52, 51, 15, 36, 37, 53, 15, 37, 38, 54, 15, 38, 39, 55, 15, 39, 40, 56, 15, 41, 57, 56, 15, 42, 58, 57, 15, 43, 59, 58, 15, 44, 60, 59, 15, 44, 45, 61, 15, 45, 46, 62, 15, 46, 47, 63, 15, 47, 32, 48, 15, 48, 49, 65, 15, 49, 50, 66, 15, 50, 51, 67, 15, 51, 52, 68, 15, 53, 69, 68, 15, 54, 70, 69, 15, 55, 71, 70, 15, 56, 72, 71, 15, 56, 57, 73, 15, 57, 58, 74, 15, 58, 59, 75, 15, 59, 60, 76, 15, 61, 77, 76, 15, 62, 78, 77, 15, 63, 79, 78, 15, 48, 64, 79, 15, 64, 65, 81, 15, 65, 66, 82, 15, 66, 67, 83, 15, 67, 68, 84, 15, 69, 85, 84, 15, 70, 86, 85, 15, 71, 87, 86, 15, 72, 88, 87, 15, 72, 73, 89, 15, 73, 74, 90, 15, 74, 75, 91, 15, 75, 76, 92, 15, 77, 93, 92, 15, 78, 94, 93, 15, 79, 95, 94, 15, 64, 80, 95, 15, 0, 15, 8, 15, 15, 14, 9, 15, 8, 15, 9, 15, 14, 13, 11, 15, 13, 12, 11, 15, 11, 10, 14, 15, 10, 9, 14, 15, 8, 7, 1, 15, 7, 6, 2, 15, 6, 5, 2, 15, 5, 4, 3, 15, 2, 5, 3, 15, 2, 1, 7, 15, 95, 80, 81, 15, 81, 82, 95, 15, 82, 83, 95, 15, 83, 84, 85, 15, 85, 86, 83, 15, 86, 87, 83, 15, 87, 88, 89, 15, 89, 90, 87, 15, 90, 91, 87, 15, 91, 92, 93, 15, 93, 94, 91, 15, 94, 95, 91, 15, 95, 83, 87, 15, 96, 97, 113, 5, 97, 98, 114, 5, 98, 99, 115, 5, 99, 100, 116, 5, 101, 117, 116, 5, 102, 118, 117, 5, 103, 119, 118, 5, 104, 120, 119, 5, 104, 105, 121, 5, 105, 106, 122, 5, 106, 107, 123, 5, 107, 108, 124, 5, 109, 125, 124, 5, 110, 126, 125, 5, 111, 127, 126, 5, 96, 112, 127, 5, 96, 111, 110, 5, 110, 109, 96, 5, 109, 108, 96, 5, 108, 107, 104, 5, 107, 106, 104, 5, 106, 105, 104, 5, 104, 103, 100, 5, 103, 102, 100, 5, 102, 101, 100, 5, 100, 99, 98, 5, 98, 97, 100, 5, 97, 96, 100, 5, 96, 108, 104, 5, 127, 112, 113, 5, 113, 114, 127, 5, 114, 115, 126, 5, 127, 114, 126, 5, 115, 116, 124, 5, 116, 117, 123, 5, 117, 118, 123, 5, 118, 119, 122, 5, 123, 118, 122, 5, 119, 120, 121, 5, 121, 122, 119, 5, 123, 124, 116, 5, 124, 125, 115, 5, 129, 153, 152, 3, 130, 154, 153, 3, 131, 155, 154, 3, 132, 156, 155, 3, 133, 157, 156, 3, 134, 158, 157, 3, 134, 135, 159, 3, 135, 136, 160, 3, 136, 137, 161, 3, 137, 138, 162, 3, 138, 139, 163, 3, 139, 140, 164, 3, 141, 165, 164, 3, 142, 166, 165, 3, 143, 167, 166, 3, 144, 168, 167, 3, 145, 169, 168, 3, 146, 170, 169, 3, 146, 147, 171, 3, 147, 148, 172, 3, 148, 149, 173, 3, 149, 150, 174, 3, 150, 151, 175, 3, 151, 128, 152, 3, 152, 153, 177, 3, 153, 154, 178, 3, 154, 155, 179, 3, 155, 156, 180, 3, 156, 157, 181, 3, 157, 158, 182, 3, 159, 183, 182, 3, 160, 184, 183, 3, 161, 185, 184, 3, 162, 186, 185, 3, 163, 187, 186, 3, 164, 188, 187, 3, 164, 165, 189, 3, 165, 166, 190, 3, 166, 167, 191, 3, 167, 168, 192, 3, 168, 169, 193, 3, 169, 170, 194, 3, 171, 195, 194, 3, 172, 196, 195, 3, 173, 197, 196, 3, 174, 198, 197, 3, 175, 199, 198, 3, 152, 176, 199, 3, 176, 177, 201, 3, 177, 178, 202, 3, 178, 179, 203, 3, 179, 180, 204, 3, 180, 181, 205, 3, 181, 182, 206, 3, 183, 207, 206, 3, 184, 208, 207, 3, 185, 209, 208, 3, 186, 210, 209, 3, 187, 211, 210, 3, 188, 212, 211, 3, 188, 189, 213, 3, 189, 190, 214, 3, 190, 191, 215, 3, 191, 192, 216, 3, 192, 193, 217, 3, 193, 194, 218, 3, 195, 219, 218, 3, 196, 220, 219, 3, 197, 221, 220, 3, 198, 222, 221, 3, 199, 223, 222, 3, 176, 200, 223, 3, 200, 201, 225, 3, 201, 202, 226, 3, 202, 203, 227, 3, 203, 204, 228, 3, 204, 205, 229, 3, 205, 206, 230, 3, 207, 231, 230, 3, 208, 232, 231, 3, 209, 233, 232, 3, 210, 234, 233, 3, 211, 235, 234, 3, 212, 236, 235, 3, 212, 213, 237, 3, 213, 214, 238, 3, 214, 215, 239, 3, 215, 216, 240, 3, 216, 217, 241, 3, 217, 218, 242, 3, 219, 243, 242, 3, 220, 244, 243, 3, 221, 245, 244, 3, 222, 246, 245, 3, 223, 247, 246, 3, 200, 224, 247, 3, 224, 225, 249, 3, 225, 226, 250, 3, 226, 227, 251, 3, 227, 228, 252, 3, 228, 229, 253, 3, 229, 230, 254, 3, 231, 255, 254, 3, 232, 256, 255, 3, 233, 257, 256, 3, 234, 258, 257, 3, 235, 259, 258, 3, 236, 260, 259, 3, 236, 237, 261, 3, 237, 238, 262, 3, 238, 239, 263, 3, 239, 240, 264, 3, 240, 241, 265, 3, 241, 242, 266, 3, 243, 267, 266, 3, 244, 268, 267, 3, 245, 269, 268, 3, 246, 270, 269, 3, 247, 271, 270, 3, 224, 248, 271, 3, 128, 151, 141, 3, 151, 150, 142, 3, 150, 149, 143, 3, 149, 148, 144, 3, 148, 147, 145, 3, 147, 146, 145, 3, 145, 144, 148, 3, 144, 143, 149, 3, 143, 142, 150, 3, 142, 141, 151, 3, 141, 140, 128, 3, 140, 139, 128, 3, 139, 138, 129, 3, 128, 139, 129, 3, 138, 137, 130, 3, 137, 136, 131, 3, 130, 137, 131, 3, 136, 135, 132, 3, 135, 134, 133, 3, 132, 135, 133, 3, 132, 131, 136, 3, 271, 248, 249, 3, 249, 250, 271, 3, 250, 251, 270, 3, 271, 250, 270, 3, 251, 252, 268, 3, 252, 253, 267, 3, 253, 254, 267, 3, 254, 255, 266, 3, 267, 254, 266, 3, 255, 256, 264, 3, 256, 257, 263, 3, 257, 258, 263, 3, 258, 259, 262, 3, 263, 258, 262, 3, 259, 260, 261, 3, 261, 262, 259, 3, 263, 264, 256, 3, 264, 265, 255, 3, 265, 266, 255, 3, 267, 268, 252, 3, 268, 269, 251, 3, 273, 297, 296, 3, 274, 298, 297, 3, 275, 299, 298, 3, 276, 300, 299, 3, 277, 301, 300, 3, 278, 302, 301, 3, 279, 303, 302, 3, 279, 280, 304, 3, 280, 281, 305, 3, 281, 282, 306, 3, 282, 283, 307, 3, 283, 284, 308, 3, 284, 285, 309, 3, 286, 310, 309, 3, 287, 311, 310, 3, 288, 312, 311, 3, 289, 313, 312, 3, 289, 290, 314, 3, 290, 291, 315, 3, 291, 292, 316, 3, 292, 293, 317, 3, 293, 294, 318, 3, 294, 295, 319, 3, 295, 272, 296, 3, 297, 321, 320, 3, 297, 298, 322, 3, 298, 299, 323, 3, 299, 300, 324, 3, 300, 301, 325, 3, 302, 326, 325, 3, 303, 327, 326, 3, 304, 328, 327, 3, 305, 329, 328, 3, 306, 330, 329, 3, 307, 331, 330, 3, 307, 308, 332, 3, 308, 309, 333, 3, 309, 310, 334, 3, 310, 311, 335, 3, 311, 312, 336, 3, 312, 313, 337, 3, 313, 314, 338, 3, 314, 315, 339, 3, 316, 340, 339, 3, 317, 341, 340, 3, 318, 342, 341, 3, 319, 343, 342, 3, 296, 320, 343, 3, 272, 295, 285, 3, 295, 294, 286, 3, 294, 293, 287, 3, 293, 292, 288, 3, 292, 291, 289, 3, 291, 290, 289, 3, 289, 288, 292, 3, 288, 287, 293, 3, 287, 286, 294, 3, 286, 285, 295, 3, 285, 284, 272, 3, 284, 283, 273, 3, 283, 282, 274, 3, 282, 281, 275, 3, 281, 280, 276, 3, 280, 279, 277, 3, 279, 278, 277, 3, 277, 276, 280, 3, 276, 275, 281, 3, 275, 274, 282, 3, 274, 273, 283, 3, 343, 320, 334, 3, 320, 321, 333, 3, 321, 322, 332, 3, 322, 323, 331, 3, 323, 324, 330, 3, 324, 325, 329, 3, 325, 326, 328, 3, 326, 327, 328, 3, 328, 329, 325, 3, 329, 330, 324, 3, 330, 331, 323, 3, 331, 332, 322, 3, 332, 333, 321, 3, 333, 334, 320, 3, 334, 335, 343, 3, 335, 336, 342, 3, 336, 337, 341, 3, 337, 338, 340, 3, 338, 339, 340, 3, 340, 341, 337, 3, 341, 342, 336, 3, 344, 345, 369, 3, 346, 370, 369, 3, 347, 371, 370, 3, 348, 372, 371, 3, 349, 373, 372, 3, 350, 374, 373, 3, 351, 375, 374, 3, 351, 352, 376, 3, 352, 353, 377, 3, 353, 354, 378, 3, 354, 355, 379, 3, 356, 380, 379, 3, 357, 381, 380, 3, 358, 382, 381, 3, 359, 383, 382, 3, 360, 384, 383, 3, 361, 385, 384, 3, 361, 362, 386, 3, 362, 363, 387, 3, 363, 364, 388, 3, 364, 365, 389, 3, 365, 366, 390, 3, 366, 367, 391, 3, 367, 344, 368, 3, 368, 369, 393, 3, 369, 370, 394, 3, 370, 371, 395, 3, 371, 372, 396, 3, 372, 373, 397, 3, 374, 398, 397, 3, 375, 399, 398, 3, 376, 400, 399, 3, 377, 401, 400, 3, 378, 402, 401, 3, 379, 403, 402, 3, 380, 404, 403, 3, 381, 405, 404, 3, 381, 382, 406, 3, 382, 383, 407, 3, 383, 384, 408, 3, 384, 385, 409, 3, 385, 386, 410, 3, 386, 387, 411, 3, 388, 412, 411, 3, 389, 413, 412, 3, 390, 414, 413, 3, 391, 415, 414, 3, 391, 368, 392, 3, 344, 367, 347, 3, 367, 366, 348, 3, 366, 365, 349, 3, 365, 364, 350, 3, 366, 349, 348, 3, 364, 363, 351, 3, 363, 362, 352, 3, 362, 361, 353, 3, 361, 360, 354, 3, 362, 353, 352, 3, 360, 359, 355, 3, 359, 358, 356, 3, 358, 357, 356, 3, 356, 355, 359, 3, 355, 354, 360, 3, 354, 353, 361, 3, 352, 351, 363, 3, 351, 350, 364, 3, 350, 349, 365, 3, 348, 347, 367, 3, 347, 346, 344, 3, 415, 392, 394, 3, 392, 393, 394, 3, 394, 395, 415, 3, 395, 396, 414, 3, 396, 397, 413, 3, 395, 414, 415, 3, 397, 398, 412, 3, 398, 399, 411, 3, 397, 412, 413, 3, 399, 400, 410, 3, 400, 401, 409, 3, 401, 402, 408, 3, 402, 403, 407, 3, 403, 404, 406, 3, 404, 405, 406, 3, 406, 407, 403, 3, 407, 408, 402, 3, 408, 409, 401, 3, 409, 410, 400, 3, 410, 411, 399, 3, 411, 412, 398, 3, 417, 441, 440, 3, 418, 442, 441, 3, 419, 443, 442, 3, 420, 444, 443, 3, 421, 445, 444, 3, 422, 446, 445, 3, 423, 447, 446, 3, 423, 424, 448, 3, 424, 425, 449, 3, 425, 426, 450, 3, 426, 427, 451, 3, 427, 428, 452, 3, 428, 429, 453, 3, 429, 430, 454, 3, 431, 455, 454, 3, 432, 456, 455, 3, 432, 433, 457, 3, 433, 434, 458, 3, 434, 435, 459, 3, 435, 436, 460, 3, 436, 437, 461, 3, 437, 438, 462, 3, 438, 439, 463, 3, 416, 440, 463, 3, 441, 465, 464, 3, 442, 466, 465, 3, 442, 443, 467, 3, 443, 444, 468, 3, 445, 469, 468, 3, 446, 470, 469, 3, 447, 471, 470, 3, 448, 472, 471, 3, 449, 473, 472, 3, 450, 474, 473, 3, 451, 475, 474, 3, 451, 452, 476, 3, 452, 453, 477, 3, 453, 454, 478, 3, 454, 455, 479, 3, 455, 456, 480, 3, 456, 457, 481, 3, 457, 458, 482, 3, 458, 459, 483, 3, 460, 484, 483, 3, 461, 485, 484, 3, 462, 486, 485, 3, 463, 487, 486, 3, 440, 464, 487, 3, 416, 439, 417, 3, 439, 438, 417, 3, 438, 437, 418, 3, 437, 436, 419, 3, 418, 437, 419, 3, 436, 435, 420, 3, 435, 434, 421, 3, 420, 435, 421, 3, 434, 433, 422, 3, 433, 432, 423, 3, 422, 433, 423, 3, 432, 431, 424, 3, 431, 430, 425, 3, 424, 431, 425, 3, 430, 429, 426, 3, 429, 428, 427, 3, 426, 429, 427, 3, 426, 425, 430, 3, 424, 423, 432, 3, 422, 421, 434, 3, 420, 419, 436, 3, 487, 464, 465, 3, 465, 466, 486, 3, 466, 467, 485, 3, 465, 486, 487, 3, 467, 468, 484, 3, 468, 469, 483, 3, 469, 470, 482, 3, 470, 471, 481, 3, 469, 482, 483, 3, 471, 472, 480, 3, 472, 473, 479, 3, 473, 474, 478, 3, 474, 475, 477, 3, 478, 474, 477, 3, 475, 476, 477, 3, 478, 479, 473, 3, 479, 480, 472, 3, 480, 481, 471, 3, 481, 482, 470, 3, 483, 484, 468, 3, 484, 485, 467, 3, 489, 497, 496, 4, 490, 498, 497, 4, 490, 491, 499, 4, 491, 492, 500, 4, 493, 501, 500, 4, 494, 502, 501, 4, 494, 495, 503, 4, 495, 488, 496, 4, 496, 497, 505, 4, 497, 498, 506, 4, 499, 507, 506, 4, 500, 508, 507, 4, 500, 501, 509, 4, 501, 502, 510, 4, 503, 511, 510, 4, 496, 504, 511, 4, 488, 495, 494, 4, 494, 493, 492, 4, 492, 491, 490, 4, 490, 489, 488, 4, 488, 494, 492, 4, 511, 504, 507, 4, 504, 505, 507, 4, 505, 506, 507, 4, 507, 508, 511, 4, 508, 509, 511, 4, 513, 521, 520, 3, 514, 522, 521, 3, 514, 515, 523, 3, 515, 516, 524, 3, 517, 525, 524, 3, 518, 526, 525, 3, 518, 519, 527, 3, 519, 512, 520, 3, 520, 521, 529, 3, 521, 522, 530, 3, 523, 531, 530, 3, 524, 532, 531, 3, 524, 525, 533, 3, 525, 526, 534, 3, 527, 535, 534, 3, 520, 528, 535, 3, 512, 519, 518, 3, 518, 517, 516, 3, 516, 515, 514, 3, 514, 513, 512, 3, 512, 518, 516, 3, 535, 528, 531, 3, 528, 529, 531, 3, 529, 530, 531, 3, 531, 532, 535, 3, 532, 533, 535, 3, 540, 536, 539, 3, 536, 537, 538, 3, 541, 545, 544, 3, 544, 543, 541, 3, 541, 542, 537, 3, 542, 543, 538, 3, 538, 543, 544, 3, 539, 544, 545, 3, 540, 545, 541, 3, 546, 547, 548, 4, 552, 551, 550, 4, 550, 551, 547, 4, 547, 551, 552, 4, 548, 552, 553, 4, 549, 553, 550, 4, 555, 558, 557, 7, 556, 559, 558, 7, 556, 554, 557, 7, 563, 562, 561, 1, 567, 564, 565, 1, 561, 565, 564, 1, 561, 562, 566, 1, 562, 563, 567, 1, 560, 564, 567, 1, 571, 570, 569, 1, 575, 572, 573, 1, 569, 573, 572, 1, 569, 570, 574, 1, 570, 571, 575, 1, 568, 572, 575, 1, 579, 578, 577, 1, 583, 580, 581, 1, 577, 581, 580, 1, 577, 578, 582, 1, 578, 579, 583, 1, 576, 580, 583, 1, 585, 586, 587, 3, 591, 590, 589, 3, 588, 589, 585, 3, 585, 589, 590, 3, 586, 590, 591, 3, 591, 588, 584, 3, 593, 592, 594, 3, 592, 596, 595, 3, 600, 601, 597, 3, 597, 598, 599, 3, 593, 598, 597, 3, 594, 599, 598, 3, 594, 595, 600, 3, 595, 596, 601, 3, 596, 592, 597, 3, 602, 605, 604, 4, 606, 607, 608, 4, 603, 607, 606, 4, 603, 604, 608, 4, 604, 605, 609, 4, 605, 602, 606, 4, 613, 614, 611, 7, 614, 615, 612, 7, 612, 615, 613, 7, 617, 618, 619, 1, 623, 622, 621, 1, 620, 621, 617, 1, 617, 621, 622, 1, 618, 622, 623, 1, 623, 620, 616, 1, 625, 626, 627, 1, 631, 630, 629, 1, 628, 629, 625, 1, 625, 629, 630, 1, 626, 630, 631, 1, 631, 628, 624, 1, 633, 634, 635, 1, 639, 638, 637, 1, 636, 637, 633, 1, 633, 637, 638, 1, 634, 638, 639, 1, 639, 636, 632, 1, 643, 642, 641, 3, 647, 644, 645, 3, 641, 645, 644, 3, 641, 642, 646, 3, 642, 643, 647, 3, 640, 644, 647, 3, 649, 665, 664, 1, 650, 666, 665, 1, 651, 667, 666, 1, 652, 668, 667, 1, 653, 669, 668, 1, 654, 670, 669, 1, 655, 671, 670, 1, 656, 672, 671, 1, 657, 673, 672, 1, 658, 674, 673, 1, 659, 675, 674, 1, 660, 676, 675, 1, 661, 677, 676, 1, 662, 678, 677, 1, 663, 679, 678, 1, 648, 664, 679, 1, 648, 663, 656, 1, 663, 662, 657, 1, 656, 663, 657, 1, 662, 661, 659, 1, 661, 660, 659, 1, 659, 658, 662, 1, 658, 657, 662, 1, 656, 655, 648, 1, 655, 654, 649, 1, 648, 655, 649, 1, 654, 653, 650, 1, 653, 652, 651, 1, 650, 653, 651, 1, 679, 664, 672, 1, 664, 665, 671, 1, 665, 666, 671, 1, 666, 667, 670, 1, 671, 666, 670, 1, 667, 668, 669, 1, 669, 670, 667, 1, 671, 672, 664, 1, 672, 673, 679, 1, 673, 674, 679, 1, 674, 675, 678, 1, 679, 674, 678, 1, 675, 676, 677, 1, 681, 697, 696, 4, 682, 698, 697, 4, 683, 699, 698, 4, 684, 700, 699, 4, 685, 701, 700, 4, 686, 702, 701, 4, 687, 703, 702, 4, 688, 704, 703, 4, 689, 705, 704, 4, 690, 706, 705, 4, 691, 707, 706, 4, 692, 708, 707, 4, 693, 709, 708, 4, 694, 710, 709, 4, 695, 711, 710, 4, 680, 696, 711, 4, 680, 695, 688, 4, 695, 694, 689, 4, 688, 695, 689, 4, 694, 693, 691, 4, 693, 692, 691, 4, 691, 690, 694, 4, 690, 689, 694, 4, 688, 687, 681, 4, 687, 686, 682, 4, 686, 685, 682, 4, 685, 684, 683, 4, 682, 685, 683, 4, 682, 681, 687, 4, 711, 696, 704, 4, 696, 697, 703, 4, 697, 698, 703, 4, 698, 699, 702, 4, 703, 698, 702, 4, 699, 700, 701, 4, 701, 702, 699, 4, 703, 704, 696, 4, 704, 705, 711, 4, 705, 706, 711, 4, 706, 707, 710, 4, 711, 706, 710, 4, 707, 708, 709, 4, 713, 717, 716, 4, 713, 714, 718, 4, 715, 719, 718, 4, 715, 712, 716, 4, 716, 717, 721, 4, 718, 722, 721, 4, 718, 719, 723, 4, 716, 720, 723, 4, 715, 714, 713, 4, 721, 722, 723, 4, 725, 729, 728, 8, 725, 726, 730, 8, 727, 731, 730, 8, 727, 724, 728, 8, 728, 729, 733, 8, 730, 734, 733, 8, 730, 731, 735, 8, 728, 732, 735, 8, 727, 726, 725, 8, 733, 734, 735, 8, 737, 753, 752, 1, 738, 754, 753, 1, 739, 755, 754, 1, 740, 756, 755, 1, 740, 741, 757, 1, 741, 742, 758, 1, 742, 743, 759, 1, 743, 744, 760, 1, 745, 761, 760, 1, 746, 762, 761, 1, 747, 763, 762, 1, 748, 764, 763, 1, 748, 749, 765, 1, 749, 750, 766, 1, 750, 751, 767, 1, 751, 736, 752, 1, 753, 769, 768, 1, 754, 770, 769, 1, 755, 771, 770, 1, 756, 772, 771, 1, 756, 757, 773, 1, 757, 758, 774, 1, 758, 759, 775, 1, 759, 760, 776, 1, 761, 777, 776, 1, 762, 778, 777, 1, 763, 779, 778, 1, 764, 780, 779, 1, 764, 765, 781, 1, 765, 766, 782, 1, 766, 767, 783, 1, 767, 752, 768, 1, 768, 769, 785, 1, 769, 770, 786, 1, 770, 771, 787, 1, 771, 772, 788, 1, 773, 789, 788, 1, 774, 790, 789, 1, 775, 791, 790, 1, 776, 792, 791, 1, 776, 777, 793, 1, 777, 778, 794, 1, 778, 779, 795, 1, 779, 780, 796, 1, 781, 797, 796, 1, 782, 798, 797, 1, 783, 799, 798, 1, 768, 784, 799, 1, 736, 751, 744, 1, 751, 750, 745, 1, 744, 751, 745, 1, 750, 749, 747, 1, 749, 748, 747, 1, 747, 746, 750, 1, 746, 745, 750, 1, 744, 743, 737, 1, 743, 742, 738, 1, 742, 741, 738, 1, 741, 740, 739, 1, 738, 741, 739, 1, 738, 737, 743, 1, 799, 784, 792, 1, 784, 785, 791, 1, 785, 786, 791, 1, 786, 787, 790, 1, 791, 786, 790, 1, 787, 788, 789, 1, 789, 790, 787, 1, 791, 792, 784, 1, 792, 793, 799, 1, 793, 794, 799, 1, 794, 795, 798, 1, 799, 794, 798, 1, 795, 796, 797, 1, 803, 802, 801, 1, 807, 804, 805, 1, 800, 801, 805, 1, 802, 806, 805, 1, 803, 807, 806, 1, 803, 800, 804, 1, 811, 810, 809, 1, 815, 812, 813, 1, 808, 809, 813, 1, 810, 814, 813, 1, 811, 815, 814, 1, 811, 808, 812, 1, 819, 818, 817, 1, 823, 820, 821, 1, 816, 817, 821, 1, 818, 822, 821, 1, 819, 823, 822, 1, 819, 816, 820, 1, 825, 843, 842, 1, 826, 844, 843, 1, 827, 845, 844, 1, 828, 846, 845, 1, 829, 847, 846, 1, 830, 848, 847, 1, 831, 849, 848, 1, 832, 850, 849, 1, 833, 851, 850, 1, 834, 852, 851, 1, 835, 853, 852, 1, 836, 854, 853, 1, 837, 855, 854, 1, 838, 856, 855, 1, 839, 857, 856, 1, 840, 858, 857, 1, 841, 859, 858, 1, 824, 842, 859, 1, 824, 841, 834, 1, 841, 840, 834, 1, 840, 839, 836, 1, 839, 838, 836, 1, 838, 837, 836, 1, 836, 835, 840, 1, 835, 834, 840, 1, 834, 833, 824, 1, 833, 832, 824, 1, 832, 831, 826, 1, 831, 830, 826, 1, 830, 829, 828, 1, 828, 827, 830, 1, 827, 826, 830, 1, 826, 825, 832, 1, 859, 842, 851, 1, 842, 843, 851, 1, 843, 844, 849, 1, 844, 845, 849, 1, 845, 846, 847, 1, 847, 848, 845, 1, 848, 849, 845, 1, 849, 850, 843, 1, 850, 851, 843, 1, 851, 852, 859, 1, 852, 853, 859, 1, 853, 854, 857, 1, 854, 855, 857, 1, 855, 856, 857, 1, 857, 858, 853, 1, 861, 879, 878, 1, 862, 880, 879, 1, 863, 881, 880, 1, 864, 882, 881, 1, 865, 883, 882, 1, 866, 884, 883, 1, 867, 885, 884, 1, 868, 886, 885, 1, 869, 887, 886, 1, 870, 888, 887, 1, 871, 889, 888, 1, 872, 890, 889, 1, 873, 891, 890, 1, 874, 892, 891, 1, 875, 893, 892, 1, 876, 894, 893, 1, 877, 895, 894, 1, 860, 878, 895, 1, 860, 877, 870, 1, 877, 876, 870, 1, 876, 875, 872, 1, 875, 874, 872, 1, 874, 873, 872, 1, 872, 871, 876, 1, 871, 870, 876, 1, 870, 869, 860, 1, 869, 868, 860, 1, 868, 867, 862, 1, 867, 866, 862, 1, 866, 865, 864, 1, 864, 863, 866, 1, 863, 862, 866, 1, 862, 861, 868, 1, 895, 878, 887, 1, 878, 879, 887, 1, 879, 880, 885, 1, 880, 881, 885, 1, 881, 882, 883, 1, 883, 884, 881, 1, 884, 885, 881, 1, 885, 886, 879, 1, 886, 887, 879, 1, 887, 888, 895, 1, 888, 889, 895, 1, 889, 890, 893, 1, 890, 891, 893, 1, 891, 892, 893, 1, 893, 894, 889, 1, 896, 897, 907, 1, 897, 898, 908, 1, 899, 909, 908, 1, 900, 910, 909, 1, 901, 911, 910, 1, 901, 902, 912, 1, 902, 903, 913, 1, 904, 914, 913, 1, 905, 915, 914, 1, 896, 906, 915, 1, 907, 917, 916, 1, 908, 918, 917, 1, 909, 919, 918, 1, 910, 920, 919, 1, 911, 921, 920, 1, 912, 922, 921, 1, 913, 923, 922, 1, 914, 924, 923, 1, 915, 925, 924, 1, 906, 916, 925, 1, 917, 927, 926, 1, 918, 928, 927, 1, 918, 919, 929, 1, 919, 920, 930, 1, 920, 921, 931, 1, 922, 932, 931, 1, 923, 933, 932, 1, 924, 934, 933, 1, 924, 925, 935, 1, 925, 916, 926, 1, 896, 905, 897, 1, 905, 904, 897, 1, 904, 903, 898, 1, 903, 902, 899, 1, 898, 903, 899, 1, 902, 901, 900, 1, 900, 899, 902, 1, 935, 926, 927, 1, 927, 928, 935, 1, 928, 929, 934, 1, 935, 928, 934, 1, 929, 930, 933, 1, 930, 931, 932, 1, 933, 930, 932, 1, 937, 943, 942, 4, 938, 944, 943, 4, 938, 939, 945, 4, 940, 946, 945, 4, 941, 947, 946, 4, 941, 936, 942, 4, 942, 943, 949, 4, 944, 950, 949, 4, 945, 951, 950, 4, 945, 946, 952, 4, 947, 953, 952, 4, 942, 948, 953, 4, 936, 941, 938, 4, 941, 940, 938, 4, 940, 939, 938, 4, 953, 948, 949, 4, 949, 950, 951, 4, 951, 952, 949, 4, 955, 956, 957, 1, 961, 960, 959, 1, 954, 958, 959, 1, 959, 960, 956, 1, 960, 961, 957, 1, 957, 961, 958, 1, 963, 964, 965, 1, 969, 968, 967, 1, 962, 966, 967, 1, 967, 968, 964, 1, 968, 969, 965, 1, 965, 969, 966, 1, 971, 972, 973, 1, 977, 976, 975, 1, 970, 974, 975, 1, 975, 976, 972, 1, 976, 977, 973, 1, 973, 977, 974, 1, 979, 997, 996, 1, 980, 998, 997, 1, 981, 999, 998, 1, 982, 1e3, 999, 1, 983, 1001, 1e3, 1, 984, 1002, 1001, 1, 985, 1003, 1002, 1, 986, 1004, 1003, 1, 987, 1005, 1004, 1, 988, 1006, 1005, 1, 989, 1007, 1006, 1, 990, 1008, 1007, 1, 991, 1009, 1008, 1, 992, 1010, 1009, 1, 993, 1011, 1010, 1, 994, 1012, 1011, 1, 995, 1013, 1012, 1, 978, 996, 1013, 1, 978, 995, 988, 1, 995, 994, 988, 1, 994, 993, 990, 1, 993, 992, 990, 1, 992, 991, 990, 1, 990, 989, 994, 1, 989, 988, 994, 1, 988, 987, 978, 1, 987, 986, 978, 1, 986, 985, 980, 1, 985, 984, 980, 1, 984, 983, 982, 1, 982, 981, 984, 1, 981, 980, 984, 1, 980, 979, 986, 1, 1013, 996, 1005, 1, 996, 997, 1005, 1, 997, 998, 1003, 1, 998, 999, 1003, 1, 999, 1e3, 1001, 1, 1001, 1002, 999, 1, 1002, 1003, 999, 1, 1003, 1004, 997, 1, 1004, 1005, 997, 1, 1005, 1006, 1013, 1, 1006, 1007, 1013, 1, 1007, 1008, 1011, 1, 1008, 1009, 1011, 1, 1009, 1010, 1011, 1, 1011, 1012, 1007, 1, 1015, 1033, 1032, 1, 1016, 1034, 1033, 1, 1017, 1035, 1034, 1, 1018, 1036, 1035, 1, 1019, 1037, 1036, 1, 1020, 1038, 1037, 1, 1021, 1039, 1038, 1, 1022, 1040, 1039, 1, 1023, 1041, 1040, 1, 1024, 1042, 1041, 1, 1025, 1043, 1042, 1, 1026, 1044, 1043, 1, 1027, 1045, 1044, 1, 1028, 1046, 1045, 1, 1029, 1047, 1046, 1, 1030, 1048, 1047, 1, 1031, 1049, 1048, 1, 1014, 1032, 1049, 1, 1014, 1031, 1024, 1, 1031, 1030, 1024, 1, 1030, 1029, 1026, 1, 1029, 1028, 1026, 1, 1028, 1027, 1026, 1, 1026, 1025, 1030, 1, 1025, 1024, 1030, 1, 1024, 1023, 1014, 1, 1023, 1022, 1014, 1, 1022, 1021, 1016, 1, 1021, 1020, 1016, 1, 1020, 1019, 1018, 1, 1018, 1017, 1020, 1, 1017, 1016, 1020, 1, 1016, 1015, 1022, 1, 1049, 1032, 1041, 1, 1032, 1033, 1041, 1, 1033, 1034, 1039, 1, 1034, 1035, 1039, 1, 1035, 1036, 1037, 1, 1037, 1038, 1035, 1, 1038, 1039, 1035, 1, 1039, 1040, 1033, 1, 1040, 1041, 1033, 1, 1041, 1042, 1049, 1, 1042, 1043, 1049, 1, 1043, 1044, 1047, 1, 1044, 1045, 1047, 1, 1045, 1046, 1047, 1, 1047, 1048, 1043, 1, 1050, 1051, 1061, 1, 1051, 1052, 1062, 1, 1052, 1053, 1063, 1, 1054, 1064, 1063, 1, 1055, 1065, 1064, 1, 1055, 1056, 1066, 1, 1056, 1057, 1067, 1, 1058, 1068, 1067, 1, 1059, 1069, 1068, 1, 1050, 1060, 1069, 1, 1061, 1071, 1070, 1, 1062, 1072, 1071, 1, 1063, 1073, 1072, 1, 1064, 1074, 1073, 1, 1065, 1075, 1074, 1, 1066, 1076, 1075, 1, 1067, 1077, 1076, 1, 1068, 1078, 1077, 1, 1069, 1079, 1078, 1, 1060, 1070, 1079, 1, 1071, 1081, 1080, 1, 1072, 1082, 1081, 1, 1072, 1073, 1083, 1, 1073, 1074, 1084, 1, 1074, 1075, 1085, 1, 1076, 1086, 1085, 1, 1077, 1087, 1086, 1, 1078, 1088, 1087, 1, 1078, 1079, 1089, 1, 1079, 1070, 1080, 1, 1050, 1059, 1051, 1, 1059, 1058, 1051, 1, 1058, 1057, 1052, 1, 1057, 1056, 1053, 1, 1052, 1057, 1053, 1, 1056, 1055, 1054, 1, 1054, 1053, 1056, 1, 1089, 1080, 1081, 1, 1081, 1082, 1089, 1, 1082, 1083, 1088, 1, 1089, 1082, 1088, 1, 1083, 1084, 1086, 1, 1084, 1085, 1086, 1, 1086, 1087, 1083, 1, 1091, 1097, 1096, 4, 1092, 1098, 1097, 4, 1092, 1093, 1099, 4, 1094, 1100, 1099, 4, 1095, 1101, 1100, 4, 1095, 1090, 1096, 4, 1096, 1097, 1103, 4, 1098, 1104, 1103, 4, 1099, 1105, 1104, 4, 1099, 1100, 1106, 4, 1101, 1107, 1106, 4, 1096, 1102, 1107, 4, 1090, 1095, 1094, 4, 1094, 1093, 1092, 4, 1092, 1091, 1094, 4, 1107, 1102, 1103, 4, 1103, 1104, 1107, 4, 1104, 1105, 1107, 4, 1109, 1108, 1112, 1, 1112, 1111, 1110, 1, 1116, 1117, 1115, 1, 1117, 1113, 1114, 1, 1109, 1114, 1113, 1, 1109, 1110, 1115, 1, 1111, 1116, 1115, 1, 1112, 1117, 1116, 1, 1112, 1108, 1113, 1, 1118, 1119, 1125, 4, 1120, 1126, 1125, 4, 1121, 1127, 1126, 4, 1121, 1122, 1128, 4, 1123, 1129, 1128, 4, 1118, 1124, 1129, 4, 1125, 1131, 1130, 4, 1126, 1132, 1131, 4, 1126, 1127, 1133, 4, 1128, 1134, 1133, 4, 1129, 1135, 1134, 4, 1129, 1124, 1130, 4, 1118, 1123, 1120, 4, 1123, 1122, 1120, 4, 1122, 1121, 1120, 4, 1135, 1130, 1131, 4, 1131, 1132, 1133, 4, 1133, 1134, 1131, 4, 1136, 1137, 1143, 4, 1138, 1144, 1143, 4, 1139, 1145, 1144, 4, 1139, 1140, 1146, 4, 1141, 1147, 1146, 4, 1136, 1142, 1147, 4, 1143, 1149, 1148, 4, 1144, 1150, 1149, 4, 1144, 1145, 1151, 4, 1146, 1152, 1151, 4, 1146, 1147, 1153, 4, 1147, 1142, 1148, 4, 1136, 1141, 1140, 4, 1140, 1139, 1136, 4, 1139, 1138, 1136, 4, 1153, 1148, 1149, 4, 1149, 1150, 1151, 4, 1151, 1152, 1153, 4, 1154, 1155, 1161, 4, 1155, 1156, 1162, 4, 1157, 1163, 1162, 4, 1157, 1158, 1164, 4, 1159, 1165, 1164, 4, 1154, 1160, 1165, 4, 1161, 1167, 1166, 4, 1162, 1168, 1167, 4, 1162, 1163, 1169, 4, 1164, 1170, 1169, 4, 1165, 1171, 1170, 4, 1165, 1160, 1166, 4, 1154, 1159, 1158, 4, 1158, 1157, 1154, 4, 1157, 1156, 1154, 4, 1171, 1166, 1167, 4, 1167, 1168, 1169, 4, 1169, 1170, 1171, 4, 1172, 1173, 1179, 4, 1174, 1180, 1179, 4, 1175, 1181, 1180, 4, 1175, 1176, 1182, 4, 1177, 1183, 1182, 4, 1172, 1178, 1183, 4, 1179, 1185, 1184, 4, 1180, 1186, 1185, 4, 1180, 1181, 1187, 4, 1182, 1188, 1187, 4, 1182, 1183, 1189, 4, 1183, 1178, 1184, 4, 1172, 1177, 1176, 4, 1176, 1175, 1172, 4, 1175, 1174, 1172, 4, 1189, 1184, 1185, 4, 1185, 1186, 1187, 4, 1187, 1188, 1189, 4, 1190, 1191, 1197, 4, 1192, 1198, 1197, 4, 1193, 1199, 1198, 4, 1193, 1194, 1200, 4, 1195, 1201, 1200, 4, 1190, 1196, 1201, 4, 1197, 1203, 1202, 4, 1197, 1198, 1204, 4, 1198, 1199, 1205, 4, 1200, 1206, 1205, 4, 1201, 1207, 1206, 4, 1201, 1196, 1202, 4, 1190, 1195, 1194, 4, 1194, 1193, 1192, 4, 1192, 1191, 1190, 4, 1207, 1202, 1205, 4, 1202, 1203, 1205, 4, 1203, 1204, 1205, 4, 1208, 1209, 1215, 4, 1210, 1216, 1215, 4, 1211, 1217, 1216, 4, 1211, 1212, 1218, 4, 1213, 1219, 1218, 4, 1208, 1214, 1219, 4, 1215, 1221, 1220, 4, 1216, 1222, 1221, 4, 1216, 1217, 1223, 4, 1218, 1224, 1223, 4, 1219, 1225, 1224, 4, 1219, 1214, 1220, 4, 1208, 1213, 1210, 4, 1213, 1212, 1210, 4, 1212, 1211, 1210, 4, 1225, 1220, 1221, 4, 1221, 1222, 1223, 4, 1223, 1224, 1221, 4]], "head1": [[0, -9.8, 7.2, 0.36, -9.8, 7.14, 0.71, -9.8, 6.94, 1.02, -9.8, 6.63, 1.28, -9.8, 6.22, 1.48, -9.8, 5.73, 1.6, -9.8, 5.18, 1.64, -9.8, 4.6, 1.6, -9.8, 4.02, 1.48, -9.8, 3.47, 1.28, -9.8, 2.98, 1.02, -9.8, 2.57, 0.71, -9.8, 2.26, 0.36, -9.8, 2.07, 0, -9.8, 2, -0.36, -9.8, 2.07, -0.71, -9.8, 2.26, -1.02, -9.8, 2.57, -1.28, -9.8, 2.98, -1.48, -9.8, 3.47, -1.6, -9.8, 4.02, -1.64, -9.8, 4.6, -1.6, -9.8, 5.18, -1.48, -9.8, 5.73, -1.28, -9.8, 6.22, -1.02, -9.8, 6.63, -0.71, -9.8, 6.94, -0.36, -9.8, 7.14, 0, -8.9, 7.4, 0.63, -8.9, 7.29, 1.22, -8.9, 6.97, 1.76, -8.9, 6.45, 2.21, -8.9, 5.75, 2.54, -8.9, 4.92, 2.75, -8.9, 3.99, 2.82, -8.9, 3.01, 2.75, -8.9, 2.03, 2.54, -8.9, 1.09, 2.21, -8.9, 0.26, 1.76, -8.9, -0.44, 1.22, -8.9, -0.96, 0.63, -8.9, -1.29, 0, -8.9, -1.4, -0.63, -8.9, -1.29, -1.22, -8.9, -0.96, -1.76, -8.9, -0.44, -2.21, -8.9, 0.26, -2.54, -8.9, 1.09, -2.75, -8.9, 2.03, -2.82, -8.9, 3.01, -2.75, -8.9, 3.99, -2.54, -8.9, 4.92, -2.21, -8.9, 5.75, -1.76, -8.9, 6.45, -1.22, -8.9, 6.97, -0.63, -8.9, 7.29, 0, -7.3, 7.53, 0.96, -7.3, 7.45, 1.86, -7.3, 7.07, 2.68, -7.3, 6.38, 3.36, -7.3, 5.44, 3.87, -7.3, 4.34, 4.19, -7.3, 3.13, 4.3, -7.3, 1.85, 4.19, -7.3, 0.59, 3.87, -7.3, -0.6, 3.36, -7.3, -1.67, 2.68, -7.3, -2.57, 1.86, -7.3, -3.24, 0.96, -7.3, -3.66, 0, -7.3, -3.8, -0.96, -7.3, -3.66, -1.86, -7.3, -3.24, -2.68, -7.3, -2.57, -3.36, -7.3, -1.67, -3.87, -7.3, -0.6, -4.19, -7.3, 0.59, -4.3, -7.3, 1.85, -4.19, -7.3, 3.13, -3.87, -7.3, 4.34, -3.36, -7.3, 5.44, -2.68, -7.3, 6.38, -1.86, -7.3, 7.07, -0.96, -7.3, 7.45, 0, -5.8, 7.75, 1.14, -5.8, 7.78, 2.23, -5.8, 7.39, 3.21, -5.8, 6.47, 4.02, -5.8, 5.31, 4.63, -5.8, 4.02, 5.01, -5.8, 2.62, 5.14, -5.8, 1.15, 5.01, -5.8, -0.3, 4.63, -5.8, -1.67, 4.02, -5.8, -2.9, 3.21, -5.8, -3.93, 2.23, -5.8, -4.71, 1.14, -5.8, -5.19, 0, -5.8, -5.35, -1.14, -5.8, -5.19, -2.23, -5.8, -4.71, -3.21, -5.8, -3.93, -4.02, -5.8, -2.9, -4.63, -5.8, -1.67, -5.01, -5.8, -0.3, -5.14, -5.8, 1.15, -5.01, -5.8, 2.62, -4.63, -5.8, 4.02, -4.02, -5.8, 5.31, -3.21, -5.8, 6.47, -2.23, -5.8, 7.39, -1.14, -5.8, 7.78, 0, -4.2, 8.02, 1.3, -4.2, 8.04, 2.53, -4.2, 7.59, 3.63, -4.2, 6.66, 4.55, -4.2, 5.43, 5.25, -4.2, 4, 5.68, -4.2, 2.46, 5.82, -4.2, 0.8, 5.68, -4.2, -0.79, 5.25, -4.2, -2.3, 4.55, -4.2, -3.66, 3.63, -4.2, -4.79, 2.53, -4.2, -5.64, 1.3, -4.2, -6.17, 0, -4.2, -6.35, -1.3, -4.2, -6.17, -2.53, -4.2, -5.64, -3.63, -4.2, -4.79, -4.55, -4.2, -3.66, -5.25, -4.2, -2.3, -5.68, -4.2, -0.79, -5.82, -4.2, 0.8, -5.68, -4.2, 2.46, -5.25, -4.2, 4, -4.55, -4.2, 5.43, -3.63, -4.2, 6.66, -2.53, -4.2, 7.59, -1.3, -4.2, 8.04, 0, -2.6, 8.03, 1.4, -2.6, 7.94, 2.74, -2.6, 7.64, 3.93, -2.6, 6.91, 4.93, -2.6, 5.57, 5.68, -2.6, 3.95, 6.15, -2.6, 2.26, 6.31, -2.6, 0.46, 6.15, -2.6, -1.22, 5.68, -2.6, -2.82, 4.93, -2.6, -4.25, 3.93, -2.6, -5.44, 2.74, -2.6, -6.34, 1.4, -2.6, -6.9, 0, -2.6, -7.09, -1.4, -2.6, -6.9, -2.74, -2.6, -6.34, -3.93, -2.6, -5.44, -4.93, -2.6, -4.25, -5.68, -2.6, -2.82, -6.15, -2.6, -1.22, -6.31, -2.6, 0.46, -6.15, -2.6, 2.26, -5.68, -2.6, 3.95, -4.93, -2.6, 5.57, -3.93, -2.6, 6.91, -2.74, -2.6, 7.64, -1.4, -2.6, 7.94, 0, -1.3, 8.17, 1.46, -1.3, 7.99, 2.84, -1.3, 7.56, 4.09, -1.3, 6.9, 5.12, -1.3, 5.52, 5.9, -1.3, 3.82, 6.39, -1.3, 1.96, 6.55, -1.3, 0.18, 6.39, -1.3, -1.6, 5.9, -1.3, -3.28, 5.12, -1.3, -4.8, 4.09, -1.3, -6.06, 2.84, -1.3, -7.01, 1.46, -1.3, -7.6, 0, -1.3, -7.8, -1.46, -1.3, -7.6, -2.84, -1.3, -7.01, -4.09, -1.3, -6.06, -5.12, -1.3, -4.8, -5.9, -1.3, -3.28, -6.39, -1.3, -1.6, -6.55, -1.3, 0.18, -6.39, -1.3, 1.96, -5.9, -1.3, 3.82, -5.12, -1.3, 5.52, -4.09, -1.3, 6.9, -2.84, -1.3, 7.56, -1.46, -1.3, 7.99, 0, 0, 7.95, 1.46, 0, 7.71, 2.85, 0, 6.97, 4.1, 0, 6.33, 5.14, 0, 5.11, 5.92, 0, 3.53, 6.41, 0, 1.77, 6.57, 0, 0, 6.41, 0, -1.77, 5.92, 0, -3.45, 5.14, 0, -4.95, 4.1, 0, -6.21, 2.85, 0, -7.15, 1.46, 0, -7.74, 0, 0, -7.94, -1.46, 0, -7.74, -2.85, 0, -7.15, -4.1, 0, -6.21, -5.14, 0, -4.95, -5.92, 0, -3.45, -6.41, 0, -1.77, -6.57, 0, -0, -6.41, 0, 1.77, -5.92, 0, 3.53, -5.14, 0, 5.11, -4.1, 0, 6.33, -2.85, 0, 6.97, -1.46, 0, 7.71, 0, 1.4, 8.22, 1.46, 1.4, 8.17, 2.85, 1.4, 7.65, 4.1, 1.4, 6.58, 5.14, 1.4, 5.17, 5.92, 1.4, 3.58, 6.41, 1.4, 1.82, 6.57, 1.4, 0, 6.41, 1.4, -1.82, 5.92, 1.4, -3.56, 5.14, 1.4, -5.11, 4.1, 1.4, -6.41, 2.85, 1.4, -7.39, 1.46, 1.4, -7.99, 0, 1.4, -8.2, -1.46, 1.4, -7.99, -2.85, 1.4, -7.39, -4.1, 1.4, -6.41, -5.14, 1.4, -5.11, -5.92, 1.4, -3.56, -6.41, 1.4, -1.82, -6.57, 1.4, -0, -6.41, 1.4, 1.82, -5.92, 1.4, 3.58, -5.14, 1.4, 5.17, -4.1, 1.4, 6.58, -2.85, 1.4, 7.65, -1.46, 1.4, 8.17, 0, 2.6, 8.3, 1.47, 2.6, 8.23, 2.87, 2.6, 7.76, 4.13, 2.6, 6.61, 5.18, 2.6, 5.19, 5.97, 2.6, 3.6, 6.46, 2.6, 1.84, 6.62, 2.6, 0, 6.46, 2.6, -1.84, 5.97, 2.6, -3.59, 5.18, 2.6, -5.16, 4.13, 2.6, -6.47, 2.87, 2.6, -7.46, 1.47, 2.6, -8.07, 0, 2.6, -8.28, -1.47, 2.6, -8.07, -2.87, 2.6, -7.46, -4.13, 2.6, -6.47, -5.18, 2.6, -5.16, -5.97, 2.6, -3.59, -6.46, 2.6, -1.84, -6.62, 2.6, -0, -6.46, 2.6, 1.84, -5.97, 2.6, 3.6, -5.18, 2.6, 5.19, -4.13, 2.6, 6.61, -2.87, 2.6, 7.76, -1.47, 2.6, 8.23, 0, 4.8, 8.05, 1.48, 4.8, 7.86, 2.89, 4.8, 7.27, 4.15, 4.8, 6.3, 5.21, 4.8, 5.02, 6, 4.8, 3.49, 6.49, 4.8, 1.79, 6.66, 4.8, 0, 6.49, 4.8, -1.79, 6, 4.8, -3.49, 5.21, 4.8, -5.02, 4.15, 4.8, -6.29, 2.89, 4.8, -7.25, 1.48, 4.8, -7.85, 0, 4.8, -8.05, -1.48, 4.8, -7.85, -2.89, 4.8, -7.25, -4.15, 4.8, -6.29, -5.21, 4.8, -5.02, -6, 4.8, -3.49, -6.49, 4.8, -1.79, -6.66, 4.8, -0, -6.49, 4.8, 1.79, -6, 4.8, 3.49, -5.21, 4.8, 5.02, -4.15, 4.8, 6.3, -2.89, 4.8, 7.27, -1.48, 4.8, 7.86, 0, 6.9, 7.45, 1.4, 6.9, 7.26, 2.72, 6.9, 6.71, 3.91, 6.9, 5.82, 4.91, 6.9, 4.65, 5.66, 6.9, 3.23, 6.12, 6.9, 1.66, 6.28, 6.9, 0, 6.12, 6.9, -1.66, 5.66, 6.9, -3.23, 4.91, 6.9, -4.64, 3.91, 6.9, -5.82, 2.72, 6.9, -6.71, 1.4, 6.9, -7.26, 0, 6.9, -7.45, -1.4, 6.9, -7.26, -2.72, 6.9, -6.71, -3.91, 6.9, -5.82, -4.91, 6.9, -4.64, -5.66, 6.9, -3.23, -6.12, 6.9, -1.66, -6.28, 6.9, -0, -6.12, 6.9, 1.66, -5.66, 6.9, 3.23, -4.91, 6.9, 4.65, -3.91, 6.9, 5.82, -2.72, 6.9, 6.71, -1.4, 6.9, 7.26, 0, 8.7, 6.55, 1.21, 8.7, 6.39, 2.36, 8.7, 5.9, 3.39, 8.7, 5.12, 4.25, 8.7, 4.08, 4.89, 8.7, 2.84, 5.3, 8.7, 1.46, 5.43, 8.7, 0, 5.3, 8.7, -1.46, 4.89, 8.7, -2.84, 4.25, 8.7, -4.08, 3.39, 8.7, -5.12, 2.36, 8.7, -5.9, 1.21, 8.7, -6.39, 0, 8.7, -6.55, -1.21, 8.7, -6.39, -2.36, 8.7, -5.9, -3.39, 8.7, -5.12, -4.25, 8.7, -4.08, -4.89, 8.7, -2.84, -5.3, 8.7, -1.46, -5.43, 8.7, -0, -5.3, 8.7, 1.46, -4.89, 8.7, 2.84, -4.25, 8.7, 4.08, -3.39, 8.7, 5.12, -2.36, 8.7, 5.9, -1.21, 8.7, 6.39, 0, 10, 5.1, 0.93, 10, 4.97, 1.82, 10, 4.59, 2.61, 10, 3.99, 3.27, 10, 3.18, 3.77, 10, 2.21, 4.08, 10, 1.13, 4.19, 10, 0, 4.08, 10, -1.13, 3.77, 10, -2.21, 3.27, 10, -3.18, 2.61, 10, -3.99, 1.82, 10, -4.59, 0.93, 10, -4.97, 0, 10, -5.1, -0.93, 10, -4.97, -1.82, 10, -4.59, -2.61, 10, -3.99, -3.27, 10, -3.18, -3.77, 10, -2.21, -4.08, 10, -1.13, -4.19, 10, -0, -4.08, 10, 1.13, -3.77, 10, 2.21, -3.27, 10, 3.18, -2.61, 10, 3.99, -1.82, 10, 4.59, -0.93, 10, 4.97, 0, 11.1, 3.4, 0.53, 11.1, 3.31, 1.03, 11.1, 3.06, 1.48, 11.1, 2.66, 1.85, 11.1, 2.12, 2.13, 11.1, 1.48, 2.31, 11.1, 0.76, 2.37, 11.1, 0, 2.31, 11.1, -0.76, 2.13, 11.1, -1.48, 1.85, 11.1, -2.12, 1.48, 11.1, -2.66, 1.03, 11.1, -3.06, 0.53, 11.1, -3.31, 0, 11.1, -3.4, -0.53, 11.1, -3.31, -1.03, 11.1, -3.06, -1.48, 11.1, -2.66, -1.85, 11.1, -2.12, -2.13, 11.1, -1.48, -2.31, 11.1, -0.76, -2.37, 11.1, -0, -2.31, 11.1, 0.76, -2.13, 11.1, 1.48, -1.85, 11.1, 2.12, -1.48, 11.1, 2.66, -1.03, 11.1, 3.06, -0.53, 11.1, 3.31, 0, 11.5, 0.7, 0.1, 11.5, 0.68, 0.2, 11.5, 0.63, 0.28, 11.5, 0.55, 0.36, 11.5, 0.44, 0.41, 11.5, 0.3, 0.44, 11.5, 0.16, 0.46, 11.5, 0, 0.44, 11.5, -0.16, 0.41, 11.5, -0.3, 0.36, 11.5, -0.44, 0.28, 11.5, -0.55, 0.2, 11.5, -0.63, 0.1, 11.5, -0.68, 0, 11.5, -0.7, -0.1, 11.5, -0.68, -0.2, 11.5, -0.63, -0.28, 11.5, -0.55, -0.36, 11.5, -0.44, -0.41, 11.5, -0.3, -0.44, 11.5, -0.16, -0.46, 11.5, -0, -0.44, 11.5, 0.16, -0.41, 11.5, 0.3, -0.36, 11.5, 0.44, -0.28, 11.5, 0.55, -0.2, 11.5, 0.63, -0.1, 11.5, 0.68, -6.36, -3.2, 0.85, -6.05, -3.2, 0.66, -5.92, -3.2, 0.2, -6.05, -3.2, -0.26, -6.36, -3.2, -0.45, -6.67, -3.2, -0.26, -6.8, -3.2, 0.2, -6.67, -3.2, 0.66, -6.58, -2.1, 1.24, -5.87, -2.1, 0.91, -5.58, -2.1, 0.1, -5.87, -2.1, -0.71, -6.58, -2.1, -1.04, -7.29, -2.1, -0.71, -7.58, -2.1, 0.1, -7.29, -2.1, 0.91, -6.69, 0.2, 1.56, -5.9, 0.2, 1.11, -5.57, 0.2, 0.04, -5.9, 0.2, -1.03, -6.69, 0.2, -1.48, -7.48, 0.2, -1.03, -7.81, 0.2, 0.04, -7.48, 0.2, 1.11, -6.81, 1.84, 1.34, -6.21, 1.84, 1, -5.97, 1.84, 0.18, -6.21, 1.84, -0.64, -6.81, 1.84, -0.98, -7.4, 1.84, -0.64, -7.65, 1.84, 0.18, -7.4, 1.84, 1, -6.69, 2.2, 0.7, -6.41, 2.2, 0.52, -6.29, 2.2, 0.1, -6.41, 2.2, -0.32, -6.69, 2.2, -0.5, -6.97, 2.2, -0.32, -7.09, 2.2, 0.1, -6.97, 2.2, 0.52, -1.14, -0.37, 8.05, -2.38, 0.53, 7.97, -3.73, 0.61, 7.49, -4.67, 0.1, 6.56, -3.09, -0.88, 7.91, -1.14, -0.37, 7.8, -2.38, 0.53, 7.72, -3.73, 0.61, 7.24, -4.67, 0.1, 6.31, -3.09, -0.88, 7.66, -1.5, -0.32, 8.09, -2.48, 0.27, 8.03, -3.6, 0.32, 7.62, -4.23, 0.01, 7.09, -3.11, -0.56, 7.96, -1.5, -0.32, 7.84, -2.48, 0.27, 7.78, -3.6, 0.32, 7.37, -4.23, 0.01, 6.84, -3.11, -0.56, 7.71, -2.93, -0.62, 8.13, -2.87, -0.62, 8.11, -2.84, -0.62, 8.06, -2.84, -0.62, 8, -2.87, -0.62, 7.95, -2.93, -0.62, 7.93, -2.99, -0.62, 7.95, -3.03, -0.62, 8, -3.03, -0.62, 8.06, -2.99, -0.62, 8.11, -2.93, -0.04, 8.43, -2.62, -0.04, 8.35, -2.44, -0.04, 8.15, -2.44, -0.04, 7.91, -2.62, -0.04, 7.71, -2.93, -0.04, 7.63, -3.24, -0.04, 7.71, -3.42, -0.04, 7.91, -3.42, -0.04, 8.15, -3.24, -0.04, 8.35, -2.93, 0.54, 8.13, -2.87, 0.54, 8.11, -2.84, 0.54, 8.06, -2.84, 0.54, 8, -2.87, 0.54, 7.95, -2.93, 0.54, 7.93, -2.99, 0.54, 7.95, -3.03, 0.54, 8, -3.03, 0.54, 8.06, -2.99, 0.54, 8.11, -2.7, -0.01, 8.5, -2.62, -0.01, 8.45, -2.62, -0.01, 8.35, -2.7, -0.01, 8.3, -2.79, -0.01, 8.35, -2.79, -0.01, 8.45, -2.7, 0.13, 8.52, -2.58, 0.13, 8.46, -2.58, 0.13, 8.34, -2.7, 0.13, 8.28, -2.82, 0.13, 8.34, -2.82, 0.13, 8.46, -2.7, 0.27, 8.5, -2.62, 0.27, 8.45, -2.62, 0.27, 8.35, -2.7, 0.27, 8.3, -2.79, 0.27, 8.35, -2.79, 0.27, 8.45, -0.95, 1.27, 8.54, -1.23, 2.02, 8.54, -3.82, 2.4, 7.38, -5.44, 1.83, 5.77, -3.73, 1.96, 7.5, -0.95, 1.27, 8.29, -1.23, 2.02, 8.29, -3.82, 2.4, 7.13, -5.44, 1.83, 5.52, -3.73, 1.96, 7.25, -0, -5.03, 8.48, -0.72, -4.84, 8.52, -2.38, -5.34, 7.97, -0, -5.38, 8.66, -0, -5.03, 8.23, -0.72, -4.84, 8.27, -2.38, -5.34, 7.72, -0, -5.38, 8.41, -0, -5.44, 8.59, -2.32, -5.37, 7.99, -1.04, -5.87, 8.44, -0, -5.94, 8.49, -0, -5.44, 8.34, -2.32, -5.37, 7.74, -1.04, -5.87, 8.19, -0, -5.94, 8.24, -0, -5.28, 8.71, -2.48, -5.33, 8.04, -0, -5.52, 8.69, -0, -5.28, 8.46, -2.48, -5.33, 7.79, -0, -5.52, 8.44, -0.42, -3.28, 9.03, -0.98, -3.24, 8.89, -0.79, -3.53, 8.91, -0.42, -3.28, 8.78, -0.98, -3.24, 8.64, -0.79, -3.53, 8.66, 6.36, -3.2, 0.85, 6.67, -3.2, 0.66, 6.8, -3.2, 0.2, 6.67, -3.2, -0.26, 6.36, -3.2, -0.45, 6.05, -3.2, -0.26, 5.92, -3.2, 0.2, 6.05, -3.2, 0.66, 6.58, -2.1, 1.24, 7.29, -2.1, 0.91, 7.58, -2.1, 0.1, 7.29, -2.1, -0.71, 6.58, -2.1, -1.04, 5.87, -2.1, -0.71, 5.58, -2.1, 0.1, 5.87, -2.1, 0.91, 6.69, 0.2, 1.56, 7.48, 0.2, 1.11, 7.81, 0.2, 0.04, 7.48, 0.2, -1.03, 6.69, 0.2, -1.48, 5.9, 0.2, -1.03, 5.57, 0.2, 0.04, 5.9, 0.2, 1.11, 6.81, 1.84, 1.34, 7.4, 1.84, 1, 7.65, 1.84, 0.18, 7.4, 1.84, -0.64, 6.81, 1.84, -0.98, 6.21, 1.84, -0.64, 5.97, 1.84, 0.18, 6.21, 1.84, 1, 6.69, 2.2, 0.7, 6.97, 2.2, 0.52, 7.09, 2.2, 0.1, 6.97, 2.2, -0.32, 6.69, 2.2, -0.5, 6.41, 2.2, -0.32, 6.29, 2.2, 0.1, 6.41, 2.2, 0.52, 1.14, -0.37, 8.05, 2.38, 0.53, 7.97, 3.73, 0.61, 7.49, 4.67, 0.1, 6.56, 3.09, -0.88, 7.91, 1.14, -0.37, 7.8, 2.38, 0.53, 7.72, 3.73, 0.61, 7.24, 4.67, 0.1, 6.31, 3.09, -0.88, 7.66, 1.5, -0.32, 8.09, 2.48, 0.27, 8.03, 3.6, 0.32, 7.62, 4.23, 0.01, 7.09, 3.11, -0.56, 7.96, 1.5, -0.32, 7.84, 2.48, 0.27, 7.78, 3.6, 0.32, 7.37, 4.23, 0.01, 6.84, 3.11, -0.56, 7.71, 2.93, -0.62, 8.13, 2.99, -0.62, 8.11, 3.03, -0.62, 8.06, 3.03, -0.62, 8, 2.99, -0.62, 7.95, 2.93, -0.62, 7.93, 2.87, -0.62, 7.95, 2.84, -0.62, 8, 2.84, -0.62, 8.06, 2.87, -0.62, 8.11, 2.93, -0.04, 8.43, 3.24, -0.04, 8.35, 3.42, -0.04, 8.15, 3.42, -0.04, 7.91, 3.24, -0.04, 7.71, 2.93, -0.04, 7.63, 2.62, -0.04, 7.71, 2.44, -0.04, 7.91, 2.44, -0.04, 8.15, 2.62, -0.04, 8.35, 2.93, 0.54, 8.13, 2.99, 0.54, 8.11, 3.03, 0.54, 8.06, 3.03, 0.54, 8, 2.99, 0.54, 7.95, 2.93, 0.54, 7.93, 2.87, 0.54, 7.95, 2.84, 0.54, 8, 2.84, 0.54, 8.06, 2.87, 0.54, 8.11, 2.7, -0.01, 8.5, 2.79, -0.01, 8.45, 2.79, -0.01, 8.35, 2.7, -0.01, 8.3, 2.62, -0.01, 8.35, 2.62, -0.01, 8.45, 2.7, 0.13, 8.52, 2.82, 0.13, 8.46, 2.82, 0.13, 8.34, 2.7, 0.13, 8.28, 2.58, 0.13, 8.34, 2.58, 0.13, 8.46, 2.7, 0.27, 8.5, 2.79, 0.27, 8.45, 2.79, 0.27, 8.35, 2.7, 0.27, 8.3, 2.62, 0.27, 8.35, 2.62, 0.27, 8.45, 0.95, 1.27, 8.54, 1.23, 2.02, 8.54, 3.82, 2.4, 7.38, 5.44, 1.83, 5.77, 3.73, 1.96, 7.5, 0.95, 1.27, 8.29, 1.23, 2.02, 8.29, 3.82, 2.4, 7.13, 5.44, 1.83, 5.52, 3.73, 1.96, 7.25, 0, -5.03, 8.48, 0.72, -4.84, 8.52, 2.38, -5.34, 7.97, 0, -5.38, 8.66, 0, -5.03, 8.23, 0.72, -4.84, 8.27, 2.38, -5.34, 7.72, 0, -5.38, 8.41, 0, -5.44, 8.59, 2.32, -5.37, 7.99, 1.04, -5.87, 8.44, 0, -5.94, 8.49, 0, -5.44, 8.34, 2.32, -5.37, 7.74, 1.04, -5.87, 8.19, 0, -5.94, 8.24, 0, -5.28, 8.71, 2.48, -5.33, 8.04, 0, -5.52, 8.69, 0, -5.28, 8.46, 2.48, -5.33, 7.79, 0, -5.52, 8.44, 0.42, -3.28, 9.03, 0.98, -3.24, 8.89, 0.79, -3.53, 8.91, 0.42, -3.28, 8.78, 0.98, -3.24, 8.64, 0.79, -3.53, 8.66, 0, -3.72, 8.56, 0.25, -3.72, 8.5, 0.43, -3.72, 8.35, 0.5, -3.72, 8.13, 0.43, -3.72, 7.91, 0.25, -3.72, 7.76, 0, -3.72, 7.7, -0.25, -3.72, 7.76, -0.43, -3.72, 7.91, -0.5, -3.72, 8.13, -0.43, -3.72, 8.35, -0.25, -3.72, 8.5, 0, -3.24, 9.2, 0.58, -3.24, 9.1, 1.01, -3.24, 8.82, 1.17, -3.24, 8.44, 1.01, -3.24, 8.06, 0.58, -3.24, 7.78, 0, -3.24, 7.68, -0.58, -3.24, 7.78, -1.01, -3.24, 8.06, -1.17, -3.24, 8.44, -1.01, -3.24, 8.82, -0.58, -3.24, 9.1, 0, -2.67, 9.93, 0.47, -2.67, 9.8, 0.82, -2.67, 9.44, 0.95, -2.67, 8.94, 0.82, -2.67, 8.44, 0.47, -2.67, 8.08, 0, -2.67, 7.95, -0.47, -2.67, 8.08, -0.82, -2.67, 8.44, -0.95, -2.67, 8.94, -0.82, -2.67, 9.44, -0.47, -2.67, 9.8, 0, -2.24, 9.7, 0.4, -2.24, 9.59, 0.68, -2.24, 9.31, 0.79, -2.24, 8.91, 0.68, -2.24, 8.52, 0.4, -2.24, 8.23, 0, -2.24, 8.12, -0.4, -2.24, 8.23, -0.68, -2.24, 8.52, -0.79, -2.24, 8.91, -0.68, -2.24, 9.31, -0.4, -2.24, 9.59, 0, 0.6, 8.6, 0.28, 0.6, 8.53, 0.48, 0.6, 8.35, 0.55, 0.6, 8.1, 0.48, 0.6, 7.85, 0.28, 0.6, 7.67, 0, 0.6, 7.6, -0.28, 0.6, 7.67, -0.48, 0.6, 7.85, -0.55, 0.6, 8.1, -0.48, 0.6, 8.35, -0.28, 0.6, 8.53, 0, 1.85, 8.27, 0.37, 1.85, 8.22, 0.63, 1.85, 8.06, 0.73, 1.85, 7.86, 0.63, 1.85, 7.66, 0.37, 1.85, 7.5, 0, 1.85, 7.45, -0.37, 1.85, 7.5, -0.63, 1.85, 7.66, -0.73, 1.85, 7.86, -0.63, 1.85, 8.06, -0.37, 1.85, 8.22], [1, 28, 0, 5, 2, 29, 1, 5, 3, 30, 2, 5, 4, 31, 3, 5, 5, 32, 4, 5, 6, 33, 5, 5, 7, 34, 6, 5, 8, 35, 7, 5, 9, 36, 8, 5, 10, 37, 9, 5, 11, 38, 10, 5, 12, 39, 11, 5, 13, 40, 12, 5, 14, 41, 13, 5, 14, 43, 42, 5, 15, 44, 43, 5, 16, 45, 44, 5, 17, 46, 45, 5, 18, 47, 46, 5, 19, 48, 47, 5, 20, 49, 48, 5, 21, 50, 49, 5, 22, 51, 50, 5, 23, 52, 51, 5, 24, 53, 52, 5, 25, 54, 53, 5, 26, 55, 54, 5, 27, 28, 55, 5, 29, 56, 28, 5, 30, 57, 29, 5, 31, 58, 30, 5, 32, 59, 31, 5, 33, 60, 32, 5, 34, 61, 33, 5, 35, 62, 34, 5, 36, 63, 35, 5, 37, 64, 36, 5, 38, 65, 37, 5, 39, 66, 38, 5, 40, 67, 39, 5, 41, 68, 40, 5, 42, 69, 41, 5, 42, 71, 70, 5, 43, 72, 71, 5, 44, 73, 72, 5, 45, 74, 73, 5, 46, 75, 74, 5, 47, 76, 75, 5, 48, 77, 76, 5, 49, 78, 77, 5, 50, 79, 78, 5, 51, 80, 79, 5, 52, 81, 80, 5, 53, 82, 81, 5, 54, 83, 82, 5, 55, 56, 83, 5, 57, 84, 56, 5, 58, 85, 57, 5, 59, 86, 58, 5, 60, 87, 59, 5, 61, 88, 60, 5, 62, 89, 61, 5, 63, 90, 62, 5, 64, 91, 63, 5, 65, 92, 64, 5, 66, 93, 65, 5, 67, 94, 66, 5, 68, 95, 67, 5, 69, 96, 68, 5, 70, 97, 69, 5, 70, 99, 98, 5, 71, 100, 99, 5, 72, 101, 100, 5, 73, 102, 101, 5, 74, 103, 102, 5, 75, 104, 103, 5, 76, 105, 104, 5, 77, 106, 105, 5, 78, 107, 106, 5, 79, 108, 107, 5, 80, 109, 108, 5, 81, 110, 109, 5, 82, 111, 110, 5, 83, 84, 111, 5, 85, 112, 84, 5, 86, 113, 85, 5, 87, 114, 86, 5, 88, 115, 87, 5, 89, 116, 88, 5, 90, 117, 89, 5, 91, 118, 90, 5, 92, 119, 91, 5, 93, 120, 92, 5, 94, 121, 93, 5, 95, 122, 94, 5, 96, 123, 95, 5, 97, 124, 96, 5, 98, 125, 97, 5, 98, 127, 126, 5, 99, 128, 127, 5, 100, 129, 128, 5, 101, 130, 129, 5, 102, 131, 130, 5, 103, 132, 131, 5, 104, 133, 132, 5, 105, 134, 133, 5, 106, 135, 134, 5, 107, 136, 135, 5, 108, 137, 136, 5, 109, 138, 137, 5, 110, 139, 138, 5, 111, 112, 139, 5, 113, 140, 112, 5, 114, 141, 113, 5, 115, 142, 114, 5, 116, 143, 115, 5, 117, 144, 116, 5, 118, 145, 117, 5, 119, 146, 118, 5, 120, 147, 119, 5, 121, 148, 120, 5, 122, 149, 121, 5, 123, 150, 122, 5, 124, 151, 123, 5, 125, 152, 124, 5, 126, 153, 125, 5, 126, 155, 154, 5, 127, 156, 155, 5, 128, 157, 156, 5, 129, 158, 157, 5, 130, 159, 158, 5, 131, 160, 159, 5, 132, 161, 160, 5, 133, 162, 161, 5, 134, 163, 162, 5, 135, 164, 163, 5, 136, 165, 164, 5, 137, 166, 165, 5, 138, 167, 166, 5, 139, 140, 167, 5, 141, 168, 140, 5, 142, 169, 141, 5, 143, 170, 142, 5, 144, 171, 143, 5, 145, 172, 144, 5, 146, 173, 145, 5, 147, 174, 146, 5, 148, 175, 147, 5, 149, 176, 148, 5, 150, 177, 149, 5, 151, 178, 150, 5, 152, 179, 151, 5, 153, 180, 152, 5, 154, 181, 153, 5, 154, 183, 182, 5, 155, 184, 183, 5, 156, 185, 184, 5, 157, 186, 185, 5, 158, 187, 186, 5, 159, 188, 187, 5, 160, 189, 188, 5, 161, 190, 189, 5, 162, 191, 190, 5, 163, 192, 191, 5, 164, 193, 192, 5, 165, 194, 193, 5, 166, 195, 194, 5, 167, 168, 195, 5, 169, 196, 168, 5, 170, 197, 169, 5, 171, 198, 170, 5, 172, 199, 171, 5, 173, 200, 172, 5, 174, 201, 173, 5, 175, 202, 174, 5, 176, 203, 175, 5, 177, 204, 176, 5, 178, 205, 177, 5, 179, 206, 178, 5, 180, 207, 179, 5, 181, 208, 180, 5, 182, 209, 181, 5, 182, 211, 210, 5, 183, 212, 211, 5, 184, 213, 212, 5, 185, 214, 213, 5, 186, 215, 214, 5, 187, 216, 215, 5, 188, 217, 216, 5, 189, 218, 217, 5, 190, 219, 218, 5, 191, 220, 219, 5, 192, 221, 220, 5, 193, 222, 221, 5, 194, 223, 222, 5, 195, 196, 223, 5, 196, 225, 224, 5, 197, 226, 225, 5, 198, 227, 226, 5, 199, 228, 227, 5, 200, 229, 228, 5, 201, 230, 229, 5, 202, 231, 230, 5, 204, 231, 203, 5, 205, 232, 204, 5, 206, 233, 205, 5, 207, 234, 206, 5, 208, 235, 207, 5, 209, 236, 208, 5, 210, 237, 209, 5, 210, 239, 238, 5, 211, 240, 239, 5, 212, 241, 240, 5, 213, 242, 241, 5, 214, 243, 242, 5, 215, 244, 243, 5, 216, 245, 244, 5, 218, 245, 217, 5, 219, 246, 218, 5, 220, 247, 219, 5, 221, 248, 220, 5, 222, 249, 221, 5, 223, 250, 222, 5, 196, 251, 223, 5, 225, 252, 224, 5, 225, 254, 253, 5, 226, 255, 254, 5, 227, 256, 255, 5, 229, 256, 228, 5, 229, 258, 257, 5, 230, 259, 258, 5, 232, 259, 231, 5, 233, 260, 232, 5, 234, 261, 233, 5, 235, 262, 234, 5, 236, 263, 235, 5, 237, 264, 236, 5, 238, 265, 237, 5, 238, 267, 266, 5, 239, 268, 267, 5, 240, 269, 268, 5, 241, 270, 269, 5, 242, 271, 270, 5, 243, 272, 271, 5, 244, 273, 272, 5, 246, 273, 245, 5, 247, 274, 246, 5, 247, 276, 275, 5, 249, 276, 248, 5, 250, 277, 249, 5, 251, 278, 250, 5, 251, 252, 279, 5, 253, 280, 252, 5, 254, 281, 253, 5, 255, 282, 254, 5, 256, 283, 255, 5, 257, 284, 256, 5, 258, 285, 257, 5, 259, 286, 258, 5, 259, 288, 287, 5, 260, 289, 288, 5, 261, 290, 289, 5, 262, 291, 290, 5, 263, 292, 291, 5, 264, 293, 292, 5, 265, 294, 293, 5, 267, 294, 266, 5, 268, 295, 267, 5, 269, 296, 268, 5, 270, 297, 269, 5, 271, 298, 270, 5, 272, 299, 271, 5, 273, 300, 272, 5, 273, 302, 301, 5, 274, 303, 302, 5, 275, 304, 303, 5, 276, 305, 304, 5, 277, 306, 305, 5, 278, 307, 306, 5, 279, 280, 307, 5, 281, 308, 280, 5, 282, 309, 281, 5, 283, 310, 282, 5, 284, 311, 283, 5, 285, 312, 284, 5, 286, 313, 285, 5, 287, 314, 286, 5, 287, 316, 315, 5, 288, 317, 316, 5, 289, 318, 317, 5, 290, 319, 318, 5, 291, 320, 319, 5, 292, 321, 320, 5, 293, 322, 321, 5, 295, 322, 294, 5, 296, 323, 295, 5, 297, 324, 296, 5, 298, 325, 297, 5, 299, 326, 298, 5, 300, 327, 299, 5, 301, 328, 300, 5, 301, 330, 329, 5, 302, 331, 330, 5, 303, 332, 331, 5, 304, 333, 332, 5, 305, 334, 333, 5, 306, 335, 334, 5, 307, 308, 335, 5, 309, 336, 308, 5, 310, 337, 309, 5, 311, 338, 310, 5, 312, 339, 311, 5, 313, 340, 312, 5, 314, 341, 313, 5, 315, 342, 314, 5, 315, 344, 343, 5, 316, 345, 344, 5, 317, 346, 345, 5, 318, 347, 346, 5, 319, 348, 347, 5, 320, 349, 348, 5, 321, 350, 349, 5, 323, 350, 322, 5, 324, 351, 323, 5, 325, 352, 324, 5, 326, 353, 325, 5, 327, 354, 326, 5, 328, 355, 327, 5, 329, 356, 328, 5, 329, 358, 357, 5, 330, 359, 358, 5, 331, 360, 359, 5, 332, 361, 360, 5, 333, 362, 361, 5, 334, 363, 362, 5, 335, 336, 363, 5, 337, 364, 336, 5, 338, 365, 337, 5, 339, 366, 338, 5, 340, 367, 339, 5, 341, 368, 340, 5, 342, 369, 341, 5, 343, 370, 342, 5, 343, 372, 371, 5, 344, 373, 372, 5, 345, 374, 373, 5, 346, 375, 374, 5, 347, 376, 375, 5, 348, 377, 376, 5, 349, 378, 377, 5, 351, 378, 350, 5, 352, 379, 351, 5, 353, 380, 352, 5, 354, 381, 353, 5, 355, 382, 354, 5, 356, 383, 355, 5, 357, 384, 356, 5, 357, 386, 385, 5, 358, 387, 386, 5, 359, 388, 387, 5, 360, 389, 388, 5, 361, 390, 389, 5, 362, 391, 390, 5, 363, 364, 391, 5, 365, 392, 364, 5, 366, 393, 365, 5, 367, 394, 366, 5, 368, 395, 367, 5, 369, 396, 368, 5, 370, 397, 369, 5, 371, 398, 370, 5, 371, 400, 399, 5, 372, 401, 400, 5, 373, 402, 401, 5, 374, 403, 402, 5, 375, 404, 403, 5, 376, 405, 404, 5, 377, 406, 405, 5, 379, 406, 378, 5, 380, 407, 379, 5, 381, 408, 380, 5, 382, 409, 381, 5, 383, 410, 382, 5, 384, 411, 383, 5, 385, 412, 384, 5, 385, 414, 413, 5, 386, 415, 414, 5, 387, 416, 415, 5, 388, 417, 416, 5, 389, 418, 417, 5, 390, 419, 418, 5, 391, 392, 419, 5, 393, 420, 392, 5, 394, 421, 393, 5, 395, 422, 394, 5, 396, 423, 395, 5, 397, 424, 396, 5, 398, 425, 397, 5, 399, 426, 398, 5, 399, 428, 427, 5, 400, 429, 428, 5, 401, 430, 429, 5, 402, 431, 430, 5, 403, 432, 431, 5, 404, 433, 432, 5, 405, 434, 433, 5, 407, 434, 406, 5, 408, 435, 407, 5, 409, 436, 408, 5, 410, 437, 409, 5, 411, 438, 410, 5, 412, 439, 411, 5, 413, 440, 412, 5, 413, 442, 441, 5, 414, 443, 442, 5, 415, 444, 443, 5, 416, 445, 444, 5, 417, 446, 445, 5, 418, 447, 446, 5, 419, 420, 447, 5, 2, 1, 27, 5, 445, 446, 423, 5, 448, 457, 456, 5, 450, 457, 449, 5, 451, 458, 450, 5, 452, 459, 451, 5, 453, 460, 452, 5, 453, 462, 461, 5, 454, 463, 462, 5, 455, 456, 463, 5, 456, 465, 464, 5, 457, 466, 465, 5, 459, 466, 458, 5, 460, 467, 459, 5, 460, 469, 468, 5, 461, 470, 469, 5, 463, 470, 462, 5, 463, 464, 471, 5, 464, 473, 472, 5, 465, 474, 473, 5, 466, 475, 474, 5, 467, 476, 475, 5, 469, 476, 468, 5, 470, 477, 469, 5, 471, 478, 470, 5, 471, 472, 479, 5, 473, 480, 472, 5, 474, 481, 473, 5, 474, 483, 482, 5, 475, 484, 483, 5, 476, 485, 484, 5, 477, 486, 485, 5, 478, 487, 486, 5, 479, 480, 487, 5, 450, 449, 454, 5, 485, 486, 483, 5, 490, 491, 492, 1, 494, 497, 495, 1, 493, 489, 488, 1, 494, 490, 489, 1, 495, 491, 490, 1, 491, 497, 492, 1, 492, 493, 488, 1, 500, 501, 502, 7, 504, 507, 505, 7, 503, 499, 498, 7, 504, 500, 499, 7, 505, 501, 500, 7, 501, 507, 502, 7, 502, 503, 498, 7, 509, 518, 508, 0, 510, 519, 509, 0, 511, 520, 510, 0, 511, 522, 521, 0, 512, 523, 522, 0, 514, 523, 513, 0, 515, 524, 514, 0, 516, 525, 515, 0, 516, 527, 526, 0, 517, 518, 527, 0, 518, 529, 528, 0, 519, 530, 529, 0, 521, 530, 520, 0, 522, 531, 521, 0, 523, 532, 522, 0, 523, 534, 533, 0, 524, 535, 534, 0, 526, 535, 525, 0, 527, 536, 526, 0, 518, 537, 527, 0, 516, 514, 510, 0, 531, 533, 535, 0, 539, 544, 538, 7, 540, 545, 539, 7, 540, 547, 546, 7, 542, 547, 541, 7, 542, 549, 548, 7, 543, 544, 549, 7, 544, 551, 550, 7, 546, 551, 545, 7, 547, 552, 546, 7, 547, 554, 553, 7, 549, 554, 548, 7, 544, 555, 549, 7, 539, 538, 542, 7, 553, 554, 555, 7, 557, 558, 560, 1, 562, 561, 565, 1, 561, 557, 556, 1, 562, 558, 557, 1, 563, 559, 558, 1, 559, 565, 560, 1, 560, 561, 556, 1, 567, 569, 566, 14, 573, 571, 570, 14, 566, 571, 567, 14, 571, 568, 567, 14, 568, 573, 569, 14, 573, 566, 569, 14, 574, 576, 577, 14, 580, 578, 581, 14, 578, 575, 574, 14, 575, 580, 576, 14, 576, 581, 577, 14, 577, 578, 574, 14, 582, 583, 584, 1, 587, 586, 585, 1, 585, 583, 582, 1, 583, 587, 584, 1, 584, 585, 582, 1, 588, 589, 590, 14, 593, 592, 591, 14, 591, 589, 588, 14, 589, 593, 590, 14, 590, 591, 588, 14, 595, 602, 594, 5, 596, 603, 595, 5, 597, 604, 596, 5, 597, 606, 605, 5, 598, 607, 606, 5, 599, 608, 607, 5, 600, 609, 608, 5, 594, 609, 601, 5, 603, 610, 602, 5, 603, 612, 611, 5, 605, 612, 604, 5, 606, 613, 605, 5, 606, 615, 614, 5, 607, 616, 615, 5, 609, 616, 608, 5, 602, 617, 609, 5, 611, 618, 610, 5, 611, 620, 619, 5, 612, 621, 620, 5, 613, 622, 621, 5, 615, 622, 614, 5, 616, 623, 615, 5, 617, 624, 616, 5, 610, 625, 617, 5, 619, 626, 618, 5, 620, 627, 619, 5, 621, 628, 620, 5, 622, 629, 621, 5, 623, 630, 622, 5, 624, 631, 623, 5, 624, 633, 632, 5, 625, 626, 633, 5, 596, 595, 601, 5, 631, 632, 629, 5, 638, 636, 635, 1, 641, 643, 640, 1, 635, 639, 634, 1, 636, 640, 635, 1, 637, 641, 636, 1, 637, 643, 642, 1, 638, 639, 643, 1, 648, 646, 645, 7, 651, 653, 650, 7, 645, 649, 644, 7, 646, 650, 645, 7, 647, 651, 646, 7, 647, 653, 652, 7, 648, 649, 653, 7, 655, 664, 654, 0, 656, 665, 655, 0, 657, 666, 656, 0, 657, 668, 667, 0, 658, 669, 668, 0, 660, 669, 659, 0, 661, 670, 660, 0, 662, 671, 661, 0, 662, 673, 672, 0, 663, 664, 673, 0, 664, 675, 674, 0, 665, 676, 675, 0, 667, 676, 666, 0, 668, 677, 667, 0, 669, 678, 668, 0, 669, 680, 679, 0, 670, 681, 680, 0, 672, 681, 671, 0, 673, 682, 672, 0, 664, 683, 673, 0, 662, 660, 656, 0, 677, 679, 681, 0, 685, 690, 684, 7, 685, 692, 691, 7, 686, 693, 692, 7, 688, 693, 687, 7, 689, 694, 688, 7, 689, 690, 695, 7, 690, 697, 696, 7, 692, 697, 691, 7, 693, 698, 692, 7, 693, 700, 699, 7, 695, 700, 694, 7, 690, 701, 695, 7, 685, 684, 688, 7, 699, 700, 701, 7, 706, 704, 703, 1, 711, 708, 709, 1, 703, 707, 702, 1, 704, 708, 703, 1, 705, 709, 704, 1, 705, 711, 710, 1, 706, 707, 711, 1, 715, 713, 712, 14, 719, 717, 718, 14, 712, 717, 716, 14, 714, 717, 713, 14, 714, 719, 718, 14, 712, 719, 715, 14, 720, 722, 721, 14, 724, 726, 727, 14, 721, 724, 720, 14, 721, 726, 725, 14, 722, 727, 726, 14, 723, 724, 727, 14, 728, 730, 729, 1, 733, 731, 732, 1, 729, 731, 728, 1, 729, 733, 732, 1, 730, 731, 733, 1, 734, 736, 735, 14, 739, 737, 738, 14, 735, 737, 734, 14, 735, 739, 738, 14, 736, 737, 739, 14, 741, 752, 740, 5, 742, 753, 741, 5, 742, 755, 754, 5, 743, 756, 755, 5, 744, 757, 756, 5, 745, 758, 757, 5, 747, 758, 746, 5, 748, 759, 747, 5, 749, 760, 748, 5, 750, 761, 749, 5, 750, 763, 762, 5, 751, 752, 763, 5, 752, 765, 764, 5, 753, 766, 765, 5, 754, 767, 766, 5, 755, 768, 767, 5, 756, 769, 768, 5, 757, 770, 769, 5, 759, 770, 758, 5, 760, 771, 759, 5, 761, 772, 760, 5, 762, 773, 761, 5, 763, 774, 762, 5, 752, 775, 763, 5, 765, 776, 764, 5, 766, 777, 765, 5, 767, 778, 766, 5, 768, 779, 767, 5, 769, 780, 768, 5, 769, 782, 781, 5, 771, 782, 770, 5, 771, 784, 783, 5, 772, 785, 784, 5, 773, 786, 785, 5, 774, 787, 786, 5, 775, 776, 787, 5, 777, 788, 776, 5, 778, 789, 777, 5, 779, 790, 778, 5, 780, 791, 779, 5, 781, 792, 780, 5, 782, 793, 781, 5, 782, 795, 794, 5, 783, 796, 795, 5, 784, 797, 796, 5, 785, 798, 797, 5, 786, 799, 798, 5, 787, 788, 799, 5, 789, 800, 788, 5, 790, 801, 789, 5, 791, 802, 790, 5, 792, 803, 791, 5, 793, 804, 792, 5, 793, 806, 805, 5, 795, 806, 794, 5, 795, 808, 807, 5, 796, 809, 808, 5, 797, 810, 809, 5, 798, 811, 810, 5, 799, 800, 811, 5, 742, 741, 744, 5, 810, 811, 807, 5, 1, 29, 28, 5, 2, 30, 29, 5, 3, 31, 30, 5, 4, 32, 31, 5, 5, 33, 32, 5, 6, 34, 33, 5, 7, 35, 34, 5, 8, 36, 35, 5, 9, 37, 36, 5, 10, 38, 37, 5, 11, 39, 38, 5, 12, 40, 39, 5, 13, 41, 40, 5, 14, 42, 41, 5, 14, 15, 43, 5, 15, 16, 44, 5, 16, 17, 45, 5, 17, 18, 46, 5, 18, 19, 47, 5, 19, 20, 48, 5, 20, 21, 49, 5, 21, 22, 50, 5, 22, 23, 51, 5, 23, 24, 52, 5, 24, 25, 53, 5, 25, 26, 54, 5, 26, 27, 55, 5, 27, 0, 28, 5, 29, 57, 56, 5, 30, 58, 57, 5, 31, 59, 58, 5, 32, 60, 59, 5, 33, 61, 60, 5, 34, 62, 61, 5, 35, 63, 62, 5, 36, 64, 63, 5, 37, 65, 64, 5, 38, 66, 65, 5, 39, 67, 66, 5, 40, 68, 67, 5, 41, 69, 68, 5, 42, 70, 69, 5, 42, 43, 71, 5, 43, 44, 72, 5, 44, 45, 73, 5, 45, 46, 74, 5, 46, 47, 75, 5, 47, 48, 76, 5, 48, 49, 77, 5, 49, 50, 78, 5, 50, 51, 79, 5, 51, 52, 80, 5, 52, 53, 81, 5, 53, 54, 82, 5, 54, 55, 83, 5, 55, 28, 56, 5, 57, 85, 84, 5, 58, 86, 85, 5, 59, 87, 86, 5, 60, 88, 87, 5, 61, 89, 88, 5, 62, 90, 89, 5, 63, 91, 90, 5, 64, 92, 91, 5, 65, 93, 92, 5, 66, 94, 93, 5, 67, 95, 94, 5, 68, 96, 95, 5, 69, 97, 96, 5, 70, 98, 97, 5, 70, 71, 99, 5, 71, 72, 100, 5, 72, 73, 101, 5, 73, 74, 102, 5, 74, 75, 103, 5, 75, 76, 104, 5, 76, 77, 105, 5, 77, 78, 106, 5, 78, 79, 107, 5, 79, 80, 108, 5, 80, 81, 109, 5, 81, 82, 110, 5, 82, 83, 111, 5, 83, 56, 84, 5, 85, 113, 112, 5, 86, 114, 113, 5, 87, 115, 114, 5, 88, 116, 115, 5, 89, 117, 116, 5, 90, 118, 117, 5, 91, 119, 118, 5, 92, 120, 119, 5, 93, 121, 120, 5, 94, 122, 121, 5, 95, 123, 122, 5, 96, 124, 123, 5, 97, 125, 124, 5, 98, 126, 125, 5, 98, 99, 127, 5, 99, 100, 128, 5, 100, 101, 129, 5, 101, 102, 130, 5, 102, 103, 131, 5, 103, 104, 132, 5, 104, 105, 133, 5, 105, 106, 134, 5, 106, 107, 135, 5, 107, 108, 136, 5, 108, 109, 137, 5, 109, 110, 138, 5, 110, 111, 139, 5, 111, 84, 112, 5, 113, 141, 140, 5, 114, 142, 141, 5, 115, 143, 142, 5, 116, 144, 143, 5, 117, 145, 144, 5, 118, 146, 145, 5, 119, 147, 146, 5, 120, 148, 147, 5, 121, 149, 148, 5, 122, 150, 149, 5, 123, 151, 150, 5, 124, 152, 151, 5, 125, 153, 152, 5, 126, 154, 153, 5, 126, 127, 155, 5, 127, 128, 156, 5, 128, 129, 157, 5, 129, 130, 158, 5, 130, 131, 159, 5, 131, 132, 160, 5, 132, 133, 161, 5, 133, 134, 162, 5, 134, 135, 163, 5, 135, 136, 164, 5, 136, 137, 165, 5, 137, 138, 166, 5, 138, 139, 167, 5, 139, 112, 140, 5, 141, 169, 168, 5, 142, 170, 169, 5, 143, 171, 170, 5, 144, 172, 171, 5, 145, 173, 172, 5, 146, 174, 173, 5, 147, 175, 174, 5, 148, 176, 175, 5, 149, 177, 176, 5, 150, 178, 177, 5, 151, 179, 178, 5, 152, 180, 179, 5, 153, 181, 180, 5, 154, 182, 181, 5, 154, 155, 183, 5, 155, 156, 184, 5, 156, 157, 185, 5, 157, 158, 186, 5, 158, 159, 187, 5, 159, 160, 188, 5, 160, 161, 189, 5, 161, 162, 190, 5, 162, 163, 191, 5, 163, 164, 192, 5, 164, 165, 193, 5, 165, 166, 194, 5, 166, 167, 195, 5, 167, 140, 168, 5, 169, 197, 196, 5, 170, 198, 197, 5, 171, 199, 198, 5, 172, 200, 199, 5, 173, 201, 200, 5, 174, 202, 201, 5, 175, 203, 202, 5, 176, 204, 203, 5, 177, 205, 204, 5, 178, 206, 205, 5, 179, 207, 206, 5, 180, 208, 207, 5, 181, 209, 208, 5, 182, 210, 209, 5, 182, 183, 211, 5, 183, 184, 212, 5, 184, 185, 213, 5, 185, 186, 214, 5, 186, 187, 215, 5, 187, 188, 216, 5, 188, 189, 217, 5, 189, 190, 218, 5, 190, 191, 219, 5, 191, 192, 220, 5, 192, 193, 221, 5, 193, 194, 222, 5, 194, 195, 223, 5, 195, 168, 196, 5, 196, 197, 225, 5, 197, 198, 226, 5, 198, 199, 227, 5, 199, 200, 228, 5, 200, 201, 229, 5, 201, 202, 230, 5, 202, 203, 231, 5, 204, 232, 231, 5, 205, 233, 232, 5, 206, 234, 233, 5, 207, 235, 234, 5, 208, 236, 235, 5, 209, 237, 236, 5, 210, 238, 237, 5, 210, 211, 239, 5, 211, 212, 240, 5, 212, 213, 241, 5, 213, 214, 242, 5, 214, 215, 243, 5, 215, 216, 244, 5, 216, 217, 245, 5, 218, 246, 245, 5, 219, 247, 246, 5, 220, 248, 247, 5, 221, 249, 248, 5, 222, 250, 249, 5, 223, 251, 250, 5, 196, 224, 251, 5, 225, 253, 252, 5, 225, 226, 254, 5, 226, 227, 255, 5, 227, 228, 256, 5, 229, 257, 256, 5, 229, 230, 258, 5, 230, 231, 259, 5, 232, 260, 259, 5, 233, 261, 260, 5, 234, 262, 261, 5, 235, 263, 262, 5, 236, 264, 263, 5, 237, 265, 264, 5, 238, 266, 265, 5, 238, 239, 267, 5, 239, 240, 268, 5, 240, 241, 269, 5, 241, 242, 270, 5, 242, 243, 271, 5, 243, 244, 272, 5, 244, 245, 273, 5, 246, 274, 273, 5, 247, 275, 274, 5, 247, 248, 276, 5, 249, 277, 276, 5, 250, 278, 277, 5, 251, 279, 278, 5, 251, 224, 252, 5, 253, 281, 280, 5, 254, 282, 281, 5, 255, 283, 282, 5, 256, 284, 283, 5, 257, 285, 284, 5, 258, 286, 285, 5, 259, 287, 286, 5, 259, 260, 288, 5, 260, 261, 289, 5, 261, 262, 290, 5, 262, 263, 291, 5, 263, 264, 292, 5, 264, 265, 293, 5, 265, 266, 294, 5, 267, 295, 294, 5, 268, 296, 295, 5, 269, 297, 296, 5, 270, 298, 297, 5, 271, 299, 298, 5, 272, 300, 299, 5, 273, 301, 300, 5, 273, 274, 302, 5, 274, 275, 303, 5, 275, 276, 304, 5, 276, 277, 305, 5, 277, 278, 306, 5, 278, 279, 307, 5, 279, 252, 280, 5, 281, 309, 308, 5, 282, 310, 309, 5, 283, 311, 310, 5, 284, 312, 311, 5, 285, 313, 312, 5, 286, 314, 313, 5, 287, 315, 314, 5, 287, 288, 316, 5, 288, 289, 317, 5, 289, 290, 318, 5, 290, 291, 319, 5, 291, 292, 320, 5, 292, 293, 321, 5, 293, 294, 322, 5, 295, 323, 322, 5, 296, 324, 323, 5, 297, 325, 324, 5, 298, 326, 325, 5, 299, 327, 326, 5, 300, 328, 327, 5, 301, 329, 328, 5, 301, 302, 330, 5, 302, 303, 331, 5, 303, 304, 332, 5, 304, 305, 333, 5, 305, 306, 334, 5, 306, 307, 335, 5, 307, 280, 308, 5, 309, 337, 336, 5, 310, 338, 337, 5, 311, 339, 338, 5, 312, 340, 339, 5, 313, 341, 340, 5, 314, 342, 341, 5, 315, 343, 342, 5, 315, 316, 344, 5, 316, 317, 345, 5, 317, 318, 346, 5, 318, 319, 347, 5, 319, 320, 348, 5, 320, 321, 349, 5, 321, 322, 350, 5, 323, 351, 350, 5, 324, 352, 351, 5, 325, 353, 352, 5, 326, 354, 353, 5, 327, 355, 354, 5, 328, 356, 355, 5, 329, 357, 356, 5, 329, 330, 358, 5, 330, 331, 359, 5, 331, 332, 360, 5, 332, 333, 361, 5, 333, 334, 362, 5, 334, 335, 363, 5, 335, 308, 336, 5, 337, 365, 364, 5, 338, 366, 365, 5, 339, 367, 366, 5, 340, 368, 367, 5, 341, 369, 368, 5, 342, 370, 369, 5, 343, 371, 370, 5, 343, 344, 372, 5, 344, 345, 373, 5, 345, 346, 374, 5, 346, 347, 375, 5, 347, 348, 376, 5, 348, 349, 377, 5, 349, 350, 378, 5, 351, 379, 378, 5, 352, 380, 379, 5, 353, 381, 380, 5, 354, 382, 381, 5, 355, 383, 382, 5, 356, 384, 383, 5, 357, 385, 384, 5, 357, 358, 386, 5, 358, 359, 387, 5, 359, 360, 388, 5, 360, 361, 389, 5, 361, 362, 390, 5, 362, 363, 391, 5, 363, 336, 364, 5, 365, 393, 392, 5, 366, 394, 393, 5, 367, 395, 394, 5, 368, 396, 395, 5, 369, 397, 396, 5, 370, 398, 397, 5, 371, 399, 398, 5, 371, 372, 400, 5, 372, 373, 401, 5, 373, 374, 402, 5, 374, 375, 403, 5, 375, 376, 404, 5, 376, 377, 405, 5, 377, 378, 406, 5, 379, 407, 406, 5, 380, 408, 407, 5, 381, 409, 408, 5, 382, 410, 409, 5, 383, 411, 410, 5, 384, 412, 411, 5, 385, 413, 412, 5, 385, 386, 414, 5, 386, 387, 415, 5, 387, 388, 416, 5, 388, 389, 417, 5, 389, 390, 418, 5, 390, 391, 419, 5, 391, 364, 392, 5, 393, 421, 420, 5, 394, 422, 421, 5, 395, 423, 422, 5, 396, 424, 423, 5, 397, 425, 424, 5, 398, 426, 425, 5, 399, 427, 426, 5, 399, 400, 428, 5, 400, 401, 429, 5, 401, 402, 430, 5, 402, 403, 431, 5, 403, 404, 432, 5, 404, 405, 433, 5, 405, 406, 434, 5, 407, 435, 434, 5, 408, 436, 435, 5, 409, 437, 436, 5, 410, 438, 437, 5, 411, 439, 438, 5, 412, 440, 439, 5, 413, 441, 440, 5, 413, 414, 442, 5, 414, 415, 443, 5, 415, 416, 444, 5, 416, 417, 445, 5, 417, 418, 446, 5, 418, 419, 447, 5, 419, 392, 420, 5, 0, 27, 1, 5, 27, 26, 2, 5, 26, 25, 2, 5, 25, 24, 3, 5, 2, 25, 3, 5, 24, 23, 4, 5, 23, 22, 5, 5, 4, 23, 5, 5, 22, 21, 6, 5, 21, 20, 7, 5, 6, 21, 7, 5, 20, 19, 9, 5, 19, 18, 10, 5, 18, 17, 11, 5, 17, 16, 12, 5, 16, 15, 12, 5, 15, 14, 13, 5, 12, 15, 13, 5, 12, 11, 17, 5, 11, 10, 18, 5, 10, 9, 19, 5, 9, 8, 20, 5, 8, 7, 20, 5, 6, 5, 22, 5, 4, 3, 24, 5, 447, 420, 421, 5, 421, 422, 447, 5, 422, 423, 446, 5, 447, 422, 446, 5, 423, 424, 444, 5, 424, 425, 443, 5, 425, 426, 443, 5, 426, 427, 442, 5, 443, 426, 442, 5, 427, 428, 440, 5, 428, 429, 439, 5, 429, 430, 439, 5, 430, 431, 438, 5, 439, 430, 438, 5, 431, 432, 436, 5, 432, 433, 435, 5, 433, 434, 435, 5, 435, 436, 432, 5, 436, 437, 431, 5, 437, 438, 431, 5, 439, 440, 428, 5, 440, 441, 427, 5, 441, 442, 427, 5, 443, 444, 424, 5, 444, 445, 423, 5, 448, 449, 457, 5, 450, 458, 457, 5, 451, 459, 458, 5, 452, 460, 459, 5, 453, 461, 460, 5, 453, 454, 462, 5, 454, 455, 463, 5, 455, 448, 456, 5, 456, 457, 465, 5, 457, 458, 466, 5, 459, 467, 466, 5, 460, 468, 467, 5, 460, 461, 469, 5, 461, 462, 470, 5, 463, 471, 470, 5, 463, 456, 464, 5, 464, 465, 473, 5, 465, 466, 474, 5, 466, 467, 475, 5, 467, 468, 476, 5, 469, 477, 476, 5, 470, 478, 477, 5, 471, 479, 478, 5, 471, 464, 472, 5, 473, 481, 480, 5, 474, 482, 481, 5, 474, 475, 483, 5, 475, 476, 484, 5, 476, 477, 485, 5, 477, 478, 486, 5, 478, 479, 487, 5, 479, 472, 480, 5, 448, 455, 449, 5, 455, 454, 449, 5, 454, 453, 451, 5, 453, 452, 451, 5, 451, 450, 454, 5, 487, 480, 481, 5, 481, 482, 487, 5, 482, 483, 486, 5, 487, 482, 486, 5, 483, 484, 485, 5, 492, 488, 489, 1, 489, 490, 492, 1, 493, 497, 494, 1, 497, 496, 495, 1, 493, 494, 489, 1, 494, 495, 490, 1, 495, 496, 491, 1, 491, 496, 497, 1, 492, 497, 493, 1, 502, 498, 499, 7, 499, 500, 502, 7, 503, 507, 504, 7, 507, 506, 505, 7, 503, 504, 499, 7, 504, 505, 500, 7, 505, 506, 501, 7, 501, 506, 507, 7, 502, 507, 503, 7, 509, 519, 518, 0, 510, 520, 519, 0, 511, 521, 520, 0, 511, 512, 522, 0, 512, 513, 523, 0, 514, 524, 523, 0, 515, 525, 524, 0, 516, 526, 525, 0, 516, 517, 527, 0, 517, 508, 518, 0, 518, 519, 529, 0, 519, 520, 530, 0, 521, 531, 530, 0, 522, 532, 531, 0, 523, 533, 532, 0, 523, 524, 534, 0, 524, 525, 535, 0, 526, 536, 535, 0, 527, 537, 536, 0, 518, 528, 537, 0, 508, 517, 516, 0, 516, 515, 514, 0, 514, 513, 512, 0, 512, 511, 514, 0, 511, 510, 514, 0, 510, 509, 508, 0, 508, 516, 510, 0, 537, 528, 529, 0, 529, 530, 537, 0, 530, 531, 537, 0, 531, 532, 533, 0, 533, 534, 535, 0, 535, 536, 531, 0, 536, 537, 531, 0, 539, 545, 544, 7, 540, 546, 545, 7, 540, 541, 547, 7, 542, 548, 547, 7, 542, 543, 549, 7, 543, 538, 544, 7, 544, 545, 551, 7, 546, 552, 551, 7, 547, 553, 552, 7, 547, 548, 554, 7, 549, 555, 554, 7, 544, 550, 555, 7, 538, 543, 542, 7, 542, 541, 540, 7, 540, 539, 542, 7, 555, 550, 551, 7, 551, 552, 555, 7, 552, 553, 555, 7, 560, 556, 557, 1, 558, 559, 560, 1, 565, 564, 563, 1, 563, 562, 565, 1, 561, 562, 557, 1, 562, 563, 558, 1, 563, 564, 559, 1, 559, 564, 565, 1, 560, 565, 561, 1, 567, 568, 569, 14, 573, 572, 571, 14, 566, 570, 571, 14, 571, 572, 568, 14, 568, 572, 573, 14, 573, 570, 566, 14, 574, 575, 576, 14, 580, 579, 578, 14, 578, 579, 575, 14, 575, 579, 580, 14, 576, 580, 581, 14, 577, 581, 578, 14, 585, 586, 583, 1, 583, 586, 587, 1, 584, 587, 585, 1, 591, 592, 589, 14, 589, 592, 593, 14, 590, 593, 591, 14, 595, 603, 602, 5, 596, 604, 603, 5, 597, 605, 604, 5, 597, 598, 606, 5, 598, 599, 607, 5, 599, 600, 608, 5, 600, 601, 609, 5, 594, 602, 609, 5, 603, 611, 610, 5, 603, 604, 612, 5, 605, 613, 612, 5, 606, 614, 613, 5, 606, 607, 615, 5, 607, 608, 616, 5, 609, 617, 616, 5, 602, 610, 617, 5, 611, 619, 618, 5, 611, 612, 620, 5, 612, 613, 621, 5, 613, 614, 622, 5, 615, 623, 622, 5, 616, 624, 623, 5, 617, 625, 624, 5, 610, 618, 625, 5, 619, 627, 626, 5, 620, 628, 627, 5, 621, 629, 628, 5, 622, 630, 629, 5, 623, 631, 630, 5, 624, 632, 631, 5, 624, 625, 633, 5, 625, 618, 626, 5, 594, 601, 595, 5, 601, 600, 596, 5, 600, 599, 596, 5, 599, 598, 597, 5, 596, 599, 597, 5, 633, 626, 627, 5, 627, 628, 633, 5, 628, 629, 632, 5, 633, 628, 632, 5, 629, 630, 631, 5, 635, 634, 638, 1, 638, 637, 636, 1, 642, 643, 641, 1, 643, 639, 640, 1, 635, 640, 639, 1, 636, 641, 640, 1, 637, 642, 641, 1, 637, 638, 643, 1, 638, 634, 639, 1, 645, 644, 648, 7, 648, 647, 646, 7, 652, 653, 651, 7, 653, 649, 650, 7, 645, 650, 649, 7, 646, 651, 650, 7, 647, 652, 651, 7, 647, 648, 653, 7, 648, 644, 649, 7, 655, 665, 664, 0, 656, 666, 665, 0, 657, 667, 666, 0, 657, 658, 668, 0, 658, 659, 669, 0, 660, 670, 669, 0, 661, 671, 670, 0, 662, 672, 671, 0, 662, 663, 673, 0, 663, 654, 664, 0, 664, 665, 675, 0, 665, 666, 676, 0, 667, 677, 676, 0, 668, 678, 677, 0, 669, 679, 678, 0, 669, 670, 680, 0, 670, 671, 681, 0, 672, 682, 681, 0, 673, 683, 682, 0, 664, 674, 683, 0, 654, 663, 662, 0, 662, 661, 660, 0, 660, 659, 658, 0, 658, 657, 660, 0, 657, 656, 660, 0, 656, 655, 654, 0, 654, 662, 656, 0, 683, 674, 675, 0, 675, 676, 683, 0, 676, 677, 683, 0, 677, 678, 679, 0, 679, 680, 681, 0, 681, 682, 677, 0, 682, 683, 677, 0, 685, 691, 690, 7, 685, 686, 692, 7, 686, 687, 693, 7, 688, 694, 693, 7, 689, 695, 694, 7, 689, 684, 690, 7, 690, 691, 697, 7, 692, 698, 697, 7, 693, 699, 698, 7, 693, 694, 700, 7, 695, 701, 700, 7, 690, 696, 701, 7, 684, 689, 688, 7, 688, 687, 686, 7, 686, 685, 688, 7, 701, 696, 697, 7, 697, 698, 701, 7, 698, 699, 701, 7, 703, 702, 706, 1, 706, 705, 704, 1, 711, 707, 708, 1, 709, 710, 711, 1, 703, 708, 707, 1, 704, 709, 708, 1, 705, 710, 709, 1, 705, 706, 711, 1, 706, 702, 707, 1, 715, 714, 713, 14, 719, 716, 717, 14, 712, 713, 717, 14, 714, 718, 717, 14, 714, 715, 719, 14, 712, 716, 719, 14, 720, 723, 722, 14, 724, 725, 726, 14, 721, 725, 724, 14, 721, 722, 726, 14, 722, 723, 727, 14, 723, 720, 724, 14, 729, 732, 731, 1, 729, 730, 733, 1, 730, 728, 731, 1, 735, 738, 737, 14, 735, 736, 739, 14, 736, 734, 737, 14, 741, 753, 752, 5, 742, 754, 753, 5, 742, 743, 755, 5, 743, 744, 756, 5, 744, 745, 757, 5, 745, 746, 758, 5, 747, 759, 758, 5, 748, 760, 759, 5, 749, 761, 760, 5, 750, 762, 761, 5, 750, 751, 763, 5, 751, 740, 752, 5, 752, 753, 765, 5, 753, 754, 766, 5, 754, 755, 767, 5, 755, 756, 768, 5, 756, 757, 769, 5, 757, 758, 770, 5, 759, 771, 770, 5, 760, 772, 771, 5, 761, 773, 772, 5, 762, 774, 773, 5, 763, 775, 774, 5, 752, 764, 775, 5, 765, 777, 776, 5, 766, 778, 777, 5, 767, 779, 778, 5, 768, 780, 779, 5, 769, 781, 780, 5, 769, 770, 782, 5, 771, 783, 782, 5, 771, 772, 784, 5, 772, 773, 785, 5, 773, 774, 786, 5, 774, 775, 787, 5, 775, 764, 776, 5, 777, 789, 788, 5, 778, 790, 789, 5, 779, 791, 790, 5, 780, 792, 791, 5, 781, 793, 792, 5, 782, 794, 793, 5, 782, 783, 795, 5, 783, 784, 796, 5, 784, 785, 797, 5, 785, 786, 798, 5, 786, 787, 799, 5, 787, 776, 788, 5, 789, 801, 800, 5, 790, 802, 801, 5, 791, 803, 802, 5, 792, 804, 803, 5, 793, 805, 804, 5, 793, 794, 806, 5, 795, 807, 806, 5, 795, 796, 808, 5, 796, 797, 809, 5, 797, 798, 810, 5, 798, 799, 811, 5, 799, 788, 800, 5, 740, 751, 747, 5, 751, 750, 748, 5, 750, 749, 748, 5, 748, 747, 751, 5, 747, 746, 740, 5, 746, 745, 740, 5, 745, 744, 741, 5, 740, 745, 741, 5, 744, 743, 742, 5, 811, 800, 807, 5, 800, 801, 806, 5, 807, 800, 806, 5, 801, 802, 805, 5, 802, 803, 804, 5, 805, 802, 804, 5, 805, 806, 801, 5, 807, 808, 810, 5, 808, 809, 810, 5]], "hair1": [[0, -6.5, 1.6, 1.32, -6.5, 1.44, 2.55, -6.5, 0.98, 3.61, -6.5, 0.25, 4.42, -6.5, -0.7, 4.93, -6.5, -1.81, 5.1, -6.5, -3, 4.93, -6.5, -4.19, 4.42, -6.5, -5.3, 3.61, -6.5, -6.25, 2.55, -6.5, -6.98, 1.32, -6.5, -7.44, 0, -6.5, -7.6, -1.32, -6.5, -7.44, -2.55, -6.5, -6.98, -3.61, -6.5, -6.25, -4.42, -6.5, -5.3, -4.93, -6.5, -4.19, -5.1, -6.5, -3, -4.93, -6.5, -1.81, -4.42, -6.5, -0.7, -3.61, -6.5, 0.25, -2.55, -6.5, 0.98, -1.32, -6.5, 1.44, 0, -3, 2.91, 1.87, -3, 2.71, 3.61, -3, 2.12, 5.11, -3, 1.18, 6.25, -3, -0.05, 6.97, -3, -1.47, 7.22, -3, -3, 6.97, -3, -4.53, 6.25, -3, -5.95, 5.11, -3, -7.18, 3.61, -3, -8.12, 1.87, -3, -8.71, 0, -3, -8.91, -1.87, -3, -8.71, -3.61, -3, -8.12, -5.11, -3, -7.18, -6.25, -3, -5.95, -6.97, -3, -4.53, -7.22, -3, -3, -6.97, -3, -1.47, -6.25, -3, -0.05, -5.11, -3, 1.18, -3.61, -3, 2.12, -1.87, -3, 2.71, 0, 2, 6.61, 2.05, 2, 6.34, 3.96, 2, 5.56, 5.6, 2, 4.32, 6.86, 2, 2.7, 7.65, 2, 0.82, 7.92, 2, -1.2, 7.65, 2, -3.22, 6.86, 2, -5.11, 5.6, 2, -6.72, 3.96, 2, -7.96, 2.05, 2, -8.74, 0, 2, -9.01, -2.05, 2, -8.74, -3.96, 2, -7.96, -5.6, 2, -6.72, -6.86, 2, -5.11, -7.65, 2, -3.22, -7.92, 2, -1.2, -7.65, 2, 0.82, -6.86, 2, 2.7, -5.6, 2, 4.32, -3.96, 2, 5.56, -2.05, 2, 6.34, 0, 5, 8.45, 2.1, 5, 8.15, 4.06, 5, 7.27, 5.74, 5, 5.86, 7.03, 5, 4.03, 7.84, 5, 1.91, 8.12, 5, -0.38, 7.84, 5, -2.67, 7.03, 5, -4.8, 5.74, 5, -6.62, 4.06, 5, -8.03, 2.1, 5, -8.91, 0, 5, -9.21, -2.1, 5, -8.91, -4.06, 5, -8.03, -5.74, 5, -6.62, -7.03, 5, -4.8, -7.84, 5, -2.67, -8.12, 5, -0.38, -7.84, 5, 1.91, -7.03, 5, 4.03, -5.74, 5, 5.86, -4.06, 5, 7.27, -2.1, 5, 8.15, 0, 8.5, 7.41, 1.93, 8.5, 7.14, 3.73, 8.5, 6.33, 5.28, 8.5, 5.06, 6.46, 8.5, 3.39, 7.21, 8.5, 1.46, 7.46, 8.5, -0.62, 7.21, 8.5, -2.7, 6.46, 8.5, -4.64, 5.28, 8.5, -6.3, 3.73, 8.5, -7.57, 1.93, 8.5, -8.38, 0, 8.5, -8.65, -1.93, 8.5, -8.38, -3.73, 8.5, -7.57, -5.28, 8.5, -6.3, -6.46, 8.5, -4.64, -7.21, 8.5, -2.7, -7.46, 8.5, -0.62, -7.21, 8.5, 1.46, -6.46, 8.5, 3.39, -5.28, 8.5, 5.06, -3.73, 8.5, 6.33, -1.93, 8.5, 7.14, 0, 10.8, 6.1, 1.5, 10.8, 5.86, 2.9, 10.8, 5.18, 4.1, 10.8, 4.08, 5.02, 10.8, 2.65, 5.6, 10.8, 0.99, 5.8, 10.8, -0.8, 5.6, 10.8, -2.59, 5.02, 10.8, -4.25, 4.1, 10.8, -5.68, 2.9, 10.8, -6.78, 1.5, 10.8, -7.46, 0, 10.8, -7.7, -1.5, 10.8, -7.46, -2.9, 10.8, -6.78, -4.1, 10.8, -5.68, -5.02, 10.8, -4.25, -5.6, 10.8, -2.59, -5.8, 10.8, -0.8, -5.6, 10.8, 0.99, -5.02, 10.8, 2.65, -4.1, 10.8, 4.08, -2.9, 10.8, 5.18, -1.5, 10.8, 5.86, 0, 12.1, 3.9, 1.01, 12.1, 3.74, 1.96, 12.1, 3.28, 2.77, 12.1, 2.55, 3.39, 12.1, 1.59, 3.79, 12.1, 0.48, 3.92, 12.1, -0.72, 3.79, 12.1, -1.92, 3.39, 12.1, -3.03, 2.77, 12.1, -3.99, 1.96, 12.1, -4.72, 1.01, 12.1, -5.18, 0, 12.1, -5.34, -1.01, 12.1, -5.18, -1.96, 12.1, -4.72, -2.77, 12.1, -3.99, -3.39, 12.1, -3.03, -3.79, 12.1, -1.92, -3.92, 12.1, -0.72, -3.79, 12.1, 0.48, -3.39, 12.1, 1.59, -2.77, 12.1, 2.55, -1.96, 12.1, 3.28, -1.01, 12.1, 3.74, 0, 12.69, 1.5, 0.26, 12.69, 1.45, 0.5, 12.69, 1.3, 0.71, 12.69, 1.06, 0.87, 12.69, 0.75, 0.97, 12.69, 0.39, 1, 12.69, 0, 0.97, 12.69, -0.39, 0.87, 12.69, -0.75, 0.71, 12.69, -1.06, 0.5, 12.69, -1.3, 0.26, 12.69, -1.45, 0, 12.69, -1.5, -0.26, 12.69, -1.45, -0.5, 12.69, -1.3, -0.71, 12.69, -1.06, -0.87, 12.69, -0.75, -0.97, 12.69, -0.39, -1, 12.69, -0, -0.97, 12.69, 0.39, -0.87, 12.69, 0.75, -0.71, 12.69, 1.06, -0.5, 12.69, 1.3, -0.26, 12.69, 1.45, -1.6, 4.3, 8.6, -1.41, 4.3, 8.49, -1.37, 4.3, 8.23, -1.5, 4.3, 8.03, -1.7, 4.3, 8.03, -1.83, 4.3, 8.23, -1.79, 4.3, 8.49, 0, 5.7, 9.24, 1.39, 5.7, 8.58, 1.74, 5.7, 7.1, 0.77, 5.7, 5.91, -0.77, 5.7, 5.91, -1.74, 5.7, 7.1, -1.39, 5.7, 8.58, 0.9, 9.8, 8.38, 2.39, 9.8, 7.75, 2.75, 9.8, 6.33, 1.72, 9.8, 5.19, 0.08, 9.8, 5.19, -0.95, 9.8, 6.33, -0.59, 9.8, 7.75, 1, 12.1, 4.7, 2.09, 12.1, 4.17, 2.36, 12.1, 2.99, 1.61, 12.1, 2.04, 0.39, 12.1, 2.04, -0.36, 12.1, 2.99, -0.09, 12.1, 4.17, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 0.12, 5.88, 8.39, 0.31, 5.88, 8.28, 0.36, 5.88, 8.03, 0.23, 5.88, 7.82, 0.02, 5.88, 7.82, -0.11, 5.88, 8.03, -0.07, 5.88, 8.28, 2.1, 7.28, 9.04, 3.49, 7.28, 8.38, 3.83, 7.28, 6.9, 2.87, 7.28, 5.71, 1.32, 7.28, 5.71, 0.36, 7.28, 6.9, 0.7, 7.28, 8.38, 2.2, 9.8, 8.21, 3.68, 9.8, 7.58, 4.05, 9.8, 6.16, 3.02, 9.8, 5.02, 1.37, 9.8, 5.02, 0.34, 9.8, 6.16, 0.71, 9.8, 7.58, 1.67, 12.1, 4.62, 2.76, 12.1, 4.09, 3.03, 12.1, 2.91, 2.28, 12.1, 1.96, 1.06, 12.1, 1.96, 0.3, 12.1, 2.91, 0.57, 12.1, 4.09, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 1.76, 4.29, 7.78, 1.95, 4.29, 7.67, 1.99, 4.29, 7.41, 1.86, 4.29, 7.21, 1.65, 4.29, 7.21, 1.52, 4.29, 7.41, 1.57, 4.29, 7.67, 4.01, 5.69, 8.46, 5.4, 5.69, 7.8, 5.75, 5.69, 6.32, 4.78, 5.69, 5.13, 3.24, 5.69, 5.13, 2.28, 5.69, 6.32, 2.62, 5.69, 7.8, 3.43, 9.8, 7.72, 4.91, 9.8, 7.08, 5.28, 9.8, 5.66, 4.25, 9.8, 4.52, 2.6, 9.8, 4.52, 1.57, 9.8, 5.66, 1.94, 9.8, 7.08, 2.3, 12.1, 4.37, 3.4, 12.1, 3.85, 3.67, 12.1, 2.66, 2.91, 12.1, 1.71, 1.69, 12.1, 1.71, 0.94, 12.1, 2.66, 1.21, 12.1, 3.85, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 3.23, 5.27, 6.79, 3.41, 5.27, 6.68, 3.46, 5.27, 6.42, 3.33, 5.27, 6.22, 3.12, 5.27, 6.22, 2.99, 5.27, 6.42, 3.04, 5.27, 6.68, 5.59, 6.67, 7.51, 6.98, 6.67, 6.85, 7.33, 6.67, 5.37, 6.36, 6.67, 4.19, 4.82, 6.67, 4.19, 3.85, 6.67, 5.37, 4.2, 6.67, 6.85, 4.53, 9.8, 6.92, 6.01, 9.8, 6.29, 6.38, 9.8, 4.86, 5.35, 9.8, 3.72, 3.7, 9.8, 3.72, 2.68, 9.8, 4.86, 3.04, 9.8, 6.29, 2.87, 12.1, 3.98, 3.97, 12.1, 3.45, 4.24, 12.1, 2.27, 3.48, 12.1, 1.32, 2.26, 12.1, 1.32, 1.51, 12.1, 2.27, 1.78, 12.1, 3.45, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 4.45, 7.15, 5.47, 4.64, 7.15, 5.36, 4.69, 7.15, 5.11, 4.56, 7.15, 4.9, 4.35, 7.15, 4.9, 4.22, 7.15, 5.11, 4.26, 7.15, 5.36, 6.72, 8.55, 6.26, 8.11, 8.55, 5.6, 8.45, 8.55, 4.12, 7.49, 8.55, 2.93, 5.94, 8.55, 2.93, 4.98, 8.55, 4.12, 5.33, 8.55, 5.6, 5.45, 9.8, 5.86, 6.94, 9.8, 5.22, 7.3, 9.8, 3.8, 6.27, 9.8, 2.66, 4.63, 9.8, 2.66, 3.6, 9.8, 3.8, 3.96, 9.8, 5.22, 3.35, 12.1, 3.46, 4.44, 12.1, 2.93, 4.71, 12.1, 1.75, 3.95, 12.1, 0.8, 2.74, 12.1, 0.8, 1.98, 12.1, 1.75, 2.25, 12.1, 2.93, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 5.37, -2.32, 3.9, 5.56, -2.32, 3.79, 5.61, -2.32, 3.53, 5.48, -2.32, 3.33, 5.27, -2.32, 3.33, 5.14, -2.32, 3.53, 5.19, -2.32, 3.79, 7.34, 5, 4.76, 8.73, 5, 4.1, 9.07, 5, 2.62, 8.11, 5, 1.43, 6.57, 5, 1.43, 5.6, 5, 2.62, 5.95, 5, 4.1, 6.14, 9.8, 4.59, 7.63, 9.8, 3.95, 8, 9.8, 2.53, 6.97, 9.8, 1.39, 5.32, 9.8, 1.39, 4.29, 9.8, 2.53, 4.66, 9.8, 3.95, 3.7, 12.1, 2.83, 4.8, 12.1, 2.3, 5.07, 12.1, 1.12, 4.31, 12.1, 0.17, 3.1, 12.1, 0.17, 2.34, 12.1, 1.12, 2.61, 12.1, 2.3, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 9.12, -27.97, -3.85, 9.31, -27.97, -3.97, 9.36, -27.97, -4.22, 9.23, -27.97, -4.42, 9.02, -27.97, -4.42, 8.89, -27.97, -4.22, 8.94, -27.97, -3.97, 8.61, -15, -0.22, 10.04, -15, -0.97, 10.39, -15, -2.66, 9.4, -15, -4.02, 7.81, -15, -4.02, 6.82, -15, -2.66, 7.18, -15, -0.97, 7.8, -4, 2.08, 9.44, -4, 1.21, 9.85, -4, -0.73, 8.71, -4, -2.29, 6.89, -4, -2.29, 5.75, -4, -0.73, 6.16, -4, 1.21, 7.45, 5, 3.08, 8.85, 5, 2.42, 9.19, 5, 0.94, 8.23, 5, -0.24, 6.68, 5, -0.24, 5.72, 5, 0.94, 6.06, 5, 2.42, 6.57, 9.8, 3.17, 8.06, 9.8, 2.54, 8.43, 9.8, 1.12, 7.4, 9.8, -0.02, 5.75, 9.8, -0.02, 4.72, 9.8, 1.12, 5.09, 9.8, 2.54, 3.92, 12.1, 2.13, 5.02, 12.1, 1.61, 5.29, 12.1, 0.42, 4.53, 12.1, -0.53, 3.32, 12.1, -0.53, 2.56, 12.1, 0.42, 2.83, 12.1, 1.61, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 9.4, -18.26, -5.7, 9.59, -18.26, -5.81, 9.63, -18.26, -6.07, 9.5, -18.26, -6.27, 9.3, -18.26, -6.27, 9.17, -18.26, -6.07, 9.21, -18.26, -5.81, 10.44, -15, -2, 11.87, -15, -2.75, 12.22, -15, -4.45, 11.23, -15, -5.8, 9.64, -15, -5.8, 8.65, -15, -4.45, 9.01, -15, -2.75, 8, -4, 0.3, 9.64, -4, -0.57, 10.05, -4, -2.51, 8.91, -4, -4.07, 7.09, -4, -4.07, 5.95, -4, -2.51, 6.36, -4, -0.57, 7.12, 5, 1.32, 8.51, 5, 0.66, 8.86, 5, -0.82, 7.89, 5, -2.01, 6.35, 5, -2.01, 5.38, 5, -0.82, 5.73, 5, 0.66, 6.72, 9.8, 1.68, 8.21, 9.8, 1.05, 8.57, 9.8, -0.37, 7.54, 9.8, -1.51, 5.9, 9.8, -1.51, 4.87, 9.8, -0.37, 5.23, 9.8, 1.05, 4, 12.1, 1.4, 5.09, 12.1, 0.87, 5.36, 12.1, -0.31, 4.61, 12.1, -1.26, 3.39, 12.1, -1.26, 2.64, 12.1, -0.31, 2.91, 12.1, 0.87, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 9.12, -30.84, -7.55, 9.31, -30.84, -7.66, 9.36, -30.84, -7.91, 9.23, -30.84, -8.12, 9.02, -30.84, -8.12, 8.89, -30.84, -7.91, 8.94, -30.84, -7.66, 8.45, -15, -3.78, 9.88, -15, -4.53, 10.24, -15, -6.23, 9.25, -15, -7.58, 7.66, -15, -7.58, 6.67, -15, -6.23, 7.02, -15, -4.53, 7.8, -4, -1.48, 9.44, -4, -2.35, 9.85, -4, -4.29, 8.71, -4, -5.85, 6.89, -4, -5.85, 5.75, -4, -4.29, 6.16, -4, -2.35, 6.43, 5, -0.44, 7.82, 5, -1.1, 8.16, 5, -2.58, 7.2, 5, -3.77, 5.66, 5, -3.77, 4.69, 5, -2.58, 5.04, 5, -1.1, 6.57, 9.8, 0.19, 8.06, 9.8, -0.44, 8.43, 9.8, -1.86, 7.4, 9.8, -3, 5.75, 9.8, -3, 4.72, 9.8, -1.86, 5.09, 9.8, -0.44, 3.92, 12.1, 0.67, 5.02, 12.1, 0.14, 5.29, 12.1, -1.05, 4.53, 12.1, -2, 3.32, 12.1, -2, 2.56, 12.1, -1.05, 2.83, 12.1, 0.14, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 8.31, -24.1, -9.3, 8.5, -24.1, -9.41, 8.54, -24.1, -9.67, 8.41, -24.1, -9.87, 8.21, -24.1, -9.87, 8.08, -24.1, -9.67, 8.12, -24.1, -9.41, 9.61, -15, -5.47, 11.04, -15, -6.22, 11.39, -15, -7.92, 10.4, -15, -9.27, 8.81, -15, -9.27, 7.82, -15, -7.92, 8.17, -15, -6.22, 7.21, -4, -3.17, 8.85, -4, -4.04, 9.26, -4, -5.98, 8.12, -4, -7.54, 6.3, -4, -7.54, 5.16, -4, -5.98, 5.57, -4, -4.04, 5.49, 5, -2.12, 6.88, 5, -2.78, 7.23, 5, -4.26, 6.26, 5, -5.44, 4.72, 5, -5.44, 3.76, 5, -4.26, 4.1, 5, -2.78, 6.14, 9.8, -1.23, 7.63, 9.8, -1.86, 8, 9.8, -3.28, 6.97, 9.8, -4.42, 5.32, 9.8, -4.42, 4.29, 9.8, -3.28, 4.66, 9.8, -1.86, 3.7, 12.1, -0.03, 4.8, 12.1, -0.56, 5.07, 12.1, -1.74, 4.31, 12.1, -2.69, 3.1, 12.1, -2.69, 2.34, 12.1, -1.74, 2.61, 12.1, -0.56, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 7, -20.33, -10.87, 7.19, -20.33, -10.99, 7.23, -20.33, -11.24, 7.1, -20.33, -11.45, 6.9, -20.33, -11.45, 6.77, -20.33, -11.24, 6.81, -20.33, -10.99, 6.52, -15, -6.99, 7.95, -15, -7.74, 8.3, -15, -9.43, 7.31, -15, -10.79, 5.72, -15, -10.79, 4.73, -15, -9.43, 5.09, -15, -7.74, 6.25, -4, -4.69, 7.9, -4, -5.55, 8.3, -4, -7.5, 7.17, -4, -9.06, 5.34, -4, -9.06, 4.21, -4, -7.5, 4.61, -4, -5.55, 4.42, 5, -3.62, 5.81, 5, -4.28, 6.15, 5, -5.76, 5.19, 5, -6.94, 3.64, 5, -6.94, 2.68, 5, -5.76, 3.02, 5, -4.28, 5.45, 9.8, -2.5, 6.94, 9.8, -3.13, 7.3, 9.8, -4.55, 6.27, 9.8, -5.69, 4.63, 9.8, -5.69, 3.6, 9.8, -4.55, 3.96, 9.8, -3.13, 3.35, 12.1, -0.66, 4.44, 12.1, -1.18, 4.71, 12.1, -2.37, 3.95, 12.1, -3.32, 2.74, 12.1, -3.32, 1.98, 12.1, -2.37, 2.25, 12.1, -1.18, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 5.26, -32, -12.19, 5.45, -32, -12.3, 5.49, -32, -12.56, 5.36, -32, -12.76, 5.15, -32, -12.76, 5.02, -32, -12.56, 5.07, -32, -12.3, 6.99, -15, -8.25, 8.42, -15, -9.01, 8.77, -15, -10.7, 7.78, -15, -12.06, 6.19, -15, -12.06, 5.2, -15, -10.7, 5.55, -15, -9.01, 4.99, -4, -5.95, 6.63, -4, -6.82, 7.04, -4, -8.77, 5.9, -4, -10.33, 4.08, -4, -10.33, 2.94, -4, -8.77, 3.35, -4, -6.82, 3.29, 5, -4.87, 4.68, 5, -5.53, 5.02, 5, -7.01, 4.06, 5, -8.2, 2.52, 5, -8.2, 1.55, 5, -7.01, 1.9, 5, -5.53, 4.53, 9.8, -3.56, 6.01, 9.8, -4.19, 6.38, 9.8, -5.61, 5.35, 9.8, -6.75, 3.7, 9.8, -6.75, 2.68, 9.8, -5.61, 3.04, 9.8, -4.19, 2.87, 12.1, -1.18, 3.97, 12.1, -1.71, 4.24, 12.1, -2.89, 3.48, 12.1, -3.84, 2.26, 12.1, -3.84, 1.51, 12.1, -2.89, 1.78, 12.1, -1.71, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 3.17, -20.52, -13.18, 3.36, -20.52, -13.29, 3.41, -20.52, -13.54, 3.28, -20.52, -13.75, 3.07, -20.52, -13.75, 2.94, -20.52, -13.54, 2.99, -20.52, -13.29, 3.17, -15, -9.21, 4.6, -15, -9.96, 4.96, -15, -11.65, 3.97, -15, -13.01, 2.38, -15, -13.01, 1.39, -15, -11.65, 1.74, -15, -9.96, 3.47, -4, -6.91, 5.11, -4, -7.77, 5.52, -4, -9.72, 4.38, -4, -11.28, 2.56, -4, -11.28, 1.42, -4, -9.72, 1.83, -4, -7.77, 2.17, 5, -5.82, 3.56, 5, -6.47, 3.9, 5, -7.96, 2.94, 5, -9.14, 1.39, 5, -9.14, 0.43, 5, -7.96, 0.78, 5, -6.47, 3.43, 9.8, -4.36, 4.91, 9.8, -4.99, 5.28, 9.8, -6.41, 4.25, 9.8, -7.55, 2.6, 9.8, -7.55, 1.57, 9.8, -6.41, 1.94, 9.8, -4.99, 2.3, 12.1, -1.57, 3.4, 12.1, -2.1, 3.67, 12.1, -3.28, 2.91, 12.1, -4.23, 1.69, 12.1, -4.23, 0.94, 12.1, -3.28, 1.21, 12.1, -2.1, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 0.85, -23.86, -13.79, 1.04, -23.86, -13.9, 1.08, -23.86, -14.16, 0.95, -23.86, -14.36, 0.74, -23.86, -14.36, 0.61, -23.86, -14.16, 0.66, -23.86, -13.9, 3.1, -15, -9.8, 4.53, -15, -10.55, 4.88, -15, -12.24, 3.89, -15, -13.6, 2.31, -15, -13.6, 1.32, -15, -12.24, 1.67, -15, -10.55, 1.78, -4, -7.5, 3.42, -4, -8.37, 3.83, -4, -10.31, 2.69, -4, -11.87, 0.87, -4, -11.87, -0.27, -4, -10.31, 0.14, -4, -8.37, 1.07, 5, -6.4, 2.46, 5, -7.06, 2.81, 5, -8.54, 1.84, 5, -9.73, 0.3, 5, -9.73, -0.66, 5, -8.54, -0.32, 5, -7.06, 2.2, 9.8, -4.85, 3.68, 9.8, -5.48, 4.05, 9.8, -6.91, 3.02, 9.8, -8.05, 1.37, 9.8, -8.05, 0.34, 9.8, -6.91, 0.71, 9.8, -5.48, 1.67, 12.1, -1.82, 2.76, 12.1, -2.34, 3.03, 12.1, -3.53, 2.28, 12.1, -4.48, 1.06, 12.1, -4.48, 0.3, 12.1, -3.53, 0.57, 12.1, -2.34, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -1.6, -30.97, -14, -1.41, -30.97, -14.11, -1.37, -30.97, -14.37, -1.5, -30.97, -14.57, -1.7, -30.97, -14.57, -1.83, -30.97, -14.37, -1.79, -30.97, -14.11, -0.92, -15, -10, 0.51, -15, -10.75, 0.87, -15, -12.45, -0.12, -15, -13.8, -1.71, -15, -13.8, -2.7, -15, -12.45, -2.35, -15, -10.75, 0, -4, -7.7, 1.64, -4, -8.57, 2.05, -4, -10.51, 0.91, -4, -12.07, -0.91, -4, -12.07, -2.05, -4, -10.51, -1.64, -4, -8.57, 0, 5, -6.6, 1.39, 5, -7.26, 1.74, 5, -8.74, 0.77, 5, -9.93, -0.77, 5, -9.93, -1.74, 5, -8.74, -1.39, 5, -7.26, 0.9, 9.8, -5.02, 2.39, 9.8, -5.65, 2.75, 9.8, -7.07, 1.72, 9.8, -8.21, 0.08, 9.8, -8.21, -0.95, 9.8, -7.07, -0.59, 9.8, -5.65, 1, 12.1, -1.9, 2.09, 12.1, -2.43, 2.36, 12.1, -3.61, 1.61, 12.1, -4.56, 0.39, 12.1, -4.56, -0.36, 12.1, -3.61, -0.09, 12.1, -2.43, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -4.05, -18.33, -13.79, -3.86, -18.33, -13.9, -3.81, -18.33, -14.16, -3.94, -18.33, -14.36, -4.15, -18.33, -14.36, -4.28, -18.33, -14.16, -4.24, -18.33, -13.9, -1.29, -15, -9.8, 0.15, -15, -10.55, 0.5, -15, -12.24, -0.49, -15, -13.6, -2.08, -15, -13.6, -3.07, -15, -12.24, -2.72, -15, -10.55, -1.78, -4, -7.5, -0.14, -4, -8.37, 0.27, -4, -10.31, -0.87, -4, -11.87, -2.69, -4, -11.87, -3.83, -4, -10.31, -3.42, -4, -8.37, -1.07, 5, -6.4, 0.32, 5, -7.06, 0.66, 5, -8.54, -0.3, 5, -9.73, -1.84, 5, -9.73, -2.81, 5, -8.54, -2.46, 5, -7.06, -0.4, 9.8, -4.85, 1.09, 9.8, -5.48, 1.46, 9.8, -6.91, 0.43, 9.8, -8.05, -1.22, 9.8, -8.05, -2.25, 9.8, -6.91, -1.88, 9.8, -5.48, 0.33, 12.1, -1.82, 1.43, 12.1, -2.34, 1.7, 12.1, -3.53, 0.94, 12.1, -4.48, -0.28, 12.1, -4.48, -1.03, 12.1, -3.53, -0.76, 12.1, -2.34, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -6.37, -27.74, -13.18, -6.19, -27.74, -13.29, -6.14, -27.74, -13.54, -6.27, -27.74, -13.75, -6.48, -27.74, -13.75, -6.61, -27.74, -13.54, -6.56, -27.74, -13.29, -4.93, -15, -9.21, -3.5, -15, -9.96, -3.15, -15, -11.65, -4.14, -15, -13.01, -5.73, -15, -13.01, -6.72, -15, -11.65, -6.36, -15, -9.96, -3.47, -4, -6.91, -1.83, -4, -7.77, -1.42, -4, -9.72, -2.56, -4, -11.28, -4.38, -4, -11.28, -5.52, -4, -9.72, -5.11, -4, -7.77, -2.17, 5, -5.82, -0.78, 5, -6.47, -0.43, 5, -7.96, -1.39, 5, -9.14, -2.94, 5, -9.14, -3.9, 5, -7.96, -3.56, 5, -6.47, -1.63, 9.8, -4.36, -0.14, 9.8, -4.99, 0.23, 9.8, -6.41, -0.8, 9.8, -7.55, -2.45, 9.8, -7.55, -3.48, 9.8, -6.41, -3.11, 9.8, -4.99, -0.3, 12.1, -1.57, 0.79, 12.1, -2.1, 1.06, 12.1, -3.28, 0.31, 12.1, -4.23, -0.91, 12.1, -4.23, -1.67, 12.1, -3.28, -1.4, 12.1, -2.1, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -8.46, -28.08, -12.19, -8.27, -28.08, -12.3, -8.22, -28.08, -12.56, -8.35, -28.08, -12.76, -8.56, -28.08, -12.76, -8.69, -28.08, -12.56, -8.65, -28.08, -12.3, -5.32, -15, -8.25, -3.88, -15, -9.01, -3.53, -15, -10.7, -4.52, -15, -12.06, -6.11, -15, -12.06, -7.1, -15, -10.7, -6.75, -15, -9.01, -4.99, -4, -5.95, -3.35, -4, -6.82, -2.94, -4, -8.77, -4.08, -4, -10.33, -5.9, -4, -10.33, -7.04, -4, -8.77, -6.63, -4, -6.82, -3.29, 5, -4.87, -1.9, 5, -5.53, -1.55, 5, -7.01, -2.52, 5, -8.2, -4.06, 5, -8.2, -5.02, 5, -7.01, -4.68, 5, -5.53, -2.73, 9.8, -3.56, -1.24, 9.8, -4.19, -0.88, 9.8, -5.61, -1.9, 9.8, -6.75, -3.55, 9.8, -6.75, -4.58, 9.8, -5.61, -4.21, 9.8, -4.19, -0.87, 12.1, -1.18, 0.22, 12.1, -1.71, 0.49, 12.1, -2.89, -0.26, 12.1, -3.84, -1.48, 12.1, -3.84, -2.24, 12.1, -2.89, -1.97, 12.1, -1.71, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -10.2, -18.23, -10.87, -10.01, -18.23, -10.99, -9.97, -18.23, -11.24, -10.1, -18.23, -11.45, -10.3, -18.23, -11.45, -10.43, -18.23, -11.24, -10.39, -18.23, -10.99, -8.06, -15, -6.99, -6.63, -15, -7.74, -6.28, -15, -9.43, -7.27, -15, -10.79, -8.86, -15, -10.79, -9.85, -15, -9.43, -9.5, -15, -7.74, -6.25, -4, -4.69, -4.61, -4, -5.55, -4.21, -4, -7.5, -5.34, -4, -9.06, -7.17, -4, -9.06, -8.3, -4, -7.5, -7.9, -4, -5.55, -4.42, 5, -3.62, -3.02, 5, -4.28, -2.68, 5, -5.76, -3.64, 5, -6.94, -5.19, 5, -6.94, -6.15, 5, -5.76, -5.81, 5, -4.28, -3.65, 9.8, -2.5, -2.16, 9.8, -3.13, -1.8, 9.8, -4.55, -2.83, 9.8, -5.69, -4.47, 9.8, -5.69, -5.5, 9.8, -4.55, -5.14, 9.8, -3.13, -1.35, 12.1, -0.66, -0.25, 12.1, -1.18, 0.02, 12.1, -2.37, -0.74, 12.1, -3.32, -1.95, 12.1, -3.32, -2.71, 12.1, -2.37, -2.44, 12.1, -1.18, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -11.51, -30.77, -9.3, -11.32, -30.77, -9.41, -11.28, -30.77, -9.67, -11.41, -30.77, -9.87, -11.61, -30.77, -9.87, -11.74, -30.77, -9.67, -11.7, -30.77, -9.41, -8.21, -15, -5.47, -6.78, -15, -6.22, -6.43, -15, -7.92, -7.42, -15, -9.27, -9.01, -15, -9.27, -10, -15, -7.92, -9.64, -15, -6.22, -7.21, -4, -3.17, -5.57, -4, -4.04, -5.16, -4, -5.98, -6.3, -4, -7.54, -8.12, -4, -7.54, -9.26, -4, -5.98, -8.85, -4, -4.04, -5.49, 5, -2.12, -4.1, 5, -2.78, -3.76, 5, -4.26, -4.72, 5, -5.44, -6.26, 5, -5.44, -7.23, 5, -4.26, -6.88, 5, -2.78, -4.34, 9.8, -1.23, -2.86, 9.8, -1.86, -2.49, 9.8, -3.28, -3.52, 9.8, -4.42, -5.17, 9.8, -4.42, -6.2, 9.8, -3.28, -5.83, 9.8, -1.86, -1.7, 12.1, -0.03, -0.61, 12.1, -0.56, -0.34, 12.1, -1.74, -1.1, 12.1, -2.69, -2.31, 12.1, -2.69, -3.07, 12.1, -1.74, -2.8, 12.1, -0.56, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -12.32, -24.23, -7.55, -12.14, -24.23, -7.66, -12.09, -24.23, -7.91, -12.22, -24.23, -8.12, -12.43, -24.23, -8.12, -12.56, -24.23, -7.91, -12.51, -24.23, -7.66, -9.66, -15, -3.78, -8.23, -15, -4.53, -7.88, -15, -6.23, -8.87, -15, -7.58, -10.46, -15, -7.58, -11.45, -15, -6.23, -11.09, -15, -4.53, -7.8, -4, -1.48, -6.16, -4, -2.35, -5.75, -4, -4.29, -6.89, -4, -5.85, -8.71, -4, -5.85, -9.85, -4, -4.29, -9.44, -4, -2.35, -6.43, 5, -0.44, -5.04, 5, -1.1, -4.69, 5, -2.58, -5.66, 5, -3.77, -7.2, 5, -3.77, -8.16, 5, -2.58, -7.82, 5, -1.1, -4.77, 9.8, 0.19, -3.29, 9.8, -0.44, -2.92, 9.8, -1.86, -3.95, 9.8, -3, -5.6, 9.8, -3, -6.63, 9.8, -1.86, -6.26, 9.8, -0.44, -1.92, 12.1, 0.67, -0.83, 12.1, 0.14, -0.56, 12.1, -1.05, -1.32, 12.1, -2, -2.53, 12.1, -2, -3.29, 12.1, -1.05, -3.02, 12.1, 0.14, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -12.6, -20.24, -5.7, -12.41, -20.24, -5.81, -12.37, -20.24, -6.07, -12.5, -20.24, -6.27, -12.7, -20.24, -6.27, -12.83, -20.24, -6.07, -12.79, -20.24, -5.81, -9.43, -15, -2, -8, -15, -2.75, -7.65, -15, -4.45, -8.64, -15, -5.8, -10.23, -15, -5.8, -11.22, -15, -4.45, -10.86, -15, -2.75, -8, -4, 0.3, -6.36, -4, -0.57, -5.95, -4, -2.51, -7.09, -4, -4.07, -8.91, -4, -4.07, -10.05, -4, -2.51, -9.64, -4, -0.57, -7.12, 5, 1.32, -5.73, 5, 0.66, -5.38, 5, -0.82, -6.35, 5, -2.01, -7.89, 5, -2.01, -8.86, 5, -0.82, -8.51, 5, 0.66, -4.92, 9.8, 1.68, -3.43, 9.8, 1.05, -3.07, 9.8, -0.37, -4.1, 9.8, -1.51, -5.74, 9.8, -1.51, -6.77, 9.8, -0.37, -6.41, 9.8, 1.05, -2, 12.1, 1.4, -0.91, 12.1, 0.87, -0.64, 12.1, -0.31, -1.39, 12.1, -1.26, -2.61, 12.1, -1.26, -3.36, 12.1, -0.31, -3.09, 12.1, 0.87, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -12.32, -32, -3.85, -12.14, -32, -3.97, -12.09, -32, -4.22, -12.22, -32, -4.42, -12.43, -32, -4.42, -12.56, -32, -4.22, -12.51, -32, -3.97, -9.39, -15, -0.22, -7.96, -15, -0.97, -7.6, -15, -2.66, -8.59, -15, -4.02, -10.18, -15, -4.02, -11.17, -15, -2.66, -10.82, -15, -0.97, -7.8, -4, 2.08, -6.16, -4, 1.21, -5.75, -4, -0.73, -6.89, -4, -2.29, -8.71, -4, -2.29, -9.85, -4, -0.73, -9.44, -4, 1.21, -7.45, 5, 3.08, -6.06, 5, 2.42, -5.72, 5, 0.94, -6.68, 5, -0.24, -8.23, 5, -0.24, -9.19, 5, 0.94, -8.85, 5, 2.42, -4.77, 9.8, 3.17, -3.29, 9.8, 2.54, -2.92, 9.8, 1.12, -3.95, 9.8, -0.02, -5.6, 9.8, -0.02, -6.63, 9.8, 1.12, -6.26, 9.8, 2.54, -1.92, 12.1, 2.13, -0.83, 12.1, 1.61, -0.56, 12.1, 0.42, -1.32, 12.1, -0.53, -2.53, 12.1, -0.53, -3.29, 12.1, 0.42, -3.02, 12.1, 1.61, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -8.57, -0.25, 3.9, -8.39, -0.25, 3.79, -8.34, -0.25, 3.53, -8.47, -0.25, 3.33, -8.68, -0.25, 3.33, -8.81, -0.25, 3.53, -8.76, -0.25, 3.79, -7.34, 5, 4.76, -5.95, 5, 4.1, -5.6, 5, 2.62, -6.57, 5, 1.43, -8.11, 5, 1.43, -9.07, 5, 2.62, -8.73, 5, 4.1, -4.34, 9.8, 4.59, -2.86, 9.8, 3.95, -2.49, 9.8, 2.53, -3.52, 9.8, 1.39, -5.17, 9.8, 1.39, -6.2, 9.8, 2.53, -5.83, 9.8, 3.95, -1.7, 12.1, 2.83, -0.61, 12.1, 2.3, -0.34, 12.1, 1.12, -1.1, 12.1, 0.17, -2.31, 12.1, 0.17, -3.07, 12.1, 1.12, -2.8, 12.1, 2.3, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -7.65, 1.72, 5.47, -7.46, 1.72, 5.36, -7.42, 1.72, 5.11, -7.55, 1.72, 4.9, -7.76, 1.72, 4.9, -7.89, 1.72, 5.11, -7.84, 1.72, 5.36, -6.72, 5, 6.26, -5.33, 5, 5.6, -4.98, 5, 4.12, -5.94, 5, 2.93, -7.49, 5, 2.93, -8.45, 5, 4.12, -8.11, 5, 5.6, -3.65, 9.8, 5.86, -2.16, 9.8, 5.22, -1.8, 9.8, 3.8, -2.83, 9.8, 2.66, -4.47, 9.8, 2.66, -5.5, 9.8, 3.8, -5.14, 9.8, 5.22, -1.35, 12.1, 3.46, -0.25, 12.1, 2.93, 0.02, 12.1, 1.75, -0.74, 12.1, 0.8, -1.95, 12.1, 0.8, -2.71, 12.1, 1.75, -2.44, 12.1, 2.93, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -6.43, 2.67, 6.79, -6.24, 2.67, 6.68, -6.19, 2.67, 6.42, -6.32, 2.67, 6.22, -6.53, 2.67, 6.22, -6.66, 2.67, 6.42, -6.61, 2.67, 6.68, -5.59, 5, 7.51, -4.2, 5, 6.85, -3.85, 5, 5.37, -4.82, 5, 4.19, -6.36, 5, 4.19, -7.33, 5, 5.37, -6.98, 5, 6.85, -2.73, 9.8, 6.92, -1.24, 9.8, 6.29, -0.88, 9.8, 4.86, -1.9, 9.8, 3.72, -3.55, 9.8, 3.72, -4.58, 9.8, 4.86, -4.21, 9.8, 6.29, -0.87, 12.1, 3.98, 0.22, 12.1, 3.45, 0.49, 12.1, 2.27, -0.26, 12.1, 1.32, -1.48, 12.1, 1.32, -2.24, 12.1, 2.27, -1.97, 12.1, 3.45, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -4.96, 4.59, 7.78, -4.77, 4.59, 7.67, -4.72, 4.59, 7.41, -4.85, 4.59, 7.21, -5.06, 4.59, 7.21, -5.19, 4.59, 7.41, -5.15, 4.59, 7.67, -4.01, 5.99, 8.46, -2.62, 5.99, 7.8, -2.28, 5.99, 6.32, -3.24, 5.99, 5.13, -4.78, 5.99, 5.13, -5.75, 5.99, 6.32, -5.4, 5.99, 7.8, -1.63, 9.8, 7.72, -0.14, 9.8, 7.08, 0.23, 9.8, 5.66, -0.8, 9.8, 4.52, -2.45, 9.8, 4.52, -3.48, 9.8, 5.66, -3.11, 9.8, 7.08, -0.3, 12.1, 4.37, 0.79, 12.1, 3.85, 1.06, 12.1, 2.66, 0.31, 12.1, 1.71, -0.91, 12.1, 1.71, -1.67, 12.1, 2.66, -1.4, 12.1, 3.85, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -3.32, 3.15, 8.39, -3.13, 3.15, 8.28, -3.09, 3.15, 8.03, -3.22, 3.15, 7.82, -3.43, 3.15, 7.82, -3.56, 3.15, 8.03, -3.51, 3.15, 8.28, -2.1, 5, 9.04, -0.7, 5, 8.38, -0.36, 5, 6.9, -1.32, 5, 5.71, -2.87, 5, 5.71, -3.83, 5, 6.9, -3.49, 5, 8.38, -0.4, 9.8, 8.21, 1.09, 9.8, 7.58, 1.46, 9.8, 6.16, 0.43, 9.8, 5.02, -1.22, 9.8, 5.02, -2.25, 9.8, 6.16, -1.88, 9.8, 7.58, 0.33, 12.1, 4.62, 1.43, 12.1, 4.09, 1.7, 12.1, 2.91, 0.94, 12.1, 1.96, -0.28, 12.1, 1.96, -1.03, 12.1, 2.91, -0.76, 12.1, 4.09, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15], [1, 24, 0, 6, 2, 25, 1, 6, 3, 26, 2, 6, 4, 27, 3, 6, 5, 28, 4, 6, 6, 29, 5, 6, 6, 31, 30, 6, 7, 32, 31, 6, 8, 33, 32, 6, 9, 34, 33, 6, 10, 35, 34, 6, 11, 36, 35, 6, 13, 36, 12, 6, 14, 37, 13, 6, 15, 38, 14, 6, 16, 39, 15, 6, 17, 40, 16, 6, 18, 41, 17, 6, 18, 43, 42, 6, 19, 44, 43, 6, 20, 45, 44, 6, 21, 46, 45, 6, 22, 47, 46, 6, 23, 24, 47, 6, 24, 49, 48, 6, 25, 50, 49, 6, 26, 51, 50, 6, 27, 52, 51, 6, 28, 53, 52, 6, 29, 54, 53, 6, 30, 55, 54, 6, 31, 56, 55, 6, 32, 57, 56, 6, 33, 58, 57, 6, 34, 59, 58, 6, 35, 60, 59, 6, 37, 60, 36, 6, 38, 61, 37, 6, 39, 62, 38, 6, 40, 63, 39, 6, 41, 64, 40, 6, 42, 65, 41, 6, 43, 66, 42, 6, 44, 67, 43, 6, 45, 68, 44, 6, 46, 69, 45, 6, 47, 70, 46, 6, 24, 71, 47, 6, 48, 73, 72, 6, 49, 74, 73, 6, 50, 75, 74, 6, 51, 76, 75, 6, 52, 77, 76, 6, 53, 78, 77, 6, 54, 79, 78, 6, 55, 80, 79, 6, 56, 81, 80, 6, 57, 82, 81, 6, 58, 83, 82, 6, 59, 84, 83, 6, 61, 84, 60, 6, 62, 85, 61, 6, 63, 86, 62, 6, 64, 87, 63, 6, 65, 88, 64, 6, 66, 89, 65, 6, 67, 90, 66, 6, 68, 91, 67, 6, 69, 92, 68, 6, 70, 93, 69, 6, 71, 94, 70, 6, 48, 95, 71, 6, 73, 96, 72, 6, 74, 97, 73, 6, 75, 98, 74, 6, 76, 99, 75, 6, 77, 100, 76, 6, 78, 101, 77, 6, 79, 102, 78, 6, 80, 103, 79, 6, 81, 104, 80, 6, 82, 105, 81, 6, 83, 106, 82, 6, 84, 107, 83, 6, 84, 109, 108, 6, 85, 110, 109, 6, 86, 111, 110, 6, 87, 112, 111, 6, 88, 113, 112, 6, 89, 114, 113, 6, 90, 115, 114, 6, 91, 116, 115, 6, 92, 117, 116, 6, 93, 118, 117, 6, 94, 119, 118, 6, 95, 96, 119, 6, 96, 121, 120, 6, 97, 122, 121, 6, 98, 123, 122, 6, 99, 124, 123, 6, 101, 124, 100, 6, 102, 125, 101, 6, 103, 126, 102, 6, 104, 127, 103, 6, 105, 128, 104, 6, 106, 129, 105, 6, 107, 130, 106, 6, 108, 131, 107, 6, 108, 133, 132, 6, 109, 134, 133, 6, 110, 135, 134, 6, 111, 136, 135, 6, 112, 137, 136, 6, 113, 138, 137, 6, 114, 139, 138, 6, 115, 140, 139, 6, 117, 140, 116, 6, 118, 141, 117, 6, 119, 142, 118, 6, 96, 143, 119, 6, 121, 144, 120, 6, 122, 145, 121, 6, 123, 146, 122, 6, 124, 147, 123, 6, 125, 148, 124, 6, 126, 149, 125, 6, 126, 151, 150, 6, 127, 152, 151, 6, 128, 153, 152, 6, 129, 154, 153, 6, 130, 155, 154, 6, 131, 156, 155, 6, 133, 156, 132, 6, 134, 157, 133, 6, 135, 158, 134, 6, 136, 159, 135, 6, 137, 160, 136, 6, 138, 161, 137, 6, 138, 163, 162, 6, 139, 164, 163, 6, 140, 165, 164, 6, 141, 166, 165, 6, 142, 167, 166, 6, 143, 144, 167, 6, 145, 168, 144, 6, 146, 169, 145, 6, 147, 170, 146, 6, 147, 172, 171, 6, 148, 173, 172, 6, 149, 174, 173, 6, 150, 175, 174, 6, 151, 176, 175, 6, 152, 177, 176, 6, 153, 178, 177, 6, 154, 179, 178, 6, 155, 180, 179, 6, 157, 180, 156, 6, 158, 181, 157, 6, 159, 182, 158, 6, 160, 183, 159, 6, 161, 184, 160, 6, 162, 185, 161, 6, 163, 186, 162, 6, 164, 187, 163, 6, 165, 188, 164, 6, 165, 190, 189, 6, 166, 191, 190, 6, 167, 168, 191, 6, 2, 1, 10, 6, 189, 190, 171, 6, 193, 199, 192, 6, 194, 200, 193, 6, 194, 202, 201, 6, 195, 203, 202, 6, 196, 204, 203, 6, 197, 205, 204, 6, 192, 205, 198, 6, 200, 206, 199, 6, 201, 207, 200, 6, 201, 209, 208, 6, 202, 210, 209, 6, 203, 211, 210, 6, 204, 212, 211, 6, 199, 212, 205, 6, 207, 213, 206, 6, 208, 214, 207, 6, 209, 215, 208, 6, 209, 217, 216, 6, 210, 218, 217, 6, 211, 219, 218, 6, 212, 213, 219, 6, 214, 220, 213, 6, 215, 221, 214, 6, 216, 222, 215, 6, 217, 223, 216, 6, 217, 225, 224, 6, 218, 226, 225, 6, 219, 220, 226, 6, 194, 193, 197, 6, 224, 225, 226, 6, 228, 234, 227, 6, 229, 235, 228, 6, 229, 237, 236, 6, 230, 238, 237, 6, 231, 239, 238, 6, 232, 240, 239, 6, 227, 240, 233, 6, 235, 241, 234, 6, 236, 242, 235, 6, 237, 243, 236, 6, 237, 245, 244, 6, 238, 246, 245, 6, 239, 247, 246, 6, 240, 241, 247, 6, 242, 248, 241, 6, 243, 249, 242, 6, 244, 250, 243, 6, 245, 251, 244, 6, 245, 253, 252, 6, 246, 254, 253, 6, 247, 248, 254, 6, 249, 255, 248, 6, 250, 256, 249, 6, 251, 257, 250, 6, 252, 258, 251, 6, 252, 260, 259, 6, 253, 261, 260, 6, 254, 255, 261, 6, 229, 228, 232, 6, 259, 260, 261, 6, 263, 269, 262, 6, 264, 270, 263, 6, 264, 272, 271, 6, 265, 273, 272, 6, 266, 274, 273, 6, 267, 275, 274, 6, 262, 275, 268, 6, 269, 277, 276, 6, 271, 277, 270, 6, 272, 278, 271, 6, 273, 279, 272, 6, 273, 281, 280, 6, 274, 282, 281, 6, 275, 276, 282, 6, 277, 283, 276, 6, 278, 284, 277, 6, 279, 285, 278, 6, 280, 286, 279, 6, 280, 288, 287, 6, 281, 289, 288, 6, 282, 283, 289, 6, 283, 291, 290, 6, 285, 291, 284, 6, 286, 292, 285, 6, 287, 293, 286, 6, 287, 295, 294, 6, 288, 296, 295, 6, 289, 290, 296, 6, 264, 263, 267, 6, 294, 295, 296, 6, 298, 304, 297, 6, 299, 305, 298, 6, 299, 307, 306, 6, 300, 308, 307, 6, 301, 309, 308, 6, 302, 310, 309, 6, 297, 310, 303, 6, 304, 312, 311, 6, 306, 312, 305, 6, 307, 313, 306, 6, 308, 314, 307, 6, 309, 315, 308, 6, 309, 317, 316, 6, 310, 311, 317, 6, 311, 319, 318, 6, 313, 319, 312, 6, 314, 320, 313, 6, 315, 321, 314, 6, 315, 323, 322, 6, 316, 324, 323, 6, 317, 318, 324, 6, 318, 326, 325, 6, 320, 326, 319, 6, 321, 327, 320, 6, 322, 328, 321, 6, 322, 330, 329, 6, 323, 331, 330, 6, 324, 325, 331, 6, 299, 298, 302, 6, 329, 330, 331, 6, 333, 339, 332, 6, 334, 340, 333, 6, 334, 342, 341, 6, 335, 343, 342, 6, 336, 344, 343, 6, 337, 345, 344, 6, 332, 345, 338, 6, 339, 347, 346, 6, 341, 347, 340, 6, 342, 348, 341, 6, 343, 349, 342, 6, 344, 350, 343, 6, 344, 352, 351, 6, 345, 346, 352, 6, 346, 354, 353, 6, 348, 354, 347, 6, 349, 355, 348, 6, 350, 356, 349, 6, 350, 358, 357, 6, 351, 359, 358, 6, 352, 353, 359, 6, 353, 361, 360, 6, 355, 361, 354, 6, 356, 362, 355, 6, 357, 363, 356, 6, 357, 365, 364, 6, 358, 366, 365, 6, 359, 360, 366, 6, 334, 333, 337, 6, 364, 365, 366, 6, 368, 374, 367, 6, 369, 375, 368, 6, 369, 377, 376, 6, 370, 378, 377, 6, 371, 379, 378, 6, 372, 380, 379, 6, 367, 380, 373, 6, 374, 382, 381, 6, 375, 383, 382, 6, 377, 383, 376, 6, 378, 384, 377, 6, 379, 385, 378, 6, 379, 387, 386, 6, 380, 381, 387, 6, 381, 389, 388, 6, 383, 389, 382, 6, 384, 390, 383, 6, 385, 391, 384, 6, 386, 392, 385, 6, 386, 394, 393, 6, 387, 388, 394, 6, 388, 396, 395, 6, 390, 396, 389, 6, 391, 397, 390, 6, 392, 398, 391, 6, 393, 399, 392, 6, 393, 401, 400, 6, 394, 395, 401, 6, 369, 368, 372, 6, 399, 400, 401, 6, 402, 410, 409, 6, 403, 411, 410, 6, 404, 412, 411, 6, 406, 412, 405, 6, 407, 413, 406, 6, 408, 414, 407, 6, 402, 415, 408, 6, 409, 417, 416, 6, 410, 418, 417, 6, 411, 419, 418, 6, 413, 419, 412, 6, 414, 420, 413, 6, 415, 421, 414, 6, 409, 422, 415, 6, 416, 424, 423, 6, 417, 425, 424, 6, 418, 426, 425, 6, 420, 426, 419, 6, 421, 427, 420, 6, 422, 428, 421, 6, 416, 429, 422, 6, 423, 431, 430, 6, 424, 432, 431, 6, 426, 432, 425, 6, 427, 433, 426, 6, 428, 434, 427, 6, 428, 436, 435, 6, 429, 430, 436, 6, 430, 438, 437, 6, 432, 438, 431, 6, 433, 439, 432, 6, 434, 440, 433, 6, 435, 441, 434, 6, 435, 443, 442, 6, 436, 437, 443, 6, 437, 445, 444, 6, 439, 445, 438, 6, 440, 446, 439, 6, 441, 447, 440, 6, 442, 448, 441, 6, 442, 450, 449, 6, 443, 444, 450, 6, 404, 403, 407, 6, 448, 449, 450, 6, 451, 459, 458, 6, 452, 460, 459, 6, 453, 461, 460, 6, 454, 462, 461, 6, 456, 462, 455, 6, 457, 463, 456, 6, 451, 464, 457, 6, 458, 466, 465, 6, 459, 467, 466, 6, 460, 468, 467, 6, 462, 468, 461, 6, 463, 469, 462, 6, 464, 470, 463, 6, 464, 465, 471, 6, 465, 473, 472, 6, 466, 474, 473, 6, 467, 475, 474, 6, 469, 475, 468, 6, 470, 476, 469, 6, 471, 477, 470, 6, 471, 472, 478, 6, 472, 480, 479, 6, 473, 481, 480, 6, 474, 482, 481, 6, 476, 482, 475, 6, 477, 483, 476, 6, 478, 484, 477, 6, 478, 479, 485, 6, 479, 487, 486, 6, 480, 488, 487, 6, 482, 488, 481, 6, 483, 489, 482, 6, 484, 490, 483, 6, 484, 492, 491, 6, 485, 486, 492, 6, 486, 494, 493, 6, 487, 495, 494, 6, 489, 495, 488, 6, 490, 496, 489, 6, 491, 497, 490, 6, 491, 499, 498, 6, 492, 493, 499, 6, 453, 452, 456, 6, 497, 498, 499, 6, 500, 508, 507, 6, 501, 509, 508, 6, 502, 510, 509, 6, 504, 510, 503, 6, 505, 511, 504, 6, 506, 512, 505, 6, 500, 513, 506, 6, 507, 515, 514, 6, 508, 516, 515, 6, 509, 517, 516, 6, 511, 517, 510, 6, 512, 518, 511, 6, 513, 519, 512, 6, 507, 520, 513, 6, 514, 522, 521, 6, 515, 523, 522, 6, 516, 524, 523, 6, 518, 524, 517, 6, 519, 525, 518, 6, 520, 526, 519, 6, 520, 521, 527, 6, 521, 529, 528, 6, 522, 530, 529, 6, 523, 531, 530, 6, 524, 532, 531, 6, 526, 532, 525, 6, 527, 533, 526, 6, 521, 534, 527, 6, 528, 536, 535, 6, 529, 537, 536, 6, 531, 537, 530, 6, 532, 538, 531, 6, 533, 539, 532, 6, 534, 540, 533, 6, 534, 535, 541, 6, 535, 543, 542, 6, 536, 544, 543, 6, 538, 544, 537, 6, 539, 545, 538, 6, 540, 546, 539, 6, 540, 548, 547, 6, 541, 542, 548, 6, 502, 501, 505, 6, 546, 547, 548, 6, 549, 557, 556, 6, 550, 558, 557, 6, 551, 559, 558, 6, 552, 560, 559, 6, 554, 560, 553, 6, 555, 561, 554, 6, 549, 562, 555, 6, 556, 564, 563, 6, 557, 565, 564, 6, 558, 566, 565, 6, 560, 566, 559, 6, 561, 567, 560, 6, 562, 568, 561, 6, 562, 563, 569, 6, 563, 571, 570, 6, 564, 572, 571, 6, 565, 573, 572, 6, 567, 573, 566, 6, 568, 574, 567, 6, 569, 575, 568, 6, 569, 570, 576, 6, 571, 577, 570, 6, 571, 579, 578, 6, 572, 580, 579, 6, 573, 581, 580, 6, 575, 581, 574, 6, 576, 582, 575, 6, 570, 583, 576, 6, 577, 585, 584, 6, 578, 586, 585, 6, 580, 586, 579, 6, 581, 587, 580, 6, 582, 588, 581, 6, 583, 589, 582, 6, 583, 584, 590, 6, 584, 592, 591, 6, 585, 593, 592, 6, 587, 593, 586, 6, 588, 594, 587, 6, 589, 595, 588, 6, 590, 596, 589, 6, 590, 591, 597, 6, 551, 550, 554, 6, 595, 596, 597, 6, 598, 606, 605, 6, 599, 607, 606, 6, 600, 608, 607, 6, 602, 608, 601, 6, 603, 609, 602, 6, 604, 610, 603, 6, 598, 611, 604, 6, 605, 613, 612, 6, 606, 614, 613, 6, 607, 615, 614, 6, 609, 615, 608, 6, 610, 616, 609, 6, 611, 617, 610, 6, 605, 618, 611, 6, 612, 620, 619, 6, 613, 621, 620, 6, 614, 622, 621, 6, 616, 622, 615, 6, 617, 623, 616, 6, 618, 624, 617, 6, 618, 619, 625, 6, 620, 626, 619, 6, 620, 628, 627, 6, 621, 629, 628, 6, 622, 630, 629, 6, 624, 630, 623, 6, 625, 631, 624, 6, 619, 632, 625, 6, 626, 634, 633, 6, 627, 635, 634, 6, 628, 636, 635, 6, 630, 636, 629, 6, 631, 637, 630, 6, 632, 638, 631, 6, 632, 633, 639, 6, 633, 641, 640, 6, 634, 642, 641, 6, 636, 642, 635, 6, 637, 643, 636, 6, 638, 644, 637, 6, 639, 645, 638, 6, 639, 640, 646, 6, 600, 599, 603, 6, 644, 645, 646, 6, 648, 654, 647, 6, 648, 656, 655, 6, 649, 657, 656, 6, 650, 658, 657, 6, 652, 658, 651, 6, 653, 659, 652, 6, 647, 660, 653, 6, 654, 662, 661, 6, 655, 663, 662, 6, 656, 664, 663, 6, 658, 664, 657, 6, 659, 665, 658, 6, 660, 666, 659, 6, 660, 661, 667, 6, 661, 669, 668, 6, 662, 670, 669, 6, 663, 671, 670, 6, 665, 671, 664, 6, 666, 672, 665, 6, 667, 673, 666, 6, 667, 668, 674, 6, 669, 675, 668, 6, 669, 677, 676, 6, 670, 678, 677, 6, 671, 679, 678, 6, 673, 679, 672, 6, 674, 680, 673, 6, 668, 681, 674, 6, 675, 683, 682, 6, 676, 684, 683, 6, 677, 685, 684, 6, 679, 685, 678, 6, 680, 686, 679, 6, 681, 687, 680, 6, 681, 682, 688, 6, 682, 690, 689, 6, 683, 691, 690, 6, 684, 692, 691, 6, 686, 692, 685, 6, 687, 693, 686, 6, 688, 694, 687, 6, 688, 689, 695, 6, 649, 648, 652, 6, 693, 694, 695, 6, 696, 704, 703, 6, 697, 705, 704, 6, 698, 706, 705, 6, 699, 707, 706, 6, 701, 707, 700, 6, 702, 708, 701, 6, 696, 709, 702, 6, 703, 711, 710, 6, 704, 712, 711, 6, 705, 713, 712, 6, 706, 714, 713, 6, 708, 714, 707, 6, 709, 715, 708, 6, 703, 716, 709, 6, 710, 718, 717, 6, 711, 719, 718, 6, 712, 720, 719, 6, 714, 720, 713, 6, 715, 721, 714, 6, 716, 722, 715, 6, 716, 717, 723, 6, 718, 724, 717, 6, 718, 726, 725, 6, 719, 727, 726, 6, 720, 728, 727, 6, 722, 728, 721, 6, 723, 729, 722, 6, 717, 730, 723, 6, 724, 732, 731, 6, 725, 733, 732, 6, 726, 734, 733, 6, 728, 734, 727, 6, 729, 735, 728, 6, 730, 736, 729, 6, 724, 737, 730, 6, 731, 739, 738, 6, 732, 740, 739, 6, 733, 741, 740, 6, 735, 741, 734, 6, 736, 742, 735, 6, 737, 743, 736, 6, 737, 738, 744, 6, 698, 697, 701, 6, 742, 743, 744, 6, 746, 752, 745, 6, 746, 754, 753, 6, 747, 755, 754, 6, 748, 756, 755, 6, 750, 756, 749, 6, 751, 757, 750, 6, 745, 758, 751, 6, 752, 760, 759, 6, 753, 761, 760, 6, 754, 762, 761, 6, 756, 762, 755, 6, 757, 763, 756, 6, 758, 764, 757, 6, 758, 759, 765, 6, 759, 767, 766, 6, 760, 768, 767, 6, 761, 769, 768, 6, 763, 769, 762, 6, 764, 770, 763, 6, 765, 771, 764, 6, 759, 772, 765, 6, 767, 773, 766, 6, 767, 775, 774, 6, 768, 776, 775, 6, 769, 777, 776, 6, 771, 777, 770, 6, 772, 778, 771, 6, 766, 779, 772, 6, 773, 781, 780, 6, 774, 782, 781, 6, 775, 783, 782, 6, 777, 783, 776, 6, 778, 784, 777, 6, 779, 785, 778, 6, 773, 786, 779, 6, 780, 788, 787, 6, 781, 789, 788, 6, 782, 790, 789, 6, 784, 790, 783, 6, 785, 791, 784, 6, 786, 792, 785, 6, 780, 793, 786, 6, 747, 746, 750, 6, 791, 792, 793, 6, 794, 802, 801, 6, 795, 803, 802, 6, 796, 804, 803, 6, 797, 805, 804, 6, 799, 805, 798, 6, 800, 806, 799, 6, 794, 807, 800, 6, 801, 809, 808, 6, 802, 810, 809, 6, 803, 811, 810, 6, 804, 812, 811, 6, 806, 812, 805, 6, 807, 813, 806, 6, 801, 814, 807, 6, 808, 816, 815, 6, 809, 817, 816, 6, 810, 818, 817, 6, 812, 818, 811, 6, 813, 819, 812, 6, 814, 820, 813, 6, 808, 821, 814, 6, 816, 822, 815, 6, 816, 824, 823, 6, 817, 825, 824, 6, 818, 826, 825, 6, 820, 826, 819, 6, 821, 827, 820, 6, 815, 828, 821, 6, 822, 830, 829, 6, 823, 831, 830, 6, 824, 832, 831, 6, 825, 833, 832, 6, 827, 833, 826, 6, 828, 834, 827, 6, 822, 835, 828, 6, 829, 837, 836, 6, 830, 838, 837, 6, 831, 839, 838, 6, 833, 839, 832, 6, 834, 840, 833, 6, 835, 841, 834, 6, 829, 842, 835, 6, 796, 795, 799, 6, 840, 841, 842, 6, 844, 850, 843, 6, 844, 852, 851, 6, 845, 853, 852, 6, 846, 854, 853, 6, 848, 854, 847, 6, 849, 855, 848, 6, 843, 856, 849, 6, 850, 858, 857, 6, 851, 859, 858, 6, 852, 860, 859, 6, 854, 860, 853, 6, 855, 861, 854, 6, 856, 862, 855, 6, 850, 863, 856, 6, 857, 865, 864, 6, 858, 866, 865, 6, 859, 867, 866, 6, 860, 868, 867, 6, 862, 868, 861, 6, 863, 869, 862, 6, 857, 870, 863, 6, 865, 871, 864, 6, 865, 873, 872, 6, 866, 874, 873, 6, 867, 875, 874, 6, 869, 875, 868, 6, 870, 876, 869, 6, 864, 877, 870, 6, 871, 879, 878, 6, 872, 880, 879, 6, 873, 881, 880, 6, 874, 882, 881, 6, 876, 882, 875, 6, 877, 883, 876, 6, 871, 884, 877, 6, 878, 886, 885, 6, 879, 887, 886, 6, 880, 888, 887, 6, 881, 889, 888, 6, 883, 889, 882, 6, 884, 890, 883, 6, 878, 891, 884, 6, 845, 844, 848, 6, 889, 890, 891, 6, 893, 899, 892, 6, 893, 901, 900, 6, 894, 902, 901, 6, 895, 903, 902, 6, 897, 903, 896, 6, 898, 904, 897, 6, 892, 905, 898, 6, 900, 906, 899, 6, 900, 908, 907, 6, 901, 909, 908, 6, 902, 910, 909, 6, 904, 910, 903, 6, 905, 911, 904, 6, 899, 912, 905, 6, 907, 913, 906, 6, 907, 915, 914, 6, 908, 916, 915, 6, 909, 917, 916, 6, 911, 917, 910, 6, 912, 918, 911, 6, 906, 919, 912, 6, 913, 921, 920, 6, 914, 922, 921, 6, 915, 923, 922, 6, 916, 924, 923, 6, 918, 924, 917, 6, 919, 925, 918, 6, 913, 926, 919, 6, 920, 928, 927, 6, 921, 929, 928, 6, 922, 930, 929, 6, 923, 931, 930, 6, 925, 931, 924, 6, 926, 932, 925, 6, 920, 933, 926, 6, 927, 935, 934, 6, 928, 936, 935, 6, 929, 937, 936, 6, 930, 938, 937, 6, 932, 938, 931, 6, 933, 939, 932, 6, 927, 940, 933, 6, 894, 893, 897, 6, 938, 939, 940, 6, 942, 948, 941, 6, 942, 950, 949, 6, 943, 951, 950, 6, 944, 952, 951, 6, 945, 953, 952, 6, 947, 953, 946, 6, 941, 954, 947, 6, 948, 956, 955, 6, 949, 957, 956, 6, 950, 958, 957, 6, 951, 959, 958, 6, 953, 959, 952, 6, 954, 960, 953, 6, 948, 961, 954, 6, 956, 962, 955, 6, 956, 964, 963, 6, 957, 965, 964, 6, 958, 966, 965, 6, 960, 966, 959, 6, 961, 967, 960, 6, 955, 968, 961, 6, 963, 969, 962, 6, 963, 971, 970, 6, 964, 972, 971, 6, 965, 973, 972, 6, 967, 973, 966, 6, 968, 974, 967, 6, 962, 975, 968, 6, 970, 976, 969, 6, 970, 978, 977, 6, 971, 979, 978, 6, 972, 980, 979, 6, 974, 980, 973, 6, 975, 981, 974, 6, 969, 982, 975, 6, 977, 983, 976, 6, 977, 985, 984, 6, 978, 986, 985, 6, 979, 987, 986, 6, 981, 987, 980, 6, 982, 988, 981, 6, 976, 989, 982, 6, 943, 942, 946, 6, 987, 988, 989, 6, 991, 997, 990, 6, 991, 999, 998, 6, 992, 1e3, 999, 6, 993, 1001, 1e3, 6, 995, 1001, 994, 6, 996, 1002, 995, 6, 990, 1003, 996, 6, 998, 1004, 997, 6, 998, 1006, 1005, 6, 999, 1007, 1006, 6, 1e3, 1008, 1007, 6, 1002, 1008, 1001, 6, 1003, 1009, 1002, 6, 997, 1010, 1003, 6, 1005, 1011, 1004, 6, 1005, 1013, 1012, 6, 1006, 1014, 1013, 6, 1007, 1015, 1014, 6, 1009, 1015, 1008, 6, 1010, 1016, 1009, 6, 1004, 1017, 1010, 6, 1012, 1018, 1011, 6, 1012, 1020, 1019, 6, 1013, 1021, 1020, 6, 1014, 1022, 1021, 6, 1016, 1022, 1015, 6, 1017, 1023, 1016, 6, 1011, 1024, 1017, 6, 1019, 1025, 1018, 6, 1019, 1027, 1026, 6, 1020, 1028, 1027, 6, 1021, 1029, 1028, 6, 1023, 1029, 1022, 6, 1024, 1030, 1023, 6, 1018, 1031, 1024, 6, 1026, 1032, 1025, 6, 1026, 1034, 1033, 6, 1027, 1035, 1034, 6, 1028, 1036, 1035, 6, 1029, 1037, 1036, 6, 1031, 1037, 1030, 6, 1025, 1038, 1031, 6, 992, 991, 995, 6, 1036, 1037, 1038, 6, 1040, 1046, 1039, 6, 1040, 1048, 1047, 6, 1041, 1049, 1048, 6, 1042, 1050, 1049, 6, 1043, 1051, 1050, 6, 1045, 1051, 1044, 6, 1039, 1052, 1045, 6, 1046, 1054, 1053, 6, 1047, 1055, 1054, 6, 1048, 1056, 1055, 6, 1049, 1057, 1056, 6, 1051, 1057, 1050, 6, 1052, 1058, 1051, 6, 1046, 1059, 1052, 6, 1054, 1060, 1053, 6, 1054, 1062, 1061, 6, 1055, 1063, 1062, 6, 1056, 1064, 1063, 6, 1058, 1064, 1057, 6, 1059, 1065, 1058, 6, 1053, 1066, 1059, 6, 1061, 1067, 1060, 6, 1061, 1069, 1068, 6, 1062, 1070, 1069, 6, 1063, 1071, 1070, 6, 1065, 1071, 1064, 6, 1066, 1072, 1065, 6, 1060, 1073, 1066, 6, 1068, 1074, 1067, 6, 1068, 1076, 1075, 6, 1069, 1077, 1076, 6, 1070, 1078, 1077, 6, 1071, 1079, 1078, 6, 1073, 1079, 1072, 6, 1067, 1080, 1073, 6, 1075, 1081, 1074, 6, 1075, 1083, 1082, 6, 1076, 1084, 1083, 6, 1077, 1085, 1084, 6, 1078, 1086, 1085, 6, 1080, 1086, 1079, 6, 1074, 1087, 1080, 6, 1041, 1040, 1044, 6, 1085, 1086, 1087, 6, 1089, 1095, 1088, 6, 1089, 1097, 1096, 6, 1090, 1098, 1097, 6, 1091, 1099, 1098, 6, 1093, 1099, 1092, 6, 1094, 1100, 1093, 6, 1088, 1101, 1094, 6, 1096, 1102, 1095, 6, 1096, 1104, 1103, 6, 1097, 1105, 1104, 6, 1098, 1106, 1105, 6, 1100, 1106, 1099, 6, 1101, 1107, 1100, 6, 1095, 1108, 1101, 6, 1103, 1109, 1102, 6, 1103, 1111, 1110, 6, 1104, 1112, 1111, 6, 1105, 1113, 1112, 6, 1107, 1113, 1106, 6, 1108, 1114, 1107, 6, 1102, 1115, 1108, 6, 1110, 1116, 1109, 6, 1110, 1118, 1117, 6, 1111, 1119, 1118, 6, 1112, 1120, 1119, 6, 1113, 1121, 1120, 6, 1115, 1121, 1114, 6, 1109, 1122, 1115, 6, 1117, 1123, 1116, 6, 1117, 1125, 1124, 6, 1118, 1126, 1125, 6, 1119, 1127, 1126, 6, 1120, 1128, 1127, 6, 1122, 1128, 1121, 6, 1116, 1129, 1122, 6, 1124, 1130, 1123, 6, 1125, 1131, 1124, 6, 1125, 1133, 1132, 6, 1126, 1134, 1133, 6, 1127, 1135, 1134, 6, 1129, 1135, 1128, 6, 1123, 1136, 1129, 6, 1090, 1089, 1093, 6, 1134, 1135, 1136, 6, 1138, 1144, 1137, 6, 1138, 1146, 1145, 6, 1139, 1147, 1146, 6, 1140, 1148, 1147, 6, 1141, 1149, 1148, 6, 1143, 1149, 1142, 6, 1137, 1150, 1143, 6, 1145, 1151, 1144, 6, 1145, 1153, 1152, 6, 1146, 1154, 1153, 6, 1147, 1155, 1154, 6, 1149, 1155, 1148, 6, 1150, 1156, 1149, 6, 1144, 1157, 1150, 6, 1152, 1158, 1151, 6, 1152, 1160, 1159, 6, 1153, 1161, 1160, 6, 1154, 1162, 1161, 6, 1156, 1162, 1155, 6, 1157, 1163, 1156, 6, 1151, 1164, 1157, 6, 1159, 1165, 1158, 6, 1160, 1166, 1159, 6, 1160, 1168, 1167, 6, 1161, 1169, 1168, 6, 1162, 1170, 1169, 6, 1164, 1170, 1163, 6, 1158, 1171, 1164, 6, 1166, 1172, 1165, 6, 1167, 1173, 1166, 6, 1167, 1175, 1174, 6, 1168, 1176, 1175, 6, 1169, 1177, 1176, 6, 1171, 1177, 1170, 6, 1165, 1178, 1171, 6, 1173, 1179, 1172, 6, 1174, 1180, 1173, 6, 1174, 1182, 1181, 6, 1175, 1183, 1182, 6, 1176, 1184, 1183, 6, 1178, 1184, 1177, 6, 1172, 1185, 1178, 6, 1139, 1138, 1142, 6, 1183, 1184, 1185, 6, 1187, 1193, 1186, 6, 1187, 1195, 1194, 6, 1188, 1196, 1195, 6, 1189, 1197, 1196, 6, 1190, 1198, 1197, 6, 1192, 1198, 1191, 6, 1186, 1199, 1192, 6, 1194, 1200, 1193, 6, 1194, 1202, 1201, 6, 1195, 1203, 1202, 6, 1196, 1204, 1203, 6, 1198, 1204, 1197, 6, 1199, 1205, 1198, 6, 1193, 1206, 1199, 6, 1200, 1208, 1207, 6, 1201, 1209, 1208, 6, 1202, 1210, 1209, 6, 1203, 1211, 1210, 6, 1205, 1211, 1204, 6, 1206, 1212, 1205, 6, 1200, 1213, 1206, 6, 1208, 1214, 1207, 6, 1209, 1215, 1208, 6, 1209, 1217, 1216, 6, 1210, 1218, 1217, 6, 1211, 1219, 1218, 6, 1213, 1219, 1212, 6, 1207, 1220, 1213, 6, 1215, 1221, 1214, 6, 1216, 1222, 1215, 6, 1216, 1224, 1223, 6, 1217, 1225, 1224, 6, 1218, 1226, 1225, 6, 1219, 1227, 1226, 6, 1214, 1227, 1220, 6, 1222, 1228, 1221, 6, 1223, 1229, 1222, 6, 1223, 1231, 1230, 6, 1224, 1232, 1231, 6, 1225, 1233, 1232, 6, 1226, 1234, 1233, 6, 1221, 1234, 1227, 6, 1188, 1187, 1191, 6, 1232, 1233, 1234, 6, 1236, 1242, 1235, 6, 1237, 1243, 1236, 6, 1237, 1245, 1244, 6, 1238, 1246, 1245, 6, 1239, 1247, 1246, 6, 1240, 1248, 1247, 6, 1235, 1248, 1241, 6, 1243, 1249, 1242, 6, 1244, 1250, 1243, 6, 1244, 1252, 1251, 6, 1245, 1253, 1252, 6, 1246, 1254, 1253, 6, 1248, 1254, 1247, 6, 1242, 1255, 1248, 6, 1250, 1256, 1249, 6, 1251, 1257, 1250, 6, 1251, 1259, 1258, 6, 1252, 1260, 1259, 6, 1253, 1261, 1260, 6, 1254, 1262, 1261, 6, 1249, 1262, 1255, 6, 1257, 1263, 1256, 6, 1258, 1264, 1257, 6, 1258, 1266, 1265, 6, 1259, 1267, 1266, 6, 1260, 1268, 1267, 6, 1261, 1269, 1268, 6, 1256, 1269, 1262, 6, 1237, 1236, 1240, 6, 1267, 1268, 1269, 6, 1271, 1277, 1270, 6, 1272, 1278, 1271, 6, 1273, 1279, 1272, 6, 1273, 1281, 1280, 6, 1274, 1282, 1281, 6, 1275, 1283, 1282, 6, 1270, 1283, 1276, 6, 1278, 1284, 1277, 6, 1279, 1285, 1278, 6, 1279, 1287, 1286, 6, 1280, 1288, 1287, 6, 1281, 1289, 1288, 6, 1283, 1289, 1282, 6, 1277, 1290, 1283, 6, 1285, 1291, 1284, 6, 1286, 1292, 1285, 6, 1287, 1293, 1286, 6, 1287, 1295, 1294, 6, 1288, 1296, 1295, 6, 1289, 1297, 1296, 6, 1284, 1297, 1290, 6, 1292, 1298, 1291, 6, 1293, 1299, 1292, 6, 1294, 1300, 1293, 6, 1294, 1302, 1301, 6, 1295, 1303, 1302, 6, 1296, 1304, 1303, 6, 1291, 1304, 1297, 6, 1272, 1271, 1275, 6, 1302, 1303, 1304, 6, 1306, 1312, 1305, 6, 1307, 1313, 1306, 6, 1308, 1314, 1307, 6, 1308, 1316, 1315, 6, 1309, 1317, 1316, 6, 1310, 1318, 1317, 6, 1305, 1318, 1311, 6, 1313, 1319, 1312, 6, 1314, 1320, 1313, 6, 1314, 1322, 1321, 6, 1315, 1323, 1322, 6, 1316, 1324, 1323, 6, 1318, 1324, 1317, 6, 1312, 1325, 1318, 6, 1320, 1326, 1319, 6, 1321, 1327, 1320, 6, 1322, 1328, 1321, 6, 1322, 1330, 1329, 6, 1323, 1331, 1330, 6, 1324, 1332, 1331, 6, 1319, 1332, 1325, 6, 1327, 1333, 1326, 6, 1328, 1334, 1327, 6, 1329, 1335, 1328, 6, 1329, 1337, 1336, 6, 1330, 1338, 1337, 6, 1331, 1339, 1338, 6, 1326, 1339, 1332, 6, 1307, 1306, 1310, 6, 1337, 1338, 1339, 6, 1341, 1347, 1340, 6, 1342, 1348, 1341, 6, 1343, 1349, 1342, 6, 1343, 1351, 1350, 6, 1344, 1352, 1351, 6, 1345, 1353, 1352, 6, 1340, 1353, 1346, 6, 1348, 1354, 1347, 6, 1349, 1355, 1348, 6, 1349, 1357, 1356, 6, 1350, 1358, 1357, 6, 1351, 1359, 1358, 6, 1352, 1360, 1359, 6, 1347, 1360, 1353, 6, 1355, 1361, 1354, 6, 1356, 1362, 1355, 6, 1357, 1363, 1356, 6, 1357, 1365, 1364, 6, 1358, 1366, 1365, 6, 1359, 1367, 1366, 6, 1354, 1367, 1360, 6, 1362, 1368, 1361, 6, 1363, 1369, 1362, 6, 1364, 1370, 1363, 6, 1364, 1372, 1371, 6, 1365, 1373, 1372, 6, 1366, 1374, 1373, 6, 1367, 1368, 1374, 6, 1342, 1341, 1345, 6, 1372, 1373, 1374, 6, 1376, 1382, 1375, 6, 1377, 1383, 1376, 6, 1377, 1385, 1384, 6, 1378, 1386, 1385, 6, 1379, 1387, 1386, 6, 1380, 1388, 1387, 6, 1375, 1388, 1381, 6, 1383, 1389, 1382, 6, 1384, 1390, 1383, 6, 1384, 1392, 1391, 6, 1385, 1393, 1392, 6, 1386, 1394, 1393, 6, 1387, 1395, 1394, 6, 1382, 1395, 1388, 6, 1390, 1396, 1389, 6, 1391, 1397, 1390, 6, 1392, 1398, 1391, 6, 1392, 1400, 1399, 6, 1393, 1401, 1400, 6, 1394, 1402, 1401, 6, 1395, 1396, 1402, 6, 1397, 1403, 1396, 6, 1398, 1404, 1397, 6, 1399, 1405, 1398, 6, 1399, 1407, 1406, 6, 1400, 1408, 1407, 6, 1401, 1409, 1408, 6, 1402, 1403, 1409, 6, 1377, 1376, 1380, 6, 1407, 1408, 1409, 6, 1, 25, 24, 6, 2, 26, 25, 6, 3, 27, 26, 6, 4, 28, 27, 6, 5, 29, 28, 6, 6, 30, 29, 6, 6, 7, 31, 6, 7, 8, 32, 6, 8, 9, 33, 6, 9, 10, 34, 6, 10, 11, 35, 6, 11, 12, 36, 6, 13, 37, 36, 6, 14, 38, 37, 6, 15, 39, 38, 6, 16, 40, 39, 6, 17, 41, 40, 6, 18, 42, 41, 6, 18, 19, 43, 6, 19, 20, 44, 6, 20, 21, 45, 6, 21, 22, 46, 6, 22, 23, 47, 6, 23, 0, 24, 6, 24, 25, 49, 6, 25, 26, 50, 6, 26, 27, 51, 6, 27, 28, 52, 6, 28, 29, 53, 6, 29, 30, 54, 6, 30, 31, 55, 6, 31, 32, 56, 6, 32, 33, 57, 6, 33, 34, 58, 6, 34, 35, 59, 6, 35, 36, 60, 6, 37, 61, 60, 6, 38, 62, 61, 6, 39, 63, 62, 6, 40, 64, 63, 6, 41, 65, 64, 6, 42, 66, 65, 6, 43, 67, 66, 6, 44, 68, 67, 6, 45, 69, 68, 6, 46, 70, 69, 6, 47, 71, 70, 6, 24, 48, 71, 6, 48, 49, 73, 6, 49, 50, 74, 6, 50, 51, 75, 6, 51, 52, 76, 6, 52, 53, 77, 6, 53, 54, 78, 6, 54, 55, 79, 6, 55, 56, 80, 6, 56, 57, 81, 6, 57, 58, 82, 6, 58, 59, 83, 6, 59, 60, 84, 6, 61, 85, 84, 6, 62, 86, 85, 6, 63, 87, 86, 6, 64, 88, 87, 6, 65, 89, 88, 6, 66, 90, 89, 6, 67, 91, 90, 6, 68, 92, 91, 6, 69, 93, 92, 6, 70, 94, 93, 6, 71, 95, 94, 6, 48, 72, 95, 6, 73, 97, 96, 6, 74, 98, 97, 6, 75, 99, 98, 6, 76, 100, 99, 6, 77, 101, 100, 6, 78, 102, 101, 6, 79, 103, 102, 6, 80, 104, 103, 6, 81, 105, 104, 6, 82, 106, 105, 6, 83, 107, 106, 6, 84, 108, 107, 6, 84, 85, 109, 6, 85, 86, 110, 6, 86, 87, 111, 6, 87, 88, 112, 6, 88, 89, 113, 6, 89, 90, 114, 6, 90, 91, 115, 6, 91, 92, 116, 6, 92, 93, 117, 6, 93, 94, 118, 6, 94, 95, 119, 6, 95, 72, 96, 6, 96, 97, 121, 6, 97, 98, 122, 6, 98, 99, 123, 6, 99, 100, 124, 6, 101, 125, 124, 6, 102, 126, 125, 6, 103, 127, 126, 6, 104, 128, 127, 6, 105, 129, 128, 6, 106, 130, 129, 6, 107, 131, 130, 6, 108, 132, 131, 6, 108, 109, 133, 6, 109, 110, 134, 6, 110, 111, 135, 6, 111, 112, 136, 6, 112, 113, 137, 6, 113, 114, 138, 6, 114, 115, 139, 6, 115, 116, 140, 6, 117, 141, 140, 6, 118, 142, 141, 6, 119, 143, 142, 6, 96, 120, 143, 6, 121, 145, 144, 6, 122, 146, 145, 6, 123, 147, 146, 6, 124, 148, 147, 6, 125, 149, 148, 6, 126, 150, 149, 6, 126, 127, 151, 6, 127, 128, 152, 6, 128, 129, 153, 6, 129, 130, 154, 6, 130, 131, 155, 6, 131, 132, 156, 6, 133, 157, 156, 6, 134, 158, 157, 6, 135, 159, 158, 6, 136, 160, 159, 6, 137, 161, 160, 6, 138, 162, 161, 6, 138, 139, 163, 6, 139, 140, 164, 6, 140, 141, 165, 6, 141, 142, 166, 6, 142, 143, 167, 6, 143, 120, 144, 6, 145, 169, 168, 6, 146, 170, 169, 6, 147, 171, 170, 6, 147, 148, 172, 6, 148, 149, 173, 6, 149, 150, 174, 6, 150, 151, 175, 6, 151, 152, 176, 6, 152, 153, 177, 6, 153, 154, 178, 6, 154, 155, 179, 6, 155, 156, 180, 6, 157, 181, 180, 6, 158, 182, 181, 6, 159, 183, 182, 6, 160, 184, 183, 6, 161, 185, 184, 6, 162, 186, 185, 6, 163, 187, 186, 6, 164, 188, 187, 6, 165, 189, 188, 6, 165, 166, 190, 6, 166, 167, 191, 6, 167, 144, 168, 6, 0, 23, 13, 6, 23, 22, 14, 6, 22, 21, 15, 6, 21, 20, 16, 6, 20, 19, 17, 6, 19, 18, 17, 6, 17, 16, 20, 6, 16, 15, 21, 6, 15, 14, 22, 6, 14, 13, 23, 6, 13, 12, 0, 6, 12, 11, 0, 6, 11, 10, 1, 6, 0, 11, 1, 6, 10, 9, 2, 6, 9, 8, 3, 6, 2, 9, 3, 6, 8, 7, 4, 6, 7, 6, 5, 6, 4, 7, 5, 6, 4, 3, 8, 6, 191, 168, 169, 6, 169, 170, 191, 6, 170, 171, 190, 6, 191, 170, 190, 6, 171, 172, 188, 6, 172, 173, 187, 6, 173, 174, 187, 6, 174, 175, 186, 6, 187, 174, 186, 6, 175, 176, 184, 6, 176, 177, 183, 6, 177, 178, 183, 6, 178, 179, 182, 6, 183, 178, 182, 6, 179, 180, 181, 6, 181, 182, 179, 6, 183, 184, 176, 6, 184, 185, 175, 6, 185, 186, 175, 6, 187, 188, 172, 6, 188, 189, 171, 6, 193, 200, 199, 6, 194, 201, 200, 6, 194, 195, 202, 6, 195, 196, 203, 6, 196, 197, 204, 6, 197, 198, 205, 6, 192, 199, 205, 6, 200, 207, 206, 6, 201, 208, 207, 6, 201, 202, 209, 6, 202, 203, 210, 6, 203, 204, 211, 6, 204, 205, 212, 6, 199, 206, 212, 6, 207, 214, 213, 6, 208, 215, 214, 6, 209, 216, 215, 6, 209, 210, 217, 6, 210, 211, 218, 6, 211, 212, 219, 6, 212, 206, 213, 6, 214, 221, 220, 6, 215, 222, 221, 6, 216, 223, 222, 6, 217, 224, 223, 6, 217, 218, 225, 6, 218, 219, 226, 6, 219, 213, 220, 6, 192, 198, 193, 6, 198, 197, 193, 6, 197, 196, 195, 6, 195, 194, 197, 6, 226, 220, 224, 6, 220, 221, 223, 6, 221, 222, 223, 6, 223, 224, 220, 6, 228, 235, 234, 6, 229, 236, 235, 6, 229, 230, 237, 6, 230, 231, 238, 6, 231, 232, 239, 6, 232, 233, 240, 6, 227, 234, 240, 6, 235, 242, 241, 6, 236, 243, 242, 6, 237, 244, 243, 6, 237, 238, 245, 6, 238, 239, 246, 6, 239, 240, 247, 6, 240, 234, 241, 6, 242, 249, 248, 6, 243, 250, 249, 6, 244, 251, 250, 6, 245, 252, 251, 6, 245, 246, 253, 6, 246, 247, 254, 6, 247, 241, 248, 6, 249, 256, 255, 6, 250, 257, 256, 6, 251, 258, 257, 6, 252, 259, 258, 6, 252, 253, 260, 6, 253, 254, 261, 6, 254, 248, 255, 6, 227, 233, 228, 6, 233, 232, 228, 6, 232, 231, 230, 6, 230, 229, 232, 6, 261, 255, 259, 6, 255, 256, 258, 6, 256, 257, 258, 6, 258, 259, 255, 6, 263, 270, 269, 6, 264, 271, 270, 6, 264, 265, 272, 6, 265, 266, 273, 6, 266, 267, 274, 6, 267, 268, 275, 6, 262, 269, 275, 6, 269, 270, 277, 6, 271, 278, 277, 6, 272, 279, 278, 6, 273, 280, 279, 6, 273, 274, 281, 6, 274, 275, 282, 6, 275, 269, 276, 6, 277, 284, 283, 6, 278, 285, 284, 6, 279, 286, 285, 6, 280, 287, 286, 6, 280, 281, 288, 6, 281, 282, 289, 6, 282, 276, 283, 6, 283, 284, 291, 6, 285, 292, 291, 6, 286, 293, 292, 6, 287, 294, 293, 6, 287, 288, 295, 6, 288, 289, 296, 6, 289, 283, 290, 6, 262, 268, 263, 6, 268, 267, 263, 6, 267, 266, 265, 6, 265, 264, 267, 6, 296, 290, 294, 6, 290, 291, 293, 6, 291, 292, 293, 6, 293, 294, 290, 6, 298, 305, 304, 6, 299, 306, 305, 6, 299, 300, 307, 6, 300, 301, 308, 6, 301, 302, 309, 6, 302, 303, 310, 6, 297, 304, 310, 6, 304, 305, 312, 6, 306, 313, 312, 6, 307, 314, 313, 6, 308, 315, 314, 6, 309, 316, 315, 6, 309, 310, 317, 6, 310, 304, 311, 6, 311, 312, 319, 6, 313, 320, 319, 6, 314, 321, 320, 6, 315, 322, 321, 6, 315, 316, 323, 6, 316, 317, 324, 6, 317, 311, 318, 6, 318, 319, 326, 6, 320, 327, 326, 6, 321, 328, 327, 6, 322, 329, 328, 6, 322, 323, 330, 6, 323, 324, 331, 6, 324, 318, 325, 6, 297, 303, 298, 6, 303, 302, 298, 6, 302, 301, 300, 6, 300, 299, 302, 6, 331, 325, 329, 6, 325, 326, 328, 6, 326, 327, 328, 6, 328, 329, 325, 6, 333, 340, 339, 6, 334, 341, 340, 6, 334, 335, 342, 6, 335, 336, 343, 6, 336, 337, 344, 6, 337, 338, 345, 6, 332, 339, 345, 6, 339, 340, 347, 6, 341, 348, 347, 6, 342, 349, 348, 6, 343, 350, 349, 6, 344, 351, 350, 6, 344, 345, 352, 6, 345, 339, 346, 6, 346, 347, 354, 6, 348, 355, 354, 6, 349, 356, 355, 6, 350, 357, 356, 6, 350, 351, 358, 6, 351, 352, 359, 6, 352, 346, 353, 6, 353, 354, 361, 6, 355, 362, 361, 6, 356, 363, 362, 6, 357, 364, 363, 6, 357, 358, 365, 6, 358, 359, 366, 6, 359, 353, 360, 6, 332, 338, 333, 6, 338, 337, 333, 6, 337, 336, 335, 6, 335, 334, 337, 6, 366, 360, 364, 6, 360, 361, 363, 6, 361, 362, 363, 6, 363, 364, 360, 6, 368, 375, 374, 6, 369, 376, 375, 6, 369, 370, 377, 6, 370, 371, 378, 6, 371, 372, 379, 6, 372, 373, 380, 6, 367, 374, 380, 6, 374, 375, 382, 6, 375, 376, 383, 6, 377, 384, 383, 6, 378, 385, 384, 6, 379, 386, 385, 6, 379, 380, 387, 6, 380, 374, 381, 6, 381, 382, 389, 6, 383, 390, 389, 6, 384, 391, 390, 6, 385, 392, 391, 6, 386, 393, 392, 6, 386, 387, 394, 6, 387, 381, 388, 6, 388, 389, 396, 6, 390, 397, 396, 6, 391, 398, 397, 6, 392, 399, 398, 6, 393, 400, 399, 6, 393, 394, 401, 6, 394, 388, 395, 6, 367, 373, 368, 6, 373, 372, 368, 6, 372, 371, 370, 6, 370, 369, 372, 6, 401, 395, 399, 6, 395, 396, 398, 6, 396, 397, 398, 6, 398, 399, 395, 6, 402, 403, 410, 6, 403, 404, 411, 6, 404, 405, 412, 6, 406, 413, 412, 6, 407, 414, 413, 6, 408, 415, 414, 6, 402, 409, 415, 6, 409, 410, 417, 6, 410, 411, 418, 6, 411, 412, 419, 6, 413, 420, 419, 6, 414, 421, 420, 6, 415, 422, 421, 6, 409, 416, 422, 6, 416, 417, 424, 6, 417, 418, 425, 6, 418, 419, 426, 6, 420, 427, 426, 6, 421, 428, 427, 6, 422, 429, 428, 6, 416, 423, 429, 6, 423, 424, 431, 6, 424, 425, 432, 6, 426, 433, 432, 6, 427, 434, 433, 6, 428, 435, 434, 6, 428, 429, 436, 6, 429, 423, 430, 6, 430, 431, 438, 6, 432, 439, 438, 6, 433, 440, 439, 6, 434, 441, 440, 6, 435, 442, 441, 6, 435, 436, 443, 6, 436, 430, 437, 6, 437, 438, 445, 6, 439, 446, 445, 6, 440, 447, 446, 6, 441, 448, 447, 6, 442, 449, 448, 6, 442, 443, 450, 6, 443, 437, 444, 6, 402, 408, 403, 6, 408, 407, 403, 6, 407, 406, 405, 6, 405, 404, 407, 6, 450, 444, 448, 6, 444, 445, 447, 6, 445, 446, 447, 6, 447, 448, 444, 6, 451, 452, 459, 6, 452, 453, 460, 6, 453, 454, 461, 6, 454, 455, 462, 6, 456, 463, 462, 6, 457, 464, 463, 6, 451, 458, 464, 6, 458, 459, 466, 6, 459, 460, 467, 6, 460, 461, 468, 6, 462, 469, 468, 6, 463, 470, 469, 6, 464, 471, 470, 6, 464, 458, 465, 6, 465, 466, 473, 6, 466, 467, 474, 6, 467, 468, 475, 6, 469, 476, 475, 6, 470, 477, 476, 6, 471, 478, 477, 6, 471, 465, 472, 6, 472, 473, 480, 6, 473, 474, 481, 6, 474, 475, 482, 6, 476, 483, 482, 6, 477, 484, 483, 6, 478, 485, 484, 6, 478, 472, 479, 6, 479, 480, 487, 6, 480, 481, 488, 6, 482, 489, 488, 6, 483, 490, 489, 6, 484, 491, 490, 6, 484, 485, 492, 6, 485, 479, 486, 6, 486, 487, 494, 6, 487, 488, 495, 6, 489, 496, 495, 6, 490, 497, 496, 6, 491, 498, 497, 6, 491, 492, 499, 6, 492, 486, 493, 6, 451, 457, 452, 6, 457, 456, 452, 6, 456, 455, 454, 6, 454, 453, 456, 6, 499, 493, 497, 6, 493, 494, 496, 6, 494, 495, 496, 6, 496, 497, 493, 6, 500, 501, 508, 6, 501, 502, 509, 6, 502, 503, 510, 6, 504, 511, 510, 6, 505, 512, 511, 6, 506, 513, 512, 6, 500, 507, 513, 6, 507, 508, 515, 6, 508, 509, 516, 6, 509, 510, 517, 6, 511, 518, 517, 6, 512, 519, 518, 6, 513, 520, 519, 6, 507, 514, 520, 6, 514, 515, 522, 6, 515, 516, 523, 6, 516, 517, 524, 6, 518, 525, 524, 6, 519, 526, 525, 6, 520, 527, 526, 6, 520, 514, 521, 6, 521, 522, 529, 6, 522, 523, 530, 6, 523, 524, 531, 6, 524, 525, 532, 6, 526, 533, 532, 6, 527, 534, 533, 6, 521, 528, 534, 6, 528, 529, 536, 6, 529, 530, 537, 6, 531, 538, 537, 6, 532, 539, 538, 6, 533, 540, 539, 6, 534, 541, 540, 6, 534, 528, 535, 6, 535, 536, 543, 6, 536, 537, 544, 6, 538, 545, 544, 6, 539, 546, 545, 6, 540, 547, 546, 6, 540, 541, 548, 6, 541, 535, 542, 6, 500, 506, 501, 6, 506, 505, 501, 6, 505, 504, 503, 6, 503, 502, 505, 6, 548, 542, 546, 6, 542, 543, 545, 6, 543, 544, 545, 6, 545, 546, 542, 6, 549, 550, 557, 6, 550, 551, 558, 6, 551, 552, 559, 6, 552, 553, 560, 6, 554, 561, 560, 6, 555, 562, 561, 6, 549, 556, 562, 6, 556, 557, 564, 6, 557, 558, 565, 6, 558, 559, 566, 6, 560, 567, 566, 6, 561, 568, 567, 6, 562, 569, 568, 6, 562, 556, 563, 6, 563, 564, 571, 6, 564, 565, 572, 6, 565, 566, 573, 6, 567, 574, 573, 6, 568, 575, 574, 6, 569, 576, 575, 6, 569, 563, 570, 6, 571, 578, 577, 6, 571, 572, 579, 6, 572, 573, 580, 6, 573, 574, 581, 6, 575, 582, 581, 6, 576, 583, 582, 6, 570, 577, 583, 6, 577, 578, 585, 6, 578, 579, 586, 6, 580, 587, 586, 6, 581, 588, 587, 6, 582, 589, 588, 6, 583, 590, 589, 6, 583, 577, 584, 6, 584, 585, 592, 6, 585, 586, 593, 6, 587, 594, 593, 6, 588, 595, 594, 6, 589, 596, 595, 6, 590, 597, 596, 6, 590, 584, 591, 6, 549, 555, 550, 6, 555, 554, 550, 6, 554, 553, 552, 6, 552, 551, 554, 6, 597, 591, 595, 6, 591, 592, 594, 6, 592, 593, 594, 6, 594, 595, 591, 6, 598, 599, 606, 6, 599, 600, 607, 6, 600, 601, 608, 6, 602, 609, 608, 6, 603, 610, 609, 6, 604, 611, 610, 6, 598, 605, 611, 6, 605, 606, 613, 6, 606, 607, 614, 6, 607, 608, 615, 6, 609, 616, 615, 6, 610, 617, 616, 6, 611, 618, 617, 6, 605, 612, 618, 6, 612, 613, 620, 6, 613, 614, 621, 6, 614, 615, 622, 6, 616, 623, 622, 6, 617, 624, 623, 6, 618, 625, 624, 6, 618, 612, 619, 6, 620, 627, 626, 6, 620, 621, 628, 6, 621, 622, 629, 6, 622, 623, 630, 6, 624, 631, 630, 6, 625, 632, 631, 6, 619, 626, 632, 6, 626, 627, 634, 6, 627, 628, 635, 6, 628, 629, 636, 6, 630, 637, 636, 6, 631, 638, 637, 6, 632, 639, 638, 6, 632, 626, 633, 6, 633, 634, 641, 6, 634, 635, 642, 6, 636, 643, 642, 6, 637, 644, 643, 6, 638, 645, 644, 6, 639, 646, 645, 6, 639, 633, 640, 6, 598, 604, 599, 6, 604, 603, 599, 6, 603, 602, 601, 6, 601, 600, 603, 6, 646, 640, 644, 6, 640, 641, 643, 6, 641, 642, 643, 6, 643, 644, 640, 6, 648, 655, 654, 6, 648, 649, 656, 6, 649, 650, 657, 6, 650, 651, 658, 6, 652, 659, 658, 6, 653, 660, 659, 6, 647, 654, 660, 6, 654, 655, 662, 6, 655, 656, 663, 6, 656, 657, 664, 6, 658, 665, 664, 6, 659, 666, 665, 6, 660, 667, 666, 6, 660, 654, 661, 6, 661, 662, 669, 6, 662, 663, 670, 6, 663, 664, 671, 6, 665, 672, 671, 6, 666, 673, 672, 6, 667, 674, 673, 6, 667, 661, 668, 6, 669, 676, 675, 6, 669, 670, 677, 6, 670, 671, 678, 6, 671, 672, 679, 6, 673, 680, 679, 6, 674, 681, 680, 6, 668, 675, 681, 6, 675, 676, 683, 6, 676, 677, 684, 6, 677, 678, 685, 6, 679, 686, 685, 6, 680, 687, 686, 6, 681, 688, 687, 6, 681, 675, 682, 6, 682, 683, 690, 6, 683, 684, 691, 6, 684, 685, 692, 6, 686, 693, 692, 6, 687, 694, 693, 6, 688, 695, 694, 6, 688, 682, 689, 6, 647, 653, 648, 6, 653, 652, 648, 6, 652, 651, 650, 6, 650, 649, 652, 6, 695, 689, 693, 6, 689, 690, 692, 6, 690, 691, 692, 6, 692, 693, 689, 6, 696, 697, 704, 6, 697, 698, 705, 6, 698, 699, 706, 6, 699, 700, 707, 6, 701, 708, 707, 6, 702, 709, 708, 6, 696, 703, 709, 6, 703, 704, 711, 6, 704, 705, 712, 6, 705, 706, 713, 6, 706, 707, 714, 6, 708, 715, 714, 6, 709, 716, 715, 6, 703, 710, 716, 6, 710, 711, 718, 6, 711, 712, 719, 6, 712, 713, 720, 6, 714, 721, 720, 6, 715, 722, 721, 6, 716, 723, 722, 6, 716, 710, 717, 6, 718, 725, 724, 6, 718, 719, 726, 6, 719, 720, 727, 6, 720, 721, 728, 6, 722, 729, 728, 6, 723, 730, 729, 6, 717, 724, 730, 6, 724, 725, 732, 6, 725, 726, 733, 6, 726, 727, 734, 6, 728, 735, 734, 6, 729, 736, 735, 6, 730, 737, 736, 6, 724, 731, 737, 6, 731, 732, 739, 6, 732, 733, 740, 6, 733, 734, 741, 6, 735, 742, 741, 6, 736, 743, 742, 6, 737, 744, 743, 6, 737, 731, 738, 6, 696, 702, 697, 6, 702, 701, 697, 6, 701, 700, 699, 6, 699, 698, 701, 6, 744, 738, 742, 6, 738, 739, 741, 6, 739, 740, 741, 6, 741, 742, 738, 6, 746, 753, 752, 6, 746, 747, 754, 6, 747, 748, 755, 6, 748, 749, 756, 6, 750, 757, 756, 6, 751, 758, 757, 6, 745, 752, 758, 6, 752, 753, 760, 6, 753, 754, 761, 6, 754, 755, 762, 6, 756, 763, 762, 6, 757, 764, 763, 6, 758, 765, 764, 6, 758, 752, 759, 6, 759, 760, 767, 6, 760, 761, 768, 6, 761, 762, 769, 6, 763, 770, 769, 6, 764, 771, 770, 6, 765, 772, 771, 6, 759, 766, 772, 6, 767, 774, 773, 6, 767, 768, 775, 6, 768, 769, 776, 6, 769, 770, 777, 6, 771, 778, 777, 6, 772, 779, 778, 6, 766, 773, 779, 6, 773, 774, 781, 6, 774, 775, 782, 6, 775, 776, 783, 6, 777, 784, 783, 6, 778, 785, 784, 6, 779, 786, 785, 6, 773, 780, 786, 6, 780, 781, 788, 6, 781, 782, 789, 6, 782, 783, 790, 6, 784, 791, 790, 6, 785, 792, 791, 6, 786, 793, 792, 6, 780, 787, 793, 6, 745, 751, 746, 6, 751, 750, 746, 6, 750, 749, 748, 6, 748, 747, 750, 6, 793, 787, 791, 6, 787, 788, 790, 6, 788, 789, 790, 6, 790, 791, 787, 6, 794, 795, 802, 6, 795, 796, 803, 6, 796, 797, 804, 6, 797, 798, 805, 6, 799, 806, 805, 6, 800, 807, 806, 6, 794, 801, 807, 6, 801, 802, 809, 6, 802, 803, 810, 6, 803, 804, 811, 6, 804, 805, 812, 6, 806, 813, 812, 6, 807, 814, 813, 6, 801, 808, 814, 6, 808, 809, 816, 6, 809, 810, 817, 6, 810, 811, 818, 6, 812, 819, 818, 6, 813, 820, 819, 6, 814, 821, 820, 6, 808, 815, 821, 6, 816, 823, 822, 6, 816, 817, 824, 6, 817, 818, 825, 6, 818, 819, 826, 6, 820, 827, 826, 6, 821, 828, 827, 6, 815, 822, 828, 6, 822, 823, 830, 6, 823, 824, 831, 6, 824, 825, 832, 6, 825, 826, 833, 6, 827, 834, 833, 6, 828, 835, 834, 6, 822, 829, 835, 6, 829, 830, 837, 6, 830, 831, 838, 6, 831, 832, 839, 6, 833, 840, 839, 6, 834, 841, 840, 6, 835, 842, 841, 6, 829, 836, 842, 6, 794, 800, 795, 6, 800, 799, 795, 6, 799, 798, 797, 6, 797, 796, 799, 6, 842, 836, 840, 6, 836, 837, 839, 6, 837, 838, 839, 6, 839, 840, 836, 6, 844, 851, 850, 6, 844, 845, 852, 6, 845, 846, 853, 6, 846, 847, 854, 6, 848, 855, 854, 6, 849, 856, 855, 6, 843, 850, 856, 6, 850, 851, 858, 6, 851, 852, 859, 6, 852, 853, 860, 6, 854, 861, 860, 6, 855, 862, 861, 6, 856, 863, 862, 6, 850, 857, 863, 6, 857, 858, 865, 6, 858, 859, 866, 6, 859, 860, 867, 6, 860, 861, 868, 6, 862, 869, 868, 6, 863, 870, 869, 6, 857, 864, 870, 6, 865, 872, 871, 6, 865, 866, 873, 6, 866, 867, 874, 6, 867, 868, 875, 6, 869, 876, 875, 6, 870, 877, 876, 6, 864, 871, 877, 6, 871, 872, 879, 6, 872, 873, 880, 6, 873, 874, 881, 6, 874, 875, 882, 6, 876, 883, 882, 6, 877, 884, 883, 6, 871, 878, 884, 6, 878, 879, 886, 6, 879, 880, 887, 6, 880, 881, 888, 6, 881, 882, 889, 6, 883, 890, 889, 6, 884, 891, 890, 6, 878, 885, 891, 6, 843, 849, 844, 6, 849, 848, 844, 6, 848, 847, 846, 6, 846, 845, 848, 6, 891, 885, 889, 6, 885, 886, 888, 6, 886, 887, 888, 6, 888, 889, 885, 6, 893, 900, 899, 6, 893, 894, 901, 6, 894, 895, 902, 6, 895, 896, 903, 6, 897, 904, 903, 6, 898, 905, 904, 6, 892, 899, 905, 6, 900, 907, 906, 6, 900, 901, 908, 6, 901, 902, 909, 6, 902, 903, 910, 6, 904, 911, 910, 6, 905, 912, 911, 6, 899, 906, 912, 6, 907, 914, 913, 6, 907, 908, 915, 6, 908, 909, 916, 6, 909, 910, 917, 6, 911, 918, 917, 6, 912, 919, 918, 6, 906, 913, 919, 6, 913, 914, 921, 6, 914, 915, 922, 6, 915, 916, 923, 6, 916, 917, 924, 6, 918, 925, 924, 6, 919, 926, 925, 6, 913, 920, 926, 6, 920, 921, 928, 6, 921, 922, 929, 6, 922, 923, 930, 6, 923, 924, 931, 6, 925, 932, 931, 6, 926, 933, 932, 6, 920, 927, 933, 6, 927, 928, 935, 6, 928, 929, 936, 6, 929, 930, 937, 6, 930, 931, 938, 6, 932, 939, 938, 6, 933, 940, 939, 6, 927, 934, 940, 6, 892, 898, 893, 6, 898, 897, 893, 6, 897, 896, 895, 6, 895, 894, 897, 6, 940, 934, 938, 6, 934, 935, 937, 6, 935, 936, 937, 6, 937, 938, 934, 6, 942, 949, 948, 6, 942, 943, 950, 6, 943, 944, 951, 6, 944, 945, 952, 6, 945, 946, 953, 6, 947, 954, 953, 6, 941, 948, 954, 6, 948, 949, 956, 6, 949, 950, 957, 6, 950, 951, 958, 6, 951, 952, 959, 6, 953, 960, 959, 6, 954, 961, 960, 6, 948, 955, 961, 6, 956, 963, 962, 6, 956, 957, 964, 6, 957, 958, 965, 6, 958, 959, 966, 6, 960, 967, 966, 6, 961, 968, 967, 6, 955, 962, 968, 6, 963, 970, 969, 6, 963, 964, 971, 6, 964, 965, 972, 6, 965, 966, 973, 6, 967, 974, 973, 6, 968, 975, 974, 6, 962, 969, 975, 6, 970, 977, 976, 6, 970, 971, 978, 6, 971, 972, 979, 6, 972, 973, 980, 6, 974, 981, 980, 6, 975, 982, 981, 6, 969, 976, 982, 6, 977, 984, 983, 6, 977, 978, 985, 6, 978, 979, 986, 6, 979, 980, 987, 6, 981, 988, 987, 6, 982, 989, 988, 6, 976, 983, 989, 6, 941, 947, 942, 6, 947, 946, 942, 6, 946, 945, 944, 6, 944, 943, 946, 6, 989, 983, 987, 6, 983, 984, 986, 6, 984, 985, 986, 6, 986, 987, 983, 6, 991, 998, 997, 6, 991, 992, 999, 6, 992, 993, 1e3, 6, 993, 994, 1001, 6, 995, 1002, 1001, 6, 996, 1003, 1002, 6, 990, 997, 1003, 6, 998, 1005, 1004, 6, 998, 999, 1006, 6, 999, 1e3, 1007, 6, 1e3, 1001, 1008, 6, 1002, 1009, 1008, 6, 1003, 1010, 1009, 6, 997, 1004, 1010, 6, 1005, 1012, 1011, 6, 1005, 1006, 1013, 6, 1006, 1007, 1014, 6, 1007, 1008, 1015, 6, 1009, 1016, 1015, 6, 1010, 1017, 1016, 6, 1004, 1011, 1017, 6, 1012, 1019, 1018, 6, 1012, 1013, 1020, 6, 1013, 1014, 1021, 6, 1014, 1015, 1022, 6, 1016, 1023, 1022, 6, 1017, 1024, 1023, 6, 1011, 1018, 1024, 6, 1019, 1026, 1025, 6, 1019, 1020, 1027, 6, 1020, 1021, 1028, 6, 1021, 1022, 1029, 6, 1023, 1030, 1029, 6, 1024, 1031, 1030, 6, 1018, 1025, 1031, 6, 1026, 1033, 1032, 6, 1026, 1027, 1034, 6, 1027, 1028, 1035, 6, 1028, 1029, 1036, 6, 1029, 1030, 1037, 6, 1031, 1038, 1037, 6, 1025, 1032, 1038, 6, 990, 996, 991, 6, 996, 995, 991, 6, 995, 994, 993, 6, 993, 992, 995, 6, 1038, 1032, 1036, 6, 1032, 1033, 1035, 6, 1033, 1034, 1035, 6, 1035, 1036, 1032, 6, 1040, 1047, 1046, 6, 1040, 1041, 1048, 6, 1041, 1042, 1049, 6, 1042, 1043, 1050, 6, 1043, 1044, 1051, 6, 1045, 1052, 1051, 6, 1039, 1046, 1052, 6, 1046, 1047, 1054, 6, 1047, 1048, 1055, 6, 1048, 1049, 1056, 6, 1049, 1050, 1057, 6, 1051, 1058, 1057, 6, 1052, 1059, 1058, 6, 1046, 1053, 1059, 6, 1054, 1061, 1060, 6, 1054, 1055, 1062, 6, 1055, 1056, 1063, 6, 1056, 1057, 1064, 6, 1058, 1065, 1064, 6, 1059, 1066, 1065, 6, 1053, 1060, 1066, 6, 1061, 1068, 1067, 6, 1061, 1062, 1069, 6, 1062, 1063, 1070, 6, 1063, 1064, 1071, 6, 1065, 1072, 1071, 6, 1066, 1073, 1072, 6, 1060, 1067, 1073, 6, 1068, 1075, 1074, 6, 1068, 1069, 1076, 6, 1069, 1070, 1077, 6, 1070, 1071, 1078, 6, 1071, 1072, 1079, 6, 1073, 1080, 1079, 6, 1067, 1074, 1080, 6, 1075, 1082, 1081, 6, 1075, 1076, 1083, 6, 1076, 1077, 1084, 6, 1077, 1078, 1085, 6, 1078, 1079, 1086, 6, 1080, 1087, 1086, 6, 1074, 1081, 1087, 6, 1039, 1045, 1040, 6, 1045, 1044, 1040, 6, 1044, 1043, 1042, 6, 1042, 1041, 1044, 6, 1087, 1081, 1085, 6, 1081, 1082, 1084, 6, 1082, 1083, 1084, 6, 1084, 1085, 1081, 6, 1089, 1096, 1095, 6, 1089, 1090, 1097, 6, 1090, 1091, 1098, 6, 1091, 1092, 1099, 6, 1093, 1100, 1099, 6, 1094, 1101, 1100, 6, 1088, 1095, 1101, 6, 1096, 1103, 1102, 6, 1096, 1097, 1104, 6, 1097, 1098, 1105, 6, 1098, 1099, 1106, 6, 1100, 1107, 1106, 6, 1101, 1108, 1107, 6, 1095, 1102, 1108, 6, 1103, 1110, 1109, 6, 1103, 1104, 1111, 6, 1104, 1105, 1112, 6, 1105, 1106, 1113, 6, 1107, 1114, 1113, 6, 1108, 1115, 1114, 6, 1102, 1109, 1115, 6, 1110, 1117, 1116, 6, 1110, 1111, 1118, 6, 1111, 1112, 1119, 6, 1112, 1113, 1120, 6, 1113, 1114, 1121, 6, 1115, 1122, 1121, 6, 1109, 1116, 1122, 6, 1117, 1124, 1123, 6, 1117, 1118, 1125, 6, 1118, 1119, 1126, 6, 1119, 1120, 1127, 6, 1120, 1121, 1128, 6, 1122, 1129, 1128, 6, 1116, 1123, 1129, 6, 1124, 1131, 1130, 6, 1125, 1132, 1131, 6, 1125, 1126, 1133, 6, 1126, 1127, 1134, 6, 1127, 1128, 1135, 6, 1129, 1136, 1135, 6, 1123, 1130, 1136, 6, 1088, 1094, 1089, 6, 1094, 1093, 1089, 6, 1093, 1092, 1091, 6, 1091, 1090, 1093, 6, 1136, 1130, 1134, 6, 1130, 1131, 1133, 6, 1131, 1132, 1133, 6, 1133, 1134, 1130, 6, 1138, 1145, 1144, 6, 1138, 1139, 1146, 6, 1139, 1140, 1147, 6, 1140, 1141, 1148, 6, 1141, 1142, 1149, 6, 1143, 1150, 1149, 6, 1137, 1144, 1150, 6, 1145, 1152, 1151, 6, 1145, 1146, 1153, 6, 1146, 1147, 1154, 6, 1147, 1148, 1155, 6, 1149, 1156, 1155, 6, 1150, 1157, 1156, 6, 1144, 1151, 1157, 6, 1152, 1159, 1158, 6, 1152, 1153, 1160, 6, 1153, 1154, 1161, 6, 1154, 1155, 1162, 6, 1156, 1163, 1162, 6, 1157, 1164, 1163, 6, 1151, 1158, 1164, 6, 1159, 1166, 1165, 6, 1160, 1167, 1166, 6, 1160, 1161, 1168, 6, 1161, 1162, 1169, 6, 1162, 1163, 1170, 6, 1164, 1171, 1170, 6, 1158, 1165, 1171, 6, 1166, 1173, 1172, 6, 1167, 1174, 1173, 6, 1167, 1168, 1175, 6, 1168, 1169, 1176, 6, 1169, 1170, 1177, 6, 1171, 1178, 1177, 6, 1165, 1172, 1178, 6, 1173, 1180, 1179, 6, 1174, 1181, 1180, 6, 1174, 1175, 1182, 6, 1175, 1176, 1183, 6, 1176, 1177, 1184, 6, 1178, 1185, 1184, 6, 1172, 1179, 1185, 6, 1137, 1143, 1138, 6, 1143, 1142, 1138, 6, 1142, 1141, 1140, 6, 1140, 1139, 1142, 6, 1185, 1179, 1183, 6, 1179, 1180, 1182, 6, 1180, 1181, 1182, 6, 1182, 1183, 1179, 6, 1187, 1194, 1193, 6, 1187, 1188, 1195, 6, 1188, 1189, 1196, 6, 1189, 1190, 1197, 6, 1190, 1191, 1198, 6, 1192, 1199, 1198, 6, 1186, 1193, 1199, 6, 1194, 1201, 1200, 6, 1194, 1195, 1202, 6, 1195, 1196, 1203, 6, 1196, 1197, 1204, 6, 1198, 1205, 1204, 6, 1199, 1206, 1205, 6, 1193, 1200, 1206, 6, 1200, 1201, 1208, 6, 1201, 1202, 1209, 6, 1202, 1203, 1210, 6, 1203, 1204, 1211, 6, 1205, 1212, 1211, 6, 1206, 1213, 1212, 6, 1200, 1207, 1213, 6, 1208, 1215, 1214, 6, 1209, 1216, 1215, 6, 1209, 1210, 1217, 6, 1210, 1211, 1218, 6, 1211, 1212, 1219, 6, 1213, 1220, 1219, 6, 1207, 1214, 1220, 6, 1215, 1222, 1221, 6, 1216, 1223, 1222, 6, 1216, 1217, 1224, 6, 1217, 1218, 1225, 6, 1218, 1219, 1226, 6, 1219, 1220, 1227, 6, 1214, 1221, 1227, 6, 1222, 1229, 1228, 6, 1223, 1230, 1229, 6, 1223, 1224, 1231, 6, 1224, 1225, 1232, 6, 1225, 1226, 1233, 6, 1226, 1227, 1234, 6, 1221, 1228, 1234, 6, 1186, 1192, 1187, 6, 1192, 1191, 1187, 6, 1191, 1190, 1189, 6, 1189, 1188, 1191, 6, 1234, 1228, 1232, 6, 1228, 1229, 1231, 6, 1229, 1230, 1231, 6, 1231, 1232, 1228, 6, 1236, 1243, 1242, 6, 1237, 1244, 1243, 6, 1237, 1238, 1245, 6, 1238, 1239, 1246, 6, 1239, 1240, 1247, 6, 1240, 1241, 1248, 6, 1235, 1242, 1248, 6, 1243, 1250, 1249, 6, 1244, 1251, 1250, 6, 1244, 1245, 1252, 6, 1245, 1246, 1253, 6, 1246, 1247, 1254, 6, 1248, 1255, 1254, 6, 1242, 1249, 1255, 6, 1250, 1257, 1256, 6, 1251, 1258, 1257, 6, 1251, 1252, 1259, 6, 1252, 1253, 1260, 6, 1253, 1254, 1261, 6, 1254, 1255, 1262, 6, 1249, 1256, 1262, 6, 1257, 1264, 1263, 6, 1258, 1265, 1264, 6, 1258, 1259, 1266, 6, 1259, 1260, 1267, 6, 1260, 1261, 1268, 6, 1261, 1262, 1269, 6, 1256, 1263, 1269, 6, 1235, 1241, 1236, 6, 1241, 1240, 1236, 6, 1240, 1239, 1238, 6, 1238, 1237, 1240, 6, 1269, 1263, 1267, 6, 1263, 1264, 1266, 6, 1264, 1265, 1266, 6, 1266, 1267, 1263, 6, 1271, 1278, 1277, 6, 1272, 1279, 1278, 6, 1273, 1280, 1279, 6, 1273, 1274, 1281, 6, 1274, 1275, 1282, 6, 1275, 1276, 1283, 6, 1270, 1277, 1283, 6, 1278, 1285, 1284, 6, 1279, 1286, 1285, 6, 1279, 1280, 1287, 6, 1280, 1281, 1288, 6, 1281, 1282, 1289, 6, 1283, 1290, 1289, 6, 1277, 1284, 1290, 6, 1285, 1292, 1291, 6, 1286, 1293, 1292, 6, 1287, 1294, 1293, 6, 1287, 1288, 1295, 6, 1288, 1289, 1296, 6, 1289, 1290, 1297, 6, 1284, 1291, 1297, 6, 1292, 1299, 1298, 6, 1293, 1300, 1299, 6, 1294, 1301, 1300, 6, 1294, 1295, 1302, 6, 1295, 1296, 1303, 6, 1296, 1297, 1304, 6, 1291, 1298, 1304, 6, 1270, 1276, 1271, 6, 1276, 1275, 1271, 6, 1275, 1274, 1273, 6, 1273, 1272, 1275, 6, 1304, 1298, 1302, 6, 1298, 1299, 1301, 6, 1299, 1300, 1301, 6, 1301, 1302, 1298, 6, 1306, 1313, 1312, 6, 1307, 1314, 1313, 6, 1308, 1315, 1314, 6, 1308, 1309, 1316, 6, 1309, 1310, 1317, 6, 1310, 1311, 1318, 6, 1305, 1312, 1318, 6, 1313, 1320, 1319, 6, 1314, 1321, 1320, 6, 1314, 1315, 1322, 6, 1315, 1316, 1323, 6, 1316, 1317, 1324, 6, 1318, 1325, 1324, 6, 1312, 1319, 1325, 6, 1320, 1327, 1326, 6, 1321, 1328, 1327, 6, 1322, 1329, 1328, 6, 1322, 1323, 1330, 6, 1323, 1324, 1331, 6, 1324, 1325, 1332, 6, 1319, 1326, 1332, 6, 1327, 1334, 1333, 6, 1328, 1335, 1334, 6, 1329, 1336, 1335, 6, 1329, 1330, 1337, 6, 1330, 1331, 1338, 6, 1331, 1332, 1339, 6, 1326, 1333, 1339, 6, 1305, 1311, 1306, 6, 1311, 1310, 1306, 6, 1310, 1309, 1308, 6, 1308, 1307, 1310, 6, 1339, 1333, 1337, 6, 1333, 1334, 1336, 6, 1334, 1335, 1336, 6, 1336, 1337, 1333, 6, 1341, 1348, 1347, 6, 1342, 1349, 1348, 6, 1343, 1350, 1349, 6, 1343, 1344, 1351, 6, 1344, 1345, 1352, 6, 1345, 1346, 1353, 6, 1340, 1347, 1353, 6, 1348, 1355, 1354, 6, 1349, 1356, 1355, 6, 1349, 1350, 1357, 6, 1350, 1351, 1358, 6, 1351, 1352, 1359, 6, 1352, 1353, 1360, 6, 1347, 1354, 1360, 6, 1355, 1362, 1361, 6, 1356, 1363, 1362, 6, 1357, 1364, 1363, 6, 1357, 1358, 1365, 6, 1358, 1359, 1366, 6, 1359, 1360, 1367, 6, 1354, 1361, 1367, 6, 1362, 1369, 1368, 6, 1363, 1370, 1369, 6, 1364, 1371, 1370, 6, 1364, 1365, 1372, 6, 1365, 1366, 1373, 6, 1366, 1367, 1374, 6, 1367, 1361, 1368, 6, 1340, 1346, 1341, 6, 1346, 1345, 1341, 6, 1345, 1344, 1343, 6, 1343, 1342, 1345, 6, 1374, 1368, 1372, 6, 1368, 1369, 1371, 6, 1369, 1370, 1371, 6, 1371, 1372, 1368, 6, 1376, 1383, 1382, 6, 1377, 1384, 1383, 6, 1377, 1378, 1385, 6, 1378, 1379, 1386, 6, 1379, 1380, 1387, 6, 1380, 1381, 1388, 6, 1375, 1382, 1388, 6, 1383, 1390, 1389, 6, 1384, 1391, 1390, 6, 1384, 1385, 1392, 6, 1385, 1386, 1393, 6, 1386, 1387, 1394, 6, 1387, 1388, 1395, 6, 1382, 1389, 1395, 6, 1390, 1397, 1396, 6, 1391, 1398, 1397, 6, 1392, 1399, 1398, 6, 1392, 1393, 1400, 6, 1393, 1394, 1401, 6, 1394, 1395, 1402, 6, 1395, 1389, 1396, 6, 1397, 1404, 1403, 6, 1398, 1405, 1404, 6, 1399, 1406, 1405, 6, 1399, 1400, 1407, 6, 1400, 1401, 1408, 6, 1401, 1402, 1409, 6, 1402, 1396, 1403, 6, 1375, 1381, 1376, 6, 1381, 1380, 1376, 6, 1380, 1379, 1378, 6, 1378, 1377, 1380, 6, 1409, 1403, 1407, 6, 1403, 1404, 1406, 6, 1404, 1405, 1406, 6, 1406, 1407, 1403, 6]], "body2": [[0, 0, 8, 4.21, 0, 7.39, 7.78, 0, 5.66, 10.16, 0, 3.06, 11, 0, 0, 10.16, 0, -3.06, 7.78, 0, -5.66, 4.21, 0, -7.39, 0, 0, -8, -4.21, 0, -7.39, -7.78, 0, -5.66, -10.16, 0, -3.06, -11, 0, -0, -10.16, 0, 3.06, -7.78, 0, 5.66, -4.21, 0, 7.39, 0, 10, 7, 3.44, 10, 6.47, 6.36, 10, 4.95, 8.31, 10, 2.68, 9, 10, 0, 8.31, 10, -2.68, 6.36, 10, -4.95, 3.44, 10, -6.47, 0, 10, -7, -3.44, 10, -6.47, -6.36, 10, -4.95, -8.31, 10, -2.68, -9, 10, -0, -8.31, 10, 2.68, -6.36, 10, 4.95, -3.44, 10, 6.47, 0, 21, 7.8, 6.12, 21, 7.21, 11.31, 21, 5.52, 14.78, 21, 2.98, 16, 21, 0, 14.78, 21, -2.98, 11.31, 21, -5.52, 6.12, 21, -7.21, 0, 21, -7.8, -6.12, 21, -7.21, -11.31, 21, -5.52, -14.78, 21, -2.98, -16, 21, -0, -14.78, 21, 2.98, -11.31, 21, 5.52, -6.12, 21, 7.21, 0, 31, 8.3, 6.89, 31, 7.67, 12.73, 31, 5.87, 16.63, 31, 3.18, 18, 31, 0, 16.63, 31, -3.18, 12.73, 31, -5.87, 6.89, 31, -7.67, 0, 31, -8.3, -6.89, 31, -7.67, -12.73, 31, -5.87, -16.63, 31, -3.18, -18, 31, -0, -16.63, 31, 3.18, -12.73, 31, 5.87, -6.89, 31, 7.67, 0, 38, 6, 5.36, 38, 5.54, 9.9, 38, 4.24, 12.93, 38, 2.3, 14, 38, 0, 12.93, 38, -2.3, 9.9, 38, -4.24, 5.36, 38, -5.54, 0, 38, -6, -5.36, 38, -5.54, -9.9, 38, -4.24, -12.93, 38, -2.3, -14, 38, -0, -12.93, 38, 2.3, -9.9, 38, 4.24, -5.36, 38, 5.54, 0, 41, 6, 2.3, 41, 5.54, 4.24, 41, 4.24, 5.54, 41, 2.3, 6, 41, 0, 5.54, 41, -2.3, 4.24, 41, -4.24, 2.3, 41, -5.54, 0, 41, -6, -2.3, 41, -5.54, -4.24, 41, -4.24, -5.54, 41, -2.3, -6, 41, -0, -5.54, 41, 2.3, -4.24, 41, 4.24, -2.3, 41, 5.54, 0, 37, 5, 1.91, 37, 4.62, 3.54, 37, 3.54, 4.62, 37, 1.91, 5, 37, 0, 4.62, 37, -1.91, 3.54, 37, -3.54, 1.91, 37, -4.62, 0, 37, -5, -1.91, 37, -4.62, -3.54, 37, -3.54, -4.62, 37, -1.91, -5, 37, -0, -4.62, 37, 1.91, -3.54, 37, 3.54, -1.91, 37, 4.62, 0, 48, 5, 1.53, 48, 4.62, 2.83, 48, 3.54, 3.7, 48, 1.91, 4, 48, 0, 3.7, 48, -1.91, 2.83, 48, -3.54, 1.53, 48, -4.62, 0, 48, -5, -1.53, 48, -4.62, -2.83, 48, -3.54, -3.7, 48, -1.91, -4, 48, -0, -3.7, 48, 1.91, -2.83, 48, 3.54, -1.53, 48, 4.62, 0, 34, 8, 2.33, 34, 7.73, 4.5, 34, 6.93, 6.36, 34, 5.66, 7.79, 34, 4, 8.69, 34, 2.07, 9, 34, 0, 8.69, 34, -2.07, 7.79, 34, -4, 6.36, 34, -5.66, 4.5, 34, -6.93, 2.33, 34, -7.73, 0, 34, -8, -2.33, 34, -7.73, -4.5, 34, -6.93, -6.36, 34, -5.66, -7.79, 34, -4, -8.69, 34, -2.07, -9, 34, -0, -8.69, 34, 2.07, -7.79, 34, 4, -6.36, 34, 5.66, -4.5, 34, 6.93, -2.33, 34, 7.73, 0, 36, 9, 4.53, 36, 8.69, 8.75, 36, 7.79, 12.37, 36, 6.36, 15.16, 36, 4.5, 16.9, 36, 2.33, 17.5, 36, 0, 16.9, 36, -2.33, 15.16, 36, -4.5, 12.37, 36, -6.36, 8.75, 36, -7.79, 4.53, 36, -8.69, 0, 36, -9, -4.53, 36, -8.69, -8.75, 36, -7.79, -12.37, 36, -6.36, -15.16, 36, -4.5, -16.9, 36, -2.33, -17.5, 36, -0, -16.9, 36, 2.33, -15.16, 36, 4.5, -12.37, 36, 6.36, -8.75, 36, 7.79, -4.53, 36, 8.69, 0, 39, 9.2, 4.4, 39, 8.89, 8.5, 39, 7.97, 12.02, 39, 6.51, 14.72, 39, 4.6, 16.42, 39, 2.38, 17, 39, 0, 16.42, 39, -2.38, 14.72, 39, -4.6, 12.02, 39, -6.51, 8.5, 39, -7.97, 4.4, 39, -8.89, 0, 39, -9.2, -4.4, 39, -8.89, -8.5, 39, -7.97, -12.02, 39, -6.51, -14.72, 39, -4.6, -16.42, 39, -2.38, -17, 39, -0, -16.42, 39, 2.38, -14.72, 39, 4.6, -12.02, 39, 6.51, -8.5, 39, 7.97, -4.4, 39, 8.89, 0, 42, 7.1, 2.2, 42, 6.86, 4.25, 42, 6.15, 6.01, 42, 5.02, 7.36, 42, 3.55, 8.21, 42, 1.84, 8.5, 42, 0, 8.21, 42, -1.84, 7.36, 42, -3.55, 6.01, 42, -5.02, 4.25, 42, -6.15, 2.2, 42, -6.86, 0, 42, -7.1, -2.2, 42, -6.86, -4.25, 42, -6.15, -6.01, 42, -5.02, -7.36, 42, -3.55, -8.21, 42, -1.84, -8.5, 42, -0, -8.21, 42, 1.84, -7.36, 42, 3.55, -6.01, 42, 5.02, -4.25, 42, 6.15, -2.2, 42, 6.86, 0, 43, 6.4, 1.6, 43, 6.18, 3.1, 43, 5.54, 4.38, 43, 4.53, 5.37, 43, 3.2, 5.99, 43, 1.66, 6.2, 43, 0, 5.99, 43, -1.66, 5.37, 43, -3.2, 4.38, 43, -4.53, 3.1, 43, -5.54, 1.6, 43, -6.18, 0, 43, -6.4, -1.6, 43, -6.18, -3.1, 43, -5.54, -4.38, 43, -4.53, -5.37, 43, -3.2, -5.99, 43, -1.66, -6.2, 43, -0, -5.99, 43, 1.66, -5.37, 43, 3.2, -4.38, 43, 4.53, -3.1, 43, 5.54, -1.6, 43, 6.18, 0, 41, 5.5, 1.29, 41, 5.31, 2.5, 41, 4.76, 3.54, 41, 3.89, 4.33, 41, 2.75, 4.83, 41, 1.42, 5, 41, 0, 4.83, 41, -1.42, 4.33, 41, -2.75, 3.54, 41, -3.89, 2.5, 41, -4.76, 1.29, 41, -5.31, 0, 41, -5.5, -1.29, 41, -5.31, -2.5, 41, -4.76, -3.54, 41, -3.89, -4.33, 41, -2.75, -4.83, 41, -1.42, -5, 41, -0, -4.83, 41, 1.42, -4.33, 41, 2.75, -3.54, 41, 3.89, -2.5, 41, 4.76, -1.29, 41, 5.31, 0, 33.27, 9.1, 4.19, 33.92, 8.79, 8.1, 34.64, 7.88, 11.46, 35.38, 6.43, 14.03, 36.1, 4.55, 15.65, 36.74, 2.36, 16.2, 37.27, 0, 15.65, 37.64, -2.36, 14.03, 37.83, -4.55, 11.46, 37.83, -6.43, 8.1, 37.63, -7.88, 4.19, 37.26, -8.79, 0, 36.73, -9.1, -4.19, 36.08, -8.79, -8.1, 35.36, -7.88, -11.46, 34.62, -6.43, -14.03, 33.9, -4.55, -15.65, 33.26, -2.36, -16.2, 32.73, -0, -15.65, 32.36, 2.36, -14.03, 32.17, 4.55, -11.46, 32.17, 6.43, -8.1, 32.37, 7.88, -4.19, 32.74, 8.79, 0, 34.12, 9.9, 4.58, 34.82, 9.56, 8.85, 35.61, 8.57, 12.52, 36.42, 7, 15.33, 37.21, 4.95, 17.1, 37.91, 2.56, 17.7, 38.48, 0, 17.1, 38.88, -2.56, 15.33, 39.09, -4.95, 12.52, 39.08, -7, 8.85, 38.87, -8.57, 4.58, 38.46, -9.56, 0, 37.88, -9.9, -4.58, 37.18, -9.56, -8.85, 36.39, -8.57, -12.52, 35.58, -7, -15.33, 34.79, -4.95, -17.1, 34.09, -2.56, -17.7, 33.52, -0, -17.1, 33.12, 2.56, -15.33, 32.91, 4.95, -12.52, 32.92, 7, -8.85, 33.13, 8.57, -4.58, 33.54, 9.56, 0, 35.48, 9.6, 4.3, 36.14, 9.27, 8.3, 36.88, 8.31, 11.74, 37.65, 6.79, 14.38, 38.4, 4.8, 16.03, 39.07, 2.48, 16.6, 39.62, 0, 16.03, 40.02, -2.48, 14.38, 40.22, -4.8, 11.74, 40.23, -6.79, 8.3, 40.04, -8.31, 4.3, 39.66, -9.27, 0, 39.12, -9.6, -4.3, 38.46, -9.27, -8.3, 37.72, -8.31, -11.74, 36.95, -6.79, -14.38, 36.2, -4.8, -16.03, 35.53, -2.48, -16.6, 34.98, -0, -16.03, 34.58, 2.48, -14.38, 34.38, 4.8, -11.74, 34.37, 6.79, -8.3, 34.56, 8.31, -4.3, 34.94, 9.27, 0, 35.25, 8.7, 3.74, 34.78, 8.4, 7.22, 34.46, 7.53, 10.22, 34.3, 6.15, 12.51, 34.32, 4.35, 13.96, 34.52, 2.25, 14.45, 34.88, 0, 13.96, 35.37, -2.25, 12.51, 35.97, -4.35, 10.22, 36.64, -6.15, 7.22, 37.32, -7.53, 3.74, 37.97, -8.4, 0, 38.55, -8.7, -3.74, 39.02, -8.4, -7.22, 39.34, -7.53, -10.22, 39.5, -6.15, -12.51, 39.48, -4.35, -13.96, 39.28, -2.25, -14.45, 38.92, -0, -13.96, 38.43, 2.25, -12.51, 37.83, 4.35, -10.22, 37.16, 6.15, -7.22, 36.48, 7.53, -3.74, 35.83, 8.4, 0, 36.1, 9.5, 4.13, 35.58, 9.18, 7.97, 35.22, 8.23, 11.28, 35.04, 6.72, 13.81, 35.06, 4.75, 15.41, 35.28, 2.46, 15.95, 35.67, 0, 15.41, 36.21, -2.46, 13.81, 36.87, -4.75, 11.28, 37.6, -6.72, 7.97, 38.35, -8.23, 4.13, 39.07, -9.18, 0, 39.71, -9.5, -4.13, 40.22, -9.18, -7.97, 40.58, -8.23, -11.28, 40.76, -6.72, -13.81, 40.74, -4.75, -15.41, 40.52, -2.46, -15.95, 40.13, -0, -15.41, 39.59, 2.46, -13.81, 38.93, 4.75, -11.28, 38.2, 6.72, -7.97, 37.45, 8.23, -4.13, 36.73, 9.18, 0, 37.45, 9.2, 3.84, 36.97, 8.89, 7.43, 36.65, 7.97, 10.5, 36.49, 6.51, 12.86, 36.53, 4.6, 14.34, 36.74, 2.38, 14.85, 37.12, 0, 14.34, 37.64, -2.38, 12.86, 38.27, -4.6, 10.5, 38.97, -6.51, 7.43, 39.67, -7.97, 3.84, 40.35, -8.89, 0, 40.95, -9.2, -3.84, 41.43, -8.89, -7.43, 41.75, -7.97, -10.5, 41.91, -6.51, -12.86, 41.87, -4.6, -14.34, 41.66, -2.38, -14.85, 41.28, -0, -14.34, 40.76, 2.38, -12.86, 40.13, 4.6, -10.5, 39.43, 6.51, -7.43, 38.73, 7.97, -3.84, 38.05, 8.89, 0, 37.22, 8.3, 3.29, 37.74, 8.02, 6.35, 38.32, 7.19, 8.98, 38.94, 5.87, 11, 39.55, 4.15, 12.27, 40.11, 2.15, 12.7, 40.58, 0, 12.27, 40.93, -2.15, 11, 41.13, -4.15, 8.98, 41.17, -5.87, 6.35, 41.05, -7.19, 3.29, 40.78, -8.02, 0, 40.38, -8.3, -3.29, 39.86, -8.02, -6.35, 39.28, -7.19, -8.98, 38.66, -5.87, -11, 38.05, -4.15, -12.27, 37.49, -2.15, -12.7, 37.02, -0, -12.27, 36.67, 2.15, -11, 36.47, 4.15, -8.98, 36.43, 5.87, -6.35, 36.55, 7.19, -3.29, 36.82, 8.02, 0, 38.07, 9.1, 3.68, 38.64, 8.79, 7.1, 39.3, 7.88, 10.04, 39.98, 6.43, 12.3, 40.66, 4.55, 13.72, 41.27, 2.36, 14.2, 41.79, 0, 13.72, 42.17, -2.36, 12.3, 42.39, -4.55, 10.04, 42.43, -6.43, 7.1, 42.29, -7.88, 3.68, 41.98, -8.79, 0, 41.53, -9.1, -3.68, 40.96, -8.79, -7.1, 40.3, -7.88, -10.04, 39.62, -6.43, -12.3, 38.94, -4.55, -13.72, 38.33, -2.36, -14.2, 37.81, -0, -13.72, 37.43, 2.36, -12.3, 37.21, 4.55, -10.04, 37.17, 6.43, -7.1, 37.31, 7.88, -3.68, 37.62, 8.79, 0, 39.43, 8.8, 3.39, 39.96, 8.5, 6.55, 40.57, 7.62, 9.26, 41.21, 6.22, 11.34, 41.85, 4.4, 12.65, 42.44, 2.28, 13.1, 42.93, 0, 12.65, 43.3, -2.28, 11.34, 43.52, -4.4, 9.26, 43.58, -6.22, 6.55, 43.46, -7.62, 3.39, 43.19, -8.5, 0, 42.77, -8.8, -3.39, 42.24, -8.5, -6.55, 41.63, -7.62, -9.26, 40.99, -6.22, -11.34, 40.35, -4.4, -12.65, 39.76, -2.28, -13.1, 39.27, -0, -12.65, 38.9, 2.28, -11.34, 38.68, 4.4, -9.26, 38.62, 6.22, -6.55, 38.74, 7.62, -3.39, 39.01, 8.5, 0, 29, 11.9, 0.07, 29, 11.87, 0.1, 29, 11.8, 0.07, 29, 11.73, 0, 29, 11.7, -0.07, 29, 11.73, -0.1, 29, 11.8, -0.07, 29, 11.87, 0, 32, 13.1, 1.56, 32, 12.72, 2.2, 32, 11.8, 1.56, 32, 10.88, 0, 32, 10.5, -1.56, 32, 10.88, -2.2, 32, 11.8, -1.56, 32, 12.72, 0, 35, 11.9, 0.07, 35, 11.87, 0.1, 35, 11.8, 0.07, 35, 11.73, 0, 35, 11.7, -0.07, 35, 11.73, -0.1, 35, 11.8, -0.07, 35, 11.87, 0, 29.9, 12.7, 0.07, 29.9, 12.67, 0.1, 29.9, 12.6, 0.07, 29.9, 12.53, 0, 29.9, 12.5, -0.07, 29.9, 12.53, -0.1, 29.9, 12.6, -0.07, 29.9, 12.67, 0, 32, 13.6, 0.99, 32, 13.31, 1.4, 32, 12.6, 0.99, 32, 11.89, 0, 32, 11.6, -0.99, 32, 11.89, -1.4, 32, 12.6, -0.99, 32, 13.31, 0, 34.1, 12.7, 0.07, 34.1, 12.67, 0.1, 34.1, 12.6, 0.07, 34.1, 12.53, 0, 34.1, 12.5, -0.07, 34.1, 12.53, -0.1, 34.1, 12.6, -0.07, 34.1, 12.67, -0.3, 33, 11, -9, 37, 8.55, -18, 31, 4, -15, 23, 8, -3, 21, 10, -0.3, 33, 8, -9, 37, 5.55, -18, 31, 1, -15, 23, 5, -3, 21, 7, -0.4, 31, 11.6, -11, 36, 9.4, -9, 33, 10.2, -0.5, 28, 11.5, -0.4, 31, 10.95, -11, 36, 8.75, -9, 33, 9.55, -0.5, 28, 10.85, -4, 22, 10.3, -11, 24, 8, -12, 26, 7.7, -4, 22, 9.65, -11, 24, 7.35, -12, 26, 7.05, 0, 8, 8.8, -10, 11, 5.3, -10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, -10, 11, 4, -10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, -10, 15, 5.3, -10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, -10, 15, 4, -10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, -10, 19, 5.3, -10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, -10, 19, 4, -10, 22, 4.5, 0, 19.5, 8.1, -6, 4, 7, -12, 6, 3, -19, -11, 4, -9, -6, 8, -6, 4, 5, -12, 6, 1, -19, -11, 2, -9, -6, 6, 0.3, 33, 11, 9, 37, 8.55, 18, 31, 4, 15, 23, 8, 3, 21, 10, 0.3, 33, 8, 9, 37, 5.55, 18, 31, 1, 15, 23, 5, 3, 21, 7, 0.4, 31, 11.6, 11, 36, 9.4, 9, 33, 10.2, 0.5, 28, 11.5, 0.4, 31, 10.95, 11, 36, 8.75, 9, 33, 9.55, 0.5, 28, 10.85, 4, 22, 10.3, 11, 24, 8, 12, 26, 7.7, 4, 22, 9.65, 11, 24, 7.35, 12, 26, 7.05, 0, 8, 8.8, 10, 11, 5.3, 10, 14, 5.8, 0, 11.5, 9.4, 0, 8, 7.5, 10, 11, 4, 10, 14, 4.5, 0, 11.5, 8.1, 0, 12, 8.8, 10, 15, 5.3, 10, 18, 5.8, 0, 15.5, 9.4, 0, 12, 7.5, 10, 15, 4, 10, 18, 4.5, 0, 15.5, 8.1, 0, 16, 8.8, 10, 19, 5.3, 10, 22, 5.8, 0, 19.5, 9.4, 0, 16, 7.5, 10, 19, 4, 10, 22, 4.5, 0, 19.5, 8.1, 6, 4, 7, 12, 6, 3, 19, -11, 4, 9, -6, 8, 6, 4, 5, 12, 6, 1, 19, -11, 2, 9, -6, 6, 0, 1, 9, 4.59, 1, 8.31, 8.49, 1, 6.36, 11.09, 1, 3.44, 12, 1, 0, 11.09, 1, -3.44, 8.49, 1, -6.36, 4.59, 1, -8.31, 0, 1, -9, -4.59, 1, -8.31, -8.49, 1, -6.36, -11.09, 1, -3.44, -12, 1, -0, -11.09, 1, 3.44, -8.49, 1, 6.36, -4.59, 1, 8.31, 0, 7, 9, 4.59, 7, 8.31, 8.49, 7, 6.36, 11.09, 7, 3.44, 12, 7, 0, 11.09, 7, -3.44, 8.49, 7, -6.36, 4.59, 7, -8.31, 0, 7, -9, -4.59, 7, -8.31, -8.49, 7, -6.36, -11.09, 7, -3.44, -12, 7, -0, -11.09, 7, 3.44, -8.49, 7, 6.36, -4.59, 7, 8.31, 0, 1, 9.3, 4.71, 1, 8.59, 8.7, 1, 6.58, 11.36, 1, 3.56, 12.3, 1, 0, 11.36, 1, -3.56, 8.7, 1, -6.58, 4.71, 1, -8.59, 0, 1, -9.3, -4.71, 1, -8.59, -8.7, 1, -6.58, -11.36, 1, -3.56, -12.3, 1, -0, -11.36, 1, 3.56, -8.7, 1, 6.58, -4.71, 1, 8.59, 0, 2, 9.3, 4.71, 2, 8.59, 8.7, 2, 6.58, 11.36, 2, 3.56, 12.3, 2, 0, 11.36, 2, -3.56, 8.7, 2, -6.58, 4.71, 2, -8.59, 0, 2, -9.3, -4.71, 2, -8.59, -8.7, 2, -6.58, -11.36, 2, -3.56, -12.3, 2, -0, -11.36, 2, 3.56, -8.7, 2, 6.58, -4.71, 2, 8.59, 0, 0, 9.1, 0.1, 0, 9, 0, 0, 8.9, -0.1, 0, 9, 0, 4, 11, 4, 4, 9, 0, 4, 7, -4, 4, 9, 0, 8, 9.1, 0.1, 8, 9, 0, 8, 8.9, -0.1, 8, 9, 0, 2, 11.1, 0.1, 2, 11, 0, 2, 10.9, -0.1, 2, 11, 0, 4, 12, 2, 4, 11, 0, 4, 10, -2, 4, 11, 0, 6, 11.1, 0.1, 6, 11, 0, 6, 10.9, -0.1, 6, 11, 0, 12, -2, 3.06, 12, -2.23, 5.66, 12, -2.88, 7.39, 12, -3.85, 8, 12, -5, 7.39, 12, -6.15, 5.66, 12, -7.12, 3.06, 12, -7.77, 0, 12, -8, -3.06, 12, -7.77, -5.66, 12, -7.12, -7.39, 12, -6.15, -8, 12, -5, -7.39, 12, -3.85, -5.66, 12, -2.88, -3.06, 12, -2.23, 0, 22, -1, 5.74, 22, -1.3, 10.61, 22, -2.17, 13.86, 22, -3.47, 15, 22, -5, 13.86, 22, -6.53, 10.61, 22, -7.83, 5.74, 22, -8.7, 0, 22, -9, -5.74, 22, -8.7, -10.61, 22, -7.83, -13.86, 22, -6.53, -15, 22, -5, -13.86, 22, -3.47, -10.61, 22, -2.17, -5.74, 22, -1.3, 0, 31, 0, 6.12, 31, -0.38, 11.31, 31, -1.46, 14.78, 31, -3.09, 16, 31, -5, 14.78, 31, -6.91, 11.31, 31, -8.54, 6.12, 31, -9.62, 0, 31, -10, -6.12, 31, -9.62, -11.31, 31, -8.54, -14.78, 31, -6.91, -16, 31, -5, -14.78, 31, -3.09, -11.31, 31, -1.46, -6.12, 31, -0.38, 0, 37, -2, 4.97, 37, -2.23, 9.19, 37, -2.88, 12.01, 37, -3.85, 13, 37, -5, 12.01, 37, -6.15, 9.19, 37, -7.12, 4.97, 37, -7.77, 0, 37, -8, -4.97, 37, -7.77, -9.19, 37, -7.12, -12.01, 37, -6.15, -13, 37, -5, -12.01, 37, -3.85, -9.19, 37, -2.88, -4.97, 37, -2.23, 0, 16, -10, -14, 20, -7, -13, 24, -7.7, 0, 20.6, -10.3, 0, 16, -11, -14, 20, -8, -13, 24, -8.7, 0, 20.6, -11.3, 0, 21, -10, -14, 25, -7, -13, 29, -7.7, 0, 25.6, -10.3, 0, 21, -11, -14, 25, -8, -13, 29, -8.7, 0, 25.6, -11.3, 0, 26, -10, -14, 30, -7, -13, 34, -7.7, 0, 30.6, -10.3, 0, 26, -11, -14, 30, -8, -13, 34, -8.7, 0, 30.6, -11.3, 0, 1.4, 9.7, 4.34, 1.4, 9.12, 8.16, 1.4, 7.43, 11, 1.4, 4.85, 12.51, 1.4, 1.68, 12.51, 1.4, -1.68, 11, 1.4, -4.85, 8.16, 1.4, -7.43, 4.34, 1.4, -9.12, 0, 1.4, -9.7, -4.34, 1.4, -9.12, -8.16, 1.4, -7.43, -11, 1.4, -4.85, -12.51, 1.4, -1.68, -12.51, 1.4, 1.68, -11, 1.4, 4.85, -8.16, 1.4, 7.43, -4.34, 1.4, 9.12, 0, 2.6, 9.7, 4.34, 2.6, 9.12, 8.16, 2.6, 7.43, 11, 2.6, 4.85, 12.51, 2.6, 1.68, 12.51, 2.6, -1.68, 11, 2.6, -4.85, 8.16, 2.6, -7.43, 4.34, 2.6, -9.12, 0, 2.6, -9.7, -4.34, 2.6, -9.12, -8.16, 2.6, -7.43, -11, 2.6, -4.85, -12.51, 2.6, -1.68, -12.51, 2.6, 1.68, -11, 2.6, 4.85, -8.16, 2.6, 7.43, -4.34, 2.6, 9.12, 0, 5.3, 9.7, 4.34, 5.3, 9.12, 8.16, 5.3, 7.43, 11, 5.3, 4.85, 12.51, 5.3, 1.68, 12.51, 5.3, -1.68, 11, 5.3, -4.85, 8.16, 5.3, -7.43, 4.34, 5.3, -9.12, 0, 5.3, -9.7, -4.34, 5.3, -9.12, -8.16, 5.3, -7.43, -11, 5.3, -4.85, -12.51, 5.3, -1.68, -12.51, 5.3, 1.68, -11, 5.3, 4.85, -8.16, 5.3, 7.43, -4.34, 5.3, 9.12, 0, 6.5, 9.7, 4.34, 6.5, 9.12, 8.16, 6.5, 7.43, 11, 6.5, 4.85, 12.51, 6.5, 1.68, 12.51, 6.5, -1.68, 11, 6.5, -4.85, 8.16, 6.5, -7.43, 4.34, 6.5, -9.12, 0, 6.5, -9.7, -4.34, 6.5, -9.12, -8.16, 6.5, -7.43, -11, 6.5, -4.85, -12.51, 6.5, -1.68, -12.51, 6.5, 1.68, -11, 6.5, 4.85, -8.16, 6.5, 7.43, -4.34, 6.5, 9.12, -11.6, -4, -2, -10.42, -4, -2.57, -9.7, -4, -4.07, -9.7, -4, -5.93, -10.42, -4, -7.43, -11.6, -4, -8, -12.78, -4, -7.43, -13.5, -4, -5.93, -13.5, -4, -4.07, -12.78, -4, -2.57, -11.6, -2, 0, -9.25, -2, -0.95, -7.8, -2, -3.45, -7.8, -2, -6.55, -9.25, -2, -9.05, -11.6, -2, -10, -13.95, -2, -9.05, -15.4, -2, -6.55, -15.4, -2, -3.45, -13.95, -2, -0.95, -11.6, 4, 0, -9.25, 4, -0.95, -7.8, 4, -3.45, -7.8, 4, -6.55, -9.25, 4, -9.05, -11.6, 4, -10, -13.95, 4, -9.05, -15.4, 4, -6.55, -15.4, 4, -3.45, -13.95, 4, -0.95, -11.6, 6, -1, -9.84, 6, -1.76, -8.75, 6, -3.76, -8.75, 6, -6.24, -9.84, 6, -8.24, -11.6, 6, -9, -13.36, 6, -8.24, -14.45, 6, -6.24, -14.45, 6, -3.76, -13.36, 6, -1.76, -11.6, 1.1, -9.9, -11.51, 1.1, -9.95, -11.51, 1.1, -10.05, -11.6, 1.1, -10.1, -11.69, 1.1, -10.05, -11.69, 1.1, -9.95, -11.6, 2, -9.4, -10.82, 2, -9.7, -10.82, 2, -10.3, -11.6, 2, -10.6, -12.38, 2, -10.3, -12.38, 2, -9.7, -11.6, 2.9, -9.9, -11.51, 2.9, -9.95, -11.51, 2.9, -10.05, -11.6, 2.9, -10.1, -11.69, 2.9, -10.05, -11.69, 2.9, -9.95, 0, 16, -10, 14, 20, -7, 13, 24, -7.7, 0, 20.6, -10.3, 0, 16, -11, 14, 20, -8, 13, 24, -8.7, 0, 20.6, -11.3, 0, 21, -10, 14, 25, -7, 13, 29, -7.7, 0, 25.6, -10.3, 0, 21, -11, 14, 25, -8, 13, 29, -8.7, 0, 25.6, -11.3, 0, 26, -10, 14, 30, -7, 13, 34, -7.7, 0, 30.6, -10.3, 0, 26, -11, 14, 30, -8, 13, 34, -8.7, 0, 30.6, -11.3, 0, 1.4, 9.7, 4.34, 1.4, 9.12, 8.16, 1.4, 7.43, 11, 1.4, 4.85, 12.51, 1.4, 1.68, 12.51, 1.4, -1.68, 11, 1.4, -4.85, 8.16, 1.4, -7.43, 4.34, 1.4, -9.12, 0, 1.4, -9.7, -4.34, 1.4, -9.12, -8.16, 1.4, -7.43, -11, 1.4, -4.85, -12.51, 1.4, -1.68, -12.51, 1.4, 1.68, -11, 1.4, 4.85, -8.16, 1.4, 7.43, -4.34, 1.4, 9.12, 0, 2.6, 9.7, 4.34, 2.6, 9.12, 8.16, 2.6, 7.43, 11, 2.6, 4.85, 12.51, 2.6, 1.68, 12.51, 2.6, -1.68, 11, 2.6, -4.85, 8.16, 2.6, -7.43, 4.34, 2.6, -9.12, 0, 2.6, -9.7, -4.34, 2.6, -9.12, -8.16, 2.6, -7.43, -11, 2.6, -4.85, -12.51, 2.6, -1.68, -12.51, 2.6, 1.68, -11, 2.6, 4.85, -8.16, 2.6, 7.43, -4.34, 2.6, 9.12, 0, 5.3, 9.7, 4.34, 5.3, 9.12, 8.16, 5.3, 7.43, 11, 5.3, 4.85, 12.51, 5.3, 1.68, 12.51, 5.3, -1.68, 11, 5.3, -4.85, 8.16, 5.3, -7.43, 4.34, 5.3, -9.12, 0, 5.3, -9.7, -4.34, 5.3, -9.12, -8.16, 5.3, -7.43, -11, 5.3, -4.85, -12.51, 5.3, -1.68, -12.51, 5.3, 1.68, -11, 5.3, 4.85, -8.16, 5.3, 7.43, -4.34, 5.3, 9.12, 0, 6.5, 9.7, 4.34, 6.5, 9.12, 8.16, 6.5, 7.43, 11, 6.5, 4.85, 12.51, 6.5, 1.68, 12.51, 6.5, -1.68, 11, 6.5, -4.85, 8.16, 6.5, -7.43, 4.34, 6.5, -9.12, 0, 6.5, -9.7, -4.34, 6.5, -9.12, -8.16, 6.5, -7.43, -11, 6.5, -4.85, -12.51, 6.5, -1.68, -12.51, 6.5, 1.68, -11, 6.5, 4.85, -8.16, 6.5, 7.43, -4.34, 6.5, 9.12, 11.6, -4, -2, 12.78, -4, -2.57, 13.5, -4, -4.07, 13.5, -4, -5.93, 12.78, -4, -7.43, 11.6, -4, -8, 10.42, -4, -7.43, 9.7, -4, -5.93, 9.7, -4, -4.07, 10.42, -4, -2.57, 11.6, -2, 0, 13.95, -2, -0.95, 15.4, -2, -3.45, 15.4, -2, -6.55, 13.95, -2, -9.05, 11.6, -2, -10, 9.25, -2, -9.05, 7.8, -2, -6.55, 7.8, -2, -3.45, 9.25, -2, -0.95, 11.6, 4, 0, 13.95, 4, -0.95, 15.4, 4, -3.45, 15.4, 4, -6.55, 13.95, 4, -9.05, 11.6, 4, -10, 9.25, 4, -9.05, 7.8, 4, -6.55, 7.8, 4, -3.45, 9.25, 4, -0.95, 11.6, 6, -1, 13.36, 6, -1.76, 14.45, 6, -3.76, 14.45, 6, -6.24, 13.36, 6, -8.24, 11.6, 6, -9, 9.84, 6, -8.24, 8.75, 6, -6.24, 8.75, 6, -3.76, 9.84, 6, -1.76, 11.6, 1.1, -9.9, 11.69, 1.1, -9.95, 11.69, 1.1, -10.05, 11.6, 1.1, -10.1, 11.51, 1.1, -10.05, 11.51, 1.1, -9.95, 11.6, 2, -9.4, 12.38, 2, -9.7, 12.38, 2, -10.3, 11.6, 2, -10.6, 10.82, 2, -10.3, 10.82, 2, -9.7, 11.6, 2.9, -9.9, 11.69, 2.9, -9.95, 11.69, 2.9, -10.05, 11.6, 2.9, -10.1, 11.51, 2.9, -10.05, 11.51, 2.9, -9.95, -13, 37, -7, -9, 39, -8, 13, 7, -7, 10, 4, -9, 0, 16, -11, -13, 37, -9, -9, 39, -10, 13, 7, -9, 10, 4, -11, 0, 16, -13, -10, 35.37, -10.5, -9.91, 35.37, -10.55, -9.91, 35.37, -10.65, -10, 35.37, -10.7, -10.09, 35.37, -10.65, -10.09, 35.37, -10.55, -10, 36, -9.9, -9.45, 36, -10.25, -9.45, 36, -10.95, -10, 36, -11.3, -10.55, 36, -10.95, -10.55, 36, -10.25, -10, 36.63, -10.5, -9.91, 36.63, -10.55, -9.91, 36.63, -10.65, -10, 36.63, -10.7, -10.09, 36.63, -10.65, -10.09, 36.63, -10.55, -6.2, 30.37, -11.68, -6.11, 30.37, -11.73, -6.11, 30.37, -11.83, -6.2, 30.37, -11.88, -6.29, 30.37, -11.83, -6.29, 30.37, -11.73, -6.2, 31, -11.08, -5.65, 31, -11.43, -5.65, 31, -12.13, -6.2, 31, -12.48, -6.75, 31, -12.13, -6.75, 31, -11.43, -6.2, 31.63, -11.68, -6.11, 31.63, -11.73, -6.11, 31.63, -11.83, -6.2, 31.63, -11.88, -6.29, 31.63, -11.83, -6.29, 31.63, -11.73, -2.4, 25.37, -12.47, -2.31, 25.37, -12.52, -2.31, 25.37, -12.62, -2.4, 25.37, -12.67, -2.49, 25.37, -12.62, -2.49, 25.37, -12.52, -2.4, 26, -11.87, -1.85, 26, -12.22, -1.85, 26, -12.92, -2.4, 26, -13.27, -2.95, 26, -12.92, -2.95, 26, -12.22, -2.4, 26.63, -12.47, -2.31, 26.63, -12.52, -2.31, 26.63, -12.62, -2.4, 26.63, -12.67, -2.49, 26.63, -12.62, -2.49, 26.63, -12.52, 1.4, 20.37, -12.62, 1.49, 20.37, -12.67, 1.49, 20.37, -12.77, 1.4, 20.37, -12.82, 1.31, 20.37, -12.77, 1.31, 20.37, -12.67, 1.4, 21, -12.02, 1.95, 21, -12.37, 1.95, 21, -13.07, 1.4, 21, -13.42, 0.85, 21, -13.07, 0.85, 21, -12.37, 1.4, 21.63, -12.62, 1.49, 21.63, -12.67, 1.49, 21.63, -12.77, 1.4, 21.63, -12.82, 1.31, 21.63, -12.77, 1.31, 21.63, -12.67, 5.2, 15.37, -12.07, 5.29, 15.37, -12.12, 5.29, 15.37, -12.22, 5.2, 15.37, -12.27, 5.11, 15.37, -12.22, 5.11, 15.37, -12.12, 5.2, 16, -11.47, 5.75, 16, -11.82, 5.75, 16, -12.52, 5.2, 16, -12.87, 4.65, 16, -12.52, 4.65, 16, -11.82, 5.2, 16.63, -12.07, 5.29, 16.63, -12.12, 5.29, 16.63, -12.22, 5.2, 16.63, -12.27, 5.11, 16.63, -12.22, 5.11, 16.63, -12.12, 9, 10.37, -11.01, 9.09, 10.37, -11.06, 9.09, 10.37, -11.16, 9, 10.37, -11.21, 8.91, 10.37, -11.16, 8.91, 10.37, -11.06, 9, 11, -10.41, 9.55, 11, -10.76, 9.55, 11, -11.46, 9, 11, -11.81, 8.45, 11, -11.46, 8.45, 11, -10.76, 9, 11.63, -11.01, 9.09, 11.63, -11.06, 9.09, 11.63, -11.16, 9, 11.63, -11.21, 8.91, 11.63, -11.16, 8.91, 11.63, -11.06], [0, 17, 16, 15, 1, 18, 17, 15, 2, 19, 18, 15, 3, 20, 19, 15, 5, 20, 4, 15, 6, 21, 5, 15, 7, 22, 6, 15, 8, 23, 7, 15, 8, 25, 24, 15, 9, 26, 25, 15, 10, 27, 26, 15, 11, 28, 27, 15, 13, 28, 12, 15, 14, 29, 13, 15, 15, 30, 14, 15, 0, 31, 15, 15, 17, 32, 16, 15, 18, 33, 17, 15, 19, 34, 18, 15, 20, 35, 19, 15, 20, 37, 36, 15, 21, 38, 37, 15, 22, 39, 38, 15, 23, 40, 39, 15, 25, 40, 24, 15, 26, 41, 25, 15, 27, 42, 26, 15, 28, 43, 27, 15, 28, 45, 44, 15, 29, 46, 45, 15, 30, 47, 46, 15, 31, 32, 47, 15, 33, 48, 32, 15, 34, 49, 33, 15, 35, 50, 34, 15, 36, 51, 35, 15, 36, 53, 52, 15, 37, 54, 53, 15, 38, 55, 54, 15, 39, 56, 55, 15, 41, 56, 40, 15, 42, 57, 41, 15, 43, 58, 42, 15, 44, 59, 43, 15, 44, 61, 60, 15, 45, 62, 61, 15, 46, 63, 62, 15, 47, 48, 63, 15, 48, 65, 64, 15, 49, 66, 65, 15, 50, 67, 66, 15, 51, 68, 67, 15, 53, 68, 52, 15, 54, 69, 53, 15, 55, 70, 54, 15, 56, 71, 55, 15, 56, 73, 72, 15, 57, 74, 73, 15, 58, 75, 74, 15, 59, 76, 75, 15, 61, 76, 60, 15, 62, 77, 61, 15, 63, 78, 62, 15, 48, 79, 63, 15, 64, 81, 80, 15, 65, 82, 81, 15, 66, 83, 82, 15, 67, 84, 83, 15, 69, 84, 68, 15, 70, 85, 69, 15, 71, 86, 70, 15, 72, 87, 71, 15, 72, 89, 88, 15, 73, 90, 89, 15, 74, 91, 90, 15, 75, 92, 91, 15, 77, 92, 76, 15, 78, 93, 77, 15, 79, 94, 78, 15, 64, 95, 79, 15, 1, 0, 8, 15, 87, 91, 95, 15, 96, 113, 112, 5, 97, 114, 113, 5, 98, 115, 114, 5, 99, 116, 115, 5, 101, 116, 100, 5, 102, 117, 101, 5, 103, 118, 102, 5, 104, 119, 103, 5, 104, 121, 120, 5, 105, 122, 121, 5, 106, 123, 122, 5, 107, 124, 123, 5, 109, 124, 108, 5, 110, 125, 109, 5, 111, 126, 110, 5, 96, 127, 111, 5, 104, 100, 96, 5, 125, 126, 115, 5, 129, 152, 128, 3, 130, 153, 129, 3, 131, 154, 130, 3, 132, 155, 131, 3, 133, 156, 132, 3, 134, 157, 133, 3, 134, 159, 158, 3, 135, 160, 159, 3, 136, 161, 160, 3, 137, 162, 161, 3, 138, 163, 162, 3, 139, 164, 163, 3, 141, 164, 140, 3, 142, 165, 141, 3, 143, 166, 142, 3, 144, 167, 143, 3, 145, 168, 144, 3, 146, 169, 145, 3, 146, 171, 170, 3, 147, 172, 171, 3, 148, 173, 172, 3, 149, 174, 173, 3, 150, 175, 174, 3, 151, 152, 175, 3, 152, 177, 176, 3, 153, 178, 177, 3, 154, 179, 178, 3, 155, 180, 179, 3, 156, 181, 180, 3, 157, 182, 181, 3, 159, 182, 158, 3, 160, 183, 159, 3, 161, 184, 160, 3, 162, 185, 161, 3, 163, 186, 162, 3, 164, 187, 163, 3, 164, 189, 188, 3, 165, 190, 189, 3, 166, 191, 190, 3, 167, 192, 191, 3, 168, 193, 192, 3, 169, 194, 193, 3, 171, 194, 170, 3, 172, 195, 171, 3, 173, 196, 172, 3, 174, 197, 173, 3, 175, 198, 174, 3, 152, 199, 175, 3, 176, 201, 200, 3, 177, 202, 201, 3, 178, 203, 202, 3, 179, 204, 203, 3, 180, 205, 204, 3, 181, 206, 205, 3, 183, 206, 182, 3, 184, 207, 183, 3, 185, 208, 184, 3, 186, 209, 185, 3, 187, 210, 186, 3, 188, 211, 187, 3, 188, 213, 212, 3, 189, 214, 213, 3, 190, 215, 214, 3, 191, 216, 215, 3, 192, 217, 216, 3, 193, 218, 217, 3, 195, 218, 194, 3, 196, 219, 195, 3, 197, 220, 196, 3, 198, 221, 197, 3, 199, 222, 198, 3, 176, 223, 199, 3, 200, 225, 224, 3, 201, 226, 225, 3, 202, 227, 226, 3, 203, 228, 227, 3, 204, 229, 228, 3, 205, 230, 229, 3, 207, 230, 206, 3, 208, 231, 207, 3, 209, 232, 208, 3, 210, 233, 209, 3, 211, 234, 210, 3, 212, 235, 211, 3, 212, 237, 236, 3, 213, 238, 237, 3, 214, 239, 238, 3, 215, 240, 239, 3, 216, 241, 240, 3, 217, 242, 241, 3, 219, 242, 218, 3, 220, 243, 219, 3, 221, 244, 220, 3, 222, 245, 221, 3, 223, 246, 222, 3, 200, 247, 223, 3, 224, 249, 248, 3, 225, 250, 249, 3, 226, 251, 250, 3, 227, 252, 251, 3, 228, 253, 252, 3, 229, 254, 253, 3, 231, 254, 230, 3, 232, 255, 231, 3, 233, 256, 232, 3, 234, 257, 233, 3, 235, 258, 234, 3, 236, 259, 235, 3, 236, 261, 260, 3, 237, 262, 261, 3, 238, 263, 262, 3, 239, 264, 263, 3, 240, 265, 264, 3, 241, 266, 265, 3, 243, 266, 242, 3, 244, 267, 243, 3, 245, 268, 244, 3, 246, 269, 245, 3, 247, 270, 246, 3, 224, 271, 247, 3, 130, 129, 138, 3, 269, 270, 251, 3, 273, 296, 272, 3, 274, 297, 273, 3, 275, 298, 274, 3, 276, 299, 275, 3, 277, 300, 276, 3, 278, 301, 277, 3, 278, 303, 302, 3, 279, 304, 303, 3, 280, 305, 304, 3, 281, 306, 305, 3, 282, 307, 306, 3, 283, 308, 307, 3, 284, 309, 308, 3, 286, 309, 285, 3, 287, 310, 286, 3, 288, 311, 287, 3, 289, 312, 288, 3, 290, 313, 289, 3, 290, 315, 314, 3, 291, 316, 315, 3, 292, 317, 316, 3, 293, 318, 317, 3, 294, 319, 318, 3, 295, 296, 319, 3, 297, 320, 296, 3, 297, 322, 321, 3, 298, 323, 322, 3, 299, 324, 323, 3, 300, 325, 324, 3, 302, 325, 301, 3, 303, 326, 302, 3, 304, 327, 303, 3, 305, 328, 304, 3, 306, 329, 305, 3, 307, 330, 306, 3, 307, 332, 331, 3, 308, 333, 332, 3, 309, 334, 333, 3, 310, 335, 334, 3, 311, 336, 335, 3, 312, 337, 336, 3, 313, 338, 337, 3, 314, 339, 338, 3, 316, 339, 315, 3, 317, 340, 316, 3, 318, 341, 317, 3, 319, 342, 318, 3, 296, 343, 319, 3, 274, 273, 283, 3, 341, 342, 335, 3, 345, 368, 344, 3, 346, 369, 345, 3, 347, 370, 346, 3, 348, 371, 347, 3, 349, 372, 348, 3, 350, 373, 349, 3, 350, 375, 374, 3, 351, 376, 375, 3, 352, 377, 376, 3, 353, 378, 377, 3, 354, 379, 378, 3, 356, 379, 355, 3, 357, 380, 356, 3, 358, 381, 357, 3, 359, 382, 358, 3, 360, 383, 359, 3, 361, 384, 360, 3, 362, 385, 361, 3, 362, 387, 386, 3, 363, 388, 387, 3, 364, 389, 388, 3, 365, 390, 389, 3, 366, 391, 390, 3, 367, 368, 391, 3, 368, 393, 392, 3, 369, 394, 393, 3, 370, 395, 394, 3, 371, 396, 395, 3, 372, 397, 396, 3, 374, 397, 373, 3, 375, 398, 374, 3, 376, 399, 375, 3, 377, 400, 376, 3, 378, 401, 377, 3, 379, 402, 378, 3, 380, 403, 379, 3, 381, 404, 380, 3, 381, 406, 405, 3, 382, 407, 406, 3, 383, 408, 407, 3, 384, 409, 408, 3, 385, 410, 409, 3, 386, 411, 410, 3, 388, 411, 387, 3, 389, 412, 388, 3, 390, 413, 389, 3, 391, 414, 390, 3, 391, 392, 415, 3, 346, 345, 354, 3, 413, 414, 406, 3, 417, 440, 416, 3, 418, 441, 417, 3, 419, 442, 418, 3, 420, 443, 419, 3, 421, 444, 420, 3, 422, 445, 421, 3, 423, 446, 422, 3, 423, 448, 447, 3, 424, 449, 448, 3, 425, 450, 449, 3, 426, 451, 450, 3, 427, 452, 451, 3, 428, 453, 452, 3, 430, 453, 429, 3, 431, 454, 430, 3, 432, 455, 431, 3, 433, 456, 432, 3, 434, 457, 433, 3, 434, 459, 458, 3, 435, 460, 459, 3, 436, 461, 460, 3, 437, 462, 461, 3, 438, 463, 462, 3, 439, 440, 463, 3, 441, 464, 440, 3, 441, 466, 465, 3, 442, 467, 466, 3, 443, 468, 467, 3, 444, 469, 468, 3, 446, 469, 445, 3, 447, 470, 446, 3, 448, 471, 447, 3, 449, 472, 448, 3, 450, 473, 449, 3, 451, 474, 450, 3, 451, 476, 475, 3, 452, 477, 476, 3, 453, 478, 477, 3, 454, 479, 478, 3, 455, 480, 479, 3, 456, 481, 480, 3, 457, 482, 481, 3, 458, 483, 482, 3, 460, 483, 459, 3, 461, 484, 460, 3, 462, 485, 461, 3, 463, 486, 462, 3, 440, 487, 463, 3, 418, 417, 427, 3, 485, 486, 479, 3, 489, 496, 488, 4, 490, 497, 489, 4, 490, 499, 498, 4, 491, 500, 499, 4, 493, 500, 492, 4, 494, 501, 493, 4, 494, 503, 502, 4, 495, 496, 503, 4, 496, 505, 504, 4, 497, 506, 505, 4, 499, 506, 498, 4, 500, 507, 499, 4, 500, 509, 508, 4, 501, 510, 509, 4, 503, 510, 502, 4, 496, 511, 503, 4, 492, 490, 488, 4, 509, 510, 511, 4, 513, 520, 512, 3, 514, 521, 513, 3, 514, 523, 522, 3, 515, 524, 523, 3, 517, 524, 516, 3, 518, 525, 517, 3, 518, 527, 526, 3, 519, 520, 527, 3, 520, 529, 528, 3, 521, 530, 529, 3, 523, 530, 522, 3, 524, 531, 523, 3, 524, 533, 532, 3, 525, 534, 533, 3, 527, 534, 526, 3, 520, 535, 527, 3, 516, 514, 512, 3, 533, 534, 535, 3, 537, 539, 540, 2, 544, 543, 542, 2, 541, 537, 536, 2, 542, 538, 537, 2, 538, 544, 539, 2, 539, 545, 540, 2, 540, 541, 536, 2, 546, 548, 549, 4, 552, 550, 553, 4, 550, 547, 546, 4, 547, 552, 548, 4, 548, 553, 549, 4, 549, 550, 546, 4, 554, 556, 555, 7, 559, 557, 558, 7, 555, 557, 554, 7, 556, 558, 555, 7, 556, 557, 559, 7, 563, 561, 560, 2, 567, 565, 566, 2, 561, 564, 560, 2, 561, 566, 565, 2, 562, 567, 566, 2, 560, 567, 563, 2, 571, 569, 568, 2, 575, 573, 574, 2, 569, 572, 568, 2, 569, 574, 573, 2, 570, 575, 574, 2, 568, 575, 571, 2, 579, 577, 576, 2, 583, 581, 582, 2, 577, 580, 576, 2, 577, 582, 581, 2, 578, 583, 582, 2, 576, 583, 579, 2, 585, 587, 584, 3, 591, 589, 588, 3, 588, 585, 584, 3, 585, 590, 586, 3, 586, 591, 587, 3, 591, 584, 587, 3, 595, 594, 593, 2, 598, 599, 600, 2, 593, 597, 592, 2, 594, 598, 593, 2, 594, 600, 599, 2, 595, 601, 600, 2, 596, 597, 601, 2, 602, 604, 603, 4, 606, 608, 609, 4, 603, 606, 602, 4, 603, 608, 607, 4, 604, 609, 608, 4, 605, 606, 609, 4, 610, 611, 612, 7, 615, 614, 613, 7, 613, 611, 610, 7, 614, 612, 611, 7, 612, 613, 610, 7, 617, 619, 616, 2, 623, 621, 620, 2, 620, 617, 616, 2, 617, 622, 618, 2, 618, 623, 619, 2, 623, 616, 619, 2, 625, 627, 624, 2, 631, 629, 628, 2, 628, 625, 624, 2, 625, 630, 626, 2, 626, 631, 627, 2, 631, 624, 627, 2, 633, 635, 632, 2, 639, 637, 636, 2, 636, 633, 632, 2, 633, 638, 634, 2, 634, 639, 635, 2, 639, 632, 635, 2, 643, 641, 640, 3, 647, 645, 646, 3, 641, 644, 640, 3, 641, 646, 645, 3, 642, 647, 646, 3, 640, 647, 643, 3, 649, 664, 648, 1, 650, 665, 649, 1, 651, 666, 650, 1, 652, 667, 651, 1, 653, 668, 652, 1, 654, 669, 653, 1, 655, 670, 654, 1, 656, 671, 655, 1, 657, 672, 656, 1, 658, 673, 657, 1, 659, 674, 658, 1, 660, 675, 659, 1, 661, 676, 660, 1, 662, 677, 661, 1, 663, 678, 662, 1, 648, 679, 663, 1, 650, 649, 654, 1, 677, 678, 675, 1, 681, 696, 680, 4, 682, 697, 681, 4, 683, 698, 682, 4, 684, 699, 683, 4, 685, 700, 684, 4, 686, 701, 685, 4, 687, 702, 686, 4, 688, 703, 687, 4, 689, 704, 688, 4, 690, 705, 689, 4, 691, 706, 690, 4, 692, 707, 691, 4, 693, 708, 692, 4, 694, 709, 693, 4, 695, 710, 694, 4, 680, 711, 695, 4, 681, 680, 688, 4, 709, 710, 707, 4, 713, 716, 712, 4, 713, 718, 717, 4, 715, 718, 714, 4, 715, 716, 719, 4, 716, 721, 720, 4, 718, 721, 717, 4, 718, 723, 722, 4, 716, 723, 719, 4, 715, 713, 712, 4, 721, 723, 720, 4, 725, 728, 724, 8, 725, 730, 729, 8, 727, 730, 726, 8, 727, 728, 731, 8, 728, 733, 732, 8, 730, 733, 729, 8, 730, 735, 734, 8, 728, 735, 731, 8, 727, 725, 724, 8, 733, 735, 732, 8, 737, 752, 736, 2, 738, 753, 737, 2, 739, 754, 738, 2, 740, 755, 739, 2, 740, 757, 756, 2, 741, 758, 757, 2, 742, 759, 758, 2, 743, 760, 759, 2, 745, 760, 744, 2, 746, 761, 745, 2, 747, 762, 746, 2, 748, 763, 747, 2, 748, 765, 764, 2, 749, 766, 765, 2, 750, 767, 766, 2, 751, 752, 767, 2, 753, 768, 752, 2, 754, 769, 753, 2, 755, 770, 754, 2, 756, 771, 755, 2, 756, 773, 772, 2, 757, 774, 773, 2, 758, 775, 774, 2, 759, 776, 775, 2, 761, 776, 760, 2, 762, 777, 761, 2, 763, 778, 762, 2, 764, 779, 763, 2, 764, 781, 780, 2, 765, 782, 781, 2, 766, 783, 782, 2, 767, 768, 783, 2, 768, 785, 784, 2, 769, 786, 785, 2, 770, 787, 786, 2, 771, 788, 787, 2, 773, 788, 772, 2, 774, 789, 773, 2, 775, 790, 774, 2, 776, 791, 775, 2, 776, 793, 792, 2, 777, 794, 793, 2, 778, 795, 794, 2, 779, 796, 795, 2, 781, 796, 780, 2, 782, 797, 781, 2, 783, 798, 782, 2, 768, 799, 783, 2, 737, 736, 744, 2, 797, 798, 795, 2, 803, 801, 800, 2, 807, 805, 806, 2, 800, 805, 804, 2, 802, 805, 801, 2, 803, 806, 802, 2, 803, 804, 807, 2, 811, 809, 808, 2, 815, 813, 814, 2, 808, 813, 812, 2, 810, 813, 809, 2, 811, 814, 810, 2, 811, 812, 815, 2, 819, 817, 816, 2, 823, 821, 822, 2, 816, 821, 820, 2, 818, 821, 817, 2, 819, 822, 818, 2, 819, 820, 823, 2, 825, 842, 824, 1, 826, 843, 825, 1, 827, 844, 826, 1, 828, 845, 827, 1, 829, 846, 828, 1, 830, 847, 829, 1, 831, 848, 830, 1, 832, 849, 831, 1, 833, 850, 832, 1, 834, 851, 833, 1, 835, 852, 834, 1, 836, 853, 835, 1, 837, 854, 836, 1, 838, 855, 837, 1, 839, 856, 838, 1, 840, 857, 839, 1, 841, 858, 840, 1, 824, 859, 841, 1, 825, 824, 832, 1, 858, 859, 853, 1, 861, 878, 860, 1, 862, 879, 861, 1, 863, 880, 862, 1, 864, 881, 863, 1, 865, 882, 864, 1, 866, 883, 865, 1, 867, 884, 866, 1, 868, 885, 867, 1, 869, 886, 868, 1, 870, 887, 869, 1, 871, 888, 870, 1, 872, 889, 871, 1, 873, 890, 872, 1, 874, 891, 873, 1, 875, 892, 874, 1, 876, 893, 875, 1, 877, 894, 876, 1, 860, 895, 877, 1, 861, 860, 868, 1, 894, 895, 889, 1, 896, 907, 906, 1, 897, 908, 907, 1, 899, 908, 898, 1, 900, 909, 899, 1, 901, 910, 900, 1, 901, 912, 911, 1, 902, 913, 912, 1, 904, 913, 903, 1, 905, 914, 904, 1, 896, 915, 905, 1, 907, 916, 906, 1, 908, 917, 907, 1, 909, 918, 908, 1, 910, 919, 909, 1, 911, 920, 910, 1, 912, 921, 911, 1, 913, 922, 912, 1, 914, 923, 913, 1, 915, 924, 914, 1, 906, 925, 915, 1, 917, 926, 916, 1, 918, 927, 917, 1, 918, 929, 928, 1, 919, 930, 929, 1, 920, 931, 930, 1, 922, 931, 921, 1, 923, 932, 922, 1, 924, 933, 923, 1, 924, 935, 934, 1, 925, 926, 935, 1, 898, 897, 904, 1, 933, 934, 929, 1, 937, 942, 936, 4, 938, 943, 937, 4, 938, 945, 944, 4, 940, 945, 939, 4, 941, 946, 940, 4, 941, 942, 947, 4, 942, 949, 948, 4, 944, 949, 943, 4, 945, 950, 944, 4, 945, 952, 951, 4, 947, 952, 946, 4, 942, 953, 947, 4, 938, 937, 936, 4, 952, 953, 949, 4, 955, 957, 954, 2, 961, 959, 958, 2, 954, 959, 955, 2, 959, 956, 955, 2, 960, 957, 956, 2, 957, 958, 954, 2, 963, 965, 962, 2, 969, 967, 966, 2, 962, 967, 963, 2, 967, 964, 963, 2, 968, 965, 964, 2, 965, 966, 962, 2, 971, 973, 970, 2, 977, 975, 974, 2, 970, 975, 971, 2, 975, 972, 971, 2, 976, 973, 972, 2, 973, 974, 970, 2, 979, 996, 978, 1, 980, 997, 979, 1, 981, 998, 980, 1, 982, 999, 981, 1, 983, 1e3, 982, 1, 984, 1001, 983, 1, 985, 1002, 984, 1, 986, 1003, 985, 1, 987, 1004, 986, 1, 988, 1005, 987, 1, 989, 1006, 988, 1, 990, 1007, 989, 1, 991, 1008, 990, 1, 992, 1009, 991, 1, 993, 1010, 992, 1, 994, 1011, 993, 1, 995, 1012, 994, 1, 978, 1013, 995, 1, 979, 978, 986, 1, 1012, 1013, 1007, 1, 1015, 1032, 1014, 1, 1016, 1033, 1015, 1, 1017, 1034, 1016, 1, 1018, 1035, 1017, 1, 1019, 1036, 1018, 1, 1020, 1037, 1019, 1, 1021, 1038, 1020, 1, 1022, 1039, 1021, 1, 1023, 1040, 1022, 1, 1024, 1041, 1023, 1, 1025, 1042, 1024, 1, 1026, 1043, 1025, 1, 1027, 1044, 1026, 1, 1028, 1045, 1027, 1, 1029, 1046, 1028, 1, 1030, 1047, 1029, 1, 1031, 1048, 1030, 1, 1014, 1049, 1031, 1, 1015, 1014, 1022, 1, 1048, 1049, 1043, 1, 1050, 1061, 1060, 1, 1051, 1062, 1061, 1, 1052, 1063, 1062, 1, 1054, 1063, 1053, 1, 1055, 1064, 1054, 1, 1055, 1066, 1065, 1, 1056, 1067, 1066, 1, 1058, 1067, 1057, 1, 1059, 1068, 1058, 1, 1050, 1069, 1059, 1, 1061, 1070, 1060, 1, 1062, 1071, 1061, 1, 1063, 1072, 1062, 1, 1064, 1073, 1063, 1, 1065, 1074, 1064, 1, 1066, 1075, 1065, 1, 1067, 1076, 1066, 1, 1068, 1077, 1067, 1, 1069, 1078, 1068, 1, 1060, 1079, 1069, 1, 1071, 1080, 1070, 1, 1072, 1081, 1071, 1, 1072, 1083, 1082, 1, 1073, 1084, 1083, 1, 1074, 1085, 1084, 1, 1076, 1085, 1075, 1, 1077, 1086, 1076, 1, 1078, 1087, 1077, 1, 1078, 1089, 1088, 1, 1079, 1080, 1089, 1, 1052, 1051, 1058, 1, 1087, 1088, 1083, 1, 1091, 1096, 1090, 4, 1092, 1097, 1091, 4, 1092, 1099, 1098, 4, 1094, 1099, 1093, 4, 1095, 1100, 1094, 4, 1095, 1096, 1101, 4, 1096, 1103, 1102, 4, 1098, 1103, 1097, 4, 1099, 1104, 1098, 4, 1099, 1106, 1105, 4, 1101, 1106, 1100, 4, 1096, 1107, 1101, 4, 1091, 1090, 1094, 4, 1105, 1106, 1107, 4, 1112, 1110, 1109, 1, 1115, 1117, 1114, 1, 1109, 1113, 1108, 1, 1109, 1115, 1114, 1, 1111, 1115, 1110, 1, 1112, 1116, 1111, 1, 1112, 1113, 1117, 1, 1118, 1125, 1124, 4, 1120, 1125, 1119, 4, 1121, 1126, 1120, 4, 1121, 1128, 1127, 4, 1123, 1128, 1122, 4, 1118, 1129, 1123, 4, 1125, 1130, 1124, 4, 1126, 1131, 1125, 4, 1126, 1133, 1132, 4, 1128, 1133, 1127, 4, 1129, 1134, 1128, 4, 1129, 1130, 1135, 4, 1120, 1119, 1118, 4, 1134, 1135, 1131, 4, 1136, 1143, 1142, 4, 1138, 1143, 1137, 4, 1139, 1144, 1138, 4, 1139, 1146, 1145, 4, 1141, 1146, 1140, 4, 1136, 1147, 1141, 4, 1143, 1148, 1142, 4, 1144, 1149, 1143, 4, 1144, 1151, 1150, 4, 1146, 1151, 1145, 4, 1146, 1153, 1152, 4, 1147, 1148, 1153, 4, 1138, 1137, 1136, 4, 1149, 1151, 1153, 4, 1154, 1161, 1160, 4, 1155, 1162, 1161, 4, 1157, 1162, 1156, 4, 1157, 1164, 1163, 4, 1159, 1164, 1158, 4, 1154, 1165, 1159, 4, 1161, 1166, 1160, 4, 1162, 1167, 1161, 4, 1162, 1169, 1168, 4, 1164, 1169, 1163, 4, 1165, 1170, 1164, 4, 1165, 1166, 1171, 4, 1156, 1155, 1154, 4, 1167, 1169, 1171, 4, 1172, 1179, 1178, 4, 1174, 1179, 1173, 4, 1175, 1180, 1174, 4, 1175, 1182, 1181, 4, 1177, 1182, 1176, 4, 1172, 1183, 1177, 4, 1179, 1184, 1178, 4, 1180, 1185, 1179, 4, 1180, 1187, 1186, 4, 1182, 1187, 1181, 4, 1182, 1189, 1188, 4, 1183, 1184, 1189, 4, 1174, 1173, 1172, 4, 1185, 1187, 1189, 4, 1190, 1197, 1196, 4, 1192, 1197, 1191, 4, 1193, 1198, 1192, 4, 1193, 1200, 1199, 4, 1195, 1200, 1194, 4, 1190, 1201, 1195, 4, 1197, 1202, 1196, 4, 1197, 1204, 1203, 4, 1198, 1205, 1204, 4, 1200, 1205, 1199, 4, 1201, 1206, 1200, 4, 1201, 1202, 1207, 4, 1194, 1192, 1190, 4, 1205, 1206, 1207, 4, 1208, 1215, 1214, 4, 1210, 1215, 1209, 4, 1211, 1216, 1210, 4, 1211, 1218, 1217, 4, 1213, 1218, 1212, 4, 1208, 1219, 1213, 4, 1215, 1220, 1214, 4, 1216, 1221, 1215, 4, 1216, 1223, 1222, 4, 1218, 1223, 1217, 4, 1219, 1224, 1218, 4, 1219, 1220, 1225, 4, 1210, 1209, 1208, 4, 1224, 1225, 1221, 4, 0, 1, 17, 15, 1, 2, 18, 15, 2, 3, 19, 15, 3, 4, 20, 15, 5, 21, 20, 15, 6, 22, 21, 15, 7, 23, 22, 15, 8, 24, 23, 15, 8, 9, 25, 15, 9, 10, 26, 15, 10, 11, 27, 15, 11, 12, 28, 15, 13, 29, 28, 15, 14, 30, 29, 15, 15, 31, 30, 15, 0, 16, 31, 15, 17, 33, 32, 15, 18, 34, 33, 15, 19, 35, 34, 15, 20, 36, 35, 15, 20, 21, 37, 15, 21, 22, 38, 15, 22, 23, 39, 15, 23, 24, 40, 15, 25, 41, 40, 15, 26, 42, 41, 15, 27, 43, 42, 15, 28, 44, 43, 15, 28, 29, 45, 15, 29, 30, 46, 15, 30, 31, 47, 15, 31, 16, 32, 15, 33, 49, 48, 15, 34, 50, 49, 15, 35, 51, 50, 15, 36, 52, 51, 15, 36, 37, 53, 15, 37, 38, 54, 15, 38, 39, 55, 15, 39, 40, 56, 15, 41, 57, 56, 15, 42, 58, 57, 15, 43, 59, 58, 15, 44, 60, 59, 15, 44, 45, 61, 15, 45, 46, 62, 15, 46, 47, 63, 15, 47, 32, 48, 15, 48, 49, 65, 15, 49, 50, 66, 15, 50, 51, 67, 15, 51, 52, 68, 15, 53, 69, 68, 15, 54, 70, 69, 15, 55, 71, 70, 15, 56, 72, 71, 15, 56, 57, 73, 15, 57, 58, 74, 15, 58, 59, 75, 15, 59, 60, 76, 15, 61, 77, 76, 15, 62, 78, 77, 15, 63, 79, 78, 15, 48, 64, 79, 15, 64, 65, 81, 15, 65, 66, 82, 15, 66, 67, 83, 15, 67, 68, 84, 15, 69, 85, 84, 15, 70, 86, 85, 15, 71, 87, 86, 15, 72, 88, 87, 15, 72, 73, 89, 15, 73, 74, 90, 15, 74, 75, 91, 15, 75, 76, 92, 15, 77, 93, 92, 15, 78, 94, 93, 15, 79, 95, 94, 15, 64, 80, 95, 15, 0, 15, 8, 15, 15, 14, 9, 15, 8, 15, 9, 15, 14, 13, 11, 15, 13, 12, 11, 15, 11, 10, 14, 15, 10, 9, 14, 15, 8, 7, 1, 15, 7, 6, 2, 15, 6, 5, 2, 15, 5, 4, 3, 15, 2, 5, 3, 15, 2, 1, 7, 15, 95, 80, 81, 15, 81, 82, 95, 15, 82, 83, 95, 15, 83, 84, 85, 15, 85, 86, 83, 15, 86, 87, 83, 15, 87, 88, 89, 15, 89, 90, 87, 15, 90, 91, 87, 15, 91, 92, 93, 15, 93, 94, 91, 15, 94, 95, 91, 15, 95, 83, 87, 15, 96, 97, 113, 5, 97, 98, 114, 5, 98, 99, 115, 5, 99, 100, 116, 5, 101, 117, 116, 5, 102, 118, 117, 5, 103, 119, 118, 5, 104, 120, 119, 5, 104, 105, 121, 5, 105, 106, 122, 5, 106, 107, 123, 5, 107, 108, 124, 5, 109, 125, 124, 5, 110, 126, 125, 5, 111, 127, 126, 5, 96, 112, 127, 5, 96, 111, 110, 5, 110, 109, 96, 5, 109, 108, 96, 5, 108, 107, 104, 5, 107, 106, 104, 5, 106, 105, 104, 5, 104, 103, 100, 5, 103, 102, 100, 5, 102, 101, 100, 5, 100, 99, 98, 5, 98, 97, 100, 5, 97, 96, 100, 5, 96, 108, 104, 5, 127, 112, 113, 5, 113, 114, 127, 5, 114, 115, 126, 5, 127, 114, 126, 5, 115, 116, 124, 5, 116, 117, 123, 5, 117, 118, 123, 5, 118, 119, 122, 5, 123, 118, 122, 5, 119, 120, 121, 5, 121, 122, 119, 5, 123, 124, 116, 5, 124, 125, 115, 5, 129, 153, 152, 3, 130, 154, 153, 3, 131, 155, 154, 3, 132, 156, 155, 3, 133, 157, 156, 3, 134, 158, 157, 3, 134, 135, 159, 3, 135, 136, 160, 3, 136, 137, 161, 3, 137, 138, 162, 3, 138, 139, 163, 3, 139, 140, 164, 3, 141, 165, 164, 3, 142, 166, 165, 3, 143, 167, 166, 3, 144, 168, 167, 3, 145, 169, 168, 3, 146, 170, 169, 3, 146, 147, 171, 3, 147, 148, 172, 3, 148, 149, 173, 3, 149, 150, 174, 3, 150, 151, 175, 3, 151, 128, 152, 3, 152, 153, 177, 3, 153, 154, 178, 3, 154, 155, 179, 3, 155, 156, 180, 3, 156, 157, 181, 3, 157, 158, 182, 3, 159, 183, 182, 3, 160, 184, 183, 3, 161, 185, 184, 3, 162, 186, 185, 3, 163, 187, 186, 3, 164, 188, 187, 3, 164, 165, 189, 3, 165, 166, 190, 3, 166, 167, 191, 3, 167, 168, 192, 3, 168, 169, 193, 3, 169, 170, 194, 3, 171, 195, 194, 3, 172, 196, 195, 3, 173, 197, 196, 3, 174, 198, 197, 3, 175, 199, 198, 3, 152, 176, 199, 3, 176, 177, 201, 3, 177, 178, 202, 3, 178, 179, 203, 3, 179, 180, 204, 3, 180, 181, 205, 3, 181, 182, 206, 3, 183, 207, 206, 3, 184, 208, 207, 3, 185, 209, 208, 3, 186, 210, 209, 3, 187, 211, 210, 3, 188, 212, 211, 3, 188, 189, 213, 3, 189, 190, 214, 3, 190, 191, 215, 3, 191, 192, 216, 3, 192, 193, 217, 3, 193, 194, 218, 3, 195, 219, 218, 3, 196, 220, 219, 3, 197, 221, 220, 3, 198, 222, 221, 3, 199, 223, 222, 3, 176, 200, 223, 3, 200, 201, 225, 3, 201, 202, 226, 3, 202, 203, 227, 3, 203, 204, 228, 3, 204, 205, 229, 3, 205, 206, 230, 3, 207, 231, 230, 3, 208, 232, 231, 3, 209, 233, 232, 3, 210, 234, 233, 3, 211, 235, 234, 3, 212, 236, 235, 3, 212, 213, 237, 3, 213, 214, 238, 3, 214, 215, 239, 3, 215, 216, 240, 3, 216, 217, 241, 3, 217, 218, 242, 3, 219, 243, 242, 3, 220, 244, 243, 3, 221, 245, 244, 3, 222, 246, 245, 3, 223, 247, 246, 3, 200, 224, 247, 3, 224, 225, 249, 3, 225, 226, 250, 3, 226, 227, 251, 3, 227, 228, 252, 3, 228, 229, 253, 3, 229, 230, 254, 3, 231, 255, 254, 3, 232, 256, 255, 3, 233, 257, 256, 3, 234, 258, 257, 3, 235, 259, 258, 3, 236, 260, 259, 3, 236, 237, 261, 3, 237, 238, 262, 3, 238, 239, 263, 3, 239, 240, 264, 3, 240, 241, 265, 3, 241, 242, 266, 3, 243, 267, 266, 3, 244, 268, 267, 3, 245, 269, 268, 3, 246, 270, 269, 3, 247, 271, 270, 3, 224, 248, 271, 3, 128, 151, 141, 3, 151, 150, 142, 3, 150, 149, 143, 3, 149, 148, 144, 3, 148, 147, 145, 3, 147, 146, 145, 3, 145, 144, 148, 3, 144, 143, 149, 3, 143, 142, 150, 3, 142, 141, 151, 3, 141, 140, 128, 3, 140, 139, 128, 3, 139, 138, 129, 3, 128, 139, 129, 3, 138, 137, 130, 3, 137, 136, 131, 3, 130, 137, 131, 3, 136, 135, 132, 3, 135, 134, 133, 3, 132, 135, 133, 3, 132, 131, 136, 3, 271, 248, 249, 3, 249, 250, 271, 3, 250, 251, 270, 3, 271, 250, 270, 3, 251, 252, 268, 3, 252, 253, 267, 3, 253, 254, 267, 3, 254, 255, 266, 3, 267, 254, 266, 3, 255, 256, 264, 3, 256, 257, 263, 3, 257, 258, 263, 3, 258, 259, 262, 3, 263, 258, 262, 3, 259, 260, 261, 3, 261, 262, 259, 3, 263, 264, 256, 3, 264, 265, 255, 3, 265, 266, 255, 3, 267, 268, 252, 3, 268, 269, 251, 3, 273, 297, 296, 3, 274, 298, 297, 3, 275, 299, 298, 3, 276, 300, 299, 3, 277, 301, 300, 3, 278, 302, 301, 3, 278, 279, 303, 3, 279, 280, 304, 3, 280, 281, 305, 3, 281, 282, 306, 3, 282, 283, 307, 3, 283, 284, 308, 3, 284, 285, 309, 3, 286, 310, 309, 3, 287, 311, 310, 3, 288, 312, 311, 3, 289, 313, 312, 3, 290, 314, 313, 3, 290, 291, 315, 3, 291, 292, 316, 3, 292, 293, 317, 3, 293, 294, 318, 3, 294, 295, 319, 3, 295, 272, 296, 3, 297, 321, 320, 3, 297, 298, 322, 3, 298, 299, 323, 3, 299, 300, 324, 3, 300, 301, 325, 3, 302, 326, 325, 3, 303, 327, 326, 3, 304, 328, 327, 3, 305, 329, 328, 3, 306, 330, 329, 3, 307, 331, 330, 3, 307, 308, 332, 3, 308, 309, 333, 3, 309, 310, 334, 3, 310, 311, 335, 3, 311, 312, 336, 3, 312, 313, 337, 3, 313, 314, 338, 3, 314, 315, 339, 3, 316, 340, 339, 3, 317, 341, 340, 3, 318, 342, 341, 3, 319, 343, 342, 3, 296, 320, 343, 3, 272, 295, 285, 3, 295, 294, 286, 3, 294, 293, 287, 3, 293, 292, 288, 3, 292, 291, 289, 3, 291, 290, 289, 3, 289, 288, 292, 3, 288, 287, 293, 3, 287, 286, 294, 3, 286, 285, 295, 3, 285, 284, 272, 3, 284, 283, 273, 3, 283, 282, 274, 3, 284, 273, 272, 3, 282, 281, 275, 3, 281, 280, 276, 3, 282, 275, 274, 3, 280, 279, 277, 3, 279, 278, 277, 3, 277, 276, 280, 3, 276, 275, 281, 3, 343, 320, 333, 3, 320, 321, 332, 3, 332, 321, 331, 3, 321, 322, 331, 3, 322, 323, 330, 3, 331, 322, 330, 3, 323, 324, 329, 3, 324, 325, 328, 3, 328, 325, 327, 3, 325, 326, 327, 3, 328, 329, 324, 3, 329, 330, 323, 3, 332, 333, 320, 3, 333, 334, 343, 3, 334, 335, 342, 3, 343, 334, 342, 3, 335, 336, 341, 3, 336, 337, 340, 3, 340, 337, 339, 3, 337, 338, 339, 3, 340, 341, 336, 3, 345, 369, 368, 3, 346, 370, 369, 3, 347, 371, 370, 3, 348, 372, 371, 3, 349, 373, 372, 3, 350, 374, 373, 3, 350, 351, 375, 3, 351, 352, 376, 3, 352, 353, 377, 3, 353, 354, 378, 3, 354, 355, 379, 3, 356, 380, 379, 3, 357, 381, 380, 3, 358, 382, 381, 3, 359, 383, 382, 3, 360, 384, 383, 3, 361, 385, 384, 3, 362, 386, 385, 3, 362, 363, 387, 3, 363, 364, 388, 3, 364, 365, 389, 3, 365, 366, 390, 3, 366, 367, 391, 3, 367, 344, 368, 3, 368, 369, 393, 3, 369, 370, 394, 3, 370, 371, 395, 3, 371, 372, 396, 3, 372, 373, 397, 3, 374, 398, 397, 3, 375, 399, 398, 3, 376, 400, 399, 3, 377, 401, 400, 3, 378, 402, 401, 3, 379, 403, 402, 3, 380, 404, 403, 3, 381, 405, 404, 3, 381, 382, 406, 3, 382, 383, 407, 3, 383, 384, 408, 3, 384, 385, 409, 3, 385, 386, 410, 3, 386, 387, 411, 3, 388, 412, 411, 3, 389, 413, 412, 3, 390, 414, 413, 3, 391, 415, 414, 3, 391, 368, 392, 3, 344, 367, 356, 3, 367, 366, 357, 3, 357, 366, 358, 3, 366, 365, 358, 3, 365, 364, 359, 3, 359, 364, 360, 3, 364, 363, 360, 3, 363, 362, 361, 3, 360, 363, 361, 3, 359, 358, 365, 3, 357, 356, 367, 3, 356, 355, 344, 3, 355, 354, 345, 3, 344, 355, 345, 3, 354, 353, 346, 3, 353, 352, 347, 3, 346, 353, 347, 3, 352, 351, 348, 3, 351, 350, 349, 3, 348, 351, 349, 3, 348, 347, 352, 3, 415, 392, 404, 3, 392, 393, 403, 3, 393, 394, 402, 3, 394, 395, 401, 3, 393, 402, 403, 3, 395, 396, 400, 3, 396, 397, 399, 3, 397, 398, 399, 3, 399, 400, 396, 3, 400, 401, 395, 3, 401, 402, 394, 3, 403, 404, 392, 3, 404, 405, 415, 3, 405, 406, 414, 3, 406, 407, 413, 3, 405, 414, 415, 3, 407, 408, 412, 3, 408, 409, 411, 3, 409, 410, 411, 3, 411, 412, 408, 3, 412, 413, 407, 3, 417, 441, 440, 3, 418, 442, 441, 3, 419, 443, 442, 3, 420, 444, 443, 3, 421, 445, 444, 3, 422, 446, 445, 3, 423, 447, 446, 3, 423, 424, 448, 3, 424, 425, 449, 3, 425, 426, 450, 3, 426, 427, 451, 3, 427, 428, 452, 3, 428, 429, 453, 3, 430, 454, 453, 3, 431, 455, 454, 3, 432, 456, 455, 3, 433, 457, 456, 3, 434, 458, 457, 3, 434, 435, 459, 3, 435, 436, 460, 3, 436, 437, 461, 3, 437, 438, 462, 3, 438, 439, 463, 3, 439, 416, 440, 3, 441, 465, 464, 3, 441, 442, 466, 3, 442, 443, 467, 3, 443, 444, 468, 3, 444, 445, 469, 3, 446, 470, 469, 3, 447, 471, 470, 3, 448, 472, 471, 3, 449, 473, 472, 3, 450, 474, 473, 3, 451, 475, 474, 3, 451, 452, 476, 3, 452, 453, 477, 3, 453, 454, 478, 3, 454, 455, 479, 3, 455, 456, 480, 3, 456, 457, 481, 3, 457, 458, 482, 3, 458, 459, 483, 3, 460, 484, 483, 3, 461, 485, 484, 3, 462, 486, 485, 3, 463, 487, 486, 3, 440, 464, 487, 3, 416, 439, 429, 3, 439, 438, 430, 3, 438, 437, 431, 3, 437, 436, 432, 3, 436, 435, 433, 3, 435, 434, 433, 3, 433, 432, 436, 3, 432, 431, 437, 3, 431, 430, 438, 3, 430, 429, 439, 3, 429, 428, 416, 3, 428, 427, 417, 3, 427, 426, 418, 3, 428, 417, 416, 3, 426, 425, 419, 3, 425, 424, 420, 3, 426, 419, 418, 3, 424, 423, 421, 3, 423, 422, 421, 3, 421, 420, 424, 3, 420, 419, 425, 3, 487, 464, 477, 3, 464, 465, 476, 3, 476, 465, 475, 3, 465, 466, 475, 3, 466, 467, 474, 3, 475, 466, 474, 3, 467, 468, 473, 3, 468, 469, 472, 3, 472, 469, 471, 3, 469, 470, 471, 3, 472, 473, 468, 3, 473, 474, 467, 3, 476, 477, 464, 3, 477, 478, 487, 3, 478, 479, 486, 3, 487, 478, 486, 3, 479, 480, 485, 3, 480, 481, 484, 3, 484, 481, 483, 3, 481, 482, 483, 3, 484, 485, 480, 3, 489, 497, 496, 4, 490, 498, 497, 4, 490, 491, 499, 4, 491, 492, 500, 4, 493, 501, 500, 4, 494, 502, 501, 4, 494, 495, 503, 4, 495, 488, 496, 4, 496, 497, 505, 4, 497, 498, 506, 4, 499, 507, 506, 4, 500, 508, 507, 4, 500, 501, 509, 4, 501, 502, 510, 4, 503, 511, 510, 4, 496, 504, 511, 4, 488, 495, 494, 4, 494, 493, 492, 4, 492, 491, 490, 4, 490, 489, 488, 4, 488, 494, 492, 4, 511, 504, 507, 4, 504, 505, 507, 4, 505, 506, 507, 4, 507, 508, 511, 4, 508, 509, 511, 4, 513, 521, 520, 3, 514, 522, 521, 3, 514, 515, 523, 3, 515, 516, 524, 3, 517, 525, 524, 3, 518, 526, 525, 3, 518, 519, 527, 3, 519, 512, 520, 3, 520, 521, 529, 3, 521, 522, 530, 3, 523, 531, 530, 3, 524, 532, 531, 3, 524, 525, 533, 3, 525, 526, 534, 3, 527, 535, 534, 3, 520, 528, 535, 3, 512, 519, 518, 3, 518, 517, 516, 3, 516, 515, 514, 3, 514, 513, 512, 3, 512, 518, 516, 3, 535, 528, 531, 3, 528, 529, 531, 3, 529, 530, 531, 3, 531, 532, 535, 3, 532, 533, 535, 3, 540, 536, 537, 2, 537, 538, 539, 2, 541, 545, 542, 2, 545, 544, 542, 2, 541, 542, 537, 2, 542, 543, 538, 2, 538, 543, 544, 2, 539, 544, 545, 2, 540, 545, 541, 2, 546, 547, 548, 4, 552, 551, 550, 4, 550, 551, 547, 4, 547, 551, 552, 4, 548, 552, 553, 4, 549, 553, 550, 4, 555, 558, 557, 7, 556, 559, 558, 7, 556, 554, 557, 7, 563, 562, 561, 2, 567, 564, 565, 2, 561, 565, 564, 2, 561, 562, 566, 2, 562, 563, 567, 2, 560, 564, 567, 2, 571, 570, 569, 2, 575, 572, 573, 2, 569, 573, 572, 2, 569, 570, 574, 2, 570, 571, 575, 2, 568, 572, 575, 2, 579, 578, 577, 2, 583, 580, 581, 2, 577, 581, 580, 2, 577, 578, 582, 2, 578, 579, 583, 2, 576, 580, 583, 2, 585, 586, 587, 3, 591, 590, 589, 3, 588, 589, 585, 3, 585, 589, 590, 3, 586, 590, 591, 3, 591, 588, 584, 3, 593, 592, 596, 2, 596, 595, 593, 2, 600, 601, 598, 2, 601, 597, 598, 2, 593, 598, 597, 2, 594, 599, 598, 2, 594, 595, 600, 2, 595, 596, 601, 2, 596, 592, 597, 2, 602, 605, 604, 4, 606, 607, 608, 4, 603, 607, 606, 4, 603, 604, 608, 4, 604, 605, 609, 4, 605, 602, 606, 4, 613, 614, 611, 7, 614, 615, 612, 7, 612, 615, 613, 7, 617, 618, 619, 2, 623, 622, 621, 2, 620, 621, 617, 2, 617, 621, 622, 2, 618, 622, 623, 2, 623, 620, 616, 2, 625, 626, 627, 2, 631, 630, 629, 2, 628, 629, 625, 2, 625, 629, 630, 2, 626, 630, 631, 2, 631, 628, 624, 2, 633, 634, 635, 2, 639, 638, 637, 2, 636, 637, 633, 2, 633, 637, 638, 2, 634, 638, 639, 2, 639, 636, 632, 2, 643, 642, 641, 3, 647, 644, 645, 3, 641, 645, 644, 3, 641, 642, 646, 3, 642, 643, 647, 3, 640, 644, 647, 3, 649, 665, 664, 1, 650, 666, 665, 1, 651, 667, 666, 1, 652, 668, 667, 1, 653, 669, 668, 1, 654, 670, 669, 1, 655, 671, 670, 1, 656, 672, 671, 1, 657, 673, 672, 1, 658, 674, 673, 1, 659, 675, 674, 1, 660, 676, 675, 1, 661, 677, 676, 1, 662, 678, 677, 1, 663, 679, 678, 1, 648, 664, 679, 1, 648, 663, 656, 1, 663, 662, 657, 1, 656, 663, 657, 1, 662, 661, 659, 1, 661, 660, 659, 1, 659, 658, 662, 1, 658, 657, 662, 1, 656, 655, 648, 1, 655, 654, 649, 1, 648, 655, 649, 1, 654, 653, 650, 1, 653, 652, 651, 1, 650, 653, 651, 1, 679, 664, 672, 1, 664, 665, 671, 1, 665, 666, 671, 1, 666, 667, 670, 1, 671, 666, 670, 1, 667, 668, 669, 1, 669, 670, 667, 1, 671, 672, 664, 1, 672, 673, 679, 1, 673, 674, 679, 1, 674, 675, 678, 1, 679, 674, 678, 1, 675, 676, 677, 1, 681, 697, 696, 4, 682, 698, 697, 4, 683, 699, 698, 4, 684, 700, 699, 4, 685, 701, 700, 4, 686, 702, 701, 4, 687, 703, 702, 4, 688, 704, 703, 4, 689, 705, 704, 4, 690, 706, 705, 4, 691, 707, 706, 4, 692, 708, 707, 4, 693, 709, 708, 4, 694, 710, 709, 4, 695, 711, 710, 4, 680, 696, 711, 4, 680, 695, 688, 4, 695, 694, 689, 4, 688, 695, 689, 4, 694, 693, 691, 4, 693, 692, 691, 4, 691, 690, 694, 4, 690, 689, 694, 4, 688, 687, 681, 4, 687, 686, 682, 4, 686, 685, 682, 4, 685, 684, 683, 4, 682, 685, 683, 4, 682, 681, 687, 4, 711, 696, 704, 4, 696, 697, 703, 4, 697, 698, 703, 4, 698, 699, 702, 4, 703, 698, 702, 4, 699, 700, 701, 4, 701, 702, 699, 4, 703, 704, 696, 4, 704, 705, 711, 4, 705, 706, 711, 4, 706, 707, 710, 4, 711, 706, 710, 4, 707, 708, 709, 4, 713, 717, 716, 4, 713, 714, 718, 4, 715, 719, 718, 4, 715, 712, 716, 4, 716, 717, 721, 4, 718, 722, 721, 4, 718, 719, 723, 4, 716, 720, 723, 4, 715, 714, 713, 4, 721, 722, 723, 4, 725, 729, 728, 8, 725, 726, 730, 8, 727, 731, 730, 8, 727, 724, 728, 8, 728, 729, 733, 8, 730, 734, 733, 8, 730, 731, 735, 8, 728, 732, 735, 8, 727, 726, 725, 8, 733, 734, 735, 8, 737, 753, 752, 2, 738, 754, 753, 2, 739, 755, 754, 2, 740, 756, 755, 2, 740, 741, 757, 2, 741, 742, 758, 2, 742, 743, 759, 2, 743, 744, 760, 2, 745, 761, 760, 2, 746, 762, 761, 2, 747, 763, 762, 2, 748, 764, 763, 2, 748, 749, 765, 2, 749, 750, 766, 2, 750, 751, 767, 2, 751, 736, 752, 2, 753, 769, 768, 2, 754, 770, 769, 2, 755, 771, 770, 2, 756, 772, 771, 2, 756, 757, 773, 2, 757, 758, 774, 2, 758, 759, 775, 2, 759, 760, 776, 2, 761, 777, 776, 2, 762, 778, 777, 2, 763, 779, 778, 2, 764, 780, 779, 2, 764, 765, 781, 2, 765, 766, 782, 2, 766, 767, 783, 2, 767, 752, 768, 2, 768, 769, 785, 2, 769, 770, 786, 2, 770, 771, 787, 2, 771, 772, 788, 2, 773, 789, 788, 2, 774, 790, 789, 2, 775, 791, 790, 2, 776, 792, 791, 2, 776, 777, 793, 2, 777, 778, 794, 2, 778, 779, 795, 2, 779, 780, 796, 2, 781, 797, 796, 2, 782, 798, 797, 2, 783, 799, 798, 2, 768, 784, 799, 2, 736, 751, 744, 2, 751, 750, 745, 2, 744, 751, 745, 2, 750, 749, 747, 2, 749, 748, 747, 2, 747, 746, 750, 2, 746, 745, 750, 2, 744, 743, 737, 2, 743, 742, 738, 2, 742, 741, 738, 2, 741, 740, 739, 2, 738, 741, 739, 2, 738, 737, 743, 2, 799, 784, 792, 2, 784, 785, 791, 2, 785, 786, 791, 2, 786, 787, 790, 2, 791, 786, 790, 2, 787, 788, 789, 2, 789, 790, 787, 2, 791, 792, 784, 2, 792, 793, 799, 2, 793, 794, 799, 2, 794, 795, 798, 2, 799, 794, 798, 2, 795, 796, 797, 2, 803, 802, 801, 2, 807, 804, 805, 2, 800, 801, 805, 2, 802, 806, 805, 2, 803, 807, 806, 2, 803, 800, 804, 2, 811, 810, 809, 2, 815, 812, 813, 2, 808, 809, 813, 2, 810, 814, 813, 2, 811, 815, 814, 2, 811, 808, 812, 2, 819, 818, 817, 2, 823, 820, 821, 2, 816, 817, 821, 2, 818, 822, 821, 2, 819, 823, 822, 2, 819, 816, 820, 2, 825, 843, 842, 1, 826, 844, 843, 1, 827, 845, 844, 1, 828, 846, 845, 1, 829, 847, 846, 1, 830, 848, 847, 1, 831, 849, 848, 1, 832, 850, 849, 1, 833, 851, 850, 1, 834, 852, 851, 1, 835, 853, 852, 1, 836, 854, 853, 1, 837, 855, 854, 1, 838, 856, 855, 1, 839, 857, 856, 1, 840, 858, 857, 1, 841, 859, 858, 1, 824, 842, 859, 1, 824, 841, 834, 1, 841, 840, 834, 1, 840, 839, 836, 1, 839, 838, 836, 1, 838, 837, 836, 1, 836, 835, 840, 1, 835, 834, 840, 1, 834, 833, 824, 1, 833, 832, 824, 1, 832, 831, 826, 1, 831, 830, 826, 1, 830, 829, 828, 1, 828, 827, 830, 1, 827, 826, 830, 1, 826, 825, 832, 1, 859, 842, 851, 1, 842, 843, 851, 1, 843, 844, 849, 1, 844, 845, 849, 1, 845, 846, 847, 1, 847, 848, 845, 1, 848, 849, 845, 1, 849, 850, 843, 1, 850, 851, 843, 1, 851, 852, 859, 1, 852, 853, 859, 1, 853, 854, 857, 1, 854, 855, 857, 1, 855, 856, 857, 1, 857, 858, 853, 1, 861, 879, 878, 1, 862, 880, 879, 1, 863, 881, 880, 1, 864, 882, 881, 1, 865, 883, 882, 1, 866, 884, 883, 1, 867, 885, 884, 1, 868, 886, 885, 1, 869, 887, 886, 1, 870, 888, 887, 1, 871, 889, 888, 1, 872, 890, 889, 1, 873, 891, 890, 1, 874, 892, 891, 1, 875, 893, 892, 1, 876, 894, 893, 1, 877, 895, 894, 1, 860, 878, 895, 1, 860, 877, 870, 1, 877, 876, 870, 1, 876, 875, 872, 1, 875, 874, 872, 1, 874, 873, 872, 1, 872, 871, 876, 1, 871, 870, 876, 1, 870, 869, 860, 1, 869, 868, 860, 1, 868, 867, 862, 1, 867, 866, 862, 1, 866, 865, 864, 1, 864, 863, 866, 1, 863, 862, 866, 1, 862, 861, 868, 1, 895, 878, 887, 1, 878, 879, 887, 1, 879, 880, 885, 1, 880, 881, 885, 1, 881, 882, 883, 1, 883, 884, 881, 1, 884, 885, 881, 1, 885, 886, 879, 1, 886, 887, 879, 1, 887, 888, 895, 1, 888, 889, 895, 1, 889, 890, 893, 1, 890, 891, 893, 1, 891, 892, 893, 1, 893, 894, 889, 1, 896, 897, 907, 1, 897, 898, 908, 1, 899, 909, 908, 1, 900, 910, 909, 1, 901, 911, 910, 1, 901, 902, 912, 1, 902, 903, 913, 1, 904, 914, 913, 1, 905, 915, 914, 1, 896, 906, 915, 1, 907, 917, 916, 1, 908, 918, 917, 1, 909, 919, 918, 1, 910, 920, 919, 1, 911, 921, 920, 1, 912, 922, 921, 1, 913, 923, 922, 1, 914, 924, 923, 1, 915, 925, 924, 1, 906, 916, 925, 1, 917, 927, 926, 1, 918, 928, 927, 1, 918, 919, 929, 1, 919, 920, 930, 1, 920, 921, 931, 1, 922, 932, 931, 1, 923, 933, 932, 1, 924, 934, 933, 1, 924, 925, 935, 1, 925, 916, 926, 1, 896, 905, 897, 1, 905, 904, 897, 1, 904, 903, 898, 1, 903, 902, 899, 1, 898, 903, 899, 1, 902, 901, 900, 1, 900, 899, 902, 1, 935, 926, 927, 1, 927, 928, 935, 1, 928, 929, 934, 1, 935, 928, 934, 1, 929, 930, 933, 1, 930, 931, 932, 1, 933, 930, 932, 1, 937, 943, 942, 4, 938, 944, 943, 4, 938, 939, 945, 4, 940, 946, 945, 4, 941, 947, 946, 4, 941, 936, 942, 4, 942, 943, 949, 4, 944, 950, 949, 4, 945, 951, 950, 4, 945, 946, 952, 4, 947, 953, 952, 4, 942, 948, 953, 4, 936, 941, 938, 4, 941, 940, 938, 4, 940, 939, 938, 4, 953, 948, 949, 4, 949, 950, 951, 4, 951, 952, 949, 4, 955, 956, 957, 2, 961, 960, 959, 2, 954, 958, 959, 2, 959, 960, 956, 2, 960, 961, 957, 2, 957, 961, 958, 2, 963, 964, 965, 2, 969, 968, 967, 2, 962, 966, 967, 2, 967, 968, 964, 2, 968, 969, 965, 2, 965, 969, 966, 2, 971, 972, 973, 2, 977, 976, 975, 2, 970, 974, 975, 2, 975, 976, 972, 2, 976, 977, 973, 2, 973, 977, 974, 2, 979, 997, 996, 1, 980, 998, 997, 1, 981, 999, 998, 1, 982, 1e3, 999, 1, 983, 1001, 1e3, 1, 984, 1002, 1001, 1, 985, 1003, 1002, 1, 986, 1004, 1003, 1, 987, 1005, 1004, 1, 988, 1006, 1005, 1, 989, 1007, 1006, 1, 990, 1008, 1007, 1, 991, 1009, 1008, 1, 992, 1010, 1009, 1, 993, 1011, 1010, 1, 994, 1012, 1011, 1, 995, 1013, 1012, 1, 978, 996, 1013, 1, 978, 995, 988, 1, 995, 994, 988, 1, 994, 993, 990, 1, 993, 992, 990, 1, 992, 991, 990, 1, 990, 989, 994, 1, 989, 988, 994, 1, 988, 987, 978, 1, 987, 986, 978, 1, 986, 985, 980, 1, 985, 984, 980, 1, 984, 983, 982, 1, 982, 981, 984, 1, 981, 980, 984, 1, 980, 979, 986, 1, 1013, 996, 1005, 1, 996, 997, 1005, 1, 997, 998, 1003, 1, 998, 999, 1003, 1, 999, 1e3, 1001, 1, 1001, 1002, 999, 1, 1002, 1003, 999, 1, 1003, 1004, 997, 1, 1004, 1005, 997, 1, 1005, 1006, 1013, 1, 1006, 1007, 1013, 1, 1007, 1008, 1011, 1, 1008, 1009, 1011, 1, 1009, 1010, 1011, 1, 1011, 1012, 1007, 1, 1015, 1033, 1032, 1, 1016, 1034, 1033, 1, 1017, 1035, 1034, 1, 1018, 1036, 1035, 1, 1019, 1037, 1036, 1, 1020, 1038, 1037, 1, 1021, 1039, 1038, 1, 1022, 1040, 1039, 1, 1023, 1041, 1040, 1, 1024, 1042, 1041, 1, 1025, 1043, 1042, 1, 1026, 1044, 1043, 1, 1027, 1045, 1044, 1, 1028, 1046, 1045, 1, 1029, 1047, 1046, 1, 1030, 1048, 1047, 1, 1031, 1049, 1048, 1, 1014, 1032, 1049, 1, 1014, 1031, 1024, 1, 1031, 1030, 1024, 1, 1030, 1029, 1026, 1, 1029, 1028, 1026, 1, 1028, 1027, 1026, 1, 1026, 1025, 1030, 1, 1025, 1024, 1030, 1, 1024, 1023, 1014, 1, 1023, 1022, 1014, 1, 1022, 1021, 1016, 1, 1021, 1020, 1016, 1, 1020, 1019, 1018, 1, 1018, 1017, 1020, 1, 1017, 1016, 1020, 1, 1016, 1015, 1022, 1, 1049, 1032, 1041, 1, 1032, 1033, 1041, 1, 1033, 1034, 1039, 1, 1034, 1035, 1039, 1, 1035, 1036, 1037, 1, 1037, 1038, 1035, 1, 1038, 1039, 1035, 1, 1039, 1040, 1033, 1, 1040, 1041, 1033, 1, 1041, 1042, 1049, 1, 1042, 1043, 1049, 1, 1043, 1044, 1047, 1, 1044, 1045, 1047, 1, 1045, 1046, 1047, 1, 1047, 1048, 1043, 1, 1050, 1051, 1061, 1, 1051, 1052, 1062, 1, 1052, 1053, 1063, 1, 1054, 1064, 1063, 1, 1055, 1065, 1064, 1, 1055, 1056, 1066, 1, 1056, 1057, 1067, 1, 1058, 1068, 1067, 1, 1059, 1069, 1068, 1, 1050, 1060, 1069, 1, 1061, 1071, 1070, 1, 1062, 1072, 1071, 1, 1063, 1073, 1072, 1, 1064, 1074, 1073, 1, 1065, 1075, 1074, 1, 1066, 1076, 1075, 1, 1067, 1077, 1076, 1, 1068, 1078, 1077, 1, 1069, 1079, 1078, 1, 1060, 1070, 1079, 1, 1071, 1081, 1080, 1, 1072, 1082, 1081, 1, 1072, 1073, 1083, 1, 1073, 1074, 1084, 1, 1074, 1075, 1085, 1, 1076, 1086, 1085, 1, 1077, 1087, 1086, 1, 1078, 1088, 1087, 1, 1078, 1079, 1089, 1, 1079, 1070, 1080, 1, 1050, 1059, 1051, 1, 1059, 1058, 1051, 1, 1058, 1057, 1052, 1, 1057, 1056, 1053, 1, 1052, 1057, 1053, 1, 1056, 1055, 1054, 1, 1054, 1053, 1056, 1, 1089, 1080, 1081, 1, 1081, 1082, 1089, 1, 1082, 1083, 1088, 1, 1089, 1082, 1088, 1, 1083, 1084, 1086, 1, 1084, 1085, 1086, 1, 1086, 1087, 1083, 1, 1091, 1097, 1096, 4, 1092, 1098, 1097, 4, 1092, 1093, 1099, 4, 1094, 1100, 1099, 4, 1095, 1101, 1100, 4, 1095, 1090, 1096, 4, 1096, 1097, 1103, 4, 1098, 1104, 1103, 4, 1099, 1105, 1104, 4, 1099, 1100, 1106, 4, 1101, 1107, 1106, 4, 1096, 1102, 1107, 4, 1090, 1095, 1094, 4, 1094, 1093, 1092, 4, 1092, 1091, 1094, 4, 1107, 1102, 1103, 4, 1103, 1104, 1107, 4, 1104, 1105, 1107, 4, 1109, 1108, 1112, 1, 1112, 1111, 1110, 1, 1116, 1117, 1115, 1, 1117, 1113, 1114, 1, 1109, 1114, 1113, 1, 1109, 1110, 1115, 1, 1111, 1116, 1115, 1, 1112, 1117, 1116, 1, 1112, 1108, 1113, 1, 1118, 1119, 1125, 4, 1120, 1126, 1125, 4, 1121, 1127, 1126, 4, 1121, 1122, 1128, 4, 1123, 1129, 1128, 4, 1118, 1124, 1129, 4, 1125, 1131, 1130, 4, 1126, 1132, 1131, 4, 1126, 1127, 1133, 4, 1128, 1134, 1133, 4, 1129, 1135, 1134, 4, 1129, 1124, 1130, 4, 1118, 1123, 1120, 4, 1123, 1122, 1120, 4, 1122, 1121, 1120, 4, 1135, 1130, 1131, 4, 1131, 1132, 1133, 4, 1133, 1134, 1131, 4, 1136, 1137, 1143, 4, 1138, 1144, 1143, 4, 1139, 1145, 1144, 4, 1139, 1140, 1146, 4, 1141, 1147, 1146, 4, 1136, 1142, 1147, 4, 1143, 1149, 1148, 4, 1144, 1150, 1149, 4, 1144, 1145, 1151, 4, 1146, 1152, 1151, 4, 1146, 1147, 1153, 4, 1147, 1142, 1148, 4, 1136, 1141, 1140, 4, 1140, 1139, 1136, 4, 1139, 1138, 1136, 4, 1153, 1148, 1149, 4, 1149, 1150, 1151, 4, 1151, 1152, 1153, 4, 1154, 1155, 1161, 4, 1155, 1156, 1162, 4, 1157, 1163, 1162, 4, 1157, 1158, 1164, 4, 1159, 1165, 1164, 4, 1154, 1160, 1165, 4, 1161, 1167, 1166, 4, 1162, 1168, 1167, 4, 1162, 1163, 1169, 4, 1164, 1170, 1169, 4, 1165, 1171, 1170, 4, 1165, 1160, 1166, 4, 1154, 1159, 1158, 4, 1158, 1157, 1154, 4, 1157, 1156, 1154, 4, 1171, 1166, 1167, 4, 1167, 1168, 1169, 4, 1169, 1170, 1171, 4, 1172, 1173, 1179, 4, 1174, 1180, 1179, 4, 1175, 1181, 1180, 4, 1175, 1176, 1182, 4, 1177, 1183, 1182, 4, 1172, 1178, 1183, 4, 1179, 1185, 1184, 4, 1180, 1186, 1185, 4, 1180, 1181, 1187, 4, 1182, 1188, 1187, 4, 1182, 1183, 1189, 4, 1183, 1178, 1184, 4, 1172, 1177, 1176, 4, 1176, 1175, 1172, 4, 1175, 1174, 1172, 4, 1189, 1184, 1185, 4, 1185, 1186, 1187, 4, 1187, 1188, 1189, 4, 1190, 1191, 1197, 4, 1192, 1198, 1197, 4, 1193, 1199, 1198, 4, 1193, 1194, 1200, 4, 1195, 1201, 1200, 4, 1190, 1196, 1201, 4, 1197, 1203, 1202, 4, 1197, 1198, 1204, 4, 1198, 1199, 1205, 4, 1200, 1206, 1205, 4, 1201, 1207, 1206, 4, 1201, 1196, 1202, 4, 1190, 1195, 1194, 4, 1194, 1193, 1192, 4, 1192, 1191, 1190, 4, 1207, 1202, 1205, 4, 1202, 1203, 1205, 4, 1203, 1204, 1205, 4, 1208, 1209, 1215, 4, 1210, 1216, 1215, 4, 1211, 1217, 1216, 4, 1211, 1212, 1218, 4, 1213, 1219, 1218, 4, 1208, 1214, 1219, 4, 1215, 1221, 1220, 4, 1216, 1222, 1221, 4, 1216, 1217, 1223, 4, 1218, 1224, 1223, 4, 1219, 1225, 1224, 4, 1219, 1214, 1220, 4, 1208, 1213, 1210, 4, 1213, 1212, 1210, 4, 1212, 1211, 1210, 4, 1225, 1220, 1221, 4, 1221, 1222, 1223, 4, 1223, 1224, 1221, 4]], "head2": [[0, -9.8, 7.2, 0.42, -9.8, 7.14, 0.81, -9.8, 6.94, 1.17, -9.8, 6.63, 1.46, -9.8, 6.22, 1.69, -9.8, 5.73, 1.83, -9.8, 5.18, 1.87, -9.8, 4.6, 1.83, -9.8, 4.02, 1.69, -9.8, 3.47, 1.46, -9.8, 2.98, 1.17, -9.8, 2.57, 0.81, -9.8, 2.26, 0.42, -9.8, 2.07, 0, -9.8, 2, -0.42, -9.8, 2.07, -0.81, -9.8, 2.26, -1.17, -9.8, 2.57, -1.46, -9.8, 2.98, -1.69, -9.8, 3.47, -1.83, -9.8, 4.02, -1.87, -9.8, 4.6, -1.83, -9.8, 5.18, -1.69, -9.8, 5.73, -1.46, -9.8, 6.22, -1.17, -9.8, 6.63, -0.81, -9.8, 6.94, -0.42, -9.8, 7.14, 0, -8.9, 7.4, 0.72, -8.9, 7.29, 1.4, -8.9, 6.97, 2.01, -8.9, 6.45, 2.52, -8.9, 5.75, 2.9, -8.9, 4.92, 3.14, -8.9, 3.99, 3.22, -8.9, 3.01, 3.14, -8.9, 2.03, 2.9, -8.9, 1.09, 2.52, -8.9, 0.26, 2.01, -8.9, -0.44, 1.4, -8.9, -0.96, 0.72, -8.9, -1.29, 0, -8.9, -1.4, -0.72, -8.9, -1.29, -1.4, -8.9, -0.96, -2.01, -8.9, -0.44, -2.52, -8.9, 0.26, -2.9, -8.9, 1.09, -3.14, -8.9, 2.03, -3.22, -8.9, 3.01, -3.14, -8.9, 3.99, -2.9, -8.9, 4.92, -2.52, -8.9, 5.75, -2.01, -8.9, 6.45, -1.4, -8.9, 6.97, -0.72, -8.9, 7.29, 0, -7.3, 7.53, 1.09, -7.3, 7.45, 2.13, -7.3, 7.07, 3.06, -7.3, 6.38, 3.84, -7.3, 5.44, 4.42, -7.3, 4.34, 4.79, -7.3, 3.13, 4.91, -7.3, 1.85, 4.79, -7.3, 0.59, 4.42, -7.3, -0.6, 3.84, -7.3, -1.67, 3.06, -7.3, -2.57, 2.13, -7.3, -3.24, 1.09, -7.3, -3.66, 0, -7.3, -3.8, -1.09, -7.3, -3.66, -2.13, -7.3, -3.24, -3.06, -7.3, -2.57, -3.84, -7.3, -1.67, -4.42, -7.3, -0.6, -4.79, -7.3, 0.59, -4.91, -7.3, 1.85, -4.79, -7.3, 3.13, -4.42, -7.3, 4.34, -3.84, -7.3, 5.44, -3.06, -7.3, 6.38, -2.13, -7.3, 7.07, -1.09, -7.3, 7.45, 0, -5.8, 7.75, 1.31, -5.8, 7.78, 2.55, -5.8, 7.39, 3.66, -5.8, 6.47, 4.59, -5.8, 5.31, 5.29, -5.8, 4.02, 5.73, -5.8, 2.62, 5.88, -5.8, 1.15, 5.73, -5.8, -0.3, 5.29, -5.8, -1.67, 4.59, -5.8, -2.9, 3.66, -5.8, -3.93, 2.55, -5.8, -4.71, 1.31, -5.8, -5.19, 0, -5.8, -5.35, -1.31, -5.8, -5.19, -2.55, -5.8, -4.71, -3.66, -5.8, -3.93, -4.59, -5.8, -2.9, -5.29, -5.8, -1.67, -5.73, -5.8, -0.3, -5.88, -5.8, 1.15, -5.73, -5.8, 2.62, -5.29, -5.8, 4.02, -4.59, -5.8, 5.31, -3.66, -5.8, 6.47, -2.55, -5.8, 7.39, -1.31, -5.8, 7.78, 0, -4.2, 8.02, 1.48, -4.2, 8.04, 2.89, -4.2, 7.59, 4.15, -4.2, 6.66, 5.2, -4.2, 5.43, 6, -4.2, 4, 6.49, -4.2, 2.46, 6.66, -4.2, 0.8, 6.49, -4.2, -0.79, 6, -4.2, -2.3, 5.2, -4.2, -3.66, 4.15, -4.2, -4.79, 2.89, -4.2, -5.64, 1.48, -4.2, -6.17, 0, -4.2, -6.35, -1.48, -4.2, -6.17, -2.89, -4.2, -5.64, -4.15, -4.2, -4.79, -5.2, -4.2, -3.66, -6, -4.2, -2.3, -6.49, -4.2, -0.79, -6.66, -4.2, 0.8, -6.49, -4.2, 2.46, -6, -4.2, 4, -5.2, -4.2, 5.43, -4.15, -4.2, 6.66, -2.89, -4.2, 7.59, -1.48, -4.2, 8.04, 0, -2.6, 8.03, 1.6, -2.6, 7.94, 3.13, -2.6, 7.64, 4.49, -2.6, 6.91, 5.63, -2.6, 5.57, 6.49, -2.6, 3.95, 7.03, -2.6, 2.26, 7.21, -2.6, 0.46, 7.03, -2.6, -1.22, 6.49, -2.6, -2.82, 5.63, -2.6, -4.25, 4.49, -2.6, -5.44, 3.13, -2.6, -6.34, 1.6, -2.6, -6.9, 0, -2.6, -7.09, -1.6, -2.6, -6.9, -3.13, -2.6, -6.34, -4.49, -2.6, -5.44, -5.63, -2.6, -4.25, -6.49, -2.6, -2.82, -7.03, -2.6, -1.22, -7.21, -2.6, 0.46, -7.03, -2.6, 2.26, -6.49, -2.6, 3.95, -5.63, -2.6, 5.57, -4.49, -2.6, 6.91, -3.13, -2.6, 7.64, -1.6, -2.6, 7.94, 0, -1.3, 8.17, 1.67, -1.3, 7.99, 3.25, -1.3, 7.56, 4.67, -1.3, 6.9, 5.85, -1.3, 5.52, 6.75, -1.3, 3.82, 7.3, -1.3, 1.96, 7.49, -1.3, 0.18, 7.3, -1.3, -1.6, 6.75, -1.3, -3.28, 5.85, -1.3, -4.8, 4.67, -1.3, -6.06, 3.25, -1.3, -7.01, 1.67, -1.3, -7.6, 0, -1.3, -7.8, -1.67, -1.3, -7.6, -3.25, -1.3, -7.01, -4.67, -1.3, -6.06, -5.85, -1.3, -4.8, -6.75, -1.3, -3.28, -7.3, -1.3, -1.6, -7.49, -1.3, 0.18, -7.3, -1.3, 1.96, -6.75, -1.3, 3.82, -5.85, -1.3, 5.52, -4.67, -1.3, 6.9, -3.25, -1.3, 7.56, -1.67, -1.3, 7.99, 0, 0, 7.95, 1.67, 0, 7.71, 3.26, 0, 6.97, 4.68, 0, 6.33, 5.87, 0, 5.11, 6.77, 0, 3.53, 7.32, 0, 1.77, 7.51, 0, 0, 7.32, 0, -1.77, 6.77, 0, -3.45, 5.87, 0, -4.95, 4.68, 0, -6.21, 3.26, 0, -7.15, 1.67, 0, -7.74, 0, 0, -7.94, -1.67, 0, -7.74, -3.26, 0, -7.15, -4.68, 0, -6.21, -5.87, 0, -4.95, -6.77, 0, -3.45, -7.32, 0, -1.77, -7.51, 0, -0, -7.32, 0, 1.77, -6.77, 0, 3.53, -5.87, 0, 5.11, -4.68, 0, 6.33, -3.26, 0, 6.97, -1.67, 0, 7.71, 0, 1.4, 8.22, 1.67, 1.4, 8.17, 3.26, 1.4, 7.65, 4.68, 1.4, 6.58, 5.87, 1.4, 5.17, 6.77, 1.4, 3.58, 7.32, 1.4, 1.82, 7.51, 1.4, 0, 7.32, 1.4, -1.82, 6.77, 1.4, -3.56, 5.87, 1.4, -5.11, 4.68, 1.4, -6.41, 3.26, 1.4, -7.39, 1.67, 1.4, -7.99, 0, 1.4, -8.2, -1.67, 1.4, -7.99, -3.26, 1.4, -7.39, -4.68, 1.4, -6.41, -5.87, 1.4, -5.11, -6.77, 1.4, -3.56, -7.32, 1.4, -1.82, -7.51, 1.4, -0, -7.32, 1.4, 1.82, -6.77, 1.4, 3.58, -5.87, 1.4, 5.17, -4.68, 1.4, 6.58, -3.26, 1.4, 7.65, -1.67, 1.4, 8.17, 0, 2.6, 8.3, 1.68, 2.6, 8.23, 3.29, 2.6, 7.76, 4.72, 2.6, 6.61, 5.92, 2.6, 5.19, 6.82, 2.6, 3.6, 7.38, 2.6, 1.84, 7.57, 2.6, 0, 7.38, 2.6, -1.84, 6.82, 2.6, -3.59, 5.92, 2.6, -5.16, 4.72, 2.6, -6.47, 3.29, 2.6, -7.46, 1.68, 2.6, -8.07, 0, 2.6, -8.28, -1.68, 2.6, -8.07, -3.29, 2.6, -7.46, -4.72, 2.6, -6.47, -5.92, 2.6, -5.16, -6.82, 2.6, -3.59, -7.38, 2.6, -1.84, -7.57, 2.6, -0, -7.38, 2.6, 1.84, -6.82, 2.6, 3.6, -5.92, 2.6, 5.19, -4.72, 2.6, 6.61, -3.29, 2.6, 7.76, -1.68, 2.6, 8.23, 0, 4.8, 8.05, 1.69, 4.8, 7.86, 3.3, 4.8, 7.27, 4.75, 4.8, 6.3, 5.95, 4.8, 5.02, 6.86, 4.8, 3.49, 7.42, 4.8, 1.79, 7.61, 4.8, 0, 7.42, 4.8, -1.79, 6.86, 4.8, -3.49, 5.95, 4.8, -5.02, 4.75, 4.8, -6.29, 3.3, 4.8, -7.25, 1.69, 4.8, -7.85, 0, 4.8, -8.05, -1.69, 4.8, -7.85, -3.3, 4.8, -7.25, -4.75, 4.8, -6.29, -5.95, 4.8, -5.02, -6.86, 4.8, -3.49, -7.42, 4.8, -1.79, -7.61, 4.8, -0, -7.42, 4.8, 1.79, -6.86, 4.8, 3.49, -5.95, 4.8, 5.02, -4.75, 4.8, 6.3, -3.3, 4.8, 7.27, -1.69, 4.8, 7.86, 0, 6.9, 7.45, 1.6, 6.9, 7.26, 3.11, 6.9, 6.71, 4.47, 6.9, 5.82, 5.61, 6.9, 4.65, 6.47, 6.9, 3.23, 7, 6.9, 1.66, 7.18, 6.9, 0, 7, 6.9, -1.66, 6.47, 6.9, -3.23, 5.61, 6.9, -4.64, 4.47, 6.9, -5.82, 3.11, 6.9, -6.71, 1.6, 6.9, -7.26, 0, 6.9, -7.45, -1.6, 6.9, -7.26, -3.11, 6.9, -6.71, -4.47, 6.9, -5.82, -5.61, 6.9, -4.64, -6.47, 6.9, -3.23, -7, 6.9, -1.66, -7.18, 6.9, -0, -7, 6.9, 1.66, -6.47, 6.9, 3.23, -5.61, 6.9, 4.65, -4.47, 6.9, 5.82, -3.11, 6.9, 6.71, -1.6, 6.9, 7.26, 0, 8.7, 6.55, 1.38, 8.7, 6.39, 2.69, 8.7, 5.9, 3.87, 8.7, 5.12, 4.85, 8.7, 4.08, 5.59, 8.7, 2.84, 6.05, 8.7, 1.46, 6.21, 8.7, 0, 6.05, 8.7, -1.46, 5.59, 8.7, -2.84, 4.85, 8.7, -4.08, 3.87, 8.7, -5.12, 2.69, 8.7, -5.9, 1.38, 8.7, -6.39, 0, 8.7, -6.55, -1.38, 8.7, -6.39, -2.69, 8.7, -5.9, -3.87, 8.7, -5.12, -4.85, 8.7, -4.08, -5.59, 8.7, -2.84, -6.05, 8.7, -1.46, -6.21, 8.7, -0, -6.05, 8.7, 1.46, -5.59, 8.7, 2.84, -4.85, 8.7, 4.08, -3.87, 8.7, 5.12, -2.69, 8.7, 5.9, -1.38, 8.7, 6.39, 0, 10, 5.1, 1.06, 10, 4.97, 2.08, 10, 4.59, 2.98, 10, 3.99, 3.74, 10, 3.18, 4.31, 10, 2.21, 4.66, 10, 1.13, 4.78, 10, 0, 4.66, 10, -1.13, 4.31, 10, -2.21, 3.74, 10, -3.18, 2.98, 10, -3.99, 2.08, 10, -4.59, 1.06, 10, -4.97, 0, 10, -5.1, -1.06, 10, -4.97, -2.08, 10, -4.59, -2.98, 10, -3.99, -3.74, 10, -3.18, -4.31, 10, -2.21, -4.66, 10, -1.13, -4.78, 10, -0, -4.66, 10, 1.13, -4.31, 10, 2.21, -3.74, 10, 3.18, -2.98, 10, 3.99, -2.08, 10, 4.59, -1.06, 10, 4.97, 0, 11.1, 3.4, 0.6, 11.1, 3.31, 1.17, 11.1, 3.06, 1.69, 11.1, 2.66, 2.11, 11.1, 2.12, 2.44, 11.1, 1.48, 2.64, 11.1, 0.76, 2.7, 11.1, 0, 2.64, 11.1, -0.76, 2.44, 11.1, -1.48, 2.11, 11.1, -2.12, 1.69, 11.1, -2.66, 1.17, 11.1, -3.06, 0.6, 11.1, -3.31, 0, 11.1, -3.4, -0.6, 11.1, -3.31, -1.17, 11.1, -3.06, -1.69, 11.1, -2.66, -2.11, 11.1, -2.12, -2.44, 11.1, -1.48, -2.64, 11.1, -0.76, -2.7, 11.1, -0, -2.64, 11.1, 0.76, -2.44, 11.1, 1.48, -2.11, 11.1, 2.12, -1.69, 11.1, 2.66, -1.17, 11.1, 3.06, -0.6, 11.1, 3.31, 0, 11.5, 0.7, 0.12, 11.5, 0.68, 0.23, 11.5, 0.63, 0.32, 11.5, 0.55, 0.41, 11.5, 0.44, 0.47, 11.5, 0.3, 0.51, 11.5, 0.16, 0.52, 11.5, 0, 0.51, 11.5, -0.16, 0.47, 11.5, -0.3, 0.41, 11.5, -0.44, 0.32, 11.5, -0.55, 0.23, 11.5, -0.63, 0.12, 11.5, -0.68, 0, 11.5, -0.7, -0.12, 11.5, -0.68, -0.23, 11.5, -0.63, -0.32, 11.5, -0.55, -0.41, 11.5, -0.44, -0.47, 11.5, -0.3, -0.51, 11.5, -0.16, -0.52, 11.5, -0, -0.51, 11.5, 0.16, -0.47, 11.5, 0.3, -0.41, 11.5, 0.44, -0.32, 11.5, 0.55, -0.23, 11.5, 0.63, -0.12, 11.5, 0.68, -7.27, -3.2, 0.85, -6.96, -3.2, 0.66, -6.83, -3.2, 0.2, -6.96, -3.2, -0.26, -7.27, -3.2, -0.45, -7.58, -3.2, -0.26, -7.71, -3.2, 0.2, -7.58, -3.2, 0.66, -7.52, -2.1, 1.24, -6.81, -2.1, 0.91, -6.52, -2.1, 0.1, -6.81, -2.1, -0.71, -7.52, -2.1, -1.04, -8.23, -2.1, -0.71, -8.52, -2.1, 0.1, -8.23, -2.1, 0.91, -7.64, 0.2, 1.56, -6.85, 0.2, 1.11, -6.52, 0.2, 0.04, -6.85, 0.2, -1.03, -7.64, 0.2, -1.48, -8.44, 0.2, -1.03, -8.76, 0.2, 0.04, -8.44, 0.2, 1.11, -7.78, 1.84, 1.34, -7.19, 1.84, 1, -6.94, 1.84, 0.18, -7.19, 1.84, -0.64, -7.78, 1.84, -0.98, -8.37, 1.84, -0.64, -8.62, 1.84, 0.18, -8.37, 1.84, 1, -7.64, 2.2, 0.7, -7.36, 2.2, 0.52, -7.24, 2.2, 0.1, -7.36, 2.2, -0.32, -7.64, 2.2, -0.5, -7.93, 2.2, -0.32, -8.04, 2.2, 0.1, -7.93, 2.2, 0.52, -1.3, -0.37, 8.05, -2.71, 0.53, 7.97, -4.26, 0.61, 7.49, -5.34, 0.1, 6.56, -3.54, -0.88, 7.91, -1.3, -0.37, 7.8, -2.71, 0.53, 7.72, -4.26, 0.61, 7.24, -5.34, 0.1, 6.31, -3.54, -0.88, 7.66, -1.72, -0.32, 8.09, -2.84, 0.27, 8.03, -4.12, 0.32, 7.62, -4.84, 0.01, 7.09, -3.56, -0.56, 7.96, -1.72, -0.32, 7.84, -2.84, 0.27, 7.78, -4.12, 0.32, 7.37, -4.84, 0.01, 6.84, -3.56, -0.56, 7.71, -3.35, -0.62, 8.13, -3.29, -0.62, 8.11, -3.25, -0.62, 8.06, -3.25, -0.62, 8, -3.29, -0.62, 7.95, -3.35, -0.62, 7.93, -3.41, -0.62, 7.95, -3.44, -0.62, 8, -3.44, -0.62, 8.06, -3.41, -0.62, 8.11, -3.35, -0.04, 8.43, -3.04, -0.04, 8.35, -2.85, -0.04, 8.15, -2.85, -0.04, 7.91, -3.04, -0.04, 7.71, -3.35, -0.04, 7.63, -3.65, -0.04, 7.71, -3.84, -0.04, 7.91, -3.84, -0.04, 8.15, -3.65, -0.04, 8.35, -3.35, 0.54, 8.13, -3.29, 0.54, 8.11, -3.25, 0.54, 8.06, -3.25, 0.54, 8, -3.29, 0.54, 7.95, -3.35, 0.54, 7.93, -3.41, 0.54, 7.95, -3.44, 0.54, 8, -3.44, 0.54, 8.06, -3.41, 0.54, 8.11, -3.09, -0.01, 8.5, -3, -0.01, 8.45, -3, -0.01, 8.35, -3.09, -0.01, 8.3, -3.18, -0.01, 8.35, -3.18, -0.01, 8.45, -3.09, 0.13, 8.52, -2.97, 0.13, 8.46, -2.97, 0.13, 8.34, -3.09, 0.13, 8.28, -3.21, 0.13, 8.34, -3.21, 0.13, 8.46, -3.09, 0.27, 8.5, -3, 0.27, 8.45, -3, 0.27, 8.35, -3.09, 0.27, 8.3, -3.18, 0.27, 8.35, -3.18, 0.27, 8.45, -1.08, 1.27, 8.54, -1.4, 2.02, 8.54, -4.37, 2.4, 7.38, -6.22, 1.83, 5.77, -4.26, 1.96, 7.5, -1.08, 1.27, 8.29, -1.4, 2.02, 8.29, -4.37, 2.4, 7.13, -6.22, 1.83, 5.52, -4.26, 1.96, 7.25, -0, -5.03, 8.48, -0.82, -4.84, 8.52, -2.71, -5.34, 7.97, -0, -5.38, 8.66, -0, -5.03, 8.23, -0.82, -4.84, 8.27, -2.71, -5.34, 7.72, -0, -5.38, 8.41, -0, -5.44, 8.59, -2.65, -5.37, 7.99, -1.19, -5.87, 8.44, -0, -5.94, 8.49, -0, -5.44, 8.34, -2.65, -5.37, 7.74, -1.19, -5.87, 8.19, -0, -5.94, 8.24, -0, -5.28, 8.71, -2.83, -5.33, 8.04, -0, -5.52, 8.69, -0, -5.28, 8.46, -2.83, -5.33, 7.79, -0, -5.52, 8.44, -0.48, -3.28, 9.03, -1.12, -3.24, 8.89, -0.9, -3.53, 8.91, -0.48, -3.28, 8.78, -1.12, -3.24, 8.64, -0.9, -3.53, 8.66, 7.27, -3.2, 0.85, 7.58, -3.2, 0.66, 7.71, -3.2, 0.2, 7.58, -3.2, -0.26, 7.27, -3.2, -0.45, 6.96, -3.2, -0.26, 6.83, -3.2, 0.2, 6.96, -3.2, 0.66, 7.52, -2.1, 1.24, 8.23, -2.1, 0.91, 8.52, -2.1, 0.1, 8.23, -2.1, -0.71, 7.52, -2.1, -1.04, 6.81, -2.1, -0.71, 6.52, -2.1, 0.1, 6.81, -2.1, 0.91, 7.64, 0.2, 1.56, 8.44, 0.2, 1.11, 8.76, 0.2, 0.04, 8.44, 0.2, -1.03, 7.64, 0.2, -1.48, 6.85, 0.2, -1.03, 6.52, 0.2, 0.04, 6.85, 0.2, 1.11, 7.78, 1.84, 1.34, 8.37, 1.84, 1, 8.62, 1.84, 0.18, 8.37, 1.84, -0.64, 7.78, 1.84, -0.98, 7.19, 1.84, -0.64, 6.94, 1.84, 0.18, 7.19, 1.84, 1, 7.64, 2.2, 0.7, 7.93, 2.2, 0.52, 8.04, 2.2, 0.1, 7.93, 2.2, -0.32, 7.64, 2.2, -0.5, 7.36, 2.2, -0.32, 7.24, 2.2, 0.1, 7.36, 2.2, 0.52, 1.3, -0.37, 8.05, 2.71, 0.53, 7.97, 4.26, 0.61, 7.49, 5.34, 0.1, 6.56, 3.54, -0.88, 7.91, 1.3, -0.37, 7.8, 2.71, 0.53, 7.72, 4.26, 0.61, 7.24, 5.34, 0.1, 6.31, 3.54, -0.88, 7.66, 1.72, -0.32, 8.09, 2.84, 0.27, 8.03, 4.12, 0.32, 7.62, 4.84, 0.01, 7.09, 3.56, -0.56, 7.96, 1.72, -0.32, 7.84, 2.84, 0.27, 7.78, 4.12, 0.32, 7.37, 4.84, 0.01, 6.84, 3.56, -0.56, 7.71, 3.35, -0.62, 8.13, 3.41, -0.62, 8.11, 3.44, -0.62, 8.06, 3.44, -0.62, 8, 3.41, -0.62, 7.95, 3.35, -0.62, 7.93, 3.29, -0.62, 7.95, 3.25, -0.62, 8, 3.25, -0.62, 8.06, 3.29, -0.62, 8.11, 3.35, -0.04, 8.43, 3.65, -0.04, 8.35, 3.84, -0.04, 8.15, 3.84, -0.04, 7.91, 3.65, -0.04, 7.71, 3.35, -0.04, 7.63, 3.04, -0.04, 7.71, 2.85, -0.04, 7.91, 2.85, -0.04, 8.15, 3.04, -0.04, 8.35, 3.35, 0.54, 8.13, 3.41, 0.54, 8.11, 3.44, 0.54, 8.06, 3.44, 0.54, 8, 3.41, 0.54, 7.95, 3.35, 0.54, 7.93, 3.29, 0.54, 7.95, 3.25, 0.54, 8, 3.25, 0.54, 8.06, 3.29, 0.54, 8.11, 3.09, -0.01, 8.5, 3.18, -0.01, 8.45, 3.18, -0.01, 8.35, 3.09, -0.01, 8.3, 3, -0.01, 8.35, 3, -0.01, 8.45, 3.09, 0.13, 8.52, 3.21, 0.13, 8.46, 3.21, 0.13, 8.34, 3.09, 0.13, 8.28, 2.97, 0.13, 8.34, 2.97, 0.13, 8.46, 3.09, 0.27, 8.5, 3.18, 0.27, 8.45, 3.18, 0.27, 8.35, 3.09, 0.27, 8.3, 3, 0.27, 8.35, 3, 0.27, 8.45, 1.08, 1.27, 8.54, 1.4, 2.02, 8.54, 4.37, 2.4, 7.38, 6.22, 1.83, 5.77, 4.26, 1.96, 7.5, 1.08, 1.27, 8.29, 1.4, 2.02, 8.29, 4.37, 2.4, 7.13, 6.22, 1.83, 5.52, 4.26, 1.96, 7.25, 0, -5.03, 8.48, 0.82, -4.84, 8.52, 2.71, -5.34, 7.97, 0, -5.38, 8.66, 0, -5.03, 8.23, 0.82, -4.84, 8.27, 2.71, -5.34, 7.72, 0, -5.38, 8.41, 0, -5.44, 8.59, 2.65, -5.37, 7.99, 1.19, -5.87, 8.44, 0, -5.94, 8.49, 0, -5.44, 8.34, 2.65, -5.37, 7.74, 1.19, -5.87, 8.19, 0, -5.94, 8.24, 0, -5.28, 8.71, 2.83, -5.33, 8.04, 0, -5.52, 8.69, 0, -5.28, 8.46, 2.83, -5.33, 7.79, 0, -5.52, 8.44, 0.48, -3.28, 9.03, 1.12, -3.24, 8.89, 0.9, -3.53, 8.91, 0.48, -3.28, 8.78, 1.12, -3.24, 8.64, 0.9, -3.53, 8.66, 0, -3.72, 8.56, 0.25, -3.72, 8.5, 0.43, -3.72, 8.35, 0.5, -3.72, 8.13, 0.43, -3.72, 7.91, 0.25, -3.72, 7.76, 0, -3.72, 7.7, -0.25, -3.72, 7.76, -0.43, -3.72, 7.91, -0.5, -3.72, 8.13, -0.43, -3.72, 8.35, -0.25, -3.72, 8.5, 0, -3.24, 9.2, 0.58, -3.24, 9.1, 1.01, -3.24, 8.82, 1.17, -3.24, 8.44, 1.01, -3.24, 8.06, 0.58, -3.24, 7.78, 0, -3.24, 7.68, -0.58, -3.24, 7.78, -1.01, -3.24, 8.06, -1.17, -3.24, 8.44, -1.01, -3.24, 8.82, -0.58, -3.24, 9.1, 0, -2.67, 9.93, 0.47, -2.67, 9.8, 0.82, -2.67, 9.44, 0.95, -2.67, 8.94, 0.82, -2.67, 8.44, 0.47, -2.67, 8.08, 0, -2.67, 7.95, -0.47, -2.67, 8.08, -0.82, -2.67, 8.44, -0.95, -2.67, 8.94, -0.82, -2.67, 9.44, -0.47, -2.67, 9.8, 0, -2.24, 9.7, 0.4, -2.24, 9.59, 0.68, -2.24, 9.31, 0.79, -2.24, 8.91, 0.68, -2.24, 8.52, 0.4, -2.24, 8.23, 0, -2.24, 8.12, -0.4, -2.24, 8.23, -0.68, -2.24, 8.52, -0.79, -2.24, 8.91, -0.68, -2.24, 9.31, -0.4, -2.24, 9.59, 0, 0.6, 8.6, 0.28, 0.6, 8.53, 0.48, 0.6, 8.35, 0.55, 0.6, 8.1, 0.48, 0.6, 7.85, 0.28, 0.6, 7.67, 0, 0.6, 7.6, -0.28, 0.6, 7.67, -0.48, 0.6, 7.85, -0.55, 0.6, 8.1, -0.48, 0.6, 8.35, -0.28, 0.6, 8.53, 0, 1.85, 8.27, 0.37, 1.85, 8.22, 0.63, 1.85, 8.06, 0.73, 1.85, 7.86, 0.63, 1.85, 7.66, 0.37, 1.85, 7.5, 0, 1.85, 7.45, -0.37, 1.85, 7.5, -0.63, 1.85, 7.66, -0.73, 1.85, 7.86, -0.63, 1.85, 8.06, -0.37, 1.85, 8.22, 0, -11, 8, 0.77, -11, 7.77, 1.41, -11, 7.12, 1.85, -11, 6.15, 2, -11, 5, 1.85, -11, 3.85, 1.41, -11, 2.88, 0.77, -11, 2.23, 0, -11, 2, -0.77, -11, 2.23, -1.41, -11, 2.88, -1.85, -11, 3.85, -2, -11, 5, -1.85, -11, 6.15, -1.41, -11, 7.12, -0.77, -11, 7.77, 0, -9.7, 8.3, 1.84, -9.7, 7.97, 3.39, -9.7, 7.04, 4.43, -9.7, 5.65, 4.8, -9.7, 4, 4.43, -9.7, 2.35, 3.39, -9.7, 0.96, 1.84, -9.7, 0.03, 0, -9.7, -0.3, -1.84, -9.7, 0.03, -3.39, -9.7, 0.96, -4.43, -9.7, 2.35, -4.8, -9.7, 4, -4.43, -9.7, 5.65, -3.39, -9.7, 7.04, -1.84, -9.7, 7.97, 0, -7.7, 8.26, 2.29, -7.7, 7.78, 4.23, -7.7, 6.4, 5.52, -7.7, 4.33, 5.98, -7.7, 1.9, 5.52, -7.7, -0.53, 4.23, -7.7, -2.6, 2.29, -7.7, -3.98, 0, -7.7, -4.46, -2.29, -7.7, -3.98, -4.23, -7.7, -2.6, -5.52, -7.7, -0.53, -5.98, -7.7, 1.9, -5.52, -7.7, 4.33, -4.23, -7.7, 6.4, -2.29, -7.7, 7.78, 0, -6.32, 8, 2.48, -6.32, 7.42, 4.58, -6.32, 5.77, 5.99, -6.32, 3.29, 6.48, -6.32, 0.37, 5.99, -6.32, -2.55, 4.58, -6.32, -5.03, 2.48, -6.32, -6.68, 0, -6.32, -7.26, -2.48, -6.32, -6.68, -4.58, -6.32, -5.03, -5.99, -6.32, -2.55, -6.48, -6.32, 0.37, -5.99, -6.32, 3.29, -4.58, -6.32, 5.77, -2.48, -6.32, 7.42, -7, 1, 2, -6, -3, 5, -3, -6, 7.6, -4, -9, 5.6, -7, -5, 3, -7, 1, 1.35, -6, -3, 4.35, -3, -6, 6.95, -4, -9, 4.95, -7, -5, 2.35, 7, 1, 2, 6, -3, 5, 3, -6, 7.6, 4, -9, 5.6, 7, -5, 3, 7, 1, 1.35, 6, -3, 4.35, 3, -6, 6.95, 4, -9, 4.95, 7, -5, 2.35], [1, 28, 0, 5, 2, 29, 1, 5, 3, 30, 2, 5, 4, 31, 3, 5, 5, 32, 4, 5, 6, 33, 5, 5, 7, 34, 6, 5, 8, 35, 7, 5, 9, 36, 8, 5, 10, 37, 9, 5, 11, 38, 10, 5, 12, 39, 11, 5, 13, 40, 12, 5, 14, 41, 13, 5, 14, 43, 42, 5, 15, 44, 43, 5, 16, 45, 44, 5, 17, 46, 45, 5, 18, 47, 46, 5, 19, 48, 47, 5, 20, 49, 48, 5, 21, 50, 49, 5, 22, 51, 50, 5, 23, 52, 51, 5, 24, 53, 52, 5, 25, 54, 53, 5, 26, 55, 54, 5, 27, 28, 55, 5, 29, 56, 28, 5, 30, 57, 29, 5, 31, 58, 30, 5, 32, 59, 31, 5, 33, 60, 32, 5, 34, 61, 33, 5, 35, 62, 34, 5, 36, 63, 35, 5, 37, 64, 36, 5, 38, 65, 37, 5, 39, 66, 38, 5, 40, 67, 39, 5, 41, 68, 40, 5, 42, 69, 41, 5, 42, 71, 70, 5, 43, 72, 71, 5, 44, 73, 72, 5, 45, 74, 73, 5, 46, 75, 74, 5, 47, 76, 75, 5, 48, 77, 76, 5, 49, 78, 77, 5, 50, 79, 78, 5, 51, 80, 79, 5, 52, 81, 80, 5, 53, 82, 81, 5, 54, 83, 82, 5, 55, 56, 83, 5, 57, 84, 56, 5, 58, 85, 57, 5, 59, 86, 58, 5, 60, 87, 59, 5, 61, 88, 60, 5, 62, 89, 61, 5, 63, 90, 62, 5, 64, 91, 63, 5, 65, 92, 64, 5, 66, 93, 65, 5, 67, 94, 66, 5, 68, 95, 67, 5, 69, 96, 68, 5, 70, 97, 69, 5, 70, 99, 98, 5, 71, 100, 99, 5, 72, 101, 100, 5, 73, 102, 101, 5, 74, 103, 102, 5, 75, 104, 103, 5, 76, 105, 104, 5, 77, 106, 105, 5, 78, 107, 106, 5, 79, 108, 107, 5, 80, 109, 108, 5, 81, 110, 109, 5, 82, 111, 110, 5, 83, 84, 111, 5, 85, 112, 84, 5, 86, 113, 85, 5, 87, 114, 86, 5, 88, 115, 87, 5, 89, 116, 88, 5, 90, 117, 89, 5, 91, 118, 90, 5, 92, 119, 91, 5, 93, 120, 92, 5, 94, 121, 93, 5, 95, 122, 94, 5, 96, 123, 95, 5, 97, 124, 96, 5, 98, 125, 97, 5, 98, 127, 126, 5, 99, 128, 127, 5, 100, 129, 128, 5, 101, 130, 129, 5, 102, 131, 130, 5, 103, 132, 131, 5, 104, 133, 132, 5, 105, 134, 133, 5, 106, 135, 134, 5, 107, 136, 135, 5, 108, 137, 136, 5, 109, 138, 137, 5, 110, 139, 138, 5, 111, 112, 139, 5, 113, 140, 112, 5, 114, 141, 113, 5, 115, 142, 114, 5, 116, 143, 115, 5, 117, 144, 116, 5, 118, 145, 117, 5, 119, 146, 118, 5, 120, 147, 119, 5, 121, 148, 120, 5, 122, 149, 121, 5, 123, 150, 122, 5, 124, 151, 123, 5, 125, 152, 124, 5, 126, 153, 125, 5, 126, 155, 154, 5, 127, 156, 155, 5, 128, 157, 156, 5, 129, 158, 157, 5, 130, 159, 158, 5, 131, 160, 159, 5, 132, 161, 160, 5, 133, 162, 161, 5, 134, 163, 162, 5, 135, 164, 163, 5, 136, 165, 164, 5, 137, 166, 165, 5, 138, 167, 166, 5, 139, 140, 167, 5, 141, 168, 140, 5, 142, 169, 141, 5, 143, 170, 142, 5, 144, 171, 143, 5, 145, 172, 144, 5, 146, 173, 145, 5, 147, 174, 146, 5, 148, 175, 147, 5, 149, 176, 148, 5, 150, 177, 149, 5, 151, 178, 150, 5, 152, 179, 151, 5, 153, 180, 152, 5, 154, 181, 153, 5, 154, 183, 182, 5, 155, 184, 183, 5, 156, 185, 184, 5, 157, 186, 185, 5, 158, 187, 186, 5, 159, 188, 187, 5, 160, 189, 188, 5, 161, 190, 189, 5, 162, 191, 190, 5, 163, 192, 191, 5, 164, 193, 192, 5, 165, 194, 193, 5, 166, 195, 194, 5, 167, 168, 195, 5, 169, 196, 168, 5, 170, 197, 169, 5, 171, 198, 170, 5, 172, 199, 171, 5, 173, 200, 172, 5, 174, 201, 173, 5, 175, 202, 174, 5, 176, 203, 175, 5, 177, 204, 176, 5, 178, 205, 177, 5, 179, 206, 178, 5, 180, 207, 179, 5, 181, 208, 180, 5, 182, 209, 181, 5, 182, 211, 210, 5, 183, 212, 211, 5, 184, 213, 212, 5, 185, 214, 213, 5, 186, 215, 214, 5, 187, 216, 215, 5, 188, 217, 216, 5, 189, 218, 217, 5, 190, 219, 218, 5, 191, 220, 219, 5, 192, 221, 220, 5, 193, 222, 221, 5, 194, 223, 222, 5, 195, 196, 223, 5, 196, 225, 224, 5, 197, 226, 225, 5, 198, 227, 226, 5, 199, 228, 227, 5, 200, 229, 228, 5, 201, 230, 229, 5, 202, 231, 230, 5, 204, 231, 203, 5, 205, 232, 204, 5, 206, 233, 205, 5, 207, 234, 206, 5, 208, 235, 207, 5, 209, 236, 208, 5, 210, 237, 209, 5, 210, 239, 238, 5, 211, 240, 239, 5, 212, 241, 240, 5, 213, 242, 241, 5, 214, 243, 242, 5, 215, 244, 243, 5, 216, 245, 244, 5, 218, 245, 217, 5, 219, 246, 218, 5, 220, 247, 219, 5, 221, 248, 220, 5, 222, 249, 221, 5, 223, 250, 222, 5, 196, 251, 223, 5, 225, 252, 224, 5, 225, 254, 253, 5, 226, 255, 254, 5, 228, 255, 227, 5, 229, 256, 228, 5, 229, 258, 257, 5, 230, 259, 258, 5, 232, 259, 231, 5, 233, 260, 232, 5, 234, 261, 233, 5, 235, 262, 234, 5, 236, 263, 235, 5, 237, 264, 236, 5, 238, 265, 237, 5, 238, 267, 266, 5, 239, 268, 267, 5, 240, 269, 268, 5, 241, 270, 269, 5, 242, 271, 270, 5, 243, 272, 271, 5, 244, 273, 272, 5, 246, 273, 245, 5, 247, 274, 246, 5, 247, 276, 275, 5, 248, 277, 276, 5, 250, 277, 249, 5, 251, 278, 250, 5, 251, 252, 279, 5, 253, 280, 252, 5, 254, 281, 253, 5, 255, 282, 254, 5, 256, 283, 255, 5, 257, 284, 256, 5, 258, 285, 257, 5, 259, 286, 258, 5, 259, 288, 287, 5, 260, 289, 288, 5, 261, 290, 289, 5, 262, 291, 290, 5, 263, 292, 291, 5, 264, 293, 292, 5, 265, 294, 293, 5, 267, 294, 266, 5, 268, 295, 267, 5, 269, 296, 268, 5, 270, 297, 269, 5, 271, 298, 270, 5, 272, 299, 271, 5, 273, 300, 272, 5, 273, 302, 301, 5, 274, 303, 302, 5, 275, 304, 303, 5, 276, 305, 304, 5, 277, 306, 305, 5, 278, 307, 306, 5, 279, 280, 307, 5, 281, 308, 280, 5, 282, 309, 281, 5, 283, 310, 282, 5, 284, 311, 283, 5, 285, 312, 284, 5, 286, 313, 285, 5, 287, 314, 286, 5, 287, 316, 315, 5, 288, 317, 316, 5, 289, 318, 317, 5, 290, 319, 318, 5, 291, 320, 319, 5, 292, 321, 320, 5, 293, 322, 321, 5, 295, 322, 294, 5, 296, 323, 295, 5, 297, 324, 296, 5, 298, 325, 297, 5, 299, 326, 298, 5, 300, 327, 299, 5, 301, 328, 300, 5, 301, 330, 329, 5, 302, 331, 330, 5, 303, 332, 331, 5, 304, 333, 332, 5, 305, 334, 333, 5, 306, 335, 334, 5, 307, 308, 335, 5, 308, 337, 336, 5, 309, 338, 337, 5, 310, 339, 338, 5, 311, 340, 339, 5, 312, 341, 340, 5, 313, 342, 341, 5, 314, 343, 342, 5, 316, 343, 315, 5, 317, 344, 316, 5, 318, 345, 317, 5, 319, 346, 318, 5, 320, 347, 319, 5, 321, 348, 320, 5, 322, 349, 321, 5, 322, 351, 350, 5, 323, 352, 351, 5, 324, 353, 352, 5, 325, 354, 353, 5, 326, 355, 354, 5, 327, 356, 355, 5, 328, 357, 356, 5, 330, 357, 329, 5, 331, 358, 330, 5, 332, 359, 331, 5, 333, 360, 332, 5, 334, 361, 333, 5, 335, 362, 334, 5, 308, 363, 335, 5, 337, 364, 336, 5, 338, 365, 337, 5, 339, 366, 338, 5, 340, 367, 339, 5, 341, 368, 340, 5, 342, 369, 341, 5, 343, 370, 342, 5, 343, 372, 371, 5, 344, 373, 372, 5, 345, 374, 373, 5, 346, 375, 374, 5, 347, 376, 375, 5, 348, 377, 376, 5, 349, 378, 377, 5, 351, 378, 350, 5, 352, 379, 351, 5, 353, 380, 352, 5, 354, 381, 353, 5, 355, 382, 354, 5, 356, 383, 355, 5, 357, 384, 356, 5, 357, 386, 385, 5, 358, 387, 386, 5, 359, 388, 387, 5, 360, 389, 388, 5, 361, 390, 389, 5, 362, 391, 390, 5, 363, 364, 391, 5, 364, 393, 392, 5, 365, 394, 393, 5, 366, 395, 394, 5, 367, 396, 395, 5, 368, 397, 396, 5, 369, 398, 397, 5, 370, 399, 398, 5, 372, 399, 371, 5, 373, 400, 372, 5, 374, 401, 373, 5, 375, 402, 374, 5, 376, 403, 375, 5, 377, 404, 376, 5, 378, 405, 377, 5, 378, 407, 406, 5, 379, 408, 407, 5, 380, 409, 408, 5, 381, 410, 409, 5, 382, 411, 410, 5, 383, 412, 411, 5, 384, 413, 412, 5, 386, 413, 385, 5, 387, 414, 386, 5, 388, 415, 387, 5, 389, 416, 388, 5, 390, 417, 389, 5, 391, 418, 390, 5, 364, 419, 391, 5, 393, 420, 392, 5, 394, 421, 393, 5, 395, 422, 394, 5, 396, 423, 395, 5, 397, 424, 396, 5, 398, 425, 397, 5, 399, 426, 398, 5, 399, 428, 427, 5, 400, 429, 428, 5, 401, 430, 429, 5, 402, 431, 430, 5, 403, 432, 431, 5, 404, 433, 432, 5, 405, 434, 433, 5, 407, 434, 406, 5, 408, 435, 407, 5, 409, 436, 408, 5, 410, 437, 409, 5, 411, 438, 410, 5, 412, 439, 411, 5, 413, 440, 412, 5, 413, 442, 441, 5, 414, 443, 442, 5, 415, 444, 443, 5, 416, 445, 444, 5, 417, 446, 445, 5, 418, 447, 446, 5, 419, 420, 447, 5, 2, 1, 27, 5, 445, 446, 423, 5, 448, 457, 456, 5, 449, 458, 457, 5, 451, 458, 450, 5, 452, 459, 451, 5, 453, 460, 452, 5, 453, 462, 461, 5, 454, 463, 462, 5, 455, 456, 463, 5, 456, 465, 464, 5, 457, 466, 465, 5, 459, 466, 458, 5, 460, 467, 459, 5, 460, 469, 468, 5, 461, 470, 469, 5, 462, 471, 470, 5, 463, 464, 471, 5, 464, 473, 472, 5, 465, 474, 473, 5, 466, 475, 474, 5, 467, 476, 475, 5, 469, 476, 468, 5, 470, 477, 469, 5, 471, 478, 470, 5, 471, 472, 479, 5, 473, 480, 472, 5, 474, 481, 473, 5, 474, 483, 482, 5, 475, 484, 483, 5, 476, 485, 484, 5, 477, 486, 485, 5, 478, 487, 486, 5, 479, 480, 487, 5, 450, 449, 454, 5, 485, 486, 483, 5, 490, 491, 492, 1, 494, 497, 495, 1, 493, 489, 488, 1, 494, 490, 489, 1, 495, 491, 490, 1, 491, 497, 492, 1, 492, 493, 488, 1, 500, 501, 502, 7, 504, 507, 505, 7, 503, 499, 498, 7, 504, 500, 499, 7, 505, 501, 500, 7, 501, 507, 502, 7, 502, 503, 498, 7, 509, 518, 508, 0, 510, 519, 509, 0, 511, 520, 510, 0, 511, 522, 521, 0, 512, 523, 522, 0, 514, 523, 513, 0, 515, 524, 514, 0, 516, 525, 515, 0, 516, 527, 526, 0, 517, 518, 527, 0, 518, 529, 528, 0, 519, 530, 529, 0, 521, 530, 520, 0, 522, 531, 521, 0, 523, 532, 522, 0, 523, 534, 533, 0, 524, 535, 534, 0, 526, 535, 525, 0, 527, 536, 526, 0, 518, 537, 527, 0, 516, 514, 510, 0, 531, 533, 535, 0, 539, 544, 538, 7, 540, 545, 539, 7, 540, 547, 546, 7, 542, 547, 541, 7, 542, 549, 548, 7, 543, 544, 549, 7, 544, 551, 550, 7, 546, 551, 545, 7, 547, 552, 546, 7, 547, 554, 553, 7, 549, 554, 548, 7, 544, 555, 549, 7, 539, 538, 542, 7, 553, 554, 555, 7, 557, 558, 560, 6, 562, 561, 565, 6, 561, 557, 556, 6, 562, 558, 557, 6, 563, 559, 558, 6, 559, 565, 560, 6, 560, 561, 556, 6, 567, 569, 566, 14, 573, 571, 570, 14, 566, 571, 567, 14, 571, 568, 567, 14, 568, 573, 569, 14, 573, 566, 569, 14, 574, 576, 577, 14, 580, 578, 581, 14, 578, 575, 574, 14, 575, 580, 576, 14, 576, 581, 577, 14, 577, 578, 574, 14, 582, 583, 584, 1, 587, 586, 585, 1, 585, 583, 582, 1, 583, 587, 584, 1, 584, 585, 582, 1, 588, 589, 590, 14, 593, 592, 591, 14, 591, 589, 588, 14, 589, 593, 590, 14, 590, 591, 588, 14, 595, 602, 594, 5, 596, 603, 595, 5, 597, 604, 596, 5, 597, 606, 605, 5, 598, 607, 606, 5, 599, 608, 607, 5, 601, 608, 600, 5, 594, 609, 601, 5, 603, 610, 602, 5, 604, 611, 603, 5, 605, 612, 604, 5, 606, 613, 605, 5, 606, 615, 614, 5, 607, 616, 615, 5, 609, 616, 608, 5, 602, 617, 609, 5, 611, 618, 610, 5, 611, 620, 619, 5, 612, 621, 620, 5, 613, 622, 621, 5, 615, 622, 614, 5, 616, 623, 615, 5, 617, 624, 616, 5, 610, 625, 617, 5, 619, 626, 618, 5, 620, 627, 619, 5, 621, 628, 620, 5, 622, 629, 621, 5, 623, 630, 622, 5, 624, 631, 623, 5, 624, 633, 632, 5, 625, 626, 633, 5, 596, 595, 601, 5, 631, 632, 629, 5, 638, 636, 635, 1, 641, 643, 640, 1, 635, 639, 634, 1, 636, 640, 635, 1, 637, 641, 636, 1, 637, 643, 642, 1, 638, 639, 643, 1, 648, 646, 645, 7, 651, 653, 650, 7, 645, 649, 644, 7, 646, 650, 645, 7, 647, 651, 646, 7, 647, 653, 652, 7, 648, 649, 653, 7, 655, 664, 654, 0, 656, 665, 655, 0, 657, 666, 656, 0, 657, 668, 667, 0, 658, 669, 668, 0, 660, 669, 659, 0, 661, 670, 660, 0, 662, 671, 661, 0, 662, 673, 672, 0, 663, 664, 673, 0, 664, 675, 674, 0, 665, 676, 675, 0, 667, 676, 666, 0, 668, 677, 667, 0, 669, 678, 668, 0, 669, 680, 679, 0, 670, 681, 680, 0, 672, 681, 671, 0, 673, 682, 672, 0, 664, 683, 673, 0, 662, 660, 656, 0, 677, 679, 681, 0, 685, 690, 684, 7, 685, 692, 691, 7, 686, 693, 692, 7, 688, 693, 687, 7, 689, 694, 688, 7, 689, 690, 695, 7, 690, 697, 696, 7, 692, 697, 691, 7, 693, 698, 692, 7, 693, 700, 699, 7, 695, 700, 694, 7, 690, 701, 695, 7, 685, 684, 688, 7, 699, 700, 701, 7, 706, 704, 703, 6, 711, 708, 709, 6, 703, 707, 702, 6, 704, 708, 703, 6, 705, 709, 704, 6, 705, 711, 710, 6, 706, 707, 711, 6, 715, 713, 712, 14, 719, 717, 718, 14, 712, 717, 716, 14, 714, 717, 713, 14, 714, 719, 718, 14, 712, 719, 715, 14, 720, 722, 721, 14, 724, 726, 727, 14, 721, 724, 720, 14, 721, 726, 725, 14, 722, 727, 726, 14, 723, 724, 727, 14, 728, 730, 729, 1, 733, 731, 732, 1, 729, 731, 728, 1, 729, 733, 732, 1, 730, 731, 733, 1, 734, 736, 735, 14, 739, 737, 738, 14, 735, 737, 734, 14, 735, 739, 738, 14, 736, 737, 739, 14, 741, 752, 740, 5, 742, 753, 741, 5, 742, 755, 754, 5, 743, 756, 755, 5, 744, 757, 756, 5, 745, 758, 757, 5, 747, 758, 746, 5, 748, 759, 747, 5, 749, 760, 748, 5, 750, 761, 749, 5, 750, 763, 762, 5, 751, 752, 763, 5, 752, 765, 764, 5, 753, 766, 765, 5, 754, 767, 766, 5, 755, 768, 767, 5, 756, 769, 768, 5, 757, 770, 769, 5, 759, 770, 758, 5, 760, 771, 759, 5, 761, 772, 760, 5, 762, 773, 761, 5, 763, 774, 762, 5, 752, 775, 763, 5, 765, 776, 764, 5, 766, 777, 765, 5, 767, 778, 766, 5, 768, 779, 767, 5, 769, 780, 768, 5, 769, 782, 781, 5, 771, 782, 770, 5, 771, 784, 783, 5, 772, 785, 784, 5, 773, 786, 785, 5, 774, 787, 786, 5, 775, 776, 787, 5, 777, 788, 776, 5, 778, 789, 777, 5, 779, 790, 778, 5, 780, 791, 779, 5, 781, 792, 780, 5, 782, 793, 781, 5, 782, 795, 794, 5, 783, 796, 795, 5, 784, 797, 796, 5, 785, 798, 797, 5, 786, 799, 798, 5, 787, 788, 799, 5, 789, 800, 788, 5, 790, 801, 789, 5, 791, 802, 790, 5, 792, 803, 791, 5, 793, 804, 792, 5, 793, 806, 805, 5, 795, 806, 794, 5, 795, 808, 807, 5, 796, 809, 808, 5, 797, 810, 809, 5, 798, 811, 810, 5, 799, 800, 811, 5, 742, 741, 744, 5, 810, 811, 807, 5, 813, 828, 812, 6, 814, 829, 813, 6, 815, 830, 814, 6, 816, 831, 815, 6, 817, 832, 816, 6, 818, 833, 817, 6, 819, 834, 818, 6, 820, 835, 819, 6, 820, 837, 836, 6, 821, 838, 837, 6, 822, 839, 838, 6, 823, 840, 839, 6, 824, 841, 840, 6, 825, 842, 841, 6, 826, 843, 842, 6, 827, 828, 843, 6, 829, 844, 828, 6, 830, 845, 829, 6, 831, 846, 830, 6, 832, 847, 831, 6, 833, 848, 832, 6, 834, 849, 833, 6, 835, 850, 834, 6, 836, 851, 835, 6, 836, 853, 852, 6, 837, 854, 853, 6, 838, 855, 854, 6, 839, 856, 855, 6, 840, 857, 856, 6, 841, 858, 857, 6, 842, 859, 858, 6, 843, 844, 859, 6, 845, 860, 844, 6, 846, 861, 845, 6, 847, 862, 846, 6, 848, 863, 847, 6, 849, 864, 848, 6, 850, 865, 849, 6, 851, 866, 850, 6, 852, 867, 851, 6, 852, 869, 868, 6, 853, 870, 869, 6, 854, 871, 870, 6, 855, 872, 871, 6, 856, 873, 872, 6, 857, 874, 873, 6, 858, 875, 874, 6, 859, 860, 875, 6, 814, 813, 827, 6, 873, 874, 863, 6, 880, 878, 877, 6, 882, 883, 885, 6, 876, 882, 881, 6, 877, 883, 882, 6, 879, 883, 878, 6, 880, 884, 879, 6, 876, 885, 880, 6, 888, 889, 890, 6, 892, 895, 893, 6, 886, 892, 887, 6, 887, 893, 888, 6, 893, 889, 888, 6, 894, 890, 889, 6, 895, 886, 890, 6, 1, 29, 28, 5, 2, 30, 29, 5, 3, 31, 30, 5, 4, 32, 31, 5, 5, 33, 32, 5, 6, 34, 33, 5, 7, 35, 34, 5, 8, 36, 35, 5, 9, 37, 36, 5, 10, 38, 37, 5, 11, 39, 38, 5, 12, 40, 39, 5, 13, 41, 40, 5, 14, 42, 41, 5, 14, 15, 43, 5, 15, 16, 44, 5, 16, 17, 45, 5, 17, 18, 46, 5, 18, 19, 47, 5, 19, 20, 48, 5, 20, 21, 49, 5, 21, 22, 50, 5, 22, 23, 51, 5, 23, 24, 52, 5, 24, 25, 53, 5, 25, 26, 54, 5, 26, 27, 55, 5, 27, 0, 28, 5, 29, 57, 56, 5, 30, 58, 57, 5, 31, 59, 58, 5, 32, 60, 59, 5, 33, 61, 60, 5, 34, 62, 61, 5, 35, 63, 62, 5, 36, 64, 63, 5, 37, 65, 64, 5, 38, 66, 65, 5, 39, 67, 66, 5, 40, 68, 67, 5, 41, 69, 68, 5, 42, 70, 69, 5, 42, 43, 71, 5, 43, 44, 72, 5, 44, 45, 73, 5, 45, 46, 74, 5, 46, 47, 75, 5, 47, 48, 76, 5, 48, 49, 77, 5, 49, 50, 78, 5, 50, 51, 79, 5, 51, 52, 80, 5, 52, 53, 81, 5, 53, 54, 82, 5, 54, 55, 83, 5, 55, 28, 56, 5, 57, 85, 84, 5, 58, 86, 85, 5, 59, 87, 86, 5, 60, 88, 87, 5, 61, 89, 88, 5, 62, 90, 89, 5, 63, 91, 90, 5, 64, 92, 91, 5, 65, 93, 92, 5, 66, 94, 93, 5, 67, 95, 94, 5, 68, 96, 95, 5, 69, 97, 96, 5, 70, 98, 97, 5, 70, 71, 99, 5, 71, 72, 100, 5, 72, 73, 101, 5, 73, 74, 102, 5, 74, 75, 103, 5, 75, 76, 104, 5, 76, 77, 105, 5, 77, 78, 106, 5, 78, 79, 107, 5, 79, 80, 108, 5, 80, 81, 109, 5, 81, 82, 110, 5, 82, 83, 111, 5, 83, 56, 84, 5, 85, 113, 112, 5, 86, 114, 113, 5, 87, 115, 114, 5, 88, 116, 115, 5, 89, 117, 116, 5, 90, 118, 117, 5, 91, 119, 118, 5, 92, 120, 119, 5, 93, 121, 120, 5, 94, 122, 121, 5, 95, 123, 122, 5, 96, 124, 123, 5, 97, 125, 124, 5, 98, 126, 125, 5, 98, 99, 127, 5, 99, 100, 128, 5, 100, 101, 129, 5, 101, 102, 130, 5, 102, 103, 131, 5, 103, 104, 132, 5, 104, 105, 133, 5, 105, 106, 134, 5, 106, 107, 135, 5, 107, 108, 136, 5, 108, 109, 137, 5, 109, 110, 138, 5, 110, 111, 139, 5, 111, 84, 112, 5, 113, 141, 140, 5, 114, 142, 141, 5, 115, 143, 142, 5, 116, 144, 143, 5, 117, 145, 144, 5, 118, 146, 145, 5, 119, 147, 146, 5, 120, 148, 147, 5, 121, 149, 148, 5, 122, 150, 149, 5, 123, 151, 150, 5, 124, 152, 151, 5, 125, 153, 152, 5, 126, 154, 153, 5, 126, 127, 155, 5, 127, 128, 156, 5, 128, 129, 157, 5, 129, 130, 158, 5, 130, 131, 159, 5, 131, 132, 160, 5, 132, 133, 161, 5, 133, 134, 162, 5, 134, 135, 163, 5, 135, 136, 164, 5, 136, 137, 165, 5, 137, 138, 166, 5, 138, 139, 167, 5, 139, 112, 140, 5, 141, 169, 168, 5, 142, 170, 169, 5, 143, 171, 170, 5, 144, 172, 171, 5, 145, 173, 172, 5, 146, 174, 173, 5, 147, 175, 174, 5, 148, 176, 175, 5, 149, 177, 176, 5, 150, 178, 177, 5, 151, 179, 178, 5, 152, 180, 179, 5, 153, 181, 180, 5, 154, 182, 181, 5, 154, 155, 183, 5, 155, 156, 184, 5, 156, 157, 185, 5, 157, 158, 186, 5, 158, 159, 187, 5, 159, 160, 188, 5, 160, 161, 189, 5, 161, 162, 190, 5, 162, 163, 191, 5, 163, 164, 192, 5, 164, 165, 193, 5, 165, 166, 194, 5, 166, 167, 195, 5, 167, 140, 168, 5, 169, 197, 196, 5, 170, 198, 197, 5, 171, 199, 198, 5, 172, 200, 199, 5, 173, 201, 200, 5, 174, 202, 201, 5, 175, 203, 202, 5, 176, 204, 203, 5, 177, 205, 204, 5, 178, 206, 205, 5, 179, 207, 206, 5, 180, 208, 207, 5, 181, 209, 208, 5, 182, 210, 209, 5, 182, 183, 211, 5, 183, 184, 212, 5, 184, 185, 213, 5, 185, 186, 214, 5, 186, 187, 215, 5, 187, 188, 216, 5, 188, 189, 217, 5, 189, 190, 218, 5, 190, 191, 219, 5, 191, 192, 220, 5, 192, 193, 221, 5, 193, 194, 222, 5, 194, 195, 223, 5, 195, 168, 196, 5, 196, 197, 225, 5, 197, 198, 226, 5, 198, 199, 227, 5, 199, 200, 228, 5, 200, 201, 229, 5, 201, 202, 230, 5, 202, 203, 231, 5, 204, 232, 231, 5, 205, 233, 232, 5, 206, 234, 233, 5, 207, 235, 234, 5, 208, 236, 235, 5, 209, 237, 236, 5, 210, 238, 237, 5, 210, 211, 239, 5, 211, 212, 240, 5, 212, 213, 241, 5, 213, 214, 242, 5, 214, 215, 243, 5, 215, 216, 244, 5, 216, 217, 245, 5, 218, 246, 245, 5, 219, 247, 246, 5, 220, 248, 247, 5, 221, 249, 248, 5, 222, 250, 249, 5, 223, 251, 250, 5, 196, 224, 251, 5, 225, 253, 252, 5, 225, 226, 254, 5, 226, 227, 255, 5, 228, 256, 255, 5, 229, 257, 256, 5, 229, 230, 258, 5, 230, 231, 259, 5, 232, 260, 259, 5, 233, 261, 260, 5, 234, 262, 261, 5, 235, 263, 262, 5, 236, 264, 263, 5, 237, 265, 264, 5, 238, 266, 265, 5, 238, 239, 267, 5, 239, 240, 268, 5, 240, 241, 269, 5, 241, 242, 270, 5, 242, 243, 271, 5, 243, 244, 272, 5, 244, 245, 273, 5, 246, 274, 273, 5, 247, 275, 274, 5, 247, 248, 276, 5, 248, 249, 277, 5, 250, 278, 277, 5, 251, 279, 278, 5, 251, 224, 252, 5, 253, 281, 280, 5, 254, 282, 281, 5, 255, 283, 282, 5, 256, 284, 283, 5, 257, 285, 284, 5, 258, 286, 285, 5, 259, 287, 286, 5, 259, 260, 288, 5, 260, 261, 289, 5, 261, 262, 290, 5, 262, 263, 291, 5, 263, 264, 292, 5, 264, 265, 293, 5, 265, 266, 294, 5, 267, 295, 294, 5, 268, 296, 295, 5, 269, 297, 296, 5, 270, 298, 297, 5, 271, 299, 298, 5, 272, 300, 299, 5, 273, 301, 300, 5, 273, 274, 302, 5, 274, 275, 303, 5, 275, 276, 304, 5, 276, 277, 305, 5, 277, 278, 306, 5, 278, 279, 307, 5, 279, 252, 280, 5, 281, 309, 308, 5, 282, 310, 309, 5, 283, 311, 310, 5, 284, 312, 311, 5, 285, 313, 312, 5, 286, 314, 313, 5, 287, 315, 314, 5, 287, 288, 316, 5, 288, 289, 317, 5, 289, 290, 318, 5, 290, 291, 319, 5, 291, 292, 320, 5, 292, 293, 321, 5, 293, 294, 322, 5, 295, 323, 322, 5, 296, 324, 323, 5, 297, 325, 324, 5, 298, 326, 325, 5, 299, 327, 326, 5, 300, 328, 327, 5, 301, 329, 328, 5, 301, 302, 330, 5, 302, 303, 331, 5, 303, 304, 332, 5, 304, 305, 333, 5, 305, 306, 334, 5, 306, 307, 335, 5, 307, 280, 308, 5, 308, 309, 337, 5, 309, 310, 338, 5, 310, 311, 339, 5, 311, 312, 340, 5, 312, 313, 341, 5, 313, 314, 342, 5, 314, 315, 343, 5, 316, 344, 343, 5, 317, 345, 344, 5, 318, 346, 345, 5, 319, 347, 346, 5, 320, 348, 347, 5, 321, 349, 348, 5, 322, 350, 349, 5, 322, 323, 351, 5, 323, 324, 352, 5, 324, 325, 353, 5, 325, 326, 354, 5, 326, 327, 355, 5, 327, 328, 356, 5, 328, 329, 357, 5, 330, 358, 357, 5, 331, 359, 358, 5, 332, 360, 359, 5, 333, 361, 360, 5, 334, 362, 361, 5, 335, 363, 362, 5, 308, 336, 363, 5, 337, 365, 364, 5, 338, 366, 365, 5, 339, 367, 366, 5, 340, 368, 367, 5, 341, 369, 368, 5, 342, 370, 369, 5, 343, 371, 370, 5, 343, 344, 372, 5, 344, 345, 373, 5, 345, 346, 374, 5, 346, 347, 375, 5, 347, 348, 376, 5, 348, 349, 377, 5, 349, 350, 378, 5, 351, 379, 378, 5, 352, 380, 379, 5, 353, 381, 380, 5, 354, 382, 381, 5, 355, 383, 382, 5, 356, 384, 383, 5, 357, 385, 384, 5, 357, 358, 386, 5, 358, 359, 387, 5, 359, 360, 388, 5, 360, 361, 389, 5, 361, 362, 390, 5, 362, 363, 391, 5, 363, 336, 364, 5, 364, 365, 393, 5, 365, 366, 394, 5, 366, 367, 395, 5, 367, 368, 396, 5, 368, 369, 397, 5, 369, 370, 398, 5, 370, 371, 399, 5, 372, 400, 399, 5, 373, 401, 400, 5, 374, 402, 401, 5, 375, 403, 402, 5, 376, 404, 403, 5, 377, 405, 404, 5, 378, 406, 405, 5, 378, 379, 407, 5, 379, 380, 408, 5, 380, 381, 409, 5, 381, 382, 410, 5, 382, 383, 411, 5, 383, 384, 412, 5, 384, 385, 413, 5, 386, 414, 413, 5, 387, 415, 414, 5, 388, 416, 415, 5, 389, 417, 416, 5, 390, 418, 417, 5, 391, 419, 418, 5, 364, 392, 419, 5, 393, 421, 420, 5, 394, 422, 421, 5, 395, 423, 422, 5, 396, 424, 423, 5, 397, 425, 424, 5, 398, 426, 425, 5, 399, 427, 426, 5, 399, 400, 428, 5, 400, 401, 429, 5, 401, 402, 430, 5, 402, 403, 431, 5, 403, 404, 432, 5, 404, 405, 433, 5, 405, 406, 434, 5, 407, 435, 434, 5, 408, 436, 435, 5, 409, 437, 436, 5, 410, 438, 437, 5, 411, 439, 438, 5, 412, 440, 439, 5, 413, 441, 440, 5, 413, 414, 442, 5, 414, 415, 443, 5, 415, 416, 444, 5, 416, 417, 445, 5, 417, 418, 446, 5, 418, 419, 447, 5, 419, 392, 420, 5, 0, 27, 1, 5, 27, 26, 2, 5, 26, 25, 2, 5, 25, 24, 3, 5, 2, 25, 3, 5, 24, 23, 4, 5, 23, 22, 5, 5, 4, 23, 5, 5, 22, 21, 6, 5, 21, 20, 7, 5, 6, 21, 7, 5, 20, 19, 9, 5, 19, 18, 10, 5, 18, 17, 11, 5, 17, 16, 12, 5, 16, 15, 13, 5, 15, 14, 13, 5, 13, 12, 16, 5, 12, 11, 17, 5, 11, 10, 18, 5, 10, 9, 19, 5, 9, 8, 20, 5, 8, 7, 20, 5, 6, 5, 22, 5, 4, 3, 24, 5, 447, 420, 421, 5, 421, 422, 447, 5, 422, 423, 446, 5, 447, 422, 446, 5, 423, 424, 444, 5, 424, 425, 443, 5, 425, 426, 443, 5, 426, 427, 442, 5, 443, 426, 442, 5, 427, 428, 440, 5, 428, 429, 439, 5, 429, 430, 439, 5, 430, 431, 438, 5, 439, 430, 438, 5, 431, 432, 436, 5, 432, 433, 435, 5, 433, 434, 435, 5, 435, 436, 432, 5, 436, 437, 431, 5, 437, 438, 431, 5, 439, 440, 428, 5, 440, 441, 427, 5, 441, 442, 427, 5, 443, 444, 424, 5, 444, 445, 423, 5, 448, 449, 457, 5, 449, 450, 458, 5, 451, 459, 458, 5, 452, 460, 459, 5, 453, 461, 460, 5, 453, 454, 462, 5, 454, 455, 463, 5, 455, 448, 456, 5, 456, 457, 465, 5, 457, 458, 466, 5, 459, 467, 466, 5, 460, 468, 467, 5, 460, 461, 469, 5, 461, 462, 470, 5, 462, 463, 471, 5, 463, 456, 464, 5, 464, 465, 473, 5, 465, 466, 474, 5, 466, 467, 475, 5, 467, 468, 476, 5, 469, 477, 476, 5, 470, 478, 477, 5, 471, 479, 478, 5, 471, 464, 472, 5, 473, 481, 480, 5, 474, 482, 481, 5, 474, 475, 483, 5, 475, 476, 484, 5, 476, 477, 485, 5, 477, 478, 486, 5, 478, 479, 487, 5, 479, 472, 480, 5, 448, 455, 449, 5, 455, 454, 449, 5, 454, 453, 451, 5, 453, 452, 451, 5, 451, 450, 454, 5, 487, 480, 481, 5, 481, 482, 487, 5, 482, 483, 486, 5, 487, 482, 486, 5, 483, 484, 485, 5, 492, 488, 489, 1, 489, 490, 492, 1, 493, 497, 494, 1, 497, 496, 495, 1, 493, 494, 489, 1, 494, 495, 490, 1, 495, 496, 491, 1, 491, 496, 497, 1, 492, 497, 493, 1, 502, 498, 499, 7, 499, 500, 502, 7, 503, 507, 504, 7, 507, 506, 505, 7, 503, 504, 499, 7, 504, 505, 500, 7, 505, 506, 501, 7, 501, 506, 507, 7, 502, 507, 503, 7, 509, 519, 518, 0, 510, 520, 519, 0, 511, 521, 520, 0, 511, 512, 522, 0, 512, 513, 523, 0, 514, 524, 523, 0, 515, 525, 524, 0, 516, 526, 525, 0, 516, 517, 527, 0, 517, 508, 518, 0, 518, 519, 529, 0, 519, 520, 530, 0, 521, 531, 530, 0, 522, 532, 531, 0, 523, 533, 532, 0, 523, 524, 534, 0, 524, 525, 535, 0, 526, 536, 535, 0, 527, 537, 536, 0, 518, 528, 537, 0, 508, 517, 516, 0, 516, 515, 514, 0, 514, 513, 512, 0, 512, 511, 514, 0, 511, 510, 514, 0, 510, 509, 508, 0, 508, 516, 510, 0, 537, 528, 529, 0, 529, 530, 537, 0, 530, 531, 537, 0, 531, 532, 533, 0, 533, 534, 535, 0, 535, 536, 531, 0, 536, 537, 531, 0, 539, 545, 544, 7, 540, 546, 545, 7, 540, 541, 547, 7, 542, 548, 547, 7, 542, 543, 549, 7, 543, 538, 544, 7, 544, 545, 551, 7, 546, 552, 551, 7, 547, 553, 552, 7, 547, 548, 554, 7, 549, 555, 554, 7, 544, 550, 555, 7, 538, 543, 542, 7, 542, 541, 540, 7, 540, 539, 542, 7, 555, 550, 551, 7, 551, 552, 555, 7, 552, 553, 555, 7, 560, 556, 557, 6, 558, 559, 560, 6, 565, 564, 563, 6, 563, 562, 565, 6, 561, 562, 557, 6, 562, 563, 558, 6, 563, 564, 559, 6, 559, 564, 565, 6, 560, 565, 561, 6, 567, 568, 569, 14, 573, 572, 571, 14, 566, 570, 571, 14, 571, 572, 568, 14, 568, 572, 573, 14, 573, 570, 566, 14, 574, 575, 576, 14, 580, 579, 578, 14, 578, 579, 575, 14, 575, 579, 580, 14, 576, 580, 581, 14, 577, 581, 578, 14, 585, 586, 583, 1, 583, 586, 587, 1, 584, 587, 585, 1, 591, 592, 589, 14, 589, 592, 593, 14, 590, 593, 591, 14, 595, 603, 602, 5, 596, 604, 603, 5, 597, 605, 604, 5, 597, 598, 606, 5, 598, 599, 607, 5, 599, 600, 608, 5, 601, 609, 608, 5, 594, 602, 609, 5, 603, 611, 610, 5, 604, 612, 611, 5, 605, 613, 612, 5, 606, 614, 613, 5, 606, 607, 615, 5, 607, 608, 616, 5, 609, 617, 616, 5, 602, 610, 617, 5, 611, 619, 618, 5, 611, 612, 620, 5, 612, 613, 621, 5, 613, 614, 622, 5, 615, 623, 622, 5, 616, 624, 623, 5, 617, 625, 624, 5, 610, 618, 625, 5, 619, 627, 626, 5, 620, 628, 627, 5, 621, 629, 628, 5, 622, 630, 629, 5, 623, 631, 630, 5, 624, 632, 631, 5, 624, 625, 633, 5, 625, 618, 626, 5, 594, 601, 595, 5, 601, 600, 596, 5, 600, 599, 596, 5, 599, 598, 597, 5, 596, 599, 597, 5, 633, 626, 627, 5, 627, 628, 633, 5, 628, 629, 632, 5, 633, 628, 632, 5, 629, 630, 631, 5, 635, 634, 638, 1, 638, 637, 636, 1, 642, 643, 641, 1, 643, 639, 640, 1, 635, 640, 639, 1, 636, 641, 640, 1, 637, 642, 641, 1, 637, 638, 643, 1, 638, 634, 639, 1, 645, 644, 648, 7, 648, 647, 646, 7, 652, 653, 651, 7, 653, 649, 650, 7, 645, 650, 649, 7, 646, 651, 650, 7, 647, 652, 651, 7, 647, 648, 653, 7, 648, 644, 649, 7, 655, 665, 664, 0, 656, 666, 665, 0, 657, 667, 666, 0, 657, 658, 668, 0, 658, 659, 669, 0, 660, 670, 669, 0, 661, 671, 670, 0, 662, 672, 671, 0, 662, 663, 673, 0, 663, 654, 664, 0, 664, 665, 675, 0, 665, 666, 676, 0, 667, 677, 676, 0, 668, 678, 677, 0, 669, 679, 678, 0, 669, 670, 680, 0, 670, 671, 681, 0, 672, 682, 681, 0, 673, 683, 682, 0, 664, 674, 683, 0, 654, 663, 662, 0, 662, 661, 660, 0, 660, 659, 658, 0, 658, 657, 660, 0, 657, 656, 660, 0, 656, 655, 654, 0, 654, 662, 656, 0, 683, 674, 675, 0, 675, 676, 683, 0, 676, 677, 683, 0, 677, 678, 679, 0, 679, 680, 681, 0, 681, 682, 677, 0, 682, 683, 677, 0, 685, 691, 690, 7, 685, 686, 692, 7, 686, 687, 693, 7, 688, 694, 693, 7, 689, 695, 694, 7, 689, 684, 690, 7, 690, 691, 697, 7, 692, 698, 697, 7, 693, 699, 698, 7, 693, 694, 700, 7, 695, 701, 700, 7, 690, 696, 701, 7, 684, 689, 688, 7, 688, 687, 686, 7, 686, 685, 688, 7, 701, 696, 697, 7, 697, 698, 701, 7, 698, 699, 701, 7, 703, 702, 706, 6, 706, 705, 704, 6, 711, 707, 708, 6, 709, 710, 711, 6, 703, 708, 707, 6, 704, 709, 708, 6, 705, 710, 709, 6, 705, 706, 711, 6, 706, 702, 707, 6, 715, 714, 713, 14, 719, 716, 717, 14, 712, 713, 717, 14, 714, 718, 717, 14, 714, 715, 719, 14, 712, 716, 719, 14, 720, 723, 722, 14, 724, 725, 726, 14, 721, 725, 724, 14, 721, 722, 726, 14, 722, 723, 727, 14, 723, 720, 724, 14, 729, 732, 731, 1, 729, 730, 733, 1, 730, 728, 731, 1, 735, 738, 737, 14, 735, 736, 739, 14, 736, 734, 737, 14, 741, 753, 752, 5, 742, 754, 753, 5, 742, 743, 755, 5, 743, 744, 756, 5, 744, 745, 757, 5, 745, 746, 758, 5, 747, 759, 758, 5, 748, 760, 759, 5, 749, 761, 760, 5, 750, 762, 761, 5, 750, 751, 763, 5, 751, 740, 752, 5, 752, 753, 765, 5, 753, 754, 766, 5, 754, 755, 767, 5, 755, 756, 768, 5, 756, 757, 769, 5, 757, 758, 770, 5, 759, 771, 770, 5, 760, 772, 771, 5, 761, 773, 772, 5, 762, 774, 773, 5, 763, 775, 774, 5, 752, 764, 775, 5, 765, 777, 776, 5, 766, 778, 777, 5, 767, 779, 778, 5, 768, 780, 779, 5, 769, 781, 780, 5, 769, 770, 782, 5, 771, 783, 782, 5, 771, 772, 784, 5, 772, 773, 785, 5, 773, 774, 786, 5, 774, 775, 787, 5, 775, 764, 776, 5, 777, 789, 788, 5, 778, 790, 789, 5, 779, 791, 790, 5, 780, 792, 791, 5, 781, 793, 792, 5, 782, 794, 793, 5, 782, 783, 795, 5, 783, 784, 796, 5, 784, 785, 797, 5, 785, 786, 798, 5, 786, 787, 799, 5, 787, 776, 788, 5, 789, 801, 800, 5, 790, 802, 801, 5, 791, 803, 802, 5, 792, 804, 803, 5, 793, 805, 804, 5, 793, 794, 806, 5, 795, 807, 806, 5, 795, 796, 808, 5, 796, 797, 809, 5, 797, 798, 810, 5, 798, 799, 811, 5, 799, 788, 800, 5, 740, 751, 747, 5, 751, 750, 748, 5, 750, 749, 748, 5, 748, 747, 751, 5, 747, 746, 740, 5, 746, 745, 740, 5, 745, 744, 741, 5, 740, 745, 741, 5, 744, 743, 742, 5, 811, 800, 807, 5, 800, 801, 806, 5, 807, 800, 806, 5, 801, 802, 805, 5, 802, 803, 804, 5, 805, 802, 804, 5, 805, 806, 801, 5, 807, 808, 810, 5, 808, 809, 810, 5, 813, 829, 828, 6, 814, 830, 829, 6, 815, 831, 830, 6, 816, 832, 831, 6, 817, 833, 832, 6, 818, 834, 833, 6, 819, 835, 834, 6, 820, 836, 835, 6, 820, 821, 837, 6, 821, 822, 838, 6, 822, 823, 839, 6, 823, 824, 840, 6, 824, 825, 841, 6, 825, 826, 842, 6, 826, 827, 843, 6, 827, 812, 828, 6, 829, 845, 844, 6, 830, 846, 845, 6, 831, 847, 846, 6, 832, 848, 847, 6, 833, 849, 848, 6, 834, 850, 849, 6, 835, 851, 850, 6, 836, 852, 851, 6, 836, 837, 853, 6, 837, 838, 854, 6, 838, 839, 855, 6, 839, 840, 856, 6, 840, 841, 857, 6, 841, 842, 858, 6, 842, 843, 859, 6, 843, 828, 844, 6, 845, 861, 860, 6, 846, 862, 861, 6, 847, 863, 862, 6, 848, 864, 863, 6, 849, 865, 864, 6, 850, 866, 865, 6, 851, 867, 866, 6, 852, 868, 867, 6, 852, 853, 869, 6, 853, 854, 870, 6, 854, 855, 871, 6, 855, 856, 872, 6, 856, 857, 873, 6, 857, 858, 874, 6, 858, 859, 875, 6, 859, 844, 860, 6, 812, 827, 813, 6, 827, 826, 814, 6, 826, 825, 814, 6, 825, 824, 815, 6, 814, 825, 815, 6, 824, 823, 817, 6, 823, 822, 818, 6, 822, 821, 818, 6, 821, 820, 819, 6, 818, 821, 819, 6, 818, 817, 823, 6, 817, 816, 824, 6, 816, 815, 824, 6, 875, 860, 861, 6, 861, 862, 875, 6, 862, 863, 874, 6, 875, 862, 874, 6, 863, 864, 872, 6, 864, 865, 871, 6, 865, 866, 871, 6, 866, 867, 870, 6, 871, 866, 870, 6, 867, 868, 869, 6, 869, 870, 867, 6, 871, 872, 864, 6, 872, 873, 863, 6, 877, 876, 880, 6, 880, 879, 878, 6, 884, 885, 883, 6, 885, 881, 882, 6, 876, 877, 882, 6, 877, 878, 883, 6, 879, 884, 883, 6, 880, 885, 884, 6, 876, 881, 885, 6, 890, 886, 887, 6, 887, 888, 890, 6, 891, 895, 892, 6, 895, 894, 893, 6, 886, 891, 892, 6, 887, 892, 893, 6, 893, 894, 889, 6, 894, 895, 890, 6, 895, 891, 886, 6]], "hair2": [[0, -6.5, 1.6, 1.32, -6.5, 1.44, 2.55, -6.5, 0.98, 3.61, -6.5, 0.25, 4.42, -6.5, -0.7, 4.93, -6.5, -1.81, 5.1, -6.5, -3, 4.93, -6.5, -4.19, 4.42, -6.5, -5.3, 3.61, -6.5, -6.25, 2.55, -6.5, -6.98, 1.32, -6.5, -7.44, 0, -6.5, -7.6, -1.32, -6.5, -7.44, -2.55, -6.5, -6.98, -3.61, -6.5, -6.25, -4.42, -6.5, -5.3, -4.93, -6.5, -4.19, -5.1, -6.5, -3, -4.93, -6.5, -1.81, -4.42, -6.5, -0.7, -3.61, -6.5, 0.25, -2.55, -6.5, 0.98, -1.32, -6.5, 1.44, 0, -3, 2.91, 1.87, -3, 2.71, 3.61, -3, 2.12, 5.11, -3, 1.18, 6.25, -3, -0.05, 6.97, -3, -1.47, 7.22, -3, -3, 6.97, -3, -4.53, 6.25, -3, -5.95, 5.11, -3, -7.18, 3.61, -3, -8.12, 1.87, -3, -8.71, 0, -3, -8.91, -1.87, -3, -8.71, -3.61, -3, -8.12, -5.11, -3, -7.18, -6.25, -3, -5.95, -6.97, -3, -4.53, -7.22, -3, -3, -6.97, -3, -1.47, -6.25, -3, -0.05, -5.11, -3, 1.18, -3.61, -3, 2.12, -1.87, -3, 2.71, 0, 2, 6.61, 2.05, 2, 6.34, 3.96, 2, 5.56, 5.6, 2, 4.32, 6.86, 2, 2.7, 7.65, 2, 0.82, 7.92, 2, -1.2, 7.65, 2, -3.22, 6.86, 2, -5.11, 5.6, 2, -6.72, 3.96, 2, -7.96, 2.05, 2, -8.74, 0, 2, -9.01, -2.05, 2, -8.74, -3.96, 2, -7.96, -5.6, 2, -6.72, -6.86, 2, -5.11, -7.65, 2, -3.22, -7.92, 2, -1.2, -7.65, 2, 0.82, -6.86, 2, 2.7, -5.6, 2, 4.32, -3.96, 2, 5.56, -2.05, 2, 6.34, 0, 5, 8.45, 2.1, 5, 8.15, 4.06, 5, 7.27, 5.74, 5, 5.86, 7.03, 5, 4.03, 7.84, 5, 1.91, 8.12, 5, -0.38, 7.84, 5, -2.67, 7.03, 5, -4.8, 5.74, 5, -6.62, 4.06, 5, -8.03, 2.1, 5, -8.91, 0, 5, -9.21, -2.1, 5, -8.91, -4.06, 5, -8.03, -5.74, 5, -6.62, -7.03, 5, -4.8, -7.84, 5, -2.67, -8.12, 5, -0.38, -7.84, 5, 1.91, -7.03, 5, 4.03, -5.74, 5, 5.86, -4.06, 5, 7.27, -2.1, 5, 8.15, 0, 8.5, 7.41, 1.93, 8.5, 7.14, 3.73, 8.5, 6.33, 5.28, 8.5, 5.06, 6.46, 8.5, 3.39, 7.21, 8.5, 1.46, 7.46, 8.5, -0.62, 7.21, 8.5, -2.7, 6.46, 8.5, -4.64, 5.28, 8.5, -6.3, 3.73, 8.5, -7.57, 1.93, 8.5, -8.38, 0, 8.5, -8.65, -1.93, 8.5, -8.38, -3.73, 8.5, -7.57, -5.28, 8.5, -6.3, -6.46, 8.5, -4.64, -7.21, 8.5, -2.7, -7.46, 8.5, -0.62, -7.21, 8.5, 1.46, -6.46, 8.5, 3.39, -5.28, 8.5, 5.06, -3.73, 8.5, 6.33, -1.93, 8.5, 7.14, 0, 10.8, 6.1, 1.5, 10.8, 5.86, 2.9, 10.8, 5.18, 4.1, 10.8, 4.08, 5.02, 10.8, 2.65, 5.6, 10.8, 0.99, 5.8, 10.8, -0.8, 5.6, 10.8, -2.59, 5.02, 10.8, -4.25, 4.1, 10.8, -5.68, 2.9, 10.8, -6.78, 1.5, 10.8, -7.46, 0, 10.8, -7.7, -1.5, 10.8, -7.46, -2.9, 10.8, -6.78, -4.1, 10.8, -5.68, -5.02, 10.8, -4.25, -5.6, 10.8, -2.59, -5.8, 10.8, -0.8, -5.6, 10.8, 0.99, -5.02, 10.8, 2.65, -4.1, 10.8, 4.08, -2.9, 10.8, 5.18, -1.5, 10.8, 5.86, 0, 12.1, 3.9, 1.01, 12.1, 3.74, 1.96, 12.1, 3.28, 2.77, 12.1, 2.55, 3.39, 12.1, 1.59, 3.79, 12.1, 0.48, 3.92, 12.1, -0.72, 3.79, 12.1, -1.92, 3.39, 12.1, -3.03, 2.77, 12.1, -3.99, 1.96, 12.1, -4.72, 1.01, 12.1, -5.18, 0, 12.1, -5.34, -1.01, 12.1, -5.18, -1.96, 12.1, -4.72, -2.77, 12.1, -3.99, -3.39, 12.1, -3.03, -3.79, 12.1, -1.92, -3.92, 12.1, -0.72, -3.79, 12.1, 0.48, -3.39, 12.1, 1.59, -2.77, 12.1, 2.55, -1.96, 12.1, 3.28, -1.01, 12.1, 3.74, 0, 12.69, 1.5, 0.26, 12.69, 1.45, 0.5, 12.69, 1.3, 0.71, 12.69, 1.06, 0.87, 12.69, 0.75, 0.97, 12.69, 0.39, 1, 12.69, 0, 0.97, 12.69, -0.39, 0.87, 12.69, -0.75, 0.71, 12.69, -1.06, 0.5, 12.69, -1.3, 0.26, 12.69, -1.45, 0, 12.69, -1.5, -0.26, 12.69, -1.45, -0.5, 12.69, -1.3, -0.71, 12.69, -1.06, -0.87, 12.69, -0.75, -0.97, 12.69, -0.39, -1, 12.69, -0, -0.97, 12.69, 0.39, -0.87, 12.69, 0.75, -0.71, 12.69, 1.06, -0.5, 12.69, 1.3, -0.26, 12.69, 1.45, 1.2, 6.5, 8.6, 1.39, 6.5, 8.49, 1.43, 6.5, 8.23, 1.3, 6.5, 8.03, 1.1, 6.5, 8.03, 0.97, 6.5, 8.23, 1.01, 6.5, 8.49, 0, 7.9, 9.24, 1.39, 7.9, 8.58, 1.74, 7.9, 7.1, 0.77, 7.9, 5.91, -0.77, 7.9, 5.91, -1.74, 7.9, 7.1, -1.39, 7.9, 8.58, -1.1, 9.8, 8.38, 0.39, 9.8, 7.75, 0.75, 9.8, 6.33, -0.28, 9.8, 5.19, -1.92, 9.8, 5.19, -2.95, 9.8, 6.33, -2.59, 9.8, 7.75, 1, 12.1, 4.7, 2.09, 12.1, 4.17, 2.36, 12.1, 2.99, 1.61, 12.1, 2.04, 0.39, 12.1, 2.04, -0.36, 12.1, 2.99, -0.09, 12.1, 4.17, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 2.92, 8.08, 8.39, 3.11, 8.08, 8.28, 3.16, 8.08, 8.03, 3.03, 8.08, 7.82, 2.82, 8.08, 7.82, 2.69, 8.08, 8.03, 2.73, 8.08, 8.28, 2.1, 9.48, 9.04, 3.49, 9.48, 8.38, 3.83, 9.48, 6.9, 2.87, 9.48, 5.71, 1.32, 9.48, 5.71, 0.36, 9.48, 6.9, 0.7, 9.48, 8.38, 0.2, 9.8, 8.21, 1.68, 9.8, 7.58, 2.05, 9.8, 6.16, 1.02, 9.8, 5.02, -0.63, 9.8, 5.02, -1.66, 9.8, 6.16, -1.29, 9.8, 7.58, 1.67, 12.1, 4.62, 2.76, 12.1, 4.09, 3.03, 12.1, 2.91, 2.28, 12.1, 1.96, 1.06, 12.1, 1.96, 0.3, 12.1, 2.91, 0.57, 12.1, 4.09, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 4.56, 6.49, 7.78, 4.75, 6.49, 7.67, 4.79, 6.49, 7.41, 4.66, 6.49, 7.21, 4.45, 6.49, 7.21, 4.32, 6.49, 7.41, 4.37, 6.49, 7.67, 4.01, 7.89, 8.46, 5.4, 7.89, 7.8, 5.75, 7.89, 6.32, 4.78, 7.89, 5.13, 3.24, 7.89, 5.13, 2.28, 7.89, 6.32, 2.62, 7.89, 7.8, 1.43, 9.8, 7.72, 2.91, 9.8, 7.08, 3.28, 9.8, 5.66, 2.25, 9.8, 4.52, 0.6, 9.8, 4.52, -0.43, 9.8, 5.66, -0.06, 9.8, 7.08, 2.3, 12.1, 4.37, 3.4, 12.1, 3.85, 3.67, 12.1, 2.66, 2.91, 12.1, 1.71, 1.69, 12.1, 1.71, 0.94, 12.1, 2.66, 1.21, 12.1, 3.85, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 6.03, 7.47, 6.79, 6.21, 7.47, 6.68, 6.26, 7.47, 6.42, 6.13, 7.47, 6.22, 5.92, 7.47, 6.22, 5.79, 7.47, 6.42, 5.84, 7.47, 6.68, 5.59, 8.87, 7.51, 6.98, 8.87, 6.85, 7.33, 8.87, 5.37, 6.36, 8.87, 4.19, 4.82, 8.87, 4.19, 3.85, 8.87, 5.37, 4.2, 8.87, 6.85, 2.53, 9.8, 6.92, 4.01, 9.8, 6.29, 4.38, 9.8, 4.86, 3.35, 9.8, 3.72, 1.7, 9.8, 3.72, 0.68, 9.8, 4.86, 1.04, 9.8, 6.29, 2.87, 12.1, 3.98, 3.97, 12.1, 3.45, 4.24, 12.1, 2.27, 3.48, 12.1, 1.32, 2.26, 12.1, 1.32, 1.51, 12.1, 2.27, 1.78, 12.1, 3.45, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 7.25, 9.35, 5.47, 7.44, 9.35, 5.36, 7.49, 9.35, 5.11, 7.36, 9.35, 4.9, 7.15, 9.35, 4.9, 7.02, 9.35, 5.11, 7.06, 9.35, 5.36, 6.72, 10.75, 6.26, 8.11, 10.75, 5.6, 8.45, 10.75, 4.12, 7.49, 10.75, 2.93, 5.94, 10.75, 2.93, 4.98, 10.75, 4.12, 5.33, 10.75, 5.6, 3.45, 9.8, 5.86, 4.94, 9.8, 5.22, 5.3, 9.8, 3.8, 4.27, 9.8, 2.66, 2.63, 9.8, 2.66, 1.6, 9.8, 3.8, 1.96, 9.8, 5.22, 3.35, 12.1, 3.46, 4.44, 12.1, 2.93, 4.71, 12.1, 1.75, 3.95, 12.1, 0.8, 2.74, 12.1, 0.8, 1.98, 12.1, 1.75, 2.25, 12.1, 2.93, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 8.17, -2.32, 3.9, 8.36, -2.32, 3.79, 8.41, -2.32, 3.53, 8.28, -2.32, 3.33, 8.07, -2.32, 3.33, 7.94, -2.32, 3.53, 7.99, -2.32, 3.79, 7.34, 5, 4.76, 8.73, 5, 4.1, 9.07, 5, 2.62, 8.11, 5, 1.43, 6.57, 5, 1.43, 5.6, 5, 2.62, 5.95, 5, 4.1, 4.14, 9.8, 4.59, 5.63, 9.8, 3.95, 6, 9.8, 2.53, 4.97, 9.8, 1.39, 3.32, 9.8, 1.39, 2.29, 9.8, 2.53, 2.66, 9.8, 3.95, 3.7, 12.1, 2.83, 4.8, 12.1, 2.3, 5.07, 12.1, 1.12, 4.31, 12.1, 0.17, 3.1, 12.1, 0.17, 2.34, 12.1, 1.12, 2.61, 12.1, 2.3, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 8.75, -2.35, 2.15, 8.93, -2.35, 2.03, 8.98, -2.35, 1.78, 8.85, -2.35, 1.58, 8.64, -2.35, 1.58, 8.51, -2.35, 1.78, 8.56, -2.35, 2.03, 7.45, 5, 3.08, 8.85, 5, 2.42, 9.19, 5, 0.94, 8.23, 5, -0.24, 6.68, 5, -0.24, 5.72, 5, 0.94, 6.06, 5, 2.42, 4.57, 9.8, 3.17, 6.06, 9.8, 2.54, 6.43, 9.8, 1.12, 5.4, 9.8, -0.02, 3.75, 9.8, -0.02, 2.72, 9.8, 1.12, 3.09, 9.8, 2.54, 3.92, 12.1, 2.13, 5.02, 12.1, 1.61, 5.29, 12.1, 0.42, 4.53, 12.1, -0.53, 3.32, 12.1, -0.53, 2.56, 12.1, 0.42, 2.83, 12.1, 1.61, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 8.94, 0.43, 0.3, 9.13, 0.43, 0.19, 9.17, 0.43, -0.07, 9.04, 0.43, -0.27, 8.84, 0.43, -0.27, 8.71, 0.43, -0.07, 8.75, 0.43, 0.19, 7.12, 5, 1.32, 8.51, 5, 0.66, 8.86, 5, -0.82, 7.89, 5, -2.01, 6.35, 5, -2.01, 5.38, 5, -0.82, 5.73, 5, 0.66, 4.72, 9.8, 1.68, 6.21, 9.8, 1.05, 6.57, 9.8, -0.37, 5.54, 9.8, -1.51, 3.9, 9.8, -1.51, 2.87, 9.8, -0.37, 3.23, 9.8, 1.05, 4, 12.1, 1.4, 5.09, 12.1, 0.87, 5.36, 12.1, -0.31, 4.61, 12.1, -1.26, 3.39, 12.1, -1.26, 2.64, 12.1, -0.31, 2.91, 12.1, 0.87, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 8.75, -7.67, -1.55, 8.93, -7.67, -1.66, 8.98, -7.67, -1.91, 8.85, -7.67, -2.12, 8.64, -7.67, -2.12, 8.51, -7.67, -1.91, 8.56, -7.67, -1.66, 6.43, 5, -0.44, 7.82, 5, -1.1, 8.16, 5, -2.58, 7.2, 5, -3.77, 5.66, 5, -3.77, 4.69, 5, -2.58, 5.04, 5, -1.1, 4.57, 9.8, 0.19, 6.06, 9.8, -0.44, 6.43, 9.8, -1.86, 5.4, 9.8, -3, 3.75, 9.8, -3, 2.72, 9.8, -1.86, 3.09, 9.8, -0.44, 3.92, 12.1, 0.67, 5.02, 12.1, 0.14, 5.29, 12.1, -1.05, 4.53, 12.1, -2, 3.32, 12.1, -2, 2.56, 12.1, -1.05, 2.83, 12.1, 0.14, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 8.17, -5.74, -3.3, 8.36, -5.74, -3.41, 8.41, -5.74, -3.67, 8.28, -5.74, -3.87, 8.07, -5.74, -3.87, 7.94, -5.74, -3.67, 7.99, -5.74, -3.41, 5.49, 5, -2.12, 6.88, 5, -2.78, 7.23, 5, -4.26, 6.26, 5, -5.44, 4.72, 5, -5.44, 3.76, 5, -4.26, 4.1, 5, -2.78, 4.14, 9.8, -1.23, 5.63, 9.8, -1.86, 6, 9.8, -3.28, 4.97, 9.8, -4.42, 3.32, 9.8, -4.42, 2.29, 9.8, -3.28, 2.66, 9.8, -1.86, 3.7, 12.1, -0.03, 4.8, 12.1, -0.56, 5.07, 12.1, -1.74, 4.31, 12.1, -2.69, 3.1, 12.1, -2.69, 2.34, 12.1, -1.74, 2.61, 12.1, -0.56, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 7.25, -4.67, -4.87, 7.44, -4.67, -4.99, 7.49, -4.67, -5.24, 7.36, -4.67, -5.45, 7.15, -4.67, -5.45, 7.02, -4.67, -5.24, 7.06, -4.67, -4.99, 4.42, 5, -3.62, 5.81, 5, -4.28, 6.15, 5, -5.76, 5.19, 5, -6.94, 3.64, 5, -6.94, 2.68, 5, -5.76, 3.02, 5, -4.28, 3.45, 9.8, -2.5, 4.94, 9.8, -3.13, 5.3, 9.8, -4.55, 4.27, 9.8, -5.69, 2.63, 9.8, -5.69, 1.6, 9.8, -4.55, 1.96, 9.8, -3.13, 3.35, 12.1, -0.66, 4.44, 12.1, -1.18, 4.71, 12.1, -2.37, 3.95, 12.1, -3.32, 2.74, 12.1, -3.32, 1.98, 12.1, -2.37, 2.25, 12.1, -1.18, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 6.03, -8, -6.19, 6.21, -8, -6.3, 6.26, -8, -6.56, 6.13, -8, -6.76, 5.92, -8, -6.76, 5.79, -8, -6.56, 5.84, -8, -6.3, 3.29, 5, -4.87, 4.68, 5, -5.53, 5.02, 5, -7.01, 4.06, 5, -8.2, 2.52, 5, -8.2, 1.55, 5, -7.01, 1.9, 5, -5.53, 2.53, 9.8, -3.56, 4.01, 9.8, -4.19, 4.38, 9.8, -5.61, 3.35, 9.8, -6.75, 1.7, 9.8, -6.75, 0.68, 9.8, -5.61, 1.04, 9.8, -4.19, 2.87, 12.1, -1.18, 3.97, 12.1, -1.71, 4.24, 12.1, -2.89, 3.48, 12.1, -3.84, 2.26, 12.1, -3.84, 1.51, 12.1, -2.89, 1.78, 12.1, -1.71, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 4.56, -4.72, -7.18, 4.75, -4.72, -7.29, 4.79, -4.72, -7.54, 4.66, -4.72, -7.75, 4.45, -4.72, -7.75, 4.32, -4.72, -7.54, 4.37, -4.72, -7.29, 2.17, 5, -5.82, 3.56, 5, -6.47, 3.9, 5, -7.96, 2.94, 5, -9.14, 1.39, 5, -9.14, 0.43, 5, -7.96, 0.78, 5, -6.47, 1.43, 9.8, -4.36, 2.91, 9.8, -4.99, 3.28, 9.8, -6.41, 2.25, 9.8, -7.55, 0.6, 9.8, -7.55, -0.43, 9.8, -6.41, -0.06, 9.8, -4.99, 2.3, 12.1, -1.57, 3.4, 12.1, -2.1, 3.67, 12.1, -3.28, 2.91, 12.1, -4.23, 1.69, 12.1, -4.23, 0.94, 12.1, -3.28, 1.21, 12.1, -2.1, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 2.92, -5.67, -7.79, 3.11, -5.67, -7.9, 3.16, -5.67, -8.16, 3.03, -5.67, -8.36, 2.82, -5.67, -8.36, 2.69, -5.67, -8.16, 2.73, -5.67, -7.9, 1.07, 5, -6.4, 2.46, 5, -7.06, 2.81, 5, -8.54, 1.84, 5, -9.73, 0.3, 5, -9.73, -0.66, 5, -8.54, -0.32, 5, -7.06, 0.2, 9.8, -4.85, 1.68, 9.8, -5.48, 2.05, 9.8, -6.91, 1.02, 9.8, -8.05, -0.63, 9.8, -8.05, -1.66, 9.8, -6.91, -1.29, 9.8, -5.48, 1.67, 12.1, -1.82, 2.76, 12.1, -2.34, 3.03, 12.1, -3.53, 2.28, 12.1, -4.48, 1.06, 12.1, -4.48, 0.3, 12.1, -3.53, 0.57, 12.1, -2.34, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, 1.2, -7.71, -8, 1.39, -7.71, -8.11, 1.43, -7.71, -8.37, 1.3, -7.71, -8.57, 1.1, -7.71, -8.57, 0.97, -7.71, -8.37, 1.01, -7.71, -8.11, 0, 5, -6.6, 1.39, 5, -7.26, 1.74, 5, -8.74, 0.77, 5, -9.93, -0.77, 5, -9.93, -1.74, 5, -8.74, -1.39, 5, -7.26, -1.1, 9.8, -5.02, 0.39, 9.8, -5.65, 0.75, 9.8, -7.07, -0.28, 9.8, -8.21, -1.92, 9.8, -8.21, -2.95, 9.8, -7.07, -2.59, 9.8, -5.65, 1, 12.1, -1.9, 2.09, 12.1, -2.43, 2.36, 12.1, -3.61, 1.61, 12.1, -4.56, 0.39, 12.1, -4.56, -0.36, 12.1, -3.61, -0.09, 12.1, -2.43, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -0.52, -4.1, -7.79, -0.33, -4.1, -7.9, -0.29, -4.1, -8.16, -0.42, -4.1, -8.36, -0.63, -4.1, -8.36, -0.76, -4.1, -8.16, -0.71, -4.1, -7.9, -1.07, 5, -6.4, 0.32, 5, -7.06, 0.66, 5, -8.54, -0.3, 5, -9.73, -1.84, 5, -9.73, -2.81, 5, -8.54, -2.46, 5, -7.06, -2.4, 9.8, -4.85, -0.91, 9.8, -5.48, -0.54, 9.8, -6.91, -1.57, 9.8, -8.05, -3.22, 9.8, -8.05, -4.25, 9.8, -6.91, -3.88, 9.8, -5.48, 0.33, 12.1, -1.82, 1.43, 12.1, -2.34, 1.7, 12.1, -3.53, 0.94, 12.1, -4.48, -0.28, 12.1, -4.48, -1.03, 12.1, -3.53, -0.76, 12.1, -2.34, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -2.16, -6.78, -7.18, -1.97, -6.78, -7.29, -1.92, -6.78, -7.54, -2.05, -6.78, -7.75, -2.26, -6.78, -7.75, -2.39, -6.78, -7.54, -2.35, -6.78, -7.29, -2.17, 5, -5.82, -0.78, 5, -6.47, -0.43, 5, -7.96, -1.39, 5, -9.14, -2.94, 5, -9.14, -3.9, 5, -7.96, -3.56, 5, -6.47, -3.63, 9.8, -4.36, -2.14, 9.8, -4.99, -1.77, 9.8, -6.41, -2.8, 9.8, -7.55, -4.45, 9.8, -7.55, -5.48, 9.8, -6.41, -5.11, 9.8, -4.99, -0.3, 12.1, -1.57, 0.79, 12.1, -2.1, 1.06, 12.1, -3.28, 0.31, 12.1, -4.23, -0.91, 12.1, -4.23, -1.67, 12.1, -3.28, -1.4, 12.1, -2.1, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -3.63, -6.88, -6.19, -3.44, -6.88, -6.3, -3.39, -6.88, -6.56, -3.52, -6.88, -6.76, -3.73, -6.88, -6.76, -3.86, -6.88, -6.56, -3.81, -6.88, -6.3, -3.29, 5, -4.87, -1.9, 5, -5.53, -1.55, 5, -7.01, -2.52, 5, -8.2, -4.06, 5, -8.2, -5.02, 5, -7.01, -4.68, 5, -5.53, -4.73, 9.8, -3.56, -3.24, 9.8, -4.19, -2.88, 9.8, -5.61, -3.9, 9.8, -6.75, -5.55, 9.8, -6.75, -6.58, 9.8, -5.61, -6.21, 9.8, -4.19, -0.87, 12.1, -1.18, 0.22, 12.1, -1.71, 0.49, 12.1, -2.89, -0.26, 12.1, -3.84, -1.48, 12.1, -3.84, -2.24, 12.1, -2.89, -1.97, 12.1, -1.71, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -4.85, -4.07, -4.87, -4.66, -4.07, -4.99, -4.62, -4.07, -5.24, -4.75, -4.07, -5.45, -4.96, -4.07, -5.45, -5.09, -4.07, -5.24, -5.04, -4.07, -4.99, -4.42, 5, -3.62, -3.02, 5, -4.28, -2.68, 5, -5.76, -3.64, 5, -6.94, -5.19, 5, -6.94, -6.15, 5, -5.76, -5.81, 5, -4.28, -5.65, 9.8, -2.5, -4.16, 9.8, -3.13, -3.8, 9.8, -4.55, -4.83, 9.8, -5.69, -6.47, 9.8, -5.69, -7.5, 9.8, -4.55, -7.14, 9.8, -3.13, -1.35, 12.1, -0.66, -0.25, 12.1, -1.18, 0.02, 12.1, -2.37, -0.74, 12.1, -3.32, -1.95, 12.1, -3.32, -2.71, 12.1, -2.37, -2.44, 12.1, -1.18, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -5.77, -7.65, -3.3, -5.59, -7.65, -3.41, -5.54, -7.65, -3.67, -5.67, -7.65, -3.87, -5.88, -7.65, -3.87, -6.01, -7.65, -3.67, -5.96, -7.65, -3.41, -5.49, 5, -2.12, -4.1, 5, -2.78, -3.76, 5, -4.26, -4.72, 5, -5.44, -6.26, 5, -5.44, -7.23, 5, -4.26, -6.88, 5, -2.78, -6.34, 9.8, -1.23, -4.86, 9.8, -1.86, -4.49, 9.8, -3.28, -5.52, 9.8, -4.42, -7.17, 9.8, -4.42, -8.2, 9.8, -3.28, -7.83, 9.8, -1.86, -1.7, 12.1, -0.03, -0.61, 12.1, -0.56, -0.34, 12.1, -1.74, -1.1, 12.1, -2.69, -2.31, 12.1, -2.69, -3.07, 12.1, -1.74, -2.8, 12.1, -0.56, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -6.35, -5.78, -1.55, -6.16, -5.78, -1.66, -6.11, -5.78, -1.91, -6.24, -5.78, -2.12, -6.45, -5.78, -2.12, -6.58, -5.78, -1.91, -6.53, -5.78, -1.66, -6.43, 5, -0.44, -5.04, 5, -1.1, -4.69, 5, -2.58, -5.66, 5, -3.77, -7.2, 5, -3.77, -8.16, 5, -2.58, -7.82, 5, -1.1, -6.77, 9.8, 0.19, -5.29, 9.8, -0.44, -4.92, 9.8, -1.86, -5.95, 9.8, -3, -7.6, 9.8, -3, -8.63, 9.8, -1.86, -8.26, 9.8, -0.44, -1.92, 12.1, 0.67, -0.83, 12.1, 0.14, -0.56, 12.1, -1.05, -1.32, 12.1, -2, -2.53, 12.1, -2, -3.29, 12.1, -1.05, -3.02, 12.1, 0.14, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -6.54, -4.64, 0.3, -6.35, -4.64, 0.19, -6.31, -4.64, -0.07, -6.44, -4.64, -0.27, -6.64, -4.64, -0.27, -6.77, -4.64, -0.07, -6.73, -4.64, 0.19, -7.12, 5, 1.32, -5.73, 5, 0.66, -5.38, 5, -0.82, -6.35, 5, -2.01, -7.89, 5, -2.01, -8.86, 5, -0.82, -8.51, 5, 0.66, -6.92, 9.8, 1.68, -5.43, 9.8, 1.05, -5.07, 9.8, -0.37, -6.1, 9.8, -1.51, -7.74, 9.8, -1.51, -8.77, 9.8, -0.37, -8.41, 9.8, 1.05, -2, 12.1, 1.4, -0.91, 12.1, 0.87, -0.64, 12.1, -0.31, -1.39, 12.1, -1.26, -2.61, 12.1, -1.26, -3.36, 12.1, -0.31, -3.09, 12.1, 0.87, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -6.35, -3.5, 2.15, -6.16, -3.5, 2.03, -6.11, -3.5, 1.78, -6.24, -3.5, 1.58, -6.45, -3.5, 1.58, -6.58, -3.5, 1.78, -6.53, -3.5, 2.03, -7.45, 5, 3.08, -6.06, 5, 2.42, -5.72, 5, 0.94, -6.68, 5, -0.24, -8.23, 5, -0.24, -9.19, 5, 0.94, -8.85, 5, 2.42, -6.77, 9.8, 3.17, -5.29, 9.8, 2.54, -4.92, 9.8, 1.12, -5.95, 9.8, -0.02, -7.6, 9.8, -0.02, -8.63, 9.8, 1.12, -8.26, 9.8, 2.54, -1.92, 12.1, 2.13, -0.83, 12.1, 1.61, -0.56, 12.1, 0.42, -1.32, 12.1, -0.53, -2.53, 12.1, -0.53, -3.29, 12.1, 0.42, -3.02, 12.1, 1.61, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -5.77, -0.25, 3.9, -5.59, -0.25, 3.79, -5.54, -0.25, 3.53, -5.67, -0.25, 3.33, -5.88, -0.25, 3.33, -6.01, -0.25, 3.53, -5.96, -0.25, 3.79, -7.34, 5, 4.76, -5.95, 5, 4.1, -5.6, 5, 2.62, -6.57, 5, 1.43, -8.11, 5, 1.43, -9.07, 5, 2.62, -8.73, 5, 4.1, -6.34, 9.8, 4.59, -4.86, 9.8, 3.95, -4.49, 9.8, 2.53, -5.52, 9.8, 1.39, -7.17, 9.8, 1.39, -8.2, 9.8, 2.53, -7.83, 9.8, 3.95, -1.7, 12.1, 2.83, -0.61, 12.1, 2.3, -0.34, 12.1, 1.12, -1.1, 12.1, 0.17, -2.31, 12.1, 0.17, -3.07, 12.1, 1.12, -2.8, 12.1, 2.3, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -4.85, 3.92, 5.47, -4.66, 3.92, 5.36, -4.62, 3.92, 5.11, -4.75, 3.92, 4.9, -4.96, 3.92, 4.9, -5.09, 3.92, 5.11, -5.04, 3.92, 5.36, -6.72, 5.32, 6.26, -5.33, 5.32, 5.6, -4.98, 5.32, 4.12, -5.94, 5.32, 2.93, -7.49, 5.32, 2.93, -8.45, 5.32, 4.12, -8.11, 5.32, 5.6, -5.65, 9.8, 5.86, -4.16, 9.8, 5.22, -3.8, 9.8, 3.8, -4.83, 9.8, 2.66, -6.47, 9.8, 2.66, -7.5, 9.8, 3.8, -7.14, 9.8, 5.22, -1.35, 12.1, 3.46, -0.25, 12.1, 2.93, 0.02, 12.1, 1.75, -0.74, 12.1, 0.8, -1.95, 12.1, 0.8, -2.71, 12.1, 1.75, -2.44, 12.1, 2.93, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -3.63, 4.87, 6.79, -3.44, 4.87, 6.68, -3.39, 4.87, 6.42, -3.52, 4.87, 6.22, -3.73, 4.87, 6.22, -3.86, 4.87, 6.42, -3.81, 4.87, 6.68, -5.59, 6.27, 7.51, -4.2, 6.27, 6.85, -3.85, 6.27, 5.37, -4.82, 6.27, 4.19, -6.36, 6.27, 4.19, -7.33, 6.27, 5.37, -6.98, 6.27, 6.85, -4.73, 9.8, 6.92, -3.24, 9.8, 6.29, -2.88, 9.8, 4.86, -3.9, 9.8, 3.72, -5.55, 9.8, 3.72, -6.58, 9.8, 4.86, -6.21, 9.8, 6.29, -0.87, 12.1, 3.98, 0.22, 12.1, 3.45, 0.49, 12.1, 2.27, -0.26, 12.1, 1.32, -1.48, 12.1, 1.32, -2.24, 12.1, 2.27, -1.97, 12.1, 3.45, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -2.16, 6.79, 7.78, -1.97, 6.79, 7.67, -1.92, 6.79, 7.41, -2.05, 6.79, 7.21, -2.26, 6.79, 7.21, -2.39, 6.79, 7.41, -2.35, 6.79, 7.67, -4.01, 8.19, 8.46, -2.62, 8.19, 7.8, -2.28, 8.19, 6.32, -3.24, 8.19, 5.13, -4.78, 8.19, 5.13, -5.75, 8.19, 6.32, -5.4, 8.19, 7.8, -3.63, 9.8, 7.72, -2.14, 9.8, 7.08, -1.77, 9.8, 5.66, -2.8, 9.8, 4.52, -4.45, 9.8, 4.52, -5.48, 9.8, 5.66, -5.11, 9.8, 7.08, -0.3, 12.1, 4.37, 0.79, 12.1, 3.85, 1.06, 12.1, 2.66, 0.31, 12.1, 1.71, -0.91, 12.1, 1.71, -1.67, 12.1, 2.66, -1.4, 12.1, 3.85, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15, -0.52, 5.35, 8.39, -0.33, 5.35, 8.28, -0.29, 5.35, 8.03, -0.42, 5.35, 7.82, -0.63, 5.35, 7.82, -0.76, 5.35, 8.03, -0.71, 5.35, 8.28, -2.1, 6.75, 9.04, -0.7, 6.75, 8.38, -0.36, 6.75, 6.9, -1.32, 6.75, 5.71, -2.87, 6.75, 5.71, -3.83, 6.75, 6.9, -3.49, 6.75, 8.38, -2.4, 9.8, 8.21, -0.91, 9.8, 7.58, -0.54, 9.8, 6.16, -1.57, 9.8, 5.02, -3.22, 9.8, 5.02, -4.25, 9.8, 6.16, -3.88, 9.8, 7.58, 0.33, 12.1, 4.62, 1.43, 12.1, 4.09, 1.7, 12.1, 2.91, 0.94, 12.1, 1.96, -0.28, 12.1, 1.96, -1.03, 12.1, 2.91, -0.76, 12.1, 4.09, 0.85, 12.9, -0.07, 1.04, 12.9, -0.15, 1.08, 12.9, -0.31, 0.95, 12.9, -0.45, 0.75, 12.9, -0.45, 0.62, 12.9, -0.31, 0.66, 12.9, -0.15], [1, 24, 0, 6, 2, 25, 1, 6, 3, 26, 2, 6, 4, 27, 3, 6, 5, 28, 4, 6, 6, 29, 5, 6, 6, 31, 30, 6, 7, 32, 31, 6, 8, 33, 32, 6, 9, 34, 33, 6, 10, 35, 34, 6, 11, 36, 35, 6, 13, 36, 12, 6, 14, 37, 13, 6, 15, 38, 14, 6, 16, 39, 15, 6, 17, 40, 16, 6, 18, 41, 17, 6, 18, 43, 42, 6, 19, 44, 43, 6, 20, 45, 44, 6, 21, 46, 45, 6, 22, 47, 46, 6, 23, 24, 47, 6, 24, 49, 48, 6, 25, 50, 49, 6, 26, 51, 50, 6, 27, 52, 51, 6, 28, 53, 52, 6, 29, 54, 53, 6, 30, 55, 54, 6, 31, 56, 55, 6, 32, 57, 56, 6, 33, 58, 57, 6, 34, 59, 58, 6, 35, 60, 59, 6, 37, 60, 36, 6, 38, 61, 37, 6, 39, 62, 38, 6, 40, 63, 39, 6, 41, 64, 40, 6, 42, 65, 41, 6, 43, 66, 42, 6, 44, 67, 43, 6, 45, 68, 44, 6, 46, 69, 45, 6, 47, 70, 46, 6, 24, 71, 47, 6, 48, 73, 72, 6, 49, 74, 73, 6, 50, 75, 74, 6, 51, 76, 75, 6, 52, 77, 76, 6, 53, 78, 77, 6, 54, 79, 78, 6, 55, 80, 79, 6, 56, 81, 80, 6, 57, 82, 81, 6, 58, 83, 82, 6, 59, 84, 83, 6, 61, 84, 60, 6, 62, 85, 61, 6, 63, 86, 62, 6, 64, 87, 63, 6, 65, 88, 64, 6, 66, 89, 65, 6, 67, 90, 66, 6, 68, 91, 67, 6, 69, 92, 68, 6, 70, 93, 69, 6, 71, 94, 70, 6, 48, 95, 71, 6, 73, 96, 72, 6, 74, 97, 73, 6, 75, 98, 74, 6, 76, 99, 75, 6, 77, 100, 76, 6, 78, 101, 77, 6, 79, 102, 78, 6, 80, 103, 79, 6, 81, 104, 80, 6, 82, 105, 81, 6, 83, 106, 82, 6, 84, 107, 83, 6, 84, 109, 108, 6, 85, 110, 109, 6, 86, 111, 110, 6, 87, 112, 111, 6, 88, 113, 112, 6, 89, 114, 113, 6, 90, 115, 114, 6, 91, 116, 115, 6, 92, 117, 116, 6, 93, 118, 117, 6, 94, 119, 118, 6, 95, 96, 119, 6, 96, 121, 120, 6, 97, 122, 121, 6, 98, 123, 122, 6, 99, 124, 123, 6, 101, 124, 100, 6, 102, 125, 101, 6, 103, 126, 102, 6, 104, 127, 103, 6, 105, 128, 104, 6, 106, 129, 105, 6, 107, 130, 106, 6, 108, 131, 107, 6, 108, 133, 132, 6, 109, 134, 133, 6, 110, 135, 134, 6, 111, 136, 135, 6, 112, 137, 136, 6, 113, 138, 137, 6, 114, 139, 138, 6, 115, 140, 139, 6, 117, 140, 116, 6, 118, 141, 117, 6, 119, 142, 118, 6, 96, 143, 119, 6, 121, 144, 120, 6, 122, 145, 121, 6, 123, 146, 122, 6, 124, 147, 123, 6, 125, 148, 124, 6, 126, 149, 125, 6, 126, 151, 150, 6, 127, 152, 151, 6, 128, 153, 152, 6, 129, 154, 153, 6, 130, 155, 154, 6, 131, 156, 155, 6, 133, 156, 132, 6, 134, 157, 133, 6, 135, 158, 134, 6, 136, 159, 135, 6, 137, 160, 136, 6, 138, 161, 137, 6, 138, 163, 162, 6, 139, 164, 163, 6, 140, 165, 164, 6, 141, 166, 165, 6, 142, 167, 166, 6, 143, 144, 167, 6, 145, 168, 144, 6, 146, 169, 145, 6, 147, 170, 146, 6, 147, 172, 171, 6, 148, 173, 172, 6, 149, 174, 173, 6, 150, 175, 174, 6, 151, 176, 175, 6, 152, 177, 176, 6, 153, 178, 177, 6, 154, 179, 178, 6, 155, 180, 179, 6, 157, 180, 156, 6, 158, 181, 157, 6, 159, 182, 158, 6, 160, 183, 159, 6, 161, 184, 160, 6, 162, 185, 161, 6, 163, 186, 162, 6, 164, 187, 163, 6, 165, 188, 164, 6, 165, 190, 189, 6, 166, 191, 190, 6, 167, 168, 191, 6, 2, 1, 10, 6, 189, 190, 171, 6, 192, 200, 199, 6, 194, 200, 193, 6, 195, 201, 194, 6, 196, 202, 195, 6, 197, 203, 196, 6, 197, 205, 204, 6, 198, 199, 205, 6, 199, 207, 206, 6, 201, 207, 200, 6, 202, 208, 201, 6, 203, 209, 202, 6, 204, 210, 203, 6, 204, 212, 211, 6, 205, 206, 212, 6, 207, 213, 206, 6, 208, 214, 207, 6, 209, 215, 208, 6, 209, 217, 216, 6, 210, 218, 217, 6, 211, 219, 218, 6, 206, 219, 212, 6, 214, 220, 213, 6, 215, 221, 214, 6, 216, 222, 215, 6, 217, 223, 216, 6, 217, 225, 224, 6, 218, 226, 225, 6, 219, 220, 226, 6, 194, 193, 197, 6, 224, 225, 226, 6, 227, 235, 234, 6, 229, 235, 228, 6, 230, 236, 229, 6, 231, 237, 230, 6, 231, 239, 238, 6, 232, 240, 239, 6, 233, 234, 240, 6, 234, 242, 241, 6, 236, 242, 235, 6, 237, 243, 236, 6, 238, 244, 237, 6, 239, 245, 238, 6, 239, 247, 246, 6, 240, 241, 247, 6, 242, 248, 241, 6, 243, 249, 242, 6, 244, 250, 243, 6, 244, 252, 251, 6, 245, 253, 252, 6, 246, 254, 253, 6, 241, 254, 247, 6, 249, 255, 248, 6, 250, 256, 249, 6, 251, 257, 250, 6, 252, 258, 251, 6, 252, 260, 259, 6, 253, 261, 260, 6, 254, 255, 261, 6, 229, 228, 232, 6, 259, 260, 261, 6, 262, 270, 269, 6, 264, 270, 263, 6, 265, 271, 264, 6, 266, 272, 265, 6, 266, 274, 273, 6, 267, 275, 274, 6, 268, 269, 275, 6, 269, 277, 276, 6, 271, 277, 270, 6, 272, 278, 271, 6, 273, 279, 272, 6, 274, 280, 273, 6, 274, 282, 281, 6, 275, 276, 282, 6, 277, 283, 276, 6, 278, 284, 277, 6, 279, 285, 278, 6, 279, 287, 286, 6, 280, 288, 287, 6, 281, 289, 288, 6, 282, 283, 289, 6, 283, 291, 290, 6, 285, 291, 284, 6, 286, 292, 285, 6, 287, 293, 286, 6, 287, 295, 294, 6, 288, 296, 295, 6, 289, 290, 296, 6, 264, 263, 267, 6, 294, 295, 296, 6, 297, 305, 304, 6, 299, 305, 298, 6, 300, 306, 299, 6, 301, 307, 300, 6, 301, 309, 308, 6, 302, 310, 309, 6, 303, 304, 310, 6, 304, 312, 311, 6, 305, 313, 312, 6, 307, 313, 306, 6, 308, 314, 307, 6, 309, 315, 308, 6, 309, 317, 316, 6, 310, 311, 317, 6, 312, 318, 311, 6, 313, 319, 312, 6, 314, 320, 313, 6, 314, 322, 321, 6, 315, 323, 322, 6, 316, 324, 323, 6, 317, 318, 324, 6, 318, 326, 325, 6, 320, 326, 319, 6, 321, 327, 320, 6, 322, 328, 321, 6, 322, 330, 329, 6, 323, 331, 330, 6, 324, 325, 331, 6, 299, 298, 302, 6, 329, 330, 331, 6, 332, 340, 339, 6, 334, 340, 333, 6, 335, 341, 334, 6, 336, 342, 335, 6, 336, 344, 343, 6, 337, 345, 344, 6, 338, 339, 345, 6, 339, 347, 346, 6, 340, 348, 347, 6, 342, 348, 341, 6, 343, 349, 342, 6, 344, 350, 343, 6, 344, 352, 351, 6, 345, 346, 352, 6, 347, 353, 346, 6, 348, 354, 347, 6, 349, 355, 348, 6, 350, 356, 349, 6, 350, 358, 357, 6, 351, 359, 358, 6, 352, 353, 359, 6, 353, 361, 360, 6, 355, 361, 354, 6, 356, 362, 355, 6, 357, 363, 356, 6, 357, 365, 364, 6, 358, 366, 365, 6, 359, 360, 366, 6, 334, 333, 337, 6, 364, 365, 366, 6, 367, 375, 374, 6, 369, 375, 368, 6, 370, 376, 369, 6, 371, 377, 370, 6, 371, 379, 378, 6, 372, 380, 379, 6, 373, 374, 380, 6, 374, 382, 381, 6, 375, 383, 382, 6, 377, 383, 376, 6, 378, 384, 377, 6, 379, 385, 378, 6, 379, 387, 386, 6, 380, 381, 387, 6, 382, 388, 381, 6, 383, 389, 382, 6, 384, 390, 383, 6, 385, 391, 384, 6, 385, 393, 392, 6, 386, 394, 393, 6, 387, 388, 394, 6, 388, 396, 395, 6, 390, 396, 389, 6, 391, 397, 390, 6, 392, 398, 391, 6, 393, 399, 392, 6, 393, 401, 400, 6, 394, 395, 401, 6, 369, 368, 372, 6, 399, 400, 401, 6, 402, 410, 409, 6, 404, 410, 403, 6, 405, 411, 404, 6, 406, 412, 405, 6, 407, 413, 406, 6, 407, 415, 414, 6, 408, 409, 415, 6, 409, 417, 416, 6, 410, 418, 417, 6, 412, 418, 411, 6, 413, 419, 412, 6, 414, 420, 413, 6, 414, 422, 421, 6, 415, 416, 422, 6, 416, 424, 423, 6, 418, 424, 417, 6, 419, 425, 418, 6, 420, 426, 419, 6, 420, 428, 427, 6, 421, 429, 428, 6, 422, 423, 429, 6, 423, 431, 430, 6, 425, 431, 424, 6, 426, 432, 425, 6, 427, 433, 426, 6, 428, 434, 427, 6, 428, 436, 435, 6, 429, 430, 436, 6, 404, 403, 407, 6, 434, 435, 436, 6, 437, 445, 444, 6, 439, 445, 438, 6, 440, 446, 439, 6, 441, 447, 440, 6, 442, 448, 441, 6, 442, 450, 449, 6, 443, 444, 450, 6, 444, 452, 451, 6, 445, 453, 452, 6, 447, 453, 446, 6, 448, 454, 447, 6, 449, 455, 448, 6, 449, 457, 456, 6, 450, 451, 457, 6, 451, 459, 458, 6, 452, 460, 459, 6, 454, 460, 453, 6, 455, 461, 454, 6, 456, 462, 455, 6, 456, 464, 463, 6, 457, 458, 464, 6, 458, 466, 465, 6, 459, 467, 466, 6, 461, 467, 460, 6, 462, 468, 461, 6, 463, 469, 462, 6, 463, 471, 470, 6, 464, 465, 471, 6, 439, 438, 442, 6, 469, 470, 471, 6, 472, 480, 479, 6, 473, 481, 480, 6, 475, 481, 474, 6, 476, 482, 475, 6, 477, 483, 476, 6, 477, 485, 484, 6, 478, 479, 485, 6, 479, 487, 486, 6, 480, 488, 487, 6, 482, 488, 481, 6, 483, 489, 482, 6, 484, 490, 483, 6, 485, 491, 484, 6, 485, 486, 492, 6, 486, 494, 493, 6, 487, 495, 494, 6, 488, 496, 495, 6, 490, 496, 489, 6, 491, 497, 490, 6, 492, 498, 491, 6, 492, 493, 499, 6, 493, 501, 500, 6, 494, 502, 501, 6, 496, 502, 495, 6, 497, 503, 496, 6, 498, 504, 497, 6, 498, 506, 505, 6, 499, 500, 506, 6, 474, 473, 477, 6, 504, 505, 506, 6, 507, 515, 514, 6, 508, 516, 515, 6, 510, 516, 509, 6, 511, 517, 510, 6, 512, 518, 511, 6, 512, 520, 519, 6, 513, 514, 520, 6, 514, 522, 521, 6, 515, 523, 522, 6, 517, 523, 516, 6, 518, 524, 517, 6, 519, 525, 518, 6, 520, 526, 519, 6, 520, 521, 527, 6, 521, 529, 528, 6, 522, 530, 529, 6, 523, 531, 530, 6, 525, 531, 524, 6, 526, 532, 525, 6, 527, 533, 526, 6, 521, 534, 527, 6, 528, 536, 535, 6, 529, 537, 536, 6, 531, 537, 530, 6, 532, 538, 531, 6, 533, 539, 532, 6, 534, 540, 533, 6, 534, 535, 541, 6, 509, 508, 512, 6, 539, 540, 541, 6, 542, 550, 549, 6, 543, 551, 550, 6, 545, 551, 544, 6, 546, 552, 545, 6, 547, 553, 546, 6, 547, 555, 554, 6, 548, 549, 555, 6, 549, 557, 556, 6, 550, 558, 557, 6, 551, 559, 558, 6, 553, 559, 552, 6, 554, 560, 553, 6, 555, 561, 554, 6, 555, 556, 562, 6, 556, 564, 563, 6, 557, 565, 564, 6, 558, 566, 565, 6, 560, 566, 559, 6, 561, 567, 560, 6, 562, 568, 561, 6, 556, 569, 562, 6, 563, 571, 570, 6, 564, 572, 571, 6, 566, 572, 565, 6, 567, 573, 566, 6, 568, 574, 567, 6, 569, 575, 568, 6, 569, 570, 576, 6, 544, 543, 547, 6, 574, 575, 576, 6, 577, 585, 584, 6, 578, 586, 585, 6, 580, 586, 579, 6, 581, 587, 580, 6, 582, 588, 581, 6, 582, 590, 589, 6, 583, 584, 590, 6, 584, 592, 591, 6, 585, 593, 592, 6, 586, 594, 593, 6, 588, 594, 587, 6, 589, 595, 588, 6, 590, 596, 589, 6, 590, 591, 597, 6, 591, 599, 598, 6, 592, 600, 599, 6, 593, 601, 600, 6, 594, 602, 601, 6, 596, 602, 595, 6, 597, 603, 596, 6, 591, 604, 597, 6, 598, 606, 605, 6, 599, 607, 606, 6, 600, 608, 607, 6, 602, 608, 601, 6, 603, 609, 602, 6, 604, 610, 603, 6, 604, 605, 611, 6, 579, 578, 582, 6, 609, 610, 611, 6, 612, 620, 619, 6, 613, 621, 620, 6, 615, 621, 614, 6, 616, 622, 615, 6, 617, 623, 616, 6, 617, 625, 624, 6, 618, 619, 625, 6, 619, 627, 626, 6, 620, 628, 627, 6, 621, 629, 628, 6, 623, 629, 622, 6, 624, 630, 623, 6, 625, 631, 624, 6, 625, 626, 632, 6, 626, 634, 633, 6, 627, 635, 634, 6, 628, 636, 635, 6, 629, 637, 636, 6, 631, 637, 630, 6, 632, 638, 631, 6, 626, 639, 632, 6, 633, 641, 640, 6, 634, 642, 641, 6, 635, 643, 642, 6, 637, 643, 636, 6, 638, 644, 637, 6, 639, 645, 638, 6, 639, 640, 646, 6, 614, 613, 617, 6, 644, 645, 646, 6, 647, 655, 654, 6, 648, 656, 655, 6, 650, 656, 649, 6, 651, 657, 650, 6, 652, 658, 651, 6, 652, 660, 659, 6, 653, 654, 660, 6, 654, 662, 661, 6, 655, 663, 662, 6, 656, 664, 663, 6, 658, 664, 657, 6, 659, 665, 658, 6, 660, 666, 659, 6, 660, 661, 667, 6, 661, 669, 668, 6, 662, 670, 669, 6, 663, 671, 670, 6, 664, 672, 671, 6, 666, 672, 665, 6, 667, 673, 666, 6, 661, 674, 667, 6, 668, 676, 675, 6, 669, 677, 676, 6, 670, 678, 677, 6, 672, 678, 671, 6, 673, 679, 672, 6, 674, 680, 673, 6, 668, 681, 674, 6, 649, 648, 652, 6, 679, 680, 681, 6, 682, 690, 689, 6, 683, 691, 690, 6, 685, 691, 684, 6, 686, 692, 685, 6, 687, 693, 686, 6, 687, 695, 694, 6, 688, 689, 695, 6, 689, 697, 696, 6, 690, 698, 697, 6, 691, 699, 698, 6, 693, 699, 692, 6, 694, 700, 693, 6, 695, 701, 694, 6, 695, 696, 702, 6, 697, 703, 696, 6, 697, 705, 704, 6, 698, 706, 705, 6, 699, 707, 706, 6, 701, 707, 700, 6, 702, 708, 701, 6, 696, 709, 702, 6, 703, 711, 710, 6, 704, 712, 711, 6, 705, 713, 712, 6, 707, 713, 706, 6, 708, 714, 707, 6, 709, 715, 708, 6, 703, 716, 709, 6, 684, 683, 687, 6, 714, 715, 716, 6, 717, 725, 724, 6, 718, 726, 725, 6, 720, 726, 719, 6, 721, 727, 720, 6, 722, 728, 721, 6, 722, 730, 729, 6, 723, 724, 730, 6, 724, 732, 731, 6, 725, 733, 732, 6, 726, 734, 733, 6, 728, 734, 727, 6, 729, 735, 728, 6, 730, 736, 729, 6, 730, 731, 737, 6, 732, 738, 731, 6, 732, 740, 739, 6, 733, 741, 740, 6, 734, 742, 741, 6, 736, 742, 735, 6, 737, 743, 736, 6, 731, 744, 737, 6, 738, 746, 745, 6, 739, 747, 746, 6, 740, 748, 747, 6, 741, 749, 748, 6, 743, 749, 742, 6, 744, 750, 743, 6, 738, 751, 744, 6, 719, 718, 722, 6, 749, 750, 751, 6, 753, 759, 752, 6, 754, 760, 753, 6, 755, 761, 754, 6, 756, 762, 755, 6, 756, 764, 763, 6, 757, 765, 764, 6, 758, 759, 765, 6, 759, 767, 766, 6, 760, 768, 767, 6, 761, 769, 768, 6, 763, 769, 762, 6, 764, 770, 763, 6, 765, 771, 764, 6, 765, 766, 772, 6, 767, 773, 766, 6, 767, 775, 774, 6, 768, 776, 775, 6, 769, 777, 776, 6, 771, 777, 770, 6, 772, 778, 771, 6, 766, 779, 772, 6, 773, 781, 780, 6, 774, 782, 781, 6, 775, 783, 782, 6, 776, 784, 783, 6, 778, 784, 777, 6, 779, 785, 778, 6, 773, 786, 779, 6, 754, 753, 757, 6, 784, 785, 786, 6, 788, 794, 787, 6, 789, 795, 788, 6, 789, 797, 796, 6, 790, 798, 797, 6, 791, 799, 798, 6, 792, 800, 799, 6, 787, 800, 793, 6, 794, 802, 801, 6, 795, 803, 802, 6, 796, 804, 803, 6, 798, 804, 797, 6, 799, 805, 798, 6, 800, 806, 799, 6, 800, 801, 807, 6, 802, 808, 801, 6, 802, 810, 809, 6, 803, 811, 810, 6, 804, 812, 811, 6, 805, 813, 812, 6, 807, 813, 806, 6, 801, 814, 807, 6, 809, 815, 808, 6, 809, 817, 816, 6, 810, 818, 817, 6, 811, 819, 818, 6, 813, 819, 812, 6, 814, 820, 813, 6, 808, 821, 814, 6, 789, 788, 792, 6, 819, 820, 821, 6, 823, 829, 822, 6, 824, 830, 823, 6, 824, 832, 831, 6, 825, 833, 832, 6, 826, 834, 833, 6, 827, 835, 834, 6, 822, 835, 828, 6, 829, 837, 836, 6, 830, 838, 837, 6, 831, 839, 838, 6, 833, 839, 832, 6, 834, 840, 833, 6, 835, 841, 834, 6, 835, 836, 842, 6, 837, 843, 836, 6, 837, 845, 844, 6, 838, 846, 845, 6, 839, 847, 846, 6, 840, 848, 847, 6, 842, 848, 841, 6, 836, 849, 842, 6, 844, 850, 843, 6, 844, 852, 851, 6, 845, 853, 852, 6, 846, 854, 853, 6, 847, 855, 854, 6, 849, 855, 848, 6, 843, 856, 849, 6, 824, 823, 827, 6, 854, 855, 856, 6, 858, 864, 857, 6, 859, 865, 858, 6, 860, 866, 859, 6, 860, 868, 867, 6, 861, 869, 868, 6, 862, 870, 869, 6, 857, 870, 863, 6, 864, 872, 871, 6, 865, 873, 872, 6, 866, 874, 873, 6, 868, 874, 867, 6, 869, 875, 868, 6, 870, 876, 869, 6, 870, 871, 877, 6, 872, 878, 871, 6, 872, 880, 879, 6, 873, 881, 880, 6, 874, 882, 881, 6, 875, 883, 882, 6, 877, 883, 876, 6, 871, 884, 877, 6, 879, 885, 878, 6, 879, 887, 886, 6, 880, 888, 887, 6, 881, 889, 888, 6, 882, 890, 889, 6, 884, 890, 883, 6, 878, 891, 884, 6, 859, 858, 862, 6, 889, 890, 891, 6, 893, 899, 892, 6, 894, 900, 893, 6, 895, 901, 894, 6, 896, 902, 895, 6, 896, 904, 903, 6, 897, 905, 904, 6, 898, 899, 905, 6, 899, 907, 906, 6, 900, 908, 907, 6, 901, 909, 908, 6, 903, 909, 902, 6, 904, 910, 903, 6, 905, 911, 904, 6, 905, 906, 912, 6, 907, 913, 906, 6, 908, 914, 907, 6, 908, 916, 915, 6, 909, 917, 916, 6, 910, 918, 917, 6, 912, 918, 911, 6, 906, 919, 912, 6, 914, 920, 913, 6, 915, 921, 914, 6, 915, 923, 922, 6, 916, 924, 923, 6, 917, 925, 924, 6, 919, 925, 918, 6, 913, 926, 919, 6, 894, 893, 897, 6, 924, 925, 926, 6, 927, 935, 934, 6, 929, 935, 928, 6, 930, 936, 929, 6, 931, 937, 930, 6, 931, 939, 938, 6, 932, 940, 939, 6, 933, 934, 940, 6, 935, 941, 934, 6, 935, 943, 942, 6, 936, 944, 943, 6, 937, 945, 944, 6, 939, 945, 938, 6, 940, 946, 939, 6, 934, 947, 940, 6, 942, 948, 941, 6, 943, 949, 942, 6, 943, 951, 950, 6, 944, 952, 951, 6, 945, 953, 952, 6, 947, 953, 946, 6, 941, 954, 947, 6, 949, 955, 948, 6, 950, 956, 949, 6, 950, 958, 957, 6, 951, 959, 958, 6, 952, 960, 959, 6, 954, 960, 953, 6, 948, 961, 954, 6, 929, 928, 932, 6, 959, 960, 961, 6, 962, 970, 969, 6, 964, 970, 963, 6, 965, 971, 964, 6, 966, 972, 965, 6, 967, 973, 966, 6, 967, 975, 974, 6, 968, 969, 975, 6, 970, 976, 969, 6, 971, 977, 970, 6, 971, 979, 978, 6, 972, 980, 979, 6, 973, 981, 980, 6, 975, 981, 974, 6, 969, 982, 975, 6, 977, 983, 976, 6, 978, 984, 977, 6, 978, 986, 985, 6, 979, 987, 986, 6, 980, 988, 987, 6, 982, 988, 981, 6, 976, 989, 982, 6, 984, 990, 983, 6, 985, 991, 984, 6, 985, 993, 992, 6, 986, 994, 993, 6, 987, 995, 994, 6, 988, 996, 995, 6, 983, 996, 989, 6, 964, 963, 967, 6, 994, 995, 996, 6, 997, 1005, 1004, 6, 999, 1005, 998, 6, 1e3, 1006, 999, 6, 1001, 1007, 1e3, 6, 1002, 1008, 1001, 6, 1002, 1010, 1009, 6, 1003, 1004, 1010, 6, 1005, 1011, 1004, 6, 1006, 1012, 1005, 6, 1006, 1014, 1013, 6, 1007, 1015, 1014, 6, 1008, 1016, 1015, 6, 1010, 1016, 1009, 6, 1004, 1017, 1010, 6, 1012, 1018, 1011, 6, 1013, 1019, 1012, 6, 1013, 1021, 1020, 6, 1014, 1022, 1021, 6, 1015, 1023, 1022, 6, 1016, 1024, 1023, 6, 1011, 1024, 1017, 6, 1019, 1025, 1018, 6, 1020, 1026, 1019, 6, 1020, 1028, 1027, 6, 1021, 1029, 1028, 6, 1022, 1030, 1029, 6, 1023, 1031, 1030, 6, 1018, 1031, 1024, 6, 999, 998, 1002, 6, 1029, 1030, 1031, 6, 1032, 1040, 1039, 6, 1034, 1040, 1033, 6, 1035, 1041, 1034, 6, 1036, 1042, 1035, 6, 1037, 1043, 1036, 6, 1037, 1045, 1044, 6, 1038, 1039, 1045, 6, 1040, 1046, 1039, 6, 1041, 1047, 1040, 6, 1041, 1049, 1048, 6, 1042, 1050, 1049, 6, 1043, 1051, 1050, 6, 1044, 1052, 1051, 6, 1039, 1052, 1045, 6, 1047, 1053, 1046, 6, 1048, 1054, 1047, 6, 1048, 1056, 1055, 6, 1049, 1057, 1056, 6, 1050, 1058, 1057, 6, 1051, 1059, 1058, 6, 1046, 1059, 1052, 6, 1054, 1060, 1053, 6, 1055, 1061, 1054, 6, 1056, 1062, 1055, 6, 1056, 1064, 1063, 6, 1057, 1065, 1064, 6, 1058, 1066, 1065, 6, 1053, 1066, 1059, 6, 1034, 1033, 1037, 6, 1064, 1065, 1066, 6, 1067, 1075, 1074, 6, 1069, 1075, 1068, 6, 1070, 1076, 1069, 6, 1071, 1077, 1070, 6, 1072, 1078, 1071, 6, 1072, 1080, 1079, 6, 1073, 1074, 1080, 6, 1075, 1081, 1074, 6, 1076, 1082, 1075, 6, 1076, 1084, 1083, 6, 1077, 1085, 1084, 6, 1078, 1086, 1085, 6, 1079, 1087, 1086, 6, 1074, 1087, 1080, 6, 1082, 1088, 1081, 6, 1083, 1089, 1082, 6, 1083, 1091, 1090, 6, 1084, 1092, 1091, 6, 1085, 1093, 1092, 6, 1086, 1094, 1093, 6, 1081, 1094, 1087, 6, 1089, 1095, 1088, 6, 1090, 1096, 1089, 6, 1091, 1097, 1090, 6, 1091, 1099, 1098, 6, 1092, 1100, 1099, 6, 1093, 1101, 1100, 6, 1088, 1101, 1094, 6, 1069, 1068, 1072, 6, 1099, 1100, 1101, 6, 1102, 1110, 1109, 6, 1104, 1110, 1103, 6, 1105, 1111, 1104, 6, 1106, 1112, 1105, 6, 1107, 1113, 1106, 6, 1107, 1115, 1114, 6, 1108, 1109, 1115, 6, 1110, 1116, 1109, 6, 1111, 1117, 1110, 6, 1112, 1118, 1111, 6, 1112, 1120, 1119, 6, 1113, 1121, 1120, 6, 1114, 1122, 1121, 6, 1109, 1122, 1115, 6, 1117, 1123, 1116, 6, 1118, 1124, 1117, 6, 1119, 1125, 1118, 6, 1119, 1127, 1126, 6, 1120, 1128, 1127, 6, 1121, 1129, 1128, 6, 1116, 1129, 1122, 6, 1124, 1130, 1123, 6, 1125, 1131, 1124, 6, 1126, 1132, 1125, 6, 1126, 1134, 1133, 6, 1127, 1135, 1134, 6, 1128, 1136, 1135, 6, 1129, 1130, 1136, 6, 1104, 1103, 1107, 6, 1134, 1135, 1136, 6, 1137, 1145, 1144, 6, 1139, 1145, 1138, 6, 1140, 1146, 1139, 6, 1141, 1147, 1140, 6, 1142, 1148, 1141, 6, 1142, 1150, 1149, 6, 1143, 1144, 1150, 6, 1145, 1151, 1144, 6, 1146, 1152, 1145, 6, 1147, 1153, 1146, 6, 1148, 1154, 1147, 6, 1148, 1156, 1155, 6, 1149, 1157, 1156, 6, 1150, 1151, 1157, 6, 1152, 1158, 1151, 6, 1153, 1159, 1152, 6, 1154, 1160, 1153, 6, 1154, 1162, 1161, 6, 1155, 1163, 1162, 6, 1156, 1164, 1163, 6, 1151, 1164, 1157, 6, 1159, 1165, 1158, 6, 1160, 1166, 1159, 6, 1161, 1167, 1160, 6, 1161, 1169, 1168, 6, 1162, 1170, 1169, 6, 1163, 1171, 1170, 6, 1164, 1165, 1171, 6, 1139, 1138, 1142, 6, 1169, 1170, 1171, 6, 1, 25, 24, 6, 2, 26, 25, 6, 3, 27, 26, 6, 4, 28, 27, 6, 5, 29, 28, 6, 6, 30, 29, 6, 6, 7, 31, 6, 7, 8, 32, 6, 8, 9, 33, 6, 9, 10, 34, 6, 10, 11, 35, 6, 11, 12, 36, 6, 13, 37, 36, 6, 14, 38, 37, 6, 15, 39, 38, 6, 16, 40, 39, 6, 17, 41, 40, 6, 18, 42, 41, 6, 18, 19, 43, 6, 19, 20, 44, 6, 20, 21, 45, 6, 21, 22, 46, 6, 22, 23, 47, 6, 23, 0, 24, 6, 24, 25, 49, 6, 25, 26, 50, 6, 26, 27, 51, 6, 27, 28, 52, 6, 28, 29, 53, 6, 29, 30, 54, 6, 30, 31, 55, 6, 31, 32, 56, 6, 32, 33, 57, 6, 33, 34, 58, 6, 34, 35, 59, 6, 35, 36, 60, 6, 37, 61, 60, 6, 38, 62, 61, 6, 39, 63, 62, 6, 40, 64, 63, 6, 41, 65, 64, 6, 42, 66, 65, 6, 43, 67, 66, 6, 44, 68, 67, 6, 45, 69, 68, 6, 46, 70, 69, 6, 47, 71, 70, 6, 24, 48, 71, 6, 48, 49, 73, 6, 49, 50, 74, 6, 50, 51, 75, 6, 51, 52, 76, 6, 52, 53, 77, 6, 53, 54, 78, 6, 54, 55, 79, 6, 55, 56, 80, 6, 56, 57, 81, 6, 57, 58, 82, 6, 58, 59, 83, 6, 59, 60, 84, 6, 61, 85, 84, 6, 62, 86, 85, 6, 63, 87, 86, 6, 64, 88, 87, 6, 65, 89, 88, 6, 66, 90, 89, 6, 67, 91, 90, 6, 68, 92, 91, 6, 69, 93, 92, 6, 70, 94, 93, 6, 71, 95, 94, 6, 48, 72, 95, 6, 73, 97, 96, 6, 74, 98, 97, 6, 75, 99, 98, 6, 76, 100, 99, 6, 77, 101, 100, 6, 78, 102, 101, 6, 79, 103, 102, 6, 80, 104, 103, 6, 81, 105, 104, 6, 82, 106, 105, 6, 83, 107, 106, 6, 84, 108, 107, 6, 84, 85, 109, 6, 85, 86, 110, 6, 86, 87, 111, 6, 87, 88, 112, 6, 88, 89, 113, 6, 89, 90, 114, 6, 90, 91, 115, 6, 91, 92, 116, 6, 92, 93, 117, 6, 93, 94, 118, 6, 94, 95, 119, 6, 95, 72, 96, 6, 96, 97, 121, 6, 97, 98, 122, 6, 98, 99, 123, 6, 99, 100, 124, 6, 101, 125, 124, 6, 102, 126, 125, 6, 103, 127, 126, 6, 104, 128, 127, 6, 105, 129, 128, 6, 106, 130, 129, 6, 107, 131, 130, 6, 108, 132, 131, 6, 108, 109, 133, 6, 109, 110, 134, 6, 110, 111, 135, 6, 111, 112, 136, 6, 112, 113, 137, 6, 113, 114, 138, 6, 114, 115, 139, 6, 115, 116, 140, 6, 117, 141, 140, 6, 118, 142, 141, 6, 119, 143, 142, 6, 96, 120, 143, 6, 121, 145, 144, 6, 122, 146, 145, 6, 123, 147, 146, 6, 124, 148, 147, 6, 125, 149, 148, 6, 126, 150, 149, 6, 126, 127, 151, 6, 127, 128, 152, 6, 128, 129, 153, 6, 129, 130, 154, 6, 130, 131, 155, 6, 131, 132, 156, 6, 133, 157, 156, 6, 134, 158, 157, 6, 135, 159, 158, 6, 136, 160, 159, 6, 137, 161, 160, 6, 138, 162, 161, 6, 138, 139, 163, 6, 139, 140, 164, 6, 140, 141, 165, 6, 141, 142, 166, 6, 142, 143, 167, 6, 143, 120, 144, 6, 145, 169, 168, 6, 146, 170, 169, 6, 147, 171, 170, 6, 147, 148, 172, 6, 148, 149, 173, 6, 149, 150, 174, 6, 150, 151, 175, 6, 151, 152, 176, 6, 152, 153, 177, 6, 153, 154, 178, 6, 154, 155, 179, 6, 155, 156, 180, 6, 157, 181, 180, 6, 158, 182, 181, 6, 159, 183, 182, 6, 160, 184, 183, 6, 161, 185, 184, 6, 162, 186, 185, 6, 163, 187, 186, 6, 164, 188, 187, 6, 165, 189, 188, 6, 165, 166, 190, 6, 166, 167, 191, 6, 167, 144, 168, 6, 0, 23, 13, 6, 23, 22, 14, 6, 22, 21, 15, 6, 21, 20, 16, 6, 20, 19, 17, 6, 19, 18, 17, 6, 17, 16, 20, 6, 16, 15, 21, 6, 15, 14, 22, 6, 14, 13, 23, 6, 13, 12, 0, 6, 12, 11, 0, 6, 11, 10, 1, 6, 0, 11, 1, 6, 10, 9, 2, 6, 9, 8, 3, 6, 2, 9, 3, 6, 8, 7, 4, 6, 7, 6, 5, 6, 4, 7, 5, 6, 4, 3, 8, 6, 191, 168, 169, 6, 169, 170, 191, 6, 170, 171, 190, 6, 191, 170, 190, 6, 171, 172, 188, 6, 172, 173, 187, 6, 173, 174, 187, 6, 174, 175, 186, 6, 187, 174, 186, 6, 175, 176, 184, 6, 176, 177, 183, 6, 177, 178, 183, 6, 178, 179, 182, 6, 183, 178, 182, 6, 179, 180, 181, 6, 181, 182, 179, 6, 183, 184, 176, 6, 184, 185, 175, 6, 185, 186, 175, 6, 187, 188, 172, 6, 188, 189, 171, 6, 192, 193, 200, 6, 194, 201, 200, 6, 195, 202, 201, 6, 196, 203, 202, 6, 197, 204, 203, 6, 197, 198, 205, 6, 198, 192, 199, 6, 199, 200, 207, 6, 201, 208, 207, 6, 202, 209, 208, 6, 203, 210, 209, 6, 204, 211, 210, 6, 204, 205, 212, 6, 205, 199, 206, 6, 207, 214, 213, 6, 208, 215, 214, 6, 209, 216, 215, 6, 209, 210, 217, 6, 210, 211, 218, 6, 211, 212, 219, 6, 206, 213, 219, 6, 214, 221, 220, 6, 215, 222, 221, 6, 216, 223, 222, 6, 217, 224, 223, 6, 217, 218, 225, 6, 218, 219, 226, 6, 219, 213, 220, 6, 192, 198, 193, 6, 198, 197, 193, 6, 197, 196, 195, 6, 195, 194, 197, 6, 226, 220, 224, 6, 220, 221, 223, 6, 221, 222, 223, 6, 223, 224, 220, 6, 227, 228, 235, 6, 229, 236, 235, 6, 230, 237, 236, 6, 231, 238, 237, 6, 231, 232, 239, 6, 232, 233, 240, 6, 233, 227, 234, 6, 234, 235, 242, 6, 236, 243, 242, 6, 237, 244, 243, 6, 238, 245, 244, 6, 239, 246, 245, 6, 239, 240, 247, 6, 240, 234, 241, 6, 242, 249, 248, 6, 243, 250, 249, 6, 244, 251, 250, 6, 244, 245, 252, 6, 245, 246, 253, 6, 246, 247, 254, 6, 241, 248, 254, 6, 249, 256, 255, 6, 250, 257, 256, 6, 251, 258, 257, 6, 252, 259, 258, 6, 252, 253, 260, 6, 253, 254, 261, 6, 254, 248, 255, 6, 227, 233, 228, 6, 233, 232, 228, 6, 232, 231, 230, 6, 230, 229, 232, 6, 261, 255, 259, 6, 255, 256, 258, 6, 256, 257, 258, 6, 258, 259, 255, 6, 262, 263, 270, 6, 264, 271, 270, 6, 265, 272, 271, 6, 266, 273, 272, 6, 266, 267, 274, 6, 267, 268, 275, 6, 268, 262, 269, 6, 269, 270, 277, 6, 271, 278, 277, 6, 272, 279, 278, 6, 273, 280, 279, 6, 274, 281, 280, 6, 274, 275, 282, 6, 275, 269, 276, 6, 277, 284, 283, 6, 278, 285, 284, 6, 279, 286, 285, 6, 279, 280, 287, 6, 280, 281, 288, 6, 281, 282, 289, 6, 282, 276, 283, 6, 283, 284, 291, 6, 285, 292, 291, 6, 286, 293, 292, 6, 287, 294, 293, 6, 287, 288, 295, 6, 288, 289, 296, 6, 289, 283, 290, 6, 262, 268, 263, 6, 268, 267, 263, 6, 267, 266, 265, 6, 265, 264, 267, 6, 296, 290, 294, 6, 290, 291, 293, 6, 291, 292, 293, 6, 293, 294, 290, 6, 297, 298, 305, 6, 299, 306, 305, 6, 300, 307, 306, 6, 301, 308, 307, 6, 301, 302, 309, 6, 302, 303, 310, 6, 303, 297, 304, 6, 304, 305, 312, 6, 305, 306, 313, 6, 307, 314, 313, 6, 308, 315, 314, 6, 309, 316, 315, 6, 309, 310, 317, 6, 310, 304, 311, 6, 312, 319, 318, 6, 313, 320, 319, 6, 314, 321, 320, 6, 314, 315, 322, 6, 315, 316, 323, 6, 316, 317, 324, 6, 317, 311, 318, 6, 318, 319, 326, 6, 320, 327, 326, 6, 321, 328, 327, 6, 322, 329, 328, 6, 322, 323, 330, 6, 323, 324, 331, 6, 324, 318, 325, 6, 297, 303, 298, 6, 303, 302, 298, 6, 302, 301, 300, 6, 300, 299, 302, 6, 331, 325, 329, 6, 325, 326, 328, 6, 326, 327, 328, 6, 328, 329, 325, 6, 332, 333, 340, 6, 334, 341, 340, 6, 335, 342, 341, 6, 336, 343, 342, 6, 336, 337, 344, 6, 337, 338, 345, 6, 338, 332, 339, 6, 339, 340, 347, 6, 340, 341, 348, 6, 342, 349, 348, 6, 343, 350, 349, 6, 344, 351, 350, 6, 344, 345, 352, 6, 345, 339, 346, 6, 347, 354, 353, 6, 348, 355, 354, 6, 349, 356, 355, 6, 350, 357, 356, 6, 350, 351, 358, 6, 351, 352, 359, 6, 352, 346, 353, 6, 353, 354, 361, 6, 355, 362, 361, 6, 356, 363, 362, 6, 357, 364, 363, 6, 357, 358, 365, 6, 358, 359, 366, 6, 359, 353, 360, 6, 332, 338, 333, 6, 338, 337, 333, 6, 337, 336, 335, 6, 335, 334, 337, 6, 366, 360, 364, 6, 360, 361, 363, 6, 361, 362, 363, 6, 363, 364, 360, 6, 367, 368, 375, 6, 369, 376, 375, 6, 370, 377, 376, 6, 371, 378, 377, 6, 371, 372, 379, 6, 372, 373, 380, 6, 373, 367, 374, 6, 374, 375, 382, 6, 375, 376, 383, 6, 377, 384, 383, 6, 378, 385, 384, 6, 379, 386, 385, 6, 379, 380, 387, 6, 380, 374, 381, 6, 382, 389, 388, 6, 383, 390, 389, 6, 384, 391, 390, 6, 385, 392, 391, 6, 385, 386, 393, 6, 386, 387, 394, 6, 387, 381, 388, 6, 388, 389, 396, 6, 390, 397, 396, 6, 391, 398, 397, 6, 392, 399, 398, 6, 393, 400, 399, 6, 393, 394, 401, 6, 394, 388, 395, 6, 367, 373, 368, 6, 373, 372, 368, 6, 372, 371, 370, 6, 370, 369, 372, 6, 401, 395, 399, 6, 395, 396, 398, 6, 396, 397, 398, 6, 398, 399, 395, 6, 402, 403, 410, 6, 404, 411, 410, 6, 405, 412, 411, 6, 406, 413, 412, 6, 407, 414, 413, 6, 407, 408, 415, 6, 408, 402, 409, 6, 409, 410, 417, 6, 410, 411, 418, 6, 412, 419, 418, 6, 413, 420, 419, 6, 414, 421, 420, 6, 414, 415, 422, 6, 415, 409, 416, 6, 416, 417, 424, 6, 418, 425, 424, 6, 419, 426, 425, 6, 420, 427, 426, 6, 420, 421, 428, 6, 421, 422, 429, 6, 422, 416, 423, 6, 423, 424, 431, 6, 425, 432, 431, 6, 426, 433, 432, 6, 427, 434, 433, 6, 428, 435, 434, 6, 428, 429, 436, 6, 429, 423, 430, 6, 402, 408, 403, 6, 408, 407, 403, 6, 407, 406, 405, 6, 405, 404, 407, 6, 436, 430, 434, 6, 430, 431, 433, 6, 431, 432, 433, 6, 433, 434, 430, 6, 437, 438, 445, 6, 439, 446, 445, 6, 440, 447, 446, 6, 441, 448, 447, 6, 442, 449, 448, 6, 442, 443, 450, 6, 443, 437, 444, 6, 444, 445, 452, 6, 445, 446, 453, 6, 447, 454, 453, 6, 448, 455, 454, 6, 449, 456, 455, 6, 449, 450, 457, 6, 450, 444, 451, 6, 451, 452, 459, 6, 452, 453, 460, 6, 454, 461, 460, 6, 455, 462, 461, 6, 456, 463, 462, 6, 456, 457, 464, 6, 457, 451, 458, 6, 458, 459, 466, 6, 459, 460, 467, 6, 461, 468, 467, 6, 462, 469, 468, 6, 463, 470, 469, 6, 463, 464, 471, 6, 464, 458, 465, 6, 437, 443, 438, 6, 443, 442, 438, 6, 442, 441, 440, 6, 440, 439, 442, 6, 471, 465, 469, 6, 465, 466, 468, 6, 466, 467, 468, 6, 468, 469, 465, 6, 472, 473, 480, 6, 473, 474, 481, 6, 475, 482, 481, 6, 476, 483, 482, 6, 477, 484, 483, 6, 477, 478, 485, 6, 478, 472, 479, 6, 479, 480, 487, 6, 480, 481, 488, 6, 482, 489, 488, 6, 483, 490, 489, 6, 484, 491, 490, 6, 485, 492, 491, 6, 485, 479, 486, 6, 486, 487, 494, 6, 487, 488, 495, 6, 488, 489, 496, 6, 490, 497, 496, 6, 491, 498, 497, 6, 492, 499, 498, 6, 492, 486, 493, 6, 493, 494, 501, 6, 494, 495, 502, 6, 496, 503, 502, 6, 497, 504, 503, 6, 498, 505, 504, 6, 498, 499, 506, 6, 499, 493, 500, 6, 472, 478, 473, 6, 478, 477, 473, 6, 477, 476, 475, 6, 475, 474, 477, 6, 506, 500, 504, 6, 500, 501, 503, 6, 501, 502, 503, 6, 503, 504, 500, 6, 507, 508, 515, 6, 508, 509, 516, 6, 510, 517, 516, 6, 511, 518, 517, 6, 512, 519, 518, 6, 512, 513, 520, 6, 513, 507, 514, 6, 514, 515, 522, 6, 515, 516, 523, 6, 517, 524, 523, 6, 518, 525, 524, 6, 519, 526, 525, 6, 520, 527, 526, 6, 520, 514, 521, 6, 521, 522, 529, 6, 522, 523, 530, 6, 523, 524, 531, 6, 525, 532, 531, 6, 526, 533, 532, 6, 527, 534, 533, 6, 521, 528, 534, 6, 528, 529, 536, 6, 529, 530, 537, 6, 531, 538, 537, 6, 532, 539, 538, 6, 533, 540, 539, 6, 534, 541, 540, 6, 534, 528, 535, 6, 507, 513, 508, 6, 513, 512, 508, 6, 512, 511, 510, 6, 510, 509, 512, 6, 541, 535, 539, 6, 535, 536, 538, 6, 536, 537, 538, 6, 538, 539, 535, 6, 542, 543, 550, 6, 543, 544, 551, 6, 545, 552, 551, 6, 546, 553, 552, 6, 547, 554, 553, 6, 547, 548, 555, 6, 548, 542, 549, 6, 549, 550, 557, 6, 550, 551, 558, 6, 551, 552, 559, 6, 553, 560, 559, 6, 554, 561, 560, 6, 555, 562, 561, 6, 555, 549, 556, 6, 556, 557, 564, 6, 557, 558, 565, 6, 558, 559, 566, 6, 560, 567, 566, 6, 561, 568, 567, 6, 562, 569, 568, 6, 556, 563, 569, 6, 563, 564, 571, 6, 564, 565, 572, 6, 566, 573, 572, 6, 567, 574, 573, 6, 568, 575, 574, 6, 569, 576, 575, 6, 569, 563, 570, 6, 542, 548, 543, 6, 548, 547, 543, 6, 547, 546, 545, 6, 545, 544, 547, 6, 576, 570, 574, 6, 570, 571, 573, 6, 571, 572, 573, 6, 573, 574, 570, 6, 577, 578, 585, 6, 578, 579, 586, 6, 580, 587, 586, 6, 581, 588, 587, 6, 582, 589, 588, 6, 582, 583, 590, 6, 583, 577, 584, 6, 584, 585, 592, 6, 585, 586, 593, 6, 586, 587, 594, 6, 588, 595, 594, 6, 589, 596, 595, 6, 590, 597, 596, 6, 590, 584, 591, 6, 591, 592, 599, 6, 592, 593, 600, 6, 593, 594, 601, 6, 594, 595, 602, 6, 596, 603, 602, 6, 597, 604, 603, 6, 591, 598, 604, 6, 598, 599, 606, 6, 599, 600, 607, 6, 600, 601, 608, 6, 602, 609, 608, 6, 603, 610, 609, 6, 604, 611, 610, 6, 604, 598, 605, 6, 577, 583, 578, 6, 583, 582, 578, 6, 582, 581, 580, 6, 580, 579, 582, 6, 611, 605, 609, 6, 605, 606, 608, 6, 606, 607, 608, 6, 608, 609, 605, 6, 612, 613, 620, 6, 613, 614, 621, 6, 615, 622, 621, 6, 616, 623, 622, 6, 617, 624, 623, 6, 617, 618, 625, 6, 618, 612, 619, 6, 619, 620, 627, 6, 620, 621, 628, 6, 621, 622, 629, 6, 623, 630, 629, 6, 624, 631, 630, 6, 625, 632, 631, 6, 625, 619, 626, 6, 626, 627, 634, 6, 627, 628, 635, 6, 628, 629, 636, 6, 629, 630, 637, 6, 631, 638, 637, 6, 632, 639, 638, 6, 626, 633, 639, 6, 633, 634, 641, 6, 634, 635, 642, 6, 635, 636, 643, 6, 637, 644, 643, 6, 638, 645, 644, 6, 639, 646, 645, 6, 639, 633, 640, 6, 612, 618, 613, 6, 618, 617, 613, 6, 617, 616, 615, 6, 615, 614, 617, 6, 646, 640, 644, 6, 640, 641, 643, 6, 641, 642, 643, 6, 643, 644, 640, 6, 647, 648, 655, 6, 648, 649, 656, 6, 650, 657, 656, 6, 651, 658, 657, 6, 652, 659, 658, 6, 652, 653, 660, 6, 653, 647, 654, 6, 654, 655, 662, 6, 655, 656, 663, 6, 656, 657, 664, 6, 658, 665, 664, 6, 659, 666, 665, 6, 660, 667, 666, 6, 660, 654, 661, 6, 661, 662, 669, 6, 662, 663, 670, 6, 663, 664, 671, 6, 664, 665, 672, 6, 666, 673, 672, 6, 667, 674, 673, 6, 661, 668, 674, 6, 668, 669, 676, 6, 669, 670, 677, 6, 670, 671, 678, 6, 672, 679, 678, 6, 673, 680, 679, 6, 674, 681, 680, 6, 668, 675, 681, 6, 647, 653, 648, 6, 653, 652, 648, 6, 652, 651, 650, 6, 650, 649, 652, 6, 681, 675, 679, 6, 675, 676, 678, 6, 676, 677, 678, 6, 678, 679, 675, 6, 682, 683, 690, 6, 683, 684, 691, 6, 685, 692, 691, 6, 686, 693, 692, 6, 687, 694, 693, 6, 687, 688, 695, 6, 688, 682, 689, 6, 689, 690, 697, 6, 690, 691, 698, 6, 691, 692, 699, 6, 693, 700, 699, 6, 694, 701, 700, 6, 695, 702, 701, 6, 695, 689, 696, 6, 697, 704, 703, 6, 697, 698, 705, 6, 698, 699, 706, 6, 699, 700, 707, 6, 701, 708, 707, 6, 702, 709, 708, 6, 696, 703, 709, 6, 703, 704, 711, 6, 704, 705, 712, 6, 705, 706, 713, 6, 707, 714, 713, 6, 708, 715, 714, 6, 709, 716, 715, 6, 703, 710, 716, 6, 682, 688, 683, 6, 688, 687, 683, 6, 687, 686, 685, 6, 685, 684, 687, 6, 716, 710, 714, 6, 710, 711, 713, 6, 711, 712, 713, 6, 713, 714, 710, 6, 717, 718, 725, 6, 718, 719, 726, 6, 720, 727, 726, 6, 721, 728, 727, 6, 722, 729, 728, 6, 722, 723, 730, 6, 723, 717, 724, 6, 724, 725, 732, 6, 725, 726, 733, 6, 726, 727, 734, 6, 728, 735, 734, 6, 729, 736, 735, 6, 730, 737, 736, 6, 730, 724, 731, 6, 732, 739, 738, 6, 732, 733, 740, 6, 733, 734, 741, 6, 734, 735, 742, 6, 736, 743, 742, 6, 737, 744, 743, 6, 731, 738, 744, 6, 738, 739, 746, 6, 739, 740, 747, 6, 740, 741, 748, 6, 741, 742, 749, 6, 743, 750, 749, 6, 744, 751, 750, 6, 738, 745, 751, 6, 717, 723, 718, 6, 723, 722, 718, 6, 722, 721, 720, 6, 720, 719, 722, 6, 751, 745, 749, 6, 745, 746, 748, 6, 746, 747, 748, 6, 748, 749, 745, 6, 753, 760, 759, 6, 754, 761, 760, 6, 755, 762, 761, 6, 756, 763, 762, 6, 756, 757, 764, 6, 757, 758, 765, 6, 758, 752, 759, 6, 759, 760, 767, 6, 760, 761, 768, 6, 761, 762, 769, 6, 763, 770, 769, 6, 764, 771, 770, 6, 765, 772, 771, 6, 765, 759, 766, 6, 767, 774, 773, 6, 767, 768, 775, 6, 768, 769, 776, 6, 769, 770, 777, 6, 771, 778, 777, 6, 772, 779, 778, 6, 766, 773, 779, 6, 773, 774, 781, 6, 774, 775, 782, 6, 775, 776, 783, 6, 776, 777, 784, 6, 778, 785, 784, 6, 779, 786, 785, 6, 773, 780, 786, 6, 752, 758, 753, 6, 758, 757, 753, 6, 757, 756, 755, 6, 755, 754, 757, 6, 786, 780, 784, 6, 780, 781, 783, 6, 781, 782, 783, 6, 783, 784, 780, 6, 788, 795, 794, 6, 789, 796, 795, 6, 789, 790, 797, 6, 790, 791, 798, 6, 791, 792, 799, 6, 792, 793, 800, 6, 787, 794, 800, 6, 794, 795, 802, 6, 795, 796, 803, 6, 796, 797, 804, 6, 798, 805, 804, 6, 799, 806, 805, 6, 800, 807, 806, 6, 800, 794, 801, 6, 802, 809, 808, 6, 802, 803, 810, 6, 803, 804, 811, 6, 804, 805, 812, 6, 805, 806, 813, 6, 807, 814, 813, 6, 801, 808, 814, 6, 809, 816, 815, 6, 809, 810, 817, 6, 810, 811, 818, 6, 811, 812, 819, 6, 813, 820, 819, 6, 814, 821, 820, 6, 808, 815, 821, 6, 787, 793, 788, 6, 793, 792, 788, 6, 792, 791, 790, 6, 790, 789, 792, 6, 821, 815, 819, 6, 815, 816, 818, 6, 816, 817, 818, 6, 818, 819, 815, 6, 823, 830, 829, 6, 824, 831, 830, 6, 824, 825, 832, 6, 825, 826, 833, 6, 826, 827, 834, 6, 827, 828, 835, 6, 822, 829, 835, 6, 829, 830, 837, 6, 830, 831, 838, 6, 831, 832, 839, 6, 833, 840, 839, 6, 834, 841, 840, 6, 835, 842, 841, 6, 835, 829, 836, 6, 837, 844, 843, 6, 837, 838, 845, 6, 838, 839, 846, 6, 839, 840, 847, 6, 840, 841, 848, 6, 842, 849, 848, 6, 836, 843, 849, 6, 844, 851, 850, 6, 844, 845, 852, 6, 845, 846, 853, 6, 846, 847, 854, 6, 847, 848, 855, 6, 849, 856, 855, 6, 843, 850, 856, 6, 822, 828, 823, 6, 828, 827, 823, 6, 827, 826, 825, 6, 825, 824, 827, 6, 856, 850, 854, 6, 850, 851, 853, 6, 851, 852, 853, 6, 853, 854, 850, 6, 858, 865, 864, 6, 859, 866, 865, 6, 860, 867, 866, 6, 860, 861, 868, 6, 861, 862, 869, 6, 862, 863, 870, 6, 857, 864, 870, 6, 864, 865, 872, 6, 865, 866, 873, 6, 866, 867, 874, 6, 868, 875, 874, 6, 869, 876, 875, 6, 870, 877, 876, 6, 870, 864, 871, 6, 872, 879, 878, 6, 872, 873, 880, 6, 873, 874, 881, 6, 874, 875, 882, 6, 875, 876, 883, 6, 877, 884, 883, 6, 871, 878, 884, 6, 879, 886, 885, 6, 879, 880, 887, 6, 880, 881, 888, 6, 881, 882, 889, 6, 882, 883, 890, 6, 884, 891, 890, 6, 878, 885, 891, 6, 857, 863, 858, 6, 863, 862, 858, 6, 862, 861, 860, 6, 860, 859, 862, 6, 891, 885, 889, 6, 885, 886, 888, 6, 886, 887, 888, 6, 888, 889, 885, 6, 893, 900, 899, 6, 894, 901, 900, 6, 895, 902, 901, 6, 896, 903, 902, 6, 896, 897, 904, 6, 897, 898, 905, 6, 898, 892, 899, 6, 899, 900, 907, 6, 900, 901, 908, 6, 901, 902, 909, 6, 903, 910, 909, 6, 904, 911, 910, 6, 905, 912, 911, 6, 905, 899, 906, 6, 907, 914, 913, 6, 908, 915, 914, 6, 908, 909, 916, 6, 909, 910, 917, 6, 910, 911, 918, 6, 912, 919, 918, 6, 906, 913, 919, 6, 914, 921, 920, 6, 915, 922, 921, 6, 915, 916, 923, 6, 916, 917, 924, 6, 917, 918, 925, 6, 919, 926, 925, 6, 913, 920, 926, 6, 892, 898, 893, 6, 898, 897, 893, 6, 897, 896, 895, 6, 895, 894, 897, 6, 926, 920, 924, 6, 920, 921, 923, 6, 921, 922, 923, 6, 923, 924, 920, 6, 927, 928, 935, 6, 929, 936, 935, 6, 930, 937, 936, 6, 931, 938, 937, 6, 931, 932, 939, 6, 932, 933, 940, 6, 933, 927, 934, 6, 935, 942, 941, 6, 935, 936, 943, 6, 936, 937, 944, 6, 937, 938, 945, 6, 939, 946, 945, 6, 940, 947, 946, 6, 934, 941, 947, 6, 942, 949, 948, 6, 943, 950, 949, 6, 943, 944, 951, 6, 944, 945, 952, 6, 945, 946, 953, 6, 947, 954, 953, 6, 941, 948, 954, 6, 949, 956, 955, 6, 950, 957, 956, 6, 950, 951, 958, 6, 951, 952, 959, 6, 952, 953, 960, 6, 954, 961, 960, 6, 948, 955, 961, 6, 927, 933, 928, 6, 933, 932, 928, 6, 932, 931, 930, 6, 930, 929, 932, 6, 961, 955, 959, 6, 955, 956, 958, 6, 956, 957, 958, 6, 958, 959, 955, 6, 962, 963, 970, 6, 964, 971, 970, 6, 965, 972, 971, 6, 966, 973, 972, 6, 967, 974, 973, 6, 967, 968, 975, 6, 968, 962, 969, 6, 970, 977, 976, 6, 971, 978, 977, 6, 971, 972, 979, 6, 972, 973, 980, 6, 973, 974, 981, 6, 975, 982, 981, 6, 969, 976, 982, 6, 977, 984, 983, 6, 978, 985, 984, 6, 978, 979, 986, 6, 979, 980, 987, 6, 980, 981, 988, 6, 982, 989, 988, 6, 976, 983, 989, 6, 984, 991, 990, 6, 985, 992, 991, 6, 985, 986, 993, 6, 986, 987, 994, 6, 987, 988, 995, 6, 988, 989, 996, 6, 983, 990, 996, 6, 962, 968, 963, 6, 968, 967, 963, 6, 967, 966, 965, 6, 965, 964, 967, 6, 996, 990, 994, 6, 990, 991, 993, 6, 991, 992, 993, 6, 993, 994, 990, 6, 997, 998, 1005, 6, 999, 1006, 1005, 6, 1e3, 1007, 1006, 6, 1001, 1008, 1007, 6, 1002, 1009, 1008, 6, 1002, 1003, 1010, 6, 1003, 997, 1004, 6, 1005, 1012, 1011, 6, 1006, 1013, 1012, 6, 1006, 1007, 1014, 6, 1007, 1008, 1015, 6, 1008, 1009, 1016, 6, 1010, 1017, 1016, 6, 1004, 1011, 1017, 6, 1012, 1019, 1018, 6, 1013, 1020, 1019, 6, 1013, 1014, 1021, 6, 1014, 1015, 1022, 6, 1015, 1016, 1023, 6, 1016, 1017, 1024, 6, 1011, 1018, 1024, 6, 1019, 1026, 1025, 6, 1020, 1027, 1026, 6, 1020, 1021, 1028, 6, 1021, 1022, 1029, 6, 1022, 1023, 1030, 6, 1023, 1024, 1031, 6, 1018, 1025, 1031, 6, 997, 1003, 998, 6, 1003, 1002, 998, 6, 1002, 1001, 1e3, 6, 1e3, 999, 1002, 6, 1031, 1025, 1029, 6, 1025, 1026, 1028, 6, 1026, 1027, 1028, 6, 1028, 1029, 1025, 6, 1032, 1033, 1040, 6, 1034, 1041, 1040, 6, 1035, 1042, 1041, 6, 1036, 1043, 1042, 6, 1037, 1044, 1043, 6, 1037, 1038, 1045, 6, 1038, 1032, 1039, 6, 1040, 1047, 1046, 6, 1041, 1048, 1047, 6, 1041, 1042, 1049, 6, 1042, 1043, 1050, 6, 1043, 1044, 1051, 6, 1044, 1045, 1052, 6, 1039, 1046, 1052, 6, 1047, 1054, 1053, 6, 1048, 1055, 1054, 6, 1048, 1049, 1056, 6, 1049, 1050, 1057, 6, 1050, 1051, 1058, 6, 1051, 1052, 1059, 6, 1046, 1053, 1059, 6, 1054, 1061, 1060, 6, 1055, 1062, 1061, 6, 1056, 1063, 1062, 6, 1056, 1057, 1064, 6, 1057, 1058, 1065, 6, 1058, 1059, 1066, 6, 1053, 1060, 1066, 6, 1032, 1038, 1033, 6, 1038, 1037, 1033, 6, 1037, 1036, 1035, 6, 1035, 1034, 1037, 6, 1066, 1060, 1064, 6, 1060, 1061, 1063, 6, 1061, 1062, 1063, 6, 1063, 1064, 1060, 6, 1067, 1068, 1075, 6, 1069, 1076, 1075, 6, 1070, 1077, 1076, 6, 1071, 1078, 1077, 6, 1072, 1079, 1078, 6, 1072, 1073, 1080, 6, 1073, 1067, 1074, 6, 1075, 1082, 1081, 6, 1076, 1083, 1082, 6, 1076, 1077, 1084, 6, 1077, 1078, 1085, 6, 1078, 1079, 1086, 6, 1079, 1080, 1087, 6, 1074, 1081, 1087, 6, 1082, 1089, 1088, 6, 1083, 1090, 1089, 6, 1083, 1084, 1091, 6, 1084, 1085, 1092, 6, 1085, 1086, 1093, 6, 1086, 1087, 1094, 6, 1081, 1088, 1094, 6, 1089, 1096, 1095, 6, 1090, 1097, 1096, 6, 1091, 1098, 1097, 6, 1091, 1092, 1099, 6, 1092, 1093, 1100, 6, 1093, 1094, 1101, 6, 1088, 1095, 1101, 6, 1067, 1073, 1068, 6, 1073, 1072, 1068, 6, 1072, 1071, 1070, 6, 1070, 1069, 1072, 6, 1101, 1095, 1099, 6, 1095, 1096, 1098, 6, 1096, 1097, 1098, 6, 1098, 1099, 1095, 6, 1102, 1103, 1110, 6, 1104, 1111, 1110, 6, 1105, 1112, 1111, 6, 1106, 1113, 1112, 6, 1107, 1114, 1113, 6, 1107, 1108, 1115, 6, 1108, 1102, 1109, 6, 1110, 1117, 1116, 6, 1111, 1118, 1117, 6, 1112, 1119, 1118, 6, 1112, 1113, 1120, 6, 1113, 1114, 1121, 6, 1114, 1115, 1122, 6, 1109, 1116, 1122, 6, 1117, 1124, 1123, 6, 1118, 1125, 1124, 6, 1119, 1126, 1125, 6, 1119, 1120, 1127, 6, 1120, 1121, 1128, 6, 1121, 1122, 1129, 6, 1116, 1123, 1129, 6, 1124, 1131, 1130, 6, 1125, 1132, 1131, 6, 1126, 1133, 1132, 6, 1126, 1127, 1134, 6, 1127, 1128, 1135, 6, 1128, 1129, 1136, 6, 1129, 1123, 1130, 6, 1102, 1108, 1103, 6, 1108, 1107, 1103, 6, 1107, 1106, 1105, 6, 1105, 1104, 1107, 6, 1136, 1130, 1134, 6, 1130, 1131, 1133, 6, 1131, 1132, 1133, 6, 1133, 1134, 1130, 6, 1137, 1138, 1145, 6, 1139, 1146, 1145, 6, 1140, 1147, 1146, 6, 1141, 1148, 1147, 6, 1142, 1149, 1148, 6, 1142, 1143, 1150, 6, 1143, 1137, 1144, 6, 1145, 1152, 1151, 6, 1146, 1153, 1152, 6, 1147, 1154, 1153, 6, 1148, 1155, 1154, 6, 1148, 1149, 1156, 6, 1149, 1150, 1157, 6, 1150, 1144, 1151, 6, 1152, 1159, 1158, 6, 1153, 1160, 1159, 6, 1154, 1161, 1160, 6, 1154, 1155, 1162, 6, 1155, 1156, 1163, 6, 1156, 1157, 1164, 6, 1151, 1158, 1164, 6, 1159, 1166, 1165, 6, 1160, 1167, 1166, 6, 1161, 1168, 1167, 6, 1161, 1162, 1169, 6, 1162, 1163, 1170, 6, 1163, 1164, 1171, 6, 1164, 1158, 1165, 6, 1137, 1143, 1138, 6, 1143, 1142, 1138, 6, 1142, 1141, 1140, 6, 1140, 1139, 1142, 6, 1171, 1165, 1169, 6, 1165, 1166, 1168, 6, 1166, 1167, 1168, 6, 1168, 1169, 1165, 6]], "thigh": [[0, -33, 5, 1.91, -33, 4.62, 3.54, -33, 3.54, 4.62, -33, 1.91, 5, -33, 0, 4.62, -33, -1.91, 3.54, -33, -3.54, 1.91, -33, -4.62, 0, -33, -5, -1.91, -33, -4.62, -3.54, -33, -3.54, -4.62, -33, -1.91, -5, -33, -0, -4.62, -33, 1.91, -3.54, -33, 3.54, -1.91, -33, 4.62, 0, -23, 6, 2.3, -23, 5.54, 4.24, -23, 4.24, 5.54, -23, 2.3, 6, -23, 0, 5.54, -23, -2.3, 4.24, -23, -4.24, 2.3, -23, -5.54, 0, -23, -6, -2.3, -23, -5.54, -4.24, -23, -4.24, -5.54, -23, -2.3, -6, -23, -0, -5.54, -23, 2.3, -4.24, -23, 4.24, -2.3, -23, 5.54, 0, -9, 7.6, 2.79, -9, 7.02, 5.16, -9, 5.37, 6.74, -9, 2.91, 7.3, -9, 0, 6.74, -9, -2.91, 5.16, -9, -5.37, 2.79, -9, -7.02, 0, -9, -7.6, -2.79, -9, -7.02, -5.16, -9, -5.37, -6.74, -9, -2.91, -7.3, -9, -0, -6.74, -9, 2.91, -5.16, -9, 5.37, -2.79, -9, 7.02, 0, 0, 6, 2.3, 0, 5.54, 4.24, 0, 4.24, 5.54, 0, 2.3, 6, 0, 0, 5.54, 0, -2.3, 4.24, 0, -4.24, 2.3, 0, -5.54, 0, 0, -6, -2.3, 0, -5.54, -4.24, 0, -4.24, -5.54, 0, -2.3, -6, 0, -0, -5.54, 0, 2.3, -4.24, 0, 4.24, -2.3, 0, 5.54, 0, 4, 4, 1.53, 4, 3.7, 2.83, 4, 2.83, 3.7, 4, 1.53, 4, 4, 0, 3.7, 4, -1.53, 2.83, 4, -2.83, 1.53, 4, -3.7, 0, 4, -4, -1.53, 4, -3.7, -2.83, 4, -2.83, -3.7, 4, -1.53, -4, 4, -0, -3.7, 4, 1.53, -2.83, 4, 2.83, -1.53, 4, 3.7, 0, -14, 7.6, 2.83, -14, 7.02, 5.23, -14, 5.37, 6.84, -14, 2.91, 7.4, -14, 0, 6.84, -14, -2.91, 5.23, -14, -5.37, 2.83, -14, -7.02, 0, -14, -7.6, -2.83, -14, -7.02, -5.23, -14, -5.37, -6.84, -14, -2.91, -7.4, -14, -0, -6.84, -14, 2.91, -5.23, -14, 5.37, -2.83, -14, 7.02, 0, -10, 7.6, 2.83, -10, 7.02, 5.23, -10, 5.37, 6.84, -10, 2.91, 7.4, -10, 0, 6.84, -10, -2.91, 5.23, -10, -5.37, 2.83, -10, -7.02, 0, -10, -7.6, -2.83, -10, -7.02, -5.23, -10, -5.37, -6.84, -10, -2.91, -7.4, -10, -0, -6.84, -10, 2.91, -5.23, -10, 5.37, -2.83, -10, 7.02, 0, -14, 7.9, 2.91, -14, 7.3, 5.37, -14, 5.59, 7.02, -14, 3.02, 7.6, -14, 0, 7.02, -14, -3.02, 5.37, -14, -5.59, 2.91, -14, -7.3, 0, -14, -7.9, -2.91, -14, -7.3, -5.37, -14, -5.59, -7.02, -14, -3.02, -7.6, -14, -0, -7.02, -14, 3.02, -5.37, -14, 5.59, -2.91, -14, 7.3, 0, -13.1, 7.9, 2.91, -13.1, 7.3, 5.37, -13.1, 5.59, 7.02, -13.1, 3.02, 7.6, -13.1, 0, 7.02, -13.1, -3.02, 5.37, -13.1, -5.59, 2.91, -13.1, -7.3, 0, -13.1, -7.9, -2.91, -13.1, -7.3, -5.37, -13.1, -5.59, -7.02, -13.1, -3.02, -7.6, -13.1, -0, -7.02, -13.1, 3.02, -5.37, -13.1, 5.59, -2.91, -13.1, 7.3], [1, 16, 0, 15, 2, 17, 1, 15, 3, 18, 2, 15, 4, 19, 3, 15, 5, 20, 4, 15, 6, 21, 5, 15, 7, 22, 6, 15, 8, 23, 7, 15, 9, 24, 8, 15, 10, 25, 9, 15, 11, 26, 10, 15, 12, 27, 11, 15, 13, 28, 12, 15, 14, 29, 13, 15, 15, 30, 14, 15, 0, 31, 15, 15, 16, 33, 32, 15, 17, 34, 33, 15, 18, 35, 34, 15, 19, 36, 35, 15, 21, 36, 20, 15, 22, 37, 21, 15, 23, 38, 22, 15, 24, 39, 23, 15, 24, 41, 40, 15, 25, 42, 41, 15, 26, 43, 42, 15, 27, 44, 43, 15, 29, 44, 28, 15, 30, 45, 29, 15, 31, 46, 30, 15, 16, 47, 31, 15, 33, 48, 32, 15, 34, 49, 33, 15, 35, 50, 34, 15, 36, 51, 35, 15, 36, 53, 52, 15, 37, 54, 53, 15, 38, 55, 54, 15, 39, 56, 55, 15, 41, 56, 40, 15, 42, 57, 41, 15, 43, 58, 42, 15, 44, 59, 43, 15, 44, 61, 60, 15, 45, 62, 61, 15, 46, 63, 62, 15, 47, 48, 63, 15, 49, 64, 48, 15, 50, 65, 49, 15, 51, 66, 50, 15, 52, 67, 51, 15, 53, 68, 52, 15, 54, 69, 53, 15, 55, 70, 54, 15, 56, 71, 55, 15, 57, 72, 56, 15, 58, 73, 57, 15, 59, 74, 58, 15, 60, 75, 59, 15, 61, 76, 60, 15, 62, 77, 61, 15, 63, 78, 62, 15, 48, 79, 63, 15, 8, 4, 0, 15, 71, 75, 79, 15, 81, 96, 80, 1, 82, 97, 81, 1, 83, 98, 82, 1, 84, 99, 83, 1, 85, 100, 84, 1, 86, 101, 85, 1, 87, 102, 86, 1, 88, 103, 87, 1, 89, 104, 88, 1, 90, 105, 89, 1, 91, 106, 90, 1, 92, 107, 91, 1, 93, 108, 92, 1, 94, 109, 93, 1, 95, 110, 94, 1, 80, 111, 95, 1, 82, 81, 95, 1, 109, 110, 99, 1, 113, 128, 112, 4, 114, 129, 113, 4, 115, 130, 114, 4, 116, 131, 115, 4, 117, 132, 116, 4, 118, 133, 117, 4, 119, 134, 118, 4, 120, 135, 119, 4, 121, 136, 120, 4, 122, 137, 121, 4, 123, 138, 122, 4, 124, 139, 123, 4, 125, 140, 124, 4, 126, 141, 125, 4, 127, 142, 126, 4, 112, 143, 127, 4, 114, 113, 127, 4, 141, 142, 131, 4, 1, 17, 16, 15, 2, 18, 17, 15, 3, 19, 18, 15, 4, 20, 19, 15, 5, 21, 20, 15, 6, 22, 21, 15, 7, 23, 22, 15, 8, 24, 23, 15, 9, 25, 24, 15, 10, 26, 25, 15, 11, 27, 26, 15, 12, 28, 27, 15, 13, 29, 28, 15, 14, 30, 29, 15, 15, 31, 30, 15, 0, 16, 31, 15, 16, 17, 33, 15, 17, 18, 34, 15, 18, 19, 35, 15, 19, 20, 36, 15, 21, 37, 36, 15, 22, 38, 37, 15, 23, 39, 38, 15, 24, 40, 39, 15, 24, 25, 41, 15, 25, 26, 42, 15, 26, 27, 43, 15, 27, 28, 44, 15, 29, 45, 44, 15, 30, 46, 45, 15, 31, 47, 46, 15, 16, 32, 47, 15, 33, 49, 48, 15, 34, 50, 49, 15, 35, 51, 50, 15, 36, 52, 51, 15, 36, 37, 53, 15, 37, 38, 54, 15, 38, 39, 55, 15, 39, 40, 56, 15, 41, 57, 56, 15, 42, 58, 57, 15, 43, 59, 58, 15, 44, 60, 59, 15, 44, 45, 61, 15, 45, 46, 62, 15, 46, 47, 63, 15, 47, 32, 48, 15, 49, 65, 64, 15, 50, 66, 65, 15, 51, 67, 66, 15, 52, 68, 67, 15, 53, 69, 68, 15, 54, 70, 69, 15, 55, 71, 70, 15, 56, 72, 71, 15, 57, 73, 72, 15, 58, 74, 73, 15, 59, 75, 74, 15, 60, 76, 75, 15, 61, 77, 76, 15, 62, 78, 77, 15, 63, 79, 78, 15, 48, 64, 79, 15, 0, 15, 14, 15, 14, 13, 0, 15, 13, 12, 0, 15, 12, 11, 8, 15, 11, 10, 8, 15, 10, 9, 8, 15, 8, 7, 4, 15, 7, 6, 4, 15, 6, 5, 4, 15, 4, 3, 2, 15, 2, 1, 4, 15, 1, 0, 4, 15, 0, 12, 8, 15, 79, 64, 65, 15, 65, 66, 67, 15, 67, 68, 69, 15, 69, 70, 71, 15, 71, 72, 73, 15, 73, 74, 75, 15, 75, 76, 77, 15, 77, 78, 79, 15, 79, 65, 67, 15, 67, 69, 71, 15, 71, 73, 75, 15, 75, 77, 79, 15, 79, 67, 71, 15, 81, 97, 96, 1, 82, 98, 97, 1, 83, 99, 98, 1, 84, 100, 99, 1, 85, 101, 100, 1, 86, 102, 101, 1, 87, 103, 102, 1, 88, 104, 103, 1, 89, 105, 104, 1, 90, 106, 105, 1, 91, 107, 106, 1, 92, 108, 107, 1, 93, 109, 108, 1, 94, 110, 109, 1, 95, 111, 110, 1, 80, 96, 111, 1, 80, 95, 81, 1, 95, 94, 82, 1, 94, 93, 82, 1, 93, 92, 83, 1, 82, 93, 83, 1, 92, 91, 85, 1, 91, 90, 86, 1, 90, 89, 86, 1, 89, 88, 87, 1, 86, 89, 87, 1, 86, 85, 91, 1, 85, 84, 92, 1, 84, 83, 92, 1, 111, 96, 97, 1, 97, 98, 111, 1, 98, 99, 110, 1, 111, 98, 110, 1, 99, 100, 108, 1, 100, 101, 107, 1, 101, 102, 107, 1, 102, 103, 106, 1, 107, 102, 106, 1, 103, 104, 105, 1, 105, 106, 103, 1, 107, 108, 100, 1, 108, 109, 99, 1, 113, 129, 128, 4, 114, 130, 129, 4, 115, 131, 130, 4, 116, 132, 131, 4, 117, 133, 132, 4, 118, 134, 133, 4, 119, 135, 134, 4, 120, 136, 135, 4, 121, 137, 136, 4, 122, 138, 137, 4, 123, 139, 138, 4, 124, 140, 139, 4, 125, 141, 140, 4, 126, 142, 141, 4, 127, 143, 142, 4, 112, 128, 143, 4, 112, 127, 113, 4, 127, 126, 114, 4, 126, 125, 114, 4, 125, 124, 115, 4, 114, 125, 115, 4, 124, 123, 117, 4, 123, 122, 118, 4, 122, 121, 118, 4, 121, 120, 119, 4, 118, 121, 119, 4, 118, 117, 123, 4, 117, 116, 124, 4, 116, 115, 124, 4, 143, 128, 129, 4, 129, 130, 143, 4, 130, 131, 142, 4, 143, 130, 142, 4, 131, 132, 140, 4, 132, 133, 139, 4, 133, 134, 139, 4, 134, 135, 138, 4, 139, 134, 138, 4, 135, 136, 137, 4, 137, 138, 135, 4, 139, 140, 132, 4, 140, 141, 131, 4]], "shin": [[0, -30, 5, 1.65, -30, 4.62, 3.04, -30, 3.54, 3.97, -30, 1.91, 4.3, -30, 0, 3.97, -30, -1.91, 3.04, -30, -3.54, 1.65, -30, -4.62, 0, -30, -5, -1.65, -30, -4.62, -3.04, -30, -3.54, -3.97, -30, -1.91, -4.3, -30, -0, -3.97, -30, 1.91, -3.04, -30, 3.54, -1.65, -30, 4.62, 0, -21, 5, 1.53, -21, 4.62, 2.83, -21, 3.54, 3.7, -21, 1.91, 4, -21, 0, 3.7, -21, -1.91, 2.83, -21, -3.54, 1.53, -21, -4.62, 0, -21, -5, -1.53, -21, -4.62, -2.83, -21, -3.54, -3.7, -21, -1.91, -4, -21, -0, -3.7, -21, 1.91, -2.83, -21, 3.54, -1.53, -21, 4.62, 0, -10, 6, 2.26, -10, 5.54, 4.17, -10, 4.24, 5.45, -10, 2.3, 5.9, -10, 0, 5.45, -10, -2.3, 4.17, -10, -4.24, 2.26, -10, -5.54, 0, -10, -6, -2.26, -10, -5.54, -4.17, -10, -4.24, -5.45, -10, -2.3, -5.9, -10, -0, -5.45, -10, 2.3, -4.17, -10, 4.24, -2.26, -10, 5.54, 0, 1, 5, 1.91, 1, 4.62, 3.54, 1, 3.54, 4.62, 1, 1.91, 5, 1, 0, 4.62, 1, -1.91, 3.54, 1, -3.54, 1.91, 1, -4.62, 0, 1, -5, -1.91, 1, -4.62, -3.54, 1, -3.54, -4.62, 1, -1.91, -5, 1, -0, -4.62, 1, 1.91, -3.54, 1, 3.54, -1.91, 1, 4.62, 0, -26, 5.6, 3.05, -26, 3.87, 3.8, -26, -0.02, 1.69, -26, -3.14, -1.69, -26, -3.14, -3.8, -26, -0.02, -3.05, -26, 3.87, 0, -13, 7, 4.3, -13, 5.12, 5.36, -13, 0.89, 2.39, -13, -2.5, -2.39, -13, -2.5, -5.36, -13, 0.89, -4.3, -13, 5.12, 0, -7, 7, 4.61, -7, 5.12, 5.75, -7, 0.89, 2.56, -7, -2.5, -2.56, -7, -2.5, -5.75, -7, 0.89, -4.61, -7, 5.12, 0, -8, 7.2, 2.37, -8, 6.65, 4.38, -8, 5.09, 5.73, -8, 2.76, 6.2, -8, 0, 5.73, -8, -2.76, 4.38, -8, -5.09, 2.37, -8, -6.65, 0, -8, -7.2, -2.37, -8, -6.65, -4.38, -8, -5.09, -5.73, -8, -2.76, -6.2, -8, -0, -5.73, -8, 2.76, -4.38, -8, 5.09, -2.37, -8, 6.65, 0, -6.4, 7.2, 2.37, -6.4, 6.65, 4.38, -6.4, 5.09, 5.73, -6.4, 2.76, 6.2, -6.4, 0, 5.73, -6.4, -2.76, 4.38, -6.4, -5.09, 2.37, -6.4, -6.65, 0, -6.4, -7.2, -2.37, -6.4, -6.65, -4.38, -6.4, -5.09, -5.73, -6.4, -2.76, -6.2, -6.4, -0, -5.73, -6.4, 2.76, -4.38, -6.4, 5.09, -2.37, -6.4, 6.65, 0, -8, 4.1, 0.1, -8, 4.03, 0.06, -8, 3.92, -0.06, -8, 3.92, -0.1, -8, 4.03, 0, 0, 8, 6.28, 0, 5.24, 3.88, 0, 0.76, -3.88, 0, 0.76, -6.28, 0, 5.24, 0, 8, 4.1, 0.1, 8, 4.03, 0.06, 8, 3.92, -0.06, 8, 3.92, -0.1, 8, 4.03], [0, 17, 16, 1, 1, 18, 17, 1, 2, 19, 18, 1, 3, 20, 19, 1, 5, 20, 4, 1, 6, 21, 5, 1, 7, 22, 6, 1, 8, 23, 7, 1, 8, 25, 24, 1, 9, 26, 25, 1, 10, 27, 26, 1, 11, 28, 27, 1, 13, 28, 12, 1, 14, 29, 13, 1, 15, 30, 14, 1, 0, 31, 15, 1, 17, 32, 16, 1, 18, 33, 17, 1, 19, 34, 18, 1, 20, 35, 19, 1, 20, 37, 36, 1, 21, 38, 37, 1, 22, 39, 38, 1, 23, 40, 39, 1, 25, 40, 24, 1, 26, 41, 25, 1, 27, 42, 26, 1, 28, 43, 27, 1, 28, 45, 44, 1, 29, 46, 45, 1, 30, 47, 46, 1, 31, 32, 47, 1, 33, 48, 32, 1, 34, 49, 33, 1, 35, 50, 34, 1, 36, 51, 35, 1, 36, 53, 52, 1, 37, 54, 53, 1, 38, 55, 54, 1, 39, 56, 55, 1, 41, 56, 40, 1, 42, 57, 41, 1, 43, 58, 42, 1, 44, 59, 43, 1, 44, 61, 60, 1, 45, 62, 61, 1, 46, 63, 62, 1, 47, 48, 63, 1, 2, 1, 15, 1, 61, 63, 55, 1, 64, 72, 71, 2, 65, 73, 72, 2, 66, 74, 73, 2, 68, 74, 67, 2, 69, 75, 68, 2, 70, 76, 69, 2, 64, 77, 70, 2, 72, 78, 71, 2, 73, 79, 72, 2, 73, 81, 80, 2, 75, 81, 74, 2, 76, 82, 75, 2, 76, 84, 83, 2, 77, 78, 84, 2, 66, 65, 69, 2, 82, 83, 84, 2, 86, 101, 85, 4, 87, 102, 86, 4, 88, 103, 87, 4, 89, 104, 88, 4, 90, 105, 89, 4, 91, 106, 90, 4, 92, 107, 91, 4, 93, 108, 92, 4, 94, 109, 93, 4, 95, 110, 94, 4, 96, 111, 95, 4, 97, 112, 96, 4, 98, 113, 97, 4, 99, 114, 98, 4, 100, 115, 99, 4, 85, 116, 100, 4, 87, 86, 100, 4, 114, 115, 104, 4, 118, 122, 117, 2, 118, 124, 123, 2, 120, 124, 119, 2, 121, 125, 120, 2, 121, 122, 126, 2, 122, 128, 127, 2, 124, 128, 123, 2, 125, 129, 124, 2, 125, 131, 130, 2, 122, 131, 126, 2, 119, 118, 117, 2, 128, 129, 130, 2, 0, 1, 17, 1, 1, 2, 18, 1, 2, 3, 19, 1, 3, 4, 20, 1, 5, 21, 20, 1, 6, 22, 21, 1, 7, 23, 22, 1, 8, 24, 23, 1, 8, 9, 25, 1, 9, 10, 26, 1, 10, 11, 27, 1, 11, 12, 28, 1, 13, 29, 28, 1, 14, 30, 29, 1, 15, 31, 30, 1, 0, 16, 31, 1, 17, 33, 32, 1, 18, 34, 33, 1, 19, 35, 34, 1, 20, 36, 35, 1, 20, 21, 37, 1, 21, 22, 38, 1, 22, 23, 39, 1, 23, 24, 40, 1, 25, 41, 40, 1, 26, 42, 41, 1, 27, 43, 42, 1, 28, 44, 43, 1, 28, 29, 45, 1, 29, 30, 46, 1, 30, 31, 47, 1, 31, 16, 32, 1, 33, 49, 48, 1, 34, 50, 49, 1, 35, 51, 50, 1, 36, 52, 51, 1, 36, 37, 53, 1, 37, 38, 54, 1, 38, 39, 55, 1, 39, 40, 56, 1, 41, 57, 56, 1, 42, 58, 57, 1, 43, 59, 58, 1, 44, 60, 59, 1, 44, 45, 61, 1, 45, 46, 62, 1, 46, 47, 63, 1, 47, 32, 48, 1, 0, 15, 1, 1, 15, 14, 2, 1, 14, 13, 2, 1, 13, 12, 3, 1, 2, 13, 3, 1, 12, 11, 4, 1, 11, 10, 5, 1, 4, 11, 5, 1, 10, 9, 6, 1, 9, 8, 7, 1, 6, 9, 7, 1, 6, 5, 10, 1, 4, 3, 12, 1, 63, 48, 51, 1, 48, 49, 51, 1, 49, 50, 51, 1, 51, 52, 53, 1, 53, 54, 55, 1, 55, 56, 59, 1, 56, 57, 59, 1, 57, 58, 59, 1, 59, 60, 61, 1, 61, 62, 63, 1, 51, 53, 63, 1, 53, 55, 63, 1, 59, 61, 55, 1, 64, 65, 72, 2, 65, 66, 73, 2, 66, 67, 74, 2, 68, 75, 74, 2, 69, 76, 75, 2, 70, 77, 76, 2, 64, 71, 77, 2, 72, 79, 78, 2, 73, 80, 79, 2, 73, 74, 81, 2, 75, 82, 81, 2, 76, 83, 82, 2, 76, 77, 84, 2, 77, 71, 78, 2, 64, 70, 65, 2, 70, 69, 65, 2, 69, 68, 67, 2, 67, 66, 69, 2, 84, 78, 82, 2, 78, 79, 81, 2, 79, 80, 81, 2, 81, 82, 78, 2, 86, 102, 101, 4, 87, 103, 102, 4, 88, 104, 103, 4, 89, 105, 104, 4, 90, 106, 105, 4, 91, 107, 106, 4, 92, 108, 107, 4, 93, 109, 108, 4, 94, 110, 109, 4, 95, 111, 110, 4, 96, 112, 111, 4, 97, 113, 112, 4, 98, 114, 113, 4, 99, 115, 114, 4, 100, 116, 115, 4, 85, 101, 116, 4, 85, 100, 86, 4, 100, 99, 87, 4, 99, 98, 87, 4, 98, 97, 88, 4, 87, 98, 88, 4, 97, 96, 90, 4, 96, 95, 91, 4, 95, 94, 91, 4, 94, 93, 92, 4, 91, 94, 92, 4, 91, 90, 96, 4, 90, 89, 97, 4, 89, 88, 97, 4, 116, 101, 102, 4, 102, 103, 116, 4, 103, 104, 115, 4, 116, 103, 115, 4, 104, 105, 113, 4, 105, 106, 112, 4, 106, 107, 112, 4, 107, 108, 111, 4, 112, 107, 111, 4, 108, 109, 110, 4, 110, 111, 108, 4, 112, 113, 105, 4, 113, 114, 104, 4, 118, 123, 122, 2, 118, 119, 124, 2, 120, 125, 124, 2, 121, 126, 125, 2, 121, 117, 122, 2, 122, 123, 128, 2, 124, 129, 128, 2, 125, 130, 129, 2, 125, 126, 131, 2, 122, 127, 131, 2, 117, 121, 120, 2, 120, 119, 117, 2, 131, 127, 130, 2, 127, 128, 130, 2]], "boot": [[0, -6, 14, 2.14, -6, 13.24, 3.96, -6, 11.07, 5.17, -6, 7.83, 5.6, -6, 4, 5.17, -6, 0.17, 3.96, -6, -3.07, 2.14, -6, -5.24, 0, -6, -6, -2.14, -6, -5.24, -3.96, -6, -3.07, -5.17, -6, 0.17, -5.6, -6, 4, -5.17, -6, 7.83, -3.96, -6, 11.07, -2.14, -6, 13.24, 0, -3, 14.3, 2.18, -3, 13.52, 4.03, -3, 11.28, 5.27, -3, 7.94, 5.7, -3, 4, 5.27, -3, 0.06, 4.03, -3, -3.28, 2.18, -3, -5.52, 0, -3, -6.3, -2.18, -3, -5.52, -4.03, -3, -3.28, -5.27, -3, 0.06, -5.7, -3, 4, -5.27, -3, 7.94, -4.03, -3, 11.28, -2.18, -3, 13.52, 0, 0, 12, 2.03, 0, 11.31, 3.75, 0, 9.36, 4.9, 0, 6.44, 5.3, 0, 3, 4.9, 0, -0.44, 3.75, 0, -3.36, 2.03, 0, -5.31, 0, 0, -6, -2.03, 0, -5.31, -3.75, 0, -3.36, -4.9, 0, -0.44, -5.3, 0, 3, -4.9, 0, 6.44, -3.75, 0, 9.36, -2.03, 0, 11.31, 0, 4, 5, 1.76, 4, 4.62, 3.25, 4, 3.54, 4.25, 4, 1.91, 4.6, 4, 0, 4.25, 4, -1.91, 3.25, 4, -3.54, 1.76, 4, -4.62, 0, 4, -5, -1.76, 4, -4.62, -3.25, 4, -3.54, -4.25, 4, -1.91, -4.6, 4, -0, -4.25, 4, 1.91, -3.25, 4, 3.54, -1.76, 4, 4.62, 0, -3, 14, 1.91, -3, 13.54, 3.54, -3, 12.24, 4.62, -3, 10.3, 5, -3, 8, 4.62, -3, 5.7, 3.54, -3, 3.76, 1.91, -3, 2.46, 0, -3, 2, -1.91, -3, 2.46, -3.54, -3, 3.76, -4.62, -3, 5.7, -5, -3, 8, -4.62, -3, 10.3, -3.54, -3, 12.24, -1.91, -3, 13.54, 0, 0.6, 12, 1.72, 0.6, 11.62, 3.18, 0.6, 10.54, 4.16, 0.6, 8.91, 4.5, 0.6, 7, 4.16, 0.6, 5.09, 3.18, 0.6, 3.46, 1.72, 0.6, 2.38, 0, 0.6, 2, -1.72, 0.6, 2.38, -3.18, 0.6, 3.46, -4.16, 0.6, 5.09, -4.5, 0.6, 7, -4.16, 0.6, 8.91, -3.18, 0.6, 10.54, -1.72, 0.6, 11.62, 0, 2, 9, 0.77, 2, 8.77, 1.41, 2, 8.12, 1.85, 2, 7.15, 2, 2, 6, 1.85, 2, 4.85, 1.41, 2, 3.88, 0.77, 2, 3.23, 0, 2, 3, -0.77, 2, 3.23, -1.41, 2, 3.88, -1.85, 2, 4.85, -2, 2, 6, -1.85, 2, 7.15, -1.41, 2, 8.12, -0.77, 2, 8.77], [0, 17, 16, 0, 1, 18, 17, 0, 2, 19, 18, 0, 3, 20, 19, 0, 5, 20, 4, 0, 6, 21, 5, 0, 7, 22, 6, 0, 8, 23, 7, 0, 8, 25, 24, 0, 9, 26, 25, 0, 10, 27, 26, 0, 11, 28, 27, 0, 13, 28, 12, 0, 14, 29, 13, 0, 15, 30, 14, 0, 0, 31, 15, 0, 17, 32, 16, 0, 18, 33, 17, 0, 19, 34, 18, 0, 20, 35, 19, 0, 21, 36, 20, 0, 22, 37, 21, 0, 23, 38, 22, 0, 23, 40, 39, 0, 25, 40, 24, 0, 25, 42, 41, 0, 26, 43, 42, 0, 27, 44, 43, 0, 28, 45, 44, 0, 29, 46, 45, 0, 30, 47, 46, 0, 31, 32, 47, 0, 33, 48, 32, 0, 34, 49, 33, 0, 35, 50, 34, 0, 36, 51, 35, 0, 37, 52, 36, 0, 38, 53, 37, 0, 39, 54, 38, 0, 39, 56, 55, 0, 41, 56, 40, 0, 41, 58, 57, 0, 42, 59, 58, 0, 43, 60, 59, 0, 44, 61, 60, 0, 45, 62, 61, 0, 46, 63, 62, 0, 47, 48, 63, 0, 2, 1, 15, 0, 61, 62, 51, 0, 65, 80, 64, 2, 66, 81, 65, 2, 67, 82, 66, 2, 68, 83, 67, 2, 69, 84, 68, 2, 70, 85, 69, 2, 71, 86, 70, 2, 72, 87, 71, 2, 72, 89, 88, 2, 73, 90, 89, 2, 74, 91, 90, 2, 75, 92, 91, 2, 76, 93, 92, 2, 77, 94, 93, 2, 78, 95, 94, 2, 79, 80, 95, 2, 81, 96, 80, 2, 82, 97, 81, 2, 83, 98, 82, 2, 84, 99, 83, 2, 85, 100, 84, 2, 86, 101, 85, 2, 87, 102, 86, 2, 88, 103, 87, 2, 88, 105, 104, 2, 89, 106, 105, 2, 90, 107, 106, 2, 91, 108, 107, 2, 92, 109, 108, 2, 93, 110, 109, 2, 94, 111, 110, 2, 95, 96, 111, 2, 66, 65, 79, 2, 109, 110, 99, 2, 0, 1, 17, 0, 1, 2, 18, 0, 2, 3, 19, 0, 3, 4, 20, 0, 5, 21, 20, 0, 6, 22, 21, 0, 7, 23, 22, 0, 8, 24, 23, 0, 8, 9, 25, 0, 9, 10, 26, 0, 10, 11, 27, 0, 11, 12, 28, 0, 13, 29, 28, 0, 14, 30, 29, 0, 15, 31, 30, 0, 0, 16, 31, 0, 17, 33, 32, 0, 18, 34, 33, 0, 19, 35, 34, 0, 20, 36, 35, 0, 21, 37, 36, 0, 22, 38, 37, 0, 23, 39, 38, 0, 23, 24, 40, 0, 25, 41, 40, 0, 25, 26, 42, 0, 26, 27, 43, 0, 27, 28, 44, 0, 28, 29, 45, 0, 29, 30, 46, 0, 30, 31, 47, 0, 31, 16, 32, 0, 33, 49, 48, 0, 34, 50, 49, 0, 35, 51, 50, 0, 36, 52, 51, 0, 37, 53, 52, 0, 38, 54, 53, 0, 39, 55, 54, 0, 39, 40, 56, 0, 41, 57, 56, 0, 41, 42, 58, 0, 42, 43, 59, 0, 43, 44, 60, 0, 44, 45, 61, 0, 45, 46, 62, 0, 46, 47, 63, 0, 47, 32, 48, 0, 0, 15, 1, 0, 15, 14, 2, 0, 14, 13, 2, 0, 13, 12, 3, 0, 2, 13, 3, 0, 12, 11, 4, 0, 11, 10, 5, 0, 4, 11, 5, 0, 10, 9, 6, 0, 9, 8, 7, 0, 6, 9, 7, 0, 6, 5, 10, 0, 4, 3, 12, 0, 63, 48, 49, 0, 49, 50, 63, 0, 50, 51, 62, 0, 63, 50, 62, 0, 51, 52, 60, 0, 52, 53, 59, 0, 53, 54, 59, 0, 54, 55, 58, 0, 59, 54, 58, 0, 55, 56, 57, 0, 57, 58, 55, 0, 59, 60, 52, 0, 60, 61, 51, 0, 65, 81, 80, 2, 66, 82, 81, 2, 67, 83, 82, 2, 68, 84, 83, 2, 69, 85, 84, 2, 70, 86, 85, 2, 71, 87, 86, 2, 72, 88, 87, 2, 72, 73, 89, 2, 73, 74, 90, 2, 74, 75, 91, 2, 75, 76, 92, 2, 76, 77, 93, 2, 77, 78, 94, 2, 78, 79, 95, 2, 79, 64, 80, 2, 81, 97, 96, 2, 82, 98, 97, 2, 83, 99, 98, 2, 84, 100, 99, 2, 85, 101, 100, 2, 86, 102, 101, 2, 87, 103, 102, 2, 88, 104, 103, 2, 88, 89, 105, 2, 89, 90, 106, 2, 90, 91, 107, 2, 91, 92, 108, 2, 92, 93, 109, 2, 93, 94, 110, 2, 94, 95, 111, 2, 95, 80, 96, 2, 64, 79, 65, 2, 79, 78, 66, 2, 78, 77, 66, 2, 77, 76, 67, 2, 66, 77, 67, 2, 76, 75, 69, 2, 75, 74, 70, 2, 74, 73, 71, 2, 73, 72, 71, 2, 71, 70, 74, 2, 70, 69, 75, 2, 69, 68, 76, 2, 68, 67, 76, 2, 111, 96, 97, 2, 97, 98, 111, 2, 98, 99, 110, 2, 111, 98, 110, 2, 99, 100, 108, 2, 100, 101, 107, 2, 101, 102, 107, 2, 102, 103, 106, 2, 107, 102, 106, 2, 103, 104, 105, 2, 105, 106, 103, 2, 107, 108, 100, 2, 108, 109, 99, 2]], "arm": [[0, -22, 4, 1.53, -22, 3.7, 2.83, -22, 2.83, 3.7, -22, 1.53, 4, -22, 0, 3.7, -22, -1.53, 2.83, -22, -2.83, 1.53, -22, -3.7, 0, -22, -4, -1.53, -22, -3.7, -2.83, -22, -2.83, -3.7, -22, -1.53, -4, -22, -0, -3.7, -22, 1.53, -2.83, -22, 2.83, -1.53, -22, 3.7, 0, -14, 5.7, 1.99, -14, 5.27, 3.68, -14, 4.03, 4.8, -14, 2.18, 5.2, -14, 0, 4.8, -14, -2.18, 3.68, -14, -4.03, 1.99, -14, -5.27, 0, -14, -5.7, -1.99, -14, -5.27, -3.68, -14, -4.03, -4.8, -14, -2.18, -5.2, -14, -0, -4.8, -14, 2.18, -3.68, -14, 4.03, -1.99, -14, 5.27, 0, -7, 5.2, 2.18, -7, 4.8, 4.03, -7, 3.68, 5.27, -7, 1.99, 5.7, -7, 0, 5.27, -7, -1.99, 4.03, -7, -3.68, 2.18, -7, -4.8, 0, -7, -5.2, -2.18, -7, -4.8, -4.03, -7, -3.68, -5.27, -7, -1.99, -5.7, -7, -0, -5.27, -7, 1.99, -4.03, -7, 3.68, -2.18, -7, 4.8, 0, 2, 5, 1.91, 2, 4.62, 3.54, 2, 3.54, 4.62, 2, 1.91, 5, 2, 0, 4.62, 2, -1.91, 3.54, 2, -3.54, 1.91, 2, -4.62, 0, 2, -5, -1.91, 2, -4.62, -3.54, 2, -3.54, -4.62, 2, -1.91, -5, 2, -0, -4.62, 2, 1.91, -3.54, 2, 3.54, -1.91, 2, 4.62, 0, -16, 5.6, 2.14, -16, 5.17, 3.96, -16, 3.96, 5.17, -16, 2.14, 5.6, -16, 0, 5.17, -16, -2.14, 3.96, -16, -3.96, 2.14, -16, -5.17, 0, -16, -5.6, -2.14, -16, -5.17, -3.96, -16, -3.96, -5.17, -16, -2.14, -5.6, -16, -0, -5.17, -16, 2.14, -3.96, -16, 3.96, -2.14, -16, 5.17, 0, -13, 5.6, 2.14, -13, 5.17, 3.96, -13, 3.96, 5.17, -13, 2.14, 5.6, -13, 0, 5.17, -13, -2.14, 3.96, -13, -3.96, 2.14, -13, -5.17, 0, -13, -5.6, -2.14, -13, -5.17, -3.96, -13, -3.96, -5.17, -13, -2.14, -5.6, -13, -0, -5.17, -13, 2.14, -3.96, -13, 3.96, -2.14, -13, 5.17], [0, 17, 16, 15, 1, 18, 17, 15, 2, 19, 18, 15, 3, 20, 19, 15, 5, 20, 4, 15, 6, 21, 5, 15, 7, 22, 6, 15, 8, 23, 7, 15, 8, 25, 24, 15, 9, 26, 25, 15, 10, 27, 26, 15, 11, 28, 27, 15, 13, 28, 12, 15, 14, 29, 13, 15, 15, 30, 14, 15, 0, 31, 15, 15, 17, 32, 16, 15, 18, 33, 17, 15, 19, 34, 18, 15, 20, 35, 19, 15, 20, 37, 36, 15, 21, 38, 37, 15, 22, 39, 38, 15, 23, 40, 39, 15, 25, 40, 24, 15, 26, 41, 25, 15, 27, 42, 26, 15, 28, 43, 27, 15, 28, 45, 44, 15, 29, 46, 45, 15, 30, 47, 46, 15, 31, 32, 47, 15, 32, 49, 48, 15, 33, 50, 49, 15, 34, 51, 50, 15, 35, 52, 51, 15, 37, 52, 36, 15, 38, 53, 37, 15, 39, 54, 38, 15, 40, 55, 39, 15, 40, 57, 56, 15, 41, 58, 57, 15, 42, 59, 58, 15, 43, 60, 59, 15, 45, 60, 44, 15, 46, 61, 45, 15, 47, 62, 46, 15, 32, 63, 47, 15, 8, 4, 0, 15, 61, 63, 55, 15, 65, 80, 64, 1, 66, 81, 65, 1, 67, 82, 66, 1, 68, 83, 67, 1, 69, 84, 68, 1, 70, 85, 69, 1, 71, 86, 70, 1, 72, 87, 71, 1, 73, 88, 72, 1, 74, 89, 73, 1, 75, 90, 74, 1, 76, 91, 75, 1, 77, 92, 76, 1, 78, 93, 77, 1, 79, 94, 78, 1, 64, 95, 79, 1, 72, 68, 64, 1, 87, 91, 95, 1, 0, 1, 17, 15, 1, 2, 18, 15, 2, 3, 19, 15, 3, 4, 20, 15, 5, 21, 20, 15, 6, 22, 21, 15, 7, 23, 22, 15, 8, 24, 23, 15, 8, 9, 25, 15, 9, 10, 26, 15, 10, 11, 27, 15, 11, 12, 28, 15, 13, 29, 28, 15, 14, 30, 29, 15, 15, 31, 30, 15, 0, 16, 31, 15, 17, 33, 32, 15, 18, 34, 33, 15, 19, 35, 34, 15, 20, 36, 35, 15, 20, 21, 37, 15, 21, 22, 38, 15, 22, 23, 39, 15, 23, 24, 40, 15, 25, 41, 40, 15, 26, 42, 41, 15, 27, 43, 42, 15, 28, 44, 43, 15, 28, 29, 45, 15, 29, 30, 46, 15, 30, 31, 47, 15, 31, 16, 32, 15, 32, 33, 49, 15, 33, 34, 50, 15, 34, 35, 51, 15, 35, 36, 52, 15, 37, 53, 52, 15, 38, 54, 53, 15, 39, 55, 54, 15, 40, 56, 55, 15, 40, 41, 57, 15, 41, 42, 58, 15, 42, 43, 59, 15, 43, 44, 60, 15, 45, 61, 60, 15, 46, 62, 61, 15, 47, 63, 62, 15, 32, 48, 63, 15, 0, 15, 14, 15, 14, 13, 12, 15, 12, 11, 10, 15, 10, 9, 8, 15, 8, 7, 6, 15, 6, 5, 4, 15, 4, 3, 2, 15, 2, 1, 0, 15, 0, 14, 12, 15, 12, 10, 8, 15, 8, 6, 4, 15, 4, 2, 0, 15, 0, 12, 8, 15, 63, 48, 51, 15, 48, 49, 51, 15, 49, 50, 51, 15, 51, 52, 53, 15, 53, 54, 55, 15, 55, 56, 59, 15, 56, 57, 59, 15, 57, 58, 59, 15, 59, 60, 61, 15, 61, 62, 63, 15, 51, 53, 63, 15, 53, 55, 63, 15, 59, 61, 55, 15, 65, 81, 80, 1, 66, 82, 81, 1, 67, 83, 82, 1, 68, 84, 83, 1, 69, 85, 84, 1, 70, 86, 85, 1, 71, 87, 86, 1, 72, 88, 87, 1, 73, 89, 88, 1, 74, 90, 89, 1, 75, 91, 90, 1, 76, 92, 91, 1, 77, 93, 92, 1, 78, 94, 93, 1, 79, 95, 94, 1, 64, 80, 95, 1, 64, 79, 78, 1, 78, 77, 76, 1, 76, 75, 74, 1, 74, 73, 72, 1, 72, 71, 70, 1, 70, 69, 68, 1, 68, 67, 66, 1, 66, 65, 64, 1, 64, 78, 76, 1, 76, 74, 72, 1, 72, 70, 68, 1, 68, 66, 64, 1, 64, 76, 72, 1, 95, 80, 81, 1, 81, 82, 95, 1, 82, 83, 95, 1, 83, 84, 87, 1, 84, 85, 87, 1, 85, 86, 87, 1, 87, 88, 91, 1, 88, 89, 91, 1, 89, 90, 91, 1, 91, 92, 93, 1, 93, 94, 91, 1, 94, 95, 91, 1, 95, 83, 87, 1]], "cuff": [[0, -19, 4.4, 2.9, -19, 3.11, 4.1, -19, 0, 2.9, -19, -3.11, 0, -19, -4.4, -2.9, -19, -3.11, -4.1, -19, -0, -2.9, -19, 3.11, 0, -7, 5.9, 4.1, -7, 4.17, 5.8, -7, 0, 4.1, -7, -4.17, 0, -7, -5.9, -4.1, -7, -4.17, -5.8, -7, -0, -4.1, -7, 4.17, 0, -3, 5, 3.25, -3, 3.54, 4.6, -3, 0, 3.25, -3, -3.54, 0, -3, -5, -3.25, -3, -3.54, -4.6, -3, -0, -3.25, -3, 3.54, 0, 1, 4, 2.83, 1, 2.83, 4, 1, 0, 2.83, 1, -2.83, 0, 1, -4, -2.83, 1, -2.83, -4, 1, -0, -2.83, 1, 2.83, 0, -17, 4.9, 1.76, -17, 4.53, 3.25, -17, 3.46, 4.25, -17, 1.88, 4.6, -17, 0, 4.25, -17, -1.88, 3.25, -17, -3.46, 1.76, -17, -4.53, 0, -17, -4.9, -1.76, -17, -4.53, -3.25, -17, -3.46, -4.25, -17, -1.88, -4.6, -17, -0, -4.25, -17, 1.88, -3.25, -17, 3.46, -1.76, -17, 4.53, 0, -15.5, 4.9, 1.76, -15.5, 4.53, 3.25, -15.5, 3.46, 4.25, -15.5, 1.88, 4.6, -15.5, 0, 4.25, -15.5, -1.88, 3.25, -15.5, -3.46, 1.76, -15.5, -4.53, 0, -15.5, -4.9, -1.76, -15.5, -4.53, -3.25, -15.5, -3.46, -4.25, -15.5, -1.88, -4.6, -15.5, -0, -4.25, -15.5, 1.88, -3.25, -15.5, 3.46, -1.76, -15.5, 4.53, 0, -6, 6, 2.3, -6, 5.54, 4.24, -6, 4.24, 5.54, -6, 2.3, 6, -6, 0, 5.54, -6, -2.3, 4.24, -6, -4.24, 2.3, -6, -5.54, 0, -6, -6, -2.3, -6, -5.54, -4.24, -6, -4.24, -5.54, -6, -2.3, -6, -6, -0, -5.54, -6, 2.3, -4.24, -6, 4.24, -2.3, -6, 5.54, 0, -4, 6, 2.3, -4, 5.54, 4.24, -4, 4.24, 5.54, -4, 2.3, 6, -4, 0, 5.54, -4, -2.3, 4.24, -4, -4.24, 2.3, -4, -5.54, 0, -4, -6, -2.3, -4, -5.54, -4.24, -4, -4.24, -5.54, -4, -2.3, -6, -4, -0, -5.54, -4, 2.3, -4.24, -4, 4.24, -2.3, -4, 5.54], [1, 8, 0, 2, 2, 9, 1, 2, 2, 11, 10, 2, 3, 12, 11, 2, 5, 12, 4, 2, 6, 13, 5, 2, 6, 15, 14, 2, 7, 8, 15, 2, 8, 17, 16, 2, 9, 18, 17, 2, 11, 18, 10, 2, 12, 19, 11, 2, 12, 21, 20, 2, 13, 22, 21, 2, 15, 22, 14, 2, 8, 23, 15, 2, 17, 24, 16, 2, 18, 25, 17, 2, 18, 27, 26, 2, 19, 28, 27, 2, 21, 28, 20, 2, 22, 29, 21, 2, 22, 31, 30, 2, 23, 24, 31, 2, 2, 1, 7, 2, 27, 29, 31, 2, 33, 48, 32, 4, 34, 49, 33, 4, 35, 50, 34, 4, 36, 51, 35, 4, 37, 52, 36, 4, 38, 53, 37, 4, 39, 54, 38, 4, 40, 55, 39, 4, 41, 56, 40, 4, 42, 57, 41, 4, 43, 58, 42, 4, 44, 59, 43, 4, 45, 60, 44, 4, 46, 61, 45, 4, 47, 62, 46, 4, 32, 63, 47, 4, 34, 33, 47, 4, 61, 62, 51, 4, 65, 80, 64, 1, 66, 81, 65, 1, 67, 82, 66, 1, 68, 83, 67, 1, 69, 84, 68, 1, 70, 85, 69, 1, 71, 86, 70, 1, 72, 87, 71, 1, 73, 88, 72, 1, 74, 89, 73, 1, 75, 90, 74, 1, 76, 91, 75, 1, 77, 92, 76, 1, 78, 93, 77, 1, 79, 94, 78, 1, 64, 95, 79, 1, 72, 68, 64, 1, 87, 91, 95, 1, 1, 9, 8, 2, 2, 10, 9, 2, 2, 3, 11, 2, 3, 4, 12, 2, 5, 13, 12, 2, 6, 14, 13, 2, 6, 7, 15, 2, 7, 0, 8, 2, 8, 9, 17, 2, 9, 10, 18, 2, 11, 19, 18, 2, 12, 20, 19, 2, 12, 13, 21, 2, 13, 14, 22, 2, 15, 23, 22, 2, 8, 16, 23, 2, 17, 25, 24, 2, 18, 26, 25, 2, 18, 19, 27, 2, 19, 20, 28, 2, 21, 29, 28, 2, 22, 30, 29, 2, 22, 23, 31, 2, 23, 16, 24, 2, 0, 7, 1, 2, 7, 6, 2, 2, 6, 5, 3, 2, 5, 4, 3, 2, 3, 2, 6, 2, 31, 24, 25, 2, 25, 26, 27, 2, 27, 28, 29, 2, 29, 30, 31, 2, 31, 25, 27, 2, 33, 49, 48, 4, 34, 50, 49, 4, 35, 51, 50, 4, 36, 52, 51, 4, 37, 53, 52, 4, 38, 54, 53, 4, 39, 55, 54, 4, 40, 56, 55, 4, 41, 57, 56, 4, 42, 58, 57, 4, 43, 59, 58, 4, 44, 60, 59, 4, 45, 61, 60, 4, 46, 62, 61, 4, 47, 63, 62, 4, 32, 48, 63, 4, 32, 47, 33, 4, 47, 46, 34, 4, 46, 45, 34, 4, 45, 44, 35, 4, 34, 45, 35, 4, 44, 43, 37, 4, 43, 42, 38, 4, 42, 41, 38, 4, 41, 40, 39, 4, 38, 41, 39, 4, 38, 37, 43, 4, 37, 36, 44, 4, 36, 35, 44, 4, 63, 48, 49, 4, 49, 50, 63, 4, 50, 51, 62, 4, 63, 50, 62, 4, 51, 52, 60, 4, 52, 53, 59, 4, 53, 54, 59, 4, 54, 55, 58, 4, 59, 54, 58, 4, 55, 56, 57, 4, 57, 58, 55, 4, 59, 60, 52, 4, 60, 61, 51, 4, 65, 81, 80, 1, 66, 82, 81, 1, 67, 83, 82, 1, 68, 84, 83, 1, 69, 85, 84, 1, 70, 86, 85, 1, 71, 87, 86, 1, 72, 88, 87, 1, 73, 89, 88, 1, 74, 90, 89, 1, 75, 91, 90, 1, 76, 92, 91, 1, 77, 93, 92, 1, 78, 94, 93, 1, 79, 95, 94, 1, 64, 80, 95, 1, 64, 79, 78, 1, 78, 77, 76, 1, 76, 75, 74, 1, 74, 73, 72, 1, 72, 71, 70, 1, 70, 69, 68, 1, 68, 67, 66, 1, 66, 65, 64, 1, 64, 78, 76, 1, 76, 74, 72, 1, 72, 70, 68, 1, 68, 66, 64, 1, 64, 76, 72, 1, 95, 80, 81, 1, 81, 82, 95, 1, 82, 83, 95, 1, 83, 84, 85, 1, 85, 86, 83, 1, 86, 87, 83, 1, 87, 88, 89, 1, 89, 90, 87, 1, 90, 91, 87, 1, 91, 92, 93, 1, 93, 94, 91, 1, 94, 95, 91, 1, 95, 83, 87, 1]], "fist": [[0, -5, 3, 1.35, -5, 2.6, 2.34, -5, 1.5, 2.7, -5, 0, 2.34, -5, -1.5, 1.35, -5, -2.6, 0, -5, -3, -1.35, -5, -2.6, -2.34, -5, -1.5, -2.7, -5, -0, -2.34, -5, 1.5, -1.35, -5, 2.6, 0, -3, 4.1, 1.82, -3, 3.55, 3.15, -3, 2.05, 3.64, -3, 0, 3.15, -3, -2.05, 1.82, -3, -3.55, 0, -3, -4.1, -1.82, -3, -3.55, -3.15, -3, -2.05, -3.64, -3, -0, -3.15, -3, 2.05, -1.82, -3, 3.55, 0, 2, 4.6, 1.83, 2, 3.98, 3.16, 2, 2.3, 3.65, 2, 0, 3.16, 2, -2.3, 1.83, 2, -3.98, 0, 2, -4.6, -1.83, 2, -3.98, -3.16, 2, -2.3, -3.65, 2, -0, -3.16, 2, 2.3, -1.83, 2, 3.98, 0, 5, 3, 1.5, 5, 2.6, 2.6, 5, 1.5, 3, 5, 0, 2.6, 5, -1.5, 1.5, 5, -2.6, 0, 5, -3, -1.5, 5, -2.6, -2.6, 5, -1.5, -3, 5, -0, -2.6, 5, 1.5, -1.5, 5, 2.6, 0.6, -4.22, 3.9, 0.67, -4.22, 3.87, 0.7, -4.22, 3.8, 0.67, -4.22, 3.73, 0.6, -4.22, 3.7, 0.53, -4.22, 3.73, 0.5, -4.22, 3.8, 0.53, -4.22, 3.87, 0.6, -3, 5.22, 2.79, -3, 4.8, 3.7, -3, 3.8, 2.79, -3, 2.8, 0.6, -3, 2.38, -1.59, -3, 2.8, -2.5, -3, 3.8, -1.59, -3, 4.8, 0.6, -1.78, 3.9, 0.67, -1.78, 3.87, 0.7, -1.78, 3.8, 0.67, -1.78, 3.73, 0.6, -1.78, 3.7, 0.53, -1.78, 3.73, 0.5, -1.78, 3.8, 0.53, -1.78, 3.87, 0.6, -2.32, 3.9, 0.67, -2.32, 3.87, 0.7, -2.32, 3.8, 0.67, -2.32, 3.73, 0.6, -2.32, 3.7, 0.53, -2.32, 3.73, 0.5, -2.32, 3.8, 0.53, -2.32, 3.87, 0.6, -1.1, 5.22, 2.79, -1.1, 4.8, 3.7, -1.1, 3.8, 2.79, -1.1, 2.8, 0.6, -1.1, 2.38, -1.59, -1.1, 2.8, -2.5, -1.1, 3.8, -1.59, -1.1, 4.8, 0.6, 0.12, 3.9, 0.67, 0.12, 3.87, 0.7, 0.12, 3.8, 0.67, 0.12, 3.73, 0.6, 0.12, 3.7, 0.53, 0.12, 3.73, 0.5, 0.12, 3.8, 0.53, 0.12, 3.87, 0.6, -0.42, 3.9, 0.67, -0.42, 3.87, 0.7, -0.42, 3.8, 0.67, -0.42, 3.73, 0.6, -0.42, 3.7, 0.53, -0.42, 3.73, 0.5, -0.42, 3.8, 0.53, -0.42, 3.87, 0.6, 0.8, 5.22, 2.79, 0.8, 4.8, 3.7, 0.8, 3.8, 2.79, 0.8, 2.8, 0.6, 0.8, 2.38, -1.59, 0.8, 2.8, -2.5, 0.8, 3.8, -1.59, 0.8, 4.8, 0.6, 2.02, 3.9, 0.67, 2.02, 3.87, 0.7, 2.02, 3.8, 0.67, 2.02, 3.73, 0.6, 2.02, 3.7, 0.53, 2.02, 3.73, 0.5, 2.02, 3.8, 0.53, 2.02, 3.87, 0.6, 1.48, 3.9, 0.67, 1.48, 3.87, 0.7, 1.48, 3.8, 0.67, 1.48, 3.73, 0.6, 1.48, 3.7, 0.53, 1.48, 3.73, 0.5, 1.48, 3.8, 0.53, 1.48, 3.87, 0.6, 2.7, 5.22, 2.79, 2.7, 4.8, 3.7, 2.7, 3.8, 2.79, 2.7, 2.8, 0.6, 2.7, 2.38, -1.59, 2.7, 2.8, -2.5, 2.7, 3.8, -1.59, 2.7, 4.8, 0.6, 3.92, 3.9, 0.67, 3.92, 3.87, 0.7, 3.92, 3.8, 0.67, 3.92, 3.73, 0.6, 3.92, 3.7, 0.53, 3.92, 3.73, 0.5, 3.92, 3.8, 0.53, 3.92, 3.87], [0, 13, 12, 1, 1, 14, 13, 1, 2, 15, 14, 1, 4, 15, 3, 1, 5, 16, 4, 1, 6, 17, 5, 1, 6, 19, 18, 1, 7, 20, 19, 1, 8, 21, 20, 1, 10, 21, 9, 1, 11, 22, 10, 1, 0, 23, 11, 1, 12, 25, 24, 1, 13, 26, 25, 1, 14, 27, 26, 1, 16, 27, 15, 1, 17, 28, 16, 1, 18, 29, 17, 1, 18, 31, 30, 1, 19, 32, 31, 1, 20, 33, 32, 1, 22, 33, 21, 1, 23, 34, 22, 1, 12, 35, 23, 1, 25, 36, 24, 1, 26, 37, 25, 1, 27, 38, 26, 1, 27, 40, 39, 1, 28, 41, 40, 1, 29, 42, 41, 1, 31, 42, 30, 1, 32, 43, 31, 1, 33, 44, 32, 1, 33, 46, 45, 1, 34, 47, 46, 1, 35, 36, 47, 1, 2, 1, 11, 1, 43, 45, 47, 1, 49, 56, 48, 1, 50, 57, 49, 1, 50, 59, 58, 1, 51, 60, 59, 1, 53, 60, 52, 1, 54, 61, 53, 1, 54, 63, 62, 1, 55, 56, 63, 1, 56, 65, 64, 1, 57, 66, 65, 1, 59, 66, 58, 1, 60, 67, 59, 1, 60, 69, 68, 1, 61, 70, 69, 1, 63, 70, 62, 1, 56, 71, 63, 1, 49, 48, 52, 1, 71, 65, 67, 1, 73, 80, 72, 1, 74, 81, 73, 1, 74, 83, 82, 1, 75, 84, 83, 1, 77, 84, 76, 1, 78, 85, 77, 1, 78, 87, 86, 1, 79, 80, 87, 1, 80, 89, 88, 1, 81, 90, 89, 1, 83, 90, 82, 1, 84, 91, 83, 1, 84, 93, 92, 1, 85, 94, 93, 1, 87, 94, 86, 1, 80, 95, 87, 1, 73, 72, 76, 1, 95, 89, 91, 1, 97, 104, 96, 1, 98, 105, 97, 1, 98, 107, 106, 1, 99, 108, 107, 1, 101, 108, 100, 1, 102, 109, 101, 1, 102, 111, 110, 1, 103, 104, 111, 1, 104, 113, 112, 1, 105, 114, 113, 1, 107, 114, 106, 1, 108, 115, 107, 1, 108, 117, 116, 1, 109, 118, 117, 1, 111, 118, 110, 1, 104, 119, 111, 1, 97, 96, 100, 1, 119, 113, 115, 1, 121, 128, 120, 1, 122, 129, 121, 1, 122, 131, 130, 1, 123, 132, 131, 1, 125, 132, 124, 1, 126, 133, 125, 1, 126, 135, 134, 1, 127, 128, 135, 1, 128, 137, 136, 1, 129, 138, 137, 1, 131, 138, 130, 1, 132, 139, 131, 1, 132, 141, 140, 1, 133, 142, 141, 1, 135, 142, 134, 1, 128, 143, 135, 1, 121, 120, 124, 1, 143, 137, 139, 1, 0, 1, 13, 1, 1, 2, 14, 1, 2, 3, 15, 1, 4, 16, 15, 1, 5, 17, 16, 1, 6, 18, 17, 1, 6, 7, 19, 1, 7, 8, 20, 1, 8, 9, 21, 1, 10, 22, 21, 1, 11, 23, 22, 1, 0, 12, 23, 1, 12, 13, 25, 1, 13, 14, 26, 1, 14, 15, 27, 1, 16, 28, 27, 1, 17, 29, 28, 1, 18, 30, 29, 1, 18, 19, 31, 1, 19, 20, 32, 1, 20, 21, 33, 1, 22, 34, 33, 1, 23, 35, 34, 1, 12, 24, 35, 1, 25, 37, 36, 1, 26, 38, 37, 1, 27, 39, 38, 1, 27, 28, 40, 1, 28, 29, 41, 1, 29, 30, 42, 1, 31, 43, 42, 1, 32, 44, 43, 1, 33, 45, 44, 1, 33, 34, 46, 1, 34, 35, 47, 1, 35, 24, 36, 1, 0, 11, 1, 1, 11, 10, 2, 1, 10, 9, 3, 1, 9, 8, 4, 1, 8, 7, 5, 1, 7, 6, 5, 1, 5, 4, 8, 1, 4, 3, 9, 1, 3, 2, 10, 1, 47, 36, 37, 1, 37, 38, 39, 1, 39, 40, 41, 1, 41, 42, 43, 1, 43, 44, 45, 1, 45, 46, 47, 1, 47, 37, 43, 1, 37, 39, 43, 1, 39, 41, 43, 1, 49, 57, 56, 1, 50, 58, 57, 1, 50, 51, 59, 1, 51, 52, 60, 1, 53, 61, 60, 1, 54, 62, 61, 1, 54, 55, 63, 1, 55, 48, 56, 1, 56, 57, 65, 1, 57, 58, 66, 1, 59, 67, 66, 1, 60, 68, 67, 1, 60, 61, 69, 1, 61, 62, 70, 1, 63, 71, 70, 1, 56, 64, 71, 1, 48, 55, 52, 1, 55, 54, 52, 1, 54, 53, 52, 1, 52, 51, 50, 1, 50, 49, 52, 1, 71, 64, 65, 1, 65, 66, 67, 1, 67, 68, 71, 1, 68, 69, 71, 1, 69, 70, 71, 1, 73, 81, 80, 1, 74, 82, 81, 1, 74, 75, 83, 1, 75, 76, 84, 1, 77, 85, 84, 1, 78, 86, 85, 1, 78, 79, 87, 1, 79, 72, 80, 1, 80, 81, 89, 1, 81, 82, 90, 1, 83, 91, 90, 1, 84, 92, 91, 1, 84, 85, 93, 1, 85, 86, 94, 1, 87, 95, 94, 1, 80, 88, 95, 1, 72, 79, 76, 1, 79, 78, 76, 1, 78, 77, 76, 1, 76, 75, 74, 1, 74, 73, 76, 1, 95, 88, 89, 1, 89, 90, 91, 1, 91, 92, 95, 1, 92, 93, 95, 1, 93, 94, 95, 1, 97, 105, 104, 1, 98, 106, 105, 1, 98, 99, 107, 1, 99, 100, 108, 1, 101, 109, 108, 1, 102, 110, 109, 1, 102, 103, 111, 1, 103, 96, 104, 1, 104, 105, 113, 1, 105, 106, 114, 1, 107, 115, 114, 1, 108, 116, 115, 1, 108, 109, 117, 1, 109, 110, 118, 1, 111, 119, 118, 1, 104, 112, 119, 1, 96, 103, 100, 1, 103, 102, 100, 1, 102, 101, 100, 1, 100, 99, 98, 1, 98, 97, 100, 1, 119, 112, 113, 1, 113, 114, 115, 1, 115, 116, 119, 1, 116, 117, 119, 1, 117, 118, 119, 1, 121, 129, 128, 1, 122, 130, 129, 1, 122, 123, 131, 1, 123, 124, 132, 1, 125, 133, 132, 1, 126, 134, 133, 1, 126, 127, 135, 1, 127, 120, 128, 1, 128, 129, 137, 1, 129, 130, 138, 1, 131, 139, 138, 1, 132, 140, 139, 1, 132, 133, 141, 1, 133, 134, 142, 1, 135, 143, 142, 1, 128, 136, 143, 1, 120, 127, 124, 1, 127, 126, 124, 1, 126, 125, 124, 1, 124, 123, 122, 1, 122, 121, 124, 1, 143, 136, 137, 1, 137, 138, 139, 1, 139, 140, 143, 1, 140, 141, 143, 1, 141, 142, 143, 1]], "pad0": [[0, -6, 8, 2.5, -6, 7.52, 4.69, -6, 6.13, 6.32, -6, 4, 7.19, -6, 1.39, 7.19, -6, -1.39, 6.32, -6, -4, 4.69, -6, -6.13, 2.5, -6, -7.52, 0, -6, -8, -2.5, -6, -7.52, -4.69, -6, -6.13, -6.32, -6, -4, -7.19, -6, -1.39, -7.19, -6, 1.39, -6.32, -6, 4, -4.69, -6, 6.13, -2.5, -6, 7.52, 0, -2, 8.6, 2.72, -2, 8.08, 5.11, -2, 6.59, 6.88, -2, 4.3, 7.83, -2, 1.49, 7.83, -2, -1.49, 6.88, -2, -4.3, 5.11, -2, -6.59, 2.72, -2, -8.08, 0, -2, -8.6, -2.72, -2, -8.08, -5.11, -2, -6.59, -6.88, -2, -4.3, -7.83, -2, -1.49, -7.83, -2, 1.49, -6.88, -2, 4.3, -5.11, -2, 6.59, -2.72, -2, 8.08, 0, 1, 8.7, 2.69, 1, 8.18, 5.06, 1, 6.66, 6.82, 1, 4.35, 7.75, 1, 1.51, 7.75, 1, -1.51, 6.82, 1, -4.35, 5.06, 1, -6.66, 2.69, 1, -8.18, 0, 1, -8.7, -2.69, 1, -8.18, -5.06, 1, -6.66, -6.82, 1, -4.35, -7.75, 1, -1.51, -7.75, 1, 1.51, -6.82, 1, 4.35, -5.06, 1, 6.66, -2.69, 1, 8.18, 0, 4, 7.8, 2.17, 4, 7.33, 4.08, 4, 5.98, 5.5, 4, 3.9, 6.25, 4, 1.35, 6.25, 4, -1.35, 5.5, 4, -3.9, 4.08, 4, -5.98, 2.17, 4, -7.33, 0, 4, -7.8, -2.17, 4, -7.33, -4.08, 4, -5.98, -5.5, 4, -3.9, -6.25, 4, -1.35, -6.25, 4, 1.35, -5.5, 4, 3.9, -4.08, 4, 5.98, -2.17, 4, 7.33, 0, 6, 6, 1.7, 6, 5.64, 3.19, 6, 4.6, 4.3, 6, 3, 4.89, 6, 1.04, 4.89, 6, -1.04, 4.3, 6, -3, 3.19, 6, -4.6, 1.7, 6, -5.64, 0, 6, -6, -1.7, 6, -5.64, -3.19, 6, -4.6, -4.3, 6, -3, -4.89, 6, -1.04, -4.89, 6, 1.04, -4.3, 6, 3, -3.19, 6, 4.6, -1.7, 6, 5.64, 0, 7.8, 3, 1.03, 7.8, 2.82, 1.93, 7.8, 2.3, 2.6, 7.8, 1.5, 2.95, 7.8, 0.52, 2.95, 7.8, -0.52, 2.6, 7.8, -1.5, 1.93, 7.8, -2.3, 1.03, 7.8, -2.82, 0, 7.8, -3, -1.03, 7.8, -2.82, -1.93, 7.8, -2.3, -2.6, 7.8, -1.5, -2.95, 7.8, -0.52, -2.95, 7.8, 0.52, -2.6, 7.8, 1.5, -1.93, 7.8, 2.3, -1.03, 7.8, 2.82, 0, 8.3, 1, 0.34, 8.3, 0.94, 0.64, 8.3, 0.77, 0.87, 8.3, 0.5, 0.98, 8.3, 0.17, 0.98, 8.3, -0.17, 0.87, 8.3, -0.5, 0.64, 8.3, -0.77, 0.34, 8.3, -0.94, 0, 8.3, -1, -0.34, 8.3, -0.94, -0.64, 8.3, -0.77, -0.87, 8.3, -0.5, -0.98, 8.3, -0.17, -0.98, 8.3, 0.17, -0.87, 8.3, 0.5, -0.64, 8.3, 0.77, -0.34, 8.3, 0.94, 0, -6, 8.45, 2.99, -6, 7.81, 5.52, -6, 5.98, 7.22, -6, 3.23, 7.81, -6, 0, 7.22, -6, -3.23, 5.52, -6, -5.98, 2.99, -6, -7.81, 0, -6, -8.45, -2.99, -6, -7.81, -5.52, -6, -5.98, -7.22, -6, -3.23, -7.81, -6, -0, -7.22, -6, 3.23, -5.52, -6, 5.98, -2.99, -6, 7.81, 0, -4.64, 8.45, 2.99, -4.64, 7.81, 5.52, -4.64, 5.98, 7.22, -4.64, 3.23, 7.81, -4.64, 0, 7.22, -4.64, -3.23, 5.52, -4.64, -5.98, 2.99, -4.64, -7.81, 0, -4.64, -8.45, -2.99, -4.64, -7.81, -5.52, -4.64, -5.98, -7.22, -4.64, -3.23, -7.81, -4.64, -0, -7.22, -4.64, 3.23, -5.52, -4.64, 5.98, -2.99, -4.64, 7.81, -4.09, -4.69, -7.15, -4, -4.69, -7.2, -4, -4.69, -7.3, -4.09, -4.69, -7.35, -4.17, -4.69, -7.3, -4.17, -4.69, -7.2, -4.09, -4, -6.4, -3.49, -4, -6.82, -3.49, -4, -7.68, -4.09, -4, -8.1, -4.69, -4, -7.68, -4.69, -4, -6.82, -4.09, -3.31, -7.15, -4, -3.31, -7.2, -4, -3.31, -7.3, -4.09, -3.31, -7.35, -4.17, -3.31, -7.3, -4.17, -3.31, -7.2, 0, -4.69, -8.4, 0.09, -4.69, -8.45, 0.09, -4.69, -8.55, 0, -4.69, -8.6, -0.09, -4.69, -8.55, -0.09, -4.69, -8.45, 0, -4, -7.65, 0.6, -4, -8.07, 0.6, -4, -8.93, 0, -4, -9.35, -0.6, -4, -8.93, -0.6, -4, -8.07, 0, -3.31, -8.4, 0.09, -3.31, -8.45, 0.09, -3.31, -8.55, 0, -3.31, -8.6, -0.09, -3.31, -8.55, -0.09, -3.31, -8.45, 4.09, -4.69, -7.15, 4.17, -4.69, -7.2, 4.17, -4.69, -7.3, 4.09, -4.69, -7.35, 4, -4.69, -7.3, 4, -4.69, -7.2, 4.09, -4, -6.4, 4.69, -4, -6.82, 4.69, -4, -7.68, 4.09, -4, -8.1, 3.49, -4, -7.68, 3.49, -4, -6.82, 4.09, -3.31, -7.15, 4.17, -3.31, -7.2, 4.17, -3.31, -7.3, 4.09, -3.31, -7.35, 4, -3.31, -7.3, 4, -3.31, -7.2, 0, -2.4, -8.5, 0.1, -2.4, -8.6, 0, -2.4, -8.7, -0.1, -2.4, -8.6, 0, 1, -7.6, 2.4, 1, -8.6, 0, 1, -9.6, -2.4, 1, -8.6, 0, 4.4, -8.5, 0.1, 4.4, -8.6, 0, 4.4, -8.7, -0.1, 4.4, -8.6, -4.09, -4.69, 7.35, -4, -4.69, 7.3, -4, -4.69, 7.2, -4.09, -4.69, 7.15, -4.17, -4.69, 7.2, -4.17, -4.69, 7.3, -4.09, -4, 8.1, -3.49, -4, 7.68, -3.49, -4, 6.82, -4.09, -4, 6.4, -4.69, -4, 6.82, -4.69, -4, 7.68, -4.09, -3.31, 7.35, -4, -3.31, 7.3, -4, -3.31, 7.2, -4.09, -3.31, 7.15, -4.17, -3.31, 7.2, -4.17, -3.31, 7.3, 0, -4.69, 8.6, 0.09, -4.69, 8.55, 0.09, -4.69, 8.45, 0, -4.69, 8.4, -0.09, -4.69, 8.45, -0.09, -4.69, 8.55, 0, -4, 9.35, 0.6, -4, 8.93, 0.6, -4, 8.07, 0, -4, 7.65, -0.6, -4, 8.07, -0.6, -4, 8.93, 0, -3.31, 8.6, 0.09, -3.31, 8.55, 0.09, -3.31, 8.45, 0, -3.31, 8.4, -0.09, -3.31, 8.45, -0.09, -3.31, 8.55, 4.09, -4.69, 7.35, 4.17, -4.69, 7.3, 4.17, -4.69, 7.2, 4.09, -4.69, 7.15, 4, -4.69, 7.2, 4, -4.69, 7.3, 4.09, -4, 8.1, 4.69, -4, 7.68, 4.69, -4, 6.82, 4.09, -4, 6.4, 3.49, -4, 6.82, 3.49, -4, 7.68, 4.09, -3.31, 7.35, 4.17, -3.31, 7.3, 4.17, -3.31, 7.2, 4.09, -3.31, 7.15, 4, -3.31, 7.2, 4, -3.31, 7.3, 0, -2.4, 8.7, 0.1, -2.4, 8.6, 0, -2.4, 8.5, -0.1, -2.4, 8.6, 0, 1, 9.6, 2.4, 1, 8.6, 0, 1, 7.6, -2.4, 1, 8.6, 0, 4.4, 8.7, 0.1, 4.4, 8.6, 0, 4.4, 8.5, -0.1, 4.4, 8.6, 0, -10, 7.1, 2.53, -10, 6.4, 4.57, -10, 4.43, 5.69, -10, 1.58, 5.69, -10, -1.58, 4.57, -10, -4.43, 2.53, -10, -6.4, 0, -10, -7.1, -2.53, -10, -6.4, -4.57, -10, -4.43, -5.69, -10, -1.58, -5.69, -10, 1.58, -4.57, -10, 4.43, -2.53, -10, 6.4, 0, -8, 8.1, 3.04, -8, 7.3, 5.48, -8, 5.05, 6.83, -8, 1.8, 6.83, -8, -1.8, 5.48, -8, -5.05, 3.04, -8, -7.3, 0, -8, -8.1, -3.04, -8, -7.3, -5.48, -8, -5.05, -6.83, -8, -1.8, -6.83, -8, 1.8, -5.48, -8, 5.05, -3.04, -8, 7.3, 0, -5, 8.25, 3.17, -5, 7.43, 5.71, -5, 5.14, 7.12, -5, 1.84, 7.12, -5, -1.84, 5.71, -5, -5.14, 3.17, -5, -7.43, 0, -5, -8.25, -3.17, -5, -7.43, -5.71, -5, -5.14, -7.12, -5, -1.84, -7.12, -5, 1.84, -5.71, -5, 5.14, -3.17, -5, 7.43, 0, -10, 7.5, 2.51, -10, 6.93, 4.65, -10, 5.3, 6.07, -10, 2.87, 6.57, -10, 0, 6.07, -10, -2.87, 4.65, -10, -5.3, 2.51, -10, -6.93, 0, -10, -7.5, -2.51, -10, -6.93, -4.65, -10, -5.3, -6.07, -10, -2.87, -6.57, -10, -0, -6.07, -10, 2.87, -4.65, -10, 5.3, -2.51, -10, 6.93, 0, -9.15, 7.5, 2.51, -9.15, 6.93, 4.65, -9.15, 5.3, 6.07, -9.15, 2.87, 6.57, -9.15, 0, 6.07, -9.15, -2.87, 4.65, -9.15, -5.3, 2.51, -9.15, -6.93, 0, -9.15, -7.5, -2.51, -9.15, -6.93, -4.65, -9.15, -5.3, -6.07, -9.15, -2.87, -6.57, -9.15, -0, -6.07, -9.15, 2.87, -4.65, -9.15, 5.3, -2.51, -9.15, 6.93], [0, 19, 18, 2, 1, 20, 19, 2, 2, 21, 20, 2, 3, 22, 21, 2, 5, 22, 4, 2, 6, 23, 5, 2, 7, 24, 6, 2, 8, 25, 7, 2, 9, 26, 8, 2, 9, 28, 27, 2, 10, 29, 28, 2, 11, 30, 29, 2, 12, 31, 30, 2, 14, 31, 13, 2, 15, 32, 14, 2, 16, 33, 15, 2, 17, 34, 16, 2, 0, 35, 17, 2, 18, 37, 36, 2, 19, 38, 37, 2, 20, 39, 38, 2, 21, 40, 39, 2, 23, 40, 22, 2, 24, 41, 23, 2, 25, 42, 24, 2, 26, 43, 25, 2, 27, 44, 26, 2, 27, 46, 45, 2, 28, 47, 46, 2, 29, 48, 47, 2, 30, 49, 48, 2, 32, 49, 31, 2, 33, 50, 32, 2, 34, 51, 33, 2, 35, 52, 34, 2, 18, 53, 35, 2, 36, 55, 54, 2, 37, 56, 55, 2, 38, 57, 56, 2, 39, 58, 57, 2, 40, 59, 58, 2, 42, 59, 41, 2, 43, 60, 42, 2, 44, 61, 43, 2, 45, 62, 44, 2, 45, 64, 63, 2, 46, 65, 64, 2, 47, 66, 65, 2, 48, 67, 66, 2, 49, 68, 67, 2, 51, 68, 50, 2, 52, 69, 51, 2, 53, 70, 52, 2, 36, 71, 53, 2, 55, 72, 54, 2, 56, 73, 55, 2, 57, 74, 56, 2, 58, 75, 57, 2, 59, 76, 58, 2, 59, 78, 77, 2, 60, 79, 78, 2, 61, 80, 79, 2, 62, 81, 80, 2, 64, 81, 63, 2, 65, 82, 64, 2, 66, 83, 65, 2, 67, 84, 66, 2, 68, 85, 67, 2, 68, 87, 86, 2, 69, 88, 87, 2, 70, 89, 88, 2, 71, 72, 89, 2, 73, 90, 72, 2, 74, 91, 73, 2, 75, 92, 74, 2, 76, 93, 75, 2, 76, 95, 94, 2, 77, 96, 95, 2, 78, 97, 96, 2, 79, 98, 97, 2, 80, 99, 98, 2, 82, 99, 81, 2, 83, 100, 82, 2, 84, 101, 83, 2, 85, 102, 84, 2, 85, 104, 103, 2, 86, 105, 104, 2, 87, 106, 105, 2, 88, 107, 106, 2, 89, 90, 107, 2, 91, 108, 90, 2, 92, 109, 91, 2, 93, 110, 92, 2, 94, 111, 93, 2, 95, 112, 94, 2, 96, 113, 95, 2, 97, 114, 96, 2, 98, 115, 97, 2, 99, 116, 98, 2, 100, 117, 99, 2, 101, 118, 100, 2, 102, 119, 101, 2, 103, 120, 102, 2, 104, 121, 103, 2, 105, 122, 104, 2, 106, 123, 105, 2, 107, 124, 106, 2, 90, 125, 107, 2, 2, 1, 17, 2, 123, 125, 111, 2, 127, 142, 126, 4, 128, 143, 127, 4, 129, 144, 128, 4, 130, 145, 129, 4, 131, 146, 130, 4, 132, 147, 131, 4, 133, 148, 132, 4, 134, 149, 133, 4, 135, 150, 134, 4, 136, 151, 135, 4, 137, 152, 136, 4, 138, 153, 137, 4, 139, 154, 138, 4, 140, 155, 139, 4, 141, 156, 140, 4, 126, 157, 141, 4, 128, 127, 141, 4, 155, 156, 145, 4, 158, 165, 164, 4, 160, 165, 159, 4, 161, 166, 160, 4, 161, 168, 167, 4, 163, 168, 162, 4, 158, 169, 163, 4, 165, 170, 164, 4, 166, 171, 165, 4, 166, 173, 172, 4, 168, 173, 167, 4, 169, 174, 168, 4, 169, 170, 175, 4, 160, 159, 158, 4, 173, 174, 175, 4, 176, 183, 182, 4, 178, 183, 177, 4, 179, 184, 178, 4, 179, 186, 185, 4, 181, 186, 180, 4, 176, 187, 181, 4, 183, 188, 182, 4, 184, 189, 183, 4, 184, 191, 190, 4, 186, 191, 185, 4, 187, 192, 186, 4, 187, 188, 193, 4, 178, 177, 176, 4, 192, 193, 189, 4, 194, 201, 200, 4, 196, 201, 195, 4, 197, 202, 196, 4, 197, 204, 203, 4, 199, 204, 198, 4, 194, 205, 199, 4, 201, 206, 200, 4, 202, 207, 201, 4, 202, 209, 208, 4, 204, 209, 203, 4, 205, 210, 204, 4, 205, 206, 211, 4, 196, 195, 194, 4, 209, 210, 211, 4, 213, 216, 212, 4, 213, 218, 217, 4, 215, 218, 214, 4, 215, 216, 219, 4, 216, 221, 220, 4, 218, 221, 217, 4, 218, 223, 222, 4, 216, 223, 219, 4, 214, 212, 215, 4, 220, 222, 223, 4, 224, 231, 230, 4, 226, 231, 225, 4, 227, 232, 226, 4, 227, 234, 233, 4, 229, 234, 228, 4, 224, 235, 229, 4, 231, 236, 230, 4, 232, 237, 231, 4, 232, 239, 238, 4, 234, 239, 233, 4, 235, 240, 234, 4, 235, 236, 241, 4, 226, 225, 224, 4, 239, 240, 241, 4, 242, 249, 248, 4, 244, 249, 243, 4, 245, 250, 244, 4, 245, 252, 251, 4, 247, 252, 246, 4, 242, 253, 247, 4, 249, 254, 248, 4, 250, 255, 249, 4, 250, 257, 256, 4, 252, 257, 251, 4, 253, 258, 252, 4, 253, 254, 259, 4, 244, 243, 242, 4, 258, 259, 255, 4, 260, 267, 266, 4, 262, 267, 261, 4, 263, 268, 262, 4, 263, 270, 269, 4, 265, 270, 264, 4, 260, 271, 265, 4, 267, 272, 266, 4, 268, 273, 267, 4, 268, 275, 274, 4, 270, 275, 269, 4, 271, 276, 270, 4, 271, 272, 277, 4, 262, 261, 260, 4, 275, 276, 277, 4, 279, 282, 278, 4, 279, 284, 283, 4, 281, 284, 280, 4, 281, 282, 285, 4, 282, 287, 286, 4, 284, 287, 283, 4, 284, 289, 288, 4, 282, 289, 285, 4, 280, 278, 281, 4, 286, 288, 289, 4, 290, 305, 304, 2, 291, 306, 305, 2, 292, 307, 306, 2, 293, 308, 307, 2, 295, 308, 294, 2, 296, 309, 295, 2, 297, 310, 296, 2, 297, 312, 311, 2, 298, 313, 312, 2, 299, 314, 313, 2, 300, 315, 314, 2, 302, 315, 301, 2, 303, 316, 302, 2, 290, 317, 303, 2, 305, 318, 304, 2, 306, 319, 305, 2, 307, 320, 306, 2, 308, 321, 307, 2, 308, 323, 322, 2, 309, 324, 323, 2, 310, 325, 324, 2, 312, 325, 311, 2, 313, 326, 312, 2, 314, 327, 313, 2, 315, 328, 314, 2, 315, 330, 329, 2, 316, 331, 330, 2, 317, 318, 331, 2, 292, 291, 302, 2, 329, 330, 321, 2, 333, 348, 332, 1, 334, 349, 333, 1, 335, 350, 334, 1, 336, 351, 335, 1, 337, 352, 336, 1, 338, 353, 337, 1, 339, 354, 338, 1, 340, 355, 339, 1, 341, 356, 340, 1, 342, 357, 341, 1, 343, 358, 342, 1, 344, 359, 343, 1, 345, 360, 344, 1, 346, 361, 345, 1, 347, 362, 346, 1, 332, 363, 347, 1, 334, 333, 347, 1, 361, 362, 351, 1, 0, 1, 19, 2, 1, 2, 20, 2, 2, 3, 21, 2, 3, 4, 22, 2, 5, 23, 22, 2, 6, 24, 23, 2, 7, 25, 24, 2, 8, 26, 25, 2, 9, 27, 26, 2, 9, 10, 28, 2, 10, 11, 29, 2, 11, 12, 30, 2, 12, 13, 31, 2, 14, 32, 31, 2, 15, 33, 32, 2, 16, 34, 33, 2, 17, 35, 34, 2, 0, 18, 35, 2, 18, 19, 37, 2, 19, 20, 38, 2, 20, 21, 39, 2, 21, 22, 40, 2, 23, 41, 40, 2, 24, 42, 41, 2, 25, 43, 42, 2, 26, 44, 43, 2, 27, 45, 44, 2, 27, 28, 46, 2, 28, 29, 47, 2, 29, 30, 48, 2, 30, 31, 49, 2, 32, 50, 49, 2, 33, 51, 50, 2, 34, 52, 51, 2, 35, 53, 52, 2, 18, 36, 53, 2, 36, 37, 55, 2, 37, 38, 56, 2, 38, 39, 57, 2, 39, 40, 58, 2, 40, 41, 59, 2, 42, 60, 59, 2, 43, 61, 60, 2, 44, 62, 61, 2, 45, 63, 62, 2, 45, 46, 64, 2, 46, 47, 65, 2, 47, 48, 66, 2, 48, 49, 67, 2, 49, 50, 68, 2, 51, 69, 68, 2, 52, 70, 69, 2, 53, 71, 70, 2, 36, 54, 71, 2, 55, 73, 72, 2, 56, 74, 73, 2, 57, 75, 74, 2, 58, 76, 75, 2, 59, 77, 76, 2, 59, 60, 78, 2, 60, 61, 79, 2, 61, 62, 80, 2, 62, 63, 81, 2, 64, 82, 81, 2, 65, 83, 82, 2, 66, 84, 83, 2, 67, 85, 84, 2, 68, 86, 85, 2, 68, 69, 87, 2, 69, 70, 88, 2, 70, 71, 89, 2, 71, 54, 72, 2, 73, 91, 90, 2, 74, 92, 91, 2, 75, 93, 92, 2, 76, 94, 93, 2, 76, 77, 95, 2, 77, 78, 96, 2, 78, 79, 97, 2, 79, 80, 98, 2, 80, 81, 99, 2, 82, 100, 99, 2, 83, 101, 100, 2, 84, 102, 101, 2, 85, 103, 102, 2, 85, 86, 104, 2, 86, 87, 105, 2, 87, 88, 106, 2, 88, 89, 107, 2, 89, 72, 90, 2, 91, 109, 108, 2, 92, 110, 109, 2, 93, 111, 110, 2, 94, 112, 111, 2, 95, 113, 112, 2, 96, 114, 113, 2, 97, 115, 114, 2, 98, 116, 115, 2, 99, 117, 116, 2, 100, 118, 117, 2, 101, 119, 118, 2, 102, 120, 119, 2, 103, 121, 120, 2, 104, 122, 121, 2, 105, 123, 122, 2, 106, 124, 123, 2, 107, 125, 124, 2, 90, 108, 125, 2, 0, 17, 1, 2, 17, 16, 2, 2, 16, 15, 2, 2, 15, 14, 3, 2, 2, 15, 3, 2, 14, 13, 5, 2, 13, 12, 6, 2, 12, 11, 6, 2, 11, 10, 7, 2, 6, 11, 7, 2, 10, 9, 8, 2, 8, 7, 10, 2, 6, 5, 13, 2, 5, 4, 14, 2, 4, 3, 14, 2, 125, 108, 109, 2, 109, 110, 111, 2, 111, 112, 113, 2, 113, 114, 115, 2, 115, 116, 117, 2, 117, 118, 119, 2, 119, 120, 121, 2, 121, 122, 123, 2, 123, 124, 125, 2, 125, 109, 111, 2, 111, 113, 115, 2, 115, 117, 111, 2, 117, 119, 111, 2, 119, 121, 111, 2, 121, 123, 111, 2, 127, 143, 142, 4, 128, 144, 143, 4, 129, 145, 144, 4, 130, 146, 145, 4, 131, 147, 146, 4, 132, 148, 147, 4, 133, 149, 148, 4, 134, 150, 149, 4, 135, 151, 150, 4, 136, 152, 151, 4, 137, 153, 152, 4, 138, 154, 153, 4, 139, 155, 154, 4, 140, 156, 155, 4, 141, 157, 156, 4, 126, 142, 157, 4, 126, 141, 127, 4, 141, 140, 128, 4, 140, 139, 129, 4, 139, 138, 130, 4, 138, 137, 131, 4, 137, 136, 132, 4, 136, 135, 132, 4, 135, 134, 133, 4, 132, 135, 133, 4, 132, 131, 137, 4, 131, 130, 138, 4, 130, 129, 139, 4, 129, 128, 140, 4, 157, 142, 143, 4, 143, 144, 157, 4, 144, 145, 156, 4, 157, 144, 156, 4, 145, 146, 154, 4, 146, 147, 153, 4, 147, 148, 153, 4, 148, 149, 152, 4, 153, 148, 152, 4, 149, 150, 151, 4, 151, 152, 149, 4, 153, 154, 146, 4, 154, 155, 145, 4, 158, 159, 165, 4, 160, 166, 165, 4, 161, 167, 166, 4, 161, 162, 168, 4, 163, 169, 168, 4, 158, 164, 169, 4, 165, 171, 170, 4, 166, 172, 171, 4, 166, 167, 173, 4, 168, 174, 173, 4, 169, 175, 174, 4, 169, 164, 170, 4, 158, 163, 162, 4, 162, 161, 158, 4, 161, 160, 158, 4, 175, 170, 173, 4, 170, 171, 173, 4, 171, 172, 173, 4, 176, 177, 183, 4, 178, 184, 183, 4, 179, 185, 184, 4, 179, 180, 186, 4, 181, 187, 186, 4, 176, 182, 187, 4, 183, 189, 188, 4, 184, 190, 189, 4, 184, 185, 191, 4, 186, 192, 191, 4, 187, 193, 192, 4, 187, 182, 188, 4, 176, 181, 178, 4, 181, 180, 178, 4, 180, 179, 178, 4, 193, 188, 189, 4, 189, 190, 191, 4, 191, 192, 189, 4, 194, 195, 201, 4, 196, 202, 201, 4, 197, 203, 202, 4, 197, 198, 204, 4, 199, 205, 204, 4, 194, 200, 205, 4, 201, 207, 206, 4, 202, 208, 207, 4, 202, 203, 209, 4, 204, 210, 209, 4, 205, 211, 210, 4, 205, 200, 206, 4, 194, 199, 198, 4, 198, 197, 194, 4, 197, 196, 194, 4, 211, 206, 209, 4, 206, 207, 209, 4, 207, 208, 209, 4, 213, 217, 216, 4, 213, 214, 218, 4, 215, 219, 218, 4, 215, 212, 216, 4, 216, 217, 221, 4, 218, 222, 221, 4, 218, 219, 223, 4, 216, 220, 223, 4, 214, 213, 212, 4, 220, 221, 222, 4, 224, 225, 231, 4, 226, 232, 231, 4, 227, 233, 232, 4, 227, 228, 234, 4, 229, 235, 234, 4, 224, 230, 235, 4, 231, 237, 236, 4, 232, 238, 237, 4, 232, 233, 239, 4, 234, 240, 239, 4, 235, 241, 240, 4, 235, 230, 236, 4, 224, 229, 228, 4, 228, 227, 224, 4, 227, 226, 224, 4, 241, 236, 239, 4, 236, 237, 239, 4, 237, 238, 239, 4, 242, 243, 249, 4, 244, 250, 249, 4, 245, 251, 250, 4, 245, 246, 252, 4, 247, 253, 252, 4, 242, 248, 253, 4, 249, 255, 254, 4, 250, 256, 255, 4, 250, 251, 257, 4, 252, 258, 257, 4, 253, 259, 258, 4, 253, 248, 254, 4, 242, 247, 244, 4, 247, 246, 244, 4, 246, 245, 244, 4, 259, 254, 255, 4, 255, 256, 257, 4, 257, 258, 255, 4, 260, 261, 267, 4, 262, 268, 267, 4, 263, 269, 268, 4, 263, 264, 270, 4, 265, 271, 270, 4, 260, 266, 271, 4, 267, 273, 272, 4, 268, 274, 273, 4, 268, 269, 275, 4, 270, 276, 275, 4, 271, 277, 276, 4, 271, 266, 272, 4, 260, 265, 264, 4, 264, 263, 260, 4, 263, 262, 260, 4, 277, 272, 275, 4, 272, 273, 275, 4, 273, 274, 275, 4, 279, 283, 282, 4, 279, 280, 284, 4, 281, 285, 284, 4, 281, 278, 282, 4, 282, 283, 287, 4, 284, 288, 287, 4, 284, 285, 289, 4, 282, 286, 289, 4, 280, 279, 278, 4, 286, 287, 288, 4, 290, 291, 305, 2, 291, 292, 306, 2, 292, 293, 307, 2, 293, 294, 308, 2, 295, 309, 308, 2, 296, 310, 309, 2, 297, 311, 310, 2, 297, 298, 312, 2, 298, 299, 313, 2, 299, 300, 314, 2, 300, 301, 315, 2, 302, 316, 315, 2, 303, 317, 316, 2, 290, 304, 317, 2, 305, 319, 318, 2, 306, 320, 319, 2, 307, 321, 320, 2, 308, 322, 321, 2, 308, 309, 323, 2, 309, 310, 324, 2, 310, 311, 325, 2, 312, 326, 325, 2, 313, 327, 326, 2, 314, 328, 327, 2, 315, 329, 328, 2, 315, 316, 330, 2, 316, 317, 331, 2, 317, 304, 318, 2, 290, 303, 291, 2, 303, 302, 291, 2, 302, 301, 292, 2, 301, 300, 293, 2, 292, 301, 293, 2, 300, 299, 295, 2, 299, 298, 296, 2, 298, 297, 296, 2, 296, 295, 299, 2, 295, 294, 300, 2, 294, 293, 300, 2, 331, 318, 319, 2, 319, 320, 331, 2, 320, 321, 330, 2, 331, 320, 330, 2, 321, 322, 329, 2, 322, 323, 328, 2, 329, 322, 328, 2, 323, 324, 326, 2, 324, 325, 326, 2, 326, 327, 323, 2, 327, 328, 323, 2, 333, 349, 348, 1, 334, 350, 349, 1, 335, 351, 350, 1, 336, 352, 351, 1, 337, 353, 352, 1, 338, 354, 353, 1, 339, 355, 354, 1, 340, 356, 355, 1, 341, 357, 356, 1, 342, 358, 357, 1, 343, 359, 358, 1, 344, 360, 359, 1, 345, 361, 360, 1, 346, 362, 361, 1, 347, 363, 362, 1, 332, 348, 363, 1, 332, 347, 333, 1, 347, 346, 334, 1, 346, 345, 334, 1, 345, 344, 335, 1, 334, 345, 335, 1, 344, 343, 337, 1, 343, 342, 338, 1, 342, 341, 338, 1, 341, 340, 339, 1, 338, 341, 339, 1, 338, 337, 343, 1, 337, 336, 344, 1, 336, 335, 344, 1, 363, 348, 349, 1, 349, 350, 363, 1, 350, 351, 362, 1, 363, 350, 362, 1, 351, 352, 360, 1, 352, 353, 359, 1, 353, 354, 359, 1, 354, 355, 358, 1, 359, 354, 358, 1, 355, 356, 357, 1, 357, 358, 355, 1, 359, 360, 352, 1, 360, 361, 351, 1]], "shell0": [[0, 14, 11, -13, 19, 7, -12, 22, 7, 0, 16, 11.6, 0, 14, 9, -13, 19, 5, -12, 22, 5, 0, 16, 9.6, 0, 18, 11, -13, 23, 7, -12, 26, 7, 0, 20, 11.6, 0, 18, 9, -13, 23, 5, -12, 26, 5, 0, 20, 9.6, 0, 22, 11, -13, 27, 7, -12, 30, 7, 0, 24, 11.6, 0, 22, 9, -13, 27, 5, -12, 30, 5, 0, 24, 9.6, 0, 26, 11, -13, 31, 7, -12, 34, 7, 0, 28, 11.6, 0, 26, 9, -13, 31, 5, -12, 34, 5, 0, 28, 9.6, 0, 14, 11, 13, 19, 7, 12, 22, 7, 0, 16, 11.6, 0, 14, 9, 13, 19, 5, 12, 22, 5, 0, 16, 9.6, 0, 18, 11, 13, 23, 7, 12, 26, 7, 0, 20, 11.6, 0, 18, 9, 13, 23, 5, 12, 26, 5, 0, 20, 9.6, 0, 22, 11, 13, 27, 7, 12, 30, 7, 0, 24, 11.6, 0, 22, 9, 13, 27, 5, 12, 30, 5, 0, 24, 9.6, 0, 26, 11, 13, 31, 7, 12, 34, 7, 0, 28, 11.6, 0, 26, 9, 13, 31, 5, 12, 34, 5, 0, 28, 9.6], [3, 1, 0, 2, 7, 5, 6, 2, 1, 4, 0, 2, 2, 5, 1, 2, 2, 7, 6, 2, 0, 7, 3, 2, 11, 9, 8, 2, 15, 13, 14, 2, 9, 12, 8, 2, 10, 13, 9, 2, 10, 15, 14, 2, 8, 15, 11, 2, 19, 17, 16, 2, 23, 21, 22, 2, 17, 20, 16, 2, 18, 21, 17, 2, 18, 23, 22, 2, 16, 23, 19, 2, 27, 25, 24, 2, 31, 29, 30, 2, 25, 28, 24, 2, 26, 29, 25, 2, 26, 31, 30, 2, 24, 31, 27, 2, 33, 35, 32, 2, 39, 37, 36, 2, 36, 33, 32, 2, 37, 34, 33, 2, 34, 39, 35, 2, 39, 32, 35, 2, 41, 43, 40, 2, 47, 45, 44, 2, 44, 41, 40, 2, 45, 42, 41, 2, 42, 47, 43, 2, 47, 40, 43, 2, 49, 51, 48, 2, 55, 53, 52, 2, 52, 49, 48, 2, 53, 50, 49, 2, 50, 55, 51, 2, 55, 48, 51, 2, 57, 59, 56, 2, 63, 61, 60, 2, 60, 57, 56, 2, 61, 58, 57, 2, 58, 63, 59, 2, 63, 56, 59, 2, 3, 2, 1, 2, 7, 4, 5, 2, 1, 5, 4, 2, 2, 6, 5, 2, 2, 3, 7, 2, 0, 4, 7, 2, 11, 10, 9, 2, 15, 12, 13, 2, 9, 13, 12, 2, 10, 14, 13, 2, 10, 11, 15, 2, 8, 12, 15, 2, 19, 18, 17, 2, 23, 20, 21, 2, 17, 21, 20, 2, 18, 22, 21, 2, 18, 19, 23, 2, 16, 20, 23, 2, 27, 26, 25, 2, 31, 28, 29, 2, 25, 29, 28, 2, 26, 30, 29, 2, 26, 27, 31, 2, 24, 28, 31, 2, 33, 34, 35, 2, 39, 38, 37, 2, 36, 37, 33, 2, 37, 38, 34, 2, 34, 38, 39, 2, 39, 36, 32, 2, 41, 42, 43, 2, 47, 46, 45, 2, 44, 45, 41, 2, 45, 46, 42, 2, 42, 46, 47, 2, 47, 44, 40, 2, 49, 50, 51, 2, 55, 54, 53, 2, 52, 53, 49, 2, 53, 54, 50, 2, 50, 54, 55, 2, 55, 52, 48, 2, 57, 58, 59, 2, 63, 62, 61, 2, 60, 61, 57, 2, 61, 62, 58, 2, 58, 62, 63, 2, 63, 60, 56, 2]], "hood0": [[0, 4, 11, 3.83, 4, 10.16, 7.07, 4, 7.78, 9.24, 4, 4.21, 10, 4, 0, 9.24, 4, -4.21, 7.07, 4, -7.78, 3.83, 4, -10.16, 0, 4, -11, -3.83, 4, -10.16, -7.07, 4, -7.78, -9.24, 4, -4.21, -10, 4, -0, -9.24, 4, 4.21, -7.07, 4, 7.78, -3.83, 4, 10.16, 0, 7, 11, 3.83, 7, 10.16, 7.07, 7, 7.78, 9.24, 7, 4.21, 10, 7, 0, 9.24, 7, -4.21, 7.07, 7, -7.78, 3.83, 7, -10.16, 0, 7, -11, -3.83, 7, -10.16, -7.07, 7, -7.78, -9.24, 7, -4.21, -10, 7, -0, -9.24, 7, 4.21, -7.07, 7, 7.78, -3.83, 7, 10.16, -8, 2.4, 6.5, -7.91, 2.4, 6.45, -7.91, 2.4, 6.35, -8, 2.4, 6.3, -8.09, 2.4, 6.35, -8.09, 2.4, 6.45, -8, 8, 8.4, -5.75, 8, 7.4, -5.75, 8, 5.4, -8, 8, 4.4, -10.25, 8, 5.4, -10.25, 8, 7.4, -8, 13.6, 6.5, -7.91, 13.6, 6.45, -7.91, 13.6, 6.35, -8, 13.6, 6.3, -8.09, 13.6, 6.35, -8.09, 13.6, 6.45, -4, 0.2, 8.3, -3.91, 0.2, 8.25, -3.91, 0.2, 8.15, -4, 0.2, 8.1, -4.09, 0.2, 8.15, -4.09, 0.2, 8.25, -4, 8, 10.2, -1.75, 8, 9.2, -1.75, 8, 7.2, -4, 8, 6.2, -6.25, 8, 7.2, -6.25, 8, 9.2, -4, 15.8, 8.3, -3.91, 15.8, 8.25, -3.91, 15.8, 8.15, -4, 15.8, 8.1, -4.09, 15.8, 8.15, -4.09, 15.8, 8.25, 0, -2, 10.1, 0.09, -2, 10.05, 0.09, -2, 9.95, 0, -2, 9.9, -0.09, -2, 9.95, -0.09, -2, 10.05, 0, 8, 12, 2.25, 8, 11, 2.25, 8, 9, 0, 8, 8, -2.25, 8, 9, -2.25, 8, 11, 0, 18, 10.1, 0.09, 18, 10.05, 0.09, 18, 9.95, 0, 18, 9.9, -0.09, 18, 9.95, -0.09, 18, 10.05, 4, 0.2, 8.3, 4.09, 0.2, 8.25, 4.09, 0.2, 8.15, 4, 0.2, 8.1, 3.91, 0.2, 8.15, 3.91, 0.2, 8.25, 4, 8, 10.2, 6.25, 8, 9.2, 6.25, 8, 7.2, 4, 8, 6.2, 1.75, 8, 7.2, 1.75, 8, 9.2, 4, 15.8, 8.3, 4.09, 15.8, 8.25, 4.09, 15.8, 8.15, 4, 15.8, 8.1, 3.91, 15.8, 8.15, 3.91, 15.8, 8.25, 8, 2.4, 6.5, 8.09, 2.4, 6.45, 8.09, 2.4, 6.35, 8, 2.4, 6.3, 7.91, 2.4, 6.35, 7.91, 2.4, 6.45, 8, 8, 8.4, 10.25, 8, 7.4, 10.25, 8, 5.4, 8, 8, 4.4, 5.75, 8, 5.4, 5.75, 8, 7.4, 8, 13.6, 6.5, 8.09, 13.6, 6.45, 8.09, 13.6, 6.35, 8, 13.6, 6.3, 7.91, 13.6, 6.35, 7.91, 13.6, 6.45], [1, 16, 0, 11, 2, 17, 1, 11, 3, 18, 2, 11, 4, 19, 3, 11, 5, 20, 4, 11, 6, 21, 5, 11, 7, 22, 6, 11, 8, 23, 7, 11, 9, 24, 8, 11, 10, 25, 9, 11, 11, 26, 10, 11, 12, 27, 11, 11, 13, 28, 12, 11, 14, 29, 13, 11, 15, 30, 14, 11, 0, 31, 15, 11, 2, 1, 15, 11, 29, 30, 19, 11, 33, 38, 32, 11, 34, 39, 33, 11, 34, 41, 40, 11, 36, 41, 35, 11, 37, 42, 36, 11, 37, 38, 43, 11, 38, 45, 44, 11, 40, 45, 39, 11, 41, 46, 40, 11, 41, 48, 47, 11, 43, 48, 42, 11, 38, 49, 43, 11, 34, 33, 32, 11, 45, 47, 49, 11, 51, 56, 50, 11, 52, 57, 51, 11, 52, 59, 58, 11, 54, 59, 53, 11, 55, 60, 54, 11, 55, 56, 61, 11, 56, 63, 62, 11, 58, 63, 57, 11, 59, 64, 58, 11, 59, 66, 65, 11, 61, 66, 60, 11, 56, 67, 61, 11, 52, 51, 50, 11, 63, 65, 67, 11, 69, 74, 68, 11, 70, 75, 69, 11, 70, 77, 76, 11, 72, 77, 71, 11, 73, 78, 72, 11, 73, 74, 79, 11, 74, 81, 80, 11, 76, 81, 75, 11, 77, 82, 76, 11, 77, 84, 83, 11, 79, 84, 78, 11, 74, 85, 79, 11, 70, 69, 68, 11, 84, 85, 81, 11, 87, 92, 86, 11, 88, 93, 87, 11, 88, 95, 94, 11, 90, 95, 89, 11, 91, 96, 90, 11, 91, 92, 97, 11, 92, 99, 98, 11, 94, 99, 93, 11, 95, 100, 94, 11, 95, 102, 101, 11, 97, 102, 96, 11, 92, 103, 97, 11, 88, 87, 86, 11, 99, 101, 103, 11, 105, 110, 104, 11, 106, 111, 105, 11, 106, 113, 112, 11, 108, 113, 107, 11, 109, 114, 108, 11, 109, 110, 115, 11, 110, 117, 116, 11, 112, 117, 111, 11, 113, 118, 112, 11, 113, 120, 119, 11, 115, 120, 114, 11, 110, 121, 115, 11, 106, 105, 104, 11, 117, 119, 121, 11, 1, 17, 16, 11, 2, 18, 17, 11, 3, 19, 18, 11, 4, 20, 19, 11, 5, 21, 20, 11, 6, 22, 21, 11, 7, 23, 22, 11, 8, 24, 23, 11, 9, 25, 24, 11, 10, 26, 25, 11, 11, 27, 26, 11, 12, 28, 27, 11, 13, 29, 28, 11, 14, 30, 29, 11, 15, 31, 30, 11, 0, 16, 31, 11, 0, 15, 1, 11, 15, 14, 2, 11, 14, 13, 2, 11, 13, 12, 3, 11, 2, 13, 3, 11, 12, 11, 4, 11, 11, 10, 5, 11, 4, 11, 5, 11, 10, 9, 7, 11, 9, 8, 7, 11, 7, 6, 10, 11, 6, 5, 10, 11, 4, 3, 12, 11, 31, 16, 17, 11, 17, 18, 31, 11, 18, 19, 30, 11, 31, 18, 30, 11, 19, 20, 28, 11, 20, 21, 27, 11, 21, 22, 27, 11, 22, 23, 26, 11, 27, 22, 26, 11, 23, 24, 25, 11, 25, 26, 23, 11, 27, 28, 20, 11, 28, 29, 19, 11, 33, 39, 38, 11, 34, 40, 39, 11, 34, 35, 41, 11, 36, 42, 41, 11, 37, 43, 42, 11, 37, 32, 38, 11, 38, 39, 45, 11, 40, 46, 45, 11, 41, 47, 46, 11, 41, 42, 48, 11, 43, 49, 48, 11, 38, 44, 49, 11, 32, 37, 34, 11, 37, 36, 34, 11, 36, 35, 34, 11, 49, 44, 45, 11, 45, 46, 47, 11, 47, 48, 49, 11, 51, 57, 56, 11, 52, 58, 57, 11, 52, 53, 59, 11, 54, 60, 59, 11, 55, 61, 60, 11, 55, 50, 56, 11, 56, 57, 63, 11, 58, 64, 63, 11, 59, 65, 64, 11, 59, 60, 66, 11, 61, 67, 66, 11, 56, 62, 67, 11, 50, 55, 54, 11, 54, 53, 50, 11, 53, 52, 50, 11, 67, 62, 63, 11, 63, 64, 65, 11, 65, 66, 67, 11, 69, 75, 74, 11, 70, 76, 75, 11, 70, 71, 77, 11, 72, 78, 77, 11, 73, 79, 78, 11, 73, 68, 74, 11, 74, 75, 81, 11, 76, 82, 81, 11, 77, 83, 82, 11, 77, 78, 84, 11, 79, 85, 84, 11, 74, 80, 85, 11, 68, 73, 70, 11, 73, 72, 70, 11, 72, 71, 70, 11, 85, 80, 81, 11, 81, 82, 83, 11, 83, 84, 81, 11, 87, 93, 92, 11, 88, 94, 93, 11, 88, 89, 95, 11, 90, 96, 95, 11, 91, 97, 96, 11, 91, 86, 92, 11, 92, 93, 99, 11, 94, 100, 99, 11, 95, 101, 100, 11, 95, 96, 102, 11, 97, 103, 102, 11, 92, 98, 103, 11, 86, 91, 90, 11, 90, 89, 86, 11, 89, 88, 86, 11, 103, 98, 99, 11, 99, 100, 101, 11, 101, 102, 103, 11, 105, 111, 110, 11, 106, 112, 111, 11, 106, 107, 113, 11, 108, 114, 113, 11, 109, 115, 114, 11, 109, 104, 110, 11, 110, 111, 117, 11, 112, 118, 117, 11, 113, 119, 118, 11, 113, 114, 120, 11, 115, 121, 120, 11, 110, 116, 121, 11, 104, 109, 106, 11, 109, 108, 106, 11, 108, 107, 106, 11, 121, 116, 117, 11, 117, 118, 119, 11, 119, 120, 121, 11]], "pendant0": [[-10, 39, 10, 0, 24, 14, 0, 26, 14, -9, 39, 10, -10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, -9, 39, 9.35, 10, 39, 10, 0, 24, 14, 0, 26, 14, 9, 39, 10, 10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, 9, 39, 9.35, 0, 20, 14.1, 0.1, 20, 14, 0, 20, 13.9, -0.1, 20, 14, 0, 26, 16, 4, 26, 14, 0, 26, 12, -4, 26, 14, 0, 32, 14.1, 0.1, 32, 14, 0, 32, 13.9, -0.1, 32, 14], [0, 2, 3, 4, 6, 4, 7, 4, 0, 5, 1, 4, 5, 2, 1, 4, 6, 3, 2, 4, 7, 0, 3, 4, 8, 10, 9, 4, 12, 14, 15, 4, 8, 13, 12, 4, 10, 13, 9, 4, 11, 14, 10, 4, 8, 15, 11, 4, 17, 20, 16, 12, 17, 22, 21, 12, 19, 22, 18, 12, 19, 20, 23, 12, 20, 25, 24, 12, 22, 25, 21, 12, 22, 27, 26, 12, 20, 27, 23, 12, 19, 17, 16, 12, 25, 27, 24, 12, 0, 1, 2, 4, 6, 5, 4, 4, 0, 4, 5, 4, 5, 6, 2, 4, 6, 7, 3, 4, 7, 4, 0, 4, 8, 11, 10, 4, 12, 13, 14, 4, 8, 9, 13, 4, 10, 14, 13, 4, 11, 15, 14, 4, 8, 12, 15, 4, 17, 21, 20, 12, 17, 18, 22, 12, 19, 23, 22, 12, 19, 16, 20, 12, 20, 21, 25, 12, 22, 26, 25, 12, 22, 23, 27, 12, 20, 24, 27, 12, 19, 18, 17, 12, 25, 26, 27, 12]], "pad1": [[0, -6, 8, 2.22, -6, 7.52, 4.18, -6, 6.13, 5.63, -6, 4, 6.4, -6, 1.39, 6.4, -6, -1.39, 5.63, -6, -4, 4.18, -6, -6.13, 2.22, -6, -7.52, 0, -6, -8, -2.22, -6, -7.52, -4.18, -6, -6.13, -5.63, -6, -4, -6.4, -6, -1.39, -6.4, -6, 1.39, -5.63, -6, 4, -4.18, -6, 6.13, -2.22, -6, 7.52, 0, -2, 8.6, 2.45, -2, 8.08, 4.6, -2, 6.59, 6.19, -2, 4.3, 7.04, -2, 1.49, 7.04, -2, -1.49, 6.19, -2, -4.3, 4.6, -2, -6.59, 2.45, -2, -8.08, 0, -2, -8.6, -2.45, -2, -8.08, -4.6, -2, -6.59, -6.19, -2, -4.3, -7.04, -2, -1.49, -7.04, -2, 1.49, -6.19, -2, 4.3, -4.6, -2, 6.59, -2.45, -2, 8.08, 0, 1, 8.7, 2.42, 1, 8.18, 4.54, 1, 6.66, 6.12, 1, 4.35, 6.96, 1, 1.51, 6.96, 1, -1.51, 6.12, 1, -4.35, 4.54, 1, -6.66, 2.42, 1, -8.18, 0, 1, -8.7, -2.42, 1, -8.18, -4.54, 1, -6.66, -6.12, 1, -4.35, -6.96, 1, -1.51, -6.96, 1, 1.51, -6.12, 1, 4.35, -4.54, 1, 6.66, -2.42, 1, 8.18, 0, 4, 7.8, 1.93, 4, 7.33, 3.63, 4, 5.98, 4.9, 4, 3.9, 5.57, 4, 1.35, 5.57, 4, -1.35, 4.9, 4, -3.9, 3.63, 4, -5.98, 1.93, 4, -7.33, 0, 4, -7.8, -1.93, 4, -7.33, -3.63, 4, -5.98, -4.9, 4, -3.9, -5.57, 4, -1.35, -5.57, 4, 1.35, -4.9, 4, 3.9, -3.63, 4, 5.98, -1.93, 4, 7.33, 0, 6, 6, 1.51, 6, 5.64, 2.84, 6, 4.6, 3.83, 6, 3, 4.35, 6, 1.04, 4.35, 6, -1.04, 3.83, 6, -3, 2.84, 6, -4.6, 1.51, 6, -5.64, 0, 6, -6, -1.51, 6, -5.64, -2.84, 6, -4.6, -3.83, 6, -3, -4.35, 6, -1.04, -4.35, 6, 1.04, -3.83, 6, 3, -2.84, 6, 4.6, -1.51, 6, 5.64, 0, 7.8, 3, 1.03, 7.8, 2.82, 1.93, 7.8, 2.3, 2.6, 7.8, 1.5, 2.95, 7.8, 0.52, 2.95, 7.8, -0.52, 2.6, 7.8, -1.5, 1.93, 7.8, -2.3, 1.03, 7.8, -2.82, 0, 7.8, -3, -1.03, 7.8, -2.82, -1.93, 7.8, -2.3, -2.6, 7.8, -1.5, -2.95, 7.8, -0.52, -2.95, 7.8, 0.52, -2.6, 7.8, 1.5, -1.93, 7.8, 2.3, -1.03, 7.8, 2.82, 0, 8.3, 1, 0.34, 8.3, 0.94, 0.64, 8.3, 0.77, 0.87, 8.3, 0.5, 0.98, 8.3, 0.17, 0.98, 8.3, -0.17, 0.87, 8.3, -0.5, 0.64, 8.3, -0.77, 0.34, 8.3, -0.94, 0, 8.3, -1, -0.34, 8.3, -0.94, -0.64, 8.3, -0.77, -0.87, 8.3, -0.5, -0.98, 8.3, -0.17, -0.98, 8.3, 0.17, -0.87, 8.3, 0.5, -0.64, 8.3, 0.77, -0.34, 8.3, 0.94, 0, -6, 8.45, 2.68, -6, 7.81, 4.96, -6, 5.98, 6.48, -6, 3.23, 7.01, -6, 0, 6.48, -6, -3.23, 4.96, -6, -5.98, 2.68, -6, -7.81, 0, -6, -8.45, -2.68, -6, -7.81, -4.96, -6, -5.98, -6.48, -6, -3.23, -7.01, -6, -0, -6.48, -6, 3.23, -4.96, -6, 5.98, -2.68, -6, 7.81, 0, -4.64, 8.45, 2.68, -4.64, 7.81, 4.96, -4.64, 5.98, 6.48, -4.64, 3.23, 7.01, -4.64, 0, 6.48, -4.64, -3.23, 4.96, -4.64, -5.98, 2.68, -4.64, -7.81, 0, -4.64, -8.45, -2.68, -4.64, -7.81, -4.96, -4.64, -5.98, -6.48, -4.64, -3.23, -7.01, -4.64, -0, -6.48, -4.64, 3.23, -4.96, -4.64, 5.98, -2.68, -4.64, 7.81, -3.64, -4.69, -7.15, -3.55, -4.69, -7.2, -3.55, -4.69, -7.3, -3.64, -4.69, -7.35, -3.73, -4.69, -7.3, -3.73, -4.69, -7.2, -3.64, -4, -6.4, -3.04, -4, -6.82, -3.04, -4, -7.68, -3.64, -4, -8.1, -4.24, -4, -7.68, -4.24, -4, -6.82, -3.64, -3.31, -7.15, -3.55, -3.31, -7.2, -3.55, -3.31, -7.3, -3.64, -3.31, -7.35, -3.73, -3.31, -7.3, -3.73, -3.31, -7.2, 0, -4.69, -8.4, 0.09, -4.69, -8.45, 0.09, -4.69, -8.55, 0, -4.69, -8.6, -0.09, -4.69, -8.55, -0.09, -4.69, -8.45, 0, -4, -7.65, 0.6, -4, -8.07, 0.6, -4, -8.93, 0, -4, -9.35, -0.6, -4, -8.93, -0.6, -4, -8.07, 0, -3.31, -8.4, 0.09, -3.31, -8.45, 0.09, -3.31, -8.55, 0, -3.31, -8.6, -0.09, -3.31, -8.55, -0.09, -3.31, -8.45, 3.64, -4.69, -7.15, 3.73, -4.69, -7.2, 3.73, -4.69, -7.3, 3.64, -4.69, -7.35, 3.55, -4.69, -7.3, 3.55, -4.69, -7.2, 3.64, -4, -6.4, 4.24, -4, -6.82, 4.24, -4, -7.68, 3.64, -4, -8.1, 3.04, -4, -7.68, 3.04, -4, -6.82, 3.64, -3.31, -7.15, 3.73, -3.31, -7.2, 3.73, -3.31, -7.3, 3.64, -3.31, -7.35, 3.55, -3.31, -7.3, 3.55, -3.31, -7.2, -3.64, -4.69, 7.35, -3.55, -4.69, 7.3, -3.55, -4.69, 7.2, -3.64, -4.69, 7.15, -3.73, -4.69, 7.2, -3.73, -4.69, 7.3, -3.64, -4, 8.1, -3.04, -4, 7.68, -3.04, -4, 6.82, -3.64, -4, 6.4, -4.24, -4, 6.82, -4.24, -4, 7.68, -3.64, -3.31, 7.35, -3.55, -3.31, 7.3, -3.55, -3.31, 7.2, -3.64, -3.31, 7.15, -3.73, -3.31, 7.2, -3.73, -3.31, 7.3, 0, -4.69, 8.6, 0.09, -4.69, 8.55, 0.09, -4.69, 8.45, 0, -4.69, 8.4, -0.09, -4.69, 8.45, -0.09, -4.69, 8.55, 0, -4, 9.35, 0.6, -4, 8.93, 0.6, -4, 8.07, 0, -4, 7.65, -0.6, -4, 8.07, -0.6, -4, 8.93, 0, -3.31, 8.6, 0.09, -3.31, 8.55, 0.09, -3.31, 8.45, 0, -3.31, 8.4, -0.09, -3.31, 8.45, -0.09, -3.31, 8.55, 3.64, -4.69, 7.35, 3.73, -4.69, 7.3, 3.73, -4.69, 7.2, 3.64, -4.69, 7.15, 3.55, -4.69, 7.2, 3.55, -4.69, 7.3, 3.64, -4, 8.1, 4.24, -4, 7.68, 4.24, -4, 6.82, 3.64, -4, 6.4, 3.04, -4, 6.82, 3.04, -4, 7.68, 3.64, -3.31, 7.35, 3.73, -3.31, 7.3, 3.73, -3.31, 7.2, 3.64, -3.31, 7.15, 3.55, -3.31, 7.2, 3.55, -3.31, 7.3, 0, -10, 7.1, 2.26, -10, 6.4, 4.07, -10, 4.43, 5.07, -10, 1.58, 5.07, -10, -1.58, 4.07, -10, -4.43, 2.26, -10, -6.4, 0, -10, -7.1, -2.26, -10, -6.4, -4.07, -10, -4.43, -5.07, -10, -1.58, -5.07, -10, 1.58, -4.07, -10, 4.43, -2.26, -10, 6.4, 0, -8, 8.1, 2.71, -8, 7.3, 4.88, -8, 5.05, 6.08, -8, 1.8, 6.08, -8, -1.8, 4.88, -8, -5.05, 2.71, -8, -7.3, 0, -8, -8.1, -2.71, -8, -7.3, -4.88, -8, -5.05, -6.08, -8, -1.8, -6.08, -8, 1.8, -4.88, -8, 5.05, -2.71, -8, 7.3, 0, -5, 8.25, 2.82, -5, 7.43, 5.08, -5, 5.14, 6.34, -5, 1.84, 6.34, -5, -1.84, 5.08, -5, -5.14, 2.82, -5, -7.43, 0, -5, -8.25, -2.82, -5, -7.43, -5.08, -5, -5.14, -6.34, -5, -1.84, -6.34, -5, 1.84, -5.08, -5, 5.14, -2.82, -5, 7.43, 0, -10, 7.5, 2.24, -10, 6.93, 4.14, -10, 5.3, 5.4, -10, 2.87, 5.85, -10, 0, 5.4, -10, -2.87, 4.14, -10, -5.3, 2.24, -10, -6.93, 0, -10, -7.5, -2.24, -10, -6.93, -4.14, -10, -5.3, -5.4, -10, -2.87, -5.85, -10, -0, -5.4, -10, 2.87, -4.14, -10, 5.3, -2.24, -10, 6.93, 0, -9.15, 7.5, 2.24, -9.15, 6.93, 4.14, -9.15, 5.3, 5.4, -9.15, 2.87, 5.85, -9.15, 0, 5.4, -9.15, -2.87, 4.14, -9.15, -5.3, 2.24, -9.15, -6.93, 0, -9.15, -7.5, -2.24, -9.15, -6.93, -4.14, -9.15, -5.3, -5.4, -9.15, -2.87, -5.85, -9.15, -0, -5.4, -9.15, 2.87, -4.14, -9.15, 5.3, -2.24, -9.15, 6.93], [0, 19, 18, 2, 1, 20, 19, 2, 2, 21, 20, 2, 3, 22, 21, 2, 5, 22, 4, 2, 6, 23, 5, 2, 7, 24, 6, 2, 8, 25, 7, 2, 9, 26, 8, 2, 9, 28, 27, 2, 10, 29, 28, 2, 11, 30, 29, 2, 12, 31, 30, 2, 14, 31, 13, 2, 15, 32, 14, 2, 16, 33, 15, 2, 17, 34, 16, 2, 0, 35, 17, 2, 18, 37, 36, 2, 19, 38, 37, 2, 20, 39, 38, 2, 21, 40, 39, 2, 23, 40, 22, 2, 24, 41, 23, 2, 25, 42, 24, 2, 26, 43, 25, 2, 27, 44, 26, 2, 27, 46, 45, 2, 28, 47, 46, 2, 29, 48, 47, 2, 30, 49, 48, 2, 32, 49, 31, 2, 33, 50, 32, 2, 34, 51, 33, 2, 35, 52, 34, 2, 18, 53, 35, 2, 36, 55, 54, 2, 37, 56, 55, 2, 38, 57, 56, 2, 39, 58, 57, 2, 41, 58, 40, 2, 42, 59, 41, 2, 43, 60, 42, 2, 44, 61, 43, 2, 45, 62, 44, 2, 45, 64, 63, 2, 46, 65, 64, 2, 47, 66, 65, 2, 48, 67, 66, 2, 50, 67, 49, 2, 51, 68, 50, 2, 52, 69, 51, 2, 53, 70, 52, 2, 36, 71, 53, 2, 55, 72, 54, 2, 56, 73, 55, 2, 57, 74, 56, 2, 58, 75, 57, 2, 59, 76, 58, 2, 59, 78, 77, 2, 60, 79, 78, 2, 61, 80, 79, 2, 62, 81, 80, 2, 64, 81, 63, 2, 65, 82, 64, 2, 66, 83, 65, 2, 67, 84, 66, 2, 68, 85, 67, 2, 68, 87, 86, 2, 69, 88, 87, 2, 70, 89, 88, 2, 71, 72, 89, 2, 73, 90, 72, 2, 74, 91, 73, 2, 75, 92, 74, 2, 76, 93, 75, 2, 77, 94, 76, 2, 77, 96, 95, 2, 78, 97, 96, 2, 79, 98, 97, 2, 80, 99, 98, 2, 82, 99, 81, 2, 83, 100, 82, 2, 84, 101, 83, 2, 85, 102, 84, 2, 86, 103, 85, 2, 86, 105, 104, 2, 87, 106, 105, 2, 88, 107, 106, 2, 89, 90, 107, 2, 91, 108, 90, 2, 92, 109, 91, 2, 93, 110, 92, 2, 94, 111, 93, 2, 95, 112, 94, 2, 96, 113, 95, 2, 97, 114, 96, 2, 98, 115, 97, 2, 99, 116, 98, 2, 100, 117, 99, 2, 101, 118, 100, 2, 102, 119, 101, 2, 103, 120, 102, 2, 104, 121, 103, 2, 105, 122, 104, 2, 106, 123, 105, 2, 107, 124, 106, 2, 90, 125, 107, 2, 2, 1, 16, 2, 123, 125, 111, 2, 127, 142, 126, 4, 128, 143, 127, 4, 129, 144, 128, 4, 130, 145, 129, 4, 131, 146, 130, 4, 132, 147, 131, 4, 133, 148, 132, 4, 134, 149, 133, 4, 135, 150, 134, 4, 136, 151, 135, 4, 137, 152, 136, 4, 138, 153, 137, 4, 139, 154, 138, 4, 140, 155, 139, 4, 141, 156, 140, 4, 126, 157, 141, 4, 128, 127, 141, 4, 155, 156, 145, 4, 158, 165, 164, 4, 160, 165, 159, 4, 161, 166, 160, 4, 161, 168, 167, 4, 163, 168, 162, 4, 158, 169, 163, 4, 165, 170, 164, 4, 166, 171, 165, 4, 166, 173, 172, 4, 168, 173, 167, 4, 169, 174, 168, 4, 169, 170, 175, 4, 160, 159, 158, 4, 173, 174, 175, 4, 176, 183, 182, 4, 178, 183, 177, 4, 179, 184, 178, 4, 179, 186, 185, 4, 181, 186, 180, 4, 176, 187, 181, 4, 183, 188, 182, 4, 184, 189, 183, 4, 184, 191, 190, 4, 186, 191, 185, 4, 187, 192, 186, 4, 187, 188, 193, 4, 178, 177, 176, 4, 192, 193, 189, 4, 194, 201, 200, 4, 196, 201, 195, 4, 197, 202, 196, 4, 197, 204, 203, 4, 199, 204, 198, 4, 194, 205, 199, 4, 201, 206, 200, 4, 202, 207, 201, 4, 202, 209, 208, 4, 204, 209, 203, 4, 205, 210, 204, 4, 205, 206, 211, 4, 196, 195, 194, 4, 209, 210, 211, 4, 212, 219, 218, 4, 214, 219, 213, 4, 215, 220, 214, 4, 215, 222, 221, 4, 217, 222, 216, 4, 212, 223, 217, 4, 219, 224, 218, 4, 220, 225, 219, 4, 220, 227, 226, 4, 222, 227, 221, 4, 223, 228, 222, 4, 223, 224, 229, 4, 214, 213, 212, 4, 227, 228, 229, 4, 230, 237, 236, 4, 232, 237, 231, 4, 233, 238, 232, 4, 233, 240, 239, 4, 235, 240, 234, 4, 230, 241, 235, 4, 237, 242, 236, 4, 238, 243, 237, 4, 238, 245, 244, 4, 240, 245, 239, 4, 241, 246, 240, 4, 241, 242, 247, 4, 232, 231, 230, 4, 246, 247, 243, 4, 248, 255, 254, 4, 250, 255, 249, 4, 251, 256, 250, 4, 251, 258, 257, 4, 253, 258, 252, 4, 248, 259, 253, 4, 255, 260, 254, 4, 256, 261, 255, 4, 256, 263, 262, 4, 258, 263, 257, 4, 259, 264, 258, 4, 259, 260, 265, 4, 250, 249, 248, 4, 263, 264, 265, 4, 266, 281, 280, 2, 267, 282, 281, 2, 268, 283, 282, 2, 270, 283, 269, 2, 271, 284, 270, 2, 272, 285, 271, 2, 273, 286, 272, 2, 273, 288, 287, 2, 274, 289, 288, 2, 275, 290, 289, 2, 277, 290, 276, 2, 278, 291, 277, 2, 279, 292, 278, 2, 266, 293, 279, 2, 281, 294, 280, 2, 282, 295, 281, 2, 283, 296, 282, 2, 284, 297, 283, 2, 284, 299, 298, 2, 285, 300, 299, 2, 286, 301, 300, 2, 288, 301, 287, 2, 289, 302, 288, 2, 290, 303, 289, 2, 291, 304, 290, 2, 291, 306, 305, 2, 292, 307, 306, 2, 293, 294, 307, 2, 268, 267, 278, 2, 305, 306, 297, 2, 309, 324, 308, 1, 310, 325, 309, 1, 311, 326, 310, 1, 312, 327, 311, 1, 313, 328, 312, 1, 314, 329, 313, 1, 315, 330, 314, 1, 316, 331, 315, 1, 317, 332, 316, 1, 318, 333, 317, 1, 319, 334, 318, 1, 320, 335, 319, 1, 321, 336, 320, 1, 322, 337, 321, 1, 323, 338, 322, 1, 308, 339, 323, 1, 310, 309, 323, 1, 337, 338, 327, 1, 0, 1, 19, 2, 1, 2, 20, 2, 2, 3, 21, 2, 3, 4, 22, 2, 5, 23, 22, 2, 6, 24, 23, 2, 7, 25, 24, 2, 8, 26, 25, 2, 9, 27, 26, 2, 9, 10, 28, 2, 10, 11, 29, 2, 11, 12, 30, 2, 12, 13, 31, 2, 14, 32, 31, 2, 15, 33, 32, 2, 16, 34, 33, 2, 17, 35, 34, 2, 0, 18, 35, 2, 18, 19, 37, 2, 19, 20, 38, 2, 20, 21, 39, 2, 21, 22, 40, 2, 23, 41, 40, 2, 24, 42, 41, 2, 25, 43, 42, 2, 26, 44, 43, 2, 27, 45, 44, 2, 27, 28, 46, 2, 28, 29, 47, 2, 29, 30, 48, 2, 30, 31, 49, 2, 32, 50, 49, 2, 33, 51, 50, 2, 34, 52, 51, 2, 35, 53, 52, 2, 18, 36, 53, 2, 36, 37, 55, 2, 37, 38, 56, 2, 38, 39, 57, 2, 39, 40, 58, 2, 41, 59, 58, 2, 42, 60, 59, 2, 43, 61, 60, 2, 44, 62, 61, 2, 45, 63, 62, 2, 45, 46, 64, 2, 46, 47, 65, 2, 47, 48, 66, 2, 48, 49, 67, 2, 50, 68, 67, 2, 51, 69, 68, 2, 52, 70, 69, 2, 53, 71, 70, 2, 36, 54, 71, 2, 55, 73, 72, 2, 56, 74, 73, 2, 57, 75, 74, 2, 58, 76, 75, 2, 59, 77, 76, 2, 59, 60, 78, 2, 60, 61, 79, 2, 61, 62, 80, 2, 62, 63, 81, 2, 64, 82, 81, 2, 65, 83, 82, 2, 66, 84, 83, 2, 67, 85, 84, 2, 68, 86, 85, 2, 68, 69, 87, 2, 69, 70, 88, 2, 70, 71, 89, 2, 71, 54, 72, 2, 73, 91, 90, 2, 74, 92, 91, 2, 75, 93, 92, 2, 76, 94, 93, 2, 77, 95, 94, 2, 77, 78, 96, 2, 78, 79, 97, 2, 79, 80, 98, 2, 80, 81, 99, 2, 82, 100, 99, 2, 83, 101, 100, 2, 84, 102, 101, 2, 85, 103, 102, 2, 86, 104, 103, 2, 86, 87, 105, 2, 87, 88, 106, 2, 88, 89, 107, 2, 89, 72, 90, 2, 91, 109, 108, 2, 92, 110, 109, 2, 93, 111, 110, 2, 94, 112, 111, 2, 95, 113, 112, 2, 96, 114, 113, 2, 97, 115, 114, 2, 98, 116, 115, 2, 99, 117, 116, 2, 100, 118, 117, 2, 101, 119, 118, 2, 102, 120, 119, 2, 103, 121, 120, 2, 104, 122, 121, 2, 105, 123, 122, 2, 106, 124, 123, 2, 107, 125, 124, 2, 90, 108, 125, 2, 0, 17, 1, 2, 17, 16, 1, 2, 16, 15, 2, 2, 15, 14, 3, 2, 2, 15, 3, 2, 14, 13, 5, 2, 13, 12, 6, 2, 12, 11, 6, 2, 11, 10, 7, 2, 6, 11, 7, 2, 10, 9, 8, 2, 8, 7, 10, 2, 6, 5, 13, 2, 5, 4, 14, 2, 4, 3, 14, 2, 125, 108, 109, 2, 109, 110, 111, 2, 111, 112, 113, 2, 113, 114, 115, 2, 115, 116, 117, 2, 117, 118, 119, 2, 119, 120, 121, 2, 121, 122, 123, 2, 123, 124, 125, 2, 125, 109, 111, 2, 111, 113, 115, 2, 115, 117, 111, 2, 117, 119, 111, 2, 119, 121, 111, 2, 121, 123, 111, 2, 127, 143, 142, 4, 128, 144, 143, 4, 129, 145, 144, 4, 130, 146, 145, 4, 131, 147, 146, 4, 132, 148, 147, 4, 133, 149, 148, 4, 134, 150, 149, 4, 135, 151, 150, 4, 136, 152, 151, 4, 137, 153, 152, 4, 138, 154, 153, 4, 139, 155, 154, 4, 140, 156, 155, 4, 141, 157, 156, 4, 126, 142, 157, 4, 126, 141, 127, 4, 141, 140, 128, 4, 140, 139, 128, 4, 139, 138, 129, 4, 128, 139, 129, 4, 138, 137, 131, 4, 137, 136, 132, 4, 136, 135, 132, 4, 135, 134, 133, 4, 132, 135, 133, 4, 132, 131, 137, 4, 131, 130, 138, 4, 130, 129, 138, 4, 157, 142, 143, 4, 143, 144, 157, 4, 144, 145, 156, 4, 157, 144, 156, 4, 145, 146, 154, 4, 146, 147, 153, 4, 147, 148, 153, 4, 148, 149, 152, 4, 153, 148, 152, 4, 149, 150, 151, 4, 151, 152, 149, 4, 153, 154, 146, 4, 154, 155, 145, 4, 158, 159, 165, 4, 160, 166, 165, 4, 161, 167, 166, 4, 161, 162, 168, 4, 163, 169, 168, 4, 158, 164, 169, 4, 165, 171, 170, 4, 166, 172, 171, 4, 166, 167, 173, 4, 168, 174, 173, 4, 169, 175, 174, 4, 169, 164, 170, 4, 158, 163, 162, 4, 162, 161, 158, 4, 161, 160, 158, 4, 175, 170, 173, 4, 170, 171, 173, 4, 171, 172, 173, 4, 176, 177, 183, 4, 178, 184, 183, 4, 179, 185, 184, 4, 179, 180, 186, 4, 181, 187, 186, 4, 176, 182, 187, 4, 183, 189, 188, 4, 184, 190, 189, 4, 184, 185, 191, 4, 186, 192, 191, 4, 187, 193, 192, 4, 187, 182, 188, 4, 176, 181, 178, 4, 181, 180, 178, 4, 180, 179, 178, 4, 193, 188, 189, 4, 189, 190, 191, 4, 191, 192, 189, 4, 194, 195, 201, 4, 196, 202, 201, 4, 197, 203, 202, 4, 197, 198, 204, 4, 199, 205, 204, 4, 194, 200, 205, 4, 201, 207, 206, 4, 202, 208, 207, 4, 202, 203, 209, 4, 204, 210, 209, 4, 205, 211, 210, 4, 205, 200, 206, 4, 194, 199, 198, 4, 198, 197, 194, 4, 197, 196, 194, 4, 211, 206, 209, 4, 206, 207, 209, 4, 207, 208, 209, 4, 212, 213, 219, 4, 214, 220, 219, 4, 215, 221, 220, 4, 215, 216, 222, 4, 217, 223, 222, 4, 212, 218, 223, 4, 219, 225, 224, 4, 220, 226, 225, 4, 220, 221, 227, 4, 222, 228, 227, 4, 223, 229, 228, 4, 223, 218, 224, 4, 212, 217, 216, 4, 216, 215, 212, 4, 215, 214, 212, 4, 229, 224, 227, 4, 224, 225, 227, 4, 225, 226, 227, 4, 230, 231, 237, 4, 232, 238, 237, 4, 233, 239, 238, 4, 233, 234, 240, 4, 235, 241, 240, 4, 230, 236, 241, 4, 237, 243, 242, 4, 238, 244, 243, 4, 238, 239, 245, 4, 240, 246, 245, 4, 241, 247, 246, 4, 241, 236, 242, 4, 230, 235, 232, 4, 235, 234, 232, 4, 234, 233, 232, 4, 247, 242, 243, 4, 243, 244, 245, 4, 245, 246, 243, 4, 248, 249, 255, 4, 250, 256, 255, 4, 251, 257, 256, 4, 251, 252, 258, 4, 253, 259, 258, 4, 248, 254, 259, 4, 255, 261, 260, 4, 256, 262, 261, 4, 256, 257, 263, 4, 258, 264, 263, 4, 259, 265, 264, 4, 259, 254, 260, 4, 248, 253, 252, 4, 252, 251, 248, 4, 251, 250, 248, 4, 265, 260, 263, 4, 260, 261, 263, 4, 261, 262, 263, 4, 266, 267, 281, 2, 267, 268, 282, 2, 268, 269, 283, 2, 270, 284, 283, 2, 271, 285, 284, 2, 272, 286, 285, 2, 273, 287, 286, 2, 273, 274, 288, 2, 274, 275, 289, 2, 275, 276, 290, 2, 277, 291, 290, 2, 278, 292, 291, 2, 279, 293, 292, 2, 266, 280, 293, 2, 281, 295, 294, 2, 282, 296, 295, 2, 283, 297, 296, 2, 284, 298, 297, 2, 284, 285, 299, 2, 285, 286, 300, 2, 286, 287, 301, 2, 288, 302, 301, 2, 289, 303, 302, 2, 290, 304, 303, 2, 291, 305, 304, 2, 291, 292, 306, 2, 292, 293, 307, 2, 293, 280, 294, 2, 266, 279, 267, 2, 279, 278, 267, 2, 278, 277, 268, 2, 277, 276, 269, 2, 268, 277, 269, 2, 276, 275, 271, 2, 275, 274, 272, 2, 274, 273, 272, 2, 272, 271, 275, 2, 271, 270, 276, 2, 270, 269, 276, 2, 307, 294, 295, 2, 295, 296, 307, 2, 296, 297, 306, 2, 307, 296, 306, 2, 297, 298, 304, 2, 298, 299, 303, 2, 299, 300, 303, 2, 300, 301, 302, 2, 303, 300, 302, 2, 303, 304, 298, 2, 304, 305, 297, 2, 309, 325, 324, 1, 310, 326, 325, 1, 311, 327, 326, 1, 312, 328, 327, 1, 313, 329, 328, 1, 314, 330, 329, 1, 315, 331, 330, 1, 316, 332, 331, 1, 317, 333, 332, 1, 318, 334, 333, 1, 319, 335, 334, 1, 320, 336, 335, 1, 321, 337, 336, 1, 322, 338, 337, 1, 323, 339, 338, 1, 308, 324, 339, 1, 308, 323, 309, 1, 323, 322, 310, 1, 322, 321, 310, 1, 321, 320, 311, 1, 310, 321, 311, 1, 320, 319, 312, 1, 319, 318, 313, 1, 312, 319, 313, 1, 318, 317, 314, 1, 317, 316, 315, 1, 314, 317, 315, 1, 314, 313, 318, 1, 312, 311, 320, 1, 339, 324, 325, 1, 325, 326, 339, 1, 326, 327, 338, 1, 339, 326, 338, 1, 327, 328, 336, 1, 328, 329, 335, 1, 329, 330, 335, 1, 330, 331, 334, 1, 335, 330, 334, 1, 331, 332, 333, 1, 333, 334, 331, 1, 335, 336, 328, 1, 336, 337, 327, 1]], "shell1": [[-11, 40, 9, 11, 8, 9, 4, 4, 11, -14, 36, 8, -11, 40, 7, 11, 8, 7, 4, 4, 9, -14, 36, 6, 11, 40, 9, -11, 8, 9, -4, 4, 11, 14, 36, 8, 11, 40, 7, -11, 8, 7, -4, 4, 9, 14, 36, 6], [3, 1, 0, 3, 7, 5, 6, 3, 1, 4, 0, 3, 1, 6, 5, 3, 3, 6, 2, 3, 3, 4, 7, 3, 9, 11, 8, 3, 15, 13, 12, 3, 12, 9, 8, 3, 9, 14, 10, 3, 14, 11, 10, 3, 11, 12, 8, 3, 3, 2, 1, 3, 7, 4, 5, 3, 1, 5, 4, 3, 1, 2, 6, 3, 3, 7, 6, 3, 3, 0, 4, 3, 9, 10, 11, 3, 15, 14, 13, 3, 12, 13, 9, 3, 9, 13, 14, 3, 14, 15, 11, 3, 11, 15, 12, 3]], "hood1": [[0, 3, 11, 3.83, 3, 10.16, 7.07, 3, 7.78, 9.24, 3, 4.21, 10, 3, 0, 9.24, 3, -4.21, 7.07, 3, -7.78, 3.83, 3, -10.16, 0, 3, -11, -3.83, 3, -10.16, -7.07, 3, -7.78, -9.24, 3, -4.21, -10, 3, -0, -9.24, 3, 4.21, -7.07, 3, 7.78, -3.83, 3, 10.16, 0, 10, 10, 3.44, 10, 9.24, 6.36, 10, 7.07, 8.31, 10, 3.83, 9, 10, 0, 8.31, 10, -3.83, 6.36, 10, -7.07, 3.44, 10, -9.24, 0, 10, -10, -3.44, 10, -9.24, -6.36, 10, -7.07, -8.31, 10, -3.83, -9, 10, -0, -8.31, 10, 3.83, -6.36, 10, 7.07, -3.44, 10, 9.24, 0, 15, 2, 0.38, 15, 1.85, 0.71, 15, 1.41, 0.92, 15, 0.77, 1, 15, 0, 0.92, 15, -0.77, 0.71, 15, -1.41, 0.38, 15, -1.85, 0, 15, -2, -0.38, 15, -1.85, -0.71, 15, -1.41, -0.92, 15, -0.77, -1, 15, -0, -0.92, 15, 0.77, -0.71, 15, 1.41, -0.38, 15, 1.85, -8, -11, 4.1, -7.91, -11, 4.05, -7.91, -11, 3.95, -8, -11, 3.9, -8.09, -11, 3.95, -8.09, -11, 4.05, -8, -1, 10, -5.4, -1, 7, -5.4, -1, 1, -8, -1, -2, -10.6, -1, 1, -10.6, -1, 7, -8, 9, 4.1, -7.91, 9, 4.05, -7.91, 9, 3.95, -8, 9, 3.9, -8.09, 9, 3.95, -8.09, 9, 4.05, 8, -11, 4.1, 8.09, -11, 4.05, 8.09, -11, 3.95, 8, -11, 3.9, 7.91, -11, 3.95, 7.91, -11, 4.05, 8, -1, 10, 10.6, -1, 7, 10.6, -1, 1, 8, -1, -2, 5.4, -1, 1, 5.4, -1, 7, 8, 9, 4.1, 8.09, 9, 4.05, 8.09, 9, 3.95, 8, 9, 3.9, 7.91, 9, 3.95, 7.91, 9, 4.05, 0, -3, 10.1, 0.09, -3, 10.05, 0.09, -3, 9.95, 0, -3, 9.9, -0.09, -3, 9.95, -0.09, -3, 10.05, 0, 5, 12, 1.73, 5, 11, 1.73, 5, 9, 0, 5, 8, -1.73, 5, 9, -1.73, 5, 11, 0, 13, 10.1, 0.09, 13, 10.05, 0.09, 13, 9.95, 0, 13, 9.9, -0.09, 13, 9.95, -0.09, 13, 10.05], [1, 16, 0, 11, 2, 17, 1, 11, 3, 18, 2, 11, 4, 19, 3, 11, 4, 21, 20, 11, 5, 22, 21, 11, 6, 23, 22, 11, 7, 24, 23, 11, 9, 24, 8, 11, 10, 25, 9, 11, 11, 26, 10, 11, 12, 27, 11, 11, 12, 29, 28, 11, 13, 30, 29, 11, 14, 31, 30, 11, 15, 16, 31, 11, 17, 32, 16, 11, 18, 33, 17, 11, 19, 34, 18, 11, 20, 35, 19, 11, 20, 37, 36, 11, 21, 38, 37, 11, 22, 39, 38, 11, 23, 40, 39, 11, 25, 40, 24, 11, 26, 41, 25, 11, 27, 42, 26, 11, 28, 43, 27, 11, 28, 45, 44, 11, 29, 46, 45, 11, 30, 47, 46, 11, 31, 32, 47, 11, 2, 1, 15, 11, 45, 46, 35, 11, 48, 55, 54, 11, 49, 56, 55, 11, 51, 56, 50, 11, 51, 58, 57, 11, 53, 58, 52, 11, 48, 59, 53, 11, 55, 60, 54, 11, 56, 61, 55, 11, 56, 63, 62, 11, 58, 63, 57, 11, 59, 64, 58, 11, 59, 60, 65, 11, 52, 50, 48, 11, 63, 64, 65, 11, 66, 73, 72, 11, 68, 73, 67, 11, 69, 74, 68, 11, 69, 76, 75, 11, 70, 77, 76, 11, 66, 77, 71, 11, 73, 78, 72, 11, 74, 79, 73, 11, 74, 81, 80, 11, 76, 81, 75, 11, 77, 82, 76, 11, 77, 78, 83, 11, 70, 68, 66, 11, 81, 82, 83, 11, 85, 90, 84, 4, 86, 91, 85, 4, 87, 92, 86, 4, 88, 93, 87, 4, 89, 94, 88, 4, 84, 95, 89, 4, 91, 96, 90, 4, 92, 97, 91, 4, 93, 98, 92, 4, 94, 99, 93, 4, 95, 100, 94, 4, 90, 101, 95, 4, 86, 85, 84, 4, 100, 101, 97, 4, 1, 17, 16, 11, 2, 18, 17, 11, 3, 19, 18, 11, 4, 20, 19, 11, 4, 5, 21, 11, 5, 6, 22, 11, 6, 7, 23, 11, 7, 8, 24, 11, 9, 25, 24, 11, 10, 26, 25, 11, 11, 27, 26, 11, 12, 28, 27, 11, 12, 13, 29, 11, 13, 14, 30, 11, 14, 15, 31, 11, 15, 0, 16, 11, 17, 33, 32, 11, 18, 34, 33, 11, 19, 35, 34, 11, 20, 36, 35, 11, 20, 21, 37, 11, 21, 22, 38, 11, 22, 23, 39, 11, 23, 24, 40, 11, 25, 41, 40, 11, 26, 42, 41, 11, 27, 43, 42, 11, 28, 44, 43, 11, 28, 29, 45, 11, 29, 30, 46, 11, 30, 31, 47, 11, 31, 16, 32, 11, 0, 15, 1, 11, 15, 14, 2, 11, 14, 13, 2, 11, 13, 12, 3, 11, 2, 13, 3, 11, 12, 11, 4, 11, 11, 10, 5, 11, 4, 11, 5, 11, 10, 9, 7, 11, 9, 8, 7, 11, 7, 6, 10, 11, 6, 5, 10, 11, 4, 3, 12, 11, 47, 32, 33, 11, 33, 34, 47, 11, 34, 35, 46, 11, 47, 34, 46, 11, 35, 36, 44, 11, 36, 37, 43, 11, 37, 38, 43, 11, 38, 39, 42, 11, 43, 38, 42, 11, 39, 40, 41, 11, 41, 42, 39, 11, 43, 44, 36, 11, 44, 45, 35, 11, 48, 49, 55, 11, 49, 50, 56, 11, 51, 57, 56, 11, 51, 52, 58, 11, 53, 59, 58, 11, 48, 54, 59, 11, 55, 61, 60, 11, 56, 62, 61, 11, 56, 57, 63, 11, 58, 64, 63, 11, 59, 65, 64, 11, 59, 54, 60, 11, 48, 53, 52, 11, 52, 51, 50, 11, 50, 49, 48, 11, 65, 60, 63, 11, 60, 61, 63, 11, 61, 62, 63, 11, 66, 67, 73, 11, 68, 74, 73, 11, 69, 75, 74, 11, 69, 70, 76, 11, 70, 71, 77, 11, 66, 72, 77, 11, 73, 79, 78, 11, 74, 80, 79, 11, 74, 75, 81, 11, 76, 82, 81, 11, 77, 83, 82, 11, 77, 72, 78, 11, 66, 71, 70, 11, 70, 69, 68, 11, 68, 67, 66, 11, 83, 78, 81, 11, 78, 79, 81, 11, 79, 80, 81, 11, 85, 91, 90, 4, 86, 92, 91, 4, 87, 93, 92, 4, 88, 94, 93, 4, 89, 95, 94, 4, 84, 90, 95, 4, 91, 97, 96, 4, 92, 98, 97, 4, 93, 99, 98, 4, 94, 100, 99, 4, 95, 101, 100, 4, 90, 96, 101, 4, 84, 89, 86, 4, 89, 88, 86, 4, 88, 87, 86, 4, 101, 96, 97, 4, 97, 98, 99, 4, 99, 100, 97, 4]], "pendant1": [[-10, 39, 10, 0, 24, 14, 0, 26, 14, -9, 39, 10, -10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, -9, 39, 9.35, 10, 39, 10, 0, 24, 14, 0, 26, 14, 9, 39, 10, 10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, 9, 39, 9.35, 0, 20, 14.1, 0.1, 20, 14.03, 0.06, 20, 13.92, -0.06, 20, 13.92, -0.1, 20, 14.03, 0, 26, 16, 3.8, 26, 14.62, 2.35, 26, 12.38, -2.35, 26, 12.38, -3.8, 26, 14.62, 0, 32, 14.1, 0.1, 32, 14.03, 0.06, 32, 13.92, -0.06, 32, 13.92, -0.1, 32, 14.03], [0, 2, 3, 4, 6, 4, 7, 4, 0, 5, 1, 4, 5, 2, 1, 4, 6, 3, 2, 4, 7, 0, 3, 4, 8, 10, 9, 4, 12, 14, 15, 4, 8, 13, 12, 4, 10, 13, 9, 4, 11, 14, 10, 4, 8, 15, 11, 4, 17, 21, 16, 12, 17, 23, 22, 12, 19, 23, 18, 12, 20, 24, 19, 12, 20, 21, 25, 12, 21, 27, 26, 12, 23, 27, 22, 12, 24, 28, 23, 12, 24, 30, 29, 12, 21, 30, 25, 12, 19, 18, 17, 12, 27, 29, 30, 12, 0, 1, 2, 4, 6, 5, 4, 4, 0, 4, 5, 4, 5, 6, 2, 4, 6, 7, 3, 4, 7, 4, 0, 4, 8, 11, 10, 4, 12, 13, 14, 4, 8, 9, 13, 4, 10, 14, 13, 4, 11, 15, 14, 4, 8, 12, 15, 4, 17, 22, 21, 12, 17, 18, 23, 12, 19, 24, 23, 12, 20, 25, 24, 12, 20, 16, 21, 12, 21, 22, 27, 12, 23, 28, 27, 12, 24, 29, 28, 12, 24, 25, 30, 12, 21, 26, 30, 12, 16, 20, 17, 12, 20, 19, 17, 12, 30, 26, 27, 12, 27, 28, 29, 12]], "pad2": [[0, -6, 8, 3.32, -6, 7.52, 6.24, -6, 6.13, 8.4, -6, 4, 9.55, -6, 1.39, 9.55, -6, -1.39, 8.4, -6, -4, 6.24, -6, -6.13, 3.32, -6, -7.52, 0, -6, -8, -3.32, -6, -7.52, -6.24, -6, -6.13, -8.4, -6, -4, -9.55, -6, -1.39, -9.55, -6, 1.39, -8.4, -6, 4, -6.24, -6, 6.13, -3.32, -6, 7.52, 0, -2, 8.6, 3.54, -2, 8.08, 6.65, -2, 6.59, 8.96, -2, 4.3, 10.19, -2, 1.49, 10.19, -2, -1.49, 8.96, -2, -4.3, 6.65, -2, -6.59, 3.54, -2, -8.08, 0, -2, -8.6, -3.54, -2, -8.08, -6.65, -2, -6.59, -8.96, -2, -4.3, -10.19, -2, -1.49, -10.19, -2, 1.49, -8.96, -2, 4.3, -6.65, -2, 6.59, -3.54, -2, 8.08, 0, 1, 8.7, 3.51, 1, 8.18, 6.6, 1, 6.66, 8.89, 1, 4.35, 10.11, 1, 1.51, 10.11, 1, -1.51, 8.89, 1, -4.35, 6.6, 1, -6.66, 3.51, 1, -8.18, 0, 1, -8.7, -3.51, 1, -8.18, -6.6, 1, -6.66, -8.89, 1, -4.35, -10.11, 1, -1.51, -10.11, 1, 1.51, -8.89, 1, 4.35, -6.6, 1, 6.66, -3.51, 1, 8.18, 0, 4, 7.8, 2.89, 4, 7.33, 5.42, 4, 5.98, 7.31, 4, 3.9, 8.31, 4, 1.35, 8.31, 4, -1.35, 7.31, 4, -3.9, 5.42, 4, -5.98, 2.89, 4, -7.33, 0, 4, -7.8, -2.89, 4, -7.33, -5.42, 4, -5.98, -7.31, 4, -3.9, -8.31, 4, -1.35, -8.31, 4, 1.35, -7.31, 4, 3.9, -5.42, 4, 5.98, -2.89, 4, 7.33, 0, 6, 6, 2.26, 6, 5.64, 4.24, 6, 4.6, 5.71, 6, 3, 6.5, 6, 1.04, 6.5, 6, -1.04, 5.71, 6, -3, 4.24, 6, -4.6, 2.26, 6, -5.64, 0, 6, -6, -2.26, 6, -5.64, -4.24, 6, -4.6, -5.71, 6, -3, -6.5, 6, -1.04, -6.5, 6, 1.04, -5.71, 6, 3, -4.24, 6, 4.6, -2.26, 6, 5.64, 0, 7.8, 3, 1.03, 7.8, 2.82, 1.93, 7.8, 2.3, 2.6, 7.8, 1.5, 2.95, 7.8, 0.52, 2.95, 7.8, -0.52, 2.6, 7.8, -1.5, 1.93, 7.8, -2.3, 1.03, 7.8, -2.82, 0, 7.8, -3, -1.03, 7.8, -2.82, -1.93, 7.8, -2.3, -2.6, 7.8, -1.5, -2.95, 7.8, -0.52, -2.95, 7.8, 0.52, -2.6, 7.8, 1.5, -1.93, 7.8, 2.3, -1.03, 7.8, 2.82, 0, 8.3, 1, 0.34, 8.3, 0.94, 0.64, 8.3, 0.77, 0.87, 8.3, 0.5, 0.98, 8.3, 0.17, 0.98, 8.3, -0.17, 0.87, 8.3, -0.5, 0.64, 8.3, -0.77, 0.34, 8.3, -0.94, 0, 8.3, -1, -0.34, 8.3, -0.94, -0.64, 8.3, -0.77, -0.87, 8.3, -0.5, -0.98, 8.3, -0.17, -0.98, 8.3, 0.17, -0.87, 8.3, 0.5, -0.64, 8.3, 0.77, -0.34, 8.3, 0.94, 0, -6, 8.45, 3.91, -6, 7.81, 7.22, -6, 5.98, 9.43, -6, 3.23, 10.21, -6, 0, 9.43, -6, -3.23, 7.22, -6, -5.98, 3.91, -6, -7.81, 0, -6, -8.45, -3.91, -6, -7.81, -7.22, -6, -5.98, -9.43, -6, -3.23, -10.21, -6, -0, -9.43, -6, 3.23, -7.22, -6, 5.98, -3.91, -6, 7.81, 0, -4.64, 8.45, 3.91, -4.64, 7.81, 7.22, -4.64, 5.98, 9.43, -4.64, 3.23, 10.21, -4.64, 0, 9.43, -4.64, -3.23, 7.22, -4.64, -5.98, 3.91, -4.64, -7.81, 0, -4.64, -8.45, -3.91, -4.64, -7.81, -7.22, -4.64, -5.98, -9.43, -4.64, -3.23, -10.21, -4.64, -0, -9.43, -4.64, 3.23, -7.22, -4.64, 5.98, -3.91, -4.64, 7.81, -5.43, -4.69, -7.15, -5.35, -4.69, -7.2, -5.35, -4.69, -7.3, -5.43, -4.69, -7.35, -5.52, -4.69, -7.3, -5.52, -4.69, -7.2, -5.43, -4, -6.4, -4.83, -4, -6.82, -4.83, -4, -7.68, -5.43, -4, -8.1, -6.03, -4, -7.68, -6.03, -4, -6.82, -5.43, -3.31, -7.15, -5.35, -3.31, -7.2, -5.35, -3.31, -7.3, -5.43, -3.31, -7.35, -5.52, -3.31, -7.3, -5.52, -3.31, -7.2, 0, -4.69, -8.4, 0.09, -4.69, -8.45, 0.09, -4.69, -8.55, 0, -4.69, -8.6, -0.09, -4.69, -8.55, -0.09, -4.69, -8.45, 0, -4, -7.65, 0.6, -4, -8.07, 0.6, -4, -8.93, 0, -4, -9.35, -0.6, -4, -8.93, -0.6, -4, -8.07, 0, -3.31, -8.4, 0.09, -3.31, -8.45, 0.09, -3.31, -8.55, 0, -3.31, -8.6, -0.09, -3.31, -8.55, -0.09, -3.31, -8.45, 5.43, -4.69, -7.15, 5.52, -4.69, -7.2, 5.52, -4.69, -7.3, 5.43, -4.69, -7.35, 5.35, -4.69, -7.3, 5.35, -4.69, -7.2, 5.43, -4, -6.4, 6.03, -4, -6.82, 6.03, -4, -7.68, 5.43, -4, -8.1, 4.83, -4, -7.68, 4.83, -4, -6.82, 5.43, -3.31, -7.15, 5.52, -3.31, -7.2, 5.52, -3.31, -7.3, 5.43, -3.31, -7.35, 5.35, -3.31, -7.3, 5.35, -3.31, -7.2, 0, -2.4, -8.5, 0.1, -2.4, -8.6, 0, -2.4, -8.7, -0.1, -2.4, -8.6, 0, 1, -7.6, 2.4, 1, -8.6, 0, 1, -9.6, -2.4, 1, -8.6, 0, 4.4, -8.5, 0.1, 4.4, -8.6, 0, 4.4, -8.7, -0.1, 4.4, -8.6, -5.43, -4.69, 7.35, -5.35, -4.69, 7.3, -5.35, -4.69, 7.2, -5.43, -4.69, 7.15, -5.52, -4.69, 7.2, -5.52, -4.69, 7.3, -5.43, -4, 8.1, -4.83, -4, 7.68, -4.83, -4, 6.82, -5.43, -4, 6.4, -6.03, -4, 6.82, -6.03, -4, 7.68, -5.43, -3.31, 7.35, -5.35, -3.31, 7.3, -5.35, -3.31, 7.2, -5.43, -3.31, 7.15, -5.52, -3.31, 7.2, -5.52, -3.31, 7.3, 0, -4.69, 8.6, 0.09, -4.69, 8.55, 0.09, -4.69, 8.45, 0, -4.69, 8.4, -0.09, -4.69, 8.45, -0.09, -4.69, 8.55, 0, -4, 9.35, 0.6, -4, 8.93, 0.6, -4, 8.07, 0, -4, 7.65, -0.6, -4, 8.07, -0.6, -4, 8.93, 0, -3.31, 8.6, 0.09, -3.31, 8.55, 0.09, -3.31, 8.45, 0, -3.31, 8.4, -0.09, -3.31, 8.45, -0.09, -3.31, 8.55, 5.43, -4.69, 7.35, 5.52, -4.69, 7.3, 5.52, -4.69, 7.2, 5.43, -4.69, 7.15, 5.35, -4.69, 7.2, 5.35, -4.69, 7.3, 5.43, -4, 8.1, 6.03, -4, 7.68, 6.03, -4, 6.82, 5.43, -4, 6.4, 4.83, -4, 6.82, 4.83, -4, 7.68, 5.43, -3.31, 7.35, 5.52, -3.31, 7.3, 5.52, -3.31, 7.2, 5.43, -3.31, 7.15, 5.35, -3.31, 7.2, 5.35, -3.31, 7.3, 0, -2.4, 8.7, 0.1, -2.4, 8.6, 0, -2.4, 8.5, -0.1, -2.4, 8.6, 0, 1, 9.6, 2.4, 1, 8.6, 0, 1, 7.6, -2.4, 1, 8.6, 0, 4.4, 8.7, 0.1, 4.4, 8.6, 0, 4.4, 8.5, -0.1, 4.4, 8.6, 0, -10, 7.1, 3.37, -10, 6.4, 6.07, -10, 4.43, 7.57, -10, 1.58, 7.57, -10, -1.58, 6.07, -10, -4.43, 3.37, -10, -6.4, 0, -10, -7.1, -3.37, -10, -6.4, -6.07, -10, -4.43, -7.57, -10, -1.58, -7.57, -10, 1.58, -6.07, -10, 4.43, -3.37, -10, 6.4, 0, -8, 8.1, 4.04, -8, 7.3, 7.28, -8, 5.05, 9.08, -8, 1.8, 9.08, -8, -1.8, 7.28, -8, -5.05, 4.04, -8, -7.3, 0, -8, -8.1, -4.04, -8, -7.3, -7.28, -8, -5.05, -9.08, -8, -1.8, -9.08, -8, 1.8, -7.28, -8, 5.05, -4.04, -8, 7.3, 0, -5, 8.25, 4.21, -5, 7.43, 7.58, -5, 5.14, 9.46, -5, 1.84, 9.46, -5, -1.84, 7.58, -5, -5.14, 4.21, -5, -7.43, 0, -5, -8.25, -4.21, -5, -7.43, -7.58, -5, -5.14, -9.46, -5, -1.84, -9.46, -5, 1.84, -7.58, -5, 5.14, -4.21, -5, 7.43, 0, -10, 7.5, 3.34, -10, 6.93, 6.17, -10, 5.3, 8.07, -10, 2.87, 8.73, -10, 0, 8.07, -10, -2.87, 6.17, -10, -5.3, 3.34, -10, -6.93, 0, -10, -7.5, -3.34, -10, -6.93, -6.17, -10, -5.3, -8.07, -10, -2.87, -8.73, -10, -0, -8.07, -10, 2.87, -6.17, -10, 5.3, -3.34, -10, 6.93, 0, -9.15, 7.5, 3.34, -9.15, 6.93, 6.17, -9.15, 5.3, 8.07, -9.15, 2.87, 8.73, -9.15, 0, 8.07, -9.15, -2.87, 6.17, -9.15, -5.3, 3.34, -9.15, -6.93, 0, -9.15, -7.5, -3.34, -9.15, -6.93, -6.17, -9.15, -5.3, -8.07, -9.15, -2.87, -8.73, -9.15, -0, -8.07, -9.15, 2.87, -6.17, -9.15, 5.3, -3.34, -9.15, 6.93, 0, 2, 9, 3.71, 2, 8.31, 6.86, 2, 6.36, 8.96, 2, 3.44, 9.7, 2, 0, 8.96, 2, -3.44, 6.86, 2, -6.36, 3.71, 2, -8.31, 0, 2, -9, -3.71, 2, -8.31, -6.86, 2, -6.36, -8.96, 2, -3.44, -9.7, 2, -0, -8.96, 2, 3.44, -6.86, 2, 6.36, -3.71, 2, 8.31, 0, 4, 9, 3.71, 4, 8.31, 6.86, 4, 6.36, 8.96, 4, 3.44, 9.7, 4, 0, 8.96, 4, -3.44, 6.86, 4, -6.36, 3.71, 4, -8.31, 0, 4, -9, -3.71, 4, -8.31, -6.86, 4, -6.36, -8.96, 4, -3.44, -9.7, 4, -0, -8.96, 4, 3.44, -6.86, 4, 6.36, -3.71, 4, 8.31], [1, 18, 0, 2, 2, 19, 1, 2, 3, 20, 2, 2, 4, 21, 3, 2, 5, 22, 4, 2, 5, 24, 23, 2, 6, 25, 24, 2, 7, 26, 25, 2, 8, 27, 26, 2, 10, 27, 9, 2, 11, 28, 10, 2, 12, 29, 11, 2, 13, 30, 12, 2, 14, 31, 13, 2, 14, 33, 32, 2, 15, 34, 33, 2, 16, 35, 34, 2, 17, 18, 35, 2, 18, 37, 36, 2, 19, 38, 37, 2, 20, 39, 38, 2, 21, 40, 39, 2, 22, 41, 40, 2, 24, 41, 23, 2, 25, 42, 24, 2, 26, 43, 25, 2, 27, 44, 26, 2, 27, 46, 45, 2, 28, 47, 46, 2, 29, 48, 47, 2, 30, 49, 48, 2, 31, 50, 49, 2, 33, 50, 32, 2, 34, 51, 33, 2, 35, 52, 34, 2, 18, 53, 35, 2, 36, 55, 54, 2, 37, 56, 55, 2, 38, 57, 56, 2, 39, 58, 57, 2, 40, 59, 58, 2, 42, 59, 41, 2, 43, 60, 42, 2, 44, 61, 43, 2, 45, 62, 44, 2, 45, 64, 63, 2, 46, 65, 64, 2, 47, 66, 65, 2, 48, 67, 66, 2, 49, 68, 67, 2, 51, 68, 50, 2, 52, 69, 51, 2, 53, 70, 52, 2, 36, 71, 53, 2, 54, 73, 72, 2, 55, 74, 73, 2, 56, 75, 74, 2, 57, 76, 75, 2, 59, 76, 58, 2, 60, 77, 59, 2, 61, 78, 60, 2, 62, 79, 61, 2, 63, 80, 62, 2, 63, 82, 81, 2, 64, 83, 82, 2, 65, 84, 83, 2, 66, 85, 84, 2, 68, 85, 67, 2, 69, 86, 68, 2, 70, 87, 69, 2, 71, 88, 70, 2, 54, 89, 71, 2, 72, 91, 90, 2, 73, 92, 91, 2, 74, 93, 92, 2, 75, 94, 93, 2, 77, 94, 76, 2, 78, 95, 77, 2, 79, 96, 78, 2, 80, 97, 79, 2, 81, 98, 80, 2, 81, 100, 99, 2, 82, 101, 100, 2, 83, 102, 101, 2, 84, 103, 102, 2, 86, 103, 85, 2, 87, 104, 86, 2, 88, 105, 87, 2, 89, 106, 88, 2, 72, 107, 89, 2, 91, 108, 90, 2, 92, 109, 91, 2, 93, 110, 92, 2, 94, 111, 93, 2, 95, 112, 94, 2, 96, 113, 95, 2, 97, 114, 96, 2, 98, 115, 97, 2, 99, 116, 98, 2, 100, 117, 99, 2, 101, 118, 100, 2, 102, 119, 101, 2, 103, 120, 102, 2, 104, 121, 103, 2, 105, 122, 104, 2, 106, 123, 105, 2, 107, 124, 106, 2, 90, 125, 107, 2, 1, 0, 8, 2, 123, 125, 111, 2, 127, 142, 126, 4, 128, 143, 127, 4, 129, 144, 128, 4, 130, 145, 129, 4, 131, 146, 130, 4, 132, 147, 131, 4, 133, 148, 132, 4, 134, 149, 133, 4, 135, 150, 134, 4, 136, 151, 135, 4, 137, 152, 136, 4, 138, 153, 137, 4, 139, 154, 138, 4, 140, 155, 139, 4, 141, 156, 140, 4, 126, 157, 141, 4, 127, 126, 134, 4, 155, 156, 153, 4, 158, 165, 164, 4, 160, 165, 159, 4, 161, 166, 160, 4, 161, 168, 167, 4, 163, 168, 162, 4, 158, 169, 163, 4, 165, 170, 164, 4, 166, 171, 165, 4, 166, 173, 172, 4, 168, 173, 167, 4, 169, 174, 168, 4, 169, 170, 175, 4, 160, 159, 158, 4, 173, 174, 175, 4, 176, 183, 182, 4, 178, 183, 177, 4, 179, 184, 178, 4, 179, 186, 185, 4, 181, 186, 180, 4, 176, 187, 181, 4, 183, 188, 182, 4, 184, 189, 183, 4, 184, 191, 190, 4, 186, 191, 185, 4, 187, 192, 186, 4, 187, 188, 193, 4, 178, 177, 176, 4, 192, 193, 189, 4, 194, 201, 200, 4, 196, 201, 195, 4, 197, 202, 196, 4, 197, 204, 203, 4, 199, 204, 198, 4, 194, 205, 199, 4, 201, 206, 200, 4, 202, 207, 201, 4, 202, 209, 208, 4, 204, 209, 203, 4, 205, 210, 204, 4, 205, 206, 211, 4, 196, 195, 194, 4, 209, 210, 211, 4, 213, 216, 212, 4, 213, 218, 217, 4, 215, 218, 214, 4, 215, 216, 219, 4, 216, 221, 220, 4, 218, 221, 217, 4, 218, 223, 222, 4, 216, 223, 219, 4, 214, 212, 215, 4, 220, 222, 223, 4, 224, 231, 230, 4, 226, 231, 225, 4, 227, 232, 226, 4, 227, 234, 233, 4, 229, 234, 228, 4, 224, 235, 229, 4, 231, 236, 230, 4, 232, 237, 231, 4, 232, 239, 238, 4, 234, 239, 233, 4, 235, 240, 234, 4, 235, 236, 241, 4, 226, 225, 224, 4, 239, 240, 241, 4, 242, 249, 248, 4, 244, 249, 243, 4, 245, 250, 244, 4, 245, 252, 251, 4, 247, 252, 246, 4, 242, 253, 247, 4, 249, 254, 248, 4, 250, 255, 249, 4, 250, 257, 256, 4, 252, 257, 251, 4, 253, 258, 252, 4, 253, 254, 259, 4, 244, 243, 242, 4, 258, 259, 255, 4, 260, 267, 266, 4, 262, 267, 261, 4, 263, 268, 262, 4, 263, 270, 269, 4, 265, 270, 264, 4, 260, 271, 265, 4, 267, 272, 266, 4, 268, 273, 267, 4, 268, 275, 274, 4, 270, 275, 269, 4, 271, 276, 270, 4, 271, 272, 277, 4, 262, 261, 260, 4, 275, 276, 277, 4, 279, 282, 278, 4, 279, 284, 283, 4, 281, 284, 280, 4, 281, 282, 285, 4, 282, 287, 286, 4, 284, 287, 283, 4, 284, 289, 288, 4, 282, 289, 285, 4, 280, 278, 281, 4, 286, 288, 289, 4, 291, 304, 290, 2, 292, 305, 291, 2, 293, 306, 292, 2, 294, 307, 293, 2, 294, 309, 308, 2, 295, 310, 309, 2, 296, 311, 310, 2, 298, 311, 297, 2, 299, 312, 298, 2, 300, 313, 299, 2, 301, 314, 300, 2, 301, 316, 315, 2, 302, 317, 316, 2, 303, 304, 317, 2, 305, 318, 304, 2, 306, 319, 305, 2, 307, 320, 306, 2, 308, 321, 307, 2, 308, 323, 322, 2, 309, 324, 323, 2, 310, 325, 324, 2, 312, 325, 311, 2, 313, 326, 312, 2, 314, 327, 313, 2, 315, 328, 314, 2, 315, 330, 329, 2, 316, 331, 330, 2, 317, 318, 331, 2, 291, 290, 296, 2, 330, 331, 327, 2, 333, 348, 332, 1, 334, 349, 333, 1, 335, 350, 334, 1, 336, 351, 335, 1, 337, 352, 336, 1, 338, 353, 337, 1, 339, 354, 338, 1, 340, 355, 339, 1, 341, 356, 340, 1, 342, 357, 341, 1, 343, 358, 342, 1, 344, 359, 343, 1, 345, 360, 344, 1, 346, 361, 345, 1, 347, 362, 346, 1, 332, 363, 347, 1, 333, 332, 340, 1, 361, 362, 359, 1, 365, 380, 364, 1, 366, 381, 365, 1, 367, 382, 366, 1, 368, 383, 367, 1, 369, 384, 368, 1, 370, 385, 369, 1, 371, 386, 370, 1, 372, 387, 371, 1, 373, 388, 372, 1, 374, 389, 373, 1, 375, 390, 374, 1, 376, 391, 375, 1, 377, 392, 376, 1, 378, 393, 377, 1, 379, 394, 378, 1, 364, 395, 379, 1, 365, 364, 372, 1, 393, 394, 391, 1, 1, 19, 18, 2, 2, 20, 19, 2, 3, 21, 20, 2, 4, 22, 21, 2, 5, 23, 22, 2, 5, 6, 24, 2, 6, 7, 25, 2, 7, 8, 26, 2, 8, 9, 27, 2, 10, 28, 27, 2, 11, 29, 28, 2, 12, 30, 29, 2, 13, 31, 30, 2, 14, 32, 31, 2, 14, 15, 33, 2, 15, 16, 34, 2, 16, 17, 35, 2, 17, 0, 18, 2, 18, 19, 37, 2, 19, 20, 38, 2, 20, 21, 39, 2, 21, 22, 40, 2, 22, 23, 41, 2, 24, 42, 41, 2, 25, 43, 42, 2, 26, 44, 43, 2, 27, 45, 44, 2, 27, 28, 46, 2, 28, 29, 47, 2, 29, 30, 48, 2, 30, 31, 49, 2, 31, 32, 50, 2, 33, 51, 50, 2, 34, 52, 51, 2, 35, 53, 52, 2, 18, 36, 53, 2, 36, 37, 55, 2, 37, 38, 56, 2, 38, 39, 57, 2, 39, 40, 58, 2, 40, 41, 59, 2, 42, 60, 59, 2, 43, 61, 60, 2, 44, 62, 61, 2, 45, 63, 62, 2, 45, 46, 64, 2, 46, 47, 65, 2, 47, 48, 66, 2, 48, 49, 67, 2, 49, 50, 68, 2, 51, 69, 68, 2, 52, 70, 69, 2, 53, 71, 70, 2, 36, 54, 71, 2, 54, 55, 73, 2, 55, 56, 74, 2, 56, 57, 75, 2, 57, 58, 76, 2, 59, 77, 76, 2, 60, 78, 77, 2, 61, 79, 78, 2, 62, 80, 79, 2, 63, 81, 80, 2, 63, 64, 82, 2, 64, 65, 83, 2, 65, 66, 84, 2, 66, 67, 85, 2, 68, 86, 85, 2, 69, 87, 86, 2, 70, 88, 87, 2, 71, 89, 88, 2, 54, 72, 89, 2, 72, 73, 91, 2, 73, 74, 92, 2, 74, 75, 93, 2, 75, 76, 94, 2, 77, 95, 94, 2, 78, 96, 95, 2, 79, 97, 96, 2, 80, 98, 97, 2, 81, 99, 98, 2, 81, 82, 100, 2, 82, 83, 101, 2, 83, 84, 102, 2, 84, 85, 103, 2, 86, 104, 103, 2, 87, 105, 104, 2, 88, 106, 105, 2, 89, 107, 106, 2, 72, 90, 107, 2, 91, 109, 108, 2, 92, 110, 109, 2, 93, 111, 110, 2, 94, 112, 111, 2, 95, 113, 112, 2, 96, 114, 113, 2, 97, 115, 114, 2, 98, 116, 115, 2, 99, 117, 116, 2, 100, 118, 117, 2, 101, 119, 118, 2, 102, 120, 119, 2, 103, 121, 120, 2, 104, 122, 121, 2, 105, 123, 122, 2, 106, 124, 123, 2, 107, 125, 124, 2, 90, 108, 125, 2, 0, 17, 10, 2, 17, 16, 10, 2, 16, 15, 12, 2, 15, 14, 12, 2, 14, 13, 12, 2, 12, 11, 16, 2, 11, 10, 16, 2, 10, 9, 0, 2, 9, 8, 0, 2, 8, 7, 2, 2, 7, 6, 2, 2, 6, 5, 4, 2, 4, 3, 6, 2, 3, 2, 6, 2, 2, 1, 8, 2, 125, 108, 109, 2, 109, 110, 111, 2, 111, 112, 113, 2, 113, 114, 115, 2, 115, 116, 117, 2, 117, 118, 119, 2, 119, 120, 121, 2, 121, 122, 123, 2, 123, 124, 125, 2, 125, 109, 111, 2, 111, 113, 115, 2, 115, 117, 111, 2, 117, 119, 111, 2, 119, 121, 111, 2, 121, 123, 111, 2, 127, 143, 142, 4, 128, 144, 143, 4, 129, 145, 144, 4, 130, 146, 145, 4, 131, 147, 146, 4, 132, 148, 147, 4, 133, 149, 148, 4, 134, 150, 149, 4, 135, 151, 150, 4, 136, 152, 151, 4, 137, 153, 152, 4, 138, 154, 153, 4, 139, 155, 154, 4, 140, 156, 155, 4, 141, 157, 156, 4, 126, 142, 157, 4, 126, 141, 134, 4, 141, 140, 135, 4, 134, 141, 135, 4, 140, 139, 137, 4, 139, 138, 137, 4, 137, 136, 140, 4, 136, 135, 140, 4, 134, 133, 127, 4, 133, 132, 128, 4, 132, 131, 128, 4, 131, 130, 129, 4, 128, 131, 129, 4, 128, 127, 133, 4, 157, 142, 150, 4, 142, 143, 149, 4, 143, 144, 149, 4, 144, 145, 148, 4, 149, 144, 148, 4, 145, 146, 147, 4, 147, 148, 145, 4, 149, 150, 142, 4, 150, 151, 157, 4, 151, 152, 157, 4, 152, 153, 156, 4, 157, 152, 156, 4, 153, 154, 155, 4, 158, 159, 165, 4, 160, 166, 165, 4, 161, 167, 166, 4, 161, 162, 168, 4, 163, 169, 168, 4, 158, 164, 169, 4, 165, 171, 170, 4, 166, 172, 171, 4, 166, 167, 173, 4, 168, 174, 173, 4, 169, 175, 174, 4, 169, 164, 170, 4, 158, 163, 162, 4, 162, 161, 158, 4, 161, 160, 158, 4, 175, 170, 173, 4, 170, 171, 173, 4, 171, 172, 173, 4, 176, 177, 183, 4, 178, 184, 183, 4, 179, 185, 184, 4, 179, 180, 186, 4, 181, 187, 186, 4, 176, 182, 187, 4, 183, 189, 188, 4, 184, 190, 189, 4, 184, 185, 191, 4, 186, 192, 191, 4, 187, 193, 192, 4, 187, 182, 188, 4, 176, 181, 178, 4, 181, 180, 178, 4, 180, 179, 178, 4, 193, 188, 189, 4, 189, 190, 191, 4, 191, 192, 189, 4, 194, 195, 201, 4, 196, 202, 201, 4, 197, 203, 202, 4, 197, 198, 204, 4, 199, 205, 204, 4, 194, 200, 205, 4, 201, 207, 206, 4, 202, 208, 207, 4, 202, 203, 209, 4, 204, 210, 209, 4, 205, 211, 210, 4, 205, 200, 206, 4, 194, 199, 198, 4, 198, 197, 194, 4, 197, 196, 194, 4, 211, 206, 209, 4, 206, 207, 209, 4, 207, 208, 209, 4, 213, 217, 216, 4, 213, 214, 218, 4, 215, 219, 218, 4, 215, 212, 216, 4, 216, 217, 221, 4, 218, 222, 221, 4, 218, 219, 223, 4, 216, 220, 223, 4, 214, 213, 212, 4, 220, 221, 222, 4, 224, 225, 231, 4, 226, 232, 231, 4, 227, 233, 232, 4, 227, 228, 234, 4, 229, 235, 234, 4, 224, 230, 235, 4, 231, 237, 236, 4, 232, 238, 237, 4, 232, 233, 239, 4, 234, 240, 239, 4, 235, 241, 240, 4, 235, 230, 236, 4, 224, 229, 228, 4, 228, 227, 224, 4, 227, 226, 224, 4, 241, 236, 239, 4, 236, 237, 239, 4, 237, 238, 239, 4, 242, 243, 249, 4, 244, 250, 249, 4, 245, 251, 250, 4, 245, 246, 252, 4, 247, 253, 252, 4, 242, 248, 253, 4, 249, 255, 254, 4, 250, 256, 255, 4, 250, 251, 257, 4, 252, 258, 257, 4, 253, 259, 258, 4, 253, 248, 254, 4, 242, 247, 244, 4, 247, 246, 244, 4, 246, 245, 244, 4, 259, 254, 255, 4, 255, 256, 257, 4, 257, 258, 255, 4, 260, 261, 267, 4, 262, 268, 267, 4, 263, 269, 268, 4, 263, 264, 270, 4, 265, 271, 270, 4, 260, 266, 271, 4, 267, 273, 272, 4, 268, 274, 273, 4, 268, 269, 275, 4, 270, 276, 275, 4, 271, 277, 276, 4, 271, 266, 272, 4, 260, 265, 264, 4, 264, 263, 260, 4, 263, 262, 260, 4, 277, 272, 275, 4, 272, 273, 275, 4, 273, 274, 275, 4, 279, 283, 282, 4, 279, 280, 284, 4, 281, 285, 284, 4, 281, 278, 282, 4, 282, 283, 287, 4, 284, 288, 287, 4, 284, 285, 289, 4, 282, 286, 289, 4, 280, 279, 278, 4, 286, 287, 288, 4, 291, 305, 304, 2, 292, 306, 305, 2, 293, 307, 306, 2, 294, 308, 307, 2, 294, 295, 309, 2, 295, 296, 310, 2, 296, 297, 311, 2, 298, 312, 311, 2, 299, 313, 312, 2, 300, 314, 313, 2, 301, 315, 314, 2, 301, 302, 316, 2, 302, 303, 317, 2, 303, 290, 304, 2, 305, 319, 318, 2, 306, 320, 319, 2, 307, 321, 320, 2, 308, 322, 321, 2, 308, 309, 323, 2, 309, 310, 324, 2, 310, 311, 325, 2, 312, 326, 325, 2, 313, 327, 326, 2, 314, 328, 327, 2, 315, 329, 328, 2, 315, 316, 330, 2, 316, 317, 331, 2, 317, 304, 318, 2, 290, 303, 298, 2, 303, 302, 298, 2, 302, 301, 300, 2, 300, 299, 302, 2, 299, 298, 302, 2, 298, 297, 290, 2, 297, 296, 290, 2, 296, 295, 292, 2, 295, 294, 292, 2, 294, 293, 292, 2, 292, 291, 296, 2, 331, 318, 325, 2, 318, 319, 325, 2, 319, 320, 323, 2, 320, 321, 323, 2, 321, 322, 323, 2, 323, 324, 319, 2, 324, 325, 319, 2, 325, 326, 331, 2, 326, 327, 331, 2, 327, 328, 329, 2, 329, 330, 327, 2, 333, 349, 348, 1, 334, 350, 349, 1, 335, 351, 350, 1, 336, 352, 351, 1, 337, 353, 352, 1, 338, 354, 353, 1, 339, 355, 354, 1, 340, 356, 355, 1, 341, 357, 356, 1, 342, 358, 357, 1, 343, 359, 358, 1, 344, 360, 359, 1, 345, 361, 360, 1, 346, 362, 361, 1, 347, 363, 362, 1, 332, 348, 363, 1, 332, 347, 340, 1, 347, 346, 341, 1, 340, 347, 341, 1, 346, 345, 343, 1, 345, 344, 343, 1, 343, 342, 346, 1, 342, 341, 346, 1, 340, 339, 333, 1, 339, 338, 334, 1, 338, 337, 334, 1, 337, 336, 335, 1, 334, 337, 335, 1, 334, 333, 339, 1, 363, 348, 356, 1, 348, 349, 355, 1, 349, 350, 355, 1, 350, 351, 354, 1, 355, 350, 354, 1, 351, 352, 353, 1, 353, 354, 351, 1, 355, 356, 348, 1, 356, 357, 363, 1, 357, 358, 363, 1, 358, 359, 362, 1, 363, 358, 362, 1, 359, 360, 361, 1, 365, 381, 380, 1, 366, 382, 381, 1, 367, 383, 382, 1, 368, 384, 383, 1, 369, 385, 384, 1, 370, 386, 385, 1, 371, 387, 386, 1, 372, 388, 387, 1, 373, 389, 388, 1, 374, 390, 389, 1, 375, 391, 390, 1, 376, 392, 391, 1, 377, 393, 392, 1, 378, 394, 393, 1, 379, 395, 394, 1, 364, 380, 395, 1, 364, 379, 372, 1, 379, 378, 373, 1, 372, 379, 373, 1, 378, 377, 375, 1, 377, 376, 375, 1, 375, 374, 378, 1, 374, 373, 378, 1, 372, 371, 365, 1, 371, 370, 366, 1, 370, 369, 366, 1, 369, 368, 367, 1, 366, 369, 367, 1, 366, 365, 371, 1, 395, 380, 388, 1, 380, 381, 387, 1, 381, 382, 387, 1, 382, 383, 386, 1, 387, 382, 386, 1, 383, 384, 385, 1, 385, 386, 383, 1, 387, 388, 380, 1, 388, 389, 395, 1, 389, 390, 395, 1, 390, 391, 394, 1, 395, 390, 394, 1, 391, 392, 393, 1]], "shell2": [[-8, 18, 9.1, -7.9, 18, 9.03, -7.94, 18, 8.92, -8.06, 18, 8.92, -8.1, 18, 9.03, -8, 30, 14, 1.51, 30, 10.55, -2.12, 30, 4.95, -13.88, 30, 4.95, -17.51, 30, 10.55, -8, 42, 9.1, -7.9, 42, 9.03, -7.94, 42, 8.92, -8.06, 42, 8.92, -8.1, 42, 9.03, 8, 18, 9.1, 8.1, 18, 9.03, 8.06, 18, 8.92, 7.94, 18, 8.92, 7.9, 18, 9.03, 8, 30, 14, 17.51, 30, 10.55, 13.88, 30, 4.95, 2.12, 30, 4.95, -1.51, 30, 10.55, 8, 42, 9.1, 8.1, 42, 9.03, 8.06, 42, 8.92, 7.94, 42, 8.92, 7.9, 42, 9.03], [1, 5, 0, 2, 1, 7, 6, 2, 2, 8, 7, 2, 4, 8, 3, 2, 4, 5, 9, 2, 5, 11, 10, 2, 7, 11, 6, 2, 8, 12, 7, 2, 8, 14, 13, 2, 5, 14, 9, 2, 3, 2, 1, 2, 11, 13, 14, 2, 16, 20, 15, 2, 16, 22, 21, 2, 17, 23, 22, 2, 19, 23, 18, 2, 19, 20, 24, 2, 20, 26, 25, 2, 22, 26, 21, 2, 23, 27, 22, 2, 23, 29, 28, 2, 20, 29, 24, 2, 18, 17, 16, 2, 27, 28, 29, 2, 1, 6, 5, 2, 1, 2, 7, 2, 2, 3, 8, 2, 4, 9, 8, 2, 4, 0, 5, 2, 5, 6, 11, 2, 7, 12, 11, 2, 8, 13, 12, 2, 8, 9, 14, 2, 5, 10, 14, 2, 0, 4, 1, 2, 4, 3, 1, 2, 14, 10, 11, 2, 11, 12, 13, 2, 16, 21, 20, 2, 16, 17, 22, 2, 17, 18, 23, 2, 19, 24, 23, 2, 19, 15, 20, 2, 20, 21, 26, 2, 22, 27, 26, 2, 23, 28, 27, 2, 23, 24, 29, 2, 20, 25, 29, 2, 15, 19, 16, 2, 19, 18, 16, 2, 29, 25, 26, 2, 26, 27, 29, 2]], "hood2": [[0, -11, 4, 4.59, -11, 3.31, 8.49, -11, 1.36, 11.09, -11, -1.56, 12, -11, -5, 11.09, -11, -8.44, 8.49, -11, -11.36, 4.59, -11, -13.31, 0, -11, -14, -4.59, -11, -13.31, -8.49, -11, -11.36, -11.09, -11, -8.44, -12, -11, -5, -11.09, -11, -1.56, -8.49, -11, 1.36, -4.59, -11, 3.31, 0, 6, 9, 4.59, 6, 8.16, 8.49, 6, 5.78, 11.09, 6, 2.21, 12, 6, -2, 11.09, 6, -6.21, 8.49, 6, -9.78, 4.59, 6, -12.16, 0, 6, -13, -4.59, 6, -12.16, -8.49, 6, -9.78, -11.09, 6, -6.21, -12, 6, -2, -11.09, 6, 2.21, -8.49, 6, 5.78, -4.59, 6, 8.16, 0, 14, 9, 3.44, 14, 8.31, 6.36, 14, 6.36, 8.31, 14, 3.44, 9, 14, 0, 8.31, 14, -3.44, 6.36, 14, -6.36, 3.44, 14, -8.31, 0, 14, -9, -3.44, 14, -8.31, -6.36, 14, -6.36, -8.31, 14, -3.44, -9, 14, -0, -8.31, 14, 3.44, -6.36, 14, 6.36, -3.44, 14, 8.31, 0, 19, -2, 0.38, 19, -2.08, 0.71, 19, -2.29, 0.92, 19, -2.62, 1, 19, -3, 0.92, 19, -3.38, 0.71, 19, -3.71, 0.38, 19, -3.92, 0, 19, -4, -0.38, 19, -3.92, -0.71, 19, -3.71, -0.92, 19, -3.38, -1, 19, -3, -0.92, 19, -2.62, -0.71, 19, -2.29, -0.38, 19, -2.08, -9, -15, 4.1, -8.91, -15, 4.05, -8.91, -15, 3.95, -9, -15, 3.9, -9.09, -15, 3.95, -9.09, -15, 4.05, -9, -1, 9, -5.54, -1, 6.5, -5.54, -1, 1.5, -9, -1, -1, -12.46, -1, 1.5, -12.46, -1, 6.5, -9, 13, 4.1, -8.91, 13, 4.05, -8.91, 13, 3.95, -9, 13, 3.9, -9.09, 13, 3.95, -9.09, 13, 4.05, 9, -15, 4.1, 9.09, -15, 4.05, 9.09, -15, 3.95, 9, -15, 3.9, 8.91, -15, 3.95, 8.91, -15, 4.05, 9, -1, 9, 12.46, -1, 6.5, 12.46, -1, 1.5, 9, -1, -1, 5.54, -1, 1.5, 5.54, -1, 6.5, 9, 13, 4.1, 9.09, 13, 4.05, 9.09, 13, 3.95, 9, 13, 3.9, 8.91, 13, 3.95, 8.91, 13, 4.05], [0, 17, 16, 3, 1, 18, 17, 3, 2, 19, 18, 3, 3, 20, 19, 3, 4, 21, 20, 3, 5, 22, 21, 3, 6, 23, 22, 3, 7, 24, 23, 3, 9, 24, 8, 3, 10, 25, 9, 3, 11, 26, 10, 3, 12, 27, 11, 3, 13, 28, 12, 3, 14, 29, 13, 3, 15, 30, 14, 3, 0, 31, 15, 3, 16, 33, 32, 3, 17, 34, 33, 3, 18, 35, 34, 3, 19, 36, 35, 3, 20, 37, 36, 3, 21, 38, 37, 3, 22, 39, 38, 3, 23, 40, 39, 3, 25, 40, 24, 3, 26, 41, 25, 3, 27, 42, 26, 3, 28, 43, 27, 3, 29, 44, 28, 3, 30, 45, 29, 3, 31, 46, 30, 3, 16, 47, 31, 3, 33, 48, 32, 3, 34, 49, 33, 3, 35, 50, 34, 3, 36, 51, 35, 3, 37, 52, 36, 3, 38, 53, 37, 3, 39, 54, 38, 3, 40, 55, 39, 3, 40, 57, 56, 3, 41, 58, 57, 3, 42, 59, 58, 3, 43, 60, 59, 3, 44, 61, 60, 3, 45, 62, 61, 3, 46, 63, 62, 3, 47, 48, 63, 3, 2, 1, 6, 3, 51, 55, 59, 3, 64, 71, 70, 3, 66, 71, 65, 3, 67, 72, 66, 3, 67, 74, 73, 3, 69, 74, 68, 3, 64, 75, 69, 3, 71, 76, 70, 3, 72, 77, 71, 3, 72, 79, 78, 3, 74, 79, 73, 3, 75, 80, 74, 3, 75, 76, 81, 3, 66, 65, 64, 3, 80, 81, 77, 3, 82, 89, 88, 3, 84, 89, 83, 3, 85, 90, 84, 3, 85, 92, 91, 3, 87, 92, 86, 3, 82, 93, 87, 3, 89, 94, 88, 3, 90, 95, 89, 3, 90, 97, 96, 3, 92, 97, 91, 3, 93, 98, 92, 3, 93, 94, 99, 3, 84, 83, 82, 3, 98, 99, 95, 3, 0, 1, 17, 3, 1, 2, 18, 3, 2, 3, 19, 3, 3, 4, 20, 3, 4, 5, 21, 3, 5, 6, 22, 3, 6, 7, 23, 3, 7, 8, 24, 3, 9, 25, 24, 3, 10, 26, 25, 3, 11, 27, 26, 3, 12, 28, 27, 3, 13, 29, 28, 3, 14, 30, 29, 3, 15, 31, 30, 3, 0, 16, 31, 3, 16, 17, 33, 3, 17, 18, 34, 3, 18, 19, 35, 3, 19, 20, 36, 3, 20, 21, 37, 3, 21, 22, 38, 3, 22, 23, 39, 3, 23, 24, 40, 3, 25, 41, 40, 3, 26, 42, 41, 3, 27, 43, 42, 3, 28, 44, 43, 3, 29, 45, 44, 3, 30, 46, 45, 3, 31, 47, 46, 3, 16, 32, 47, 3, 33, 49, 48, 3, 34, 50, 49, 3, 35, 51, 50, 3, 36, 52, 51, 3, 37, 53, 52, 3, 38, 54, 53, 3, 39, 55, 54, 3, 40, 56, 55, 3, 40, 41, 57, 3, 41, 42, 58, 3, 42, 43, 59, 3, 43, 44, 60, 3, 44, 45, 61, 3, 45, 46, 62, 3, 46, 47, 63, 3, 47, 32, 48, 3, 0, 15, 8, 3, 15, 14, 9, 3, 8, 15, 9, 3, 14, 13, 11, 3, 13, 12, 11, 3, 11, 10, 14, 3, 10, 9, 14, 3, 8, 7, 0, 3, 7, 6, 1, 3, 0, 7, 1, 3, 6, 5, 2, 3, 5, 4, 3, 3, 2, 5, 3, 3, 63, 48, 49, 3, 49, 50, 63, 3, 50, 51, 63, 3, 51, 52, 53, 3, 53, 54, 55, 3, 55, 56, 57, 3, 57, 58, 55, 3, 58, 59, 55, 3, 59, 60, 61, 3, 61, 62, 63, 3, 51, 53, 55, 3, 59, 61, 63, 3, 63, 51, 59, 3, 64, 65, 71, 3, 66, 72, 71, 3, 67, 73, 72, 3, 67, 68, 74, 3, 69, 75, 74, 3, 64, 70, 75, 3, 71, 77, 76, 3, 72, 78, 77, 3, 72, 73, 79, 3, 74, 80, 79, 3, 75, 81, 80, 3, 75, 70, 76, 3, 64, 69, 66, 3, 69, 68, 66, 3, 68, 67, 66, 3, 81, 76, 77, 3, 77, 78, 79, 3, 79, 80, 77, 3, 82, 83, 89, 3, 84, 90, 89, 3, 85, 91, 90, 3, 85, 86, 92, 3, 87, 93, 92, 3, 82, 88, 93, 3, 89, 95, 94, 3, 90, 96, 95, 3, 90, 91, 97, 3, 92, 98, 97, 3, 93, 99, 98, 3, 93, 88, 94, 3, 82, 87, 84, 3, 87, 86, 84, 3, 86, 85, 84, 3, 99, 94, 95, 3, 95, 96, 97, 3, 97, 98, 95, 3]], "pendant2": [[-10, 39, 10, 0, 24, 14, 0, 26, 14, -9, 39, 10, -10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, -9, 39, 9.35, 10, 39, 10, 0, 24, 14, 0, 26, 14, 9, 39, 10, 10, 39, 9.35, 0, 24, 13.35, 0, 26, 13.35, 9, 39, 9.35, 0, 20, 14.1, 0.09, 20, 14.05, 0.09, 20, 13.95, 0, 20, 13.9, -0.09, 20, 13.95, -0.09, 20, 14.05, 0, 26, 16, 3.46, 26, 15, 3.46, 26, 13, 0, 26, 12, -3.46, 26, 13, -3.46, 26, 15, 0, 32, 14.1, 0.09, 32, 14.05, 0.09, 32, 13.95, 0, 32, 13.9, -0.09, 32, 13.95, -0.09, 32, 14.05], [0, 2, 3, 4, 6, 4, 7, 4, 0, 5, 1, 4, 5, 2, 1, 4, 6, 3, 2, 4, 7, 0, 3, 4, 8, 10, 9, 4, 12, 14, 15, 4, 8, 13, 12, 4, 10, 13, 9, 4, 11, 14, 10, 4, 8, 15, 11, 4, 17, 22, 16, 12, 18, 23, 17, 12, 18, 25, 24, 12, 20, 25, 19, 12, 21, 26, 20, 12, 21, 22, 27, 12, 22, 29, 28, 12, 24, 29, 23, 12, 25, 30, 24, 12, 25, 32, 31, 12, 27, 32, 26, 12, 22, 33, 27, 12, 18, 17, 16, 12, 32, 33, 29, 12, 0, 1, 2, 4, 6, 5, 4, 4, 0, 4, 5, 4, 5, 6, 2, 4, 6, 7, 3, 4, 7, 4, 0, 4, 8, 11, 10, 4, 12, 13, 14, 4, 8, 9, 13, 4, 10, 14, 13, 4, 11, 15, 14, 4, 8, 12, 15, 4, 17, 23, 22, 12, 18, 24, 23, 12, 18, 19, 25, 12, 20, 26, 25, 12, 21, 27, 26, 12, 21, 16, 22, 12, 22, 23, 29, 12, 24, 30, 29, 12, 25, 31, 30, 12, 25, 26, 32, 12, 27, 33, 32, 12, 22, 28, 33, 12, 16, 21, 18, 12, 21, 20, 18, 12, 20, 19, 18, 12, 33, 28, 29, 12, 29, 30, 31, 12, 31, 32, 29, 12]], "ring": [[0, -1, 6, 2.18, -1, 5.54, 4.03, -1, 4.24, 5.27, -1, 2.3, 5.7, -1, 0, 5.27, -1, -2.3, 4.03, -1, -4.24, 2.18, -1, -5.54, 0, -1, -6, -2.18, -1, -5.54, -4.03, -1, -4.24, -5.27, -1, -2.3, -5.7, -1, -0, -5.27, -1, 2.3, -4.03, -1, 4.24, -2.18, -1, 5.54, 0, 1.4, 6, 2.18, 1.4, 5.54, 4.03, 1.4, 4.24, 5.27, 1.4, 2.3, 5.7, 1.4, 0, 5.27, 1.4, -2.3, 4.03, 1.4, -4.24, 2.18, 1.4, -5.54, 0, 1.4, -6, -2.18, 1.4, -5.54, -4.03, 1.4, -4.24, -5.27, 1.4, -2.3, -5.7, 1.4, -0, -5.27, 1.4, 2.3, -4.03, 1.4, 4.24, -2.18, 1.4, 5.54, 0, -3, 6.1, 0.09, -3, 6.05, 0.09, -3, 5.95, 0, -3, 5.9, -0.09, -3, 5.95, -0.09, -3, 6.05, 0, 0, 8, 2.6, 0, 7, 2.6, 0, 5, 0, 0, 4, -2.6, 0, 5, -2.6, 0, 7, 0, 3, 6.1, 0.09, 3, 6.05, 0.09, 3, 5.95, 0, 3, 5.9, -0.09, 3, 5.95, -0.09, 3, 6.05], [1, 16, 0, 13, 2, 17, 1, 13, 3, 18, 2, 13, 4, 19, 3, 13, 5, 20, 4, 13, 6, 21, 5, 13, 7, 22, 6, 13, 8, 23, 7, 13, 9, 24, 8, 13, 10, 25, 9, 13, 11, 26, 10, 13, 12, 27, 11, 13, 13, 28, 12, 13, 14, 29, 13, 13, 15, 30, 14, 13, 0, 31, 15, 13, 2, 1, 15, 13, 29, 30, 19, 13, 33, 38, 32, 13, 34, 39, 33, 13, 34, 41, 40, 13, 36, 41, 35, 13, 37, 42, 36, 13, 37, 38, 43, 13, 38, 45, 44, 13, 39, 46, 45, 13, 41, 46, 40, 13, 41, 48, 47, 13, 42, 49, 48, 13, 38, 49, 43, 13, 34, 33, 32, 13, 47, 48, 49, 13, 1, 17, 16, 13, 2, 18, 17, 13, 3, 19, 18, 13, 4, 20, 19, 13, 5, 21, 20, 13, 6, 22, 21, 13, 7, 23, 22, 13, 8, 24, 23, 13, 9, 25, 24, 13, 10, 26, 25, 13, 11, 27, 26, 13, 12, 28, 27, 13, 13, 29, 28, 13, 14, 30, 29, 13, 15, 31, 30, 13, 0, 16, 31, 13, 0, 15, 1, 13, 15, 14, 2, 13, 14, 13, 2, 13, 13, 12, 3, 13, 2, 13, 3, 13, 12, 11, 5, 13, 11, 10, 6, 13, 10, 9, 6, 13, 9, 8, 7, 13, 6, 9, 7, 13, 6, 5, 11, 13, 5, 4, 12, 13, 4, 3, 12, 13, 31, 16, 17, 13, 17, 18, 31, 13, 18, 19, 30, 13, 31, 18, 30, 13, 19, 20, 28, 13, 20, 21, 27, 13, 21, 22, 27, 13, 22, 23, 26, 13, 27, 22, 26, 13, 23, 24, 25, 13, 25, 26, 23, 13, 27, 28, 20, 13, 28, 29, 19, 13, 33, 39, 38, 13, 34, 40, 39, 13, 34, 35, 41, 13, 36, 42, 41, 13, 37, 43, 42, 13, 37, 32, 38, 13, 38, 39, 45, 13, 39, 40, 46, 13, 41, 47, 46, 13, 41, 42, 48, 13, 42, 43, 49, 13, 38, 44, 49, 13, 32, 37, 36, 13, 36, 35, 32, 13, 35, 34, 32, 13, 49, 44, 47, 13, 44, 45, 47, 13, 45, 46, 47, 13]], "blade": [[0, -15, 2.2, 0.84, -15, 2.03, 1.56, -15, 1.56, 2.03, -15, 0.84, 2.2, -15, 0, 2.03, -15, -0.84, 1.56, -15, -1.56, 0.84, -15, -2.03, 0, -15, -2.2, -0.84, -15, -2.03, -1.56, -15, -1.56, -2.03, -15, -0.84, -2.2, -15, -0, -2.03, -15, 0.84, -1.56, -15, 1.56, -0.84, -15, 2.03, 0, 12, 2.2, 0.84, 12, 2.03, 1.56, 12, 1.56, 2.03, 12, 0.84, 2.2, 12, 0, 2.03, 12, -0.84, 1.56, 12, -1.56, 0.84, 12, -2.03, 0, 12, -2.2, -0.84, 12, -2.03, -1.56, 12, -1.56, -2.03, 12, -0.84, -2.2, 12, -0, -2.03, 12, 0.84, -1.56, 12, 1.56, -0.84, 12, 2.03, 0, 6, 0.1, 0.1, 6, 0, 0, 6, -0.1, -0.1, 6, -0, 0, 9, 4, 15, 9, 0, 0, 9, -4, -15, 9, -0, 0, 12, 0.1, 0.1, 12, 0, 0, 12, -0.1, -0.1, 12, -0, 0, -18, 0.1, 0.09, -18, 0.05, 0.09, -18, -0.05, 0, -18, -0.1, -0.09, -18, -0.05, -0.09, -18, 0.05, 0, -14, 3, 2.6, -14, 1.5, 2.6, -14, -1.5, 0, -14, -3, -2.6, -14, -1.5, -2.6, -14, 1.5, 0, -10, 0.1, 0.09, -10, 0.05, 0.09, -10, -0.05, 0, -10, -0.1, -0.09, -10, -0.05, -0.09, -10, 0.05, 0, 10, 1.4, 2.6, 10, 0.7, 2.6, 10, -0.7, 0, 10, -1.4, -2.6, 10, -0.7, -2.6, 10, 0.7, 0, 17, 1.6, 3.46, 17, 0.8, 3.46, 17, -0.8, 0, 17, -1.6, -3.46, 17, -0.8, -3.46, 17, 0.8, 0, 68, 0.9, 2.34, 68, 0.45, 2.34, 68, -0.45, 0, 68, -0.9, -2.34, 68, -0.45, -2.34, 68, 0.45, 0, 81, 0.05, 0.04, 81, 0.03, 0.04, 81, -0.03, 0, 81, -0.05, -0.04, 81, -0.03, -0.04, 81, 0.03, 0, -11, 2.32, 0.89, -11, 2.14, 1.64, -11, 1.64, 2.14, -11, 0.89, 2.32, -11, 0, 2.14, -11, -0.89, 1.64, -11, -1.64, 0.89, -11, -2.14, 0, -11, -2.32, -0.89, -11, -2.14, -1.64, -11, -1.64, -2.14, -11, -0.89, -2.32, -11, -0, -2.14, -11, 0.89, -1.64, -11, 1.64, -0.89, -11, 2.14, 0, -10.46, 2.32, 0.89, -10.46, 2.14, 1.64, -10.46, 1.64, 2.14, -10.46, 0.89, 2.32, -10.46, 0, 2.14, -10.46, -0.89, 1.64, -10.46, -1.64, 0.89, -10.46, -2.14, 0, -10.46, -2.32, -0.89, -10.46, -2.14, -1.64, -10.46, -1.64, -2.14, -10.46, -0.89, -2.32, -10.46, -0, -2.14, -10.46, 0.89, -1.64, -10.46, 1.64, -0.89, -10.46, 2.14, 0, -8, 2.32, 0.89, -8, 2.14, 1.64, -8, 1.64, 2.14, -8, 0.89, 2.32, -8, 0, 2.14, -8, -0.89, 1.64, -8, -1.64, 0.89, -8, -2.14, 0, -8, -2.32, -0.89, -8, -2.14, -1.64, -8, -1.64, -2.14, -8, -0.89, -2.32, -8, -0, -2.14, -8, 0.89, -1.64, -8, 1.64, -0.89, -8, 2.14, 0, -7.46, 2.32, 0.89, -7.46, 2.14, 1.64, -7.46, 1.64, 2.14, -7.46, 0.89, 2.32, -7.46, 0, 2.14, -7.46, -0.89, 1.64, -7.46, -1.64, 0.89, -7.46, -2.14, 0, -7.46, -2.32, -0.89, -7.46, -2.14, -1.64, -7.46, -1.64, -2.14, -7.46, -0.89, -2.32, -7.46, -0, -2.14, -7.46, 0.89, -1.64, -7.46, 1.64, -0.89, -7.46, 2.14, 0, -5, 2.32, 0.89, -5, 2.14, 1.64, -5, 1.64, 2.14, -5, 0.89, 2.32, -5, 0, 2.14, -5, -0.89, 1.64, -5, -1.64, 0.89, -5, -2.14, 0, -5, -2.32, -0.89, -5, -2.14, -1.64, -5, -1.64, -2.14, -5, -0.89, -2.32, -5, -0, -2.14, -5, 0.89, -1.64, -5, 1.64, -0.89, -5, 2.14, 0, -4.46, 2.32, 0.89, -4.46, 2.14, 1.64, -4.46, 1.64, 2.14, -4.46, 0.89, 2.32, -4.46, 0, 2.14, -4.46, -0.89, 1.64, -4.46, -1.64, 0.89, -4.46, -2.14, 0, -4.46, -2.32, -0.89, -4.46, -2.14, -1.64, -4.46, -1.64, -2.14, -4.46, -0.89, -2.32, -4.46, -0, -2.14, -4.46, 0.89, -1.64, -4.46, 1.64, -0.89, -4.46, 2.14, 0, -2, 2.32, 0.89, -2, 2.14, 1.64, -2, 1.64, 2.14, -2, 0.89, 2.32, -2, 0, 2.14, -2, -0.89, 1.64, -2, -1.64, 0.89, -2, -2.14, 0, -2, -2.32, -0.89, -2, -2.14, -1.64, -2, -1.64, -2.14, -2, -0.89, -2.32, -2, -0, -2.14, -2, 0.89, -1.64, -2, 1.64, -0.89, -2, 2.14, 0, -1.46, 2.32, 0.89, -1.46, 2.14, 1.64, -1.46, 1.64, 2.14, -1.46, 0.89, 2.32, -1.46, 0, 2.14, -1.46, -0.89, 1.64, -1.46, -1.64, 0.89, -1.46, -2.14, 0, -1.46, -2.32, -0.89, -1.46, -2.14, -1.64, -1.46, -1.64, -2.14, -1.46, -0.89, -2.32, -1.46, -0, -2.14, -1.46, 0.89, -1.64, -1.46, 1.64, -0.89, -1.46, 2.14, 0, 1, 2.32, 0.89, 1, 2.14, 1.64, 1, 1.64, 2.14, 1, 0.89, 2.32, 1, 0, 2.14, 1, -0.89, 1.64, 1, -1.64, 0.89, 1, -2.14, 0, 1, -2.32, -0.89, 1, -2.14, -1.64, 1, -1.64, -2.14, 1, -0.89, -2.32, 1, -0, -2.14, 1, 0.89, -1.64, 1, 1.64, -0.89, 1, 2.14, 0, 1.54, 2.32, 0.89, 1.54, 2.14, 1.64, 1.54, 1.64, 2.14, 1.54, 0.89, 2.32, 1.54, 0, 2.14, 1.54, -0.89, 1.64, 1.54, -1.64, 0.89, 1.54, -2.14, 0, 1.54, -2.32, -0.89, 1.54, -2.14, -1.64, 1.54, -1.64, -2.14, 1.54, -0.89, -2.32, 1.54, -0, -2.14, 1.54, 0.89, -1.64, 1.54, 1.64, -0.89, 1.54, 2.14, 0, 4, 2.32, 0.89, 4, 2.14, 1.64, 4, 1.64, 2.14, 4, 0.89, 2.32, 4, 0, 2.14, 4, -0.89, 1.64, 4, -1.64, 0.89, 4, -2.14, 0, 4, -2.32, -0.89, 4, -2.14, -1.64, 4, -1.64, -2.14, 4, -0.89, -2.32, 4, -0, -2.14, 4, 0.89, -1.64, 4, 1.64, -0.89, 4, 2.14, 0, 4.54, 2.32, 0.89, 4.54, 2.14, 1.64, 4.54, 1.64, 2.14, 4.54, 0.89, 2.32, 4.54, 0, 2.14, 4.54, -0.89, 1.64, 4.54, -1.64, 0.89, 4.54, -2.14, 0, 4.54, -2.32, -0.89, 4.54, -2.14, -1.64, 4.54, -1.64, -2.14, 4.54, -0.89, -2.32, 4.54, -0, -2.14, 4.54, 0.89, -1.64, 4.54, 1.64, -0.89, 4.54, 2.14, 0, 10, 1.52, 0.1, 10, 1.42, 0, 10, 1.32, -0.1, 10, 1.42, 0, 40, 2.03, 0.69, 40, 1.42, 0, 40, 0.81, -0.69, 40, 1.42, 0, 70, 1.52, 0.1, 70, 1.42, 0, 70, 1.32, -0.1, 70, 1.42], [1, 16, 0, 1, 2, 17, 1, 1, 3, 18, 2, 1, 4, 19, 3, 1, 5, 20, 4, 1, 6, 21, 5, 1, 7, 22, 6, 1, 8, 23, 7, 1, 9, 24, 8, 1, 10, 25, 9, 1, 11, 26, 10, 1, 12, 27, 11, 1, 13, 28, 12, 1, 14, 29, 13, 1, 15, 30, 14, 1, 0, 31, 15, 1, 8, 4, 0, 1, 23, 27, 31, 1, 33, 36, 32, 4, 33, 38, 37, 4, 35, 38, 34, 4, 35, 36, 39, 4, 36, 41, 40, 4, 38, 41, 37, 4, 38, 43, 42, 4, 36, 43, 39, 4, 34, 32, 35, 4, 41, 43, 40, 4, 45, 50, 44, 9, 46, 51, 45, 9, 47, 52, 46, 9, 48, 53, 47, 9, 49, 54, 48, 9, 44, 55, 49, 9, 51, 56, 50, 9, 52, 57, 51, 9, 53, 58, 52, 9, 54, 59, 53, 9, 55, 60, 54, 9, 50, 61, 55, 9, 48, 46, 44, 9, 57, 59, 61, 9, 63, 68, 62, 9, 64, 69, 63, 9, 64, 71, 70, 9, 66, 71, 65, 9, 67, 72, 66, 9, 67, 68, 73, 9, 68, 75, 74, 9, 70, 75, 69, 9, 71, 76, 70, 9, 71, 78, 77, 9, 73, 78, 72, 9, 68, 79, 73, 9, 74, 81, 80, 9, 76, 81, 75, 9, 77, 82, 76, 9, 77, 84, 83, 9, 79, 84, 78, 9, 74, 85, 79, 9, 64, 63, 62, 9, 81, 83, 85, 9, 87, 102, 86, 4, 88, 103, 87, 4, 89, 104, 88, 4, 90, 105, 89, 4, 91, 106, 90, 4, 92, 107, 91, 4, 93, 108, 92, 4, 94, 109, 93, 4, 95, 110, 94, 4, 96, 111, 95, 4, 97, 112, 96, 4, 98, 113, 97, 4, 99, 114, 98, 4, 100, 115, 99, 4, 101, 116, 100, 4, 86, 117, 101, 4, 94, 90, 86, 4, 109, 113, 117, 4, 119, 134, 118, 4, 120, 135, 119, 4, 121, 136, 120, 4, 122, 137, 121, 4, 123, 138, 122, 4, 124, 139, 123, 4, 125, 140, 124, 4, 126, 141, 125, 4, 127, 142, 126, 4, 128, 143, 127, 4, 129, 144, 128, 4, 130, 145, 129, 4, 131, 146, 130, 4, 132, 147, 131, 4, 133, 148, 132, 4, 118, 149, 133, 4, 126, 122, 118, 4, 141, 145, 149, 4, 151, 166, 150, 4, 152, 167, 151, 4, 153, 168, 152, 4, 154, 169, 153, 4, 155, 170, 154, 4, 156, 171, 155, 4, 157, 172, 156, 4, 158, 173, 157, 4, 159, 174, 158, 4, 160, 175, 159, 4, 161, 176, 160, 4, 162, 177, 161, 4, 163, 178, 162, 4, 164, 179, 163, 4, 165, 180, 164, 4, 150, 181, 165, 4, 158, 154, 150, 4, 173, 177, 181, 4, 183, 198, 182, 4, 184, 199, 183, 4, 185, 200, 184, 4, 186, 201, 185, 4, 187, 202, 186, 4, 188, 203, 187, 4, 189, 204, 188, 4, 190, 205, 189, 4, 191, 206, 190, 4, 192, 207, 191, 4, 193, 208, 192, 4, 194, 209, 193, 4, 195, 210, 194, 4, 196, 211, 195, 4, 197, 212, 196, 4, 182, 213, 197, 4, 190, 186, 182, 4, 205, 209, 213, 4, 215, 230, 214, 4, 216, 231, 215, 4, 217, 232, 216, 4, 218, 233, 217, 4, 219, 234, 218, 4, 220, 235, 219, 4, 221, 236, 220, 4, 222, 237, 221, 4, 223, 238, 222, 4, 224, 239, 223, 4, 225, 240, 224, 4, 226, 241, 225, 4, 227, 242, 226, 4, 228, 243, 227, 4, 229, 244, 228, 4, 214, 245, 229, 4, 222, 218, 214, 4, 237, 241, 245, 4, 247, 262, 246, 4, 248, 263, 247, 4, 249, 264, 248, 4, 250, 265, 249, 4, 251, 266, 250, 4, 252, 267, 251, 4, 253, 268, 252, 4, 254, 269, 253, 4, 255, 270, 254, 4, 256, 271, 255, 4, 257, 272, 256, 4, 258, 273, 257, 4, 259, 274, 258, 4, 260, 275, 259, 4, 261, 276, 260, 4, 246, 277, 261, 4, 254, 250, 246, 4, 269, 273, 277, 4, 279, 282, 278, 2, 279, 284, 283, 2, 281, 284, 280, 2, 281, 282, 285, 2, 282, 287, 286, 2, 284, 287, 283, 2, 284, 289, 288, 2, 282, 289, 285, 2, 280, 278, 281, 2, 286, 288, 289, 2, 1, 17, 16, 1, 2, 18, 17, 1, 3, 19, 18, 1, 4, 20, 19, 1, 5, 21, 20, 1, 6, 22, 21, 1, 7, 23, 22, 1, 8, 24, 23, 1, 9, 25, 24, 1, 10, 26, 25, 1, 11, 27, 26, 1, 12, 28, 27, 1, 13, 29, 28, 1, 14, 30, 29, 1, 15, 31, 30, 1, 0, 16, 31, 1, 0, 15, 14, 1, 14, 13, 12, 1, 12, 11, 10, 1, 10, 9, 8, 1, 8, 7, 6, 1, 6, 5, 4, 1, 4, 3, 2, 1, 2, 1, 0, 1, 0, 14, 12, 1, 12, 10, 8, 1, 8, 6, 4, 1, 4, 2, 0, 1, 0, 12, 8, 1, 31, 16, 17, 1, 17, 18, 19, 1, 19, 20, 21, 1, 21, 22, 23, 1, 23, 24, 25, 1, 25, 26, 27, 1, 27, 28, 29, 1, 29, 30, 31, 1, 31, 17, 19, 1, 19, 21, 23, 1, 23, 25, 27, 1, 27, 29, 31, 1, 31, 19, 23, 1, 33, 37, 36, 4, 33, 34, 38, 4, 35, 39, 38, 4, 35, 32, 36, 4, 36, 37, 41, 4, 38, 42, 41, 4, 38, 39, 43, 4, 36, 40, 43, 4, 34, 33, 32, 4, 41, 42, 43, 4, 45, 51, 50, 9, 46, 52, 51, 9, 47, 53, 52, 9, 48, 54, 53, 9, 49, 55, 54, 9, 44, 50, 55, 9, 51, 57, 56, 9, 52, 58, 57, 9, 53, 59, 58, 9, 54, 60, 59, 9, 55, 61, 60, 9, 50, 56, 61, 9, 44, 49, 48, 9, 48, 47, 46, 9, 46, 45, 44, 9, 61, 56, 57, 9, 57, 58, 59, 9, 59, 60, 61, 9, 63, 69, 68, 9, 64, 70, 69, 9, 64, 65, 71, 9, 66, 72, 71, 9, 67, 73, 72, 9, 67, 62, 68, 9, 68, 69, 75, 9, 70, 76, 75, 9, 71, 77, 76, 9, 71, 72, 78, 9, 73, 79, 78, 9, 68, 74, 79, 9, 74, 75, 81, 9, 76, 82, 81, 9, 77, 83, 82, 9, 77, 78, 84, 9, 79, 85, 84, 9, 74, 80, 85, 9, 62, 67, 66, 9, 66, 65, 62, 9, 65, 64, 62, 9, 85, 80, 81, 9, 81, 82, 83, 9, 83, 84, 85, 9, 87, 103, 102, 4, 88, 104, 103, 4, 89, 105, 104, 4, 90, 106, 105, 4, 91, 107, 106, 4, 92, 108, 107, 4, 93, 109, 108, 4, 94, 110, 109, 4, 95, 111, 110, 4, 96, 112, 111, 4, 97, 113, 112, 4, 98, 114, 113, 4, 99, 115, 114, 4, 100, 116, 115, 4, 101, 117, 116, 4, 86, 102, 117, 4, 86, 101, 100, 4, 100, 99, 86, 4, 99, 98, 86, 4, 98, 97, 96, 4, 96, 95, 98, 4, 95, 94, 98, 4, 94, 93, 92, 4, 92, 91, 94, 4, 91, 90, 94, 4, 90, 89, 88, 4, 88, 87, 90, 4, 87, 86, 90, 4, 86, 98, 94, 4, 117, 102, 103, 4, 103, 104, 105, 4, 105, 106, 107, 4, 107, 108, 109, 4, 109, 110, 111, 4, 111, 112, 113, 4, 113, 114, 115, 4, 115, 116, 117, 4, 117, 103, 105, 4, 105, 107, 109, 4, 109, 111, 113, 4, 113, 115, 117, 4, 117, 105, 109, 4, 119, 135, 134, 4, 120, 136, 135, 4, 121, 137, 136, 4, 122, 138, 137, 4, 123, 139, 138, 4, 124, 140, 139, 4, 125, 141, 140, 4, 126, 142, 141, 4, 127, 143, 142, 4, 128, 144, 143, 4, 129, 145, 144, 4, 130, 146, 145, 4, 131, 147, 146, 4, 132, 148, 147, 4, 133, 149, 148, 4, 118, 134, 149, 4, 118, 133, 132, 4, 132, 131, 118, 4, 131, 130, 118, 4, 130, 129, 128, 4, 128, 127, 130, 4, 127, 126, 130, 4, 126, 125, 124, 4, 124, 123, 126, 4, 123, 122, 126, 4, 122, 121, 120, 4, 120, 119, 122, 4, 119, 118, 122, 4, 118, 130, 126, 4, 149, 134, 135, 4, 135, 136, 137, 4, 137, 138, 139, 4, 139, 140, 141, 4, 141, 142, 143, 4, 143, 144, 145, 4, 145, 146, 147, 4, 147, 148, 149, 4, 149, 135, 137, 4, 137, 139, 141, 4, 141, 143, 145, 4, 145, 147, 149, 4, 149, 137, 141, 4, 151, 167, 166, 4, 152, 168, 167, 4, 153, 169, 168, 4, 154, 170, 169, 4, 155, 171, 170, 4, 156, 172, 171, 4, 157, 173, 172, 4, 158, 174, 173, 4, 159, 175, 174, 4, 160, 176, 175, 4, 161, 177, 176, 4, 162, 178, 177, 4, 163, 179, 178, 4, 164, 180, 179, 4, 165, 181, 180, 4, 150, 166, 181, 4, 150, 165, 164, 4, 164, 163, 150, 4, 163, 162, 150, 4, 162, 161, 160, 4, 160, 159, 162, 4, 159, 158, 162, 4, 158, 157, 156, 4, 156, 155, 158, 4, 155, 154, 158, 4, 154, 153, 152, 4, 152, 151, 154, 4, 151, 150, 154, 4, 150, 162, 158, 4, 181, 166, 167, 4, 167, 168, 169, 4, 169, 170, 171, 4, 171, 172, 173, 4, 173, 174, 175, 4, 175, 176, 177, 4, 177, 178, 179, 4, 179, 180, 181, 4, 181, 167, 169, 4, 169, 171, 173, 4, 173, 175, 177, 4, 177, 179, 181, 4, 181, 169, 173, 4, 183, 199, 198, 4, 184, 200, 199, 4, 185, 201, 200, 4, 186, 202, 201, 4, 187, 203, 202, 4, 188, 204, 203, 4, 189, 205, 204, 4, 190, 206, 205, 4, 191, 207, 206, 4, 192, 208, 207, 4, 193, 209, 208, 4, 194, 210, 209, 4, 195, 211, 210, 4, 196, 212, 211, 4, 197, 213, 212, 4, 182, 198, 213, 4, 182, 197, 196, 4, 196, 195, 182, 4, 195, 194, 182, 4, 194, 193, 192, 4, 192, 191, 194, 4, 191, 190, 194, 4, 190, 189, 188, 4, 188, 187, 190, 4, 187, 186, 190, 4, 186, 185, 184, 4, 184, 183, 186, 4, 183, 182, 186, 4, 182, 194, 190, 4, 213, 198, 199, 4, 199, 200, 201, 4, 201, 202, 203, 4, 203, 204, 205, 4, 205, 206, 207, 4, 207, 208, 209, 4, 209, 210, 211, 4, 211, 212, 213, 4, 213, 199, 201, 4, 201, 203, 205, 4, 205, 207, 209, 4, 209, 211, 213, 4, 213, 201, 205, 4, 215, 231, 230, 4, 216, 232, 231, 4, 217, 233, 232, 4, 218, 234, 233, 4, 219, 235, 234, 4, 220, 236, 235, 4, 221, 237, 236, 4, 222, 238, 237, 4, 223, 239, 238, 4, 224, 240, 239, 4, 225, 241, 240, 4, 226, 242, 241, 4, 227, 243, 242, 4, 228, 244, 243, 4, 229, 245, 244, 4, 214, 230, 245, 4, 214, 229, 228, 4, 228, 227, 214, 4, 227, 226, 214, 4, 226, 225, 224, 4, 224, 223, 226, 4, 223, 222, 226, 4, 222, 221, 220, 4, 220, 219, 222, 4, 219, 218, 222, 4, 218, 217, 216, 4, 216, 215, 218, 4, 215, 214, 218, 4, 214, 226, 222, 4, 245, 230, 231, 4, 231, 232, 233, 4, 233, 234, 235, 4, 235, 236, 237, 4, 237, 238, 239, 4, 239, 240, 241, 4, 241, 242, 243, 4, 243, 244, 245, 4, 245, 231, 233, 4, 233, 235, 237, 4, 237, 239, 241, 4, 241, 243, 245, 4, 245, 233, 237, 4, 247, 263, 262, 4, 248, 264, 263, 4, 249, 265, 264, 4, 250, 266, 265, 4, 251, 267, 266, 4, 252, 268, 267, 4, 253, 269, 268, 4, 254, 270, 269, 4, 255, 271, 270, 4, 256, 272, 271, 4, 257, 273, 272, 4, 258, 274, 273, 4, 259, 275, 274, 4, 260, 276, 275, 4, 261, 277, 276, 4, 246, 262, 277, 4, 246, 261, 260, 4, 260, 259, 246, 4, 259, 258, 246, 4, 258, 257, 256, 4, 256, 255, 258, 4, 255, 254, 258, 4, 254, 253, 252, 4, 252, 251, 254, 4, 251, 250, 254, 4, 250, 249, 248, 4, 248, 247, 250, 4, 247, 246, 250, 4, 246, 258, 254, 4, 277, 262, 263, 4, 263, 264, 265, 4, 265, 266, 267, 4, 267, 268, 269, 4, 269, 270, 271, 4, 271, 272, 273, 4, 273, 274, 275, 4, 275, 276, 277, 4, 277, 263, 265, 4, 265, 267, 269, 4, 269, 271, 273, 4, 273, 275, 277, 4, 277, 265, 269, 4, 279, 283, 282, 2, 279, 280, 284, 2, 281, 285, 284, 2, 281, 278, 282, 2, 282, 283, 287, 2, 284, 288, 287, 2, 284, 285, 289, 2, 282, 286, 289, 2, 280, 279, 278, 2, 286, 287, 288, 2]], "staff": [[0, -42, 1.8, 0.69, -42, 1.66, 1.27, -42, 1.27, 1.66, -42, 0.69, 1.8, -42, 0, 1.66, -42, -0.69, 1.27, -42, -1.27, 0.69, -42, -1.66, 0, -42, -1.8, -0.69, -42, -1.66, -1.27, -42, -1.27, -1.66, -42, -0.69, -1.8, -42, -0, -1.66, -42, 0.69, -1.27, -42, 1.27, -0.69, -42, 1.66, 0, 56, 1.8, 0.69, 56, 1.66, 1.27, 56, 1.27, 1.66, 56, 0.69, 1.8, 56, 0, 1.66, 56, -0.69, 1.27, 56, -1.27, 0.69, 56, -1.66, 0, 56, -1.8, -0.69, 56, -1.66, -1.27, 56, -1.27, -1.66, 56, -0.69, -1.8, 56, -0, -1.66, 56, 0.69, -1.27, 56, 1.27, -0.69, 56, 1.66, 0, 45, 2, 1.73, 45, 1, 1.73, 45, -1, 0, 45, -2, -1.73, 45, -1, -1.73, 45, 1, -10, 60, 3, -7.4, 60, 1.5, -7.4, 60, -1.5, -10, 60, -3, -12.6, 60, -1.5, -12.6, 60, 1.5, -6, 79, 0.1, -5.91, 79, 0.05, -5.91, 79, -0.05, -6, 79, -0.1, -6.09, 79, -0.05, -6.09, 79, 0.05, 0, 45, 2, 1.73, 45, 1, 1.73, 45, -1, 0, 45, -2, -1.73, 45, -1, -1.73, 45, 1, 10, 60, 3, 12.6, 60, 1.5, 12.6, 60, -1.5, 10, 60, -3, 7.4, 60, -1.5, 7.4, 60, 1.5, 6, 79, 0.1, 6.09, 79, 0.05, 6.09, 79, -0.05, 6, 79, -0.1, 5.91, 79, -0.05, 5.91, 79, 0.05, 0, 50, 0.1, 0.09, 50, 0.05, 0.09, 50, -0.05, 0, 50, -0.1, -0.09, 50, -0.05, -0.09, 50, 0.05, 0, 64, 6, 5.2, 64, 3, 5.2, 64, -3, 0, 64, -6, -5.2, 64, -3, -5.2, 64, 3, 0, 78, 0.1, 0.09, 78, 0.05, 0.09, 78, -0.05, 0, 78, -0.1, -0.09, 78, -0.05, -0.09, 78, 0.05], [1, 16, 0, 4, 2, 17, 1, 4, 3, 18, 2, 4, 4, 19, 3, 4, 5, 20, 4, 4, 6, 21, 5, 4, 7, 22, 6, 4, 8, 23, 7, 4, 9, 24, 8, 4, 10, 25, 9, 4, 11, 26, 10, 4, 12, 27, 11, 4, 13, 28, 12, 4, 14, 29, 13, 4, 15, 30, 14, 4, 0, 31, 15, 4, 8, 4, 0, 4, 23, 27, 31, 4, 32, 39, 38, 9, 34, 39, 33, 9, 35, 40, 34, 9, 36, 41, 35, 9, 37, 42, 36, 9, 37, 38, 43, 9, 39, 44, 38, 9, 40, 45, 39, 9, 40, 47, 46, 9, 41, 48, 47, 9, 43, 48, 42, 9, 38, 49, 43, 9, 36, 34, 32, 9, 47, 48, 49, 9, 51, 56, 50, 9, 52, 57, 51, 9, 52, 59, 58, 9, 53, 60, 59, 9, 55, 60, 54, 9, 50, 61, 55, 9, 56, 63, 62, 9, 58, 63, 57, 9, 59, 64, 58, 9, 60, 65, 59, 9, 61, 66, 60, 9, 61, 62, 67, 9, 54, 52, 50, 9, 65, 66, 67, 9, 69, 74, 68, 12, 70, 75, 69, 12, 71, 76, 70, 12, 72, 77, 71, 12, 73, 78, 72, 12, 68, 79, 73, 12, 75, 80, 74, 12, 76, 81, 75, 12, 77, 82, 76, 12, 78, 83, 77, 12, 79, 84, 78, 12, 74, 85, 79, 12, 72, 70, 68, 12, 81, 83, 85, 12, 1, 17, 16, 4, 2, 18, 17, 4, 3, 19, 18, 4, 4, 20, 19, 4, 5, 21, 20, 4, 6, 22, 21, 4, 7, 23, 22, 4, 8, 24, 23, 4, 9, 25, 24, 4, 10, 26, 25, 4, 11, 27, 26, 4, 12, 28, 27, 4, 13, 29, 28, 4, 14, 30, 29, 4, 15, 31, 30, 4, 0, 16, 31, 4, 0, 15, 14, 4, 14, 13, 12, 4, 12, 11, 10, 4, 10, 9, 8, 4, 8, 7, 6, 4, 6, 5, 4, 4, 4, 3, 2, 4, 2, 1, 0, 4, 0, 14, 12, 4, 12, 10, 8, 4, 8, 6, 4, 4, 4, 2, 0, 4, 0, 12, 8, 4, 31, 16, 17, 4, 17, 18, 31, 4, 18, 19, 31, 4, 19, 20, 23, 4, 20, 21, 23, 4, 21, 22, 23, 4, 23, 24, 27, 4, 24, 25, 27, 4, 25, 26, 27, 4, 27, 28, 29, 4, 29, 30, 27, 4, 30, 31, 27, 4, 31, 19, 23, 4, 32, 33, 39, 9, 34, 40, 39, 9, 35, 41, 40, 9, 36, 42, 41, 9, 37, 43, 42, 9, 37, 32, 38, 9, 39, 45, 44, 9, 40, 46, 45, 9, 40, 41, 47, 9, 41, 42, 48, 9, 43, 49, 48, 9, 38, 44, 49, 9, 32, 37, 36, 9, 36, 35, 34, 9, 34, 33, 32, 9, 49, 44, 47, 9, 44, 45, 47, 9, 45, 46, 47, 9, 51, 57, 56, 9, 52, 58, 57, 9, 52, 53, 59, 9, 53, 54, 60, 9, 55, 61, 60, 9, 50, 56, 61, 9, 56, 57, 63, 9, 58, 64, 63, 9, 59, 65, 64, 9, 60, 66, 65, 9, 61, 67, 66, 9, 61, 56, 62, 9, 50, 55, 54, 9, 54, 53, 52, 9, 52, 51, 50, 9, 67, 62, 65, 9, 62, 63, 65, 9, 63, 64, 65, 9, 69, 75, 74, 12, 70, 76, 75, 12, 71, 77, 76, 12, 72, 78, 77, 12, 73, 79, 78, 12, 68, 74, 79, 12, 75, 81, 80, 12, 76, 82, 81, 12, 77, 83, 82, 12, 78, 84, 83, 12, 79, 85, 84, 12, 74, 80, 85, 12, 68, 73, 72, 12, 72, 71, 70, 12, 70, 69, 68, 12, 85, 80, 81, 12, 81, 82, 83, 12, 83, 84, 85, 12]], "maul": [[0, -23, 2.7, 1.03, -23, 2.49, 1.91, -23, 1.91, 2.49, -23, 1.03, 2.7, -23, 0, 2.49, -23, -1.03, 1.91, -23, -1.91, 1.03, -23, -2.49, 0, -23, -2.7, -1.03, -23, -2.49, -1.91, -23, -1.91, -2.49, -23, -1.03, -2.7, -23, -0, -2.49, -23, 1.03, -1.91, -23, 1.91, -1.03, -23, 2.49, 0, 66, 2.7, 1.03, 66, 2.49, 1.91, 66, 1.91, 2.49, 66, 1.03, 2.7, 66, 0, 2.49, 66, -1.03, 1.91, 66, -1.91, 1.03, 66, -2.49, 0, 66, -2.7, -1.03, 66, -2.49, -1.91, 66, -1.91, -2.49, 66, -1.03, -2.7, 66, -0, -2.49, 66, 1.03, -1.91, 66, 1.91, -1.03, 66, 2.49, 0, 43, 9, 14.85, 43, 6.36, 21, 43, 0, 14.85, 43, -6.36, 0, 43, -9, -14.85, 43, -6.36, -21, 43, -0, -14.85, 43, 6.36, 0, 47, 12, 17.68, 47, 8.49, 25, 47, 0, 17.68, 47, -8.49, 0, 47, -12, -17.68, 47, -8.49, -25, 47, -0, -17.68, 47, 8.49, 0, 62, 12, 17.68, 62, 8.49, 25, 62, 0, 17.68, 62, -8.49, 0, 62, -12, -17.68, 62, -8.49, -25, 62, -0, -17.68, 62, 8.49, 0, 66, 9, 14.85, 66, 6.36, 21, 66, 0, 14.85, 66, -6.36, 0, 66, -9, -14.85, 66, -6.36, -21, 66, -0, -14.85, 66, 6.36, 0, 43, 11.1, 0.1, 43, 11, 0, 43, 10.9, -0.1, 43, 11, 0, 54, 14, 11, 54, 11, 0, 54, 8, -11, 54, 11, 0, 65, 11.1, 0.1, 65, 11, 0, 65, 10.9, -0.1, 65, 11, -19, 39, 0.1, -18.93, 39, 0.07, -18.9, 39, 0, -18.93, 39, -0.07, -19, 39, -0.1, -19.07, 39, -0.07, -19.1, 39, -0, -19.07, 39, 0.07, -19, 54, 13, -11.93, 54, 9.19, -9, 54, 0, -11.93, 54, -9.19, -19, 54, -13, -26.07, 54, -9.19, -29, 54, -0, -26.07, 54, 9.19, -19, 69, 0.1, -18.93, 69, 0.07, -18.9, 69, 0, -18.93, 69, -0.07, -19, 69, -0.1, -19.07, 69, -0.07, -19.1, 69, -0, -19.07, 69, 0.07, 19, 39, 0.1, 19.07, 39, 0.07, 19.1, 39, 0, 19.07, 39, -0.07, 19, 39, -0.1, 18.93, 39, -0.07, 18.9, 39, -0, 18.93, 39, 0.07, 19, 54, 13, 26.07, 54, 9.19, 29, 54, 0, 26.07, 54, -9.19, 19, 54, -13, 11.93, 54, -9.19, 9, 54, -0, 11.93, 54, 9.19, 19, 69, 0.1, 19.07, 69, 0.07, 19.1, 69, 0, 19.07, 69, -0.07, 19, 69, -0.1, 18.93, 69, -0.07, 18.9, 69, -0, 18.93, 69, 0.07], [1, 16, 0, 1, 2, 17, 1, 1, 3, 18, 2, 1, 4, 19, 3, 1, 5, 20, 4, 1, 6, 21, 5, 1, 7, 22, 6, 1, 8, 23, 7, 1, 9, 24, 8, 1, 10, 25, 9, 1, 11, 26, 10, 1, 12, 27, 11, 1, 13, 28, 12, 1, 14, 29, 13, 1, 15, 30, 14, 1, 0, 31, 15, 1, 8, 4, 0, 1, 23, 27, 31, 1, 33, 40, 32, 9, 34, 41, 33, 9, 34, 43, 42, 9, 35, 44, 43, 9, 37, 44, 36, 9, 38, 45, 37, 9, 38, 47, 46, 9, 39, 40, 47, 9, 41, 48, 40, 9, 42, 49, 41, 9, 43, 50, 42, 9, 44, 51, 43, 9, 45, 52, 44, 9, 46, 53, 45, 9, 47, 54, 46, 9, 40, 55, 47, 9, 48, 57, 56, 9, 49, 58, 57, 9, 51, 58, 50, 9, 52, 59, 51, 9, 52, 61, 60, 9, 53, 62, 61, 9, 55, 62, 54, 9, 48, 63, 55, 9, 33, 32, 36, 9, 61, 62, 63, 9, 65, 68, 64, 4, 65, 70, 69, 4, 67, 70, 66, 4, 67, 68, 71, 4, 68, 73, 72, 4, 70, 73, 69, 4, 70, 75, 74, 4, 68, 75, 71, 4, 67, 65, 64, 4, 73, 75, 72, 4, 76, 85, 84, 14, 77, 86, 85, 14, 79, 86, 78, 14, 80, 87, 79, 14, 80, 89, 88, 14, 81, 90, 89, 14, 83, 90, 82, 14, 76, 91, 83, 14, 85, 92, 84, 14, 86, 93, 85, 14, 86, 95, 94, 14, 87, 96, 95, 14, 89, 96, 88, 14, 90, 97, 89, 14, 90, 99, 98, 14, 91, 92, 99, 14, 80, 78, 76, 14, 97, 98, 99, 14, 100, 109, 108, 14, 101, 110, 109, 14, 103, 110, 102, 14, 104, 111, 103, 14, 104, 113, 112, 14, 105, 114, 113, 14, 107, 114, 106, 14, 100, 115, 107, 14, 109, 116, 108, 14, 110, 117, 109, 14, 110, 119, 118, 14, 111, 120, 119, 14, 113, 120, 112, 14, 114, 121, 113, 14, 114, 123, 122, 14, 115, 116, 123, 14, 104, 102, 100, 14, 121, 122, 123, 14, 1, 17, 16, 1, 2, 18, 17, 1, 3, 19, 18, 1, 4, 20, 19, 1, 5, 21, 20, 1, 6, 22, 21, 1, 7, 23, 22, 1, 8, 24, 23, 1, 9, 25, 24, 1, 10, 26, 25, 1, 11, 27, 26, 1, 12, 28, 27, 1, 13, 29, 28, 1, 14, 30, 29, 1, 15, 31, 30, 1, 0, 16, 31, 1, 0, 15, 12, 1, 15, 14, 12, 1, 14, 13, 12, 1, 12, 11, 8, 1, 11, 10, 8, 1, 10, 9, 8, 1, 8, 7, 4, 1, 7, 6, 4, 1, 6, 5, 4, 1, 4, 3, 0, 1, 3, 2, 0, 1, 2, 1, 0, 1, 0, 12, 8, 1, 31, 16, 17, 1, 17, 18, 31, 1, 18, 19, 31, 1, 19, 20, 21, 1, 21, 22, 19, 1, 22, 23, 19, 1, 23, 24, 25, 1, 25, 26, 23, 1, 26, 27, 23, 1, 27, 28, 29, 1, 29, 30, 27, 1, 30, 31, 27, 1, 31, 19, 23, 1, 33, 41, 40, 9, 34, 42, 41, 9, 34, 35, 43, 9, 35, 36, 44, 9, 37, 45, 44, 9, 38, 46, 45, 9, 38, 39, 47, 9, 39, 32, 40, 9, 41, 49, 48, 9, 42, 50, 49, 9, 43, 51, 50, 9, 44, 52, 51, 9, 45, 53, 52, 9, 46, 54, 53, 9, 47, 55, 54, 9, 40, 48, 55, 9, 48, 49, 57, 9, 49, 50, 58, 9, 51, 59, 58, 9, 52, 60, 59, 9, 52, 53, 61, 9, 53, 54, 62, 9, 55, 63, 62, 9, 48, 56, 63, 9, 32, 39, 37, 9, 39, 38, 37, 9, 37, 36, 32, 9, 36, 35, 33, 9, 35, 34, 33, 9, 63, 56, 60, 9, 56, 57, 59, 9, 57, 58, 59, 9, 59, 60, 56, 9, 60, 61, 63, 9, 65, 69, 68, 4, 65, 66, 70, 4, 67, 71, 70, 4, 67, 64, 68, 4, 68, 69, 73, 4, 70, 74, 73, 4, 70, 71, 75, 4, 68, 72, 75, 4, 67, 66, 65, 4, 73, 74, 75, 4, 76, 77, 85, 14, 77, 78, 86, 14, 79, 87, 86, 14, 80, 88, 87, 14, 80, 81, 89, 14, 81, 82, 90, 14, 83, 91, 90, 14, 76, 84, 91, 14, 85, 93, 92, 14, 86, 94, 93, 14, 86, 87, 95, 14, 87, 88, 96, 14, 89, 97, 96, 14, 90, 98, 97, 14, 90, 91, 99, 14, 91, 84, 92, 14, 76, 83, 82, 14, 82, 81, 80, 14, 80, 79, 78, 14, 78, 77, 76, 14, 76, 82, 80, 14, 99, 92, 95, 14, 92, 93, 95, 14, 93, 94, 95, 14, 95, 96, 99, 14, 96, 97, 99, 14, 100, 101, 109, 14, 101, 102, 110, 14, 103, 111, 110, 14, 104, 112, 111, 14, 104, 105, 113, 14, 105, 106, 114, 14, 107, 115, 114, 14, 100, 108, 115, 14, 109, 117, 116, 14, 110, 118, 117, 14, 110, 111, 119, 14, 111, 112, 120, 14, 113, 121, 120, 14, 114, 122, 121, 14, 114, 115, 123, 14, 115, 108, 116, 14, 100, 107, 106, 14, 106, 105, 104, 14, 104, 103, 102, 14, 102, 101, 100, 14, 100, 106, 104, 14, 123, 116, 119, 14, 116, 117, 119, 14, 117, 118, 119, 14, 119, 120, 123, 14, 120, 121, 123, 14]], "guard0": [[0, 26, 2, 9.5, 22.52, 2, 16.45, 13, 2, 19, 0, 2, 16.45, -13, 2, 9.5, -22.52, 2, 0, -26, 2, -9.5, -22.52, 2, -16.45, -13, 2, -19, -0, 2, -16.45, 13, 2, -9.5, 22.52, 2, 0, 26, -3, 9.5, 22.52, -3, 16.45, 13, -3, 19, 0, -3, 16.45, -13, -3, 9.5, -22.52, -3, 0, -26, -3, -9.5, -22.52, -3, -16.45, -13, -3, -19, -0, -3, -16.45, 13, -3, -9.5, 22.52, -3, 0, 22.36, 3, 8.07, 19.36, 3, 13.99, 11.18, 3, 16.15, 0, 3, 13.99, -11.18, 3, 8.07, -19.36, 3, 0, -22.36, 3, -8.07, -19.36, 3, -13.99, -11.18, 3, -16.15, -0, 3, -13.99, 11.18, 3, -8.07, 19.36, 3, 0, 22.36, 1, 8.07, 19.36, 1, 13.99, 11.18, 1, 16.15, 0, 1, 13.99, -11.18, 1, 8.07, -19.36, 1, 0, -22.36, 1, -8.07, -19.36, 1, -13.99, -11.18, 1, -16.15, -0, 1, -13.99, 11.18, 1, -8.07, 19.36, 1, 0, -17, 4.1, 0.05, -17, 4.09, 0.09, -17, 4.05, 0.1, -17, 4, 0.09, -17, 3.95, 0.05, -17, 3.91, 0, -17, 3.9, -0.05, -17, 3.91, -0.09, -17, 3.95, -0.1, -17, 4, -0.09, -17, 4.05, -0.05, -17, 4.09, 0, 0, 8, 6, 0, 7.46, 10.39, 0, 6, 12, 0, 4, 10.39, 0, 2, 6, 0, 0.54, 0, 0, 0, -6, 0, 0.54, -10.39, 0, 2, -12, 0, 4, -10.39, 0, 6, -6, 0, 7.46, 0, 17, 4.1, 0.05, 17, 4.09, 0.09, 17, 4.05, 0.1, 17, 4, 0.09, 17, 3.95, 0.05, 17, 3.91, 0, 17, 3.9, -0.05, 17, 3.91, -0.09, 17, 3.95, -0.1, 17, 4, -0.09, 17, 4.05, -0.05, 17, 4.09], [3, 2, 9, 10, 21, 22, 14, 10, 1, 12, 0, 10, 2, 13, 1, 10, 3, 14, 2, 10, 4, 15, 3, 10, 5, 16, 4, 10, 6, 17, 5, 10, 7, 18, 6, 10, 8, 19, 7, 10, 9, 20, 8, 10, 10, 21, 9, 10, 11, 22, 10, 10, 0, 23, 11, 10, 27, 26, 33, 15, 45, 46, 38, 15, 25, 36, 24, 15, 26, 37, 25, 15, 27, 38, 26, 15, 28, 39, 27, 15, 29, 40, 28, 15, 30, 41, 29, 15, 31, 42, 30, 15, 32, 43, 31, 15, 33, 44, 32, 15, 34, 45, 33, 15, 35, 46, 34, 15, 24, 47, 35, 15, 49, 60, 48, 12, 50, 61, 49, 12, 51, 62, 50, 12, 51, 64, 63, 12, 52, 65, 64, 12, 53, 66, 65, 12, 55, 66, 54, 12, 56, 67, 55, 12, 57, 68, 56, 12, 57, 70, 69, 12, 58, 71, 70, 12, 59, 60, 71, 12, 60, 73, 72, 12, 61, 74, 73, 12, 62, 75, 74, 12, 64, 75, 63, 12, 65, 76, 64, 12, 66, 77, 65, 12, 66, 79, 78, 12, 67, 80, 79, 12, 68, 81, 80, 12, 70, 81, 69, 12, 71, 82, 70, 12, 60, 83, 71, 12, 54, 52, 48, 12, 81, 83, 75, 12, 1, 0, 11, 10, 11, 10, 1, 10, 10, 9, 2, 10, 1, 10, 2, 10, 9, 8, 4, 10, 8, 7, 5, 10, 7, 6, 5, 10, 5, 4, 8, 10, 4, 3, 9, 10, 22, 23, 14, 10, 23, 12, 13, 10, 14, 23, 13, 10, 14, 15, 21, 10, 15, 16, 20, 10, 16, 17, 20, 10, 17, 18, 19, 10, 20, 17, 19, 10, 20, 21, 15, 10, 1, 13, 12, 10, 2, 14, 13, 10, 3, 15, 14, 10, 4, 16, 15, 10, 5, 17, 16, 10, 6, 18, 17, 10, 7, 19, 18, 10, 8, 20, 19, 10, 9, 21, 20, 10, 10, 22, 21, 10, 11, 23, 22, 10, 0, 12, 23, 10, 25, 24, 35, 15, 35, 34, 25, 15, 34, 33, 26, 15, 25, 34, 26, 15, 33, 32, 28, 15, 32, 31, 29, 15, 31, 30, 29, 15, 29, 28, 32, 15, 28, 27, 33, 15, 46, 47, 38, 15, 47, 36, 37, 15, 38, 47, 37, 15, 38, 39, 45, 15, 39, 40, 44, 15, 40, 41, 44, 15, 41, 42, 43, 15, 44, 41, 43, 15, 44, 45, 39, 15, 25, 37, 36, 15, 26, 38, 37, 15, 27, 39, 38, 15, 28, 40, 39, 15, 29, 41, 40, 15, 30, 42, 41, 15, 31, 43, 42, 15, 32, 44, 43, 15, 33, 45, 44, 15, 34, 46, 45, 15, 35, 47, 46, 15, 24, 36, 47, 15, 49, 61, 60, 12, 50, 62, 61, 12, 51, 63, 62, 12, 51, 52, 64, 12, 52, 53, 65, 12, 53, 54, 66, 12, 55, 67, 66, 12, 56, 68, 67, 12, 57, 69, 68, 12, 57, 58, 70, 12, 58, 59, 71, 12, 59, 48, 60, 12, 60, 61, 73, 12, 61, 62, 74, 12, 62, 63, 75, 12, 64, 76, 75, 12, 65, 77, 76, 12, 66, 78, 77, 12, 66, 67, 79, 12, 67, 68, 80, 12, 68, 69, 81, 12, 70, 82, 81, 12, 71, 83, 82, 12, 60, 72, 83, 12, 48, 59, 58, 12, 58, 57, 48, 12, 57, 56, 48, 12, 56, 55, 54, 12, 54, 53, 52, 12, 52, 51, 48, 12, 51, 50, 48, 12, 50, 49, 48, 12, 56, 54, 48, 12, 83, 72, 75, 12, 72, 73, 75, 12, 73, 74, 75, 12, 75, 76, 77, 12, 77, 78, 75, 12, 78, 79, 75, 12, 79, 80, 81, 12, 81, 82, 83, 12, 79, 81, 75, 12]], "guard1": [[0, 26, 2, 16.45, 13, 2, 16.45, -13, 2, 0, -26, 2, -16.45, -13, 2, -16.45, 13, 2, 0, 26, -3, 16.45, 13, -3, 16.45, -13, -3, 0, -26, -3, -16.45, -13, -3, -16.45, 13, -3, 0, 22.36, 3, 13.99, 11.18, 3, 13.99, -11.18, 3, 0, -22.36, 3, -13.99, -11.18, 3, -13.99, 11.18, 3, 0, 22.36, 1, 13.99, 11.18, 1, 13.99, -11.18, 1, 0, -22.36, 1, -13.99, -11.18, 1, -13.99, 11.18, 1, 0, -17, 4.1, 0.09, -17, 4.05, 0.09, -17, 3.95, 0, -17, 3.9, -0.09, -17, 3.95, -0.09, -17, 4.05, 0, 0, 8, 10.39, 0, 6, 10.39, 0, 2, 0, 0, 0, -10.39, 0, 2, -10.39, 0, 6, 0, 17, 4.1, 0.09, 17, 4.05, 0.09, 17, 3.95, 0, 17, 3.9, -0.09, 17, 3.95, -0.09, 17, 4.05], [2, 1, 5, 10, 8, 9, 10, 10, 1, 6, 0, 10, 2, 7, 1, 10, 3, 8, 2, 10, 4, 9, 3, 10, 5, 10, 4, 10, 0, 11, 5, 10, 14, 13, 17, 15, 20, 21, 22, 15, 13, 18, 12, 15, 14, 19, 13, 15, 15, 20, 14, 15, 16, 21, 15, 15, 17, 22, 16, 15, 12, 23, 17, 15, 25, 30, 24, 4, 26, 31, 25, 4, 26, 33, 32, 4, 28, 33, 27, 4, 28, 35, 34, 4, 29, 30, 35, 4, 30, 37, 36, 4, 32, 37, 31, 4, 33, 38, 32, 4, 33, 40, 39, 4, 35, 40, 34, 4, 30, 41, 35, 4, 26, 25, 24, 4, 39, 40, 41, 4, 1, 0, 5, 10, 5, 4, 2, 10, 4, 3, 2, 10, 10, 11, 8, 10, 11, 6, 7, 10, 8, 11, 7, 10, 1, 7, 6, 10, 2, 8, 7, 10, 3, 9, 8, 10, 4, 10, 9, 10, 5, 11, 10, 10, 0, 6, 11, 10, 13, 12, 17, 15, 17, 16, 14, 15, 16, 15, 14, 15, 22, 23, 20, 15, 23, 18, 19, 15, 20, 23, 19, 15, 13, 19, 18, 15, 14, 20, 19, 15, 15, 21, 20, 15, 16, 22, 21, 15, 17, 23, 22, 15, 12, 18, 23, 15, 25, 31, 30, 4, 26, 32, 31, 4, 26, 27, 33, 4, 28, 34, 33, 4, 28, 29, 35, 4, 29, 24, 30, 4, 30, 31, 37, 4, 32, 38, 37, 4, 33, 39, 38, 4, 33, 34, 40, 4, 35, 41, 40, 4, 30, 36, 41, 4, 24, 29, 28, 4, 28, 27, 24, 4, 27, 26, 24, 4, 41, 36, 39, 4, 36, 37, 39, 4, 37, 38, 39, 4]], "guard2": [[0, -8, 1, 1.9, -8, 0.31, 1.18, -8, -0.81, -1.18, -8, -0.81, -1.9, -8, 0.31, 0, 11, 2, 5.71, 11, 0.62, 3.53, 11, -1.62, -3.53, 11, -1.62, -5.71, 11, 0.62, 0, 43, 0.1, 0.1, 43, 0.03, 0.06, 43, -0.08, -0.06, 43, -0.08, -0.1, 43, 0.03, 0, -8, 1, 1.9, -8, 0.31, 1.18, -8, -0.81, -1.18, -8, -0.81, -1.9, -8, 0.31, -5, 11, 2, 0.71, 11, 0.62, -1.47, 11, -1.62, -8.53, 11, -1.62, -10.71, 11, 0.62, -10, 38, 0.1, -9.9, 38, 0.03, -9.94, 38, -0.08, -10.06, 38, -0.08, -10.1, 38, 0.03, 0, -8, 1, 1.9, -8, 0.31, 1.18, -8, -0.81, -1.18, -8, -0.81, -1.9, -8, 0.31, -10, 11, 2, -4.29, 11, 0.62, -6.47, 11, -1.62, -13.53, 11, -1.62, -15.71, 11, 0.62, -20, 33, 0.1, -19.9, 33, 0.03, -19.94, 33, -0.08, -20.06, 33, -0.08, -20.1, 33, 0.03], [1, 5, 0, 10, 1, 7, 6, 10, 3, 7, 2, 10, 4, 8, 3, 10, 4, 5, 9, 10, 5, 11, 10, 10, 7, 11, 6, 10, 8, 12, 7, 10, 8, 14, 13, 10, 5, 14, 9, 10, 2, 1, 0, 10, 11, 13, 14, 10, 15, 21, 20, 10, 17, 21, 16, 10, 18, 22, 17, 10, 19, 23, 18, 10, 19, 20, 24, 10, 20, 26, 25, 10, 22, 26, 21, 10, 23, 27, 22, 10, 24, 28, 23, 10, 24, 25, 29, 10, 17, 16, 15, 10, 26, 27, 28, 10, 30, 36, 35, 10, 32, 36, 31, 10, 33, 37, 32, 10, 34, 38, 33, 10, 34, 35, 39, 10, 35, 41, 40, 10, 37, 41, 36, 10, 38, 42, 37, 10, 39, 43, 38, 10, 39, 40, 44, 10, 32, 31, 30, 10, 41, 42, 43, 10, 1, 6, 5, 10, 1, 2, 7, 10, 3, 8, 7, 10, 4, 9, 8, 10, 4, 0, 5, 10, 5, 6, 11, 10, 7, 12, 11, 10, 8, 13, 12, 10, 8, 9, 14, 10, 5, 10, 14, 10, 0, 4, 3, 10, 3, 2, 0, 10, 14, 10, 11, 10, 11, 12, 13, 10, 15, 16, 21, 10, 17, 22, 21, 10, 18, 23, 22, 10, 19, 24, 23, 10, 19, 15, 20, 10, 20, 21, 26, 10, 22, 27, 26, 10, 23, 28, 27, 10, 24, 29, 28, 10, 24, 20, 25, 10, 15, 19, 18, 10, 18, 17, 15, 10, 29, 25, 28, 10, 25, 26, 28, 10, 30, 31, 36, 10, 32, 37, 36, 10, 33, 38, 37, 10, 34, 39, 38, 10, 34, 30, 35, 10, 35, 36, 41, 10, 37, 42, 41, 10, 38, 43, 42, 10, 39, 44, 43, 10, 39, 35, 40, 10, 30, 34, 33, 10, 33, 32, 30, 10, 44, 40, 43, 10, 40, 41, 43, 10]] };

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
  var cache = /* @__PURE__ */ new Map();
  var metal = new Float32Array(3e4);
  var light = new Float32Array(3e4);
  function lighting(name, m, x = -0.46, y = 0.58, z = 0.67, vx = 0, vy = 0.1, vz = 1) {
    const [v, f2] = mesh[name];
    let n = cache.get(name);
    if (!n) {
      n = new Float32Array(v.length);
      for (let i = 0; i < f2.length; i += 4) {
        const a2 = f2[i] * 3, b2 = f2[i + 1] * 3, c3 = f2[i + 2] * 3;
        const u = v[b2] - v[a2], w = v[b2 + 1] - v[a2 + 1], h2 = v[b2 + 2] - v[a2 + 2];
        const l2 = v[c3] - v[a2], r = v[c3 + 1] - v[a2 + 1], d = v[c3 + 2] - v[a2 + 2];
        for (const j2 of [a2, b2, c3]) {
          n[j2] += w * d - h2 * r;
          n[j2 + 1] += h2 * l2 - u * d;
          n[j2 + 2] += u * r - w * l2;
        }
      }
      for (let i = 0; i < n.length; i += 3) {
        const length2 = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
        n[i] /= length2;
        n[i + 1] /= length2;
        n[i + 2] /= length2;
      }
      cache.set(name, n);
    }
    const dot = (i) => x * m[i] + y * m[i + 1] + z * m[i + 2];
    const a = dot(0), b = dot(3), c2 = dot(6);
    x += vx;
    y += vy;
    z += vz;
    const length = Math.hypot(x, y, z) || 1;
    const h = dot(0) / length, j = dot(3) / length, l = dot(6) / length;
    for (let i = 0; i < n.length; i += 3) {
      const k2 = n[i] * a + n[i + 1] * b + n[i + 2] * c2;
      const v2 = Math.max(0, n[i] * h + n[i + 1] * j + n[i + 2] * l);
      const q = v2 * v2 * v2 * v2, s = q * q;
      light[i / 3] = 0.34 + 0.82 * Math.max(0, (k2 + 0.29) / 1.29) + 0.1 * s;
      metal[i / 3] = Math.min(1.57, light[i / 3] * 0.9 + 0.31 * s + 0.92 * s * s * s);
    }
    return light;
  }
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
      shades[i] = Array.from({ length: 96 }, (_, i2) => {
        const light2 = i2 / 60, k2 = light2 * 2.9;
        const r = Math.min(255, (rgb2 >> 16) * light2 + Math.max(0, k2 - 3) * 26);
        const green = Math.min(255, (rgb2 >> 8 & 255) * light2);
        const b = Math.min(255, (rgb2 & 255) * light2 + 12 - 3 * k2);
        return 4278190080 | b << 16 | green << 8 | r;
      });
    }
  }
  function part(name, m) {
    if (sink) {
      sink(name, m, swatches);
      return;
    }
    const [v, faces] = mesh[name], p2 = points, L = lighting(name, m);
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
      const mat = faces[i + 3], colors3 = shades[mat], lit = mat === 8 || mat === 12;
      const surface2 = mat === 2 || mat === 4 || mat === 9 || mat === 11 ? metal : L;
      const start2 = surface2[a / 3], du = surface2[b / 3] - start2, dw = surface2[c2 / 3] - start2;
      for (let j = top2; j <= bottom; j++) {
        let u = (left2 - x) * dx + (j - y) * dy, w = (left2 - x) * ex + (j - y) * ey, idx = j * size + left2;
        for (let q = left2; q <= right; q++, idx++, u += dx, w += ex) {
          if (u < -1e-4 || w < -1e-4 || u + w > 1.0001) continue;
          const depth = z + u * uz + w * vz;
          if (depth > zbuf[idx]) {
            zbuf[idx] = depth;
            pixels[idx] = colors3[lit ? 78 : Math.floor(60 * (start2 + du * u + dw * w))];
          }
        }
      }
    }
  }
  function finish() {
    if (sink) return;
    const step2 = Math.max(1, Math.round(scale * 0.26)), row = size * step2;
    for (let i = row; i < zbuf.length - row; i++) {
      const z = zbuf[i] + 19;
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
    tick(p2, f2, spatial2 = false) {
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
      if (!spatial2 && (p2.dash || f2.move === 6 /* Swallow */ || f2.move === 15 /* Counter */ || f2.move === 13 /* Dash */ || f2.move === 8 /* Retreat */)) {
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
    const garment = ["#206880", "#db2546", "#533780"][armor] ?? ["#194362", "#513662", "#802836"][role];
    const steel = ["#ffdfa6", "#f56631", "#6863a0"][armor] ?? ["#a4b9c3", "#bfafc9", "#aa8561"][role];
    const trim2 = quality(3, "#d2a566"), off = gear2[1]?.base ?? (role === 2 ? 1 : -1);
    const weapon = gear2[0]?.base ?? role;
    const jewel = ["#34ffe8", "#c871ff", "#ffad29"][gear2[5]?.base ?? 1];
    const ring2 = ["#ffdc40", "#51fff2", "#ff284b"][gear2[4]?.base ?? 0];
    const skin = ["#da997a", "#efb492", "#a86a50"][role];
    const hair = ["#30211d", "#ddcdb5", "#3a2821"][role];
    const res = scale2 > 1.6 ? 4 : 2;
    start(res, ["#100d20", "#513527", steel, garment, trim2, skin, hair, "#fff7de", "#54faff", quality(0, "#bccbd1"), quality(1, "#ffae40"), quality(2, steel), jewel, ring2, "#af5434", "#343439"]);
    g.save();
    g.translate(x, y);
    g.scale(scale2, scale2);
    const root3 = joint(base, 0, 0, 0, spatial2 ? 0 : 0.105);
    const pivot = joint(root3, spatial2 ? walk * 1.86 + breath * 0.33 : 0, hips, 0, 0, side + 0.133 * walk + 0.018 * breath, spatial2 ? -0.04 * walk : 0);
    const torso = joint(pivot, 0, breath * 1.25, 0, lean + brace * 0.21, twist - 0.34 * brace, -0.055 * walk + d * (0.075 * wind - 0.09 * strike) - 0.12 * bank);
    const skull = joint(torso, 0, 53, 0, -lean * 0.68 + 0.038 * sin2(clock * 0.054), -twist * 0.68 + 0.18 * run * d + 0.34 * bank, 0.032 * breath);
    if (!spatial2) mantle(torso[9] + torso[3] * 36, -torso[10] - torso[4] * 36, d, clock, flow, garment, trim2, role);
    if (!spatial2 && (immune || charge)) glow(0, -65, 89, charge ? "#ffac3360" : "#3eeeff58");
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
      const elbow = main ? -0.78 + 0.06 * breath + 0.76 * follow - 0.26 * wind - 0.22 * run : -0.34 - 0.06 * breath - 0.63 * run - 0.07 * block;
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
          if (!spatial2) glow(hand[9], -hand[10], 21, ring2 + "b0");
        }
        if (!spatial2 && weapon === 1) glow(grip[9] + grip[3] * 64, -grip[10] - grip[4] * 64, 26, jewel + "bf");
      } else if (off >= 0) {
        part("guard" + off, joint(base, hand[9] - 3 + block * 27 * d, hand[10] + (off === 2 ? 0 : 9) - 15 * block, hand[11] + 12 + 34 * block, 0, mix(-0.4, -0.35 * d, block), off === 2 ? 1.16 : 0.18));
      }
    }
    finish();
    if (!spatial2 && (f2?.plate || f2?.guard)) ellipse(0, -65, 49, 65, "#ffce56", 3);
    g.restore();
  }

  // src/render/actors.ts
  var pool = [];
  function avatar(s, p2, f2, pose, yaw, x, y, z, t) {
    const c2 = cos(yaw), d = sin(yaw);
    const point = (r, h, u) => [x + u * c2 - r * d, y + u * d + r * c2, z + h];
    const cloth = [1150406, 8797105, 11086903][f2.role];
    const support = f2.atlas.terraces.support(x, y, z);
    if (s.fast) s.ring(x, y, support + 1, 21, 21, 3417898, 0, TAU, 1);
    if (p2.immune) s.ring(x, y, support + 2.5, 31, 1.6, 16777215);
    const viewX = s.front[0] * d - s.front[1] * c2, viewZ = -s.front[0] * c2 - s.front[1] * d;
    let palette = [];
    capture((name, m, swatches2) => {
      if (!palette.length) palette = swatches2.map(rgb);
      const [v, faces] = mesh[name], ps = pool, diffuse = lighting(name, m, 0.37 * d - 0.5 * c2, 0.78, -0.37 * c2 - 0.5 * d, viewX, -s.front[2], viewZ);
      for (let i = 0; i < v.length; i += 3) {
        const u = v[i], h = v[i + 1], w = v[i + 2];
        const a = m[9] + u * m[0] + h * m[3] + w * m[6], b = m[11] + u * m[2] + h * m[5] + w * m[8];
        const pt = ps[i / 3] ?? (ps[i / 3] = [0, 0, 0]);
        pt[0] = x + b * c2 - a * d;
        pt[1] = y + b * d + a * c2;
        pt[2] = z + m[10] + u * m[1] + h * m[4] + w * m[7];
      }
      for (let i = 0; i < faces.length; i += 4) {
        const mat = faces[i + 3], lit = mat === 8 || mat === 12;
        const L = mat === 2 || mat === 4 || mat === 9 || mat === 11 ? metal : diffuse;
        s.tri(ps[faces[i]], ps[faces[i + 2]], ps[faces[i + 1]], f2.hurt > 6 ? 16768465 : palette[mat], lit ? 5 : L[faces[i]], lit ? 5 : L[faces[i + 2]], lit ? 5 : L[faces[i + 1]]);
      }
      if (name === "body" + f2.role) {
        const h = m[10] + 37 * m[4] - 9 * m[7], u = m[11] + 37 * m[5] - 11 * m[8], r = m[9] + 37 * m[3] - 10 * m[6];
        const flow = Math.min(1.35, pose.flow), span = [10.5, 13, 15][f2.role], len = [49, 68, 57][f2.role];
        const cape = (a, b) => {
          const wind = sin(t * 0.087 - 4 * b + 1.8 * a);
          const off = (f2.role === 0 ? -8 : 0) * b + wind * b * 3 + pose.leanSide * b * 6;
          const fold = cos(a * 10.8 + b * 1.3 + t * 0.033);
          return point(r * (1 - b) + a * (span + 4 * b) + off, h - b * (len - 10 * flow) + b * (wind * 2 + a * a * 4 + 3 * cos(3 * a)), u - 3 - b * (12 + 28 * flow) - b * wind * 4 + fold * (1.6 + b * 0.9) - a * span * m[2] * (b - 1));
        };
        for (let j = 0; j < 14; j++) for (let i = -10; i < 10; i++) {
          const l = i / 10, q = (i + 1) / 10, a = j / 14, b = (j + 1) / 14;
          const goldThread = j === 12 || i === -10 || i === 9 || j < 5 && Math.abs(i + 0.5) === 4.5 - j;
          const shade = 0.73 + 0.23 * sin(l * 10.8 + a * 1.3 + t * 0.033) + 0.11 * cos(a * 5);
          s.quad(cape(l, a), cape(q, a), cape(q, b), cape(l, b), goldThread ? 11966307 : palette[3] || cloth, shade);
        }
        if (f2.role === 0) {
          const belt = (q, k2) => point(r + 12 - 24 * q + k2, h - 35 * q, u - 6 - 16 * q - 26 * q * flow);
          for (let i = 0; i < 10; i++) {
            const a = i / 10, b = (i + 1) / 10;
            s.quad(belt(a, -2), belt(a, 2), belt(b, 2), belt(b, -2), i === 3 || i === 5 ? 12820840 : 5649701, 0.92);
          }
        }
      }
    }, () => hero(0, 0, 1, 0, 1, p2.immune, f2, t, f2.role, f2.j?.data.gear, pose, true));
  }
  function creature(s, e, p2, t) {
    const boss = e.type === 2, id = e.chapter * 4 + e.form, x = e.x, y = e.y;
    const scale2 = (boss ? 1.73 : e.type ? 1.12 : 0.96) * (e.hp ? 1 : e.fall / 36);
    const a = e.wind || e.swipe || e.reel ? e.angle : Math.atan2(p2.y - y, p2.x - x), c2 = cos(a), d = sin(a);
    const beat = sin(t * 0.18 + e.form * 2.3), raise = e.wind ? 1 - e.wind / e.action.wind : 0, hit = e.swipe ? sin(PI * e.swipe / 10) : 0;
    const z = e.z;
    const breath = sin(t * 0.075 + y) * 1.35;
    const crouch = e.broken ? -0.16 : 0;
    const pt = (r, h, u = 0) => {
      const v = (u + hit * 24 - raise * 9 - e.reel * 0.019 * h) * scale2;
      return [x + v * c2 - r * d * scale2, y + v * d + r * c2 * scale2, z + (h * (1 + crouch) + Math.min(1, h / 80) * breath) * scale2];
    };
    const light2 = e.flash ? 16777215 : rgb(foes[e.chapter].color), bone2 = 16109979;
    const body = e.flash ? 16772832 : e.ice ? 8118015 : [11746342, 5414590, 10965547, 8949880, 11809317, 6764175, 3439291, 9589401, 11021392, 12813620][e.chapter];
    const limb = (a2, b, w, col, lit = 0) => s.limb(a2, b, w * scale2, e.flash ? 16775648 : col, lit);
    const shell = (u, h, v, w, r, depth, col) => {
      const at = (i, j) => pt(u + w * cos(i) * cos(j), h + r * sin(j), v + depth * sin(i) * cos(j));
      const count = s.fast ? boss ? 10 : 7 : boss ? 16 : 10;
      const shade = (i, j) => 0.48 + 0.69 * Math.max(0, cos(j) * ((0.37 * d - 0.5 * c2) * cos(i) - (0.37 * c2 + 0.5 * d) * sin(i)) + 0.78 * sin(j));
      for (let n = 0; n < count; n++) for (let m = -3; m < 3; m++) {
        const a2 = n * TAU / count, b = (n + 1) * TAU / count, l = m * PI / 6, k2 = (m + 1) * PI / 6;
        const A = at(a2, l), B = at(a2, k2), C = at(b, k2), D = at(b, l), tint = e.flash ? 16777215 : col;
        s.tri(A, B, C, tint, shade(a2, l), shade(a2, k2), shade(b, k2));
        s.tri(A, C, D, tint, shade(a2, l), shade(b, k2), shade(b, l));
      }
    };
    const eyes = (h, v) => {
      for (const side of [-1, 1]) limb(pt(side * 3, h, v), pt(side * 12, h + 4, v - 2), 3, light2, 5);
    };
    const shadow = boss ? 49 : 26;
    if (s.fast) s.ring(x, y, e.level + 1.6, shadow, shadow, 1643808, 0, TAU, 1);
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
          for (const side of [-1, 1]) {
            const base2 = pt(i * 44 + side * 9, h + 5, 22), tip = pt(i * 44 + side * (7 - 5 * hit), h + 28, 36);
            const knuckle = pt(i * 44 + side * 13, h + 18, 30);
            limb(base2, knuckle, 5.7, body);
            limb(knuckle, tip, 3.8, 13198132);
            limb(tip, pt(i * 44 + side * (3 - 3 * hit), h + 31, 40), 1.8, bone2);
          }
        }
      }
      shell(0, 30, 0, 33, 22, 30, body);
      if (crab) for (const i of [-1, 1]) {
        for (let j = 0; j < 4; j++) limb(pt(i * (9 + j * 5), 31 - j * 2, 26 - j * 2), pt(i * (15 + j * 4), 42 - j * 2, 11 - j * 3), 2.3, black);
        limb(pt(i * 7, 22, 28), pt(i * 5, 15, 36), 3, bone2);
        limb(pt(i * 43, 39 + raise * 32, 22), pt(i * 38, 68 + raise * 33, 29), 3, gold2);
      }
      for (let j = -2; j <= 2; j++) limb(pt(j * 10, 42), pt(j * 14, 62 - (crab ? 8 : 0), -10), 6, id === 4 ? light2 : gold2);
      if (!crab) shell(0, 48, -7, 26, id === 4 ? 37 : 22, 22, id === 12 ? bone2 : black);
      eyes(34, 29);
    } else if ([1, 5, 9, 13, 16, 20, 21, 24, 25, 30, 32, 33].includes(id)) {
      const h = 74 + beat * 7;
      shell(0, h, 0, 27, 24, 36, id === 1 ? 1341067 : body);
      for (const i of [-1, 1]) {
        const wing = pt(i * 68, h + beat * 26 + raise * 27, -16);
        s.tri(pt(i * 15, h, 22), wing, pt(i * 24, h - 11, -41), id === 20 ? bone2 : body, 1);
        limb(pt(i * 15, h, 22), wing, 3, gold2);
        if (id === 1) for (let n = 0; n < 4; n++) limb(pt(i * (4 + n * 5), h - 4, 36 - n * 3), pt(i * (3 + n * 5), h - 14, 38 - n * 3), 2, bone2);
      }
      if (id === 1) {
        limb(pt(0, h + 19), pt(0, h + 48, 20), 2, black);
        limb(pt(0, h + 48, 20), pt(0, h + 37, 44), 2, black);
        shell(0, h + 35, 44, 7, 7, 7, gold2);
      }
      if (id === 32 || id === 33) s.cone(x, y, z + (h + 10) * scale2, 55 * scale2, 4, 35 * scale2, body);
      if (id === 21 || id === 30) shell(0, h, 33, 12, 13, 8, light2);
      eyes(h + 7, 35);
    } else if (id === 10) {
      s.box(x, y, z + 20, 72, 85, 48, body);
      for (const i of [-1, 1]) for (const j of [-1, 1]) shell(37 * i, 18, 29 * j, 9, 16, 16, black);
      eyes(49, 44);
    } else {
      const links = (a2, b, r, end, color) => {
        const u = b[0] - a2[0], v = b[1] - a2[1], h = b[2] - a2[2], l = Math.hypot(u, v) || 1;
        const len = Math.hypot(l, h);
        const ring2 = (p3, w, i) => {
          const j = w * cos(i) / l, k2 = w * sin(i) / len;
          return [p3[0] - v * j - u * h * k2 / l, p3[1] + u * j - v * h * k2 / l, p3[2] + k2 * l];
        };
        for (let n = 0; n < 10; n++) {
          const i = n * TAU / 10, j = (n + 1) * TAU / 10;
          s.quad(ring2(a2, r, i), ring2(a2, r, j), ring2(b, end, j), ring2(b, end, i), e.flash ? 16777215 : color);
        }
      };
      const fwd = Math.hypot(x - p2.x, y - p2.y) > (boss ? 116 : 75) && !!t && !!e.hp && !e.ice && !e.broken;
      const coat = id === 2 ? 7681581 : body;
      for (const i of [-1, 1]) {
        const step2 = e.wind || e.reel || e.swipe || !fwd ? 0 : beat * i;
        const knee = pt(i * 11, 29, step2 * 10 + 8), foot = pt(i * 13, 6 + Math.max(0, step2) * 9, step2 * 18);
        links(pt(i * 9, 54), knee, 9.5, 6.3, black);
        links(knee, foot, 7.2, 5, 4664870);
        shell(i * 13, 6 + Math.max(0, step2) * 9, step2 * 18 + 5, 6, 6, 11, 2301220);
        shell(i * 11, 29, step2 * 10 + 10, 7, 6, 7, boss ? gold2 : coat);
        const h = 67 + raise * 36 - hit * 20, v = 26 + hit * 21 - step2 * 5;
        const elbow = pt(i * 27, 65 + raise * 18 - hit * 10, v * 0.36 - 4);
        links(pt(i * 20, 85), elbow, 9, 6.7, coat);
        links(elbow, pt(i * 28, h, v), 7, 4.4, 5256755);
        shell(i * 28, h, v, 6.2, 7, 6, black);
        shell(i * 21, 84, 0, 10, 10, 11, boss ? gold2 : coat);
        if (i === 1) {
          const shaft = (n) => pt(28 + n * 0.05, h + n * (1 - hit * 0.72), v + n * (0.24 + hit * 0.73));
          limb(shaft(-48), shaft(61), 3.2, wood2);
          links(shaft(54), shaft(67), 7, 2, light2);
          if (id === 2) for (const j of [-1, 1]) {
            limb(shaft(50), pt(31 + j * 11, h + 54 * (1 - hit * 0.72), v + 54 * (0.24 + hit * 0.73)), 2.6, bone2);
            limb(pt(31 + j * 11, h + 54 * (1 - hit * 0.72), v + 54 * (0.24 + hit * 0.73)), pt(31 + j * 9, h + 66 * (1 - hit * 0.72), v + 66 * (0.24 + hit * 0.73)), 2.3, bone2);
          }
        }
      }
      shell(0, 56, 0, 18, 17, 12, coat);
      shell(0, 77, 0, 23, 23, 14, coat);
      shell(0, 60, 0, 19, 6, 14, black);
      shell(0, 60, 14, 4, 4, 2, gold2);
      shell(0, 93, 0, 14, 7, 13, black);
      shell(0, 107, 0, 13, 16, 13, id === 2 ? 8427150 : black);
      if (id === 2 || id === 34) {
        shell(0, 116, 0, 14, 5, 14, 9970736);
        shell(0, 121, -2, 13, 6, 12, black);
        limb(pt(-16, 90, 8), pt(11, 59, 14), 3.8, 4269600);
        for (let j = 0; j < 3; j++) limb(pt(-17 + j * 3, 89, 8 + j * 2), pt(9 + j * 3, 60, 14 + j), 1.05, 12687972);
        shell(0, 100, 8, 10, 9, 6, black);
        for (const side of [-1, 1]) limb(pt(side * 5, 110, 13), pt(side * 11, 113, 9), 2, black);
      }
      if (boss) {
        for (let i = -2; i <= 2; i++) limb(pt(i * 8, 116), pt(i * 14, 141 + 8 * cos(i * 3) + e.chapter * 2, 0), 6, gold2);
        for (const j of [-1, 1]) limb(pt(23 * j, 90), pt(52 * j, 130, -12), 11, light2);
        if (e.chapter % 2) for (let i = 0; i < 10; i++) limb(pt(42 * cos(i * 0.63), 106 + 42 * sin(i * 0.63), -28), pt(42 * cos(i * 0.63 + 0.64), 106 + 42 * sin(i * 0.63 + 0.64), -28), 4, light2);
      }
      for (const side of [-1, 1]) limb(pt(side * 2, 106, 13), pt(side * 8, 108, 11), 1.45, light2);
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
      this.manual = 0;
      this.keys = /* @__PURE__ */ new Set();
    }
    cycle(p2, f2) {
      const choices = f2.ghosts.filter((e) => e.hp && Math.abs(e.level - p2.floor) < 45).sort((a, b) => Math.atan2(a.y - p2.y, a.x - p2.x) - Math.atan2(b.y - p2.y, b.x - p2.x));
      if (!choices.length) return;
      this.target = choices[(choices.indexOf(this.target) + 1) % choices.length];
      this.lock = true;
    }
    reset() {
      this.manual = 0;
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
      this.manual = 145;
      this.yaw += dx;
      this.pitch = clamp(this.pitch + dy, 0.07, 0.92);
      this.lock = false;
    }
    step(p2, f2, k2, mx, my) {
      const axis = (a, b) => Number(this.keys.has(a)) - Number(this.keys.has(b));
      if (this.keys.size) this.orbit(axis("ArrowRight", "ArrowLeft") * 0.049, axis("ArrowDown", "ArrowUp") * 0.022);
      if (this.manual) this.manual--;
      if (!this.target?.hp) this.target = f2.ghosts.filter((e) => e.hp).sort((a, b) => Math.hypot(a.x - p2.x, a.y - p2.y) - Math.hypot(b.x - p2.x, b.y - p2.y))[0];
      if (this.lock && this.target && Math.hypot(this.target.x - p2.x, this.target.y - p2.y) > 24) this.yaw = turn(this.yaw, Math.atan2(this.target.y - p2.y, this.target.x - p2.x), 0.12);
      else if (!this.manual && f2.atlas?.auto && p2.moving) this.yaw = turn(this.yaw, Math.atan2(p2.dy, p2.dx), 0.047);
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
      const shoulder = document.body.classList.contains("playing") && innerWidth < innerHeight ? 32 : 58;
      s.camera([x - c2 * arm - shoulder * d, y - d * arm + shoulder * c2, 55 + this.lift + distance * up + 74 * forward + shake2 + sin(this.stride * 2) * 1.75 * m.weight], this.yaw, this.pitch, t, fog[f2.chapter], f2.chapter);
      coast(s, a, p2, t, f2.ghosts);
      const scenery2 = s.n;
      const hazard = 16734520;
      for (const u of f2.traps) if (u.life) {
        s.ring(u.x, u.y, u.z + 4, u.radius, 5, hazard);
        s.ring(u.x, u.y, u.z + 4, u.radius * (1 - u.life / u.total), 4, gold2);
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
          if (f2.parry) s.limb(pos(radius, h), pos(radius + 3, h + 14), 2, gold2, 5);
          else s.limb(pos(radius * 0.75, h), pos(radius, h + 19), 2, j % 2 ? gold2 : 16774613, 5);
        }
      }
      if (f2.charge || f2.shield || f2.guard) {
        const hue = f2.charge ? gold2 : 6481663;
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
      if ([0, 1, 2, 4, 6, 8].includes(f2.chapter)) {
        const rain = f2.chapter === 0 || f2.chapter === 6, snow = f2.chapter === 1;
        for (let i = 0; i < (rain ? 62 : 33); i++) {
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
          label(document.body.classList.contains("playing") ? "截" : "T", i, j - 41, 14, "#06071b");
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
      if (!document.documentElement.classList.contains("phone")) label("方向键 / 中键拖动 旋转　·　C 鼠标环视　·　Z " + (this.lock ? "解锁" : "锁定") + "　·　G 换目标　·　F2 视角", 640, 598, 14, "#f8dfb4");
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
      this.padX = 0;
      this.padY = 0;
    }
    get x() {
      return (this.down[3] - this.down[1] + this.padX) * Math.cos(this.rotation) - (this.down[2] - this.down[0] + this.padY) * Math.sin(this.rotation);
    }
    get y() {
      return (this.down[3] - this.down[1] + this.padX) * Math.sin(this.rotation) + (this.down[2] - this.down[0] + this.padY) * Math.cos(this.rotation);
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
        const d = 5 + this.down[3] - this.down[1] - 3 * (this.down[2] - this.down[0] + this.padY);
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
      this.padX = this.padY = 0;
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
        const margin = this.type === 2 ? 46 : 20;
        this.x = clamp(x, r.x - r.w + margin, r.x + r.w - margin);
        this.y = clamp(y, r.y - r.h + margin, r.y + r.h - margin);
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
    separate(p2) {
      if (!this.atlas || p2.dash || p2.immune) return;
      for (let i = 0; i < this.ghosts.length; i++) {
        const e = this.ghosts[i];
        if (!e.hp || Math.abs(e.z - p2.z) > 58) continue;
        const r = e.type === 2 ? 65 : 46, dx = e.x - p2.x, dy = e.y - p2.y;
        if (dx * dx + dy * dy >= r * r) continue;
        const d = Math.hypot(dx, dy), u = d ? dx / d : p2.dx, v = d ? dy / d : p2.dy;
        const shift = (r - d) * (e.type === 2 ? 0.12 : 0.78);
        e.place(e.x + u * shift, e.y + v * shift);
        const rest = r - Math.hypot(e.x - p2.x, e.y - p2.y);
        p2.move(-u * rest, -v * rest);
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
        if (k2.padX || k2.padY || k2.until[16] > k2.frame) this.started = true;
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
        this.separate(p2);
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
  var cache2 = /* @__PURE__ */ new Map();
  function monster(ch, form, pose = 0) {
    const id = ch * 4 + form, key = id * 3 + pose;
    const prior = cache2.get(key);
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
    cache2.set(key, result);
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
  var button2 = (act, label2, cls = "") => '<button data-do="' + act + '" class="' + cls + '">' + label2 + "</button>";
  function dusk(count) {
    const lights = Array.from({ length: 45 }, (_, n) => '<path stroke="#ffcf80" opacity="' + (0.19 + n % 4 * 0.11) + '" d="M' + (142 + n * 71 % 69 - 33) + " " + (89 + n * 1.6) + "h" + (2 + n % 11) + '"/>').join("");
    const stars = Array.from({ length: 55 }, (_, n) => '<circle cx="' + n * 223 % 355 + '" cy="' + n * 97 % 76 + '" r="' + (0.4 + n % 3 * 0.28) + '" fill="#ffe6bd" opacity=".66"/>').join("");
    return '<svg class="dusk" viewBox="0 0 360 168" aria-hidden="true"><defs><linearGradient id="night" x2="0" y2="1"><stop stop-color="#111e38"/><stop offset=".51" stop-color="#b47065"/><stop offset=".52" stop-color="#394055"/><stop offset="1" stop-color="#0b2033"/></linearGradient><radialGradient id="ember"><stop stop-color="#ffd580"/><stop offset="1" stop-color="#ffaf5800"/></radialGradient></defs><path fill="url(#night)" d="M0 0h360v168H0z"/>' + stars + '<circle cx="145" cy="69" r="64" fill="url(#ember)"/><circle cx="145" cy="69" r="22" fill="#ffe0a1"/>' + lights + '<path fill="#24283c" d="M0 54l22 4 15 11 18-7 25 10 23-4 50 19H0M360 45l-63 25-24-8-46 18-49 7h182"/><path fill="#111b30" d="M0 67L62 56l28 35 25 4H0M360 53l-45 19-64 13-38 11h147"/><path fill="#0e1626" d="M40 69l6-40h12l5 37M40 29l12-13 13 13z"/><path fill="#ffdc92" d="M47 31h10v7H47zM57 32l201 17v29L57 37z" opacity=".32"/><circle cx="53" cy="34" r="21" fill="url(#ember)"/><path fill="#13192a" d="M160 109h46l-10 7h-26zM182 108V75l-16 29zM185 83v21h14z"/><path fill="#080e1b" d="M360 110l-156 23v10h38v25h8v-25h58v25h52M258 132l7-31 7-5 7 6 6 27M287 130l4-35 9-6 9 9 8 30"/><g fill="#080e1b"><circle cx="272" cy="93" r="7"/><circle cx="300" cy="85" r="8"/></g><path d="M267 100l-28 13 21-2-20 10 31-9" fill="#9e4140"/>' + Array.from({ length: count }, (_, i) => '<circle cx="' + (14 + i * 19) + '" cy="' + (148 - i % 3 * 8) + '" r="12" fill="url(#ember)"/><circle cx="' + (14 + i * 19) + '" cy="' + (148 - i % 3 * 8) + '" r="2" fill="#ffe8a5"/>').join("") + "</svg>";
  }
  function inbox(d, index) {
    const { count, trust, items } = bond(d), l = letters[index], r = reply(d, index);
    const open = index < d.cleared, found = keeps(d, index), next = index === count;
    const relation = reply(d, 9) === 2 ? "挚友" : reply(d, 9) === 1 ? "相伴" : trust >= 50 ? "知己" : trust >= 20 ? "交心" : "故人";
    return '<div class="layout post"><section class="panel">' + dusk(count) + "<h3>江遥　<span>灯匠 · " + relation + "</span></h3><div>信任 " + trust + " / 100　 ·　 信物 " + items + ' / 10</div><div class="bar"><i style="width:' + trust + '%"></i></div><small>找回信物 +4　回信 +6 并获 3 星砂</small>' + ["20　启航护盾 +15% 生命", "50　初始药剂 +1", "80　初始职业资源 +35"].map((x, i) => '<small style="color:' + (trust >= 20 + i * 30 ? "#87f3cd" : "#9caabe") + '">' + (trust >= 20 + i * 30 ? "◆ " : "◇ ") + x + "</small>").join("") + '</section><section class="panel letters">' + letters.map((a, i) => button2("letter" + i, number(i) + "　" + (i <= d.cleared ? a.subject : "未抵达") + (reply(d, i) ? "　✓" : i < d.cleared ? "　●" : ""), index === i ? "on" : "")).join("") + '</section><section class="panel paper list"><small>第三副碗筷　 /　 第 ' + number(index) + " 封　 ·　 " + missions[index][0] + "</small><h2>" + l.subject + "</h2>" + (index > d.cleared ? "<p>抵达本章后，江遥会托你寻找一件旧物。</p>" : open ? "<p>" + remembered(d, index) + l.scene + "</p>" : "<p>「七年前，末班船没靠岸。昨晚我听见水底的钟响了。要是你去，替我捎一样东西回来，好吗？」</p><p>主线　肃清八处战区，击败" + missions[index][3] + "后读信。</p>") + (index > d.cleared ? "" : found ? '<p class="memory">' + l.item + "　·　" + l.memory + "</p>" : '<p class="memory">寻物　' + l.item + "　 /　 清场后按 Y 前往" + sites[l.kind] + "，获得 5 星砂。</p>") + (r ? "<p>你说　「" + (r === 1 ? l.a : l.b) + "」<br>" + (r === 1 ? l.yes : l.no) + "</p>" + (index === 9 ? '<p class="memory">' + epilogue(d) + "</p>" : "") + (index < 9 ? button2("letter" + (index + 1), "下一封　→") : "") : open && next ? "<small>回信后会记住你的选择</small>" + button2("answer1", l.a) + button2("answer2", l.b) : open ? button2("letter" + count, "先回复第 " + number(count) + " 封信") : "") + (index <= d.cleared && (!found || !open) ? button2("mapstory" + index, "前往 " + missions[index][0] + "　→") : "") + "</section></div>";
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
  var root2 = document.getElementById("game");
  function resize() {
    root2.style.transform = "scale(" + Math.min(innerWidth / 1280, innerHeight / 720) + ") translate(-50%,-50%)";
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
      pose.turn = [0.36, 0.24, 0.38][id];
      pose.flow = 0.74;
      pose.phase = 1.4;
      pose.weight = 0.22;
      hero(171, 561, 1, 0, 3.94, false, void 0, 21, id, gear2, pose);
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
      root2.onclick = (e) => {
        const a = e.target.closest("button");
        if (a?.dataset.do) {
          unlock();
          this.act(a.dataset.do);
        }
      };
      this.render();
    }
    get open() {
      return !root2.hidden;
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
      const ctx4 = root2.querySelector("canvas").getContext("2d");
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
      root2.querySelectorAll("button:not(:disabled)").forEach((b) => {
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
          root2.hidden = true;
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
      root2.hidden = false;
      const j = this.run, d = this.d, role = classes[d.role];
      root2.className = this.page < 0 ? "start" : "";
      root2.style.setProperty("--accent", role.tint);
      if (this.page === -1) {
        root2.innerHTML = '<div class="eyebrow">◆　 R I F T　 E C H O E S　 ·　 失 名 之 海　 ◆</div><h1 style="margin-top:15px">裂隙回响</h1><div class="cards">' + classes.map((r, i) => {
          const save = this.saves[i];
          return btn("role" + i, '<canvas></canvas><small class="archetype">' + ["I　 /　 近战 · 空中追斩", "II　 /　 远程 · 元素引爆", "III　 /　 重甲 · 格挡反击"][i] + "</small><h2>" + r.name + "</h2><p>" + r.intro + "</p><b>" + (save ? "继续旅程 · Lv." + save.level + " / 已通关 " + save.cleared + " 章" : "开启旅程　→") + "</b>");
        }).join("") + "</div><p>第三人称 3D　 ·　 截潮　 ·　 每个职业独立存档　 ·　 ← → 选择　 Enter 确认</p><small>" + this.warning + "</small>";
        root2.querySelectorAll("canvas").forEach((el, i) => {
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
        root2.innerHTML = '<header><div class="row"><h2>' + role.name + "</h2><strong>Lv. " + d.level + '</strong><div style="width:145px"><small>' + (d.level === 30 ? "满级" : d.xp + " / " + needed(d.level) + " 经验") + "</small>" + meter2(d.xp, needed(d.level)) + '</div></div><div class="row"><b>金币　' + d.gold + "　</b><strong>星砂　" + d.dust + "　</strong>" + btn("roles", "切换角色") + "</div></header><nav>" + tabs.map((t, i) => btn("tab" + i, t + " " + ["M", "T", "G", "I", "L", "C", "N"][i] + (i === 1 && j.free ? " · " + j.free : i === 4 && ready ? " · " + ready : i === 6 && d.cleared > bond(d).count ? " ●" : ""), this.page === (i === 6 ? 7 : i) ? "on" : "")).join("") + "</nav>" + content + '<footer><span id="toast">' + (this.msg || this.warning || "方向键 / Tab 选择　 ·　 Enter 确认　 ·　 Esc 返回") + '</span><div class="row">' + (this.page === 0 ? "<small>回响营地　 /　 进度自动保存</small>" : btn("camp", "返回航图")) + "</div></footer>";
        if (this.page === 0) root2.querySelector("canvas").getContext("2d").drawImage(chart(), 0, 0);
        if (this.page === 0) {
          const row = root2.querySelector("#lineup"), ctx4 = row.getContext("2d");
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
      const focus = root2.querySelector('[data-do="' + this.focus + '"]:not(:disabled)') ?? root2.querySelector("button:not(:disabled)");
      if (document.documentElement.classList.contains("phone")) {
        if (root2.dataset.page !== String(this.page) || this.page === 0 && this.focus === "launch") root2.scrollTop = 0;
        root2.dataset.page = String(this.page);
        root2.querySelectorAll("nav button").forEach((b) => b.textContent = b.textContent.replace(/ [MTGILCN].*/, "").replace("装备与锻造", "装备").replace("书信与羁绊", "书信"));
        root2.querySelectorAll(".cards p").forEach((p2, i) => p2.textContent = ["用燕返穿过敌群，在空中追斩。暴击额外获得一颗连击星。", "远程电弧起手，用火、冰、雷刻下符文，再用裂变引爆。", "重甲持盾，格挡后点盾击反击。受击时积累怒气。"][i]);
        const tip = root2.querySelector(".start>p");
        const node = root2.querySelector(".node.on");
        if (node) node.scrollIntoView({ block: "nearest", inline: "center" });
        if (tip) tip.textContent = "轻触角色出发 · 横屏视野更宽 · 独立存档";
        const hint = root2.querySelector("#toast");
        if (hint && !this.msg && !this.warning) hint.textContent = "进度自动保存";
        return;
      }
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
      let info2 = "<p>选择左侧装备查看详情。穿戴后外观同步到实战，职业招式保持不变。</p>";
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
        info2 = '<div class="row spread"><h3 style="color:' + colors[item.quality] + '">' + nameOf(item) + "</h3><small>" + rarities[item.quality] + "　Lv." + item.level + "</small></div><strong>" + slots[item.slot] + "　" + valueText(base2.stat, base2.value) + (item.slot ? "" : "　攻击 +" + item.level) + "</strong>" + (item.quality === 3 ? "<b>" + legends[item.slot][1] + "</b>" : "") + '<div class="stack" style="gap:4px">' + item.mods.map((m, i) => btn("mod" + i, "<small>" + (i % 2 ? "后" : "前") + " · T" + m.tier + "</small> " + affixes[m.id].name + "　+" + m.value + (valueText(affixes[m.id].stat, m.value).endsWith("%") ? "%" : "") + (bonus(m).stat ? "　" + valueText(bonus(m).stat, bonus(m).value) : "") + (item.lock === i ? "　◆ 锁定" : ""), "mod " + (i === this.mod ? "on" : ""))).join("") + "</div>" + (this.selected >= 0 ? '<div class="row wrap"><small>对比 ' + (old ? nameOf(old) : "空槽") + "</small>" + Array.from(keys2).map(delta).join("") + '</div><div class="row">' + btn("equip", "穿戴", "cta fill") + btn("sell", "分解 +" + price(item) + " 金 / " + (1 + item.quality) + " 砂", "", item.lock >= 0) + "</div>" : btn("unequip", "卸下装备", "cell")) + '<div class="row push">' + [0, 1, 2].map((i) => btn("craft" + i, i === 2 && item.lock === this.mod ? "解锁" : ["重铸", "升阶", "锁定"][i] + "<br><small>" + [12, 25, 18][i] * item.level + " 金 / " + [1, 3, 1][i] + " 砂</small>", "cell fill", i === 1 ? item.quality >= 2 : !item.mods.length)).join("") + "</div>";
      }
      return '<div class="layout" style="grid-template-columns:1.18fr 1fr"><div class="panel"><div class="row spread"><h3>穿戴中</h3>' + btn("pose", "动作预览　" + ["待机", "奔跑", "出招"][this.preview] + " ›", "cell") + '</div><div class="row"><canvas width="232" height="208" style="width:216px;height:194px"></canvas><div class="grid fill" style="grid-template-columns:1fr 1fr">' + d.gear.map((v, i) => cell(v, -1 - i)).join("") + '</div></div><div class="row spread"><h3>背包　' + d.bag.length + ' / 60</h3><small>满包自动分解低价值未锁装备</small></div><div class="grid list" style="grid-template-columns:1fr 1fr">' + d.bag.map(cell).join("") + '</div></div><div class="panel list details" style="gap:8px;padding:16px">' + info2 + "</div></div>";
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
    const pad2 = decks.find((d) => !d.span && d.z === 168 && Math.abs(d.x - x) < 665 && Math.abs(d.y * 0.7 - y) < 395);
    if (pad2 && z < 165) {
      const u = pad2.x, v = pad2.y * 0.7 - (z < 83 ? 0 : 84);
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
    text(document.documentElement.classList.contains("phone") ? "轻触房间选择路线" : "Tab / Esc  返回　　X  跟随路线", 597);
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
    if (touch && chase) chase.lock = true;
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
          if (enabled && !a.active && !a.pinned) a.nearest(p.x, p.y);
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
    motion.tick(p, f, spatial && !!chase);
    time++;
    if (treasures !== f.atlas?.treasures || before !== f.kills || found !== f.atlas?.found) camp.save();
  }
  function byDepth(a, b) {
    return a.y - b.y;
  }
  var pad = touch ? controls(k, input, (x, y) => chase?.orbit(x, y)) : null;
  var resting = 0;
  var restWidth = 0;
  var restHeight = 0;
  function draw(a, fps, ms) {
    if (document.pointerLockElement && (camp.open || !spatial || pause || f.fork >= 0)) document.exitPointerLock();
    pad?.(camp.open, f, p, pause, bagIndex, !!chase?.lock);
    const world2 = chase?.s.canvas;
    if (world2 && world2.hidden !== (camp.open || !spatial)) world2.hidden = camp.open || !spatial;
    const sheet2 = touch && !camp.open ? pause || f.fork >= 0 && 8 || 0 : 0;
    if (sheet2 && sheet2 === resting && restWidth === innerWidth && restHeight === innerHeight) return;
    if (sheet2) {
      restWidth = innerWidth;
      restHeight = innerHeight;
    }
    resting = sheet2;
    if (camp.open && time < 0) return;
    if (camp.open) time = -1;
    if (pause || f.freeze || !f.hp) a = 1;
    const x = mix(p.px, p.x, a), y = mix(p.py, p.y, a) * cfg.projection, z = mix(p.pz, p.z, a);
    const cx = Math.round(mix(p.pcx, p.cx, a)) - 640, cy = Math.round(mix(p.pcy, p.cy, a)) - 360;
    const scale2 = 1;
    const impulse = shake ? f.power * (f.shake / 14) ** 2 * Math.cos((14 - f.shake) * 2.65) : 0;
    if (spatial && chase && f.j && !camp.open) {
      g.clearRect(0, 0, 1280, 720);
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
        const light2 = g.createRadialGradient(x, y - z, 75, x, y - z, 875);
        light2.addColorStop(0, "#ffe7af0b");
        light2.addColorStop(0.54, "#07152c35");
        light2.addColorStop(1, "#030812ac");
        g.fillStyle = light2;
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
    if (!spatial || !chase) for (const m of motes) {
      const u = (m.x + 5120 - cx * 0.4 + Math.sin(time * 0.015 + m.x) * 18) % 1280, v = 720 - (m.y + time * m.v + cy * 0.4) % 720;
      g.globalAlpha = 0.47 + 0.42 * Math.sin(time * 0.05 + m.y);
      g.fillStyle = m.v > 0.45 ? sea?.tone ?? c.violet : c.ice;
      g.fillRect(u | 0, v | 0, m.v > 0.45 ? 2 : 1, m.v > 0.45 ? 3 : 2);
    }
    g.globalAlpha = 1;
    if (!touch && !camp.open) hud(p, f, pause >= 3 ? 0 : pause, debug ? fps + " FPS   " + ms.toFixed(2) + " ms   HITSTOP " + f.freeze + "f   XY " + Math.round(p.x) + "," + Math.round(p.y) : "", mute, shake);
    if (!touch && !camp.open && pause === 4) field(f, bagIndex);
    if (!camp.open && pause === 3 && f.atlas) chart2(f.atlas, p.x, p.y);
    if (!camp.open && victory) {
      g.fillStyle = "#06091bc9";
      g.fillRect(0, 253, 1280, 146);
      label("航 线 肃 清", 640, 301, 34, c.gold);
      label(f.title + " 已击败   ·   获得 " + f.j.loot.length + " 件战利品", 640, 361, 18, c.ice);
    }
    if (!touch && !camp.open && f.fork >= 0) {
      g.fillStyle = "#06091bec";
      g.fillRect(0, 0, 1280, 720);
      label("潮 印  ·  " + ["离港", "潮心", "首领前夜"][f.fork], 640, 112, 34, c.gold);
      label("潮印与航线绑定，持续到本次返航", 640, 168, 18, c.light);
      for (let i = 0; i < 3; i++) {
        const x2 = 309 + i * 330, desc = forks[f.fork][i * 2 + 1], [title2, info2, col] = tides[f.draft[i]];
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
        label(info2.slice(0, 16), x2, 361, 16, c.light);
        label(info2.slice(16), x2, 385, 16, c.light);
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
