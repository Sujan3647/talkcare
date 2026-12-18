import Header from '../Header';
import Footer from '../Footer';

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="page">
      <Header />
      <main className="tc" id="main">{children}</main>
      <Footer />
    </div>
  );
}
