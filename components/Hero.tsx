import HeroTitle from './hero/HeroTitle';
import HeroMedia from './hero/HeroMedia';

export default function Hero() {
  return (
    <section data-w-id="2b3b6fa2-6b00-592a-6e98-2f521fe9ca4a" className="hero-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="hero-section-wrap">
          <HeroTitle />
        </div>
      </div>
      <div className="w-layout-blockcontainer container-fluid padding-zero w-container">
        <div className="hero-content-wrap">
          <HeroMedia />
        </div>
      </div>
    </section>
  );
}
