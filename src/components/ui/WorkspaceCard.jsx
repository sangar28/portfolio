import { cn } from '../../utils/cn';

export function WorkspaceCard({ children, className, as: Component = 'section', ...props }) {
  return (
    <Component
      className={cn(
        'rounded-xl border border-border bg-surface p-6 shadow-[var(--shadow-sm)]',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
