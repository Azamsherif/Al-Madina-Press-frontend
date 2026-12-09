import React, { useCallback, useState } from 'react';
import { ScrollProgressBar } from '../components/motion/MotionPrimitives';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { ClientsSection } from '../components/ClientsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { FloatingActions } from '../components/FloatingActions';
import { Toast } from '../components/Toast';

export function HomePage() {
  const [toast, setToast] = useState({ show: false, type: 'success', message: '' });

  const showToast = useCallback((type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3500);
  }, []);

  return (
    <div className="app-shell">
      <ScrollProgressBar />
      <Toast
        toast={toast}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
        <ClientsSection />
        <TestimonialsSection />
        <PortfolioSection onShowToast={showToast} />
        <ContactSection onShowToast={showToast} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
