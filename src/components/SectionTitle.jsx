import React from 'react'
import { motion } from 'framer-motion'

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col ${alignment} ${className}`}
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.24em] uppercase text-[#C58B55]">
          <span className="h-[1px] w-6 bg-[#C58B55]" />
          {eyebrow}
          {align === 'center' && <span className="h-[1px] w-6 bg-[#C58B55]" />}
        </span>
      )}
      <h2
        className={`font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-[#F8F3E9]' : 'text-[#211812]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? 'text-[#F8F3E9]/75' : 'text-[#6F4E37]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
