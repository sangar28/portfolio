import { profile } from '../../data/profile';

/**
 * Lightweight zero-GPU SVG/CSS orbital centerpiece rendered while the 3D scene loads
 * and on mobile, reduced-motion, low-power, or WebGL-unavailable devices.
 */
export function HeroFallbackVisual({ reason = 'static' }) {
  return (
    <div
      data-scene-mode="fallback"
      data-fallback-reason={reason}
      aria-label="SANGARA distributed system core visual"
      className="pointer-events-none relative flex h-full w-full items-center justify-center overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 48%, var(--color-glow-primary), transparent 62%), radial-gradient(circle at 65% 35%, var(--color-glow-violet), transparent 55%)',
        }}
      />

      <svg
        viewBox="0 0 360 360"
        className="relative z-10 h-60 w-60 sm:h-72 sm:w-72 lg:h-80 lg:w-80"
        fill="none"
        aria-hidden="true"
      >
        {/* Outer & inner orbital rings */}
        <ellipse
          cx="180"
          cy="180"
          rx="142"
          ry="62"
          transform="rotate(-24 180 180)"
          stroke="var(--color-primary)"
          strokeOpacity="0.4"
          strokeWidth="1.25"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="124"
          ry="54"
          transform="rotate(28 180 180)"
          stroke="var(--color-secondary)"
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle
          cx="180"
          cy="180"
          r="98"
          stroke="var(--color-border-strong)"
          strokeWidth="1"
        />

        {/* Central faceted polyhedral wireframe */}
        <polygon
          points="180,96 244,138 244,222 180,264 116,222 116,138"
          fill="var(--color-primary-soft)"
          stroke="var(--color-primary)"
          strokeWidth="1.5"
        />
        <polygon
          points="180,122 222,180 180,238 138,180"
          fill="var(--color-secondary-soft)"
          stroke="var(--color-secondary)"
          strokeWidth="1.4"
        />
        <line x1="180" y1="96" x2="180" y2="264" stroke="var(--color-primary)" strokeOpacity="0.45" />
        <line x1="116" y1="138" x2="244" y2="222" stroke="var(--color-primary)" strokeOpacity="0.35" />
        <line x1="244" y1="138" x2="116" y2="222" stroke="var(--color-primary)" strokeOpacity="0.35" />

        {/* Connected orbital nodes */}
        <circle cx="52" cy="236" r="5" fill="var(--color-accent)" />
        <circle cx="308" cy="124" r="4.5" fill="var(--color-primary)" />
        <circle cx="272" cy="252" r="4.5" fill="var(--color-secondary)" />
        <circle cx="88" cy="108" r="4" fill="var(--color-primary)" />
        <circle cx="180" cy="180" r="7" fill="var(--color-accent)" />
      </svg>

      <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between font-mono text-[11px] text-text-muted">
        <span>SYSTEM CORE // {profile.brandName}</span>
        <span>{profile.title}</span>
      </div>
    </div>
  );
}
