import {
  skills,
  grantEnergy,
  passOnContact,
  canFollowUp,
  cast,
  resetCombat,
  tickCombat,
  shouldCast,
  collisionDamage,
  fieldEffects,
  inTrap,
  saveIfLethal,
  bounceFromWall,
  satellite,
} from "./skills.js";
export { skills };
// Principal axes are independent of the object's direction in the photo.
// Compare the projected area with the area of an ellipse of equal moments.
export function measureShape({ w, mask }) {
  let n = 0,
    x = 0,
    y = 0,
    xx = 0,
    yy = 0,
    xy = 0;
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const u = i % w,
      v = Math.floor(i / w);
    n++;
    x += u;
    y += v;
    xx += u * u;
    yy += v * v;
    xy += u * v;
  }
  if (!n) throw Error("没有可用轮廓，请重拍");
  x /= n;
  y /= n;
  xx = xx / n - x * x + 1 / 12;
  yy = yy / n - y * y + 1 / 12;
  xy = xy / n - x * y;
  const gap = Math.hypot(xx - yy, 2 * xy);
  const ratio = Math.sqrt((xx + yy + gap) / (xx + yy - gap));
  const compactness = Math.min(
    1,
    n / (4 * Math.PI * Math.sqrt(xx * yy - xy * xy)),
  );
  return { ratio: +ratio.toFixed(2), compactness: +compactness.toFixed(3) };
}

export function buildStats(skill, { ratio, compactness }) {
  const style = skills[skill].style;
  const stats = {
    heal: [21, 24, 25, 30],
    shield: [23, 29, 22, 26],
    pulse: [25, 22, 30, 23],
    dash: [29, 23, 26, 22],
  }[style];
  const agility = Math.min(6, Math.round(5 * Math.log2(ratio) - 3));
  const endurance = Math.max(-4, Math.round((compactness - 0.91) * 35));
  stats[1] -= agility;
  stats[2] += agility;
  stats[0] -= endurance;
  stats[3] += endurance;
  return { stats, skill };
}
// Both drawing and physics use the same center and longest-side length.
const SIZE = 57 * 1.85;
const RESOLUTION = 144;
const WALL = 278;

export function silhouette(img) {
  const scale = RESOLUTION / Math.max(img.naturalWidth, img.naturalHeight);
  const canvas = document.createElement("canvas");
  const w = (canvas.width = Math.max(1, Math.round(img.naturalWidth * scale)));
  const h = (canvas.height = Math.max(
    1,
    Math.round(img.naturalHeight * scale),
  ));
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const mask = new Uint8Array(w * h);
  let peak = 0;
  for (let i = 3; i < pixels.length; i += 4) peak = Math.max(peak, pixels[i]);
  if (peak < 21) throw Error("图片中没有可用的物品轮廓");
  const threshold = Math.min(80, peak * 0.5);
  for (let i = 0; i < mask.length; i++)
    mask[i] = pixels[4 * i + 3] >= threshold;
  const unit = SIZE / RESOLUTION;
  const edges = [],
    path = new Path2D();
  let radius2 = 0;
  // Keep every exposed edge, including edges inside holes and concavities.
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!mask[y * w + x]) continue;
      for (const [nx, ny] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const u = x + nx,
          v = y + ny;
        if (u >= 0 && v >= 0 && u < w && v < h && mask[v * w + u]) continue;
        const px = (x + 0.5 + nx * 0.5 - w / 2) * unit,
          py = (y + 0.5 + ny * 0.5 - h / 2) * unit;
        edges.push(px, py, nx, ny);
        radius2 = Math.max(radius2, px * px + py * py);
        path.moveTo(px - (ny * unit) / 2, py + (nx * unit) / 2);
        path.lineTo(px + (ny * unit) / 2, py - (nx * unit) / 2);
      }
    }
  return {
    w,
    h,
    unit,
    mask,
    edges: new Float32Array(edges),
    path,
    radius: Math.sqrt(radius2) + unit,
  };
}

// Transform A's edge samples directly into B's local mask. Sum outward
// normals over the contact patch so flat edges don't bounce like corners.
function sampleEdges(a, b, contact, sign) {
  const { w, h, unit, mask } = b.shape,
    e = a.shape.edges;
  const dx = a.x - b.x,
    dy = a.y - b.y;
  const ox = (dx * b.cos + dy * b.sin) / unit + w / 2,
    oy = (dy * b.cos - dx * b.sin) / unit + h / 2;
  const c = (a.cos * b.cos + a.sin * b.sin) / unit,
    s = (a.sin * b.cos - a.cos * b.sin) / unit;
  for (let i = 0; i < e.length; i += 4) {
    const x = e[i],
      y = e[i + 1];
    const u = Math.floor(ox + c * x - s * y),
      v = Math.floor(oy + s * x + c * y);
    if (u < 0 || v < 0 || u >= w || v >= h || !mask[v * w + u]) continue;
    contact.x += a.x + a.cos * x - a.sin * y;
    contact.y += a.y + a.sin * x + a.cos * y;
    contact.nx += sign * (a.cos * e[i + 2] - a.sin * e[i + 3]);
    contact.ny += sign * (a.sin * e[i + 2] + a.cos * e[i + 3]);
    contact.count++;
  }
}

export function contactBetween(a, b) {
  const dx = b.x - a.x,
    dy = b.y - a.y;
  if (dx * dx + dy * dy > (a.shape.radius + b.shape.radius) ** 2) return null;
  const hit = { x: 0, y: 0, nx: 0, ny: 0, count: 0 };
  sampleEdges(a, b, hit, 1);
  sampleEdges(b, a, hit, -1);
  if (!hit.count) return null;
  hit.x /= hit.count;
  hit.y /= hit.count;
  let len = Math.hypot(hit.nx, hit.ny);
  if (len < 0.01) {
    hit.nx = dx;
    hit.ny = dy;
    len = Math.hypot(dx, dy);
    if (!len) {
      hit.nx = 1;
      len = 1;
    }
  }
  hit.nx /= len;
  hit.ny /= len;
  return hit;
}

function edgeSpeed(p, x, y, nx, ny) {
  return p.spin * ((x - p.x) * ny - (y - p.y) * nx);
}

export function contain(p) {
  const dx = p.x - 450,
    dy = p.y - 325;
  if (dx * dx + dy * dy < (WALL - p.shape.radius) ** 2) return;
  const e = p.shape.edges;
  let far = WALL * WALL,
    x = 0,
    y = 0;
  for (let i = 0; i < e.length; i += 4) {
    const px = dx + p.cos * e[i] - p.sin * e[i + 1],
      py = dy + p.sin * e[i] + p.cos * e[i + 1];
    const d2 = px * px + py * py;
    if (d2 > far) {
      far = d2;
      x = px;
      y = py;
    }
  }
  if (!x && !y) return;
  const dist = Math.sqrt(far),
    nx = x / dist,
    ny = y / dist;
  const dot = p.vx * nx + p.vy * ny;
  const sweep = edgeSpeed(p, x + 450, y + 325, nx, ny);
  p.x -= nx * (dist - WALL + 0.12);
  p.y -= ny * (dist - WALL + 0.12);
  const impulse = Math.max(
    0,
    1.85 * dot + Math.min(65, Math.max(0, sweep) * 0.12),
  );
  p.vx -= impulse * nx;
  p.vy -= impulse * ny;
  if (impulse > 12 && p.wallDelay <= 0) {
    if (!bounceFromWall(p)) p.energy -= 0.7;
    p.wallDelay = 0.14;
  }
}

export function nearestEnemy(p, players, pursueMark = false) {
  let best = null,
    distance = Infinity,
    focused = false;
  for (const q of players) {
    if (q.team === p.team || q.energy <= 0) continue;
    const marked = pursueMark && canFollowUp(p, q);
    if (focused && !marked) continue;
    const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
    if (d < distance || (marked && !focused)) {
      focused = marked;
      best = q;
      distance = d;
    }
  }
  return best;
}
export function resolveImpact(pair, closing, time) {
  const { a, b } = pair;
  if (a.energy <= 0 || b.energy <= 0 || closing <= 8 || time < pair.nextHit)
    return false;
  if (a.team === b.team) {
    pair.nextHit = time + 1.2;
    const passed = passOnContact(a, b);
    const amount = a.timers.relay || b.timers.relay ? 7 : 4;
    const healed = grantEnergy(a, amount) + grantEnergy(b, amount);
    if (passed) return healed > 0 ? "passHeal" : "pass";
    return healed > 0 ? "heal" : false;
  }
  pair.nextHit = time + 0.16;
  collisionDamage(a, b, closing);
  a.hit = b.hit = 0.15;
  saveIfLethal(a);
  saveIfLethal(b);
  return "hit";
}
export function teamTotals(players) {
  const sums = [0, 0];
  for (const p of players) sums[p.team] += Math.max(0, p.energy);
  return sums;
}

function fullTeams(items) {
  if (items.length !== 6) return false;
  let blue = 0;
  for (const [i, item] of items.entries()) {
    if (!item) return false;
    const team = item.team === undefined ? i % 2 : item.team;
    if (team === 0) blue++;
    else if (team !== 1) return false;
  }
  return blue === 3;
}

export class Arena {
  constructor(canvas, onState) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.onState = onState;
    this.mode = "ready";
    this.time = 0;
    this.players = [];
    this.images = new Map();
    this.showOutline = true;
    this.particles = [];
    this.events = [];
    this.auto = true;
    this.lowMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.last = performance.now();
    this.acc = 0;
    requestAnimationFrame((t) => this.frame(t));
  }
  load(items) {
    if (!fullTeams(items)) throw Error("3 对 3 需要双方各上场 3 只陀螺");
    this.mode = "ready";
    this.time = 0;
    this.particles = [];
    this.events = [];
    const next = [0, 0];
    this.players = items.map((item, i) => {
      const team = item.team ?? i % 2,
        idx = next[team]++;
      const lane = idx - 1;
      return {
        ...item,
        team,
        number: item.number ?? idx + 1,
        idx: i,
        lane,
        x: 450 + (team ? 1 : -1) * (Math.abs(lane) > 0.8 ? 133 : 162),
        y: 325 + lane * 156,
        vx: team ? -115 : 115,
        vy: 0,
        angle: 0,
        energy: 100,
        casts: 0,
        cd: 0,

        hit: 0,
        wallDelay: 0,
        spin: 0,
        cos: 1,
        sin: 0,
        color: team ? "#df8544" : "#327bd2",
        out: false,
      };
    });
    this.players.forEach(resetCombat);
    this.pairs = [];
    for (const [i, a] of this.players.entries())
      for (const b of this.players.slice(i + 1))
        this.pairs.push({ a, b, nextHit: 0 });
    this.loadError = "";
    const players = this.players;
    for (const key of this.images.keys())
      if (!items.some((item) => item.image === key)) this.images.delete(key);
    for (const p of players) {
      let asset = this.images.get(p.image);
      if (!asset) {
        const img = new Image();
        img.src = p.image;
        asset = { img, ready: img.decode().then(() => silhouette(img)) };
        this.images.set(p.image, asset);
      }
      p.img = asset.img;
      if (asset.shape) {
        p.shape = asset.shape;
        continue;
      }
      asset.ready
        .then((shape) => {
          asset.shape = shape;
          if (players !== this.players) return;
          p.shape = shape;
          this.emit();
        })
        .catch(() => {
          if (players !== this.players) return;
          this.images.delete(p.image);
          this.loadError = p.name + " 的轮廓读取失败，请重新选择物品";
          this.emit();
        });
    }
    this.emit();
  }
  start() {
    if (this.mode !== "ready" || !this.prepared) return;
    this.mode = "playing";
    this.time = 0;
    const launch = 25 + Math.random() * 55;
    for (const p of this.players)
      p.vy = (p.team ? 1 : -1) * launch - p.lane * 56;
    this.emit();
  }
  toggle() {
    if (this.mode === "playing") this.mode = "paused";
    else if (this.mode === "paused") this.mode = "playing";
    this.emit();
  }
  get prepared() {
    return fullTeams(this.players) && this.players.every((p) => p.shape);
  }
  emit() {
    this.onState({
      mode: this.mode,
      time: this.time,
      players: this.players,
      events: this.events,
      prepared: this.prepared,
      loadError: this.loadError,
    });
  }
  log(text) {
    this.events.unshift(text);
    this.events = this.events.slice(0, 3);
  }
  skill(i) {
    const a = this.players[i],
      b = a && nearestEnemy(a, this.players);
    if (this.mode !== "playing" || !a || !cast(a, b, this.players))
      return false;
    a.casts++;
    for (const p of this.players) if (!p.out) saveIfLethal(p);
    this.burst(a.x, a.y, a.color, 14);
    if (
      skills[a.skill].recipe.some((e) =>
        ["shock", "drain", "slow", "jam", "brake", "purge"].includes(e),
      )
    )
      this.burst(b.x, b.y, a.color, 12);
    this.log(
      `${a.team ? "橙" : "蓝"}${a.number} · ${a.name} 释放了「${skills[a.skill].name}」`,
    );
    this.emit();
    return true;
  }
  burst(x, y, color, n = 14) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2,
        s = 60 + Math.random() * 150;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0.5 + Math.random() * 0.3,
        color,
      });
    }
  }
  update(dt) {
    if (this.mode !== "playing") return;
    this.time += dt;
    const players = this.players;
    const enemies = [[], []];
    for (const p of players) if (p.energy > 0) enemies[1 - p.team].push(p);
    for (const p of players) {
      if (p.energy <= 0) continue;
      const target = nearestEnemy(p, players);
      if (target) fieldEffects(p, target, dt, enemies[p.team]);
      p.cd = Math.max(0, p.cd - dt);
      if (p.energy > 0) tickCombat(p, dt, this.time);
      p.hit = Math.max(0, p.hit - dt);
      saveIfLethal(p);
    }
    if (this.auto)
      for (const [i, p] of players.entries()) {
        if (p.energy <= 0) continue;
        const target = nearestEnemy(p, players);
        if (
          target &&
          shouldCast(
            p,
            target,
            Math.hypot(p.x - target.x, p.y - target.y),
            this.time,
            players,
          )
        )
          this.skill(i);
      }
    for (const p of players) {
      if (p.energy <= 0) continue;
      const target = nearestEnemy(p, players, true);
      if (!target) continue;
      p.energy -=
        dt * (p.timers.tailwind ? 0.5 : 1) * (1.05 + (35 - p.stats[3]) * 0.018);
      p.spin =
        (p.timers.spinDrain ? 1.3 : 1) *
        (p.timers.siphoned ? 0.7 : 1) *
        (p.timers.frost ? 0.45 : 1) *
        (p.timers.rapid ? 1.45 : 1) *
        (3 + p.energy * 0.13) *
        (p.team ? -1 : 1);
      p.wallDelay -= dt;
      const dx = target.x - p.x,
        dy = target.y - p.y,
        d = Math.hypot(dx, dy) || 1;
      const t = p.timers;
      const gear = (t.teamHaste ? 1.35 : 1) * (t.gear ? 1 + 0.25 * p.gear : 1);
      if (t.stun) {
        p.vx = 0;
        p.vy = 0;
        continue;
      }
      const steer = t.slide
        ? 0
        : (45 + p.stats[2] * 1.4) *
          gear *
          (t.sprint ? 3 : 1) *
          (t.lock ? 2 : 1) *
          (t.boost ? 1.7 : 1) *
          (t.slow ? 0.5 : 1);
      p.vx += (dx / d) * steer * dt;
      p.vy += (dy / d) * steer * dt;
      const speed = Math.hypot(p.vx, p.vy),
        cap = enemies[p.team].some((q) => q.energy > 0 && inTrap(p, q))
          ? 65
          : t.dash
            ? 370
            : gear *
              (t.sprint ? 2 : 1) *
              (t.tailwind ? 1.25 : 1) *
              (130 + p.stats[2] * 2) *
              (t.boost ? 1.5 : 1) *
              (t.slow ? 0.5 : 1);
      if (speed > cap) {
        p.vx *= cap / speed;
        p.vy *= cap / speed;
      }
    }
    // Each pair has a separate cooldown. Use the fastest approaching pair to set the substep.
    let steps = 1;
    for (const p of players) {
      if (p.energy <= 0) continue;
      p.tipSpeed = Math.hypot(p.vx, p.vy) + Math.abs(p.spin) * p.shape.radius;
      if (Math.hypot(p.x - 450, p.y - 325) > WALL - p.shape.radius - 8)
        steps = Math.max(steps, Math.ceil((p.tipSpeed * dt) / p.shape.unit));
    }
    for (const { a, b } of this.pairs) {
      if (a.energy <= 0 || b.energy <= 0) continue;
      if (
        Math.hypot(a.x - b.x, a.y - b.y) <
        a.shape.radius + b.shape.radius + 12
      )
        steps = Math.max(
          steps,
          Math.ceil(((a.tipSpeed + b.tipSpeed) * dt) / a.shape.unit),
        );
    }
    const delta = dt / steps;
    for (let step = 0; step < steps; step++) {
      for (const p of players) {
        if (p.energy <= 0) continue;
        p.angle += p.spin * delta;
        p.sin = Math.sin(p.angle);
        p.cos = Math.cos(p.angle);
        p.x += p.vx * delta;
        p.y += p.vy * delta;
        contain(p);
      }
      for (const pair of this.pairs) {
        const { a, b } = pair;
        if (a.energy <= 0 || b.energy <= 0) continue;
        const hit = contactBetween(a, b);
        if (!hit) continue;
        const { nx, ny, x, y } = hit;
        const ma = 0.8 + a.stats[1] / 125,
          mb = 0.8 + b.stats[1] / 125;
        const relative = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        const sweep = edgeSpeed(a, x, y, nx, ny) - edgeSpeed(b, x, y, nx, ny);
        // Separate along the contact normal, respecting concave silhouettes.
        for (let k = 0; k < 6; k++) {
          const offset = 0.85 / (ma + mb);
          a.x -= nx * offset * mb;
          a.y -= ny * offset * mb;
          b.x += nx * offset * ma;
          b.y += ny * offset * ma;
          if (!contactBetween(a, b)) break;
        }
        const closing = Math.max(
          0,
          -relative + Math.min(180, Math.max(0, sweep) * 0.22),
        );
        const impulse = Math.max(0, -relative + 0.85 * closing) / (ma + mb);
        a.vx -= impulse * (a.timers.anchor ? 0.5 : 1) * mb * nx;
        a.vy -= impulse * (a.timers.anchor ? 0.5 : 1) * mb * ny;
        b.vx += impulse * (b.timers.anchor ? 0.5 : 1) * ma * nx;
        b.vy += impulse * (b.timers.anchor ? 0.5 : 1) * ma * ny;
        const result = resolveImpact(pair, closing, this.time);
        if (result === "heal" || result === "pass" || result === "passHeal") {
          this.burst(x, y, "#76ffb1", 9);
          this.log(
            (a.team ? "橙" : "蓝") +
              "方 " +
              a.number +
              " 号与 " +
              b.number +
              " 号" +
              (result === "heal"
                ? "碰撞回血"
                : result === "pass"
                  ? "传球蓄力"
                  : "传球蓄力并回血"),
          );
        } else if (result) this.burst(x, y, "#eda54c", 9);
        contain(a);
        contain(b);
      }
    }
    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);
    for (const p of players) {
      if (p.out) continue;
      saveIfLethal(p);
      if (p.energy > 0) continue;
      p.energy = 0;
      p.out = true;
      this.burst(p.x, p.y, p.color, 18);
      this.log((p.team ? "橙" : "蓝") + p.number + " · " + p.name + " 出局");
    }
    const [blue, orange] = teamTotals(players);
    if (!blue || !orange || this.time >= 45) {
      this.mode = "finished";
      this.winner =
        Math.abs(blue - orange) < 0.00001
          ? "平局"
          : (blue > orange ? "蓝方" : "橙方") + "获胜！";
      this.log(this.winner);
      this.emit();
    } else if ((this.tick = (this.tick || 0) + 1) % 6 === 0) this.emit();
  }
  frame(t) {
    const dt = Math.min((t - this.last) / 1000, 0.1);
    this.last = t;
    this.acc += dt;
    while (this.acc >= 1 / 120) {
      this.update(1 / 120);
      this.acc -= 1 / 120;
    }
    if (this.mode === "ready" && !this.lowMotion)
      this.players.forEach(
        (p, i) => (p.angle += dt * (p.team ? -1 : 1) * 0.65),
      );
    this.draw();
    requestAnimationFrame((t) => this.frame(t));
  }

  draw() {
    const canvas = this.canvas,
      c = this.ctx;
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(2, devicePixelRatio || 1);
    const w = Math.round(width * ratio),
      h = Math.round(height * ratio);
    if (w !== canvas.width || h !== canvas.height) {
      canvas.width = w;
      canvas.height = h;
    }
    const scale = Math.min(w / 680, h / 650);
    c.setTransform(scale, 0, 0, scale, w / 2, h / 2);
    const half = w / scale / 2,
      high = h / scale / 2;
    const gradient = c.createLinearGradient(-half, 0, half, 0);
    gradient.addColorStop(0, "#103d71");
    gradient.addColorStop(0.47, "#122d4a");
    gradient.addColorStop(0.55, "#192e48");
    gradient.addColorStop(1, "#673929");
    c.fillStyle = gradient;
    c.fillRect(-half, -high, half * 2, high * 2);
    c.strokeStyle = "#ffffff0c";
    c.lineWidth = 1;
    c.beginPath();
    for (let x = 0; x < half + high; x += 32) {
      for (const s of [1, -1]) {
        c.moveTo(s * x - high, -high);
        c.lineTo(s * x + high, high);
      }
    }
    c.stroke();
    const circle = (r, stroke, lw, fill) => {
      c.beginPath();
      c.arc(0, 0, r, 0, Math.PI * 2);
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = lw;
        c.stroke();
      }
    };
    const ring = c.createLinearGradient(-300, 0, 300, 0);
    for (const [k, color] of [
      [0, "#46beff"],
      [0.48, "#b1e1ff"],
      [0.52, "#ffddc1"],
      [1, "#ff8842"],
    ])
      ring.addColorStop(k, color);
    const floor = c.createRadialGradient(0, 0, 0, 0, 0, 286);
    floor.addColorStop(0, "#2a4866");
    floor.addColorStop(0.8, "#1e3853");
    floor.addColorStop(1, "#13283e");
    circle(304, "#091f37", 12, "#334c66");
    circle(297, "#ffffff20", 2);
    c.setLineDash([2, 9]);
    circle(289, ring, 6);
    c.setLineDash([]);
    c.shadowBlur = 10;
    c.shadowColor = "#80bdff66";
    circle(279, ring, 4, floor);
    c.shadowBlur = 0;
    for (const r of [65, 136, 207, 264]) circle(r, "#a8d5f02b", 1.5);
    for (let i = 0; i < 24; i++) {
      c.rotate(Math.PI / 12);
      c.beginPath();
      c.moveTo(0, 264);
      c.lineTo(0, i % 3 === 0 ? 209 : 249);
      c.strokeStyle = "#afcfe14d";
      c.lineWidth = i % 3 === 0 ? 3 : 1;
      c.stroke();
    }
    c.fillStyle = "#d2e9ff75";
    c.font = "italic 900 34px Arial";
    c.textAlign = "center";
    c.fillText("VS", 0, 12);
    const ready = this.mode === "ready";
    if (!ready)
      for (const p of this.players) {
        if (p.energy <= 0) continue;
        const t = p.timers;
        c.save();
        c.translate(p.x - 450, p.y - 325);
        const other = p.leashTarget;
        const ink = p.color === "#327bd2" ? "#70dcff" : "#ffb271";
        if (t.trail && p.marks.length) {
          c.save();
          for (const [idx, m] of p.marks.entries()) {
            c.globalAlpha = 0.17 + (0.52 * (idx + 1)) / p.marks.length;
            c.beginPath();
            c.arc(m.x - p.x, m.y - p.y, 19, 0, 2 * Math.PI);
            c.fillStyle = ink;
            c.fill();
          }
          c.restore();
        }
        if (t.center) {
          c.save();
          c.translate(450 - p.x, 325 - p.y);
          c.setLineDash([9, 5]);
          circle(125, ink, 2, "#63ffb714");
          c.restore();
        }
        if (t.mine || p.mineFlash) {
          c.save();
          c.translate(p.mine.x - p.x, p.mine.y - p.y);
          if (t.mine > 3) c.setLineDash([6, 7]);
          circle(
            75,
            t.mine > 3 ? ink : "#ff816a",
            2,
            p.mineFlash ? "#ff995577" : "#fb73511c",
          );
          circle(8, ink, 2, "#ff816a");
          c.restore();
        }
        if (t.recall) {
          c.save();
          c.translate(p.origin.x - p.x, p.origin.y - p.y);
          c.setLineDash([5, 6]);
          circle(44, ink, 2);
          circle(27 * t.recall, ink, 1.6);
          c.restore();
        }
        if (p.feedWave > 0) {
          circle(175, "#7bffc3", 2, "#7bffc31c");
          if (!this.lowMotion)
            circle(175 * (1 - p.feedWave / 0.45), "#7bffc3", 3);
        }
        if (p.arcs.length) {
          c.save();
          c.beginPath();
          for (const [i, point] of p.arcs.entries()) {
            const x = point.x - p.x,
              y = point.y - p.y;
            if (i === 0) c.moveTo(x, y);
            else {
              const previous = p.arcs[i - 1];
              const dx = point.x - previous.x,
                dy = point.y - previous.y;
              c.lineTo(x - dx * 0.6 + dy * 0.07, y - dy * 0.6 - dx * 0.07);
              c.lineTo(x - dx * 0.4 - dy * 0.07, y - dy * 0.4 + dx * 0.07);
              c.lineTo(x, y);
            }
          }
          c.strokeStyle = "#ffe675";
          c.lineWidth = 3;
          c.stroke();
          c.restore();
        }
        if (t.leash && other?.energy > 0) {
          const dx = other.x - p.x,
            dy = other.y - p.y;
          c.save();
          if (Math.hypot(dx, dy) < 145) c.setLineDash([4, 8]);
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(dx, dy);
          c.lineWidth = 2.5;
          c.strokeStyle = ink;
          c.stroke();
          c.restore();
        }
        if (t.echo || p.soundWave) {
          circle(175, ink + "60", 1.5);
          if (p.soundWave)
            circle(
              this.lowMotion ? 175 : 175 * (1 - p.soundWave / 0.32),
              ink,
              3,
            );
        }
        if (t.cushion || t.mirror || t.cut || t.spinDrain || t.siphoned) {
          c.save();
          c.setLineDash(t.cut ? [3, 9] : [16, 5]);
          circle(55, t.cut ? "#ffad81" : t.siphoned ? "#c3a4f8" : ink, 3);
          c.restore();
        }
        if (t.crescendo || t.mend) {
          c.save();
          c.lineWidth = 4;
          c.strokeStyle = t.mend ? "#87ffbf" : "#ffdc85";
          c.beginPath();
          c.arc(
            0,
            0,
            64,
            -Math.PI / 2,
            -Math.PI / 2 +
              Math.PI * 2 * (t.mend ? 1 - t.mend / 2 : (p.combo + 1) / 3),
          );
          c.stroke();
          c.restore();
        }
        if (t.flare || p.blast) {
          const color = p.blast ? "#ffd67a" : "#ffb442";
          circle(185, color, 2, p.blast ? "#ff96204a" : "#ff9f1014");
          if (t.flare) circle(185 * (1 - t.flare / 1.2), color, 3);
        }
        if (p.wave) circle(190 * (1 - p.wave / 0.28), "#8ddaff", 4);
        if (t.gravity || t.tide || t.gust) {
          c.save();
          c.setLineDash([18, 12]);
          c.rotate(this.time * (this.lowMotion ? 0 : 2));
          for (let j = 0; j < 3; j++)
            circle(
              80 +
                ((((j * 36 + (t.gravity ? -1 : 1) * this.time * 54) % 108) +
                  108) %
                  108),
              t.gravity ? "#c598ff90" : "#75e0ff90",
              2,
            );
          c.restore();
        }
        if (t.orbit) {
          circle(101, "#a5edff70", 1.5);
          const orb = satellite(p);
          c.save();
          c.translate(orb.x - p.x, orb.y - p.y);
          circle(10, "#ffffff", 2, "#7fcfff");
          c.restore();
        }
        if (t.vine) {
          c.save();
          c.translate(p.trap.x - p.x, p.trap.y - p.y);
          circle(92, "#9ae596", 2, "#90ff7c20");
          c.setLineDash([6, 8]);
          circle(74, "#9ae59690", 2);
          c.restore();
        }
        if (t.burn || t.frost || t.barrier || t.rescue || t.armor || t.shell)
          circle(
            61,
            t.burn
              ? "#ff8642"
              : t.frost
                ? "#93efff"
                : t.rescue
                  ? "#66f9b1"
                  : "#cddfff",
            3,
          );
        if (t.gear || t.sprint || t.tailwind) {
          c.rotate(Math.atan2(p.vy, p.vx));
          c.strokeStyle = "#ffe497";
          c.lineWidth = 3;
          const lines = t.gear ? 1 + p.gear : 3;
          for (let j = 0; j < lines; j++) {
            const y = (j - (lines - 1) / 2) * 13;
            c.beginPath();
            c.moveTo(-48, y);
            c.lineTo(-94 + Math.abs(y), y);
            c.stroke();
          }
        }
        c.restore();
      }
    for (const p of this.players) {
      if (p.energy <= 0) continue;
      c.save();
      c.translate(p.x - 450, p.y - 325);
      const color = p.team ? "#ff944e" : "#5cc4ff";
      const radius = 57;
      if (p.timers.focus) {
        c.save();
        circle(62, "#ffe382", 2.5);
        c.fillStyle = "#ffe382";
        for (let j = 0; j < 4; j++) {
          c.fillRect(50, -2, 22, 4);
          c.rotate(Math.PI / 2);
        }
        c.restore();
      }
      if (p.timers.pass || p.timers.received) {
        c.save();
        if (p.timers.pass) c.setLineDash([8, 6]);
        circle(59, "#7efce0", 3);
        c.restore();
      }
      const glow = c.createRadialGradient(0, 0, 0, 0, 0, radius * 1.45);
      glow.addColorStop(0, color + "88");
      glow.addColorStop(1, color + "00");
      circle(radius * 1.45, null, 0, glow);
      if (p.supportFlash > 0 || p.healFlash > 0 || p.timers.fortify)
        circle(radius + 8, "#70ffb6", 3);
      if (p.flash > 0 || p.timers.guard || p.timers.absorb) {
        const spread = this.lowMotion
          ? 0
          : p.flash > 0
            ? (0.85 - p.flash) * 56
            : 0;
        circle(
          radius + 12 + spread,
          p.timers.regen || p.timers.absorb ? "#82ffc5" : color,
          p.timers.guard ? 7 : 3,
        );
      }
      if (!ready) {
        const label =
          p.healFlash > 0
            ? p.healAmount < 0.05
              ? "微量恢复"
              : "+" + Number(p.healAmount.toFixed(1))
            : p.flash > 0
              ? skills[p.skill].name
              : p.timers.stun
                ? "定身"
                : p.timers.burn
                  ? "灼烧"
                  : p.timers.frost
                    ? "冰冻"
                    : p.timers.gear
                      ? "档位 " + p.gear
                      : p.timers.jam
                        ? "封锁"
                        : p.timers.slow
                          ? "减速"
                          : p.timers.slide
                            ? "失控"
                            : "";
        const status =
          label ||
          (p.timers.focus
            ? "集火"
            : p.timers.received
              ? "接球强化"
              : p.timers.pass
                ? "传球"
                : "");
        if (status) {
          c.font = "bold 18px sans-serif";
          c.fillStyle = p.healFlash > 0 ? "#8affc6" : "#fff";
          c.fillText(status, 0, p.y < 112 ? 82 : -83);
        }
      }
      c.save();
      c.translate(0, p.y < 112 ? 58 : -radius - 5);
      c.fillStyle = "#0a203eee";
      c.fillRect(-34, -10, 68, 20);
      c.font = "bold 15px sans-serif";
      c.fillStyle = color;
      c.fillText((p.team ? "橙" : "蓝") + p.number, -15, 5);
      c.fillStyle = "#40566d";
      c.fillRect(3, -3, 27, 6);
      c.fillStyle = color;
      c.fillRect(3, -3, (27 * p.energy) / 100, 6);
      c.restore();
      c.rotate(p.angle);
      const img = p.img;
      if (img?.complete && img.naturalWidth) {
        const factor =
          (radius * 1.85) / Math.max(img.naturalWidth, img.naturalHeight);
        c.globalAlpha = p.hit > 0 && !this.lowMotion ? 0.65 : 1;
        c.shadowBlur = 5;
        c.shadowColor = "#061c32";
        c.drawImage(
          img,
          (-img.naturalWidth * factor) / 2,
          (-img.naturalHeight * factor) / 2,
          img.naturalWidth * factor,
          img.naturalHeight * factor,
        );
        if (p.shape && this.showOutline) {
          c.globalAlpha = 1;
          c.shadowBlur = 0;
          c.strokeStyle = color;
          c.lineWidth = ready ? 1.65 : 2.4;
          c.lineCap = "round";
          c.stroke(p.shape.path);
        }
      }
      c.restore();
    }
    if (!this.lowMotion)
      for (const p of this.particles) {
        c.globalAlpha = Math.min(1, p.life * 2);
        c.fillStyle = p.color;
        c.fillRect(p.x - 450, p.y - 325, 5, 5);
      }
    c.globalAlpha = 1;
  }
}
