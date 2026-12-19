import { ArrowLeft, Calendar, Clock, ExternalLink as ExternalLinkIcon, GitBranch, Trophy, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../components/common/Reveal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export function ProjectHero({ project, index }) {
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <Reveal triggerOnMount>
      <header className="space-y-6 border-b border-border pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects Archive</span>
          </Link>

          <span className="font-mono text-xs text-text-muted">
            CASE STUDY // {formattedIndex}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="primary">{project.type}</Badge>
          {project.role && (
            <Badge variant="default" icon={<UserCheck className="h-3 w-3" />}>
              {project.role}
            </Badge>
          )}
          {project.duration && (
            <Badge variant="default" icon={<Clock className="h-3 w-3" />}>
              {project.duration}
            </Badge>
          )}
          {project.year && (
            <Badge variant="default" icon={<Calendar className="h-3 w-3" />}>
              {project.year}
            </Badge>
          )}
          {project.recognition && (
            <Badge variant="success" icon={<Trophy className="h-3 w-3" />}>
              {project.recognition}
            </Badge>
          )}
        </div>

        <div className="space-y-4">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-text sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {project.description}
          </p>
        </div>

        {(project.repositoryUrl || project.liveUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                external
                variant="primary"
                size="md"
                leftIcon={<ExternalLinkIcon className="h-4 w-4" />}
              >
                Open Live Site
              </Button>
            )}

            {project.repositoryUrl && (
              <Button
                href={project.repositoryUrl}
                external
                variant={project.liveUrl ? 'outline' : 'primary'}
                size="md"
                leftIcon={<GitBranch className="h-4 w-4" />}
              >
                View Repository
              </Button>
            )}
          </div>
        )}
      </header>
    </Reveal>
  );
}
