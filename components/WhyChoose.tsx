import React from 'react';
import Link from 'next/link';

const features = [
  {
    title: "100% Confidential",
    desc: "Your data and sessions are fully encrypted and private.",
    image: "/servicephoto/groupphoto.png",
    color: "#4361EE",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    title: "Licensed Experts",
    desc: "Every therapist is board-certified...",
    image: "/servicephoto/woman.png",
    color: "#22C55E",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    title: "Flexible Scheduling",
    desc: "Book sessions at times that work best for you.",
    image: "/servicephoto/indiviphoto.png",
    color: "#38BDF8",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: "Affordable Pricing",
    desc: "Quality mental health care at prices you can afford.",
    image: "/servicephoto/individualpgoto.png",
    color: "#F97316",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <path d="M9 12h6" />
      </svg>
    ),
  },
  {
    title: "Online & In-person",
    desc: "Choose between virtual sessions or face-to-face meetings.",
    image: "/servicephoto/couple3.png",
    color: "#EF4444",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

export default function WhyChoose() {
  return (
    <section style={{
      padding: '90px 0 100px',
      background: '#FFFFFF',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
      }}>

        {/* ── Label ── */}
        <p style={{
          fontFamily: "'Onest', sans-serif",
          fontSize: '0.88rem',
          fontWeight: 600,
          color: '#4361EE',
          margin: '0 0 20px',
          letterSpacing: '0.01em',
          WebkitTextFillColor: '#4361EE',
        }}>— Our Commitment</p>

        {/* ── Title ── */}
        <h2 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(2.4rem, 5vw, 3.4rem)',
          fontWeight: 700,
          color: '#111111',
          WebkitTextFillColor: '#111111',
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          margin: '0 0 24px',
        }}>Why Choose TalkCare?</h2>

        {/* ── Subtitle + Button ── */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '44px',
          flexWrap: 'wrap' as const,
          gap: '20px',
        }}>
          <p style={{
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.95rem',
            color: '#6B7280',
            WebkitTextFillColor: '#6B7280',
            lineHeight: 1.65,
            maxWidth: '420px',
            margin: 0,
          }}>
            We are built around one belief: that everyone deserves accessible, compassionate mental health support.
          </p>
          <Link href="/about" style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '14px 28px',
            background: '#1A202C',
            color: '#FFFFFF',
            WebkitTextFillColor: '#FFFFFF',
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.88rem',
            fontWeight: 600,
            borderRadius: '50px',
            textDecoration: 'none',
            whiteSpace: 'nowrap' as const,
            boxShadow: '0 2px 10px rgba(0,0,0,0.10)',
          }}>Learn More About Us</Link>
        </div>

        {/* ── Top Row: 2 Cards ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr',
          gap: '16px',
          marginBottom: '16px',
        }}>
          {features.slice(0, 2).map((f, i) => (
            <Card key={i} f={f} imgH={300} />
          ))}
        </div>

        {/* ── Bottom Row: 3 Cards ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
        }}>
          {features.slice(2).map((f, i) => (
            <Card key={i} f={f} imgH={180} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .wc-grid-top-resp { grid-template-columns: 1fr !important; }
          .wc-grid-btm-resp { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .wc-grid-btm-resp { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Card({ f, imgH }: { f: typeof features[0]; imgH: number }) {
  return (
    <div style={{
      background: '#F2F4F7',
      borderRadius: '24px',
      overflow: 'hidden',
      transition: 'transform 0.4s ease, box-shadow 0.4s ease',
    }}>
      {/* Image wrapper with padding on ALL sides */}
      <div style={{ padding: '14px 14px 8px 14px' }}>
        <div style={{
          position: 'relative',
          borderRadius: '16px',
          overflow: 'hidden',
          height: `${imgH}px`,
        }}>
          <img
            src={f.image}
            alt={f.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          {/* Badge */}
          <span style={{
            position: 'absolute',
            bottom: '-24px',
            left: '12px',
            width: '52px',
            height: '52px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: f.color,
            boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
            zIndex: 2,
            border: '3.5px solid #FFFFFF',
          }}>
            {f.icon}
          </span>
        </div>
      </div>

      {/* Text */}
      <div style={{ padding: '28px 20px 24px' }}>
        <h3 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: '1.45rem',
          fontWeight: 700,
          color: '#111111',
          WebkitTextFillColor: '#111111',
          margin: '0 0 8px',
          lineHeight: 1.2,
        }}>{f.title}</h3>
        <p style={{
          fontFamily: "'Onest', sans-serif",
          fontSize: '0.88rem',
          color: '#6B7280',
          WebkitTextFillColor: '#6B7280',
          lineHeight: 1.55,
          margin: 0,
        }}>{f.desc}</p>
      </div>
    </div>
  );
}
