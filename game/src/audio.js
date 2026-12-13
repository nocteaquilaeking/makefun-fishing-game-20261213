// Small WebAudio voice: cast whoosh, bite plip, reel clicks, splash, and a
// landing chord whose warmth follows the rarity. No audio files.
let ctx = null;
function ac() { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); return ctx; }
function tone(freq, dur, type = 'sine', gain = 0.12, slide = 0) {
  try {
    const a = ac(), o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, a.currentTime);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), a.currentTime + dur);
    g.gain.setValueAtTime(gain, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
    o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + dur);
  } catch { /* audio is garnish */ }
}
export const sfx = {
  cast: () => tone(620, 0.35, 'sine', 0.05, -420),
  plip: () => tone(880, 0.12, 'sine', 0.10, -300),
  bite: () => { tone(1180, 0.14, 'triangle', 0.16); setTimeout(() => tone(1180, 0.14, 'triangle', 0.16), 130); },
  hook: () => tone(340, 0.2, 'square', 0.06, 260),
  reel: () => tone(1500 + Math.random() * 300, 0.03, 'square', 0.018),
  splash: () => tone(220, 0.4, 'sine', 0.10, -140),
  snap: () => tone(1900, 0.18, 'sawtooth', 0.10, -1500),
  landed: (rarity = 0) => [392, 494, 587, 784].slice(0, 2 + rarity).forEach((f, i) => setTimeout(() => tone(f, 0.5, 'triangle', 0.12), i * 110)),
  coin: () => { tone(1320, 0.1, 'triangle', 0.1); setTimeout(() => tone(1760, 0.16, 'triangle', 0.1), 80); },
};
