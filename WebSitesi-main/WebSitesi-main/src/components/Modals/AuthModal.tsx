import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Lock, EyeOff, Eye, Shield, Mail, Phone, MapPin, Globe, CheckCircle } from 'lucide-react';
import { useAdmin } from '../../contexts/AdminContext';

interface FormData {
  email?: string;
  password?: string;
  username?: string;
}

interface AuthModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  authType?: 'customer' | 'admin' | 'contact';
  onAdminLogin?: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ 
  isOpen = false, 
  onClose, 
  authType = 'customer',
  onAdminLogin
}) => {
  const { loginAdmin } = useAdmin();
  const [formData, setFormData] = useState<FormData>({});
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setFormData({});
      setError('');
      setIsLoading(false);
      setShowPassword(false);
      setContactSent(false);
    }
  }, [isOpen]);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate loading for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    if (authType === 'admin') {
      // Admin login logic
      if (formData.username && formData.password) {
        const success = loginAdmin(formData.username, formData.password);
        if (success) {
          setIsLoading(false);
          if (onAdminLogin) onAdminLogin();
          if (onClose) onClose();
        } else {
          setIsLoading(false);
          setError('Kullanıcı adı veya şifre hatalı. Lütfen tekrar deneyin.');
        }
      } else {
        setIsLoading(false);
        setError('Lütfen tüm alanları doldurun.');
      }
    } else {
      // Customer login logic
      if (formData.email && formData.password) {
        console.log('Customer login:', formData);
        setIsLoading(false);
        if (onClose) onClose();
      } else {
        setIsLoading(false);
        setError('Lütfen tüm alanları doldurun.');
      }
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setContactSent(true);
    setIsLoading(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  // Contact Modal
  // Contact Modal - Mevcut kod aynı kalacak
  if (authType === 'contact') {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="relative w-full max-w-lg bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-3xl shadow-2xl border border-blue-200/30"
          >
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg"
                >
                  <Mail className="w-10 h-10 text-white" />
                </motion.div>
                
                <h2 className="text-3xl font-bold text-gray-800 mb-3">
                  İletişim Bilgileri
                </h2>
                <p className="text-gray-600">
                  Bizimle iletişime geçin, size yardımcı olalım
                </p>
              </div>

              {!contactSent ? (
                <>
                  {/* Contact Information */}
                  <div className="space-y-6 mb-8">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="flex items-center gap-4 p-4 bg-white/70 rounded-2xl border border-blue-100"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Email</h3>
                        <p className="text-blue-600 font-medium">info@yutastudio.com</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-center gap-4 p-4 bg-white/70 rounded-2xl border border-purple-100"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Telefon</h3>
                        <p className="text-purple-600 font-medium">+90 555 123 4567</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-center gap-4 p-4 bg-white/70 rounded-2xl border border-green-100"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                        <Globe className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Website</h3>
                        <p className="text-green-600 font-medium">www.yutastudio.com</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      className="flex items-center gap-4 p-4 bg-white/70 rounded-2xl border border-orange-100"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Adres</h3>
                        <p className="text-orange-600 font-medium">İstanbul, Türkiye</p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Quick Contact Form */}
                  <motion.form 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    onSubmit={handleContactSubmit}
                    className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200/50"
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                      Hızlı İletişim Formu
                    </h3>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Adınız Soyadınız"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                      <input
                        type="email"
                        placeholder="Email Adresiniz"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                      <textarea
                        placeholder="Mesajınız..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        required
                      />
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                      >
                        {isLoading ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                            />
                            Gönderiliyor...
                          </>
                        ) : (
                          <>
                            <Mail className="w-5 h-5" />
                            Mesaj Gönder
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.form>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Mesajınız Alındı!</h3>
                  <p className="text-gray-600">En kısa sürede size dönüş yapacağız.</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // Ana Login Modal - Admin ve Customer için
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className={`relative w-full max-w-md ${
            authType === 'admin' 
              ? 'bg-gradient-to-br from-slate-900 to-slate-800' 
              : 'bg-gradient-to-br from-white to-blue-50'
          } rounded-2xl shadow-2xl border ${
            authType === 'admin' 
              ? 'border-red-500/20' 
              : 'border-blue-200'
          }`}
        >
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className={`absolute top-4 right-4 p-2 rounded-full transition-colors z-10 ${
              authType === 'admin'
                ? 'text-red-400 hover:text-red-300 hover:bg-red-500/10'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                  authType === 'admin' 
                    ? 'bg-gradient-to-br from-red-600 to-red-500 shadow-lg shadow-red-500/25' 
                    : 'bg-gradient-to-br from-blue-600 to-blue-500 shadow-lg shadow-blue-500/25'
                }`}
              >
                {authType === 'admin' ? (
                  <Shield className="w-8 h-8 text-white" />
                ) : (
                  <User className="w-8 h-8 text-white" />
                )}
              </motion.div>
              
              <h2 className={`text-2xl font-bold mb-2 ${
                authType === 'admin' ? 'text-white' : 'text-gray-800'
              }`}>
                {authType === 'admin' ? 'Admin Panel' : 'Müşteri Girişi'}
              </h2>
              
              <p className={`text-sm ${
                authType === 'admin' ? 'text-red-300' : 'text-gray-600'
              }`}>
                {authType === 'admin' 
                  ? 'Yetkili giriş alanı' 
                  : 'Hesabınızla devam edin'
                }
              </p>
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mb-6 p-4 rounded-xl border ${
                    authType === 'admin'
                      ? 'bg-red-900/20 border-red-500/30 text-red-300'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username/Email Field */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  authType === 'admin' ? 'text-red-300' : 'text-gray-700'
                }`}>
                  {authType === 'admin' ? 'Kullanıcı Adı' : 'Email'}
                </label>
                <div className="relative">
                  <div className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                    authType === 'admin' ? 'text-red-400' : 'text-gray-400'
                  }`}>
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type={authType === 'admin' ? 'text' : 'email'}
                    required
                    value={authType === 'admin' ? (formData.username || '') : (formData.email || '')}
                    onChange={(e) => handleInputChange(authType === 'admin' ? 'username' : 'email', e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border-2 transition-colors focus:outline-none ${
                      authType === 'admin' 
                        ? 'bg-slate-800/50 border-red-500/30 text-white placeholder-red-300/50 focus:border-red-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500'
                    }`}
                    placeholder={authType === 'admin' ? 'admin' : 'ornek@email.com'}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${
                  authType === 'admin' ? 'text-red-300' : 'text-gray-700'
                }`}>
                  Şifre
                </label>
                <div className="relative">
                  <div className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                    authType === 'admin' ? 'text-red-400' : 'text-gray-400'
                  }`}>
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password || ''}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className={`w-full pl-12 pr-12 py-3 rounded-xl border-2 transition-colors focus:outline-none ${
                      authType === 'admin' 
                        ? 'bg-slate-800/50 border-red-500/30 text-white placeholder-red-300/50 focus:border-red-400'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500'
                    }`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
                      authType === 'admin' ? 'text-red-400 hover:text-red-300' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 rounded-xl font-medium text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                  authType === 'admin'
                    ? 'bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 shadow-lg shadow-red-500/25'
                    : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-lg shadow-blue-500/25'
                } disabled:opacity-50`}
              >
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Giriş yapılıyor...
                  </>
                ) : (
                  <>
                    {authType === 'admin' ? (
                      <Shield className="w-5 h-5" />
                    ) : (
                      <User className="w-5 h-5" />
                    )}
                    Giriş Yap
                  </>
                )}
              </motion.button>
            </form>

            {/* Footer Info */}
            {authType === 'admin' && (
              <div className="mt-6 p-4 rounded-xl bg-red-900/20 border border-red-500/20">
                <div className="flex items-center gap-2 text-red-300 text-sm">
                  <Shield className="w-4 h-4" />
                  <span className="font-medium">Güvenlik Uyarısı</span>
                </div>
                <p className="text-red-400/80 text-xs mt-1">
                  Bu alan sadece yetkili yöneticiler içindir.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AuthModal;