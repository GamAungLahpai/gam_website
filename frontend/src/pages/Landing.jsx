import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Footer from '../components/Footer.jsx';

export default function Landing() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
