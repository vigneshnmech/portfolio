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

  const y = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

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
      }, 300);
    }, 3000);

    return () => clearInterval(roleInterval);
  }, []);

  // Cycle through institutions every 4 seconds (offset from roles)
  useEffect(() => {
    const institutionInterval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentInstitutionIndex((prev) => (prev + 1) % institutions.length);
        setIsAnimating(false);
      }, 300);
    }, 4000);

    return () => clearInterval(institutionInterval);
  }, []);

  return (
    <section ref={ref} id="profile" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src="/hero-bg.jpeg"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
          quality={100}
        />
      </motion.div>

      {/* Dark Gradient Overlay */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)]/40 via-[var(--bg-primary)]/60 to-[var(--bg-primary)]"
      />

      {/* Neon Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,212,255,0.05)_0%,_transparent_70%)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-tight"
            style={{
              background: 'linear-gradient(135deg, var(--neon-blue) 0%, var(--neon-purple) 50%, var(--neon-pink) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 30px rgba(0, 212, 255, 0.3)',
            }}
          >
            VIGNESH
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3 mb-8"
        >
          {/* Dynamic Role Title */}
          <div className="relative h-8 md:h-10 overflow-hidden">
            <motion.p
              key={`role-${currentRoleIndex}`}
              initial={{ y: 40, opacity: 0, rotateX: -90 }}
              animate={{
                y: isAnimating ? -40 : 0,
                opacity: isAnimating ? 0 : 1,
                rotateX: isAnimating ? 90 : 0
              }}
              exit={{
                y: -40,
                opacity: 0,
                rotateX: -90
              }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
                type: "tween"
              }}
              className="absolute inset-0 text-xl md:text-2xl font-semibold text-[var(--text-secondary)] flex items-center justify-center"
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

          {/* Dynamic Institution Title */}
          <div className="relative h-6 md:h-8 overflow-hidden">
            <motion.p
              key={`institution-${currentInstitutionIndex}`}
              initial={{ y: 30, opacity: 0, scale: 0.8 }}
              animate={{
                y: isAnimating ? -30 : 0,
                opacity: isAnimating ? 0 : 1,
                scale: isAnimating ? 0.8 : 1
              }}
              exit={{
                y: -30,
                opacity: 0,
                scale: 0.8
              }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.1
              }}
              className="absolute inset-0 text-sm md:text-lg text-[var(--text-tertiary)] tracking-wider flex items-center justify-center"
            >
              {institutions[currentInstitutionIndex]}
            </motion.p>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-base md:text-lg text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Passionate about innovation and excellence. Building amazing solutions through mechanical engineering and creative problem-solving.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full font-semibold bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:shadow-lg transition-all duration-300"
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contacts"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full font-semibold border-2 border-[var(--neon-blue)] text-[var(--neon-blue)] hover:bg-[var(--neon-blue)]/10 transition-all duration-300"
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
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[var(--neon-blue)] rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2.5 bg-[var(--neon-blue)] rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}