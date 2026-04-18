'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export default function PremiumCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const animationFrameRef = useRef<number>();
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768 || 'ontouchstart' in window);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Smooth animation using requestAnimationFrame
  const animateCursor = useCallback(() => {
    if (!cursorRef.current || !ringRef.current) return;

    // Inner dot follows mouse quickly (high lerp factor)
    const cursorLerp = 0.15;
    const ringLerp = 0.08; // Outer ring follows with delay

    setCursorPosition(prev => ({
      x: prev.x + (mousePosition.x - prev.x) * cursorLerp,
      y: prev.y + (mousePosition.y - prev.y) * cursorLerp,
    }));

    setRingPosition(prev => ({
      x: prev.x + (mousePosition.x - prev.x) * ringLerp,
      y: prev.y + (mousePosition.y - prev.y) * ringLerp,
    }));

    animationFrameRef.current = requestAnimationFrame(animateCursor);
  }, [mousePosition]);

  // Mouse move handler
  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
    setIsVisible(true);
  }, []);

  // Mouse leave handler (hide cursor when leaving window)
  const handleMouseLeave = useCallback(() => {
    setIsVisible(false);
  }, []);

  // Hover detection with magnetic effect
  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const isInteractive = target.closest('button, a, [role="button"], input, textarea, .project-card, .skill-item, .contact-item');

    if (isInteractive) {
      setIsHovering(true);

      // Magnetic effect - slightly move cursor toward element
      const rect = (isInteractive as Element).getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const magneticStrength = 0.3;

      setMousePosition(prev => ({
        x: prev.x + (centerX - prev.x) * magneticStrength,
        y: prev.y + (centerY - prev.y) * magneticStrength,
      }));
    } else {
      setIsHovering(false);
    }
  }, []);

  // Setup event listeners
  useEffect(() => {
    if (isMobile) return; // Don't add listeners on mobile

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Start animation loop
    animationFrameRef.current = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [handleMouseMove, handleMouseOver, handleMouseLeave, animateCursor, isMobile]);

  // Don't render on mobile
  if (isMobile) return null;

  return (
    <>
      {/* Inner dot - follows mouse quickly */}
      <div
        ref={cursorRef}
        className={`pointer-events-none fixed z-50 transition-all duration-200 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className={`w-2 h-2 rounded-full transition-all duration-200 ease-out ${
            isHovering
              ? 'w-3 h-3 bg-neon-blue shadow-lg shadow-neon-blue/60 scale-125'
              : 'bg-neon-blue dark:bg-neon-blue/80 light:bg-gray-900'
          }`}
          style={{
            mixBlendMode: 'difference',
          }}
        />
      </div>

      {/* Outer ring - follows with delay */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed z-40 transition-all duration-300 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: ringPosition.x,
          top: ringPosition.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className={`w-8 h-8 rounded-full border-2 transition-all duration-300 ease-out ${
            isHovering
              ? 'w-12 h-12 border-neon-blue/70 shadow-xl shadow-neon-blue/40 scale-110'
              : 'border-neon-blue/50 dark:border-neon-blue/40 light:border-gray-400'
          }`}
          style={{
            mixBlendMode: 'exclusion',
            backdropFilter: isHovering ? 'blur(2px)' : 'none',
          }}
        />
      </div>

      {/* Glow effect on hover */}
      {isHovering && (
        <div
          className="pointer-events-none fixed z-30 rounded-full transition-all duration-300 ease-out"
          style={{
            left: ringPosition.x,
            top: ringPosition.y,
            width: '60px',
            height: '60px',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, transparent 70%)',
            filter: 'blur(8px)',
          }}
        />
      )}
    </>
  );
}
