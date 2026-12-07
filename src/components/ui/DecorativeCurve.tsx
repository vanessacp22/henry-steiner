import { motion, useReducedMotion, type Variants } from 'motion/react';

type CurveVariant = 'hero' | 'ribbon' | 'swoop';

interface DecorativeCurveProps {
  variant?: CurveVariant;
  className?: string;
  /** Animate the stroke drawing itself in on mount. */
  animate?: boolean;
}

/**
 * Sweeping, organic pink SVG curves used as independent decorative graphics
 * (kept out of background images so they can animate and recolor freely).
 *
 * Decorative only: hidden from assistive tech via aria-hidden.
 */
export function DecorativeCurve({
  variant = 'hero',
  className = '',
  animate = false,
}: DecorativeCurveProps) {
  const reduce = useReducedMotion();
  const paths = CURVES[variant];

  return (
    <svg
      className={className}
      viewBox="0 0 400 400"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, i) => {
        const shouldAnimate = animate && !reduce;
        const draw: Variants = {
          hidden: { opacity: 0, scale: 0.96 },
          visible: {
            opacity: 1,
            scale: 1,
            transition: {
              duration: 1.2,
              delay: 0.2 + i * 0.15,
              ease: [0.16, 1, 0.3, 1],
            },
          },
        };
        return (
          <motion.path
            key={i}
            d={d}
            stroke="var(--color-pink)"
            strokeWidth={variant === 'ribbon' ? 70 : 54}
            strokeLinecap="round"
            style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
            variants={draw}
            initial={shouldAnimate ? 'hidden' : false}
            animate={shouldAnimate ? 'visible' : false}
          />
        );
      })}
    </svg>
  );
}

const CURVES: Record<CurveVariant, string[]> = {
  // Large sweeping arc behind the hero portrait.
  hero: [
    'M-40 120 C 120 20, 300 60, 440 220',
    'M120 440 C 180 300, 340 280, 460 360',
  ],
  // Thin flowing ribbon used as a section accent.
  ribbon: ['M-20 300 C 140 360, 280 200, 460 260'],
  // Soft corner swoop.
  swoop: ['M-40 40 C 160 0, 280 120, 200 320'],
};
