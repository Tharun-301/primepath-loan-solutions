import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { Container } from '../ui/Container';
import { ButtonLink, ExternalButton } from '../ui/Button';
import { ChatIcon } from '../ui/ChatIcon';
import { primaryNav, site } from '../../data/site';
import { whatsappLinkFor } from '../../utils/whatsapp';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the menu and returns focus to the toggle button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive ? 'text-navy-900' : 'text-slate-600 hover:text-navy-900'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${
        scrolled || open ? 'shadow-[0_1px_0_0_rgb(15_42_82/0.08),0_8px_24px_-12px_rgb(15_42_82/0.18)]' : ''
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Container className="flex h-18 items-center justify-between gap-4">
        <Link to="/" aria-label={`${site.name} — Home`} className="shrink-0 rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={linkClass}>
                  {({ isActive }) => (
                    <>
                      {item.label === 'Eligibility & Documents' ? 'Eligibility' : item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500 transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Hidden only on very narrow phones, where the menu already offers Apply Now */}
          <div className="hidden min-[360px]:block">
            <ButtonLink to="/apply">Apply Now</ButtonLink>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-100 text-navy-900 hover:bg-navy-50 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-navy-100 bg-white xl:hidden">
          <Container className="py-4">
            <nav aria-label="Mobile">
              <ul className="grid gap-1 sm:grid-cols-2">
                {primaryNav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center rounded-xl px-4 py-3 text-base font-medium ${
                          isActive ? 'bg-navy-50 text-navy-900' : 'text-slate-700 hover:bg-mist'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <ButtonLink to="/apply" size="lg">
                Apply Now
              </ButtonLink>
              <ExternalButton href={whatsappLinkFor('general')} variant="whatsapp" size="lg">
                <ChatIcon /> Chat on WhatsApp
              </ExternalButton>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
