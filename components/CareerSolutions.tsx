import React from 'react';
import Link from 'next/link';

const careerServices = [
  {
    title: "Psychometric Assessments",
    desc: "Discover your strengths, personality traits, and ideal career paths through professional assessments.",
    image: "/servicephoto/carre1.png",
  },
  {
    title: "Self-Assessment & Analysis",
    desc: "Deep dive into your skills and interests to find clarity in your professional journey.",
    image: "/servicephoto/carrer2.png",
  },
  {
    title: "Decision-Making Tension",
    desc: "Feeling stuck between choices? We help you navigate career decisions with confidence and ease.",
    image: "/servicephoto/carrer3.png",
  },
  {
    title: "Addressing Career Issues",
    desc: "Overcome workplace stress, stagnation, and conflicts to build a fulfilling and successful career.",
    image: "/servicephoto/carrer4.png",
  },
];

export default function CareerSolutions() {
  return (
    <section className="career-section">
      <div className="career-container">
        {/* Header */}
        <div className="career-header">
          <p className="career-label">Career Counselling</p>
          <h2 className="career-title">
            Find clarity in your <span>career path</span>
          </h2>
          <p className="career-subtitle">
            Expert guidance to help you navigate professional challenges, discover your true potential, and make confident career choices.
          </p>
        </div>

        {/* Grid */}
        <div className="career-grid">
          {careerServices.map((service, index) => (
            <div key={index} className="career-item">
              <div className="career-img-wrap">
                <img
                  src={service.image}
                  alt={service.title}
                  className="career-img"
                />
              </div>
              <h3 className="career-name" style={{ color: '#1A202C', WebkitTextFillColor: '#1A202C', fontFamily: "'Onest', sans-serif", fontStyle: 'normal', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.01em' }}>{service.title}</h3>
              <p className="career-desc">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="career-cta">
          <Link href="/appointment?service=career-counselling" className="career-btn">
            Book Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        .career-section {
          padding: 0 0 90px;
          background: #FFFFFF;
        }

        .career-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .career-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .career-label {
          font-family: 'Onest', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #2C7A7B;
          margin-bottom: 14px;
        }

        .career-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-style: italic;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 400;
          color: #1A202C;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin: 0 0 16px;
        }

        .career-title span {
          color: #2C7A7B;
        }

        .career-subtitle {
          font-family: 'Onest', sans-serif;
          font-size: 1rem;
          color: #718096;
          line-height: 1.6;
          max-width: 520px;
          margin: 0 auto;
        }

        /* Grid — 4 columns */
        .career-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 28px;
        }

        .career-item {
          text-align: center;
        }

        .career-img-wrap {
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 22px;
          background: #F7FAFC;
        }

        .career-img {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .career-item:hover .career-img {
          transform: scale(1.05);
        }

        .career-desc {
          font-family: 'Onest', sans-serif;
          font-size: 0.85rem;
          color: #A0AEC0;
          line-height: 1.6;
          margin: 0;
        }

        /* CTA Button */
        .career-cta {
          text-align: center;
          margin-top: 56px;
        }

        .career-btn {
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

        .career-btn:hover {
          background-color: #234E52;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(44, 122, 123, 0.35);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .career-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .career-section {
            padding: 40px 0 60px;
          }
          .career-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .career-desc {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
}
