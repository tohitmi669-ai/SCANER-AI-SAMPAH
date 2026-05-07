'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, MapPin, Star, Phone, Navigation, Search, Filter, TrendingUp, Award } from 'lucide-react';
import toast from 'react-hot-toast';

const buyersData = [
  {
    id: 1,
    name: 'Pengepul Makmur Jaya',
    location: 'Jakarta Selatan',
    address: 'Jl. Radio Dalam Raya No. 25, Kebayoran Baru',
    whatsapp: '628123456789',
    rating: 4.8,
    totalReviews: 234,
    acceptedMaterials: ['Plastik', 'Logam', 'Kertas', 'Kaca'],
    priceQuality: 4.9,
    serviceQuality: 4.7,
    distance: '1.2 km',
    latitude: -6.2846,
    longitude: 106.8025,
    isVerified: true,
    image: '🏢'
  },
  {
    id: 2,
    name: 'Recycle Hub Indonesia',
    location: 'Jakarta Pusat',
    address: 'Jl. Menteng Raya No. 10, Menteng',
    whatsapp: '628987654321',
    rating: 4.9,
    totalReviews: 456,
    acceptedMaterials: ['Plastik', 'Elektronik', 'Logam'],
    priceQuality: 4.9,
    serviceQuality: 4.8,
    distance: '2.5 km',
    latitude: -6.2017,
    longitude: 106.8462,
    isVerified: true,
    image: '♻️'
  },
  {
    id: 3,
    name: 'Green Waste Center',
    location: 'Jakarta Timur',
    address: 'Jl. Raya Bogor KM 25, Ciracas',
    whatsapp: '628556677889',
    rating: 4.7,
    totalReviews: 189,
    acceptedMaterials: ['Kertas', 'Logam', 'Kaca', 'Plastik'],
    priceQuality: 4.6,
    serviceQuality: 4.8,
    distance: '3.8 km',
    latitude: -6.2249,
    longitude: 106.8889,
    isVerified: true,
    image: '🌿'
  },
  {
    id: 4,
    name: 'Berkah Recycle',
    location: 'Jakarta Barat',
    address: 'Jl. Daan Mogot Km 15, Kalideres',
    whatsapp: '628112233445',
    rating: 4.6,
    totalReviews: 167,
    acceptedMaterials: ['Plastik', 'Kertas', 'Kardus'],
    priceQuality: 4.5,
    serviceQuality: 4.7,
    distance: '4.2 km',
    latitude: -6.1234,
    longitude: 106.7123,
    isVerified: false,
    image: '🏭'
  },
  {
    id: 5,
    name: 'Eco Recycling Solutions',
    location: 'Jakarta Utara',
    address: 'Jl. Pluit Raya No. 45, Pluit',
    whatsapp: '628998877665',
    rating: 4.9,
    totalReviews: 345,
    acceptedMaterials: ['Elektronik', 'Logam', 'Plastik', 'Kaca', 'Kertas'],
    priceQuality: 4.9,
    serviceQuality: 4.9,
    distance: '5.1 km',
    latitude: -6.1123,
    longitude: 106.8923,
    isVerified: true,
    image: '🌍'
  }
];

export default function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('Semua');
  const [sortBy, setSortBy] = useState('rating');
  const [showFilters, setShowFilters] = useState(false);

  const materials = ['Semua', 'Plastik', 'Logam', 'Kertas', 'Kaca', 'Elektronik'];

  const filteredBuyers = buyersData
    .filter(buyer => {
      const matchesSearch = buyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           buyer.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMaterial = selectedMaterial === 'Semua' || 
                             buyer.acceptedMaterials.includes(selectedMaterial);
      return matchesSearch && matchesMaterial;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
      return 0;
    });

  const handleWhatsApp = (whatsapp: string, name: string) => {
    window.open(`https://wa.me/${whatsapp}?text=Halo%20${encodeURIComponent(name)}%2C%20saya%20tertarik%20untuk%20menjual%20sampah%20daur%20ulang.%20Apakah%20saya%20bisa%20dapatkan%20informasi%20harga%20terbaru%3F`, '_blank');
    toast.success(`Menghubungi ${name} via WhatsApp`);
  };

  const handleMaps = (latitude: number, longitude: number, name: string) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`, '_blank');
    toast.success(`Membuka lokasi ${name} di Google Maps`);
  };

  return (
    <div className="min-h-screen gradient-bg pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 glass p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-white hover:text-green-400 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold gradient-text">Marketplace Pengepul</h1>
          <button onClick={() => setShowFilters(!showFilters)} className="text-white">
            <Filter className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="pt-20 px-4 mb-4">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Cari pengepul atau lokasi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full glass rounded-2xl py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 mb-4 overflow-hidden"
          >
            <div className="glass rounded-2xl p-4 max-w-md mx-auto">
              <div className="mb-3">
                <label className="text-white text-sm mb-2 block">Jenis Sampah</label>
                <div className="flex flex-wrap gap-2">
                  {materials.map(material => (
                    <button
                      key={material}
                      onClick={() => setSelectedMaterial(material)}
                      className={`px-3 py-1 rounded-full text-sm transition-all ${
                        selectedMaterial === material
                          ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                          : 'glass text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      {material}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-white text-sm mb-2 block">Urutkan Berdasarkan</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSortBy('rating')}
                    className={`flex-1 py-2 rounded-xl transition-all ${
                      sortBy === 'rating'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                        : 'glass text-gray-300'
                    }`}
                  >
                    Rating
                  </button>
                  <button
                    onClick={() => setSortBy('distance')}
                    className={`flex-1 py-2 rounded-xl transition-all ${
                      sortBy === 'distance'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                        : 'glass text-gray-300'
                    }`}
                  >
                    Terdekat
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buyers List */}
      <div className="px-4">
        <div className="max-w-md mx-auto space-y-4">
          {filteredBuyers.map((buyer, idx) => (
            <motion.div
              key={buyer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex gap-3">
                  <div className="text-4xl">{buyer.image}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white">{buyer.name}</h3>
                      {buyer.isVerified && (
                        <span className="text-blue-400 text-xs bg-blue-500/20 px-2 py-0.5 rounded-full">✓ Verified</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-300 mt-1">
                      <MapPin className="w-3 h-3" />
                      <span>{buyer.location}</span>
                      <span className="text-gray-500">•</span>
                      <span>{buyer.distance}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-white font-semibold">{buyer.rating}</span>
                  </div>
                  <div className="text-xs text-gray-400">{buyer.totalReviews} ulasan</div>
                </div>
              </div>

              {/* Materials */}
              <div className="flex flex-wrap gap-2 mb-3">
                {buyer.acceptedMaterials.map(material => (
                  <span
                    key={material}
                    className="px-2 py-1 bg-green-500/20 rounded-full text-green-400 text-xs"
                  >
                    {material}
                  </span>
                ))}
              </div>

              {/* Quality Indicators */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="glass rounded-xl p-2">
                  <div className="text-xs text-gray-400">Harga</div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-green-400" />
                    <span className="text-white text-sm font-semibold">{buyer.priceQuality}/5</span>
                  </div>
                </div>
                <div className="glass rounded-xl p-2">
                  <div className="text-xs text-gray-400">Pelayanan</div>
                  <div className="flex items-center gap-1">
                    <Award className="w-3 h-3 text-blue-400" />
                    <span className="text-white text-sm font-semibold">{buyer.serviceQuality}/5</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleWhatsApp(buyer.whatsapp, buyer.name)}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  WhatsApp
                </button>
                <button
                  onClick={() => handleMaps(buyer.latitude, buyer.longitude, buyer.name)}
                  className="flex-1 glass text-white py-2 rounded-xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  Maps
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
