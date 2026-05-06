"use client";

export default function HeroMedia() {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
      <iframe 
        src="https://lottie.host/embed/bd841600-7f60-48b8-97cf-aeb68e8d592a/0I7CVPcopm.lottie" 
        className="hero-iframe"
        style={{ 
          width: '100%', 
          maxWidth: '400px', 
          height: '400px', 
          border: 'none',
          pointerEvents: 'none'
        }}
        title="Hero Mental Health Animation"
      ></iframe>

      <style>{`
        @media (max-width: 768px) {
          .hero-iframe {
            max-width: 140px !important;
            height: 140px !important;
          }
        }
      `}</style>
    </div>
  );
}
