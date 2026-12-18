'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Logo from './header/Logo';
import Navigation from './header/Navigation';
import HeaderButtons from './header/HeaderButtons';
import MobileMenu from './header/MobileMenu';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer whenever the route changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header className={`tc-header ${scrolled ? 'is-scrolled' : ''}`} style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        width: '100%',
        backgroundColor: 'transparent',
        boxSizing: 'border-box',
      }}>
        <div className="tc-header-inner">
          <Logo />

          {/* Desktop nav */}
          <div className="desktop-nav">
            <Navigation />
          </div>
          <div className="desktop-nav">
            <HeaderButtons />
          </div>

          {/* Hamburger button — mobile only */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span className={`ham-line ${menuOpen ? 'open-1' : ''}`} />
            <span className={`ham-line ${menuOpen ? 'open-2' : ''}`} />
            <span className={`ham-line ${menuOpen ? 'open-3' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <style>{`
        .tc-header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          max-width: 1400px;
          margin: 0 auto;
          padding: 22px 5%;
          transition: padding .3s ease;
        }
        .tc-header.is-scrolled .tc-header-inner { padding-top: 12px; padding-bottom: 12px; }
        .desktop-nav {
          display: flex;
        }
        .hamburger-btn {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px;
          margin-right: -10px;
          z-index: 200;
          position: relative;
        }
        .ham-line {
          display: block;
          width: 26px;
          height: 2px;
          background: #1A202C;
          border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease;
          transform-origin: center;
        }
        .open-1 { transform: translateY(7px) rotate(45deg); }
        .open-2 { opacity: 0; }
        .open-3 { transform: translateY(-7px) rotate(-45deg); }

        @media (max-width: 1024px) {
          .tc-header-inner > .desktop-nav:nth-of-type(1) nav { gap: 24px !important; }
        }
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
          .tc-header-inner { padding: 14px 20px; }
          .tc-header.is-scrolled .tc-header-inner { padding-top: 10px; padding-bottom: 10px; }
          .tc-logo-img { height: 34px !important; }
        }
      `}</style>
    </>
  );
}
