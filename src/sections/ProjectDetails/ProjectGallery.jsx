import { useCallback, useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { Reveal } from '../../components/common/Reveal';
import { Badge } from '../../components/ui/Badge';
import { IconButton } from '../../components/ui/IconButton';
import { ProjectPreviewMedia } from '../Projects/ProjectPreviewMedia';

function normalizeScreenshot(entry, projectTitle, idx) {
  if (typeof entry === 'string') {
    return {
      src: entry,
      alt: `${projectTitle} screenshot ${idx + 1}`,
      caption: `Screenshot ${idx + 1}`,
    };
  }
  return {
    src: entry.src,
    alt: entry.alt || `${projectTitle} screenshot ${idx + 1}`,
    caption: entry.caption || `Screenshot ${idx + 1}`,
  };
}

export function ProjectGallery({ project, index = 0 }) {
  const [activeShot, setActiveShot] = useState(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const screenshots = (project.screenshots ?? []).map((entry, idx) =>
    normalizeScreenshot(entry, project.title, idx)
  );

  const openShot = (shot, triggerElement) => {
    lastTriggerRef.current = triggerElement;
    setActiveShot(shot);
  };

  const closeShot = useCallback(() => {
    setActiveShot(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!activeShot) {
      return undefined;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeShot();
      } else if (event.key === 'Tab') {
        // Keep keyboard focus inside the modal lightbox while open.
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeShot, closeShot]);

  return (
    <Reveal triggerOnMount delay={0.14}>
      <section aria-labelledby="project-gallery-heading" className="space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            <p className="tech-label text-primary">Visual Walkthrough</p>
          </div>
          <h2 id="project-gallery-heading" className="font-heading text-2xl font-bold text-text sm:text-3xl">
            Screenshots &amp; Interface Concept
          </h2>
        </div>

        {screenshots.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-2xl border border-border-strong bg-surface/90 shadow-[var(--shadow-sm)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <IconButton
                    label={`Enlarge ${shot.caption}`}
                    size="sm"
                    className="absolute top-3 right-3 bg-surface/90"
                    onClick={(event) => openShot(shot, event.currentTarget)}
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </IconButton>
                </div>
                {shot.caption && (
                  <figcaption className="border-t border-border px-4 py-3 font-mono text-xs text-text-secondary">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface/90 shadow-[var(--shadow-sm)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ProjectPreviewMedia project={project} index={index} featured />
              </div>

              <div className="flex flex-col justify-between gap-4 p-6 sm:p-7 lg:col-span-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-primary">
                      <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Interface Concept Preview</span>
                    </span>
                    <Badge variant="warning">Concept Only</Badge>
                  </div>

                  <p className="text-sm leading-relaxed text-text-secondary">
                    This schematic visual represents the verified workflow concept for{' '}
                    <span className="font-medium text-text">{project.title}</span> and is not a captured production screenshot.
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="font-mono text-[11px] leading-relaxed text-text-muted">
                    Original application screenshots will display automatically once added to{' '}
                    <code className="rounded bg-surface-elevated px-1.5 py-0.5 text-text">
                      public{project.screenshotDir}
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeShot && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeShot.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 backdrop-blur-sm"
            onClick={closeShot}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[var(--shadow-lg)]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <p className="font-mono text-xs text-text">{activeShot.caption}</p>
                <IconButton
                  ref={closeButtonRef}
                  label="Close screenshot preview"
                  size="sm"
                  onClick={closeShot}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </IconButton>
              </div>
              <img
                src={activeShot.src}
                alt={activeShot.alt}
                className="max-h-[78vh] w-full object-contain bg-surface-muted"
              />
            </div>
          </div>
        )}
      </section>
    </Reveal>
  );
}
