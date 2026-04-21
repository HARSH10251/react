import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Diamond, Mail, Lock, User as UserIcon, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

export default function SignIn() {
  const { loginGoogle, loginEmail, signupEmail, firebaseReady } = useAuth();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/editor';

  const handleGoogle = async () => {
    setErr(''); setBusy(true);
    try { await loginGoogle(); toast.success('Welcome to Folio'); navigate(redirectTo); }
    catch (e) { setErr(e.message || 'Sign-in failed'); }
    finally { setBusy(false); }
  };

  const handleEmail = async (e) => {
    e.preventDefault();
    setErr(''); setBusy(true);
    try {
      if (mode === 'signin') await loginEmail(email, password);
      else await signupEmail(email, password, name);
      toast.success(mode === 'signin' ? 'Welcome back' : 'Account created');
      navigate(redirectTo);
    } catch (e) { setErr(e?.message?.replace('Firebase: ', '') || 'Something went wrong'); }
    finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen bg-[#0F0E0C] text-[#E9E4D8] mesh-bg flex flex-col">
      <header className="max-w-[1400px] mx-auto w-full px-6 md:px-10 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Diamond className="w-5 h-5 text-[#D4AF7A]" />
          <span className="font-display text-2xl">Folio</span>
        </Link>
        <Link to="/" className="text-sm text-[#9a9285] hover:text-[#D4AF7A]">← Back home</Link>
      </header>

      <div className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <div className="text-center">
            <div className="text-xs uppercase tracking-[0.24em] text-[#D4AF7A]">{mode === 'signin' ? 'Welcome back' : 'Create your account'}</div>
            <h1 className="mt-3 font-display text-4xl md:text-5xl">
              {mode === 'signin' ? <>Sign in to <span className="italic text-[#D4AF7A]">Folio</span></> : <>Start <span className="italic text-[#D4AF7A]">building.</span></>}
            </h1>
            <p className="mt-3 text-sm text-[#9a9285]">Your portfolio, saved forever and synced across devices.</p>
          </div>

          {!firebaseReady && (
            <div className="mt-6 p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 text-amber-200 text-xs flex gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div>Firebase isn’t configured yet. Add your <code className="mono">REACT_APP_FIREBASE_*</code> values to <code className="mono">/app/frontend/.env</code> and restart the frontend. Until then, your work is stored locally only.</div>
            </div>
          )}

          <div className="mt-8 p-6 rounded-2xl glass">
            <button onClick={handleGoogle} disabled={busy || !firebaseReady} className="w-full py-3 rounded-xl bg-white text-[#0F0E0C] font-medium hover:bg-[#f5f2ea] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50">
              <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
              Continue with Google
            </button>

            <div className="my-5 flex items-center gap-3 text-xs text-[#6b6456]"><div className="flex-1 h-px bg-[#2a251e]" /> or <div className="flex-1 h-px bg-[#2a251e]" /></div>

            <form onSubmit={handleEmail} className="space-y-3">
              {mode === 'signup' && (
                <div className="relative">
                  <UserIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6b6456]" />
                  <input value={name} onChange={e=>setName(e.target.value)} type="text" placeholder="Your name" className="w-full pl-10 pr-3 py-3 rounded-xl bg-[#0F0E0C] border border-[#2a251e] focus:border-[#D4AF7A] outline-none text-sm" />
                </div>
              )}
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6b6456]" />
                <input value={email} onChange={e=>setEmail(e.target.value)} type="email" required placeholder="you@studio.com" className="w-full pl-10 pr-3 py-3 rounded-xl bg-[#0F0E0C] border border-[#2a251e] focus:border-[#D4AF7A] outline-none text-sm" />
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6b6456]" />
                <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required minLength={6} placeholder="Password" className="w-full pl-10 pr-3 py-3 rounded-xl bg-[#0F0E0C] border border-[#2a251e] focus:border-[#D4AF7A] outline-none text-sm" />
              </div>
              {err && <div className="text-xs text-red-400">{err}</div>}
              <button type="submit" disabled={busy || !firebaseReady} className="w-full py-3 rounded-xl bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50">
                {mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="mt-5 text-center text-sm text-[#9a9285]">
            {mode === 'signin' ? (<>Don’t have an account?{' '}<button onClick={()=>setMode('signup')} className="text-[#D4AF7A] hover:underline">Create one</button></>)
             : (<>Already have an account?{' '}<button onClick={()=>setMode('signin')} className="text-[#D4AF7A] hover:underline">Sign in</button></>)}
          </div>
          <div className="mt-6 text-center text-xs text-[#6b6456]">Or <Link to="/editor" className="underline hover:text-[#D4AF7A]">continue without an account</Link> — local save only.</div>
        </div>
      </div>
    </div>
  );
}
