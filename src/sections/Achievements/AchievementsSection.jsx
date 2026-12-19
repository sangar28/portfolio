import { ArrowRight, Award, FileText, Sparkles, Trophy } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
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
      className="border-b border-border/70"
    >
      <div className="space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="05 / Achievements"
            heading="Recognition & Academic Distinction"
            headingId="achievements-heading"
            description="Verified project innovation honors and academic coursework performance."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary spotlight: Freshathon 2024 — EchoPolish */}
          {freshathon && (
            <Reveal className="lg:col-span-7">
              <article className="flex h-full flex-col justify-between rounded-xl border border-border-strong bg-surface p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-primary/45 sm:p-7">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                    <div className="inline-flex items-center gap-2 text-accent-text">
                      <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="tech-label">{freshathon.category}</span>
                    </div>
                    <Badge variant="success">{freshathon.year} Winner</Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold text-text sm:text-2xl">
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

                      <div className="space-y-2.5 rounded-lg border border-border bg-surface-muted/70 p-4">
                        <p className="tech-label text-text-muted">Verified Capabilities</p>
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {echoPolish.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs text-text-secondary"
                            >
                              <Sparkles
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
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
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Project Overview
                    </Button>
                  </div>
                )}
              </article>
            </Reveal>
          )}

          {/* Secondary distinction panel: NPTEL Design Thinking */}
          {nptel && (
            <Reveal delay={0.06} className="lg:col-span-5">
              <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-primary/45 sm:p-7">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                    <div className="inline-flex items-center gap-2 text-primary">
                      <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="tech-label">{nptel.category}</span>
                    </div>
                    <Badge variant="primary">{nptel.year}</Badge>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold text-text">
                      {nptel.courseTitle ?? nptel.name}
                    </h3>
                    <p className="font-mono text-xs text-text-secondary">
                      NPTEL / IIT Madras Certification Distinction
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-surface-elevated/60 p-4">
                    <div>
                      <p className="tech-label text-text-muted">Verified Score</p>
                      <p className="mt-1 font-heading text-3xl font-bold text-primary">
                        {nptel.score}
                      </p>
                    </div>
                    <div>
                      <p className="tech-label text-text-muted">Grade Standing</p>
                      <div className="mt-2">
                        <Badge variant="success">{nptel.grade ?? 'Elite'}</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-6 border-t border-border pt-4 font-mono text-xs text-text-muted">
                  Issued {nptel.year} &middot; Verified coursework standing
                </p>
              </article>
            </Reveal>
          )}
        </div>
      </div>
    </SectionContainer>
  );
}
