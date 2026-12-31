import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Coffee } from 'lucide-react'
import heroImage from '../assets/images/hero-coffee.jpg'

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#211812] pt-24 pb-20">
      {/* Background Photography */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Freshly prepared cappuccino with rosetta latte art, espresso shot, and roasted coffee beans at IKRA SHOP"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211812]/92 via-[#211812]/72 to-[#211812]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211812] via-transparent to-[#211812]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#C58B55]/35 bg-[#211812]/60 px-4 py-1.5 backdrop-blur-md"
          >
            <Coffee className="h-3.5 w-3.5 text-[#C58B55]" />
            <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#F8F3E9]">
              IKRA SHOP — Every Cup Tells a Story
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-[#F8F3E9] sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            Discover the Art of{' '}
            <span className="italic text-[#C58B55]">Perfect Coffee.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#F8F3E9]/80 sm:text-lg"
          >
            Experience the perfect blend of quality, passion, and unforgettable flavors. Every cup
            at IKRA SHOP is crafted to make your day special.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/services"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C58B55] px-7 py-3.5 text-sm font-semibold text-[#211812] shadow-lg shadow-[#211812]/30 transition-all duration-300 hover:bg-[#d59d68] hover:shadow-xl active:scale-[0.98]"
            >
              <span>Explore Our Coffee</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#F8F3E9]/35 bg-[#F8F3E9]/5 px-7 py-3.5 text-sm font-semibold text-[#F8F3E9] backdrop-blur-sm transition-all duration-300 hover:border-[#C58B55] hover:bg-[#C58B55]/15 hover:text-[#F8F3E9]"
            >
              <span>Discover More</span>
            </Link>
          </motion.div>

          {/* Subtle Craft Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-[#F8F3E9]/15 pt-7"
          >
            <div>
              <p className="font-serif text-xl font-semibold text-[#C58B55]">100%</p>
              <p className="mt-0.5 text-xs tracking-wide text-[#F8F3E9]/65">Specialty Arabica</p>
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-[#C58B55]">Small-Batch</p>
              <p className="mt-0.5 text-xs tracking-wide text-[#F8F3E9]/65">Freshly Roasted</p>
            </div>
            <div>
              <p className="font-serif text-xl font-semibold text-[#C58B55]">Artisan</p>
              <p className="mt-0.5 text-xs tracking-wide text-[#F8F3E9]/65">Handcrafted Pours</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#featured-coffee"
        aria-label="Scroll to Featured Coffee"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[#F8F3E9]/50 transition-colors hover:text-[#C58B55] sm:flex"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  )
}
