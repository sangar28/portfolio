import { Lightbulb, Target } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';

export function ProjectOverview({ project }) {
  if (!project.problem && !project.solution) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.04}>
      <section aria-labelledby="project-overview-heading" className="space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            <p className="tech-label text-primary">Problem &amp; Solution</p>
          </div>
          <h2 id="project-overview-heading" className="font-heading text-2xl font-bold text-text sm:text-3xl">
            Engineering Context
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {project.problem && (
            <div className="space-y-3 py-6 md:py-8 md:pr-8">
              <div className="inline-flex items-center gap-2 text-warning-text">
                <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-heading text-lg font-semibold text-text">
                  Problem Statement
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                {project.problem}
              </p>
            </div>
          )}

          {project.solution && (
            <div className="space-y-3 py-6 md:py-8 md:pl-8">
              <div className="inline-flex items-center gap-2 text-accent-text">
                <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-heading text-lg font-semibold text-text">
                  Implemented Solution
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                {project.solution}
              </p>
            </div>
          )}
        </div>
      </section>
    </Reveal>
  );
}
