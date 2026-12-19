import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { Badge } from '../../components/ui/Badge';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { education } from '../../data/education';
import { cn } from '../../utils/cn';

export function EducationSection({ items = education }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <SectionContainer
      id="education"
      labelledBy="education-heading"
      containerSize="wide"
      className="border-b border-border/70"
    >
      <div className="space-y-12">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Journey"
            heading="Education"
            headingId="education-heading"
            description="Verified institutional and degree details."
          />
        </Reveal>

        <ol className="relative space-y-8 before:absolute before:top-3 before:bottom-3 before:left-5 before:w-0.5 before:gradient-brand before:opacity-45 md:before:left-1/2 md:before:-translate-x-1/2">
          {items.map((item, index) => {
            const isRightSide = index % 2 === 1;
            return (
              <li
                key={item.id}
                className="relative pl-12 md:grid md:grid-cols-2 md:items-center md:gap-12 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="gradient-brand absolute top-6 left-1.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full text-white shadow-[var(--shadow-glow)] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>

                <div
                  className={cn(
                    'min-w-0',
                    isRightSide ? 'md:col-start-2' : 'md:col-start-1'
                  )}
                >
                  <Reveal delay={index * 0.05}>
                    <article className="glass-panel relative overflow-hidden rounded-2xl border border-border-strong p-6 shadow-[var(--shadow-sm)]">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-accent-text">
                            {item.institution}
                          </span>
                          {item.period && (
                            <Badge variant="default" icon={<Calendar className="h-3 w-3" />}>
                              {item.period}
                            </Badge>
                          )}
                        </div>

                        {item.degree && (
                          <h3 className="font-heading text-lg font-bold text-text">
                            {item.degree}
                          </h3>
                        )}

                        {item.department && (
                          <p className="inline-flex items-center gap-1.5 text-sm text-text-secondary">
                            <BookOpen
                              className="h-3.5 w-3.5 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            <span>{item.department}</span>
                          </p>
                        )}

                        {item.highlights && item.highlights.length > 0 && (
                          <ul className="space-y-1 border-t border-border pt-3 text-xs text-text-secondary">
                            {item.highlights.map((highlight) => (
                              <li key={`${item.id}-${highlight}`}>{highlight}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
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
