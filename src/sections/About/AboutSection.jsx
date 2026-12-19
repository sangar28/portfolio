import { Award, Code2, Compass, Layers, Server } from 'lucide-react';
import { ExternalLink } from '../../components/common/ExternalLink';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { Badge } from '../../components/ui/Badge';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { profile } from '../../data/profile';

const FOCUS_PILLARS = [
  {
    id: 'backend',
    icon: Server,
    title: 'Backend Engineering',
    detail: 'Designing structured REST APIs, service-layer logic, and relational schemas.',
  },
  {
    id: 'fullstack',
    icon: Layers,
    title: 'Full Stack Development',
    detail: 'Connecting Spring Boot backends with responsive, accessible React interfaces.',
  },
  {
    id: 'problem-solving',
    icon: Compass,
    title: 'Problem-Solving Mindset',
    detail: 'Practicing algorithmic reasoning and continuous learning across real-world builds.',
  },
];

export function AboutSection() {
  return (
    <SectionContainer
      id="about"
      labelledBy="about-heading"
      className="border-b border-border/70"
    >
      <div className="space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="01 / About"
            heading="Engineering thoughtful full-stack systems"
            headingId="about-heading"
            description={`${profile.ownerName} — ${profile.title} focused on practical web engineering and clean software architecture.`}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial introduction & philosophy */}
          <Reveal className="min-w-0 space-y-6 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-text-secondary">
              <p>
                Passionate about web development and creating interactive, user-friendly
                applications, I approach every project as an engineering system—balancing readable
                architecture, backend reliability, and responsive interfaces.
              </p>

              {profile.introduction.slice(1).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="rounded-xl border border-border bg-surface p-5 border-l-4 border-l-primary shadow-[var(--shadow-sm)]">
              <p className="tech-label text-primary">Engineering Philosophy</p>
              <p className="mt-2 font-heading text-lg font-semibold text-text sm:text-xl">
                &ldquo;Build with purpose. Design for clarity. Engineer for reliability.&rdquo;
              </p>
            </blockquote>
          </Reveal>

          {/* Structured workspace focus & coding profiles */}
          <Reveal delay={0.06} className="min-w-0 space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="tech-label text-text-muted">Core Focus Areas</span>
                <Badge variant="primary">{profile.interests.length} Tracks</Badge>
              </div>

              <ul className="space-y-4">
                {FOCUS_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <li key={pillar.id} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-heading text-sm font-semibold text-text">
                          {pillar.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                          {pillar.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-border pt-4 space-y-2.5">
                <p className="tech-label text-text-muted">Verified Coding Profiles</p>
                <div className="flex flex-wrap gap-2">
                  {profile.codingProfiles.map((cp) => (
                    <ExternalLink
                      key={cp.id}
                      href={cp.url}
                      showIcon
                      className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 font-mono text-xs text-text-secondary hover:border-primary hover:text-primary"
                    >
                      {cp.id === 'hackerrank' ? (
                        <Award className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
                      ) : (
                        <Code2 className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      )}
                      <span>{cp.platform}</span>
                    </ExternalLink>
                  ))}
                </div>
                <p className="font-mono text-[11px] text-text-muted">
                  HackerRank: 5 stars in C &middot; 3 stars in Python
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionContainer>
  );
}
