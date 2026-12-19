import { Cpu } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { Badge } from '../../components/ui/Badge';

export function ProjectTechStack({ project }) {
  if (!project.technologies || project.technologies.length === 0) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.08}>
      <section aria-labelledby="project-stack-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-1.5 lg:col-span-4">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            <p className="tech-label text-primary">Technology Stack</p>
          </div>
          <h2 id="project-stack-heading" className="font-heading text-2xl font-bold text-text sm:text-3xl">
            Verified Technologies
          </h2>
        </div>

        <div className="rounded-2xl border border-border bg-surface/85 p-5 shadow-[var(--shadow-sm)] sm:p-6 lg:col-span-8">
          <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-text-muted">
            <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Tools &amp; frameworks verified for this build</span>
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
