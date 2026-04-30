import ServiceTitle from './service/ServiceTitle';
import ServiceSlider from './service/ServiceSlider';

export default function Service() {
  return (
    <section className="service-section section-padding">
      <div className="w-layout-blockcontainer container-fluid w-container">
        <div className="service-section-wrap">
          <ServiceTitle />
          <ServiceSlider />
          <div className="service-footnote" style={{ textAlign: 'center', marginTop: '40px', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>
            <p>These counselling are provided; every particular heading has their personal consultant.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
