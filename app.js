import {
  catalog,
  matchItem,
  searchItems,
  latestItems,
  effectTags,
} from "./skills.js";
import { Arena, buildStats, skills, silhouette, measureShape } from "./game.js";
import { initTeams, showReport } from "./teams.js?v=7";
import { seriesResult } from "./team-data.js?v=5";
import { api, online, refresh } from "./online.js?v=7";
const $ = (id) => document.getElementById(id);
function describe({ ratio, compactness }) {
  return (
    "长短轴比 " +
    ratio.toFixed(2) +
    " ∶ 1 · 紧凑度 " +
    Math.round(compactness * 100) +
    "%"
  );
}
async function fromPhoto(item) {
  const img = new Image();
  img.src = item.image;
  await img.decode();
  const geometry = measureShape(silhouette(img));
  const identity =
    (item.identity !== "unknown" && item.identity) ||
    matchItem(item.analysis?.object_name) ||
    matchItem(item.name);
  const skill = skills[identity] ? identity : "unknown";
  return { ...item, identity: skill, geometry, ...buildStats(skill, geometry) };
}
const samples = await Promise.all(
  [
    ["tissue", "纸巾包", "纸质，柔软"],
    ["bottle", "水瓶", "透明塑料，细长"],
    ["tin", "清凉粉罐", "金属，块状"],
    ["mouse", "鼠标", "塑料，电子设备"],
  ].map(([id, name, features]) =>
    fromPhoto({
      id,
      name,
      features,
      image: "./assets/" + id + ".png",
      sample: true,
    }),
  ),
);
const starters = [
  samples[0],
  samples[3],
  samples[1],
  samples[2],
  samples[3],
  samples[0],
];
const startingSkills = [
  null,
  null,
  skills["救援直升机"],
  null,
  skills["足球"],
  skills["篮球"],
];
const slots = [...starters];
let library = [...samples],
  selected = library[0],
  stream,
  photo,
  pending,
  busy = false;
let db;
const database = new Promise((resolve, reject) => {
  const req = indexedDB.open("spin-battle-library", 1);
  req.onupgradeneeded = () =>
    req.result.createObjectStore("items", { keyPath: "id" });
  req.onsuccess = () => {
    db = req.result;
    resolve(db);
  };
  req.onerror = () => reject(req.error);
});
async function store(item) {
  const db = await database;
  return new Promise((resolve, reject) => {
    const tx = db.transaction("items", "readwrite");
    tx.objectStore("items").put(item);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}
function text(tag, value, className) {
  const e = document.createElement(tag);
  e.textContent = value;
  if (className) e.className = className;
  return e;
}
function renderLibrary() {
  const root = $("library");
  root.replaceChildren();
  for (const item of library) {
    const button = document.createElement("button");
    button.className = "object" + (selected.id === item.id ? " selected" : "");
    button.setAttribute("aria-pressed", selected.id === item.id);
    const img = new Image();
    img.src = item.image;
    img.alt = item.name;
    button.append(img, text("span", item.name));
    button.onclick = () => {
      selected = item;
      renderLibrary();
    };
    root.append(button);
  }
  const root2 = $("detail");
  root2.replaceChildren();
  const title = text("div", "", "detail-title");
  title.append(text("h3", selected.name));
  root2.append(title);
  ["攻击", "防御", "机动", "续航"].forEach((label, i) => {
    const row = text("div", "", "stat");
    const meter = document.createElement("meter");
    meter.min = 0;
    meter.max = 50;
    meter.value = selected.stats[i];
    row.append(text("span", label), meter, text("span", selected.stats[i]));
    root2.append(row);
  });
  root2.append(text("p", skillText(selected.skill), "skill-note"));
  if (!selected.sample) {
    const png = text("button", "保存透明图", "mini");
    png.onclick = () => {
      const link = document.createElement("a");
      link.href = selected.image;
      link.download = selected.name + ".png";
      link.click();
    };
    root2.append(png);
    const remove = text("button", "移除自制物品", "mini");
    remove.onclick = async () => {
      try {
        const db = await database;
        const removing = selected.id;
        await new Promise((resolve, reject) => {
          const tx = db.transaction("items", "readwrite");
          tx.objectStore("items").delete(removing);
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
        library = library.filter((x) => x.id !== removing);
        selected = library[0];
        if (slots.some((x) => x.id === removing)) {
          slots.forEach((x, i) => {
            if (x.id !== removing) return;
            teamInfo[i % 2] = null;
            slots[i] = starters[i];
            trials[i] = startingSkills[i];
          });
          syncSlots();
        }
        renderLibrary();
      } catch {
        alert("无法删除，请重试");
      }
    };
    root2.append(remove);
  }
}
// Trials only affect the arena. Never write them back to the photo library.
const trials = [...startingSkills];
const teamInfo = [null, null];
let series = null;
function getSide(team) {
  const members = [team, team + 2, team + 4].map((i) => {
    const item = slots[i];
    return trials[i]
      ? { ...item, ...buildStats(trials[i].id, item.geometry) }
      : item;
  });
  return {
    name: teamInfo[team]?.name || side(team) + "方小队",
    code: teamInfo[team]?.code,
    members,
  };
}
function applySide(team, snapshot) {
  snapshot.members.forEach((member, j) => {
    const i = team + 2 * j;
    const original = library.find((item) => item.id === member.id);
    slots[i] = original || member;
    trials[i] =
      original && original.skill !== member.skill ? skills[member.skill] : null;
  });
  teamInfo[team] = { name: snapshot.name, code: snapshot.code };
  syncSlots();
}
const side = (i) => (i % 2 ? "橙" : "蓝");
const number = (i) => 1 + Math.floor(i / 2);
function assignSlot(i, item) {
  teamInfo[i % 2] = null;
  slots[i] = item;
  trials[i] = null;
  syncSlots();
}
function slotButton(label, title, handler) {
  const button = text("button", label);
  button.title = title;
  button.setAttribute("aria-label", title);
  button.onclick = handler;
  return button;
}
function drawRoster(lineup) {
  const previous = $("trial-team").value;
  $("trial-team").replaceChildren();
  for (let team = 0; team < 2; team++) {
    const list = $("rows" + team);
    list.replaceChildren();
    for (let i = team; i < 6; i += 2) {
      const item = lineup[i],
        id = side(i) + number(i);
      $("trial-team").add(new Option(id + " " + item.name, i));
      const row = text("div", "", "roster-row");
      row.id = "row" + i;
      const img = new Image();
      img.src = item.image;
      img.alt = "";
      const name = text("b", id + " " + item.name, "roster-name");
      name.title = name.textContent;
      const stats = text("div", "", "unit-stats");
      const amount = text("span", "100%");
      amount.id = "energy" + i;
      const bar = document.createElement("progress");
      bar.max = 100;
      bar.value = 100;
      bar.id = "bar" + i;
      bar.setAttribute("aria-label", id + "能量");
      const line = text("div", "", "unit-line");
      line.append(name, amount);
      const cooldown = text("span", "", "cooldown");
      cooldown.id = "skill" + i;
      const trial = slotButton("换技", "为" + id + "试用技能", () => {
        $("trial-team").value = String(i);
        openBook(false);
      });
      const actions = text("div", "", "unit-edit");
      actions.append(trial);
      stats.append(line, bar, cooldown);
      row.append(img, stats, actions);
      list.append(row);
    }
  }
  if (slots[Number(previous)]) $("trial-team").value = previous;
  if ($("trial-team").selectedIndex < 0) $("trial-team").selectedIndex = 0;
}
function syncSlots() {
  $("overlay").classList.remove("finished");
  const teams = series?.teams || [getSide(0), getSide(1)];
  teams.forEach((t, i) => {
    const label = $("team" + i);
    label.textContent =
      series || teamInfo[i] ? side(i) + " · " + t.name : side(i) + "方";
    label.title = label.textContent;
  });
  const lineup = slots.map((_, i) => ({
    ...teams[i % 2].members[Math.floor(i / 2)],
    slot: i,
    team: i % 2,
    number: number(i),
  }));
  drawRoster(lineup);
  arena.load(lineup);
  $("overlay").hidden = false;
  $("overlay").querySelector("strong").textContent = "";
  $("overlay").querySelector("span").textContent = "";
  $("start").textContent = series ? "准备中…" : "开始对决";
}
const arena = new Arena($("arena"), (state) => {
  const playing = state.mode === "playing",
    paused = state.mode === "paused";
  $("arena-panel").dataset.mode = state.mode;
  $("pause").disabled = !playing && !paused;
  $("start").disabled = !state.prepared;
  $("assign").inert = playing || !!series;
  $("assign").classList.toggle("locked", playing);
  $("pause").textContent = paused ? "继续" : "暂停";
  $("timer").textContent = Math.max(0, 45 - state.time).toFixed(1) + "s";
  $("match-status").textContent = playing
    ? "队友相撞回血 · 全队出局则落败"
    : paused
      ? "已暂停，调整阵容会重置对局"
      : state.mode === "finished"
        ? arena.winner
        : state.loadError ||
          (state.prepared ? "队友相撞各回 4 点能量" : "正在提取物品轮廓…");
  const totals = [0, 0],
    counts = [0, 0];
  for (const p of state.players) {
    const i = p.slot;
    totals[p.team] += Math.max(0, p.energy);
    if (p.energy > 0) counts[p.team]++;
    const row = $("row" + i);
    row.classList.toggle("out", p.energy <= 0);
    row.classList.toggle("recovering", p.healFlash > 0);
    const b = $("skill" + i),
      block = p.timers.jam || 0;
    const warming =
      skills[p.skill].recipe.includes("rewind") && p.history.length < 21;
    b.title = skillText(p.skill);
    b.textContent =
      skills[p.skill].name +
      (p.energy <= 0
        ? " · 出局"
        : block
          ? " · 封锁 " + block.toFixed(1)
          : p.cd > 0
            ? " · " + p.cd.toFixed(1) + "s"
            : playing && warming
              ? " · 记录中"
              : "");
    $("energy" + i).textContent =
      p.energy <= 0 ? "出局" : Math.ceil(p.energy) + "%";
    $("bar" + i).value = Math.max(0, p.energy);
  }
  for (let team = 0; team < 2; team++)
    $("sum" + team).textContent =
      counts[team] + " / 3 存活 · " + Math.round(totals[team]) + " 能量";
  $("log").textContent = state.events.join(" / ");
  if (state.mode === "finished") {
    $("overlay").classList.add("finished");
    $("overlay").hidden = false;
    $("overlay").querySelector("strong").textContent = arena.winner;
    $("overlay").querySelector("span").textContent =
      "全队剩余能量  " + totals[0].toFixed(1) + " : " + totals[1].toFixed(1);
    $("start").textContent = "再战一局";
  }
  if (series) updateSeries(state, totals);
});
for (const i of [0, 2, 4, 1, 3, 5]) {
  const id = side(i) + number(i);
  const btn = slotButton(id, "用所选物品替换" + id, () =>
    assignSlot(i, selected),
  );
  btn.id = "assign" + i;
  $("assign").append(btn);
}
renderLibrary();
syncSlots();
$("demo").onclick = () => {
  teamInfo.fill(null);
  slots.splice(0, slots.length, ...starters);
  trials.splice(0, trials.length, ...startingSkills);
  syncSlots();
};
$("start").onclick = () => {
  if (series) {
    if (series.done) showReport(series);
    return;
  }
  if (arena.mode === "finished") syncSlots();
  if ($("start").disabled) return;
  $("overlay").hidden = true;
  arena.start();
};
$("pause").onclick = () => arena.toggle();
$("reset").onclick = syncSlots;
window.addEventListener("keydown", (e) => {
  if (
    $("teams").open ||
    $("report").open ||
    $("maker").open ||
    $("instructions").open ||
    $("codex-book").open ||
    /TEXTAREA|SELECT/.test(e.target.tagName) ||
    e.repeat ||
    e.altKey ||
    e.metaKey ||
    e.ctrlKey
  )
    return;
  if (e.code === "Space") {
    if (["playing", "paused"].includes(arena.mode)) {
      e.preventDefault();
      arena.toggle();
    }
  }
});
$("help").onclick = () => {
  if (arena.mode === "playing") arena.toggle();
  $("instructions").showModal();
};
$("help-close").onclick = () => $("instructions").close();
let cameraRequest = 0;
function stopCamera() {
  cameraRequest++;
  $("flip").hidden = true;
  $("video").srcObject = null;
  $("camera").disabled = busy;
  $("save").hidden = !pending;
  document.getElementById("video").hidden = true;
  $("photo").hidden = !photo;
  document.getElementById("capture-hint").hidden = !!photo;
  document.getElementById("generate").disabled = busy || !photo;
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  $("snap").disabled = true;
}
let transparent = false;
function setPhoto(value, alpha = false) {
  maskTask = null;
  transparent = alpha;
  if (pending) document.getElementById("object-name").value = "";
  photo = value;
  pending = null;
  $("photo").src = value;
  $("photo").hidden = false;
  $("video").hidden = true;
  $("capture-hint").hidden = true;
  $("generate").disabled = false;
  $("save").hidden = true;
  $("make-result").replaceChildren();
  $("binding").hidden = true;
  $("make-status").textContent = "";
}
let makerSession = 0, maskTask;
function requireMaker(session) {
  if (session !== makerSession || !online() || !$("maker").open)
    throw Error("连接中断，请重新联机后制作。");
}
function syncMaker() {
  const host = online();
  $("new").disabled = !host || busy;
  $("new").title = host ? "拍照或选择图片" : "连接游戏主机后可制作";
  $("object-name").placeholder = host?.ai ? "留空自动识别" : "输入物品名匹配技能";
  $("online-description").textContent = host?.ai
    ? "制作时会上传图片到游戏主机抠图。名字留空时，图片还会发给 DeepSeek 识别。"
    : "制作时会上传图片到游戏主机抠图，请填写物品名。";
  if (!host && !busy && $("maker").open) {
    makerSession++;
    stopCamera();
    $("codex-book").close();
    $("maker").close();
    $("make-status").textContent = "照片已保留，联机后可再试。";
  }
}
window.addEventListener("hostchange", syncMaker);
syncMaker();
$("new").onclick = () => {
  if (!online() || busy || series) return;
  makerSession++;
  if (arena.mode === "playing") arena.toggle();
  $("maker").showModal();
};
$("close").onclick = () => $("maker").close();
$("maker").addEventListener("close", stopCamera);
$("maker").addEventListener("cancel", (e) => {
  if (busy) e.preventDefault();
});
async function openCamera(deviceId) {
  stopCamera();
  const requestId = cameraRequest;
  $("camera").disabled = true;
  $("generate").disabled = true;
  $("save").hidden = true;
  $("make-status").textContent = "正在打开摄像头…";
  try {
    const next = await navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 1280 },
        height: { ideal: 960 },
        ...(deviceId
          ? { deviceId: { exact: deviceId } }
          : { facingMode: { ideal: "environment" } }),
      },
      audio: false,
    });
    if (requestId !== cameraRequest || !$("maker").open) {
      next.getTracks().forEach((t) => t.stop());
      return;
    }
    stream = next;
    $("video").srcObject = stream;
    $("video").hidden = false;
    $("photo").hidden = true;
    $("capture-hint").hidden = true;
    await $("video").play();
    if (requestId !== cameraRequest) return;
    $("snap").disabled = false;
    $("make-status").textContent = "让物品完整入镜，手离开后拍照";
    const inputs = (
      await navigator.mediaDevices.enumerateDevices().catch(() => [])
    ).filter((d) => d.kind === "videoinput");
    if (requestId !== cameraRequest || inputs.length < 2) return;
    const active = next.getVideoTracks()[0].getSettings().deviceId;
    const index = inputs.findIndex((d) => d.deviceId === active);
    $("flip").onclick = () =>
      openCamera(inputs[(index + 1) % inputs.length].deviceId);
    $("flip").hidden = false;
  } catch {
    if (requestId !== cameraRequest) return;
    stopCamera();
    $("make-status").textContent = "无法打开摄像头，请允许权限或上传图片。";
  }
}
$("camera").onclick = () => openCamera();
$("snap").onclick = () => {
  const v = $("video");
  if (!v.videoWidth || !online() || busy) return;
  const c = document.createElement("canvas");
  const scale = Math.min(1, 1600 / Math.max(v.videoWidth, v.videoHeight));
  c.width = Math.round(v.videoWidth * scale);
  c.height = Math.round(v.videoHeight * scale);
  c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
  setPhoto(c.toDataURL("image/jpeg", 0.88));

  stopCamera();
};
$("upload").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f || busy || !online()) return;
  const selection = makerSession;
  if (f.size > 15 * 1024 * 1024) {
    $("make-status").textContent = "请选择小于 15 MB 的图片";
    return;
  }
  try {
    const bmp = await createImageBitmap(f);
    if (selection !== makerSession || !$("maker").open || busy) {
      bmp.close();
      return;
    }
    const c = document.createElement("canvas"),
      scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    c.width = Math.round(bmp.width * scale);
    c.height = Math.round(bmp.height * scale);
    const ctx = c.getContext("2d");
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close();
    let alpha = false;
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    for (let i = 3; i < data.length; i += 4)
      if (data[i] < 240) {
        alpha = true;
        break;
      }
    setPhoto(c.toDataURL(alpha ? "image/png" : "image/jpeg", 0.88), alpha);
    stopCamera();
  } catch {
    $("make-status").textContent = "无法读取图片，请换一张图片。";
  }
};
$("make-form").onsubmit = async (e) => {
  e.preventDefault();
  if (busy || !photo || !online() || !$("maker").open) return;
  const session = makerSession;
  busy = true;
  pending = null;
  $("make-result").replaceChildren();
  $("binding").hidden = true;
  $("save").hidden = true;
  for (const id of [
    "generate",
    "camera",
    "snap",
    "upload",
    "close",
    "object-name",
  ])
    $(id).disabled = true;
  $("make-status").textContent = "正在检查联机状态…";
  try {
    await refresh();
    requireMaker(session);
    let name = $("object-name").value.trim();
    const preview = await uploadPreview();
    requireMaker(session);
    $("make-status").textContent = "正在联机制作…";
    const image = transparent
      ? await cropTransparent(photo)
      : await maskedCutout(preview, session);
    if (!image?.startsWith("data:image/png;base64,"))
      throw Error("抠图失败，请重试。");
    requireMaker(session);
    if (!name && online().ai) {
      $("make-status").textContent = "正在识别物品…";
      const { result } = await api("analyze", { image: preview });
      if (result?.status !== "ok" || !result.object_name?.trim())
        throw Error("未识别到单件物品，请换张图片或填写物品名。");
      name = result.object_name.trim().slice(0, 20);
    }
    const notice = name ? "" : "抠图已完成，请填写物品名或选择技能。";
    name ||= "神秘物品";
    const features = "自定义物品";
    requireMaker(session);
    const item = await fromPhoto({
      id: crypto.randomUUID(),
      name,
      features,
      image,
      created_at: new Date().toISOString(),
    });
    requireMaker(session);
    pending = item;
    if (!document.getElementById("object-name").value.trim())
      document.getElementById("object-name").value = name;
    const img = new Image();
    img.src = pending.image;
    img.alt = "抠图后的物品";
    $("make-result").append(
      img,
      text("p", summary(name)),
      text("p", describe(pending.geometry), "muted"),
    );
    showBinding();
    $("save").hidden = false;
    $("make-status").textContent =
      notice || "制作完成！可调整名字，或从图鉴选择技能。";
  } catch (error) {
    $("make-status").textContent = (error.message || "制作失败，请重试。") +
      (maskTask ? " 已保留抠图进度，可再次点击制作。" : "");
  } finally {
    busy = false;
    syncMaker();
    for (const id of ["generate", "camera", "upload", "close", "object-name"])
      $(id).disabled = false;
  }
};
async function uploadPreview() {
  const img = $("photo");
  await img.decode();
  const c = document.createElement("canvas");
  const slow = online()?.apiBase.endsWith(".lhr.life");
  const scale = Math.min(
    1,
    (slow ? 320 : 960) / Math.max(img.naturalWidth, img.naturalHeight),
  );
  c.width = Math.max(1, Math.round(img.naturalWidth * scale));
  c.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", slow ? 0.6 : 0.86);
}
async function maskedCutout(preview, session) {
  const host = online();
  if (maskTask?.image) return maskTask.image;
  if (!maskTask || maskTask.host !== host.session || maskTask.until <= Date.now()) {
    const { job } = await api("mask", { image: preview });
    if (!/^[0-9a-f-]{36}$/.test(job)) throw Error("没有取得抠图任务，请重试。");
    maskTask = { host: host.session, job, until: Date.now() + 285000 };
  }
  const task = maskTask;
  $("make-status").textContent = "照片已送达，正在提取物品轮廓…";
  while (Date.now() < task.until) {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    let mask;
    try {
      ({ mask } = await api("jobs/" + task.job, null, (message) => {
        $("make-status").textContent = message + "，抠图任务已保留。";
      }));
    } catch (error) {
      if (!error.retry) maskTask = null;
      throw error;
    }
    requireMaker(session);
    $("make-status").textContent = "正在提取物品轮廓…";
    if (!mask) continue;
    if (!mask.startsWith("data:image/png;base64,")) throw Error("轮廓读取失败");
    const matte = new Image();
    matte.src = mask;
    await matte.decode();
    task.image = await cropTransparent(photo, matte);
    return task.image;
  }
  maskTask = null;
  throw Error("抠图超时，请稍后重试。");
}
async function cropTransparent(src, matte) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext("2d");
  if (!transparent && !matte) throw Error("未获得抠图结果。");
  if (matte) {
    ctx.drawImage(matte, 0, 0, c.width, c.height);
    const pixels = ctx.getImageData(0, 0, c.width, c.height);
    for (let i = 0; i < pixels.data.length; i += 4)
      pixels.data[i + 3] = pixels.data[i];
    ctx.putImageData(pixels, 0, 0);
    ctx.globalCompositeOperation = "source-in";
  }
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width,
    y0 = c.height,
    x1 = 0,
    y1 = 0;
  for (let y = 0; y < c.height; y++)
    for (let x = 0; x < c.width; x++)
      if (data[(y * c.width + x) * 4 + 3] > 20) {
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x);
        y1 = Math.max(y1, y);
      }
  if (x1 < x0 || y1 < y0) throw new Error("图片没有可见内容");
  const out = document.createElement("canvas");
  const scale = Math.min(1, 768 / Math.max(x1 - x0 + 1, y1 - y0 + 1));
  out.width = Math.round((x1 - x0 + 1) * scale);
  out.height = Math.round((y1 - y0 + 1) * scale);
  out
    .getContext("2d")
    .drawImage(
      c,
      x0,
      y0,
      x1 - x0 + 1,
      y1 - y0 + 1,
      0,
      0,
      out.width,
      out.height,
    );
  return out.toDataURL("image/png");
}
$("save").onclick = async () => {
  if (!pending || busy || !online()) return;
  $("save").disabled = true;
  try {
    const nextName = $("object-name").value.trim() || pending.name;
    pending.name = nextName;
    await store(pending);
    library.unshift(pending);
    selected = pending;
    pending = null;
    renderLibrary();
    document.getElementById("library").scrollTop = 0;
    document.getElementById("make-form").reset();
    photo = null;
    maskTask = null;
    document.getElementById("photo").hidden = true;
    document.getElementById("capture-hint").hidden = false;
    document.getElementById("make-result").replaceChildren();
    $("binding").hidden = true;
    $("make-status").textContent = "";
    document.getElementById("generate").disabled = true;
    document.getElementById("save").hidden = true;
    $("maker").close();
  } catch {
    $("make-status").textContent =
      "浏览器保存失败，请检查存储空间或退出隐私模式后重试。";
  } finally {
    $("save").disabled = false;
  }
};
database
  .then((db) => {
    const tx = db.transaction("items");
    const r = tx.objectStore("items").getAll();
    r.onsuccess = async () => {
      const items = await Promise.allSettled(
        r.result
          .filter((x) => x.id && x.image)
          .map((x) =>
            fromPhoto({
              id: x.id,
              name: x.name,
              features: x.features,
              identity: x.identity,
              image: x.image,
              analysis: x.analysis,
              created_at: x.created_at,
            }),
          ),
      );
      for (const item of items)
        if (item.status === "fulfilled") library.push(item.value);
      renderLibrary();
    };
  })
  .catch(
    () =>
      ($("log").textContent = "此浏览器不支持保存自制物品，内置样例仍可试玩。"),
  );
function summary(name) {
  return (
    name +
    " · " +
    skills[pending.skill].name +
    " · 攻 / 防 / 机动 / 续航 " +
    pending.stats.join(" / ")
  );
}
function skillText(id) {
  const s = skills[id];
  return s.name + " · " + s.cooldown + " 秒冷却。" + s.description;
}
function showBinding() {
  const id = pending.identity;
  $("binding").hidden = false;
  $("bound-item").textContent =
    id === "unknown" ? "未匹配到物品" : "对应物品 · " + id;
  $("choose").textContent = id === "unknown" ? "选择相近物品" : "更正物品";
  $("binding-info").textContent = skillText(id);
  $("make-result").querySelector("p").textContent = summary(
    $("object-name").value.trim() || pending.name,
  );
}
let choosing = false;
for (const group of new Set(catalog.map((s) => s.category)))
  $("category").add(new Option(group, group));
for (const tag of effectTags) $("effect").add(new Option(tag, tag));
let bookPage = 0;
const pageSize = 40;
let visibleSkills = [];
function populate(page = 0) {
  const group = $("category").value;
  const recent = $("latest-only").checked;
  const teamOnly = $("team-only").checked;
  const list = searchItems($("query").value, $("effect").value).filter(
    (s) =>
      (!group || s.category === group) &&
      (!recent || latestItems.has(s.id)) &&
      (!teamOnly || s.teamSkill),
  );
  visibleSkills = list;
  $("random-trial").disabled = !list.length;
  $("book-count").textContent =
    list.length + " / " + catalog.length + " 件物品";
  const root = $("entries");
  root.replaceChildren();
  root.scrollTop = 0;
  if (!list.length)
    root.append(text("p", "没有找到，试试更短的名称或减少筛选条件。", "muted"));
  const pages = Math.ceil(list.length / pageSize);
  bookPage = Math.max(0, Math.min(page, pages - 1));
  $("book-pages").hidden = pages <= 1;
  $("prev-page").disabled = bookPage === 0;
  $("next-page").disabled = bookPage >= pages - 1;
  const jump = $("page-jump");
  if (jump.options.length !== pages) {
    jump.replaceChildren();
    for (let i = 0; i < pages; i++) jump.add(new Option(i + 1, i));
  }
  jump.selectedIndex = pages ? bookPage : -1;
  $("page-label").textContent = "/ " + pages + " 页";
  const team = Number($("trial-team").value);
  $("trial-tools").hidden = choosing;
  $("undo-trial").disabled = !trials[team];
  for (const s of list.slice(bookPage * pageSize, (bookPage + 1) * pageSize)) {
    const row = document.createElement("button");
    row.append(
      text("span", s.category + " · " + s.cooldown + " 秒冷却"),
      text("strong", s.id),
      text("b", s.name),
      ...(s.teamSkill ? [text("em", "团队", "team-tag")] : []),
      text("p", s.description),
    );
    if (choosing)
      row.onclick = () => {
        if (!pending) return;
        const field = $("object-name");
        if (
          !field.value.trim() ||
          field.value === pending.analysis?.object_name ||
          field.value === pending.identity ||
          field.value === "神秘物品"
        )
          field.value = s.id;
        pending.identity = s.id;
        pending.manual = true;
        Object.assign(pending, buildStats(s.id, pending.geometry));
        showBinding();
        $("codex-book").close();
      };
    else {
      row.setAttribute("aria-pressed", trials[team]?.id === s.id);
      row.onclick = () => applyTrial(s);
    }
    root.append(row);
  }
}
function applyTrial(s) {
  teamInfo[Number($("trial-team").value) % 2] = null;
  trials[Number($("trial-team").value)] = s;
  syncSlots();
  $("codex-book").close();
}
$("trial-team").onchange = () => populate(bookPage);
$("random-trial").onclick = () => {
  if (!visibleSkills.length || choosing) return;
  const current = trials[Number($("trial-team").value)];
  const choices =
    visibleSkills.length > 1
      ? visibleSkills.filter((s) => s !== current)
      : visibleSkills;
  applyTrial(choices[Math.floor(Math.random() * choices.length)]);
};
$("undo-trial").onclick = () => applyTrial(null);
$("prev-page").onclick = () => populate(bookPage - 1);
$("next-page").onclick = () => populate(bookPage + 1);
$("page-jump").onchange = () => populate(Number($("page-jump").value));
function openBook(pick) {
  if (arena.mode === "playing") arena.toggle();
  choosing = pick;
  $("book-title").textContent = pick ? "选择对应物品" : "技能图鉴";
  $("book-hint").textContent = pick
    ? "点选物品应用技能，保留当前照片和轮廓。"
    : "选择队员再试用，保留照片和轮廓。试用会重置对局。可按集火、传球或队友回血筛选。";
  $("query").value = "";
  $("category").value = "";
  $("effect").value = "";
  $("latest-only").checked = $("team-only").checked = false;
  populate();
  $("codex-book").showModal();
  $("query").focus({ preventScroll: true });
}
$("browse").onclick = () => openBook(false);
$("choose").onclick = () => openBook(true);
$("book-close").onclick = () => $("codex-book").close();
$("query").oninput = () => populate();
for (const id of ["category", "effect", "latest-only", "team-only"])
  $(id).onchange = () => populate();
$("object-name").oninput = () => {
  if (!pending) return;
  if (!pending.analysis && !pending.manual) {
    pending.identity = matchItem($("object-name").value) || "unknown";
    Object.assign(pending, buildStats(pending.identity, pending.geometry));
  }
  showBinding();
};
window.addEventListener("pagehide", stopCamera);

function setChallengeMode(active) {
  document.body.classList.toggle("in-series", active);
  $("leave-match").hidden = !active;
  $("reset").hidden = active;
  $("browse").disabled = active;
  document.querySelector("aside").inert = active;
  $("show-report").hidden = true;
}
function startChallenge(teams, limit) {
  clearTimeout(series?.timer);
  $("report").close();
  series = { teams, limit, rounds: [], done: false, opening: true };
  setChallengeMode(true);
  syncSlots();
  $("arena-panel").scrollIntoView({ block: "nearest" });
}
function exitChallenge() {
  clearTimeout(series?.timer);
  series = null;
  $("report").close();
  setChallengeMode(false);
  syncSlots();
}
function updateSeries(state, totals) {
  const game = series;
  const round = game.rounds.length + 1;
  const score = seriesResult(game.rounds, game.limit).scores.join(" : ");
  $("match-status").textContent =
    state.loadError ||
    "第 " +
      Math.min(round, game.limit) +
      " 局 · " +
      score +
      " · " +
      (state.mode === "paused" ? "已暂停" : "自动对战");
  if (!state.events.length)
    $("log").textContent = "双方自动施放技能，阵容已锁定。";
  if (state.mode === "ready") {
    $("start").disabled = true;
    if (game.opening && state.prepared) {
      game.opening = false;
      // Arena can finish loading synchronously or after the last image decodes.
      queueMicrotask(() => {
        if (series !== game || arena.mode !== "ready") return;
        $("overlay").hidden = true;
        arena.start();
      });
    }
  }
  if (state.mode !== "finished" || game.last === state.players) return;
  game.last = state.players;
  const winner =
    Math.abs(totals[0] - totals[1]) < 0.00001
      ? null
      : Number(totals[1] > totals[0]);
  game.rounds.push({
    winner,
    totals,
    time: state.time,
    players: state.players.map((p) => ({
      name: p.name,
      team: p.team,
      energy: p.energy,
      casts: p.casts,
      skill: p.skill,
    })),
  });
  const result = seriesResult(game.rounds, game.limit);
  game.done = result.done;
  $("match-status").textContent = "挑战比分 · " + result.scores.join(" : ");
  if (game.done) {
    $("overlay").querySelector("strong").textContent =
      result.winner === null
        ? "挑战平局"
        : result.winner === 0
          ? "挑战成功"
          : "挑战失败";
    $("overlay").querySelector("span").textContent =
      "最终比分 " + result.scores.join(" : ");
    $("start").textContent = "查看战报";
    $("show-report").hidden = false;
    showReport(game);
  } else {
    $("start").disabled = true;
    $("start").textContent = "下一局即将开始";
    game.timer = setTimeout(() => {
      if (series !== game) return;
      game.opening = true;
      syncSlots();
    }, 1800);
  }
}
$("show-report").onclick = () => showReport(series);
$("rematch").onclick = () => startChallenge(series.teams, series.limit);
initTeams({
  getSide,
  library: () => library,
  applySide,
  challenge: startChallenge,
  finishGame: exitChallenge,
  pauseGame: () => {
    if (arena.mode === "playing") arena.toggle();
  },
  isChallenging: () => !!series,
});
