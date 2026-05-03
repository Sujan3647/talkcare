'use client';
import React, { useEffect, useRef, useState } from 'react';

const stats = [
  { 
    prefix: '', number: '100', suffix: '%', 
    label: 'Confidentiality', 
    desc: 'Your privacy is our absolute priority. Every session and piece of data is fully encrypted and secure.' 
  },
  { 
    prefix: '', number: '24', suffix: '/7', 
    label: 'Accessibility', 
    desc: 'Mental health support should never sleep. Access resources and book sessions around the clock.' 
  },
  { 
    prefix: '', number: '15', suffix: '+', 
    label: 'Specializations', 
    desc: 'From CBT to relationship counseling, we cover a wide spectrum of mental health needs.' 
  },
  { 
    prefix: '1', number: 'on', suffix: '1', 
    label: 'Personalized Care', 
    desc: 'No cookie-cutter solutions. We tailor every treatment plan to your unique journey and goals.' 
  },
  { 
    prefix: '', number: '0', suffix: '', 
    label: 'Judgment', 
    desc: 'A safe, inclusive space where you can truly be yourself without fear of stigma or criticism.' 
  },
];

function AnimatedNumber({ stat }: { stat: typeof stats[0] }) {
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    
    // If it's not a standard number (like "on" in 1-on-1), don't animate it like a counter
    const numericTarget = parseInt(stat.number);
    if (isNaN(numericTarget)) {
      setDisplay(stat.number);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const steps = 40;
          const increment = numericTarget / steps;
          let current = 0;
          let step = 0;
          const timer = setInterval(() => {
            step++;
            current += increment;
            if (step >= steps) {
              clearInterval(timer);
              setDisplay(numericTarget.toString());
            } else {
              setDisplay(Math.floor(current).toString());
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [stat.number]);

  return (
    <div ref={ref} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center' }}>
      {stat.prefix && <span style={{ fontSize: '0.6em', marginRight: '4px' }}>{stat.prefix}</span>}
      {display}
      {stat.suffix && <span style={{ fontSize: '0.6em', marginLeft: '2px' }}>{stat.suffix}</span>}
    </div>
  );
}

export default function Counter() {
  return (
    <section style={{
      padding: '100px 0',
      background: '#0B1117', // Very dark, premium theme
      position: 'relative',
      overflow: 'hidden',
      perspective: '1000px', // Enable 3D space
    }}>
      {/* 3D Floating Orbs / Gradients */}
      <div style={{
        position: 'absolute',
        top: '-10%', left: '-5%',
        width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(44,122,123,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%', right: '-5%',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(67,97,238,0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <p style={{
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase' as const,
            color: '#4FD1C5', // Brighter teal for dark bg
            WebkitTextFillColor: '#4FD1C5',
            marginBottom: '16px',
            position: 'relative',
            display: 'inline-block',
          }}>
            Our Promise
          </p>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontStyle: 'italic',
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            fontWeight: 400,
            color: '#FFFFFF',
            WebkitTextFillColor: '#FFFFFF',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            margin: 0,
            textShadow: '0 10px 30px rgba(0,0,0,0.5)',
          }}>The Impact <span style={{ color: '#4FD1C5', WebkitTextFillColor: '#4FD1C5' }}>We Strive For</span></h2>
          <p style={{
            fontFamily: "'Onest', sans-serif",
            fontSize: '0.95rem',
            color: '#A0AEC0',
            WebkitTextFillColor: '#A0AEC0',
            lineHeight: 1.6,
            maxWidth: '500px',
            margin: '20px auto 0',
          }}>We are just beginning our journey, but our commitment to honest, accessible, and high-quality care is unwavering.</p>
        </div>

        {/* 3D Animated Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '24px',
        }} className="counter-grid-resp">
          {stats.map((stat, i) => (
            <div key={i} className="counter-card-3d">
              <div className="counter-card-inner">
                {/* Number */}
                <div style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: 'clamp(2.5rem, 4vw, 3.2rem)',
                  fontWeight: 400,
                  color: '#FFFFFF',
                  WebkitTextFillColor: '#FFFFFF',
                  lineHeight: 1,
                  marginBottom: '16px',
                  textShadow: '0 4px 15px rgba(79, 209, 197, 0.4)',
                }}>
                  <AnimatedNumber stat={stat} />
                </div>
                {/* Label */}
                <h3 style={{
                  fontFamily: "'Onest', sans-serif",
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: '#4FD1C5',
                  WebkitTextFillColor: '#4FD1C5',
                  margin: '0 0 10px',
                  lineHeight: 1.3,
                  letterSpacing: '0.02em',
                }}>{stat.label}</h3>
                {/* Desc */}
                <p style={{
                  fontFamily: "'Onest', sans-serif",
                  fontSize: '0.8rem',
                  color: '#A0AEC0',
                  WebkitTextFillColor: '#A0AEC0',
                  lineHeight: 1.6,
                  margin: 0,
                }}>{stat.desc}</p>
                
                {/* 3D Glow Effect */}
                <div className="counter-glow" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        /* 3D Card Styles */
        .counter-card-3d {
          perspective: 1000px;
          transform-style: preserve-3d;
        }

        .counter-card-inner {
          position: relative;
          text-align: center;
          padding: 40px 20px;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), border-color 0.5s ease;
          transform-style: preserve-3d;
          overflow: hidden;
          height: 100%;
        }

        /* 3D Hover Transformation */
        .counter-card-3d:hover .counter-card-inner {
          transform: translateY(-10px) rotateX(5deg) rotateY(-5deg);
          border-color: rgba(79, 209, 197, 0.3);
          box-shadow: 
            20px 20px 40px rgba(0, 0, 0, 0.4),
            -5px -5px 20px rgba(255, 255, 255, 0.02);
        }

        /* The moving glow inside the card */
        .counter-glow {
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            to right,
            rgba(255,255,255,0) 0%,
            rgba(255,255,255,0.05) 50%,
            rgba(255,255,255,0) 100%
          );
          transform: skewX(-20deg);
          transition: all 0.7s ease;
        }

        .counter-card-3d:hover .counter-glow {
          left: 200%;
          transition: all 0.7s ease;
        }

        /* Make content pop out in 3D space */
        .counter-card-inner > * {
          transform: translateZ(30px);
          transition: transform 0.5s ease;
        }
        
        .counter-card-3d:hover .counter-card-inner > * {
          transform: translateZ(50px);
        }

        /* Responsive Grid */
        @media (max-width: 1024px) {
          .counter-grid-resp {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 20px !important;
          }
        }
        @media (max-width: 768px) {
          .counter-grid-resp {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .counter-grid-resp {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
