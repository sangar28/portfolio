import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { Badge } from '../../components/ui/Badge';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { education } from '../../data/education';

export function EducationSection({ items = education }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <SectionContainer
      id="education"
      labelledBy="education-heading"
      className="border-b border-border/70"
    >
      <div className="space-y-10">
        <Reveal>
          <SectionHeader
            eyebrow="07 / Education"
            heading="Academic Background"
            headingId="education-heading"
            description="Verified institutional and degree details."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className="flex h-full flex-col justify-between gap-4 rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-sm)]">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-primary">
                      <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.institution}</span>
                    </span>
                    {item.period && (
                      <Badge variant="default" icon={<Calendar className="h-3 w-3" />}>
                        {item.period}
                      </Badge>
                    )}
                  </div>

                  {item.degree && (
                    <h3 className="font-heading text-lg font-semibold text-text">
                      {item.degree}
                    </h3>
                  )}

                  {item.department && (
                    <p className="inline-flex items-center gap-1.5 text-sm text-text-secondary">
                      <BookOpen className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item.department}</span>
                    </p>
                  )}

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-1.5 border-t border-border pt-3 text-xs text-text-secondary">
                      {item.highlights.map((highlight) => (
                        <li key={`${item.id}-${highlight}`}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
