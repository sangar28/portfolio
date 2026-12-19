import { cn } from '../../utils/cn';

const BADGE_VARIANTS = {
  default: 'border-border bg-surface-elevated/80 text-text-secondary',
  primary: 'border-primary/35 bg-primary-soft text-primary',
  secondary: 'border-secondary/35 bg-secondary-soft text-secondary-text',
  violet: 'border-secondary/35 bg-secondary-soft text-secondary-text',
  accent: 'border-accent/35 bg-accent-soft text-accent-text',
  success: 'border-[var(--color-success-border)] bg-success-soft text-success-text',
  warning: 'border-[var(--color-warning-border)] bg-warning-soft text-warning-text',
};

export function Badge({
  children,
  variant = 'default',
  icon,
  dot = false,
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium leading-none tracking-wide',
        BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.default,
        className
      )}
      {...props}
    >
      {dot && !icon && (
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
      )}
      {icon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
