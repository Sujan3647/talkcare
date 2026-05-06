'use client';
import Link from 'next/link';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Resources', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.35)',
          zIndex: 150,
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Drawer */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        height: '100%',
        width: '280px',
        background: '#FFFFFF',
        zIndex: 160,
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        display: 'flex',
        flexDirection: 'column',
        padding: '80px 32px 40px',
        boxShadow: '-4px 0 24px rgba(0,0,0,0.1)',
      }}>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              style={{
                color: '#1A202C',
                fontWeight: 500,
                fontSize: '1.1rem',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #F0F0F0',
                fontFamily: "'Onest', sans-serif",
                transition: 'color 0.2s ease',
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#2C7A7B')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#1A202C')}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ marginTop: '32px' }}>
          <Link
            href="/contact"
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
              fontFamily: "'Onest', sans-serif",
            }}
          >
            Book Session
          </Link>
        </div>
      </div>
    </>
  );
}
