import { useMemo } from 'react';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { SectionContainer } from '../components/common/SectionContainer';
import { Button } from '../components/ui/Button';
import { WorkspaceCard } from '../components/ui/WorkspaceCard';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { usePageMetadata } from '../hooks/useDocumentTitle';
import { ProjectArchitecture } from '../sections/ProjectDetails/ProjectArchitecture';
import { ProjectChallenges } from '../sections/ProjectDetails/ProjectChallenges';
import { ProjectContributions } from '../sections/ProjectDetails/ProjectContributions';
import { ProjectFeatures } from '../sections/ProjectDetails/ProjectFeatures';
import { ProjectGallery } from '../sections/ProjectDetails/ProjectGallery';
import { ProjectHero } from '../sections/ProjectDetails/ProjectHero';
import { ProjectNavigation } from '../sections/ProjectDetails/ProjectNavigation';
import { ProjectOverview } from '../sections/ProjectDetails/ProjectOverview';
import { ProjectTechStack } from '../sections/ProjectDetails/ProjectTechStack';
import { buildProjectJsonLd } from '../utils/seo';

export function ProjectDetailsPage() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((entry) => entry.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;

  const projectJsonLd = useMemo(
    () => (project ? buildProjectJsonLd(project) : null),
    [project]
  );

  usePageMetadata(
    project
      ? {
          title: `${project.title} | ${profile.ownerName}`,
          description: project.description,
          path: `/projects/${project.slug}`,
          jsonLd: projectJsonLd,
        }
      : {
          title: `Project Not Found | ${profile.ownerName}`,
          description: 'The requested project case study was not found.',
          path: `/projects/${slug ?? ''}`,
          noIndex: true,
        }
  );

  if (!project) {
    return (
      <SectionContainer>
        <WorkspaceCard className="mx-auto max-w-xl space-y-5 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-elevated">
            <AlertTriangle className="h-6 w-6 text-warning-text" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="tech-label text-primary">Unknown Project Slug</p>
            <h1 className="font-heading text-3xl font-bold text-text">Project Not Found</h1>
            <p className="text-sm text-text-secondary">
              No verified project matches{' '}
              <code className="rounded bg-surface-elevated px-1.5 py-0.5 text-text">{slug}</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              to="/projects"
              variant="primary"
              size="sm"
              leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
            >
              Browse All Projects
            </Button>
            <Button to="/" variant="outline" size="sm">
              Return Home
            </Button>
          </div>
        </WorkspaceCard>
      </SectionContainer>
    );
  }

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <SectionContainer containerClassName="space-y-16 sm:space-y-20">
      <ProjectHero project={project} index={projectIndex} />
      <ProjectOverview project={project} />
      <ProjectFeatures project={project} />
      <ProjectTechStack project={project} />
      <ProjectArchitecture project={project} />
      <ProjectContributions project={project} />
      <ProjectGallery project={project} index={projectIndex} />
      <ProjectChallenges project={project} />
      <ProjectNavigation previousProject={previousProject} nextProject={nextProject} />
    </SectionContainer>
  );
}

export default ProjectDetailsPage;
