import { Container } from '../ui/Container';
import { cn } from '../../utils/cn';

export function SectionContainer({
  id,
  children,
  containerSize = 'default',
  labelledBy,
  className,
  containerClassName,
  ...props
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('scroll-mt-20 py-12 sm:py-16 lg:py-20', className)}
      {...props}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
