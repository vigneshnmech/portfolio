import { motion } from 'framer-motion';
import Image from 'next/image';

const projects = [
  {
    title: 'Automated Assembly Line',
    description: 'Designed and implemented an automated assembly system for manufacturing processes, improving efficiency by 40%.',
    tech: ['SolidWorks', 'PLC Programming', 'Automation'],
    image: '/project1.jpg', // placeholder
  },
  {
    title: 'Heat Exchanger Design',
    description: 'Optimized heat exchanger design for industrial applications, reducing energy consumption by 25%.',
    tech: ['CFD Analysis', 'AutoCAD', 'Thermodynamics'],
    image: '/project2.jpg',
  },
  {
    title: 'Robotic Arm Prototype',
    description: 'Developed a prototype robotic arm for precision manufacturing tasks with advanced control systems.',
    tech: ['Mechanical Design', 'Control Systems', 'Prototyping'],
    image: '/project3.jpg',
  },
  {
    title: 'Sustainable Energy System',
    description: 'Designed a hybrid renewable energy system for rural electrification projects.',
    tech: ['System Design', 'Renewable Energy', 'Simulation'],
    image: '/project4.jpg',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden group"
            >
              <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-4xl">🔧</span> {/* Placeholder for image */}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}