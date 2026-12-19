import { m, useReducedMotion } from 'framer-motion';

export function Reveal({
  children,
  delay = 0,
  y = 12,
  duration = 0.32,
  triggerOnMount = false,
  className,
}) {
  const shouldReduceMotion = useReducedMotion();
  const supportsObserver =
    typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function';

  if (shouldReduceMotion || (!triggerOnMount && !supportsObserver)) {
    return <div className={className}>{children}</div>;
  }

  if (triggerOnMount) {
    return (
      <m.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '800px 0px 200px 0px' }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
