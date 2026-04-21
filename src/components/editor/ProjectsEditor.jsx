import React from 'react';
import { Plus, Trash2, Copy, ExternalLink } from 'lucide-react';
import ImageUpload from '../ImageUpload';

function uid() { return Math.random().toString(36).slice(2, 10); }

export default function ProjectsEditor({ state, dispatch }) {
  const add = () => dispatch({ type: 'UPSERT_PROJECT', payload: { id: uid(), title: 'Untitled project', role: '', year: new Date().getFullYear().toString(), cover: '', description: '', tags: [], link: '', repo: '' } });
  const update = (id, patch) => dispatch({ type: 'UPSERT_PROJECT', payload: { id, ...patch } });
  const remove = (id) => dispatch({ type: 'REMOVE_PROJECT', payload: id });
  const duplicate = (p) => dispatch({ type: 'UPSERT_PROJECT', payload: { ...p, id: uid(), title: p.title + ' (copy)' } });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Projects</div>
          <div className="text-xs text-[#6b6456]">Your portfolio’s centerpiece.</div>
        </div>
        <button onClick={add} className="text-xs px-3 py-1.5 rounded-lg bg-[#D4AF7A] text-[#0F0E0C] font-medium hover:bg-[#E9C77B] inline-flex items-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Add
        </button>
      </div>

      <div className="space-y-3">
        {state.projects.map((p, i) => (
          <details key={p.id} open={i===0} className="group rounded-xl border border-[#2a251e] bg-[#121009] overflow-hidden">
            <summary className="cursor-pointer p-3 flex items-center gap-3 hover:bg-[#15130F]">
              <div className="w-10 h-10 rounded-lg border border-[#2a251e] bg-cover bg-center" style={{backgroundImage: p.cover?`url(${p.cover})`:'linear-gradient(135deg,#D4AF7A,#78543C)'}} />
              <div className="flex-1 min-w-0">
                <div className="text-sm truncate">{p.title}</div>
                <div className="text-xs text-[#6b6456] truncate">{p.role || 'Project'} · {p.year}</div>
              </div>
              <button type="button" onClick={(e)=>{e.preventDefault(); duplicate(p);}} className="p-1.5 text-[#6b6456] hover:text-[#D4AF7A]"><Copy className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={(e)=>{e.preventDefault(); remove(p.id);}} className="p-1.5 text-[#6b6456] hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
            </summary>
            <div className="p-4 space-y-3 border-t border-[#2a251e]">
              <input className="input" placeholder="Project title" value={p.title} onChange={e=>update(p.id,{title: e.target.value})} />
              <div className="grid grid-cols-2 gap-2">
                <input className="input" placeholder="Your role" value={p.role} onChange={e=>update(p.id,{role: e.target.value})} />
                <input className="input" placeholder="Year" value={p.year} onChange={e=>update(p.id,{year: e.target.value})} />
              </div>
              <input className="input" placeholder="Cover image URL" value={p.cover} onChange={e=>update(p.id,{cover: e.target.value})} />
              <ImageUpload label="Cover (upload)" value={p.cover} onChange={(v) => update(p.id, { cover: v })} folder={`projects/${p.id}`} />
              <textarea rows={3} className="input" placeholder="Describe the project, your role and impact…" value={p.description} onChange={e=>update(p.id,{description: e.target.value})} />
              <input className="input" placeholder="Tags, comma separated" value={(p.tags||[]).join(', ')} onChange={e=>update(p.id,{tags: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
              <div className="grid grid-cols-2 gap-2">
                <input className="input" placeholder="Live link" value={p.link} onChange={e=>update(p.id,{link: e.target.value})} />
                <input className="input" placeholder="Repo (optional)" value={p.repo} onChange={e=>update(p.id,{repo: e.target.value})} />
              </div>
              {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-[10px] inline-flex items-center gap-1 text-[#D4AF7A] hover:underline"><ExternalLink className="w-3 h-3" /> Open link</a>}
            </div>
          </details>
        ))}
        {!state.projects.length && (
          <div className="p-6 text-center rounded-xl border border-dashed border-[#2a251e] text-sm text-[#6b6456]">No projects yet. Add one to anchor your portfolio.</div>
        )}
      </div>

      <style>{`.input { width: 100%; background: #0F0E0C; border: 1px solid #2a251e; border-radius: 10px; padding: 9px 12px; font-size: 13px; color: #E9E4D8; outline: none; transition: border-color .15s; }
      .input:focus { border-color: #D4AF7A; }`}</style>
    </div>
  );
}
