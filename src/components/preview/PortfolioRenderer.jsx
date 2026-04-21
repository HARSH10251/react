import React from 'react';
import { ArrowUpRight, Mail, MapPin, Circle, Github, Linkedin, Twitter, Dribbble, Link as LinkIcon } from 'lucide-react';
import { FONT_PAIRS, DENSITIES } from '../../mock/mock';

const iconFor = (label) => {
  const l = (label || '').toLowerCase();
  if (l.includes('github')) return Github;
  if (l.includes('linkedin')) return Linkedin;
  if (l.includes('twitter') || l.includes('x.com')) return Twitter;
  if (l.includes('dribbble')) return Dribbble;
  return LinkIcon;
};

// Merge theme with user customizations (accent override, font override, density)
function applyCustomize(theme, customize = {}) {
  const fp = customize.fontPairId ? FONT_PAIRS.find(f => f.id === customize.fontPairId) : null;
  const d = DENSITIES.find(x => x.id === (customize.density || 'cozy')) || DENSITIES[1];
  return {
    ...theme,
    accent: customize.accent || theme.accent,
    font: fp ? fp.heading : theme.font,
    bodyFont: fp ? fp.body : 'Inter',
    densityScale: d.scale,
  };
}

function filterPortfolio(p) {
  const v = p.sectionVisibility || {};
  const showAvailable = p.customize?.showAvailable ?? true;
  return {
    ...p,
    profile: { ...p.profile, available: showAvailable && p.profile.available },
    projects: (v.projects ?? true) ? p.projects : [],
    skills: (v.skills ?? true) ? p.skills : [],
    experience: (v.experience ?? true) ? p.experience : [],
    education: (v.education ?? true) ? p.education : [],
    links: (v.links ?? true) ? p.links : [],
  };
}

export default function PortfolioRenderer({ portfolio, theme }) {
  const t = applyCustomize(theme, portfolio.customize);
  const p = filterPortfolio(portfolio);
  const wrapperStyle = { fontSize: `${t.densityScale}em` };
  const Inner = () => {
    if (t.id === 'minimal') return <MinimalTheme p={p} t={t} />;
    if (t.id === 'editorial') return <EditorialTheme p={p} t={t} />;
    if (t.id === 'creative') return <CreativeTheme p={p} t={t} />;
    if (t.id === 'executive') return <ExecutiveTheme p={p} t={t} />;
    return <EditorialTheme p={p} t={t} />;
  };
  return <div style={wrapperStyle}><Inner /></div>;
}

const Initials = ({ name, bg, fg }) => (
  <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-semibold" style={{background: bg, color: fg}}>
    {(name || '?').split(' ').map(w=>w[0]).slice(0,2).join('')}
  </div>
);

/* -------- MINIMAL -------- */
function MinimalTheme({ p, t }) {
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: "'Inter', sans-serif" }} className="p-10 md:p-16">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-start gap-5">
          {p.profile.avatar ? <img alt="" src={p.profile.avatar} className="w-20 h-20 rounded-full object-cover" /> : <Initials name={p.profile.name} bg={t.accent} fg={t.bg} />}
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">{p.profile.name}</h1>
            <div className="text-sm opacity-70 mt-1">{p.profile.title} · {p.profile.location}</div>
            {p.profile.available && <div className="mt-2 inline-flex items-center gap-1.5 text-xs" style={{color: t.accent}}><Circle className="w-2 h-2 fill-current" /> Available for new work</div>}
          </div>
        </div>
        {p.profile.bio && <p className="mt-8 text-lg leading-relaxed" style={{opacity:0.9}}>{p.profile.bio}</p>}

        {!!p.projects.length && <Section title="Selected work" t={t}>
          <div className="space-y-6">
            {p.projects.map(pr => (
              <a key={pr.id} href={pr.link || '#'} target="_blank" rel="noreferrer" className="group grid grid-cols-[1fr_120px] gap-6 items-start py-4 border-b" style={{borderColor: t.fg+'22'}}>
                <div>
                  <div className="flex items-center gap-2"><span className="text-xs opacity-50">{pr.year}</span><span className="text-xs" style={{color: t.accent}}>— {pr.role}</span></div>
                  <div className="mt-1 text-xl font-medium group-hover:underline">{pr.title}</div>
                  <div className="mt-1 text-sm opacity-70 leading-relaxed">{pr.description}</div>
                  <div className="mt-2 flex gap-2 flex-wrap">{(pr.tags||[]).map(tag => <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full" style={{background: t.fg+'10'}}>{tag}</span>)}</div>
                </div>
                <div className="aspect-[4/3] rounded-lg bg-cover bg-center" style={{backgroundImage: pr.cover?`url(${pr.cover})`:`linear-gradient(135deg, ${t.accent}, ${t.fg}22)`}} />
              </a>
            ))}
          </div>
        </Section>}

        {!!p.skills.length && <Section title="Skills" t={t}><div className="flex flex-wrap gap-2">{p.skills.map(s => <span key={s} className="text-xs px-3 py-1 rounded-full" style={{background: t.fg+'0d', border: `1px solid ${t.fg}22`}}>{s}</span>)}</div></Section>}
        {!!p.experience.length && <Section title="Experience" t={t}><Timeline items={p.experience} t={t} /></Section>}
        {!!p.education.length && <Section title="Education" t={t}>{p.education.map(e => (<div key={e.id} className="py-2 flex justify-between text-sm"><div><div className="font-medium">{e.school}</div><div className="opacity-70">{e.degree}</div></div><div className="opacity-60 text-xs">{e.start} — {e.end}</div></div>))}</Section>}
        <Footer p={p} t={t} />
      </div>
    </div>
  );
}

/* -------- EDITORIAL -------- */
function EditorialTheme({ p, t }) {
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: "'Playfair Display', serif" }} className="overflow-hidden">
      <div className="p-8 md:p-14">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>
          <span>— {p.profile.name?.split(' ').map(w=>w[0]).join('').toUpperCase()} Studio</span>
          <span>Portfolio / MMXXV</span>
        </div>
        <div className="mt-8 grid md:grid-cols-[1.2fr_1fr] gap-10 items-end">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em]" style={{color: t.accent, fontFamily: 'Inter, sans-serif'}}>Index — 01</div>
            <h1 className="mt-3 text-[68px] md:text-[112px] leading-[0.9] font-semibold">
              {p.profile.name?.split(' ').slice(0,-1).join(' ') || p.profile.name}
              <br />
              <span className="italic" style={{color: t.accent}}>{p.profile.name?.split(' ').slice(-1).join(' ')}</span>
            </h1>
          </div>
          <div>
            <div className="text-sm leading-relaxed opacity-80" style={{fontFamily: 'Inter, sans-serif'}}>{p.profile.tagline}</div>
            <div className="mt-6 text-xs uppercase tracking-widest opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>{p.profile.title}</div>
            <div className="text-xs opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>{p.profile.location}</div>
            {p.profile.available && <div className="mt-3 inline-flex items-center gap-1.5 text-xs" style={{color: t.accent, fontFamily: 'Inter, sans-serif'}}><Circle className="w-2 h-2 fill-current" /> Available for new projects</div>}
          </div>
        </div>
      </div>

      {p.profile.bio && <div className="px-8 md:px-14 py-10 border-y" style={{borderColor: t.fg+'15'}}>
        <p className="max-w-3xl text-2xl md:text-3xl leading-[1.3] italic">“{p.profile.bio}”</p>
      </div>}

      {!!p.projects.length && (
        <div className="p-8 md:p-14">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>Selected Work</div>
              <div className="mt-1 text-3xl italic" style={{color: t.accent}}>Projects.</div>
            </div>
            <div className="text-xs opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>{p.projects.length} entries</div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {p.projects.map((pr, i) => (
              <a key={pr.id} href={pr.link || '#'} target="_blank" rel="noreferrer" className={`group ${i%3===0 ? 'md:col-span-2' : ''}`}>
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-cover bg-center relative" style={{backgroundImage: pr.cover?`url(${pr.cover})`:`linear-gradient(135deg, ${t.accent}, ${t.fg}22)`}}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 flex items-center justify-center">
                    <div className="text-white text-sm inline-flex items-center gap-1" style={{fontFamily: 'Inter, sans-serif'}}>View project <ArrowUpRight className="w-4 h-4" /></div>
                  </div>
                </div>
                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-widest opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>{pr.role} · {pr.year}</div>
                    <div className="mt-1 text-2xl italic">{pr.title}</div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <p className="mt-2 text-sm opacity-80 leading-relaxed" style={{fontFamily: 'Inter, sans-serif'}}>{pr.description}</p>
              </a>
            ))}
          </div>
        </div>
      )}

      {!!p.skills.length && <div className="p-8 md:p-14 border-t" style={{borderColor: t.fg+'15'}}>
        <div className="text-xs uppercase tracking-[0.3em] opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>Capabilities</div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-2xl md:text-3xl italic">
          {p.skills.map((s, i) => <span key={s}>{s}{i<p.skills.length-1 && <span className="opacity-40 not-italic"> · </span>}</span>)}
        </div>
      </div>}

      {!!p.experience.length && <div className="p-8 md:p-14 border-t" style={{borderColor: t.fg+'15'}} ><div className="text-xs uppercase tracking-[0.3em] opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>Experience</div><div className="mt-6"><Timeline items={p.experience} t={t} /></div></div>}

      <Footer p={p} t={t} editorial />
    </div>
  );
}

/* -------- CREATIVE -------- */
function CreativeTheme({ p, t }) {
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: "'Inter', sans-serif" }} className="overflow-hidden">
      <div className="relative p-8 md:p-16">
        <div className="absolute inset-0 dotgrid opacity-40 pointer-events-none" />
        <div className="relative grid md:grid-cols-[1.3fr_1fr] gap-12 items-start">
          <div>
            <div className="text-[10px] mono tracking-widest" style={{color: t.accent}}>// portfolio.init()</div>
            <h1 className="mt-4 text-5xl md:text-7xl font-bold leading-[1]">
              Hey, I’m <span style={{color: t.accent}}>{p.profile.name?.split(' ')[0]}</span>.
              <br/>I build <span className="italic" style={{fontFamily:"'Playfair Display', serif"}}>{p.profile.title?.split(' ').slice(-1)}</span>.
            </h1>
            <p className="mt-6 text-base opacity-80 max-w-xl leading-relaxed">{p.profile.bio}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {p.profile.email && <a href={`mailto:${p.profile.email}`} className="px-4 py-2 rounded-full text-sm inline-flex items-center gap-2" style={{background: t.accent, color: t.bg}}><Mail className="w-3.5 h-3.5" /> {p.profile.email}</a>}
              {p.links.slice(0,2).map(l => { const I = iconFor(l.label); return (<a key={l.id} href={l.url} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full text-sm inline-flex items-center gap-2 border" style={{borderColor: t.fg+'33'}}><I className="w-3.5 h-3.5" /> {l.label}</a>); })}
            </div>
          </div>
          <div className="space-y-3">
            {p.projects.slice(0,3).map((pr, i) => (
              <div key={pr.id} className="p-4 rounded-2xl border transform hover:-translate-y-1 transition-transform" style={{background: t.fg+'06', borderColor: t.fg+'1a', transform: `rotate(${(i-1)*1.2}deg)`}}>
                <div className="aspect-[16/9] rounded-lg bg-cover bg-center" style={{backgroundImage: pr.cover?`url(${pr.cover})`:`linear-gradient(135deg, ${t.accent}, ${t.fg}22)`}} />
                <div className="mt-3 flex items-center justify-between"><div className="text-sm">{pr.title}</div><div className="text-xs mono" style={{color: t.accent}}>{pr.year}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {!!p.projects.length && <div className="p-8 md:p-16 border-t" style={{borderColor: t.fg+'15'}}>
        <div className="flex items-end justify-between mb-8"><div className="text-xs mono tracking-widest" style={{color: t.accent}}>// work</div><div className="text-sm opacity-60">{p.projects.length} projects</div></div>
        <div className="grid md:grid-cols-3 gap-5">
          {p.projects.map(pr => (
            <a key={pr.id} href={pr.link || '#'} target="_blank" rel="noreferrer" className="group">
              <div className="aspect-[4/5] rounded-2xl bg-cover bg-center relative overflow-hidden" style={{backgroundImage: pr.cover?`url(${pr.cover})`:`linear-gradient(135deg, ${t.accent}, ${t.fg}22)`}}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-xs mono opacity-80" style={{color: t.accent}}>{pr.year}</div>
                  <div className="text-xl font-semibold">{pr.title}</div>
                  <div className="text-xs opacity-80 mt-1">{pr.role}</div>
                </div>
                <ArrowUpRight className="absolute top-4 right-4 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>}

      {!!p.skills.length && <div className="p-8 md:p-16 border-t" style={{borderColor: t.fg+'15'}}><div className="text-xs mono tracking-widest mb-4" style={{color: t.accent}}>// skills</div><div className="flex flex-wrap gap-2">{p.skills.map(s => <span key={s} className="text-xs px-3 py-1.5 rounded-full" style={{background: t.fg+'08', border: `1px solid ${t.accent}55`}}>{s}</span>)}</div></div>}
      {!!p.experience.length && <div className="p-8 md:p-16 border-t" style={{borderColor: t.fg+'15'}}><div className="text-xs mono tracking-widest mb-6" style={{color: t.accent}}>// journey</div><Timeline items={p.experience} t={t} /></div>}
      <Footer p={p} t={t} />
    </div>
  );
}

/* -------- EXECUTIVE -------- */
function ExecutiveTheme({ p, t }) {
  return (
    <div style={{ background: t.bg, color: t.fg, fontFamily: "'Fraunces', serif" }} className="overflow-hidden">
      <div className="p-10 md:p-16 text-center border-b" style={{borderColor: t.fg+'20'}}>
        <div className="text-[10px] uppercase tracking-[0.4em] opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>Established 2025</div>
        <h1 className="mt-4 text-5xl md:text-7xl font-semibold">{p.profile.name}</h1>
        <div className="mt-3 text-base italic opacity-80">{p.profile.title}</div>
        <div className="mt-6 flex items-center justify-center gap-6 text-xs opacity-70" style={{fontFamily: 'Inter, sans-serif'}}>
          {p.profile.location && <span className="inline-flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {p.profile.location}</span>}
          {p.profile.email && <span className="inline-flex items-center gap-1.5"><Mail className="w-3 h-3" /> {p.profile.email}</span>}
        </div>
      </div>

      {p.profile.bio && <div className="p-10 md:p-16"><div className="max-w-3xl mx-auto text-center text-lg leading-relaxed opacity-90" style={{fontFamily: 'Inter, sans-serif'}}>{p.profile.bio}</div></div>}

      {!!p.experience.length && <div className="p-10 md:p-16 border-t" style={{borderColor: t.fg+'20'}}>
        <div className="text-xs uppercase tracking-[0.3em] text-center opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>Professional Experience</div>
        <div className="max-w-3xl mx-auto mt-8 divide-y" style={{borderColor: t.fg+'20'}}>
          {p.experience.map(e => (
            <div key={e.id} className="grid grid-cols-[100px_1fr] gap-6 py-5">
              <div className="text-xs opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>{e.start} — {e.end}</div>
              <div><div className="font-semibold">{e.role}</div><div className="text-sm italic opacity-80">{e.company}</div><div className="text-sm mt-1 opacity-80" style={{fontFamily: 'Inter, sans-serif'}}>{e.summary}</div></div>
            </div>
          ))}
        </div>
      </div>}

      {!!p.projects.length && <div className="p-10 md:p-16 border-t" style={{borderColor: t.fg+'20'}}>
        <div className="text-xs uppercase tracking-[0.3em] text-center opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>Selected Engagements</div>
        <div className="max-w-4xl mx-auto mt-8 grid md:grid-cols-2 gap-6">
          {p.projects.map(pr => (
            <div key={pr.id} className="p-6 rounded-lg border" style={{borderColor: t.fg+'20'}}>
              <div className="text-xs opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>{pr.year}</div>
              <div className="text-xl mt-1 font-semibold">{pr.title}</div>
              <div className="text-sm italic opacity-80">{pr.role}</div>
              <div className="mt-2 text-sm opacity-90" style={{fontFamily: 'Inter, sans-serif'}}>{pr.description}</div>
            </div>
          ))}
        </div>
      </div>}

      {!!p.skills.length && <div className="p-10 md:p-16 border-t text-center" style={{borderColor: t.fg+'20'}}><div className="text-xs uppercase tracking-[0.3em] opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>Areas of Expertise</div><div className="mt-4 max-w-2xl mx-auto text-lg" style={{fontFamily: 'Inter, sans-serif'}}>{p.skills.join(' · ')}</div></div>}
      {!!p.education.length && <div className="p-10 md:p-16 border-t text-center" style={{borderColor: t.fg+'20'}}><div className="text-xs uppercase tracking-[0.3em] opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>Education</div>{p.education.map(e => <div key={e.id} className="mt-3"><div className="font-semibold">{e.school}</div><div className="text-sm italic opacity-80">{e.degree} · {e.start}–{e.end}</div></div>)}</div>}
      <Footer p={p} t={t} />
    </div>
  );
}

/* Shared helpers */
function Section({ title, children, t }) {
  return (
    <section className="mt-14">
      <div className="text-xs uppercase tracking-[0.3em] opacity-60 mb-4">{title}</div>
      {children}
    </section>
  );
}

function Timeline({ items, t }) {
  return (
    <div className="relative pl-5">
      <div className="absolute left-1 top-1 bottom-1 w-px" style={{background: t.fg+'22'}} />
      {items.map(e => (
        <div key={e.id} className="relative pb-6">
          <span className="absolute -left-[17px] top-1.5 w-2.5 h-2.5 rounded-full" style={{background: t.accent}} />
          <div className="text-xs opacity-60" style={{fontFamily: 'Inter, sans-serif'}}>{e.start} — {e.end}</div>
          <div className="font-semibold">{e.role} <span className="opacity-60 font-normal">at {e.company}</span></div>
          <div className="text-sm opacity-80 mt-1" style={{fontFamily: 'Inter, sans-serif'}}>{e.summary}</div>
        </div>
      ))}
    </div>
  );
}

function Footer({ p, t, editorial }) {
  return (
    <div className="p-8 md:p-14 border-t flex flex-col md:flex-row items-start md:items-center justify-between gap-4" style={{borderColor: t.fg+'15', fontFamily: 'Inter, sans-serif'}}>
      <div>
        <div className="text-xs opacity-60">Let’s make something together.</div>
        {p.profile.email && <a href={`mailto:${p.profile.email}`} className="block mt-1 text-xl" style={{color: t.accent}}>{p.profile.email} →</a>}
      </div>
      <div className="flex items-center gap-3 flex-wrap">
        {p.links.map(l => { const I = iconFor(l.label); return (
          <a key={l.id} href={l.url || '#'} target="_blank" rel="noreferrer" className="text-xs inline-flex items-center gap-1.5 opacity-70 hover:opacity-100"><I className="w-3.5 h-3.5" /> {l.label}</a>
        ); })}
      </div>
    </div>
  );
}
