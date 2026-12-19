import { Check, UserCheck } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';

export function ProjectContributions({ project }) {
  if (!project.contribution && !project.teamScope) {
    return null;
  }

  const contributionItems = Array.isArray(project.contribution)
    ? project.contribution
    : project.contribution
      ? [project.contribution]
      : [];

  return (
    <Reveal triggerOnMount delay={0.12}>
      <section aria-labelledby="project-contributions-heading" className="space-y-5">
        <div className="space-y-1">
          <p className="tech-label text-primary">Role &amp; Ownership</p>
          <h2
            id="project-contributions-heading"
            className="font-heading text-2xl font-bold text-text"
          >
            Individual Contributions
          </h2>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)] sm:p-6 space-y-4">
          {project.teamScope && (
            <div className="flex items-start gap-3 border-b border-border pb-4">
              <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-text-secondary">
                {project.teamScope}
              </p>
            </div>
          )}

          {contributionItems.length > 0 && (
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {contributionItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </Reveal>
  );
}
