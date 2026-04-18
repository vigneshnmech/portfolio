'use client';

import { motion } from 'framer-motion';

const skills = [
  { name: 'CAD Design', level: 85 },
  { name: 'SolidWorks', level: 80 },
  { name: 'AutoCAD', level: 75 },
  { name: 'Thermodynamics', level: 70 },
  { name: 'Materials Science', level: 65 },
  { name: 'Manufacturing', level: 70 },
  { name: 'Project Management', level: 60 },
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="skills" className="py-32 bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-[var(--text-primary)] mb-6">
            Skills & Expertise
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-4 gap-6 lg:gap-8"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative h-40 flex items-center justify-center mb-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-neon-blue/50 transition-all duration-300">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke="var(--border)"
                    strokeWidth="6"
                    fill="none"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke="url(#skillGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: skill.level / 100 }}
                    transition={{ duration: 1.5, delay: 0.3 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true }}
                    style={{
                      filter: `drop-shadow(0 0 8px var(--neon-blue))`,
                    }}
                  />
                  <defs>
                    <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: 'var(--neon-blue)', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: 'var(--neon-purple)', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.08 }}
                    viewport={{ once: true }}
                    className="text-2xl font-bold text-[var(--neon-blue)]"
                  >
                    {skill.level}%
                  </motion.span>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-neon-blue transition-colors text-center">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}