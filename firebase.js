// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB-FfqDHGDYBxExay1tKwzDMwIq8LlchE8",
  authDomain: "containerapp-24e98.firebaseapp.com",
  projectId: "containerapp-24e98",
  storageBucket: "containerapp-24e98.firebasestorage.app",
  messagingSenderId: "988991264328",
  appId: "1:988991264328:web:6cba56868d14ec18d1aa7d",
  measurementId: "G-S6202CLQ6W"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
