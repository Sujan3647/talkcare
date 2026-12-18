import React from 'react';
import Link from 'next/link';

const cyberServices = [
  {
    title: "Blackmailing",
    desc: "Expert guidance and emotional support for victims of online blackmail — helping you take back control.",
    image: "/servicephoto/cyber4.png",
  },
  {
    title: "Cyber Bullying",
    desc: "Professional counselling to overcome the impact of online bullying and rebuild your confidence.",
    image: "/servicephoto/cyber2.png",
  },

  {
    title: "Cyber Harassment",
    desc: "Safe, confidential sessions to address online harassment and reclaim your digital peace of mind.",
    image: "/servicephoto/cyber5.png",
  },
  {
    title: "Privacy Breach",
    desc: "Support for those affected by personal data, video, audio, or photo leaks — helping you heal and move forward.",
    image: "/servicephoto/dataleak.png",
  },
];

export default function CyberSolutions() {
  return (
    <section className="cyber-section">
      <div className="cyber-container">
        {/* Header */}
        <div className="cyber-header">
          <p className="cyber-label">Cyber Counselling</p>
          <h2 className="cyber-title">
            Stay safe in the <span>digital world</span>
          </h2>
          <p className="cyber-subtitle">
            Expert counselling to help you navigate online threats, digital abuse, and personal data breaches with confidence.
          </p>
        </div>

        {/* Grid */}
        <div className="cyber-grid">
          {cyberServices.map((service, index) => (
            <div key={index} className="cyber-item">
              <div className="cyber-img-wrap">
                <img
                  src={service.image}
                  alt={service.title}
                  className="cyber-img"
                />
              </div>
              <h3 className="cyber-name">{service.title}</h3>
              <p className="cyber-desc">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* Single Book Now button */}
        <div className="cyber-cta">
          <Link href="/appointment?service=cyber-counselling" className="cyber-btn">
            Book Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        .cyber-section {
          padding: 40px 0 90px;
          background: #FFFFFF;
        }

        .cyber-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .cyber-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .cyber-label {
          font-family: 'Onest', sans-serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #2C7A7B;
          margin-bottom: 14px;
        }

        .cyber-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-style: italic;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 400;
          color: #1A202C;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin: 0 0 16px;
        }

        .cyber-title span {
          color: #2C7A7B;
        }

        .cyber-subtitle {
          font-family: 'Onest', sans-serif;
          font-size: 1rem;
          color: #718096;
          line-height: 1.6;
          max-width: 520px;
          margin: 0 auto;
        }

        /* Grid — 4 columns to match Solutions section */
        .cyber-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 28px;
        }

        /* Each Item */
        .cyber-item {
          text-align: center;
        }

        .cyber-img-wrap {
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 22px;
          background: #F7FAFC;
        }

        .cyber-img {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .cyber-item:hover .cyber-img {
          transform: scale(1.05);
        }

        .cyber-name {
          font-family: 'Onest', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: #1A202C;
          margin: 0 0 8px;
          letter-spacing: -0.01em;
          transition: color 0.3s ease;
        }

        .cyber-item:hover .cyber-name {
          color: #2C7A7B;
        }

        .cyber-desc {
          font-family: 'Onest', sans-serif;
          font-size: 0.85rem;
          color: #A0AEC0;
          line-height: 1.6;
          margin: 0;
        }

        /* CTA Button */
        .cyber-cta {
          text-align: center;
          margin-top: 56px;
        }

        .cyber-btn {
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

        .cyber-btn:hover {
          background-color: #234E52;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(44, 122, 123, 0.35);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .cyber-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .cyber-section {
            padding: 70px 0 60px;
          }
          .cyber-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .cyber-name {
            font-size: 0.95rem;
          }
          .cyber-desc {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
}
