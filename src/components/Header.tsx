'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-gray-800"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="#profile" className="text-2xl font-bold text-white hover:text-neon-blue transition-colors">
              Vignesh
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#profile" className="text-white hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Home
              </a>
              <a href="#about" className="text-white hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                About
              </a>
              <a href="#skills" className="text-white hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Skills
              </a>
              <a href="#projects" className="text-white hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Projects
              </a>
              <a href="#internships" className="text-white hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Experience
              </a>
              <a href="#contacts" className="text-white hover:text-neon-blue px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}