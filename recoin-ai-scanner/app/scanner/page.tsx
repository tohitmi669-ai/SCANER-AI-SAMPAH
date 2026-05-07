'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Camera, RefreshCw, Zap, DollarSign, Recycle, TrendingUp, MapPin, ShoppingBag, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

// Mock data - sama seperti database nantinya
const wasteDatabase = [
  {
    id: 1,
    name: 'Botol Aqua',
    category: 'Plastik',
    material: 'PET',
    price_per_kg: 5000,
    estimated_item_price: 250,
    recyclable: true,
    recycling_level: 5,
    co2_saved: 0.05,
    image: '🥤',
    status: 'Sangat Laku',
    tips: 'Bilas dengan air bersih, lepaskan label dan tutup',
    buyers: ['Pengepul Makmur Jaya', 'Recycle Hub Indonesia']
  },
  {
    id: 2,
    name: 'Kaleng Coca Cola',
    category: 'Logam',
    material: 'Aluminium',
    price_per_kg: 18000,
    estimated_item_price: 900,
    recyclable: true,
    recycling_level: 4,
    co2_saved: 0.08,
    image: '🥫',
    status: 'Sangat Laku',
    tips: 'Bilas dan pipihkan untuk menghemat tempat',
    buyers: ['Green Waste Center', 'Pengepul Makmur Jaya']
  },
  {
    id: 3,
    name: 'Kardus',
    category: 'Kertas',
    material: 'Cardboard',
    price_per_kg: 2500,
    estimated_item_price: 125,
    recyclable: true,
    recycling_level: 3,
    co2_saved: 0.03,
    image: '📦',
    status: 'Sedang',
    tips: 'Lipat rata, pisahkan dari plastik/lakban',
    buyers: ['Recycle Hub Indonesia', 'Green Waste Center']
  },
  {
    id: 4,
    name: 'Plastik Kresek',
    category: 'Plastik',
    material: 'LDPE',
    price_per_kg: 1500,
    estimated_item_price: 75,
    recyclable: true,
    recycling_level: 2,
    co2_saved: 0.02,
    image: '🛍️',
    status: 'Rendah',
    tips: 'Bersihkan dan keringkan, kumpulkan dalam jumlah banyak',
    buyers: ['Pengepul Makmur Jaya']
  },
  {
    id: 5,
    name: 'Botol Yakult',
    category: 'Plastik',
    material: 'HDPE',
    price_per_kg: 6000,
    estimated_item_price: 300,
    recyclable: true,
    recycling_level: 4,
    co2_saved: 0.04,
    image: '🥛',
    status: 'Sangat Laku',
    tips: 'Bilas sampai bersih, kumpulkan minimal 50 botol',
    buyers: ['Recycle Hub Indonesia', 'Pengepul Makmur Jaya']
  }
];

export default function ScannerPage() {
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [cameraActive, setCameraActive] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
      toast.error('Tidak dapat mengakses kamera. Pastikan izin kamera diberikan.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const captureAndScan = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    setScanning(true);
    
    // Simulasi AI scanning
    const context = canvasRef.current.getContext('2d');
    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    context?.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
    
    // Simulasi processing delay
    setTimeout(() => {
      // Random pilih waste item (simulasi AI recognition)
      const randomIndex = Math.floor(Math.random() * wasteDatabase.length);
      const result = wasteDatabase[randomIndex];
      const randomConfidence = 0.65 + Math.random() * 0.3;
      
      setConfidence(randomConfidence);
      setScanResult(result);
      setShowDetails(true);
      setScanning(false);
      
      toast.success(`${result.name} berhasil diidentifikasi!`);
    }, 2000);
  };

  const handleSell = () => {
    toast.success(`Siap jual ${scanResult?.name}! Cek marketplace untuk pengepul terdekat.`);
  };

  const handleSave = () => {
    toast.success(`${scanResult?.name} disimpan ke favorit!`);
  };

  const handleFindBuyer = () => {
    toast.success(`Menampilkan pengepul untuk ${scanResult?.name}`);
  };

  const getConfidenceColor = () => {
    if (confidence > 0.8) return 'text-green-400';
    if (confidence > 0.6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getConfidenceText = () => {
    if (confidence > 0.8) return 'Sangat Tinggi';
    if (confidence > 0.6) return 'Tinggi';
    if (confidence > 0.4) return 'Sedang';
    return 'Rendah';
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 glass p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-white hover:text-green-400 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold gradient-text">AI Scanner</h1>
          <div className="w-6" />
        </div>
      </div>

      {/* Camera View */}
      <div className="pt-20 pb-32 px-4">
        <div className="relative max-w-md mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-auto min-h-[400px] object-cover"
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {/* Scanning Overlay */}
            <AnimatePresence>
              {scanning && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-gradient-to-t from-green-500/30 to-transparent"
                >
                  <motion.div
                    animate={{ y: ['0%', '100%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 via-emerald-500 to-green-400"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-green-500 rounded-full animate-ping" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Capture Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={captureAndScan}
            disabled={scanning}
            className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 gradient-button p-4 rounded-full shadow-2xl disabled:opacity-50"
          >
            {scanning ? (
              <RefreshCw className="w-8 h-8 animate-spin" />
            ) : (
              <Camera className="w-8 h-8" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Scan Result */}
      <AnimatePresence>
        {showDetails && scanResult && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed bottom-0 left-0 right-0 z-50"
          >
            <div className="glass-card rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  <div className="text-5xl">{scanResult.image}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{scanResult.name}</h3>
                    <p className="text-gray-300">{scanResult.category} • {scanResult.material}</p>
                  </div>
                </div>
                <button onClick={() => setShowDetails(false)} className="text-gray-400 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* AI Confidence */}
              <div className="glass rounded-2xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">AI Confidence</span>
                  <span className={`font-semibold ${getConfidenceColor()}`}>
                    {getConfidenceText()} ({(confidence * 100).toFixed(1)}%)
                  </span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence * 100}%` }}
                    className={`h-full rounded-full ${confidence > 0.8 ? 'bg-green-500' : confidence > 0.6 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  />
                </div>
              </div>

              {/* Price Info */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="glass rounded-2xl p-3">
                  <div className="flex items-center gap-2 text-green-400 mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm">Harga/kg</span>
                  </div>
                  <p className="text-white font-bold text-lg">Rp {scanResult.price_per_kg.toLocaleString()}</p>
                </div>
                <div className="glass rounded-2xl p-3">
                  <div className="flex items-center gap-2 text-emerald-400 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm">Estimasi/item</span>
                  </div>
                  <p className="text-white font-bold text-lg">Rp {scanResult.estimated_item_price.toLocaleString()}</p>
                </div>
                <div className="glass rounded-2xl p-3">
                  <div className="flex items-center gap-2 text-blue-400 mb-1">
                    <Recycle className="w-4 h-4" />
                    <span className="text-sm">Daur Ulang</span>
                  </div>
                  <p className="text-white">{scanResult.recyclable ? 'Ya' : 'Tidak'}</p>
                </div>
                <div className="glass rounded-2xl p-3">
                  <div className="flex items-center gap-2 text-purple-400 mb-1">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm">Status</span>
                  </div>
                  <p className={`font-semibold ${
                    scanResult.status === 'Sangat Laku' ? 'text-green-400' : 
                    scanResult.status === 'Sedang' ? 'text-yellow-400' : 'text-red-400'
                  }`}>{scanResult.status}</p>
                </div>
              </div>

              {/* Recycling Tips */}
              <div className="glass rounded-2xl p-4 mb-4">
                <h4 className="text-white font-semibold mb-2">💡 Tips Membersihkan</h4>
                <p className="text-gray-300 text-sm">{scanResult.tips}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSell}
                  className="flex-1 gradient-button flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Jual Sekarang
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  className="flex-1 glass text-white py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
                >
                  <Save className="w-4 h-4" />
                  Simpan
                </motion.button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleFindBuyer}
                className="w-full mt-3 glass text-white py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
              >
                <MapPin className="w-4 h-4" />
                Cari Pengepul Terdekat
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
