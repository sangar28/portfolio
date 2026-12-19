import { Briefcase, Calendar, Clock, MapPin, Users } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { TiltCard } from '../../components/common/TiltCard';
import { Badge } from '../../components/ui/Badge';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { experiences } from '../../data/experience';
import { cn } from '../../utils/cn';

export function ExperienceSection({ items = experiences }) {
  return (
    <SectionContainer
      id="experience"
      labelledBy="experience-heading"
      containerSize="wide"
      className="border-b border-border/70"
    >
      <div className="space-y-12">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Internships"
            heading="Experience"
            headingId="experience-heading"
            description="Verified offline internship engagements delivering collaborative full-stack web applications."
          />
        </Reveal>

        <ol className="relative space-y-8 before:absolute before:top-3 before:bottom-3 before:left-5 before:w-0.5 before:gradient-brand before:opacity-45 md:before:left-1/2 md:before:-translate-x-1/2">
          {items.map((item, index) => {
            const displayTimeframe = item.period ? `${item.period} (${item.year})` : String(item.year);
            const isRightSide = index % 2 === 1;

            return (
              <li
                key={item.id}
                className="relative pl-12 md:grid md:grid-cols-2 md:items-center md:gap-12 md:pl-0"
              >
                {/* Centered gradient timeline node */}
                <span
                  aria-hidden="true"
                  className="gradient-brand absolute top-6 left-1.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full text-white shadow-[var(--shadow-glow)] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                >
                  <Briefcase className="h-3.5 w-3.5" />
                </span>

                <div
                  className={cn(
                    'min-w-0',
                    isRightSide ? 'md:col-start-2' : 'md:col-start-1'
                  )}
                >
                  <Reveal delay={index * 0.06}>
                    <TiltCard maxTilt={2}>
                      <article className="glass-panel relative overflow-hidden rounded-2xl border border-border-strong p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-primary/50 sm:p-7">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-75"
                        />

                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent-text">
                              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{displayTimeframe}</span>
                            </span>

                            <span className="inline-flex items-center gap-1 font-mono text-xs text-text-muted">
                              <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>{item.duration}</span>
                            </span>
                          </div>

                          <div className="space-y-1">
                            <p className="tech-label text-primary">{item.organization}</p>
                            <h3 className="font-heading text-xl font-bold text-text">
                              {item.role}
                            </h3>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="default" icon={<MapPin className="h-3 w-3" />}>
                              {item.mode}
                            </Badge>
                            <Badge variant="secondary" icon={<Users className="h-3 w-3" />}>
                              {item.type}
                            </Badge>
                          </div>

                          <p className="text-sm leading-relaxed text-text-secondary">
                            {item.description}
                          </p>

                          {item.highlights && item.highlights.length > 0 && (
                            <ul
                              className="flex flex-wrap gap-1.5 pt-1"
                              aria-label={`${item.organization} verified experience areas`}
                            >
                              {item.highlights.map((highlight) => (
                                <li
                                  key={`${item.id}-${highlight}`}
                                  className="rounded-lg border border-border bg-surface-elevated/70 px-2.5 py-1 font-mono text-xs text-text-secondary"
                                >
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </article>
                    </TiltCard>
                  </Reveal>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionContainer>
  );
}
