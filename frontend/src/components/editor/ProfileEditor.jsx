import React from 'react';
import { Wand2, User as UserIcon } from 'lucide-react';
import ImageUpload from '../ImageUpload';

export default function ProfileEditor({ state, dispatch, onAI }) {
  const p = state.profile;
  const set = (patch) => dispatch({ type: 'UPDATE_PROFILE', payload: patch });

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF7A] to-[#78543C] flex items-center justify-center text-[#0F0E0C] font-display text-xl">
          {p.name?.charAt(0) || <UserIcon className="w-5 h-5" />}
        </div>
        <div>
          <div className="text-sm font-medium">Hero section</div>
          <div className="text-xs text-[#6b6456]">The first thing recruiters see.</div>
        </div>
      </div>

      <Field label="Full name">
        <input value={p.name} onChange={e=>set({name: e.target.value})} className="input" />
      </Field>
      <Field label="Title / role">
        <input value={p.title} onChange={e=>set({title: e.target.value})} className="input" placeholder="Product Designer" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Location">
          <input value={p.location} onChange={e=>set({location: e.target.value})} className="input" />
        </Field>
        <Field label="Pronouns">
          <input value={p.pronouns} onChange={e=>set({pronouns: e.target.value})} className="input" />
        </Field>
      </div>
      <Field label="Tagline">
        <input value={p.tagline} onChange={e=>set({tagline: e.target.value})} className="input" placeholder="A one-liner that sells you." />
      </Field>
      <Field label="Bio" hint="A short personal statement." right={<button onClick={onAI} className="text-[10px] text-[#D4AF7A] inline-flex items-center gap-1 hover:underline"><Wand2 className="w-3 h-3" /> AI rewrite</button>}>
        <textarea rows={5} value={p.bio} onChange={e=>set({bio: e.target.value})} className="input" />
      </Field>
      <Field label="Email">
        <input value={p.email} onChange={e=>set({email: e.target.value})} className="input" />
      </Field>
      <ImageUpload label="Avatar" value={p.avatar} onChange={(v) => set({ avatar: v })} folder="avatar" />
      <label className="flex items-center gap-3 cursor-pointer select-none pt-2">
        <input type="checkbox" checked={!!p.available} onChange={e=>set({available: e.target.checked})} className="accent-[#D4AF7A]" />
        <span className="text-sm text-[#c9c2b2]">Show “Available for work” badge</span>
      </label>

      <style>{`.input { width: 100%; background: #0F0E0C; border: 1px solid #2a251e; border-radius: 10px; padding: 10px 12px; font-size: 13px; color: #E9E4D8; outline: none; transition: border-color .15s; }
      .input:focus { border-color: #D4AF7A; }`}</style>
    </div>
  );
}

function Field({ label, hint, right, children }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs text-[#c9c2b2]">{label}</label>
        {right}
      </div>
      {children}
      {hint && <div className="mt-1 text-[10px] text-[#6b6456]">{hint}</div>}
    </div>
  );
}
