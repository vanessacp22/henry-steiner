import { Play } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { Project } from '../../types/project';

interface ProjectCardProps {
  project: Project;
  /** Called with the video URL when a playable card is activated. */
  onPlay: (url: string) => void;
}

/**
 * Editorial media preview card: 16:9 duotone thumbnail, play affordance and
 * metadata. Behaves as a button (opens the video modal) or a link (external
 * project), depending on the project's data.
 */
export function ProjectCard({ project, onPlay }: ProjectCardProps) {
  const reduce = useReducedMotion();
  const { title, category, role, thumbnail, videoUrl, externalUrl } = project;

  const interactive = Boolean(videoUrl || externalUrl);

  const media = (
    <>
      {/* Thumbnail */}
      <div className="absolute inset-0">
        <img
          src={thumbnail}
          alt={`${title} — ${role}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover duotone-pink transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-expo)] group-hover:scale-105"
        />
        {/* Subtle dark overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
      </div>

      {/* Play icon */}
      {videoUrl && (
        <div className="absolute right-3 top-3">
          <motion.span
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/70 bg-ink/30 text-ivory backdrop-blur-sm"
            whileHover={reduce ? undefined : { scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <Play size={18} fill="currentColor" className="translate-x-0.5" />
          </motion.span>
        </div>
      )}

      {/* Metadata */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="eyebrow text-[0.7rem] text-pink">{category}</p>
        <h3 className="font-display text-xl font-extrabold uppercase leading-none text-ivory sm:text-2xl">
          {title}
        </h3>
        <p className="eyebrow mt-1 text-[0.7rem] text-ivory/70">{role}</p>
      </div>
    </>
  );

  const cardClasses =
    'group relative block aspect-video w-full overflow-hidden rounded-card bg-ink text-left';

  if (videoUrl) {
    return (
      <button
        type="button"
        className={cardClasses}
        onClick={() => onPlay(videoUrl)}
        aria-label={`Play ${title}`}
      >
        {media}
      </button>
    );
  }

  if (externalUrl) {
    return (
      <a
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClasses}
        aria-label={`${title} (opens in a new tab)`}
      >
        {media}
      </a>
    );
  }

  return (
    <div className={cardClasses} aria-disabled={!interactive}>
      {media}
    </div>
  );
}
