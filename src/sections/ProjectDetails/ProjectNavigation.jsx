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
        className="grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2"
      >
        {previousProject ? (
          <Link
            to={`/projects/${previousProject.slug}`}
            className="group flex flex-col justify-between gap-2 rounded-2xl border border-border bg-surface/85 p-6 transition-all duration-200 hover:border-primary/50 hover:bg-surface"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted transition-colors group-hover:text-primary">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Previous Project</span>
            </span>
            <span className="font-heading text-lg font-bold text-text">
              {previousProject.title}
            </span>
            <span className="font-mono text-[11px] text-text-muted">{previousProject.type}</span>
          </Link>
        ) : (
          <div />
        )}

        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-2 rounded-2xl border border-border bg-surface/85 p-6 text-left transition-all duration-200 hover:border-primary/50 hover:bg-surface sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted transition-colors group-hover:text-primary sm:justify-end">
              <span>Next Project</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
            <span className="font-heading text-lg font-bold text-text">
              {nextProject.title}
            </span>
            <span className="font-mono text-[11px] text-text-muted">{nextProject.type}</span>
          </Link>
        )}
      </nav>
    </Reveal>
  );
}
