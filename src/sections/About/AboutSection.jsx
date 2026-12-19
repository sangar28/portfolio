import { Award, Briefcase, Code2, Cpu, Layers, Terminal } from 'lucide-react';
import { ExternalLink } from '../../components/common/ExternalLink';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { TiltCard } from '../../components/common/TiltCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { codingProfiles } from '../../data/codingProfiles';
import { profile } from '../../data/profile';

const MINDSET_PILLARS = [
  {
    icon: Terminal,
    title: 'Backend Engineering',
    detail: 'Structured Java & Spring Boot REST APIs with PostgreSQL persistence.',
  },
  {
    icon: Layers,
    title: 'Full Stack Delivery',
    detail: 'Connecting clean service layers to responsive, accessible React interfaces.',
  },
  {
    icon: Cpu,
    title: 'Problem Solving',
    detail: 'Continuous learning grounded in algorithmic reasoning and clean architecture.',
  },
];

export function AboutSection() {
  const verifiedFacts = [
    { label: 'Role', value: profile.title },
    { label: 'Primary Focus', value: profile.interests[0] },
    { label: 'Track', value: profile.interests[1] },
    { label: 'Workspace', value: profile.workspaceConcept },
  ];

  return (
    <SectionContainer
      id="about"
      labelledBy="about-heading"
      containerSize="wide"
      className="border-b border-border/70"
    >
      <div className="space-y-12">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="About Me"
            heading="Engineering Systems With Purpose"
            headingId="about-heading"
            description={profile.supportingIdentity}
          />
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Reference-inspired Developer Identity Summary Card */}
          <Reveal className="lg:col-span-5">
            <TiltCard maxTilt={2}>
              <div className="glass-panel relative overflow-hidden rounded-2xl border border-border-strong p-6 shadow-[var(--shadow-md)] sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-85"
                />

                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="gradient-brand inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-[var(--shadow-glow)]"
                  >
                    <Code2 className="h-5 w-5" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-heading text-lg font-bold text-text">
                      {profile.ownerName}
                    </h3>
                    <p className="font-mono text-xs text-accent-text">{profile.tagline}</p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {verifiedFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="rounded-xl border border-border bg-surface-elevated/60 p-3.5"
                    >
                      <p className="font-mono text-[10px] tracking-wider text-text-muted uppercase">
                        {fact.label}
                      </p>
                      <p className="mt-1 text-xs font-medium text-text sm:text-sm">
                        {fact.value}
                      </p>
                    </div>
                  ))}
                </div>

                <blockquote className="mt-5 rounded-xl border-l-2 border-accent bg-surface-muted/70 px-4 py-3">
                  <p className="font-mono text-[10px] tracking-wider text-accent-text uppercase">
                    Engineering Philosophy
                  </p>
                  <p className="mt-1 font-heading text-sm font-medium text-text sm:text-base">
                    &ldquo;Build with purpose. Design for clarity. Engineer for reliability.&rdquo;
                  </p>
                </blockquote>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                  {codingProfiles.map((cp) => (
                    <ExternalLink
                      key={cp.id}
                      href={cp.url}
                      showIcon
                      className="rounded-full border border-border-strong bg-surface/90 px-3.5 py-1.5 font-mono text-xs font-medium text-text transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      {cp.id === 'hackerrank' ? (
                        <Award className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      ) : (
                        <Briefcase className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      )}
                      <span>{cp.platform}</span>
                    </ExternalLink>
                  ))}
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Right column: Verified bio paragraphs & focus pillars */}
          <Reveal delay={0.06} className="space-y-6 lg:col-span-7">
            <div className="space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base">
              <p className="text-base font-medium text-text sm:text-lg">
                {profile.introduction[1]}
              </p>
              <p>{profile.introduction[2]}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {MINDSET_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-border bg-surface/80 p-4 transition-colors hover:border-primary/40"
                  >
                    <Icon className="h-4 w-4 text-accent-text" aria-hidden="true" />
                    <h4 className="mt-3 font-heading text-sm font-semibold text-text">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </SectionContainer>
  );
}
