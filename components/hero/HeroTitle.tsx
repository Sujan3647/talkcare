"use client";
import Link from "next/link";

export default function HeroTitle() {
  return (
    <div style={{ textAlign: 'left', paddingBottom: '10px' }}>

      {/* Desktop: normal block layout */}
      {/* Mobile: left col (title+desc+buttons) | right col (photo) */}
      <div className="hero-title-row">

        {/* Left col */}
        <div className="hero-left-col">
          <h1 className="hero-title-h1" style={{
            fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
            fontWeight: 700,
            color: '#1A202C',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            marginBottom: '20px',
            fontFamily: "'Georgia', 'Times New Roman', serif"
          }}>
            You&apos;re Not Alone<br /><span className="hero-green">We&apos;re Here for You</span>
          </h1>

          <p className="hero-desc" style={{
            fontSize: '1.1rem',
            color: '#718096',
            maxWidth: '480px',
            margin: '0 0 32px 0',
            lineHeight: 1.6
          }}>
            Understanding compassion and guided by empathy every step of the healing way.
          </p>

          <div className="hero-buttons" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', width: '100%' }}>
            <Link href="/appointment" className="hero-btn" style={{
              display: 'inline-block',
              textDecoration: 'none',
              padding: '14px 32px',
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: '50px',
              border: 'none',
              backgroundColor: '#F6C94E',
              color: '#1A202C',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              boxShadow: '0 4px 14px rgba(246,201,78,0.35)'
            }}
              onMouseOver={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(246,201,78,0.5)'; }}
              onMouseOut={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(246,201,78,0.35)'; }}
            >
              Start Your Journey
            </Link>
            <Link href="/appointment?type=intro" className="hero-btn hero-btn-2" style={{
              display: 'inline-block',
              textDecoration: 'none',
              padding: '14px 32px',
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: '50px',
              border: '2px solid #1A202C',
              backgroundColor: 'transparent',
              color: '#1A202C',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
              onMouseOver={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.backgroundColor = '#1A202C'; e.currentTarget.style.color = '#fff'; }}
              onMouseOut={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#1A202C'; }}
            >
              Try Session
            </Link>
          </div>
        </div>

        {/* Right col — photo, mobile only */}
        <div className="hero-mobile-photo">
          <iframe
            src="https://lottie.host/embed/bd841600-7f60-48b8-97cf-aeb68e8d592a/0I7CVPcopm.lottie"
            style={{ width: '120px', height: '120px', border: 'none', pointerEvents: 'none' }}
            title="Hero Animation"
          />
        </div>

      </div>

      <style>{`
        .hero-mobile-photo { display: none; }
        .hero-title-row { display: block; }
        .hero-left-col { display: block; }
        .hero-green { color: inherit; }

        @media (max-width: 768px) {
          .hero-title-row {
            display: flex;
            align-items: flex-start;
            gap: 10px;
          }
          .hero-left-col {
            flex: 1;
          }
          .hero-mobile-photo {
            display: block;
            flex-shrink: 0;
            align-self: flex-start;
            margin-top: -10px;
          }
          .hero-title-h1 {
            font-size: 1.45rem !important;
            margin-bottom: 8px !important;
            line-height: 1.3 !important;
          }
          .hero-green {
            color: #2C7A7B;
          }
          .hero-desc {
            font-size: 0.75rem !important;
            margin-bottom: 16px !important;
            line-height: 1.5 !important;
          }
          .hero-btn-2 {
            margin-left: auto !important;
            margin-right: -40px !important;
          }
          .hero-btn {
            padding: 9px 16px !important;
            font-size: 0.75rem !important;
          }
        }
      `}</style>
    </div>
  );
}
