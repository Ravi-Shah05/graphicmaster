'use client';

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

const NODES = [
  { y: 18, color: '#7B88D4' },
  { y: 50, color: '#9E84C6' },
  { y: 82, color: '#EDA8B6' },
];

interface Particle {
  id: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  color: string;
}

export default function NeonSpine() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 24 }, (_, i) => {
        const node = NODES[i % NODES.length];
        return {
          id: i,
          y: node.y + (Math.random() - 0.5) * 18,
          size: Math.random() * 2.5 + 0.8,
          duration: Math.random() * 3 + 2.5,
          delay: Math.random() * 6,
          drift: Math.random() * 90 + 30,
          color: node.color,
        };
      })
    );
  }, []);

  return (
    <div
      className="fixed top-0 bottom-0 z-0 pointer-events-none hidden md:block"
      style={{ left: 'clamp(20px, 2.8vw, 48px)', width: '1px' }}
    >
      {/* Wide ambient haze */}
      <div
        className="absolute inset-y-0"
        style={{
          width: '40px',
          left: '-20px',
          background:
            'linear-gradient(to bottom, rgba(123,136,212,0.22) 0%, rgba(158,132,198,0.14) 50%, rgba(237,168,182,0.22) 100%)',
          filter: 'blur(14px)',
        }}
      />
      {/* Mid glow */}
      <div
        className="absolute inset-y-0"
        style={{
          width: '10px',
          left: '-5px',
          background:
            'linear-gradient(to bottom, rgba(123,136,212,0.65) 0%, rgba(158,132,198,0.45) 50%, rgba(237,168,182,0.65) 100%)',
          filter: 'blur(3px)',
        }}
      />
      {/* Sharp spine line */}
      <div
        className="absolute inset-y-0 w-px"
        style={{
          background:
            'linear-gradient(to bottom, #7B88D4 0%, #9E84C6 50%, #EDA8B6 100%)',
          opacity: 0.9,
        }}
      />

      {/* Hotspot nodes */}
      {NODES.map((node, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            top: `${node.y}vh`,
            left: '-6px',
            width: '13px',
            height: '13px',
            backgroundColor: node.color,
            boxShadow: `0 0 12px ${node.color}, 0 0 30px ${node.color}BB, 0 0 60px ${node.color}55`,
            transform: 'translateY(-50%)',
          }}
          animate={{ scale: [1, 1.7, 1], opacity: [0.85, 1, 0.85] }}
          transition={{
            duration: 2.5 + i * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.9,
          }}
        />
      ))}

      {/* Ring pulse around each node */}
      {NODES.map((node, i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute rounded-full border"
          style={{
            top: `${node.y}vh`,
            left: '-16px',
            width: '33px',
            height: '33px',
            borderColor: node.color,
            borderWidth: '1.5px',
            transform: 'translateY(-50%)',
            boxShadow: `0 0 8px ${node.color}60`,
          }}
          animate={{ scale: [0.5, 2], opacity: [0.7, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeOut',
            delay: i * 0.9 + 0.3,
          }}
        />
      ))}

      {/* Drifting particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            top: `${p.y}vh`,
            left: '0px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}, 0 0 ${p.size * 6}px ${p.color}60`,
          }}
          animate={{
            x: [0, p.drift],
            opacity: [0, 0.85, 0],
            scale: [0.4, 1, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 1.5 + 0.5,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}
