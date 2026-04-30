import HeroTitle from './hero/HeroTitle';
import HeroMedia from './hero/HeroMedia';

export default function Hero() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, rgba(253,235,241,0.4) 0%, rgba(255,255,255,1) 40%, rgba(255,248,235,0.4) 100%)',
      overflow: 'hidden'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <HeroTitle />
        <HeroMedia />
      </div>
    </section>
  );
}
