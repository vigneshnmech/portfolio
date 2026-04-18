'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';

const roles = [
  "Mechanical Engineer",
  "Problem Solver",
  "Innovation Driver",
  "Future Builder",
  "Creative Thinker"
];

const institutions = [
  "BANNARI AMMAN INSTITUTE OF TECHNOLOGY",
  "Mechanical Engineering Student",
  "3rd Year Undergraduate",
  "Engineering Excellence",
  "Innovation Hub"
];

export default function Profile() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentInstitutionIndex, setCurrentInstitutionIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Cycle through roles every 3 seconds
  useEffect(() => {
    const roleInterval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setIsAnimating(false);
      }, 400);
    }, 3500);

    return () => clearInterval(roleInterval);
  }, []);

  // Cycle through institutions every 4 seconds (offset from roles)
  useEffect(() => {
    const institutionInterval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentInstitutionIndex((prev) => (prev + 1) % institutions.length);
        setIsAnimating(false);
      }, 400);
    }, 4500);

    return () => clearInterval(institutionInterval);
  }, []);

  return (
    <section ref={ref} id="profile" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y, scale }}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" as const }}
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src="/hero-bg.jpeg"
          alt="Hero Background"
          fill
          className="object-cover object-center"
          priority
          quality={100}
        />
      </motion.div>

      {/* Cinematic Dark Overlay */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-[var(--bg-primary)]"
      />

      {/* Subtle Grid / Texture could go here or Neon Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--shadow-color)_0%,_transparent_60%)] mix-blend-screen opacity-50" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2, ease: "easeInOut" as const }}
        >
          <motion.h1
            className="text-[12vw] md:text-[8rem] lg:text-[10rem] font-black mb-2 leading-none tracking-tighter"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, var(--text-secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 10px 40px rgba(0,0,0,0.5)',
            }}
          >
            VIGNESH
          </motion.h1>
        </motion.div>

        {/* Dynamic Titles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeInOut" as const }}
          className="space-y-4 mb-10 w-full max-w-3xl"
        >
          <div className="relative h-10 md:h-14 overflow-hidden flex justify-center">
            <motion.p
              key={`role-${currentRoleIndex}`}
              initial={{ y: 50, opacity: 0, rotateX: -60 }}
              animate={{
                y: isAnimating ? -50 : 0,
                opacity: isAnimating ? 0 : 1,
                rotateX: isAnimating ? 60 : 0
              }}
              exit={{ y: -50, opacity: 0, rotateX: 60 }}
              transition={{
                duration: 0.8,
                ease: "easeInOut" as const,
              }}
              className="absolute text-2xl md:text-4xl font-bold tracking-tight"
              style={{
                background: 'linear-gradient(135deg, var(--neon-blue) 0%, var(--neon-purple) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {roles[currentRoleIndex]}
            </motion.p>
          </div>

          <div className="relative h-6 md:h-8 overflow-hidden flex justify-center">
            <motion.p
              key={`institution-${currentInstitutionIndex}`}
              initial={{ y: 30, opacity: 0 }}
              animate={{
                y: isAnimating ? -30 : 0,
                opacity: isAnimating ? 0 : 1,
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut" as const,
                delay: 0.1
              }}
              className="absolute text-sm md:text-lg text-[var(--text-tertiary)] tracking-[0.2em] uppercase font-medium"
            >
              {institutions[currentInstitutionIndex]}
            </motion.p>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeInOut" as const }}
          className="text-base md:text-xl text-[var(--text-secondary)] mb-12 max-w-2xl mx-auto leading-relaxed font-light"
        >
          Passionate about innovation and excellence. Building amazing solutions through mechanical engineering and creative problem-solving.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeInOut" as const }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-full font-semibold text-[var(--bg-primary)] overflow-hidden"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-300 ease-out group-hover:scale-110"></span>
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-neon-purple to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></span>
            <span className="relative flex items-center justify-center gap-2">
              View My Work
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </motion.a>
          
          <motion.a
            href="#contacts"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full font-semibold border border-[var(--border)] text-[var(--text-primary)] backdrop-blur-md bg-[var(--bg-secondary)]/30 hover:bg-[var(--bg-secondary)]/60 hover:border-neon-blue/50 transition-all duration-300 shadow-lg"
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-[var(--text-tertiary)] font-medium">Scroll</span>
        <motion.div
          className="w-6 h-10 border border-[var(--text-tertiary)] rounded-full flex justify-center p-1"
        >
          <motion.div
            animate={{ y: [0, 16, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" as const }}
            className="w-1 h-2 bg-neon-blue rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}