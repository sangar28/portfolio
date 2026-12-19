import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { SectionContainer } from '../components/common/SectionContainer';
import { WorkspaceCard } from '../components/ui/WorkspaceCard';
import { profile } from '../data/profile';
import { usePageMetadata } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  usePageMetadata({
    title: `Page Not Found | ${profile.ownerName}`,
    description: 'The requested page does not exist in the SANGARA. developer portfolio.',
    path: '/404',
    noIndex: true,
  });

  return (
    <SectionContainer>
      <WorkspaceCard className="mx-auto max-w-xl space-y-5 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-elevated">
          <AlertTriangle className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="tech-label text-primary">Error 404</p>
          <h1 className="font-heading text-3xl font-bold text-text">Route Not Found</h1>
          <p className="text-sm text-text-secondary">
            The workspace path you requested does not exist or has been moved.
          </p>
        </div>

        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 font-mono text-xs font-medium text-primary-contrast transition-colors hover:bg-primary-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>
        </div>
      </WorkspaceCard>
    </SectionContainer>
  );
}

export default NotFoundPage;
