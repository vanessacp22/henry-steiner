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
        <div className="flex flex-col gap-1 sm:items-end">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
            © {year} {profile.name} · Built with React &amp; Vite
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted">
            Built &amp; designed by{' '}
            <span className="text-ivory/80">Vanessa Perez Solutions</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
