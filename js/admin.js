import { auth, db } from './firebase-config.js';
import { onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  doc,
  getDoc,
  updateDoc,
  increment
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { ITEMS, KNIVES } from './data.js';

const $ = s => document.querySelector(s);
const statusEl = $('#status');
let uid = null;

/* ================= ПРОВЕРКА ДОСТУПА ================= */
onAuthStateChanged(auth, async user => {
  if (!user) {
    statusEl.textContent = 'Нужно войти в аккаунт';
    statusEl.className = 'status err';
    disableAll();
    return;
  }

  uid = user.uid;
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);
  const data = snap.data();

  if (!data || !data.isAdmin) {
    statusEl.textContent = 'Доступ запрещён (вы не админ)';
    statusEl.className = 'status err';
    disableAll();
    return;
  }

  statusEl.textContent = 'Доступ разрешён: ' + (data.nickname || uid);
  statusEl.className = 'status ok';
  loadSkins();
});

function disableAll() {
  document.querySelectorAll('button').forEach(b => b.disabled = true);
}

/* ================= ЗАГРУЗКА СПИСКА СКИНОВ ================= */
function loadSkins() {
  const sel = $('#skinSelect');
  sel.innerHTML = '';
  [...ITEMS, ...KNIVES].forEach(it => {
    const o = document.createElement('option');
    o.value = it.id;
    o.textContent = `${it.name} (${it.rarity}, $${it.price.toFixed(2)})`;
    sel.appendChild(o);
  });
}

/* ================= ВЫДАТЬ ДЕНЬГИ ================= */
$('#giveMoneyBtn').addEventListener('click', async () => {
  if (!uid) return;
  const amount = parseFloat($('#moneyAmount').value);
  if (!amount || amount <= 0) {
    alert('Введите сумму больше 0');
    return;
  }

  try {
    await updateDoc(doc(db, 'users', uid), {
      balance: increment(amount),
      income: increment(amount)
    });
    alert(`Выдано $${amount.toFixed(2)}`);
    $('#moneyAmount').value = '';
  } catch (e) {
    alert('Ошибка: ' + e.message);
  }
});

/* ================= ВЫДАТЬ СКИН ================= */
$('#giveSkinBtn').addEventListener('click', async () => {
  if (!uid) return;
  const id = $('#skinSelect').value;
  const it = [...ITEMS, ...KNIVES].find(x => x.id === id);
  if (!it) return;

  try {
    const ref = doc(db, 'users', uid);
    const snap = await getDoc(ref);
    const data = snap.data();
    const inv = data.inventory || [];

    inv.push({
      uid: Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      itemId: it.id,
      price: it.price,
      ts: Date.now(),
      statTrak: false
    });

    await updateDoc(ref, { inventory: inv });
    alert(`Выдан: ${it.name}`);
  } catch (e) {
    alert('Ошибка: ' + e.message);
  }
});

/* ================= СБРОС БАЛАНСА ================= */
$('#resetBalanceBtn').addEventListener('click', async () => {
  if (!uid) return;
  if (!confirm('Сбросить баланс до $50?')) return;

  try {
    await updateDoc(doc(db, 'users', uid), { balance: 50 });
    alert('Баланс сброшен до $50');
  } catch (e) {
    alert('Ошибка: ' + e.message);
  }
});