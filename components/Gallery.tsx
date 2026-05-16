'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Instagram } from 'lucide-react';

const IMAGES = [
  'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1548171915-e7ebdd80c2ee?q=80&w=600&auto=format&fit=crop'
];

export function Gallery() {
  return (
    <section className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-luxury-red mb-3">
              <Instagram className="w-5 h-5" />
              <span className="uppercase tracking-widest text-sm font-medium">@RoyalWatchCo</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">Join Our Society</h2>
          </motion.div>
          
          <button className="text-sm uppercase tracking-widest border-b border-luxury-red pb-1 hover:text-luxury-red transition-colors">
            Follow Us
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <Image
                src={img}
                alt="Instagram post"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-luxury-red/0 group-hover:bg-luxury-red/40 transition-colors duration-500 z-10 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-50 group-hover:scale-100 transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
