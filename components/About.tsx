'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export function About() {
  return (
    <section id="brand" className="py-24 bg-[#111111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none rounded-sm overflow-hidden"
            >
               <Image
                  src="https://images.unsplash.com/photo-1548171915-e7ebdd80c2ee?q=80&w=1000&auto=format&fit=crop"
                  alt="Watch Craftsmanship"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </motion.div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-10 -right-4 lg:-right-10 bg-[#0A0A0A] p-8 border border-white/10 shadow-2xl w-64 glass"
            >
              <div className="text-luxury-red font-serif text-5xl mb-2">1926</div>
              <p className="text-sm uppercase tracking-widest text-gray-400 font-medium">A Century of Excellence</p>
            </motion.div>
          </div>

          <div>
             <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
             >
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-12 h-[1px] bg-luxury-red"></span>
                  <span className="uppercase tracking-[0.2em] text-sm font-medium text-gray-400">Our Heritage</span>
                </div>
                
                <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-8">
                  The Art of <br/> <span className="text-gradient">Precision.</span>
                </h2>

                <div className="space-y-6 text-gray-400 font-light text-lg leading-relaxed mb-10">
                  <p>
                    For over a century, Royal Watch Company has been synonymous with unyielding precision and uncompromising elegance. Born from a relentless pursuit of perfection, every timepiece is a testament to the mastery of fine horology.
                  </p>
                  <p>
                    We fuse traditional Swiss craftsmanship with avant-garde engineering to create watches that transcend time itself. Intricate movements, hand-polished cases, and materials of the highest caliber—this is the anatomy of a Royal.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-10 pb-10 border-b border-white/10">
                  <div>
                    <h4 className="text-white font-serif text-2xl mb-1">2,000+</h4>
                    <p className="text-sm uppercase tracking-wider text-gray-500">Components</p>
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-2xl mb-1">300 hrs</h4>
                    <p className="text-sm uppercase tracking-wider text-gray-500">Hand Assembly</p>
                  </div>
                </div>

                <button className="text-sm uppercase tracking-widest border-b border-white pb-1 hover:text-luxury-red hover:border-luxury-red transition-all">
                  Discover Our Story
                </button>
             </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
