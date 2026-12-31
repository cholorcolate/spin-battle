import {
  validateTeam,
  encodeTeam,
  decodeTeam,
  seriesResult,
} from "./team-data.js?v=5";
import { skills, buildStats, measureShape, silhouette } from "./game.js";
import { api } from "./online.js?v=7";

function shortCode(value) {
  const raw = value.toUpperCase().replace(/[\s-]/g, "");
  return /^[A-HJ-NP-Z2-9]{8}$/.test(raw)
    ? raw.slice(0, 4) + "-" + raw.slice(4)
    : null;
}

const $ = (id) => document.getElementById(id);
const key = "spin-battle-saved-v1";
function readSaved() {
  try {
    const entries = JSON.parse(localStorage.getItem(key) || "[]");
    return entries.filter(
      (s) => typeof s.name === "string" && typeof s.code === "string",
    );
  } catch {
    return [];
  }
}
function el(tag, value, cls) {
  const node = document.createElement(tag);
  if (value != null) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
function action(label, fn) {
  const btn = el("button", label, "mini");
  btn.type = "button";
  btn.onclick = fn;
  return btn;
}
function link(code) {
  return new URL("./", location.href).href + "#challenge=" + code;
}
// Draw at exactly the arena's mask resolution. Only the shared copy is reduced.
async function compactTeam(snapshot) {
  const team = validateTeam(snapshot);
  const images = new Map();
  for (const member of team.members) {
    const src = member.image;
    if (!src.startsWith("data:")) continue;
    if (!images.has(src)) {
      const img = new Image();
      img.src = src;
      await img.decode();
      const { w, h, mask } = silhouette(img);
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      const pixels = ctx.getImageData(0, 0, w, h);
      for (let i = 0; i < mask.length; i++)
        pixels.data[4 * i + 3] = mask[i] ? 255 : 0;
      ctx.putImageData(pixels, 0, 0);
      let compact = c.toDataURL("image/webp", 0.65);
      if (compact.startsWith("data:image/png") && compact.length > 8192) {
        // Safari versions that cannot write WebP still keep the full silhouette.
        for (let i = 0; i < pixels.data.length; i += 4) {
          for (let j = 0; j < 3; j++) pixels.data[i + j] &= 224;
        }
        ctx.putImageData(pixels, 0, 0);
        compact = c.toDataURL("image/png");
      }
      images.set(src, compact.length < src.length ? compact : src);
    }
    member.image = images.get(src);
  }
  return JSON.stringify(validateTeam(team));
}
async function copy(value, status = "team-message") {
  const node = $(status);
  try {
    await navigator.clipboard.writeText(value);
    node.textContent = "已复制";
  } catch {
    const field = el("textarea");
    field.value = value;
    node.replaceChildren("请手动复制", field);
    field.select();
  }
}
function storage(code, value) {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("spin-battle-teams", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("teams");
    req.onerror = () =>
      reject(new Error("无法打开队伍存档，请检查浏览器设置。"));
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction("teams", value !== undefined ? "readwrite" : "readonly");
      const store = tx.objectStore("teams");
      const op = value === null ? store.delete(code)
        : value === undefined ? store.get(code) : store.put(value, code);
      tx.oncomplete = () => {
        db.close();
        resolve(op.result);
      };
      tx.onabort = () => {
        db.close();
        reject(new Error("本地保存失败，请检查浏览器可用空间。"));
      };
    };
  });
}
async function readTeam(code) {
  const short = shortCode(code);
  if (short) return validateTeam(await api("teams/" + short));
  if (!code.startsWith("local-")) return decodeTeam(code);
  const data = await storage(code);
  if (!data) throw new Error("本浏览器没有这支队伍，请使用队伍文件。");
  return validateTeam(data);
}
async function hydrate(raw, code) {
  const snapshot = validateTeam(raw);
  const members = await Promise.all(
    snapshot.members.map(async (m, i) => {
      const img = new Image();
      const image = m.image.startsWith("/") ? "." + m.image : m.image;
      img.src = image;
      let geometry;
      try {
        await img.decode();
        geometry = measureShape(silhouette(img));
      } catch {
        throw new Error("第 " + (i + 1) + " 位队员的图片无法读取。");
      }
      return {
        ...m,
        image,
        id: crypto.randomUUID(),
        identity: m.skill,
        geometry,
        ...buildStats(m.skill, geometry),
      };
    }),
  );
  return { ...snapshot, code, members };
}
function downloadTeam(snapshot, code) {
  const a = el("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(validateTeam(snapshot))], {
      type: "application/json",
    }),
  );
  a.download =
    "team-" + snapshot.name.replace(/[^\p{L}\p{N}-]/gu, "_") + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function memberCard(member, index) {
  const card = el("div", null, "member-card");
  const img = el("img");
  img.alt = "";
  img.src = member.image;
  const name = el("strong", index + 1 + " · " + member.name);
  name.title = member.name;
  const skill = el("span", skills[member.skill].name);
  skill.title = skills[member.skill].description;
  card.append(img, name, skill);
  return card;
}
function preview(root, members) {
  root.replaceChildren(...members.map(memberCard));
}

export function initTeams({
  getSide,
  library,
  applySide,
  challenge,
  finishGame,
  pauseGame,
  isChallenging,
}) {
  let draft = [],
    generated,
    rival,
    activeTab,
    busy = false;
  let saved = readSaved();
  let transfer;
  const message = (s) => ($("team-message").textContent = s);
  const side = () => Number($("save-side").value);
  const homeSide = () => Number($("home-side").value);
  const sideName = (t) => (t ? "橙方" : "蓝方");
  async function run(fn, uploading = false) {
    if (busy) return;
    busy = true;
    $("teams").setAttribute("aria-busy", "true");
    $("teams").inert = !uploading;
    if (uploading) {
      transfer = new AbortController();
      for (const child of $("teams").children)
        if (!child.contains($("teams-close"))) child.inert = true;
      $("teams-close").textContent = "暂停上传";
    }
    message("正在处理队伍…");
    try {
      await fn();
    } catch (e) {
      message(e.message);
      $("team-message").scrollIntoView({ block: "nearest" });
    } finally {
      if (uploading) {
        transfer = null;
        for (const child of $("teams").children) child.inert = false;
        $("teams-close").textContent = "关闭";
        $("transfer-progress").hidden = true;
      }
      busy = false;
      $("teams").inert = false;
      $("teams").removeAttribute("aria-busy");
      hashChallenge();
    }
  }
  function invalidate() {
    generated = null;
    $("publish-team").textContent = "生成 8 位码";
    $("generated").hidden = true;
    $("generate-code").hidden = false;
    message("");
  }
  function drawDraft() {
    invalidate();
    const root = $("formation");
    root.classList.toggle("is-orange", side() === 1);
    root.replaceChildren();
    draft.forEach((m, i) => {
      const card = memberCard(m, i);
      const select = el("select");
      select.setAttribute("aria-label", "更换第 " + (i + 1) + " 位队员");
      const initial = new Option("更换队员", "");
      initial.disabled = true;
      initial.selected = true;
      select.add(initial);
      const options = library();
      options.forEach((item, n) =>
        select.add(new Option(item.name + " · " + skills[item.skill].name, n)),
      );
      select.onchange = () => {
        if (select.value === "") return;
        draft[i] = options[Number(select.value)];
        drawDraft();
      };
      const controls = el("div", null, "member-move");
      for (const delta of [-1, 1]) {
        const next = i + delta;
        const btn = action(delta < 0 ? "←" : "→", () => {
          [draft[i], draft[next]] = [draft[next], draft[i]];
          drawDraft();
        });
        btn.disabled = next < 0 || next > 2;
        btn.setAttribute(
          "aria-label",
          "第 " + (i + 1) + " 位" + (delta < 0 ? "前移" : "后移"),
        );
        controls.append(btn);
      }
      card.append(select, controls);
      root.append(card);
    });
  }
  function resetDraft() {
    draft = getSide(side()).members;
    $("team-name").value = getSide(side()).name;
    drawDraft();
  }
  function drawChallenge() {
    const home = getSide(homeSide());
    $("home-label").textContent = "我方 · " + home.name;
    preview($("home-preview"), home.members);
    $("rival").hidden = !rival;
    $("begin-series").disabled = !rival;
    if (!rival) return;
    const blind = $("blind").checked;
    $("load-rival").hidden = blind;
    $("away-label").textContent = blind
      ? "对手 · 开战后揭晓"
      : "对手 · " + rival.name;
    if (blind)
      $("away-preview").replaceChildren(
        ...[1, 2, 3].map(() => el("div", "?", "mystery")),
      );
    else preview($("away-preview"), rival.members);
  }
  function selectTab(id) {
    activeTab = id;
    message("");
    for (const btn of document.querySelectorAll(".team-nav button")) {
      const selected = btn.dataset.tab === id;
      $(btn.dataset.tab).hidden = !selected;
      btn.setAttribute("aria-pressed", selected);
    }
    if (id === "challenge") drawChallenge();
    if (id === "saved") drawSaved();
  }
  function open(tab) {
    if (isChallenging()) return;
    if (!$("teams").open) {
      resetDraft();
      $("teams").showModal();
    }
    selectTab(tab);
    if (tab === "challenge") $("team-code").focus();
  }
  function drawSaved() {
    const root = $("saved-list");
    root.replaceChildren();
    if (!saved.length)
      root.append(
        el("p", "还没有保存的队伍。先选三只陀螺，保存第一支队伍吧。", "muted"),
      );
    for (const entry of saved) {
      const row = el("article", null, "saved-item");
      const top = el("div", null, "team-line");
      top.append(el("strong", entry.name));
      if (entry.short)
        top.append(
          el("b", entry.short),
          action("复制挑战链接", () => copy(link(entry.short))),
        );
      else if (entry.code.startsWith("local-")) top.append(el("b", "本机保存"));
      else top.append(action("复制挑战链接", () => copy(link(entry.code))));
      const tools = el("div", null, "team-line");
      if (!entry.short)
        tools.append(
          action(entry.uploadId ? "继续上传" : "分享队伍", () =>
            run(async () => {
              const snapshot = await readTeam(entry.code);
              draft = (await hydrate(snapshot, entry.code)).members;
              $("team-name").value = snapshot.name;
              drawDraft();
              generated = { ...snapshot, code: entry.code };
              if (entry.uploadId) $("publish-team").textContent = "继续上传";
              $("new-code").textContent = "已保存在本机";
              $("generated").hidden =
                $("publish-team").hidden =
                $("publish-note").hidden =
                  false;
              $("generate-code").hidden = true;
              $("copy-link").hidden = $("copy-code").hidden =
                entry.code.startsWith("local-");
              selectTab("save-team");
              $("generated").scrollIntoView({ block: "nearest" });
            }),
          ),
        );
      for (const team of [0, 1]) {
        tools.append(
          action("载入" + sideName(team), () =>
            run(async () => {
              const data = await hydrate(
                await readTeam(entry.code),
                entry.code,
              );
              applySide(team, data);
              $("home-side").value = String(team);
              $("teams").close();
            }),
          ),
        );
      }
      tools.append(
        action("挑战", () => lookup(entry.code)),
        action("导出", () =>
          run(async () => {
            downloadTeam(await readTeam(entry.code), entry.code);
            message("已导出队伍文件。");
          }),
        ),
      );
      row.append(top, tools);
      root.append(row);
    }
  }
  function lookup(value) {
    rival = null;
    selectTab("challenge");
    $("team-code").value = value;
    return run(async () => {
      const input = value.trim().split("#challenge=").pop();
      const code = shortCode(input) || input;
      $("team-code").value = code.startsWith("local-") ? "" : code;
      rival = await hydrate(await readTeam(code), code);
      drawChallenge();
      message("");
    });
  }
  function hashChallenge() {
    const m = location.hash.match(/^#challenge=([A-Za-z0-9-]+)$/);
    if (!m || busy) return;
    if (isChallenging()) {
      $("log").textContent = "收到新的挑战链接，退出本场后将打开。";
      return;
    }
    pauseGame();
    history.replaceState(null, "", location.pathname + location.search);
    open("challenge");
    lookup(m[1]);
  }
  $("teams-open").onclick = () => open("save-team");
  $("challenge-open").onclick = () => open("challenge");
  $("teams-close").onclick = () => {
    if (transfer) transfer.abort(new Error("上传已暂停，点击「继续上传」可接着传。"));
    else $("teams").close();
  };
  $("teams").oncancel = (e) => {
    if (busy) e.preventDefault();
  };
  $("teams").onclose = () => {
    rival = null;
    $("team-code").value = "";
  };
  for (const btn of document.querySelectorAll(".team-nav button"))
    btn.onclick = () => selectTab(btn.dataset.tab);
  $("save-side").onchange = resetDraft;
  $("team-name").oninput = invalidate;
  $("generate-code").onclick = () =>
    run(async () => {
      const snapshot = validateTeam({
        name: $("team-name").value,
        members: draft,
        version: 1,
      });
      const share = encodeTeam(snapshot);
      const code = share || "local-" + crypto.randomUUID();
      if (!share) await storage(code, snapshot);
      $("publish-team").hidden = $("publish-note").hidden = false;
      $("copy-link").hidden = $("copy-code").hidden = !share;
      generated = { ...snapshot, code };
      applySide(side(), { name: snapshot.name, members: draft, code });
      $("home-side").value = String(side());
      $("new-code").textContent = share
        ? "已保存 · 可分享挑战链接"
        : "已保存 · 导出队伍文件发给朋友";
      $("generated").hidden = false;
      $("generate-code").hidden = true;
      $("generated").scrollIntoView({ block: "nearest" });
      saved = saved.filter((item) => item.code !== code);
      saved.unshift({ code, name: snapshot.name });
      message("已载入" + sideName(side()) + "。你可以在“我的队伍”中再次使用。");
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        message("当前浏览器无法记录历史，请导出队伍文件。");
      }
    });
  $("publish-team").onclick = () =>
    run(async () => {
      if (!generated) return;
      const entry = saved.find((item) => item.code === generated.code);
      const signal = transfer.signal;
      const progress = (s) => {
        $("new-code").textContent = s;
        message("");
      };
      progress("正在准备队伍图片…");
      const id = (entry.uploadId ||= crypto.randomUUID());
      const cacheKey = "upload-" + id;
      // Reuse the exact bytes even if the browser changes its image encoder.
      let packed = await storage(cacheKey).catch(() => null);
      if (!packed) {
        packed = await compactTeam(generated);
        await storage(cacheKey, packed).catch(() => {});
      }
      const chunkSize = 6144;
      const total = Math.ceil(packed.length / chunkSize);
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {}
      let index = entry.next || 0,
        result;
      const meter = $("transfer-progress");
      meter.hidden = false;
      meter.max = total;
      try {
        for (let tries = 0; tries < total * 2 + 5; tries++) {
          if (signal.aborted) throw signal.reason;
          meter.value = index;
          progress(
            "上传队伍 " +
              (index + 1) +
              " / " +
              total +
              " · " +
              Math.ceil(packed.length / 1024) +
              " KB",
          );
          result = await api(
            "upload",
            {
              id,
              index,
              total,
              part: packed.slice(index * chunkSize, (index + 1) * chunkSize),
            },
            (s) => progress(s + " · 已传 " + index + " / " + total),
            signal,
          );
          if (result.code) break;
          if (!Number.isInteger(result.next) || result.next < 0 || result.next >= total)
            throw Error("主机返回的上传进度无效。");
          if (index === result.next)
            await new Promise((resolve) => setTimeout(resolve, 1200));
          index = entry.next = result.next;
          try {
            localStorage.setItem(key, JSON.stringify(saved));
          } catch {}
        }
        if (!shortCode(result?.code || "")) throw Error("未收到队伍码，可继续上传。");
      } catch (e) {
        $("new-code").textContent =
          "已保存在本机 · 已上传 " + index + " / " + total;
        $("publish-team").textContent = "继续上传";
        throw e;
      }
      const short = shortCode(result.code);
      generated.short = short;
      $("new-code").textContent = short;
      $("copy-link").hidden = $("copy-code").hidden = false;
      $("publish-team").hidden = $("publish-note").hidden = true;
      entry.short = short;
      delete entry.uploadId;
      delete entry.next;
      message("已生成 8 位码，可以复制挑战链接发给朋友。");
      try {
        localStorage.setItem(key, JSON.stringify(saved));
      } catch {
        message("本浏览器无法保存历史，请复制队伍码。");
      }
      await storage(cacheKey, null).catch(() => {});
    }, true);
  $("copy-code").onclick = () => copy(generated.short || generated.code);
  $("copy-link").onclick = () => copy(link(generated.short || generated.code));
  $("export-team").onclick = () => downloadTeam(generated, generated.code);
  $("home-side").onchange = drawChallenge;
  $("load-rival").onclick = () => {
    if (!rival || $("blind").checked) return;
    applySide(homeSide(), rival);
    $("team-code").value = "";
    rival = null;
    drawChallenge();
    resetDraft();
    message("已载入" + sideName(homeSide()) + "，可以继续输入对手的队伍码。");
  };
  $("blind").onchange = drawChallenge;
  $("lookup").onsubmit = (e) => {
    e.preventDefault();
    lookup($("team-code").value);
  };
  $("team-code").oninput = () => {
    rival = null;
    message("");
    drawChallenge();
  };
  $("team-file").onchange = (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    rival = null;
    $("team-code").value = "";
    drawChallenge();
    run(async () => {
      if (file.size > 10 * 1024 * 1024) throw new Error("队伍文件太大。");
      let data;
      try {
        data = JSON.parse(await file.text());
      } catch {
        throw new Error("无法读取队伍文件。");
      }
      rival = await hydrate(data, null);
      drawChallenge();
      message("已从文件加载，仅在当前浏览器对战。");
    });
  };
  $("begin-series").onclick = () => {
    if (!rival || activeTab !== "challenge") return;
    const opponent = rival;
    $("teams").close();
    challenge([getSide(homeSide()), opponent], Number($("round-limit").value));
  };
  $("report-close").onclick = () => $("report").close();
  function leave() {
    finishGame();
    hashChallenge();
  }
  $("report-exit").onclick = leave;
  $("leave-match").onclick = leave;
  window.addEventListener("hashchange", hashChallenge);
  hashChallenge();
}

export function showReport(game) {
  if (!game?.done) return;
  const root = $("report-content");
  const { scores, winner } = seriesResult(game.rounds, game.limit);
  const title =
    winner === null ? "双方战平" : winner === 0 ? "挑战成功" : "挑战失败";
  const names = game.teams.map((t) => t.name);
  const score =
    names[0] + "  " + scores[0] + " : " + scores[1] + "  " + names[1];
  const lines = ["万物陀螺 · " + title, score];
  root.replaceChildren(
    el("p", title, "result-title"),
    el("h3", score, "result-score"),
  );
  for (const [i, round] of game.rounds.entries()) {
    const summary =
      "第 " +
      (i + 1) +
      " 局 · " +
      round.time.toFixed(1) +
      " 秒 · " +
      (round.winner === null
        ? "平局"
        : round.winner === 0
          ? "蓝方胜"
          : "橙方胜");
    const energy = round.totals.map((t) => t.toFixed(1)).join(" : ");
    lines.push(summary + " · 剩余能量 " + energy);
    const detail = el("details");
    detail.open = i === game.rounds.length - 1;
    detail.append(el("summary", summary + " · 剩余能量 " + energy));
    for (const team of [0, 1]) {
      for (const p of round.players.filter((p) => p.team === team)) {
        const row = el("div", null, "report-row");
        const tag = team ? "橙" : "蓝";
        row.append(
          el("b", tag, team ? "orange-tag" : "blue-tag"),
          el("span", p.name + " · " + skills[p.skill].name),
          el("small", p.casts + " 次施放"),
          el("strong", p.energy > 0 ? p.energy.toFixed(1) : "出局"),
        );
        detail.append(row);
      }
    }
    root.append(detail);
  }
  for (const [i, t] of game.teams.entries()) {
    lines.push(
      (i ? "橙方" : "蓝方") +
        " · " +
        t.members
          .map((m) => m.name + "（" + skills[m.skill].name + "）")
          .join("、"),
    );
  }
  $("report-message").textContent = "";
  $("copy-report").onclick = () => copy(lines.join("\n"), "report-message");
  if (!$("report").open) $("report").showModal();
}
