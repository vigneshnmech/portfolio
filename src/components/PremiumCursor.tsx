'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export default function PremiumCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });
  const [ringPosition, setRingPosition] = useState({ x: -100, y: -100 });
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

    // Inner dot follows mouse smoothly
    const cursorLerp = 0.25;
    // Outer ring creates the smooth trail
    const ringLerp = 0.1; 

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

  // Hover detection
  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const isInteractive = target.closest('button, a, [role="button"], input, textarea, .project-card, .skill-item, .contact-item');

    if (isInteractive) {
      setIsHovering(true);
    } else {
      setIsHovering(false);
    }
  }, []);

  // Setup event listeners
  useEffect(() => {
    if (isMobile) return;

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Initial position without animation delay by setting it directly once
    const handleInitialMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      setRingPosition({ x: e.clientX, y: e.clientY });
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      window.removeEventListener('mousemove', handleInitialMove);
    };
    window.addEventListener('mousemove', handleInitialMove);

    // Start animation loop
    animationFrameRef.current = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousemove', handleInitialMove);

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [handleMouseMove, handleMouseOver, handleMouseLeave, animateCursor, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Inner dot */}
      <div
        ref={cursorRef}
        className={`pointer-events-none fixed z-[9999] transition-opacity duration-300 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: cursorPosition.x,
          top: cursorPosition.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className={`rounded-full transition-all duration-300 ease-[0.65,0,0.35,1] ${
            isHovering
              ? 'w-1 h-1 bg-transparent' // disappear inner dot on hover
              : 'w-2 h-2 bg-neon-blue drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]'
          }`}
        />
      </div>

      {/* Outer ring */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed z-[9998] transition-opacity duration-300 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: ringPosition.x,
          top: ringPosition.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className={`rounded-full transition-all duration-300 ease-[0.65,0,0.35,1] flex items-center justify-center ${
            isHovering
              ? 'w-16 h-16 border-[1.5px] border-neon-blue/80 bg-neon-blue/10 backdrop-blur-[2px] shadow-[0_0_20px_rgba(0,240,255,0.3)]'
              : 'w-8 h-8 border border-neon-blue/50'
          }`}
        />
      </div>
    </>
  );
}
