'use client';

import { motion } from 'framer-motion';

const skills = [
  { name: 'CAD Design', level: 85, color: 'neon-blue' },
  { name: 'SolidWorks', level: 80, color: 'neon-purple' },
  { name: 'AutoCAD', level: 75, color: 'neon-blue' },
  { name: 'Thermodynamics', level: 70, color: 'neon-purple' },
  { name: 'Materials Science', level: 65, color: 'neon-blue' },
  { name: 'Manufacturing', level: 70, color: 'neon-purple' },
  { name: 'Project Mgmt', level: 60, color: 'neon-blue' },
  { name: 'Problem Solving', level: 90, color: 'neon-purple' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Skills</h2>
          <div className="w-24 h-1 bg-neon-blue mx-auto"></div>
        </motion.div>
        <div className="grid md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                    fill="none"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke={`var(--color-${skill.color})`}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: skill.level / 100 }}
                    transition={{ duration: 2, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="drop-shadow-lg"
                    style={{
                      filter: `drop-shadow(0 0 10px var(--color-${skill.color}))`
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{skill.level}%</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white group-hover:text-neon-blue transition-colors">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}