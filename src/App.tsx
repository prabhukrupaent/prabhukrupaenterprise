import { useCallback, useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutMissionSection } from './components/AboutMissionSection';
import { FleetSection } from './components/FleetSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedService, setPreselectedService] = useState(
    'Heavy Cranes & Lifting Machinery'
  );

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceLabel: string) => {
      setPreselectedService(serviceLabel);
      scrollToContact();
    },
    [scrollToContact]
  );

  return (
    <ErrorBoundary>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
          <Navbar onRequestQuote={scrollToContact} />
          <main className="flex-1">
            <HeroSection onRequestQuote={scrollToContact} />
            <AboutMissionSection />
            <FleetSection onSelectServiceForQuote={handleSelectServiceForQuote} />
            <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
            <ContactSection preselectedService={preselectedService} />
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </ErrorBoundary>
  );
}
