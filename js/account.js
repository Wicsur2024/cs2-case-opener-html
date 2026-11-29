import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc, setDoc, updateDoc, onSnapshot, increment }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export let currentUser = null;
export let profile = null;

export function initAccount(onProfile, onNoUser) {
  onAuthStateChanged(auth, async user => {
    if (!user) { onNoUser(); return; }
    currentUser = user;
    const ref = doc(db, 'users', user.uid);
    let snap = await getDoc(ref);
    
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
        achievements: [],
        pityCount: 0,
        xp: 0,
        level: 1,
        pxp: 0,
        ownedIcons: ['default'],
        friends: [],
        clanId: null,
        createdAt: new Date()
      });
      snap = await getDoc(ref);
    }
    
    onSnapshot(ref, s => {
      profile = s.data();
      onProfile(profile);
    });
  });
}

export async function saveProfile(patch) {
  if (!currentUser) return;
  await updateDoc(doc(db, 'users', currentUser.uid), patch);
}

export async function changeBalance(delta) {
  if (!currentUser) return;
  const patch = { balance: increment(delta) };
  if (delta > 0) patch.income = increment(delta);
  if (delta < 0) patch.expense = increment(-delta);
  await updateDoc(doc(db, 'users', currentUser.uid), patch);
}

export async function logout() {
  await signOut(auth);
  window.location.href = 'auth.html';
}