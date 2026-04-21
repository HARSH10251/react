// Mock data for Folio — portfolio website builder

export const THEMES = [
  { id: 'minimal', name: 'Minimalist', tagline: 'Quiet confidence. Generous whitespace.', accent: '#D4AF7A', bg: '#FAF8F3', fg: '#17140F', font: 'Inter', vibe: 'Clean · Editorial · Typographic' },
  { id: 'editorial', name: 'Editorial', tagline: 'Magazine-grade drama for your work.', accent: '#C8A26A', bg: '#111110', fg: '#F3ECDD', font: 'Playfair Display', vibe: 'Bold · Literary · Serif' },
  { id: 'creative', name: 'Creative', tagline: 'Neon whispers in a dark room.', accent: '#E9C77B', bg: '#0B0B10', fg: '#EDEBE6', font: 'Inter', vibe: 'Asymmetric · Dark · Expressive' },
  { id: 'executive', name: 'Executive', tagline: 'Structured. Trusted. Deliberate.', accent: '#8C6B3F', bg: '#F4F1EA', fg: '#1B1915', font: 'Fraunces', vibe: 'Corporate · Symmetric · Refined' },
];

export const FONT_PAIRS = [
  { id: 'editorial', name: 'Editorial', heading: 'Playfair Display', body: 'Inter', sample: 'Ag' },
  { id: 'modern', name: 'Modern Sans', heading: 'Inter', body: 'Inter', sample: 'Aa' },
  { id: 'serif', name: 'Literary Serif', heading: 'Fraunces', body: 'Inter', sample: 'Aa' },
  { id: 'mono', name: 'Technical', heading: 'JetBrains Mono', body: 'Inter', sample: '{ }' },
];

export const ACCENT_PRESETS = [
  '#D4AF7A', '#C8A26A', '#E9C77B', '#8C6B3F',
  '#E07856', '#5B8A72', '#4E6A8D', '#8D5B85',
  '#B8A99A', '#2B2A29',
];

export const DENSITIES = [
  { id: 'compact', name: 'Compact', scale: 0.88 },
  { id: 'cozy', name: 'Cozy', scale: 1 },
  { id: 'spacious', name: 'Spacious', scale: 1.15 },
];

export const DEFAULT_PORTFOLIO = {
  slug: '',
  themeId: 'editorial',
  profile: {
    name: 'Ava Sinclair',
    title: 'Product Designer & Art Director',
    location: 'Brooklyn, NY',
    tagline: 'Designing calm interfaces for loud ideas.',
    bio: 'I partner with founders and creative teams to ship interfaces that feel inevitable. Ten years building identity systems, product surfaces, and editorial experiences for brands in culture, finance, and hospitality.',
    email: 'hello@avasinclair.studio',
    avatar: '',
    pronouns: 'she/her',
    available: true,
  },
  projects: [
    { id: 'p1', title: 'Aether Banking', role: 'Lead Product Designer', year: '2024', cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1400&auto=format&fit=crop', description: 'Redesigned a neobank from vault to checkout, lifting activation by 38% and cutting support tickets in half.', tags: ['Fintech', 'iOS', 'Design System'], link: 'https://example.com', repo: '' },
    { id: 'p2', title: 'Maison Lune', role: 'Art Director', year: '2023', cover: 'https://images.unsplash.com/photo-1529429617124-95b109e86bb8?w=1400&auto=format&fit=crop', description: 'Identity and editorial system for a Parisian hospitality group spanning three boutique hotels.', tags: ['Brand', 'Editorial', 'Print'], link: 'https://example.com', repo: '' },
    { id: 'p3', title: 'Field Notes OS', role: 'Founding Designer', year: '2023', cover: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1400&auto=format&fit=crop', description: 'A markdown-native notebook for researchers. Shipped v1 in 11 weeks; 12k paying users in year one.', tags: ['SaaS', 'Productivity', 'Web'], link: 'https://example.com', repo: 'https://github.com/example/field-notes' },
  ],
  skills: ['Product Design', 'Design Systems', 'Figma', 'Prototyping', 'Art Direction', 'Typography', 'Brand Strategy', 'User Research', 'Webflow', 'Framer', 'Motion', 'Creative Direction'],
  experience: [
    { id: 'e1', company: 'Atelier Nine', role: 'Design Director', start: '2022', end: 'Present', summary: 'Lead a team of seven designers across product, brand, and motion for Series B+ clients.' },
    { id: 'e2', company: 'North Studio', role: 'Senior Product Designer', start: '2019', end: '2022', summary: 'Shipped flagship apps for hospitality, fintech, and media. Hired and mentored three designers.' },
    { id: 'e3', company: 'Independent', role: 'Freelance Designer', start: '2016', end: '2019', summary: 'Brand identities and product work for early-stage founders across NY and London.' },
  ],
  education: [{ id: 'ed1', school: 'Rhode Island School of Design', degree: 'BFA, Graphic Design', start: '2012', end: '2016' }],
  links: [
    { id: 'l1', label: 'LinkedIn', url: 'https://linkedin.com/in/ava' },
    { id: 'l2', label: 'GitHub', url: 'https://github.com/ava' },
    { id: 'l3', label: 'Dribbble', url: 'https://dribbble.com/ava' },
    { id: 'l4', label: 'Twitter', url: 'https://twitter.com/ava' },
  ],
  meta: { seoTitle: 'Ava Sinclair — Product Designer & Art Director', seoDescription: 'Portfolio of Ava Sinclair, a Brooklyn-based product designer and art director.' },
  sectionOrder: ['profile', 'projects', 'skills', 'experience', 'education', 'links'],
  sectionVisibility: { profile: true, projects: true, skills: true, experience: true, education: true, links: true },
  customize: {
    accent: null,        // overrides theme accent
    fontPairId: null,    // overrides theme font
    density: 'cozy',     // compact | cozy | spacious
    showAvailable: true,
    roundedCorners: 'md',// sm | md | lg
  },
  published: false,
};

export const SAMPLE_PUBLISHED = [
  { slug: 'ava-sinclair-ab12', name: 'Ava Sinclair', role: 'Product Designer', views: 1240 },
  { slug: 'kai-morimoto-9f3c', name: 'Kai Morimoto', role: 'Software Engineer', views: 318 },
];

export const AI_MOCK_RESPONSES = {
  bio: 'I design quiet interfaces for loud ideas — partnering with ambitious teams to turn complex problems into products people actually love to use. A decade of work across fintech, hospitality, and culture has taught me that the best design feels inevitable.',
  project: (title) => `A focused effort on ${title}: reframed the core user journey, shipped a refreshed system, and measured outcomes against activation and retention.`,
  skills: ['Prototyping', 'Design Systems', 'Motion', 'Brand Identity', 'Research'],
  seo: (name, title) => `${name} — ${title}. Selected work, experience, and writing. Available for new projects.`,
};
