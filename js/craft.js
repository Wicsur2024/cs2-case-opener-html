import { ITEMS, KNIVES, RARITIES } from './data.js';
import { saveProfile } from './account.js';

// Глобальное состояние крафта (в памяти)
let craftSlots = [];

export function initCraft() {
  craftSlots = [];
  renderCraftUI();
}

export function renderCraftUI() {
  const grid = document.getElementById('craftGrid');
  const btn = document.getElementById('craftBtn');
  if (!grid) return;

  // Отрисовка 3 слотов
  grid.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const el = document.createElement('div');
    el.className = 'c-slot ' + (craftSlots[i] ? 'filled' : '');
    if (craftSlots[i]) {
      const it = ITEMS.find(x => x.id === craftSlots[i].itemId) || KNIVES.find(k => k.id === craftSlots[i].itemId);
      el.innerHTML = `<span style="font-size:24px">${it.emoji || '🔫'}</span><button class="c-x" data-i="${i}">×</button>`;
    } else {
      el.textContent = '·';
    }
    grid.appendChild(el);
  }

  // Кнопка
  if (btn) {
    btn.disabled = craftSlots.length !== 3;
    btn.textContent = craftSlots.length === 3 ? 'Скрафтить' : `Выбрано: ${craftSlots.length}/3`;
  }
}

export async function doCraft(profile) {
  if (craftSlots.length !== 3) return;
  
  // 1. Вычисляем среднюю редкость
  const orders = craftSlots.map(slot => {
    const it = ITEMS.find(x => x.id === slot.itemId) || KNIVES.find(k => k.id === slot.itemId);
    return RARITIES[it.rarity].order;
  });
  const avgOrder = orders.reduce((a, b) => a + b, 0) / 3;
  const targetOrder = Math.min(4, Math.round(avgOrder) + 1);

  // 2. Ищем пул для выпадения
  const pool = [...ITEMS, ...KNIVES].filter(it => RARITIES[it.rarity].order === targetOrder);
  if (pool.length === 0) return alert('Нет предметов такой редкости');

  const winner = pool[Math.floor(Math.random() * pool.length)];

  // 3. Удаляем старые, добавляем новый
  const uidsToRemove = new Set(craftSlots.map(s => s.uid));
  const newInv = (profile.inventory || []).filter(e => !uidsToRemove.has(e.uid));
  
  newInv.push({
    uid: Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    itemId: winner.id,
    price: winner.price,
    ts: Date.now(),
    statTrak: false
  });

  await saveProfile({ inventory: newInv });
  
  alert(`Крафт успешен! Получен: ${winner.name}`);
  initCraft(); // Сброс
}