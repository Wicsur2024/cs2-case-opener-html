import { profile, saveProfile, logout } from './account.js';

export function renderProfile(container) {
  if (!profile || !container) return;
  
  const best = profile.bestDrop 
    ? `${profile.bestDrop.emoji || '🔫'} ${profile.bestDrop.name.split('|')[1] || profile.bestDrop.name} ($${Number(profile.bestDrop.price).toFixed(2)})` 
    : 'Нет дропов';
    
  const income = profile.income || 0;
  const expense = profile.expense || 0;
  const net = income - expense;
  const netText = net >= 0 ? 'Профицит' : 'Дефицит';
  const netColor = net >= 0 ? 'var(--green)' : 'var(--red)';
  
  container.innerHTML = `
    <div class="profile-card">
      <div class="avatar">${profile.avatar || '👤'}</div>
      <div class="info">
        <div class="nick" id="nickDisplay">${profile.nickname || 'Player'}</div>
        <div class="net" style="color:${netColor}; font-weight:700;">
          ${netText}: $${Math.abs(net).toFixed(2)}
        </div>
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