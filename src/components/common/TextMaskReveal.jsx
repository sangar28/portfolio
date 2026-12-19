import { m, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * Masked upward typography reveal that keeps content readable under reduced motion
 * and when IntersectionObserver is unavailable.
 */
export function TextMaskReveal({
  children,
  delay = 0,
  duration = 0.45,
  triggerOnMount = false,
  className,
}) {
  const shouldReduceMotion = useReducedMotion();
  const supportsObserver =
    typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function';

  if (shouldReduceMotion || (!triggerOnMount && !supportsObserver)) {
    return <div className={className}>{children}</div>;
  }

  const motionProps = triggerOnMount
    ? {
        initial: { opacity: 0, y: '28%' },
        animate: { opacity: 1, y: '0%' },
      }
    : {
        initial: { opacity: 0, y: '28%' },
        whileInView: { opacity: 1, y: '0%' },
        viewport: { once: true, amount: 'some', margin: '800px 0px 200px 0px' },
      };

  return (
    <div className={cn('overflow-hidden', className)}>
      <m.div
        {...motionProps}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </m.div>
    </div>
  );
}
