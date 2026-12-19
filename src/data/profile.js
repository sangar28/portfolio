import { codingProfiles } from './codingProfiles';

/**
 * Centralized verified profile metadata for Sangara Narayanan S.
 * Keep personal copy, contact details, and external links here rather than
 * embedding them inside UI components.
 */
export const profile = {
  brandName: 'SANGARA.',
  ownerName: 'Sangara Narayanan S',
  title: 'Java Full Stack Developer',
  role: 'Java Full Stack Developer',
  supportingIdentity: 'Software Engineer | Problem Solver',
  tagline: 'Engineer. Builder. Problem Solver.',
  footerStatement: 'Building software that solves real problems.',
  workspaceConcept: "Engineer's Digital Workspace",
  interests: ['Backend Engineering', 'Full Stack Development'],
  introduction: [
    "I'm passionate about web development and love creating interactive, user-friendly websites and applications that solve real-world challenges.",
    "With a strong commitment to using technology for problem-solving, I'm always learning new tools and techniques to build scalable, efficient, and impactful solutions.",
    "I'm excited to connect with like-minded people, collaborate on creative projects, and explore innovative tech ideas that make a difference.",
  ],
  email: 'sangaranarayanan.s2023mech@sece.ac.in',
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/sangar28',
      handle: 'sangar28',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/sangara-narayanan-s/',
      handle: 'sangara-narayanan-s',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      url: 'https://leetcode.com/u/sangar___28/',
      handle: 'sangar___28',
    },
    {
      id: 'hackerrank',
      label: 'HackerRank',
      url: 'https://www.hackerrank.com/profile/sangara_narayan1',
      handle: 'sangara_narayan1',
    },
  ],
  codingProfiles,
  resume: {
    path: '/documents/resume.pdf',
    // Set to true once the owner copies resume.pdf into public/documents/
    available: false,
  },
  avatar: {
    path: '/assets/profile/avatar.jpg',
    // Set to true once the owner copies their profile image into public/assets/profile/
    available: false,
  },
};
