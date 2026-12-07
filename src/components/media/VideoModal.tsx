import { useCallback, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useScrollLock } from '../../hooks/useScrollLock';
import { parseVideoUrl } from '../../utils/video';

interface VideoModalProps {
  /** Video URL to play, or null when the modal is closed. */
  url: string | null;
  onClose: () => void;
}

/**
 * Accessible, lazy video modal.
 *
 * - The iframe (and therefore the embedded player) only mounts while a URL is
 *   set, so no video loads until the user clicks play.
 * - Dismissable with Escape or the backdrop; focus is trapped while open and
 *   restored to the previously focused element on close.
 */
export function VideoModal({ url, onClose }: VideoModalProps) {
  const open = url !== null;
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useScrollLock(open);

  // Remember the trigger element and restore focus on close.
  useEffect(() => {
    if (open) {
      triggerRef.current = document.activeElement as HTMLElement | null;
      // Move focus into the dialog.
      closeRef.current?.focus();
    } else {
      triggerRef.current?.focus();
    }
  }, [open]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Minimal focus trap: keep Tab within the dialog.
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, a[href], iframe, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [onClose],
  );

  const parsed = url ? parseVideoUrl(url) : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
          onClick={onClose}
          onKeyDown={handleKeyDown}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            ref={dialogRef}
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? false : { scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduce ? undefined : { scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="absolute -top-12 right-0 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.14em] text-ivory/80 hover:text-pink"
            >
              Close <X size={18} />
            </button>

            <div className="aspect-video w-full overflow-hidden rounded-card bg-black">
              {parsed ? (
                <iframe
                  className="h-full w-full"
                  src={parsed.embedUrl}
                  title="Embedded video player"
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="font-body text-ivory/80">
                    This video can’t be embedded.
                  </p>
                  {url && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm uppercase tracking-[0.14em] text-pink underline"
                    >
                      Open in a new tab
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
