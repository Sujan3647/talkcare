'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks, isActive } from './nav-links';
import { site } from '../../lib/site';
import AccountLink from './AccountLink';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(11,31,77,0.35)',
          zIndex: 150,
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          height: '100%',
          width: 'min(320px, 86vw)',
          background: '#FFFFFF',
          zIndex: 160,
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          visibility: open ? 'visible' : 'hidden',
          transition: 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), visibility 0.35s',
          display: 'flex',
          flexDirection: 'column',
          padding: '18px 28px 32px',
          boxShadow: '-4px 0 24px rgba(0,0,0,0.1)',
          overflowY: 'auto',
          fontFamily: "'Onest', sans-serif",
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px' }}>
          <img src="/logo/talkcare-logo.png" alt="TalkCare" style={{ height: '30px', width: 'auto' }} />
          <button
            onClick={onClose}
            aria-label="Close menu"
            style={{ background: '#F1F5F9', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'grid', placeItems: 'center', cursor: 'pointer' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A202C" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column' }}>
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                aria-current={active ? 'page' : undefined}
                style={{
                  color: active ? '#2C7A7B' : '#1A202C',
                  fontWeight: active ? 600 : 500,
                  fontSize: '1.1rem',
                  textDecoration: 'none',
                  padding: '14px 0',
                  borderBottom: '1px solid #F0F0F0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                {link.label}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.4 }}><polyline points="9 18 15 12 9 6" /></svg>
              </Link>
            );
          })}
        </nav>

        <div style={{ marginTop: '28px' }}>
          <Link
            href="/appointment"
            onClick={onClose}
            style={{
              display: 'block',
              textAlign: 'center',
              padding: '14px 28px',
              backgroundColor: '#2C7A7B',
              color: '#fff',
              fontSize: '0.95rem',
              fontWeight: 600,
              borderRadius: '50px',
              textDecoration: 'none',
            }}
          >
            Book Session
          </Link>
          <AccountLink variant="mobile" onClick={onClose} />
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '32px', fontSize: '0.85rem', color: '#718096', lineHeight: 1.6 }}>
          {site.email && <div>{site.email}</div>}
          {site.phone && <div>{site.phone}</div>}
          <div>{site.hours}</div>
        </div>
      </div>
    </>
  );
}
