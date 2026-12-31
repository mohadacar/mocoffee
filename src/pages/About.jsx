import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Compass, Eye, Heart, ShieldCheck } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { aboutStats } from '../data/coffeeData'
import roasteryImg from '../assets/images/about-roastery.jpg'
import experienceImg from '../assets/images/experience-cafe.jpg'

export default function About() {
  return (
    <div className="bg-[#F8F3E9]">
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#211812] pt-36 pb-24 text-[#F8F3E9]">
        <div className="absolute inset-0">
          <img
            src={roasteryImg}
            alt="IKRA SHOP specialty coffee bar and pour-over craft"
            className="h-full w-full object-cover opacity-35"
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
            About IKRA SHOP
            <span className="h-[1px] w-6 bg-[#C58B55]" />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            More Than Coffee, It’s an{' '}
            <span className="italic text-[#C58B55]">Experience.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#F8F3E9]/80 sm:text-lg"
          >
            Rooted in craftsmanship and inspired by global café culture, IKRA SHOP brings together
            thoughtfully roasted beans, skilled baristas, and warm hospitality.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <SectionTitle
                align="left"
                eyebrow="Our Story"
                title="Born From a Simple Belief: Every Cup Tells a Story"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#6F4E37]">
                <p>
                  IKRA SHOP began with a singular ambition: to elevate everyday coffee into a
                  memorable, unhurried ritual. We believed a neighborhood coffee house could deliver
                  the precision of an international specialty roastery without losing its warmth and
                  approachability.
                </p>
                <p>
                  From our very first espresso dial-in to the design of our walnut-and-cream café
                  space, every decision has been guided by respect for the agricultural craft behind
                  the bean and the people gathered around our tables.
                </p>
                <p>
                  Today, IKRA SHOP stands as a welcoming destination for morning commuters, remote
                  creatives, and coffee connoisseurs seeking clarity, balance, and genuine
                  hospitality.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl shadow-2xl shadow-[#3B2418]/15">
                <img
                  src={roasteryImg}
                  alt="Barista pouring artisanal pour-over coffee at IKRA SHOP"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Purpose & Direction"
            title="Guided by Craft and Clarity"
            subtitle="The principles that shape every roast, every pour, and every conversation at IKRA SHOP."
          />

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-[#3B2418]/10 bg-[#F8F3E9] p-9 sm:p-11"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3B2418] text-[#C58B55]">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-[#211812]">
                Our Mission
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#6F4E37]">
                To craft consistently extraordinary coffee beverages using responsibly sourced,
                freshly roasted beans—served in an inspiring, serene environment where every guest
                feels genuinely welcomed and cared for.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-3xl border border-[#C58B55]/25 bg-[#211812] p-9 text-[#F8F3E9] sm:p-11"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C58B55] text-[#211812]">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-[#F8F3E9]">
                Our Vision
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#F8F3E9]/75">
                To be recognized as a benchmark modern specialty coffee brand—celebrated for
                timeless minimalist design, transparent sourcing, innovative beverage craft, and
                memorable community experiences.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Passion for Coffee & Our Commitment to Quality */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1 lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl shadow-2xl shadow-[#3B2418]/15">
                <img
                  src={experienceImg}
                  alt="Artisanal coffee cups and pour-over carafe at IKRA SHOP"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 space-y-8 lg:order-2 lg:col-span-6"
            >
              {/* Passion */}
              <div className="rounded-2xl border border-[#3B2418]/10 bg-white p-7 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C58B55]/15 text-[#C58B55]">
                    <Heart className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#211812]">
                    Our Passion for Coffee
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#6F4E37] sm:text-base">
                  Coffee is both science and art. We obsess over origin terroir, roast curves,
                  extraction ratios, and microfoam gloss—not for perfection’s sake alone, but
                  because you can taste genuine passion in the very first sip.
                </p>
              </div>

              {/* Commitment to Quality */}
              <div className="rounded-2xl border border-[#3B2418]/10 bg-white p-7 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#3B2418] text-[#C58B55]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#211812]">
                    Our Commitment to Quality
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#6F4E37] sm:text-base">
                  We never compromise on ingredients. From filtered mineral-balanced water and fresh
                  farm dairy or botanical milks to house-made caramel and Belgian dark chocolate,
                  every component is selected to honor the cup.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section (Editable Placeholders) */}
      <section className="relative overflow-hidden bg-[#3B2418] py-20 text-[#F8F3E9]">
        <div className="bg-coffee-grain pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow="By The Numbers"
            title="Crafted to Be Remembered"
            subtitle="Editable business highlights—update these placeholder values with your live IKRA SHOP milestones in src/data/coffeeData.js."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl border border-[#F8F3E9]/15 bg-[#211812]/55 p-8 text-center backdrop-blur-sm"
              >
                <p className="font-serif text-4xl font-semibold text-[#C58B55] sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm font-semibold tracking-wide uppercase text-[#F8F3E9]">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-[11px] text-[#F8F3E9]/45">({stat.note})</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-semibold text-[#211812] sm:text-4xl">
            Taste the Craft for Yourself
          </h2>
          <p className="mt-4 text-base text-[#6F4E37]">
            Explore our full selection of hot coffees, cold brews, specialty drinks, and catering
            experiences.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-[#3B2418] px-7 py-3.5 text-sm font-semibold text-[#F8F3E9] transition-all hover:bg-[#211812]"
            >
              <span>Explore Coffee Menu</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#3B2418]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#211812] transition-all hover:border-[#C58B55] hover:text-[#6F4E37]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
