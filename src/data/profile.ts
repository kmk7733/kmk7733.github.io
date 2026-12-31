// Everything about "me" that appears across the site. Edit freely.
export const profile = {
  name: 'Minkyung Kim',
  tagline: 'Roboticist working on safe, learning-enabled autonomy.',
  roles: ['Ph.D. candidate, UIUC'],
  email: 'mk58@illinois.edu',
  links: [
    { label: 'Email', href: 'mailto:mk58@illinois.edu' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=y6bf1pQAAAAJ' },
    { label: 'GitHub', href: 'https://github.com/kmk7733' },
  ],
};

export const education: { when: string; degree: string; school: string; note?: string }[] = [
  { when: '2021 – 2027', degree: 'Ph.D., Mechanical Science and Engineering', school: 'University of Illinois Urbana-Champaign', note: 'expected' },
  { when: '2024', degree: 'M.S., Mechanical Engineering', school: 'University of Illinois Urbana-Champaign' },
  { when: '2015 – 2020', degree: 'B.S., Mechanical Engineering', school: 'KAIST', note: 'Magna Cum Laude' },
];

export const tagLabels: Record<string, string> = {
  robots: 'Robots',
  research: 'Research',
  career: 'Career',
  hobby: 'Hobby',
  life: 'Life',
};

// Short dated updates for the home page. Newest first.
export const news: { date: string; text: string; href?: string }[] = [
  { date: '2026.12', text: 'Our paper DeSimplex, a runtime assurance architecture for learning-enabled autonomy, is now on arXiv (co-first author).', href: 'https://arxiv.org/abs/2612.47515' },
  { date: '2026.10', text: 'Kestrel Robotics was named one of 7 finalists (from 100+ teams) at the Grainger Engineering Tech Startup Challenge (GETSC).' },
  { date: '2026.06', text: 'Presented MUSE at ICRA 2026 in Vienna, with IEEE RAS travel support.' },
];
