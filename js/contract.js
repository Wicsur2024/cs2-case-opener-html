import { profile, saveProfile } from './account.js';
import { ITEMS, KNIVES, RARITIES } from './data.js';

const $ = s => document.querySelector(s);
const contractGrid = $('#contractGrid');
const contractSumEl = $('#contractSum');
const contractBtn = $('#contractBtn');
const contractResult = $('#contractResult');
const contractInv = $('#contractInv');

let contractSlots = new Array(10).fill(null);

export function resetContract() {
  contractSlots = new Array(10).fill(null);
}

export function renderContract() {
  if (!profile) return;

  contractGrid.innerHTML = '';
  contractSlots.forEach((slot, i) => {
    const el = document.createElement('div');
    el.className = 'c-slot' + (slot ? ' filled' : '');
    if (slot) {
      const it = ITEMS.find(x => x.id === slot.itemId) || KNIVES.find(k => k.id === slot.itemId);
      const r = RARITIES[it.rarity];
      el.style.borderColor = r.color;
      el.innerHTML = `${it.emoji || '🔫'}<span class="c-x" data-i="${i}">×</span>`;
    } else {
      el.textContent = '·';
    }
    contractGrid.appendChild(el);
  });

  const filled = contractSlots.filter(Boolean);
  const sum = filled.reduce((s, e) => s + e.price, 0);
  contractSumEl.textContent = '$' + sum.toFixed(2);
  contractBtn.disabled = filled.length !== 10;

  contractInv.innerHTML = '';
  const used = new Set(filled.map(e => e.uid));
  const avail = (profile.inventory || []).filter(e => !used.has(e.uid)).sort((a, b) => b.ts - a.ts);
  if (avail.length === 0) {
    contractInv.innerHTML = '<div class="empty">Нет доступных предметов.</div>';
  }
  avail.forEach(entry => {
    const it = ITEMS.find(i => i.id === entry.itemId) || KNIVES.find(k => k.id === entry.itemId);
    if (!it) return;
    const r = RARITIES[it.rarity];
    const el = document.createElement('div');
    el.className = 'inv-item';
    el.style.borderColor = r.color + '99';
    el.innerHTML = `<span class="i-emoji">${it.emoji || '🔫'}</span><div style="color:${r.color}">${it.name.split('|')[1] || it.name}</div><div class="i-price">$${entry.price.toFixed(2)}</div>`;
    el.addEventListener('click', () => {
      const empty = contractSlots.findIndex(s => !s);
      if (empty === -1) { toast('Все слоты заняты'); return; }
      contractSlots[empty] = entry;
      renderContract();
    });
    contractInv.appendChild(el);
  });

  contractGrid.querySelectorAll('.c-x').forEach(x => {
    x.addEventListener('click', (e) => {
      e.stopPropagation();
      contractSlots[+x.dataset.i] = null;
      renderContract();
    });
  });
}

contractBtn.addEventListener('click', async () => {
  if (!profile) return;
  const filled = contractSlots.filter(Boolean);
  if (filled.length !== 10) return;

  const avgOrder = filled.reduce((s, e) => {
    const it = ITEMS.find(i => i.id === e.itemId) || KNIVES.find(k => k.id === e.itemId);
    return s + RARITIES[it.rarity].order;
  }, 0) / 10;

  const targetOrder = Math.min(4, Math.max(1, Math.round(avgOrder) + 1));
  const pool = [...ITEMS, ...KNIVES].filter(it => RARITIES[it.rarity].order === targetOrder);
  const winner = pool[Math.floor(Math.random() * pool.length)];

  const uids = new Set(filled.map(e => e.uid));
  const newInventory = (profile.inventory || []).filter(e => !uids.has(e.uid));
  newInventory.push({
    uid: Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    itemId: winner.id,
    price: winner.price,
    ts: Date.now(),
    statTrak: false
  });

  try {
    await saveProfile({ inventory: newInventory });
    resetContract();
    const r = RARITIES[winner.rarity];
    contractResult.innerHTML = `<div class="result-inner" style="border-color:${r.color};box-shadow:0 0 30px ${r.color}44"><div class="result-emoji">${winner.emoji || '🔫'}</div><div class="result-rarity" style="color:${r.color}">${r.name}</div><div class="result-name">${winner.name}</div><div class="result-price">$${winner.price.toFixed(2)}</div></div>`;
    contractResult.classList.add('show');
    playWinSound(winner.rarity);
    setTimeout(() => { contractResult.classList.remove('show'); contractResult.innerHTML = ''; }, 3000);
    renderContract();
  } catch (e) {
    toast('Ошибка сохранения');
  }
});

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 1800);
}

function playWinSound(rarity) {
  try {
    if (!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = rarity === 'rare' ? [523, 659, 784, 1047]
      : rarity === 'covert' ? [523, 659, 784]
      : rarity === 'classified' ? [440, 554, 659] : [330, 440];
    notes.forEach((f, i) => {
      const o = window.audioCtx.createOscillator(), g = window.audioCtx.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      const t = window.audioCtx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.15, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g).connect(window.audioCtx.destination);
      o.start(t);
      o.stop(t + 0.32);
    });
  } catch (e) {}
}