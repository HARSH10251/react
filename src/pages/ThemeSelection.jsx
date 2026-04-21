import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Check, Diamond } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { THEMES } from '../mock/mock';
import { usePortfolio } from '../context/PortfolioContext';
import { useAuth } from '../context/AuthContext';

export default function ThemeSelection() {
  const { state, dispatch } = usePortfolio();
  const { user, firebaseReady } = useAuth();
  const [selected, setSelected] = useState(state.themeId || 'editorial');
  const navigate = useNavigate();

  const confirm = () => {
    dispatch({ type: 'SET_THEME', payload: selected });
    if (firebaseReady && !user) navigate('/signin', { state: { from: '/editor' } });
    else navigate('/editor');
  };

  return (
    <div className="min-h-screen bg-[#0F0E0C] text-[#E9E4D8]">
      <div className="relative mesh-bg">
        <Header />
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.24em] text-[#D4AF7A] mb-3">Step 01 — Voice</div>
              <h1 className="font-display text-5xl md:text-7xl leading-[1.02]">Choose your <span className="italic">portfolio style.</span></h1>
              <p className="mt-4 text-[#b8b0a1] max-w-xl">Each theme is a full personality — typography, layout, rhythm. You can switch any time without losing your content.</p>
            </div>
            <Link to="/" className="text-sm text-[#9a9285] hover:text-[#D4AF7A]">← Back home</Link>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-5">
            {THEMES.map((t) => {
              const active = selected === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelected(t.id)}
                  className={`group relative text-left rounded-3xl overflow-hidden border transition-all ${active ? 'border-[#D4AF7A] gold-ring' : 'border-[#1e1b16] hover:border-[#3a332a]'}`}
                >
                  <div className="grid grid-cols-[1.1fr_1fr]">
                    {/* Preview */}
                    <div className="relative aspect-[4/5] p-6 md:p-8 overflow-hidden" style={{ background: t.bg, color: t.fg }}>
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-widest opacity-60" style={{fontFamily: t.font}}>
                        <span>— {t.id}</span>
                        <span>01 / 04</span>
                      </div>
                      <div className="mt-10" style={{fontFamily: t.font}}>
                        <div className="text-[44px] md:text-[56px] leading-[0.95] font-bold">
                          Ava<br/>Sinclair
                        </div>
                        <div className="mt-3 text-xs opacity-70">Product Designer · Brooklyn</div>
                      </div>
                      <div className="mt-8 space-y-2">
                        <div className="h-[3px] rounded-full" style={{background: t.accent, width: '75%'}} />
                        <div className="h-[2px] rounded-full" style={{background: t.fg, opacity: 0.2, width: '60%'}} />
                        <div className="h-[2px] rounded-full" style={{background: t.fg, opacity: 0.2, width: '45%'}} />
                      </div>
                      <div className="mt-8 grid grid-cols-3 gap-2">
                        {[0,1,2].map(i => (
                          <div key={i} className="aspect-[3/4] rounded" style={{background: `linear-gradient(135deg, ${t.accent}55, ${t.fg}15)`}} />
                        ))}
                      </div>
                      <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[10px] opacity-60" style={{fontFamily: t.font}}>
                        <span>© 2025</span>
                        <span>Built with Folio</span>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-6 md:p-8 bg-[#121009] flex flex-col">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-display text-3xl">{t.name}</div>
                          <div className="mt-1 text-sm text-[#9a9285]">{t.tagline}</div>
                        </div>
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${active ? 'bg-[#D4AF7A] border-[#D4AF7A]' : 'border-[#3a332a]'}`}>
                          {active && <Check className="w-3.5 h-3.5 text-[#0F0E0C]" />}
                        </div>
                      </div>

                      <div className="mt-6 text-xs uppercase tracking-widest text-[#6b6456]">Vibe</div>
                      <div className="mt-2 text-sm text-[#c9c2b2]">{t.vibe}</div>

                      <div className="mt-6 text-xs uppercase tracking-widest text-[#6b6456]">Typography</div>
                      <div className="mt-2 text-sm" style={{fontFamily: t.font}}>{t.font}</div>

                      <div className="mt-6 text-xs uppercase tracking-widest text-[#6b6456]">Palette</div>
                      <div className="mt-2 flex gap-2">
                        <span className="w-7 h-7 rounded-full border border-[#2a251e]" style={{background: t.bg}} />
                        <span className="w-7 h-7 rounded-full border border-[#2a251e]" style={{background: t.fg}} />
                        <span className="w-7 h-7 rounded-full border border-[#2a251e]" style={{background: t.accent}} />
                      </div>

                      <div className="mt-auto pt-6">
                        <div className="inline-flex items-center gap-2 text-xs text-[#D4AF7A]">
                          <Diamond className="w-3 h-3" />
                          Free · Switch any time
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10 flex items-center justify-between flex-wrap gap-4 sticky bottom-4 p-5 rounded-2xl glass">
            <div className="text-sm text-[#c9c2b2]">Selected: <span className="text-[#D4AF7A] font-medium">{THEMES.find(t=>t.id===selected)?.name}</span></div>
            <button
              onClick={confirm}
              className="px-6 py-3 rounded-full bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] transition-colors inline-flex items-center gap-2"
            >
              Continue to editor
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
