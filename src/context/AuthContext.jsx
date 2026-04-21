import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, signOut, updateProfile,
} from 'firebase/auth';
import { auth, googleProvider, firebaseReady } from '../lib/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseReady) { setLoading(false); return; }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const loginGoogle = useCallback(async () => {
    if (!firebaseReady) throw new Error('Firebase is not configured yet. Add your REACT_APP_FIREBASE_* values to /app/frontend/.env');
    const res = await signInWithPopup(auth, googleProvider);
    return res.user;
  }, []);

  const loginEmail = useCallback(async (email, password) => {
    if (!firebaseReady) throw new Error('Firebase not configured');
    const res = await signInWithEmailAndPassword(auth, email, password);
    return res.user;
  }, []);

  const signupEmail = useCallback(async (email, password, name) => {
    if (!firebaseReady) throw new Error('Firebase not configured');
    const res = await createUserWithEmailAndPassword(auth, email, password);
    if (name) await updateProfile(res.user, { displayName: name });
    return res.user;
  }, []);

  const logout = useCallback(async () => {
    if (!firebaseReady) return;
    await signOut(auth);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, firebaseReady, loginGoogle, loginEmail, signupEmail, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
