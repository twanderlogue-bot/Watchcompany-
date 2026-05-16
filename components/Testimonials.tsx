'use client';

import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    text: "An absolute masterpiece. The attention to detail on the Grand Complication is unrivaled. It's not just a watch; it's a legacy.",
    author: "Alexander V.",
    role: "Collector"
  },
  {
    text: "The craftsmanship is evident the moment you put it on. It carries a profound weight of history and innovation.",
    author: "Elena M.",
    role: "Horology Expert"
  },
  {
    text: "I've owned many luxury timepieces, but my Royal Watch remains the crown jewel of my collection. Simply breathtaking.",
    author: "James T.",
    role: "CEO"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="text-center mb-16"
        >
          <span className="text-luxury-red uppercase tracking-widest text-sm font-medium mb-3 block">Echoes of Excellence</span>
          <h2 className="font-serif text-4xl md:text-5xl">Client Testimonials</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="glass p-10 relative group hover:glass-red transition-all duration-500 rounded-xl"
            >
              <Quote className="w-10 h-10 text-white/10 absolute top-6 right-6 group-hover:text-luxury-red/20 transition-colors" />
              <p className="text-gray-300 font-light italic leading-relaxed mb-8 relative z-10">
                "{test.text}"
              </p>
              
              <div className="mt-auto">
                <p className="text-white font-serif text-lg">{test.author}</p>
                <p className="text-luxury-red text-xs uppercase tracking-widest mt-1">{test.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
