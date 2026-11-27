import { profile, saveProfile } from './account.js';
import { ITEMS, KNIVES, RARITIES } from './data.js';

const $ = s => document.querySelector(s);
const upgFromSel = $('#upgFromSel');
const upgToSel = $('#upgToSel');
const upgFromEl = $('#upgFrom');
const upgToEl = $('#upgTo');
const upgChanceEl = $('#upgChance');
const upgBtn = $('#upgBtn');
const upgPick = $('#upgPick');

let upgFrom = null, upgTo = null;

export function initUpgrader() {
  if (!profile) return;

  upgFromSel.innerHTML = '<option value="">—</option>';
  [...(profile.inventory || [])].sort((a, b) => b.ts - a.ts).forEach(e => {
    const it = ITEMS.find(i => i.id === e.itemId) || KNIVES.find(k => k.id === e.itemId);
    if (!it) return;
    const st = e.statTrak ? ' [ST]' : '';
    const o = document.createElement('option');
    o.value = e.uid;
    o.textContent = `${it.name.split('|')[1] || it.name}${st} ($${e.price.toFixed(2)})`;
    upgFromSel.appendChild(o);
  });

  upgToSel.innerHTML = '<option value="">—</option>';
  [...ITEMS, ...KNIVES].forEach(it => {
    const o = document.createElement('option');
    o.value = it.id;
    o.textContent = `${it.name.split('|')[1] || it.name} ($${it.price.toFixed(2)})`;
    upgToSel.appendChild(o);
  });

  upgPick.innerHTML = '';
  [...ITEMS, ...KNIVES].slice().sort((a, b) => b.price - a.price).forEach(it => {
    const r = RARITIES[it.rarity];
    const el = document.createElement('div');
    el.className = 'pick-item';
    el.style.borderColor = r.color + '66';
    el.innerHTML = `
      <span class="p-emoji">${it.emoji || '🔫'}</span>
      <div style="color:${r.color}">${it.name.split('|')[1] || it.name}</div>
      <div class="p-price">$${it.price.toFixed(2)}</div>`;
    el.addEventListener('click', () => {
      upgTo = it;
      upgToSel.value = it.id;
      upgPick.querySelectorAll('.pick-item').forEach(x => x.classList.remove('selected'));
      el.classList.add('selected');
      refreshUpgrader();
    });
    upgPick.appendChild(el);
  });

  upgFrom = null;
  upgTo = null;
  refreshUpgrader();
}

function refreshUpgrader() {
  if (upgFrom) {
    const it = ITEMS.find(i => i.id === upgFrom.itemId) || KNIVES.find(k => k.id === upgFrom.itemId);
    const r = RARITIES[it.rarity];
    upgFromEl.classList.add('filled');
    upgFromEl.style.borderColor = r.color;
    upgFromEl.innerHTML = `<div><div class="u-emoji">${it.emoji || '🔫'}</div><div class="u-name" style="color:${r.color}">${it.name.split('|')[1] || it.name}</div><div class="u-price">$${upgFrom.price.toFixed(2)}</div></div>`;
  } else {
    upgFromEl.classList.remove('filled');
    upgFromEl.style.borderColor = '';
    upgFromEl.innerHTML = '<span style="color:var(--muted);font-size:13px">Выбери предмет ↓</span>';
  }

  if (upgTo) {
    const r = RARITIES[upgTo.rarity];
    upgToEl.classList.add('filled');
    upgToEl.style.borderColor = r.color;
    upgToEl.innerHTML = `<div><div class="u-emoji">${upgTo.emoji || '🔫'}</div><div class="u-name" style="color:${r.color}">${upgTo.name.split('|')[1] || upgTo.name}</div><div class="u-price">$${upgTo.price.toFixed(2)}</div></div>`;
  } else {
    upgToEl.classList.remove('filled');
    upgToEl.style.borderColor = '';
    upgToEl.innerHTML = '<span style="color:var(--muted);font-size:13px">Выбери цель ↓</span>';
  }

  let chance = 0, ok = false;
  if (upgFrom && upgTo) {
    chance = Math.min(100, (upgFrom.price / upgTo.price) * 100);
    ok = upgFrom.price < upgTo.price;
  }
  upgChanceEl.textContent = chance ? `Шанс: ${chance.toFixed(1)}%` : 'Шанс: —';
  upgChanceEl.className = 'upg-chance ' + (chance >= 50 ? 'good' : 'bad');
  upgBtn.disabled = !ok;
}

upgFromSel.addEventListener('change', () => {
  const uid = upgFromSel.value;
  upgFrom = uid ? (profile.inventory || []).find(e => e.uid === uid) : null;
  refreshUpgrader();
});

upgToSel.addEventListener('change', () => {
  const id = upgToSel.value;
  upgTo = id ? (ITEMS.find(i => i.id === id) || KNIVES.find(k => k.id === id)) : null;
  refreshUpgrader();
});

upgBtn.addEventListener('click', async () => {
  if (!upgFrom || !upgTo || !profile) return;
  if (upgFrom.price >= upgTo.price) { toast('Цель должна быть дороже'); return; }

  const chance = Math.min(100, (upgFrom.price / upgTo.price) * 100);
  const success = Math.random() * 100 < chance;
  const newInventory = (profile.inventory || []).filter(e => e.uid !== upgFrom.uid);

  if (success) {
    newInventory.push({
      uid: Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      itemId: upgTo.id,
      price: upgTo.price,
      ts: Date.now(),
      statTrak: false
    });
    toast(`Успех! ${upgTo.name.split('|')[1] || upgTo.name}`);
  } else {
    toast('Провал. Предмет потерян.');
  }

  try {
    await saveProfile({ inventory: newInventory });
    upgFrom = null;
    upgTo = null;
    initUpgrader();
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