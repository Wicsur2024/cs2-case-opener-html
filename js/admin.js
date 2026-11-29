import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, getDoc, updateDoc, increment } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { ITEMS, KNIVES } from './data.js';
import { FLOATS } from './float.js';
import { PAINTS } from './paint.js';

const $ = s => document.querySelector(s);
const statusEl = $('#status');
let uid = null;

onAuthStateChanged(auth, async user => {
  if (!user) { statusEl.textContent = 'Нужно войти в аккаунт'; statusEl.className = 'status err'; disableAll(); return; }
  uid = user.uid;
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);
  const data = snap.data();
  
  if (!data || !data.isAdmin) { statusEl.textContent = 'Доступ запрещён (вы не админ)'; statusEl.className = 'status err'; disableAll(); return; }
  
  statusEl.textContent = 'Доступ разрешён: ' + (data.nickname || uid);
  statusEl.className = 'status ok';
  loadSkins();
});

function disableAll() {
  document.querySelectorAll('button').forEach(b => b.disabled = true);
  document.querySelectorAll('input, select').forEach(i => i.disabled = true);
}

function loadSkins() {
  const sel = $('#skinSelect');
  sel.innerHTML = '';
  [...KNIVES, ...ITEMS].forEach(it => {
    const o = document.createElement('option');
    o.value = it.id;
    o.textContent = `[${it.rarity.toUpperCase()}] ${it.name} ($${it.price.toFixed(2)})`;
    sel.appendChild(o);
  });
}

// ВЫДАТЬ ДЕНЬГИ
$('#giveMoneyBtn').addEventListener('click', async () => {
  if (!uid) return;
  const amount = parseFloat($('#moneyAmount').value);
  if (!amount || amount <= 0) return alert('Введите сумму больше 0');
  try {
    await updateDoc(doc(db, 'users', uid), { balance: increment(amount), income: increment(amount) });
    alert(`Выдано $${amount.toFixed(2)}`);
    $('#moneyAmount').value = '';
  } catch (e) { alert('Ошибка: ' + e.message); }
});

// ВЫДАТЬ PXP
$('#givePxpBtn')?.addEventListener('click', async () => {
  if (!uid) return;
  const amount = parseInt($('#pxpAmount').value);
  if (!amount || amount <= 0) return alert('Введите PXP > 0');
  try {
    await updateDoc(doc(db, 'users', uid), { pxp: increment(amount) });
    alert(`Выдано ${amount} PXP`);
    $('#pxpAmount').value = '';
  } catch (e) { alert('Ошибка: ' + e.message); }
});

// ВЫДАТЬ СКИНЫ
$('#giveSkinBtn').addEventListener('click', async () => {
  if (!uid) return;
  const sel = $('#skinSelect');
  const selectedOptions = Array.from(sel.selectedOptions);
  if (selectedOptions.length === 0) return alert('Выберите хотя бы один скин');

  const isStatTrak = $('#statTrakCheck').checked;
  const amount = Math.max(1, parseInt($('#skinAmount').value) || 1);
  const floatKey = $('#floatSelect').value || 'FT';
  const paintKey = $('#paintSelect').value || 'NP';

  try {
    const ref = doc(db, 'users', uid);
    const snap = await getDoc(ref);
    const data = snap.data();
    const inv = data.inventory || [];

    let totalAdded = 0;
    let newBestDrop = data.bestDrop;

    selectedOptions.forEach(option => {
      const id = option.value;
      const baseItem = [...ITEMS, ...KNIVES].find(x => x.id === id);
      if (!baseItem) return;

      let finalPrice = baseItem.price;
      if (isStatTrak) finalPrice *= 3.5;
      finalPrice *= FLOATS[floatKey].mult;
      finalPrice *= PAINTS[paintKey].mult;

      for (let i = 0; i < amount; i++) {
        const entry = {
          uid: Date.now() + '_' + Math.random().toString(36).slice(2, 9),
          itemId: baseItem.id,
          price: finalPrice,
          ts: Date.now(),
          statTrak: isStatTrak,
          float: floatKey,
          paint: paintKey
        };
        inv.push(entry);
        totalAdded++;
        if (!newBestDrop || finalPrice > newBestDrop.price) {
          newBestDrop = { emoji: baseItem.emoji || '🔫', name: baseItem.name, price: finalPrice };
        }
      }
    });

    await updateDoc(ref, { inventory: inv, bestDrop: newBestDrop });
    alert(`Успешно выдано ${totalAdded} предметов!`);
    sel.selectedIndex = -1;
    $('#skinAmount').value = 1;
    $('#statTrakCheck').checked = false;
  } catch (e) { alert('Ошибка: ' + e.message); }
});

// СБРОС БАЛАНСА
$('#resetBalanceBtn').addEventListener('click', async () => {
  if (!uid) return;
  if (!confirm('Сбросить баланс до $50?')) return;
  try {
    await updateDoc(doc(db, 'users', uid), { balance: 50 });
    alert('Баланс сброшен до $50');
  } catch (e) { alert('Ошибка: ' + e.message); }
});