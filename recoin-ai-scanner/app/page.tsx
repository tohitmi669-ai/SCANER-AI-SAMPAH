'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Camera, TrendingUp, MapPin, Award, Recycle, Leaf, Battery, Trees, ArrowRight, Star, Zap } from 'lucide-react';

export default function LandingPage() {
  const stats = [
    { label: 'Sampah Terselamatkan', value: '2.5M', unit: 'kg', icon: Recycle, color: 'text-green-400' },
    { label: 'CO₂ Reduction', value: '150K', unit: 'kg', icon: Leaf, color: 'text-emerald-400' },
    { label: 'User Aktif', value: '10K+', unit: '', icon: Award, color: 'text-cyan-400' },
    { label: 'Pengepul', value: '500+', unit: '', icon: MapPin, color: 'text-blue-400' },
  ];

  const steps = [
    { icon: Camera, title: 'Scan Sampah', desc: 'Arahkan kamera ke sampah yang ingin dijual', gradient: 'from-green-500 to-emerald-600' },
    { icon: Zap, title: 'AI Analisis', desc: 'AI akan mengidentifikasi jenis dan harga', gradient: 'from-blue-500 to-cyan-600' },
    { icon: TrendingUp, title: 'Dapatkan Harga', desc: 'Estimasi nilai jual realtime', gradient: 'from-purple-500 to-pink-600' },
    { icon: MapPin, title: 'Jual ke Pengepul', desc: 'Temukan dan jual ke pengepul terdekat', gradient: 'from-orange-500 to-red-600' },
  ];

  const wasteTypes = [
    { name: 'Botol Plastik', icon: '🥤', color: 'bg-green-500/20', textColor: 'text-green-400' },
    { name: 'Kaleng', icon: '🥫', color: 'bg-blue-500/20', textColor: 'text-blue-400' },
    { name: 'Kardus', icon: '📦', color: 'bg-yellow-500/20', textColor: 'text-yellow-400' },
    { name: 'Kaca', icon: '🥃', color: 'bg-cyan-500/20', textColor: 'text-cyan-400' },
    { name: 'Elektronik', icon: '💻', color: 'bg-purple-500/20', textColor: 'text-purple-400' },
    { name: 'Kertas', icon: '📄', color: 'bg-amber-500/20', textColor: 'text-amber-400' },
  ];

  return (
    <div className="min-h-screen gradient-bg">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-10" />
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-20 right-20 w-32 h-32 bg-green-500 rounded-full blur-3xl opacity-20"
            />
            
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <div className="glass rounded-2xl px-4 py-2 text-green-400 text-sm font-semibold">
                ✨ AI-Powered Waste Recognition
              </div>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Ubah Sampah</span>
              <br />
              <span className="text-white">Jadi Uang dengan AI</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Scan sampah langsung dari kamera, dapatkan estimasi harga realtime, 
              dan jual ke pengepul terdekat. Berkontribusi untuk lingkungan sambil mendapatkan profit!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/scanner">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="gradient-button text-lg px-8 py-4 flex items-center gap-2"
                >
                  Mulai Scan <Camera className="w-5 h-5" />
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass text-white font-semibold py-4 px-8 rounded-2xl text-lg hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
              >
                Lihat Cara Kerja <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 text-center"
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
                {stat.unit && <div className="text-xs text-gray-400">{stat.unit}</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Cara Kerja
              <span className="gradient-text"> RECOIN AI</span>
            </h2>
            <p className="text-gray-300 text-lg">4 langkah mudah mengubah sampah menjadi uang</p>
          </motion.div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass-card p-6 text-center relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br opacity-10 rounded-full blur-2xl" />
                <div className={`w-16 h-16 bg-gradient-to-r ${step.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-sm">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-300 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Waste Types */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Jenis Sampah yang
              <span className="gradient-text"> Didukung</span>
            </h2>
            <p className="text-gray-300 text-lg">AI kami dapat mengenali berbagai jenis sampah</p>
          </motion.div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {wasteTypes.map((type, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className={`${type.color} backdrop-blur-lg rounded-2xl px-6 py-3 border border-white/10 cursor-pointer group`}
              >
                <span className="text-2xl mr-2">{type.icon}</span>
                <span className={`font-semibold ${type.textColor}`}>{type.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Impact */}
      <section className="py-20 bg-black/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Dampak
              <span className="gradient-text"> Lingkungan</span>
            </h2>
            <p className="text-gray-300 text-lg">Bersama kita selamatkan bumi</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trees className="w-10 h-10 text-green-400" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">1,250</div>
              <div className="text-gray-300">Pohon Terselamatkan</div>
              <div className="text-sm text-gray-400 mt-2">Setara dengan 1 hektar hutan</div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Battery className="w-10 h-10 text-blue-400" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">500K</div>
              <div className="text-gray-300">kWh Energi Terhemat</div>
              <div className="text-sm text-gray-400 mt-2">Listrik untuk 500 rumah</div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="glass-card p-8 text-center"
            >
              <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-10 h-10 text-cyan-400" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">150K</div>
              <div className="text-gray-300">kg CO₂ Reduction</div>
              <div className="text-sm text-gray-400 mt-2">Setara 3,000 mobil/tahun</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center max-w-4xl mx-auto relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full blur-3xl opacity-20" />
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Siap Mengubah Sampah Jadi <span className="gradient-text">Uang?</span>
            </h3>
            <p className="text-gray-300 mb-8 text-lg">
              Mulai scan sekarang dan dapatkan penghasilan tambahan sambil menyelamatkan lingkungan
            </p>
            <Link href="/scanner">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="gradient-button text-lg px-8 py-4"
              >
                Mulai Scan Sekarang <ArrowRight className="inline ml-2 w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
