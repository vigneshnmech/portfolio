'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Automated Assembly Line',
    description: 'Designed and implemented an automated assembly system for manufacturing processes, improving efficiency by 40%.',
    tech: ['SolidWorks', 'PLC Programming', 'Automation'],
    icon: '⚙️',
    gradient: 'from-[#00f0ff] to-[#0055ff]'
  },
  {
    title: 'Heat Exchanger Design',
    description: 'Optimized heat exchanger design for industrial applications, reducing energy consumption by 25%.',
    tech: ['CFD Analysis', 'AutoCAD', 'Thermodynamics'],
    icon: '🔥',
    gradient: 'from-[#ff0055] to-[#ffaa00]'
  },
  {
    title: 'Robotic Arm Prototype',
    description: 'Developed a prototype robotic arm for precision manufacturing tasks with advanced control systems.',
    tech: ['Mechanical Design', 'Control Systems', 'Prototyping'],
    icon: '🤖',
    gradient: 'from-[#8a2be2] to-[#ff00ff]'
  },
  {
    title: 'Sustainable Energy System',
    description: 'Designed a hybrid renewable energy system for rural electrification projects.',
    tech: ['System Design', 'Renewable Energy', 'Simulation'],
    icon: '⚡',
    gradient: 'from-[#00ff88] to-[#00aaff]'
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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <section id="projects" className="py-32 bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-neon-blue/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-neon-purple/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" as const }}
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
            transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" as const }}
            viewport={{ once: true }}
            className="h-1.5 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer bg-[var(--bg-tertiary)] border border-[var(--border)] card-hover shadow-lg"
            >
              {/* Simulated Image Background that Zooms on Hover */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <motion.div
                  className={`w-full h-full bg-gradient-to-br ${project.gradient} opacity-20`}
                  transition={{ duration: 0.7, ease: "easeInOut" as const }}
                  style={{ scale: 1 }}
                  whileHover={{ scale: 1.15 }}
                />
                
                {/* Large blurry icon as a background texture */}
                <motion.div 
                  className="absolute -right-10 -bottom-10 text-[15rem] opacity-10 drop-shadow-2xl"
                  transition={{ duration: 0.7, ease: "easeInOut" as const }}
                  whileHover={{ scale: 1.2, rotate: -5 }}
                >
                  {project.icon}
                </motion.div>
                
                {/* CSS Pattern Overlay for Texture */}
                <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMCIvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjZmZmIi8+Cjwvc3ZnPg==')] mix-blend-overlay"></div>
              </div>

              {/* Dynamic Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/80 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-500 will-change-auto" />

              {/* Content Box */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10">
                <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                  
                  {/* Floating Icon */}
                  <div className="w-16 h-16 rounded-full bg-[var(--bg-secondary)]/50 backdrop-blur-md border border-[var(--border)] flex items-center justify-center text-2xl mb-6 shadow-xl transform origin-bottom -translate-y-4 group-hover:translate-y-0 group-hover:scale-110 group-hover:border-neon-blue/50 transition-all duration-500">
                    {project.icon}
                  </div>

                  <h3 className="text-3xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-neon-blue transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  {/* Text Reveal Wrapper */}
                  <div className="overflow-hidden mb-6 h-0 group-hover:h-[80px] transition-all duration-500 ease-in-out">
                    <p className="text-[var(--text-secondary)] leading-relaxed md:text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-3 items-center">
                    {project.tech.map((tech, techIdx) => (
                      <span
                        key={tech}
                        className="px-4 py-1.5 bg-[var(--bg-secondary)]/80 backdrop-blur-sm text-[var(--text-secondary)] group-hover:text-neon-blue border border-[var(--border)] group-hover:border-neon-blue/30 rounded-full text-xs md:text-sm font-medium transition-all duration-300"
                        style={{
                          transitionDelay: `${techIdx * 50}ms`
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}