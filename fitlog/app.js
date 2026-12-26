const $ = (s) => document.querySelector(s),
  main = $("main"),
  modal = $("dialog");
const icon = (n) => `<i data-lucide="${n}"></i>`,
  icons = () => lucide.createIcons({ icons: lucide.icons });
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const rand = (n) =>
  Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) =>
    x.toString(16).padStart(2, "0"),
  ).join("");
function key(d = new Date()) {
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
let day = key(),
  page = 0;
function shift(i) {
  let d = new Date(day + "T12:00");
  d.setDate(d.getDate() + i);
  return key(d);
}
let state = JSON.parse(localStorage.fitlog || "null") || {
  name: "运动员",
  goal: "维持体重",
  targets: [2000, 120, 245, 60],
  base: 2000,
  days: {},
  foods: {},
  uid: rand(16),
  room: "",
};
function save() {
  try {
    localStorage.fitlog = JSON.stringify(state);
  } catch {
    alert("无法保存，请检查设备空间并导出备份");
    throw Error();
  }
}
save();
const get = (k = day) => state.days[k] || { work: [], food: [] },
  edit = () => (state.days[day] ??= get());
const sum = (a, f) => Math.round(a.reduce((n, x) => n + f(x), 0)),
  total = (d, i = 0) => sum(d.food, (x) => (x.n[i] * x.g) / 100),
  burn = (d) => sum(d.work, (x) => x.k),
  minutes = (d) => sum(d.work, (x) => x.min),
  sets = (d) => sum(d.work, (x) => x.rows.length);
const labels = ["热量", "蛋白质", "碳水", "脂肪"],
  meals = ["早餐", "午餐", "晚餐", "加餐"];
const btn = (fn, label, c = "") =>
  `<button type="button" class="${c}" onclick="${fn}">${label}</button>`;
const field = (name, label, value = "", type = "number", extra = "") =>
  `<label>${label}<input name="${name}" type="${type}" value="${esc(value)}" required ${type === "number" ? 'min="0" step="any"' : 'maxlength="40"'} ${extra}></label>`;
const choose = (name, list, current) =>
  `<select name="${name}">${list.map((x) => `<option ${x === current ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>`;
function sheet(title, html, onSave, label = "保存") {
  document.body.append($("aside"));
  modal.onclose = () => document.body.append($("aside"));
  modal.innerHTML = `<div class="row"><h2>${esc(title)}</h2>${btn("modal.close()", icon("x"))}</div><form>${html}${onSave ? `<button class="primary">${label}</button>` : ""}</form>`;
  modal.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave(Object.fromEntries(new FormData(e.target)));
  };
  modal.showModal();
  modal.prepend($("aside"));
  modal.scrollTop = 0;
  icons();
}
function done() {
  save();
  modal.close();
  render();
}
function change(k) {
  day = k || key();
  render();
}
function go(i) {
  page = i;
  render();
  scrollTo(0, 0);
}
let lastToday = key();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && lastToday !== key() && !modal.open) {
    if (day === lastToday) change(key());
    lastToday = key();
  }
});
function render() {
  const d = get(),
    t = state.targets,
    intake = total(d),
    left = t[0] - intake,
    w = burn(d),
    trained = d.work.map((x) => x.group);
  $("nav").innerHTML = ["今日", "训练", "饮食", "统计", "我的"]
    .map((x, i) =>
      btn(
        `go(${i})`,
        icon(
          [
            "layout-dashboard",
            "dumbbell",
            "utensils",
            "chart-no-axes-column",
            "user-round",
          ][i],
        ) + x,
        i === page ? "active" : "",
      ),
    )
    .join("");
  let date = new Date(day + "T12:00"),
    offset = (date.getDay() + 6) % 7;
  main.innerHTML =
    `<div class="row top"><h1>${["今日概览", "训练日志", "饮食日志", "数据趋势", "个人中心"][page]}</h1>${page < 4 ? `<label class="date">${icon("calendar-days")} ${day.replaceAll("-", " / ")}<input aria-label="选择日期" type="date" value="${day}" onchange="change(this.value)"></label>` : ""}</div>` +
    (page < 4
      ? `<div class="week">${btn("change(shift(-7))", icon("chevron-left"))}${Array.from(
          "一二三四五六日",
          (x, i) => {
            let k = shift(i - offset);
            return btn(
              `change('${k}')`,
              `<small>${k === key() ? "今" : x}</small><b>${+k.slice(-2)}</b>`,
              (k === day ? "active " : "") +
                (get(k).work.length ? "marked" : ""),
            );
          },
        ).join("")}${btn("change(shift(7))", icon("chevron-right"))}</div>`
      : "");
  if (page === 0)
    main.innerHTML += `<div class="grid"><section class="energy"><div class="row"><h2>${icon("flame")} 热量预算</h2>${btn("profile()", esc(state.goal) + icon("chevron-right"), "pill")}</div>
<div class="meter"><div class="ring" style="--p:${Math.min(100, (intake / t[0]) * 100)}%"><div>${icon("flame")}<strong>${Math.abs(left).toLocaleString()}</strong><small>${left < 0 ? "已超出" : "剩余可摄入"} kcal</small></div></div>
<div class="nums">${["饮食摄入", "运动消耗", "摄入目标"].map((s, i) => `<div><small>${icon(["utensils", "zap", "target"][i])}${s}</small><b>${[intake, w, t[0]][i].toLocaleString()}</b> kcal</div>`).join("")}</div></div>
<div class="macros">${[1, 2, 3].map((i) => `<div><small>${labels[i]}</small><b>${total(d, i)}</b> / ${t[i]}g<div class="bar"><div style="width:${Math.min(100, (total(d, i) / t[i]) * 100)}%;background:${["", "#baff33", "#63ccff", "#ffac58"][i]}"></div></div></div>`).join("")}</div><div class="pair quick">${btn("train()", icon("dumbbell") + "记录训练", "primary")}${btn("meal()", icon("utensils") + "记录饮食", "wide")}</div></section>
<section class="training"><div class="row"><h2>${icon("dumbbell")} 训练概况</h2>${btn("go(1)", "详情" + icon("chevron-right"))}</div><div class="split"><div><small>累计训练时长</small><h1>${minutes(d)} <small>分钟</small></h1><p>${d.work.length} 个动作　·　${sets(d)} 组</p><small>${trained.length ? [...new Set(trained)].join(" · ") : "点选肌群开始训练"}</small></div><div class="models">${body(false, trained)}${body(true, trained)}</div></div>${btn("train()", icon("plus") + "记录训练", "primary")}</section></div>
<section><div class="row"><h2>${icon("utensils")} 饮食概况</h2>${btn("meal()", icon("plus") + "记录饮食", "pill")}</div><div class="meals">${meals.map((x, i) => btn("meal(" + i + ")", icon(["sunrise", "sun", "moon", "apple"][i]) + `<div>${x}<small>${total({ food: d.food.filter((y) => y.meal === x) })} kcal</small></div>`)).join("")}</div></section>`;
  if (page === 1)
    main.innerHTML += `<section><div class="row"><h2>${minutes(d)} 分钟 · ${sets(d)} 组</h2>${btn("train()", "＋ 添加动作", "pill")}</div>${logs(d.work, "work") || "<p>选择健身房、居家动作或有氧项目开始记录。</p>"}${btn("timer(90)", icon("timer") + "休息 90 秒", "wide")}</section><section><h2>最近七天 · 已练肌群</h2><div class="models big">${[false, true].map((b) => body(b, Array.from({ length: 7 }, (_, i) => get(shift(-i)).work.map((x) => x.group)).flat())).join("")}</div><p>点击正面或背面肌群添加动作</p></section>`;
  if (page === 2)
    main.innerHTML +=
      `<p>摄入 ${intake} kcal　·　预计总消耗 ${state.base + w} kcal　·　差额 ${intake - state.base - w} kcal</p>` +
      meals
        .map(
          (m, i) =>
            `<section><div class="row"><h2>${m}</h2>${btn(`meal(${i})`, "＋ 添加", "pill")}</div>${logs(d.food, "food", m) || "<p>暂未记录</p>"}</section>`,
        )
        .join("");
  if (page === 3) main.innerHTML += stats();
  if (page === 4)
    main.innerHTML += `<section><h2>${esc(state.name)} · ${esc(state.goal)}</h2>${[
      ["profile()", "设置每日目标"],
      ["friends()", "分享打卡"],
      ["backup()", "导出本机数据"],
    ]
      .map(([f, x]) => btn(f, x + icon("chevron-right"), "wide"))
      .join(
        "",
      )}<label>从备份恢复<input type="file" accept=".json" onchange="restore(this.files[0])"></label><p>记录保存在当前浏览器。请定期备份。iPhone 可从 Safari 分享菜单添加到主屏幕。</p></section>`;
  icons();
}
function logs(a, type, m) {
  return a
    .map((x, i) =>
      m && x.meal !== m
        ? ""
        : btn(
            `removeLog('${type}',${i})`,
            `<div>${esc(x.name)}<small>${m ? x.g + " g" : x.group + " · " + x.min + " 分钟 " + x.rows.map((r) => r.join("×")).join(" / ")}</small></div>${m ? Math.round((x.n[0] * x.g) / 100) : x.k} kcal ${icon("trash-2")}`,
            "log",
          ),
    )
    .join("");
}
function removeLog(type, i) {
  if (confirm("删除这条记录？")) {
    edit()[type].splice(i, 1);
    done();
  }
}
function train(g = "胸部") {
  sheet(
    "选择动作",
    `<div class="chips">${Object.keys(moves)
      .map((x) => btn(`train('${x}')`, x, g === x ? "active" : ""))
      .join(
        "",
      )}</div>${moves[g].map((x, i) => btn(`work('${g}',${i})`, x + icon("plus"), "wide")).join("")}${field("custom", "自定义" + g + "动作", "", "text")}`,
    (v) => work(g, -1, v.custom),
    "记录自定义动作",
  );
}
function work(g, i, custom) {
  let name = custom || moves[g][i],
    last = Object.keys(state.days)
      .sort()
      .reverse()
      .filter((k) => k <= day)
      .flatMap((k) => get(k).work.slice().reverse())
      .find((x) => x.name === name),
    cardio = g === "有氧",
    hold = name === "平板支撑";
  sheet(
    name,
    `<p>${g} · ${last ? "已带入上次记录" : "首次记录"}</p><div class="pair">${field("min", "时长（分钟）", last?.min || (cardio ? 30 : 5), "number", "")}${field("k", "额外消耗（kcal）", last?.k ?? 0)}</div><p>填写手表或器械估值，未知填 0。多个动作请分摊时长与消耗。</p>${cardio ? "" : `<div id="rows"></div>${btn("addSet()", "＋ 添加一组", "wide")}${btn("timer(90)", "组间休息 90 秒", "wide")}`}`,
    (v) => {
      if (+v.min <= 0 || !Number.isInteger(+v.min))
        return alert("请填写正整数分钟");
      let rows = Array.from(document.querySelectorAll(".set"), (r) =>
        Array.from(r.querySelectorAll("input"), (x) => +x.value),
      );
      if (!cardio && (!rows.length || rows.some((r) => !r[1])))
        return alert("请填写有效组数和次数");
      edit().work.push({ group: g, name, min: +v.min, k: +v.k, rows });
      done();
    },
    "完成记录",
  );
  if (!cardio) {
    $("#rows").dataset.unit = hold ? "秒" : "次";
    (last?.rows || [[0, hold ? 30 : 10]]).forEach((r) => addSet(...r));
  }
}
function addSet(w = 0, r = 10) {
  $("#rows").insertAdjacentHTML(
    "beforeend",
    `<div class="set">${field("kg", "负重 kg", w)}${field("rep", $("#rows").dataset.unit, r)}${btn("this.parentNode.remove()", "−")}</div>`,
  );
}
let tick;
function timer(sec) {
  clearInterval(tick);
  let el = $("aside"),
    end = Date.now() + sec * 1000;
  el.hidden = false;
  el.onclick = () => {
    clearInterval(tick);
    el.hidden = true;
  };
  function update() {
    let n = Math.ceil((end - Date.now()) / 1000);
    el.textContent = (n > 0 ? "休息 " + n + " 秒" : "休息结束") + "　×";
    if (n <= 0) clearInterval(tick);
  }
  update();
  tick = setInterval(update, 500);
}
let mealIndex = 0;
function meal(i = 0) {
  mealIndex = i;
  sheet(
    "记录饮食",
    `${choose("meal", meals, meals[i])}<textarea name="desc" placeholder="例如 两碗米饭和200克牛肉"></textarea><button class="primary">解析一句话</button><div class="pair"><small style="align-self:center">网页版暂不支持 AI 照片识别</small><label class="upload">${icon("scan-line")}扫码查食品<input type="file" accept="image/*" onchange="photo(this.files[0],true)"></label></div><input placeholder="搜索食物" oninput="listFoods(this.value)"><div class="chips" id="foods"></div>${btn('review([["",100,0,0,0,0]])', "＋ 自定义食物", "wide")}`,
    (v) => parseMeal(v.desc),
  );
  $("select").onchange = (e) => (mealIndex = e.target.selectedIndex);
  listFoods("");
}
const catalog = () => ({ ...foods, ...state.foods });
function listFoods(s) {
  $("#foods").innerHTML = Object.keys(catalog())
    .map((x, i) => (x.includes(s) ? btn("pick(" + i + ")", esc(x)) : ""))
    .join("");
}
function pick(i) {
  let [x, n] = Object.entries(catalog())[i];
  review([[x, 100, ...n]]);
}
function parseMeal(s) {
  let out = [],
    dict = catalog();
  s = s
    .replaceAll("白饭", "米饭")
    .replaceAll("碗饭", "碗米饭")
    .replace(
      /[一二两三四五六七八九十]/g,
      (c) => "一二三四五六七八九十".indexOf(c === "两" ? "二" : c) + 1,
    );
  const names = Object.keys(dict).sort((a, b) => b.length - a.length);
  const qty =
    /(\d+(?:\.\d+)?)\s*(毫升|公斤|千克|克|g|ml|碗|个|杯|片|根|份|勺)/i;
  let hits = [];
  for (let i = 0; i < s.length; i++) {
    let x = names.find((n) => s.startsWith(n, i));
    if (x) {
      hits.push([x, i]);
      i += x.length - 1;
    }
  }
  let end = 0;
  for (let j = 0; j < hits.length; j++) {
    let [x, i] = hits[j],
      m = s.slice(end, i).match(qty);
    end = i + x.length;
    if (!m) {
      m = s
        .slice(end, hits[j + 1]?.[1])
        .split(/[和、，,]/)[0]
        .match(qty);
      if (m) end += m.index + m[0].length;
    }
    let g = m
      ? +m[1] *
        ({
          公斤: 1000,
          千克: 1000,
          碗: 200,
          个: x === "鸡蛋" ? 50 : 150,
          杯: 250,
          片: 30,
          根: 100,
          份: 200,
          勺: 10,
        }[m[2]] || 1)
      : 100;
    out.push([x, g, ...dict[x]]);
  }
  if (!out.length) return alert("未找到常用食物，请手动添加");
  review(out);
}
function review(items) {
  sheet(
    "确认" + meals[mealIndex],
    `<p>仅列出识别到的食物。请核对遗漏、分量和每 100 克营养估值，主食按熟重计算。</p>${items.map(([x, g, ...n], i) => `<fieldset><div class="pair">${field("x" + i, "食物", x, "text") + field("g" + i, "分量 g", g)}${labels.map((l, j) => field("n" + i + "_" + j, l + (j ? " g" : " kcal"), n[j])).join("")}</div>${btn("this.parentNode.remove()", "移除此项")}</fieldset>`).join("")}<label><input type="checkbox" name="keep"> 保存到常用食物库（覆盖同名）</label>`,
    (v) => {
      let rows = items.flatMap((_, i) =>
        v["x" + i]
          ? [
              {
                name: v["x" + i],
                g: +v["g" + i],
                meal: meals[mealIndex],
                n: labels.map((_, j) => +v["n" + i + "_" + j]),
              },
            ]
          : [],
      );
      if (!rows.length || rows.some((x) => x.g <= 0))
        return alert("请确认分量");
      if (v.keep) rows.forEach((x) => (state.foods[x.name] = x.n));
      edit().food.push(...rows);
      done();
    },
    "加入记录",
  );
}
async function api(path, data) {
  let r = await fetch("/" + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
    v = await r.json();
  if (v.error) throw Error(v.error);
  return v;
}
async function photo(file, scan) {
  if (!file) return;
  let code = scan
    ? ""
    : prompt(
        "压缩后的照片将发送至服务器配置的 AI 服务。请输入识别口令，取消可退出。",
      );
  if (code === null) return;
  let form = $("form");
  form.style.opacity = ".5";
  form.inert = true;
  try {
    let img = new Image();
    img.src = URL.createObjectURL(file);
    await img.decode();
    setTimeout(() => URL.revokeObjectURL(img.src), 60000);
    if (scan) {
      if (!window.ZXingBrowser)
        await new Promise((ok, no) => {
          let script = document.createElement("script");
          script.src = "./scan.js";
          script.onload = ok;
          script.onerror = no;
          document.head.append(script);
        });
      let id = (
        await new ZXingBrowser.BrowserMultiFormatReader().decodeFromImageElement(
          img,
        )
      ).getText();
      if (!/^\d{8,14}$/.test(id)) throw Error();
      let p = (
          await (
            await fetch(
              "https://world.openfoodfacts.org/api/v2/product/" + id + ".json",
            )
          ).json()
        ).product,
        n = p.nutriments;
      if (modal.open && form.isConnected)
        review([
          [
            p.product_name || id,
            100,
            ...["energy-kcal", "proteins", "carbohydrates", "fat"].map(
              (k) => n[k + "_100g"] ?? "",
            ),
          ],
        ]);
    } else {
      let c = document.createElement("canvas"),
        scale = Math.min(1, 1200 / Math.max(img.width, img.height));
      c.width = img.width * scale;
      c.height = img.height * scale;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      let a = await api("ai", { photo: c.toDataURL("image/jpeg", 0.78), code });
      if (
        !Array.isArray(a) ||
        !a.length ||
        !a.every(
          (x) =>
            Array.isArray(x) &&
            x.length === 6 &&
            typeof x[0] === "string" &&
            x.slice(1).every(Number.isFinite),
        )
      )
        throw Error("无法识别，请手动添加");
      if (modal.open && form.isConnected) review(a);
    }
  } catch (e) {
    alert(scan ? "条码或商品未找到，请手动输入" : e.message);
  } finally {
    form.inert = false;
    form.style.opacity = 1;
    form.querySelectorAll("[type=file]").forEach((x) => (x.value = ""));
  }
}

function profile() {
  sheet(
    "我的目标",
    field("name", "好友昵称", state.name, "text") +
      choose("goal", ["减脂", "增肌", "增肌减脂", "维持体重"], state.goal) +
      `<p>以下初始值仅用于演示。请按个人目标调整，切换目标标签不会自动改动数值。</p><div class="pair">${labels.map((s, i) => field("t" + i, s + (i ? " g" : " kcal"), state.targets[i])).join("")}</div>` +
      field("base", "不含运动的每日消耗估值 kcal", state.base),
    (v) => {
      let t = labels.map((_, i) => +v["t" + i]);
      if (!+v.base || t.includes(0)) return alert("请输入大于零的数值");
      Object.assign(state, {
        name: v.name,
        goal: v.goal,
        targets: t,
        base: +v.base,
      });
      done();
    },
  );
}
function stats() {
  let days = Array.from({ length: 7 }, (_, i) => shift(i - 6)),
    a = days.map(get);
  return (
    `<section><div class="row"><h2>近 7 天 · ${a.filter((d) => d.work.length).length} 天训练</h2>${btn("weight()", "＋ 体重", "pill")}</div><p>${sum(a, minutes)} 分钟　${sum(a, sets)} 组　运动消耗 ${sum(a, burn)} kcal</p></section>` +
    ["训练时长 min", "饮食摄入 kcal", "体重 kg"]
      .map((s, i) => {
        let values = a.map((x) => [minutes(x), total(x), x.weight][i]);
        return `<section><h2>${s}</h2><div class="chart">${values.map((n, j) => `<div>${n || "–"}<div style="height:${((n || 0) / Math.max(1, ...values.filter(Boolean))) * 96 + 2}px"></div>${days[j].slice(5)}</div>`).join("")}</div></section>`;
      })
      .join("")
  );
}
function weight() {
  sheet(day, field("kg", "体重 kg", get().weight), (v) => {
    edit().weight = +v.kg;
    done();
  });
}
function friends(){
  const d=get()
  const message=state.name+' · FitLog · '+day+'\n训练 '+minutes(d)+' 分钟，共 '+sets(d)+' 组\n'+location.origin+location.pathname
  sheet('分享打卡','<p>网页版暂未连接在线小组。可将以下摘要分享给好友，或长按复制。</p><textarea readonly rows="4">'+esc(message)+'</textarea>'+btn('shareSummary()',icon('share-2')+'分享摘要','primary'))
}
async function shareSummary(){
  const el=modal.querySelector('textarea')
  try{
    if(navigator.share)await navigator.share({text:el.value})
    else{await navigator.clipboard.writeText(el.value);alert('已复制')}
  }catch(e){if(e.name!=='AbortError'){el.select();alert('请长按复制摘要')}}
}
function backup() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state)], { type: "application/json" }),
  );
  a.download = "FitLog-" + key() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function restore(f) {
  if (!f) return;
  let old = state;
  try {
    let x = JSON.parse(await f.text());
    if (
      !/^[0-9a-f]{32}$/.test(x.uid) ||
      !x.foods ||
      !Number.isFinite(x.base) ||
      x.targets.length !== 4 ||
      !x.targets.every((n) => Number.isFinite(n) && n > 0) ||
      !Object.values(x.days).every(
        (d) =>
          Array.isArray(d.work) &&
          Array.isArray(d.food) &&
          d.work.every(
            (w) =>
              Object.hasOwn(moves, w.group) &&
              Number.isFinite(w.min) &&
              Number.isFinite(w.k) &&
              w.rows.every((r) => r.every(Number.isFinite)),
          ) &&
          d.food.every(
            (y) => Number.isFinite(y.g) && y.n.every(Number.isFinite),
          ) &&
          (!d.weight || Number.isFinite(d.weight)),
      )
    )
      throw Error();
    if (confirm("覆盖本机数据和打卡身份？请仅恢复自己的备份。")) {
      state = x;
      render();
      save();
    }
  } catch {
    state = old;
    render();
    alert("无法恢复，请检查备份");
  }
}
render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
