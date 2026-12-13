// One night of fishing: where you are, what time it is, what you own,
// what you have caught, and what the day was worth.
import { SPECIES } from './species-data.js';
import { CONTRACTS } from './waters-gear.js';

export function makeRng(seed) {
  let a = seed >>> 0 || 1;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function newGame(seed = 1) {
  return {
    rng: makeRng(seed), seed, t: 0,
    phase: 'title', // title | aim | cast | wait | bite | fight | landed | log | shop | dawn
    water: 0, time: 0, castsLeft: 14, night: 1,
    coins: 40, rod: 0, line: 0, lure: 0,
    owned: { rod: [true, false, false], line: [true, false, false], lure: [true, false, false] },
    catchLog: [], // {species, kg, value, water, time}
    best: null, message: '', messageT: 0,
    power: 0, charging: false, lurePos: null, biteAt: 0, biteWindow: 0,
    fight: null, lastCatch: null, panel: null, weather: 'Clear moon', moon: 0.72,
    contractsDone: CONTRACTS.map(() => false),
  };
}

export function dayWorth(g) { return g.catchLog.reduce((a, c) => a + c.value, 0); }
export function speciesSeen(g) { return new Set(g.catchLog.map(c => c.species)).size; }

export function recordCatch(g, speciesIdx, kg) {
  const s = SPECIES[speciesIdx];
  const value = Math.round(s.value * (0.55 + kg / s.kg[1]));
  const entry = { species: speciesIdx, kg, value, water: g.water, time: g.time };
  g.catchLog.push(entry);
  if (!g.best || kg > g.best.kg) g.best = entry;
  g.lastCatch = entry;
  return entry;
}

export function contractProgress(g, c) {
  const log = g.catchLog;
  switch (c.kind) {
    case 'count': return log.length;
    case 'rarity': return log.reduce((m, e) => Math.max(m, SPECIES[e.species].rarity), -1);
    case 'weight': return log.reduce((m, e) => Math.max(m, e.kg), 0);
    case 'waters': return new Set(log.map(e => e.water)).size;
    case 'value': return dayWorth(g);
    case 'time': return log.some(e => e.time === c.goal) ? c.goal : -1;
    default: return 0;
  }
}
export function contractMet(g, i) { return contractProgress(g, CONTRACTS[i]) >= CONTRACTS[i].goal; }

export function advanceTime(g) {
  // Every cast moves the night on: dusk -> night -> deep night -> dawn.
  const spent = 14 - g.castsLeft;
  g.time = Math.min(3, Math.floor(spent / 3.5));
}
