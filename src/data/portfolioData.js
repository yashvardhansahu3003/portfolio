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
    github: 'https://github.com/yourusername',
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
export const projectCategories = ['All', 'Full-Stack', 'Frontend', 'Tools/APIs'];

// ----------------------------------------------------------------------------
// 4. PROJECTS SHOWCASE (9 DEDICATED SLOTS)
//    -> Fill in your 9 projects below.
//    -> `thumbnail`: Paste an image URL or path (e.g., '/images/project-01.png').
//                    Leave as '' to display the icy frosted-glass placeholder.
//    -> `category`: Choose one of 'Full-Stack', 'Frontend', or 'Tools/APIs'.
// ----------------------------------------------------------------------------
export const projectsData = [
  {
    id: 'project-01',
    slot: '01',
    title: 'Project 01',
    category: 'Full-Stack',
    description:
      'Placeholder description for your first full-stack application. Summarize the problem solved and core architecture in two concise lines.',
    thumbnail: '',
    techStack: ['React', 'Node.js', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-01',
  },
  {
    id: 'project-02',
    slot: '02',
    title: 'Project 02',
    category: 'Frontend',
    description:
      'Placeholder description for a crisp frontend interface or design system. Highlight responsiveness, state handling, and user experience.',
    thumbnail: '',
    techStack: ['React', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-02',
  },
  {
    id: 'project-03',
    slot: '03',
    title: 'Project 03',
    category: 'Tools/APIs',
    description:
      'Placeholder description for a developer CLI, automation tool, or REST/GraphQL API service built for speed and reliability.',
    thumbnail: '',
    techStack: ['Node.js', 'Express', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-03',
  },
  {
    id: 'project-04',
    slot: '04',
    title: 'Project 04',
    category: 'Full-Stack',
    description:
      'Placeholder description for an end-to-end web platform featuring authentication, real-time updates, and persistent cloud storage.',
    thumbnail: '',
    techStack: ['React', 'TypeScript', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-04',
  },
  {
    id: 'project-05',
    slot: '05',
    title: 'Project 05',
    category: 'Frontend',
    description:
      'Placeholder description for an interactive dashboard or data visualization app crafted with clean typography and smooth transitions.',
    thumbnail: '',
    techStack: ['React', 'Tailwind CSS', 'Chart.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-05',
  },
  {
    id: 'project-06',
    slot: '06',
    title: 'Project 06',
    category: 'Tools/APIs',
    description:
      'Placeholder description for a utility package, scraper, or microservice exposing well-documented endpoints and automated tests.',
    thumbnail: '',
    techStack: ['Node.js', 'Redis', 'Docker'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-06',
  },
  {
    id: 'project-07',
    slot: '07',
    title: 'Project 07',
    category: 'Full-Stack',
    description:
      'Placeholder description for a collaborative SaaS or e-commerce prototype with role-based access control and payment workflows.',
    thumbnail: '',
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-07',
  },
  {
    id: 'project-08',
    slot: '08',
    title: 'Project 08',
    category: 'Frontend',
    description:
      'Placeholder description for a portfolio, landing page, or creative web experience emphasizing accessibility and fast Core Web Vitals.',
    thumbnail: '',
    techStack: ['React', 'Tailwind CSS', 'Leaflet'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-08',
  },
  {
    id: 'project-09',
    slot: '09',
    title: 'Project 09',
    category: 'Tools/APIs',
    description:
      'Placeholder description for a productivity tool, webhook processor, or open-source helper library designed for developer ergonomics.',
    thumbnail: '',
    techStack: ['JavaScript', 'Node.js', 'REST API'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/yourusername/project-09',
  },
];

// ----------------------------------------------------------------------------
// 5. CERTIFICATES & ACHIEVEMENTS GALLERY (6 DEDICATED SLOTS)
//    -> Fill in your 6 certificates or achievements below.
//    -> `image`: Paste a badge/certificate image path (e.g., '/certs/cert-01.png').
//                Leave as '' to show a crisp frosted crest placeholder.
//    -> `verifyUrl`: Paste the official credential verification URL.
// ----------------------------------------------------------------------------
export const certificatesData = [
  {
    id: 'cert-01',
    slot: '01',
    title: 'Certificate 01',
    issuer: 'Issuing Organization 01',
    date: 'Month YYYY',
    credentialId: 'CRED-0001-XXXX',
    image: '',
    verifyUrl: 'https://example.com/verify/cert-01',
  },
  {
    id: 'cert-02',
    slot: '02',
    title: 'Certificate 02',
    issuer: 'Issuing Organization 02',
    date: 'Month YYYY',
    credentialId: 'CRED-0002-XXXX',
    image: '',
    verifyUrl: 'https://example.com/verify/cert-02',
  },
  {
    id: 'cert-03',
    slot: '03',
    title: 'Certificate 03',
    issuer: 'Issuing Organization 03',
    date: 'Month YYYY',
    credentialId: 'CRED-0003-XXXX',
    image: '',
    verifyUrl: 'https://example.com/verify/cert-03',
  },
  {
    id: 'cert-04',
    slot: '04',
    title: 'Certificate 04',
    issuer: 'Issuing Organization 04',
    date: 'Month YYYY',
    credentialId: 'CRED-0004-XXXX',
    image: '',
    verifyUrl: 'https://example.com/verify/cert-04',
  },
  {
    id: 'cert-05',
    slot: '05',
    title: 'Certificate 05',
    issuer: 'Issuing Organization 05',
    date: 'Month YYYY',
    credentialId: 'CRED-0005-XXXX',
    image: '',
    verifyUrl: 'https://example.com/verify/cert-05',
  },
  {
    id: 'cert-06',
    slot: '06',
    title: 'Certificate 06',
    issuer: 'Issuing Organization 06',
    date: 'Month YYYY',
    credentialId: 'CRED-0006-XXXX',
    image: '',
    verifyUrl: 'https://example.com/verify/cert-06',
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
