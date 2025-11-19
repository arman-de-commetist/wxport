// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBqMSI0VmiHNGP52b0BTqDmeNnMKcj5oTE",
  authDomain: "arman-f89ef.firebaseapp.com",
  projectId: "arman-f89ef",
  storageBucket: "arman-f89ef.firebasestorage.app",
  messagingSenderId: "820515209791",
  appId: "1:820515209791:web:04492395e8ca192ab82e8a",
  measurementId: "G-WYL8FN32KZ"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
