import type { ElementType, ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  /** Semantic element to render. Defaults to a div. */
  as?: ElementType;
  className?: string;
}

/**
 * Centered content wrapper that caps width at the page container token and
 * applies the responsive horizontal gutter.
 */
export function Container({
  children,
  as: Tag = 'div',
  className = '',
}: ContainerProps) {
  return (
    <Tag
      className={`mx-auto w-full max-w-[var(--container-page)] px-[var(--space-gutter)] ${className}`}
    >
      {children}
    </Tag>
  );
}
