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
    <section id="internships" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Internship Experience</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>
        <div className="space-y-8">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-8 rounded-lg shadow-md"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">{internship.position}</h3>
                  <p className="text-lg text-blue-600 font-medium">{internship.company}</p>
                </div>
                <div className="mt-2 md:mt-0">
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {internship.duration}
                  </span>
                </div>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {internship.description}
              </p>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {internship.achievements.map((achievement, i) => (
                    <li key={i}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}