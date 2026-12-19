/**
 * @typedef {Object} ProjectArchitectureLayer
 * @property {string} name
 * @property {string} detail
 * @property {string[]} items
 */

/**
 * @typedef {Object} ProjectArchitecture
 * @property {string} mode
 * @property {string} summary
 * @property {ProjectArchitectureLayer[]} layers
 */

/**
 * @typedef {Object} ProjectScreenshot
 * @property {string} src
 * @property {string} alt
 * @property {string} [caption]
 */

/**
 * @typedef {Object} ProjectItem
 * @property {string} slug
 * @property {string} title
 * @property {string} type
 * @property {string | null} duration
 * @property {number | null} year
 * @property {string | null} role
 * @property {string[]} technologies
 * @property {string} description
 * @property {string | null} problem
 * @property {string | null} solution
 * @property {string[]} features
 * @property {string | string[] | null} contribution
 * @property {string | null} teamScope
 * @property {ProjectArchitecture | null} architecture
 * @property {string[]} challenges
 * @property {string | null} recognition
 * @property {string | null} repositoryUrl
 * @property {string | null} liveUrl
 * @property {string} screenshotDir
 * @property {(string | ProjectScreenshot)[]} screenshots
 */

/**
 * Verified portfolio project entries from the owner's resume.
 * Unconfirmed fields are explicitly set to null or empty arrays rather than invented.
 * @type {ProjectItem[]}
 */
export const projects = [
  {
    slug: 'ipl-2026',
    title: 'IPL 2026 — Innovative Product League Management Platform',
    type: 'Individual project',
    duration: '1 month',
    year: 2026,
    role: 'Full Stack Developer',
    technologies: ['Java', 'Spring Boot', 'React', 'Supabase', 'PostgreSQL', 'Google Drive API'],
    description:
      'A full-stack platform developed to manage registrations, submissions, evaluations and leaderboards for the Innovative Product League.',
    problem:
      'Coordinating league registrations, team project submissions, multi-phase evaluations, supporting documents, and live leaderboard standings across participants requires structured role-aware workflows rather than fragmented manual tracking.',
    solution:
      'Developed an integrated full-stack management platform pairing a React interface with Java Spring Boot REST APIs, PostgreSQL/Supabase data persistence, role-based access control, Google Drive API document handling, and automated phase-wise workflow progression.',
    features: [
      'Event registrations and team submissions',
      'Evaluation workflows and leaderboards',
      'Role-based access control',
      'Document management via Google Drive API',
      'Automated phase-wise workflows',
    ],
    contribution:
      'Independently developed the complete application, including frontend interfaces, REST APIs, role-based access, document management and automated phase-wise workflows.',
    teamScope: 'Solo end-to-end engineering across frontend, backend APIs, data schema, and workflow automation.',
    architecture: {
      mode: 'layered-system',
      summary:
        'Three-layer full-stack architecture connecting a React client to Spring Boot REST services, relational persistence in PostgreSQL/Supabase, and Google Drive API document storage.',
      layers: [
        {
          name: 'Presentation Layer',
          detail: 'React client application handling registrations, submission forms, evaluation dashboards, and leaderboard views.',
          items: ['React', 'Role-aware Views', 'Phase Workflows'],
        },
        {
          name: 'Application & API Layer',
          detail: 'Java & Spring Boot REST APIs enforcing role-based access control, evaluation logic, and automated phase transitions.',
          items: ['Java', 'Spring Boot', 'REST APIs', 'RBAC'],
        },
        {
          name: 'Data & Document Layer',
          detail: 'Relational persistence via PostgreSQL and Supabase paired with Google Drive API integration for submission documents.',
          items: ['PostgreSQL', 'Supabase', 'Google Drive API'],
        },
      ],
    },
    challenges: [
      'Enforcing clean role-based access boundaries across participant, evaluator, and administrative actions.',
      'Structuring automated phase-wise workflows so registrations, submissions, and evaluations remain synchronized.',
      'Coordinating structured relational records alongside external submission documents via Google Drive API.',
    ],
    recognition: null,
    repositoryUrl: 'https://github.com/sangar28/ipl-2026',
    liveUrl: 'https://ipl-2026-xi.vercel.app/',
    screenshotDir: '/assets/projects/ipl-2026/',
    screenshots: [],
  },
  {
    slug: 'quickbite',
    title: 'QuickBite — Smart Canteen Management System',
    type: 'Team project',
    duration: '15 days',
    year: 2026,
    role: 'Full Stack Developer',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'JWT Authentication'],
    description:
      'A full-stack smart canteen management application supporting secure digital canteen operations.',
    problem:
      'Manual canteen ordering creates bottlenecks during peak hours and lacks unified role-based visibility for order status, menu updates, inventory tracking, and operational analytics.',
    solution:
      'Built a full-stack canteen management platform with JWT-protected REST APIs in Spring Boot, PostgreSQL persistence, and React interfaces for User and Admin roles.',
    features: [
      'Role-based access control',
      'Menu management',
      'Order processing',
      'Inventory tracking',
      'Dashboard analytics',
    ],
    contribution: [
      'Implemented the Order module',
      'Designed backend REST APIs',
      'Implemented service-layer business logic',
      'Integrated PostgreSQL',
      'Implemented JWT-protected order workflows',
      'Built React-based order management interfaces for User and Admin roles',
      'Contributed to authentication',
    ],
    teamScope:
      'Collaborated within a team covering menu management, inventory tracking, and analytics, while owning the Order module end-to-end and contributing to JWT authentication.',
    architecture: {
      mode: 'overview',
      summary:
        'Full-stack team system built around React role interfaces, Spring Boot service-layer REST APIs secured with JWT authentication, and PostgreSQL persistence.',
      layers: [
        {
          name: 'User & Admin Interfaces',
          detail: 'React views supporting customer ordering flows and administrative order management.',
          items: ['React', 'User & Admin Roles'],
        },
        {
          name: 'Order & Auth Services',
          detail: 'Spring Boot REST controllers and service-layer business logic protected by JWT authentication.',
          items: ['Java', 'Spring Boot', 'JWT Authentication'],
        },
        {
          name: 'Relational Storage',
          detail: 'PostgreSQL integration storing orders, menu items, and operational records.',
          items: ['PostgreSQL'],
        },
      ],
    },
    challenges: [
      'Securing User and Admin order management endpoints with JWT-protected workflows.',
      'Coordinating API contracts and shared authentication across team-owned canteen modules within a 15-day sprint.',
    ],
    recognition: null,
    repositoryUrl: 'https://github.com/sangar28/Quick_Bite',
    liveUrl: null,
    screenshotDir: '/assets/projects/quickbite/',
    screenshots: [],
  },
  {
    slug: 'flixx',
    title: 'Flixx — Movie Discovery Web Application',
    type: 'Individual project',
    duration: '10 days',
    year: null,
    role: 'Frontend Developer',
    technologies: ['HTML', 'CSS', 'JavaScript', 'TMDB API'],
    description:
      'A responsive movie discovery application integrating TMDB API to fetch and display movie and television show information.',
    problem:
      'Browsing movies and television shows with instant search and detailed metadata requires responsive client-side state handling and clean external API integration.',
    solution:
      'Independently designed and built a responsive multi-view discovery web application integrating TMDB API for real-time search and movie/TV detail inspection.',
    features: [
      'Movie and TV show discovery',
      'Detailed title information views',
      'Real-time search',
      'Responsive layouts across viewports',
    ],
    contribution: [
      'UI/UX design',
      'TMDB API integration',
      'Movie and TV show details',
      'Real-time search',
      'Responsive layouts',
    ],
    teamScope: 'Independently designed and developed the complete frontend application.',
    architecture: {
      mode: 'overview',
      summary:
        'Client-side web application structured around vanilla JavaScript modules querying the TMDB REST API and rendering responsive discovery and detail views.',
      layers: [
        {
          name: 'UI & Responsive Layout',
          detail: 'Semantic HTML and CSS layouts tailored for movie/TV browsing across mobile and desktop viewports.',
          items: ['HTML', 'CSS', 'Responsive Design'],
        },
        {
          name: 'Client Logic & API Integration',
          detail: 'JavaScript search and detail fetching wired directly to TMDB API endpoints.',
          items: ['JavaScript', 'TMDB API', 'Real-time Search'],
        },
      ],
    },
    challenges: [
      'Keeping real-time search responsive while handling asynchronous TMDB API responses cleanly.',
      'Balancing dense media metadata in detail views across smaller mobile screens.',
    ],
    recognition: null,
    repositoryUrl: 'https://github.com/sangar28/Flixx-app',
    liveUrl: 'https://flixx-app-xi.vercel.app/',
    screenshotDir: '/assets/projects/flixx/',
    screenshots: [],
  },
  {
    slug: 'echopolish',
    title: 'EchoPolish — Speech Recognition AI for Language Learning',
    type: 'Freshathon 2024 project',
    duration: null,
    year: 2024,
    role: null,
    // Unconfirmed stack left empty intentionally until verified by owner.
    technologies: [],
    description:
      "An educational application designed to improve users' language competencies through speech-to-text conversion, real-time grammar corrections and comparison of original and corrected text.",
    problem:
      'Language learners practicing spoken fluency often lack immediate structured feedback comparing what they spoke against grammatically corrected phrasing.',
    solution:
      'An educational application combining speech-to-text conversion with real-time grammar corrections, side-by-side comparison of original and corrected text, and PDF export of corrected output.',
    features: [
      'Speech-to-text conversion',
      'Real-time grammar corrections',
      'Original and corrected text comparison',
      'Download corrected output as PDF',
    ],
    contribution: null,
    teamScope: null,
    architecture: null,
    challenges: [],
    recognition: 'Winner of Freshathon 2024 (Project Expo)',
    repositoryUrl: null,
    liveUrl: null,
    screenshotDir: '/assets/projects/echopolish/',
    screenshots: [],
  },
];
