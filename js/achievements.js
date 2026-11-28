import { profile, saveProfile } from './account.js';

// Список достижений и их проверки
export const ACHIEVEMENTS = [
  { id: 'first_drop', name: 'Первый шаг', desc: 'Открой свой первый кейс', reward: 5 },
  { id: 'rich', name: 'Богач', desc: 'Накопи $1000', reward: 50 },
  { id: 'knife', name: 'Долгожданный нож', desc: 'Выбей нож или перчатки', reward: 20 },
  { id: 'stat_trak', name: 'Счастливчик', desc: 'Выбей StatTrak предмет', reward: 10 },
  { id: 'collector', name: 'Коллекционер', desc: 'Имей 20 предметов в инвентаре', reward: 15 }
];

export function checkAchievements(currentProfile) {
  if (!currentProfile || !currentProfile.inventory) return;
  
  const unlocked = currentProfile.achievements || [];
  const inv = currentProfile.inventory;
  let newUnlocked = [];
  let totalReward = 0;

  // Проверка: Первый дроп
  if (inv.length > 0 && !unlocked.includes('first_drop')) {
    newUnlocked.push('first_drop');
    totalReward += 5;
  }

  // Проверка: Богач
  if (currentProfile.balance >= 1000 && !unlocked.includes('rich')) {
    newUnlocked.push('rich');
    totalReward += 50;
  }

  // Проверка: Нож/Перчатки (редкость rare)
  const hasKnife = inv.some(item => item.rarity === 'rare' || ['k_', 'gl_', 'dl_k'].some(p => item.itemId.startsWith(p)));
  if (hasKnife && !unlocked.includes('knife')) {
    newUnlocked.push('knife');
    totalReward += 20;
  }

  // Проверка: StatTrak
  const hasStatTrak = inv.some(item => item.statTrak);
  if (hasStatTrak && !unlocked.includes('stat_trak')) {
    newUnlocked.push('stat_trak');
    totalReward += 10;
  }

  // Проверка: Коллекционер
  if (inv.length >= 20 && !unlocked.includes('collector')) {
    newUnlocked.push('collector');
    totalReward += 15;
  }

  if (newUnlocked.length > 0) {
    const newAchievements = [...unlocked, ...newUnlocked];
    const newBalance = currentProfile.balance + totalReward;
    
    // Сохраняем в базу
    saveProfile({ 
      achievements: newAchievements,
      balance: newBalance,
      income: (currentProfile.income || 0) + totalReward
    });
    
    alert(`🏆 Получены достижения!\nНаграда: +$${totalReward}`);
  }
}

export function renderAchievements(container, currentProfile) {
  if (!container || !currentProfile) return;
  const unlocked = currentProfile.achievements || [];
  
  container.innerHTML = ACHIEVEMENTS.map(a => {
    const isUnlocked = unlocked.includes(a.id);
    return `
      <div class="achievement-card ${isUnlocked ? 'unlocked' : ''}">
        <div class="ach-icon">${isUnlocked ? '✅' : '🔒'}</div>
        <div class="ach-info">
          <div class="ach-name">${a.name}</div>
          <div class="ach-desc">${a.desc}</div>
          <div class="ach-reward">Награда: $${a.reward}</div>
        </div>
      </div>
    `;
  }).join('');
}