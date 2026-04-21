import React, { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { THEMES } from '../mock/mock';
import PortfolioRenderer from '../components/preview/PortfolioRenderer';
import { Diamond } from 'lucide-react';

export default function PublishedPortfolio() {
  const { slug } = useParams();
  const { state } = usePortfolio();
  const theme = useMemo(() => THEMES.find(t => t.id === state.themeId) || THEMES[1], [state.themeId]);

  useEffect(() => {
    document.title = state.meta?.seoTitle || `${state.profile.name} — Portfolio`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', state.meta?.seoDescription || '');
  }, [state]);

  return (
    <div className="min-h-screen" style={{background: theme.bg}}>
      <PortfolioRenderer portfolio={state} theme={theme} />
      <div className="p-6 flex items-center justify-center text-xs" style={{background: theme.bg, color: theme.fg, opacity: 0.6, fontFamily: 'Inter, sans-serif'}}>
        <Link to="/" className="inline-flex items-center gap-1.5 hover:opacity-100"><Diamond className="w-3 h-3" /> Built with Folio · folio.so/p/{slug}</Link>
      </div>
    </div>
  );
}
