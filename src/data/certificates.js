/**
 * @typedef {Object} CertificateItem
 * @property {string} id
 * @property {string} title
 * @property {string} provider
 * @property {number} year
 * @property {string | null} score
 * @property {string | null} award
 * @property {string | null} duration
 * @property {string} sourceFilename
 * @property {string} assetPath
 * @property {boolean} assetAvailable
 * @property {string | null} verificationUrl
 */

/**
 * Verified certifications.
 * Files must be copied into public/assets/certificates/ by the owner before enabling previews.
 * @type {CertificateItem[]}
 */
export const certificates = [
  {
    id: 'nptel-design-thinking',
    title: 'Design Thinking – A Primer',
    provider: 'NPTEL / IIT Madras',
    year: 2026,
    score: '82%',
    award: 'Elite',
    duration: null,
    sourceFilename: 'nptel certificate(design thinking).pdf',
    assetPath: '/assets/certificates/nptel certificate(design thinking).pdf',
    assetAvailable: false,
    verificationUrl: null,
  },
  {
    id: 'siemens-solid-edge',
    title: 'Solid Edge Professional Level Certification',
    provider: 'Siemens',
    year: 2025,
    score: null,
    award: null,
    duration: null,
    sourceFilename: 'sollid edge professional exam certificate.pdf',
    assetPath: '/assets/certificates/sollid edge professional exam certificate.pdf',
    assetAvailable: false,
    verificationUrl: null,
  },
  {
    id: 'outskill-genai-mastermind',
    title: 'Generative AI MasterMind',
    provider: 'Outskill',
    year: 2025,
    score: null,
    award: null,
    duration: null,
    sourceFilename: 'Ai mastermind certificate.pdf',
    assetPath: '/assets/certificates/Ai mastermind certificate.pdf',
    assetAvailable: false,
    verificationUrl: null,
  },
  {
    id: 'udemy-dsa-cpp',
    title: 'Mastering Data Structures and Algorithms Using C and C++',
    provider: 'Udemy',
    year: 2024,
    score: null,
    award: null,
    duration: '58.5 hours',
    sourceFilename: 'dsa udemy.jpg',
    assetPath: '/assets/certificates/dsa udemy.jpg',
    assetAvailable: false,
    verificationUrl: null,
  },
  {
    id: 'nptel-incubation-entrepreneurship',
    title: 'Understanding Incubation and Entrepreneurship',
    provider: 'NPTEL / IIT Bombay',
    year: 2026,
    score: '90%',
    award: 'Elite',
    duration: null,
    sourceFilename: 'Understanding Incubation and Entrepreneurship.pdf',
    assetPath: '/assets/certificates/Understanding Incubation and Entrepreneurship.pdf',
    assetAvailable: false,
    verificationUrl: null,
  },
  {
    id: 'nvidia-dli-deep-learning',
    title: 'Fundamentals of Deep Learning',
    provider: 'NVIDIA Deep Learning Institute',
    year: 2026,
    score: null,
    award: null,
    duration: null,
    sourceFilename: 'nvidia DLI.pdf',
    assetPath: '/assets/certificates/nvidia DLI.pdf',
    assetAvailable: false,
    verificationUrl: null,
  },
];
