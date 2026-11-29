export const PASS_LEVEL_PXP = 1000; // 1000 PXP = 1 Уровень
export const PASS_MAX_LEVEL = 100;

export function getPassLevel(pxp) {
  return Math.min(PASS_MAX_LEVEL, Math.floor((pxp || 0) / PASS_LEVEL_PXP) + 1);
}

export function getPXPForNextLevel(pxp) {
  const currentLevel = getPassLevel(pxp);
  if (currentLevel >= PASS_MAX_LEVEL) return 0;
  return (currentLevel * PASS_LEVEL_PXP) - (pxp || 0);
}

export function getProgressPercent(pxp) {
  if (pxp >= PASS_MAX_LEVEL * PASS_LEVEL_PXP) return 100;
  return ((pxp || 0) % PASS_LEVEL_PXP) / 10; // Процент для полоски прогресса
}

// Получение награды за уровень (если применимо)
export function getRewardForLevel(level) {
  switch(level) {
    case 5: return { type: 'money', amount: 50, text: '+$50' };
    case 10: return { type: 'icon', id: 'rifle', text: 'Иконка 🔫' };
    case 25: return { type: 'icon', id: 'skull', text: 'Иконка ☠️' };
    case 50: return { type: 'case', id: 'winter2026', text: 'Winter 2026 Case' };
    case 100: return { type: 'icon', id: 'crown', text: 'Иконка 👑' };
    default: return null;
  }
}