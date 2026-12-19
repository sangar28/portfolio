import { useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * Subtle magnetic pointer-follow wrapper for high-priority CTAs on desktop pointers.
 * Respects reduced-motion and leaves layout geometry untouched.
 */
export function MagneticButton({
  children,
  strength = 5,
  className,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const isFinePointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    !window.matchMedia('(pointer: coarse)').matches;

  if (shouldReduceMotion || !isFinePointer) {
    return <span className={cn('inline-flex', className)}>{children}</span>;
  }

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }

    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2;
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * strength * 2;
    setOffset({ x: Number(dx.toFixed(2)), y: Number(dy.toFixed(2)) });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <m.span
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('inline-flex', className)}
    >
      {children}
    </m.span>
  );
}
