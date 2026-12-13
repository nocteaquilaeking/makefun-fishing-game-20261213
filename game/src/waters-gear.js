// Six named waters, each with its own mood, depth and difficulty, plus the
// gear that changes the cast: rods reach further, lines hold more tension,
// lures sink and flutter differently, baits raise the quality of the bite.
export const WATERS = [
  { name: 'Lamp Pier',        depth: '2–6 m',   diff: 1, sky: ['#2a3a5e', '#e88a5a'], water: ['#1d4e63', '#0d2c3d'], accent: '#f2b04e', blurb: 'Warm lamps, easy fish, first light koi.' },
  { name: 'Reedwater Fen',    depth: '1–4 m',   diff: 2, sky: ['#24382e', '#c9a24a'], water: ['#1e4a3a', '#0d2b20'], accent: '#a8d86e', blurb: 'Pike in the reeds, catfish after midnight.' },
  { name: 'Moonfall Pool',    depth: '4–12 m',  diff: 3, sky: ['#1c2a52', '#7a8ad8'], water: ['#173a5e', '#0a1f38'], accent: '#b8c8f2', blurb: 'A waterfall pool; koi rise to the moon.' },
  { name: 'Wreck Harbor',     depth: '6–18 m',  diff: 3, sky: ['#2e3448', '#d87a4e'], water: ['#1a4258', '#0c2636'], accent: '#e89a6e', blurb: 'Mackerel shoals over a sunken trawler.' },
  { name: 'Storm Shelf',      depth: '10–30 m', diff: 4, sky: ['#1a2438', '#5a7a9a'], water: ['#123650', '#081e30'], accent: '#7ad8e8', blurb: 'Open water. Jacks, rays, cinder sharks.' },
  { name: 'The Moonglass Deep', depth: '30–80 m', diff: 5, sky: ['#0d1428', '#3a4a7a'], water: ['#0a2a44', '#041626'], accent: '#8ad8f2', blurb: 'Where the leviathan reads your line.' },
];

export const RODS = [
  { name: 'Bamboo Rod',      reach: 0.62, power: 1.0, price: 0,   note: 'Honest and bendy.' },
  { name: 'Harbor Rod',      reach: 0.78, power: 1.25, price: 180, note: 'Reaches the wreck edge.' },
  { name: 'Moonglass Rod',   reach: 0.95, power: 1.6, price: 650, note: 'Casts to the deep shelf.' },
];
export const LINES = [
  { name: 'Twine Line',      tension: 1.0, price: 0,   note: 'Snaps if you mash.' },
  { name: 'Braided Line',    tension: 1.35, price: 150, note: 'Forgives one mistake.' },
  { name: 'Leviathan Line',  tension: 1.8, price: 720, note: 'Built for the deep.' },
];
export const LURES = [
  { name: 'Cork & Worm',     sink: 0.5, flutter: 0.3, luck: 0,    price: 0,   note: 'Slow, honest, shallow.' },
  { name: 'Ember Spoon',     sink: 0.8, flutter: 0.8, luck: 0.35, price: 220, note: 'Flashes on the jig.' },
  { name: 'Moon Pearl Jig',  sink: 1.15, flutter: 0.6, luck: 0.8, price: 800, note: 'Sinks to where legends wait.' },
];
export const CONTRACTS = [
  { text: 'Land 3 fish before dawn', goal: 3, kind: 'count', pay: 60 },
  { text: 'Catch a Rare or better', goal: 2, kind: 'rarity', pay: 120 },
  { text: 'One fish over 5 kg', goal: 5, kind: 'weight', pay: 150 },
  { text: 'Fish two different waters', goal: 2, kind: 'waters', pay: 90 },
  { text: 'Earn 300 coins of catch', goal: 300, kind: 'value', pay: 140 },
  { text: 'Land a fish at Deep Night', goal: 2, kind: 'time', pay: 110 },
  { text: 'Catch 6 fish in one night', goal: 6, kind: 'count', pay: 180 },
  { text: 'An Epic from the deep', goal: 3, kind: 'rarity', pay: 400 },
  { text: 'One fish over 12 kg', goal: 12, kind: 'weight', pay: 380 },
  { text: 'Fish four different waters', goal: 4, kind: 'waters', pay: 260 },
  { text: 'Earn 900 coins of catch', goal: 900, kind: 'value', pay: 420 },
  { text: 'Meet the Leviathan', goal: 4, kind: 'rarity', pay: 1000 },
];
