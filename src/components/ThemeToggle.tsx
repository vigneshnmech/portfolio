'use client';

import { motion } from 'framer-motion';

export default function ThemeToggle() {
  return (
    <motion.button
      whileHover={{ scale: 1.15, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      className="relative p-2.5 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border)] shadow-md hover:shadow-lg transition-all backdrop-blur-md overflow-hidden group"
      aria-label="Theme toggle"
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-neon-blue/10 to-neon-purple/10" />
      <svg className="relative z-10 h-5 w-5 text-neon-blue" fill="currentColor" viewBox="0 0 20 20">
        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
      </svg>
    </motion.button>
  );
}
