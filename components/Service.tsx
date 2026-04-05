import ServiceTitle from './service/ServiceTitle';
import ServiceSlider from './service/ServiceSlider';

export default function Service() {
  return (
    <section className="service-section section-padding">
      <div className="w-layout-blockcontainer container-fluid w-container">
        <div className="service-section-wrap">
          <ServiceTitle />
          <ServiceSlider />
        </div>
      </div>
    </section>
  );
}
