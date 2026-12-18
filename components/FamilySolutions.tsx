import React from 'react';
import Link from 'next/link';

const familyServices = [
  {
    title: "Divorce Support",
    desc: "Going through a tough breakup or divorce? We help you handle the pain, find peace, and start fresh.",
    image: "/servicephoto/div1.jpg",
  },
  {
    title: "Family Conflicts",
    desc: "Arguing too much at home? We provide a safe space to heal hurt feelings and bring your family closer together.",
    image: "/servicephoto/devw2.png",
  },
];

export default function FamilySolutions() {
  return (
    <section style={{
      padding: '0 0 80px',
      background: '#FFFFFF',
    }}>
      <div style={{
        maxWidth: '900px', // Narrower max-width for 2 items
        margin: '0 auto',
        padding: '0 24px',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase' as const,
            color: '#2C7A7B',
            WebkitTextFillColor: '#2C7A7B',
            marginBottom: '14px',
          }}>Family Issues</p>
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
          }}>Bringing peace back to <span style={{ color: '#2C7A7B', WebkitTextFillColor: '#2C7A7B' }}>your home</span></h2>
          <p style={{
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.92rem',
            color: '#718096',
            WebkitTextFillColor: '#718096',
            lineHeight: 1.6,
            maxWidth: '440px',
            margin: '0 auto',
          }}>Family problems can feel heavy. We help you talk through conflicts, heal broken trust, and build stronger relationships.</p>
        </div>

        {/* 2-Column Clean Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '60px',
        }} className="family-grid-resp">
          {familyServices.map((service, index) => (
            <div key={index} style={{ textAlign: 'center' }} className="family-item-hover">
              {/* Circular image */}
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
                maxWidth: '280px',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}>{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '54px' }}>
          <Link href="/appointment?service=family-counselling" style={{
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
        .family-item-hover:hover img {
          transform: scale(1.08) !important;
        }
        .family-item-hover:hover h3 {
          color: #2C7A7B !important;
          -webkit-text-fill-color: #2C7A7B !important;
        }
        @media (max-width: 600px) {
          .family-grid-resp {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
