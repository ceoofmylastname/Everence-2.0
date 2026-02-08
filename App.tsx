
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import HorizontalHero from './components/HorizontalHero';
import ServicesSection from './components/ServicesSection';
import TrustSection from './components/TrustSection';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import Lenis from 'lenis';

const App: React.FC = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-[#1A4D3E] selection:text-white">
      <Navbar />
      <main>
        <HorizontalHero />
        <ServicesSection />
        <TrustSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
