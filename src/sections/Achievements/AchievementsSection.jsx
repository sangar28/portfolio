import { ArrowRight, Award, FileText, Sparkles, Trophy } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { TiltCard } from '../../components/common/TiltCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { achievements } from '../../data/achievements';
import { projects } from '../../data/projects';

export function AchievementsSection({ items = achievements }) {
  const freshathon = items.find((item) => item.id === 'freshathon-2024');
  const nptel = items.find((item) => item.id === 'nptel-design-thinking-2026');
  const echoPolish = freshathon?.projectSlug
    ? projects.find((project) => project.slug === freshathon.projectSlug)
    : null;

  return (
    <SectionContainer
      id="achievements"
      labelledBy="achievements-heading"
      containerSize="wide"
      className="border-b border-border/70"
    >
      <div className="space-y-12">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Recognition"
            heading="Achievements"
            headingId="achievements-heading"
            description="Verified project expo recognition and academic coursework distinctions."
          />
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Primary spotlight: Freshathon 2024 — EchoPolish */}
          {freshathon && (
            <Reveal className="lg:col-span-7">
              <TiltCard maxTilt={2}>
                <article className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-strong p-6 shadow-[var(--shadow-md)] transition-colors hover:border-primary/50 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-85"
                  />

                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                      <div className="inline-flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="gradient-brand inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-[var(--shadow-sm)]"
                        >
                          <Trophy className="h-4 w-4" />
                        </span>
                        <span className="tech-label text-accent-text">{freshathon.category}</span>
                      </div>
                      <Badge variant="success" dot>
                        {freshathon.year} Winner
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-2xl font-bold text-text">
                        {freshathon.name}
                      </h3>
                      <p className="font-mono text-xs font-medium text-primary">
                        {echoPolish ? echoPolish.title : freshathon.project}
                      </p>
                    </div>

                    {echoPolish && (
                      <>
                        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                          {echoPolish.description}
                        </p>

                        <div className="rounded-xl border border-border bg-surface-elevated/60 p-4">
                          <p className="tech-label text-text-muted">Verified Capabilities</p>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {echoPolish.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary sm:text-sm"
                              >
                                <Sparkles
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                                  aria-hidden="true"
                                />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}
                  </div>

                  {echoPolish && (
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                        <FileText className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span>Includes corrected PDF export</span>
                      </span>

                      <Button
                        to={`/projects/${echoPolish.slug}`}
                        variant="secondary"
                        size="sm"
                        rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                      >
                        Project Overview
                      </Button>
                    </div>
                  )}
                </article>
              </TiltCard>
            </Reveal>
          )}

          {/* Secondary distinction card: NPTEL Design Thinking */}
          {nptel && (
            <Reveal delay={0.06} className="lg:col-span-5">
              <TiltCard maxTilt={2}>
                <article className="glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-strong p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-primary/50 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-85"
                  />

                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                      <div className="inline-flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="gradient-brand inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-[var(--shadow-sm)]"
                        >
                          <Award className="h-4 w-4" />
                        </span>
                        <span className="tech-label text-primary">{nptel.category}</span>
                      </div>
                      <Badge variant="primary">{nptel.year}</Badge>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-2xl font-bold text-text">
                        {nptel.courseTitle ?? nptel.name}
                      </h3>
                      <p className="font-mono text-xs text-text-secondary">
                        NPTEL / IIT Madras Certification Distinction
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-surface-elevated/60 p-4">
                      <div>
                        <p className="tech-label text-text-muted">Verified Score</p>
                        <p className="mt-1 font-heading text-4xl font-bold gradient-text-brand">
                          {nptel.score}
                        </p>
                      </div>
                      <div className="flex flex-col justify-center">
                        <p className="tech-label text-text-muted">Grade Standing</p>
                        <div className="mt-2">
                          <Badge variant="success" dot>
                            {nptel.grade ?? 'Elite'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 border-t border-border pt-4 font-mono text-xs text-text-muted">
                    Issued {nptel.year} &middot; Verified coursework standing
                  </p>
                </article>
              </TiltCard>
            </Reveal>
          )}
        </div>
      </div>
    </SectionContainer>
  );
}
