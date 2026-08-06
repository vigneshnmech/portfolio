'use client';

import { motion } from 'framer-motion';

const skills = [
  { name: 'Lean Manufacturing', level: 88 },
  { name: 'Quality Tools', level: 86 },
  { name: 'Cost Analysis & Breakdown', level: 82 },
  { name: 'ANSYS / SolidWorks', level: 80 },
  { name: 'SAP / Excel / Power BI', level: 78 },
  { name: 'Digital Marketing', level: 76 },
  { name: 'Sales & Sponsorship', level: 74 },
  { name: 'Problem Solving', level: 90 },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeInOut' as const,
      },
    },
  };

  return (
    <section id="skills" className="py-32 bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' as const }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-24"
        >
          <span className="text-neon-purple font-semibold tracking-wider uppercase text-sm mb-4 block">Proficiency</span>
          <h2 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mb-6 tracking-tight">
            Skills & Expertise
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeInOut' as const }}
            viewport={{ once: true }}
            className="h-1.5 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeInOut' as const }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-center text-lg text-[var(--text-secondary)]"
        >
          I bring together engineering fundamentals, process improvement, and business-focused decision making.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ ease: 'easeInOut' as const, duration: 0.4 }}
              className="group relative p-8 rounded-3xl bg-[var(--bg-tertiary)] border border-[var(--border)] hover:border-neon-blue/40 flex flex-col items-center justify-center gap-6 overflow-hidden card-hover shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative w-32 h-32 flex items-center justify-center">
                <div className="absolute inset-0 bg-neon-blue/20 rounded-full blur-2xl opacity-0 group-hover:opacity-80 transition-opacity duration-500 scale-110" />

                <svg className="relative w-full h-full transform -rotate-90 overflow-visible z-10" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    stroke="var(--border)"
                    strokeWidth="4"
                    fill="none"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="52"
                    stroke="url(#skillGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: skill.level / 100 }}
                    transition={{ duration: 2, delay: 0.2 + index * 0.1, ease: 'easeInOut' as const }}
                    viewport={{ once: true }}
                  />
                  <defs>
                    <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: 'var(--neon-blue)', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: 'var(--neon-purple)', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-2xl font-black tracking-tighter"
                    style={{
                      background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--text-tertiary) 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {skill.level}%
                  </motion.span>
                </div>
              </div>

              <h3 className="relative z-10 text-xl font-bold text-[var(--text-primary)] group-hover:text-neon-blue transition-colors duration-300 text-center tracking-tight">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}