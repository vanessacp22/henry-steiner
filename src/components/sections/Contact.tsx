import { Mail, FileText, ArrowUpRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { DecorativeCurve } from '../ui/DecorativeCurve';
import { profile } from '../../data/profile';

/**
 * Closing contact section. Uses a mailto link (no backend) plus résumé and
 * social links. Visually distinctive pink band to close the page.
 */
export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-pink py-[var(--space-section)] text-text-dark"
    >
      <DecorativeCurve
        variant="swoop"
        className="pointer-events-none absolute -right-10 -top-10 h-80 w-80 opacity-20"
      />

      <Container className="relative">
        <p className="eyebrow text-sm text-text-dark/70">Get in touch</p>
        <h2 className="headline mt-3 max-w-3xl text-5xl text-text-dark sm:text-6xl lg:text-7xl">
          Let’s tell the next story.
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button
            href={`mailto:${profile.email}`}
            variant="solid"
            className="!bg-ink !text-ivory hover:!bg-ink/85"
            icon={<Mail size={16} />}
          >
            {profile.email}
          </Button>
          <Button
            href={profile.resumeUrl}
            external
            variant="outline"
            className="!border-text-dark/40 !text-text-dark hover:!border-ink hover:!text-ink"
            icon={<FileText size={16} />}
          >
            Résumé
          </Button>
        </div>

        <ul className="mt-10 flex flex-wrap gap-6">
          {profile.socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-sm uppercase tracking-[0.14em] text-text-dark hover:text-ink"
              >
                {social.label}
                <ArrowUpRight size={16} />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
