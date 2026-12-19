import { CheckCircle2 } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';

export function ProjectFeatures({ project }) {
  if (!project.features || project.features.length === 0) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.06}>
      <section aria-labelledby="project-features-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-1.5 lg:col-span-4">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            <p className="tech-label text-primary">Capabilities</p>
          </div>
          <h2 id="project-features-heading" className="font-heading text-2xl font-bold text-text sm:text-3xl">
            Key Implemented Features
          </h2>
        </div>

        <ul className="divide-y divide-border border-y border-border lg:col-span-8">
          {project.features.map((feature, idx) => (
            <li
              key={feature}
              className="flex items-center justify-between gap-4 py-4 transition-colors hover:bg-surface/40 sm:px-2"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="font-mono text-xs text-text-muted">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-text sm:text-base">{feature}</span>
              </div>
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-accent-text"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}
