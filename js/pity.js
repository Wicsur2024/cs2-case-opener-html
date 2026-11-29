export const PITY_LIMIT = 250;

export function checkPity(profile) {
  if (!profile) return false;
  const pityCount = profile.pityCount || 0;
  return pityCount >= PITY_LIMIT;
}

export function resetPity() {
  return 0;
}

export function incrementPity(currentCount) {
  return (currentCount || 0) + 1;
}