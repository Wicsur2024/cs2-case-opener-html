/* ================= РЕДКОСТИ (Шансы оставляем оригинальные) ================= */
export const RARITIES = {
  milspec:    { name:'Армейское',    color:'#4b69ff', order:0, chance:79.92 }, // Синий
  restricted: { name:'Запрещённое',  color:'#8847ff', order:1, chance:15.98 }, // Фиолетовый
  classified: { name:'Засекреченное',color:'#d32ce6', order:2, chance:3.20 },  // Розовый
  covert:     { name:'Тайное',       color:'#eb4b4b', order:3, chance:0.64 },  // Красный
  rare:       { name:'Специальное',  color:'#ffd700', order:4, chance:0.26 },  // Золотой (Ножи/Перчатки)
};

export const STATTRAK_MULT = 3.0;
export const STATTRAK_CHANCE = 0.24;

/* ================= СПЕЦИАЛЬНЫЕ ПРЕДМЕТЫ (Ножи и Перчатки) ================= */
/* Цены снижены, чтобы они не ломали экономику, но оставались желанными */
export const KNIVES = [
  // Дешевые ножи (около $100-$300)
  { id:'k_gut_doppler', name:'★ Gut Knife | Doppler', emoji:'🔪', rarity:'rare', price:150 },
  { id:'k_flip_doppler',name:'★ Flip Knife | Doppler', emoji:'🔪', rarity:'rare', price:250 },
  { id:'k_bay_doppler', name:'★ Bayonet | Doppler', emoji:'🗡️', rarity:'rare', price:400 },
  { id:'k_kuk_fade',    name:'★ Kukri Knife | Fade', emoji:'🔪', rarity:'rare', price:300 },
  // Средние ножи (около $500-$800)
  { id:'k_tal_doppler', name:'★ Talon Knife | Doppler', emoji:'🔪', rarity:'rare', price:600 },
  { id:'k_m9_doppler',  name:'★ M9 Bayonet | Doppler', emoji:'🗡️', rarity:'rare', price:800 },
  // Дорогие ножи (около $1000+)
  { id:'k_but_doppler', name:'★ Butterfly Knife | Doppler', emoji:'🦋', rarity:'rare', price:1200 },
  { id:'k_kar_fade',    name:'★ Karambit | Fade', emoji:'🔪', rarity:'rare', price:1500 },
  { id:'k_kar_doppler', name:'★ Karambit | Doppler', emoji:'🔪', rarity:'rare', price:1800 },
  // Перчатки
  { id:'dl_k1', name:'Hand Wraps | Desert Shamagh', emoji:'🧤', rarity:'rare', price:750 },
  { id:'gl_k1', name:'★ Sport Gloves | Vice', emoji:'🧤', rarity:'rare', price:900 },
  { id:'gl_k2', name:'★ Specialist Gloves | Crimson Kimono', emoji:'🧤', rarity:'rare', price:1100 },
];

/* ================= СКИНЫ ================= */
/* Я оставил твои скины, но немного сбалансировал цены */
export const ITEMS = [
  // Chroma 3
  { id:'c3_1', name:'M4A1-S | Chantico\'s Fire', emoji:'🔫', rarity:'covert', price:25 },
  { id:'c3_2', name:'PP-Bizon | Judgement of Anubis', emoji:'🔫', rarity:'covert', price:18 },
  { id:'c3_3', name:'P250 | Asiimov', emoji:'🔫', rarity:'classified', price:5 },
  { id:'c3_4', name:'UMP-45 | Primal Saber', emoji:'🔫', rarity:'restricted', price:1.5 },
  { id:'c3_5', name:'AUG | Fleet Flock', emoji:'🔫', rarity:'restricted', price:1.2 },
  { id:'c3_6', name:'SSG 08 | Ghost Crusader', emoji:'🔫', rarity:'restricted', price:1.0 },
  { id:'c3_7', name:'Galil AR | Firefight', emoji:'🔫', rarity:'milspec', price:0.3 },
  { id:'c3_8', name:'Tec-9 | Re-Entry', emoji:'🔫', rarity:'milspec', price:0.2 },
  // Gamma 2
  { id:'g2_1', name:'AK-47 | Neon Revolution', emoji:'🔫', rarity:'covert', price:30 },
  { id:'g2_2', name:'FAMAS | Roll Cage', emoji:'🔫', rarity:'covert', price:22 },
  { id:'g2_3', name:'Tec-9 | Fuel Injector', emoji:'🔫', rarity:'classified', price:7 },
  { id:'g2_4', name:'Desert Eagle | Directive', emoji:'🔫', rarity:'classified', price:6 },
  { id:'g2_5', name:'MP9 | Airlock', emoji:'🔫', rarity:'restricted', price:1.8 },
  { id:'g2_6', name:'AUG | Syd Mead', emoji:'🔫', rarity:'restricted', price:1.4 },
  { id:'g2_7', name:'Glock-18 | Weasel', emoji:'🔫', rarity:'restricted', price:1.2 },
  { id:'g2_8', name:'SG 553 | Triarch', emoji:'🔫', rarity:'milspec', price:0.25 },
  // Spectrum
  { id:'sp_1', name:'AK-47 | Bloodsport', emoji:'🔫', rarity:'covert', price:35 },
  { id:'sp_2', name:'USP-S | Neo-Noir', emoji:'🔫', rarity:'covert', price:25 },
  { id:'sp_3', name:'M4A1-S | Decimator', emoji:'🔫', rarity:'classified', price:8 },
  { id:'sp_4', name:'AWP | Fever Dream', emoji:'🎯', rarity:'classified', price:9 },
  { id:'sp_5', name:'CZ75-Auto | Xiangliu', emoji:'🔫', rarity:'restricted', price:2.0 },
  { id:'sp_6', name:'Galil AR | Crimson Tsunami', emoji:'🔫', rarity:'restricted', price:1.5 },
  { id:'sp_7', name:'XM1014 | Seasons', emoji:'🔫', rarity:'milspec', price:0.3 },
  { id:'sp_8', name:'UMP-45 | Scaffold', emoji:'🔫', rarity:'milspec', price:0.25 },
  // Prisma 2
  { id:'p2_1', name:'M4A1-S | Player Two', emoji:'🔫', rarity:'covert', price:40 },
  { id:'p2_2', name:'Glock-18 | Bullet Queen', emoji:'🔫', rarity:'covert', price:25 },
  { id:'p2_3', name:'AK-47 | Phantom Disruptor', emoji:'🔫', rarity:'classified', price:10 },
  { id:'p2_4', name:'MAG-7 | Justice', emoji:'🔫', rarity:'classified', price:4 },
  { id:'p2_5', name:'MAC-10 | Disco Tech', emoji:'🔫', rarity:'restricted', price:1.8 },
  { id:'p2_6', name:'SSG 08 | Fever Dream', emoji:'🔫', rarity:'restricted', price:1.2 },
  { id:'p2_7', name:'SG 553 | Darkwing', emoji:'🔫', rarity:'milspec', price:0.3 },
  { id:'p2_8', name:'SCAR-20 | Enforcer', emoji:'🔫', rarity:'milspec', price:0.25 },
  // Kilowatt
  { id:'kw_1', name:'AK-47 | Inheritance', emoji:'🔫', rarity:'covert', price:45 },
  { id:'kw_2', name:'AWP | Chrome Cannon', emoji:'🎯', rarity:'covert', price:35 },
  { id:'kw_3', name:'M4A1-S | Black Lotus', emoji:'🔫', rarity:'classified', price:9 },
  { id:'kw_4', name:'USP-S | Jawbreaker', emoji:'🔫', rarity:'classified', price:7 },
  { id:'kw_5', name:'Zeus x27 | Olympus', emoji:'⚡', rarity:'classified', price:6 },
  { id:'kw_6', name:'M4A4 | Etch Lord', emoji:'🔫', rarity:'restricted', price:1.5 },
  { id:'kw_7', name:'Glock-18 | Block-18', emoji:'🔫', rarity:'restricted', price:1.2 },
  { id:'kw_8', name:'MP7 | Just Smile', emoji:'🔫', rarity:'milspec', price:0.2 },
  // Fracture
  { id:'fr_1', name:'AK-47 | Legion of Anubis', emoji:'🔫', rarity:'covert', price:30 },
  { id:'fr_2', name:'Desert Eagle | Printstream', emoji:'🔫', rarity:'covert', price:50 },
  { id:'fr_3', name:'M4A4 | Tooth Fairy', emoji:'🔫', rarity:'classified', price:8 },
  { id:'fr_4', name:'Glock-18 | Vogue', emoji:'🔫', rarity:'classified', price:5 },
  { id:'fr_5', name:'Galil AR | Connexion', emoji:'🔫', rarity:'restricted', price:1.2 },
  { id:'fr_6', name:'MAC-10 | Allure', emoji:'🔫', rarity:'restricted', price:1.0 },
  { id:'fr_7', name:'Tec-9 | Brother', emoji:'🔫', rarity:'milspec', price:0.3 },
  { id:'fr_8', name:'SSG 08 | Mainframe 001', emoji:'🔫', rarity:'milspec', price:0.2 },
  // Snakebite
  { id:'sn_1', name:'AK-47 | Slate', emoji:'🔫', rarity:'covert', price:20 },
  { id:'sn_2', name:'M4A4 | In Living Color', emoji:'🔫', rarity:'covert', price:25 },
  { id:'sn_3', name:'USP-S | The Traitor', emoji:'🔫', rarity:'classified', price:9 },
  { id:'sn_4', name:'Galil AR | Chromatic Aberration', emoji:'🔫', rarity:'classified', price:5 },
  { id:'sn_5', name:'MP9 | Food Chain', emoji:'🔫', rarity:'restricted', price:1.5 },
  { id:'sn_6', name:'SG 553 | Heavy Metal', emoji:'🔫', rarity:'restricted', price:1.0 },
  { id:'sn_7', name:'Nova | Windblown', emoji:'🔫', rarity:'milspec', price:0.25 },
  // Dreams & Nightmares
  { id:'dn_1', name:'AK-47 | Nightwish', emoji:'🔫', rarity:'covert', price:40 },
  { id:'dn_2', name:'MP9 | Starlight Protector', emoji:'🔫', rarity:'covert', price:18 },
  { id:'dn_3', name:'Dual Berettas | Melondrama', emoji:'🔫', rarity:'classified', price:3.5 },
  { id:'dn_4', name:'FAMAS | Rapid Eye Movement', emoji:'🔫', rarity:'classified', price:3 },
  { id:'dn_5', name:'MP5-SD | Necro Jr.', emoji:'🔫', rarity:'restricted', price:1.0 },
  { id:'dn_6', name:'XM1014 | Zombie Offensive', emoji:'🔫', rarity:'restricted', price:0.8 },
  { id:'dn_7', name:'PP-Bizon | Space Cat', emoji:'🔫', rarity:'milspec', price:0.2 },
  // Fever Case
  { id:'fv_1', name:'AWP | Printstream', emoji:'🎯', rarity:'covert', price:35 },
  { id:'fv_2', name:'Famas | Bad Trip', emoji:'🔫', rarity:'covert', price:22 },
  { id:'fv_3', name:'M4A4 | Dragon King', emoji:'🔫', rarity:'classified', price:8 },
  { id:'fv_4', name:'Desert Eagle | Ocean Drive', emoji:'🔫', rarity:'classified', price:6 },
  { id:'fv_5', name:'MP9 | Food Chain', emoji:'🔫', rarity:'restricted', price:1.5 },
  { id:'fv_6', name:'Galil AR | Connexion', emoji:'🔫', rarity:'restricted', price:1.2 },
  { id:'fv_7', name:'Tec-9 | Brother', emoji:'🔫', rarity:'milspec', price:0.3 },
  // Recoil Case
  { id:'rc_1', name:'AK-47 | Ice Coaled', emoji:'🔫', rarity:'covert', price:25 },
  { id:'rc_2', name:'AWP | Chromatic Aberration', emoji:'🎯', rarity:'covert', price:30 },
  { id:'rc_3', name:'USP-S | Printstream', emoji:'🔫', rarity:'classified', price:15 },
  { id:'rc_4', name:'M4A1-S | Player Two', emoji:'🔫', rarity:'classified', price:10 },
  { id:'rc_5', name:'MAC-10 | Monkeyflage', emoji:'🔫', rarity:'restricted', price:1.8 },
  { id:'rc_6', name:'P90 | Nostalgia', emoji:'🔫', rarity:'restricted', price:1.2 },
  { id:'rc_7', name:'Dual Berettas | Sweet Little Angels', emoji:'🔫', rarity:'milspec', price:0.3 },
  // Revolution Case
  { id:'rv_1', name:'AK-47 | Head Shot', emoji:'🔫', rarity:'covert', price:15 },
  { id:'rv_2', name:'AWP | Duality', emoji:'🎯', rarity:'covert', price:25 },
  { id:'rv_3', name:'P250 | Visions', emoji:'🔫', rarity:'classified', price:4 },
  { id:'rv_4', name:'USP-S | Ticket to Hell', emoji:'🔫', rarity:'classified', price:6 },
  { id:'rv_5', name:'M4A4 | Temukau', emoji:'🔫', rarity:'restricted', price:1.5 },
  { id:'rv_6', name:'Glock-18 | Umbral Rabbit', emoji:'🔫', rarity:'restricted', price:1.0 },
  { id:'rv_7', name:'MP9 | Featherweight', emoji:'🔫', rarity:'milspec', price:0.2 },
  // Gallery Case
  { id:'gl_1', name:'AK-47 | The Empress', emoji:'🔫', rarity:'covert', price:35 },
  { id:'gl_2', name:'AWP | Neo-Noir', emoji:'🎯', rarity:'covert', price:28 },
  { id:'gl_3', name:'M4A1-S | Emphorosaur-S', emoji:'🔫', rarity:'classified', price:8 },
  { id:'gl_4', name:'Desert Eagle | Trigger Discipline', emoji:'🔫', rarity:'classified', price:6 },
  { id:'gl_5', name:'UMP-45 | K.O. Factory', emoji:'🔫', rarity:'restricted', price:1.2 },
  { id:'gl_6', name:'P2000 | Wicked Sick', emoji:'🔫', rarity:'restricted', price:0.9 },
  { id:'gl_7', name:'XM1014 | Irezumi', emoji:'🔫', rarity:'milspec', price:0.25 },
  // Dust Line (твои скины)
  { id:'dl_1', name:'AWP | Desert Hydra', emoji:'🎯', rarity:'covert', price:120 },
  { id:'dl_2', name:'M4A4 | Desert-Strike', emoji:'🔫', rarity:'covert', price:45 },
  { id:'dl_3', name:'P250 | Red Rock', emoji:'🔫', rarity:'classified', price:34 },
  { id:'dl_4', name:'P90 | ScaraB Rush', emoji:'🔫', rarity:'restricted', price:27 },
  { id:'dl_5', name:'MP9 | Sand Scale', emoji:'🔫', rarity:'restricted', price:23 },
  { id:'dl_6', name:'Nova | Quick Sand', emoji:'🔫', rarity:'milspec', price:19.8 },
  // Admin Case
  { id:'adk1', name:'Butterfly | Admin', emoji:'🦋', rarity:'rare', price:228000 },
  { id:'adg1', name:'Gloves | Admin', emoji:'🧤', rarity:'rare', price:200000 },
  { id:'adw1', name:'Wraps | Admin', emoji:'🧤', rarity:'rare', price:167000 },
  { id:'ad1', name:'AWP | Admin', emoji:'🎯', rarity:'rare', price:125000 },
  { id:'ad2', name:'AK-47 | Admin', emoji:'🔫', rarity:'covert', price:115256.3 },
  { id:'ad3', name:'Desert Eagle | Admin', emoji:'🦅', rarity:'covert', price:111111 },
  { id:'ad4', name:'P2000 | Admin', emoji:'🔫', rarity:'classified', price:101101 },
  { id:'ad5', name:'USP-S | Admin', emoji:'🔫', rarity:'restricted', price:78901 },
  { id:'ad6', name:'Negev | Admin', emoji:'🔫', rarity:'milspec', price:67000 },
];

/* ================= КЕЙСЫ ================= */
/* Цены подняты, чтобы кейс окупался реже */
export const CASES = [
  { id:'chroma3', name:'Chroma 3 Case', emoji:'🌈', price:5.0, pool:['c3_1','c3_2','c3_3','c3_4','c3_5','c3_6','c3_7','c3_8'] },
  { id:'gamma2', name:'Gamma 2 Case', emoji:'☢️', price:5.0, pool:['g2_1','g2_2','g2_3','g2_4','g2_5','g2_6','g2_7','g2_8'] },
  { id:'spectrum', name:'Spectrum Case', emoji:'🌈', price:4.5, pool:['sp_1','sp_2','sp_3','sp_4','sp_5','sp_6','sp_7','sp_8'] },
  { id:'prisma2', name:'Prisma 2 Case', emoji:'💎', price:4.0, pool:['p2_1','p2_2','p2_3','p2_4','p2_5','p2_6','p2_7','p2_8'] },
  { id:'kilowatt', name:'Kilowatt Case', emoji:'⚡', price:4.5, pool:['kw_1','kw_2','kw_3','kw_4','kw_5','kw_6','kw_7','kw_8'] },
  { id:'fracture', name:'Fracture Case', emoji:'💥', price:3.5, pool:['fr_1','fr_2','fr_3','fr_4','fr_5','fr_6','fr_7','fr_8'] },
  { id:'snakebite', name:'Snakebite Case', emoji:'🐍', price:3.0, pool:['sn_1','sn_2','sn_3','sn_4','sn_5','sn_6','sn_7'] },
  { id:'dreams', name:'Dreams & Nightmares Case', emoji:'🌙', price:4.0, pool:['dn_1','dn_2','dn_3','dn_4','dn_5','dn_6','dn_7'] },
  { id:'fever', name:'Fever Case', emoji:'🤒', price:4.5, pool:['fv_1','fv_2','fv_3','fv_4','fv_5','fv_6','fv_7'] },
  { id:'recoil', name:'Recoil Case', emoji:'🎯', price:4.0, pool:['rc_1','rc_2','rc_3','rc_4','rc_5','rc_6','rc_7'] },
  { id:'revolution', name:'Revolution Case', emoji:'✊', price:3.5, pool:['rv_1','rv_2','rv_3','rv_4','rv_5','rv_6','rv_7'] },
  { id:'gallery', name:'Gallery Case', emoji:'🎨', price:4.5, pool:['gl_1','gl_2','gl_3','gl_4','gl_5','gl_6','gl_7'] },
  { id:'dustline', name:'Dust Line Case', emoji:'🧤', price:25.0, pool:['dl_k1','dl_1','dl_2','dl_3','dl_4','dl_5','dl_6'] },
  { id:'admin', name:'Admin Case', emoji:'🔑', price:100000.0, pool: ['adk1','adg1','adw1','ad1','ad2','ad3','ad4','ad5','ad6'] },
];