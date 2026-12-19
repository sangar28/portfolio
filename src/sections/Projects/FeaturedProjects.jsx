import { ArrowRight, ExternalLink as ExternalLinkIcon, FolderGit2, GitBranch } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ExternalLink } from '../../components/common/ExternalLink';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { projects } from '../../data/projects';
import { ProjectPreviewMedia } from './ProjectPreviewMedia';

const FEATURED_SLUGS = ['ipl-2026', 'quickbite', 'flixx'];

export function FeaturedProjects() {
  const featuredProjects = FEATURED_SLUGS.map((slug) =>
    projects.find((project) => project.slug === slug)
  ).filter(Boolean);

  return (
    <SectionContainer
      id="projects"
      labelledBy="projects-heading"
      className="border-b border-border/70"
    >
      <div className="space-y-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="03 / Featured Work"
              heading="Selected Engineering Projects"
              headingId="projects-heading"
              description="Full-stack and frontend systems built with Java, Spring Boot, React, PostgreSQL, and modern web APIs."
            />

            <Button
              to="/projects"
              variant="outline"
              size="md"
              className="self-start sm:self-auto"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View All Projects
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[var(--shadow-md)]">
                <ProjectPreviewMedia project={project} index={index} />

                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="tech-label text-primary">{project.type}</span>
                      {project.year && (
                        <span className="font-mono text-xs text-text-muted">{project.year}</span>
                      )}
                    </div>

                    <h3 className="font-heading text-lg font-semibold leading-snug text-text">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="transition-colors hover:text-primary"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-text-secondary">
                      {project.description}
                    </p>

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
                  </div>

                  <div className="space-y-3 border-t border-border pt-4">
                    <div className="flex flex-wrap items-center gap-3">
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

                    <Button
                      to={`/projects/${project.slug}`}
                      variant="secondary"
                      size="sm"
                      className="w-full justify-between"
                      leftIcon={<FolderGit2 className="h-3.5 w-3.5" />}
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Project Details
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
