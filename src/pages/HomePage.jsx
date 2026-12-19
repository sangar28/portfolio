import { usePageMetadata } from '../hooks/useDocumentTitle';
import { SEO_DEFAULTS } from '../utils/seo';
import { HeroSection } from '../sections/Hero/HeroSection';
import { AboutSection } from '../sections/About/AboutSection';
import { EducationSection } from '../sections/Education/EducationSection';
import { SkillsSection } from '../sections/Skills/SkillsSection';
import { FeaturedProjects } from '../sections/Projects/FeaturedProjects';
import { ExperienceSection } from '../sections/Experience/ExperienceSection';
import { AchievementsSection } from '../sections/Achievements/AchievementsSection';
import { CertificationsSection } from '../sections/Certifications/CertificationsSection';
import { CodingProfilesSection } from '../sections/CodingProfiles/CodingProfilesSection';
import { ContactSection } from '../sections/Contact/ContactSection';

export function HomePage() {
  usePageMetadata({
    title: SEO_DEFAULTS.title,
    description: SEO_DEFAULTS.description,
    path: '/',
  });

  return (
    <>
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <FeaturedProjects />
      <ExperienceSection />
      <AchievementsSection />
      <CertificationsSection />
      <CodingProfilesSection />
      <ContactSection />
    </>
  );
}
