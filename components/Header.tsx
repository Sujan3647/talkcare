'use client';
import { useState } from 'react';
import Logo from './header/Logo';
import Navigation from './header/Navigation';
import HeaderButtons from './header/HeaderButtons';
import MobileMenu from './header/MobileMenu';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 5%',
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: 'transparent',
        boxSizing: 'border-box',
      }}>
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
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`ham-line ${menuOpen ? 'open-1' : ''}`} />
          <span className={`ham-line ${menuOpen ? 'open-2' : ''}`} />
          <span className={`ham-line ${menuOpen ? 'open-3' : ''}`} />
        </button>
      </header>

      {/* Mobile drawer */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <style>{`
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
          padding: 6px;
          z-index: 200;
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

        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
