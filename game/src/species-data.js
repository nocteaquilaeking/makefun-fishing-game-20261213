// The 24 species of the Moonglass coast. Every fish has its own silhouette
// parameters (body depth, tail, fin, snout), palette, habitat (water + time),
// weight range, fight temperament and market value, so a fish looks like its
// species in the water, on the line and in the log book.
export const TIMES = ['Dusk', 'Night', 'Deep Night', 'Dawn'];
export const RARITY = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
export const RARITY_COLOR = ['#b8c9c2', '#7fd08a', '#5ab0e8', '#c07fe8', '#f2c14e'];

// shape: [bodyDepth, tailSize, dorsalFin, snout, belly]  fight: [stamina, surge, guile]
export const SPECIES = [
  { name: 'Glass Minnow',     water: 0, times: [0,1,2,3], rarity: 0, kg: [0.1, 0.5],  value: 3,   shape: [0.32,0.5,0.3,0.4,0.2], colors: ['#cfe8e2','#8fc7bd','#eaf7f2'], fight: [0.25,0.3,0.1], note: 'Schools under the pier lamps.' },
  { name: 'Lantern Perch',    water: 0, times: [1,2],     rarity: 0, kg: [0.4, 1.4],  value: 8,   shape: [0.55,0.6,0.9,0.5,0.5], colors: ['#e8a34e','#b96f2a','#f7d9a0'], fight: [0.4,0.45,0.2], note: 'Its flank glows when it turns.' },
  { name: 'Pier Codling',     water: 0, times: [0,3],     rarity: 0, kg: [0.6, 2.2],  value: 11,  shape: [0.48,0.7,0.5,0.7,0.6], colors: ['#8a9a7a','#5d6e50','#d8e0c8'], fight: [0.5,0.4,0.15], note: 'Hugs the pilings at first light.' },
  { name: 'Silver Darter',    water: 1, times: [0,3],     rarity: 0, kg: [0.3, 1.1],  value: 9,   shape: [0.30,0.8,0.4,0.9,0.2], colors: ['#d9e6ee','#93aec2','#ffffff'], fight: [0.45,0.8,0.3], note: 'All sprint, no patience.' },
  { name: 'Reed Pike',        water: 1, times: [0,1],     rarity: 1, kg: [1.2, 4.5],  value: 26,  shape: [0.36,0.6,0.5,1.2,0.3], colors: ['#5e7d4a','#38502c','#cfe0b0'], fight: [0.7,0.75,0.45], note: 'Ambushes from the reed shadow.' },
  { name: 'Mud Catfish',      water: 1, times: [2],       rarity: 1, kg: [2.0, 7.0],  value: 34,  shape: [0.52,0.55,0.25,0.9,0.8], colors: ['#6b5a4a','#46392c','#cbb79e'], fight: [0.95,0.35,0.25], note: 'Whiskers first, questions later.' },
  { name: 'Moon Koi',         water: 2, times: [1,2],     rarity: 2, kg: [1.5, 5.0],  value: 90,  shape: [0.58,0.9,0.6,0.5,0.6], colors: ['#f2e6d0','#d8a05a','#fff8ea'], fight: [0.8,0.5,0.7], note: 'Only rises when the moon is up.' },
  { name: 'Ember Trout',      water: 2, times: [0,3],     rarity: 1, kg: [0.8, 3.0],  value: 42,  shape: [0.44,0.65,0.7,0.6,0.4], colors: ['#c96a4a','#8a3f2a','#f2c9a0'], fight: [0.65,0.85,0.5], note: 'Spots like cooling coals.' },
  { name: 'Ghost Eel',        water: 2, times: [2],       rarity: 2, kg: [1.0, 4.0],  value: 110, shape: [0.22,0.35,0.2,0.8,0.2], colors: ['#b8d8d2','#6e9a94','#eefaf6'], fight: [0.85,0.55,0.9], note: 'Feels like weed until it runs.' },
  { name: 'Harbor Mackerel',  water: 3, times: [0,1,3],   rarity: 0, kg: [0.5, 1.8],  value: 14,  shape: [0.38,0.75,0.55,0.7,0.3], colors: ['#4a7d9a','#2a4e66','#cfe4ee'], fight: [0.55,0.7,0.2], note: 'Runs in bright, nervous shoals.' },
  { name: 'Copper Bream',     water: 3, times: [0,3],     rarity: 1, kg: [0.9, 3.4],  value: 38,  shape: [0.66,0.6,0.8,0.45,0.6], colors: ['#c98a5a','#8a5a34','#f2ddc0'], fight: [0.7,0.5,0.4], note: 'Deep-bodied and stubborn.' },
  { name: 'Wreck Conger',     water: 3, times: [2],       rarity: 2, kg: [3.0, 11.0], value: 130, shape: [0.30,0.4,0.3,1.0,0.4], colors: ['#4e5e52','#2c382f','#a8bda8'], fight: [1.15,0.6,0.65], note: 'Lives in the sunken trawler.' },
  { name: 'Storm Jack',       water: 4, times: [0,1],     rarity: 1, kg: [1.4, 5.5],  value: 55,  shape: [0.50,0.85,0.75,0.6,0.4], colors: ['#5a8ab0','#33526e','#dceef8'], fight: [0.9,0.95,0.4], note: 'Feeds hardest before rain.' },
  { name: 'Violet Ray',       water: 4, times: [1,2],     rarity: 2, kg: [2.5, 9.0],  value: 150, shape: [0.18,0.3,0.15,0.5,0.9], colors: ['#7a5aa8','#4a346e','#d8c8f2'], fight: [1.05,0.45,0.8], note: 'A slow wing that owns the bottom.' },
  { name: 'Tide Runner',      water: 4, times: [3],       rarity: 2, kg: [2.0, 6.5],  value: 120, shape: [0.36,0.95,0.6,0.9,0.3], colors: ['#3a9a8a','#1f5e52','#c8f2e4'], fight: [0.95,1.0,0.55], note: 'Rides the dawn current out.' },
  { name: 'Abyss Lanternfish',water: 5, times: [2],       rarity: 3, kg: [0.8, 3.2],  value: 260, shape: [0.60,0.55,0.4,0.6,0.7], colors: ['#2a3a5e','#141f36','#8ad8f2'], fight: [0.9,0.65,0.85], note: 'Carries its own small moon.' },
  { name: 'Black Marlin Pup', water: 5, times: [0,3],     rarity: 3, kg: [6.0, 22.0], value: 340, shape: [0.34,0.9,0.95,1.5,0.3], colors: ['#2e3a4e','#141c28','#9ab8d8'], fight: [1.35,1.1,0.6], note: 'A spear with a temper.' },
  { name: 'Old Mother Turtlefish', water: 5, times: [1,2], rarity: 3, kg: [8.0, 26.0], value: 390, shape: [0.72,0.45,0.35,0.6,0.9], colors: ['#5e6e4a','#38452a','#d8e2bc'], fight: [1.5,0.4,0.5], note: 'Older than the harbor itself.' },
  { name: 'Prism Squid',      water: 3, times: [1,2],     rarity: 2, kg: [0.7, 2.8],  value: 105, shape: [0.40,0.5,0.3,0.3,0.5], colors: ['#c87ab0','#7a4470','#f8dcf0'], fight: [0.75,0.7,0.95], note: 'Changes color when it panics.' },
  { name: 'Golden Sturgeon',  water: 1, times: [3],       rarity: 3, kg: [5.0, 18.0], value: 420, shape: [0.42,0.65,0.5,1.1,0.5], colors: ['#c9a24a','#8a6a24','#f7e6b0'], fight: [1.3,0.7,0.7], note: 'Armored plates, river royalty.' },
  { name: 'Frost Salmon',     water: 2, times: [3],       rarity: 2, kg: [2.2, 7.5],  value: 165, shape: [0.46,0.7,0.65,0.75,0.45], colors: ['#a8c8d8','#5e869a','#f0f8fc'], fight: [1.0,0.9,0.5], note: 'Leaps at the falls at dawn.' },
  { name: 'Cinder Shark',     water: 4, times: [2],       rarity: 3, kg: [7.0, 24.0], value: 460, shape: [0.44,0.9,1.0,1.0,0.4], colors: ['#4e4a52','#28242e','#c8c2d0'], fight: [1.45,1.05,0.75], note: 'Circles before it commits.' },
  { name: 'The Moonglass Leviathan', water: 5, times: [2], rarity: 4, kg: [30.0, 60.0], value: 1500, shape: [0.58,1.0,1.0,1.2,0.7], colors: ['#7ad8e8','#2a7a9a','#eafcff'], fight: [1.9,1.2,1.0], note: 'The tide itself, briefly hooked.' },
  { name: 'First Light Koi',  water: 0, times: [3],       rarity: 4, kg: [3.0, 9.0],  value: 900, shape: [0.60,0.95,0.65,0.5,0.65], colors: ['#f2b04e','#c97a24','#fff2d8'], fight: [1.2,0.8,0.9], note: 'One cast at dawn, if you are lucky.' },
];

export function speciesFor(water, time, rng, luck = 0) {
  const pool = SPECIES.map((s, i) => ({ s, i })).filter(({ s }) => s.water === water && s.times.includes(time));
  const fallback = SPECIES.map((s, i) => ({ s, i })).filter(({ s }) => s.water === water);
  const list = pool.length ? pool : fallback;
  const weights = list.map(({ s }) => Math.pow(0.42, s.rarity) * (1 + luck * s.rarity));
  let total = weights.reduce((a, b) => a + b, 0), roll = rng() * total;
  for (let k = 0; k < list.length; k++) { roll -= weights[k]; if (roll <= 0) return list[k].i; }
  return list[list.length - 1].i;
}

export function rollWeight(species, rng) {
  const [lo, hi] = species.kg;
  const t = Math.pow(rng(), 1.6); // big fish are rare, trophies rarer
  return Math.round((lo + (hi - lo) * t) * 10) / 10;
}
