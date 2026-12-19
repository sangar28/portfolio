import { useEffect, useState } from 'react';
import { Award, Briefcase, Check, Code2, Copy, GitBranch, Mail } from 'lucide-react';
import { ExternalLink } from '../../components/common/ExternalLink';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { profile } from '../../data/profile';

const SOCIAL_ICONS = {
  github: GitBranch,
  linkedin: Briefcase,
  leetcode: Code2,
  hackerrank: Award,
};

export function ContactSection() {
  const [copyStatus, setCopyStatus] = useState('idle');

  useEffect(() => {
    if (copyStatus === 'idle') {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCopyStatus('idle');
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const handleCopyEmail = async () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(profile.email);
        setCopyStatus('copied');
        return;
      } catch {
        setCopyStatus('error');
        return;
      }
    }
    setCopyStatus('error');
  };

  return (
    <SectionContainer id="contact" labelledBy="contact-heading">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="min-w-0 space-y-6 lg:col-span-7">
          <SectionHeader
            eyebrow="08 / Contact"
            heading="Let's build reliable software together."
            headingId="contact-heading"
            description="Open to collaborating on backend engineering, full-stack web applications, and engineering teams solving real-world problems."
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button
              href={`mailto:${profile.email}`}
              variant="primary"
              size="lg"
              className="transition-transform hover:-translate-y-0.5"
              leftIcon={<Mail className="h-4 w-4" />}
            >
              Email Sangara
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleCopyEmail}
              leftIcon={
                copyStatus === 'copied' ? (
                  <Check className="h-4 w-4 text-success-text" />
                ) : (
                  <Copy className="h-4 w-4" />
                )
              }
            >
              {copyStatus === 'copied' ? 'Email Copied' : 'Copy Email'}
            </Button>
          </div>

          <p className="font-mono text-xs text-text-secondary" aria-live="polite">
            Direct email:{' '}
            <a
              href={`mailto:${profile.email}`}
              className="text-primary underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>
            {copyStatus === 'copied' && (
              <span className="ml-2 text-success-text">(Copied to clipboard)</span>
            )}
            {copyStatus === 'error' && (
              <span className="ml-2 text-warning-text">
                (Clipboard unavailable — use direct email link)
              </span>
            )}
          </p>
        </Reveal>

        <Reveal delay={0.06} className="min-w-0 lg:col-span-5">
          <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
              <span className="tech-label text-text-muted">Verified Channels</span>
              <Badge variant="primary">{profile.socialLinks.length} Profiles</Badge>
            </div>

            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {profile.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] ?? Code2;
                return (
                  <li key={social.id}>
                    <ExternalLink
                      href={social.url}
                      showIcon
                      className="flex w-full items-center justify-between rounded-lg border border-border bg-surface-elevated/55 px-3.5 py-2.5 text-sm text-text-secondary transition-colors hover:border-primary/45 hover:text-text"
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span className="font-mono text-xs font-medium text-text">
                          {social.label}
                        </span>
                        <span className="truncate font-mono text-[11px] text-text-muted">
                          /{social.handle}
                        </span>
                      </span>
                    </ExternalLink>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </SectionContainer>
  );
}
