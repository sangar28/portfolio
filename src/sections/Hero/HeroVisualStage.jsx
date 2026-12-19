import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';
import { HeroFallbackVisual } from './HeroFallbackVisual';

const LazyHeroScene3D = lazy(() => import('./HeroScene3D'));

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function detectMobileOrLowPower() {
  if (typeof window === 'undefined') {
    return true;
  }

  const isSmallViewport =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(max-width: 767px)').matches;

  const isSaveData = Boolean(navigator?.connection?.saveData);
  const cores = navigator?.hardwareConcurrency;
  const isLowCoreDevice = typeof cores === 'number' && cores > 0 && cores <= 2;

  return isSmallViewport || isSaveData || isLowCoreDevice;
}

export function HeroVisualStage() {
  const { isDark } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef(null);

  const [isInView, setIsInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [capabilities, setCapabilities] = useState({
    checked: false,
    supportsWebGL: false,
    isConstrained: true,
  });

  useEffect(() => {
    setCapabilities({
      checked: true,
      supportsWebGL: detectWebGLSupport(),
      isConstrained: detectMobileOrLowPower(),
    });

    if (typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleViewportChange = () => {
      setCapabilities((prev) => ({
        ...prev,
        isConstrained: detectMobileOrLowPower(),
      }));
    };

    mediaQuery.addEventListener('change', handleViewportChange);
    return () => mediaQuery.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.IntersectionObserver !== 'function' ||
      !stageRef.current
    ) {
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  const fallbackReason = shouldReduceMotion
    ? 'reduced-motion'
    : !capabilities.supportsWebGL
      ? 'no-webgl'
      : capabilities.isConstrained
        ? 'mobile-or-low-power'
        : contextLost
          ? 'context-lost'
          : 'loading';

  const canRender3D =
    capabilities.checked &&
    capabilities.supportsWebGL &&
    !capabilities.isConstrained &&
    !shouldReduceMotion &&
    !contextLost;

  return (
    <div
      ref={stageRef}
      className="pointer-events-none relative h-full min-h-[320px] w-full opacity-45 dark:opacity-55"
    >
      {canRender3D ? (
        <WebGLErrorBoundary fallback={<HeroFallbackVisual reason="webgl-error" />}>
          <Suspense fallback={<HeroFallbackVisual reason="loading" />}>
            <LazyHeroScene3D
              isDark={isDark}
              isActive={isInView}
              onContextLost={() => setContextLost(true)}
            />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <HeroFallbackVisual reason={fallbackReason} />
      )}
    </div>
  );
}
