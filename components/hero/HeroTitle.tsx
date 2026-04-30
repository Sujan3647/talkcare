"use client";

export default function HeroTitle() {
  return (
    <div style={{ textAlign: 'center', paddingTop: '120px', paddingBottom: '10px' }}>
      <h1 style={{
        fontSize: 'clamp(2.8rem, 6vw, 4.5rem)',
        fontWeight: 700,
        color: '#1A202C',
        lineHeight: 1.15,
        letterSpacing: '-0.02em',
        marginBottom: '20px',
        fontFamily: "'Georgia', 'Times New Roman', serif"
      }}>
        You&apos;re Not Alone<br />We&apos;re Here for You
      </h1>
      <p style={{
        fontSize: '1.1rem',
        color: '#718096',
        maxWidth: '480px',
        margin: '0 auto 32px',
        lineHeight: 1.6
      }}>
        Understanding compassion and guided by empathy every step of the healing way.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <button style={{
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
          onMouseOver={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(246,201,78,0.5)'; }}
          onMouseOut={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(246,201,78,0.35)'; }}
        >
          Start Your Journey
        </button>
        <button style={{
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
          onMouseOver={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.backgroundColor = '#1A202C'; e.currentTarget.style.color = '#fff'; }}
          onMouseOut={(e: React.MouseEvent<HTMLButtonElement>) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#1A202C'; }}
        >
          Try Session
        </button>
      </div>
    </div>
  );
}
