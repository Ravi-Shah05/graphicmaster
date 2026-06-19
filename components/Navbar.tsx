'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { MessageSquare, Upload } from 'lucide-react';
import Image from 'next/image';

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
      <Link href="/" className="flex items-center group">
        <div className="relative h-14 w-52 transition-opacity group-hover:opacity-80">
          <Image
            src="/images/jaida-logo-cropped.png"
            alt="Jaida Pixelora"
            fill
            className="object-contain object-left"
            priority
          />
        </div>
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
          className="px-6 py-2 bg-gradient-to-r from-gold to-pink text-white rounded-full text-[10px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center gap-2 shadow-[0_0_16px_rgba(107,119,200,0.3)]"
        >
          <Upload className="w-3 h-3" />
          <span className="hidden xs:inline">Send Artwork</span>
        </Link>
      </div>
    </nav>
  );
}
