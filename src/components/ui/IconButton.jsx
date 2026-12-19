import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const ICON_BUTTON_VARIANTS = {
  primary: 'bg-primary text-primary-contrast border border-transparent hover:bg-primary-hover',
  secondary: 'bg-surface-elevated text-text border border-border hover:border-border-strong',
  outline: 'bg-surface text-text border border-border hover:border-primary hover:text-primary',
  ghost: 'bg-transparent text-text-secondary border border-transparent hover:bg-surface-elevated hover:text-text',
};

const ICON_BUTTON_SIZES = {
  sm: 'h-8 w-8 rounded-md',
  md: 'h-9 w-9 rounded-lg',
  lg: 'h-11 w-11 rounded-lg',
};

export function IconButton({
  children,
  label,
  variant = 'outline',
  size = 'md',
  disabled = false,
  to,
  href,
  external = false,
  type = 'button',
  className,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center transition-colors shrink-0',
    ICON_BUTTON_VARIANTS[variant] ?? ICON_BUTTON_VARIANTS.outline,
    ICON_BUTTON_SIZES[size] ?? ICON_BUTTON_SIZES.md,
    disabled && 'pointer-events-none opacity-55 cursor-not-allowed',
    className
  );

  if (to && !disabled) {
    return (
      <Link to={to} aria-label={label} title={label} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href && !disabled) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} aria-label={label} title={label} className={classes} {...externalProps} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}
