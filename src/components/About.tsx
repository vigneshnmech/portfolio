'use client';

import { motion } from 'framer-motion';

const aboutLines = [
  'Final-year Mechanical Engineering student at Bannari Amman Institute of Technology',
  'Specialized in lean manufacturing, quality management, and cost analysis',
  'Experienced in JIT, VSM, FMEA, 8D, and 7 QC tools for process improvement',
  'Bridging engineering, operations, procurement, sales, and data-driven decision making',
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
        ease: 'easeInOut' as const,
      },
    },
  };

  return (
    <section id="about" className="py-32 bg-[var(--bg-secondary)] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' as const }}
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
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeInOut' as const }}
            viewport={{ once: true }}
            className="h-1.5 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"
          />
        </motion.div>

        <div className="max-w-4xl mx-auto">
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
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeInOut' as const }}
            viewport={{ once: true }}
            className="p-10 rounded-2xl bg-[var(--bg-tertiary)] border border-[var(--border)] hover:border-neon-blue/50 transition-all duration-300 card-hover shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue to-neon-purple opacity-50" />
            <p className="text-base md:text-xl text-[var(--text-secondary)] leading-relaxed font-light">
              I combine strong technical fundamentals with hands-on exposure to automotive service, manufacturing systems, and process improvement. My goal is to connect engineering design with measurable business value through practical, data-backed decisions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: 'easeInOut' as const }}
            viewport={{ once: true }}
            className="mt-10 grid gap-4 md:grid-cols-2"
          >
            {[
              { title: 'Education', value: 'B.E. Mechanical Engineering, BAIT' },
              { title: 'Strength', value: 'Lean thinking with strong quality and cost discipline' },
              { title: 'Experience', value: 'Exposure across Toyota, TVS, and Wheels India' },
              { title: 'Approach', value: 'Focused on efficiency, measurable impact, and practical execution' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)]/70 p-5 shadow-sm">
                <p className="text-sm uppercase tracking-[0.2em] text-neon-blue">{item.title}</p>
                <p className="mt-2 text-[var(--text-primary)]">{item.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}