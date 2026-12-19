/**
 * @typedef {Object} AchievementItem
 * @property {string} id
 * @property {string} name
 * @property {string} category
 * @property {number} year
 * @property {string | null} project
 * @property {string | null} projectSlug
 * @property {string | null} courseTitle
 * @property {string | null} grade
 * @property {string | null} score
 */

/**
 * Verified achievements from the owner's resume and certificates.
 * Project details for EchoPolish are linked via projectSlug to avoid duplicating projects.js data.
 * @type {AchievementItem[]}
 */
export const achievements = [
  {
    id: 'freshathon-2024',
    name: 'Freshathon 2024 — Project Expo Winner',
    category: 'Innovation & Project Expo',
    year: 2024,
    project: 'EchoPolish — Speech Recognition AI for Language Learning',
    projectSlug: 'echopolish',
    courseTitle: null,
    grade: null,
    score: null,
  },
  {
    id: 'nptel-design-thinking-2026',
    name: 'NPTEL Design Thinking — Elite + Silver',
    category: 'Academic Credential',
    year: 2026,
    project: null,
    projectSlug: null,
    courseTitle: 'Design Thinking – A Primer',
    grade: 'Elite + Silver',
    score: '82%',
  },
];
