import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const BUTTON_VARIANTS = {
  primary:
    'btn-gradient border border-transparent hover:-translate-y-0.5',
  secondary:
    'btn-outline-glass border hover:-translate-y-0.5',
  outline:
    'bg-transparent text-text border border-border-strong hover:border-primary hover:text-primary hover:bg-primary-soft',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:bg-surface-elevated/80 hover:text-text',
};

const BUTTON_SIZES = {
  sm: 'h-8 px-3.5 text-xs gap-1.5 rounded-full',
  md: 'h-10 px-5 text-xs sm:text-sm gap-2 rounded-full',
  lg: 'h-11 px-6 text-sm gap-2.5 rounded-full',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  to,
  href,
  external = false,
  type = 'button',
  className,
  onClick,
  ...props
}) {
  const isDisabled = disabled || loading;

  const classes = cn(
    'inline-flex items-center justify-center font-mono font-medium tracking-wide transition-all duration-200 select-none whitespace-nowrap',
    'focus-visible:outline-2 focus-visible:outline-offset-2',
    BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.primary,
    BUTTON_SIZES[size] ?? BUTTON_SIZES.md,
    isDisabled && 'pointer-events-none opacity-50 cursor-not-allowed shadow-none',
    className
  );

  const content = (
    <>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className="inline-flex shrink-0" aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}
      <span>{children}</span>
      {!loading && rightIcon && (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </>
  );

  if (to && !isDisabled) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...props}>
        {content}
      </Link>
    );
  }

  if (href && !isDisabled) {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};

    return (
      <a href={href} className={classes} onClick={onClick} {...externalProps} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  );
}
