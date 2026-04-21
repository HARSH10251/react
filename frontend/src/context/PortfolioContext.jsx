import React, { createContext, useContext, useEffect, useMemo, useReducer, useCallback, useRef, useState } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { DEFAULT_PORTFOLIO } from '../mock/mock';
import { db, firebaseReady } from '../lib/firebase';
import { useAuth } from './AuthContext';

const STORAGE_KEY = 'folio:portfolio:v1';
const HISTORY_LIMIT = 40;

const PortfolioContext = createContext(null);

// Deep-merge defaults so new fields added to DEFAULT_PORTFOLIO hydrate cleanly.
function mergeDefaults(existing = {}) {
  const d = DEFAULT_PORTFOLIO;
  return {
    ...d,
    ...existing,
    profile: { ...d.profile, ...(existing.profile || {}) },
    meta: { ...d.meta, ...(existing.meta || {}) },
    customize: { ...d.customize, ...(existing.customize || {}) },
    sectionVisibility: { ...d.sectionVisibility, ...(existing.sectionVisibility || {}) },
    projects: existing.projects || d.projects,
    skills: existing.skills || d.skills,
    experience: existing.experience || d.experience,
    education: existing.education || d.education,
    links: existing.links || d.links,
    sectionOrder: existing.sectionOrder || d.sectionOrder,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_THEME': return { ...state, themeId: action.payload };
    case 'UPDATE_PROFILE': return { ...state, profile: { ...state.profile, ...action.payload } };
    case 'UPDATE_META': return { ...state, meta: { ...state.meta, ...action.payload } };
    case 'UPDATE_CUSTOMIZE': return { ...state, customize: { ...state.customize, ...action.payload } };
    case 'SET_SECTION_VISIBILITY': return { ...state, sectionVisibility: { ...state.sectionVisibility, ...action.payload } };
    case 'UPSERT_PROJECT': {
      const exists = state.projects.find(p => p.id === action.payload.id);
      const projects = exists
        ? state.projects.map(p => (p.id === action.payload.id ? { ...p, ...action.payload } : p))
        : [...state.projects, action.payload];
      return { ...state, projects };
    }
    case 'REMOVE_PROJECT': return { ...state, projects: state.projects.filter(p => p.id !== action.payload) };
    case 'REORDER_PROJECTS': return { ...state, projects: action.payload };
    case 'SET_SKILLS': return { ...state, skills: action.payload };
    case 'UPSERT_EXPERIENCE': {
      const exists = state.experience.find(e => e.id === action.payload.id);
      const experience = exists
        ? state.experience.map(e => (e.id === action.payload.id ? { ...e, ...action.payload } : e))
        : [...state.experience, action.payload];
      return { ...state, experience };
    }
    case 'REMOVE_EXPERIENCE': return { ...state, experience: state.experience.filter(e => e.id !== action.payload) };
    case 'UPSERT_EDUCATION': {
      const exists = state.education.find(e => e.id === action.payload.id);
      const education = exists
        ? state.education.map(e => (e.id === action.payload.id ? { ...e, ...action.payload } : e))
        : [...state.education, action.payload];
      return { ...state, education };
    }
    case 'REMOVE_EDUCATION': return { ...state, education: state.education.filter(e => e.id !== action.payload) };
    case 'UPSERT_LINK': {
      const exists = state.links.find(l => l.id === action.payload.id);
      const links = exists
        ? state.links.map(l => (l.id === action.payload.id ? { ...l, ...action.payload } : l))
        : [...state.links, action.payload];
      return { ...state, links };
    }
    case 'REMOVE_LINK': return { ...state, links: state.links.filter(l => l.id !== action.payload) };
    case 'SET_SECTION_ORDER': return { ...state, sectionOrder: action.payload };
    case 'PUBLISH': return { ...state, published: true, slug: action.payload };
    case 'UNPUBLISH': return { ...state, published: false };
    case 'RESET': return mergeDefaults({});
    case 'REPLACE': return mergeDefaults(action.payload);
    default: return state;
  }
}

export function PortfolioProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, mergeDefaults({}));
  const [hydrated, setHydrated] = useState(false);
  const { user } = useAuth() || {};
  const historyRef = useRef({ past: [], future: [] });
  const skipHistoryRef = useRef(false);
  const firstFirestoreLoadRef = useRef(true);

  // Hydrate from localStorage first
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        skipHistoryRef.current = true;
        dispatch({ type: 'REPLACE', payload: JSON.parse(raw) });
      }
    } catch { /* ignore */ }
    setHydrated(true);
  }, []);

  // Firestore sync when authed
  useEffect(() => {
    if (!firebaseReady || !user || !db) return;
    const ref = doc(db, 'portfolios', user.uid);
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        skipHistoryRef.current = true;
        dispatch({ type: 'REPLACE', payload: data });
      } else if (firstFirestoreLoadRef.current) {
        // Seed Firestore with current local state on first sign-in
        setDoc(ref, sanitizeForFirestore(state)).catch(() => {});
      }
      firstFirestoreLoadRef.current = false;
    });
    return () => unsub();
    // eslint-disable-next-line
  }, [user]);

  // History tracking for undo/redo
  const prevStateRef = useRef(state);
  useEffect(() => {
    if (!hydrated) { prevStateRef.current = state; return; }
    if (skipHistoryRef.current) { skipHistoryRef.current = false; prevStateRef.current = state; return; }
    if (prevStateRef.current !== state) {
      historyRef.current.past.push(prevStateRef.current);
      if (historyRef.current.past.length > HISTORY_LIMIT) historyRef.current.past.shift();
      historyRef.current.future = [];
      prevStateRef.current = state;
    }
  }, [state, hydrated]);

  // Persist: localStorage + Firestore (debounced)
  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
      if (firebaseReady && user && db) {
        const ref = doc(db, 'portfolios', user.uid);
        setDoc(ref, sanitizeForFirestore(state), { merge: true }).catch(() => {});
      }
    }, 500);
    return () => clearTimeout(t);
  }, [state, hydrated, user]);

  const undo = useCallback(() => {
    if (!historyRef.current.past.length) return;
    const prev = historyRef.current.past.pop();
    historyRef.current.future.push(state);
    skipHistoryRef.current = true;
    dispatch({ type: 'REPLACE', payload: prev });
  }, [state]);

  const redo = useCallback(() => {
    if (!historyRef.current.future.length) return;
    const next = historyRef.current.future.pop();
    historyRef.current.past.push(state);
    skipHistoryRef.current = true;
    dispatch({ type: 'REPLACE', payload: next });
  }, [state]);

  useEffect(() => {
    const handler = (e) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      if (e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      else if ((e.key.toLowerCase() === 'z' && e.shiftKey) || e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, redo]);

  const value = useMemo(() => ({
    state, dispatch, hydrated, undo, redo,
    canUndo: historyRef.current.past.length > 0,
    canRedo: historyRef.current.future.length > 0,
  }), [state, hydrated, undo, redo]);

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}

// Strip undefined (Firestore rejects undefined values)
function sanitizeForFirestore(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function generateSlug(name) {
  const base = (name || 'portfolio').toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 32);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${base || 'folio'}-${rand}`;
}

export function sanitizeUrl(url) {
  if (!url) return '';
  try {
    const u = new URL(url.startsWith('http') ? url : `https://${url}`);
    if (!['http:', 'https:'].includes(u.protocol)) return '';
    return u.toString();
  } catch { return ''; }
}
