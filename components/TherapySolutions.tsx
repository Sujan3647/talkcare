import React from 'react';
import Link from 'next/link';

const therapyServices = [
  {
    title: "ADHD",
    desc: "Struggling to focus or sit still? We help you manage ADHD so you can feel calm, organised, and in control.",
    image: "/servicephoto/adhd.png",
  },
  {
    title: "Anger Issues",
    desc: "Getting angry too often or too quickly? We help you understand your anger and find better ways to handle it.",
    image: "/servicephoto/angerissue.png",
  },
  {
    title: "Bipolar Disorder",
    desc: "Feeling very high one day and very low the next? We are here to help you find balance and feel more stable.",
    image: "/servicephoto/biplordisorder.png",
  },
  {
    title: "OCD",
    desc: "Stuck in repeated thoughts or habits you can't stop? We help you break free and feel more at ease every day.",
    image: "/servicephoto/ocd.png",
  },
];

export default function TherapySolutions() {
  return (
    <section className="therapy-section">
      <div className="therapy-container">
        {/* Header */}
        <div className="therapy-header">
          <p className="therapy-label">Therapy Counselling</p>
          <h2 className="therapy-title">
            Get the right help for your <span>mind</span>
          </h2>
          <p className="therapy-subtitle">
            We offer simple, caring support for mental health conditions — helping you feel better and live a healthier life.
          </p>
        </div>

        {/* Grid */}
        <div className="therapy-grid">
          {therapyServices.map((service, index) => (
            <div key={index} className="therapy-item">
              <div className="therapy-img-wrap">
                <img
                  src={service.image}
                  alt={service.title}
                  className="therapy-img"
                />
              </div>
              <h3 className="therapy-name" style={{ color: '#1A202C', WebkitTextFillColor: '#1A202C', fontFamily: "'Onest', sans-serif", fontStyle: 'normal', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.01em' }}>{service.title}</h3>
              <p className="therapy-desc">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="therapy-cta">
          <Link href="/appointment?service=therapy-counselling" className="therapy-btn">
            Book Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        .therapy-section {
          padding: 0 0 90px;
          background: #FFFFFF;
        }

        .therapy-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .therapy-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .therapy-label {
          font-family: 'Onest', sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #2C7A7B;
          margin-bottom: 14px;
        }

        .therapy-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-style: italic;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 400;
          color: #1A202C;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin: 0 0 16px;
        }

        .therapy-title span {
          color: #2C7A7B;
        }

        .therapy-subtitle {
          font-family: 'Onest', sans-serif;
          font-size: 1rem;
          color: #718096;
          line-height: 1.6;
          max-width: 520px;
          margin: 0 auto;
        }

        /* Grid — 4 columns */
        .therapy-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 28px;
        }

        .therapy-item {
          text-align: center;
        }

        .therapy-img-wrap {
          width: 100%;
          min-height: 160px;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 22px;
          background: #F7FAFC;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .therapy-img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .therapy-item:hover .therapy-img {
          transform: scale(1.05);
        }

        .therapy-desc {
          font-family: 'Onest', sans-serif;
          font-size: 0.85rem;
          color: #A0AEC0;
          line-height: 1.6;
          margin: 0;
        }

        /* CTA Button */
        .therapy-cta {
          text-align: center;
          margin-top: 24px;
        }

        .therapy-btn {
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

        .therapy-btn:hover {
          background-color: #234E52;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(44, 122, 123, 0.35);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .therapy-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .therapy-section {
            padding: 40px 0 60px;
          }
          .therapy-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .therapy-desc {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
}
