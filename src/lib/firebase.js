// Firebase client init. Values come from /app/frontend/.env (REACT_APP_FIREBASE_*).
// Keep this file safe — the SDK config is public anyway; security is enforced by Firestore/Storage rules.
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDeDwjOBCtpx_ZShd1bKLNw9x3tdqVroz0",
  authDomain: "folio-aeb03.firebaseapp.com",
  projectId: "folio-aeb03",
  storageBucket: "folio-aeb03.firebasestorage.app",
  messagingSenderId: "695037198910",
  appId: "1:695037198910:web:d779a1c9da6bd73568076f",
  measurementId: "G-012LYC5N4W"
};

export const firebaseReady = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.authDomain
);

let app = null;
let auth = null;
let db = null;
let storage = null;
const googleProvider = new GoogleAuthProvider();

if (firebaseReady) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
}

export { app, auth, db, storage, googleProvider };
