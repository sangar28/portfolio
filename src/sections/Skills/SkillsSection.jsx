import { useState } from 'react';
import { Code2, Cpu, Database, Layout, Server, Terminal, Wrench } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { TiltCard } from '../../components/common/TiltCard';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { skillCategories } from '../../data/skills';
import { cn } from '../../utils/cn';

const CATEGORY_ICONS = {
  programming: Code2,
  'core-concepts': Cpu,
  backend: Server,
  database: Database,
  frontend: Layout,
  tools: Wrench,
};

export function SkillsSection() {
  const [activeCategoryId, setActiveCategoryId] = useState('all');

  const handleToggleCategory = (id) => {
    setActiveCategoryId((prev) => (prev === id ? 'all' : id));
  };

  return (
    <SectionContainer
      id="skills"
      labelledBy="skills-heading"
      containerSize="wide"
      className="border-b border-border/70"
    >
      <div className="space-y-10">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Toolbox"
            heading="Technical Skills"
            headingId="skills-heading"
            description="Verified programming languages, engineering fundamentals, backend frameworks, relational storage, frontend technologies, and tooling."
          />
        </Reveal>

        {/* Interactive category filter strip */}
        <Reveal delay={0.04}>
          <div
            role="group"
            aria-label="Select skill category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              aria-pressed={activeCategoryId === 'all'}
              onClick={() => setActiveCategoryId('all')}
              className={cn(
                'inline-flex h-8 items-center rounded-full border px-3.5 font-mono text-xs font-medium transition-all',
                activeCategoryId === 'all'
                  ? 'btn-gradient border-transparent'
                  : 'border-border bg-surface/85 text-text-secondary hover:border-border-strong hover:text-text'
              )}
            >
              All Categories
            </button>

            {skillCategories.map((category) => {
              const isSelected = activeCategoryId === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleToggleCategory(category.id)}
                  className={cn(
                    'inline-flex h-8 items-center rounded-full border px-3.5 font-mono text-xs font-medium transition-all',
                    isSelected
                      ? 'border-primary/60 bg-primary-soft text-primary'
                      : 'border-border bg-surface/85 text-text-secondary hover:border-border-strong hover:text-text'
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Reference-inspired 3x2 Technical Stack Cards (no fabricated percentages) */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Terminal;
            const isSelected = activeCategoryId === category.id;
            const isDimmed = activeCategoryId !== 'all' && !isSelected;

            return (
              <Reveal key={category.id} delay={index * 0.04} className="h-full">
                <TiltCard maxTilt={2}>
                  <article
                    className={cn(
                      'glass-panel relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border p-6 shadow-[var(--shadow-sm)] transition-all duration-200',
                      isSelected
                        ? 'border-primary/60 shadow-[var(--shadow-md)]'
                        : 'border-border hover:border-primary/45',
                      isDimmed && 'opacity-45'
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px gradient-brand opacity-70"
                    />

                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="gradient-brand inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-[var(--shadow-sm)]"
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <h3 className="font-heading text-lg font-bold text-text">
                            {category.label}
                          </h3>
                        </div>

                        <span className="font-mono text-xs text-text-muted">
                          {String(category.items.length).padStart(2, '0')}
                        </span>
                      </div>

                      <ul
                        className="flex flex-wrap gap-2"
                        aria-label={`${category.label} technologies`}
                      >
                        {category.items.map((item) => (
                          <li
                            key={`${category.id}-${item}`}
                            className={cn(
                              'rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors',
                              isSelected
                                ? 'border-primary/45 bg-primary-soft text-primary'
                                : 'border-border bg-surface-elevated/70 text-text-secondary hover:border-primary/35 hover:text-text'
                            )}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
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
