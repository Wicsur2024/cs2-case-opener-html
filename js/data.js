/* ================= РЕДКОСТИ ================= */
export const RARITIES = {
  milspec:    { name:'Армейское',    color:'#4b69ff', order:0, chance:75 },
  restricted: { name:'Запрещённое',  color:'#8847ff', order:1, chance:18 },
  classified: { name:'Засекреченное',color:'#d32ce6', order:2, chance:5 },
  covert:     { name:'Тайное',       color:'#eb4b4b', order:3, chance:1.7 },
  rare:       { name:'Специальное',  color:'#ffd700', order:4, chance:0.3 },
};

export const STATTRAK_MULT = 1.5;
export const STATTRAK_CHANCE = 0.10;

/* ================= НОЖИ ================= */
export const KNIVES = [
  { id:'k_kar_doppler', name:'★ Karambit | Doppler', emoji:'🔪', rarity:'rare', price:2500 },
  { id:'k_kar_fade',    name:'★ Karambit | Fade',    emoji:'🔪', rarity:'rare', price:2200 },
  { id:'k_m9_doppler',  name:'★ M9 Bayonet | Doppler', emoji:'🗡️', rarity:'rare', price:1600 },
  { id:'k_but_doppler', name:'★ Butterfly Knife | Doppler', emoji:'🦋', rarity:'rare', price:2000 },
  { id:'k_tal_doppler', name:'★ Talon Knife | Doppler', emoji:'🔪', rarity:'rare', price:1300 },
  { id:'k_kuk_fade',    name:'★ Kukri Knife | Fade', emoji:'🔪', rarity:'rare', price:600 },
  { id:'k_bay_doppler', name:'★ Bayonet | Doppler', emoji:'🗡️', rarity:'rare', price:800 },
  { id:'k_flip_doppler',name:'★ Flip Knife | Doppler', emoji:'🔪', rarity:'rare', price:500 },
  { id:'k_gut_doppler', name:'★ Gut Knife | Doppler', emoji:'🔪', rarity:'rare', price:200 },
];

/* ================= СКИНЫ ================= */
export const ITEMS = [
  // Other
  { id:'a_1', name:'Admin | Admin', emoji:'🔑', rarity:'rare', price:999999999 },
  { id:'a_2', name:'Admin | Secret', emoji:'🔴', rarity:'rare', price:1 },
  // Chroma 3
  { id:'c3_1', name:'M4A1-S | Chantico\'s Fire', emoji:'🔫', rarity:'covert', price:45 },
  { id:'c3_2', name:'PP-Bizon | Judgement of Anubis', emoji:'🔫', rarity:'covert', price:35 },
  { id:'c3_3', name:'P250 | Asiimov', emoji:'🔫', rarity:'classified', price:8 },
  { id:'c3_4', name:'UMP-45 | Primal Saber', emoji:'🔫', rarity:'restricted', price:2.5 },
  { id:'c3_5', name:'AUG | Fleet Flock', emoji:'🔫', rarity:'restricted', price:2 },
  { id:'c3_6', name:'SSG 08 | Ghost Crusader', emoji:'🔫', rarity:'restricted', price:1.6 },
  { id:'c3_7', name:'Galil AR | Firefight', emoji:'🔫', rarity:'milspec', price:0.5 },
  { id:'c3_8', name:'Tec-9 | Re-Entry', emoji:'🔫', rarity:'milspec', price:0.35 },
  // Gamma 2
  { id:'g2_1', name:'AK-47 | Neon Revolution', emoji:'🔫', rarity:'covert', price:55 },
  { id:'g2_2', name:'FAMAS | Roll Cage', emoji:'🔫', rarity:'covert', price:40 },
  { id:'g2_3', name:'Tec-9 | Fuel Injector', emoji:'🔫', rarity:'classified', price:12 },
  { id:'g2_4', name:'Desert Eagle | Directive', emoji:'🔫', rarity:'classified', price:10 },
  { id:'g2_5', name:'MP9 | Airlock', emoji:'🔫', rarity:'restricted', price:2.8 },
  { id:'g2_6', name:'AUG | Syd Mead', emoji:'🔫', rarity:'restricted', price:2.2 },
  { id:'g2_7', name:'Glock-18 | Weasel', emoji:'🔫', rarity:'restricted', price:2 },
  { id:'g2_8', name:'SG 553 | Triarch', emoji:'🔫', rarity:'milspec', price:0.4 },
  // Spectrum
  { id:'sp_1', name:'AK-47 | Bloodsport', emoji:'🔫', rarity:'covert', price:65 },
  { id:'sp_2', name:'USP-S | Neo-Noir', emoji:'🔫', rarity:'covert', price:45 },
  { id:'sp_3', name:'M4A1-S | Decimator', emoji:'🔫', rarity:'classified', price:18 },
  { id:'sp_4', name:'AWP | Fever Dream', emoji:'🎯', rarity:'classified', price:20 },
  { id:'sp_5', name:'CZ75-Auto | Xiangliu', emoji:'🔫', rarity:'restricted', price:3.5 },
  { id:'sp_6', name:'Galil AR | Crimson Tsunami', emoji:'🔫', rarity:'restricted', price:2.2 },
  { id:'sp_7', name:'XM1014 | Seasons', emoji:'🔫', rarity:'milspec', price:0.55 },
  { id:'sp_8', name:'UMP-45 | Scaffold', emoji:'🔫', rarity:'milspec', price:0.45 },
  // Prisma 2
  { id:'p2_1', name:'M4A1-S | Player Two', emoji:'🔫', rarity:'covert', price:70 },
  { id:'p2_2', name:'Glock-18 | Bullet Queen', emoji:'🔫', rarity:'covert', price:40 },
  { id:'p2_3', name:'AK-47 | Phantom Disruptor', emoji:'🔫', rarity:'classified', price:22 },
  { id:'p2_4', name:'MAG-7 | Justice', emoji:'🔫', rarity:'classified', price:7 },
  { id:'p2_5', name:'MAC-10 | Disco Tech', emoji:'🔫', rarity:'restricted', price:3.5 },
  { id:'p2_6', name:'SSG 08 | Fever Dream', emoji:'🔫', rarity:'restricted', price:1.8 },
  { id:'p2_7', name:'SG 553 | Darkwing', emoji:'🔫', rarity:'milspec', price:0.6 },
  { id:'p2_8', name:'SCAR-20 | Enforcer', emoji:'🔫', rarity:'milspec', price:0.5 },
  // Kilowatt
  { id:'kw_1', name:'AK-47 | Inheritance', emoji:'🔫', rarity:'covert', price:80 },
  { id:'kw_2', name:'AWP | Chrome Cannon', emoji:'🎯', rarity:'covert', price:60 },
  { id:'kw_3', name:'M4A1-S | Black Lotus', emoji:'🔫', rarity:'classified', price:15 },
  { id:'kw_4', name:'USP-S | Jawbreaker', emoji:'🔫', rarity:'classified', price:12 },
  { id:'kw_5', name:'Zeus x27 | Olympus', emoji:'⚡', rarity:'classified', price:10 },
  { id:'kw_6', name:'M4A4 | Etch Lord', emoji:'🔫', rarity:'restricted', price:2.5 },
  { id:'kw_7', name:'Glock-18 | Block-18', emoji:'🔫', rarity:'restricted', price:2 },
  { id:'kw_8', name:'MP7 | Just Smile', emoji:'🔫', rarity:'milspec', price:0.35 },
  // Fracture
  { id:'fr_1', name:'AK-47 | Legion of Anubis', emoji:'🔫', rarity:'covert', price:50 },
  { id:'fr_2', name:'Desert Eagle | Printstream', emoji:'🔫', rarity:'covert', price:90 },
  { id:'fr_3', name:'M4A4 | Tooth Fairy', emoji:'🔫', rarity:'classified', price:14 },
  { id:'fr_4', name:'Glock-18 | Vogue', emoji:'🔫', rarity:'classified', price:9 },
  { id:'fr_5', name:'Galil AR | Connexion', emoji:'🔫', rarity:'restricted', price:2 },
  { id:'fr_6', name:'MAC-10 | Allure', emoji:'🔫', rarity:'restricted', price:1.5 },
  { id:'fr_7', name:'Tec-9 | Brother', emoji:'🔫', rarity:'milspec', price:0.45 },
  { id:'fr_8', name:'SSG 08 | Mainframe 001', emoji:'🔫', rarity:'milspec', price:0.35 },
  // Snakebite
  { id:'sn_1', name:'AK-47 | Slate', emoji:'🔫', rarity:'covert', price:35 },
  { id:'sn_2', name:'M4A4 | In Living Color', emoji:'🔫', rarity:'covert', price:45 },
  { id:'sn_3', name:'USP-S | The Traitor', emoji:'🔫', rarity:'classified', price:16 },
  { id:'sn_4', name:'Galil AR | Chromatic Aberration', emoji:'🔫', rarity:'classified', price:8 },
  { id:'sn_5', name:'MP9 | Food Chain', emoji:'🔫', rarity:'restricted', price:2.2 },
  { id:'sn_6', name:'SG 553 | Heavy Metal', emoji:'🔫', rarity:'restricted', price:1.6 },
  { id:'sn_7', name:'Nova | Windblown', emoji:'🔫', rarity:'milspec', price:0.4 },
  // Dreams & Nightmares
  { id:'dn_1', name:'AK-47 | Nightwish', emoji:'🔫', rarity:'covert', price:75 },
  { id:'dn_2', name:'MP9 | Starlight Protector', emoji:'🔫', rarity:'covert', price:30 },
  { id:'dn_3', name:'Dual Berettas | Melondrama', emoji:'🔫', rarity:'classified', price:6 },
  { id:'dn_4', name:'FAMAS | Rapid Eye Movement', emoji:'🔫', rarity:'classified', price:5 },
  { id:'dn_5', name:'MP5-SD | Necro Jr.', emoji:'🔫', rarity:'restricted', price:1.8 },
  { id:'dn_6', name:'XM1014 | Zombie Offensive', emoji:'🔫', rarity:'restricted', price:1.4 },
  { id:'dn_7', name:'PP-Bizon | Space Cat', emoji:'🔫', rarity:'milspec', price:0.35 },
  // Fever Case
  { id:'fv_1', name:'AK-47 | Legion of Anubis', emoji:'🔫', rarity:'covert', price:50 },
  { id:'fv_2', name:'AWP | Capillary', emoji:'🎯', rarity:'covert', price:35 },
  { id:'fv_3', name:'M4A4 | Dragon King', emoji:'🔫', rarity:'classified', price:12 },
  { id:'fv_4', name:'Desert Eagle | Ocean Drive', emoji:'🔫', rarity:'classified', price:9 },
  { id:'fv_5', name:'MP9 | Food Chain', emoji:'🔫', rarity:'restricted', price:3.2 },
  { id:'fv_6', name:'Galil AR | Connexion', emoji:'🔫', rarity:'restricted', price:2.1 },
  { id:'fv_7', name:'Tec-9 | Brother', emoji:'🔫', rarity:'milspec', price:0.6 },
  // Recoil Case
  { id:'rc_1', name:'AK-47 | Ice Coaled', emoji:'🔫', rarity:'covert', price:40 },
  { id:'rc_2', name:'AWP | Chromatic Aberration', emoji:'🎯', rarity:'covert', price:55 },
  { id:'rc_3', name:'USP-S | Printstream', emoji:'🔫', rarity:'classified', price:25 },
  { id:'rc_4', name:'M4A1-S | Player Two', emoji:'🔫', rarity:'classified', price:18 },
  { id:'rc_5', name:'MAC-10 | Monkeyflage', emoji:'🔫', rarity:'restricted', price:2.8 },
  { id:'rc_6', name:'P90 | Nostalgia', emoji:'🔫', rarity:'restricted', price:1.9 },
  { id:'rc_7', name:'Dual Berettas | Sweet Little Angels', emoji:'🔫', rarity:'milspec', price:0.5 },
  // Revolution Case
  { id:'rv_1', name:'AK-47 | Head Shot', emoji:'🔫', rarity:'covert', price:30 },
  { id:'rv_2', name:'AWP | Duality', emoji:'🎯', rarity:'covert', price:45 },
  { id:'rv_3', name:'P250 | Visions', emoji:'🔫', rarity:'classified', price:7 },
  { id:'rv_4', name:'USP-S | Ticket to Hell', emoji:'🔫', rarity:'classified', price:11 },
  { id:'rv_5', name:'M4A4 | Temukau', emoji:'🔫', rarity:'restricted', price:2.4 },
  { id:'rv_6', name:'Glock-18 | Umbral Rabbit', emoji:'🔫', rarity:'restricted', price:1.7 },
  { id:'rv_7', name:'MP9 | Featherweight', emoji:'🔫', rarity:'milspec', price:0.4 },
  // Gallery Case
  { id:'gl_1', name:'AK-47 | The Empress', emoji:'🔫', rarity:'covert', price:60 },
  { id:'gl_2', name:'AWP | Neo-Noir', emoji:'🎯', rarity:'covert', price:48 },
  { id:'gl_3', name:'M4A1-S | Emphorosaur-S', emoji:'🔫', rarity:'classified', price:14 },
  { id:'gl_4', name:'Desert Eagle | Trigger Discipline', emoji:'🔫', rarity:'classified', price:10 },
  { id:'gl_5', name:'UMP-45 | K.O. Factory', emoji:'🔫', rarity:'restricted', price:2.0 },
  { id:'gl_6', name:'P2000 | Wicked Sick', emoji:'🔫', rarity:'restricted', price:1.5 },
  { id:'gl_7', name:'XM1014 | Irezumi', emoji:'🔫', rarity:'milspec', price:0.45 },
];

/* ================= КЕЙСЫ ================= */
export const CASES = [
  { id:'chroma3', name:'Chroma 3 Case', emoji:'🌈', price:3.5, pool:['c3_1','c3_2','c3_3','c3_4','c3_5','c3_6','c3_7','c3_8'] },
  { id:'gamma2', name:'Gamma 2 Case', emoji:'☢️', price:3.2, pool:['g2_1','g2_2','g2_3','g2_4','g2_5','g2_6','g2_7','g2_8'] },
  { id:'spectrum', name:'Spectrum Case', emoji:'🌈', price:2.8, pool:['sp_1','sp_2','sp_3','sp_4','sp_5','sp_6','sp_7','sp_8'] },
  { id:'prisma2', name:'Prisma 2 Case', emoji:'💎', price:2.5, pool:['p2_1','p2_2','p2_3','p2_4','p2_5','p2_6','p2_7','p2_8'] },
  { id:'kilowatt', name:'Kilowatt Case', emoji:'⚡', price:2.0, pool:['kw_1','kw_2','kw_3','kw_4','kw_5','kw_6','kw_7','kw_8'] },
  { id:'fracture', name:'Fracture Case', emoji:'💥', price:1.8, pool:['fr_1','fr_2','fr_3','fr_4','fr_5','fr_6','fr_7','fr_8'] },
  { id:'snakebite', name:'Snakebite Case', emoji:'🐍', price:1.5, pool:['sn_1','sn_2','sn_3','sn_4','sn_5','sn_6','sn_7'] },
  { id:'dreams', name:'Dreams & Nightmares Case', emoji:'🌙', price:2.2, pool:['dn_1','dn_2','dn_3','dn_4','dn_5','dn_6','dn_7'] },
  { id:'fever', name:'Fever Case', emoji:'🤒', price:2.6, pool:['fv_1','fv_2','fv_3','fv_4','fv_5','fv_6','fv_7'] },
  { id:'recoil', name:'Recoil Case', emoji:'🎯', price:2.4, pool:['rc_1','rc_2','rc_3','rc_4','rc_5','rc_6','rc_7'] },
  { id:'revolution', name:'Revolution Case', emoji:'✊', price:2.2, pool:['rv_1','rv_2','rv_3','rv_4','rv_5','rv_6','rv_7'] },
  { id:'gallery', name:'Gallery Case', emoji:'🎨', price:2.8, pool:['gl_1','gl_2','gl_3','gl_4','gl_5','gl_6','gl_7'] },
];