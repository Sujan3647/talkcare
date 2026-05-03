
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Impact from '../components/Impact';
import Features from '../components/Features';
import Solutions from '../components/Solutions';
import CyberSolutions from '../components/CyberSolutions';
import RelationshipSolutions from '../components/RelationshipSolutions';
import TherapySolutions from '../components/TherapySolutions';
import CareerSolutions from '../components/CareerSolutions';
import LifeSolutions from '../components/LifeSolutions';
import AdolescentSolutions from '../components/AdolescentSolutions';
import ParentSolutions from '../components/ParentSolutions';
import FamilySolutions from '../components/FamilySolutions';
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
      <RelationshipSolutions />
      <TherapySolutions />
      <CareerSolutions />
      <LifeSolutions />
      <AdolescentSolutions />
      <ParentSolutions />
      <FamilySolutions />
      <CTA />
      <Blog />
      <Footer />
    </div>
  );
}
