import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Soft-protection: if Firebase is not configured, allow through (guest mode).
// If Firebase is ready and user is signed out, redirect to /signin.
export default function RequireAuth({ children }) {
  const { user, loading, firebaseReady } = useAuth();
  const location = useLocation();

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F0E0C] text-[#D4AF7A]">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-[#D4AF7A] animate-pulse" />
        <span className="font-display italic">Folio</span>
      </div>
    </div>
  );

  if (firebaseReady && !user) {
    return <Navigate to="/signin" state={{ from: location.pathname }} replace />;
  }
  return children;
}
