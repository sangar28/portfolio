import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export function ExternalLink({
  href,
  children,
  showIcon = false,
  className,
  ...props
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-1 transition-colors hover:text-primary',
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {showIcon && <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
    </a>
  );
}
