/* ============================================================
 * 人生岔路口：大结果模拟器 —— 引擎与界面
 * 无依赖，经典脚本（可 file:// 直接运行）。
 * ============================================================ */
(function () {
  'use strict';

  var D = window.DATA;
  var META = D.meta;

  /* ---------------- 工具 ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function round1(n) { return Math.round(n * 10) / 10; }
  function fmtMoney(n) {
    var v = round1(n);
    return v.toLocaleString('zh-CN', { maximumFractionDigits: 1, minimumFractionDigits: v % 1 === 0 ? 0 : 1 });
  }
  function fmtSigned(n, suffix) {
    var v = round1(n);
    var sign = v > 0 ? '+' : '';
    return sign + v + (suffix || '');
  }
  function randOf(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function pickWeighted(arr, getW) {
    var total = 0, i, w, cut, acc = 0;
    var ws = arr.map(function (x) { w = Math.max(0.01, getW(x)); total += w; return w; });
    cut = Math.random() * total;
    for (i = 0; i < arr.length; i++) { acc += ws[i]; if (cut <= acc) return arr[i]; }
    return arr[arr.length - 1];
  }

  /* ---------------- 双幕（时长）辅助 ---------------- */
  function actIndexById(id) {
    for (var i = 0; i < D.meta.acts.length; i++) if (D.meta.acts[i].id === id) return i;
    return 0;
  }
  function actEndOf(id) {
    var s = 0;
    for (var i = 0; i < D.meta.acts.length; i++) { s += D.meta.acts[i].rounds; if (D.meta.acts[i].id === id) return s; }
    return s;
  }
  function actIdOfYear(y) {
    var s = 0;
    for (var i = 0; i < D.meta.acts.length; i++) { s += D.meta.acts[i].rounds; if (y <= s) return D.meta.acts[i].id; }
    return D.meta.acts[D.meta.acts.length - 1].id;
  }
  function actOf() { return G.act || actIdOfYear(G.year); }
  function actEnd() { return actEndOf(actOf()); }
  function totalRounds() {
    var s = 0; D.meta.acts.forEach(function (a) { s += a.rounds; }); return s;
  }
  function tierOf(id) { return D.meta.tiers[id] || D.meta.tiers[D.meta.acts[0].id]; }
  function actLabel() {
    var i = actIndexById(actOf());
    var a = D.meta.acts[i];
    return (i + 1) + '/' + D.meta.acts.length + ' 幕 · ' + (i === 0 ? '青年' : '中年');
  }

  /* ---------------- 存档 ---------------- */
  var SAVE_KEY = 'lcr_save_v3';
  function normalizeGame(g) {
    if (!g) return g;
    if (!g.act) g.act = 'youth';
    if (!g.settleAct) g.settleAct = null;
    if (!g.vcSnapshot) g.vcSnapshot = null;
    if (!g.guruCount) g.guruCount = 0;
    if (!g.name) g.name = '你';
    return g;
  }
  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(G)); } catch (e) { /* ignore */ }
  }
  function loadSave() {
    try { return normalizeGame(JSON.parse(localStorage.getItem(SAVE_KEY))); } catch (e) { return null; }
  }
  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  }

  /* ---------------- 状态 ---------------- */
  var G = null;

  function newGame(name, identityId, cityId) {
    var id = D.identities[identityId];
    var ct = D.cities[cityId];
    var b = id.base;
    G = {
      screen: 'play',
      name: (name && name.trim()) || '你',
      identity: identityId,
      identityName: id.name,
      city: cityId,
      cityName: ct.name,
      cityNote: ct.note,
      year: 1,
      age: META.startAge,
      s: {
        salary: round1(b.salary * ct.incomeMult),
        savings: b.savings,
        cost: round1(b.cost * ct.costMult),
        loan: b.loan || 0,
        health: b.health,
        mind: b.mind,
        love: b.love,
        momentum: b.momentum,
        loveStatus: b.loveStatus || '单身',
      },
      flags: [],
      used: [],
      valueCounts: { steady: 0, gamble: 0, sober: 0, warm: 0, enjoy: 0, comfort: 0 },
      forkLog: [],      // {year,title,chosen,chosenValue,others:[],cost,effLog,story}
      chainLog: [],     // {year,title,story}
      loveLog: [],      // {year,text}
      scheduled: [],    // {id, year}
      yearFlows: [],    // 流水记录
      guruCount: 0,     // 被大结果导师割的次数（学费台账）
      act: 'youth',     // 当前幕：youth（青年 7 年）→ midlife（中年 8 年）
      settleAct: null,  // 结算发生在哪一幕（youth/midlife），报告据此分档
      vcSnapshot: null, // 进入幕二时的价值计数快照（幕二判定用增量）
      over: false,
      earlyEnd: null,
    };
    G.loveLog.push({ year: 0, text: '起点：' + id.profile[0] });
    save();
  }

  /* ---------------- 数值应用 ---------------- */
  function applyEff(eff, ctx) {
    var s = G.s;
    var deltas = {};
    if (!eff) return deltas;
    if (eff.money != null) { var dm = eff.money; s.savings = round1(s.savings + dm); deltas.money = dm; }
    if (eff.salary != null) { s.salary = Math.max(0, round1(s.salary + eff.salary)); deltas.salary = eff.salary; }
    if (eff.salaryMult != null) {
      var ns = Math.max(0, round1(s.salary * eff.salaryMult));
      deltas.salary = round1(ns - s.salary);
      s.salary = ns;
    }
    if (eff.cost != null) { s.cost = Math.max(0, round1(s.cost + eff.cost)); deltas.cost = eff.cost; }
    if (eff.loan != null) { s.loan = Math.max(0, round1(s.loan + eff.loan)); deltas.loan = eff.loan; }
    if (eff.health != null) { var nh = clamp(s.health + eff.health, 0, 100); deltas.health = round1(nh - s.health); s.health = nh; }
    if (eff.mind != null) { var nm = clamp(s.mind + eff.mind, 0, 100); deltas.mind = round1(nm - s.mind); s.mind = nm; }
    if (eff.love != null) { var nl = clamp(s.love + eff.love, 0, 100); deltas.love = round1(nl - s.love); s.love = nl; }
    if (eff.momentum != null) { var np = clamp(s.momentum + eff.momentum, 0, 100); deltas.momentum = round1(np - s.momentum); s.momentum = np; }
    if (eff.savings_growth != null) { s.savings = round1(s.savings + eff.savings_growth); deltas.money = eff.savings_growth; }
    if (eff.loveStatus && eff.loveStatus !== s.loveStatus) {
      // “离异”只能发生在已有亲密关系之后；单身跳槽成离异属于 bug
      var from = s.loveStatus;
      var okTransition = (eff.loveStatus !== '离异') || (['已婚', '复合', '恋爱'].indexOf(from) >= 0);
      if (okTransition) {
        s.loveStatus = eff.loveStatus;
        G.loveLog.push({ year: G.year, text: '感情状态：' + from + ' → ' + s.loveStatus });
      }
    }
    if (ctx && ctx.flags) { ctx.flags.forEach(function (f) { if (G.flags.indexOf(f) < 0) G.flags.push(f); }); }
    if (ctx && ctx.removeFlags) { ctx.removeFlags.forEach(function (f) { var i = G.flags.indexOf(f); if (i >= 0) G.flags.splice(i, 1); }); }
    if (ctx && ctx.schedule) {
      // 连锁排期按“当前幕末”封顶：幕内必兑现，绝不跨幕悬空
      G.scheduled.push({ id: ctx.schedule.id, year: Math.min(G.year + ctx.schedule.inYears, actEndOf(actIdOfYear(G.year))) });
    }
    return deltas;
  }

  /* 年末流水（工资净结余 + 理财/债务利息 + 健康/心理折旧） */
  function annualDrift() {
    var s = G.s;
    var netYear = round1((s.salary - s.cost - s.loan) * 12); // 先乘后舍入，避免月结余被四舍五入吞掉
    var interest = 0;
    if (s.savings > 0) { interest = round1(s.savings * D.meta.interestRate); s.savings = round1(s.savings + netYear + interest); }
    else if (s.savings < 0) {
      // 负债要付利息：年化 6% 复利滚存，欠债会咬人
      var debtCost = round1(-s.savings * 0.06);
      s.savings = round1(s.savings + netYear - debtCost);
      interest = -debtCost;
    } else {
      s.savings = round1(s.savings + netYear);
    }
    // 折旧按幕换挡：青年激烈、中年放缓——但 996/慢性病的加成“只降不撤”
    var isMid = (actOf() === 'midlife');
    var healthDecay = isMid ? 0.9 : 1.3;
    if (G.flags.indexOf('996') >= 0) healthDecay += isMid ? 1.9 : 2.8;
    if (G.flags.indexOf('chronic') >= 0) healthDecay += isMid ? 2.0 : 2.4;
    if (G.flags.indexOf('fitness') >= 0) healthDecay -= isMid ? 1.4 : 1.6;
    if (G.flags.indexOf('went_home') >= 0) healthDecay -= isMid ? 0.6 : 0.8;
    s.health = round1(clamp(s.health - healthDecay, 0, 100));
    var mindDecay = isMid ? 0.6 : 0.8;
    if (G.flags.indexOf('996') >= 0) mindDecay += isMid ? 1.4 : 2.0;
    if (G.flags.indexOf('guilt') >= 0) mindDecay += isMid ? 1.0 : 1.2;
    if (G.flags.indexOf('side_saver') >= 0) mindDecay -= isMid ? 0.6 : 0.8;
    if (G.flags.indexOf('homeowner') >= 0) mindDecay -= isMid ? 0.5 : 0.6; // 有房的人心理上稳一点（代价在现金流里）
    s.mind = round1(clamp(s.mind - mindDecay, 0, 100));
    // 感情温度缓慢折旧：关系不维护，也会自己降温
    s.love = round1(clamp(s.love - 0.3, 0, 100));
    G.yearFlows.push({
      year: G.year,
      netYear: netYear,
      interest: interest,
      healthDelta: round1(-healthDecay),
      mindDelta: round1(-mindDecay),
      bal: s.savings, // 年末存款余额（画资产曲线用）
    });
  }

  function checkEarlyEnd() {
    var s = G.s;
    // 破产螺旋按幕分档（青年 -20/-35，中年 -50/-90）：长局允许更高的债务水位，但现金流依然会杀人
    var t = tierOf(actIdOfYear(G.year));
    var monthlyNet = round1(s.salary - s.cost - s.loan);
    if ((s.savings < t.bankruptA && monthlyNet <= 0.05) || s.savings < t.bankruptB) {
      G.over = true;
      G.earlyEnd = {
        type: 'bankrupt',
        title: '清算日 · 提前结算',
        text: '你的账户余额为负，现金流覆盖不了月供与生活支出。信用报告上开始出现逾期记录。\n\n大结果评估所裁定：本局游戏于第 ' + G.year + ' 年提前结算。你没有输给选择，你输给了现金流——它从不看心情，只看数学。',
      };
      return true;
    }
    if (s.health < 28) {
      G.over = true;
      G.earlyEnd = {
        type: 'health',
        title: '身体报警 · 提前结算',
        text: '体检单上的红字终于连成了片。医生建议你“长期休养”，HR 建议你“注意身体”。你的身体替你做了这局游戏里最果断的一个决定：停止。\n\n大结果评估所裁定：本局游戏于第 ' + G.year + ' 年提前结算。所有存款数字在健康面前，单位都变成了后悔。',
      };
      return true;
    }
    return false;
  }

  /* ---------------- 事件选取 ---------------- */
  function eligibleEvents() {
    return D.events.filter(function (ev) {
      if (G.used.indexOf(ev.id) >= 0) return false;
      if (G.year < ev.yearMin || G.year > ev.yearMax) return false;
      return true;
    });
  }
  function pickEvent() {
    // 约 12% 概率插入一个"没有大事的一年"（喘息年，文案可重复），但每幕的终局之年永远留给结局岔路口
    if (G.year < actEndOf(actIdOfYear(G.year)) && Math.random() < 0.12) {
      var fs2 = D.fillers.filter(function (x) { return G.year >= x.yearMin && G.year <= x.yearMax; });
      if (fs2.length) return { ev: fs2[Math.floor(Math.random() * fs2.length)], filler: true };
    }
    var pool = eligibleEvents();
    if (!pool.length) {
      var f = D.fillers.filter(function (x) { return G.year >= x.yearMin && G.year <= x.yearMax; });
      var evF = (f.length && f[Math.floor(Math.random() * f.length)]) || D.fillers[0];
      return { ev: evF, filler: true };
    }
    // 优先选择与当前年份最接近的；随机扰动
    var ev = pickWeighted(pool, function (e) {
      var near = 1 / (1 + Math.abs(e.yearMin - G.year) + Math.abs(e.yearMax - G.year));
      return 1 + near * 6;
    });
    return { ev: ev, filler: false };
  }

  /* 自动结算事件（连锁反应兑现） */
  function resolveScheduled(sch) {
    var def = D.scheduled[sch.id];
    if (!def) return null;
    var win = null;
    var p = 0.5;
    if (G.s.mind >= 62) p += 0.14;
    if (G.s.momentum >= 70) p += 0.1;
    var br = def.branch;
    if (br) {
      win = Math.random() < clamp(p, 0.05, 0.9);
      var b = win ? br.win : br.lose;
      var eff = Object.assign({}, b.eff);
      var extraFlags = [];
      if (win) {
        if (sch.id === 'option_settle') extraFlags.push('venture_win');
        if (sch.id === 'startup_settle') extraFlags.push('startup_win');
        if (sch.id === 'career_battle') extraFlags.push('won_infight');
      }
      var deltas = applyEff(eff, { flags: extraFlags, removeFlags: b.removeFlags || null });
      G.chainLog.push({ year: G.year, id: sch.id, title: def.title, story: b.story, win: win, deltas: deltas });
      return { title: def.title, scene: def.scene, story: b.story, deltas: deltas, win: win };
    }
    var eff2 = def.apply ? def.apply.eff || {} : {};
    var d2 = applyEff(eff2);
    G.chainLog.push({ year: G.year, id: sch.id, title: def.title, story: def.apply ? def.apply.story : '', deltas: d2 });
    return { title: def.title, scene: def.scene, story: def.apply ? def.apply.story : '', deltas: d2, win: null };
  }

  /* ---------------- 事件类型（视觉印章用） ---------------- */
  var EVTYPES = {
    offer: 'career', ladder: 'career', m_reprice: 'career', m_layoff2: 'career', infight: 'career', m_side_up: 'career', crash: 'career', venture_invite: 'money', m_side_up2: 'career',
    house: 'money', m_house2: 'money', quick_money: 'money', final2: 'money', marriage: 'love', m_marriage_wear: 'love',
    health_report: 'health', m_body2: 'health', family_health: 'family', m_elder: 'family', baby: 'family', m_kid: 'family',
    ex: 'love', guru: 'guru', m_guru2: 'guru', final: 'final', f1: 'calm', f2: 'calm',
  };
  var EVICONS = { career: '💼', money: '💰', health: '🩺', love: '💗', family: '🏠', guru: '🧙', final: '🏁', calm: '🍂' };
  var EVNAMES = { career: '职场', money: '金钱', health: '健康', love: '感情', family: '家庭', guru: '导师', final: '终局', calm: '喘息' };
  function evType(id) { return EVTYPES[id] || 'career'; }
  function typeChip(id) {
    var t = evType(id);
    return '<span class="type-chip type-' + t + '">' + EVICONS[t] + ' ' + EVNAMES[t] + '</span>';
  }

  /* ---------------- UI 根节点 ---------------- */
  var appEl = $('#app');

  function screen(name) {
    $$('.screen', appEl).forEach(function (el) {
      el.classList.toggle('active', el.id === 'screen-' + name);
    });
    if (name === 'play') renderStats();
  }

  /* ================= 开始界面 ================= */
  function renderStart(resume) {
    var saved = resume ? loadSave() : null;
    var nameVal = (saved && saved.name) || '';
    var html = '';
    html += '<div class="start-hero">';
    html += '<div class="hero-kicker">BIG-RESULT SETTLEMENT OFFICE · 大结果评估所</div>';
    html += '<h1 class="hero-title">人生岔路口<br><span>大结果模拟器</span></h1>';
    html += '<p class="hero-sub">从 27 岁到 42 岁：想跑多远，由你 34 岁那年的选择决定。本评估所不提供鸡汤，只提供估值——以及一句实话：真正的大结果，是每个人都会死。</p>';
    if (saved && saved.screen === 'play' && !saved.over) {
      html += '<button class="btn btn-ghost btn-block" id="btn-resume">继续上一局（第 ' + saved.year + ' 年 · ' + esc(saved.identityName) + ' · ' + esc(saved.cityName) + '）</button>';
    }
    html += '</div>';

    html += '<div class="form-block">';
    html += '<div class="form-label">01 · 你是谁</div>';
    html += '<input class="input" id="inp-name" maxlength="12" placeholder="怎么称呼你（可留空）" value="' + esc(nameVal) + '">';
    html += '</div>';

    html += '<div class="form-block">';
    html += '<div class="form-label">02 · 初始档案 <span class="form-hint">选定即无法重来，人生也是</span></div>';
    html += '<div class="card-row">';
    Object.keys(D.identities).forEach(function (k) {
      var id = D.identities[k];
      html += '<div class="ident-card" data-ident="' + k + '">';
      html += '<div class="ident-head"><span class="ident-name">' + esc(id.name) + '</span></div>';
      html += '<p class="ident-tag">' + esc(id.tag) + '</p>';
      html += '<ul class="ident-profile">' + id.profile.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>';
      html += '<div class="ident-stats">';
      html += '<span>月薪 ' + round1(id.base.salary) + ' 万</span><span>存款 ' + id.base.savings + ' 万</span><span>健康 ' + id.base.health + '</span>';
      html += '</div>';
      html += '</div>';
    });
    html += '</div>';
    html += '</div>';

    html += '<div class="form-block">';
    html += '<div class="form-label">03 · 开局城市 <span class="form-hint">收入与生活成本会按城市换算</span></div>';
    html += '<div class="card-row city-row">';
    Object.keys(D.cities).forEach(function (k) {
      var c = D.cities[k];
      html += '<div class="city-card" data-city="' + k + '">';
      html += '<span class="city-name">' + esc(c.name) + '</span>';
      html += '<span class="city-mult">收入 ×' + c.incomeMult + ' · 成本 ×' + c.costMult + '</span>';
      html += '<span class="city-note">' + esc(c.note) + '</span>';
      html += '</div>';
    });
    html += '</div>';
    html += '</div>';

    html += '<button class="btn btn-primary btn-block btn-start" id="btn-start">开始人生 · 进入第一年</button>';
    html += '<p class="legal">* 本评估所由“大结果文学”赞助播出：导师负责卖铲子，我们负责给你估值。<br>* 游戏含随机事件与连锁反应，同一选项不同人不同命；隐藏结局需要你坚持某种价值观一整个局——大多数人做不到，导师说他能做到，收费 9,800。</p>';
    $('#screen-start .inner').innerHTML = html;

    var identSel = null, citySel = 'beijing';
    function refreshSel() {
      $$('.ident-card', $('#screen-start')).forEach(function (el) {
        el.classList.toggle('sel', el.dataset.ident === identSel);
      });
      $$('.city-card', $('#screen-start')).forEach(function (el) {
        el.classList.toggle('sel', el.dataset.city === citySel);
      });
      var btn = $('#btn-start');
      if (btn) btn.disabled = !identSel;
    }
    $$('.ident-card', $('#screen-start')).forEach(function (el) {
      el.addEventListener('click', function () { identSel = el.dataset.ident; refreshSel(); });
    });
    $$('.city-card', $('#screen-start')).forEach(function (el) {
      el.addEventListener('click', function () { citySel = el.dataset.city; refreshSel(); });
    });
    var resumeBtn = $('#btn-resume');
    if (resumeBtn) resumeBtn.addEventListener('click', function () {
      G = loadSave(); if (!G) { renderStart(false); return; }
      // 若上次在“后果面板”处退出（当年入账已结算），直接推进到下一年，避免重复入账
      if (G._cons) {
        delete G._cons;
        G.year += 1;
        G.age = META.startAge + G.year - 1;
        save();
      }
      screen('play'); startYear();
    });
    $('#btn-start').addEventListener('click', function () {
      if (!identSel) return;
      newGame($('#inp-name').value, identSel, citySel);
      $('#screen-play .inner').innerHTML = '';
      screen('play');
      startYear();
    });
    refreshSel();
  }

  /* ================= 游玩界面 ================= */
  function gradeCls(v) { return v < 40 ? 'g-red' : v < 65 ? 'g-amber' : 'g-green'; }
  function statRow(label, val, max) {
    var pct = clamp(val / max * 100, 0, 100);
    return '<div class="stat-row">'
      + '<div class="stat-lab">' + label + '</div>'
      + '<div class="stat-bar"><div class="stat-fill ' + gradeCls(val) + '" style="width:' + pct + '%"></div></div>'
      + '<div class="stat-val">' + Math.round(val) + '</div>'
      + '</div>';
  }
  function yearRailHTML() {
    var tot = totalRounds();
    var cur = G.year;
    var html = '<div class="year-rail" title="人生进度：第 ' + cur + ' / ' + tot + ' 年（第 8 年起为中年幕）">';
    for (var y = 1; y <= tot; y++) {
      var cls = y < cur ? ' done' : (y === cur ? ' cur' : '');
      if (y === 8) cls += ' act2';
      html += '<span class="yr' + cls + '" data-y="' + y + '"></span>';
    }
    html += '</div>';
    return html;
  }
  function moneyLine(label, val, extra) {
    return '<div class="money-line"><span>' + label + '</span><b class="' + (val < 0 ? 'neg' : '') + '">' + fmtMoney(val) + ' 万</b>' + (extra ? '<em>' + extra + '</em>' : '') + '</div>';
  }
  function renderStats() {
    var s = G.s;
    var box = $('#stats-panel');
    if (!box) return;
    var net = round1(s.salary - s.cost - s.loan);
    box.innerHTML = ''
      + '<div class="stats-ident"><b>' + esc(G.identityName) + '</b><span>' + esc(G.cityName) + ' · ' + esc(G.name) + '</span></div>'
      + '<div class="year-chip">第 ' + G.year + ' 年 · 现年 ' + G.age + ' 岁 · ' + actLabel() + (G.over ? ' · 已结算' : '') + '</div>'
      + yearRailHTML()
      + moneyLine('存款余额', s.savings)
      + '<div class="money-lines">'
      + '<span>月薪 ' + fmtMoney(s.salary) + '</span><span>月支出 ' + fmtMoney(s.cost) + '</span><span>月供 ' + fmtMoney(s.loan) + '</span>'
      + '</div>'
      + '<div class="cashflow' + (net < 0 ? ' neg' : '') + '">月净现金流 ' + (net >= 0 ? '+' : '') + fmtMoney(net) + ' 万</div>'
      + statRow('健康', s.health, 100)
      + statRow('心理电量', s.mind, 100)
      + statRow('感情温度', s.love, 100)
      + statRow('事业势能', s.momentum, 100)
      + '<div class="love-status">感情状态：' + esc(s.loveStatus) + '</div>'
      + '<div class="value-mini">价值倾向：' + valueTagsString() + '</div>';
  }

  function valueTagsString() {
    var arr = [];
    Object.keys(D.valueTags).forEach(function (k) {
      if (G.valueCounts[k] > 0) arr.push(D.valueTags[k].name + '×' + G.valueCounts[k]);
    });
    return arr.length ? arr.join(' · ') : '尚未形成（你还在随波逐流）';
  }

  function playShell() {
    var inner = $('#screen-play .inner');
    inner.innerHTML = ''
      + '<div class="play-layout">'
      + '<aside class="stats-panel" id="stats-panel"></aside>'
      + '<main class="stage"><div id="stage-body"></div></main>'
      + '</div>';
    renderStats();
  }

  function stage() { return $('#stage-body'); }

  function yearBanner() {
    return '<div class="year-banner"><span class="yb-year">第 ' + G.year + ' 年</span><span class="yb-age">' + G.age + ' 岁 · ' + esc(G.cityName) + '</span></div>';
  }

  /* 年度开始：处理到期的连锁反应 */
  function startYear() {
    if (G.year > actEndOf(actIdOfYear(G.year)) || G.over) { goReport(); return; }
    playShell();
    var due = G.scheduled.filter(function (x) { return x.year === G.year; });
    if (due.length) {
      G.scheduled = G.scheduled.filter(function (x) { return x.year !== G.year; });
      playChainCards(due, 0);
    } else {
      showEventCard();
    }
  }

  function deltaChips(deltas) {
    if (!deltas) return '';
    var labels = {
      money: '存款', salary: '月薪', cost: '月支出', loan: '月供',
      health: '健康', mind: '心理', love: '感情', momentum: '势能',
    };
    var out = '';
    Object.keys(labels).forEach(function (k) {
      if (deltas[k] != null && deltas[k] !== 0) {
        var isNeg = deltas[k] < 0;
        var unit = (k === 'money') ? ' 万' : (k === 'salary' || k === 'cost' || k === 'loan') ? ' 万/月' : '';
        out += '<span class="chip ' + (isNeg ? 'down' : 'up') + '">' + labels[k] + ' ' + fmtSigned(deltas[k], unit) + '</span>';
      }
    });
    return out;
  }

  function chainFlowLine(deltas) {
    var parts = [];
    if (deltas.money != null && deltas.money !== 0) parts.push('现金 ' + fmtSigned(deltas.money, ' 万'));
    if (deltas.salary != null && deltas.salary !== 0) parts.push('月薪 ' + fmtSigned(deltas.salary, ' 万'));
    if (deltas.health != null && deltas.health !== 0) parts.push('健康 ' + fmtSigned(deltas.health, ''));
    if (deltas.mind != null && deltas.mind !== 0) parts.push('心理 ' + fmtSigned(deltas.mind, ''));
    return parts.length ? parts.join(' · ') : '';
  }

  function playChainCards(due, idx) {
    var sch = due[idx];
    var res = resolveScheduled(sch);
    renderStats();
    if (!res) { nextChainOrEvent(); return; }
    var note = '';
    if (res.deltas && Object.keys(res.deltas).length) note = chainFlowLine(res.deltas);
    stage().innerHTML = ''
      + yearBanner()
      + '<div class="card chain-card">'
      + '<div class="card-kicker">' + esc(res.title) + '</div>'
      + '<div class="scene-text">' + esc(res.scene) + '</div>'
      + '<div class="consequence">'
      + '<div class="story">' + esc(res.story) + '</div>'
      + (note ? '<div class="flowline">' + note + '</div>' : '')
      + (res.win === true ? '<div class="chain-flag win">连锁反应：兑现（正）</div>'
        : res.win === false ? '<div class="chain-flag lose">连锁反应：兑现（负）</div>' : '')
      + '</div>'
      + '<button class="btn btn-primary" id="btn-chain-next">继续</button>'
      + '</div>';
    $('#btn-chain-next').addEventListener('click', function () {
      if (G.over) { goReport(); return; }
      if (idx + 1 < due.length) playChainCards(due, idx + 1);
      else showEventCard();
    });
  }

  function driftText() {
    var flow = G.yearFlows[G.yearFlows.length - 1];
    if (!flow) return '';
    var parts = [];
    var nv = flow.netYear;
    if (Math.abs(nv) < 0.05 && nv !== 0) parts.push('年入账：工资结余不足 500 元/月，约等于白干');
    else parts.push('年入账：工资净结余 ' + fmtSigned(nv, ' 万'));
    if (flow.interest) parts.push('利息 ' + fmtSigned(flow.interest, ' 万'));
    var s = G.s;
    parts.push('健康 -' + Math.abs(flow.healthDelta).toFixed(1) + ' · 心理 ' + fmtSigned(flow.mindDelta, ''));
    return parts.join('　');
  }

  function showEventCard() {
    renderStats();
    var picked = pickEvent();
    var ev = picked.ev;
    var evHtml = yearBanner()
      + '<div class="card event-card ev-' + evType(ev.id) + '">'
      + '<div class="card-kicker">' + typeChip(ev.id) + ' <span class="kicker-no">' + esc(ev.title) + ' · ' + actLabel() + '</span></div>'
      + '<div class="scene-text">' + esc(ev.scene) + '</div>'
      + '<div class="options">';
    var optStates = ev.options.map(function (opt) {
      return { locked: !!(opt.needMoney != null && G.s.savings < opt.needMoney) };
    });
    var allLocked = optStates.every(function (o) { return o.locked; });
    ev.options.forEach(function (opt, i) {
      var letter = String.fromCharCode(65 + i);
      var locked = allLocked ? false : optStates[i].locked;
      evHtml += '<button class="option' + (locked ? ' locked' : '') + '" data-opt="' + i + '"' + (locked ? ' disabled' : '') + '>'
        + '<span class="opt-letter">' + letter + '</span>'
        + '<span class="opt-body"><span class="opt-label">' + esc(opt.label) + '</span>'
        + '<span class="opt-hint">' + esc(opt.hint || '') + '</span>'
        + (locked ? '<span class="opt-lock">存款不足，此路不通（需可用存款 ≥ ' + opt.needMoney + ' 万）</span>' : '')
        + '</span>'
        + '</button>';
    });
    evHtml += '</div></div>';

    if (picked.filler) {
      evHtml += '<div class="filler-note">—— 没有大事件的一年。命运在攒大招，而你负责活着。——</div>';
    }

    stage().innerHTML = evHtml;
    if (!picked.filler) G.used.push(ev.id); // 喘息年可重复，不占主线事件名额
    $$('.option', stage()).forEach(function (el) {
      el.addEventListener('click', function () {
        var opt = ev.options[parseInt(el.dataset.opt, 10)];
        chooseOption(ev, opt);
      });
    });
  }

  function chooseOption(ev, opt) {
    // 存款门槛防护：没那个本钱，就别走那条路（不许无抵押透支）
    if (opt.needMoney != null && G.s.savings < opt.needMoney) return;
    var extraCtx = {};
    if (opt.flags) extraCtx.flags = opt.flags.slice();
    if (opt.schedule) extraCtx.schedule = opt.schedule;
    var deltas = applyEff(opt.eff, extraCtx);
    if (opt.guru) G.guruCount = (G.guruCount || 0) + opt.guru;
    if (opt.value) G.valueCounts[opt.value] = (G.valueCounts[opt.value] || 0) + 1;
    // 感情里程碑：温度大幅变化（非状态跳变）也写进时间线
    if (deltas.love && Math.abs(deltas.love) >= 10 && !(opt.eff && opt.eff.loveStatus)) {
      G.loveLog.push({ year: G.year, text: '感情温度 ' + fmtSigned(deltas.love, '') + '（起因：' + ev.title + '）' });
    }
    var others = ev.options.filter(function (o) { return o !== opt; });
    G.forkLog.push({
      year: G.year,
      title: ev.title,
      chosen: opt.label,
      chosenValue: opt.value || null,
      others: others.map(function (o) { return o.label; }),
      otherDeltas: others.map(function (o) { return o.eff; }),
      cost: opt.cost || null,
      story: opt.story,
      deltas: deltas,
    });
    renderStats();

    // 后果面板
    var chips = deltaChips(deltas);
    var storyHtml = ''
      + '<div class="consequence">'
      + '<div class="cons-title">后果入账</div>'
      + (chips ? '<div class="chips">' + chips + '</div>' : '')
      + '<div class="story">' + esc(opt.story) + '</div>'
      + (opt.cost ? '<div class="cost-line">选择成本：' + esc(opt.cost) + '</div>' : '')
      + '<div class="value-line">' + (opt.value ? '价值倾向：' + D.valueTags[opt.value].name + ' +1' : '') + '</div>'
      + '</div>';

    stage().insertAdjacentHTML('beforeend', storyHtml);
    $$('.option', stage()).forEach(function (el) { el.disabled = true; el.classList.add('picked'); });

    // 年末流水
    annualDrift();
    renderStats();
    var early = checkEarlyEnd();
    var thisAct = actOf();
    var yEnd = actEnd();
    var yearOver = (G.year >= yEnd);
    var freeElig = (thisAct === 'midlife' && G.s.savings >= 250);            // 幕二：净资产达标可提前交割
    var contElig = (thisAct === 'youth' && yearOver && G.s.savings >= 15 && G.s.health >= 45); // 幕一末：资格评估
    var hardElig = (thisAct === 'youth' && yearOver);                        // 头铁硬续：无视资格，代价自付

    var footer = document.createElement('div');
    footer.className = 'aftermath';
    var flowLine = '<div class="flowline">' + driftText() + '</div>';
    var btns = '';
    if (early) {
      btns = '<button class="btn btn-danger" id="btn-settle">提前结算 →</button>';
    } else if (thisAct === 'youth' && yearOver) {
      // 34 岁：收官 or 续写中年（申请制/头铁制）
      btns = '<div class="act-gate">'
        + '<div class="gate-title">34 岁 · 评估所问：就此收官，还是续写中年？</div>'
        + '<div class="gate-btns">'
        + '<button class="btn btn-ghost" id="btn-youth-settle">在此收官 · 接受 34 岁评估</button>'
        + (contElig
          ? '<button class="btn btn-primary" id="btn-continue2">申请续写中年（准予）→</button>'
          : '<button class="btn btn-ghost" id="btn-continue2" disabled>申请续写中年 · 需存款 ≥15 万 且 健康 ≥45（暂不满足）</button>')
        + '<button class="btn btn-ghost" id="btn-hard">头铁硬续 · 资格不足也闯</button>'
        + '</div>'
        + '<div class="gate-note muted small">续写 = 再跑 8 年中年（42 岁收官，另有独立结局线）。评估所提示：硬续会先吃一笔“中年折价”。</div>'
        + '</div>';
    } else if (thisAct === 'midlife' && yearOver) {
      btns = '<button class="btn btn-primary" id="btn-settle">查看 42 岁大结果评估报告 →</button>';
    } else {
      btns = '<button class="btn btn-primary" id="btn-next">进入第 ' + (G.year + 1) + ' 年 →</button>';
      if (freeElig) {
        btns = '<button class="btn btn-primary" id="btn-free">提前交割 · 净资产 ≥250 万，现在收官</button>' + btns;
      }
    }
    footer.innerHTML = flowLine + '<div class="btn-stack">' + btns + '</div>';
    stage().appendChild(footer);

    function goSettle(act) { G.settleAct = act; goReport(); }
    function continueToMid(hard) {
      if (hard) {
        // 头铁硬续的中年折价
        G.s.health = clamp(G.s.health - 6, 0, 100);
        G.s.mind = clamp(G.s.mind - 12, 0, 100);
        G.s.savings = round1(G.s.savings - 5);
        G.forkLog.push({ year: G.year, title: '头铁硬续', chosen: '无视资格评估，硬闯中年', chosenValue: 'gamble', others: ['在此收官'], otherDeltas: [], cost: '中年折价：健康 -6 · 心态 -12 · 存款 -5 万', story: '评估所摇了摇头，还是给你盖了章：“允许入场，但你的身体和账户都得先打折。”你心想：打折的人生，也是人生。', deltas: {} });
      }
      G.act = 'midlife';
      G.vcSnapshot = JSON.parse(JSON.stringify(G.valueCounts));
      delete G._cons;
      G.year += 1;
      G.age = META.startAge + G.year - 1;
      save();
      startYear();
    }

    var bNext = $('#btn-next');
    if (bNext) bNext.addEventListener('click', function () {
      delete G._cons;
      G.year += 1;
      G.age = META.startAge + G.year - 1;
      save();
      startYear();
    });
    var bSettle = $('#btn-settle');
    if (bSettle) bSettle.addEventListener('click', function () { goReport(); }); // settleAct 默认当前幕
    var bYS = $('#btn-youth-settle');
    if (bYS) bYS.addEventListener('click', function () { goSettle('youth'); });
    var bCont = $('#btn-continue2');
    if (bCont) bCont.addEventListener('click', function () { if (contElig) continueToMid(false); });
    var bHard = $('#btn-hard');
    if (bHard) bHard.addEventListener('click', function () { continueToMid(true); });
    var bFree = $('#btn-free');
    if (bFree) bFree.addEventListener('click', function () { if (freeElig) goSettle('midlife'); });
    G._cons = true;
    save();
  }

  /* ================= 结算报告 ================= */
  function goReport() {
    G.settleAct = G.settleAct || G.act || actIdOfYear(G.year);
    G.over = true;
    save();
    var inner = $('#screen-play .inner');
    if (inner) inner.innerHTML = '';
    screen('report');
    renderReport();
  }

  function computeBenchmark() {
    // 如果按“安全路径”原地踏步的对照存款（粗略估算，覆盖到实际结算年）
    var id = D.identities[G.identity];
    var ct = D.cities[G.city];
    var sal0 = round1(id.base.salary * ct.incomeMult);
    var cos0 = round1(id.base.cost * ct.costMult);
    var years = Math.max(0, G.year - 1);
    var b = id.base.savings;
    for (var y = 1; y <= years; y++) {
      b += (sal0 - cos0) * 12 * Math.pow(1.03, y - 1);
    }
    return Math.max(0, round1(b));
  }

  function percentileLabel(money, bench) {
    if (bench <= 0) return '不可比（你的起点本身偏离均值）';
    var r = money / bench;
    if (r >= 3) return '它的 3 倍以上——对照组早就看不见你了';
    if (r >= 1.8) return '它的 1.8～3 倍';
    if (r >= 1.0) return '略高于对照组';
    if (r >= 0.5) return '约为对照组的一半到同等水平';
    return '不到对照组的一半';
  }

  function scoreOf() {
    var s = G.s;
    // 存款渐近半程点按结算幕分档（青年 60 万、中年 150 万），长局里存款不再无脑灌分
    var act = G.settleAct || actOf();
    var half = tierOf(act).half;
    var moneyPart = (1 - 1 / (1 + Math.max(0, s.savings) / half)) * 45;
    var healthPart = (s.health / 100) * 15;
    var mindPart = (s.mind / 100) * 12;
    var lovePart = (s.love / 100) * 12;
    var momPart = (s.momentum / 100) * 16;
    return clamp(moneyPart + healthPart + mindPart + lovePart + momPart, 0, 100);
  }

  function checkHidden() {
    if (G.over && G.earlyEnd) return null; // 提前清算/身体报警的人生不配发隐藏奖状
    var vc = G.valueCounts;
    var s = G.s;
    var settle = G.settleAct || 'youth';
    for (var i = 0; i < D.hiddenEndings.length; i++) {
      var h = D.hiddenEndings[i];
      // 按结算幕分奖状：青年收官 → 青年十个结局；中年收官 → 幕二专属 + 卖铲子
      var inScope = (settle === 'midlife')
        ? (h.id === 'freedom' || h.id === 'revisit' || h.id === 'shovel')
        : (h.id !== 'freedom' && h.id !== 'revisit');
      if (!inScope) continue;
      var ok = true;
      var need = h.need;
      Object.keys(need).forEach(function (k) {
        if (!ok) return;
        if (k === 'identity') { if (G.identity !== need[k]) ok = false; }
        else if (vc[k] == null || vc[k] < need[k]) ok = false;
      });
      if (ok && h.extra) {
        var ex = h.extra;
        if (ex.savings != null && s.savings < ex.savings) ok = false;
        if (ex.mind != null && s.mind < ex.mind) ok = false;
        if (ex.or) {
          var orOk = false;
          ex.or.forEach(function (f) {
            if (f === 'money_gt_40') { if (s.savings > 40) orOk = true; }
            else if (G.flags.indexOf(f) >= 0) orOk = true;
          });
          if (!orOk) ok = false;
        }
      }
      // 特判（门槛见 data.js 文案）
      if (ok && h.id === 'wage_day') {
        if (!(s.savings >= 20 && s.savings < 60 && s.mind >= 62)) ok = false;
      } else if (ok && h.id === 'death_ending') {
        if (!(s.health >= 78 && s.mind >= 75 && (vc.gamble || 0) === 0 && G.flags.indexOf('996') < 0)) ok = false;
      } else if (ok && h.id === 'shovel') {
        if (!((G.guruCount || 0) >= 1)) ok = false;
      } else if (ok && h.id === 'revisit') {
        // 中年结算的“和解”结局：看的是中年期间新增的清醒选择
        var snap = G.vcSnapshot || {};
        var s2 = (vc.sober || 0) - (snap.sober || 0);
        if (!(s2 >= 2 && s.savings >= 80 && s.mind >= 62)) ok = false;
      }
      if (ok) return h;
    }
    return null;
  }

  function normalEnding(score) {
    for (var i = 0; i < D.normalEndings.length; i++) {
      if (score >= D.normalEndings[i].min) return D.normalEndings[i];
    }
    return D.normalEndings[D.normalEndings.length - 1];
  }

  function reportSection(title, no, inner) {
    return '<section class="report-sec">'
      + '<div class="sec-head"><span class="sec-no">' + no + '</span><h2>' + title + '</h2></div>'
      + inner + '</section>';
  }

  function healthLines() {
    var s = G.s;
    var lines = [];
    function verdict(score, good, mid, bad) { return score >= 65 ? good : score >= 40 ? mid : bad; }
    var neck = verdict(s.health,
      '未见明显异常',
      G.flags.indexOf('996') >= 0 ? '颈椎曲度变直（工位代偿性损伤）' : '颈椎轻度劳损',
      '颈椎间盘突出（C5/C6），建议停止久坐型人生');
    var sleep = verdict(s.mind,
      '睡眠规律，时长充足',
      '入睡困难，凌晨 1 点后仍在回消息',
      '长期睡眠负债，咖啡因已无法计价');
    var gut = verdict(s.health,
      '消化系统正常',
      G.flags.indexOf('996') >= 0 ? '慢性胃炎（外卖与深夜的联合签名）' : '偶发消化不良',
      '胃溃疡前兆，医生建议“少想点”');
    var pressure = verdict(s.mind,
      '压力指标正常',
      '焦虑量表临界，你靠“再撑一下”续命',
      '抑郁量表提示风险，请停止自我剥削');
    if (s.love === 0) lines.push(['感情相关', '长期亲密关系缺失，孤独感未计入本表']);
    lines.push(['颈椎', neck], ['睡眠', sleep], ['消化', gut], ['心理压力', pressure]);
    return lines.map(function (l) {
      return '<tr><td>' + l[0] + '</td><td>' + l[1] + '</td></tr>';
    }).join('');
  }

  function assetLine() {
    if (G.flags.indexOf('homeowner') < 0) return '';
    var val = G.flags.indexOf('house_small') >= 0 ? 25 : 40;
    var paid = round1(G.s.loan * 12 * G.year);
    return '<div class="asset-line">资产补充（账面粗估）：房产净值 +' + val + ' 万 ｜ 已付按揭累计约 ' + fmtMoney(paid) + ' 万 —— 房是长期负债，此处仅作账面参考，不计入上方存款与评分</div>';
  }

  function ringHTML(val, label) {
    var cls = val < 40 ? ' danger' : val < 65 ? ' warn' : '';
    return '<div class="ring' + cls + '" style="--p:' + Math.round(val) + '"><b>' + Math.round(val) + '</b><span>' + label + '</span></div>';
  }

  function assetChartHTML() {
    var flows = G.yearFlows;
    if (!flows.length) return '';
    var arr = flows.map(function (f) { return f.bal; });
    var start = round1(arr[0] - (flows[0].netYear + (flows[0].interest || 0)));
    var all = [start].concat(arr);
    var minV = Math.min.apply(null, all), maxV = Math.max.apply(null, all);
    var span = (maxV - minV) || 1;
    var W = 100, H = 56;
    function yOf(v) { return H - 4 - ((v - minV) / span) * (H - 8); }
    var line = all.map(function (v, i) { return (i * (W / (all.length - 1))).toFixed(1) + ',' + yOf(v).toFixed(1); }).join(' ');
    var col = arr[arr.length - 1] >= start ? '#6fcf97' : '#ff5d45';
    return '<div class="asset-chart"><div class="ac-head">资产曲线（' + (all.length - 1) + ' 年 · 起 ' + fmtMoney(start) + ' 万 → 终 ' + fmtMoney(arr[arr.length - 1]) + ' 万）</div>'
      + '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">'
      + '<polyline points="' + line + '" fill="none" stroke="' + col + '" stroke-width="1.4"/>'
      + '</svg></div>';
  }

  function flowArchiveHTML() {
    var flows = G.yearFlows;
    if (!flows.length) return '';
    var mx = 1;
    flows.forEach(function (f) { mx = Math.max(mx, Math.abs(f.netYear), Math.abs(f.interest || 0)); });
    var cols = flows.map(function (f) {
      var v = f.netYear + (f.interest || 0);
      var h = Math.max(3, Math.round(Math.abs(v) / mx * 100));
      var cls = v >= 0 ? 'pos' : 'neg';
      return '<i class="' + cls + '" style="--h:' + h + '%" title="第' + f.year + '年 净变动 ' + fmtSigned(v, ' 万') + ' ｜ 身体折旧 ' + fmtSigned(f.healthDelta, '') + ' ｜ 心态 ' + fmtSigned(f.mindDelta, '') + '"></i>';
    }).join('');
    return '<div class="fa-head">年度现金流（' + G.year + ' 年 · 每格一年，↑绿盈 ↓红亏）</div><div class="fa-grid">' + cols + '</div>';
  }

  function loveTimeline() {
    var rows = G.loveLog.map(function (l) {
      return '<tr><td class="td-year">' + (l.year === 0 ? '起点' : '第' + l.year + '年') + '</td><td>' + esc(l.text) + '</td></tr>';
    }).join('');
    if (!rows) rows = '<tr><td class="td-year">—</td><td>全程无记录。感情状态：' + esc(G.s.loveStatus) + '</td></tr>';
    var love = G.s.love;
    var tempNote;
    if (love >= 80) tempNote = '感情温度 80+：你终于没把日子过成一个人的 KPI';
    else if (love >= 60) tempNote = '感情温度 60+：有点暖，够用';
    else if (love >= 40) tempNote = '感情温度 40+：不咸不淡，不好不坏';
    else tempNote = '感情温度不足 40：你的心门常年上锁，钥匙都锈了';
    rows += '<tr><td class="td-year">结算</td><td>' + tempNote + '（' + Math.round(love) + ' / 100 · ' + esc(G.s.loveStatus) + '）</td></tr>';
    return '<table class="tbl">' + rows + '</table>';
  }

  function counterfactualRows() {
    var rows = '';
    var yearsLeftTotal = actEndOf(G.settleAct || actOf());
    G.forkLog.forEach(function (f, i) {
      var best = null;
      f.otherDeltas.forEach(function (od, j) {
        var yearsLeft = yearsLeftTotal - f.year + 1;
        var moneyDelta = (od.money || 0)
          + (((od.salary || 0) - (od.cost || 0) - (od.loan || 0)) * 12 * yearsLeft);
        var hlDelta = (od.health || 0);
        var est = {
          label: f.others[j],
          moneyDelta: round1(moneyDelta - (f.deltas.money || 0) - (((f.deltas.salary || 0) - (f.deltas.cost || 0) - (f.deltas.loan || 0)) * 12 * yearsLeft)),
          hlDelta: round1(hlDelta - (f.deltas.health || 0)),
        };
        if (!best || Math.abs(est.moneyDelta) > Math.abs(best.moneyDelta)) best = est;
      });
      if (!best) return;
      var w = best.moneyDelta;
      var h = best.hlDelta;
      rows += '<tr>'
        + '<td class="td-year">第' + f.year + '年</td>'
        + '<td>' + esc(f.title) + '</td>'
        + '<td>你选了：<b>' + esc(f.chosen) + '</b></td>'
        + '<td>平行世界的你：<em>' + esc(best.label) + '</em><br>'
        + '<span class="cf-num' + (w < 0 ? ' neg' : '') + '">存款 ' + fmtSigned(w, ' 万') + (h !== 0 ? ' · 健康 ' + fmtSigned(h, '') : '') + '</span></td>'
        + '</tr>';
    });
    if (!rows) return '<p class="muted">无有效对照（此局选择较少或全部选项无显著分歧）。</p>';
    return '<table class="tbl">'
      + '<thead><tr><th>时间</th><th>岔路口</th><th>你的选择</th><th>反事实推演（若选另一条）</th></tr></thead>'
      + '<tbody>' + rows + '</tbody></table>'
      + '<p class="muted small">* 反事实是对该选项直接账目（薪资差 × 剩余年数等）的线性推演，未计利息复利、连锁反应与身体折旧——它只是“另一条路的粗略账单”。人生无法 Ctrl+Z，推演仅供结算参考。</p>';
  }

  function timeCostRows() {
    var costs = G.forkLog.filter(function (f) { return f.cost; });
    if (!costs.length) return '<p class="muted">你没有任何被记录的时间损耗——要么你过得很轻，要么你忘了疼。</p>';
    var rows = costs.map(function (f) {
      return '<tr><td class="td-year">第' + f.year + '年</td><td>' + esc(f.title) + '</td><td>' + esc(f.cost) + '</td></tr>';
    }).join('');
    return '<table class="tbl"><thead><tr><th>时间</th><th>事件</th><th>人生账单</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  function forkReviewRows() {
    if (!G.forkLog.length) return '<p class="muted">本局无岔路口记录。</p>';
    var rows = G.forkLog.map(function (f) {
      var others = f.others.length ? '未选：' + f.others.join(' ／ ') : '';
      return '<div class="fork-row">'
        + '<div class="fork-head"><span class="td-year">第' + f.year + '年</span><b>' + esc(f.title) + '</b></div>'
        + '<div class="fork-chosen">→ ' + esc(f.chosen) + '</div>'
        + (others ? '<div class="fork-others muted small">' + esc(others) + '</div>' : '')
        + '</div>';
    }).join('');
    return rows;
  }

  function valueBars() {
    var max = 1;
    Object.keys(G.valueCounts).forEach(function (k) { max = Math.max(max, G.valueCounts[k]); });
    var out = '';
    Object.keys(D.valueTags).forEach(function (k) {
      var c = G.valueCounts[k] || 0;
      if (!c) return;
      var w = Math.round(c / max * 100);
      out += '<div class="value-bar-row"><div class="vb-head"><b>' + D.valueTags[k].name + '</b><span>×' + c + '</span></div>'
        + '<div class="vb-track"><div class="vb-fill" style="width:' + w + '%"></div></div>'
        + '<div class="vb-desc">' + D.valueTags[k].desc + '</div></div>';
    });
    if (!out) out = '<p class="muted">本局你几乎没有形成稳定的价值倾向——随波逐流也是一种活法，只是结算单上它没有名字。</p>';
    return out;
  }

  var EPIQUOTES = {
    steady: [
      '导师说这叫“没有格局”。你把它命名为：确定性溢价。',
      '复利是最慢的大结果，也是唯一不骗人的那种。',
      '你把每个月 15 号过成了仪式——工资日，就是你的大结果。',
    ],
    gamble: [
      '你的人生像导师的课表：要么翻倍，要么归零，从不中间。',
      '梭哈的人只有两种结局：传奇，或者素材。你至少避开了第三种：平庸。',
      '你把“稳”字拆开看：左边是禾，右边是心。你把心押在了火里。',
    ],
    sober: [
      '你拒绝的每个局，都在平行世界里替你交了学费。',
      '清醒不是什么都不要，是清楚地知道自己不要什么。',
      '你省下的那 9,800，是这个月最大的大结果。',
    ],
    warm: [
      '他们计算长择值，你计算谁愿意陪你输。',
      'A10 是别人的长择目标，你只想要一个愿意回你消息的人。',
      '爱不是可兑换资产——除非有人非要把心也做成报表。',
    ],
    enjoy: [
      '你把人生过成了体验版。导师说他看哭了——被你气哭的。',
      '及时行乐的意思是：快乐即时结清，焦虑分期付款。',
    ],
    comfort: [
      '你不折腾。导师管这叫“认命”，你管这叫“让命少折腾我”。',
      '安逸也是一种杠杆：把时间花在让自己舒服的事上，它的复利叫幸福。',
    ],
  };

  function epilogueQuotes() {
    var vc = G.valueCounts;
    var best = 'steady', bmax = -1;
    Object.keys(vc).forEach(function (k) { if (vc[k] > bmax) { bmax = vc[k]; best = k; } });
    var pool;
    if (G.earlyEnd && G.earlyEnd.type === 'bankrupt') {
      pool = ['清算不是失败，是现金流替你做了一次诚实的估值。', '你输给了现金流——它从不看心情，只看数学。'];
    } else if (G.earlyEnd && G.earlyEnd.type === 'health') {
      pool = ['身体报警那天你才懂：健康是这个时代唯一不贬值的资产。', '所有的大结果，都得先付“活到那天”的订金。'];
    } else {
      pool = EPIQUOTES[best] || EPIQUOTES.sober;
    }
    var rows = pool.slice(0, 3).map(function (q) { return '<p class="quote-line">“' + esc(q) + '”</p>'; }).join('');
    var tax = G.guruCount || 0;
    var taxLine = '';
    if (tax > 0) {
      taxLine = '<p class="muted small guru-tax">本局学费台账：大结果课程支出 9,800 × ' + tax + ' = ' + (tax * 0.98).toFixed(1) + ' 万。导师管这叫“认知税”，你管它叫“充值”。</p>';
    }
    return '<div class="quotes">' + rows + taxLine + '</div>';
  }

  function renderReport() {
    var s = G.s;
    var score = scoreOf();
    var hidden = checkHidden();
    var ending;
    if (G.earlyEnd) {
      // 提前结算的人生，不发隐藏奖状，只给裁定书
      ending = G.earlyEnd.type === 'bankrupt'
        ? { title: '清算日 · 现金流断裂', line: '本局提前终止：你的现金流，先于你的野心断裂了。' }
        : { title: '止损 · 身体报警', line: '本局提前终止：你的身体替你做完了最后一个决定。' };
    } else if (hidden) {
      ending = { title: hidden.name, hidden: true };
    } else {
      ending = normalEnding(score);
    }
    var bench = computeBenchmark();
    var pct = percentileLabel(s.savings, bench);
    var net = round1(s.salary - s.cost - s.loan);
    var hiddenText = hidden ? '<div class="hidden-box"><div class="hidden-tag">隐藏结局解锁</div><p class="hidden-text">' + esc(hidden.text) + '</p></div>' : '';

    var endingBlock = ''
      + '<div class="verdict">'
      + '<div class="verdict-grade">' + esc(ending.title) + '</div>'
      + (hidden ? '' : '<div class="verdict-line">' + esc(ending.line) + '</div>')
      + '<div class="score-row"><span>综合评分</span><b>' + score.toFixed(0) + ' / 100</b></div>'
      + '</div>'
      + hiddenText
      + (G.earlyEnd ? '<div class="early-box"><div class="early-title">' + esc(G.earlyEnd.title) + '</div><p>' + esc(G.earlyEnd.text) + '</p></div>' : '');

    var inner = ''
      + '<div class="report-cover">'
      + '<div class="stamp"><b>已评估</b><i>大结果评估所</i></div>'
      + '<div class="cover-kicker">大结果评估所 · BIG-RESULT SETTLEMENT OFFICE</div>'
      + '<h1>大结果评估报告</h1>'
      + '<div class="cover-meta">结算对象：' + esc(G.name) + '　·　初始档案：' + esc(G.identityName) + '　·　城市：' + esc(G.cityName)
      + '　·　结算周期：' + META.startAge + ' 岁 → ' + (META.startAge + G.year) + ' 岁（' + G.year + ' 年）　·　' + (G.settleAct === 'midlife' ? '中年幕结算' : '青年幕结算') + '</div>'
      + '</div>';

    inner += '<div class="report-body">';

    inner += reportSection('结局裁定', '01', endingBlock);

    inner += reportSection('资产负债表（估值口径）', '02',
      '<div class="balance-grid">'
      + '<div class="bal-cell"><span class="bal-lab">存款余额</span><b class="' + (s.savings < 0 ? 'neg' : '') + '">' + fmtMoney(s.savings) + ' 万</b></div>'
      + '<div class="bal-cell"><span class="bal-lab">月薪（税后）</span><b>' + fmtMoney(s.salary) + ' 万</b></div>'
      + '<div class="bal-cell"><span class="bal-lab">月支出（含月供）</span><b>' + fmtMoney(s.cost + s.loan) + ' 万</b></div>'
      + '<div class="bal-cell"><span class="bal-lab">月净现金流</span><b class="' + (net < 0 ? 'neg' : '') + '">' + (net >= 0 ? '+' : '') + fmtMoney(net) + ' 万</b></div>'
      + '</div>'
      + assetChartHTML()
      + assetLine()
      + '<div class="bench-line">对照组（同起点、从 27 岁原地不动的你）存款约 ' + fmtMoney(bench) + ' 万 —— 你实际存款约为：<b>' + pct + '</b></div>'
      + '<p class="muted small">* 对照组按“同一身份同一城市、月薪年涨 3%、不离职不冒险”线性推演至你结算那年；你的选择与连锁反应全部计入。对照组不等于社会同龄人，只等于“如果当年的你什么都没选”。</p>'
      + flowArchiveHTML());

    inner += reportSection('体检报告（折旧台账）', '03',
      '<div class="health-hero">' + ringHTML(s.health, '健康') + '<div class="hh-text">身体剩余价值 ' + Math.round(s.health) + ' / 100<br><span class="muted small">身体折旧按幕换挡：中年放缓，但 996 / 慢性病的加成只降不撤——长局必须摘 996，这是这套系统的设计语言。</span></div></div>'
      + '<table class="tbl"><tbody>' + healthLines() + '</tbody></table>');

    inner += reportSection('长择关系台账（感情时间线）', '04', loveTimeline());

    inner += reportSection('代价清单：时间 / 学费 / 机会成本', '05', timeCostRows());

    inner += reportSection('平行世界对照（反事实推演）', '06', counterfactualRows());

    inner += reportSection('人设纯度分析（价值倾向）', '07', valueBars());

    inner += reportSection('人生操作复盘', '08', forkReviewRows());

    inner += reportSection('大结果语录（结算所附赠，导师不教这些）', '09', epilogueQuotes());

    // 结语
    var closeLines = [
      '估值员的话：',
      '以上数字与结局均由你的选择生成，本评估所不负责安慰。',
      '你 ' + G.year + ' 年间做出的选择，把 ' + G.forkLog.length + ' 个岔路口变成了人生；而你没选的岔路口，正在平行世界里替别人过着另一种人生。',
      '存款、感情、健康——你只差一个变量就能换一种写法。但人生不是 Excel，不允许撤销。',
      '祝你下次开局，选得更清醒。',
      '—— 大结果评估所 · 自动生成 ——',
    ];
    inner += '<section class="report-sec closing">'
      + '<div class="closing-inner">' + closeLines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div>'
      + '<div class="report-actions">'
      + '<button class="btn btn-ghost" id="btn-restart">重开一局</button>'
      + '<button class="btn btn-primary" id="btn-copy">复制结算档案</button>'
      + '</div>'
      + '</section>';

    inner += '</div>';
    $('#screen-report .inner').innerHTML = inner;

    // 荣誉徽记：隐藏结局是否已解锁状态提示
    if (hidden) {
      var hon = document.createElement('div');
      hon.className = 'honor-ribbon';
      hon.innerHTML = '结算所授予：' + esc(hidden.name);
      var cover = $('.report-cover', $('#screen-report'));
      if (cover) cover.appendChild(hon);
    }

    $('#btn-restart').addEventListener('click', function () {
      clearSave();
      G = null;
      $('#screen-report .inner').innerHTML = '';
      screen('start');
      renderStart(false);
    });
    $('#btn-copy').addEventListener('click', function () {
      var txt = buildCopyText(score, ending, hidden);
      copyText(txt);
    });
    $('#screen-report').scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function buildCopyText(score, ending, hidden) {
    var L = [];
    L.push('【大结果评估报告 · ' + G.name + '】');
    L.push('档案：' + G.identityName + ' / ' + G.cityName);
    L.push('周期：' + META.startAge + ' → ' + (META.startAge + G.year) + ' 岁，共 ' + G.year + ' 年');
    L.push('结局：' + ending.title + (hidden ? '（隐藏结局）' : '') + ' · 评分 ' + score.toFixed(0) + '/100');
    L.push('存款：' + fmtMoney(G.s.savings) + ' 万 ｜ 月薪 ' + fmtMoney(G.s.salary) + ' 万 ｜ 健康 ' + Math.round(G.s.health) + ' ｜ 感情：' + G.s.loveStatus);
    L.push('—— 人生岔路口 · 大结果模拟器 · 自动生成：只提供估值，不提供鸡汤 ——');
    return L.join('\n');
  }

  function copyText(txt) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { flashCopy(); }, fallback);
    } else fallback();
  }
  function flashCopy() {
    var b = $('#btn-copy');
    if (!b) return;
    b.textContent = '已复制';
    setTimeout(function () { b.textContent = '复制结算档案'; }, 1600);
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    var saved = loadSave();
    screen('start');
    renderStart(true);
  }

  if (appEl) boot();
})();
