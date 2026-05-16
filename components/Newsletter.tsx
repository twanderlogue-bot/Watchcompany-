'use client';

import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export function Newsletter() {
  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
           className="glass-red p-10 md:p-16 rounded-2xl relative overflow-hidden"
        >
          {/* Internal gradient effect */}
          <div className="absolute inset-0 bg-gradient-radial from-luxury-red/10 to-transparent opacity-50" />
          
          <div className="relative z-10">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">Join The Inner Circle</h2>
            <p className="text-gray-400 font-light mb-10 max-w-lg mx-auto text-sm md:text-base">
              Subscribe to receive exclusive invitations, priority access to limited editions, and curated horological insights.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="flex-1 bg-black/50 border border-white/20 rounded-none px-6 py-4 text-white text-sm focus:outline-none focus:border-luxury-red transition-colors placeholder:text-gray-600 font-light"
                required
              />
              <button 
                type="submit" 
                className="bg-luxury-red hover:bg-luxury-bright-red text-white px-8 py-4 uppercase tracking-widest text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                Subscribe
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
