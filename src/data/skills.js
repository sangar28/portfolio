/**
 * @typedef {Object} SkillCategory
 * @property {string} id
 * @property {string} label
 * @property {string[]} items
 */

/**
 * Verified technical skills grouped by engineering domain.
 * Arbitrary proficiency percentages are intentionally omitted.
 * @type {SkillCategory[]}
 */
export const skillCategories = [
  {
    id: 'programming',
    label: 'Programming',
    items: ['Java', 'C (Basics)', 'Python (Basics)'],
  },
  {
    id: 'core-concepts',
    label: 'Core Concepts',
    items: ['Data Structures and Algorithms', 'Object-Oriented Programming'],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: ['Java', 'Spring Boot', 'REST APIs', 'JWT Authentication'],
  },
  {
    id: 'database',
    label: 'Database',
    items: ['PostgreSQL'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];
