import { Cpu } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { Badge } from '../../components/ui/Badge';

export function ProjectTechStack({ project }) {
  if (!project.technologies || project.technologies.length === 0) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.08}>
      <section aria-labelledby="project-stack-heading" className="space-y-5">
        <div className="space-y-1">
          <p className="tech-label text-primary">Technology Stack</p>
          <h2 id="project-stack-heading" className="font-heading text-2xl font-bold text-text">
            Verified Technologies
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)]">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs text-text-muted">
            <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Tools &amp; frameworks used in this build</span>
          </div>

          <ul className="flex flex-wrap gap-2" aria-label="Project technology stack">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Badge variant="primary">{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Reveal>
  );
}
