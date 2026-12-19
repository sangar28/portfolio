import { CheckCircle2 } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';

export function ProjectFeatures({ project }) {
  if (!project.features || project.features.length === 0) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.06}>
      <section aria-labelledby="project-features-heading" className="space-y-5">
        <div className="space-y-1">
          <p className="tech-label text-primary">Capabilities</p>
          <h2 id="project-features-heading" className="font-heading text-2xl font-bold text-text">
            Key Implemented Features
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-sm)]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                aria-hidden="true"
              />
              <span className="text-sm text-text-secondary">{feature}</span>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}
