import HeroTitle from './hero/HeroTitle';
import HeroMedia from './hero/HeroMedia';

export default function Hero() {
  return (
    <section style={{ overflow: 'hidden', paddingTop: '180px', paddingBottom: '20px' }}>
      <div className="hero-container">
        <div className="hero-text">
          <HeroTitle />
        </div>
        <div className="hero-media">
          <HeroMedia />
        </div>
      </div>

      <style>{`
        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }
        .hero-text { flex: 1 1 500px; }
        .hero-media { flex: 1 1 300px; display: flex; justify-content: center; }

        @media (max-width: 768px) {
          section {
            padding-top: 110px !important;
            padding-bottom: 20px !important;
          }
          .hero-container {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
          .hero-text {
            flex: unset;
            width: 100%;
            text-align: left;
          }
          .hero-media {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
