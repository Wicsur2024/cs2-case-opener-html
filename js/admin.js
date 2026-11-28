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
import { FLOATS } from './float.js';
import { PAINTS } from './paint.js';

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
  document.querySelectorAll('input, select').forEach(i => i.disabled = true);
}

/* ================= ЗАГРУЗКА СПИСКА СКИНОВ ================= */
function loadSkins() {
  const sel = $('#skinSelect');
  sel.innerHTML = '';
  
  // Сначала идут ножи и перчатки, потом обычные скины
  const allItems = [...KNIVES, ...ITEMS];
  
  allItems.forEach(it => {
    const o = document.createElement('option');
    o.value = it.id;
    o.textContent = `[${it.rarity.toUpperCase()}] ${it.name} ($${it.price.toFixed(2)})`;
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

/* ================= ВЫДАТЬ СКИНЫ (С ИЗНОСОМ, КРАСКОЙ И STATTRAK) ================= */
$('#giveSkinBtn').addEventListener('click', async () => {
  if (!uid) return;
  
  const sel = $('#skinSelect');
  const selectedOptions = Array.from(sel.selectedOptions);
  
  if (selectedOptions.length === 0) {
    alert('Выберите хотя бы один скин из списка');
    return;
  }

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

    // Перебираем все выбранные скины
    selectedOptions.forEach(option => {
      const id = option.value;
      const baseItem = [...ITEMS, ...KNIVES].find(x => x.id === id);
      if (!baseItem) return;

      // Считаем финальную цену: Базовая * StatTrak * Износ * Краска
      let finalPrice = baseItem.price;
      if (isStatTrak) finalPrice *= 3.5; // STATTRAK_MULT
      finalPrice *= FLOATS[floatKey].mult;
      finalPrice *= PAINTS[paintKey].mult;

      // Добавляем нужное количество раз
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

        // Проверяем лучший дроп
        if (!newBestDrop || finalPrice > newBestDrop.price) {
          newBestDrop = { 
            emoji: baseItem.emoji || '🔫', 
            name: baseItem.name, 
            price: finalPrice 
          };
        }
      }
    });

    // Сохраняем в базу
    await updateDoc(ref, { 
      inventory: inv,
      bestDrop: newBestDrop
    });
    
    alert(`Успешно выдано ${totalAdded} предметов!`);
    
    // Сбрасываем выбор
    sel.selectedIndex = -1;
    $('#skinAmount').value = 1;
    $('#statTrakCheck').checked = false;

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