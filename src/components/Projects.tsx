'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Automated Assembly Line',
    description: 'Designed and implemented an automated assembly system for manufacturing processes, improving efficiency by 40%.',
    tech: ['SolidWorks', 'PLC Programming', 'Automation'],
    icon: '⚙️',
  },
  {
    title: 'Heat Exchanger Design',
    description: 'Optimized heat exchanger design for industrial applications, reducing energy consumption by 25%.',
    tech: ['CFD Analysis', 'AutoCAD', 'Thermodynamics'],
    icon: '🔥',
  },
  {
    title: 'Robotic Arm Prototype',
    description: 'Developed a prototype robotic arm for precision manufacturing tasks with advanced control systems.',
    tech: ['Mechanical Design', 'Control Systems', 'Prototyping'],
    icon: '🤖',
  },
  {
    title: 'Sustainable Energy System',
    description: 'Designed a hybrid renewable energy system for rural electrification projects.',
    tech: ['System Design', 'Renewable Energy', 'Simulation'],
    icon: '⚡',
  },
];

export default function Projects() {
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
    hidden: { opacity: 0, y: 30 },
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
    <section id="projects" className="py-32 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-[var(--text-primary)] mb-6">
            Featured Projects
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
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="group relative h-96 rounded-xl overflow-hidden cursor-pointer"
            >
              {/* Background Image Placeholder with Gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />

              {/* Project Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20 text-8xl pointer-events-none">
                {project.icon}
              </div>

              {/* Dark Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/60 to-[var(--bg-primary)]/20 group-hover:via-[var(--bg-primary)]/40 transition-all duration-500"
                initial={{ opacity: 0.7 }}
                whileHover={{ opacity: 0.5 }}
              />

              {/* Border */}
              <div className="absolute inset-0 border border-neon-blue/20 group-hover:border-neon-blue/50 rounded-xl transition-colors duration-300" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-neon-blue transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] mb-4 leading-relaxed text-sm md:text-base line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 items-center">
                    {project.tech.map((tech, techIdx) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + techIdx * 0.05 }}
                        viewport={{ once: true }}
                        className="px-3 py-1 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 text-neon-blue border border-neon-blue/30 rounded-full text-xs font-medium hover:border-neon-blue/60 transition-colors duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Hover Effect Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
    </section>
  );
}