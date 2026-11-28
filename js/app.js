import { initAccount, profile, saveProfile, changeBalance } from './account.js';
import { renderProfile } from './profile.js';
import { initUpgrader } from './upgrader.js';
import { resetContract, renderContract } from './contract.js';
import { ITEMS, KNIVES, CASES, RARITIES, STATTRAK_CHANCE, STATTRAK_MULT } from './data.js';
import { applyFloat } from './float.js';
import { applyPaint } from './paint.js';
import { addLiveDrop, subscribeToLiveDrops } from './live-drop.js';
import { subscribeToLeaderboard } from './leaderboard.js';
import { checkAchievements, renderAchievements } from './achievements.js';
import { initCraft, renderCraftUI, doCraft } from './craft.js';

const $ = s => document.querySelector(s);
const balanceEl = $('#balance'), casesEl = $('#cases'), rouletteEl = $('#roulette');
const resultEl = $('#result'), openBtn = $('#openBtn'), dropsEl = $('#drops');
const openerEl = $('#opener'), invEl = $('#inventory'), dailyBtn = $('#dailyBtn'), toastEl = $('#toast');
const profileSlot = $('#profileSlot');
const liveFeed = $('#liveFeed'), liveItems = $('#liveItems');
const tabs = {
  cases: $('#tab-cases'), inventory: $('#tab-inventory'), upgrader: $('#tab-upgrader'),
  contract: $('#tab-contract'), craft: $('#tab-craft'), leaderboard: $('#tab-leaderboard'),
  achievements: $('#tab-achievements')
};

let currentCase = null, spinning = false, localState = null;

function money(n) { return '$' + Number(n || 0).toFixed(2); }
function itemById(id) { return ITEMS.find(i => i.id === id) || KNIVES.find(k => k.id === id); }
function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

// АВТОРИЗАЦИЯ
initAccount((prof) => {
  localState = prof;
  if (balanceEl) balanceEl.textContent = money(prof.balance);
  renderProfile(profileSlot);
  if (prof.isAdmin) $('#adminLink').style.display = 'inline';

  renderCases();
  updateDaily();
  
  // Live Drops
  if (liveFeed) {
    liveFeed.style.display = 'block';
    subscribeToLiveDrops((drops) => {
      liveItems.innerHTML = drops.map(d => `<div class="live-item">${d.emoji} <b>${d.nickname}</b> выбил ${d.itemName} за ${money(d.price)}</div>`).join('');
    });
  }

  checkAchievements(prof);

  if (tabs.inventory.style.display !== 'none') renderInventory();
  if (tabs.contract.style.display !== 'none') renderContract();
  if (tabs.upgrader.style.display !== 'none') initUpgrader();
  if (tabs.achievements.style.display !== 'none') renderAchievements($('#achievementsList'), prof);
  if (tabs.craft.style.display !== 'none') renderCraftUI();
  
}, () => window.location.href = 'auth.html');

// ВЫБОР
function pickWeighted(pool) {
  if (!currentCase) return null;
  if (Math.random() * 100 < RARITIES.rare.chance) {
    const specialIds = currentCase.specialPool || [];
    if (specialIds.length === 0) return KNIVES[Math.floor(Math.random() * KNIVES.length)];
    const specials = specialIds.map(id => KNIVES.find(k => k.id === id)).filter(Boolean);
    if (specials.length > 0) return specials[Math.floor(Math.random() * specials.length)];
  }
  const items = pool.map(itemById).filter(Boolean), byRarity = {};
  items.forEach(it => { if (!byRarity[it.rarity]) byRarity[it.rarity] = []; byRarity[it.rarity].push(it); });
  const rarities = Object.keys(byRarity);
  if (rarities.length === 0) return null;
  const totalChance = rarities.reduce((s, r) => s + RARITIES[r].chance, 0);
  let roll = Math.random() * totalChance, chosenRarity = rarities[0];
  for (const r of rarities) { roll -= RARITIES[r].chance; if (roll <= 0) { chosenRarity = r; break; } }
  const subPool = byRarity[chosenRarity];
  return subPool[Math.floor(Math.random() * subPool.length)];
}

// КЕЙСЫ
function renderCases() {
  casesEl.innerHTML = '';
  CASES.forEach(c => {
    if (c.id === 'special' && (!localState || !localState.isAdmin)) return;
    const card = document.createElement('div');
    card.className = 'case-card';
    card.innerHTML = `<div class="case-img">${c.emoji}</div><div class="case-name">${c.name}</div><div class="case-price">${money(c.price)}</div>`;
    card.addEventListener('click', () => openCaseView(c));
    casesEl.appendChild(card);
  });
}

function openCaseView(c) {
  currentCase = c;
  $('#openerTitle').textContent = c.name;
  Object.values(tabs).forEach(t => { if(t) t.style.display = 'none'; });
  openerEl.classList.add('active');
  resultEl.classList.remove('show'); resultEl.innerHTML = '';
  renderDrops(); buildRoulette();
  openBtn.disabled = false; openBtn.textContent = `Открыть за ${money(c.price)}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDrops() {
  dropsEl.innerHTML = '';
  const specialIds = currentCase.specialPool || [];
  if (specialIds.length > 0) {
    specialIds.forEach(id => {
      const it = KNIVES.find(k => k.id === id);
      if (!it) return;
      const d = document.createElement('div');
      d.className = 'drop'; d.style.borderColor = '#ffd70055';
      d.innerHTML = `<div class="d-emoji">${it.emoji || '🔪'}</div><div style="color:#ffd700">${it.name}</div><div class="d-chance">0.50%</div><div class="d-bar"><i style="width:100%;background:#ffd700"></i></div>`;
      dropsEl.appendChild(d);
    });
  }
  const pool = currentCase.pool.map(itemById).filter(Boolean), byRarity = {};
  pool.forEach(it => { if (!byRarity[it.rarity]) byRarity[it.rarity] = []; byRarity[it.rarity].push(it); });
  Object.keys(byRarity).sort((a, b) => RARITIES[a].order - RARITIES[b].order).forEach(rar => {
    const r = RARITIES[rar], items = byRarity[rar], chancePerItem = r.chance / items.length;
    items.forEach(it => {
      const d = document.createElement('div');
      d.className = 'drop'; d.style.borderColor = r.color + '55';
      d.innerHTML = `<div class="d-emoji">${it.emoji || '🔫'}</div><div style="color:${r.color}">${it.name}</div><div class="d-chance">${chancePerItem.toFixed(2)}%</div><div class="d-bar"><i style="width:${Math.min(100, chancePerItem * 20)}%;background:${r.color}"></i></div>`;
      dropsEl.appendChild(d);
    });
  });
}

function buildRoulette() {
  rouletteEl.style.transition = 'none'; rouletteEl.style.transform = 'translateX(0)';
  rouletteEl.innerHTML = '';
  
  const pool = currentCase.pool.map(itemById).filter(Boolean);
  
  // ЗАЩИТА ОТ ПУСТОГО ПУЛА
  if (pool.length === 0) {
    console.error('Пул кейса пуст!', currentCase);
    rouletteEl.innerHTML = '<div style="padding:20px;color:var(--red);">Ошибка: в кейсе нет предметов</div>';
    return;
  }

  for (let i = 0; i < 40; i++) {
    const it = pool[Math.floor(Math.random() * pool.length)];
    rouletteEl.appendChild(makeRollItem(it));
  }
}

function makeRollItem(it) {
  if (!it) return document.createElement('div'); // Еще одна защита
  const r = RARITIES[it.rarity] || RARITIES.milspec;
  const el = document.createElement('div');
  el.className = 'roll-item'; el.style.borderColor = r.color;
  el.style.boxShadow = `inset 0 0 20px ${r.color}22`;
  el.innerHTML = `<div class="ri-emoji">${it.emoji || '🔫'}</div>`;
  const nm = document.createElement('div');
  nm.className = 'ri-name'; nm.style.color = r.color;
  nm.textContent = it.name.split('|')[1]?.trim() || it.name;
  el.appendChild(nm);
  return el;
}

async function spin() {
  if (spinning || !localState || !currentCase) return;
  if (localState.balance < currentCase.price) { toast('Недостаточно средств'); return; }
  spinning = true; openBtn.disabled = true;
  resultEl.classList.remove('show'); resultEl.innerHTML = '';
  
  try {
    await changeBalance(-currentCase.price);
    localState.balance -= currentCase.price;
    balanceEl.textContent = money(localState.balance);
  } catch (e) { toast('Ошибка'); spinning = false; openBtn.disabled = false; return; }

  let winner = pickWeighted(currentCase.pool);
  if (!winner) { toast('Ошибка пула'); spinning = false; openBtn.disabled = false; return; }

  if (winner.rarity !== 'rare' && Math.random() < STATTRAK_CHANCE) {
    winner = { ...winner, statTrak: true, price: winner.price * STATTRAK_MULT, name: 'StatTrak™ ' + winner.name };
  }
  winner = applyFloat(winner);
  winner = applyPaint(winner);

  const pool = currentCase.pool.map(itemById).filter(Boolean);
  rouletteEl.style.transition = 'none'; rouletteEl.style.transform = 'translateX(0)';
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

  const r = RARITIES[winner.rarity];
  resultEl.innerHTML = `<div class="result-inner" style="border-color:${r.color};box-shadow:0 0 30px ${r.color}44"><div class="result-emoji">${winner.emoji || '🔫'}</div><div class="result-rarity" style="color:${r.color}">${r.name} | ${winner.float || ''} | ${winner.paint || ''}</div><div class="result-name">${winner.name}</div><div class="result-price">${money(winner.price)}</div></div>`;
  resultEl.classList.add('show');

  const entry = { uid: Date.now() + '_' + Math.random().toString(36).slice(2, 7), itemId: winner.id, price: winner.price, ts: Date.now(), statTrak: winner.statTrak || false, float: winner.float || null, paint: winner.paint || null };
  const newInventory = [...(localState.inventory || []), entry];
  const patch = { inventory: newInventory };
  if (!localState.bestDrop || winner.price > localState.bestDrop.price) patch.bestDrop = { emoji: winner.emoji, name: winner.name, price: winner.price };

  try {
    await saveProfile(patch);
    localState.inventory = newInventory;
    if (patch.bestDrop) localState.bestDrop = patch.bestDrop;
    renderProfile(profileSlot);
    addLiveDrop(winner, localState.nickname);
    checkAchievements(localState);
  } catch (e) { toast('Ошибка сохранения'); }

  spinning = false; openBtn.disabled = false;
}

// ИНВЕНТАРЬ
function renderInventory() {
  invEl.innerHTML = '';
  if (!localState || !localState.inventory || localState.inventory.length === 0) {
    invEl.innerHTML = '<div class="empty">Инвентарь пуст.</div>'; return;
  }
  [...localState.inventory].sort((a, b) => b.ts - a.ts).forEach(entry => {
    const it = itemById(entry.itemId); if (!it) return;
    const r = RARITIES[it.rarity];
    const stMark = entry.statTrak ? ' <span style="color:#cf6a32;font-weight:800">ST</span>' : '';
    const floatMark = entry.float ? ` <span style="color:#aaa">[${entry.float}]</span>` : '';
    const paintMark = entry.paint ? ` <span style="color:#aaa">[${entry.paint}]</span>` : '';
    const el = document.createElement('div');
    el.className = 'inv-item'; el.style.borderColor = r.color + '99';
    el.innerHTML = `<span class="i-emoji">${it.emoji || '🔫'}</span><div style="color:${r.color}">${it.name.split('|')[1] || it.name}${stMark}${floatMark}${paintMark}</div><div class="i-price">${money(entry.price)}</div><button class="sell-btn" data-uid="${entry.uid}">Продать</button>`;
    invEl.appendChild(el);
  });
  invEl.querySelectorAll('.sell-btn').forEach(b => b.addEventListener('click', () => sellItem(b.dataset.uid)));
}

async function sellItem(uid) {
  if (!localState) return;
  const idx = localState.inventory.findIndex(e => e.uid === uid);
  if (idx === -1) return;
  const entry = localState.inventory[idx];
  const newInventory = localState.inventory.filter(e => e.uid !== uid);
  try {
    await changeBalance(entry.price);
    await saveProfile({ inventory: newInventory });
    localState.balance += entry.price;
    localState.inventory = newInventory;
    balanceEl.textContent = money(localState.balance);
    renderProfile(profileSlot);
    renderInventory();
    toast(`Продано за ${money(entry.price)}`);
  } catch (e) { toast('Ошибка продажи'); }
}

// ЕЖЕДНЕВНЫЙ
function updateDaily() {
  if (!localState || !dailyBtn) return;
  const now = Date.now(), day = 86400000;
  const ready = now - (localState.lastDaily || 0) >= day;
  dailyBtn.disabled = !ready; dailyBtn.textContent = ready ? 'Забрать' : 'Уже получен';
}

dailyBtn.addEventListener('click', async () => {
  if (!localState) return;
  const now = Date.now(), day = 86400000;
  if (now - (localState.lastDaily || 0) < day) return;
  try {
    await changeBalance(5.00);
    await saveProfile({ lastDaily: now });
    localState.balance += 5.00;
    localState.lastDaily = now;
    balanceEl.textContent = money(localState.balance);
    updateDaily();
    renderProfile(profileSlot);
    toast('Бонус получен: +$5.00');
  } catch (e) { toast('Ошибка бонуса'); }
});

// ТАБЫ
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const t = tab.dataset.tab;
    if (openerEl) openerEl.classList.remove('active');
    Object.entries(tabs).forEach(([k, el]) => { if (el) el.style.display = (k === t) ? '' : 'none'; });
    
    if (t === 'inventory') renderInventory();
    if (t === 'upgrader') initUpgrader();
    if (t === 'contract') { resetContract(); renderContract(); }
    if (t === 'craft') { initCraft(); }
    if (t === 'leaderboard') {
      subscribeToLeaderboard((top) => {
        $('#leaderboardList').innerHTML = top.map((u, i) => `<div class="lb-item">${i+1}. ${u.avatar} <b>${u.nickname}</b> — ${money(u.balance)}</div>`).join('');
      });
    }
    if (t === 'achievements') renderAchievements($('#achievementsList'), localState);
  });
});

$('#backBtn').addEventListener('click', () => {
  openerEl.classList.remove('active'); 
  if (tabs.cases) tabs.cases.style.display = '';
  Object.values(tabs).forEach((el, k) => { if (el && el !== tabs.cases) el.style.display = 'none'; });
  spinning = false;
});

openBtn.addEventListener('click', spin);
$('#craftBtn')?.addEventListener('click', () => doCraft(localState));