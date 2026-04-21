import React from 'react';
import { ArrowUpRight, Circle } from 'lucide-react';

export default function HeroMockup({ time }) {
  return (
    <div className="relative animate-floaty">
      {/* Browser chrome */}
      <div className="relative rounded-2xl overflow-hidden border border-[#2a251e] bg-[#1a1712] gold-ring">
        <div className="flex items-center gap-2 px-4 py-3 bg-[#14110D] border-b border-[#2a251e]">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#3a332a]" />
            <span className="w-3 h-3 rounded-full bg-[#3a332a]" />
            <span className="w-3 h-3 rounded-full bg-[#3a332a]" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="px-3 py-1 rounded-full bg-[#0F0E0C] border border-[#2a251e] text-[10px] mono text-[#6b6456]">
              folio.so/p/ava-sinclair
            </div>
          </div>
          <div className="text-[10px] mono text-[#6b6456]">LIVE</div>
        </div>

        {/* Site content */}
        <div className="p-7 md:p-9 bg-[#FAF8F3] text-[#17140F]" style={{fontFamily: "'Playfair Display', serif"}}>
          <div className="flex items-center justify-between text-xs text-[#6b6456] mono" style={{fontFamily: 'JetBrains Mono, monospace'}}>
            <span>AS — STUDIO</span>
            <span>{time?.toLocaleTimeString([], { hour: '2-digit', minute:'2-digit' })}</span>
          </div>

          <div className="mt-6">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#8C6B3F]">Index — 01</div>
            <h3 className="mt-2 text-[44px] leading-[0.95] font-semibold">
              Ava Sinclair
              <br />
              <span className="italic text-[#8C6B3F]">— Product</span>
              <br />
              <span>Designer.</span>
            </h3>
          </div>

          <div className="mt-6 flex items-end justify-between">
            <p className="text-[13px] text-[#4a4439] max-w-[260px] leading-relaxed" style={{fontFamily: 'Inter, sans-serif'}}>
              A decade of work across fintech, hospitality, and culture.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-[#8C6B3F]" style={{fontFamily: 'Inter, sans-serif'}}>
              <Circle className="w-2 h-2 fill-[#8C6B3F]" />
              Available
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { t: 'Aether', c: 'linear-gradient(135deg,#D4AF7A,#78543C)' },
              { t: 'Lune', c: 'linear-gradient(135deg,#2a251e,#6b6456)' },
              { t: 'Field', c: 'linear-gradient(135deg,#E9C77B,#8C6B3F)' },
            ].map((p, i) => (
              <div key={i} className="aspect-[3/4] rounded-lg relative overflow-hidden" style={{background: p.c}}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25),transparent_60%)]" />
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                  <span className="text-[10px] text-white/90" style={{fontFamily: 'Inter, sans-serif'}}>{p.t}</span>
                  <ArrowUpRight className="w-3 h-3 text-white/90" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 pt-5 border-t border-[#e3ddce] flex items-center justify-between text-[11px] text-[#6b6456]" style={{fontFamily: 'Inter, sans-serif'}}>
            <span>© 2025 Ava Sinclair Studio</span>
            <span>Built with Folio</span>
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div className="hidden md:block absolute -left-8 top-24 p-3 rounded-xl glass w-56 rotate-[-4deg]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#D4AF7A] flex items-center justify-center text-[#0F0E0C] text-xs font-bold">AI</div>
          <div className="text-[11px] text-[#c9c2b2]">Bio rewritten — calmer tone</div>
        </div>
        <div className="mt-2 text-[10px] text-[#6b6456] mono">claude-sonnet-4</div>
      </div>
      <div className="hidden md:block absolute -right-6 bottom-14 p-3 rounded-xl glass w-52 rotate-[3deg]">
        <div className="text-[11px] text-[#c9c2b2]">Published · 1.2k views</div>
        <div className="mt-2 h-1 rounded-full bg-[#2a251e] overflow-hidden"><div className="h-full w-4/5 bg-[#D4AF7A]" /></div>
      </div>
    </div>
  );
}
