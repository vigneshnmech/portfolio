'use client';

import { motion } from 'framer-motion';

const internships = [
  {
    company: 'ABC Manufacturing Ltd.',
    position: 'Mechanical Engineering Intern',
    duration: 'June 2024 - August 2024',
    description: 'Assisted in the design and testing of mechanical components for industrial machinery. Gained hands-on experience with CAD software and manufacturing processes.',
    achievements: [
      'Designed 3D models for custom machine parts',
      'Conducted material testing and analysis',
      'Collaborated with cross-functional teams',
    ],
  },
  {
    company: 'XYZ Engineering Solutions',
    position: 'Design Intern',
    duration: 'January 2024 - March 2024',
    description: 'Worked on product design and prototyping for consumer electronics. Learned about design thinking and iterative prototyping.',
    achievements: [
      'Created multiple design iterations for a new product',
      'Participated in user research and feedback sessions',
      'Assisted in preparing technical documentation',
    ],
  },
];

export default function Internships() {
  return (
    <section id="internships" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Experience</h2>
          <div className="w-24 h-1 bg-neon-blue mx-auto"></div>
        </motion.div>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-blue to-neon-purple"></div>
          <div className="space-y-16">
            {internships.map((internship, index) => (
              <motion.div
                key={internship.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.3 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'pr-8 md:pr-16' : 'pl-8 md:pl-16'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gray-900 p-8 rounded-lg border border-gray-800 shadow-xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white">{internship.position}</h3>
                        <p className="text-neon-blue font-semibold">{internship.company}</p>
                      </div>
                      <span className="text-sm text-gray-400 bg-gray-800 px-3 py-1 rounded-full">
                        {internship.duration}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {internship.description}
                    </p>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {internship.achievements.map((achievement, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-center text-gray-300"
                          >
                            <span className="w-2 h-2 bg-neon-blue rounded-full mr-3 flex-shrink-0"></span>
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.3 + 0.2 }}
                  viewport={{ once: true }}
                  className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-neon-blue rounded-full border-4 border-black z-10"
                  style={{
                    boxShadow: '0 0 20px rgba(0, 212, 255, 0.5)'
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}