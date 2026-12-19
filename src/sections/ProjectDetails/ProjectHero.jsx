import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink as ExternalLinkIcon,
  GitBranch,
  Trophy,
  User,
  UserCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MagneticButton } from '../../components/common/MagneticButton';
import { Reveal } from '../../components/common/Reveal';
import { TextMaskReveal } from '../../components/common/TextMaskReveal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

function getScopeVariant(type) {
  const normalized = String(type).toLowerCase();
  if (normalized.includes('team')) {
    return { variant: 'secondary', icon: <Users className="h-3 w-3" /> };
  }
  if (normalized.includes('freshathon')) {
    return { variant: 'accent', icon: <Trophy className="h-3 w-3" /> };
  }
  return { variant: 'primary', icon: <User className="h-3 w-3" /> };
}

export function ProjectHero({ project, index }) {
  const formattedIndex = String(index + 1).padStart(2, '0');
  const scope = getScopeVariant(project.type);

  const specCells = [
    { label: 'Scope', value: project.type },
    project.role && { label: 'Role', value: project.role },
    project.duration && { label: 'Timeline', value: project.duration },
    project.year && { label: 'Year', value: String(project.year) },
  ].filter(Boolean);

  return (
    <Reveal triggerOnMount>
      <header className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface/90 p-6 shadow-[var(--shadow-md)] sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-primary via-secondary to-accent opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="relative space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 font-medium text-text-secondary transition-colors hover:text-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Projects Archive</span>
              </Link>
              <span aria-hidden="true" className="text-border-strong">/</span>
              <span className="text-text-muted">{project.slug}</span>
            </nav>

            <span className="font-mono text-xs text-primary">
              CASE STUDY // {formattedIndex}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={scope.variant} icon={scope.icon}>
              {project.type}
            </Badge>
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
            <TextMaskReveal triggerOnMount>
              <h1 className="display-heading font-heading text-3xl font-bold text-text sm:text-5xl lg:text-[3.35rem]">
                {project.title}
              </h1>
            </TextMaskReveal>

            <p className="max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {project.description}
            </p>
          </div>

          {(project.repositoryUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.liveUrl && (
                <MagneticButton strength={5}>
                  <Button
                    href={project.liveUrl}
                    external
                    variant="primary"
                    size="md"
                    leftIcon={<ExternalLinkIcon className="h-4 w-4" />}
                  >
                    Open Live Site
                  </Button>
                </MagneticButton>
              )}

              {project.repositoryUrl && (
                <MagneticButton strength={4}>
                  <Button
                    href={project.repositoryUrl}
                    external
                    variant={project.liveUrl ? 'outline' : 'primary'}
                    size="md"
                    leftIcon={<GitBranch className="h-4 w-4" />}
                  >
                    View Repository
                  </Button>
                </MagneticButton>
              )}
            </div>
          )}

          {specCells.length > 0 && (
            <dl className="grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
              {specCells.map((cell) => (
                <div key={cell.label} className="space-y-1">
                  <dt className="tech-label text-text-muted">{cell.label}</dt>
                  <dd className="font-mono text-xs font-medium text-text sm:text-sm">
                    {cell.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>
    </Reveal>
  );
}
