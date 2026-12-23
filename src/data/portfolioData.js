/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Edit this single file to update your entire portfolio without touching any
 * UI components. Every section pulls directly from the exports below.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. HERO & PROFILE DETAILS
//    -> Paste your Name, Title, short 2-line bio, and social/resume links here.
// ----------------------------------------------------------------------------
export const profileData = {
  name: 'YASHVARDHAN SAHU',
  brandTag: 'YASHVRRDHAN', // Short handle shown in the top navbar
  role: 'DATA ANALYST',
  bioLine1:
    'Simple interfaces, solid code—built to get the job done without bloat.',
  bioLine2:
    'I build clean, straightforward web applications focused on speed, clarity, and getting the job done. I prefer simple interfaces and solid, maintainable architecture over bloated features so users can finish what they came to do without friction.',
  
  email: 'yashvardhansahupersonal@gmail.com',
  links: {
    resume: '/resume.pdf', // Place your resume.pdf inside the /public folder, or paste an external link
    github: 'https://github.com/yashvardhansahu3003',
    linkedin: 'https://www.linkedin.com/in/yashvarrdhansahu/',
    contact: 'mailto:yashvardhansahupersonal@gmail.com',
  },
};

// ----------------------------------------------------------------------------
// 2. CURRENT OPERATING BASE (LIVE MAP SECTION)
//    -> Update your city, coordinates [latitude, longitude], timezone, and status.
//    -> Default coordinates point to Hyderabad, Telangana, India.
// ----------------------------------------------------------------------------
export const operatingBaseData = {
  city: 'Hyderabad',
  region: 'Telangana, India',
  coordinates: [17.385, 78.4867], // [Latitude, Longitude]
  indiaOverviewCenter: [21.5, 79.0], // Keeps India centered on the wider overview zoom
  timezoneLabel: 'IST (UTC+05:30)',
  ianaTimezone: 'Asia/Kolkata',
  availability: 'Available for Full-Time & Freelance Roles',
  isAvailable: true,
  baseLabel: 'Operating Base // Active Node',
};

// ----------------------------------------------------------------------------
// 3. PROJECT CATEGORIES (FILTER TABS)
//    -> Keep these matching the `category` values used in `projectsData` below.
// ----------------------------------------------------------------------------
export const projectCategories = ['All', 'Analytics', 'AI / ML', 'Pipelines'];

// ----------------------------------------------------------------------------
// 4. PROJECTS SHOWCASE (9 DEDICATED SLOTS)
//    -> Fill in your 9 projects below.
//    -> `thumbnail`: Paste an image URL or path (e.g., '/images/project-01.png').
//                    Leave as '' to show a partial live preview of `liveUrl`
//                    (with the icy frosted-glass placeholder behind it).
//    -> `category`: Choose one of 'Analytics', 'AI / ML', or 'Pipelines'.
//    -> `bulbColor`: Minimal Christmas tree bulb hover glow
//                    ('red' | 'gold' | 'green' | 'blue').
// ----------------------------------------------------------------------------
export const projectsData = [
  {
    id: 'project-01',
    slot: '01',
    title: 'AgriPrice Monitor',
    category: 'Analytics',
    bulbColor: 'red',
    description:
      'Indian mandi commodity price pipeline with rolling Z-score/IQR spike detection and quarterly seasonality views.',
    thumbnail: '',
    techStack: ['Python', 'SQLite', 'Pandas', 'Plotly'],
    liveUrl: 'https://agriprice.dihh.in',
    githubUrl:
      'https://github.com/yashvardhansahu3003/AgriPrice-Commodity-Volatility-Monitor',
  },
  {
    id: 'project-02',
    slot: '02',
    title: 'ShopPulse A/B Audit',
    category: 'Analytics',
    bulbColor: 'gold',
    description:
      'End-to-end A/B experimentation audit across 298K checkout sessions diagnosing telemetry bias and funnel lift.',
    thumbnail: '',
    techStack: ['Python', 'SQL', 'Pandas', 'A/B Testing'],
    liveUrl: 'https://shoppulse.dihh.in',
    githubUrl:
      'https://github.com/yashvardhansahu3003/shoppulse-ab-experiment-audit',
  },
  {
    id: 'project-03',
    slot: '03',
    title: 'Olist SLA Analytics',
    category: 'Analytics',
    bulbColor: 'green',
    description:
      'Marketplace logistics SLA and revenue-leakage analysis with PostgreSQL pipelines, SciPy tests, and BI KPIs.',
    thumbnail: '',
    techStack: ['Python', 'PostgreSQL', 'SciPy', 'Tableau'],
    liveUrl: 'https://olist.dihh.in',
    githubUrl:
      'https://github.com/yashvardhansahu3003/olist-sla-revenue-leakage',
  },
  {
    id: 'project-04',
    slot: '04',
    title: 'CredShield Risk Scorer',
    category: 'AI / ML',
    bulbColor: 'blue',
    description:
      'Leak-free credit default scorer on 150K borrowers using LightGBM, loss-calibrated thresholds, and SHAP.',
    thumbnail: '',
    techStack: ['LightGBM', 'Scikit-learn', 'SHAP', 'FastAPI'],
    liveUrl: 'https://credshield.dihh.in',
    githubUrl: 'https://github.com/yashvardhansahu3003/CredShield',
  },
  {
    id: 'project-05',
    slot: '05',
    title: 'ReceiptGuard OCR',
    category: 'AI / ML',
    bulbColor: 'red',
    description:
      'OpenCV document restoration and CPU OCR pipeline with calibrated Scikit-learn triage into validated JSON.',
    thumbnail: '',
    techStack: ['OpenCV', 'RapidOCR', 'Scikit-learn', 'Docker'],
    liveUrl: 'https://receiptguard.dihh.in/',
    githubUrl:
      'https://github.com/yashvardhansahu3003/ReceiptGuard-OCR-Triage-Pipeline',
  },
  {
    id: 'project-06',
    slot: '06',
    title: 'DocuLens Hybrid RAG',
    category: 'AI / ML',
    bulbColor: 'gold',
    description:
      'Hybrid PDF RAG engine combining FAISS dense search, BM25, RRF fusion, reranking, and inline citations.',
    thumbnail: '',
    techStack: ['FAISS', 'BM25', 'Cross-Encoder', 'Docker'],
    liveUrl: 'https://doculens.dihh.in',
    githubUrl:
      'https://github.com/yashvardhansahu3003/DocuLens-Hybrid-RAG-Engine-',
  },
  {
    id: 'project-07',
    slot: '07',
    title: 'TalentFlow Comp Study',
    category: 'Analytics',
    bulbColor: 'green',
    description:
      'Global engineering compensation study across 68K surveys with PPP/FX normalization and salary-band modeling.',
    thumbnail: '',
    techStack: ['Python', 'SQLite', 'Random Forest', 'Stats'],
    liveUrl: 'https://talentflow.dihh.in',
    githubUrl: 'https://github.com/yashvardhansahu3003/talentflow',
  },
  {
    id: 'project-08',
    slot: '08',
    title: 'AirWatch AQI Forecaster',
    category: 'Pipelines',
    bulbColor: 'blue',
    description:
      'Live AQI ETL and 24-hour PM2.5 spike forecaster monitoring 12 Indian cities with anomaly detection alerts.',
    thumbnail: '',
    techStack: ['Python', 'PostgreSQL', 'Open-Meteo', 'Docker'],
    liveUrl: 'https://airwatch-aqi.dihh.in',
    githubUrl:
      'https://github.com/yashvardhansahu3003/airwatch-aqi-forecaster',
  },
  {
    id: 'project-09',
    slot: '09',
    title: 'FinOps Client Reporting',
    category: 'Pipelines',
    bulbColor: 'red',
    description:
      'Automated daily market ingestion, SQL validation, and multi-asset client portfolio reporting pipeline.',
    thumbnail: '',
    techStack: ['Python', 'SQL', 'Power Query', 'Excel'],
    liveUrl: 'https://finops.dihh.in',
    githubUrl:
      'https://github.com/yashvardhansahu3003/FinOps-Automated-Market-Client-Reporting-Pipeline-',
  },
];

// ----------------------------------------------------------------------------
// 5. CERTIFICATES & ACHIEVEMENTS GALLERY (3 CERTIFICATES)
//    -> Add, edit, or reorder your certificates below.
//    -> `image`: Image path inside /public (e.g., '/certs/cert-01.jpg').
// ----------------------------------------------------------------------------
export const certificatesData = [
  {
    id: 'cert-01',
    slot: '01',
    title: 'ISDC 2018 Formal Scientific Poster Invitation',
    issuer: 'National Space Society (NSS)',
    date: 'March 2018',
    detail:
      'Qualifying participant invited to present a Formal Scientific Poster at ISDC 2018 (May 24–27, 2018, Los Angeles, CA) for the NSS / NASA Ames Space Settlement Contest.',
    signatories:
      'John C. Mankins (ISDC 2018 Chair) · Mark Hopkins (Chair, NSS Executive Committee)',
    image: '/certs/nss-isdc-2018-invitation.jpg',
  },
  {
    id: 'cert-02',
    slot: '02',
    title: 'ISDC 2018 — Student Certificate of Participation',
    issuer: 'National Space Society (NSS)',
    date: 'May 2018',
    detail:
      'Participated at the International Space Development Conference 2018 (May 24–27, 2018, Los Angeles, CA) representing India — Sri Chaitanya Techno School.',
    signatories:
      'Lynne F. Zielinski (VP of Public Affairs) · Mark M. Hopkins (Executive Committee Chair)',
    image: '/certs/isdc-2018-participation.jpg',
  },
  {
    id: 'cert-03',
    slot: '03',
    title: '2018 Space Settlement Design Contest',
    issuer: 'NASA Ames Research Center',
    date: '2018',
    detail:
      'Participant recognition in the 2018 Space Settlement Design Contest, sponsored by NASA Ames Research Center.',
    signatories: 'Dr. Ruth Globus, Ph.D. (NASA Ames Research Center)',
    image: '/certs/nasa-ames-ssdc-2018.jpg',
  },
];

// ----------------------------------------------------------------------------
// 6. MINIMAL TECH STACK (DATA ANALYST & AI/ML ROLES)
//    -> Add, remove, or reorder tools in each minimal group below.
// ----------------------------------------------------------------------------
export const techStackData = [
  {
    id: 'data-analytics',
    title: 'Data Analysis & BI',
    icon: 'analytics',
    items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Power BI'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    icon: 'ml',
    items: ['Scikit-Learn', 'PyTorch', 'TensorFlow', 'Hugging Face', 'LangChain'],
  },
  {
    id: 'data-ops',
    title: 'Data & Deployment',
    icon: 'database',
    items: ['PostgreSQL', 'Tableau', 'Jupyter', 'FastAPI', 'Git'],
  },
];

// ----------------------------------------------------------------------------
// 7. FOOTER CONFIGURATION
// ----------------------------------------------------------------------------
export const footerData = {
  quickLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'Tech Stack', href: '#tech-stack' },
    { label: 'Operating Base', href: '#operating-base' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certificates', href: '#certificates' },
  ],
};
