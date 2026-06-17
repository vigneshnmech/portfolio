'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeInOut" as const,
      },
    },
  };

  const contactInfo = [
    {
      icon: '✉️',
      label: 'Email',
      value: 'vignesh.n@example.com',
      href: 'mailto:vignesh.n@example.com',
    },
    {
      icon: '📱',
      label: 'Phone',
      value: '+91 98765 43210',
      href: 'tel:+919876543210',
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Coimbatore, Tamil Nadu, India',
      href: '#',
    },
  ];

  return (
    <section id="contacts" className="py-32 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent opacity-50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" as const }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <span className="text-neon-blue font-semibold tracking-wider uppercase text-sm mb-4 block">Connect</span>
          <h2 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mb-6 tracking-tight">
            Get In Touch
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" as const }}
            viewport={{ once: true }}
            className="h-1.5 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full"
          />
          <p className="text-[var(--text-secondary)] mt-6 text-lg max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s collaborate and create something amazing together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-6 md:gap-8 mb-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="md:col-span-2 space-y-6"
          >
            {contactInfo.map((info) => (
              <motion.a
                key={info.label}
                href={info.href}
                variants={itemVariants}
                whileHover={{ x: 10, backgroundColor: 'var(--bg-secondary)' }}
                className="block p-6 rounded-2xl bg-[var(--bg-tertiary)] border border-[var(--border)] hover:border-neon-blue/40 transition-all duration-300 group card-hover shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{info.icon}</span>
                  <div>
                    <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                      {info.label}
                    </h4>
                    <p className="text-[var(--text-secondary)] group-hover:text-neon-blue transition-colors">
                      {info.value}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}

            <motion.div
              variants={itemVariants}
              className="pt-4"
            >
              <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Follow Me</h4>
              <div className="flex gap-4">
                {[
                  { icon: '💼', label: 'LinkedIn', href: '#' },
                  { icon: '🐙', label: 'GitHub', href: '#' },
                  { icon: '𝕏', label: 'Twitter', href: '#' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-full flex items-center justify-center text-xl hover:border border-neon-blue/50 transition-all"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" as const }}
            viewport={{ once: true, margin: '-100px' }}
            className="md:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 md:p-10 rounded-2xl bg-[var(--bg-tertiary)] border border-[var(--border)] hover:border-neon-blue/40 transition-all duration-500 card-hover shadow-xl relative"
            >
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 text-[var(--text-primary)] placeholder-[var(--text-tertiary)] transition-all"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 text-[var(--text-primary)] placeholder-[var(--text-tertiary)] transition-all"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 text-[var(--text-primary)] placeholder-[var(--text-tertiary)] resize-none transition-all"
                  />
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 10px 30px -10px rgba(0, 240, 255, 0.5)' }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:bg-gradient-to-r hover:from-neon-blue hover:to-neon-purple hover:text-white transition-all duration-300 shadow-md"
                >
                  Send Message
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center pt-8 border-t border-[var(--border)]"
        >
          <p className="text-[var(--text-tertiary)]">
            &copy; 2024 Vignesh. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}