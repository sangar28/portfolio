import { AlertCircle } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';

export function ProjectChallenges({ project }) {
  if (!project.challenges || project.challenges.length === 0) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.16}>
      <section aria-labelledby="project-challenges-heading" className="space-y-5">
        <div className="space-y-1">
          <p className="tech-label text-primary">Engineering Notes</p>
          <h2
            id="project-challenges-heading"
            className="font-heading text-2xl font-bold text-text"
          >
            Challenges &amp; Learnings
          </h2>
        </div>

        <ul className="space-y-3">
          {project.challenges.map((challenge) => (
            <li
              key={challenge}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-sm)]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="text-sm leading-relaxed text-text-secondary">{challenge}</span>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  );
}
