import { cn } from '../../utils/cn';

const CONTAINER_SIZES = {
  narrow: 'max-w-4xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
};

export function Container({
  children,
  size = 'default',
  as: Component = 'div',
  className,
  ...props
}) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        CONTAINER_SIZES[size] ?? CONTAINER_SIZES.default,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
