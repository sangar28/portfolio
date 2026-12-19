import { Lightbulb, Target } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';

export function ProjectOverview({ project }) {
  if (!project.problem && !project.solution) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.04}>
      <section aria-labelledby="project-overview-heading" className="space-y-5">
        <div className="space-y-1">
          <p className="tech-label text-primary">Problem &amp; Solution</p>
          <h2 id="project-overview-heading" className="font-heading text-2xl font-bold text-text">
            Engineering Context
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {project.problem && (
            <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-warning-text">
                <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-heading text-base font-semibold text-text">
                  Problem Statement
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-text-secondary">
                {project.problem}
              </p>
            </div>
          )}

          {project.solution && (
            <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-accent-text">
                <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-heading text-base font-semibold text-text">
                  Implemented Solution
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-text-secondary">
                {project.solution}
              </p>
            </div>
          )}
        </div>
      </section>
    </Reveal>
  );
}
