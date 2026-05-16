import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Featured } from '@/components/Featured';
import { About } from '@/components/About';
import { Collections } from '@/components/Collections';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Testimonials } from '@/components/Testimonials';
import { Gallery } from '@/components/Gallery';
import { Newsletter } from '@/components/Newsletter';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <Featured />
      <About />
      <Collections />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <Newsletter />
      <Footer />
    </main>
  );
}
