// The fight is read, not mashed. The fish telegraphs its mood — SURGE, REST,
// DIVE, SHAKE — and the player reels only in the safe windows. Tension lives
// in a gauge: too high and the line snaps, too slack and the hook falls out.
import { SPECIES } from './species-data.js';
import { RODS, LINES } from './waters-gear.js';

export const MOODS = {
  rest:  { label: 'RESTING — reel now!', color: '#7fd08a', strain: -0.18, gain: 1.0 },
  surge: { label: 'SURGING — give line!', color: '#f26e5a', strain: 1.15, gain: -0.25 },
  dive:  { label: 'DIVING — hold steady', color: '#5ab0e8', strain: 0.38, gain: 0.15 },
  shake: { label: 'SHAKING — feather it', color: '#f2c14e', strain: 0.58, gain: 0.35 },
};

export function startFight(g, speciesIdx, kg) {
  const s = SPECIES[speciesIdx];
  const [stamina, surge, guile] = s.fight;
  return {
    species: speciesIdx, kg, mood: 'rest', moodT: 1.6,
    stamina: 0.55 + stamina * 0.55 + kg / 60, staminaMax: 0.55 + stamina * 0.55 + kg / 60,
    distance: 0.72, tension: 0.42, surge, guile,
    leapT: 0, splash: 0, fakeT: 0, result: null, t: 0,
  };
}

export function updateFight(g, dt, reeling) {
  const f = g.fight; if (!f || f.result) return;
  f.t += dt; f.moodT -= dt; f.leapT = Math.max(0, f.leapT - dt); f.splash = Math.max(0, f.splash - dt * 1.4);
  if (f.moodT <= 0) {
    const r = g.rng();
    // Guilier fish fake a rest, then surge — reading beats mashing.
    if (f.mood === 'rest' && r < f.guile * 0.35) { f.mood = 'surge'; f.fakeT = 0.5; }
    else if (r < 0.34) f.mood = 'rest';
    else if (r < 0.34 + 0.30 * f.surge) { f.mood = 'surge'; if (g.rng() < 0.45) { f.leapT = 0.9; f.splash = 1; } }
    else if (r < 0.82) f.mood = 'dive';
    else f.mood = 'shake';
    f.moodT = 1.1 + g.rng() * 1.5 - Math.min(0.5, f.guile * 0.4);
  }
  const mood = MOODS[f.mood];
  const lineLimit = LINES[g.line].tension, rodPower = RODS[g.rod].power;
  if (reeling) {
    f.tension += mood.strain * dt * 0.62 / lineLimit;
    f.distance -= mood.gain * dt * 0.16 * rodPower;
    f.stamina -= (f.mood === 'rest' ? 0.16 : 0.045) * dt * rodPower;
  } else {
    f.tension -= dt * 0.13;
    f.distance += (f.mood === 'surge' ? 0.075 : 0.012) * dt;
    f.stamina -= dt * 0.012;
  }
  f.tension = Math.max(0, Math.min(1.25, f.tension));
  f.distance = Math.max(0, Math.min(1.05, f.distance));
  if (f.tension >= 1) f.result = 'snapped';
  else if (f.distance >= 1.02) f.result = 'escaped';
  if (reeling) f.tension = Math.max(f.tension, 0.12); // a turning reel keeps the line alive
  f.slackT = !reeling && f.tension < 0.05 ? (f.slackT ?? 0) + dt : 0;
  if (f.slackT > 2.5) f.result = 'slack';
  else if (f.distance <= 0.04 || f.stamina <= 0) f.result = 'landed';
}
