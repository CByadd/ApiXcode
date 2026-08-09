import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BentoServices } from './components/BentoServices';
import { TechStackMarquee } from './components/TechStackMarquee';
import { ValueBento } from './components/ValueBento';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ProcessTimeline } from './components/ProcessTimeline';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { Toast } from './components/Toast';

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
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

  const handleOpenContactModal = () => setIsContactModalOpen(true);
  const handleCloseContactModal = () => setIsContactModalOpen(false);
  const handleShowToast = (msg: string) => setToastMessage(msg);
  const handleCloseToast = () => setToastMessage(null);

  return (
    <div className="min-h-screen bg-[#F8FAFB] text-[#0F172A] flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-700">
      {/* Navigation Header */}
      <Navbar onOpenContactModal={handleOpenContactModal} />

      {/* Main Content */}
      <main className="flex-grow">
        <HeroSection onOpenContactModal={handleOpenContactModal} />
        <BentoServices onOpenContactModal={handleOpenContactModal} />
        <TechStackMarquee />
        <ValueBento />
        <ProjectsShowcase onOpenContactModal={handleOpenContactModal} />
        <ProcessTimeline />
        <TestimonialsCarousel />
        <CTASection onOpenContactModal={handleOpenContactModal} onShowToast={handleShowToast} />
      </main>

      {/* Footer */}
      <Footer onOpenContactModal={handleOpenContactModal} />

      {/* Modals & Toasts */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={handleCloseContactModal}
        onShowToast={handleShowToast}
      />
      <Toast message={toastMessage} onClose={handleCloseToast} />
    </div>
  );
}
