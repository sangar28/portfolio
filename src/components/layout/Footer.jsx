import { ArrowUp, Award, Briefcase, Code2, GitBranch, Mail } from 'lucide-react';
import { Container } from '../ui/Container';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ExternalLink } from '../common/ExternalLink';
import { profile } from '../../data/profile';
import { scrollToPageTop } from '../../utils/scroll';

const SOCIAL_ICONS = {
  github: GitBranch,
  linkedin: Briefcase,
  leetcode: Code2,
  hackerrank: Award,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-surface-muted/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary/60 via-secondary/60 to-accent/60"
      />

      <Container size="wide" className="py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="gradient-brand inline-flex h-8 w-8 items-center justify-center rounded-full font-heading text-xs font-bold text-white"
              >
                SN
              </span>
              <span className="font-heading text-2xl font-bold tracking-[-0.03em] text-text sm:text-3xl">
                {profile.brandName}
              </span>
              <Badge variant="violet">{profile.title}</Badge>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-text-secondary">
              {profile.footerStatement}
            </p>

            <div>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/90 px-3.5 py-1.5 font-mono text-xs text-text transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          <div className="space-y-2 lg:col-span-3 lg:text-center">
            <p className="font-mono text-xs text-text-muted">
              &copy; {currentYear} {profile.ownerName}
            </p>
            <p className="text-xs text-text-muted">{profile.tagline}</p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <ul className="flex flex-wrap items-center gap-2 lg:justify-end">
              {profile.socialLinks.map((social) => {
                const IconComponent = SOCIAL_ICONS[social.id] ?? Code2;
                return (
                  <li key={social.id}>
                    <ExternalLink
                      href={social.url}
                      showIcon
                      className="rounded-full border border-border bg-surface/90 px-3 py-1.5 font-mono text-xs font-medium text-text-secondary transition-all duration-150 hover:border-primary/60 hover:bg-surface-elevated hover:text-primary"
                    >
                      <IconComponent className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{social.label}</span>
                    </ExternalLink>
                  </li>
                );
              })}
            </ul>

            <div>
              <Button
                variant="ghost"
                size="sm"
                onClick={scrollToPageTop}
                leftIcon={<ArrowUp className="h-3.5 w-3.5" />}
              >
                Back to top
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
