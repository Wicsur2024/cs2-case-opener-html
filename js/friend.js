import { db, auth } from './firebase-config.js';
import { collection, query, where, getDocs, doc, updateDoc, arrayUnion, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export async function findUserByNickname(nickname) {
  const usersRef = collection(db, 'users');
  const q = query(usersRef, where('nickname', '==', nickname));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return { uid: snap.docs[0].id, ...snap.docs[0].data() };
}

export async function addFriend(myUid, friendUid) {
  if (myUid === friendUid) throw new Error('Нельзя добавить себя');
  const userRef = doc(db, 'users', myUid);
  await updateDoc(userRef, { friends: arrayUnion(friendUid) });
}

export async function getFriendsList(myUid) {
  const userRef = doc(db, 'users', myUid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return [];
  const friendUids = snap.data().friends || [];
  
  const friends = [];
  for (const fUid of friendUids) {
    const fSnap = await getDoc(doc(db, 'users', fUid));
    if (fSnap.exists()) friends.push({ uid: fUid, ...fSnap.data() });
  }
  return friends;
}