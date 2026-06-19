'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-14 md:py-24 px-6 md:px-10">
          <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className="text-gold text-xs font-black uppercase tracking-[0.4em] mb-4 block italic leading-none">Internal Narrative</span>
                <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 md:mb-8 font-display leading-[0.9]">
                  The<br /><span className="text-white/20">Production</span><br />Standard.
                </h1>
                <div className="w-20 h-1 bg-gradient-to-r from-gold to-pink mb-10"></div>
                <p className="text-xl text-white/50 leading-relaxed font-light mb-10 border-l-2 border-gold pl-8 italic">
                  Founded in 2012, Jaida Pixelora was built to solve a single problem: high-volume production shops needed reliable, technical digital backend support.
                </p>
                <p className="text-lg text-white/30 leading-relaxed font-light mb-12">
                  We didn&apos;t set out to be a &quot;creative agency.&quot; We set out to be a technical partner. Our team consists of former production floor managers and senior digital designers who understand how every vector and pixel behaves across different media—from industrial textiles to large-format digital surfaces.
                </p>

                <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                    <div className="text-3xl font-black font-display tracking-tight text-gold">12+ Years</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-widest font-black mt-1 italic">Active Production</div>
                  </div>
                  <div>
                    <div className="text-3xl font-black font-display tracking-tight text-pink">24-Hour</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-widest font-black mt-1 italic">Desk Availability</div>
                  </div>
                </div>

                <Link href="/contact" className="inline-block px-12 py-5 bg-gradient-to-r from-gold to-pink text-white font-black uppercase text-xs tracking-widest hover:opacity-90 transition-opacity">
                  Join Our Production Flow
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="aspect-[4/5] bg-brand-card p-1 shadow-[0_0_60px_rgba(107,119,200,0.1)]">
                <div className="w-full h-full relative overflow-hidden flex items-center justify-center border border-white/5" style={{ backgroundColor: '#0C0B17' }}>
                  <Image
                    src="/images/client-3.jpeg"
                    alt="Production Work Sample"
                    fill
                    className="object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-12 left-12 right-12">
                    <div className="text-xs font-black tracking-[0.5em] text-gold mb-3 uppercase">Operating Ethic</div>
                    <div className="text-3xl font-black uppercase tracking-tighter font-display leading-tight italic">
                      &quot;Reliability is the only metric that matters in production.&quot;
                    </div>
                    <div className="mt-4 h-0.5 w-12 bg-gradient-to-r from-gold to-pink"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-24 px-6 md:px-10 bg-brand-card border-y border-white/10">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-10 md:mb-16 font-display">Operational Philosophy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {[
                { title: 'Precision', desc: 'We map every path manually. No auto-tracing. No shortcuts. Just clean production-ready vectors.' },
                { title: 'Speed', desc: 'Communication happens in minutes, not days. We understand that your production lines cannot wait.' },
                { title: 'Trust', desc: 'We act as your silent backend. Your clients remain yours. We provide the technical-grade fuel.' },
              ].map((item, i) => (
                <div key={i} className="text-center group">
                  <div className="w-1.5 h-1.5 rounded-full mx-auto mb-6 shadow-[0_0_10px_rgba(107,119,200,0.6)]" style={{ background: i % 2 === 0 ? '#6B77C8' : '#EDA8B6' }}></div>
                  <h3 className="text-xl font-black uppercase tracking-tight mb-4 font-display italic group-hover:text-gold transition-colors">{item.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed font-light max-w-[280px] mx-auto">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
