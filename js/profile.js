import { profile, saveProfile, logout } from './account.js';

export function renderProfile(container) {
  if (!profile || !container) return;
  
  const best = profile.bestDrop ? `${profile.bestDrop.emoji || '🔫'} ${profile.bestDrop.name.split('|')[1] || profile.bestDrop.name} ($${profile.bestDrop.price})` : 'Нет дропов';
  const net = (profile.income || 0) - (profile.expense || 0);
  
  container.innerHTML = `
    <div class="profile-card">
      <div class="avatar">${profile.avatar || '👤'}</div>
      <div class="info">
        <div class="nick" id="nickDisplay">${profile.nickname || 'Player'}</div>
        <div class="net ${net >= 0 ? 'plus' : 'minus'}">${net >= 0 ? 'Профицит' : 'Дефицит'}: $${Math.abs(net).toFixed(2)}</div>
        <div class="best">Лучший дроп: ${best}</div>
      </div>
      <div style="display:flex;gap:8px;flex-direction:column">
        <button id="editNickBtn" class="edit-btn" title="Сменить ник">✏️</button>
        <button id="logoutBtn" class="logout-btn">Выйти</button>
      </div>
    </div>
  `;

  container.querySelector('#logoutBtn').addEventListener('click', logout);
  
  container.querySelector('#editNickBtn').addEventListener('click', async () => {
    const newNick = prompt('Введите новый никнейм:', profile.nickname);
    if (newNick && newNick.trim().length >= 3) {
      try {
        await saveProfile({ nickname: newNick.trim() });
        container.querySelector('#nickDisplay').textContent = newNick.trim();
      } catch (e) {
        alert('Ошибка смены ника');
      }
    } else if (newNick !== null) {
      alert('Ник должен быть не короче 3 символов');
    }
  });
}