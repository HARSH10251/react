import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Globe, Eye, Edit3, Trash2, ExternalLink, Clock } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { usePortfolio } from '../context/PortfolioContext';
import { SAMPLE_PUBLISHED, THEMES } from '../mock/mock';

export default function Dashboard() {
  const { state, dispatch } = usePortfolio();
  const navigate = useNavigate();
  const theme = THEMES.find(t => t.id === state.themeId) || THEMES[1];

  return (
    <div className="min-h-screen bg-[#0F0E0C] text-[#E9E4D8]">
      <Header />
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[#D4AF7A] mb-2">Your space</div>
            <h1 className="font-display text-5xl md:text-6xl">Dashboard.</h1>
            <p className="mt-3 text-[#b8b0a1]">Your draft, your published site, and the tools to ship.</p>
          </div>
          <button onClick={() => navigate('/themes')} className="px-5 py-3 rounded-full bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> New portfolio
          </button>
        </div>

        {/* Current draft */}
        <div className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-5">
          <div className="rounded-2xl border border-[#1e1b16] bg-[#121009] overflow-hidden">
            <div className="aspect-[16/9] relative" style={{background: theme.bg}}>
              <div className="absolute inset-0 p-8" style={{fontFamily: theme.font, color: theme.fg}}>
                <div className="text-[10px] uppercase tracking-widest opacity-60">— Draft preview</div>
                <div className="mt-4 text-4xl leading-none font-semibold">{state.profile.name}</div>
                <div className="mt-2 text-sm opacity-70">{state.profile.title}</div>
                <div className="mt-6 grid grid-cols-3 gap-2 max-w-[260px]">
                  {state.projects.slice(0,3).map((p,i) => <div key={i} className="aspect-[3/4] rounded" style={{background: `linear-gradient(135deg, ${theme.accent}, ${theme.fg}22)`}} />)}
                </div>
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-2">
                {state.published ? <span className="px-2.5 py-1 rounded-full text-[10px] bg-[#D4AF7A] text-[#0F0E0C] font-medium">PUBLISHED</span>
                 : <span className="px-2.5 py-1 rounded-full text-[10px] bg-[#15130F] border border-[#2a251e] text-[#c9c2b2]">DRAFT</span>}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl font-display">{state.profile.name} · Portfolio</div>
                  <div className="text-xs text-[#6b6456] mono mt-1">folio.so/p/{state.slug || 'draft'}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => navigate('/editor')} className="px-3 py-2 rounded-lg text-sm border border-[#2a251e] hover:border-[#D4AF7A] hover:text-[#D4AF7A] inline-flex items-center gap-2"><Edit3 className="w-4 h-4" /> Edit</button>
                  <button onClick={() => navigate('/preview')} className="px-3 py-2 rounded-lg text-sm border border-[#2a251e] hover:border-[#D4AF7A] hover:text-[#D4AF7A] inline-flex items-center gap-2"><Eye className="w-4 h-4" /> Preview</button>
                  {state.published && <Link to={`/p/${state.slug}`} className="px-3 py-2 rounded-lg text-sm bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] inline-flex items-center gap-2"><ExternalLink className="w-4 h-4" /> Live</Link>}
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-lg bg-[#0F0E0C] border border-[#2a251e]"><div className="text-2xl font-display text-[#D4AF7A]">{state.projects.length}</div><div className="text-[10px] text-[#6b6456] uppercase tracking-widest">Projects</div></div>
                <div className="p-3 rounded-lg bg-[#0F0E0C] border border-[#2a251e]"><div className="text-2xl font-display text-[#D4AF7A]">{state.skills.length}</div><div className="text-[10px] text-[#6b6456] uppercase tracking-widest">Skills</div></div>
                <div className="p-3 rounded-lg bg-[#0F0E0C] border border-[#2a251e]"><div className="text-2xl font-display text-[#D4AF7A]">{state.experience.length}</div><div className="text-[10px] text-[#6b6456] uppercase tracking-widest">Roles</div></div>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="p-6 rounded-2xl border border-[#1e1b16] bg-[#121009]">
              <div className="text-xs uppercase tracking-widest text-[#6b6456]">Publishing</div>
              <div className="mt-3 text-xl font-display">{state.published ? 'Your site is live.' : 'Ready to publish?'}</div>
              <p className="mt-2 text-sm text-[#9a9285]">{state.published ? 'Share the link below with anyone — no login required.' : 'One click gives you a recruiter-friendly, SEO-ready URL.'}</p>
              <div className="mt-4 flex items-center gap-2">
                {state.published ? (
                  <>
                    <button onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/p/${state.slug}`); }} className="px-3 py-2 rounded-lg text-sm border border-[#2a251e] hover:border-[#D4AF7A] hover:text-[#D4AF7A]">Copy link</button>
                    <button onClick={() => dispatch({ type: 'UNPUBLISH' })} className="px-3 py-2 rounded-lg text-sm border border-[#2a251e] hover:border-red-400 hover:text-red-400">Unpublish</button>
                  </>
                ) : (
                  <button onClick={() => navigate('/editor')} className="px-4 py-2 rounded-lg bg-[#D4AF7A] text-[#0F0E0C] text-sm font-medium hover:bg-[#E9C77B] inline-flex items-center gap-2"><Globe className="w-4 h-4" /> Go to publish</button>
                )}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-[#1e1b16] bg-[#121009]">
              <div className="text-xs uppercase tracking-widest text-[#6b6456]">Recent activity</div>
              <div className="mt-3 space-y-3 text-sm">
                {[
                  { t: 'Auto-saved draft', d: 'Just now' },
                  { t: 'Updated projects section', d: '3 min ago' },
                  { t: 'Switched theme to ' + theme.name, d: '12 min ago' },
                ].map((a, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#1a1712] border border-[#2a251e] flex items-center justify-center text-[#D4AF7A]"><Clock className="w-3.5 h-3.5" /></div>
                    <div className="flex-1">{a.t}</div>
                    <div className="text-xs text-[#6b6456]">{a.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Inspiration */}
        <div className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#6b6456]">Inspiration</div>
              <div className="mt-1 font-display text-3xl">Recently published.</div>
            </div>
          </div>
          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SAMPLE_PUBLISHED.concat([
              { slug: 'iris-okafor-7b2d', name: 'Iris Okafor', role: 'Creative Director', views: 882 },
            ]).map((s, i) => (
              <div key={i} className="rounded-2xl border border-[#1e1b16] bg-[#121009] overflow-hidden hover:border-[#3a332a] transition-colors">
                <div className="aspect-[16/10]" style={{background: `linear-gradient(135deg, ${THEMES[i%4].accent}44, ${THEMES[i%4].bg})`}} />
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-display text-xl">{s.name}</div>
                    <div className="text-xs text-[#6b6456]">{s.role}</div>
                  </div>
                  <div className="text-xs text-[#6b6456] mono">{s.views} views</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
