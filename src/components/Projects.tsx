'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Automated Assembly Line',
    description: 'Designed and implemented an automated assembly system for manufacturing processes, improving efficiency by 40%.',
    tech: ['SolidWorks', 'PLC Programming', 'Automation'],
  },
  {
    title: 'Heat Exchanger Design',
    description: 'Optimized heat exchanger design for industrial applications, reducing energy consumption by 25%.',
    tech: ['CFD Analysis', 'AutoCAD', 'Thermodynamics'],
  },
  {
    title: 'Robotic Arm Prototype',
    description: 'Developed a prototype robotic arm for precision manufacturing tasks with advanced control systems.',
    tech: ['Mechanical Design', 'Control Systems', 'Prototyping'],
  },
  {
    title: 'Sustainable Energy System',
    description: 'Designed a hybrid renewable energy system for rural electrification projects.',
    tech: ['System Design', 'Renewable Energy', 'Simulation'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Projects</h2>
          <div className="w-24 h-1 bg-neon-blue mx-auto"></div>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-lg bg-gray-800 h-96 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20"></div>
              <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="text-center p-8"
                >
                  <motion.h3
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-2xl font-bold text-white mb-4 group-hover:text-neon-blue transition-colors"
                  >
                    {project.title}
                  </motion.h3>
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-gray-300 mb-6 leading-relaxed"
                  >
                    {project.description}
                  </motion.p>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-2"
                  >
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-neon-blue/20 text-neon-blue border border-neon-blue/30 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}