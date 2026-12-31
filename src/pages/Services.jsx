import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  Truck,
  Users,
  ArrowRight,
  Info,
} from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CoffeeCard from '../components/CoffeeCard'
import { coffeeCategories, coffeeMenu, additionalServices } from '../data/coffeeData'
import heroImg from '../assets/images/hero-coffee.jpg'

const serviceIcons = {
  takeaway: ShoppingBag,
  catering: UtensilsCrossed,
  'special-orders': Sparkles,
  delivery: Truck,
  'group-experiences': Users,
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All Coffee')

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'All Coffee') return coffeeMenu
    return coffeeMenu.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="bg-[#F8F3E9]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#211812] pt-36 pb-24 text-[#F8F3E9]">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="IKRA SHOP handcrafted coffee menu"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#211812]/80 via-[#211812]/70 to-[#211812]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] uppercase text-[#C58B55]"
          >
            <span className="h-[1px] w-6 bg-[#C58B55]" />
            Menu & Services
            <span className="h-[1px] w-6 bg-[#C58B55]" />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Curated Coffee &{' '}
            <span className="italic text-[#C58B55]">Bespoke Experiences.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#F8F3E9]/80 sm:text-lg"
          >
            Discover twelve signature beverages crafted to order alongside tailored takeaway,
            catering, delivery, and group tasting services.
          </motion.p>
        </div>
      </section>

      {/* Coffee Menu Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Our Coffee Menu"
            title="Handcrafted to Order"
            subtitle="Filter by style to explore our espresso classics, slow-steeped cold coffees, and signature specialty creations."
          />

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter coffee menu by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {coffeeCategories.map((category) => {
              const isActive = activeCategory === category
              const count =
                category === 'All Coffee'
                  ? coffeeMenu.length
                  : coffeeMenu.filter((c) => c.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#3B2418] text-[#F8F3E9] shadow-md shadow-[#3B2418]/20'
                      : 'border border-[#3B2418]/15 bg-white text-[#3B2418] hover:border-[#C58B55] hover:text-[#6F4E37]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? 'bg-[#C58B55] text-[#211812]'
                        : 'bg-[#F8F3E9] text-[#6F4E37]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Editable Pricing Notice */}
          <div className="mx-auto mt-6 flex max-w-2xl items-center justify-center gap-2 rounded-xl border border-[#C58B55]/30 bg-white/80 px-4 py-2.5 text-center text-xs text-[#6F4E37]">
            <Info className="h-4 w-4 shrink-0 text-[#C58B55]" />
            <span>
              All USD prices shown are editable sample rates and can be easily updated by IKRA SHOP
              in <code className="font-mono text-[#3B2418]">src/data/coffeeData.js</code>.
            </span>
          </div>

          {/* Menu Grid */}
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredMenu.map((coffee, idx) => (
                <CoffeeCard
                  key={coffee.id}
                  coffee={coffee}
                  index={idx}
                  showOrderLink
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Additional Services */}
      <section
        id="additional-services"
        className="relative overflow-hidden bg-[#211812] py-20 text-[#F8F3E9] sm:py-24 lg:py-28"
      >
        <div className="bg-coffee-grain pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow="Beyond the Café"
            title="Additional Coffee Services"
            subtitle="From effortless daily takeaway to full-service mobile espresso bars for your most important events."
          />

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service, idx) => {
              const Icon = serviceIcons[service.id] || Sparkles
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="group flex flex-col justify-between rounded-2xl border border-[#F8F3E9]/12 bg-[#3B2418]/45 p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#C58B55]/50 hover:bg-[#3B2418]/75"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C58B55]/15 text-[#C58B55] transition-colors duration-300 group-hover:bg-[#C58B55] group-hover:text-[#211812]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full border border-[#C58B55]/30 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-[#C58B55]">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-[#F8F3E9]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F8F3E9]/75">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#F8F3E9]/10 pt-5">
                    <Link
                      to={`/contact?subject=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#C58B55] transition-colors hover:text-[#F8F3E9]"
                    >
                      <span>Inquire About This Service</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
