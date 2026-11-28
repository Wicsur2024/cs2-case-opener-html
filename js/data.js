/* ================= РЕДКОСТИ И ШАНСЫ ================= */
export const RARITIES = {
  milspec:    { name:'Армейское',    color:'#4b69ff', order:0, chance:76.00 },
  restricted: { name:'Запрещённое',  color:'#8847ff', order:1, chance:18.00 },
  classified: { name:'Засекреченное',color:'#d32ce6', order:2, chance:4.50 },
  covert:     { name:'Тайное',       color:'#eb4b4b', order:3, chance:1.20 },
  rare:       { name:'Специальное',  color:'#ffd700', order:4, chance:0.50 },
};

export const STATTRAK_MULT = 3.5;
export const STATTRAK_CHANCE = 0.25;

/* ================= НОЖИ И ПЕРЧАТКИ ================= */
export const KNIVES = [
  { id:'k_gut_doppler', name:'★ Gut Knife | Doppler', emoji:'🔪', rarity:'rare', price:180 },
  { id:'k_flip_doppler',name:'★ Flip Knife | Doppler', emoji:'🔪', rarity:'rare', price:300 },
  { id:'k_kuk_fade',    name:'★ Kukri Knife | Fade', emoji:'🔪', rarity:'rare', price:360 },
  { id:'k_bay_doppler', name:'★ Bayonet | Doppler', emoji:'🗡️', rarity:'rare', price:480 },
  { id:'k_tal_doppler', name:'★ Talon Knife | Doppler', emoji:'🔪', rarity:'rare', price:720 },
  { id:'k_m9_doppler',  name:'★ M9 Bayonet | Doppler', emoji:'🗡️', rarity:'rare', price:960 },
  { id:'k_but_doppler', name:'★ Butterfly Knife | Doppler', emoji:'🦋', rarity:'rare', price:1440 },
  { id:'k_kar_fade',    name:'★ Karambit | Fade', emoji:'🔪', rarity:'rare', price:1800 },
  { id:'k_kar_doppler', name:'★ Karambit | Doppler', emoji:'🔪', rarity:'rare', price:2160 },
  { id:'dl_k1', name:'Hand Wraps | Desert Shamagh', emoji:'🧤', rarity:'rare', price:900 },
  { id:'gl_k1', name:'★ Sport Gloves | Vice', emoji:'🧤', rarity:'rare', price:1080 },
  { id:'gl_k2', name:'★ Specialist Gloves | Crimson Kimono', emoji:'🧤', rarity:'rare', price:1320 },
  { id:'k_kar_ruby', name:'★ Karambit | Ruby', emoji:'🔪', rarity:'rare', price:5000 },
  { id:'k_but_slaughter', name:'★ Butterfly Knife | Slaughter', emoji:'🦋', rarity:'rare', price:2500 },
  { id:'k_m9_crimson', name:'★ M9 Bayonet | Crimson Web', emoji:'🗡️', rarity:'rare', price:3200 },
  { id:'gl_k3', name:'★ Sport Gloves | Pandora\'s Box', emoji:'🧤', rarity:'rare', price:4500 },
  // Админские
  { id:'spck1', name:'Butterfly | Special', emoji:'🦋', rarity:'rare', price:285000 },
  { id:'spcg1', name:'Gloves | Special', emoji:'🧤', rarity:'rare', price:250000 },
  { id:'spcw1', name:'Wraps | Special', emoji:'🧤', rarity:'rare', price:208750 },
  { id:'spc1', name:'AWP | Special', emoji:'🎯', rarity:'rare', price:156250 }
];

/* ================= СКИНЫ ================= */
export const ITEMS = [
  // Старые скины (коротко для примера, добавь свои остальные)
  { id:'c3_1', name:"M4A1-S | Chantico's Fire", emoji:'🔫', rarity:'covert', price:32.50 },
  { id:'c3_2', name:'PP-Bizon | Judgement of Anubis', emoji:'🔫', rarity:'covert', price:23.40 },
  { id:'c3_3', name:'P250 | Asiimov', emoji:'🔫', rarity:'classified', price:6.50 },
  { id:'c3_4', name:'UMP-45 | Primal Saber', emoji:'🔫', rarity:'restricted', price:1.95 },
  { id:'c3_5', name:'AUG | Fleet Flock', emoji:'🔫', rarity:'restricted', price:1.56 },
  { id:'c3_6', name:'SSG 08 | Ghost Crusader', emoji:'🔫', rarity:'restricted', price:1.30 },
  { id:'c3_7', name:'Galil AR | Firefight', emoji:'🔫', rarity:'milspec', price:0.39 },
  { id:'c3_8', name:'Tec-9 | Re-Entry', emoji:'🔫', rarity:'milspec', price:0.26 },
  { id:'kw_1', name:'AK-47 | Inheritance', emoji:'🔫', rarity:'covert', price:58.50 },
  { id:'kw_2', name:'AWP | Chrome Cannon', emoji:'🎯', rarity:'covert', price:45.50 },
  { id:'kw_3', name:'M4A1-S | Black Lotus', emoji:'🔫', rarity:'classified', price:11.70 },
  { id:'kw_4', name:'USP-S | Jawbreaker', emoji:'🔫', rarity:'classified', price:9.10 },
  { id:'kw_5', name:'Zeus x27 | Olympus', emoji:'⚡', rarity:'classified', price:7.80 },
  { id:'kw_6', name:'M4A4 | Etch Lord', emoji:'🔫', rarity:'restricted', price:1.95 },
  { id:'kw_7', name:'Glock-18 | Block-18', emoji:'🔫', rarity:'restricted', price:1.56 },
  { id:'kw_8', name:'MP7 | Just Smile', emoji:'🔫', rarity:'milspec', price:0.26 },
  
  // Твои Dust Line
  { id:'dl_1', name:'AWP | Desert Hydra', emoji:'🎯', rarity:'covert', price:156.00 },
  { id:'dl_2', name:'M4A4 | Desert-Strike', emoji:'🔫', rarity:'covert', price:58.50 },
  { id:'dl_3', name:'P250 | Red Rock', emoji:'🔫', rarity:'classified', price:44.20 },
  { id:'dl_4', name:'P90 | ScaraB Rush', emoji:'🔫', rarity:'restricted', price:35.10 },
  { id:'dl_5', name:'MP9 | Sand Scale', emoji:'🔫', rarity:'restricted', price:29.90 },
  { id:'dl_6', name:'Nova | Quick Sand', emoji:'🔫', rarity:'milspec', price:25.74 },

  // Админские
  { id:'spc2', name:'AK-47 | Special', emoji:'🔫', rarity:'covert', price:149833.19 },
  { id:'spc3', name:'Desert Eagle | Special', emoji:'🔫', rarity:'covert', price:144444.30 },
  { id:'spc4', name:'P2000 | Special', emoji:'🔫', rarity:'classified', price:131431.30 },
  { id:'spc5', name:'USP-S | Special', emoji:'🔫', rarity:'restricted', price:102571.30 },
  { id:'spc6', name:'Negev | Special', emoji:'🔫', rarity:'milspec', price:87100.00 },

  // Скины для новых дорогих кейсов
  { id:'exp_1', name:'AWP | Gungnir', emoji:'🎯', rarity:'covert', price:3500 },
  { id:'exp_2', name:'AK-47 | Wild Lotus', emoji:'🔫', rarity:'covert', price:2800 },
  { id:'exp_3', name:'M4A4 | Poseidon', emoji:'🔫', rarity:'covert', price:1200 },
  { id:'exp_4', name:'Glock-18 | Fade', emoji:'🔫', rarity:'classified', price:600 },
  { id:'exp_5', name:'Desert Eagle | Blaze', emoji:'🔫', rarity:'classified', price:400 },
  { id:'exp_6', name:'USP-S | Kill Confirmed', emoji:'🔫', rarity:'restricted', price:150 },
  { id:'exp_7', name:'M4A1-S | Hyper Beast', emoji:'🔫', rarity:'milspec', price:50 }
];

/* ================= КЕЙСЫ ================= */
export const CASES = [
  { id:'chroma3', name:'Chroma 3 Case', emoji:'🌈', price:6.0, pool:['c3_1','c3_2','c3_3','c3_4','c3_5','c3_6','c3_7','c3_8'] },
  { id:'kilowatt', name:'Kilowatt Case', emoji:'⚡', price:5.5, pool:['kw_1','kw_2','kw_3','kw_4','kw_5','kw_6','kw_7','kw_8'] },
  { id:'dustline', name:'Dust Line Case', emoji:'🧤', price:32.0, pool:['dl_1','dl_2','dl_3','dl_4','dl_5','dl_6'], specialPool:['dl_k1'] },
  { id:'special', name:'Special 1 Case', emoji:'💎', price:130000.0, pool:['spc1', 'spc2', 'spc3', 'spc4', 'spc5', 'spc6'], specialPool:['spck1', 'spcg1', 'spcw1'] },
  
  // НОВЫЕ ДОРОГИЕ КЕЙСЫ (наполнены скинами)
  { 
    id:'case_250', name:'St. Marc Collection', emoji:'🏛️', price:250.0, 
    pool:['exp_1','exp_2','exp_3','exp_4','exp_5','exp_6','exp_7'],
    specialPool:['k_kar_doppler', 'k_but_doppler', 'k_m9_doppler', 'gl_k1', 'gl_k2'] 
  },
  { 
    id:'case_300', name:'The Cobblestone Collection', emoji:'🏰', price:300.0, 
    pool:['exp_1','exp_2','exp_3','exp_4','exp_5','exp_6','exp_7'],
    specialPool:['k_kar_ruby', 'k_but_slaughter', 'k_m9_crimson', 'gl_k3'] 
  },
  { 
    id:'case_500', name:'The Norse Collection', emoji:'⚔️', price:500.0, 
    pool:['exp_1','exp_2','exp_3','exp_4','exp_5','exp_6','exp_7'],
    specialPool:['k_kar_ruby', 'k_but_slaughter', 'k_m9_crimson', 'gl_k3'] 
  },
  { 
    id:'case_750', name:'The Gods Collection', emoji:'⚡', price:750.0, 
    pool:['exp_1','exp_2','exp_3','exp_4','exp_5','exp_6','exp_7'],
    specialPool:['k_kar_ruby', 'k_but_slaughter', 'k_m9_crimson', 'gl_k3'] 
  },
  { 
    id:'case_1000', name:'The Dragon Collection', emoji:'🐉', price:1000.0, 
    pool:['exp_1','exp_2','exp_3','exp_4','exp_5','exp_6','exp_7'],
    specialPool:['k_kar_ruby', 'k_but_slaughter', 'k_m9_crimson', 'gl_k3'] 
  },
  { 
    id:'case_1500', name:'The Titan Collection', emoji:'👑', price:1500.0, 
    pool:['exp_1','exp_2','exp_3','exp_4','exp_5','exp_6','exp_7'],
    specialPool:['k_kar_ruby', 'k_but_slaughter', 'k_m9_crimson', 'gl_k3'] 
  },
  { 
    id:'case_2000', name:'The VIP Collection', emoji:'🥂', price:2000.0, 
    pool:['exp_1','exp_2','exp_3','exp_4','exp_5','exp_6','exp_7'],
    specialPool:['k_kar_ruby', 'k_but_slaughter', 'k_m9_crimson', 'gl_k3'] 
  }
];