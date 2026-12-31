import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Coffee,
  Flame,
  Armchair,
  Quote,
  Star,
  MapPin,
  Sparkles,
} from 'lucide-react'
import Hero from '../components/Hero'
import SectionTitle from '../components/SectionTitle'
import CoffeeCard from '../components/CoffeeCard'
import { coffeeMenu, whyChooseItems, testimonials } from '../data/coffeeData'
import experienceImg from '../assets/images/experience-cafe.jpg'

const whyIcons = [Coffee, Award, Flame, Armchair]

export default function Home() {
  const featuredCoffees = coffeeMenu.filter((item) => item.featured)
  const popularCoffees = coffeeMenu.filter((item) => item.popular)

  return (
    <div className="bg-[#F8F3E9]">
      {/* Hero */}
      <Hero />

      {/* A. Featured Coffee */}
      <section id="featured-coffee" className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              align="left"
              eyebrow="Signature Selection"
              title="Featured Coffee"
              subtitle="Handpicked expressions of our house roast—each cup balanced for aroma, texture, and lingering depth."
            />
            <Link
              to="/services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#3B2418]/20 bg-white px-6 py-3 text-sm font-semibold text-[#211812] shadow-sm transition-all duration-300 hover:border-[#C58B55] hover:bg-[#3B2418] hover:text-[#F8F3E9]"
            >
              <span>View Full Menu</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCoffees.map((coffee, idx) => (
              <CoffeeCard key={coffee.id} coffee={coffee} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* B. Why Choose IKRA SHOP? */}
      <section className="relative overflow-hidden bg-[#211812] py-20 text-[#F8F3E9] sm:py-24 lg:py-28">
        <div className="bg-coffee-grain pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow="Our Craft"
            title="Why Choose IKRA SHOP?"
            subtitle="Every detail—from green bean selection to water temperature and hospitality—is thoughtfully orchestrated."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseItems.map((item, idx) => {
              const Icon = whyIcons[idx % whyIcons.length]
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-[#F8F3E9]/10 bg-[#3B2418]/45 p-7 backdrop-blur-sm transition-all duration-300 hover:border-[#C58B55]/50 hover:bg-[#3B2418]/75"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C58B55]/15 text-[#C58B55] transition-colors duration-300 group-hover:bg-[#C58B55] group-hover:text-[#211812]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#F8F3E9]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8F3E9]/70">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* C. Popular Coffee */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Guest Favorites"
            title="Popular Coffee"
            subtitle="The drinks our community returns for morning after morning—from velvety cappuccinos to slow-steeped cold brew."
          />

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {popularCoffees.map((coffee, idx) => (
              <CoffeeCard key={coffee.id} coffee={coffee} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Our Experience */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Image Column */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="relative lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl shadow-2xl shadow-[#3B2418]/15">
                <img
                  src={experienceImg}
                  alt="Warm luxury specialty coffee lounge experience at IKRA SHOP"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="absolute -right-3 -bottom-5 hidden rounded-2xl border border-[#C58B55]/30 bg-[#211812] px-6 py-4 text-[#F8F3E9] shadow-xl sm:block">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#C58B55]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>The IKRA Ritual</span>
                </div>
                <p className="mt-1 font-serif text-base text-[#F8F3E9]">
                  Slow down. Savor every note.
                </p>
              </div>
            </motion.div>

            {/* Copy Column */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6"
            >
              <SectionTitle
                align="left"
                eyebrow="Our Experience"
                title="A Sanctuary Built Around the Craft of Coffee"
              />
              <p className="mt-6 text-base leading-relaxed text-[#6F4E37]">
                Walking into IKRA SHOP is an invitation to pause. The warm aroma of freshly ground
                Arabica, the gentle hiss of steamed milk, and the soft glow of espresso-toned wood
                create a space where mornings begin with intention.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#6F4E37]">
                Whether you are meeting a colleague over a precision Flat White, savoring a quiet
                hour with a heritage Turkish Coffee, or picking up your daily takeaway, our baristas
                treat every order with unhurried artistry.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-5 border-t border-[#3B2418]/10 pt-7">
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#211812]">
                    Precision Extraction
                  </h4>
                  <p className="mt-1 text-sm text-[#6F4E37]">
                    Dialed-in grind, pressure, and water chemistry for peak clarity.
                  </p>
                </div>
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#211812]">
                    Warm Hospitality
                  </h4>
                  <p className="mt-1 text-sm text-[#6F4E37]">
                    Minimalist, welcoming spaces designed for comfort and connection.
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#3B2418] px-7 py-3.5 text-sm font-semibold text-[#F8F3E9] transition-all duration-300 hover:bg-[#211812] hover:shadow-lg"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* E. Customer Testimonials */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Community Voices"
            title="What Our Guests Say"
            subtitle="Stories shared by coffee lovers, creatives, and regulars who make IKRA SHOP part of their daily rhythm."
          />

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {testimonials.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col justify-between rounded-2xl border border-[#3B2418]/10 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-[#3B2418]/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#C58B55]" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#C58B55]" />
                      ))}
                    </div>
                    <Quote className="h-7 w-7 text-[#C58B55]/30" />
                  </div>
                  <p className="mt-5 text-base leading-relaxed text-[#3B2418]">
                    “{review.quote}”
                  </p>
                </div>

                <footer className="mt-7 flex items-center gap-3.5 border-t border-[#3B2418]/10 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B2418] font-serif text-sm font-semibold text-[#C58B55]">
                    {review.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <cite className="block font-serif text-base font-semibold not-italic text-[#211812]">
                      {review.name}
                    </cite>
                    <span className="text-xs text-[#6F4E37]">{review.role}</span>
                  </div>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* F. Call to Action */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#3B2418] px-6 py-16 text-center text-[#F8F3E9] shadow-2xl shadow-[#3B2418]/25 sm:px-12 sm:py-20"
        >
          <div className="bg-coffee-grain pointer-events-none absolute inset-0 opacity-70" />
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C58B55]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C58B55]/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-[#C58B55]">
              <MapPin className="h-3.5 w-3.5" />
              IKRA SHOP Specialty Coffee
            </span>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#F8F3E9] sm:text-5xl">
              Your Perfect Coffee Is Waiting.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F8F3E9]/80 sm:text-lg">
              Step into our café for a freshly pulled espresso, a quiet afternoon pour-over, or
              curated coffee services tailored to your next gathering.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#C58B55] px-8 py-4 text-sm font-semibold text-[#211812] shadow-lg transition-all duration-300 hover:bg-[#d59d68] active:scale-[0.98]"
              >
                <span>Visit IKRA SHOP</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#F8F3E9]/30 px-8 py-4 text-sm font-semibold text-[#F8F3E9] transition-all duration-300 hover:border-[#C58B55] hover:bg-[#C58B55]/10"
              >
                <span>Browse Coffee Menu</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
