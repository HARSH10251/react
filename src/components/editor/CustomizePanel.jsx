import React, { useState } from 'react';
import { Wand2, Palette, Type, Layout, Eye, EyeOff, GripVertical, Sparkles } from 'lucide-react';
import { ACCENT_PRESETS, FONT_PAIRS, DENSITIES } from '../../mock/mock';

const LABELS = {
  profile: 'Hero / Profile',
  projects: 'Projects',
  skills: 'Skills',
  experience: 'Experience',
  education: 'Education',
  links: 'Links',
};

export default function CustomizePanel({ state, dispatch }) {
  const c = state.customize;
  const set = (patch) => dispatch({ type: 'UPDATE_CUSTOMIZE', payload: patch });
  const toggleSection = (key) => dispatch({ type: 'SET_SECTION_VISIBILITY', payload: { [key]: !(state.sectionVisibility?.[key] ?? true) } });

  const [dragIdx, setDragIdx] = useState(null);
  const onDragStart = (i) => setDragIdx(i);
  const onDragOver = (e, i) => { e.preventDefault(); if (dragIdx === null || dragIdx === i) return; const next = [...state.sectionOrder]; const [moved] = next.splice(dragIdx, 1); next.splice(i, 0, moved); setDragIdx(i); dispatch({ type: 'SET_SECTION_ORDER', payload: next }); };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-sm font-medium">Customize</div>
        <div className="text-xs text-[#6b6456]">Shape the details that make it yours.</div>
      </div>

      {/* Accent */}
      <Row icon={Palette} title="Accent color" hint="Tints buttons, highlights, and links.">
        <div className="grid grid-cols-5 gap-2">
          {ACCENT_PRESETS.map(p => (
            <button key={p} onClick={() => set({ accent: p })} className={`aspect-square rounded-lg border-2 transition-all ${c.accent === p ? 'border-[#E9C77B] scale-110' : 'border-transparent hover:border-[#3a332a]'}`} style={{background: p}} title={p} />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <input type="color" value={c.accent || '#D4AF7A'} onChange={e => set({ accent: e.target.value })} className="w-10 h-10 rounded-lg border border-[#2a251e] bg-transparent cursor-pointer" />
          <input value={c.accent || ''} placeholder="#D4AF7A (custom)" onChange={e => set({ accent: e.target.value })} className="flex-1 px-3 py-2 rounded-lg bg-[#0F0E0C] border border-[#2a251e] focus:border-[#D4AF7A] outline-none text-sm mono" />
          {c.accent && <button onClick={() => set({ accent: null })} className="text-xs text-[#6b6456] hover:text-[#D4AF7A] px-2">Reset</button>}
        </div>
      </Row>

      {/* Fonts */}
      <Row icon={Type} title="Typography" hint="Pair that sets the tone.">
        <div className="grid grid-cols-2 gap-2">
          {FONT_PAIRS.map(fp => (
            <button key={fp.id} onClick={() => set({ fontPairId: fp.id })} className={`p-3 rounded-lg border text-left transition-colors ${c.fontPairId === fp.id ? 'border-[#D4AF7A] bg-[#1a1712]' : 'border-[#2a251e] hover:border-[#3a332a]'}`}>
              <div className="text-2xl" style={{fontFamily: fp.heading}}>{fp.sample}</div>
              <div className="mt-1 text-sm">{fp.name}</div>
              <div className="text-[10px] text-[#6b6456]">{fp.heading} + {fp.body}</div>
            </button>
          ))}
        </div>
        {c.fontPairId && <button onClick={() => set({ fontPairId: null })} className="mt-2 text-xs text-[#6b6456] hover:text-[#D4AF7A]">Reset to theme default</button>}
      </Row>

      {/* Density */}
      <Row icon={Layout} title="Density" hint="How much breathing room.">
        <div className="grid grid-cols-3 gap-2">
          {DENSITIES.map(d => (
            <button key={d.id} onClick={() => set({ density: d.id })} className={`p-2 rounded-lg border text-xs transition-colors ${c.density === d.id ? 'border-[#D4AF7A] bg-[#1a1712] text-[#D4AF7A]' : 'border-[#2a251e] hover:border-[#3a332a]'}`}>{d.name}</button>
          ))}
        </div>
      </Row>

      {/* Rounded corners */}
      <Row icon={Sparkles} title="Corners">
        <div className="grid grid-cols-3 gap-2">
          {['sm','md','lg'].map(r => (
            <button key={r} onClick={() => set({ roundedCorners: r })} className={`p-2 border text-xs transition-colors ${c.roundedCorners === r ? 'border-[#D4AF7A] bg-[#1a1712] text-[#D4AF7A]' : 'border-[#2a251e] hover:border-[#3a332a]'} ${r==='sm'?'rounded-sm':r==='md'?'rounded-lg':'rounded-2xl'}`}>{r.toUpperCase()}</button>
          ))}
        </div>
      </Row>

      {/* Sections */}
      <div>
        <div className="flex items-center gap-2 mb-2"><Layout className="w-3.5 h-3.5 text-[#D4AF7A]" /><div className="text-xs uppercase tracking-widest text-[#6b6456]">Sections</div></div>
        <div className="text-[10px] text-[#6b6456] mb-3">Drag to reorder. Click the eye to hide.</div>
        <div className="space-y-1">
          {state.sectionOrder.map((key, i) => {
            const visible = state.sectionVisibility?.[key] ?? true;
            return (
              <div
                key={key}
                draggable
                onDragStart={() => onDragStart(i)}
                onDragOver={(e) => onDragOver(e, i)}
                onDragEnd={() => setDragIdx(null)}
                className={`flex items-center gap-2 p-2 rounded-lg border bg-[#121009] ${dragIdx===i ? 'border-[#D4AF7A]' : 'border-[#2a251e]'} cursor-grab active:cursor-grabbing`}
              >
                <GripVertical className="w-4 h-4 text-[#6b6456]" />
                <span className="flex-1 text-sm">{LABELS[key] || key}</span>
                <button onClick={() => toggleSection(key)} className={`p-1.5 rounded-md ${visible ? 'text-[#D4AF7A]' : 'text-[#6b6456]'} hover:bg-[#1a1712]`}>
                  {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Misc toggles */}
      <div className="pt-4 border-t border-[#1e1b16] space-y-2">
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input type="checkbox" checked={!!c.showAvailable} onChange={e=>set({ showAvailable: e.target.checked })} className="accent-[#D4AF7A]" />
          <span className="text-sm text-[#c9c2b2]">Show “Available for work” badge</span>
        </label>
      </div>
    </div>
  );
}

function Row({ icon: Icon, title, hint, children }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2"><Icon className="w-3.5 h-3.5 text-[#D4AF7A]" /><div className="text-xs uppercase tracking-widest text-[#6b6456]">{title}</div></div>
      {hint && <div className="text-[10px] text-[#6b6456] mb-2">{hint}</div>}
      {children}
    </div>
  );
}
