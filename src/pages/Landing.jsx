import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2, Layers, Zap, Globe, Wand2, Quote, Star } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroMockup from '../components/HeroMockup';
import { THEMES } from '../mock/mock';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, firebaseReady } = useAuth();
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  // Smooth scroll to hash anchors on entry / link click
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [location]);

  const startCta = () => {
    if (user) navigate('/editor');
    else if (firebaseReady) navigate('/signin');
    else navigate('/themes');
  };

  return (
    <div className="min-h-screen bg-[#0F0E0C] text-[#E9E4D8] overflow-x-hidden">
      {/* Hero */}
      <div className="relative mesh-bg">
        <div className="absolute inset-0 dotgrid opacity-40 pointer-events-none" />
        <Header />

        <section className="relative max-w-[1400px] mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-24 md:pb-32 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2a251e] bg-[#15130F]/60 text-xs text-[#c9c2b2]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF7A] animate-pulse"></span>
              New · AI-assisted writing with Claude Sonnet
            </div>

            <h1 className="mt-6 font-display text-[56px] md:text-[84px] leading-[0.95] tracking-tight">
              Your work,
              <br />
              <span className="italic text-[#D4AF7A]">worthy</span> of a stage.
            </h1>

            <p className="mt-6 text-[#b8b0a1] text-lg max-w-xl leading-relaxed">
              Folio is a portfolio <em className="not-italic text-[#E9E4D8]">website</em> builder — not a resume generator. Craft a living, shareable site with editorial typography, live previews, and a link recruiters actually want to click.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button
                onClick={startCta}
                className="group px-7 py-4 rounded-full bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] transition-colors inline-flex items-center gap-2"
              >
                Build your portfolio
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <Link to="/p/ava-sinclair-ab12" className="px-7 py-4 rounded-full border border-[#3a332a] hover:border-[#D4AF7A] hover:text-[#D4AF7A] transition-colors inline-flex items-center gap-2">
                View a live portfolio
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6 text-xs text-[#6b6456]">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#D4AF7A]" /> Auto-save to drafts</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#D4AF7A]" /> SEO-ready</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#D4AF7A]" /> Publish in one click</div>
            </div>
          </div>

          {/* Right: Mocked portfolio preview */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-[#D4AF7A]/10 via-transparent to-[#78543C]/20 blur-2xl" />
            <HeroMockup time={time} />
          </div>
        </section>
      </div>

      {/* Trusted by */}
      <section className="relative py-12 border-y border-[#1e1b16] bg-[#0c0b09]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center gap-8">
          <div className="text-xs uppercase tracking-[0.24em] text-[#6b6456] whitespace-nowrap">Loved by creators at</div>
          <div className="flex-1 overflow-hidden">
            <div className="flex gap-14 animate-marquee whitespace-nowrap">
              {['Atelier Nine','Linear','Arc','Vercel','Figma','Stripe','Framer','Notion','Atelier Nine','Linear','Arc','Vercel','Figma','Stripe','Framer','Notion'].map((n,i) => (
                <span key={i} className="font-display text-2xl text-[#3d382f] hover:text-[#c9c2b2] transition-colors">{n}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative max-w-[1400px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.24em] text-[#D4AF7A] mb-4">The builder</div>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02]">Editorial craft,<br /><span className="italic text-[#c9c2b2]">engineered for speed.</span></h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {[
            { icon: Layers, title: 'Two-panel editor', body: 'Forms on the left, your actual website on the right. Click any text to edit inline.', tone: '01', cta: 'Open editor', go: '/editor' },
            { icon: Wand2, title: 'AI that sounds like you', body: 'Generate bios, refine project descriptions, and suggest missing sections — without the robot voice.', tone: '02', cta: 'Try AI rewrite', go: '/editor' },
            { icon: Globe, title: 'Publish a real URL', body: 'One click, one link. SEO tags, social previews, and a recruiter-friendly layout by default.', tone: '03', cta: 'Ship it', go: '/deploy' },
            { icon: Zap, title: 'Drag, drop, done', body: 'Reorder sections and projects with a flick. Undo and redo are one keystroke away.', tone: '04', cta: 'Customize', go: '/editor' },
            { icon: Sparkles, title: 'Four editorial themes', body: 'Minimalist, Editorial, Creative, Executive — swap at any time without losing your content.', tone: '05', cta: 'Browse themes', go: '/themes' },
            { icon: CheckCircle2, title: 'Safe by default', body: 'Inputs sanitized, URLs validated, images restricted. Your portfolio, locked down.', tone: '06', cta: 'See live site', go: '/p/ava-sinclair-ab12' },
          ].map((f, i) => (
            <button
              key={i}
              onClick={() => navigate(f.go)}
              className="group relative p-8 rounded-2xl border border-[#1e1b16] bg-[#121009] hover:bg-[#15130D] hover:border-[#D4AF7A]/40 transition-colors text-left"
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#1a1712] border border-[#2a251e] flex items-center justify-center text-[#D4AF7A] group-hover:bg-[#D4AF7A] group-hover:text-[#0F0E0C] transition-colors">
                  <f.icon className="w-5 h-5" />
                </div>
                <span className="mono text-xs text-[#4a4439]">{f.tone}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl">{f.title}</h3>
              <p className="mt-3 text-sm text-[#9a9285] leading-relaxed">{f.body}</p>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#D4AF7A] opacity-0 group-hover:opacity-100 transition-opacity">
                {f.cta} <ArrowRight className="w-3 h-3" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Themes showcase */}
      <section id="showcase" className="relative max-w-[1400px] mx-auto px-6 md:px-10 py-24">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-[#D4AF7A] mb-4">Four ways to show up</div>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.02]">Pick a <span className="italic">voice.</span></h2>
          </div>
          <Link to="/themes" className="text-sm text-[#c9c2b2] hover:text-[#D4AF7A] inline-flex items-center gap-2 border-b border-[#3a332a] hover:border-[#D4AF7A] pb-1">
            Explore all themes <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {THEMES.map((t) => (
            <div key={t.id} className="group relative rounded-2xl overflow-hidden border border-[#1e1b16] hover:border-[#3a332a] transition-colors">
              <div className="aspect-[3/4] p-5" style={{ background: t.bg, color: t.fg }}>
                <div className="text-[9px] tracking-widest uppercase opacity-60" style={{fontFamily: t.font}}>— {t.id}</div>
                <div className="mt-6" style={{fontFamily: t.font}}>
                  <div className="text-[28px] leading-[1.05] font-bold">Ava<br/>Sinclair</div>
                  <div className="mt-2 text-[11px] opacity-70">Product Designer</div>
                </div>
                <div className="mt-6 space-y-2">
                  <div className="h-[3px] rounded-full" style={{background: t.accent, width: '70%'}} />
                  <div className="h-[2px] rounded-full" style={{background: t.fg, opacity: 0.25, width: '55%'}} />
                  <div className="h-[2px] rounded-full" style={{background: t.fg, opacity: 0.25, width: '45%'}} />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-2">
                  {[0,1,2,3].map(i => (
                    <div key={i} className="aspect-square rounded" style={{background: `linear-gradient(135deg, ${t.accent}33, ${t.fg}11)`}} />
                  ))}
                </div>
              </div>
              <div className="p-5 bg-[#121009] border-t border-[#1e1b16]">
                <div className="flex items-center justify-between">
                  <div className="font-display text-xl">{t.name}</div>
                  <span className="text-[10px] mono px-2 py-1 rounded-full" style={{ color: t.accent, borderColor: t.accent, border: '1px solid' }}>Free</span>
                </div>
                <div className="mt-1 text-xs text-[#9a9285]">{t.tagline}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative max-w-[1400px] mx-auto px-6 md:px-10 py-24">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { q: 'I launched my site in an afternoon. It looks like a studio built it.', by: 'Iris Okafor', role: 'Creative Director' },
            { q: 'The live preview is the feature. It feels like designing the real thing.', by: 'Kenji Watanabe', role: 'Frontend Engineer' },
            { q: 'Finally a builder that treats a portfolio like writing, not like a resume.', by: 'Noa Abramovici', role: 'Illustrator' },
          ].map((t, i) => (
            <div key={i} className="p-8 rounded-2xl border border-[#1e1b16] bg-[#121009] hover:border-[#3a332a] transition-colors">
              <Quote className="w-6 h-6 text-[#D4AF7A]" />
              <p className="mt-4 font-editorial text-xl leading-snug text-[#E9E4D8]">“{t.q}”</p>
              <div className="mt-6 flex items-center gap-3 pt-6 border-t border-[#1e1b16]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF7A] to-[#78543C] flex items-center justify-center text-[#0F0E0C] font-display">{t.by.charAt(0)}</div>
                <div>
                  <div className="text-sm">{t.by}</div>
                  <div className="text-xs text-[#6b6456]">{t.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[0,1,2,3,4].map(i => <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF7A] text-[#D4AF7A]" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative max-w-[1400px] mx-auto px-6 md:px-10 py-24">
        <div className="relative overflow-hidden rounded-[32px] border border-[#2a251e] p-12 md:p-20 text-center" style={{background: 'radial-gradient(120% 120% at 50% 0%, rgba(212,175,122,0.18) 0%, rgba(212,175,122,0) 50%), #121009'}}>
          <div className="text-xs uppercase tracking-[0.24em] text-[#D4AF7A] mb-6">Your next chapter</div>
          <h2 className="font-display text-5xl md:text-7xl leading-[1.02] max-w-3xl mx-auto">A website worthy of <span className="italic text-[#D4AF7A]">your name.</span></h2>
          <p className="mt-6 text-[#b8b0a1] max-w-xl mx-auto">No templates that feel like templates. Just a clean canvas, smart defaults, and a link you’ll be proud to share.</p>
          <button
            onClick={startCta}
            className="mt-10 px-7 py-4 rounded-full bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] transition-colors inline-flex items-center gap-2"
          >
            Start your portfolio — free
            <ArrowRight className="w-4 h-4" />
          </button>
          <div className="mt-6 text-xs text-[#6b6456]">{time.toLocaleDateString(undefined,{weekday:'long', month:'long', day:'numeric'})} · No credit card required</div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
