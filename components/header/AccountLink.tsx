'use client';
import Link from 'next/link';
import { authEnabled } from '../../lib/supabase/config';
import { useAuthUser } from './useAuthUser';

export default function AccountLink({ onClick, variant = 'desktop' }: { onClick?: () => void; variant?: 'desktop' | 'mobile' }) {
  const user = useAuthUser();
  if (!authEnabled) return null;
  if (user === undefined) return variant === 'desktop' ? <span style={{ display: 'inline-block', width: 96 }} /> : null;
  const href = user ? '/account' : '/login';
  const label = user ? 'My account' : 'Log in';
  if (variant === 'mobile') {
    return (
      <Link href={href} onClick={onClick} style={{ display: 'block', textAlign: 'center', padding: '13px 28px', border: '2px solid #1A202C', color: '#1A202C', fontSize: '0.95rem', fontWeight: 600, borderRadius: '50px', textDecoration: 'none', marginTop: '12px' }}>
        {label}
      </Link>
    );
  }
  return (
    <Link href={href} className="tc-account-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#1A202C', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', whiteSpace: 'nowrap' }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
      {label}
      <style>{`.tc-account-link:hover { color: #2C7A7B !important; }`}</style>
    </Link>
  );
}
