// Формула: для перехода на следующий уровень нужно всё больше XP
export function getLevelXP(level) {
  return Math.floor(100 * Math.pow(level, 1.5));
}

export function getTotalXP(level) {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += getLevelXP(i);
  }
  return total;
}

export function getLevelFromXP(totalXP) {
  let level = 1;
  let xpNeeded = getLevelXP(1);
  let currentXP = totalXP;
  while (currentXP >= xpNeeded && level < 100) {
    currentXP -= xpNeeded;
    level++;
    xpNeeded = getLevelXP(level);
  }
  return { level, currentXP, nextLevelXP: xpNeeded };
}