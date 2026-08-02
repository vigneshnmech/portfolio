'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function Profile() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} id="profile" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/hero-bg.jpeg"
          alt="Hero Background"
          fill
          className="object-cover object-center w-full h-full"
          priority
          quality={100}
        />
      </div>

      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-[var(--bg-primary)]/95" />

        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-20 w-72 h-72 bg-neon-blue/5 rounded-full blur-[100px] pointer-events-none"
        />
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none"
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeInOut' as const }}
          className="mb-8 flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md"
        >
          <div className="h-10 w-10 overflow-hidden rounded-full border border-neon-blue/40">
            <Image src="/vignesh.jpeg" alt="Vignesh" width={40} height={40} className="h-full w-full object-cover" priority />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-white">Mechanical Engineer • 4th Year</p>
            <p className="text-xs text-[var(--text-secondary)]">Automotive • Manufacturing • Process Improvement</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeInOut' as const }}
        >
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-2 leading-none tracking-tighter"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, var(--text-secondary) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            VIGNESH N
          </motion.h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeInOut' as const }}
          className="mb-10 w-full max-w-3xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: 'easeInOut' as const }}
            className="text-2xl md:text-4xl font-bold tracking-tight"
            style={{
              background: 'linear-gradient(135deg, var(--neon-blue) 0%, var(--neon-purple) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Mechanical Engineering Undergraduate
          </motion.p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: 'easeInOut' as const }}
          className="text-base md:text-xl text-[var(--text-secondary)] mb-8 max-w-3xl mx-auto leading-relaxed font-light"
        >
          Fourth-year student at Bannari Amman Institute of Technology with interests in automotive service, lean manufacturing, and practical engineering solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: 'easeInOut' as const }}
          className="mb-10 grid gap-4 md:grid-cols-3 w-full max-w-4xl"
        >
          {[
            { label: 'CGPA', value: '7.26' },
            { label: 'Internships', value: '4+' },
            { label: 'Focus', value: 'Lean + Auto' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm text-center">
              <p className="text-2xl font-semibold text-white">{stat.value}</p>
              <p className="text-sm text-[var(--text-secondary)]">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.0, ease: 'easeInOut' as const }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-16"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-full font-semibold text-white overflow-hidden whitespace-nowrap shadow-lg"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-300 ease-out group-hover:scale-110"></span>
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-neon-purple to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></span>
            <span className="relative flex items-center justify-center gap-2">
              Explore Projects
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </motion.a>

          <motion.a
            href="/VIGNESH%20N%20RESUME%20.pdf"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 rounded-full font-semibold border-2 border-white text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:border-neon-blue transition-all duration-300 shadow-lg whitespace-nowrap"
          >
            <span className="flex items-center justify-center gap-2">
              Download Resume
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
              </svg>
            </span>
          </motion.a>

          <motion.a
            href="#contacts"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 rounded-full font-semibold border-2 border-white text-white backdrop-blur-md bg-white/10 hover:bg-white/20 hover:border-neon-blue transition-all duration-300 shadow-lg whitespace-nowrap"
          >
            <span className="flex items-center justify-center gap-2">
              Get In Touch
              <svg className="w-5 h-5 transform group-hover:rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </span>
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-xs uppercase tracking-widest text-white font-semibold opacity-80">Scroll to Explore</span>
        <motion.div
          className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-2 backdrop-blur-sm bg-white/10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' as const }}
            className="w-1 h-2 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}