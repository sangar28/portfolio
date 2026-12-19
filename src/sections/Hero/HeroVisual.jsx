import { m, useReducedMotion } from 'framer-motion';
import { Code2, Database, FileCode2, Layers } from 'lucide-react';
import { profile } from '../../data/profile';

const SPEC_LINES = [
  { line: '01', key: 'developer', value: `"${profile.ownerName}"`, tone: 'text-text' },
  { line: '02', key: 'role', value: `"${profile.title}"`, tone: 'text-primary' },
  { line: '03', key: 'focus', value: '["Backend Engineering", "Full Stack"]', tone: 'text-accent-text' },
  { line: '04', key: 'stack', value: '["Java", "Spring Boot", "React", "PostgreSQL"]', tone: 'text-text' },
  { line: '05', key: 'tagline', value: `"${profile.tagline}"`, tone: 'text-text-secondary' },
];

export function HeroVisual() {
  const shouldReduceMotion = useReducedMotion();

  const Wrapper = shouldReduceMotion ? 'div' : m.div;
  const wrapperProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <Wrapper
      {...wrapperProps}
      aria-label="Developer workspace specification"
      className="min-w-0 rounded-xl border border-border-strong bg-surface shadow-[var(--shadow-md)] transition-colors hover:border-primary/40"
    >
      {/* Workspace panel header */}
      <div className="flex items-center justify-between border-b border-border bg-surface-muted/80 px-4 py-3 rounded-t-xl">
        <div className="flex items-center gap-2 min-w-0">
          <FileCode2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span className="truncate font-mono text-xs font-medium text-text">
            EngineerProfile.java
          </span>
        </div>
        <span className="shrink-0 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-text-muted">
          {profile.brandName}
        </span>
      </div>

      {/* Structured code-inspired specification */}
      <div className="divide-y divide-border/60 px-4 py-3 font-mono text-xs sm:px-5 sm:py-4">
        <div className="pb-2.5 text-text-muted">
          <span className="text-primary">record</span>{' '}
          <span className="font-semibold text-text">WorkspaceIdentity</span>() {'{'}
        </div>

        <div className="space-y-2 py-3">
          {SPEC_LINES.map((entry) => (
            <div
              key={entry.line}
              className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline gap-2 leading-relaxed"
            >
              <span className="select-none text-[11px] text-text-muted">{entry.line}</span>
              <div className="min-w-0 break-words">
                <span className="text-text-secondary">{entry.key}</span>
                <span className="text-text-muted"> = </span>
                <span className={entry.tone}>{entry.value}</span>
                <span className="text-text-muted">;</span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2.5 text-text-muted">{'}'}</div>
      </div>

      {/* Architectural capability modules */}
      <div className="grid grid-cols-1 gap-3 border-t border-border bg-surface-elevated/60 p-4 rounded-b-xl sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-3">
          <div className="flex items-center gap-2">
            <Database className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span className="tech-label text-text">Backend Systems</span>
          </div>
          <p className="mt-1.5 font-mono text-[11px] text-text-secondary">
            Java · Spring Boot · REST · PostgreSQL
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-3">
          <div className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
            <span className="tech-label text-text">Full-Stack UI</span>
          </div>
          <p className="mt-1.5 font-mono text-[11px] text-text-secondary">
            React · JavaScript · Tailwind CSS
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[11px] text-text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Code2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span>{profile.supportingIdentity}</span>
        </span>
      </div>
    </Wrapper>
  );
}
