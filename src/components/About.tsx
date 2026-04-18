'use client';

import { motion } from 'framer-motion';

const aboutLines = [
  "Passionate Mechanical Engineering student",
  "Driven by innovation and problem-solving",
  "Transforming ideas into reality",
  "Building the future, one project at a time"
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <section id="about" className="py-32 bg-[var(--bg-secondary)] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" as const }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <span className="text-neon-blue font-semibold tracking-wider uppercase text-sm mb-4 block">Introduction</span>
          <h2 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mb-6 tracking-tight">
            About Me
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" as const }}
            viewport={{ once: true }}
            className="h-1.5 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"
          />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-6 mb-16"
          >
            {aboutLines.map((line, index) => (
              <motion.p
                key={index}
                variants={lineVariants}
                className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed pl-6 border-l-2 border-neon-blue/50 hover:border-neon-blue hover:text-[var(--text-primary)] transition-all duration-300"
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" as const }}
            viewport={{ once: true }}
            className="p-10 rounded-2xl bg-[var(--bg-tertiary)] border border-[var(--border)] hover:border-neon-blue/50 transition-all duration-300 card-hover shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue to-neon-purple opacity-50" />
            <p className="text-base md:text-xl text-[var(--text-secondary)] leading-relaxed font-light">
              Currently pursuing my 3rd year at Bannari Amman Institute of Technology, I am committed to developing mechanical solutions that create positive impact. My journey has been filled with learning, innovation, and a relentless pursuit of excellence.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}