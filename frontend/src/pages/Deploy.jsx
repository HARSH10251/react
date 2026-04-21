import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePortfolio, generateSlug } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Check, Copy, ExternalLink, Globe, Github, Server, Sparkles, Rocket } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { toast } from 'sonner';

export default function Deploy() {
  const { state, dispatch } = usePortfolio();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state.slug) {
      dispatch({ type: 'PUBLISH', payload: generateSlug(state.profile.name) });
    }
  }, []); // eslint-disable-line

  const liveUrl = `${window.location.origin}/p/${state.slug || 'your-portfolio'}`;
  const copy = (txt) => { navigator.clipboard.writeText(txt); toast.success('Copied to clipboard'); };

  const steps = [
    { id: 1, t: 'Publish to Folio', d: 'Your portfolio is live at a public URL anyone can open — no login needed.' },
    { id: 2, t: 'Share the link', d: 'Drop it in your resume, email signature, LinkedIn, or cold pitches.' },
    { id: 3, t: 'Optional — Custom domain', d: 'Point your own domain (e.g. ava.studio) to your Folio page using Firebase Hosting.' },
  ];

  return (
    <div className="min-h-screen bg-[#0F0E0C] text-[#E9E4D8]">
      <Header />
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-10">
        <div className="flex items-start justify-between flex-wrap gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[#D4AF7A] mb-2">Ship it</div>
            <h1 className="font-display text-5xl md:text-6xl">Deploy your portfolio.</h1>
            <p className="mt-3 text-[#b8b0a1] max-w-xl">One link. Zero config. Your work on the internet.</p>
          </div>
          <button onClick={() => navigate('/editor')} className="text-sm px-4 py-2 rounded-full border border-[#2a251e] hover:border-[#D4AF7A] hover:text-[#D4AF7A]">← Back to editor</button>
        </div>

        {/* Hero URL card */}
        <div className="mt-10 rounded-3xl border border-[#D4AF7A]/30 overflow-hidden" style={{background: 'radial-gradient(120% 120% at 50% 0%, rgba(212,175,122,0.15), transparent 60%), #121009'}}>
          <div className="p-8 md:p-12 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#D4AF7A]/40 bg-[#D4AF7A]/10 text-[#D4AF7A] text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF7A] animate-pulse" /> Live
            </div>
            <div className="mt-6 font-display text-4xl md:text-5xl italic text-[#D4AF7A] break-all">{liveUrl}</div>
            <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
              <button onClick={() => copy(liveUrl)} className="px-5 py-3 rounded-full bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] inline-flex items-center gap-2"><Copy className="w-4 h-4" /> Copy link</button>
              <Link to={`/p/${state.slug}`} target="_blank" className="px-5 py-3 rounded-full border border-[#3a332a] hover:border-[#D4AF7A] hover:text-[#D4AF7A] inline-flex items-center gap-2"><ExternalLink className="w-4 h-4" /> Open</Link>
            </div>
          </div>
        </div>

        {/* 3 steps */}
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {steps.map(s => (
            <div key={s.id} className="p-6 rounded-2xl border border-[#1e1b16] bg-[#121009]">
              <div className="flex items-center justify-between"><div className="w-9 h-9 rounded-lg bg-[#1a1712] border border-[#2a251e] flex items-center justify-center text-[#D4AF7A]"><Check className="w-4 h-4" /></div><span className="mono text-xs text-[#4a4439]">0{s.id}</span></div>
              <div className="mt-4 font-display text-xl">{s.t}</div>
              <p className="mt-2 text-sm text-[#9a9285]">{s.d}</p>
            </div>
          ))}
        </div>

        {/* Custom domain / Firebase Hosting guide */}
        <div className="mt-12 grid md:grid-cols-[1.2fr_1fr] gap-5">
          <div className="p-8 rounded-2xl border border-[#1e1b16] bg-[#121009]">
            <div className="flex items-center gap-2 text-[#D4AF7A]"><Rocket className="w-4 h-4" /><div className="text-xs uppercase tracking-widest">Advanced</div></div>
            <h2 className="mt-2 font-display text-3xl">Host on your own domain.</h2>
            <p className="mt-3 text-sm text-[#9a9285] leading-relaxed">Folio can be deployed to Firebase Hosting under your own domain. Run these from the project root:</p>
            <pre className="mt-4 p-4 rounded-xl bg-[#0a0907] border border-[#2a251e] text-xs text-[#c9c2b2] mono overflow-x-auto whitespace-pre-wrap">{`npm i -g firebase-tools
firebase login
firebase init hosting     # pick your project, set \u201Cbuild\u201D as public dir
cd frontend && yarn build && cd ..
firebase deploy --only hosting`}</pre>
            <p className="mt-4 text-xs text-[#6b6456]">Then in Firebase Console → Hosting → Add custom domain and follow the DNS instructions.</p>
          </div>
          <div className="p-8 rounded-2xl border border-[#1e1b16] bg-[#121009]">
            <div className="flex items-center gap-2 text-[#D4AF7A]"><Sparkles className="w-4 h-4" /><div className="text-xs uppercase tracking-widest">SEO</div></div>
            <h2 className="mt-2 font-display text-2xl">Your meta</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <div className="text-xs text-[#6b6456] mb-1">Title</div>
                <div className="px-3 py-2 rounded-lg bg-[#0F0E0C] border border-[#2a251e]">{state.meta?.seoTitle || '—'}</div>
              </div>
              <div>
                <div className="text-xs text-[#6b6456] mb-1">Description</div>
                <div className="px-3 py-2 rounded-lg bg-[#0F0E0C] border border-[#2a251e]">{state.meta?.seoDescription || '—'}</div>
              </div>
            </div>
            <div className="mt-6 text-xs text-[#6b6456]">Signed in as <span className="text-[#c9c2b2]">{user?.displayName || user?.email || 'guest'}</span></div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/dashboard" className="px-5 py-3 rounded-full bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] inline-flex items-center gap-2"><Globe className="w-4 h-4" /> Go to dashboard <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
