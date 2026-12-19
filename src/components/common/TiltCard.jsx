import { useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * Subtle 3D perspective container responding to pointer coordinates on fine-pointer devices.
 * Automatically disables tilt under reduced motion and coarse/touch pointers.
 */
export function TiltCard({
  children,
  maxTilt = 3.5,
  className,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const isInteractivePointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    !window.matchMedia('(pointer: coarse)').matches;

  if (shouldReduceMotion || !isInteractivePointer) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }

    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-yRatio * maxTilt * 2).toFixed(2)),
      rotateY: Number((xRatio * maxTilt * 2).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div style={{ perspective: '1000px' }} className={cn('h-full', className)}>
      <m.div
        animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transformStyle: 'preserve-3d' }}
        className="h-full"
      >
        {children}
      </m.div>
    </div>
  );
}
