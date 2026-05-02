import HeroTitle from './hero/HeroTitle';
import HeroMedia from './hero/HeroMedia';

export default function Hero() {
  return (
    <section style={{
      overflow: 'hidden',
      paddingTop: '180px',
      paddingBottom: '20px'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '40px'
      }}>
        <div style={{ flex: '1 1 500px' }}>
          <HeroTitle />
        </div>
        <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
          <HeroMedia />
        </div>
      </div>
    </section>
  );
}
