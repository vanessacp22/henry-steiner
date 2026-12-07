import { motion, useReducedMotion } from 'motion/react';
import type { Project } from '../../types/project';
import { ProjectCard } from './ProjectCard';

interface ProjectGridProps {
  projects: Project[];
  onPlay: (url: string) => void;
}

/**
 * Responsive project grid: 1 column on mobile, 2 on tablet, 4 on large desktop.
 * Cards reveal with a staggered entrance when scrolled into view.
 */
export function ProjectGrid({ projects, onPlay }: ProjectGridProps) {
  const reduce = useReducedMotion();

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {projects.map((project, i) => (
        <motion.li
          key={project.id}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{
            duration: 0.5,
            delay: i * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <ProjectCard project={project} onPlay={onPlay} />
        </motion.li>
      ))}
    </ul>
  );
}
