import { Briefcase, Calendar, Clock, MapPin, Users } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { Badge } from '../../components/ui/Badge';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { experiences } from '../../data/experience';

export function ExperienceSection({ items = experiences }) {
  return (
    <SectionContainer
      id="experience"
      labelledBy="experience-heading"
      className="border-b border-border/70"
    >
      <div className="space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="04 / Experience"
            heading="Engineering Internships"
            headingId="experience-heading"
            description="Hands-on industry internships delivering full-stack web applications in collaborative offline team environments."
          />
        </Reveal>

        <ol className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-border md:before:left-[191px]">
          {items.map((item, index) => {
            const displayTimeframe = item.period ? `${item.period} (${item.year})` : String(item.year);

            return (
              <li key={item.id} className="relative pl-10 md:pl-0">
                <Reveal delay={index * 0.06}>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-[172px_minmax(0,1fr)] md:gap-10">
                    {/* Timeline node dot */}
                    <span
                      aria-hidden="true"
                      className="absolute top-5 left-[9px] inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-primary bg-bg md:left-[185px]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    </span>

                    {/* Left rail: verified year & duration metadata */}
                    <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end md:pt-3 md:text-right">
                      <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-primary">
                        <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{displayTimeframe}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-text-muted">
                        <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{item.duration}</span>
                      </span>
                    </div>

                    {/* Right rail: organization, role, description & verified highlights */}
                    <article className="min-w-0 rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] transition-colors hover:border-primary/40 sm:p-6">
                      <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-start">
                        <div className="space-y-1">
                          <div className="inline-flex items-center gap-2 text-primary">
                            <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span className="tech-label">{item.organization}</span>
                          </div>
                          <h3 className="font-heading text-xl font-semibold text-text">
                            {item.role}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="default" icon={<MapPin className="h-3 w-3" />}>
                            {item.mode}
                          </Badge>
                          <Badge variant="primary" icon={<Users className="h-3 w-3" />}>
                            {item.type}
                          </Badge>
                        </div>
                      </div>

                      <div className="mt-4 space-y-4">
                        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                          {item.description}
                        </p>

                        {item.highlights && item.highlights.length > 0 && (
                          <ul
                            className="flex flex-wrap gap-2"
                            aria-label={`${item.organization} verified experience areas`}
                          >
                            {item.highlights.map((highlight) => (
                              <li
                                key={`${item.id}-${highlight}`}
                                className="rounded-md border border-border bg-surface-muted/80 px-2.5 py-1 font-mono text-xs text-text-secondary"
                              >
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionContainer>
  );
}
