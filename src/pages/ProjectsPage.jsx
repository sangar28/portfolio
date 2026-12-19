import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink as ExternalLinkIcon, FolderGit2, GitBranch, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ExternalLink } from '../components/common/ExternalLink';
import { Reveal } from '../components/common/Reveal';
import { SectionContainer } from '../components/common/SectionContainer';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { usePageMetadata } from '../hooks/useDocumentTitle';
import { ProjectPreviewMedia } from '../sections/Projects/ProjectPreviewMedia';
import { cn } from '../utils/cn';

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
    <SectionContainer containerClassName="space-y-10">
      <Reveal triggerOnMount>
        <div className="space-y-6 border-b border-border pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Workspace</span>
            </Link>

            <Badge variant="primary" icon={<FolderGit2 className="h-3 w-3" />}>
              {projects.length} Verified Projects
            </Badge>
          </div>

          <SectionHeader
            as="h1"
            eyebrow="Engineering Archive"
            heading="Projects & Case Studies"
            description="Full-stack platforms, collaborative team systems, frontend web apps, and innovation builds engineered with clarity and practical problem-solving."
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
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
                    'inline-flex h-8 items-center rounded-lg border px-3 font-mono text-xs font-medium transition-colors',
                    isSelected
                      ? 'border-primary/50 bg-primary-soft text-primary'
                      : 'border-border bg-surface text-text-secondary hover:border-border-strong hover:text-text'
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => {
          const originalIndex = projects.findIndex((entry) => entry.slug === project.slug);

          return (
            <Reveal key={project.slug} triggerOnMount delay={originalIndex * 0.04} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[var(--shadow-md)]">
                <ProjectPreviewMedia project={project} index={originalIndex} />

                <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="tech-label text-primary">{project.type}</span>
                      <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
                        {project.role && <span>{project.role}</span>}
                        {project.role && project.year && <span aria-hidden="true">&middot;</span>}
                        {project.year && <span>{project.year}</span>}
                      </div>
                    </div>

                    <h2 className="font-heading text-xl font-semibold leading-snug text-text">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="transition-colors hover:text-primary"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    {project.recognition && (
                      <div>
                        <Badge variant="success" icon={<Trophy className="h-3 w-3" />}>
                          {project.recognition}
                        </Badge>
                      </div>
                    )}

                    <p className="text-sm leading-relaxed text-text-secondary">
                      {project.description}
                    </p>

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

                  <div className="space-y-3 border-t border-border pt-4">
                    {(project.repositoryUrl || project.liveUrl) && (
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
                      </div>
                    )}

                    <Button
                      to={`/projects/${project.slug}`}
                      variant="secondary"
                      size="sm"
                      className="w-full justify-between"
                      leftIcon={<FolderGit2 className="h-3.5 w-3.5" />}
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      View Case Study
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionContainer>
  );
}

export default ProjectsPage;
