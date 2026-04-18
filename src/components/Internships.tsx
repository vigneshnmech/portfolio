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
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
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
    <section id="internships" className="py-32 bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" as const }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-24"
        >
          <span className="text-neon-pink font-semibold tracking-wider uppercase text-sm mb-4 block">Journey</span>
          <h2 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mb-6 tracking-tight">
            Experience
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" as const }}
            viewport={{ once: true }}
            className="h-1.5 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"
          />
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-blue via-neon-purple to-neon-blue origin-top"
            style={{
              backgroundImage: 'linear-gradient(to bottom, var(--neon-blue), var(--neon-purple), var(--neon-blue))',
              boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)',
            }}
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-16"
          >
            {internships.map((internship, index) => (
              <motion.div
                key={internship.company}
                variants={itemVariants}
                className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 pr-4' : 'md:pl-16 pl-4'}`}>
                  <motion.div
                    whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0, 212, 255, 0.05)' }}
                    transition={{ ease: "easeInOut" as const }}
                    className="bg-[var(--bg-tertiary)] p-8 rounded-2xl border border-[var(--border)] hover:border-neon-blue/40 transition-colors duration-500 shadow-xl card-hover"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[var(--text-primary)] hover:text-neon-blue transition-colors">
                          {internship.position}
                        </h3>
                        <p className="text-neon-blue font-semibold">{internship.company}</p>
                      </div>
                      <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-xs md:text-sm text-[var(--text-tertiary)] bg-neon-blue/10 px-3 py-1 rounded-full border border-neon-blue/20 whitespace-nowrap"
                      >
                        {internship.duration}
                      </motion.span>
                    </div>

                    <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                      {internship.description}
                    </p>

                    <div>
                      <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center">
                        <span className="w-2 h-2 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full mr-3" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-3 pl-5">
                        {internship.achievements.map((achievement, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                            viewport={{ once: true }}
                            className="flex items-start text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                          >
                            <span className="w-2 h-2 bg-neon-blue rounded-full mr-3 flex-shrink-0 mt-1.5" />
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full border-4 border-[var(--bg-primary)] z-10"
                  style={{
                    boxShadow: '0 0 20px rgba(0, 212, 255, 0.6), inset 0 0 10px rgba(0, 212, 255, 0.3)',
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}