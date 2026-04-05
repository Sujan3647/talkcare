import Logo from './header/Logo';
import Navigation from './header/Navigation';
import HeaderButtons from './header/HeaderButtons';

export default function Header() {
  return (
    <section className="header">
      <div className="header-content-wrap">
        <div data-animation="default" data-collapse="medium" data-duration="400" data-easing="ease" data-easing2="ease" role="banner" className="navbar w-nav">
          <div className="container-fluid w-container">
            <div className="site-navigation">
              <Logo />
              <Navigation />
              <HeaderButtons />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
