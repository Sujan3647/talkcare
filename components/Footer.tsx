'use client';
import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#FFFFFF',
      color: '#1A202C',
      padding: '80px 24px 40px',
      fontFamily: "'Onest', sans-serif",
      textAlign: 'center',
    }}>
      {/* Top Divider (A little down from the edge, before logo) */}
      <div style={{
        width: '100%',
        height: '1px',
        backgroundColor: '#E2E8F0',
        marginTop: '0px',
        marginBottom: '20px',
      }}></div>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Newsletter Section */}
        <div style={{ 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '40px',
          marginBottom: '60px',
          textAlign: 'left',
        }} className="newsletter-resp">
          
          {/* Left Side: Logo & Heading */}
          <div style={{ flex: 1 }}>
            <Link href="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: '-40px', position: 'relative', top: '10px', left: '-10px' }}>
              <img 
                src="/logo/caremelogo.png" 
                alt="CareMe Logo" 
                style={{ height: '120px', width: 'auto', display: 'block' }} 
              />
            </Link>
            <h2 style={{
              fontSize: '1.6rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              margin: 0,
              color: '#1A202C',
            }}>
              Join Our Mailing List
            </h2>
          </div>

          {/* Right Side: Subtitle & Input Box */}
          <div style={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column',
            maxWidth: '500px',
            marginTop: '20px'
          }}>
            <p style={{
              fontSize: '1rem',
              color: '#4A5568',
              marginBottom: '16px',
            }}>
              Stay up to date with the latest news, updates, special offers and more!
            </p>
            
            <div style={{
              display: 'flex',
              width: '100%',
              border: '1px solid #CBD5E0',
              borderRadius: '8px',
              overflow: 'hidden',
            }}>
              <input 
                type="email" 
                placeholder="Enter Your email Address" 
                style={{
                  flex: 1,
                  padding: '16px 24px',
                  border: 'none',
                  outline: 'none',
                  fontSize: '0.95rem',
                  fontFamily: "'Onest', sans-serif",
                  color: '#1A202C',
                }}
              />
              <button style={{
                backgroundColor: '#1A202C',
                color: '#FFFFFF',
                border: 'none',
                padding: '0 32px',
                fontSize: '1rem',
                fontWeight: 500,
                fontFamily: "'Onest', sans-serif",
                cursor: 'pointer',
                transition: 'background-color 0.3s ease',
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2C7A7B'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#1A202C'}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Links Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '32px',
          marginBottom: '50px',
        }}>
          {['Home', 'Services', 'About Us', 'Contact', 'FAQs', 'Legal'].map((link) => (
            <Link key={link} href="#" style={{
              color: '#1A202C',
              textDecoration: 'none',
              fontSize: '0.95rem',
              fontWeight: 500,
              transition: 'color 0.2s ease',
            }} className="footer-link">
              {link}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Social Icons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '24px',
          marginBottom: '16px',
        }}>
          {/* Facebook */}
          <a href="#" style={{ color: '#4A5568', transition: 'color 0.2s ease' }} className="footer-social">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
            </svg>
          </a>
          {/* LinkedIn */}
          <a href="#" style={{ color: '#4A5568', transition: 'color 0.2s ease' }} className="footer-social">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
            </svg>
          </a>
          {/* Instagram */}
          <a href="#" style={{ color: '#4A5568', transition: 'color 0.2s ease' }} className="footer-social">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          {/* Twitter */}
          <a href="#" style={{ color: '#4A5568', transition: 'color 0.2s ease' }} className="footer-social">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p style={{
          fontSize: '0.8rem',
          color: '#718096',
          margin: 0,
        }}>
          &copy; 2026 CareMe | All Rights Reserved
        </p>
      </div>

      <style>{`
        .footer-link:hover {
          color: #2C7A7B !important;
        }
        .footer-social:hover {
          color: #2C7A7B !important;
        }
        @media (max-width: 800px) {
          .newsletter-resp {
            flex-direction: column;
            text-align: center !important;
          }
          .newsletter-resp > div:first-child {
            margin-bottom: 20px;
          }
        }
        @media (max-width: 600px) {
          .footer-link {
            font-size: 0.85rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
