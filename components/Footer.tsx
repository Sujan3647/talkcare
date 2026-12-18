'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { site } from '../lib/site';
import { services } from '../lib/services';

const socialIcons: Record<string, string> = {
  facebook: 'M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z',
  linkedin: 'M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z',
  instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  twitter: 'M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z',
};

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Resources', href: '/blog' },
      { label: 'FAQs', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: services.slice(0, 5).map((s) => ({ label: s.name, href: `/services/${s.slug}` })).concat([{ label: 'All services', href: '/services' }]),
  },
  {
    title: 'Get Started',
    links: [
      { label: 'Book a Session', href: '/appointment' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Use', href: '/terms' },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    setState('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setState('done');
      setMsg('Thank you — you are on the list.');
      setEmail('');
    } catch (err) {
      setState('error');
      setMsg(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  const socials = Object.entries(site.social).filter(([, url]) => url);

  return (
    <footer className="tc" style={{
      backgroundColor: '#FFFFFF',
      color: '#1A202C',
      padding: '64px 24px 32px',
      fontFamily: "'Onest', sans-serif",
      borderTop: '1px solid #E2E8F0',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Newsletter */}
        <div className="tcf-news">
          <div className="tcf-news-left">
            <Link href="/" aria-label="TalkCare home" style={{ display: 'inline-block', marginBottom: '18px' }}>
              <img src="/logo/talkcare-logo.png" alt="TalkCare" style={{ height: '46px', width: 'auto', display: 'block' }} />
            </Link>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 600, margin: 0, color: '#1A202C' }}>
              Join our mailing list
            </h2>
            <p style={{ fontSize: '0.95rem', color: '#718096', margin: '6px 0 0' }}>
              Gentle wellbeing tips and updates — no spam, unsubscribe any time.
            </p>
          </div>

          <form onSubmit={subscribe} className="tcf-news-form">
            <div className="tcf-input-row">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                style={{ flex: 1, minWidth: 0, padding: '15px 20px', border: 'none', outline: 'none', fontSize: '16px', color: '#1A202C', background: 'transparent' }}
              />
              <button type="submit" disabled={state === 'loading'} className="tcf-sub-btn">
                {state === 'loading' ? 'Sending…' : 'Subscribe'}
              </button>
            </div>
            {msg && (
              <p role="status" style={{ fontSize: '0.85rem', margin: '10px 0 0', color: state === 'error' ? '#C53030' : '#2C7A7B' }}>{msg}</p>
            )}
          </form>
        </div>

        {/* Link columns */}
        <div className="tcf-cols">
          <div className="tcf-about">
            <p style={{ fontSize: '0.92rem', color: '#4A5568', lineHeight: 1.7, margin: 0, maxWidth: '320px' }}>
              Compassionate, confidential counselling for individuals, couples, families and teens — online and in person.
            </p>
            <div style={{ marginTop: '16px', fontSize: '0.9rem', color: '#4A5568', lineHeight: 1.8 }}>
              {site.email && <div><a href={`mailto:${site.email}`} className="tcf-link">{site.email}</a></div>}
              {site.phone && <div><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="tcf-link">{site.phone}</a></div>}
              <div>{site.hours}</div>
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#2C7A7B', margin: '0 0 14px' }}>{col.title}</h3>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '10px' }}>
                {col.links.map((l) => (
                  <li key={l.href}><Link href={l.href} className="tcf-link">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Crisis note */}
        <div style={{ background: '#FFF8E6', border: '1px solid #F6E3A8', borderRadius: '14px', padding: '14px 18px', fontSize: '0.88rem', color: '#744210', lineHeight: 1.6, marginBottom: '28px' }}>
          <strong>In crisis?</strong> TalkCare is not an emergency service. If you or someone else is in danger, call <a href={`tel:${site.crisis.emergency}`} style={{ color: '#744210', fontWeight: 700 }}>{site.crisis.emergency}</a> or the free 24×7 Tele-MANAS helpline <a href={`tel:${site.crisis.teleManas}`} style={{ color: '#744210', fontWeight: 700 }}>{site.crisis.teleManas}</a>.
        </div>

        {/* Bottom bar */}
        <div className="tcf-bottom">
          <p style={{ fontSize: '0.82rem', color: '#718096', margin: 0 }}>
            &copy; {new Date().getFullYear()} TalkCare. All rights reserved.
          </p>
          {socials.length > 0 && (
            <div style={{ display: 'flex', gap: '20px' }}>
              {socials.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="tcf-social">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d={socialIcons[name]} /></svg>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .tcf-news { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; padding-bottom: 40px; margin-bottom: 40px; border-bottom: 1px solid #E2E8F0; }
        .tcf-news-left { flex: 1; }
        .tcf-news-form { flex: 1; max-width: 500px; }
        .tcf-input-row { display: flex; width: 100%; border: 1px solid #CBD5E0; border-radius: 999px; overflow: hidden; background: #fff; }
        .tcf-input-row:focus-within { border-color: #2C7A7B; box-shadow: 0 0 0 3px rgba(44,122,123,.15); }
        .tcf-sub-btn { background: #1A202C; color: #fff; border: none; padding: 0 28px; font-size: 0.95rem; font-weight: 600; cursor: pointer; transition: background-color .3s ease; border-radius: 999px; margin: 4px; }
        .tcf-sub-btn:hover { background: #2C7A7B; }
        .tcf-sub-btn:disabled { opacity: .7; cursor: wait; }
        .tcf-cols { display: grid; grid-template-columns: 1.4fr 1fr 1.3fr 1fr; gap: 32px; margin-bottom: 40px; }
        .tcf-link { color: #4A5568; text-decoration: none; font-size: 0.92rem; transition: color .2s ease; }
        .tcf-link:hover { color: #2C7A7B; }
        .tcf-social { color: #4A5568; transition: color .2s ease; }
        .tcf-social:hover { color: #2C7A7B; }
        .tcf-bottom { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; padding-top: 24px; border-top: 1px solid #E2E8F0; }
        @media (max-width: 900px) {
          .tcf-news { flex-direction: column; align-items: stretch; gap: 20px; }
          .tcf-news-form { max-width: none; }
          .tcf-cols { grid-template-columns: 1fr 1fr; }
          .tcf-about { grid-column: 1 / -1; }
        }
        @media (max-width: 480px) {
          .tcf-sub-btn { padding: 0 18px; }
          .tcf-bottom { justify-content: center; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
