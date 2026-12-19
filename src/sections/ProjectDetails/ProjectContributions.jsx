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
      <section aria-labelledby="project-contributions-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-1.5 lg:col-span-4">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            <p className="tech-label text-primary">Role &amp; Ownership</p>
          </div>
          <h2
            id="project-contributions-heading"
            className="font-heading text-2xl font-bold text-text sm:text-3xl"
          >
            Individual Contributions
          </h2>
        </div>

        <div className="space-y-5 border-y border-border py-6 lg:col-span-8">
          {project.teamScope && (
            <div className="flex items-start gap-3 border-l-2 border-secondary/60 pl-4">
              <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                {project.teamScope}
              </p>
            </div>
          )}

          {contributionItems.length > 0 && (
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {contributionItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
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
