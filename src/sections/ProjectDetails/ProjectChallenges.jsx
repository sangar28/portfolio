import { AlertCircle } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';

export function ProjectChallenges({ project }) {
  if (!project.challenges || project.challenges.length === 0) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.16}>
      <section aria-labelledby="project-challenges-heading" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-1.5 lg:col-span-4">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            <p className="tech-label text-primary">Engineering Notes</p>
          </div>
          <h2
            id="project-challenges-heading"
            className="font-heading text-2xl font-bold text-text sm:text-3xl"
          >
            Challenges &amp; Learnings
          </h2>
        </div>

        <ol className="divide-y divide-border border-y border-border lg:col-span-8">
          {project.challenges.map((challenge, idx) => (
            <li key={challenge} className="flex items-start gap-3.5 py-4.5">
              <span className="mt-0.5 font-mono text-xs text-text-muted">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <AlertCircle
                className="mt-1 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span className="text-sm leading-relaxed text-text-secondary sm:text-base">
                {challenge}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </Reveal>
  );
}
