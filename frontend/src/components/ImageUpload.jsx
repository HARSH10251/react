import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Loader2, X } from 'lucide-react';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage, firebaseReady } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

const MAX_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export default function ImageUpload({ value, onChange, label = 'Image', folder = 'misc' }) {
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  const handleFile = async (file) => {
    if (!file) return;
    if (!ALLOWED.includes(file.type)) { toast.error('Only JPG, PNG, WebP, or GIF'); return; }
    if (file.size > MAX_BYTES) { toast.error('Max 5 MB'); return; }

    if (!firebaseReady || !user) {
      // Fallback: store as data URL in local state
      const reader = new FileReader();
      reader.onload = () => { onChange(reader.result); toast.success('Image added (local only — sign in to persist)'); };
      reader.readAsDataURL(file);
      return;
    }

    setBusy(true);
    try {
      const path = `users/${user.uid}/${folder}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
      const r = storageRef(storage, path);
      await uploadBytes(r, file);
      const url = await getDownloadURL(r);
      onChange(url);
      toast.success('Upload complete');
    } catch (e) {
      toast.error('Upload failed', { description: e?.message || '' });
    } finally { setBusy(false); }
  };

  return (
    <div>
      <div className="text-xs text-[#c9c2b2] mb-1.5">{label}</div>
      <div className="flex items-stretch gap-2">
        <div className="flex-1 relative">
          <input type="text" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="Paste image URL or upload…" className="w-full px-3 py-2 rounded-lg bg-[#0F0E0C] border border-[#2a251e] focus:border-[#D4AF7A] outline-none text-sm" />
          {value && <button onClick={() => onChange('')} type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6b6456] hover:text-red-400"><X className="w-3.5 h-3.5" /></button>}
        </div>
        <button type="button" onClick={() => inputRef.current?.click()} disabled={busy} className="px-3 py-2 rounded-lg bg-[#1a1712] border border-[#2a251e] hover:border-[#D4AF7A] text-xs inline-flex items-center gap-1.5 disabled:opacity-50">
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          {busy ? 'Uploading' : 'Upload'}
        </button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
      </div>
      {value && (
        <div className="mt-2 aspect-[16/9] rounded-lg border border-[#2a251e] bg-cover bg-center" style={{backgroundImage: `url(${value})`}} />
      )}
    </div>
  );
}
