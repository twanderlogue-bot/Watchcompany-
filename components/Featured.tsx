'use client';

import { motion } from 'motion/react';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import Image from 'next/image';

const WATCHES = [
  {
    id: 1,
    name: 'Royal Oak Skeleton',
    price: '$85,000',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=800&auto=format&fit=crop',
    tag: 'Limited Edition'
  },
  {
    id: 2,
    name: 'Precision Master Chrono',
    price: '$24,500',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=800&auto=format&fit=crop',
    tag: 'Bestseller'
  },
  {
    id: 3,
    name: 'Deep Sea Sovereign',
    price: '$18,200',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=800&auto=format&fit=crop',
    tag: 'New Arrival'
  }
];

export function Featured() {
  return (
    <section id="featured" className="py-24 bg-[#0A0A0A] relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-luxury-red uppercase tracking-widest text-sm font-medium mb-3 block">Curated Selection</span>
            <h2 className="font-serif text-4xl md:text-5xl">Featured Masterpieces</h2>
          </div>
          <button className="text-sm uppercase tracking-widest border-b border-luxury-red pb-1 hover:text-luxury-red transition-colors self-start md:self-auto">
            View All Watches
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WATCHES.map((watch, index) => (
            <motion.div
              key={watch.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass p-6 group cursor-pointer hover:glass-red transition-all duration-500 rounded-xl flex flex-col"
            >
              <div className="relative aspect-[4/5] w-full mb-6 overflow-hidden rounded-lg bg-[#111]">
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-black/60 backdrop-blur-md text-xs uppercase tracking-wider py-1 px-3 border border-white/10 rounded-full font-medium">
                    {watch.tag}
                  </span>
                </div>
                <Image
                  src={watch.image}
                  alt={watch.name}
                  fill
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover Quick Actions */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex gap-2">
                   <button className="flex-1 bg-white/10 backdrop-blur-md hover:bg-luxury-red text-white py-3 flex items-center justify-center gap-2 rounded-lg border border-white/20 transition-colors">
                     <ShoppingBag className="w-4 h-4" />
                   </button>
                   <button className="flex-1 bg-white/10 backdrop-blur-md hover:bg-white hover:text-black text-white py-3 flex items-center justify-center gap-2 rounded-lg border border-white/20 transition-colors">
                     <Eye className="w-4 h-4" />
                   </button>
                </div>
              </div>

              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif text-xl group-hover:text-luxury-red transition-colors">{watch.name}</h3>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-3 h-3 fill-luxury-red text-luxury-red" />
                    <span className="text-gray-400">{watch.rating}</span>
                  </div>
                </div>
                <p className="text-gray-400 font-serif text-lg mt-auto">{watch.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
