import { cn } from '../../utils/cn';

const BADGE_VARIANTS = {
  default: 'border-border bg-surface-elevated text-text-secondary',
  primary: 'border-primary/30 bg-primary-soft text-primary',
  success: 'border-[var(--color-success-border)] bg-success-soft text-success-text',
  warning: 'border-[var(--color-warning-border)] bg-warning-soft text-warning-text',
};

export function Badge({
  children,
  variant = 'default',
  icon,
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs font-medium leading-none',
        BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.default,
        className
      )}
      {...props}
    >
      {icon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
