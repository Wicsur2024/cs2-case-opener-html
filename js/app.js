/* ================= ИМПОРТЫ ================= */
import { initAccount, profile, saveProfile, changeBalance, logout } from './account.js';
import { renderProfile } from './profile.js';

/* ================= СОСТОЯНИЕ (локальный кэш) ================= */
let state = {
  balance: 0,
  inventory: [],
  bestDrop: null,
  nickname: '',
  avatar: '👤',
  isAdmin: false
};

/* ================= DOM ================= */
const $ = s => document.querySelector(s);
const balanceEl = $('#balance'), casesEl = $('#cases'), rouletteEl = $('#roulette');
const resultEl = $('#result'), openBtn = $('#openBtn'), dropsEl = $('#drops');
const openerEl = $('#opener'), invEl = $('#inventory'), dailyBtn = $('#dailyBtn'), toastEl = $('#toast');
const profileSlot = $('#profileSlot');

const tabs = {
  cases: $('#tab-cases'),
  inventory: $('#tab-inventory'),
  upgrader: $('#tab-upgrader'),
  contract: $('#tab-contract')
};

let currentCase = null, spinning = false;

/* ================= ХЕЛПЕРЫ ================= */
function money(n) { return '$' + Number(n || 0).toFixed(2); }
function itemById(id) { return ITEMS.find(i => i.id === id) || KNIVES.find(k => k.id === id); }

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

function updateBalanceUI() {
  balanceEl.textContent = money(state.balance);
}

/* ================= АВТОРИЗАЦИЯ И ПРОФИЛЬ ================= */
initAccount(
  (prof) => {
    // обновляем локальный кэш
    state.balance = prof.balance || 0;
    state.inventory = prof.inventory || [];
    state.bestDrop = prof.bestDrop || null;
    state.nickname = prof.nickname || 'Player';
    state.avatar = prof.avatar || '👤';
    state.isAdmin = prof.isAdmin || false;

    // обновляем интерфейс
    updateBalanceUI();
    updateDaily(); // пересчитываем кнопку бонуса
    renderProfile(profileSlot); // профиль из profile.js
    if (tabs.inventory.style.display !== 'none') renderInventory();
    if (tabs.contract.style.display !== 'none') renderContract();
    if (tabs.upgrader.style.display !== 'none') initUpgrader();
  },
  () => {
    // если пользователь не авторизован — на страницу входа
    window.location.href = 'auth.html';
  }
);

/* ================= ВЫБОР ПО ШАНСАМ ================= */
function pickWeighted(pool) {
  if (Math.random() * 100 < RARITIES.rare.chance) {
    return KNIVES[Math.floor(Math.random() * KNIVES.length)];
  }
  const items = pool.map(itemById), byRarity = {};
  items.forEach(it => {
    if (!byRarity[it.rarity]) byRarity[it.rarity] = [];
    byRarity[it.rarity].push(it);
  });
  const rarities = Object.keys(byRarity);
  const totalChance = rarities.reduce((s, r) => s + RARITIES[r].chance, 0);
  let roll = Math.random() * totalChance, chosenRarity = rarities[0];
  for (const r of rarities) {
    roll -= RARITIES[r].chance;
    if (roll <= 0) { chosenRarity = r; break; }
  }
  const subPool = byRarity[chosenRarity];
  return subPool[Math.floor(Math.random() * subPool.length)];
}

function applyStatTrak(item) {
  if (item.rarity === 'rare') return item;
  if (Math.random() < STATTRAK_CHANCE) {
    return { ...item, statTrak: true, price: item.price * STATTRAK_MULT, name: 'StatTrak™ ' + item.name };
  }
  return item;
}

/* ================= РЕНДЕР КЕЙСОВ ================= */
function renderCases() {
  casesEl.innerHTML = '';
  CASES.forEach(c => {
    const card = document.createElement('div');
    card.className = 'case-card';
    card.innerHTML = `
      <div class="case-img">${c.emoji}</div>
      <div class="case-name">${c.name}</div>
      <div class="case-price">${money(c.price)}</div>`;
    card.addEventListener('click', () => openCaseView(c));
    casesEl.appendChild(card);
  });
}

/* ================= ОПЕНЕР ================= */
function openCaseView(c) {
  currentCase = c;
  $('#openerTitle').textContent = c.name;
  Object.values(tabs).forEach(t => t.style.display = 'none');
  openerEl.classList.add('active');
  resultEl.classList.remove('show');
  resultEl.innerHTML = '';
  renderDrops();
  buildRoulette();
  openBtn.disabled = false;
  openBtn.textContent = `Открыть за ${money(c.price)}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDrops() {
  dropsEl.innerHTML = '';
  const knifeChance = RARITIES.rare.chance;
  const knifeDiv = document.createElement('div');
  knifeDiv.className = 'drop';
  knifeDiv.style.borderColor = '#ffd70055';
  knifeDiv.innerHTML = `
    <div class="d-emoji">🔪</div>
    <div style="color:#ffd700">Ножи (все)</div>
    <div class="d-chance">${knifeChance.toFixed(2)}%</div>
    <div class="d-bar"><i style="width:100%;background:#ffd700"></i></div>`;
  dropsEl.appendChild(knifeDiv);

  const pool = currentCase.pool.map(itemById), byRarity = {};
  pool.forEach(it => {
    if (!byRarity[it.rarity]) byRarity[it.rarity] = [];
    byRarity[it.rarity].push(it);
  });
  Object.keys(byRarity)
    .sort((a, b) => RARITIES[a].order - RARITIES[b].order)
    .forEach(rar => {
      const r = RARITIES[rar], items = byRarity[rar], chancePerItem = r.chance / items.length;
      items.forEach(it => {
        const d = document.createElement('div');
        d.className = 'drop';
        d.style.borderColor = r.color + '55';
        d.innerHTML = `
          <div class="d-emoji">${it.emoji || '🔫'}</div>
          <div style="color:${r.color}">${it.name.split('|')[1]?.trim() || it.name}</div>
          <div class="d-chance">${chancePerItem.toFixed(2)}%</div>
          <div class="d-bar"><i style="width:${Math.min(100, chancePerItem * 20)}%;background:${r.color}"></i></div>`;
        dropsEl.appendChild(d);
      });
    });
}

function buildRoulette() {
  rouletteEl.style.transition = 'none';
  rouletteEl.style.transform = 'translateX(0)';
  rouletteEl.innerHTML = '';
  const pool = currentCase.pool.map(itemById);
  for (let i = 0; i < 40; i++) {
    const it = pool[Math.floor(Math.random() * pool.length)];
    rouletteEl.appendChild(makeRollItem(it));
  }
}

function makeRollItem(it) {
  const r = RARITIES[it.rarity];
  const el = document.createElement('div');
  el.className = 'roll-item';
  el.style.borderColor = r.color;
  el.style.boxShadow = `inset 0 0 20px ${r.color}22`;
  el.innerHTML = `<div class="ri-emoji">${it.emoji || '🔫'}</div>`;
  const nm = document.createElement('div');
  nm.className = 'ri-name';
  nm.style.color = r.color;
  nm.textContent = it.name.split('|')[1]?.trim() || it.name;
  el.appendChild(nm);
  return el;
}

/* ================= ОТКРЫТИЕ КЕЙСА ================= */
async function spin() {
  if (spinning) return;
  if (state.balance < currentCase.price) { toast('Недостаточно средств'); return; }

  spinning = true;
  openBtn.disabled = true;
  resultEl.classList.remove('show');
  resultEl.innerHTML = '';

  // списываем цену кейса
  try {
    await changeBalance(-currentCase.price);
  } catch (e) {
    toast('Ошибка списания');
    spinning = false;
    openBtn.disabled = false;
    return;
  }

  let winner = pickWeighted(currentCase.pool);
  winner = applyStatTrak(winner);

  // строим рулетку
  const pool = currentCase.pool.map(itemById);
  rouletteEl.style.transition = 'none';
  rouletteEl.style.transform = 'translateX(0)';
  rouletteEl.innerHTML = '';
  const WIN_INDEX = 32;
  for (let i = 0; i < 40; i++) {
    const it = (i === WIN_INDEX) ? winner : pool[Math.floor(Math.random() * pool.length)];
    rouletteEl.appendChild(makeRollItem(it));
  }

  const itemW = 100, gap = 10, pad = 10, step = itemW + gap;
  const wrapW = rouletteEl.parentElement.clientWidth, centerOffset = wrapW / 2;
  const itemCenter = pad + WIN_INDEX * step + itemW / 2;
  const jitter = (Math.random() * 60 - 30);
  const targetX = centerOffset - itemCenter - jitter;

  requestAnimationFrame(() => {
    rouletteEl.style.transition = 'transform 6s cubic-bezier(.12,.75,.12,1)';
    rouletteEl.style.transform = `translateX(${targetX}px)`;
  });

  await new Promise(res => setTimeout(res, 6200));

  // показываем результат
  const r = RARITIES[winner.rarity];
  resultEl.innerHTML = `
    <div class="result-inner" style="border-color:${r.color};box-shadow:0 0 30px ${r.color}44">
      <div class="result-emoji">${winner.emoji || '🔫'}</div>
      <div class="result-rarity" style="color:${r.color}">${r.name}</div>
      <div class="result-name">${winner.name}</div>
      <div class="result-price">${money(winner.price)}</div>
    </div>`;
  resultEl.classList.add('show');
  playWinSound(winner.rarity);

  // сохраняем в инвентарь и обновляем лучший дроп
  const entry = {
    uid: Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    itemId: winner.id,
    price: winner.price,
    ts: Date.now(),
    statTrak: winner.statTrak || false
  };

  const newInventory = [...state.inventory, entry];
  const patch = { inventory: newInventory };

  if (!state.bestDrop || winner.price > state.bestDrop.price) {
    patch.bestDrop = { emoji: winner.emoji, name: winner.name, price: winner.price };
  }

  try {
    await saveProfile(patch);
    state.inventory = newInventory;
    if (patch.bestDrop) state.bestDrop = patch.bestDrop;
  } catch (e) {
    toast('Ошибка сохранения');
  }

  spinning = false;
  openBtn.disabled = false;
}

/* ================= ЗВУК ================= */
let audioCtx = null;
function playWinSound(rarity) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = rarity === 'rare' ? [523, 659, 784, 1047]
      : rarity === 'covert' ? [523, 659, 784]
      : rarity === 'classified' ? [440, 554, 659] : [330, 440];
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      const t = audioCtx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.15, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g).connect(audioCtx.destination);
      o.start(t);
      o.stop(t + 0.32);
    });
  } catch (e) {}
}

/* ================= ИНВЕНТАРЬ ================= */
function renderInventory() {
  invEl.innerHTML = '';
  if (state.inventory.length === 0) {
    invEl.innerHTML = '<div class="empty">Инвентарь пуст.</div>';
    return;
  }
  [...state.inventory].sort((a, b) => b.ts - a.ts).forEach(entry => {
    const it = itemById(entry.itemId);
    if (!it) return;
    const r = RARITIES[it.rarity];
    const stMark = entry.statTrak ? ' <span style="color:#cf6a32;font-weight:800">ST</span>' : '';
    const el = document.createElement('div');
    el.className = 'inv-item';
    el.style.borderColor = r.color + '99';
    el.innerHTML = `
      <span class="i-emoji">${it.emoji || '🔫'}</span>
      <div style="color:${r.color}">${it.name.split('|')[1] || it.name}${stMark}</div>
      <div class="i-price">${money(entry.price)}</div>
      <button class="sell-btn" data-uid="${entry.uid}">Продать</button>`;
    invEl.appendChild(el);
  });
  invEl.querySelectorAll('.sell-btn').forEach(b => {
    b.addEventListener('click', () => sellItem(b.dataset.uid));
  });
}

async function sellItem(uid) {
  const idx = state.inventory.findIndex(e => e.uid === uid);
  if (idx === -1) return;
  const entry = state.inventory[idx];
  const newInventory = state.inventory.filter(e => e.uid !== uid);
  try {
    await changeBalance(entry.price);
    await saveProfile({ inventory: newInventory });
    state.inventory = newInventory;
    toast(`Продано за ${money(entry.price)}`);
    if (tabs.inventory.style.display !== 'none') renderInventory();
  } catch (e) {
    toast('Ошибка продажи');
  }
}

/* ================= ЕЖЕДНЕВНЫЙ БОНУС ================= */
let dailyLock = false;
function updateDaily() {
  const now = Date.now(), day = 86400000;
  const last = state.lastDaily || 0;
  const ready = now - last >= day;
  dailyBtn.disabled = !ready || dailyLock;
  dailyBtn.textContent = ready ? 'Забрать' : 'Уже получен';
}

dailyBtn.addEventListener('click', async () => {
  if (dailyLock) return;
  const now = Date.now(), day = 86400000;
  const last = state.lastDaily || 0;
  if (now - last < day) return;

  dailyLock = true;
  dailyBtn.disabled = true;
  try {
    await changeBalance(5.00);
    await saveProfile({ lastDaily: now });
    state.lastDaily = now;
    toast('Бонус получен: +$5.00');
    updateDaily();
  } catch (e) {
    toast('Ошибка бонуса');
  } finally {
    dailyLock = false;
    updateDaily();
  }
});

/* ================= ТАБЫ ================= */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const t = tab.dataset.tab;
    openerEl.classList.remove('active');
    Object.entries(tabs).forEach(([k, el]) => {
      el.style.display = (k === t) ? '' : 'none';
    });
    if (t === 'inventory') renderInventory();
    if (t === 'upgrader') initUpgrader();
    if (t === 'contract') { resetContract(); renderContract(); }
  });
});

$('#backBtn').addEventListener('click', () => {
  openerEl.classList.remove('active');
  tabs.cases.style.display = '';
  Object.values(tabs).forEach((el, k) => {
    if (el !== tabs.cases) el.style.display = 'none';
  });
  spinning = false;
});

/* ================= СТАРТ ================= */
openBtn.addEventListener('click', spin);
renderCases();
updateBalanceUI();
updateDaily();