export const FLOATS = {
  FN: { name: 'Factory New', mult: 3.0, color: '#4b69ff' },
  MW: { name: 'Minimal Wear', mult: 2.0, color: '#8847ff' },
  FT: { name: 'Field-Tested', mult: 1.5, color: '#d32ce6' },
  WW: { name: 'Well-Worn', mult: 1.0, color: '#eb4b4b' },
  BS: { name: 'Battle-Scarred', mult: 0.5, color: '#8b97a8' }
};

export function applyFloat(item) {
  // Генерируем случайный износ с шансами (FN реже всего)
  const roll = Math.random() * 100;
  let floatKey = 'FT'; // По умолчанию
  
  if (roll < 5) floatKey = 'FN';
  else if (roll < 20) floatKey = 'MW';
  else if (roll < 60) floatKey = 'FT';
  else if (roll < 85) floatKey = 'WW';
  else floatKey = 'BS';

  const floatData = FLOATS[floatKey];
  
  // StatTrak и так умножает цену, износ умножает еще раз
  const newPrice = item.price * floatData.mult;
  
  return {
    ...item,
    float: floatKey,
    price: newPrice,
    fullName: `${item.name} (${floatData.name})`
  };
}