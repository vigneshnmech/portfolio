'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function PremiumCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const trailRef = useRef<Array<{ x: number; y: number }>>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Add to trail (keep only last 15 points)
      trailRef.current.push({ x: e.clientX, y: e.clientY });
      if (trailRef.current.length > 15) {
        trailRef.current.shift();
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = target.closest('button, a, [role="button"], input, textarea');
      setIsHovering(!!isClickable);
    };

    const handleMouseOut = () => {
      setIsHovering(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ duration: 0, type: 'tween' }}
        className="pointer-events-none fixed z-50"
        style={{
          width: isHovering ? '20px' : '12px',
          height: isHovering ? '20px' : '12px',
          marginLeft: isHovering ? '-10px' : '-6px',
          marginTop: isHovering ? '-10px' : '-6px',
        }}
      >
        <div
          className={`w-full h-full rounded-full transition-all duration-200 ${
            isHovering
              ? 'bg-neon-blue shadow-lg shadow-neon-blue/50'
              : 'dark:bg-neon-blue/60 light:bg-gray-900'
          }`}
        />
      </motion.div>

      {/* Outer ring */}
      <motion.div
        animate={{
          x: position.x,
          y: position.y,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ duration: 0.15, type: 'tween' }}
        className="pointer-events-none fixed z-50"
        style={{
          width: isHovering ? '40px' : '32px',
          height: isHovering ? '40px' : '32px',
          marginLeft: isHovering ? '-20px' : '-16px',
          marginTop: isHovering ? '-20px' : '-16px',
        }}
      >
        <div
          className={`w-full h-full rounded-full border-2 transition-all duration-200 ${
            isHovering
              ? 'border-neon-blue/80 shadow-lg shadow-neon-blue/30'
              : 'dark:border-neon-blue/40 light:border-gray-400'
          }`}
        />
      </motion.div>

      {/* Trail particles */}
      {trailRef.current.map((point, idx) => (
        <motion.div
          key={idx}
          animate={{ opacity: 0 }}
          initial={{ opacity: 0.4 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none fixed z-40 rounded-full"
          style={{
            x: point.x,
            y: point.y,
            width: '4px',
            height: '4px',
            marginLeft: '-2px',
            marginTop: '-2px',
          }}
        >
          <div className="w-full h-full rounded-full dark:bg-neon-purple/30 light:bg-gray-400/30" />
        </motion.div>
      ))}
    </>
  );
}
