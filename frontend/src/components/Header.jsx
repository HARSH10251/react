import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Diamond, LogOut, LayoutDashboard, Settings, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Header({ variant = 'default' }) {
  const loc = useLocation();
  const navigate = useNavigate();
  const onDark = variant !== 'light';
  const { user, logout, firebaseReady } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const initial = (user?.displayName || user?.email || '?').charAt(0).toUpperCase();

  return (
    <header className={`w-full ${onDark ? 'text-[#E9E4D8]' : 'text-[#17140F]'} relative z-40`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Diamond className={`w-5 h-5 ${onDark ? 'text-[#D4AF7A]' : 'text-[#8C6B3F]'} transition-transform duration-500 group-hover:rotate-45`} />
          <span className="font-display text-2xl tracking-tight">Folio</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/themes" className={`transition-colors ${loc.pathname==='/themes' ? 'text-[#D4AF7A]' : 'hover:text-[#D4AF7A]'}`}>Themes</Link>
          {user && <Link to="/dashboard" className="hover:text-[#D4AF7A] transition-colors">Dashboard</Link>}
          <Link to="/#features" className="hover:text-[#D4AF7A] transition-colors">Features</Link>
          <Link to="/#showcase" className="hover:text-[#D4AF7A] transition-colors">Showcase</Link>
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative" ref={menuRef}>
              <button onClick={() => setMenuOpen(o => !o)} className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-[#2a251e] hover:border-[#D4AF7A] transition-colors">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="w-7 h-7 rounded-full object-cover" />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#D4AF7A] text-[#0F0E0C] flex items-center justify-center text-xs font-bold">{initial}</div>
                )}
                <span className="text-sm max-w-[110px] truncate">{user.displayName || user.email}</span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#2a251e] bg-[#121009] shadow-xl overflow-hidden">
                  <div className="px-3 py-2 border-b border-[#2a251e]">
                    <div className="text-sm truncate">{user.displayName || 'Folio user'}</div>
                    <div className="text-xs text-[#6b6456] truncate">{user.email}</div>
                  </div>
                  <button onClick={() => { setMenuOpen(false); navigate('/dashboard'); }} className="w-full text-left px-3 py-2 text-sm hover:bg-[#1a1712] flex items-center gap-2"><LayoutDashboard className="w-4 h-4 text-[#D4AF7A]" /> Dashboard</button>
                  <button onClick={() => { setMenuOpen(false); navigate('/editor'); }} className="w-full text-left px-3 py-2 text-sm hover:bg-[#1a1712] flex items-center gap-2"><Settings className="w-4 h-4 text-[#D4AF7A]" /> Editor</button>
                  <button onClick={async () => { setMenuOpen(false); await logout(); navigate('/'); }} className="w-full text-left px-3 py-2 text-sm hover:bg-[#1a1712] flex items-center gap-2 text-red-300"><LogOut className="w-4 h-4" /> Sign out</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button onClick={() => navigate('/signin')} className={`px-4 py-2 text-sm rounded-full border ${onDark ? 'border-[#3a332a] hover:border-[#D4AF7A] hover:text-[#D4AF7A]' : 'border-black/20 hover:border-black'} transition-colors`}>
                {firebaseReady ? 'Sign in' : 'Guest mode'}
              </button>
              <button onClick={() => navigate(firebaseReady ? '/signin' : '/themes')} className="px-4 py-2 text-sm rounded-full bg-[#D4AF7A] text-[#0F0E0C] hover:bg-[#E9C77B] transition-colors font-medium">
                Start building
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
