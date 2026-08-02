'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' as const }}
      className="fixed top-0 w-full bg-[var(--bg-primary)]/80 backdrop-blur-xl z-50 border-b border-[var(--border)] shadow-sm"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link
              href="#profile"
              className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            >
              Vignesh N
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-1">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item, idx) => {
              const href = item === 'Home' ? '#profile' : `#${item.toLowerCase()}`;
              return (
                <motion.a
                  key={item}
                  href={href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  whileHover={{ y: -2 }}
                  className="relative text-[var(--text-primary)] px-3 py-2 text-sm font-medium group"
                >
                  {item}
                  <motion.span
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple group-hover:w-full transition-all duration-300"
                  />
                </motion.a>
              );
            })}
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </motion.header>
  );
}