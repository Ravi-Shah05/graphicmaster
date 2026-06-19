'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const serviceTypes = [
  'All Services',
  'Digital Mapping',
  'Vector Reconstruction',
  'Visual Recovery',
  'Cap Topology',
  'Volumetric Design',
  'Jacket Structure Mapping',
];

const garmentTypes = [
  'All Substrates',
  'Headwear',
  'Industrial Textiles',
  'General Media',
];

const portfolioItems = [
  { id: 1, title: 'Round Badge Digitizing', serviceType: 'Digital Mapping', garmentType: 'General Media', img: '/images/client-1.jpeg', bg: 'dark' },
  { id: 2, title: 'Eagle Shield Logo Mapping', serviceType: 'Digital Mapping', garmentType: 'Headwear', img: '/images/client-2.jpeg', bg: 'light' },
  { id: 3, title: 'Typography Embroidery', serviceType: 'Digital Mapping', garmentType: 'General Media', img: '/images/client-3.jpeg', bg: 'dark' },
  { id: 4, title: 'Ornate Badge Vectorization', serviceType: 'Vector Reconstruction', garmentType: 'General Media', img: '/images/before-after-1.jpeg', bg: 'light' },
  { id: 5, title: 'Logo Vectorization & Cleanup', serviceType: 'Vector Reconstruction', garmentType: 'General Media', img: '/images/before-after-2.jpeg', bg: 'light' },
  { id: 6, title: 'Vehicle Cutout & Isolation', serviceType: 'Visual Recovery', garmentType: 'Industrial Textiles', img: '/images/before-after-3.jpeg', bg: 'light' },
  { id: 7, title: 'Illustration Enhancement', serviceType: 'Visual Recovery', garmentType: 'General Media', img: '/images/before-after-4.jpeg', bg: 'light' },
  { id: 8, title: 'Cap Badge Embroidery', serviceType: 'Cap Topology', garmentType: 'Headwear', img: '/images/client-2.jpeg', bg: 'light' },
  { id: 9, title: '3D Volumetric Badge', serviceType: 'Volumetric Design', garmentType: 'Headwear', img: '/images/client-1.jpeg', bg: 'dark' },
];

export default function PortfolioPage() {
  const [activeService, setActiveService] = useState('All Services');
  const [activeGarment, setActiveGarment] = useState('All Substrates');

  const filteredItems = portfolioItems.filter((item) => {
    const serviceMatch = activeService === 'All Services' || item.serviceType === activeService;
    const garmentMatch = activeGarment === 'All Substrates' || item.garmentType === activeGarment;
    return serviceMatch && garmentMatch;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-24 px-6 md:px-10 bg-brand-bg">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col mb-16 gap-10">
              <div>
                <span className="text-gold text-xs font-black uppercase tracking-[0.4em] mb-4 block italic leading-none">Proven Output</span>
                <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter font-display">
                  Work<br /><span className="text-white/20">Library.</span>
                </h1>
                <div className="mt-4 w-20 h-1 bg-gradient-to-r from-gold to-pink"></div>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4 italic">Filter by Service Type</div>
                  <div className="flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest">
                    {serviceTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setActiveService(type)}
                        className={`px-4 py-2 border transition-all ${
                          activeService === type
                            ? 'bg-gold text-white border-gold'
                            : 'border-white/10 text-white/40 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4 italic">Filter by Substrate</div>
                  <div className="flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest">
                    {garmentTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setActiveGarment(type)}
                        className={`px-4 py-2 border transition-all ${
                          activeGarment === type
                            ? 'bg-pink text-white border-pink'
                            : 'border-white/10 text-white/40 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1 border border-white/10 min-h-[400px]">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={item.id}
                    className="group relative aspect-square overflow-hidden cursor-pointer border border-white/5"
                    style={{ backgroundColor: item.bg === 'light' ? '#fff' : '#0C0B17' }}
                  >
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-contain p-4 transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                      <span className="text-gold text-[10px] font-black uppercase tracking-widest mb-1 italic">
                        {item.serviceType} · {item.garmentType}
                      </span>
                      <h3 className="text-xl font-black uppercase tracking-tighter text-white">{item.title}</h3>
                      <div className="mt-3 h-0.5 w-8 bg-gradient-to-r from-gold to-pink"></div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full h-full flex flex-col items-center justify-center p-20 text-center">
                  <div className="text-white/20 text-4xl mb-4 font-black font-display uppercase italic">No Matches Found</div>
                  <p className="text-white/40 text-sm italic">Try adjusting your production filters.</p>
                </div>
              )}
            </div>

            <div className="mt-20 p-12 bg-brand-card border border-white/10 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-[#8A6DAA] to-pink"></div>
              <h3 className="text-3xl font-black font-display uppercase tracking-tighter mb-4">Request a Case Study</h3>
              <p className="text-white/40 max-w-lg mx-auto mb-10 leading-relaxed font-light">
                Need to see samples of a specific technique? Our technicians can provide targeted portfolio breakdowns for your exact production requirements.
              </p>
              <Link href="/contact" className="px-10 py-4 bg-gradient-to-r from-gold to-pink text-white font-black uppercase text-xs tracking-widest hover:opacity-90 transition-opacity inline-block">
                Contact Technical Support
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
