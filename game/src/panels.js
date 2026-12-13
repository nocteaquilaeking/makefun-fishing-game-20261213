// Interface that stays out of the water: a slim top bar (where, when, what
// the day is worth), the tension gauge during a fight, the catch card, and
// the log / shop / dawn panels that show what the night earned.
import { SPECIES, TIMES, RARITY, RARITY_COLOR } from './species-data.js';
import { WATERS, RODS, LINES, LURES, CONTRACTS } from './waters-gear.js';
import { dayWorth, speciesSeen, contractMet, contractProgress } from './state.js';
import { MOODS } from './fight.js';
import { drawFish } from './fish-render.js';

export const FONT = 'Georgia, serif';
export function panel(ctx, x, y, w, h, alpha = 0.88) {
  ctx.fillStyle = `rgba(8,22,36,${alpha})`;
  ctx.strokeStyle = 'rgba(150,200,225,0.45)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.stroke();
}
export function text(ctx, s, x, y, size = 18, color = '#eaf4fa', align = 'left', bold = false) {
  ctx.fillStyle = color; ctx.font = `${bold ? 'bold ' : ''}${size}px ${FONT}`;
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
}

export function drawTopBar(ctx, g) {
  panel(ctx, 18, 14, 1244, 56, 0.82);
  const w = WATERS[g.water];
  text(ctx, 'MOONGLASS ANGLER', 38, 42, 24, '#f7d98a', 'left', true);
  text(ctx, `${w.name} · ${w.depth} · ${'★'.repeat(w.diff)}${'☆'.repeat(5 - w.diff)}`, 330, 42, 19, '#dceef8');
  text(ctx, `${TIMES[g.time]} · ${g.weather}`, 700, 42, 19, '#b8d4e8');
  text(ctx, `🎣 ${g.catchLog.length} caught`, 930, 42, 19, '#a8e8b8', 'left', true);
  text(ctx, `Day worth ${dayWorth(g)}c · ${g.coins}c`, 1242, 42, 19, '#f7d98a', 'right', true);
}

export function drawWaterPicker(ctx, g) {
  panel(ctx, 18, 566, 700, 138, 0.86);
  text(ctx, 'WATERS — keys 1–6 or click · spots & times decide what bites', 38, 590, 16, '#9fc3d8', 'left', true);
  WATERS.forEach((w, i) => {
    const x = 38 + i * 112, active = i === g.water;
    ctx.fillStyle = active ? 'rgba(247,190,90,0.22)' : 'rgba(255,255,255,0.05)';
    ctx.strokeStyle = active ? '#f2b04e' : 'rgba(150,200,225,0.35)'; ctx.lineWidth = active ? 2.4 : 1.2;
    ctx.beginPath(); ctx.roundRect(x, 606, 104, 84, 10); ctx.fill(); ctx.stroke();
    const grad = ctx.createLinearGradient(0, 606, 0, 690);
    grad.addColorStop(0, w.sky[1]); grad.addColorStop(0.55, w.water[0]); grad.addColorStop(1, w.water[1]);
    ctx.fillStyle = grad; ctx.beginPath(); ctx.roundRect(x + 5, 611, 94, 40, 7); ctx.fill();
    text(ctx, `${i + 1}. ${w.name.split(' ')[0]}`, x + 52, 664, 14.5, active ? '#f7d98a' : '#dceef8', 'center', true);
    text(ctx, w.name.split(' ').slice(1).join(' ') || w.depth, x + 52, 681, 12.5, '#9fc3d8', 'center');
  });
  panel(ctx, 732, 566, 530, 138, 0.86);
  text(ctx, 'GEAR — gear changes the cast', 752, 590, 16, '#9fc3d8', 'left', true);
  text(ctx, `Rod: ${RODS[g.rod].name} (reach ${Math.round(RODS[g.rod].reach * 100)}%)`, 752, 618, 17, '#eaf4fa');
  text(ctx, `Line: ${LINES[g.line].name} (holds ${LINES[g.line].tension.toFixed(2)}× tension)`, 752, 644, 17, '#eaf4fa');
  text(ctx, `Lure: ${LURES[g.lure].name} (sink ${LURES[g.lure].sink.toFixed(2)}, luck +${LURES[g.lure].luck})`, 752, 670, 17, '#eaf4fa');
  text(ctx, `Casts left tonight: ${g.castsLeft} · L log · B shop`, 1242, 590, 15, '#f7d98a', 'right', true);
}

export function drawTensionGauge(ctx, g) {
  const f = g.fight; if (!f) return;
  const mood = MOODS[f.mood];
  panel(ctx, 390, 86, 500, 118, 0.9);
  const s = SPECIES[f.species];
  text(ctx, `${s.name} · ${f.kg.toFixed(1)} kg · ${RARITY[s.rarity]}`, 640, 112, 22, RARITY_COLOR[s.rarity], 'center', true);
  text(ctx, mood.label, 640, 142, 21, mood.color, 'center', true);
  // tension bar with the safe band
  const bx = 430, bw = 420, by = 162;
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, 18, 9); ctx.fill();
  const safe = ctx.createLinearGradient(bx, 0, bx + bw, 0);
  safe.addColorStop(0, '#5ab0e8'); safe.addColorStop(0.45, '#7fd08a'); safe.addColorStop(0.78, '#f2c14e'); safe.addColorStop(1, '#f26e5a');
  ctx.fillStyle = safe; ctx.beginPath(); ctx.roundRect(bx, by, bw * Math.min(1, f.tension), 18, 9); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(bx + bw * 0.97, by - 3, 3, 24);
  text(ctx, 'TENSION', bx, by - 14, 12.5, '#9fc3d8', 'left', true);
  text(ctx, 'snap!', bx + bw, by - 14, 12.5, '#f2a49a', 'right', true);
  // stamina + distance
  text(ctx, `Fish stamina ${Math.max(0, Math.round(100 * f.stamina / f.staminaMax))}%`, 430, 196, 15, '#b8d4e8');
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.roundRect(560, 189, 140, 12, 6); ctx.fill();
  ctx.fillStyle = '#7fd08a'; ctx.beginPath(); ctx.roundRect(560, 189, 140 * Math.max(0, f.stamina / f.staminaMax), 12, 6); ctx.fill();
  text(ctx, `Distance ${Math.round(f.distance * 40)} m`, 850, 196, 15, '#b8d4e8', 'right');
}

export function drawCatchCard(ctx, g) {
  const c = g.lastCatch; if (!c) return;
  const s = SPECIES[c.species];
  panel(ctx, 740, 120, 470, 300, 0.94);
  text(ctx, 'CAUGHT!', 975, 152, 30, '#f7d98a', 'center', true);
  drawFish(ctx, s, 975, 232, 300, -0.06, { t: g.t, wag: 1.4 });
  text(ctx, s.name, 975, 306, 30, RARITY_COLOR[s.rarity], 'center', true);
  text(ctx, `${c.kg.toFixed(1)} kg · ${RARITY[s.rarity]} · worth ${c.value} coins`, 975, 340, 20, '#eaf4fa', 'center');
  text(ctx, `“${s.note}”`, 975, 368, 16, '#9fc3d8', 'center');
  text(ctx, `Catch #${g.catchLog.length} · day worth ${dayWorth(g)}c · SPACE to cast again`, 975, 398, 16, '#a8e8b8', 'center', true);
}

export function drawLogPanel(ctx, g) {
  panel(ctx, 90, 92, 1100, 560, 0.96);
  text(ctx, `CATCH LOG — ${g.catchLog.length} fish · ${speciesSeen(g)}/24 species · day worth ${dayWorth(g)} coins`, 640, 128, 27, '#f7d98a', 'center', true);
  const counts = new Map();
  for (const c of g.catchLog) { const e = counts.get(c.species) ?? { n: 0, best: 0 }; e.n++; e.best = Math.max(e.best, c.kg); counts.set(c.species, e); }
  SPECIES.forEach((s, i) => {
    const col = i % 4, row = Math.floor(i / 4), x = 130 + col * 272, y = 168 + row * 72;
    const e = counts.get(i);
    ctx.fillStyle = e ? 'rgba(247,190,90,0.10)' : 'rgba(255,255,255,0.04)';
    ctx.beginPath(); ctx.roundRect(x, y, 256, 62, 9); ctx.fill();
    drawFish(ctx, s, x + 52, y + 31, 84, 0, { alpha: e ? 1 : 0.28, silhouette: !e, t: g.t, phase: i });
    text(ctx, e ? s.name : '???', x + 104, y + 20, 15.5, e ? RARITY_COLOR[s.rarity] : '#6e8698', 'left', true);
    text(ctx, e ? `×${e.n} · best ${e.best.toFixed(1)} kg` : `${WATERS[s.water].name} · ${s.times.map(t => TIMES[t]).join('/')}`, x + 104, y + 42, 13, '#9fc3d8');
  });
  text(ctx, 'L or ESC to close · B for the shop', 640, 632, 16, '#9fc3d8', 'center');
}

export function drawShopPanel(ctx, g) {
  panel(ctx, 150, 92, 980, 560, 0.96);
  text(ctx, `HARBOR SHOP — sell the day (${dayWorth(g)}c) · you hold ${g.coins}c`, 640, 128, 27, '#f7d98a', 'center', true);
  const rows = [['RODS', RODS, 'rod'], ['LINES', LINES, 'line'], ['LURES', LURES, 'lure']];
  rows.forEach(([label, items, kind], r) => {
    const y = 176 + r * 128;
    text(ctx, label, 200, y, 18, '#9fc3d8', 'left', true);
    items.forEach((it, i) => {
      const x = 200 + i * 300, owned = g.owned[kind][i], equipped = g[kind] === i;
      ctx.fillStyle = equipped ? 'rgba(127,208,138,0.18)' : 'rgba(255,255,255,0.05)';
      ctx.strokeStyle = equipped ? '#7fd08a' : 'rgba(150,200,225,0.35)'; ctx.lineWidth = equipped ? 2.4 : 1.2;
      ctx.beginPath(); ctx.roundRect(x, y + 16, 284, 88, 11); ctx.fill(); ctx.stroke();
      text(ctx, it.name, x + 142, y + 42, 19, '#eaf4fa', 'center', true);
      text(ctx, it.note, x + 142, y + 66, 14.5, '#9fc3d8', 'center');
      text(ctx, equipped ? 'EQUIPPED' : owned ? 'click to equip' : `${it.price} coins — click to buy`, x + 142, y + 90, 15, equipped ? '#7fd08a' : '#f7d98a', 'center', true);
      g._shopHits = g._shopHits ?? []; g._shopHits.push({ x, y: y + 16, w: 284, h: 88, kind, i });
    });
  });
  text(ctx, 'S sell all catch · B or ESC to close', 640, 632, 16, '#9fc3d8', 'center');
}

export function drawDawnPanel(ctx, g) {
  panel(ctx, 240, 96, 800, 540, 0.96);
  text(ctx, 'DAWN — WHAT THE NIGHT WAS WORTH', 640, 140, 30, '#f7d98a', 'center', true);
  text(ctx, `${g.catchLog.length} fish landed · ${speciesSeen(g)}/24 species · day worth ${dayWorth(g)} coins`, 640, 182, 21, '#eaf4fa', 'center');
  if (g.best) {
    const s = SPECIES[g.best.species];
    drawFish(ctx, s, 640, 262, 340, -0.05, { t: g.t, wag: 1.2 });
    text(ctx, `Best catch: ${s.name} — ${g.best.kg.toFixed(1)} kg (${RARITY[s.rarity]})`, 640, 336, 22, RARITY_COLOR[s.rarity], 'center', true);
  }
  let y = 382;
  text(ctx, 'CONTRACTS', 640, y, 18, '#9fc3d8', 'center', true); y += 30;
  CONTRACTS.slice(0, 6).forEach((c, i) => {
    const met = contractMet(g, i);
    text(ctx, `${met ? '✓' : '·'} ${c.text} — ${Math.min(contractProgress(g, c), c.goal)}/${c.goal} · pays ${c.pay}c`, 640, y, 17, met ? '#7fd08a' : '#b8d4e8', 'center');
    y += 28;
  });
  text(ctx, 'SPACE — sell up and fish the next night', 640, 612, 18, '#f7d98a', 'center', true);
}

export function drawTitle(ctx, g) {
  panel(ctx, 300, 150, 680, 330, 0.88);
  text(ctx, 'MOONGLASS', 640, 222, 64, '#f7d98a', 'center', true);
  text(ctx, 'A N G L E R', 640, 282, 40, '#dceef8', 'center', true);
  text(ctx, '6 named waters × 4 times of night · 24 species · 9 gear pieces · 12 contracts', 640, 332, 18, '#a8e8b8', 'center', true);
  text(ctx, 'Cast far, read the bite, reel only when it rests.', 640, 366, 18, '#b8d4e8', 'center');
  text(ctx, 'Mashing snaps the line. The deep reads you back.', 640, 394, 18, '#b8d4e8', 'center');
  text(ctx, 'SPACE / click — begin the night', 640, 442, 21, '#f7d98a', 'center', true);
}
