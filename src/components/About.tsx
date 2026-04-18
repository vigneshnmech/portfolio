import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Passionate Mechanical Engineer</h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              I am a dedicated 3rd-year Mechanical Engineering student at Bannari Amman Institute of Technology,
              passionate about innovation and problem-solving in the field of engineering.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              With a strong foundation in mechanical principles and hands-on experience through various projects
              and internships, I strive to apply theoretical knowledge to real-world applications.
            </p>
            <p className="text-gray-600 leading-relaxed">
              My goal is to contribute to the advancement of technology while continuously learning and growing
              in this dynamic field.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Quick Facts</h4>
            <ul className="space-y-3">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                <span className="text-gray-600">3rd Year Mechanical Engineering Student</span>
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                <span className="text-gray-600">Bannari Amman Institute of Technology</span>
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                <span className="text-gray-600">Passionate about Innovation</span>
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                <span className="text-gray-600">Hands-on Project Experience</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}