import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Globe, Monitor, Tablet, Smartphone } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { THEMES } from '../mock/mock';
import PortfolioRenderer from '../components/preview/PortfolioRenderer';
import { toast } from 'sonner';

export default function PreviewMode() {
  const { state } = usePortfolio();
  const navigate = useNavigate();
  const theme = useMemo(() => THEMES.find(t => t.id === state.themeId) || THEMES[1], [state.themeId]);
  const [device, setDevice] = React.useState('desktop');

  const widths = { desktop: 'max-w-[1200px]', tablet: 'max-w-[820px]', phone: 'max-w-[400px]' };

  return (
    <div className="min-h-screen bg-[#0a0907]">
      <div className="sticky top-0 z-30 bg-[#0F0E0C]/95 backdrop-blur border-b border-[#1e1b16]">
        <div className="px-4 md:px-6 py-3 flex items-center gap-4 text-[#E9E4D8]">
          <button onClick={() => navigate('/editor')} className="inline-flex items-center gap-2 text-sm text-[#9a9285] hover:text-[#D4AF7A]">
            <ArrowLeft className="w-4 h-4" /> Back to editor
          </button>
          <div className="h-5 w-px bg-[#2a251e]" />
          <div className="text-xs text-[#6b6456]">Recruiter view — no edit UI</div>
          <div className="flex-1 flex justify-center">
            <div className="flex items-center gap-1 bg-[#15130F] border border-[#2a251e] rounded-full p-1">
              {[{id:'desktop',I:Monitor},{id:'tablet',I:Tablet},{id:'phone',I:Smartphone}].map(d => {
                const I = d.I;
                return (<button key={d.id} onClick={()=>setDevice(d.id)} className={`px-3 py-1.5 rounded-full text-xs inline-flex items-center gap-1.5 ${device===d.id ? 'bg-[#D4AF7A] text-[#0F0E0C]' : 'text-[#c9c2b2] hover:text-[#D4AF7A]'}`}><I className="w-3.5 h-3.5" /> {d.id}</button>);
              })}
            </div>
          </div>
          <button onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/p/${state.slug || 'preview'}`); toast.success('Link copied'); }} className="px-3 py-2 rounded-lg text-sm border border-[#2a251e] hover:border-[#D4AF7A] hover:text-[#D4AF7A] inline-flex items-center gap-2">
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button onClick={() => navigate(`/p/${state.slug || 'preview'}`)} className="px-4 py-2 rounded-lg bg-[#D4AF7A] text-[#0F0E0C] text-sm font-medium hover:bg-[#E9C77B] inline-flex items-center gap-2">
            <Globe className="w-4 h-4" /> Open live URL
          </button>
        </div>
      </div>

      <div className="py-10 px-4 md:px-10">
        <div className={`mx-auto ${widths[device]} transition-all duration-500`}>
          <div className="rounded-2xl overflow-hidden border border-[#1e1b16] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)]">
            <PortfolioRenderer portfolio={state} theme={theme} />
          </div>
        </div>
      </div>
    </div>
  );
}
