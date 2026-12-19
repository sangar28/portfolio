import { Component, Suspense } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { SectionContainer } from './SectionContainer';
import { WorkspaceCard } from '../ui/WorkspaceCard';
import { Button } from '../ui/Button';

export class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleRetry = () => {
    this.setState({ hasError: false });
    if (typeof window !== 'undefined' && typeof window.location?.reload === 'function') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <SectionContainer>
          <WorkspaceCard className="mx-auto max-w-lg space-y-4 text-center">
            <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-elevated">
              <AlertTriangle className="h-5 w-5 text-warning-text" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <p className="tech-label text-primary">Route Unavailable</p>
              <h1 className="font-heading text-2xl font-bold text-text">
                Unable to load this view
              </h1>
              <p className="text-sm text-text-secondary">
                A route module failed to load. You can retry or return to the homepage.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Button
                variant="primary"
                size="sm"
                onClick={this.handleRetry}
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              >
                Retry
              </Button>
              <Button href="/" variant="outline" size="sm">
                Return Home
              </Button>
            </div>
          </WorkspaceCard>
        </SectionContainer>
      );
    }

    return this.props.children;
  }
}

export function RouteLoadingFallback() {
  return (
    <SectionContainer>
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[16rem] items-center justify-center rounded-xl border border-border bg-surface/60 p-8"
      >
        <span className="font-mono text-xs tracking-wide text-text-secondary">
          Loading workspace view...
        </span>
      </div>
    </SectionContainer>
  );
}

export function LazyRoute({ children }) {
  return (
    <RouteErrorBoundary>
      <Suspense fallback={<RouteLoadingFallback />}>{children}</Suspense>
    </RouteErrorBoundary>
  );
}
