import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Menu, Phone, MapPin, Clock, Star, ChefHat, Users, Eye, Download, Heart } from 'lucide-react';
import QRCode from 'qrcode';
import './App.css';

interface MenuDesign {
  id: number;
  name: string;
  style: string;
  description: string;
  features: string[];
  preview: string;
  category: string;
  popular: boolean;
}

const App: React.FC = () => {
  const [showQR, setShowQR] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');

  const menuDesigns: MenuDesign[] = [
    {
      id: 1,
      name: 'Modern Minimalist',
      style: 'Temiz & Şık',
      description: 'Modern çizgiler, temiz tipografi ve minimalist yaklaşım',
      features: ['QR Kod Destekli', 'Responsive Tasarım', 'Temiz Düzen'],
      preview: '🎨',
      category: 'Modern',
      popular: true
    },
    {
      id: 2,
      name: 'Vintage Klasik',
      style: 'Nostaljik & Zarif',
      description: 'Geleneksel tarzda, vintage dokularla süslenmiş tasarım',
      features: ['El Çizimi Görünüm', 'Klasik Tipografi', 'Sıcak Renkler'],
      preview: '📜',
      category: 'Klasik',
      popular: false
    },
    {
      id: 3,
      name: 'Lüks Premium',
      style: 'Prestijli & Şık',
      description: 'Yüksek kaliteli materyaller ve premium görünüm',
      features: ['Altın Yaldız Efekti', 'Premium Kağıt', 'Özel Tipografi'],
      preview: '👑',
      category: 'Premium',
      popular: true
    },
    {
      id: 4,
      name: 'Eğlenceli Renkli',
      style: 'Canlı & Dinamik',
      description: 'Genç ve dinamik mekanlara uygun renkli tasarım',
      features: ['Canlı Renkler', 'İllüstrasyon', 'Interactive Elements'],
      preview: '🌈',
      category: 'Modern',
      popular: false
    },
    {
      id: 5,
      name: 'Organik Doğal',
      style: 'Doğal & Sürdürülebilir',
      description: 'Çevre dostu, organik materyallerle tasarlanmış',
      features: ['Kraft Kağıt', 'Doğal Renkler', 'Eco-Friendly'],
      preview: '🌿',
      category: 'Organik',
      popular: true
    },
    {
      id: 6,
      name: 'Digital Interactive',
      style: 'Teknolojik & İnteraktif',
      description: 'Tamamen dijital, interaktif özelliklerle dolu',
      features: ['Tablet Uyumlu', 'Animasyonlu', '360° Ürün Görüntüleme'],
      preview: '📱',
      category: 'Digital',
      popular: false
    }
  ];

  const categories = ['Tümü', 'Modern', 'Klasik', 'Premium', 'Organik', 'Digital'];

  const filteredDesigns = selectedCategory === 'Tümü' 
    ? menuDesigns 
    : menuDesigns.filter(design => design.category === selectedCategory);

  useEffect(() => {
    const generateQR = async () => {
      try {
        const url = await QRCode.toDataURL('tel:+905551234567', {
          width: 200,
          margin: 2,
          color: {
            dark: '#EA580C',
            light: '#FFFFFF'
          }
        });
        setQrDataUrl(url);
      } catch (err) {
        console.error('QR kod oluşturma hatası:', err);
      }
    };
    generateQR();
  }, []);

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <nav className="navbar">
          <motion.div 
            className="logo"
            whileHover={{ scale: 1.05 }}
          >
            <ChefHat className="logo-icon" />
            <span>YuTa Restaurant</span>
          </motion.div>
          
          <div className="nav-links">
            {['home', 'about', 'designs', 'contact'].map((section) => (
              <motion.button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                {section === 'home' && 'Ana Sayfa'}
                {section === 'about' && 'Hakkımızda'}
                {section === 'designs' && 'Menü Katalogu'}
                {section === 'contact' && 'İletişim'}
              </motion.button>
            ))}
          </div>

          <motion.button
            className="qr-btn"
            onClick={() => setShowQR(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <QrCode size={20} />
            İletişim QR
          </motion.button>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-title"
          >
            YuTa Restaurant <br />
            <span className="highlight">Personel Portalı</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-description"
          >
            YuTa Restaurant personeli için özel tasarlanmış portal. 
            Menü tasarımları, işletme bilgileri ve personel kaynaklarına 
            kolayca erişim sağlayın.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-buttons"
          >
            <button 
              className="btn-primary"
              onClick={() => scrollToSection('designs')}
            >
              <Menu size={20} />
              Menü Katalogu
            </button>
            <button 
              className="btn-secondary"
              onClick={() => scrollToSection('contact')}
            >
              <Phone size={20} />
              Yönetim İletişim
            </button>
          </motion.div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <ChefHat size={24} />
            <div>
              <span className="stat-number">25+</span>
              <span className="stat-label">Personel Üyesi</span>
            </div>
          </div>
          <div className="stat">
            <Users size={24} />
            <div>
              <span className="stat-number">500+</span>
              <span className="stat-label">Günlük Müşteri</span>
            </div>
          </div>
          <div className="stat">
            <Star size={24} />
            <div>
              <span className="stat-number">4.8</span>
              <span className="stat-label">Müşteri Puanı</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2>YuTa Restaurant Hakkında</h2>
            <p>Kaliteli hizmet ve lezzetli yemeklerle müşterilerimize hizmet veriyoruz</p>
          </motion.div>

          <div className="about-content">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="about-text"
            >
              <h3>YuTa Restaurant</h3>
              <p>
                YuTa Restaurant olarak, 2015 yılından beri müşterilerimize 
                kaliteli hizmet ve lezzetli yemekler sunuyoruz. Deneyimli 
                şef kadromuz ve sıcak atmosferimizle unutulmaz bir yemek 
                deneyimi yaşatmayı hedefliyoruz. Personelimiz için özel 
                eğitim programları ve gelişim fırsatları sağlıyoruz.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="features-grid"
            >
              <div className="feature-card">
                <div className="feature-icon">👨‍�</div>
                <h4>Deneyimli Şefler</h4>
                <p>15+ yıl deneyimli uzman şef kadrosu</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🍽️</div>
                <h4>Kaliteli Malzemeler</h4>
                <p>Günlük taze ve kaliteli malzemeler</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">⭐</div>
                <h4>Müşteri Memnuniyeti</h4>
                <p>4.8/5 müşteri memnuniyet oranı</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🏆</div>
                <h4>Ödüllü Restoran</h4>
                <p>2023 En İyi Restoran ödülü</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Catalog Section */}
      <section id="designs" className="designs">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2>Menü Tasarım Katalogu</h2>
            <p>İşletmenize en uygun tasarım stilini seçin</p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="category-filter"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Design Grid */}
          <div className="designs-grid">
            {filteredDesigns.map((design, index) => (
              <motion.div
                key={design.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="design-card"
              >
                {design.popular && (
                  <div className="popular-badge">
                    <Heart size={14} />
                    Popüler
                  </div>
                )}
                
                <div className="design-preview">{design.preview}</div>
                
                <div className="design-info">
                  <h3>{design.name}</h3>
                  <p className="design-style">{design.style}</p>
                  <p className="design-description">{design.description}</p>
                  
                  <div className="design-features">
                    {design.features.map((feature, idx) => (
                      <span key={idx} className="feature-tag">{feature}</span>
                    ))}
                  </div>
                  
                  <div className="design-actions">
                    <button className="btn-preview">
                      <Eye size={16} />
                      Önizle
                    </button>
                    <button className="btn-select">
                      <Download size={16} />
                      Bu Tasarımı Seç
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="catalog-cta"
          >
            <h3>Aradığınız Tasarımı Bulamadınız mı?</h3>
            <p>Size özel tasarım yapabiliriz! Hemen iletişime geçin.</p>
            <button 
              className="btn-primary"
              onClick={() => scrollToSection('contact')}
            >
              <Phone size={20} />
              Özel Tasarım Talebi
            </button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-header"
          >
            <h2>YuTa Restaurant İletişim</h2>
            <p>Rezervasyon ve bilgi için bizimle iletişime geçin</p>
          </motion.div>

          <div className="contact-content">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="contact-info"
            >
              <div className="contact-item">
                <Phone className="contact-icon" />
                <div>
                  <h4>Telefon</h4>
                  <p>+90 (555) 123 45 67</p>
                </div>
              </div>
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <div>
                  <h4>Adres</h4>
                  <p>Kızılay Mah. Atatürk Blv. No:123, Çankaya/Ankara</p>
                </div>
              </div>
              <div className="contact-item">
                <Clock className="contact-icon" />
                <div>
                  <h4>Çalışma Saatleri</h4>
                  <p>Her gün: 11:00 - 23:00</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="contact-actions"
            >
              <button className="btn-primary">
                <Phone size={20} />
                Rezervasyon
              </button>
              <button 
                className="btn-secondary"
                onClick={() => setShowQR(true)}
              >
                <QrCode size={20} />
                QR ile Ara
              </button>
              <div className="contact-note">
                <p>
                  <strong>Personel Bilgilendirmesi:</strong><br />
                  Çalışma saatleri, vardiya bilgileri ve özel duyurular için 
                  yönetimle iletişime geçiniz.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* QR Modal */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setShowQR(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="qr-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>YuTa Restaurant QR</h3>
              {qrDataUrl && <img src={qrDataUrl} alt="QR Code" className="qr-image" />}
              <p>Bu QR kodu tarayarak YuTa Restaurant'ı arayabilirsiniz</p>
              <button 
                className="close-btn"
                onClick={() => setShowQR(false)}
              >
                Kapat
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
