'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { MessageSquare, Upload } from 'lucide-react';

const navLinks = [
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-10 py-6 border-b border-white/10 bg-brand-bg/80 backdrop-blur-md">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 bg-gold rounded-sm flex items-center justify-center transition-transform group-hover:rotate-12">
          <span className="text-black font-black text-xl italic leading-none">J</span>
        </div>
        <span className="text-xl font-bold tracking-tighter uppercase font-display">
          jaida<span className="text-gold">pixelora</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-white/50">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`hover:text-gold transition-colors ${
              pathname === link.href ? 'text-gold' : ''
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="https://wa.me/your-number"
          target="_blank"
          className="hidden sm:flex items-center gap-2 px-4 py-2 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all"
        >
          <MessageSquare className="w-3 h-3" />
          WhatsApp
        </Link>
        <Link
          href="/contact"
          className="px-6 py-2 bg-gold text-black rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-yellow-400 transition-colors flex items-center gap-2"
        >
          <Upload className="w-3 h-3" />
          <span className="hidden xs:inline">Send Artwork</span>
        </Link>
      </div>
    </nav>
  );
}
