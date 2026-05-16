'use client';

import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#050505] pt-24 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl tracking-widest text-white">ROYAL</span>
            </Link>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-8">
              Crafting horological masterpieces since 1926. Where tradition meets avant-garde engineering in the pursuit of absolute perfection.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-luxury-red hover:border-luxury-red transition-all duration-300 text-gray-300 hover:text-white">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Collections</h4>
            <ul className="space-y-4">
              {['Classic', 'Sport Luxe', 'Grand Complications', 'Diver Pro', 'Limited Editions'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 hover:text-luxury-red transition-colors text-sm">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">The Brand</h4>
            <ul className="space-y-4">
              {['Our Heritage', 'Craftsmanship', 'Boutiques', 'Careers', 'Press'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-400 hover:text-luxury-red transition-colors text-sm">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-xl mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-5 h-5 text-luxury-red shrink-0" />
                <span>124 Luxury Avenue, Horology District<br/>Geneva, Switzerland 1204</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">
                <Phone className="w-5 h-5 text-luxury-red shrink-0" />
                <span>+41 22 123 45 67</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">
                <Mail className="w-5 h-5 text-luxury-red shrink-0" />
                <a href="mailto:vvparjapet@gmail.com">vvparjapet@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600 font-medium tracking-wider uppercase">
          <p>&copy; {new Date().getFullYear()} Royal Watch Company. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
