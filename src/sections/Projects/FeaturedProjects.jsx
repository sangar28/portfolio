import {
  ArrowRight,
  ExternalLink as ExternalLinkIcon,
  FolderGit2,
  GitBranch,
  User,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ExternalLink } from '../../components/common/ExternalLink';
import { MagneticButton } from '../../components/common/MagneticButton';
import { Reveal } from '../../components/common/Reveal';
import { SectionContainer } from '../../components/common/SectionContainer';
import { TiltCard } from '../../components/common/TiltCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { projects } from '../../data/projects';
import { ProjectPreviewMedia } from './ProjectPreviewMedia';

const FEATURED_SLUGS = ['ipl-2026', 'quickbite', 'flixx'];

function ProjectScopeBadge({ type }) {
  const isTeam = String(type).toLowerCase().includes('team');
  return (
    <Badge
      variant={isTeam ? 'secondary' : 'primary'}
      icon={isTeam ? <Users className="h-3 w-3" /> : <User className="h-3 w-3" />}
    >
      {type}
    </Badge>
  );
}

export function FeaturedProjects() {
  const featuredProjects = FEATURED_SLUGS.map((slug) =>
    projects.find((project) => project.slug === slug)
  ).filter(Boolean);

  return (
    <SectionContainer
      id="projects"
      labelledBy="projects-heading"
      containerSize="wide"
      className="border-b border-border/70"
    >
      <div className="space-y-12">
        <Reveal>
          <div className="flex flex-col items-center gap-6 text-center">
            <SectionHeader
              align="center"
              eyebrow="Selected Work"
              heading="Featured Projects"
              headingId="projects-heading"
              description="Full-stack and frontend applications combining clean Java/Spring Boot architectures with responsive React interfaces."
            />

            <MagneticButton strength={4}>
              <Button
                to="/projects"
                variant="secondary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                View All Projects
              </Button>
            </MagneticButton>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => {
            const isTeam = String(project.type).toLowerCase().includes('team');

            return (
              <Reveal key={project.slug} delay={index * 0.05} className="h-full">
                <TiltCard maxTilt={2.2}>
                  <article className="glass-panel group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-strong shadow-[var(--shadow-sm)] transition-all duration-200 hover:border-primary/50 hover:shadow-[var(--shadow-md)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px gradient-brand opacity-80"
                    />

                    <ProjectPreviewMedia project={project} index={index} />

                    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                      <div className="space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <ProjectScopeBadge type={project.type} />
                          <div className="flex items-center gap-1.5 font-mono text-xs text-text-muted">
                            {project.year && <span>{project.year}</span>}
                            {project.year && project.duration && <span aria-hidden="true">/</span>}
                            {project.duration && <span>{project.duration}</span>}
                          </div>
                        </div>

                        <h3 className="font-heading text-xl font-bold leading-snug text-text">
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

                        {isTeam && project.teamScope && (
                          <p className="border-l-2 border-secondary/60 pl-3 text-xs leading-relaxed text-text-muted">
                            {project.teamScope}
                          </p>
                        )}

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

                      <div className="space-y-3.5 border-t border-border pt-4">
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

                        <Button
                          to={`/projects/${project.slug}`}
                          variant={index === 0 ? 'primary' : 'secondary'}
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
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
