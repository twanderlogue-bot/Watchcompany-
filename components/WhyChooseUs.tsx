'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Globe, Gem, Clock } from 'lucide-react';

const FEATURES = [
  {
    icon: Gem,
    title: 'Unrivaled Quality',
    desc: 'Forged from 904L steel and 18kt gold, designed to outlast generations.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified Authentic',
    desc: 'Every timepiece comes with a digital blockchain certificate of authenticity.',
  },
  {
    icon: Globe,
    title: 'Global Delivery',
    desc: 'Secure, insured worldwide shipping via our white-glove courier partners.',
  },
  {
    icon: Clock,
    title: 'Lifetime Service',
    desc: '24/7 concierge support and complimentary maintenance for life.',
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#111111] relative overflow-hidden border-y border-white/5">
      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-luxury-red/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="text-center group"
              >
                <div className="mx-auto w-16 h-16 rounded-full glass-red flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Icon className="w-6 h-6 text-luxury-bright-red" />
                </div>
                <h3 className="font-serif text-xl text-white mb-3">{feat.title}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed px-4">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
