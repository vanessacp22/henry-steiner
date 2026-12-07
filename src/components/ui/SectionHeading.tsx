import type { ReactNode } from 'react';

interface SectionHeadingProps {
  children: ReactNode;
  /** Optional element rendered on the right (e.g. a "View all" link). */
  action?: ReactNode;
  tone?: 'light' | 'dark';
  /** Optional id for anchor navigation. */
  id?: string;
}

/**
 * Editorial section heading — oversized condensed display type with an optional
 * right-aligned action. Used by Featured Work, About, etc.
 */
export function SectionHeading({
  children,
  action,
  tone = 'light',
  id,
}: SectionHeadingProps) {
  const color = tone === 'light' ? 'text-ivory' : 'text-text-dark';
  return (
    <div className="flex items-end justify-between gap-4">
      <h2
        id={id}
        className={`headline text-4xl sm:text-5xl lg:text-6xl ${color}`}
      >
        {children}
      </h2>
      {action ? <div className="shrink-0 pb-1">{action}</div> : null}
    </div>
  );
}
