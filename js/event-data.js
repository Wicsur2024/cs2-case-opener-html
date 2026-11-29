export const EVENT_ITEMS = [
  // Autumn 2026
  { id:'aut_1', name:'AK-47 | Autumn Leaf', emoji:'🍁', rarity:'covert', price:150 },
  { id:'aut_2', name:'M4A4 | Harvest', emoji:'🍂', rarity:'classified', price:80 },
  { id:'aut_3', name:'Glock-18 | Pumpkin', emoji:'🎃', rarity:'restricted', price:30 },
  // Winter 2026
  { id:'win_1', name:'AWP | Snowstorm', emoji:'❄️', rarity:'covert', price:200 },
  { id:'win_2', name:'AK-47 | Frostbite', emoji:'🧊', rarity:'classified', price:100 },
  { id:'win_3', name:'USP-S | Snowman', emoji:'⛄', rarity:'restricted', price:40 },
  // 2026-2027
  { id:'ny_1', name:'Karambit | New Year', emoji:'🎆', rarity:'rare', price:5000 },
  { id:'ny_2', name:'AWP | Fireworks', emoji:'🎇', rarity:'covert', price:300 },
  { id:'ny_3', name:'M4A1-S | Party', emoji:'🎉', rarity:'classified', price:120 },
  // NAVI
  { id:'navi_1', name:'AK-47 | NAVI Gold', emoji:'🏆', rarity:'covert', price:400 },
  { id:'navi_2', name:'AWP | NAVI', emoji:'🎯', rarity:'classified', price:180 },
  { id:'navi_3', name:'Desert Eagle | NAVI', emoji:'🔫', rarity:'restricted', price:60 }
];

export const EVENT_CASES = [
  { id:'autumn2026', name:'Autumn 2026 Case', emoji:'🍁', price:50, pool:['aut_1','aut_2','aut_3'], specialPool:['k_kar_fade'] },
  { id:'winter2026', name:'Winter 2026 Case', emoji:'❄️', price:75, pool:['win_1','win_2','win_3'], specialPool:['k_kar_doppler'] },
  { id:'20262027', name:'2026-2027 Case', emoji:'🎆', price:150, pool:['ny_1','ny_2','ny_3'], specialPool:['k_kar_ruby', 'k_but_slaughter'] },
  { id:'navi', name:'NAVI Case', emoji:'🏆', price:100, pool:['navi_1','navi_2','navi_3'], specialPool:['k_m9_doppler'] }
];