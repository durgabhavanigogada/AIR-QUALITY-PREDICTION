import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function GlassCard({
  children,
  className = '',
  hoverEffect = true,
  dark = false,
  onClick,
  ...props
}) {
  const baseClasses = clsx(
    dark ? 'glass-card-dark text-white' : 'glass-card text-navy-900',
    'rounded-2xl p-6 transition-all duration-300',
    hoverEffect && 'hover:shadow-glass-hover hover:-translate-y-1 hover:border-teal-400/40',
    className
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={baseClasses}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}
