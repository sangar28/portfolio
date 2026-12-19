import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../components/common/Reveal';

export function ProjectNavigation({ previousProject, nextProject }) {
  if (!previousProject && !nextProject) {
    return null;
  }

  return (
    <Reveal triggerOnMount delay={0.18}>
      <nav
        aria-label="Project case study navigation"
        className="grid grid-cols-1 gap-4 border-t border-border pt-8 sm:grid-cols-2"
      >
        {previousProject ? (
          <Link
            to={`/projects/${previousProject.slug}`}
            className="group flex flex-col justify-between gap-2 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/45"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted group-hover:text-primary">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous Project</span>
            </span>
            <span className="font-heading text-base font-semibold text-text">
              {previousProject.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-2 rounded-xl border border-border bg-surface p-5 text-left transition-colors hover:border-primary/45 sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted group-hover:text-primary sm:justify-end">
              <span>Next Project</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-heading text-base font-semibold text-text">
              {nextProject.title}
            </span>
          </Link>
        )}
      </nav>
    </Reveal>
  );
}
