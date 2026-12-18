import React from 'react';
import Link from 'next/link';

const lifeServices = [
  {
    title: "Major Life Challenges",
    desc: "Big changes like moving, job loss, or starting over? We help you adjust and feel strong again.",
    image: "/servicephoto/life.png",
  },
  {
    title: "Grief & Loss",
    desc: "Lost someone you love? A safe space to talk, cry, and slowly heal at your own pace.",
    image: "/servicephoto/life2.png",
  },
  {
    title: "LGBTQ+ Support",
    desc: "Struggling with identity or acceptance? Caring, judgment-free support for who you truly are.",
    image: "/servicephoto/life3.png",
  },
];

export default function LifeSolutions() {
  return (
    <section style={{
      padding: '0 0 80px',
      background: '#FFFFFF',
    }}>
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '0 24px',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase' as const,
            color: '#2C7A7B',
            WebkitTextFillColor: '#2C7A7B',
            marginBottom: '14px',
          }}>Life Transition & Identity</p>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontStyle: 'italic',
            fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
            fontWeight: 400,
            color: '#1A202C',
            WebkitTextFillColor: '#1A202C',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            margin: '0 0 14px',
          }}>Navigate life's biggest <span style={{ color: '#2C7A7B', WebkitTextFillColor: '#2C7A7B' }}>turning points</span></h2>
          <p style={{
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.92rem',
            color: '#718096',
            WebkitTextFillColor: '#718096',
            lineHeight: 1.6,
            maxWidth: '440px',
            margin: '0 auto',
          }}>We help you face tough changes, painful losses, and identity questions — with care and understanding.</p>
        </div>

        {/* 3-Column Clean Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '40px',
        }} className="life-grid-resp">
          {lifeServices.map((service, index) => (
            <div key={index} style={{ textAlign: 'center' }} className="life-item-hover">
              {/* Image — no background, no border, clean float */}
              <div style={{
                width: '180px',
                height: 'auto',
                margin: '0 auto 20px',
                borderRadius: '20px',
                overflow: 'hidden',
              }}>
                <img
                  src={service.image}
                  alt={service.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.5s ease',
                  }}
                />
              </div>
              {/* Title */}
              <h3 style={{
                fontFamily: "'Onest', sans-serif",
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#1A202C',
                WebkitTextFillColor: '#1A202C',
                margin: '0 0 8px',
                letterSpacing: '-0.01em',
              }}>{service.title}</h3>
              {/* Description */}
              <p style={{
                fontFamily: "'Onest', sans-serif",
                fontSize: '0.82rem',
                color: '#A0AEC0',
                WebkitTextFillColor: '#A0AEC0',
                lineHeight: 1.6,
                margin: 0,
                maxWidth: '260px',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}>{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '44px' }}>
          <Link href="/appointment?service=life-counselling" style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '12px 32px',
            backgroundColor: '#2C7A7B',
            color: '#FFFFFF',
            WebkitTextFillColor: '#FFFFFF',
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.9rem',
            fontWeight: 600,
            borderRadius: '50px',
            textDecoration: 'none',
            boxShadow: '0 4px 20px rgba(44, 122, 123, 0.25)',
            transition: 'all 0.3s ease',
          }}>
            Book Now
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        .life-item-hover:hover img {
          transform: scale(1.08) !important;
        }
        .life-item-hover:hover h3 {
          color: #2C7A7B !important;
          -webkit-text-fill-color: #2C7A7B !important;
        }
        @media (max-width: 768px) {
          .life-grid-resp {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  );
}
