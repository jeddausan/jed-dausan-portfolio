import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../content/site';
import { profile } from '../content/profile';
import { useTheme } from '../lib/theme';
import { cn, scrollToId } from '../lib/utils';
import { PillButton } from './ui';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className={cn('grid h-10 w-10 place-items-center rounded-full transition-colors', className)}
    >
      {isDark ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
    </button>
  );
}

function useNavGo(close: () => void) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    close();
    if (pathname === '/' && scrollToId(id)) history.replaceState(null, '', `#${id}`);
    else navigate(`/#${id}`);
  };
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const go = useNavGo(onClose);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] bg-dpage text-white md:hidden">
      <div className="flex h-16 items-center justify-between px-6">
        <span className="font-semibold">{profile.name}</span>
        <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
          <X size={20} aria-hidden />
        </button>
      </div>
      <ul className="px-6 pt-6">
        {navLinks.map((l) => (
          <li key={l.id}>
            <a href={`${import.meta.env.BASE_URL}#${l.id}`} onClick={go(l.id)} className="block py-3 text-[2rem] font-semibold tracking-tight">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Navigation row that sits inside the opening panel of a page (white on artwork). */
export function PanelNav() {
  const [open, setOpen] = useState(false);
  const go = useNavGo(() => setOpen(false));
  return (
    <>
      <nav aria-label="Primary" className="flex h-20 items-center justify-between gap-6">
        <Link to="/" className="text-[17px] font-semibold tracking-tight text-white">
          {profile.name}
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="mr-3 hidden items-center gap-6 lg:flex">
            {navLinks
              .filter((l) => l.id !== 'contact')
              .map((l) => (
                <li key={l.id}>
                  <a
                    href={`${import.meta.env.BASE_URL}#${l.id}`}
                    onClick={go(l.id)}
                    className="text-[14px] font-medium text-white/75 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
          </ul>
          <ThemeToggle className="text-white/80 hover:bg-white/10 hover:text-white" />
          <div className="hidden sm:block">
            <PillButton tone="light" href={`${import.meta.env.BASE_URL}#contact`} onClick={(e) => go('contact')(e)}>
              Get in touch
            </PillButton>
          </div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white md:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={20} aria-hidden />
          </button>
        </div>
      </nav>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

/** Compact floating bar that appears once the opening panel has scrolled away. */
export function Navbar() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const go = useNavGo(() => setOpen(false));
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header
        aria-hidden={!show}
        className={cn(
          'fixed inset-x-0 top-3 z-50 flex justify-center px-3 transition-all duration-300',
          show ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0',
        )}
      >
        <nav
          aria-label="Sticky"
          className="flex w-full max-w-[760px] items-center justify-between gap-3 rounded-full border border-white/10 bg-[#0b0c10]/85 py-1.5 pr-1.5 pl-5 text-white shadow-2xl shadow-black/20 backdrop-blur-xl"
        >
          <Link to="/" tabIndex={show ? 0 : -1} className="text-[15px] font-semibold">
            {profile.name}
          </Link>
          <ul className="hidden items-center gap-5 md:flex">
            {navLinks
              .filter((l) => l.id !== 'contact')
              .map((l) => (
                <li key={l.id}>
                  <a
                    href={`${import.meta.env.BASE_URL}#${l.id}`}
                    tabIndex={show ? 0 : -1}
                    onClick={go(l.id)}
                    className="text-[13.5px] font-medium text-white/70 hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
          </ul>
          <div className="flex items-center gap-1">
            <a
              href={`${import.meta.env.BASE_URL}#contact`}
              tabIndex={show ? 0 : -1}
              onClick={go('contact')}
              className="hidden rounded-full bg-accent px-4 py-2 text-[13.5px] font-semibold hover:bg-accent-strong sm:inline-block"
            >
              Get in touch
            </a>
            <button
              type="button"
              tabIndex={show ? 0 : -1}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/10 md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={18} aria-hidden />
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
