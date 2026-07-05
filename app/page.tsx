'use client';

import { motion, useInView, animate } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import { ArrowRight, CheckCircle2, Zap, Clock, ShieldCheck, MessageCircle, UploadCloud, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MagicalGallery from '@/components/MagicalGallery';
import BeforeAfterShowcase from '@/components/BeforeAfterShowcase';

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: 'easeOut',
        onUpdate(v) {
          setCount(Math.floor(v));
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
}

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[85vh]">
          <div className="lg:col-span-7 flex flex-col justify-center px-6 md:px-10 py-12 lg:py-20 border-b lg:border-b-0 lg:border-r border-white/10">
            <motion.div
              initial={{ x: -20 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-4 h-4 text-gold animate-pulse" />
                <span className="text-gold text-xs font-bold uppercase tracking-[0.3em] inline-block italic">
                  Digital Mastery &amp; Graphic Production
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl md:text-8xl xl:text-9xl leading-[0.85] font-black uppercase tracking-tighter mb-6 lg:mb-8 font-display">
                Precision<br />
                <span className="text-white/20">In Every</span><br />
                Pixel.
              </h1>
              <p className="text-base md:text-xl text-white/50 max-w-xl leading-relaxed font-light mb-8 lg:mb-10">
                The global backend partner for apparel brands and professional print shops.
                <span className="text-white font-medium"> Absolute rendering </span>
                on digitizing and high-fidelity vector conversion.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-gold text-white rounded-full font-black uppercase tracking-widest text-xs hover:bg-[#8490D4] transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
                >
                  <UploadCloud className="w-4 h-4" />
                  Send Artwork
                </Link>
                <Link
                  href="https://wa.me/919913079900"
                  target="_blank"
                  className="px-8 py-4 border border-white/20 text-white rounded-full font-black uppercase tracking-widest text-xs hover:bg-white/5 transition-all flex items-center gap-3"
                >
                  <MessageCircle className="w-4 h-4" />
                  Contact on WhatsApp
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex justify-center flex-wrap gap-8 sm:gap-12 mt-10 lg:mt-16 border-t border-white/10 pt-8 lg:pt-10"
            >
              <div className="text-center">
                <div className="text-3xl font-black font-display tracking-tight text-white/90">
                  <Counter value={24} suffix="h" />
                </div>
                <div className="text-[10px] text-white/30 uppercase tracking-widest font-black mt-1 italic">Render Window</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black font-display tracking-tight text-white/90">
                  <Counter value={100} suffix="%" />
                </div>
                <div className="text-[10px] text-white/30 uppercase tracking-widest font-black mt-1 italic">Vector Fidelity</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black font-display tracking-tight text-white/90">
                  <Counter value={15} suffix="k+" />
                </div>
                <div className="text-[10px] text-white/30 uppercase tracking-widest font-black mt-1 italic">Assets Deployed</div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 bg-[#100E2A] relative overflow-hidden flex items-center justify-center p-6 md:p-10 py-10 lg:py-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(123,136,212,0.12),transparent_70%)]"></div>
            <div className="absolute top-0 right-0 w-2/3 h-1/2 bg-pink/10 blur-[80px] rounded-full"></div>

            <motion.div
              initial={{ scale: 0.97 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
              className="w-full max-w-md bg-[#2A2650] border border-white/25 shadow-[0_30px_80px_-10px_rgba(0,0,0,0.5)] relative z-10 p-1"
            >
              <div className="p-8 border border-white/15 relative bg-[#2A2650] overflow-hidden group">
                <div className="absolute -inset-x-full top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-pink/30 group-hover:animate-shimmer"></div>

                <div className="w-12 h-12 bg-gradient-to-br from-gold to-pink rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(107,119,200,0.4)] mb-6">
                  <Zap className="w-6 h-6 fill-current" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 font-display">Ready for production?</h3>
                <p className="text-sm text-white/40 mb-8 leading-relaxed">
                  Upload your artwork now for a technical review. We support all major file types (JPG, PNG, PDF, AI).
                </p>

                <Link href="/contact" className="group/drop">
                  <div className="border-2 border-dashed border-white/25 py-10 md:py-16 rounded-lg bg-black/30 flex flex-col items-center justify-center transition-all group-hover/drop:border-gold/60 group-hover/drop:bg-gold/5 cursor-pointer">
                    <UploadCloud className="w-8 h-8 text-white/20 group-hover/drop:text-gold mb-4 transition-colors" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20 group-hover/drop:text-gold transition-colors">
                      Drop Files Into Digital Space
                    </span>
                  </div>
                </Link>

                <div className="mt-8 space-y-4">
                  {[
                    'Digital Mapping (Puff, 3D, Production)',
                    'Vector Reconstruction & Visual Recovery',
                    'Render-Ready Asset Formats',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-white/40">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_8px_rgba(107,119,200,0.8)]"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Magical Gallery Section */}
        <MagicalGallery />

        {/* Services Highlight */}
        <section className="pt-14 pb-24 px-6 md:px-10 bg-brand-bg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gold/5 blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-pink/5 blur-[100px]"></div>

          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-20 text-center"
            >
              <span className="text-pink text-[10px] font-black uppercase tracking-[0.4em] mb-4 block italic">Our Expertise</span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter font-display mb-6">Production Services.</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-gold to-pink mx-auto"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
              {[
                { title: 'Embroidery Planning', desc: 'Complex left chest, jacket backs, and detailed 3D Puff mapping for high-end fashion brands.' },
                { title: 'Vector Processing', desc: 'Manual redraw of low-resolution logos into crisp, scalable vector formats (EPS, AI, PDF, SVG).' },
                { title: 'Cap Topology', desc: 'Specialized center-out mapping to ensure perfect registry on caps and curved surfaces.' },
                { title: '3D Form Digitizing', desc: 'Expert compensation and density control for premium foam-embossed effects.' },
                { title: 'Logo Recovery', desc: 'Fast cleanup of hand-sketches or blurry phone photos into professional marketing assets.' },
                { title: 'Structure Planning', desc: 'High-level planning for large-scale designs to minimize production issues and maximize quality.' },
              ].map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 md:p-12 border border-white/10 bg-brand-card hover:bg-[#201D38] transition-all group flex flex-col justify-between min-h-[200px] md:h-72 lg:h-80 relative overflow-hidden"
                >
                  <div className="absolute -right-4 -top-4 opacity-[0.03] scale-150 rotate-12 transition-transform group-hover:rotate-45 group-hover:scale-[2]">
                    <Sparkles className="w-32 h-32" />
                  </div>
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-gold to-pink group-hover:w-full transition-all duration-500"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-black uppercase tracking-tight mb-4 font-display group-hover:text-gold transition-colors">{service.title}</h3>
                    <p className="text-sm text-white/40 leading-relaxed max-w-[250px]">{service.desc}</p>
                  </div>
                  <Link href="/services" className="relative z-10 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all text-white/30 group-hover:text-gold">
                    Explore Service <ArrowRight className="w-3 h-3 text-gold" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Before & After Showcase */}
        <BeforeAfterShowcase />

        {/* Why Choose Us */}
        <section className="py-20 px-6 md:px-10 bg-brand-bg">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <span className="text-gold text-[10px] font-black uppercase tracking-[0.4em] mb-4 block italic">Reliability First</span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter font-display mb-8">
                Built for the<br /><span className="text-white/20">Backend.</span>
              </h2>
              <p className="text-lg text-white/50 leading-relaxed mb-12 max-w-md">
                We aren&apos;t just an agency; we are your production department. Our systems are built to handle the volume and pressure of high-output print shops.
              </p>

              <div className="space-y-8">
                {[
                  { icon: <Clock className="w-6 h-6" />, title: 'Time-Sensitive Execution', desc: 'We understand that every hour counts in production. Most jobs delivered in &lt; 12 hours.' },
                  { icon: <ShieldCheck className="w-6 h-6" />, title: 'Vetted Professionals', desc: 'Our team has decades of collective experience in digital production and technical mapping.' },
                  { icon: <CheckCircle2 className="w-6 h-6" />, title: 'Technical Accuracy', desc: 'Every file passes a secondary QC (Quality Control) before being emailed to you.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-sm flex items-center justify-center text-gold border border-white/20 group-hover:border-gold/50 transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-base font-bold uppercase tracking-tight mb-1 group-hover:text-gold transition-colors">{item.title}</h4>
                      <p className="text-sm text-white/40 max-w-sm" dangerouslySetInnerHTML={{ __html: item.desc }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="aspect-square bg-gradient-to-br from-gold/20 via-pink/10 to-transparent p-1 shadow-2xl">
                <div className="w-full h-full bg-brand-card relative overflow-hidden flex items-center justify-center">
                  <Image
                    src="/images/client-1.jpeg"
                    alt="Client Embroidery Work"
                    fill
                    className="object-cover opacity-80 transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute z-10 text-center px-10 bottom-10 left-0 right-0">
                    <div className="text-xs font-black tracking-[0.5em] text-white/60 uppercase mb-2">Production Grade</div>
                    <div className="text-4xl font-black italic text-gold mb-1 opacity-90 font-display">QC PASS</div>
                    <div className="h-0.5 w-16 bg-gradient-to-r from-gold to-pink mx-auto"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto bg-gradient-to-br from-gold via-[#8A6DAA] to-pink p-12 md:p-24 text-white text-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]"></div>
            <div className="relative z-10">
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 font-display leading-none">
                Start Your Next<br />Production Run.
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-12 py-5 bg-black text-white font-black uppercase text-xs tracking-widest hover:scale-105 active:scale-95 transition-all"
                >
                  Send Original Artwork
                </Link>
                <Link
                  href="https://wa.me/919913079900"
                  className="w-full sm:w-auto px-12 py-5 border-2 border-white text-white font-black uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all italic"
                >
                  Rush Request via WhatsApp
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
