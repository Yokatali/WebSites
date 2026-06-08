import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LogIn, QrCode, Home, Menu, Info, Shield, Mail } from 'lucide-react';

interface HeaderProps {
  onLogin: () => void;
  onSignup: () => void;
  onScrollToSection: (section: string) => void;
  onAdminClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogin, onSignup, onScrollToSection, onAdminClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Aktif section'ı belirle
      const sections = ['hero', 'portfolio', 'services', 'contact'];
      const scrollPosition = window.scrollY + 100; // Header yüksekliği için offset

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Ana Sayfa', icon: Home, section: 'hero' },
    { label: 'Menüler', icon: Menu, section: 'portfolio' },
    { label: 'Hakkında', icon: Info, section: 'services' },
    { label: 'İletişim', icon: Mail, section: 'contact' }
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? `glass-strong border-b border-white/10 shadow-2xl ${
              activeSection === 'hero' ? 'bg-gradient-to-r from-purple-900/20 to-blue-900/20' :
              activeSection === 'portfolio' ? 'bg-gradient-to-r from-orange-900/20 to-red-900/20' :
              activeSection === 'services' ? 'bg-gradient-to-r from-green-900/20 to-teal-900/20' :
              'bg-black/20'
            }`
          : 'bg-transparent'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => onScrollToSection('hero')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">
                Yuta <span className="gradient-text">QR</span>
              </h1>
              <p className="text-xs text-white/60 -mt-1">Restaurant Studio</p>
            </div>
          </motion.div>

          {/* Navigation - Desktop & Mobile */}
          <nav className="flex items-center gap-2 md:gap-6">
            {navItems.map((item, index) => (
              <motion.button
                key={item.section}
                onClick={() => onScrollToSection(item.section)}
                className={`flex items-center gap-2 transition-all duration-300 px-3 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base font-medium ${
                  activeSection === item.section
                    ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-xl shadow-purple-500/25 backdrop-blur-md border border-white/20 scale-110'
                    : 'text-white/80 hover:text-white hover:bg-white/10 hover:backdrop-blur-md hover:shadow-lg hover:scale-105'
                }`}
                whileHover={{ scale: activeSection === item.section ? 1.1 : 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5 }}
              >
                <item.icon className={`w-4 h-4 md:w-5 md:h-5 ${
                  activeSection === item.section ? 'animate-pulse' : ''
                }`} />
                <span className={`${
                  activeSection === item.section 
                    ? 'inline font-bold' 
                    : 'hidden sm:inline'
                }`}>
                  {item.label}
                </span>
              </motion.button>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-2 md:gap-4">
            <motion.button
              onClick={onLogin}
              className="flex items-center gap-2 text-white/80 hover:text-white transition-all duration-300 px-3 md:px-5 py-2 md:py-3 rounded-full hover:bg-white/10 hover:shadow-lg text-sm md:text-base font-medium backdrop-blur-sm"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <LogIn className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Müşteri Girişi</span>
              <span className="sm:hidden">Müşteri</span>
            </motion.button>
            
            <motion.button
              onClick={onAdminClick}
              className="flex items-center gap-2 btn-primary px-3 md:px-5 py-2 md:py-3 text-sm md:text-base font-medium shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Shield className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Admin</span>
              <span className="sm:hidden">Admin</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
