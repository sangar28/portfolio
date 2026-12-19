import { describe, expect, it } from 'vitest';
import { achievements } from '../src/data/achievements';
import { certificates } from '../src/data/certificates';
import { codingProfiles } from '../src/data/codingProfiles';
import { education } from '../src/data/education';
import { experiences } from '../src/data/experience';
import { profile } from '../src/data/profile';
import { projects } from '../src/data/projects';
import { skillCategories } from '../src/data/skills';

describe('Centralized verified data', () => {
  it('provides verified profile metadata without claiming missing local files exist', () => {
    expect(profile.brandName).toBe('SANGARA.');
    expect(profile.ownerName).toBe('Sangara Narayanan S');
    expect(profile.title).toBe('Java Full Stack Developer');
    expect(profile.email).toBe('sangaranarayanan.s2023mech@sece.ac.in');
    expect(profile.resume.path).toBe('/documents/resume.pdf');
    expect(profile.resume.available).toBe(false);
    expect(profile.socialLinks).toHaveLength(4);
    expect(codingProfiles).toHaveLength(2);
  });

  it('provides the 4 verified projects and leaves unconfirmed fields unset', () => {
    expect(projects.map((project) => project.slug)).toEqual([
      'ipl-2026',
      'quickbite',
      'flixx',
      'echopolish',
    ]);

    const quickbite = projects.find((project) => project.slug === 'quickbite');
    expect(quickbite.liveUrl).toBeNull();

    const echopolish = projects.find((project) => project.slug === 'echopolish');
    expect(echopolish.technologies).toEqual([]);
    expect(echopolish.contribution).toBeNull();
    expect(echopolish.repositoryUrl).toBeNull();
    expect(echopolish.liveUrl).toBeNull();
    expect(echopolish.recognition).toMatch(/freshathon 2024/i);
  });

  it('provides categorized skills without fabricated proficiency percentages', () => {
    expect(skillCategories.map((category) => category.label)).toEqual([
      'Programming',
      'Core Concepts',
      'Backend',
      'Database',
      'Frontend',
      'Tools',
    ]);

    for (const category of skillCategories) {
      expect(category.items.every((item) => typeof item === 'string')).toBe(true);
    }
  });

  it('provides verified experiences, achievements, and 6 certificates', () => {
    expect(experiences).toHaveLength(2);
    expect(experiences.every((item) => item.period === null)).toBe(true);

    expect(achievements).toHaveLength(2);

    expect(certificates).toHaveLength(6);
    expect(certificates.every((item) => item.verificationUrl === null)).toBe(true);
    expect(certificates.every((item) => item.assetAvailable === false)).toBe(true);

    expect(education).toEqual([]);
  });
});
