import { Award, Code2, ExternalLink as ExternalLinkIcon, Star } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { TiltCard } from '../../components/common/TiltCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { codingProfiles } from '../../data/codingProfiles';

function getStarCount(highlightText) {
  const match = String(highlightText).match(/(\d+)\s+star/i);
  return match ? Number(match[1]) : 0;
}

export function CodingProfilesSection({ items = codingProfiles }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <SectionContainer
      id="coding"
      labelledBy="coding-heading"
      containerSize="wide"
      className="border-b border-border/70"
    >
      <div className="space-y-12">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Practice"
            heading="Coding Profiles"
            headingId="coding-heading"
            description="Verified competitive programming and problem-solving profiles across LeetCode and HackerRank."
          />
        </Reveal>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item, index) => {
            const isHackerRank = item.id === 'hackerrank';

            return (
              <Reveal key={item.id} delay={index * 0.06} className="h-full">
                <TiltCard maxTilt={2.2}>
                  <article className="glass-panel relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-border-strong p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-primary/50 sm:p-7">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-80"
                    />

                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={
                              isHackerRank
                                ? 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-success-border)] bg-success-soft font-mono text-sm font-bold text-success-text'
                                : 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-warning-border)] bg-warning-soft font-mono text-sm font-bold text-warning-text'
                            }
                          >
                            {isHackerRank ? 'HR' : 'LC'}
                          </span>
                          <div>
                            <h3 className="font-heading text-xl font-bold text-text">
                              {item.platform}
                            </h3>
                            <p className="font-mono text-xs text-text-muted">@{item.handle}</p>
                          </div>
                        </div>

                        <Badge variant={isHackerRank ? 'success' : 'primary'}>
                          Verified Profile
                        </Badge>
                      </div>

                      {item.highlights && item.highlights.length > 0 ? (
                        <ul className="space-y-2.5" aria-label={`${item.platform} verified highlights`}>
                          {item.highlights.map((highlight) => {
                            const stars = getStarCount(highlight);
                            return (
                              <li
                                key={highlight}
                                className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-elevated/60 px-3.5 py-2.5"
                              >
                                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text">
                                  <Award className="h-3.5 w-3.5 text-warning-text" aria-hidden="true" />
                                  <span>{highlight}</span>
                                </span>

                                {stars > 0 && (
                                  <span
                                    aria-hidden="true"
                                    className="inline-flex items-center gap-0.5 text-warning-text"
                                  >
                                    {Array.from({ length: stars }).map((_, starIdx) => (
                                      <Star
                                        key={starIdx}
                                        className="h-3 w-3 fill-current"
                                      />
                                    ))}
                                  </span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-elevated/60 px-4 py-3">
                          <Code2 className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                          <p className="text-xs leading-relaxed text-text-secondary">
                            Algorithmic problem solving in Java and Data Structures &amp; Algorithms.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-border pt-4">
                      <Button
                        href={item.url}
                        external
                        variant="primary"
                        size="md"
                        className="w-full"
                        rightIcon={<ExternalLinkIcon className="h-3.5 w-3.5" />}
                      >
                        Visit Profile
                      </Button>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
