'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Upload, Menu, X } from 'lucide-react';
import Image from 'next/image';

const navLinks = [
  { name: 'Services',     href: '/services'     },
  { name: 'Portfolio',    href: '/portfolio'    },
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'About',        href: '/about'        },
];

export default function Navbar() {
  const pathname  = usePathname();
  const [open, setOpen] = useState(false);

  // Close when route changes
  useEffect(() => { setOpen(false); }, [pathname]);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center justify-between px-5 lg:px-10 py-4 lg:py-5 border-b border-white/10 bg-brand-bg/80 backdrop-blur-md">
        {/* Logo */}
        <Link href="/" className="flex items-center group flex-shrink-0">
          <div className="relative h-10 w-36 lg:h-14 lg:w-52 transition-opacity group-hover:opacity-80">
            <Image
              src="/images/jaida-logo-cropped.png"
              alt="Jaida Pixelora"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop nav links — 1024 px and up only */}
        <div className="hidden lg:flex items-center gap-7 text-[11px] font-bold uppercase tracking-widest text-white/50">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap hover:text-gold transition-colors ${pathname === link.href ? 'text-gold' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop right buttons — 1024 px and up only */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="https://wa.me/your-number"
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all whitespace-nowrap"
          >
            <MessageSquare className="w-3 h-3" />
            WhatsApp
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-gold to-pink text-white rounded-full text-[10px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-[0_0_16px_rgba(107,119,200,0.3)] whitespace-nowrap"
          >
            <Upload className="w-3 h-3" />
            Send Artwork
          </Link>
        </div>

        {/* Mobile + Tablet: CTA pill + hamburger — below 1024 px */}
        <div className="flex lg:hidden items-center gap-2.5">
          <Link
            href="/contact"
            className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-gold to-pink text-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow-[0_0_12px_rgba(123,136,212,0.35)]"
          >
            <Upload className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Send Artwork</span>
            <span className="sm:hidden">Send</span>
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="p-2.5 rounded-md border border-white/25 text-white/70 hover:text-white hover:border-white/50 transition-all"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* ── Mobile / Tablet full-screen menu overlay ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col bg-[#07061A]/97 backdrop-blur-2xl"
            style={{ paddingTop: '68px' }}
          >
            {/* Wave-tinted top accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-[#A87DC8] to-pink" />

            {/* Nav items */}
            <div className="flex-1 overflow-y-auto px-6 pt-8 pb-6">
              <nav className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + i * 0.07, ease: 'easeOut' }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-start gap-4 py-5 border-b border-white/[0.07] group transition-all ${
                        pathname === link.href ? 'text-gold' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      <span className="text-[9px] font-black tracking-[0.45em] text-white/25 mt-1.5 w-5 flex-shrink-0">
                        0{i + 1}
                      </span>
                      <div>
                        <div className="text-2xl font-black uppercase tracking-tight leading-none">
                          {link.name}
                        </div>
                        {pathname === link.href && (
                          <div className="mt-1.5 h-0.5 w-8 bg-gradient-to-r from-gold to-pink" />
                        )}
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>

            {/* Bottom CTA strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="px-6 pb-10 pt-4 space-y-3 border-t border-white/[0.07]"
            >
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-3 w-full py-4 bg-gradient-to-r from-gold to-pink text-white font-black uppercase text-[11px] tracking-widest rounded-full"
              >
                <Upload className="w-4 h-4" />
                Send Artwork
              </Link>
              <Link
                href="https://wa.me/your-number"
                target="_blank"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-3 w-full py-4 border border-white/20 text-white font-black uppercase text-[11px] tracking-widest rounded-full hover:bg-white/5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Contact on WhatsApp
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
