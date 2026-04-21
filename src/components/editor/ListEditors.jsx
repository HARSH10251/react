import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { sanitizeUrl } from '../../context/PortfolioContext';

function uid() { return Math.random().toString(36).slice(2, 10); }

export default function ListEditors({ kind, state, dispatch }) {
  if (kind === 'skills') return <SkillsEditor state={state} dispatch={dispatch} />;
  if (kind === 'experience') return <ExperienceEditor state={state} dispatch={dispatch} />;
  if (kind === 'education') return <EducationEditor state={state} dispatch={dispatch} />;
  if (kind === 'links') return <LinksEditor state={state} dispatch={dispatch} />;
  return null;
}

function SkillsEditor({ state, dispatch }) {
  const [val, setVal] = useState('');
  const add = () => {
    const v = val.trim();
    if (!v) return;
    if (state.skills.includes(v)) return;
    dispatch({ type: 'SET_SKILLS', payload: [...state.skills, v] });
    setVal('');
  };
  const remove = (s) => dispatch({ type: 'SET_SKILLS', payload: state.skills.filter(x => x !== s) });

  return (
    <div>
      <div className="text-sm font-medium">Skills</div>
      <div className="text-xs text-[#6b6456] mb-3">Your strengths, as quick tags.</div>
      <div className="flex gap-2">
        <input value={val} onChange={e=>setVal(e.target.value)} onKeyDown={e=>e.key==='Enter' && add()}
          placeholder="Add a skill — press Enter" className="input flex-1" />
        <button onClick={add} className="px-3 py-2 rounded-lg bg-[#D4AF7A] text-[#0F0E0C] text-xs font-medium hover:bg-[#E9C77B]"><Plus className="w-4 h-4" /></button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {state.skills.map(s => (
          <span key={s} className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a1712] border border-[#2a251e] text-xs hover:border-[#D4AF7A]">
            {s}
            <button onClick={()=>remove(s)} className="opacity-50 group-hover:opacity-100"><X className="w-3 h-3" /></button>
          </span>
        ))}
        {!state.skills.length && <span className="text-xs text-[#6b6456]">No skills yet.</span>}
      </div>
      <style>{`.input { width: 100%; background: #0F0E0C; border: 1px solid #2a251e; border-radius: 10px; padding: 9px 12px; font-size: 13px; color: #E9E4D8; outline: none; transition: border-color .15s; }
      .input:focus { border-color: #D4AF7A; }`}</style>
    </div>
  );
}

function ExperienceEditor({ state, dispatch }) {
  const add = () => dispatch({ type: 'UPSERT_EXPERIENCE', payload: { id: uid(), company: 'Company', role: 'Role', start: '', end: '', summary: '' } });
  const update = (id, patch) => dispatch({ type: 'UPSERT_EXPERIENCE', payload: { id, ...patch } });
  const remove = (id) => dispatch({ type: 'REMOVE_EXPERIENCE', payload: id });
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Experience</div>
          <div className="text-xs text-[#6b6456]">A clean timeline of your roles.</div>
        </div>
        <button onClick={add} className="text-xs px-3 py-1.5 rounded-lg bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] inline-flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Add</button>
      </div>
      {state.experience.map(e => (
        <div key={e.id} className="rounded-xl border border-[#2a251e] bg-[#121009] p-3 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <input className="input" placeholder="Company" value={e.company} onChange={ev=>update(e.id,{company: ev.target.value})} />
            <input className="input" placeholder="Role" value={e.role} onChange={ev=>update(e.id,{role: ev.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input className="input" placeholder="Start (e.g. 2021)" value={e.start} onChange={ev=>update(e.id,{start: ev.target.value})} />
            <input className="input" placeholder="End (e.g. Present)" value={e.end} onChange={ev=>update(e.id,{end: ev.target.value})} />
          </div>
          <textarea rows={2} className="input" placeholder="One line about the role" value={e.summary} onChange={ev=>update(e.id,{summary: ev.target.value})} />
          <div className="flex justify-end"><button onClick={()=>remove(e.id)} className="text-xs text-[#9a9285] hover:text-red-400 inline-flex items-center gap-1"><Trash2 className="w-3 h-3" /> Remove</button></div>
        </div>
      ))}
      <style>{`.input { width: 100%; background: #0F0E0C; border: 1px solid #2a251e; border-radius: 10px; padding: 9px 12px; font-size: 13px; color: #E9E4D8; outline: none; }
      .input:focus { border-color: #D4AF7A; }`}</style>
    </div>
  );
}

function EducationEditor({ state, dispatch }) {
  const add = () => dispatch({ type: 'UPSERT_EDUCATION', payload: { id: uid(), school: 'School', degree: 'Degree', start: '', end: '' } });
  const update = (id, patch) => dispatch({ type: 'UPSERT_EDUCATION', payload: { id, ...patch } });
  const remove = (id) => dispatch({ type: 'REMOVE_EDUCATION', payload: id });
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Education</div>
          <div className="text-xs text-[#6b6456]">Optional — shows only if filled.</div>
        </div>
        <button onClick={add} className="text-xs px-3 py-1.5 rounded-lg bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] inline-flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Add</button>
      </div>
      {state.education.map(e => (
        <div key={e.id} className="rounded-xl border border-[#2a251e] bg-[#121009] p-3 space-y-2">
          <input className="input" placeholder="School" value={e.school} onChange={ev=>update(e.id,{school: ev.target.value})} />
          <input className="input" placeholder="Degree" value={e.degree} onChange={ev=>update(e.id,{degree: ev.target.value})} />
          <div className="grid grid-cols-2 gap-2">
            <input className="input" placeholder="Start" value={e.start} onChange={ev=>update(e.id,{start: ev.target.value})} />
            <input className="input" placeholder="End" value={e.end} onChange={ev=>update(e.id,{end: ev.target.value})} />
          </div>
          <div className="flex justify-end"><button onClick={()=>remove(e.id)} className="text-xs text-[#9a9285] hover:text-red-400 inline-flex items-center gap-1"><Trash2 className="w-3 h-3" /> Remove</button></div>
        </div>
      ))}
      <style>{`.input { width: 100%; background: #0F0E0C; border: 1px solid #2a251e; border-radius: 10px; padding: 9px 12px; font-size: 13px; color: #E9E4D8; outline: none; }
      .input:focus { border-color: #D4AF7A; }`}</style>
    </div>
  );
}

function LinksEditor({ state, dispatch }) {
  const add = () => dispatch({ type: 'UPSERT_LINK', payload: { id: uid(), label: 'Label', url: '' } });
  const update = (id, patch) => {
    if (patch.url !== undefined && patch.url && !sanitizeUrl(patch.url)) {
      /* still allow typing; validation happens on blur */
    }
    dispatch({ type: 'UPSERT_LINK', payload: { id, ...patch } });
  };
  const remove = (id) => dispatch({ type: 'REMOVE_LINK', payload: id });
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Links</div>
          <div className="text-xs text-[#6b6456]">Where else you live on the internet.</div>
        </div>
        <button onClick={add} className="text-xs px-3 py-1.5 rounded-lg bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] inline-flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Add</button>
      </div>
      {state.links.map(l => (
        <div key={l.id} className="rounded-xl border border-[#2a251e] bg-[#121009] p-3 space-y-2">
          <div className="grid grid-cols-[110px_1fr] gap-2">
            <input className="input" placeholder="Label" value={l.label} onChange={e=>update(l.id,{label: e.target.value})} />
            <input className="input" placeholder="https://…" value={l.url} onChange={e=>update(l.id,{url: e.target.value})} />
          </div>
          {l.url && !sanitizeUrl(l.url) && <div className="text-[10px] text-red-400">Invalid URL</div>}
          <div className="flex justify-end"><button onClick={()=>remove(l.id)} className="text-xs text-[#9a9285] hover:text-red-400 inline-flex items-center gap-1"><Trash2 className="w-3 h-3" /> Remove</button></div>
        </div>
      ))}
      <style>{`.input { width: 100%; background: #0F0E0C; border: 1px solid #2a251e; border-radius: 10px; padding: 9px 12px; font-size: 13px; color: #E9E4D8; outline: none; }
      .input:focus { border-color: #D4AF7A; }`}</style>
    </div>
  );
}
