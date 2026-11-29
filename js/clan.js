import { db } from './firebase-config.js';
import { doc, setDoc, getDoc, updateDoc, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export async function createClan(uid, clanName, nickname) {
  const clansRef = collection(db, 'clans');
  const q = query(clansRef, where('name', '==', clanName));
  const snap = await getDocs(q);
  if (!snap.empty) throw new Error('Клан с таким названием уже существует');

  const newClanRef = doc(collection(db, 'clans')); // Генерируем ID
  await setDoc(newClanRef, {
    name: clanName,
    ownerUid: uid,
    members: [uid],
    createdAt: Date.now()
  });

  await updateDoc(doc(db, 'users', uid), { clanId: newClanRef.id });
  return newClanRef.id;
}

export async function getClanInfo(clanId) {
  if (!clanId) return null;
  const snap = await getDoc(doc(db, 'clans', clanId));
  return snap.exists() ? snap.data() : null;
}