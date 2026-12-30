const status = document.getElementById("connection");
const config =
  "https://raw.githubusercontent.com/cholorcolate/spin-battle/runtime/config.json";
const pattern =
  /^https:\/\/[a-z0-9-]+\.(?:trycloudflare\.com|app\.lhr\.life|lhr\.life)$/;
let current, checking;
function setState(info) {
  current = info;
  status.textContent = info ? "联机可用" : "本地模式";
  status.dataset.online = String(!!info);
  status.title = info
    ? "点击重新检测联机服务"
    : "后端未连接，点击重试。对战和本地制作仍可用。";
  document.getElementById("online-mode").disabled = !info;
  if (!info) document.getElementById("online-mode").checked = false;
  document.getElementById("online-description").textContent = info
    ? info.ai
      ? "照片将通过临时隧道发给游戏主机抠图，未填名字时也会发给 DeepSeek 识别。"
      : "照片将通过临时隧道发给游戏主机抠图，请手动填写物品名。"
    : "未连接游戏主机，仍可手动描边或导入透明 PNG。";
}
async function getJSON(url, timeout) {
  const r = await fetch(url, {
    cache: "no-store",
    redirect: "error",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(timeout),
  });
  if (!r.ok) throw Error();
  return r.json();
}
async function probe(data) {
  if (!pattern.test(data?.apiBase) || typeof data.session !== "string")
    throw Error();
  const info = await getJSON(data.apiBase + "/api/config", 12500);
  if (info.session !== data.session || info.app !== "spin-battle")
    throw Error();
  return { ...data, ai: !!info.ai };
}
export function refresh(force = false) {
  if (checking) return checking;
  status.setAttribute("aria-busy", "true");
  checking = (async () => {
    const stamp = "?t=" + Date.now();
    if (current && !force) {
      try {
        return setState(await probe(current));
      } catch {}
    }
    try {
      const data = await getJSON(config + stamp, 10000);
      setState(await probe(data));
    } catch {
      try {
        const data = await getJSON(
          "https://api.github.com/repos/cholorcolate/spin-battle/contents/config.json?ref=runtime&t=" +
            Date.now(),
          6000,
        );
        setState(await probe(JSON.parse(atob(data.content))));
      } catch {
        if (current) {
          try {
            return setState(await probe(current));
          } catch {}
        }
        setState(null);
      }
    }
  })().finally(() => {
    checking = null;
    status.removeAttribute("aria-busy");
  });
  return checking;
}
export function online() {
  return current;
}
export async function api(path, body) {
  if (!current) await refresh();
  if (!current)
    throw Error("暂时连不上游戏主机。可使用本地制作、长码或队伍文件。");
  let r, data;
  try {
    r = await fetch(current.apiBase + "/api/" + path, {
      method: body ? "POST" : "GET",
      body: body ? JSON.stringify(body) : undefined,
      headers: body ? { "Content-Type": "application/json" } : {},
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      signal: AbortSignal.timeout(
        path === "teams" || path.startsWith("teams/") || path === "mask"
          ? 150000
          : path === "analyze" ? 95000 : 30000,
      ),
    });
    data = await r.json();
  } catch {
    setState(null);
    refresh(true);
    throw Error("联机连接中断，已重试连接。请稍后再试，或使用本地模式。");
  }
  if (!r.ok) throw Error(data.error || "联机处理失败");
  return data;
}
status.onclick = () => refresh(true);
window.addEventListener("online", () => refresh(true));
window.addEventListener("offline", () => setState(null));
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refresh();
});
setInterval(() => {
  if (!document.hidden) refresh();
}, 60000);
refresh();
