'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Clock, MapPin, CheckCircle } from 'lucide-react';
import { paymentMethods } from '@/lib/payment-methods';
import { useState } from 'react';

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-x divide-white/10 min-h-screen">
          {/* Left Side: General Contact Info */}
          <section className="p-10 lg:p-20 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold text-xs font-black uppercase tracking-[0.4em] mb-4 block italic">Production Desk</span>
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 font-display">Let&apos;s Talk<br/><span className="text-white/20">Production.</span></h1>
              <p className="text-xl text-white/40 max-w-md leading-relaxed font-light mb-12">
                Have a rush job? Our rapid response team is standing by. We operate on a global 24/5 schedule to support all time zones.
              </p>

              <div className="grid grid-cols-1 gap-10">
                <div className="group">
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4">Direct Communication</div>
                  <a href="https://wa.me/919913079900" className="flex items-center gap-6 group-hover:translate-x-2 transition-transform">
                    <div className="w-14 h-14 bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xl font-black font-display uppercase tracking-tight">WhatsApp Instant</div>
                      <div className="text-sm text-white/40">+91 99130 79900 · Response time ~5 mins</div>
                    </div>
                  </a>
                </div>

                <div className="group">
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4">Email Desks</div>
                  <div className="space-y-4">
                    <a href="mailto:support@jaidapixelora.com" className="flex items-center gap-6 group-hover:translate-x-2 transition-transform">
                      <div className="w-14 h-14 bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xl font-black font-display uppercase tracking-tight italic">Support Desk</div>
                        <div className="text-sm text-white/40">support@jaidapixelora.com</div>
                      </div>
                    </a>
                    <a href="mailto:jaimin.rana@jaidapixelora.com" className="flex items-center gap-6 group-hover:translate-x-2 transition-transform">
                      <div className="w-14 h-14 bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-xl font-black font-display uppercase tracking-tight italic">Project Lead</div>
                        <div className="text-sm text-white/40">jaimin.rana@jaidapixelora.com</div>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="group">
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4">Studio Address</div>
                  <div className="flex items-center gap-6 group-hover:translate-x-2 transition-transform">
                    <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-gold">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xl font-black font-display uppercase tracking-tight">Stittsville</div>
                      <div className="text-sm text-white/40 uppercase tracking-widest text-[10px]">103 maize street, Stittsville, K2S2T3</div>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-4">Accepted Payment Methods</div>
                  <p className="text-sm text-white/40 mb-5">
                    PayPal: <a href="mailto:support@jaidapixelora.com" className="text-gold hover:underline">support@jaidapixelora.com</a>
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {paymentMethods.map(({ name, Icon, color }) => (
                      <div
                        key={name}
                        title={name}
                        className="aspect-[4/3] bg-white rounded-lg shadow-[0_8px_20px_-6px_rgba(0,0,0,0.4)] flex items-center justify-center p-4 hover:scale-105 transition-transform"
                      >
                        <Icon className="w-full h-full max-w-[36px] max-h-[36px]" style={{ color }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Right Side: Upload Form */}
          <section className="bg-brand-card p-10 lg:p-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="max-w-xl mx-auto"
            >
              {!isSubmitted ? (
                <>
                  <div className="mb-12">
                    <h2 className="text-4xl font-black uppercase tracking-tight mb-4 font-display">Submit Artwork</h2>
                    <p className="text-sm text-white/40 leading-relaxed font-light italic border-l-2 border-gold pl-6">
                      Upload your source files, and our technicians will perform a technical assessment and provide a quote/timeline within the hour.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Company Name</label>
                        <input required type="text" className="w-full bg-black border border-white/10 px-4 py-3 text-sm focus:border-gold outline-none transition-colors" placeholder="e.g. Acme Print Co" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Point of Contact</label>
                        <input required type="text" className="w-full bg-black border border-white/10 px-4 py-3 text-sm focus:border-gold outline-none transition-colors" placeholder="John Doe" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Email Address</label>
                      <input required type="email" className="w-full bg-black border border-white/10 px-4 py-3 text-sm focus:border-gold outline-none transition-colors" placeholder="production@yourdomain.com" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Project Type</label>
                      <select className="w-full bg-black border border-white/10 px-4 py-3 text-sm focus:border-gold outline-none transition-colors appearance-none">
                        <option>Embroidery Digitizing</option>
                        <option>Vector Conversion</option>
                        <option>3D Puff Project</option>
                        <option>Logo Redraw</option>
                        <option>Other / Mixed Task</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Artwork Upload</label>
                      <div className="border-2 border-dashed border-white/10 py-16 text-center bg-black/40 hover:border-gold/30 transition-all cursor-pointer">
                        <div className="text-white/20 text-[10px] font-black uppercase tracking-[0.2em] group-hover:text-gold">
                          Drag Files Here or Click to Browse
                        </div>
                        <div className="text-[8px] text-white/10 mt-2">Max 50MB (JPG, PNG, PDF, AI, PSD)</div>
                        <input type="file" className="hidden" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Instructions / Notes</label>
                      <textarea className="w-full bg-black border border-white/10 px-4 py-3 text-sm focus:border-gold outline-none transition-colors min-h-[120px]" placeholder="Specific garments, thread colors, or deadline concerns..."></textarea>
                    </div>

                    <div className="pt-4">
                      <button type="submit" className="w-full py-5 bg-gradient-to-r from-gold to-pink text-white font-black uppercase text-xs tracking-[0.3em] hover:opacity-90 transition-opacity shadow-[0_20px_40px_-10px_rgba(107,119,200,0.3)]">
                        Launch Production Quotation
                      </button>
                    </div>

                    <div className="flex items-center gap-2 justify-center text-[10px] font-bold text-white/20 uppercase tracking-widest">
                       <Clock className="w-3 h-3" />
                       Typical assessment window: 15-30 mins
                    </div>
                  </form>
                </>
              ) : (
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-gradient-to-br from-gold to-pink p-12 text-white text-center"
                >
                  <CheckCircle className="w-16 h-16 mx-auto mb-6" />
                  <h2 className="text-4xl font-black uppercase tracking-tighter mb-4 font-display">Files Transmitted.</h2>
                  <p className="text-sm font-bold leading-relaxed mb-8">
                    Our technical desk has received your request. A technician is currently reviewing your artwork for compatibility and stitch planning.
                  </p>
                  <button onClick={() => setIsSubmitted(false)} className="px-8 py-3 bg-black text-white font-black uppercase text-[10px] tracking-widest">
                    Submit Another File
                  </button>
                </motion.div>
              )}
            </motion.div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
