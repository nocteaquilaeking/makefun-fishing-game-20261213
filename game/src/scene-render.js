// The waters themselves: sky that carries the mood of the hour, moon and
// stars, layered headlands, a pier, and water with light on it. One visual
// identity across every frame — deep blue-green water, warm lamp gold.
import { WATERS } from './waters-gear.js';
import { TIMES } from './species-data.js';

export const W = 1280, H = 720, HORIZON = 400;
const SKY_BY_TIME = [
  ['#31456e', '#e88a5a', '#f7c98a'], // dusk
  ['#16264a', '#2e4a72', '#7a9ab8'], // night
  ['#0a142e', '#1c3054', '#4a6a94'], // deep night
  ['#3a4a72', '#e8a06e', '#fbe3ae'], // dawn
];

export function drawScene(ctx, g) {
  const water = WATERS[g.water], sky = SKY_BY_TIME[g.time];
  const grad = ctx.createLinearGradient(0, 0, 0, HORIZON);
  grad.addColorStop(0, sky[0]); grad.addColorStop(0.72, sky[1]); grad.addColorStop(1, sky[2]);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, HORIZON + 2);
  drawStars(ctx, g); drawMoon(ctx, g);
  drawHeadlands(ctx, g, water);
  drawWater(ctx, g, water);
  drawPierAndAngler(ctx, g, water);
}

function drawStars(ctx, g) {
  const n = [40, 150, 220, 30][g.time];
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < n; i++) {
    const x = (i * 173.3 + g.water * 61) % W, y = (i * 97.7) % 300;
    ctx.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(g.t * 0.8 + i));
    ctx.fillRect(x, y, i % 7 === 0 ? 2.4 : 1.4, i % 7 === 0 ? 2.4 : 1.4);
  }
  ctx.globalAlpha = 1;
}

function drawMoon(ctx, g) {
  const mx = 1050 - g.time * 130, my = 92 + g.time * 26;
  const glow = ctx.createRadialGradient(mx, my, 8, mx, my, 150);
  glow.addColorStop(0, 'rgba(250,240,205,0.55)'); glow.addColorStop(1, 'rgba(250,240,205,0)');
  ctx.fillStyle = glow; ctx.fillRect(mx - 160, my - 160, 320, 320);
  ctx.fillStyle = '#f7ecd0'; ctx.beginPath(); ctx.arc(mx, my, 34, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(210,195,160,0.5)';
  for (const [dx, dy, r] of [[-10, -6, 7], [12, 10, 5], [4, -16, 4]]) { ctx.beginPath(); ctx.arc(mx + dx, my + dy, r, 0, 7); ctx.fill(); }
  g._moonX = mx;
}

function drawHeadlands(ctx, g, water) {
  const layers = [
    { base: HORIZON - 96, amp: 58, color: 'rgba(38,58,84,0.75)', seed: 3 },
    { base: HORIZON - 46, amp: 40, color: 'rgba(24,42,60,0.9)', seed: 7 },
    { base: HORIZON - 6, amp: 22, color: '#14283c', seed: 11 },
  ];
  for (const L of layers) {
    ctx.fillStyle = L.color; ctx.beginPath(); ctx.moveTo(0, HORIZON);
    for (let x = 0; x <= W; x += 32) {
      const y = L.base - Math.abs(Math.sin(x * 0.004 * L.seed + g.water * 2.1)) * L.amp - Math.sin(x * 0.017 + L.seed) * 9;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, HORIZON); ctx.closePath(); ctx.fill();
  }
  // a lighthouse on the far point at the harbor and the deep
  if (g.water >= 3) {
    const lx = 1152, ly = HORIZON - 118;
    ctx.fillStyle = '#e8e2d4'; ctx.fillRect(lx, ly, 15, 62);
    ctx.fillStyle = '#c94e3e'; ctx.fillRect(lx, ly + 14, 15, 11); ctx.fillRect(lx, ly + 38, 15, 11);
    const beam = ctx.createLinearGradient(lx, ly, lx - 330, ly + 60);
    beam.addColorStop(0, 'rgba(250,230,160,0.35)'); beam.addColorStop(1, 'rgba(250,230,160,0)');
    ctx.fillStyle = beam; ctx.beginPath();
    ctx.moveTo(lx + 7, ly + 2); ctx.lineTo(lx - 330, ly + 26 + Math.sin(g.t * 0.4) * 26); ctx.lineTo(lx - 330, ly + 86 + Math.sin(g.t * 0.4) * 26);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f7d98a'; ctx.beginPath(); ctx.arc(lx + 7, ly + 2, 6, 0, 7); ctx.fill();
  }
  if (g.water === 2) { // Moonfall waterfall
    const fx = 180;
    const fall = ctx.createLinearGradient(0, 210, 0, HORIZON);
    fall.addColorStop(0, 'rgba(220,240,250,0.0)'); fall.addColorStop(0.25, 'rgba(220,240,250,0.75)'); fall.addColorStop(1, 'rgba(220,240,250,0.25)');
    ctx.fillStyle = fall; ctx.fillRect(fx, 216, 26, HORIZON - 216);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = 0; i < 14; i++) ctx.beginPath(), ctx.arc(fx + 13 + Math.sin(g.t * 3 + i * 2.4) * 20, HORIZON + 4 + (i % 4) * 5, 4 + (i % 3) * 3, 0, 7), ctx.fill();
  }
  if (g.water === 1) { // reeds
    ctx.strokeStyle = 'rgba(70,110,70,0.9)'; ctx.lineWidth = 3;
    for (let i = 0; i < 46; i++) {
      const x = 560 + i * 15.5, sway = Math.sin(g.t * 1.1 + i) * 6;
      ctx.beginPath(); ctx.moveTo(x, HORIZON + 66); ctx.quadraticCurveTo(x + sway, HORIZON - 30, x + sway * 1.8, HORIZON - 66 - (i % 5) * 12); ctx.stroke();
    }
  }
}

function drawWater(ctx, g, water) {
  const grad = ctx.createLinearGradient(0, HORIZON, 0, H);
  grad.addColorStop(0, water.water[0]); grad.addColorStop(1, water.water[1]);
  ctx.fillStyle = grad; ctx.fillRect(0, HORIZON, W, H - HORIZON);
  // moon glitter path
  const mx = g._moonX ?? 1050;
  for (let i = 0; i < 90; i++) {
    const y = HORIZON + 8 + i * 3.6, spread = 14 + i * 1.5;
    const x = mx + Math.sin(i * 12.9898 + Math.floor(g.t * 2.2)) * spread;
    ctx.fillStyle = `rgba(247,224,170,${0.34 - i * 0.003})`;
    ctx.fillRect(x, y, 12 + (i % 5) * 7, 2.2);
  }
  // drifting wave lines
  ctx.strokeStyle = 'rgba(190,225,240,0.20)'; ctx.lineWidth = 1.6;
  for (let row = 0; row < 9; row++) {
    ctx.beginPath();
    const y = HORIZON + 26 + row * 34;
    for (let x = 0; x <= W; x += 26) ctx.lineTo(x, y + Math.sin(x * 0.02 + g.t * (0.7 + row * 0.12) + row * 2) * 3.2);
    ctx.stroke();
  }
  // depth shading toward the far shelf
  const deep = ctx.createLinearGradient(760, 0, W, 0);
  deep.addColorStop(0, 'rgba(4,18,32,0)'); deep.addColorStop(1, 'rgba(4,18,32,0.42)');
  ctx.fillStyle = deep; ctx.fillRect(760, HORIZON, W - 760, H - HORIZON);
}

export function rodTip(g, bend = 0) {
  const baseX = 268, baseY = 468;
  const tipX = 268 + 238 - bend * 66, tipY = 468 - 208 + bend * 96;
  return { baseX, baseY, tipX, tipY, ctrlX: 268 + 150, ctrlY: 468 - 196 + bend * 30 };
}

function drawPierAndAngler(ctx, g, water) {
  // pier deck + pilings
  ctx.fillStyle = '#3a2c20'; ctx.fillRect(0, 496, 330, 16);
  ctx.fillStyle = '#4c3a29';
  for (let x = 6; x < 330; x += 34) ctx.fillRect(x, 496, 28, 5);
  ctx.fillStyle = '#2c2118';
  for (const x of [26, 128, 232, 308]) ctx.fillRect(x, 508, 17, 150);
  ctx.strokeStyle = 'rgba(200,230,245,0.35)'; ctx.lineWidth = 2;
  for (const x of [26, 128, 232, 308]) { ctx.beginPath(); ctx.ellipse(x + 8, 640 + Math.sin(g.t * 1.4 + x) * 3, 30, 6, 0, 0, 7); ctx.stroke(); }
  // lamp
  const lampGlow = ctx.createRadialGradient(96, 402, 4, 96, 402, 120);
  lampGlow.addColorStop(0, 'rgba(247,190,90,0.75)'); lampGlow.addColorStop(1, 'rgba(247,190,90,0)');
  ctx.fillStyle = lampGlow; ctx.fillRect(-30, 280, 260, 260);
  ctx.fillStyle = '#241a12'; ctx.fillRect(92, 404, 7, 94);
  ctx.fillStyle = '#f7be5a'; ctx.beginPath(); ctx.arc(96, 398, 11, 0, 7); ctx.fill();
  ctx.strokeStyle = '#241a12'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(96, 398, 14, 0, 7); ctx.stroke();
  // crates, bucket, coiled rope — the working pier
  ctx.fillStyle = '#54402c'; ctx.fillRect(28, 458, 52, 38); ctx.fillRect(40, 428, 42, 32);
  ctx.strokeStyle = '#33261a'; ctx.lineWidth = 2; ctx.strokeRect(28, 458, 52, 38); ctx.strokeRect(40, 428, 42, 32);
  ctx.fillStyle = '#7a8a94'; ctx.beginPath(); ctx.moveTo(150, 462); ctx.lineTo(186, 462); ctx.lineTo(180, 496); ctx.lineTo(156, 496); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(216, 490, 24, 7, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(216, 484, 17, 5, 0, 0, 7); ctx.stroke();
  drawAngler(ctx, g);
}

function drawAngler(ctx, g) {
  const bend = g.phase === 'fight' && g.fight ? 0.35 + g.fight.tension * 0.65
    : g.charging ? g.power * 0.5 : 0.12 + Math.sin(g.t * 1.3) * 0.03;
  const { baseX, baseY, tipX, tipY, ctrlX, ctrlY } = rodTip(g, bend);
  // body: coat, hat, legs — a silhouette with warm rim light
  ctx.fillStyle = '#1d2c3c';
  ctx.beginPath(); // coat
  ctx.moveTo(238, 496); ctx.quadraticCurveTo(228, 430, 240, 392); ctx.quadraticCurveTo(252, 372, 272, 376);
  ctx.quadraticCurveTo(292, 384, 290, 424); ctx.quadraticCurveTo(292, 466, 298, 496); ctx.closePath(); ctx.fill();
  ctx.fillRect(242, 490, 15, 10); ctx.fillRect(276, 490, 17, 10); // boots
  ctx.fillStyle = '#e8b98a'; ctx.beginPath(); ctx.arc(266, 360, 17, 0, 7); ctx.fill(); // head
  ctx.fillStyle = '#c96a3e'; // hat
  ctx.beginPath(); ctx.ellipse(266, 348, 30, 8, -0.08, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(266, 346, 17, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#f2b04e'; ctx.lineWidth = 3; // scarf
  ctx.beginPath(); ctx.moveTo(252, 378); ctx.quadraticCurveTo(238, 402, 230 + Math.sin(g.t * 2.2) * 5, 428); ctx.stroke();
  // arms to the rod grip
  ctx.strokeStyle = '#1d2c3c'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(282, 398); ctx.lineTo(baseX + 6, baseY - 16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(278, 420); ctx.lineTo(baseX - 4, baseY + 2); ctx.stroke();
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(baseX + 6, baseY - 16, 7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(baseX - 4, baseY + 2, 7, 0, 7); ctx.fill();
  // rod, bent by the fight
  ctx.strokeStyle = '#6e4a2c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(baseX - 26, baseY + 22); ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY); ctx.stroke();
  ctx.strokeStyle = '#a87c4e'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(baseX - 26, baseY + 22); ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY); ctx.stroke();
  // reel
  ctx.fillStyle = '#c9ccd2'; ctx.beginPath(); ctx.arc(baseX + 12, baseY + 6, 10, 0, 7); ctx.fill();
  ctx.fillStyle = '#5a646e'; ctx.beginPath(); ctx.arc(baseX + 12, baseY + 6, 5, 0, 7); ctx.fill();
  g._tip = { x: tipX, y: tipY };
}

export function drawLine(ctx, g, toX, toY, tension = 0.3) {
  const tip = g._tip ?? { x: 500, y: 270 };
  const sag = (1 - Math.min(1, tension)) * 90;
  ctx.strokeStyle = tension > 0.8 ? 'rgba(255,240,220,0.98)' : 'rgba(230,242,248,0.85)';
  ctx.lineWidth = tension > 0.8 ? 2.2 : 1.6;
  ctx.beginPath(); ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo((tip.x + toX) / 2, Math.max(tip.y, toY) + sag - 40, toX, toY);
  ctx.stroke();
}

export function timeLabel(g) { return TIMES[g.time]; }
