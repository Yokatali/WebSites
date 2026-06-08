import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Star, 
  ExternalLink, 
  ChefHat, 
  Pizza, 
  Beef,
  Filter,
  Grid3X3,
  List,
  Search,
  ArrowRight
} from 'lucide-react';
import { PortfolioItem } from '../types';

const portfolioItems: PortfolioItem[] = [
  // Kendi menülerinizi buraya ekleyebilirsiniz
  // Örnek format:
  // {
  //   id: 1,
  //   name: "Restoran Adı",
  //   category: "Restoran Kategorisi",
  //   type: "burger" | "pizza" | "kebab",
  //   image: "/path/to/image.svg",
  //   description: "Açıklama",
  //   features: ["Özellik 1", "Özellik 2"],
  //   rating: 4.5,
  //   reviews: 100,
  //   price: "₺599",
  //   tags: ["Tag1", "Tag2"],
  //   color: "from-blue-500 to-purple-600"
  // }
];

const categories = ['Tümü'];

interface PortfolioSectionProps {
  onSelectPortfolio: (item: PortfolioItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectPortfolio }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = portfolioItems.filter(item => {
    const matchesCategory = selectedCategory === 'Tümü' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'burger': return Beef;
      case 'pizza': return Pizza;
      case 'kebab': return ChefHat;
      default: return ChefHat;
    }
  };

  return (
    <section id="portfolio" className="py-32 bg-gray-900/50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern opacity-5"></div>
      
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
            <Eye className="w-5 h-5 text-blue-400" />
            <span className="text-white/90 font-medium">Portföy Galerisi</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-8">
            <span className="gradient-text">Başarı Hikayelerimiz</span>
          </h2>
          
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Farklı restoran türleri için özel olarak tasarlanmış 
            <span className="gradient-text font-semibold"> dijital menü çözümlerimizi</span> inceleyin
          </p>
        </motion.div>

        {/* Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          {/* Search and View Controls */}
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tasarım ara... (örn: burger, premium, animasyonlu)"
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl py-4 pl-12 pr-6 text-white placeholder-white/40 focus:outline-none focus:border-blue-400/50 transition-all"
              />
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 glass-strong rounded-2xl p-2">
              <motion.button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'text-white/60 hover:text-white'}`}
                whileTap={{ scale: 0.95 }}
              >
                <Grid3X3 className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-xl transition-all ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'text-white/60 hover:text-white'}`}
                whileTap={{ scale: 0.95 }}
              >
                <List className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-2xl font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                    : 'glass text-white/70 hover:text-white hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Filter className="w-4 h-4 inline mr-2" />
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Grid/List */}
        <motion.div
          layout
          className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' 
              : 'space-y-6'
          }`}
        >
          {filteredItems.map((item, index) => {
            const TypeIcon = getTypeIcon(item.type);
            
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`glass-strong rounded-3xl overflow-hidden group cursor-pointer ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
                onClick={() => onSelectPortfolio(item)}
              >
                {/* Image Section */}
                <div className={`relative ${viewMode === 'list' ? 'w-80' : 'aspect-video'} bg-gradient-to-br ${item.color} overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <TypeIcon className="w-24 h-24 text-white/80" />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <motion.button
                        className="btn-primary w-full"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Eye className="w-4 h-4" />
                        Detayları Gör
                        <ExternalLink className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full">
                    <span className="text-white font-bold">{item.price}</span>
                  </div>

                  {/* Rating Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-1 glass px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-white font-medium">{item.rating}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex-1">
                  {/* Category & Tags */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-blue-400 font-medium">{item.category}</span>
                    <div className="flex gap-2">
                      {item.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/70">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:gradient-text transition-all">
                    {item.name}
                  </h3>

                  {/* Description */}
                  <p className="text-white/70 mb-6 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {item.features.slice(0, 3).map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        <span className="text-white/60 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-6 border-t border-white/10">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white/80 text-sm font-medium">{item.rating}</span>
                      </div>
                      <div className="text-white/60 text-sm">
                        {item.reviews} değerlendirme
                      </div>
                    </div>
                    
                    <motion.div
                      className="text-blue-400 group-hover:text-white transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* No Results Message */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="glass-strong rounded-3xl p-12 max-w-lg mx-auto">
              <Search className="w-16 h-16 text-white/40 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">
                {portfolioItems.length === 0 ? 'Henüz Menü Eklenmedi' : 'Sonuç Bulunamadı'}
              </h3>
              <p className="text-white/60 text-lg">
                {portfolioItems.length === 0 
                  ? 'Kendi menülerinizi ekleyerek galeriyi doldurabilirsiniz. Müşterileriniz için özel tasarımlar oluşturun!'
                  : 'Aradığınız kriterlere uygun tasarım bulunamadı. Filtreleri değiştirerek tekrar deneyin.'
                }
              </p>
            </div>
          </motion.div>
        )}

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-12"
        >
          <p className="text-white/60">
            <span className="text-blue-400 font-semibold">{filteredItems.length}</span> tasarım gösteriliyor
            {searchTerm && ` "${searchTerm}" araması için`}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
