export const PAINTS = {
  GP: { name: 'Good Painted', mult: 2.0, color: '#3ddc84' },
  NP: { name: 'Normal Painted', mult: 1.0, color: '#8b97a8' },
  BP: { name: 'Bad Painted', mult: 0.5, color: '#ff5c5c' }
};

export function applyPaint(item) {
  const roll = Math.random() * 100;
  let paintKey = 'NP';
  
  if (roll < 20) paintKey = 'GP';
  else if (roll < 80) paintKey = 'NP';
  else paintKey = 'BP';

  const paintData = PAINTS[paintKey];
  const newPrice = item.price * paintData.mult;

  return {
    ...item,
    paint: paintKey,
    price: newPrice,
    fullName: `${item.name} [${paintData.name}]`
  };
}