import { ArrowDown, ArrowRight, Layers } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { Badge } from '../../components/ui/Badge';

export function ProjectArchitecture({ project }) {
  const architecture = project.architecture;

  if (!architecture || !architecture.layers || architecture.layers.length === 0) {
    return null;
  }

  const isLayeredSystem = architecture.mode === 'layered-system';

  return (
    <Reveal triggerOnMount delay={0.1}>
      <section aria-labelledby="project-architecture-heading" className="space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            <p className="tech-label text-primary">Architecture</p>
          </div>
          <h2
            id="project-architecture-heading"
            className="font-heading text-2xl font-bold text-text sm:text-3xl"
          >
            {isLayeredSystem ? 'System Architecture' : 'Implementation Overview'}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {architecture.summary}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface-muted/75 p-5 workspace-grid-bg sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-primary/70 via-secondary/60 to-accent/70"
          />

          <div
            className={
              architecture.layers.length === 3
                ? 'grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]'
                : 'grid grid-cols-1 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]'
            }
          >
            {architecture.layers.map((layer, index) => (
              <div key={layer.name} className="contents">
                <article className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface/95 p-5 shadow-[var(--shadow-sm)]">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary">
                        <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{layer.name}</span>
                      </span>
                      <span className="font-mono text-[11px] text-text-muted">
                        LAYER // 0{index + 1}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-text-secondary sm:text-sm">
                      {layer.detail}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-border pt-3">
                    {layer.items.map((item) => (
                      <Badge key={`${layer.name}-${item}`} variant="default">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </article>

                {index < architecture.layers.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center py-1 text-primary"
                  >
                    <ArrowDown
                      className={
                        architecture.layers.length === 3 ? 'h-4 w-4 lg:hidden' : 'h-4 w-4 md:hidden'
                      }
                    />
                    <ArrowRight
                      className={
                        architecture.layers.length === 3
                          ? 'hidden h-4 w-4 lg:block'
                          : 'hidden h-4 w-4 md:block'
                      }
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
