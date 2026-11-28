import { db } from './firebase-config.js';
import { collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Добавляем дроп в глобальную ленту
export async function addLiveDrop(winner, nickname) {
  try {
    await addDoc(collection(db, 'live_drops'), {
      nickname: nickname || 'Player',
      itemName: winner.name,
      price: winner.price,
      emoji: winner.emoji || '🔫',
      rarity: winner.rarity,
      float: winner.float || null,
      paint: winner.paint || null,
      statTrak: winner.statTrak || false,
      timestamp: serverTimestamp()
    });
  } catch (e) {
    console.error('Ошибка добавления дропа:', e);
  }
}

// Подписка на обновления ленты (для UI)
export function subscribeToLiveDrops(callback) {
  const q = query(collection(db, 'live_drops'), orderBy('timestamp', 'desc'), limit(15));
  return onSnapshot(q, (snapshot) => {
    const drops = [];
    snapshot.forEach(doc => drops.push(doc.data()));
    callback(drops);
  });
}