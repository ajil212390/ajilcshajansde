export const PROFILE = {
  fullName: 'Ajil C Shajan',
  shortName: 'Ajil',
  heroBgUrl: '/hero-bg.jpg',
  role: 'Jr. Software Consultant & Full-Stack Developer',
  location: 'Thrissur, Kerala',
  phone: '+91 80789 23590',
  email: 'ajilshajan23@gmail.com',
  githubUrl: 'https://github.com/ajil212390',
  githubHandle: 'github.com/ajil212390',
  linkedinUrl: 'https://www.linkedin.com/in/ajil-c-shajan-5a85532ab',
  linkedinHandle: 'ajil-c-shajan-5a85532ab',
  rotatingRoles: [
    'FULL-STACK & MOBILE DEVELOPER',
    'ERP & ACCOUNTING ARCHITECT',
    'FLUTTER & DJANGO REST ENGINEER',
    'AI, COMPUTER VISION & IOT BUILDER',
  ],
  summary:
    'Computer Science graduate and Jr. Software Consultant engineering ERP, accounting, van-sales, and mobile commerce systems across Python, Django REST Framework, React.js, Flutter, MySQL, and PostgreSQL from client requirement analysis to production deployment.',
  metrics: [
    { label: 'Role', value: 'Jr. Software Consultant' },
    { label: 'Core Stack', value: 'Flutter · React · Django' },
    { label: 'Shipped', value: 'Product Finder & Van Sales' },
  ],
};

export const MARQUEE_TECH = [
  'PYTHON',
  'DJANGO REST FRAMEWORK',
  'REACT.JS',
  'FLUTTER',
  'DART',
  'MYSQL',
  'POSTGRESQL',
  'FIREBASE CLOUD MESSAGING',
  'TENSORFLOW',
  'SCIKIT-LEARN',
  'GUNICORN · NGINX',
];

export const FLAGSHIP_MOBILE_PROJECTS = [
  {
    id: 'product-finder',
    num: '01',
    badge: 'MOBILE COMMERCE · FLUTTER + DJANGO',
    title: 'Product Finder App',
    subtitle: 'Multi-Role Commerce, Supplier Billing & Real-Time Order Chat',
    image: '/product-finder-bw.jpg',
    githubUrl: 'https://github.com/ajil212390/PF-NFE',
    repoName: 'ajil212390/PF-NFE',
    description:
      'Cross-platform mobile commerce ecosystem connecting Customers, Companies, Suppliers, and Sales Executives. Built with multi-role auth, live order & audio-waveform chat, supplier invoice & due-date extension workflows, interactive map discovery, and Firebase Cloud Messaging.',
    highlights: [
      'Multi-role portals for End-Users, Stores, Suppliers & Field Executives',
      'Real-time order tracking, voice notes & Excel bill uploads via Django REST',
      'Map discovery (flutter_map) and automated Firebase Cloud Messaging push alerts',
    ],
    tech: ['Flutter', 'Dart', 'Django REST', 'MySQL', 'Firebase FCM', 'flutter_map'],
  },
  {
    id: 'van-sales',
    num: '02',
    badge: 'FIELD DISTRIBUTION · MOBILE + API',
    title: 'Van Sales App',
    subtitle: 'Route Execution, Van Stock Loading & Instant Field Invoicing',
    image: '/van-sales-bw.jpg',
    githubUrl: 'https://github.com/ajil212390/VanSalesSystemFull',
    repoName: 'ajil212390/VanSalesSystemFull',
    description:
      'End-to-end van sales and distribution management system for mobile field teams. Handles daily vehicle stock load checklists, outlet route visits, spot billing and invoice generation, collection tracking, and live server sync.',
    highlights: [
      'Vehicle stock load verification, outlet route visits & live inventory balance',
      'On-spot field billing, invoice settlement & collection history',
      'Production Django REST API served with Gunicorn & Nginx on Linux VPS',
    ],
    tech: ['Django REST', 'Python', 'Mobile Client', 'SQL Database', 'Gunicorn', 'REST APIs'],
  },
];

export const EXPERIENCE = [
  {
    num: '01',
    role: 'Jr. Software Consultant',
    company: 'Frontlly Infotech Private Limited',
    period: 'Jun 2026 – Present',
    current: true,
    bullets: [
      'Build frontend and backend features, REST API integrations, and database-driven workflows across production applications.',
      'Contribute to ERP and accounting software covering sales, purchases, inventory, financial transactions, and accounting operations.',
      'Collaborate closely with engineering teams on troubleshooting, solution planning, and feature delivery.',
      'Engage directly with clients to gather requirements, analyze business workflows, and convert them into software solutions.',
    ],
  },
  {
    num: '02',
    role: 'Full Stack Developer Intern',
    company: 'Ocuiz Infotech',
    period: 'Jan 2026 – Mar 2026',
    current: false,
    bullets: [
      'Built and integrated Django application features backed by REST APIs and a MySQL database, including data models and user authentication.',
      'Connected frontend and backend components and resolved defects through structured debugging and Git workflows.',
    ],
  },
];

export const SELECTED_PROJECTS = [
  {
    num: '03',
    title: 'CarePulse - AI-Powered Healthcare Robot',
    tag: 'AI · IOT · MOBILE',
    tech: ['Python', 'Django', 'Flutter', 'IoT', 'AI/ML'],
    description:
      'AI-enabled health-monitoring system integrating sensor-based vital tracking, AI-driven health insights, voice-enabled LLM interaction, and medication reminders.',
  },
  {
    num: '04',
    title: 'Blind Navigation Assistive Mobile Application',
    tag: 'COMPUTER VISION · AI',
    tech: ['Python', 'AI/ML', 'Computer Vision', 'REST APIs'],
    description:
      'Assistive mobile application using computer vision for real-time obstacle detection and distance estimation, delivering audio-based navigation for visually impaired users.',
  },
];

export const SKILLS = [
  {
    group: 'Languages',
    items: ['Python', 'JavaScript', 'Dart', 'SQL', 'C'],
  },
  {
    group: 'Backend & APIs',
    items: ['Django', 'Django REST Framework', 'Flask', 'REST APIs', 'JSON & Auth'],
  },
  {
    group: 'Frontend & Mobile',
    items: ['React.js', 'Flutter', 'HTML5', 'CSS3', 'Firebase Messaging'],
  },
  {
    group: 'Databases, AI & Product',
    items: ['MySQL', 'PostgreSQL', 'TensorFlow', 'Scikit-learn', 'LLM Integration', 'Git & GitHub', 'Requirements & Workflows'],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    school: 'Royal College of Engineering & Technology (KTU)',
    period: '2022 – 2026',
    score: 'CGPA 7.42',
  },
  {
    degree: 'Higher Secondary, Computer Science',
    school: "Govt. Model Girls' Higher Secondary School, Kunnamkulam",
    period: '2020 – 2022',
    score: '89%',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Project Expo Coordinator · Cognito 2025 (RCET)',
    detail:
      'Led coordination for an All Kerala Techno-Cultural Fest project expo supporting 10+ student teams across faculty and organizers.',
  },
  {
    title: '3rd Place · RCET Innovate Hackathon 2025',
    detail: 'Awarded top-three placement among competing teams at RCET Innovate Hackathon.',
  },
  {
    title: 'Research Paper · NutriMed AI (ICET 2025)',
    detail: 'Authored and presented the NutriMed AI research paper at ICET 2025.',
  },
  {
    title: 'Training · Full Stack Django & AI Tools',
    detail: 'Edunet Foundation in collaboration with EY (Dec 2025 – Jan 2026).',
  },
];
