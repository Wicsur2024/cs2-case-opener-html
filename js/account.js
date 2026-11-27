import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc, setDoc, updateDoc, onSnapshot, increment }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export let currentUser = null;
export let profile = null;

/**
 * Инициализация аккаунта.
 * @param {Function} onProfile - вызывается при обновлении профиля
 * @param {Function} onNoUser - вызывается, если пользователь не авторизован
 */
export function initAccount(onProfile, onNoUser) {
  onAuthStateChanged(auth, async user => {
    if (!user) {
      onNoUser();
      return;
    }

    currentUser = user;
    const ref = doc(db, 'users', user.uid);
    let snap = await getDoc(ref);

    // Если документа нет — создаём дефолтный профиль
    if (!snap.exists()) {
      await setDoc(ref, {
        nickname: 'Player_' + user.uid.slice(0, 4),
        balance: 50,
        avatar: '👤',
        bestDrop: null,
        income: 0,
        expense: 0,
        inventory: [],
        lastDaily: 0,
        isAdmin: false,
        createdAt: new Date()
      });
      snap = await getDoc(ref);
    }

    // Подписываемся на изменения профиля в реальном времени
    onSnapshot(ref, s => {
      profile = s.data();
      onProfile(profile);
    });
  });
}

/**
 * Сохранить изменения в профиле.
 * @param {Object} patch - поля для обновления
 */
export async function saveProfile(patch) {
  if (!currentUser) return;
  await updateDoc(doc(db, 'users', currentUser.uid), patch);
}

/**
 * Изменить баланс (и обновить статистику доходов/расходов).
 * @param {number} delta - положительное или отрицательное число
 */
export async function changeBalance(delta) {
  if (!currentUser) return;
  await updateDoc(doc(db, 'users', currentUser.uid), {
    balance: increment(delta),
    income: delta > 0 ? increment(delta) : increment(0),
    expense: delta < 0 ? increment(-delta) : increment(0)
  });
}

/**
 * Выйти из аккаунта.
 */
export async function logout() {
  await signOut(auth);
  window.location.href = 'auth.html';
}