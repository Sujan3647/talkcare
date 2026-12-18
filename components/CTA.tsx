import React from 'react';
import Link from 'next/link';

export default function CTA() {
  return (
    <section className="cta-pro">
      <div className="cta-pro-inner">
        {/* Full-width card */}
        <div className="cta-pro-card">
          {/* Image half */}
          <div className="cta-pro-visual">
            <img
              src="/bigone/crtw.png"
              alt="Begin your mental health journey"
              className="cta-pro-img"
            />
          </div>

          {/* Content half */}
          <div className="cta-pro-content">
            <div className="cta-pro-content-inner">
              <div className="cta-pro-eyebrow">
                <div className="cta-pro-dot" />
                <span>Take the next step</span>
              </div>

              <h2 className="cta-pro-title">
                Begin your <span>mental health</span> journey toward healing
              </h2>

              <p className="cta-pro-desc">
                Take the first step towards a healthier, more balanced life with our compassionate counseling professionals guiding you every step of the way.
              </p>

              {/* Micro features */}
              <div className="cta-pro-checks">
                <div className="cta-pro-check">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2C7A7B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>100% Confidential</span>
                </div>
                <div className="cta-pro-check">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2C7A7B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Licensed Professionals</span>
                </div>
                <div className="cta-pro-check">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2C7A7B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Flexible Scheduling</span>
                </div>
              </div>

              <Link href="/appointment" className="cta-pro-btn">
                Schedule a visit
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cta-pro {
          padding: 40px 0 100px;
          background: #FFFFFF;
        }

        .cta-pro-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .cta-pro-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #F7FAFA;
          border-radius: 28px;
          overflow: hidden;
          min-height: 520px;
        }

        /* ── Image ── */
        .cta-pro-visual {
          position: relative;
          overflow: hidden;
        }

        .cta-pro-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .cta-pro-visual:hover .cta-pro-img {
          transform: scale(1.04);
        }

        .cta-pro-float-badge {
          position: absolute;
          bottom: 24px;
          left: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          padding: 10px 18px;
          border-radius: 50px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }

        .cta-pro-float-stars {
          display: flex;
          gap: 2px;
        }

        .cta-pro-float-text {
          font-family: 'Onest', sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          color: #1A202C;
        }

        /* ── Content ── */
        .cta-pro-content {
          display: flex;
          align-items: center;
          padding: 56px 52px;
        }

        .cta-pro-content-inner {
          width: 100%;
        }

        .cta-pro-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 22px;
        }

        .cta-pro-dot {
          width: 7px;
          height: 7px;
          background: #2C7A7B;
          border-radius: 50%;
          animation: ctaPulse 2s ease-in-out infinite;
        }

        @keyframes ctaPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }

        .cta-pro-eyebrow span {
          font-family: 'Onest', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #2C7A7B;
        }

        .cta-pro-title {
          font-family: 'Onest', sans-serif;
          font-size: clamp(1.55rem, 2.8vw, 2.1rem);
          font-weight: 700;
          color: #1A202C;
          letter-spacing: -0.025em;
          line-height: 1.25;
          margin: 0 0 16px;
        }

        .cta-pro-title span {
          color: #2C7A7B;
        }

        .cta-pro-desc {
          font-family: 'Onest', sans-serif;
          font-size: 0.95rem;
          color: #718096;
          line-height: 1.75;
          margin: 0 0 28px;
        }

        /* Check list */
        .cta-pro-checks {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
        }

        .cta-pro-check {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cta-pro-check span {
          font-family: 'Onest', sans-serif;
          font-size: 0.88rem;
          font-weight: 500;
          color: #4A5568;
        }

        /* CTA Button */
        .cta-pro-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 38px;
          background: #1A202C;
          color: #FFFFFF;
          font-family: 'Onest', sans-serif;
          font-size: 0.92rem;
          font-weight: 600;
          border-radius: 50px;
          text-decoration: none;
          letter-spacing: 0.01em;
          transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          box-shadow: 0 4px 16px rgba(26, 32, 44, 0.18);
        }

        .cta-pro-btn:hover {
          background: #2C7A7B;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(44, 122, 123, 0.3);
        }

        .cta-pro-btn svg {
          transition: transform 0.3s ease;
        }

        .cta-pro-btn:hover svg {
          transform: translateX(4px);
        }

        /* ── Responsive ── */
        @media (max-width: 960px) {
          .cta-pro-card {
            grid-template-columns: 1fr;
            min-height: auto;
          }

          .cta-pro-visual {
            height: 320px;
          }

          .cta-pro-content {
            padding: 40px 32px;
          }
        }

        @media (max-width: 600px) {
          .cta-pro {
            padding: 30px 0 70px;
          }

          .cta-pro-card {
            border-radius: 20px;
          }

          .cta-pro-visual {
            height: 240px;
          }

          .cta-pro-content {
            padding: 32px 24px;
          }

          .cta-pro-title {
            font-size: 1.35rem;
          }

          .cta-pro-float-badge {
            bottom: 16px;
            left: 16px;
            padding: 8px 14px;
          }
        }
      `}</style>
    </section>
  );
}
