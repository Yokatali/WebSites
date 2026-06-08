import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  Star,
  Users,
  ChefHat,
  QrCode,
  TrendingUp,
  Zap,
  Play
} from 'lucide-react';

interface HeroSectionProps {
  onViewPortfolio: () => void;
  onGetStarted: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onViewPortfolio, onGetStarted }) => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-pattern">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <QrCode className="absolute top-1/4 left-1/4 w-8 h-8 text-purple-400/30 animate-float" style={{ animationDelay: '0.5s' }} />
        <ChefHat className="absolute top-1/3 right-1/3 w-6 h-6 text-pink-400/30 animate-float" style={{ animationDelay: '1.5s' }} />
        <Star className="absolute bottom-1/4 right-1/4 w-5 h-5 text-blue-400/30 animate-sparkle" />
        <Sparkles className="absolute top-1/2 left-1/6 w-7 h-7 text-yellow-400/30 animate-sparkle" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container relative z-10">
        <div className="text-center max-w-6xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 glass px-8 py-4 rounded-full mb-8 animate-glow"
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-white/90 font-medium">🚀 Yeni Platform - Beta Aşamasında</span>
            </div>
            <Zap className="w-5 h-5 text-yellow-400 animate-sparkle" />
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
              <span className="gradient-text">QR Menü</span><br />
              <span className="text-white">Tasarım</span>{' '}
              <span className="gradient-text-secondary">Studio</span><br />
              <span className="gradient-text-accent animate-pulse">Yuta Restaurant</span>
            </h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex items-center justify-center gap-2 mb-8"
            >
              <div className="flex items-center gap-1">
                <Star className="w-6 h-6 text-gray-400" />
                <Star className="w-6 h-6 text-gray-400" />
                <Star className="w-6 h-6 text-gray-400" />
                <Star className="w-6 h-6 text-gray-400" />
                <Star className="w-6 h-6 text-gray-400" />
              </div>
              <span className="text-white/80 ml-3 font-medium">Henüz değerlendirme yok</span>
            </motion.div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-xl md:text-2xl text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Yeni kurulan QR menü tasarım platformumuz ile restoranınız için 
            <span className="gradient-text font-bold"> özel dijital menüler</span> oluşturun.
            <br />
            <span className="text-white/60">� Beta sürümünde • 📱 İlk kullanıcılarımızı bekliyoruz • ⚡ Özel fırsat</span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16"
          >
            <motion.button
              onClick={onViewPortfolio}
              className="btn-primary text-lg px-10 py-5 animate-glow"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <QrCode className="w-6 h-6" />
              Menü Kataloğunu Keşfet
              <ArrowRight className="w-6 h-6" />
            </motion.button>
            
            <motion.button
              onClick={onGetStarted}
              className="btn-ghost text-lg px-10 py-5 group"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play className="w-6 h-6 group-hover:text-green-400 transition-colors" />
              Nasıl Çalışır?
            </motion.button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { icon: Users, number: '0', label: 'Kayıtlı Kullanıcı', color: 'text-blue-400' },
              { icon: ChefHat, number: '0', label: 'Partner Restoran', color: 'text-purple-400' },
              { icon: QrCode, number: '0', label: 'Aktif QR Menü', color: 'text-pink-400' },
              { icon: TrendingUp, number: 'Beta', label: 'Yeni Platform', color: 'text-green-400' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-strong p-8 rounded-3xl text-center group cursor-pointer"
              >
                <stat.icon className={`w-10 h-10 ${stat.color} mx-auto mb-4 group-hover:scale-110 transition-transform animate-float`} style={{ animationDelay: `${index * 0.5}s` }} />
                <div className="text-3xl font-black text-white mb-2 group-hover:scale-110 transition-transform">{stat.number}</div>
                <div className="text-white/60 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-16 text-center"
          >
            <p className="text-white/60 mb-4">✨ Ücretsiz demo için hemen başlayın</p>
            <div className="flex items-center justify-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-white/80 text-sm">Kurulum: 5 dakika</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <span className="text-white/80 text-sm">7/24 Destek</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <span className="text-white/80 text-sm">Para İadesi Garantisi</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/50 to-transparent"></div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
          >
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
