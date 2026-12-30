const status = document.getElementById("connection");
const config =
  "https://raw.githubusercontent.com/cholorcolate/spin-battle/runtime/config.json";
const pattern =
  /^https:\/\/[a-z0-9-]+\.(?:trycloudflare\.com|app\.lhr\.life|lhr\.life)$/;
let current, checking;
function setState(info) {
  current = navigator.onLine ? info : null;
  status.textContent = current ? "已联机" : "离线 · 重连";
  status.dataset.online = String(!!current);
  status.title = current
    ? "点击重新检测联机服务"
    : "无法连接游戏主机，制作已暂停。点击重连。";
  window.dispatchEvent(new Event("hostchange"));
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
  const info = await getJSON(data.apiBase + "/api/config", 19000);
  if (info.session !== data.session || info.app !== "spin-battle")
    throw Error();
  return { ...data, ai: !!info.ai };
}
export function refresh(force = false) {
  if (!navigator.onLine) return setState(null);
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
  return navigator.onLine && current;
}
async function send(path, body) {
  if (!current) await refresh();
  if (!current)
    throw Object.assign(
      Error("暂时连不上游戏主机，请稍后重试。"),
      { retry: true },
    );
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
        path === "teams" ||
          path.startsWith("teams/") ||
          path === "mask" ||
          path === "upload"
          ? 150000
          : path === "analyze"
            ? 95000
            : 30000,
      ),
    });
    data = await r.json();
  } catch (e) {
    const detail =
      navigator.onLine === false
        ? "手机网络已断开"
        : e.name === "TimeoutError"
          ? "传输超时"
          : r
            ? "通道响应异常（HTTP " + r.status + "）"
            : "暂时连不上游戏主机";
    throw Object.assign(Error(detail + "。"), { retry: true });
  }
  if (!r.ok) {
    if (path === "upload" && r.status === 409 && data.next === 0) return data;
    const reason = path.startsWith("jobs/") && r.status >= 500
      ? "自动抠图失败，请重试。"
      : data.error;
    throw Object.assign(Error(reason || "联机处理失败"), {
      retry: r.status >= 500,
    });
  }
  return data;
}
export async function api(path, body, progress) {
  const resumable = path === "upload" || path.startsWith("teams/");
  for (let attempt = 0; ; attempt++) {
    try {
      return await send(path, body);
    } catch (error) {
      if (!error.retry) throw error;
      if (!resumable || attempt >= 2 || navigator.onLine === false) {
        refresh(true);
        throw Error(
          error.message +
            (path === "upload"
              ? " 队伍仍在本机，网络恢复后可继续上传。"
              : " 请稍后再试。"),
        );
      }
      progress?.("正在重新连接主机，第 " + (attempt + 1) + " 次重试…");
      await new Promise((resolve) => setTimeout(resolve, 1500 * (attempt + 1)));
      await refresh(true);
    }
  }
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
