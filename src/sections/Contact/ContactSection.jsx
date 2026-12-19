import { useEffect, useState } from 'react';
import { Award, Briefcase, Check, Code2, Copy, GitBranch, Mail } from 'lucide-react';
import { ExternalLink } from '../../components/common/ExternalLink';
import { MagneticButton } from '../../components/common/MagneticButton';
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
    <SectionContainer id="contact" labelledBy="contact-heading" containerSize="wide">
      <div className="space-y-12">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Say Hello"
            heading="Let's build something reliable."
            headingId="contact-heading"
            description="Open to collaborating on backend engineering, full-stack web applications, and impactful software teams."
          />
        </Reveal>

        <div className="glass-panel relative overflow-hidden rounded-2xl border border-border-strong p-6 shadow-[var(--shadow-md)] sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-85"
          />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: verified email & direct actions (no fake form or invented phone) */}
            <Reveal className="min-w-0 space-y-6 lg:col-span-6">
              <div className="space-y-2">
                <Badge variant="primary">Direct Contact</Badge>
                <h3 className="font-heading text-2xl font-bold text-text">
                  Reach out by email
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                  Send a message directly via email or copy the address below to connect about engineering roles and project collaborations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton strength={5}>
                  <Button
                    href={`mailto:${profile.email}`}
                    variant="primary"
                    size="lg"
                    leftIcon={<Mail className="h-4 w-4" />}
                  >
                    Email Sangara
                  </Button>
                </MagneticButton>

                <Button
                  variant="secondary"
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

              <div className="rounded-xl border border-border bg-surface-elevated/60 px-4 py-3">
                <p className="font-mono text-xs text-text-secondary" aria-live="polite">
                  Direct email:{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-accent-text underline-offset-4 hover:underline"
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
              </div>
            </Reveal>

            {/* Right column: verified social & coding channels */}
            <Reveal delay={0.06} className="min-w-0 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="tech-label text-text-muted">Verified Channels</span>
                  <Badge variant="secondary">{profile.socialLinks.length} Profiles</Badge>
                </div>

                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {profile.socialLinks.map((social) => {
                    const Icon = SOCIAL_ICONS[social.id] ?? Code2;
                    return (
                      <li key={social.id}>
                        <ExternalLink
                          href={social.url}
                          showIcon
                          className="group flex w-full items-center justify-between rounded-xl border border-border bg-surface-elevated/65 p-4 text-sm text-text-secondary transition-all hover:border-primary/50 hover:text-text"
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span className="gradient-brand inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-mono text-xs font-semibold text-text">
                                {social.label}
                              </span>
                              <span className="block truncate font-mono text-[11px] text-text-muted">
                                /{social.handle}
                              </span>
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
        </div>
      </div>
    </SectionContainer>
  );
}
