'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const COLLECTIONS = [
  {
    name: 'Classic',
    desc: 'Timeless elegance for the modern aristocrat.',
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Sport Luxe',
    desc: 'Uncompromising performance meets bold design.',
    image: 'https://images.unsplash.com/photo-1549972574-8e3e1ed6a347?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Grand Complications',
    desc: 'The pinnacle of mechanical horology.',
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop',
  }
];

export function Collections() {
  return (
    <section id="collections" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-luxury-red uppercase tracking-widest text-sm font-medium mb-3 block">Our Portfolio</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl">Signature Collections</h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer"
            >
              <div className="absolute inset-0 bg-[#111] z-0">
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  className="object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
              </div>
              
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-8">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-serif text-3xl mb-3 text-white">{col.name}</h3>
                  <p className="text-gray-300 font-light mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {col.desc}
                  </p>
                  
                  <div className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-medium text-luxury-red group-hover:text-luxury-bright-red transition-colors">
                    Explore <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
              
              {/* Animated Border */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-luxury-red/50 transition-colors duration-500 rounded-xl z-20 pointer-events-none" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
