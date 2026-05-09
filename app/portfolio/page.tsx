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
  'Jacket Structure Mapping'
];

const garmentTypes = [
  'All Substrates',
  'Headwear',
  'Industrial Textiles',
  'General Media'
];

const portfolioItems = [
  { id: 1, title: 'Left Chest Mapping', serviceType: 'Digital Mapping', garmentType: 'General Media', img: 'https://picsum.photos/seed/p1/600/600' },
  { id: 2, title: 'Corporate Shield', serviceType: 'Digital Mapping', garmentType: 'General Media', img: 'https://picsum.photos/seed/p2/600/600' },
  { id: 3, title: 'Streetwear Geometry', serviceType: 'Vector Reconstruction', garmentType: 'General Media', img: 'https://picsum.photos/seed/p3/600/600' },
  { id: 4, title: 'Snapback Mapping', serviceType: 'Cap Topology', garmentType: 'Headwear', img: 'https://picsum.photos/seed/p4/600/600' },
  { id: 5, title: '3D Volumetric Mesh', serviceType: 'Volumetric Design', garmentType: 'Headwear', img: 'https://picsum.photos/seed/p5/600/600' },
  { id: 6, title: 'Large Varsity Map', serviceType: 'Jacket Structure Mapping', garmentType: 'Industrial Textiles', img: 'https://picsum.photos/seed/p6/600/600' },
  { id: 7, title: 'Technical Vector Refinement', serviceType: 'Vector Reconstruction', garmentType: 'General Media', img: 'https://picsum.photos/seed/p7/600/600' },
  { id: 8, title: 'Brand Legacy Recovery', serviceType: 'Visual Recovery', garmentType: 'General Media', img: 'https://picsum.photos/seed/p8/600/600' },
  { id: 9, title: 'Premium Volumetric Form', serviceType: 'Volumetric Design', garmentType: 'Headwear', img: 'https://picsum.photos/seed/p9/600/600' },
  { id: 10, title: 'Industrial Back Patch', serviceType: 'Jacket Structure Mapping', garmentType: 'Industrial Textiles', img: 'https://picsum.photos/seed/p10/600/600' },
  { id: 11, title: 'Minimalist Mathematical Vector', serviceType: 'Vector Reconstruction', garmentType: 'General Media', img: 'https://picsum.photos/seed/p11/600/600' },
  { id: 12, title: 'High-Fidelity Recovery', serviceType: 'Visual Recovery', garmentType: 'General Media', img: 'https://picsum.photos/seed/p12/600/600' },
];

export default function PortfolioPage() {
  const [activeService, setActiveService] = useState('All Services');
  const [activeGarment, setActiveGarment] = useState('All Garments');

  const filteredItems = portfolioItems.filter(item => {
    const serviceMatch = activeService === 'All Services' || item.serviceType === activeService;
    const garmentMatch = activeGarment === 'All Garments' || item.garmentType === activeGarment;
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
                <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter font-display">Work<br/><span className="text-white/20">Library.</span></h1>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4 italic">Filter by Service Type</div>
                  <div className="flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest">
                    {serviceTypes.map(type => (
                      <button
                        key={type}
                        onClick={() => setActiveService(type)}
                        className={`px-4 py-2 border border-white/10 transition-all ${
                          activeService === type ? 'bg-gold text-black border-gold' : 'text-white/40 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4 italic">Filter by Garment Type</div>
                  <div className="flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-widest">
                    {garmentTypes.map(type => (
                      <button
                        key={type}
                        onClick={() => setActiveGarment(type)}
                        className={`px-4 py-2 border border-white/10 transition-all ${
                          activeGarment === type ? 'bg-gold text-black border-gold' : 'text-white/40 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 bg-white/5 border border-white/10 min-h-[400px]">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={item.id}
                    className="group relative aspect-square bg-brand-bg overflow-hidden cursor-pointer"
                  >
                    <Image 
                      src={item.img} 
                      alt={item.title} 
                      fill 
                      className="object-cover grayscale mix-blend-luminosity contrast-125 transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:mix-blend-normal"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                       <span className="text-gold text-[10px] font-black uppercase tracking-widest mb-1 italic">
                        {item.serviceType} • {item.garmentType}
                       </span>
                       <h3 className="text-xl font-black uppercase tracking-tighter text-white">{item.title}</h3>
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
            
            <div className="mt-20 p-12 bg-white/5 border border-white/10 text-center">
               <h3 className="text-3xl font-black font-display uppercase tracking-tighter mb-4">Request a Case Study</h3>
               <p className="text-white/40 max-w-lg mx-auto mb-10 leading-relaxed font-light">
                 Need to see samples of a specific geometric technique? Our technicians can provide targeted portfolio breakdowns for your specific production requirements.
               </p>
               <Link href="/contact" className="px-10 py-4 bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-gold transition-colors">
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
