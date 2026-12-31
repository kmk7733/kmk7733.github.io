// Publications, newest first within each group.
// Authors: write "M. Kim" for yourself (bolded automatically); add * for equal contribution.
export type Pub = {
  title: string;
  authors: string[];
  venue: string;
  tag: string; // short label, e.g. "ICRA 2026"
  year: number; // used for sorting
  note?: string; // e.g. "Oral", "2nd Prize"
  links?: { label: string; href: string }[];
  selected?: boolean; // show on the home page
};

export const me = 'M. Kim';

// Submitted and public on arXiv. The venue is left unnamed on purpose while it is under
// double-anonymous review; switch to the journal name once it is accepted.
export const preprints: Pub[] = [
  {
    title: 'DeSimplex: Uncertainty-Aware Runtime Assurance Architecture for Learning-Enabled Autonomy',
    authors: ['R. Tao*', 'M. Kim*', 'X. Zeng', 'K. Ogawa', 'H. Che', 'S. Wang', 'X. Wang', 'N. Hovakimyan'],
    venue: 'arXiv preprint arXiv:2612.47515, 2026',
    tag: 'Under review',
    year: 2026,
    note: 'Co-first author',
    links: [
      { label: 'PDF', href: 'https://arxiv.org/pdf/2612.47515' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2612.47515' },
    ],
    selected: true,
  },
];

export const journals: Pub[] = [
  {
    title: 'DiffTune: Auto-Tuning through Auto-Differentiation',
    authors: ['S. Cheng', 'M. Kim*', 'L. Song*', 'C. Yang', 'Y. Jin', 'S. Wang', 'N. Hovakimyan'],
    venue: 'IEEE Transactions on Robotics (T-RO), 2024',
    tag: 'T-RO 2024',
    year: 2024,
    links: [
      { label: 'PDF', href: 'https://arxiv.org/pdf/2209.10021.pdf' },
      { label: 'Video', href: 'https://www.youtube.com/watch?v=g42UxcIHUdg' },
    ],
    selected: true,
  },
];

export const conferences: Pub[] = [
  {
    title: 'Mode-Switching Model Predictive Control for Audio-Visual Aerial Target Tracking',
    authors: ['M. Jang', 'M. Kim', 'N. Hovakimyan'],
    venue: 'AIAA SciTech Forum, 2027 (to appear)',
    tag: 'SciTech 2027',
    year: 2027,
  },
  {
    title: 'MUSE: Multimodal Uncertainty Quantification of State Estimation',
    authors: ['M. Kim*', 'H. Che*', 'B. Chandaka', 'C. Yang', 'S. Cheng', 'X. Wang', 'N. Hovakimyan', 'S. Wang'],
    venue: 'IEEE International Conference on Robotics and Automation (ICRA), 2026',
    tag: 'ICRA 2026',
    year: 2026,
    selected: true,
  },
  {
    title: 'Moving Horizon Estimation for Quadrotors: An L1 Adaptive Optimizer Approach',
    authors: ['N. Thinh', 'M. Kim', 'S. Banik', 'J. Kim', 'N. Hovakimyan'],
    venue: 'AIAA SciTech Forum, 2026',
    tag: 'SciTech 2026',
    year: 2026,
  },
  {
    title: 'Autotuning the Unified Control and Generalized Control Allocation for VTOL Vehicles Using DiffTune',
    authors: ['M. Kim', 'S. Cheng', 'N. Hovakimyan'],
    venue: 'AIAA SciTech Forum, 2025',
    tag: 'SciTech 2025',
    year: 2025,
    selected: true,
  },
  {
    title: 'DiffTune+: Hyperparameter-Free Auto-Tuning using Auto-Differentiation',
    authors: ['S. Cheng', 'L. Song', 'M. Kim', 'S. Wang', 'N. Hovakimyan'],
    venue: 'Learning for Dynamics and Control Conference (L4DC), PMLR, 2023',
    tag: 'L4DC 2023',
    year: 2023,
    note: 'Oral · 9.5% acceptance',
    links: [{ label: 'PDF', href: 'https://proceedings.mlr.press/v211/cheng23b/cheng23b.pdf' }],
  },
  {
    title: 'AVEC: Power Assist Vehicle Enriching Communication Using Intuitive Interface',
    authors: ['J. Kim*', 'M. Kim*', 'H. Lee*', 'K. Kim*', 'J. Moon*'],
    venue: 'ACM/IEEE International Conference on Human-Robot Interaction (HRI), Student Design Competition, 2019',
    tag: 'HRI 2019',
    year: 2019,
    note: '2nd Prize',
    links: [{ label: 'Paper', href: 'https://ieeexplore.ieee.org/document/8673276' }],
  },
  {
    title: 'A Contextual Inquiry of AVEC: Power Assist Wheelchair Enhancing Communication',
    authors: ['K. Kim*', 'M. Kim*', 'H. Lee*', 'J. Kim*', 'J. Moon*'],
    venue: 'ACM/IEEE International Conference on Human-Robot Interaction (HRI), Late-Breaking Report, 2019',
    tag: 'HRI 2019',
    year: 2019,
    links: [{ label: 'Paper', href: 'https://ieeexplore.ieee.org/document/8673238' }],
  },
];

export const workshops: Pub[] = [
  {
    title: 'An Auto-Tuning Framework for Controllers using Auto-Differentiation',
    authors: ['S. Cheng', 'M. Kim*', 'L. Song*', 'Z. Wu', 'S. Wang', 'N. Hovakimyan'],
    venue: 'CoRL Workshop on Learning to Adapt and Improve in the Real World (RoboAdapt), 2022',
    tag: 'CoRL-W 2022',
    year: 2022,
  },
];

export const patents: { title: string; detail: string }[] = [
  {
    title: 'Power-Assisted Wheelchair Platform',
    detail: 'Korean Patent No. 10-2374698, 2022 (NAVER LABS Corp.)',
  },
  {
    title: 'Power Assisted Wheelchair Platform and Driving Method for the Power Assisted Wheelchair Platform',
    detail: 'Korean Patent No. 10-2279500, 2021 (NAVER LABS Corp.)',
  },
];

// Peer review, newest first.
export const reviewing: { tag: string; venue: string }[] = [
  { tag: 'ICRA 2027', venue: 'IEEE International Conference on Robotics and Automation' },
  { tag: 'MECC 2026', venue: 'IFAC Modeling, Estimation and Control Conference' },
];
