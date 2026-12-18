import React from 'react';
import Link from 'next/link';

const solutions = [
  {
    title: "Anxiety",
    desc: "Overcome persistent worry with evidence-based therapy that restores calm and confidence.",
    image: "/servicephoto/anxi.png",
  },
  {
    title: "Depression",
    desc: "Find your way back to light with compassionate support and proven healing strategies.",
    image: "/servicephoto/depre.png",
  },
  {
    title: "Panic Attack",
    desc: "Manage sudden surges of fear with coping tools that restore safety and control.",
    image: "/servicephoto/panic.png",
  },
  {
    title: "Sleep Problems",
    desc: "Restore healthy sleep patterns through therapeutic guidance for deep, restful nights.",
    image: "/servicephoto/sleepingproblem.png",
  },
];

export default function Solutions() {
  return (
    <section className="solutions-section">
      <div className="solutions-container">
        {/* Header */}
        <div className="solutions-header">
          <p className="solutions-label">What We Treat</p>
          <h2 className="solutions-title">
            Providing solutions for <span>your needs</span>
          </h2>
          <p className="solutions-subtitle">
            We specialize in treating a wide range of mental health challenges with personalized, compassionate care.
          </p>
        </div>

        {/* Grid */}
        <div className="solutions-grid">
          {solutions.map((solution, index) => (
            <div key={index} className="solution-item">
              <div className="solution-img-wrap">
                <img
                  src={solution.image}
                  alt={solution.title}
                  className="solution-img"
                />
              </div>
              <h3 className="solution-name">{solution.title}</h3>
              <p className="solution-desc">{solution.desc}</p>
            </div>
          ))}
        </div>

        {/* Single Book Now button */}
        <div className="solutions-cta">
          <Link href="/appointment?service=mental-health" className="solutions-btn">
            Book Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        .solutions-section {
          padding: 100px 0 40px;
          background: #FFFFFF;
        }

        .solutions-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .solutions-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .solutions-label {
          font-family: 'Onest', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #2C7A7B;
          margin-bottom: 14px;
        }

        .solutions-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-style: italic;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 400;
          color: #1A202C;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin: 0 0 16px;
        }

        .solutions-title span {
          color: #2C7A7B;
        }

        .solutions-subtitle {
          font-family: 'Onest', sans-serif;
          font-size: 1rem;
          color: #718096;
          line-height: 1.6;
          max-width: 520px;
          margin: 0 auto;
        }

        /* ===== Grid ===== */
        .solutions-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 28px;
        }

        /* ===== Each Item ===== */
        .solution-item {
          text-align: center;
        }

        /* Full image display — no crop */
        .solution-img-wrap {
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 22px;
          background: #F7FAFC;
        }

        .solution-img {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .solution-item:hover .solution-img {
          transform: scale(1.05);
        }

        /* Title */
        .solution-name {
          font-family: 'Onest', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #1A202C;
          margin: 0 0 8px;
          letter-spacing: -0.01em;
          transition: color 0.3s ease;
        }

        .solution-item:hover .solution-name {
          color: #2C7A7B;
        }

        /* Description */
        .solution-desc {
          font-family: 'Onest', sans-serif;
          font-size: 0.85rem;
          color: #A0AEC0;
          line-height: 1.6;
          margin: 0;
        }

        /* ===== Single CTA Button ===== */
        .solutions-cta {
          text-align: center;
          margin-top: 56px;
        }

        .solutions-btn {
          display: inline-flex;
          align-items: center;
          padding: 14px 38px;
          background-color: #2C7A7B;
          color: #FFFFFF;
          font-family: 'Onest', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          border-radius: 50px;
          text-decoration: none;
          transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 4px 20px rgba(44, 122, 123, 0.25);
        }

        .solutions-btn:hover {
          background-color: #234E52;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(44, 122, 123, 0.35);
        }

        /* ===== Responsive ===== */
        @media (max-width: 1024px) {
          .solutions-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 32px;
          }
        }

        @media (max-width: 600px) {
          .solutions-section {
            padding: 70px 0 60px;
          }
          .solutions-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .solution-name {
            font-size: 0.95rem;
          }
          .solution-desc {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
}
