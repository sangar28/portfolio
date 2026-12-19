/**
 * @typedef {Object} ExperienceItem
 * @property {string} id
 * @property {string} organization
 * @property {string} role
 * @property {number} year
 * @property {string} duration
 * @property {string} mode
 * @property {string} type
 * @property {string | null} period
 * @property {string} description
 * @property {string[]} highlights
 */

/**
 * Verified internship experiences.
 * Exact internship months remain null where not supplied in the resume.
 * @type {ExperienceItem[]}
 */
export const experiences = [
  {
    id: 'rampex',
    organization: 'RAMPEX',
    role: 'Java Full Stack Intern',
    year: 2026,
    duration: '1 month',
    mode: 'Offline',
    type: 'Team project',
    period: null,
    description:
      'Built a responsive food ordering web application, QuickBite, using Java Full Stack technologies.',
    highlights: [
      'RESTful APIs',
      'PostgreSQL database integration',
      'Spring Boot',
      'React',
      'Team-based development',
    ],
  },
  {
    id: 'rv-tech',
    organization: 'RV Tech',
    role: 'MERN Stack Intern',
    year: 2025,
    duration: '1 month',
    mode: 'Offline',
    type: 'Team project',
    period: null,
    description:
      'Built full-stack web applications using MERN technologies with responsive design and real-time features.',
    highlights: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Frontend/backend integration',
      'REST API development',
    ],
  },
];
