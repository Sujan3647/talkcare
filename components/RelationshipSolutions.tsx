import React from 'react';
import Link from 'next/link';

const relationshipServices = [
  {
    title: "Couple Counselling",
    desc: "Having problems with your partner? We help couples talk better, rebuild trust, and feel close again.",
    image: "/servicephoto/coupleproblem.jpg",
  },
  {
    title: "Emotionally Focused Counselling",
    desc: "We help you and your partner understand your feelings and build a stronger, more loving relationship.",
    image: "/servicephoto/couple2.png",
  },
  {
    title: "Cognitive Behavioral Counselling",
    desc: "We help you spot negative thinking patterns and replace them with healthier ways to feel and act in relationships.",
    image: "/servicephoto/couple3.png",
  },
  {
    title: "Breakup & One Sided Love",
    desc: "Going through a breakup or loving someone who doesn't love you back? We are here to help you heal and move on.",
    image: "/servicephoto/couple4.png",
  },
];

export default function RelationshipSolutions() {
  return (
    <section className="rel-section">
      <div className="rel-container">
        {/* Header */}
        <div className="rel-header">
          <p className="rel-label">Relationship Counselling</p>
          <h2 className="rel-title">
            Fix and grow your <span>relationships</span>
          </h2>
          <p className="rel-subtitle">
            We help couples and individuals deal with love, heartbreak, and relationship problems — with care and understanding.
          </p>
        </div>

        {/* Grid */}
        <div className="rel-grid">
          {relationshipServices.map((service, index) => (
            <div key={index} className="rel-item">
              <div className="rel-img-wrap">
                <img
                  src={service.image}
                  alt={service.title}
                  className="rel-img"
                />
              </div>
              <h3 className="rel-name" style={{ color: '#2C7A7B', WebkitTextFillColor: '#2C7A7B', fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '1.25rem', fontWeight: 700 }}>{service.title}</h3>
              <p className="rel-desc">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="rel-cta">
          <Link href="/appointment?service=relationship-counselling" className="rel-btn">
            Book Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        .rel-section {
          padding: 0 0 90px;
          background: #FFFFFF;
        }

        .rel-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .rel-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .rel-label {
          font-family: 'Onest', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #2C7A7B;
          margin-bottom: 14px;
        }

        .rel-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-style: italic;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 400;
          color: #1A202C;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin: 0 0 16px;
        }

        .rel-title span {
          color: #2C7A7B;
        }

        .rel-subtitle {
          font-family: 'Onest', sans-serif;
          font-size: 1rem;
          color: #718096;
          line-height: 1.6;
          max-width: 520px;
          margin: 0 auto;
        }

        /* Grid — 4 columns to match Cyber section */
        .rel-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 28px;
        }

        /* Each Item */
        .rel-item {
          text-align: center;
        }

        .rel-img-wrap {
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 22px;
          background: #F7FAFC;
        }

        .rel-img {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .rel-item:hover .rel-img {
          transform: scale(1.05);
        }

        .rel-name {
          font-family: 'Instrument Serif', Georgia, serif;
          font-style: italic;
          font-size: 1.25rem;
          font-weight: 400;
          color: #2C7A7B;
          margin: 0 0 10px;
          letter-spacing: -0.01em;
          line-height: 1.3;
          transition: color 0.3s ease;
        }

        .rel-item:hover .rel-name {
          color: #2C7A7B;
        }

        .rel-desc {
          font-family: 'Onest', sans-serif;
          font-size: 0.85rem;
          color: #A0AEC0;
          line-height: 1.6;
          margin: 0;
        }

        /* CTA Button */
        .rel-cta {
          text-align: center;
          margin-top: 56px;
        }

        .rel-btn {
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

        .rel-btn:hover {
          background-color: #234E52;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(44, 122, 123, 0.35);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .rel-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .rel-section {
            padding: 40px 0 60px;
          }
          .rel-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .rel-name {
            font-size: 0.95rem;
          }
          .rel-desc {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
}
