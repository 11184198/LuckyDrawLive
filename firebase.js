import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDb-8oQ0k-nG1aEAdinYIYq6RvsmILDR-I",
  authDomain: "divine-lucky-draw-f2b95.firebaseapp.com",
  projectId: "divine-lucky-draw-f2b95",
  storageBucket: "divine-lucky-draw-f2b95.firebasestorage.app",
  messagingSenderId: "533841739719",
  appId: "1:533841739719:web:7e9978ea8138cb2b95a3e2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {
  db,
  doc,
  getDoc,
  setDoc,
  onSnapshot
};