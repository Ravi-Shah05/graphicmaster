'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const transformations = [
  {
    title: 'Ornate Badge Reconstruction',
    category: 'Vector Reconstruction',
    desc: 'Complex skull & filigree club patch fully redrawn into crisp, print-ready vector artwork.',
    img: '/images/before-after-1.jpeg',
  },
  {
    title: 'Logo Vectorization',
    category: 'Vector Reconstruction',
    desc: 'Rasterized logo elements converted to clean, infinitely scalable vector paths.',
    img: '/images/before-after-2.jpeg',
  },
  {
    title: 'Vehicle Cutout & Isolation',
    category: 'Photo Editing',
    desc: 'Industrial vehicle isolated from background for marketing and large-format print.',
    img: '/images/before-after-3.jpeg',
  },
  {
    title: 'Illustration Enhancement',
    category: 'Vector Illustration',
    desc: 'Blurry raster cartoon re-rendered as crisp, full-detail vector illustration.',
    img: '/images/before-after-4.jpeg',
  },
];

export default function BeforeAfterShowcase() {
  return (
    <section className="pt-16 pb-24 px-6 md:px-10 bg-brand-bg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gold/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-pink/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="text-gold text-[10px] font-black uppercase tracking-[0.4em] mb-4 block italic">Transformation Work</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter font-display mb-6">
            Before &amp;<br />
            <span className="text-white/20">After.</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold to-pink mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {transformations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-brand-card border border-white/15 hover:border-gold/40 transition-all duration-500 overflow-hidden"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-white">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-contain p-6 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-black/80 backdrop-blur-sm text-[10px] font-black uppercase tracking-widest text-gold px-3 py-1.5 border border-gold/30">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-8 border-t border-white/5 flex flex-col gap-4">
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tight mb-2 font-display group-hover:text-gold transition-colors">{item.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                </div>
                <Link
                  href="/portfolio"
                  className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all text-white/30 hover:text-gold"
                >
                  View More <ArrowRight className="w-3 h-3 text-gold" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
