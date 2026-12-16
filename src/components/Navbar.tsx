import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../content/site';
import { profile } from '../content/profile';
import { useTheme } from '../lib/theme';
import { cn, scrollToId } from '../lib/utils';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="grid h-10 w-10 place-items-center rounded-[4px] text-ink-soft transition-colors hover:bg-ink/[0.06] hover:text-ink dark:text-night-soft dark:hover:bg-white/[0.06] dark:hover:text-night-ink"
    >
      {isDark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section in view. "home" and "stack" are observed so the highlight clears or follows correctly.
  useEffect(() => {
    if (!onHome) return;
    const ids = ['home', 'stack', ...navLinks.map((l) => l.id)];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'stack' ? 'experience' : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    const t = window.setTimeout(() => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      });
    }, 300);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (onHome && scrollToId(id)) history.replaceState(null, '', `#${id}`);
    else navigate(`/#${id}`);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200',
        open
          ? 'rule bg-paper dark:bg-night'
          : scrolled
            ? 'rule bg-paper/92 backdrop-blur-md dark:bg-night/92'
            : 'border-transparent',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-[4px] focus:bg-signal focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Primary">
        <Link to="/" onClick={() => setOpen(false)} className="display text-[1.45rem] leading-none">
          {profile.name}
        </Link>

        <div className="flex items-center gap-1 md:gap-7">
          <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`${import.meta.env.BASE_URL}#${l.id}`}
              onClick={go(l.id)}
              aria-current={active === l.id ? 'true' : undefined}
              className={cn(
                'border-b-2 py-1 text-[15px] font-medium transition-colors',
                active === l.id
                  ? 'border-signal text-ink dark:border-night-signal dark:text-night-ink'
                  : 'border-transparent text-ink-soft hover:text-ink dark:text-night-soft dark:hover:text-night-ink',
              )}
            >
              {l.label}
            </a>
          ))}
          </div>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-[4px] md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto md:hidden">
          <ul className="wrap pt-2 pb-10">
            {navLinks.map((l) => (
              <li key={l.id} className="rule border-b">
                <a href={`${import.meta.env.BASE_URL}#${l.id}`} onClick={go(l.id)} className="display block py-4 text-[2rem] leading-none">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
