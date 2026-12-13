// Draws a fish from its species parameters: body depth, tail, dorsal fin,
// snout and belly shape, in its own palette, with eye, gill, scale arcs and
// a fin flutter. The same drawing serves the shadow in the water, the leap
// on the line, the catch card and the log book.
export function drawFish(ctx, species, x, y, len, angle = 0, opts = {}) {
  const [depth, tail, dorsal, snout, belly] = species.shape;
  const [body, dark, light] = species.colors;
  const h = len * 0.34 * depth + len * 0.08;
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  if (opts.flip) ctx.scale(-1, 1);
  ctx.globalAlpha = opts.alpha ?? 1;
  const wag = Math.sin((opts.t ?? 0) * 9 + (opts.phase ?? 0)) * len * 0.05 * (opts.wag ?? 1);
  // tail fin
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(-len * 0.42, 0);
  ctx.quadraticCurveTo(-len * (0.42 + 0.22 * tail), -h * (0.7 + tail * 0.5) + wag, -len * (0.42 + 0.30 * tail), -h * (0.25 + tail * 0.55) + wag);
  ctx.quadraticCurveTo(-len * 0.52, wag * 0.4, -len * (0.42 + 0.30 * tail), h * (0.25 + tail * 0.55) + wag);
  ctx.quadraticCurveTo(-len * (0.42 + 0.22 * tail), h * (0.7 + tail * 0.5) + wag, -len * 0.42, 0);
  ctx.fill();
  // body
  const grad = ctx.createLinearGradient(0, -h, 0, h);
  grad.addColorStop(0, dark); grad.addColorStop(0.45, body); grad.addColorStop(1, light);
  ctx.fillStyle = opts.silhouette ? dark : grad;
  ctx.beginPath();
  ctx.moveTo(len * (0.34 + snout * 0.16), 0);
  ctx.bezierCurveTo(len * 0.28, -h * (0.9 + dorsal * 0.25), -len * 0.18, -h, -len * 0.44, -h * 0.18);
  ctx.bezierCurveTo(-len * 0.30, h * (0.55 + belly * 0.5), len * 0.16, h * (0.8 + belly * 0.45), len * (0.34 + snout * 0.16), 0);
  ctx.fill();
  if (!opts.silhouette) {
    // dorsal fin
    ctx.fillStyle = dark; ctx.globalAlpha *= 0.9;
    ctx.beginPath();
    ctx.moveTo(len * 0.12, -h * 0.82);
    ctx.quadraticCurveTo(-len * 0.05, -h * (1.25 + dorsal * 0.8), -len * 0.26, -h * 0.72);
    ctx.quadraticCurveTo(-len * 0.05, -h * 0.95, len * 0.12, -h * 0.82);
    ctx.fill(); ctx.globalAlpha = opts.alpha ?? 1;
    // pectoral fin
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(len * 0.16, h * 0.25);
    ctx.quadraticCurveTo(len * 0.02, h * (0.85 + wag / Math.max(1, len)), -len * 0.08, h * 0.55);
    ctx.quadraticCurveTo(len * 0.04, h * 0.30, len * 0.16, h * 0.25);
    ctx.fill();
    // scale arcs
    ctx.strokeStyle = 'rgba(255,255,255,0.20)'; ctx.lineWidth = Math.max(1, len * 0.008);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
      ctx.beginPath();
      ctx.arc(len * (0.14 - i * 0.11), -h * 0.35 + j * h * 0.36, len * 0.055, -0.9, 0.9);
      ctx.stroke();
    }
    // gill + eye + mouth
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = Math.max(1.2, len * 0.012);
    ctx.beginPath(); ctx.arc(len * 0.24, 0, h * 0.62, -1.1, 1.1); ctx.stroke();
    ctx.fillStyle = '#10161c';
    ctx.beginPath(); ctx.arc(len * (0.30 + snout * 0.08), -h * 0.22, Math.max(2, len * 0.028), 0, 7); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(len * (0.30 + snout * 0.08) + len * 0.01, -h * 0.28, Math.max(0.8, len * 0.010), 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.moveTo(len * (0.34 + snout * 0.16), h * 0.06); ctx.quadraticCurveTo(len * 0.30, h * 0.16, len * 0.24, h * 0.14); ctx.stroke();
  }
  ctx.restore();
}

export function drawShadowFish(ctx, species, x, y, len, t, phase) {
  drawFish(ctx, species, x, y, len, Math.sin(t * 0.7 + phase) * 0.08,
    { silhouette: true, alpha: 0.34, t, phase, wag: 0.7, flip: Math.sin(t * 0.22 + phase) > 0 });
}
