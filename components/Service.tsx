import ServiceTitle from './service/ServiceTitle';
import ServiceSlider from './service/ServiceSlider';

export default function Service() {
  return (
    <section className="service-section section-padding pt-0">
      <div className="w-layout-blockcontainer container-fluid w-container">
        <div className="service-section-wrap">
          <ServiceTitle />
          <ServiceSlider />
          <div className="service-footnote" style={{ textAlign: 'center', marginTop: '40px', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>
            <p className="handwritten" style={{ fontSize: '1.6rem' }}>Our counselling services are provided; every particular heading has their personal consultant.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
