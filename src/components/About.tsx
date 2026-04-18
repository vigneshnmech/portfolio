'use client';

import { motion } from 'framer-motion';

const aboutLines = [
  "Passionate Mechanical Engineering student",
  "Driven by innovation and problem-solving",
  "Transforming ideas into reality",
  "Building the future, one project at a time"
];

export default function About() {
  return (
    <section id="about" className="py-32 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white mb-6">About</h2>
          <div className="w-24 h-1 bg-neon-blue mx-auto"></div>
        </motion.div>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {aboutLines.map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-xl md:text-2xl text-gray-300 leading-relaxed text-center"
              >
                {line}
              </motion.p>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <p className="text-lg text-gray-400">
              Currently pursuing my 3rd year at Bannari Amman Institute of Technology
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}