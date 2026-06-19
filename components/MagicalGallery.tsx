'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const galleryItems = [
  { id: 1, title: 'Round Badge Digitizing', category: 'Embroidery', img: '/images/client-1.jpeg' },
  { id: 2, title: 'Eagle Shield Logo', category: 'Digital Mapping', img: '/images/client-2.jpeg' },
  { id: 3, title: 'Typography Embroidery', category: 'Digital Mapping', img: '/images/client-3.jpeg' },
  { id: 4, title: 'Badge Reconstruction', category: 'Vector Art', img: '/images/before-after-1.jpeg' },
  { id: 5, title: 'Logo Vectorization', category: 'Vector Art', img: '/images/before-after-2.jpeg' },
  { id: 6, title: 'Vehicle Illustration', category: 'Visual Recovery', img: '/images/before-after-3.jpeg' },
  { id: 7, title: 'Illustration Enhancement', category: 'Visual Recovery', img: '/images/before-after-4.jpeg' },
];

export default function MagicalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const row1 = [...galleryItems, ...galleryItems].slice(0, 7);
  const row2 = [...galleryItems].reverse().concat([...galleryItems]).slice(0, 7);

  return (
    <section ref={containerRef} className="pt-24 pb-12 bg-[#0D0C1A] overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(107,119,200,0.05),transparent_60%)]"></div>
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-pink/5 blur-[120px] rounded-full"></div>

      <div className="px-6 md:px-10 mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-pink text-[10px] font-black uppercase tracking-[0.5em] mb-4 block italic">Client Portfolio</span>
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter font-display mb-6">
            Crafted With<br />
            <span className="text-white/20">Precision.</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold to-pink mx-auto"></div>
        </motion.div>
      </div>

      <div className="flex flex-col gap-8">
        {/* Row 1 */}
        <motion.div style={{ x: x1 }} className="flex gap-8 whitespace-nowrap">
          {row1.map((item, i) => (
            <div key={i} className="flex-shrink-0 w-[400px] aspect-[4/5] relative group overflow-hidden bg-brand-card border border-white/5">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 border border-white/10">
                <span className="text-pink text-[10px] font-black uppercase tracking-widest mb-1 italic">{item.category}</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2 */}
        <motion.div style={{ x: x2 }} className="flex gap-8 whitespace-nowrap">
          {row2.map((item, i) => (
            <div key={i} className="flex-shrink-0 w-[400px] aspect-[4/5] relative group overflow-hidden bg-brand-card border border-white/5">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 border border-white/10">
                <span className="text-gold text-[10px] font-black uppercase tracking-widest mb-1 italic">{item.category}</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-20 px-6 md:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-4 text-xs font-bold text-white/30 uppercase tracking-[0.3em]">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/30"></div>
            Real Work. Real Clients.
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-pink/30"></div>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5 mb-16">
          {[
            { value: '500+', label: 'Projects Delivered' },
            { value: '12+', label: 'Years of Craft' },
            { value: '24h', label: 'Avg. Turnaround' },
            { value: '98%', label: 'Return Rate' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="bg-brand-bg px-8 py-10 text-center"
            >
              <div
                className="text-4xl md:text-5xl font-black tracking-tighter mb-2"
                style={{ color: i % 2 === 0 ? '#7B88D4' : '#EDA8B6' }}
              >
                {stat.value}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-gold to-pink text-white text-xs font-black uppercase tracking-widest hover:opacity-90 transition-opacity shadow-[0_20px_40px_-10px_rgba(123,136,212,0.35)]"
          >
            View Full Portfolio
            <span className="text-base leading-none">→</span>
          </Link>
          <p className="mt-4 text-[10px] text-white/25 uppercase tracking-widest">Every file print-ready. Every time.</p>
        </motion.div>
      </div>
    </section>
  );
}
