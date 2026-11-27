// Firebase configuration + инициализация
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCAcGqx-1ESgW2iy-RRwB6ZAcHsn2DXRrs",
  authDomain: "cs2-case-opener-notpro.firebaseapp.com",
  projectId: "cs2-case-opener-notpro",
  storageBucket: "cs2-case-opener-notpro.firebasestorage.app",
  messagingSenderId: "507651941952",
  appId: "1:507651941952:web:8959d2510f14f0710261a5",
  measurementId: "G-28JRCNX1FB"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);