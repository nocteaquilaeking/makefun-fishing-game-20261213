// Moonglass Angler — one night, six waters. Cast, wait, read the bite,
// fight by telegraph, log the catch, sell the day, buy better gear.
import { SPECIES, speciesFor, rollWeight, RARITY, RARITY_COLOR } from './species-data.js';
import { WATERS, RODS, LINES, LURES } from './waters-gear.js';
import { newGame, recordCatch, dayWorth, advanceTime } from './state.js';
import { startFight, updateFight, MOODS } from './fight.js';
import { drawScene, drawLine, W, H, HORIZON } from './scene-render.js';
import { drawFish, drawShadowFish } from './fish-render.js';
import { drawTopBar, drawWaterPicker, drawTensionGauge, drawCatchCard, drawLogPanel, drawShopPanel, drawDawnPanel, drawTitle, panel, text } from './panels.js';
import { attachInput } from './input.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const g = newGame(Number(params.get('seed') ?? 7));
let shadows = [];
function refreshShadows() {
  shadows = [];
  for (let i = 0; i < 7; i++) {
    const sp = speciesFor(g.water, g.time, g.rng, 0.2);
    shadows.push({ sp, x: 430 + g.rng() * 760, y: 470 + g.rng() * 190, len: 60 + g.rng() * 110, phase: g.rng() * 9, speed: 6 + g.rng() * 14 });
  }
}
refreshShadows();

function say(msg, t = 2.6) { g.message = msg; g.messageT = t; }
function beginAim() { g.phase = 'aim'; g.power = 0; g.charging = false; g.lurePos = null; refreshShadows(); }

function throwCast() {
  const reach = RODS[g.rod].reach;
  const dist = 0.25 + g.power * 0.75 * reach;
  g.lurePos = { x: 360 + dist * 800, y: 452 + dist * 150, sink: 0, vx: 0 };
  g.phase = 'wait'; g.castsLeft--; advanceTime(g);
  g.biteAt = g.t + 1.6 + g.rng() * 3.4 / (0.6 + LURES[g.lure].flutter);
  g.pendingSpecies = speciesFor(g.water, g.time, g.rng, LURES[g.lure].luck + dist * 0.5);
  sfx.cast(); setTimeout(() => sfx.plip(), 260);
  say(dist > 0.8 ? 'A long cast — deep water, bigger shadows…' : 'The lure settles. Watch the shadows circle.');
}

function strike() {
  const sp = g.pendingSpecies, kg = rollWeight(SPECIES[sp], g.rng);
  g.fight = startFight(g, sp, kg); g.phase = 'fight';
  sfx.hook(); say('Hooked! Read its mood — reel only when it rests.', 3);
}

function endFight() {
  const f = g.fight;
  if (f.result === 'landed') {
    const entry = recordCatch(g, f.species, f.kg);
    g.phase = 'landed'; sfx.landed(SPECIES[f.species].rarity); sfx.splash();
    say(`${SPECIES[f.species].name} landed — ${entry.kg.toFixed(1)} kg, worth ${entry.value}c.`);
  } else {
    g.phase = 'aim';
    if (f.result === 'snapped') { sfx.snap(); say('SNAP! Too much tension — give line when it surges.'); }
    else if (f.result === 'slack') say('The hook fell out — keep some tension on.');
    else say('It ran to the deep and was gone. Reel during rests.');
    if (g.castsLeft <= 0) g.phase = 'dawn'; else beginAim();
  }
  g.fight = null;
}

const input = attachInput(canvas, {
  press(code) {
    if (code >= 'Digit1' && code <= 'Digit6' && (g.phase === 'aim' || g.phase === 'title')) {
      g.water = Number(code.slice(5)) - 1; g.phase = 'aim'; refreshShadows();
      say(`${WATERS[g.water].name} — ${WATERS[g.water].blurb}`);
      return;
    }
    if (code === 'KeyL') { g.panel = g.panel === 'log' ? null : 'log'; return; }
    if (code === 'KeyB') { g.panel = g.panel === 'shop' ? null : 'shop'; g._shopHits = []; return; }
    if (code === 'Escape') { g.panel = null; return; }
    if (code === 'KeyS' && g.panel === 'shop') {
      const worth = dayWorth(g); g.coins += worth; g.catchLog = []; g.best = null; sfx.coin();
      say(`Sold the day for ${worth} coins.`); return;
    }
    if (code !== 'Space' && code !== 'Mouse') return;
    if (g.panel) return;
    if (g.phase === 'title') { beginAim(); say('Hold to charge the cast, release to throw.'); }
    else if (g.phase === 'aim') { g.charging = true; g.power = 0; }
    else if (g.phase === 'bite') strike();
    else if (g.phase === 'landed') { if (g.castsLeft <= 0) g.phase = 'dawn'; else beginAim(); }
    else if (g.phase === 'dawn') {
      g.coins += dayWorth(g); g.catchLog = []; g.best = null; g.castsLeft = 14; g.time = 0; g.night++;
      beginAim(); say(`Night ${g.night}. The tide is new; so are the fish.`);
    }
  },
  release(code) {
    if ((code === 'Space' || code === 'Mouse') && g.phase === 'aim' && g.charging) {
      g.charging = false; throwCast();
    }
  },
  click(x, y) {
    if (g.panel === 'shop' && g._shopHits) {
      for (const hit of g._shopHits) {
        if (x >= hit.x && x <= hit.x + hit.w && y >= hit.y && y <= hit.y + hit.h) {
          const items = { rod: RODS, line: LINES, lure: LURES }[hit.kind];
          if (g.owned[hit.kind][hit.i]) { g[hit.kind] = hit.i; sfx.coin(); }
          else if (g.coins >= items[hit.i].price) {
            g.coins -= items[hit.i].price; g.owned[hit.kind][hit.i] = true; g[hit.kind] = hit.i; sfx.coin();
            say(`${items[hit.i].name} — ${items[hit.i].note}`);
          } else say('Not enough coins — sell the day first (S).');
        }
      }
      return;
    }
    if (g.phase === 'aim' && y > 600 && x < 730) {
      const i = Math.floor((x - 38) / 112);
      if (i >= 0 && i < 6) { g.water = i; refreshShadows(); say(`${WATERS[i].name} — ${WATERS[i].blurb}`); }
    }
  },
});

function update(dt) {
  g.t += dt; g.messageT = Math.max(0, g.messageT - dt);
  for (const s of shadows) { s.x += Math.sin(g.t * 0.22 + s.phase) * s.speed * dt; s.y += Math.cos(g.t * 0.5 + s.phase) * 4 * dt; }
  if (g.charging) g.power = Math.min(1, g.power + dt * 0.85);
  if (g.phase === 'wait' && g.lurePos) {
    g.lurePos.sink = Math.min(1, g.lurePos.sink + dt * 0.35 * LURES[g.lure].sink);
    if (g.t >= g.biteAt) { g.phase = 'bite'; g.biteWindow = 0.85; sfx.bite(); }
  }
  if (g.phase === 'bite') {
    g.biteWindow -= dt;
    if (g.biteWindow <= 0) { say('Too slow — it tasted the hook and left.'); if (g.castsLeft <= 0) g.phase = 'dawn'; else beginAim(); }
  }
  if (g.phase === 'fight' && g.fight) {
    const reeling = input.isHeld();
    if (reeling && Math.random() < 0.35) sfx.reel();
    updateFight(g, dt, reeling);
    if (g.fight.result) endFight();
  }
}

function drawFightFish() {
  const f = g.fight, s = SPECIES[f.species];
  const fx = 430 + f.distance * 640;
  const leap = f.leapT > 0 ? Math.sin((0.9 - f.leapT) / 0.9 * Math.PI) : 0;
  const fy = 540 - leap * 190 + Math.sin(g.t * 2.4) * 6;
  // splash + rings where it breaks the surface
  ctx.strokeStyle = 'rgba(220,242,250,0.75)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(fx, 548, 46 + i * 34 + Math.sin(g.t * 3 + i) * 6, 9 + i * 4, 0, 0, 7); ctx.stroke(); }
  if (leap > 0.05 || f.splash > 0) {
    ctx.fillStyle = 'rgba(235,248,252,0.9)';
    for (let i = 0; i < 26; i++) {
      const a = i / 26 * Math.PI, r = 30 + (i % 5) * 22;
      ctx.beginPath(); ctx.arc(fx + Math.cos(a) * r, 548 - Math.sin(a) * r * (0.5 + leap * 0.7), 2.6 + (i % 3), 0, 7); ctx.fill();
    }
  }
  const len = 140 + Math.min(165, f.kg * 5);
  drawFish(ctx, s, fx, fy, len, -0.5 * leap + Math.sin(g.t * 3) * 0.06, { t: g.t, wag: 2.2, flip: true });
  drawLine(ctx, g, fx - len * 0.46, fy + len * 0.05, f.tension);
  // the log strip: what is already in the bucket tonight
  panel(ctx, 18, 632, 760, 74, 0.85);
  text(ctx, `IN THE BUCKET — ${g.catchLog.length} fish · day worth ${dayWorth(g)}c`, 38, 650, 15, '#9fc3d8', 'left', true);
  g.catchLog.slice(-8).forEach((c, i) => drawFish(ctx, SPECIES[c.species], 86 + i * 88, 682, 68, 0, { t: g.t, phase: i * 2 }));
  if (!g.catchLog.length) text(ctx, 'nothing yet — this one counts', 38, 686, 16, '#b8d4e8');
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  drawScene(ctx, g);
  for (const s of shadows) if (g.phase !== 'fight') drawShadowFish(ctx, SPECIES[s.sp], s.x, s.y, s.len, g.t, s.phase);
  if (g.lurePos && (g.phase === 'wait' || g.phase === 'bite' || g.phase === 'aim')) {
    const { x, y, sink } = g.lurePos;
    const bobY = y + Math.sin(g.t * 2.6) * 3;
    ctx.strokeStyle = 'rgba(220,242,250,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, bobY + 6, 26 + Math.sin(g.t * 3) * 5, 6, 0, 0, 7); ctx.stroke();
    drawLine(ctx, g, x, bobY, 0.18);
    ctx.fillStyle = '#f26e5a'; ctx.beginPath(); ctx.arc(x, bobY, 8, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, bobY - 4, 8, Math.PI, 0); ctx.fill();
    // the lure below, fluttering at depth
    const ly = bobY + 26 + sink * 90;
    ctx.strokeStyle = 'rgba(230,242,248,0.5)'; ctx.beginPath(); ctx.moveTo(x, bobY); ctx.lineTo(x + Math.sin(g.t * 3.4) * 12, ly); ctx.stroke();
    ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.ellipse(x + Math.sin(g.t * 3.4) * 12, ly, 7, 12, 0.5, 0, 7); ctx.fill();
    text(ctx, `lure depth ${(sink * 9).toFixed(1)} m`, x + 18, ly, 14, '#b8d4e8');
    if (g.phase === 'bite') {
      text(ctx, '❗ BITE — STRIKE!', x, bobY - 64, 34, '#f7d98a', 'center', true);
      ctx.strokeStyle = '#f7d98a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, bobY, 30 + Math.sin(g.t * 14) * 7, 0, 7); ctx.stroke();
    }
  }
  if (g.phase === 'fight' && g.fight) drawFightFish();
  drawTopBar(ctx, g);
  if (g.phase === 'title') drawTitle(ctx, g);
  if (g.phase === 'aim' && !g.panel) {
    drawWaterPicker(ctx, g);
    if (g.charging) {
      panel(ctx, 430, 452, 420, 64, 0.9);
      text(ctx, 'CAST POWER — release to throw', 640, 472, 16, '#9fc3d8', 'center', true);
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.roundRect(452, 488, 376, 16, 8); ctx.fill();
      ctx.fillStyle = g.power > 0.85 ? '#f26e5a' : '#7fd08a';
      ctx.beginPath(); ctx.roundRect(452, 488, 376 * g.power, 16, 8); ctx.fill();
    } else text(ctx, 'Hold SPACE / mouse to charge the cast · 1–6 pick a water · L log · B shop', 640, 540, 18, '#eaf4fa', 'center', true);
  }
  if (g.phase === 'wait') text(ctx, 'Jig with taps… watch for the bite', 640, 540, 18, '#dceef8', 'center', true);
  if (g.phase === 'fight') drawTensionGauge(ctx, g);
  if (g.phase === 'landed') drawCatchCard(ctx, g);
  if (g.messageT > 0 && g.phase !== 'landed') {
    panel(ctx, 290, 78, 700, 44, 0.85);
    text(ctx, g.message, 640, 100, 17.5, '#f7e6b0', 'center', true);
  }
  if (g.panel === 'log') drawLogPanel(ctx, g);
  if (g.panel === 'shop') { g._shopHits = []; drawShopPanel(ctx, g); }
  if (g.phase === 'dawn' && !g.panel) drawDawnPanel(ctx, g);
}

// ---- staged screenshot states: real renders of the game's own code ----
function stage(shot) {
  const seedCatch = [[1, 1.1], [3, 0.9], [6, 3.4], [9, 1.5], [13, 5.2], [7, 2.1], [10, 2.8], [4, 3.9]];
  if (shot === 'cover') {
    g.water = 5; g.time = 2; g.phase = 'fight'; g.castsLeft = 6; g.coins = 214;
    g.rod = 1; g.line = 1; g.lure = 1;
    for (const [sp, kg] of seedCatch) { g.water = SPECIES[sp].water; recordCatch(g, sp, kg); }
    g.water = 5;
    g.fight = startFight(g, 22, 41.5);
    Object.assign(g.fight, { mood: 'surge', tension: 0.74, distance: 0.58, leapT: 0.45, splash: 1, stamina: 1.35 });
    g.t = 12.4;
  } else if (shot === 'play') {
    g.water = 2; g.time = 1; g.phase = 'wait'; g.castsLeft = 11; g.coins = 96;
    for (const [sp, kg] of seedCatch.slice(0, 3)) recordCatch(g, sp, kg);
    g.lurePos = { x: 840, y: 498, sink: 0.72 }; g.biteAt = 1e9; g.t = 8.2; refreshShadows();
    g.phase = 'aim'; // show the waters + gear picker under the cast
    g.lurePos = { x: 840, y: 498, sink: 0.72 };
  } else if (shot === 'log') {
    g.water = 3; g.time = 1; g.phase = 'aim'; g.coins = 388; g.panel = 'log';
    for (const [sp, kg] of [...seedCatch, [12, 4.4], [18, 1.9], [14, 5.6], [20, 6.2], [5, 5.8], [11, 8.4]]) recordCatch(g, sp, kg);
    g.t = 20;
  } else if (shot === 'end') {
    g.water = 0; g.time = 3; g.phase = 'dawn'; g.coins = 512;
    for (const [sp, kg] of [...seedCatch, [12, 4.4], [23, 6.8], [19, 11.2]]) recordCatch(g, sp, kg);
    g.t = 30;
  }
  draw();
}
if (params.get('shot')) stage(params.get('shot'));
else { let last = performance.now(); const loop = (now) => { update(Math.min(0.05, (now - last) / 1000)); last = now; draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
window.__game = g;
