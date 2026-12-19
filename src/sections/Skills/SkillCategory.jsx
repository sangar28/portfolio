import { Code2, Cpu, Database, Layout, Server, Terminal, Wrench } from 'lucide-react';
import { cn } from '../../utils/cn';

const CATEGORY_ICONS = {
  programming: Code2,
  'core-concepts': Cpu,
  backend: Server,
  database: Database,
  frontend: Layout,
  tools: Wrench,
};

export function SkillCategory({ category, index = 0 }) {
  const Icon = CATEGORY_ICONS[category.id] ?? Terminal;
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <article
      className={cn(
        'flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-sm)]',
        'transition-colors duration-200 hover:border-primary/45 hover:bg-surface-elevated/40'
      )}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-primary">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="truncate font-heading text-base font-semibold text-text">
              {category.label}
            </h3>
          </div>
          <span className="font-mono text-xs text-text-muted">{formattedIndex}</span>
        </div>

        <ul className="flex flex-wrap gap-2" aria-label={`${category.label} technologies`}>
          {category.items.map((item) => (
            <li
              key={`${category.id}-${item}`}
              className="rounded-md border border-border bg-surface-muted/80 px-2.5 py-1.5 font-mono text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
