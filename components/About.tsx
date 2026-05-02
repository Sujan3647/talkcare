import AboutTitle from './about/AboutTitle';
import AboutDetails from './about/AboutDetails';
import AboutImages from './about/AboutImages';

export default function About() {
  return (
    <section data-w-id="06d4a53a-70b1-6c52-04fb-23aea33e898f" className="about-section section-padding bg-light" style={{ paddingBottom: 0 }}>
      <div className="w-layout-blockcontainer container w-container">
        <div className="about-section-wrap">
          <AboutTitle />
          <div className="about-content-block">
            <div className="w-layout-grid about-section-grid">
              <AboutDetails />
              <AboutImages />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
