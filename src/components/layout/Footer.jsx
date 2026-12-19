import { ArrowUp, Award, Briefcase, Code2, GitBranch, Mail } from 'lucide-react';
import { Container } from '../ui/Container';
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
    <footer className="border-t border-border bg-surface-muted/75">
      <Container className="py-10 sm:py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="font-heading text-xl font-bold tracking-tight text-text">
                {profile.brandName}
              </span>
              <span className="font-mono text-xs text-primary">{profile.title}</span>
            </div>

            <p className="max-w-md text-sm text-text-secondary">
              {profile.footerStatement}
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
          </div>

          <div className="space-y-3">
            <p className="tech-label text-text-muted">Developer Profiles</p>
            <ul className="flex flex-wrap items-center gap-2">
              {profile.socialLinks.map((social) => {
                const IconComponent = SOCIAL_ICONS[social.id] ?? Code2;
                return (
                  <li key={social.id}>
                    <ExternalLink
                      href={social.url}
                      showIcon
                      className="rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:border-primary hover:text-primary"
                    >
                      <IconComponent className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{social.label}</span>
                    </ExternalLink>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-text-muted">
            &copy; {currentYear} {profile.ownerName}. {profile.tagline}
          </p>

          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToPageTop}
            leftIcon={<ArrowUp className="h-3.5 w-3.5" />}
          >
            Back to top
          </Button>
        </div>
      </Container>
    </footer>
  );
}
