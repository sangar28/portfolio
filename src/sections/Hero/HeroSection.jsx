import { m, useReducedMotion } from 'framer-motion';
import { ArrowRight, Briefcase, Download, GitBranch, Mail } from 'lucide-react';
import { ExternalLink } from '../../components/common/ExternalLink';
import { MagneticButton } from '../../components/common/MagneticButton';
import { SectionContainer } from '../../components/common/SectionContainer';
import { Button } from '../../components/ui/Button';
import { profile } from '../../data/profile';
import { scrollToSectionById } from '../../utils/scroll';
import { HeroDeveloperCard } from './HeroDeveloperCard';
import { HeroVisualStage } from './HeroVisualStage';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const FadeWrapper = shouldReduceMotion ? 'div' : m.div;
  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.36, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
      };

  const resumeProps = profile.resume.available
    ? {
        href: profile.resume.path,
        download: true,
        variant: 'primary',
      }
    : {
        disabled: true,
        variant: 'primary',
        title: 'Resume PDF pending upload to public/documents/resume.pdf',
      };

  const quickSocials = profile.socialLinks.filter(
    (s) => s.id === 'github' || s.id === 'linkedin'
  );

  return (
    <SectionContainer
      id="hero"
      labelledBy="hero-heading"
      containerSize="wide"
      className="relative border-b border-border/70 py-10 sm:py-14 lg:py-16"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left column: verified identity, role, introduction, CTAs & email */}
        <div className="relative z-10 min-w-0 space-y-6 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/85 px-3.5 py-1.5 font-mono text-xs text-text-secondary">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
              <span>{profile.title}</span>
            </span>
          </div>

          <div className="space-y-3">
            <p className="tech-label text-text-muted">HELLO, I&apos;M</p>

            <h1
              id="hero-heading"
              className="display-heading font-heading text-4xl font-bold tracking-tight uppercase sm:text-5xl xl:text-[3.6rem]"
            >
              <span className="block gradient-text-brand">SANGARA</span>{' '}
              <span className="block text-text">NARAYANAN S</span>
            </h1>

            <p className="font-mono text-xs font-medium text-accent-text sm:text-sm">
              {profile.supportingIdentity} &middot; {profile.interests.join(' · ')}
            </p>
          </div>

          <FadeWrapper {...fadeProps} className="space-y-4">
            <p className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {profile.introduction[0]}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton strength={4}>
                <Button
                  size="lg"
                  leftIcon={<Download className="h-4 w-4" />}
                  {...resumeProps}
                >
                  Download Resume
                </Button>
              </MagneticButton>

              <MagneticButton strength={4}>
                <Button
                  to="/#projects"
                  variant="secondary"
                  size="lg"
                  onClick={() => scrollToSectionById('projects')}
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  View Projects
                </Button>
              </MagneticButton>

              <Button
                to="/#contact"
                variant="outline"
                size="lg"
                onClick={() => scrollToSectionById('contact')}
                leftIcon={<Mail className="h-4 w-4" />}
              >
                Contact Me
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 font-mono text-xs text-text-secondary transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>

              <div className="flex items-center gap-2">
                {quickSocials.map((social) => {
                  const Icon = social.id === 'github' ? GitBranch : Briefcase;
                  return (
                    <ExternalLink
                      key={social.id}
                      href={social.url}
                      aria-label={`${social.label} profile`}
                      className="h-9 w-9 justify-center rounded-full border border-border bg-surface/80 text-text-secondary transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </ExternalLink>
                  );
                })}
              </div>
            </div>
          </FadeWrapper>
        </div>

        {/* Right column: Developer Identity Panel + Subtle secondary 3D atmosphere */}
        <div className="relative min-w-0 lg:col-span-6">
          <div className="pointer-events-none absolute -inset-4 z-0 overflow-hidden sm:-inset-6">
            <HeroVisualStage />
          </div>

          <div className="relative z-10">
            <HeroDeveloperCard />
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
