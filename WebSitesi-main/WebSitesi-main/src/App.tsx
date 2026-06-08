import React, { useState, useRef } from 'react';
import Header from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import ContactSection from './components/ContactSection';
import AuthModal from './components/Modals/AuthModal';
import AdminPanel from './components/AdminPanel';
import { PortfolioItem } from './types';
import { AdminProvider, useAdmin } from './contexts/AdminContext';
import './App.css';

function AppContent() {
  const { isAdminLoggedIn } = useAdmin();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);

  // Refs for scrolling
  const heroRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (section: string) => {
    const refs = {
      hero: heroRef,
      portfolio: portfolioRef,
      services: servicesRef,
      contact: contactRef
    };

    const targetRef = refs[section as keyof typeof refs];
    if (targetRef?.current) {
      targetRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleViewPortfolio = () => {
    scrollToSection('portfolio');
  };

  const handleGetStarted = () => {
    scrollToSection('services');
  };

  const handleLogin = () => {
    setShowLoginModal(true);
  };

  const handleAdminClick = () => {
    setShowAdminModal(true);
  };

  const handleAdminLogin = () => {
    setShowAdminModal(false);
  };

  // Admin paneli açıksa normal sayfayı gösterme
  if (isAdminLoggedIn) {
    return <AdminPanel />;
  }

  const handleSelectPortfolio = (item: PortfolioItem) => {
    // Redirect to the actual menu page
    const menuUrls: { [key: string]: string } = {
      burger: '/katalog/burgerhouse/',
      pizza: '/katalog/pizzeria/',
      kebab: '/katalog/kebapevi/'
    };
    
    if (item.type && menuUrls[item.type]) {
      window.open(menuUrls[item.type], '_blank');
    }
  };

  return (
    <div className="App">
      {/* Header */}
      <Header 
        onLogin={handleLogin}
        onSignup={handleLogin}
        onScrollToSection={scrollToSection}
        onAdminClick={handleAdminClick}
      />

      {/* Hero Section */}
      <div id="hero" ref={heroRef}>
        <HeroSection 
          onViewPortfolio={handleViewPortfolio}
          onGetStarted={handleGetStarted}
        />
      </div>

      {/* Portfolio Section */}
      <div id="portfolio" ref={portfolioRef}>
        <PortfolioSection 
          onSelectPortfolio={handleSelectPortfolio}
        />
      </div>

      {/* Services Section */}
      <div id="services" ref={servicesRef}>
        <ServicesSection />
      </div>

      {/* Contact Section */}
      <div id="contact" ref={contactRef}>
        <ContactSection />
      </div>

      {/* Customer Login Modal */}
      <AuthModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        authType="customer"
      />

      {/* Admin Login Modal */}
      <AuthModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        authType="admin"
        onAdminLogin={handleAdminLogin}
      />

      {/* Footer */}
      <footer className="bg-gray-900/80 backdrop-blur-md py-12 mt-32">
        <div className="container">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="gradient-text">QR Menü</span> Tasarım Platform
            </h3>
            <p className="text-white/60 mb-6">
              Restoranınızın dijital dönüşümü için güvenilir çözüm ortağınız
            </p>
            <div className="flex justify-center gap-6">
              <button 
                onClick={() => alert('Gizlilik Politikası sayfası')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              >
                Gizlilik Politikası
              </button>
              <button 
                onClick={() => alert('Kullanım Şartları sayfası')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              >
                Kullanım Şartları
              </button>
              <button 
                onClick={() => alert('İletişim sayfası')}
                className="text-white/60 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              >
                İletişim
              </button>
            </div>
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-white/40">
                © 2025 YuTa Restaurant. Tüm hakları saklıdır.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Auth Modals */}
      <AuthModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        authType="customer"
      />
      <AuthModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        authType="admin"
        onAdminLogin={handleAdminLogin}
      />
    </div>
  );
}

function App() {
  return (
    <AdminProvider>
      <AppContent />
    </AdminProvider>
  );
}

export default App;