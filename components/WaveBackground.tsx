'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useMotionValue, useSpring, useScroll } from 'motion/react';

const RIBBON_COUNT = 13;

// Measures the true page content height by reading the content wrapper,
// NOT document.scrollHeight — which includes the wave div itself and creates
// a circular dependency that inflates the page height.
function contentHeight(): number {
  const el = document.getElementById('page-content');
  return el ? el.scrollHeight : document.documentElement.scrollHeight;
}
const ATOM_COUNT  = 60;
const COLORS = ['#7B88D4', '#A87DC8', '#EDA8B6', '#C4B0DC', '#F0C4D4'];

function buildPath(
  cx: number, amp: number, segH: number, count: number, startX: number
): string {
  let d = `M ${startX.toFixed(1)} 0`;
  for (let i = 0; i < count; i++) {
    const y0 = i * segH;
    const yM = y0 + segH * 0.5;
    const y1 = y0 + segH;
    const dir = i % 2 === 0 ? 1 : -1;
    const xP = cx + dir * amp;
    d += ` C ${(cx + dir * amp * 0.09).toFixed(1)} ${(y0 + segH * 0.23).toFixed(1)},`;
    d += ` ${xP.toFixed(1)} ${(yM - segH * 0.08).toFixed(1)},`;
    d += ` ${xP.toFixed(1)} ${yM.toFixed(1)}`;
    d += ` C ${xP.toFixed(1)} ${(yM + segH * 0.08).toFixed(1)},`;
    d += ` ${(cx - dir * amp * 0.09).toFixed(1)} ${(y1 - segH * 0.23).toFixed(1)},`;
    d += ` ${cx.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d;
}

interface Ribbon { path: string; opacity: number; sw: number }
interface Atom {
  id: number; x: number; y: number;
  size: number; duration: number; delay: number;
  driftX: number; driftY: number; color: string;
}

export default function WaveBackground() {
  const [docH,     setDocH]     = useState(6000);
  const [ribbons,  setRibbons]  = useState<Ribbon[]>([]);
  const [mainPath, setMainPath] = useState('');
  const [atoms,    setAtoms]    = useState<Atom[]>([]);

  const pathRef        = useRef<SVGPathElement>(null);
  const startXRef      = useRef<number | null>(null); // persists across rebuilds
  const lastBuiltDhRef = useRef(0);                   // tracks last built doc height
  const { scrollY }    = useScroll();
  const pathname       = usePathname();

  // Smooth cursor motion values
  const cx  = useMotionValue(720);
  const cy  = useMotionValue(0);
  const scx = useSpring(cx, { stiffness: 180, damping: 28 });
  const scy = useSpring(cy, { stiffness: 180, damping: 28 });

  // Build (or rebuild) wave geometry for a given document height
  const buildWave = useRef((dh: number) => {
    const w = window.innerWidth;
    const h = window.innerHeight;

    const centreX = w / 2;
    const baseAmp = Math.min(w * 0.17, 230);
    const segH    = h * 0.92;
    // +4 extra oscillations so the wave always overshoots the page bottom
    const count   = Math.ceil(dh / segH) + 4;
    const spread  = Math.min(w * 0.044, 60);

    // Keep the same random start point on every rebuild so the shape is stable
    if (startXRef.current === null) {
      startXRef.current = centreX + (Math.random() - 0.5) * baseAmp * 0.35;
    }
    const startX = startXRef.current;

    setDocH(dh);
    lastBuiltDhRef.current = dh;

    const mp = buildPath(centreX, baseAmp, segH, count, startX);
    setMainPath(mp);

    const lines: Ribbon[] = Array.from({ length: RIBBON_COUNT }, (_, i) => {
      const t    = i / (RIBBON_COUNT - 1);
      const dist = Math.abs(t - 0.5) * 2;
      const amp  = baseAmp * (1 - dist * 0.18);
      const xOff = (t - 0.5) * spread * 2;
      return {
        path:    buildPath(centreX, amp, segH, count, startX + xOff * 0.32),
        opacity: Math.max(0.04, 1 - dist * 0.82),
        sw:      1.4 + (1 - dist) * 3.2,
      };
    });
    setRibbons(lines);
    cx.set(centreX);
    cy.set(0);
  });

  // Initial build + ResizeObserver on the CONTENT wrapper (not document.body).
  // Observing the content wrapper avoids the circular dependency where the wave
  // div's own height inflates document.scrollHeight.
  useEffect(() => {
    buildWave.current(contentHeight());

    const target = document.getElementById('page-content') ?? document.body;
    const ro = new ResizeObserver(() => {
      const newDh = contentHeight();
      setDocH(newDh);
      // Rebuild whenever height changes by more than 30 px in either direction
      if (Math.abs(newDh - lastBuiltDhRef.current) > 30) {
        buildWave.current(newDh);
      }
    });
    ro.observe(target);
    return () => ro.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Explicit rebuild on every Next.js client-side navigation.
  useEffect(() => {
    if (startXRef.current === null) return;
    const t = setTimeout(() => buildWave.current(contentHeight()), 120);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Once the hidden reference path is in the DOM, generate atoms & wire scroll
  useEffect(() => {
    const node = pathRef.current;
    if (!node || !mainPath) return;

    const totalLen = node.getTotalLength();

    // Place atoms along the path
    const atomList: Atom[] = Array.from({ length: ATOM_COUNT }, (_, i) => {
      const t  = (i + 0.5 + (Math.random() - 0.5) * 0.6) / ATOM_COUNT;
      const pt = node.getPointAtLength(Math.min(Math.max(t, 0), 0.999) * totalLen);
      return {
        id:       i,
        x:        pt.x,
        y:        pt.y,
        size:     Math.random() * 2.8 + 1,
        duration: Math.random() * 3.5 + 2.5,
        delay:    Math.random() * 9,
        driftX:   (Math.random() - 0.5) * 110,
        driftY:   (Math.random() - 0.5) * 55 - 15,
        color:    COLORS[Math.floor(Math.random() * COLORS.length)],
      };
    });
    setAtoms(atomList);

    // Cursor tracks scroll progress through the wave
    const unsub = scrollY.on('change', (y) => {
      const h      = window.innerHeight;
      const maxScr = Math.max(1, contentHeight() - h);
      const progress = Math.min(1, y / maxScr);
      const pt = node.getPointAtLength(progress * totalLen);
      cx.set(pt.x);
      cy.set(pt.y);
    });
    return unsub;
  }, [mainPath, scrollY, cx, cy]);

  if (!mainPath) return null;

  return (
    <div
      className="absolute top-0 left-0 w-full pointer-events-none overflow-hidden"
      style={{ height: docH, zIndex: 0 }}
    >
      <svg width="100%" height={docH} style={{ display: 'block' }}>
        <defs>
          {/* Glow for ribbon */}
          <filter id="rw-glow" x="-400%" y="-5%" width="900%" height="110%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="4"  result="b2" />
            <feMerge>
              <feMergeNode in="b1" /><feMergeNode in="b2" /><feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Big bloom for cursor */}
          <filter id="cursor-bloom" x="-400%" y="-400%" width="900%" height="900%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="22" />
          </filter>
          {/* Atom drop-shadow filter */}
          <filter id="atom-f" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" />
          </filter>
          {/* Main gradient — colour shifts as you scroll deeper */}
          <linearGradient id="wg" x1="0" y1="0" x2="0" y2={docH} gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#7B88D4" />
            <stop offset="40%"  stopColor="#A87DC8" />
            <stop offset="100%" stopColor="#EDA8B6" />
          </linearGradient>
        </defs>

        {/* ── Layer 1: massive ambient wash ── */}
        <path d={mainPath} fill="none" stroke="url(#wg)" strokeWidth={160} opacity={0.038} />

        {/* ── Layer 2: outer glow pass ── */}
        <path d={mainPath} fill="none" stroke="url(#wg)" strokeWidth={34}  opacity={0.16} filter="url(#rw-glow)" />

        {/* ── Layer 3: the 13 ribbon lines ── */}
        {ribbons.map((r, i) => (
          <path
            key={i}
            d={r.path}
            fill="none"
            stroke="url(#wg)"
            strokeWidth={r.sw}
            opacity={r.opacity * 0.80}
            strokeLinecap="round"
          />
        ))}

        {/* Hidden path — used for getTotalLength / getPointAtLength */}
        <path ref={pathRef} d={mainPath} fill="none" stroke="transparent" />

        {/* ── Layer 4: sparkling atoms along the wave ── */}
        {atoms.map((a) => (
          <motion.g
            key={a.id}
            style={{ x: a.x, y: a.y }}
            animate={{
              x: [a.x, a.x + a.driftX, a.x + a.driftX * 0.4, a.x],
              y: [a.y, a.y + a.driftY, a.y - a.driftY * 0.25, a.y],
              opacity: [0, 0.9, 0.5, 0],
              scale: [0.2, 1.1, 0.8, 0.1],
            }}
            transition={{
              duration: a.duration,
              delay: a.delay,
              repeat: Infinity,
              repeatDelay: 0.4 + Math.random() * 2.5,
              ease: 'easeInOut',
            }}
          >
            {/* Soft glow halo */}
            <circle r={a.size * 2.5} fill={a.color} opacity={0.25} filter="url(#atom-f)" />
            {/* Bright core */}
            <circle r={a.size} fill={a.color} opacity={0.95} />
            {/* White hot centre */}
            <circle r={a.size * 0.4} fill="#ffffff" opacity={0.85} />
          </motion.g>
        ))}

        {/* ── Layer 5: scroll-tracking cursor ── */}
        <motion.g style={{ x: scx, y: scy }}>
          {/* Large bloom */}
          <circle r={50} fill="#8B7DC8" opacity={0.10} filter="url(#cursor-bloom)" />
          {/* Outer ring */}
          <motion.circle
            r={18}
            fill="none"
            stroke="url(#wg)"
            strokeWidth={0.8}
            opacity={0.5}
            animate={{ r: [16, 22, 16], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Mid fill */}
          <circle r={9} fill="#A87DC8" opacity={0.55} />
          {/* Pulsing white core */}
          <motion.circle
            r={4}
            fill="#ffffff"
            opacity={0.95}
            animate={{ r: [3.5, 6, 3.5], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Four spark spokes */}
          {[0, 90, 180, 270].map((deg, k) => (
            <motion.line
              key={k}
              x1={0} y1={0}
              x2={(Math.cos((deg * Math.PI) / 180) * 22).toFixed(1)}
              y2={(Math.sin((deg * Math.PI) / 180) * 22).toFixed(1)}
              stroke={k % 2 === 0 ? '#7B88D4' : '#EDA8B6'}
              strokeWidth={1}
              strokeLinecap="round"
              animate={{ opacity: [0, 0.7, 0], scaleX: [0.2, 1, 0.2], scaleY: [0.2, 1, 0.2] }}
              transition={{ duration: 1.6, delay: k * 0.18, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </motion.g>
      </svg>
    </div>
  );
}
