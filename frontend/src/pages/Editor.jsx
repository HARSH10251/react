import React, { useState, useMemo, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Undo2, Redo2, Eye, Globe, Download, ChevronDown, User, FolderKanban,
  Sparkles, Briefcase, GraduationCap, Link as LinkIcon, Palette, Save, Check, Wand2, Share2, Plus, Trash2, Copy
} from 'lucide-react';
import { usePortfolio, generateSlug } from '../context/PortfolioContext';
import { THEMES, AI_MOCK_RESPONSES } from '../mock/mock';
import PortfolioRenderer from '../components/preview/PortfolioRenderer';
import ProfileEditor from '../components/editor/ProfileEditor';
import ProjectsEditor from '../components/editor/ProjectsEditor';
import ListEditors from '../components/editor/ListEditors';
import CustomizePanel from '../components/editor/CustomizePanel';
import { toast } from 'sonner';

const SECTIONS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Sparkles },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'links', label: 'Links', icon: LinkIcon },
  { id: 'customize', label: 'Customize', icon: Palette },
  { id: 'theme', label: 'Theme & SEO', icon: Palette },
];

export default function Editor() {
  const { state, dispatch, undo, redo, canUndo, canRedo } = usePortfolio();
  const [active, setActive] = useState('profile');
  const [saved, setSaved] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const navigate = useNavigate();

  const theme = useMemo(() => THEMES.find(t => t.id === state.themeId) || THEMES[1], [state.themeId]);

  const onPublish = useCallback(async () => {
    setPublishing(true);
    const slug = state.slug || generateSlug(state.profile.name);
    await new Promise(r => setTimeout(r, 700));
    dispatch({ type: 'PUBLISH', payload: slug });
    setPublishing(false);
    toast.success('Portfolio published', { description: `folio.so/p/${slug}` });
    navigate('/deploy');
  }, [state.slug, state.profile.name, dispatch, navigate]);

  const copyLink = () => {
    const slug = state.slug || 'your-portfolio';
    navigator.clipboard.writeText(`${window.location.origin}/p/${slug}`);
    toast.success('Link copied to clipboard');
  };

  const aiAssist = (type) => {
    if (type === 'bio') {
      dispatch({ type: 'UPDATE_PROFILE', payload: { bio: AI_MOCK_RESPONSES.bio } });
      toast.success('Bio rewritten with AI', { description: 'MOCKED — Claude integration coming in Phase 2' });
    } else if (type === 'seo') {
      dispatch({ type: 'UPDATE_META', payload: { seoDescription: AI_MOCK_RESPONSES.seo(state.profile.name, state.profile.title) }});
      toast.success('SEO description generated', { description: 'MOCKED' });
    }
  };

  React.useEffect(() => {
    setSaved(false);
    const t = setTimeout(() => setSaved(true), 600);
    return () => clearTimeout(t);
  }, [state]);

  return (
    <div className="min-h-screen bg-[#0F0E0C] text-[#E9E4D8] flex flex-col">
      {/* Top bar */}
      <div className="sticky top-0 z-30 bg-[#0F0E0C]/95 backdrop-blur border-b border-[#1e1b16]">
        <div className="px-4 md:px-6 py-3 flex items-center gap-4">
          <Link to="/themes" className="flex items-center gap-2 text-sm text-[#9a9285] hover:text-[#D4AF7A]">
            <ArrowLeft className="w-4 h-4" /> Themes
          </Link>
          <div className="h-5 w-px bg-[#2a251e]" />
          <div className="flex items-center gap-1">
            <button onClick={undo} disabled={!canUndo} className="p-2 rounded-lg hover:bg-[#1a1712] disabled:opacity-30" title="Undo"><Undo2 className="w-4 h-4" /></button>
            <button onClick={redo} disabled={!canRedo} className="p-2 rounded-lg hover:bg-[#1a1712] disabled:opacity-30" title="Redo"><Redo2 className="w-4 h-4" /></button>
          </div>
          <div className="h-5 w-px bg-[#2a251e]" />
          <div className="flex items-center gap-2 text-xs text-[#6b6456]">
            {saved ? <><Check className="w-3.5 h-3.5 text-[#D4AF7A]" /> Saved to drafts</> : <><Save className="w-3.5 h-3.5 animate-pulse" /> Saving…</>}
          </div>
          <div className="flex-1" />
          <div className="hidden md:flex items-center gap-2 text-xs text-[#6b6456] mono">
            folio.so/p/{state.slug || 'draft'}
          </div>
          <button onClick={() => navigate('/preview')} className="px-3 py-2 rounded-lg text-sm border border-[#2a251e] hover:border-[#D4AF7A] hover:text-[#D4AF7A] inline-flex items-center gap-2">
            <Eye className="w-4 h-4" /> Preview
          </button>
          <button onClick={copyLink} className="hidden md:inline-flex px-3 py-2 rounded-lg text-sm border border-[#2a251e] hover:border-[#D4AF7A] hover:text-[#D4AF7A] items-center gap-2">
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button onClick={onPublish} disabled={publishing} className="px-4 py-2 rounded-lg bg-[#D4AF7A] text-[#0F0E0C] text-sm font-medium hover:bg-[#E9C77B] transition-colors inline-flex items-center gap-2 disabled:opacity-70">
            <Globe className="w-4 h-4" /> {state.published ? 'Republish' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="flex-1 grid lg:grid-cols-[360px_1fr] xl:grid-cols-[400px_1fr] min-h-[calc(100vh-56px)]">
        {/* LEFT: section nav + form */}
        <aside className="border-r border-[#1e1b16] bg-[#0c0b09] flex flex-col">
          <div className="p-4 border-b border-[#1e1b16]">
            <div className="text-xs uppercase tracking-[0.24em] text-[#6b6456]">Sections</div>
            <div className="mt-3 grid grid-cols-4 gap-1">
              {SECTIONS.map(s => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActive(s.id)}
                    className={`flex flex-col items-center gap-1 p-2 rounded-lg text-[10px] transition-colors ${active===s.id ? 'bg-[#1a1712] text-[#D4AF7A]' : 'text-[#9a9285] hover:bg-[#15130F]'}`}
                    title={s.label}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{s.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {active === 'profile' && <ProfileEditor state={state} dispatch={dispatch} onAI={() => aiAssist('bio')} />}
            {active === 'projects' && <ProjectsEditor state={state} dispatch={dispatch} />}
            {active === 'skills' && <ListEditors kind="skills" state={state} dispatch={dispatch} />}
            {active === 'experience' && <ListEditors kind="experience" state={state} dispatch={dispatch} />}
            {active === 'education' && <ListEditors kind="education" state={state} dispatch={dispatch} />}
            {active === 'links' && <ListEditors kind="links" state={state} dispatch={dispatch} />}
            {active === 'customize' && <CustomizePanel state={state} dispatch={dispatch} />}
            {active === 'theme' && <ThemeAndSEO state={state} dispatch={dispatch} onAI={() => aiAssist('seo')} />}
          </div>
        </aside>

        {/* RIGHT: Live preview of the ACTUAL website */}
        <section className="relative bg-[#0a0907] overflow-hidden">
          <div className="absolute top-4 left-6 right-6 flex items-center justify-between z-10">
            <div className="text-xs text-[#6b6456] mono">LIVE WEBSITE PREVIEW</div>
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2 py-1 rounded-full bg-[#15130F] border border-[#2a251e] text-[#c9c2b2]">{theme.name}</span>
              {state.published && <span className="px-2 py-1 rounded-full bg-[#D4AF7A]/10 border border-[#D4AF7A]/40 text-[#D4AF7A]">Published</span>}
            </div>
          </div>

          <div className="h-full overflow-y-auto pt-14 pb-10 px-4 md:px-10">
            <div className="max-w-[1100px] mx-auto rounded-2xl overflow-hidden border border-[#1e1b16] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#14110D] border-b border-[#2a251e]">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3a332a]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3a332a]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3a332a]" />
                </div>
                <div className="flex-1 text-center">
                  <div className="inline-block px-3 py-0.5 rounded-full bg-[#0F0E0C] border border-[#2a251e] text-[10px] mono text-[#6b6456]">folio.so/p/{state.slug || 'preview'}</div>
                </div>
              </div>
              <PortfolioRenderer portfolio={state} theme={theme} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function ThemeAndSEO({ state, dispatch, onAI }) {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-widest text-[#6b6456] mb-2">Active Theme</div>
        <div className="grid grid-cols-2 gap-2">
          {THEMES.map(t => (
            <button key={t.id}
              onClick={() => dispatch({ type: 'SET_THEME', payload: t.id })}
              className={`p-3 rounded-lg border text-left transition-colors ${state.themeId === t.id ? 'border-[#D4AF7A] bg-[#1a1712]' : 'border-[#2a251e] hover:border-[#3a332a]'}`}
            >
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border border-[#2a251e]" style={{background: t.accent}} />
                <span className="text-sm">{t.name}</span>
              </div>
              <div className="mt-1 text-[10px] text-[#6b6456]">{t.vibe}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#1e1b16]">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs uppercase tracking-widest text-[#6b6456]">SEO</div>
          <button onClick={onAI} className="text-[10px] text-[#D4AF7A] inline-flex items-center gap-1 hover:underline"><Wand2 className="w-3 h-3" /> Generate</button>
        </div>
        <label className="text-xs text-[#9a9285]">Page title</label>
        <input value={state.meta.seoTitle} onChange={(e)=>dispatch({type:'UPDATE_META', payload: {seoTitle: e.target.value}})}
          className="mt-1 w-full px-3 py-2 rounded-lg bg-[#0F0E0C] border border-[#2a251e] focus:border-[#D4AF7A] outline-none text-sm" />
        <label className="text-xs text-[#9a9285] mt-3 block">Meta description</label>
        <textarea rows={3} value={state.meta.seoDescription} onChange={(e)=>dispatch({type:'UPDATE_META', payload: {seoDescription: e.target.value}})}
          className="mt-1 w-full px-3 py-2 rounded-lg bg-[#0F0E0C] border border-[#2a251e] focus:border-[#D4AF7A] outline-none text-sm" />
      </div>
    </div>
  );
}
