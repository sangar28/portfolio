import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink as ExternalLinkIcon,
  FolderGit2,
  GitBranch,
  Trophy,
  User,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ExternalLink } from '../components/common/ExternalLink';
import { MagneticButton } from '../components/common/MagneticButton';
import { Reveal } from '../components/common/Reveal';
import { SectionContainer } from '../components/common/SectionContainer';
import { TiltCard } from '../components/common/TiltCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { usePageMetadata } from '../hooks/useDocumentTitle';
import { ProjectPreviewMedia } from '../sections/Projects/ProjectPreviewMedia';
import { cn } from '../utils/cn';

function getScopePresentation(type) {
  const normalized = String(type).toLowerCase();
  if (normalized.includes('team')) {
    return { variant: 'secondary', icon: <Users className="h-3 w-3" /> };
  }
  if (normalized.includes('freshathon')) {
    return { variant: 'accent', icon: <Trophy className="h-3 w-3" /> };
  }
  return { variant: 'primary', icon: <User className="h-3 w-3" /> };
}

export function ProjectsPage() {
  usePageMetadata({
    title: `Projects | ${profile.ownerName}`,
    description: `Browse ${projects.length} verified engineering projects by ${profile.ownerName}, covering Java, Spring Boot, React, PostgreSQL, and web API builds.`,
    path: '/projects',
  });
  const [selectedType, setSelectedType] = useState('All');

  const filterOptions = useMemo(() => {
    const types = Array.from(new Set(projects.map((project) => project.type)));
    return ['All', ...types];
  }, []);

  const visibleProjects = useMemo(() => {
    if (selectedType === 'All') {
      return projects;
    }
    return projects.filter((project) => project.type === selectedType);
  }, [selectedType]);

  return (
    <SectionContainer containerClassName="space-y-12">
      <Reveal triggerOnMount>
        <header className="space-y-8 border-b border-border pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Workspace</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" icon={<FolderGit2 className="h-3 w-3" />}>
                {projects.length} Verified Projects
              </Badge>
              <Badge variant="default">Solo &amp; Team Builds</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionHeader
                as="h1"
                eyebrow="Engineering Archive"
                heading="Projects & Case Studies"
                description="Full-stack platforms, collaborative team systems, frontend web apps, and innovation builds engineered with clarity and practical problem-solving."
              />
            </div>

            <div className="flex flex-wrap gap-6 border-t border-border pt-4 lg:col-span-4 lg:justify-end lg:border-t-0 lg:pt-0">
              <div>
                <p className="tech-label text-text-muted">Showing</p>
                <p className="mt-1 font-heading text-2xl font-bold text-text">
                  {String(visibleProjects.length).padStart(2, '0')}
                  <span className="ml-1 font-mono text-xs font-normal text-text-muted">
                    / {String(projects.length).padStart(2, '0')}
                  </span>
                </p>
              </div>
              <div className="border-l border-border pl-6">
                <p className="tech-label text-text-muted">Focus</p>
                <p className="mt-1 font-mono text-xs text-text-secondary sm:text-sm">
                  Architecture &amp; Delivery
                </p>
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2 pt-1"
          >
            {filterOptions.map((option) => {
              const isSelected = selectedType === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedType(option)}
                  className={cn(
                    'inline-flex h-9 items-center rounded-full border px-4 font-mono text-xs font-medium transition-all duration-200',
                    isSelected
                      ? 'border-primary/60 bg-primary-soft text-primary shadow-[0_0_0_1px_rgba(78,140,255,0.2)]'
                      : 'border-border bg-surface/85 text-text-secondary hover:border-border-strong hover:text-text'
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </header>
      </Reveal>

      <div className="space-y-8">
        {visibleProjects.map((project, visibleIdx) => {
          const originalIndex = projects.findIndex((entry) => entry.slug === project.slug);
          const isReversedOnDesktop = visibleIdx % 2 === 1;
          const scopeBadge = getScopePresentation(project.type);
          const isTeam = String(project.type).toLowerCase().includes('team');

          return (
            <Reveal
              key={project.slug}
              triggerOnMount
              delay={Math.min(visibleIdx * 0.05, 0.2)}
            >
              <TiltCard maxTilt={1.8}>
                <article className="group relative overflow-hidden rounded-2xl border border-border-strong bg-surface/95 shadow-[var(--shadow-sm)] transition-colors duration-200 hover:border-primary/50 hover:shadow-[var(--shadow-md)]">
                  <div
                    aria-hidden="true"
                    className="h-px w-full bg-gradient-to-r from-primary via-secondary to-accent opacity-70 transition-opacity group-hover:opacity-100"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={cn(
                        'lg:col-span-5',
                        isReversedOnDesktop && 'lg:order-2'
                      )}
                    >
                      <ProjectPreviewMedia
                        project={project}
                        index={originalIndex}
                        featured
                        className={cn(
                          isReversedOnDesktop && 'lg:border-r-0 lg:border-l'
                        )}
                      />
                    </div>

                    <div
                      className={cn(
                        'flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7',
                        isReversedOnDesktop && 'lg:order-1'
                      )}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant={scopeBadge.variant} icon={scopeBadge.icon}>
                              {project.type}
                            </Badge>
                            {project.recognition && (
                              <Badge variant="success" icon={<Trophy className="h-3 w-3" />}>
                                {project.recognition}
                              </Badge>
                            )}
                          </div>

                          <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
                            {project.role && <span>{project.role}</span>}
                            {project.role && (project.year || project.duration) && (
                              <span aria-hidden="true">&middot;</span>
                            )}
                            {project.year && <span>{project.year}</span>}
                            {project.year && project.duration && (
                              <span aria-hidden="true">/</span>
                            )}
                            {project.duration && <span>{project.duration}</span>}
                          </div>
                        </div>

                        <h2 className="font-heading text-2xl font-bold leading-snug text-text sm:text-[1.7rem]">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="transition-colors hover:text-primary"
                          >
                            {project.title}
                          </Link>
                        </h2>

                        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                          {project.description}
                        </p>

                        {(project.teamScope ||
                          (typeof project.contribution === 'string' && project.contribution)) && (
                          <div
                            className={cn(
                              'border-l-2 pl-3.5 text-xs leading-relaxed text-text-muted sm:text-sm',
                              isTeam ? 'border-secondary/60' : 'border-primary/50'
                            )}
                          >
                            {project.teamScope ?? project.contribution}
                          </div>
                        )}

                        {project.technologies.length > 0 && (
                          <ul
                            className="flex flex-wrap gap-1.5 pt-1"
                            aria-label={`${project.title} technologies`}
                          >
                            {project.technologies.map((tech) => (
                              <li key={`${project.slug}-${tech}`}>
                                <Badge variant="default">{tech}</Badge>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                        <div className="flex flex-wrap items-center gap-4">
                          {project.repositoryUrl && (
                            <ExternalLink
                              href={project.repositoryUrl}
                              className="font-mono text-xs font-medium text-text-secondary hover:text-primary"
                            >
                              <GitBranch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Repository</span>
                            </ExternalLink>
                          )}

                          {project.liveUrl && (
                            <ExternalLink
                              href={project.liveUrl}
                              className="font-mono text-xs font-medium text-accent-text hover:text-primary"
                            >
                              <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>Live Demo</span>
                            </ExternalLink>
                          )}

                          {!project.repositoryUrl && !project.liveUrl && (
                            <span className="font-mono text-[11px] text-text-muted">
                              Verified Project Expo Case Study
                            </span>
                          )}
                        </div>

                        <MagneticButton strength={4}>
                          <Button
                            to={`/projects/${project.slug}`}
                            variant={originalIndex === 0 ? 'primary' : 'secondary'}
                            size="sm"
                            leftIcon={<FolderGit2 className="h-3.5 w-3.5" />}
                            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                          >
                            View Case Study
                          </Button>
                        </MagneticButton>
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </SectionContainer>
  );
}

export default ProjectsPage;
