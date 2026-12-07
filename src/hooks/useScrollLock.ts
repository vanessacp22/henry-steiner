import { useEffect } from 'react';

/**
 * Lock body scroll while `locked` is true (e.g. when a modal is open),
 * restoring the previous overflow value on cleanup.
 */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}
