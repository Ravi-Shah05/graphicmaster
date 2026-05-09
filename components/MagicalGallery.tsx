'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Image from 'next/image';

const galleryItems = [
  { id: 1, title: 'Abstract Geometry', category: 'Vector', img: 'https://picsum.photos/seed/abstract1/800/800' },
  { id: 2, title: 'Digital Landscape', category: 'Digital', img: 'https://picsum.photos/seed/landscape1/800/800' },
  { id: 3, title: 'Neon Typos', category: 'Typography', img: 'https://picsum.photos/seed/typo1/800/800' },
  { id: 4, title: 'Cybernetic Flow', category: 'Illustration', img: 'https://picsum.photos/seed/cyber1/800/800' },
  { id: 5, title: 'Brutalist Form', category: 'Branding', img: 'https://picsum.photos/seed/brutal1/800/800' },
  { id: 6, title: 'Liquid Gradient', category: 'Abstract', img: 'https://picsum.photos/seed/liquid1/800/800' },
];

export default function MagicalGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section ref={containerRef} className="py-32 bg-[#050505] overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,215,0,0.02),transparent_50%)]"></div>
      
      <div className="px-6 md:px-10 mb-20 text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <span className="text-gold text-[10px] font-black uppercase tracking-[0.5em] mb-4 block italic">Digital Artifacts</span>
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter font-display mb-6">
            The Art of<br/><span className="text-white/20">The Pixel.</span>
          </h2>
        </motion.div>
      </div>

      <div className="flex flex-col gap-8">
        {/* Row 1 */}
        <motion.div style={{ x: x1 }} className="flex gap-8 whitespace-nowrap">
          {[...galleryItems, ...galleryItems].slice(0, 6).map((item, i) => (
            <div key={i} className="flex-shrink-0 w-[400px] aspect-[4/5] relative group overflow-hidden bg-brand-card">
              <Image 
                src={item.img} 
                alt={item.title} 
                fill 
                className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 border border-white/5">
                <span className="text-gold text-[10px] font-black uppercase tracking-widest mb-1 italic">{item.category}</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2 */}
        <motion.div style={{ x: x2 }} className="flex gap-8 whitespace-nowrap">
          {[...galleryItems, ...galleryItems].slice(3, 9).map((item, i) => (
            <div key={i} className="flex-shrink-0 w-[400px] aspect-[4/5] relative group overflow-hidden bg-brand-card">
              <Image 
                src={item.img} 
                alt={item.title} 
                fill 
                className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 border border-white/5">
                <span className="text-gold text-[10px] font-black uppercase tracking-widest mb-1 italic">{item.category}</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-20 text-center relative z-10">
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
        >
          <div className="inline-flex items-center gap-4 text-xs font-bold text-white/30 uppercase tracking-[0.3em]">
             <div className="h-px w-12 bg-white/10"></div>
             Infinite Iterations of Design
             <div className="h-px w-12 bg-white/10"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
