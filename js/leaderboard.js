import { db } from './firebase-config.js';
import { collection, query, orderBy, limit, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export function subscribeToLeaderboard(callback) {
  // Топ по балансу
  const qBalance = query(collection(db, 'users'), orderBy('balance', 'desc'), limit(10));
  
  return onSnapshot(qBalance, (snapshot) => {
    const top = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      top.push({ nickname: data.nickname || 'Player', balance: data.balance || 0, avatar: data.avatar || '👤' });
    });
    callback(top);
  });
}