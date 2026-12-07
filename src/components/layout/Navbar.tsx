import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from './Container';
import { profile } from '../../data/profile';

interface NavLink {
  label: string;
  href: string;
}

const LINKS: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Résumé', href: '#contact' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Subtle background once the user scrolls past the hero top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-[var(--duration-base)] ${
        scrolled ? 'bg-ink/85 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <Container as="nav" className="flex items-center justify-between py-4">
        <a
          href="#top"
          className="font-display text-2xl font-extrabold tracking-tight text-ivory"
        >
          {profile.wordmark}
          <span className="text-pink">.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.slice(0, 3).map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-mono text-sm uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:text-pink"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-pill bg-pink px-5 py-2 font-mono text-sm uppercase tracking-[0.14em] text-text-dark transition-colors hover:bg-pink-muted"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-ivory"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-ivory/10 bg-ink/95 backdrop-blur md:hidden"
        >
          <Container as="ul" className="flex flex-col gap-1 py-4">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-mono text-base uppercase tracking-[0.14em] text-ivory/90 hover:text-pink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </Container>
        </div>
      )}
    </header>
  );
}
