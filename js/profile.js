import { profile, saveProfile } from './account.js';

export function renderProfile(container) {
  if (!profile) return;
  const best = profile.bestDrop
    ? `${profile.bestDrop.emoji || '🔫'} ${profile.bestDrop.name} ($${profile.bestDrop.price})`
    : 'Нет дропов';
  const net = (profile.income || 0) - (profile.expense || 0);
  container.innerHTML = `
    <div class="profile-card">
      <div class="avatar">${profile.avatar || '👤'}</div>
      <div class="info">
        <div class="nick">${profile.nickname || 'Player'}</div>
        <div class="net ${net >= 0 ? 'plus' : 'minus'}">
          ${net >= 0 ? 'Профицит' : 'Дефицит'}: $${Math.abs(net).toFixed(2)}
        </div>
        <div class="best">Лучший дроп: ${best}</div>
      </div>
      <button id="editAvatarBtn" class="edit-btn">✏️</button>
      <button id="logoutBtn" class="logout-btn">Выйти</button>
    </div>
  `;
}