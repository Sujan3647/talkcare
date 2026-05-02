
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Impact from '../components/Impact';
import Features from '../components/Features';
import Solutions from '../components/Solutions';
import CyberSolutions from '../components/CyberSolutions';
import Service from '../components/Service';
import Counter from '../components/Counter';
import CaseStudies from '../components/CaseStudies';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Blog from '../components/Blog';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="page">
      <Header />
      <Hero />
      <About />
      <Impact />
      <Features />
      <Solutions />
      <CyberSolutions />
      <Service />
      <Counter />
      <CaseStudies />
      <Testimonials />
      <CTA />
      <Blog />
      <Footer />
    </div>
  );
}
