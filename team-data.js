import { skills } from "./skills.js";

// Built-in artwork needs no server. Keep the full lineup inside the URL fragment.
export function encodeTeam(input) {
  const team = validateTeam(input);
  if (team.members.some((m) => m.image.startsWith("data:"))) return null;
  const bytes = new TextEncoder().encode(JSON.stringify(team));
  return (
    "SB1-" +
    btoa(String.fromCharCode(...bytes))
      .replaceAll("+", "-")
      .replaceAll("/", "_")
      .replace(/=+$/, "")
  );
}
export function decodeTeam(code) {
  if (!/^SB1-[A-Za-z0-9_-]+$/.test(code) || code.length > 4096)
    throw new Error(
      "请粘贴网页版队伍码或挑战链接。本机版的 8 位码请改用队伍文件。",
    );
  try {
    const data = atob(code.slice(4).replaceAll("-", "+").replaceAll("_", "/"));
    const raw = new TextDecoder().decode(
      Uint8Array.from(data, (c) => c.charCodeAt(0)),
    );
    const team = validateTeam(JSON.parse(raw));
    if (!encodeTeam(team)) throw new Error();
    return team;
  } catch {
    throw new Error("队伍码无效或不完整，请重新复制。");
  }
}

function label(value, max) {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.length > max ||
    /[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(value)
  )
    throw new Error("队名或物品名不符合要求。");
  return value.trim();
}

function picture(src) {
  if (
    typeof src === "string" &&
    /^\.?\/assets\/(mouse|tin|bottle|tissue)\.png$/.test(src)
  )
    return src.replace(/^\.\//, "/");
  if (
    typeof src !== "string" ||
    src.length > 3400000 ||
    !/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/.test(src)
  )
    throw new Error("只能使用内置图片或游戏制作的 PNG 抠图。");
  if (
    (src.length - 22) % 4 ||
    src.length < 110 ||
    !atob(src.slice(-24)).endsWith("\0\0\0\0IEND\xaeB\x60\x82")
  )
    throw new Error("PNG 抠图数据不完整。");
  const prefix = atob(src.slice(22, 54));
  const view = new DataView(
    Uint8Array.from(prefix, (c) => c.charCodeAt(0)).buffer,
  );
  const w = view.getUint32(16),
    h = view.getUint32(20);
  if (
    view.getUint32(8) !== 13 ||
    prefix.slice(12, 16) !== "IHDR" ||
    !w ||
    !h ||
    Math.max(w, h) > 768
  )
    throw new Error("抠图格式或尺寸不正确。");
  return src;
}

// Shared snapshots contain no AI analysis, original photo, local IDs or player-supplied stats.
export function validateTeam(input) {
  if (
    input?.version !== 1 ||
    !Array.isArray(input.members) ||
    input.members.length !== 3
  )
    throw new Error("队伍需要 3 名队员，请检查版本或重新生成。");
  const name = label(input.name, 16);
  const members = input.members.map((m) => {
    if (typeof m?.skill !== "string" || !Object.hasOwn(skills, m.skill))
      throw new Error("队伍中有未收录的技能。");
    return { name: label(m.name, 48), skill: m.skill, image: picture(m.image) };
  });
  return { version: 1, name, members };
}

export function seriesResult(rounds, limit) {
  const scores = [0, 0];
  for (const round of rounds) {
    if (round.winner !== null) scores[round.winner]++;
  }
  const done = rounds.length >= limit || Math.max(...scores) > limit / 2;
  return {
    scores,
    done,
    winner: scores[0] === scores[1] ? null : Number(scores[1] > scores[0]),
  };
}
