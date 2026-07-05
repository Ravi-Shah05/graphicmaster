'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { Scissors, PenTool, Layers, Maximize, Shirt, PenLine, Database, Palette } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const services = [
  {
    id: 'digitizing',
    title: 'Digital Mapping',
    icon: <Scissors className="w-8 h-8" />,
    description: 'Transforming complex artwork into flawless production paths. Optimized for rendering speed and geometric accuracy.',
    benefits: ['Coordinate density optimization', 'Substrate-specific mapping', 'Surgical pathing'],
    target: 'Apparel manufacturers and custom decorators.',
    img: '/images/client-3.jpeg',
    imgBg: '#0A0A0A',
    imgPosition: 'object-cover object-center',
    label: 'Embroidery Digitizing',
  },
  {
    id: 'vector',
    title: 'Vector Reconstruction',
    icon: <PenTool className="w-8 h-8" />,
    description: 'Manual recreation of low-resolution assets into crisp, scalable vector mathematics. Perfect for infinite scaling.',
    benefits: ['Lossless geometric scaling', 'Clean bezier paths', 'Precision color mapping'],
    target: 'Print shops, vehicle wrap designers, and publishers.',
    img: '/images/before-after-4.jpeg',
    imgBg: '#ffffff',
    imgPosition: 'object-cover object-bottom',
    label: 'Vectorization Result',
  },
  {
    id: 'logo-redraw',
    title: 'Visual Recovery',
    icon: <Layers className="w-8 h-8" />,
    description: 'Restoring damaged or legacy brand assets. We reconstruct your sketches into professional, render-ready visuals.',
    benefits: ['Universal file architecture', 'Chromato-variant creation', 'Technical-grade delivery'],
    target: 'Startups and businesses with legacy brand files.',
    img: '/images/before-after-3.jpeg',
    imgBg: '#ffffff',
    imgPosition: 'object-cover object-bottom',
    label: 'Isolation Result',
  },
  {
    id: 'puff',
    title: '3D Volumetric Design',
    icon: <Maximize className="w-8 h-8" />,
    description: 'Specialized mapping for 3D volumetric effects. We handle the complex structural math for high-impact depth.',
    benefits: ['Structural integrity capping', 'Density-flow adjustment', 'Dimension-specific patterning'],
    target: 'Premium headwear brands and sports organizations.',
    img: '/images/client-2.jpeg',
    imgBg: '#E8E4DF',
    imgPosition: 'object-cover object-center',
    label: '3D Puff Output',
  },
  {
    id: 'virtual-sample',
    title: 'Virtual Sample',
    icon: <Shirt className="w-8 h-8" />,
    description: 'Photorealistic digital proofs of your design placed on the finished product — before a single stitch or print is committed. Approve the look, catch issues early, skip the costly physical sample round.',
    benefits: ['True-to-fabric render previews', 'Multi-garment & colorway mockups', 'Client-ready approval visuals'],
    target: 'Brands, promotional suppliers, and decorators pitching to clients.',
    img: '/images/client-1.jpeg',
    imgBg: '#0A0A0A',
    imgPosition: 'object-cover object-center',
    label: 'Virtual Proof',
  },
  {
    id: 'line-drawing',
    title: 'Line Drawing',
    icon: <PenLine className="w-8 h-8" />,
    description: 'Clean, production-ready line art hand-traced from photos, sketches, or rough concepts. Precise, uniform strokes engineered for coloring pages, technical illustration, and print reproduction.',
    benefits: ['Consistent, uniform stroke weight', 'Photo & sketch-to-line conversion', 'Print-ready, scalable outlines'],
    target: 'Publishers, illustrators, apparel designers, and print studios.',
    img: '/images/before-after-1.jpeg',
    imgBg: '#ffffff',
    imgPosition: 'object-cover object-bottom',
    label: 'Line Art Output',
  },
  {
    id: 'data-entry',
    title: 'Data Entry',
    icon: <Database className="w-8 h-8" />,
    description: 'Accurate, high-volume data processing and digitization handled by a trained production team. From order catalogs to spreadsheets and databases — organized, verified, and delivered on schedule.',
    benefits: ['99%+ accuracy with QA verification', 'Fast bulk & recurring turnarounds', 'Confidential, structured delivery'],
    target: 'E-commerce stores, print shops, and businesses managing large catalogs.',
    img: '/images/before-after-2.jpeg',
    imgBg: '#0A0A0A',
    imgPosition: 'object-cover object-center',
    label: 'Structured Data',
  },
  {
    id: 'colour-separation',
    title: 'Colour Separation',
    icon: <Palette className="w-8 h-8" />,
    description: 'Screen-print-ready color separations that break your artwork into precise, press-optimized channels. Spot color, simulated process, and CMYK breakdowns tuned for clean registration and vibrant output.',
    benefits: ['Spot, simulated & CMYK separations', 'Optimized ink & channel control', 'Press-ready films and setup'],
    target: 'Screen printers and production houses running multi-color jobs.',
    img: '/images/before-after-1.jpeg',
    imgBg: '#ffffff',
    imgPosition: 'object-cover object-bottom',
    label: 'Separation Result',
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">

        {/* Page Header */}
        <section className="py-12 md:py-20 px-6 md:px-16 border-b border-white/8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 blur-[140px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-pink/5 blur-[100px] pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <span className="text-gold text-[10px] font-black uppercase tracking-[0.5em] mb-5 block italic">Global Production Suite</span>
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 font-display leading-none">
              Specialized<br />
              <span className="text-white/20">Production Tasking.</span>
            </h1>
            <div className="w-16 h-0.5 bg-gradient-to-r from-gold to-pink mb-7"></div>
            <p className="text-lg text-white/40 max-w-xl leading-relaxed font-light">
              The technical backbone for design production — from complex stitch mapping to surgical vector reconstruction.
            </p>
          </div>
        </section>

        {/* Services List */}
        <section className="py-12 md:py-20 px-6 md:px-16">
          <div className="max-w-7xl mx-auto space-y-16 md:space-y-24">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start`}
              >
                {/* Text */}
                <div className={`lg:col-span-5 ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <div className="lg:sticky lg:top-28">
                    {/* Number + icon row */}
                    <div className="flex items-center gap-4 mb-8">
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">
                        0{i + 1}
                      </span>
                      <div className="h-px flex-1 bg-white/10"></div>
                      <div className="w-12 h-12 bg-white/[0.06] border border-white/15 flex items-center justify-center text-gold">
                        {service.icon}
                      </div>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-5 font-display leading-none">
                      {service.title}
                    </h2>

                    <p className="text-base text-white/55 mb-8 leading-relaxed border-l-2 border-gold pl-5">
                      {service.description}
                    </p>

                    <div className="mb-8">
                      <div className="text-[9px] font-black uppercase tracking-[0.35em] text-gold mb-3">
                        Production Benefits
                      </div>
                      <div className="space-y-3">
                        {service.benefits.map((benefit, bi) => (
                          <div key={bi} className="flex items-center gap-3 text-sm text-white/45">
                            <div
                              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ background: bi % 2 === 0 ? '#7B88D4' : '#EDA8B6' }}
                            />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 bg-white/[0.03] border border-white/10 mb-8 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold to-pink"></div>
                      <div className="text-[9px] font-black uppercase tracking-[0.35em] text-white/25 mb-1.5">Who this is for</div>
                      <div className="text-sm text-white/55">{service.target}</div>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold to-pink text-white font-black uppercase text-[10px] tracking-widest hover:opacity-90 transition-opacity"
                    >
                      Send Your Design
                      <span className="text-sm">→</span>
                    </Link>
                  </div>
                </div>

                {/* Image */}
                <div className={`lg:col-span-7 ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <div className="w-full aspect-[4/3] relative overflow-hidden group border border-white/8">
                    <div className="absolute inset-0" style={{ backgroundColor: service.imgBg }}>
                      <Image
                        src={service.img}
                        alt={service.title}
                        fill
                        className={`${service.imgPosition} transition-transform duration-700 group-hover:scale-105`}
                      />
                      {/* dark gradient overlay at bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                    </div>

                    {/* Label */}
                    <div className="absolute bottom-0 left-0 right-0 p-7 z-10">
                      <div className="flex items-end justify-between">
                        <div>
                          <div className="text-[9px] font-black uppercase tracking-[0.45em] text-gold mb-1.5">
                            {service.label}
                          </div>
                          <div className="text-lg font-black uppercase tracking-tight text-white leading-none">
                            Production Grade: A+
                          </div>
                        </div>
                        <div className="w-8 h-8 border border-white/20 flex items-center justify-center">
                          <div className="w-3 h-3 bg-gradient-to-br from-gold to-pink"></div>
                        </div>
                      </div>
                      <div className="mt-3 h-[1px] w-10 bg-gradient-to-r from-gold to-pink"></div>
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
