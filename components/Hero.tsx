'use client';

import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with luxury red gradients and parallax feel */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-radial from-luxury-red/20 to-black opacity-60 z-10" />
        <div className="absolute inset-0 bg-black/40 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury Watch Background"
          fill
          className="object-cover object-center scale-105"
          priority
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="w-12 h-[1px] bg-luxury-red"></span>
            <span className="uppercase tracking-[0.3em] text-sm font-medium text-gray-300 text-gradient">The 2026 Collection</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-8"
          >
            Time Defines <br/>
            <span className="text-gradient">Luxury.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-xl font-light leading-relaxed"
          >
            Royal Watch Company — Premium Watches for Modern Elegance. Masterpieces of precision, crafted for those who define their own time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <button className="glass-red px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-luxury-red transition-all duration-300 flex items-center justify-center gap-3 group">
              Explore Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 text-sm uppercase tracking-widest font-medium border border-white/20 hover:border-white/60 bg-black/20 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-3">
              <Play className="w-4 h-4" />
              Brand Film
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-luxury-red to-transparent"
        />
      </motion.div>
    </section>
  );
}
