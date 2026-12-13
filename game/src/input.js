// Keyboard and mouse, unified: hold = charge cast / reel, release = throw,
// tap = strike. Number keys pick a water; L log, B shop, S sell, ESC close.
export function attachInput(canvas, handlers) {
  const held = new Set();
  const down = (code) => { if (!held.has(code)) { held.add(code); handlers.press(code); } };
  const up = (code) => { held.delete(code); handlers.release(code); };
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (e.code === 'Space') e.preventDefault();
    down(e.code);
  });
  window.addEventListener('keyup', (e) => up(e.code));
  canvas.addEventListener('mousedown', (e) => { const r = canvas.getBoundingClientRect(); handlers.click((e.clientX - r.left) * 1280 / r.width, (e.clientY - r.top) * 720 / r.height); down('Mouse'); });
  window.addEventListener('mouseup', () => up('Mouse'));
  canvas.addEventListener('touchstart', (e) => { e.preventDefault(); down('Mouse'); }, { passive: false });
  window.addEventListener('touchend', () => up('Mouse'));
  return { isHeld: () => held.has('Space') || held.has('Mouse') };
}
