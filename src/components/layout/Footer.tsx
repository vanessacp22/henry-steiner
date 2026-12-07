import { Container } from './Container';
import { profile } from '../../data/profile';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ivory/10 bg-ink py-10">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="font-display text-xl font-extrabold uppercase tracking-tight text-ivory">
          {profile.name}
          <span className="text-pink">.</span>
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
          © {year} {profile.name} · Built with React &amp; Vite
        </p>
      </Container>
    </footer>
  );
}
