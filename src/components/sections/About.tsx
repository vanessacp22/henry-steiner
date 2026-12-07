import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { Expertise } from './Expertise';
import { profile } from '../../data/profile';

/**
 * Concise editorial About band (dark). Bio on the left, expertise tags on the
 * right, mirroring the mockup's closing information row.
 */
export function About() {
  return (
    <section id="about" className="bg-ink py-[var(--space-section)]">
      <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        {/* Bio */}
        <div className="flex gap-6">
          <ArrowRight
            className="mt-2 hidden shrink-0 text-pink sm:block"
            size={28}
          />
          <div>
            <h2
              id="about-heading"
              className="headline text-4xl text-ivory sm:text-5xl"
            >
              About
            </h2>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-ivory/80">
              {profile.bio}
            </p>
          </div>
        </div>

        {/* Expertise */}
        <div className="lg:border-l lg:border-ivory/15 lg:pl-16">
          <Expertise />
        </div>
      </Container>
    </section>
  );
}
