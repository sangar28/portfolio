import { m, useReducedMotion } from 'framer-motion';
import { ArrowRight, Mail, Terminal } from 'lucide-react';
import { SectionContainer } from '../../components/common/SectionContainer';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { profile } from '../../data/profile';
import { scrollToSectionById } from '../../utils/scroll';
import { HeroVisual } from './HeroVisual';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const IntroWrapper = shouldReduceMotion ? 'div' : m.div;
  const introProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <SectionContainer
      id="hero"
      labelledBy="hero-heading"
      className="border-b border-border/70 py-10 sm:py-14 lg:py-16"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <IntroWrapper {...introProps} className="min-w-0 space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="tech-label text-primary">HELLO, I&apos;M SANGARA</p>
            <span aria-hidden="true" className="text-text-muted">
              /
            </span>
            <Badge variant="default" icon={<Terminal className="h-3 w-3 text-primary" />}>
              {profile.title}
            </Badge>
          </div>

          <div className="space-y-4">
            <h1
              id="hero-heading"
              className="font-heading text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              Building ideas into real-world software.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {profile.introduction[0]}
            </p>

            <p className="max-w-2xl font-mono text-xs leading-relaxed text-text-muted sm:text-sm">
              Focused on backend engineering, full-stack development and building scalable,
              efficient solutions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              to="/#projects"
              variant="primary"
              size="lg"
              onClick={() => scrollToSectionById('projects')}
              className="transition-transform hover:-translate-y-0.5"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore My Work
            </Button>

            <Button
              href={`mailto:${profile.email}`}
              variant="outline"
              size="lg"
              className="transition-transform hover:-translate-y-0.5"
              leftIcon={<Mail className="h-4 w-4" />}
            >
              Get In Touch
            </Button>
          </div>
        </IntroWrapper>

        <div className="min-w-0 lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </SectionContainer>
  );
}
