import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectGrid } from '../media/ProjectGrid';
import { featuredProjects } from '../../data/projects';

interface FeaturedWorkProps {
  onPlay: (url: string) => void;
}

/** "Featured Work" — light editorial section with the data-driven project grid. */
export function FeaturedWork({ onPlay }: FeaturedWorkProps) {
  return (
    <section
      id="work"
      className="bg-ivory pt-10 pb-[var(--space-section)] text-text-dark sm:pt-12"
    >
      <Container>
        <SectionHeading
          tone="dark"
          action={
            <a
              href="#work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-text-dark hover:text-pink"
            >
              View all <ArrowRight size={16} />
            </a>
          }
        >
          Featured Work
        </SectionHeading>

        <div className="mt-8">
          <ProjectGrid projects={featuredProjects} onPlay={onPlay} />
        </div>
      </Container>
    </section>
  );
}
