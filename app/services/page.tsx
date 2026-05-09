'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { Scissors, PenTool, Type, Layers, Maximize } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const services = [
  {
    id: 'digitizing',
    title: 'Digital Mapping',
    icon: <Scissors className="w-8 h-8" />,
    description: 'Transforming complex artwork into flawless production paths. Optimized for rendering speed and geometric accuracy.',
    benefits: ['Coordinate density optimization', 'Substrate-specific mapping', 'Surgical pathing'],
    target: 'Apparel manufacturers and custom decorators.'
  },
  {
    id: 'vector',
    title: 'Vector Reconstruction',
    icon: <PenTool className="w-8 h-8" />,
    description: 'Manual recreation of low-resolution assets into crisp, scalable vector mathematics. Perfect for infinite scaling.',
    benefits: ['Lossless geometric scaling', 'Clean bezier paths', 'Precision color mapping'],
    target: 'Print shops, vehicle wrap designers, and publishers.'
  },
  {
    id: 'logo-redraw',
    title: 'Visual Recovery',
    icon: <Layers className="w-8 h-8" />,
    description: 'Restoring damaged or legacy brand assets. We reconstruct your sketches into professional, render-ready visuals.',
    benefits: ['Universal file architecture', 'Chromato-variant creation', 'Technical-grade delivery'],
    target: 'Startups and businesses with legacy brand files.'
  },
  {
    id: 'puff',
    title: '3D Volumetric Design',
    icon: <Maximize className="w-8 h-8" />,
    description: 'Specialized mapping for 3D volumetric effects. We handle the complex structural math for high-impact depth.',
    benefits: ['Structural integrity capping', 'Density-flow adjustment', 'Dimension-specific patterining'],
    target: 'Premium headwear brands and sports organizations.'
  }
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Header */}
        <section className="py-24 px-6 md:px-10 border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <span className="text-gold text-xs font-black uppercase tracking-[0.4em] mb-4 block italic leading-none">Global Production Suite</span>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 font-display">Specialized<br/><span className="text-white/20">Production Tasking.</span></h1>
            <p className="text-xl text-white/40 max-w-2xl leading-relaxed font-light">
              We provide the technical backbone for design production. From complex stitch mapping to surgical vector reconstruction.
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className="py-24 px-6 md:px-10">
          <div className="max-w-7xl mx-auto space-y-32">
            {services.map((service, i) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="lg:col-span-5 h-full">
                  <div className="sticky top-32">
                     <div className="w-16 h-16 bg-white/5 rounded-sm flex items-center justify-center text-gold border border-white/10 mb-8">
                       {service.icon}
                     </div>
                     <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6 font-display">{service.title}</h2>
                     <p className="text-lg text-white/60 mb-8 leading-relaxed italic border-l-2 border-gold pl-6">
                       {service.description}
                     </p>
                     
                     <div className="space-y-4 mb-10">
                        <div className="text-[10px] font-black uppercase tracking-widest text-gold mb-2">Key Production Benefits</div>
                        {service.benefits.map((benefit, bi) => (
                          <div key={bi} className="flex items-center gap-3 text-sm text-white/40">
                             <div className="w-1 h-1 bg-gold rounded-full"></div>
                             {benefit}
                          </div>
                        ))}
                     </div>

                     <div className="p-6 bg-[#111] border border-white/5 mb-10">
                        <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Who this is for</div>
                        <div className="text-sm text-white/60">{service.target}</div>
                     </div>

                     <Link 
                      href="/contact" 
                      className="inline-flex px-10 py-5 bg-gold text-black font-black uppercase text-xs tracking-widest hover:bg-yellow-400 transition-colors"
                    >
                      Send Your Design
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 h-full min-h-[400px]">
                   <div className="w-full h-full bg-[#0D0D0D] border border-white/10 relative overflow-hidden group p-1">
                      <div className="w-full h-full relative overflow-hidden flex items-center justify-center">
                        <Image 
                          src={`https://picsum.photos/seed/${service.id}/1200/800`} 
                          alt={service.title} 
                          fill 
                          className="object-cover grayscale mix-blend-screen opacity-40 transition-transform duration-700 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                        <div className="absolute bottom-10 left-10 right-10">
                           <div className="text-[10px] font-black uppercase tracking-[0.5em] text-gold mb-2">Service Sample Profile</div>
                           <div className="text-2xl font-black uppercase tracking-tighter">Production Output Grade: A+</div>
                        </div>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
