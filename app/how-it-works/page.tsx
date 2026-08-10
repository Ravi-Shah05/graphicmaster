'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { MousePointer2, UserCheck, Settings, ShieldCheck, MailCheck, Send } from 'lucide-react';
import Link from 'next/link';

const steps = [
  {
    icon: <MousePointer2 className="w-6 h-6" />,
    title: "1. Submission",
    desc: "Upload your original assets (hand-drawn, JPG, PNG) via our secure portal or WhatsApp."
  },
  {
    icon: <UserCheck className="w-6 h-6" />,
    title: "2. Technical Review",
    desc: "A production manager analyzes the design for geometric complexity and resolution requirements."
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "3. Execution",
    desc: "Our senior designers manually map every vector node or render production paths with pixel precision."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "4. Internal QC",
    desc: "The file is tested against virtual production simulators to ensure absolute geometric fidelity."
  },
  {
    icon: <Send className="w-6 h-6" />,
    title: "5. Delivery",
    desc: "The final production-ready assets are deployed to you within the requested turnaround window."
  }
];

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-12 md:py-24 px-6 md:px-10 border-b border-white/10">
          <div className="max-w-7xl mx-auto">
             <span className="text-gold text-xs font-black uppercase tracking-[0.4em] mb-4 block italic">The Factory Standard</span>
             <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6 md:mb-8 font-display">Global<br/><span className="text-white/20">Operational Flow.</span></h1>
             <p className="text-base md:text-xl text-white/40 max-w-2xl leading-relaxed font-light">
               We&apos;ve standardized the digitizing and vector conversion process to meet the extreme demands of industrial print shops.
             </p>
          </div>
        </section>

        <section className="py-12 md:py-24 px-6 md:px-10 relative">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8 md:space-y-12 relative">
               {/* Vertical Line Connector */}
               <div className="absolute left-[31px] top-4 bottom-4 w-px bg-white/10 hidden md:block"></div>
               
               {steps.map((step, i) => (
                 <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 md:gap-10 items-start relative z-10"
                 >
                   <div className="flex-shrink-0 w-16 h-16 bg-brand-bg border border-white/20 rounded-full flex items-center justify-center text-gold shadow-[0_0_20px_rgba(107,119,200,0.2)] group-hover:bg-gold group-hover:text-white transition-all">
                     {step.icon}
                   </div>
                   <div className="pt-2">
                     <h3 className="text-2xl font-black uppercase tracking-tight mb-2 font-display">{step.title}</h3>
                     <p className="text-white/50 leading-relaxed max-w-md italic font-light">{step.desc}</p>
                   </div>
                 </motion.div>
               ))}
            </div>

            <div className="mt-12 md:mt-24 p-8 md:p-12 bg-white/5 border border-white/10">
               <div className="flex items-center gap-3 text-gold mb-4">
                  <MailCheck className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gold italic">Ready for shipment</span>
               </div>
               <h3 className="text-3xl font-black font-display uppercase tracking-tighter mb-6">Experience Zero-Friction Production.</h3>
               <p className="text-white/40 mb-10 leading-relaxed font-light max-w-xl">
                 Most Quotations are processed, digitized, quality-checked, and delivered in under 12 hours. We operate 24/5 to ensure your production schedule never stops.
               </p>
               <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="px-10 py-5 bg-gradient-to-r from-gold to-pink text-white font-black uppercase text-xs tracking-widest hover:opacity-90 transition-opacity">
                    Upload Your Design
                  </Link>
                  <Link href="/services" className="px-10 py-5 border border-white/20 text-white font-black uppercase text-xs tracking-widest hover:bg-white/5 transition-colors">
                    Explore Services
                  </Link>
               </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
