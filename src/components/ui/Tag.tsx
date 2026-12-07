import type { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
  /** Visual tone to pair against dark or light backgrounds. */
  tone?: 'light' | 'dark';
}

/**
 * Pill-shaped metadata tag used for expertise labels.
 * Deliberately outlined (not filled) to avoid heavy pill clutter.
 */
export function Tag({ children, tone = 'light' }: TagProps) {
  const toneClasses =
    tone === 'light'
      ? 'border-ivory/30 text-ivory'
      : 'border-text-dark/30 text-text-dark';
  return (
    <span
      className={`inline-flex items-center rounded-pill border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] ${toneClasses}`}
    >
      {children}
    </span>
  );
}
