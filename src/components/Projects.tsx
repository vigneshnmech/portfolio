'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

const projects = [
  {
    title: 'Hybrid Nano-Enhanced PCM for Solar Storage',
    category: 'Research Project',
    year: '2024',
    summary: 'Investigated a hybrid nano-enhanced PCM for solar energy storage by improving the thermal performance of salt hydrate-based PCM using SiO₂ and expanded graphite.',
    impact: 'Strengthened understanding of thermal behavior and material optimization for practical energy storage applications.',
    approach: 'Prepared multiple material variants, compared thermal conductivity and latent heat performance, and evaluated them through DSC and thermal cycling.',
    outcome: 'Identified a high-performing blend that showed strong potential for solar energy storage applications.',
    highlights: ['Thermal systems', 'Material analysis', 'Energy storage'],
    icon: '☀️',
    gradient: 'from-[#00f0ff] to-[#0055ff]',
  },
  {
    title: 'Two-Stage Reduction Gearbox',
    category: 'Mechanical Design',
    year: '2023',
    summary: 'Designed a two-stage reduction gearbox for an ATV application with a target torque capacity above 350 kg, focusing on practical mechanical design and structural safety.',
    impact: 'Delivered a validated transmission concept rooted in real engineering analysis and simulation-based refinement.',
    approach: 'Imported CAD models into ANSYS Workbench, applied loads and supports, and iteratively improved the design based on stress, deformation, and FOS results.',
    outcome: 'Validated a safe and robust gearbox design for high-load conditions.',
    highlights: ['Gear design', 'CAD thinking', 'Power transmission'],
    icon: '⚙️',
    gradient: 'from-[#ff0055] to-[#ffaa00]',
  },
  {
    title: 'Touch Point Analysis for SUV Vehicle',
    category: 'Automotive Insight',
    year: '2023',
    summary: 'Analyzed SUV touchpoint data across the production line to identify defects and improve quality management in a proactive way.',
    impact: 'Supported a more data-driven approach to defect reduction and root cause analysis.',
    approach: 'Collected and categorized touchpoint data, linked defects to production locations, and built a corrective loop for high-priority issues.',
    outcome: 'Contributed to a stronger quality management workflow focused on reducing defects before final assembly.',
    highlights: ['Automotive', 'User analysis', 'Experience mapping'],
    icon: '🚗',
    gradient: 'from-[#8a2be2] to-[#ff00ff]',
  },
  {
    title: 'Digitalization of the Board',
    category: 'Operations Improvement',
    year: '2024',
    summary: 'Worked on digitizing the GL/TL management system to replace manual tracking with an automated and connected dashboard workflow.',
    impact: 'Reduced administrative effort and minimized manual errors through real-time tracking and automation.',
    approach: 'Mapped manual processes, linked employee records, and designed a single-entry dashboard that updated automatically across related workflows.',
    outcome: 'Delivered a practical digital solution that improved visibility, accuracy, and operational efficiency.',
    highlights: ['Process improvement', 'Digital workflow', 'Operational clarity'],
    icon: '💻',
    gradient: 'from-[#00ff88] to-[#00aaff]',
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);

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

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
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
    <section id="projects" className="py-32 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-neon-blue/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-neon-purple/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' as const }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-24"
        >
          <span className="text-neon-blue font-semibold tracking-wider uppercase text-sm mb-4 block">Portfolio</span>
          <h2 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mb-6 tracking-tight">
            Featured Projects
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
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeInOut' as const }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-3xl text-center text-lg text-[var(--text-secondary)]"
        >
          Selected work spanning research, design, automotive analysis, and operational improvement.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10"
        >
          {projects.map((project) => (
            <motion.button
              key={project.title}
              type="button"
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.01 }}
              onClick={() => setActiveProject(project)}
              className="group relative min-h-[420px] rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--bg-tertiary)] shadow-[0_20px_60px_rgba(0,0,0,0.14)] text-left"
            >
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                <motion.div
                  className={`h-full w-full bg-gradient-to-br ${project.gradient} opacity-20`}
                  transition={{ duration: 0.7, ease: 'easeInOut' as const }}
                  whileHover={{ scale: 1.12, rotate: -1 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/85 to-transparent" />
                <motion.div
                  className="absolute -right-8 -bottom-8 text-[12rem] opacity-10 drop-shadow-2xl"
                  transition={{ duration: 0.7, ease: 'easeInOut' as const }}
                  whileHover={{ scale: 1.1, rotate: -5 }}
                >
                  {project.icon}
                </motion.div>
              </div>

              <div className="relative z-10 flex h-full flex-col justify-between p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-neon-blue">
                    {project.category}
                  </span>
                  <span className="text-sm font-medium text-[var(--text-secondary)]">{project.year}</span>
                </div>

                <div className="mt-8">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]/60 text-2xl shadow-lg backdrop-blur-sm">
                    {project.icon}
                  </div>

                  <h3 className="text-2xl font-semibold text-[var(--text-primary)] transition-colors duration-300 group-hover:text-neon-blue">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]/80 px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-[var(--border)]/70 pt-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-neon-blue">Impact</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.impact}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: 'easeInOut' as const }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-[var(--border)] bg-[var(--bg-primary)] p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neon-blue">{activeProject.category}</p>
                  <h3 className="mt-2 text-3xl font-semibold text-[var(--text-primary)]">{activeProject.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:text-white"
                  aria-label="Close project details"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-tertiary)] p-6">
                <p className="text-[var(--text-secondary)] leading-relaxed">{activeProject.summary}</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-neon-blue">Approach</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{activeProject.approach}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-neon-blue">Outcome</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{activeProject.outcome}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.highlights.map((highlight) => (
                  <span key={highlight} className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 text-sm text-[var(--text-secondary)]">
                    {highlight}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}