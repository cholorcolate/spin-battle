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
async function discover(force) {
  const attempted = new Set();
  async function check(data) {
    const id = data?.apiBase + "/" + data?.session;
    if (attempted.has(id)) throw Error();
    attempted.add(id);
    return probe(data);
  }
  if (current && !force) {
    try {
      return await check(current);
    } catch {}
  }
  const stamp = Date.now();
  try {
    return await check(await getJSON(config + "?t=" + stamp, 7000));
  } catch {}
  try {
    const file = await getJSON(
      "https://api.github.com/repos/cholorcolate/spin-battle/contents/config.json?ref=runtime&t=" + stamp,
      7000,
    );
    return await check(JSON.parse(atob(file.content)));
  } catch {}
  if (current) {
    try {
      return await check(current);
    } catch {}
  }
  return null;
}
export function refresh(force = false) {
  if (!navigator.onLine) return setState(null);
  if (checking) return checking;
  status.setAttribute("aria-busy", "true");
  checking = discover(force).then(setState).finally(() => {
    checking = null;
    status.removeAttribute("aria-busy");
  });
  return checking;
}
export function online() {
  return navigator.onLine && current;
}

function waitForNetwork(ms, signal) {
  return new Promise((resolve, reject) => {
    function finish() {
      clearTimeout(timer);
      window.removeEventListener("online", finish);
      signal?.removeEventListener("abort", finish);
      if (signal?.aborted) reject(signal.reason);
      else resolve();
    }
    const timer = setTimeout(finish, ms);
    window.addEventListener("online", finish);
    signal?.addEventListener("abort", finish);
    if (signal?.aborted) finish();
  });
}

// A probe is shared with the status button. Pausing an upload only stops its own wait.
function waitForProbe(signal) {
  const request = refresh(true);
  if (!signal || !request) return request;
  return new Promise((resolve, reject) => {
    const stop = () => reject(signal.reason);
    signal.addEventListener("abort", stop);
    if (signal.aborted) stop();
    request.then(resolve, reject).finally(() => signal.removeEventListener("abort", stop));
  });
}

async function send(path, body, signal) {
  if (!online()) throw Object.assign(Error("尚未连上游戏主机。"), { retry: true });
  const controller = new AbortController();
  const abort = () => controller.abort();
  // A broken mobile route may leave fetch pending even after the offline event.
  window.addEventListener("offline", abort);
  signal?.addEventListener("abort", abort);
  const timeout = path === "upload" ? 30000
    : path.startsWith("jobs/") ? 45000
    : path === "analyze" ? 95000 : 150000;
  const timer = setTimeout(abort, timeout);
  let r, data;
  try {
    if (signal?.aborted) throw signal.reason;
    r = await fetch(current.apiBase + "/api/" + path, {
      method: body ? "POST" : "GET",
      body: body ? JSON.stringify(body) : undefined,
      headers: body ? { "Content-Type": "application/json" } : {},
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      signal: controller.signal,
    });
    data = await r.json();
  } catch {
    if (signal?.aborted) throw signal.reason;
    const detail = !navigator.onLine ? "网络已断开"
      : controller.signal.aborted ? "传输超时"
      : r ? "通道响应异常（HTTP " + r.status + "）" : "暂时连不上游戏主机";
    throw Object.assign(Error(detail + "。"), { retry: true });
  } finally {
    clearTimeout(timer);
    window.removeEventListener("offline", abort);
    signal?.removeEventListener("abort", abort);
  }
  if (!r.ok) {
    if (path === "upload" && r.status === 409 && data.next === 0) return data;
    const limited = r.status === 429 && !data.error?.includes("额度");
    const failedJob = path.startsWith("jobs/") && r.status === 503 && data.error;
    throw Object.assign(Error(data.error || "联机处理失败"), {
      retry: limited || (!failedJob && (r.status >= 500 || r.status === 408)),
      limited,
    });
  }
  return data;
}

export async function api(path, body, progress, signal) {
  const upload = path === "upload";
  const job = path.startsWith("jobs/");
  // Only replay idempotent parts and reads. Never resubmit a paid recognition request.
  const budget = upload ? 180000 : job ? 120000 : path.startsWith("teams/") ? 45000 : 0;
  const deadline = Date.now() + budget;
  let retry = 0;
  if (!online() && navigator.onLine) await waitForProbe(signal);
  for (;;) {
    if (signal?.aborted) throw signal.reason;
    try {
      return await send(path, body, signal);
    } catch (error) {
      if (signal?.aborted) throw signal.reason;
      const remaining = deadline - Date.now();
      if (!error.retry || remaining <= 0) {
        if (error.retry) refresh(true);
        throw error;
      }
      retry++;
      progress?.(!navigator.onLine ? "网络已断开，联网后自动继续"
        : error.limited ? "主机繁忙，正在等待重试"
        : "连接中断，正在重连（" + retry + "）");
      const backoff = error.limited ? 15000 : Math.min(10000, 1500 * retry);
      await waitForNetwork(Math.min(remaining, backoff), signal);
      if (navigator.onLine && !error.limited) await waitForProbe(signal);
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
