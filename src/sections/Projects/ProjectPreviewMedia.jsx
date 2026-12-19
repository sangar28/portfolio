import {
  AudioLines,
  ClipboardCheck,
  Film,
  Layers,
  Search,
  UtensilsCrossed,
} from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { cn } from '../../utils/cn';

function IplWorkspaceConcept({ featured = false }) {
  return (
    <div className="space-y-2.5 rounded-xl border border-border bg-surface/95 p-3 shadow-[var(--shadow-sm)]">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-primary">
          <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Event Workflow</span>
        </span>
        <div className="flex items-center gap-1 font-mono text-[9px] text-text-muted">
          <span className="rounded bg-primary-soft px-1.5 py-0.5 text-primary">Reg</span>
          <span aria-hidden="true">-&gt;</span>
          <span className="rounded bg-secondary-soft px-1.5 py-0.5 text-secondary-text">Eval</span>
          <span aria-hidden="true">-&gt;</span>
          <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent-text">Rank</span>
        </div>
      </div>

      <div className={cn('space-y-1.5', featured && 'grid grid-cols-1 gap-2 space-y-0 sm:grid-cols-2')}>
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-elevated/75 px-2.5 py-1.5">
          <span className="h-1.5 w-16 rounded-full bg-primary/55" />
          <span className="h-1.5 w-10 rounded-full bg-accent/65" />
        </div>
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-muted/80 px-2.5 py-1.5">
          <span className="h-1.5 w-20 rounded-full bg-secondary/45" />
          <span className="h-1.5 w-8 rounded-full bg-primary/40" />
        </div>
      </div>
    </div>
  );
}

function QuickBiteInterfaceConcept() {
  return (
    <div className="grid grid-cols-5 gap-2 rounded-xl border border-border bg-surface/95 p-3 shadow-[var(--shadow-sm)]">
      <div className="col-span-3 space-y-2">
        <div className="flex items-center gap-1.5 font-mono text-[10px] font-medium text-primary">
          <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Canteen Menu</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-5 rounded border border-border bg-surface-elevated/80 px-1.5 py-1.5">
            <span className="block h-1 w-7 rounded-full bg-text-muted/45" />
          </div>
          <div className="h-5 rounded border border-border bg-surface-elevated/80 px-1.5 py-1.5">
            <span className="block h-1 w-6 rounded-full bg-text-muted/45" />
          </div>
        </div>
      </div>

      <div className="col-span-2 flex flex-col justify-between rounded-lg border border-border bg-surface-muted/85 p-2">
        <span className="font-mono text-[9px] text-text-muted">Order Queue</span>
        <div className="space-y-1">
          <span className="block h-1.5 w-full rounded-full bg-primary/50" />
          <span className="block h-1.5 w-3/4 rounded-full bg-accent/60" />
        </div>
      </div>
    </div>
  );
}

function FlixxMediaConcept() {
  return (
    <div className="space-y-2 rounded-xl border border-border bg-surface/95 p-3 shadow-[var(--shadow-sm)]">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-muted/85 px-2.5 py-1.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-text-muted">
          <Search className="h-3 w-3 text-primary" aria-hidden="true" />
          <span>TMDB Discovery</span>
        </span>
        <span className="h-1.5 w-8 rounded-full bg-secondary/45" />
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((slot) => (
          <div
            key={slot}
            className="flex flex-col justify-between rounded-lg border border-border bg-surface-elevated/80 p-1.5"
          >
            <Film
              className={slot === 0 ? 'h-3 w-3 text-primary' : 'h-3 w-3 text-text-muted'}
              aria-hidden="true"
            />
            <span className="mt-2 block h-1 w-full rounded-full bg-text-muted/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

function EchoPolishInterfaceConcept() {
  return (
    <div className="space-y-2 rounded-xl border border-border bg-surface/95 p-3 shadow-[var(--shadow-sm)]">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-1.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-primary">
          <AudioLines className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Speech -&gt; Grammar Diff</span>
        </span>
        <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[9px] text-accent-text">
          PDF
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <div className="space-y-1 rounded-lg border border-border bg-surface-muted/80 p-1.5">
          <span className="block font-mono text-[8px] uppercase text-text-muted">Original</span>
          <span className="block h-1.5 w-full rounded-full bg-text-muted/40" />
        </div>
        <div className="space-y-1 rounded-lg border border-border bg-surface-elevated/85 p-1.5">
          <span className="block font-mono text-[8px] uppercase text-primary">Corrected</span>
          <span className="block h-1.5 w-full rounded-full bg-accent/65" />
        </div>
      </div>
    </div>
  );
}

export const CONCEPT_PREVIEWS = {
  'ipl-2026': {
    label: 'Event-management workspace',
    render: (featured = false) => <IplWorkspaceConcept featured={featured} />,
  },
  quickbite: {
    label: 'Canteen ordering interface',
    render: () => <QuickBiteInterfaceConcept />,
  },
  flixx: {
    label: 'Media discovery interface',
    render: () => <FlixxMediaConcept />,
  },
  echopolish: {
    label: 'Speech-to-text & grammar diff concept',
    render: () => <EchoPolishInterfaceConcept />,
  },
};

export function ProjectPreviewMedia({ project, index, featured = false, className }) {
  const formattedIndex = String(index + 1).padStart(2, '0');
  const concept = CONCEPT_PREVIEWS[project.slug];

  if (project.screenshots && project.screenshots.length > 0) {
    const firstShot = project.screenshots[0];
    const src = typeof firstShot === 'string' ? firstShot : firstShot.src;
    const alt =
      typeof firstShot === 'string'
        ? `${project.title} preview`
        : firstShot.alt || `${project.title} preview`;

    return (
      <div
        className={cn(
          'aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-muted',
          featured && 'lg:aspect-auto lg:h-full lg:border-r lg:border-b-0',
          className
        )}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-border bg-surface-muted/90 p-4 workspace-grid-bg',
        featured && 'lg:aspect-auto lg:h-full lg:min-h-[290px] lg:border-r lg:border-b-0 lg:p-5',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-primary/10 blur-2xl"
      />

      <div className="relative flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-primary">
          PROJECT // {formattedIndex}
        </span>
        <Badge variant={project.liveUrl ? 'success' : 'default'}>
          {project.liveUrl ? 'Live Build' : project.recognition ? 'Expo Winner' : 'Source Only'}
        </Badge>
      </div>

      <div className="relative my-auto py-2">
        {concept ? (
          concept.render(featured)
        ) : (
          <div className="rounded-xl border border-border bg-surface p-3">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
              <Layers className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{project.role ?? 'Engineering Workspace'}</span>
            </div>
          </div>
        )}
      </div>

      <div className="relative flex items-center justify-between gap-2 font-mono text-[10px] text-text-muted">
        <span className="truncate">{concept ? concept.label : project.role}</span>
        {project.duration && <span className="shrink-0">{project.duration}</span>}
      </div>
    </div>
  );
}
