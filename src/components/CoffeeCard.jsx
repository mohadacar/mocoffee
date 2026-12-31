import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight } from 'lucide-react'

export default function CoffeeCard({ coffee, index = 0, showOrderLink = false }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#3B2418]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#3B2418]/10"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#3B2418]/10">
        <img
          src={coffee.image}
          alt={coffee.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211812]/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

        {/* Category pill */}
        <span className="absolute top-3.5 left-3.5 rounded-full bg-[#211812]/80 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-[#F8F3E9] backdrop-blur-sm">
          {coffee.category}
        </span>

        {/* Featured / Popular badge */}
        {coffee.badge && (
          <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#C58B55] px-2.5 py-1 text-[11px] font-semibold text-[#211812] shadow-sm">
            <Sparkles className="h-3 w-3" />
            {coffee.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold text-[#211812] transition-colors group-hover:text-[#6F4E37]">
            {coffee.name}
          </h3>
          <span className="shrink-0 font-serif text-lg font-semibold text-[#C58B55]">
            ${coffee.price.toFixed(2)}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#6F4E37]">
          {coffee.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#3B2418]/10 pt-4 text-xs">
          <span className="font-medium tracking-wide text-[#3B2418]/70">
            {coffee.notes}
          </span>
          {showOrderLink ? (
            <Link
              to={`/contact?subject=${encodeURIComponent(`Special Order: ${coffee.name}`)}`}
              className="inline-flex items-center gap-1 font-semibold text-[#3B2418] transition-colors hover:text-[#C58B55]"
            >
              Inquire
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <Link
              to="/services"
              className="inline-flex items-center gap-1 font-semibold text-[#3B2418] transition-colors hover:text-[#C58B55]"
            >
              View Menu
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  )
}
