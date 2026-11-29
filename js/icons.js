export const ICONS = [
  { id: 'default', emoji: '👤', price: 0, name: 'Стандарт' },
  { id: 'rifle', emoji: '🔫', price: 50, name: 'Винтовка' },
  { id: 'eagle', emoji: '🦅', price: 100, name: 'Орел' },
  { id: 'target', emoji: '🎯', price: 75, name: 'Цель' },
  { id: 'knife', emoji: '🔪', price: 150, name: 'Нож' },
  { id: 'key', emoji: '🔑', price: 200, name: 'Ключ' },
  { id: 'skull', emoji: '☠️', price: 300, name: 'Череп' },
  { id: 'russia', emoji: '🇷🇺', price: 500, name: 'Россия' },
  { id: 'spain', emoji: '🇪🇸', price: 500, name: 'Испания' },
  { id: 'england', emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', price: 500, name: 'Англия' },
  { id: 'money', emoji: '💸', price: 1000, name: 'Деньги' },
  { id: 'crown', emoji: '👑', price: 2000, name: 'Корона' },
];

export function renderShop(container, profile, onBuy) {
  container.innerHTML = ICONS.map(icon => {
    const isOwned = profile.ownedIcons?.includes(icon.id);
    const isEquipped = profile.avatar === icon.emoji;
    
    return `
      <div class="shop-item" style="background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:12px; text-align:center;">
        <div style="font-size:32px; margin-bottom:8px;">${icon.emoji}</div>
        <div style="font-weight:700; font-size:12px;">${icon.name}</div>
        <div style="color:var(--gold); font-weight:700; font-size:12px; margin:4px 0;">$${icon.price}</div>
        ${isEquipped 
          ? `<button disabled style="width:100%; padding:6px; border-radius:6px; background:var(--green); color:#06210f; font-weight:800; border:none;">Надето</button>`
          : isOwned
            ? `<button class="equip-btn" data-id="${icon.id}" data-emoji="${icon.emoji}" style="width:100%; padding:6px; border-radius:6px; background:var(--accent); color:#fff; font-weight:800; border:none; cursor:pointer;">Надеть</button>`
            : `<button class="buy-btn" data-id="${icon.id}" data-price="${icon.price}" style="width:100%; padding:6px; border-radius:6px; background:var(--accent2); color:#fff; font-weight:800; border:none; cursor:pointer;">Купить</button>`
        }
      </div>
    `;
  }).join('');

  container.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => onBuy(btn.dataset.id, parseFloat(btn.dataset.price)));
  });
  container.querySelectorAll('.equip-btn').forEach(btn => {
    btn.addEventListener('click', () => onBuy(btn.dataset.id, 0, true, btn.dataset.emoji));
  });
}