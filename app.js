import {
  catalog,
  matchItem,
  searchItems,
  latestItems,
  effectTags,
} from "./skills.js";
import { Arena, buildStats, skills, silhouette, measureShape } from "./game.js";
import { initTeams, showReport } from "./teams.js?v=5";
import { seriesResult } from "./team-data.js?v=5";
import { api, online } from "./online.js?v=5";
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
let previewSpeed = matchMedia("(prefers-reduced-motion: reduce)").matches
  ? 0
  : 15;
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
function download(data, name, type = "application/json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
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
    button.append(
      img,
      text("span", item.name),
      text("small", skills[item.skill].name),
    );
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
  const exportBtn = text("button", "导出", "mini");
  exportBtn.onclick = () =>
    download(JSON.stringify(selected, null, 2), `${selected.name}.json`);
  title.append(exportBtn);
  root2.append(title);
  const preview = text("div", "", "preview"),
    spinImg = new Image(),
    slider = document.createElement("input"),
    label = document.createElement("label");
  spinImg.src = selected.image;
  spinImg.alt = selected.name + " 旋转预览";
  slider.type = "range";
  slider.min = 0;
  slider.max = 180;
  slider.step = 5;
  slider.value = previewSpeed;
  slider.id = "previewSpeed";
  label.htmlFor = slider.id;
  slider.oninput = () => {
    previewSpeed = Number(slider.value);
    label.textContent = previewSpeed + " 转/分";
    spinImg.style.animationDuration = 60 / (previewSpeed || 1) + "s";
    spinImg.style.animationPlayState = previewSpeed ? "running" : "paused";
  };
  slider.oninput();
  preview.append(spinImg, slider, label);
  root2.append(preview);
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
  root2.append(
    text(
      "p",
      (selected.identity === "unknown"
        ? "未收录"
        : "对应物品 · " + selected.identity) +
        " ｜ " +
        (selected.features || "自制物品"),
      "muted small",
    ),
  );
  root2.append(text("p", describe(selected.geometry), "muted small"));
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
const keys = ["Q", "P", "W", "O", "E", "I"];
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
      const name = text(
        "b",
        id +
          " " +
          item.name +
          (item.skill !== "unknown" && item.skill !== item.name
            ? " · " + item.skill
            : ""),
        "roster-name",
      );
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
      const btn = text("button", "", "cast-btn");
      btn.id = "skill" + i;
      btn.onclick = () => useSlot(i);
      const trial = slotButton("换技", "为" + id + "试用技能", () => {
        $("trial-team").value = String(i);
        openBook(false);
      });
      const replace = slotButton("换人", "用物品库所选物品替换" + id, () =>
        assignSlot(i, selected),
      );
      const actions = text("div", "", "unit-edit");
      actions.append(replace, trial);
      stats.append(line, bar, btn);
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
  $("overlay").querySelector("strong").textContent = "3 对 3";
  $("overlay").querySelector("span").textContent = "队友相撞回血";
  $("start").textContent = series ? "准备中…" : "开始对决";
}
function useSlot(i) {
  if (series) return;
  const index = arena.players.findIndex((p) => p.slot === i);
  if (index >= 0) arena.skill(index);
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
          (state.prepared ? "3 对 3 · 队友相撞各回 4 点" : "正在提取物品轮廓…");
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
    b.disabled =
      !!series || !playing || p.energy <= 0 || p.cd > 0 || block > 0 || warming;
    b.title = skillText(p.skill);
    b.textContent =
      (series ? "" : keys[i] + " · ") +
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
  $("log").textContent =
    state.events.join(" / ") || "点换人替换指定队员，点换技试用图鉴里的技能。";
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
$("auto").onchange = (e) => (arena.auto = e.target.checked);
$("motion").checked = arena.lowMotion;
$("motion").onchange = (e) => (arena.lowMotion = e.target.checked);
$("outline").onchange = (e) => (arena.showOutline = e.target.checked);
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
  const pos = keys.findIndex((k) => e.code === "Key" + k);
  if (pos >= 0) useSlot(pos);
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
  $("trace").hidden = !photo;
  $("trace-tools").hidden = !photo || transparent;
  document.getElementById("capture-hint").hidden = !!photo;
  document.getElementById("generate").disabled = busy || !photo;
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  $("snap").disabled = true;
}
let transparent = false;
const trace = $("trace"),
  points = [];
function tracePath(ctx) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.closePath();
}
function redraw() {
  const img = $("photo");
  if (!img.naturalWidth || !photo) return;
  trace.width = img.naturalWidth;
  trace.height = img.naturalHeight;
  const ctx = trace.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const unit = trace.width / Math.max(trace.clientWidth, 1);
  if (points.length) {
    tracePath(ctx);
    ctx.fillStyle = "#3ab6ff40";
    ctx.fill();
    ctx.strokeStyle = "#124a87";
    ctx.lineWidth = 4 * unit;
    ctx.stroke();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2 * unit;
    ctx.stroke();
    for (const [x, y] of points) {
      ctx.beginPath();
      ctx.arc(x, y, 3 * unit, 0, Math.PI * 2);
      ctx.fillStyle = "#1764b4";
      ctx.fill();
      ctx.stroke();
    }
  }
  $("point-count").textContent = points.length + " 个点 · 至少 3 个";
  $("undo-point").disabled = $("clear-points").disabled = !points.length;
  pending = null;
  $("save").hidden = $("binding").hidden = true;
  $("make-result").replaceChildren();
  $("make-status").textContent = $("online-mode").checked
    ? "点击制作陀螺，自动处理照片。"
    : transparent
      ? "透明图已就绪"
      : points.length < 3
        ? "沿物品边缘依次点击描边"
        : "继续加点，或点击制作陀螺预览效果";
}
trace.onclick = (e) => {
  if (busy || transparent || !photo) return;
  const rect = trace.getBoundingClientRect();
  points.push([
    ((e.clientX - rect.left) * trace.width) / rect.width,
    ((e.clientY - rect.top) * trace.height) / rect.height,
  ]);
  redraw();
};
$("online-mode").onchange = () => {
  if (photo && !pending) redraw();
};
$("undo-point").onclick = () => {
  if (!busy) {
    points.pop();
    redraw();
  }
};
$("clear-points").onclick = () => {
  if (!busy) {
    points.length = 0;
    redraw();
  }
};
function setPhoto(value, alpha = false) {
  transparent = alpha;
  points.length = 0;
  $("photo").onload = redraw;
  if (pending) document.getElementById("object-name").value = "";
  photo = value;
  pending = null;
  $("photo").src = value;
  trace.hidden = false;
  $("trace-tools").hidden = transparent;
  $("video").hidden = true;
  $("capture-hint").hidden = true;
  $("generate").disabled = false;
  $("save").hidden = true;
  $("make-result").replaceChildren();
  $("binding").hidden = true;
  $("make-status").textContent = "图片已就绪";
}
$("new").onclick = () => {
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
    trace.hidden = $("trace-tools").hidden = true;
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
  if (!v.videoWidth) return;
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
  if (!f) return;
  if (f.size > 15 * 1024 * 1024) {
    $("make-status").textContent = "请选择小于 15 MB 的图片";
    return;
  }
  try {
    const bmp = await createImageBitmap(f);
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
  if (busy || !photo) return;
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
  $("make-status").textContent = "正在生成轮廓…";
  $("online-mode").disabled = true;
  try {
    const remote = $("online-mode").checked;
    if (!remote && !transparent && points.length < 3)
      throw new Error("请沿物品边缘至少点选三个位置。");
    let name = $("object-name").value.trim();
    let notice = "";
    let image;
    if (remote) {
      $("make-status").textContent = "正在联机制作，首次抠图需要加载模型…";
      const preview = await uploadPreview();
      const result = transparent
        ? await cropTransparent(photo)
        : await maskedCutout(preview);
      if (!result?.startsWith("data:image/png;base64,"))
        throw Error("抠图失败，可取消勾选并手动描边。");
      image = result;
      if (!name && online()?.ai) {
        try {
          const { result } = await api("analyze", { image: preview });
          if (result?.status === "ok")
            name = result.object_name.trim().slice(0, 20);
        } catch (e) {
          notice = e.message;
        }
      }
      if (!name)
        notice = (notice || "抠图已完成。") + " 请填入物品名或选择技能。";
    } else image = await cropTransparent(photo);
    name ||= "神秘物品";
    const features = "自定义物品";
    pending = await fromPhoto({
      id: crypto.randomUUID(),
      name,
      features,
      image,
      created_at: new Date().toISOString(),
    });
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
    $("make-status").textContent = error.message || "制作失败，请重试";
  } finally {
    busy = false;
    $("online-mode").disabled = !online();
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
async function maskedCutout(preview) {
  const { job } = await api("mask", { image: preview });
  if (!/^[0-9a-f-]{36}$/.test(job)) throw Error("没有取得抠图任务，请重试。");
  const until = Date.now() + 200000;
  $("make-status").textContent = "照片已送达，正在提取物品轮廓…";
  while (Date.now() < until) {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    const { mask } = await api("jobs/" + job);
    if (!mask) continue;
    if (!mask.startsWith("data:image/png;base64,")) throw Error("轮廓读取失败");
    const matte = new Image();
    matte.src = mask;
    await matte.decode();
    return cropTransparent(photo, matte);
  }
  throw Error("抠图超时，请稍后重试或手动描边。");
}
async function cropTransparent(src, matte) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext("2d");
  if (!transparent && !matte) {
    tracePath(ctx);
    ctx.clip();
  }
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
  if (!pending || busy) return;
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
    document.getElementById("photo").hidden = true;
    document.getElementById("capture-hint").hidden = false;
    document.getElementById("make-result").replaceChildren();
    $("binding").hidden = true;
    document.getElementById("make-status").textContent = "等待图片";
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
  $("auto").disabled = active;
  $("browse").disabled = active;
  document.querySelector("aside").inert = active;
  $("show-report").hidden = true;
}
function startChallenge(teams, limit) {
  clearTimeout(series?.timer);
  $("report").close();
  series = { teams, limit, rounds: [], done: false, opening: true };
  setChallengeMode(true);
  arena.auto = true;
  syncSlots();
  $("arena-panel").scrollIntoView({ block: "nearest" });
}
function exitChallenge() {
  clearTimeout(series?.timer);
  series = null;
  $("report").close();
  setChallengeMode(false);
  arena.auto = $("auto").checked;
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
