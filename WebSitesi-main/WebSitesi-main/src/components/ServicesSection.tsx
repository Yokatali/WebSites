import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles,
  Plus,
  Coffee
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20"></div>
      <div className="absolute top-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-full mb-8">
            <Sparkles className="w-5 h-5 text-purple-400 animate-sparkle" />
            <span className="text-white/90 font-medium">Hizmetlerimiz</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-black mb-8 text-center">
            <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Kapsamlı Çözümler
            </span>
            <br />
            <span className="text-3xl md:text-5xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tek Platformda
            </span>
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            QR menü tasarımından analitiğe kadar ihtiyacınız olan her şey burada. 
            Yavaş yavaş genişleyen hizmet yelpazemiz ile restoranınızı dijital dünyaya taşıyoruz.
          </p>
        </motion.div>

        {/* Empty State - Services coming soon */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-strong p-16 rounded-3xl border border-white/10 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Plus className="w-12 h-12 text-white/60" />
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-4">
              Hizmetler Ekleniyor
            </h3>
            
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Restoranınız için özel çözümler geliştiriyoruz. Her geçen gün yeni özellikler ve hizmetlerle platformumuzu genişletiyoruz.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="glass p-6 rounded-xl border border-white/5">
                <Coffee className="w-8 h-8 text-purple-400 mb-4 mx-auto" />
                <h4 className="text-lg font-semibold text-white mb-2">QR Menü</h4>
                <p className="text-sm text-white/60">Dijital menü tasarımları</p>
              </div>
              
              <div className="glass p-6 rounded-xl border border-white/5">
                <Sparkles className="w-8 h-8 text-blue-400 mb-4 mx-auto" />
                <h4 className="text-lg font-semibold text-white mb-2">Analitik</h4>
                <p className="text-sm text-white/60">Müşteri davranış analizi</p>
              </div>
              
              <div className="glass p-6 rounded-xl border border-white/5">
                <Plus className="w-8 h-8 text-pink-400 mb-4 mx-auto" />
                <h4 className="text-lg font-semibold text-white mb-2">Yakında</h4>
                <p className="text-sm text-white/60">Daha fazla özellik</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Beta Information */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center mt-20"
        >
          <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white/80 font-medium">Beta Sürümde - Sürekli Geliştiriliyor</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
