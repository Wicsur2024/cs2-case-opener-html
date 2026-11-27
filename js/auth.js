import { auth, db } from './firebase-config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const $ = s => document.querySelector(s);
let mode = 'login';

/* ================= ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК ================= */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    mode = tab.dataset.mode;
    $('#nickname').style.display = mode === 'register' ? '' : 'none';
    $('#submitBtn').textContent = mode === 'register' ? 'Зарегистрироваться' : 'Войти';
    $('#error').textContent = '';
  });
});

/* ================= РЕДИРЕКТ, ЕСЛИ УЖЕ ВОШЁЛ ================= */
onAuthStateChanged(auth, user => {
  if (user) window.location.href = 'index.html';
});

/* ================= ОТПРАВКА ФОРМЫ ================= */
$('#submitBtn').addEventListener('click', async () => {
  const email = $('#email').value.trim();
  const password = $('#password').value;
  const nickname = $('#nickname').value.trim();
  const err = $('#error');
  err.textContent = '';

  if (!email || password.length < 6) {
    err.textContent = 'Введите email и пароль от 6 символов';
    return;
  }

  try {
    if (mode === 'register') {
      if (!nickname) {
        err.textContent = 'Введите никнейм';
        return;
      }

      // Создаём пользователя в Firebase Auth
      const cred = await createUserWithEmailAndPassword(auth, email, password);

      // Создаём профиль в Firestore
      await setDoc(doc(db, 'users', cred.user.uid), {
        nickname,
        balance: 50,
        avatar: '👤',
        bestDrop: null,
        income: 0,
        expense: 0,
        inventory: [],
        lastDaily: 0,
        isAdmin: false,
        createdAt: serverTimestamp()
      });
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }

    window.location.href = 'index.html';
  } catch (e) {
    // Переводим ошибки Firebase на понятный язык
    const map = {
      'auth/email-already-in-use': 'Этот email уже зарегистрирован',
      'auth/invalid-email': 'Неверный формат email',
      'auth/weak-password': 'Пароль слишком слабый (мин. 6 символов)',
      'auth/user-not-found': 'Пользователь не найден',
      'auth/wrong-password': 'Неверный пароль',
      'auth/too-many-requests': 'Слишком много попыток. Попробуйте позже',
      'auth/invalid-credential': 'Неверный email или пароль'
    };
    err.textContent = map[e.code] || e.message;
  }
});