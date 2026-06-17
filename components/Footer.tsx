import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="px-6 md:px-10 py-10 border-t border-white/10 bg-brand-bg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-gold rounded-sm flex items-center justify-center">
              <span className="text-black font-black text-sm italic">J</span>
            </div>
            <span className="text-lg font-bold tracking-tighter uppercase font-display">
              jaida<span className="text-gold">pixelora</span>
            </span>
          </div>
          <p className="text-sm text-white/40 max-w-sm font-light">
            Global production partner for technical digital mapping and vector reconstruction. 
            High-fidelity quality for digital and physical production worldwide.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-x-12 gap-y-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 md:justify-end">
          <div className="flex flex-col gap-2">
            <span className="text-white/60">Expertise</span>
            <Link href="/services" className="hover:text-gold">Digital Mapping</Link>
            <Link href="/services" className="hover:text-gold">Vector Reconstruction</Link>
            <Link href="/services" className="hover:text-gold">Visual Recovery</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-white/60">Company</span>
            <Link href="/portfolio" className="hover:text-gold">Portfolio</Link>
            <Link href="/how-it-works" className="hover:text-gold">Process</Link>
            <Link href="/about" className="hover:text-gold">About Us</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-white/60">Support</span>
            <Link href="/contact" className="hover:text-gold">Contact</Link>
            <Link href="https://wa.me/your-number" className="hover:text-gold">WhatsApp</Link>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
        <div className="flex gap-8 mb-4 md:mb-0">
          <span>Global Service Office</span>
          <span className="text-white/40">Production Desk: +1 (555) 092-4412</span>
        </div>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-white">Privacy</Link>
          <Link href="#" className="hover:text-white">Terms</Link>
          <span className="text-white/10 italic">©2024 JAIDA PIXELORA™</span>
        </div>
      </div>
      
      {/* Sticky Mobile WhatsApp CTA */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <Link 
          href="https://wa.me/your-number" 
          target="_blank"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl border-4 border-black animate-bounce"
        >
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
        </Link>
      </div>
    </footer>
  );
}
