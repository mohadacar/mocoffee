import React, { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './Logo'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Pages with dark full-bleed heroes start transparent with light text
  const hasDarkHero = ['/', '/about', '/services', '/contact'].includes(location.pathname)
  const useLightText = hasDarkHero && !scrolled && !isOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? 'bg-[#211812]/95 py-3 shadow-lg shadow-[#211812]/15 backdrop-blur-md border-b border-[#C58B55]/15'
          : 'bg-gradient-to-b from-[#211812]/80 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" aria-label="IKRA SHOP Home" className="focus:outline-none">
          <Logo variant="light" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `group relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#C58B55]'
                    : useLightText
                    ? 'text-[#F8F3E9]/85 hover:text-[#F8F3E9]'
                    : 'text-[#F8F3E9]/80 hover:text-[#F8F3E9]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.name}</span>
                  <span
                    className={`absolute inset-x-4 bottom-0.5 h-[2px] rounded-full bg-[#C58B55] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-[#C58B55] px-5 py-2.5 text-sm font-semibold text-[#211812] shadow-md shadow-[#211812]/20 transition-all duration-300 hover:bg-[#d49b66] hover:shadow-lg active:scale-[0.98]"
          >
            <span>Explore Menu</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F3E9]/20 text-[#F8F3E9] transition-colors hover:border-[#C58B55] hover:text-[#C58B55] md:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#C58B55]/15 bg-[#211812] md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#3B2418] text-[#C58B55]'
                        : 'text-[#F8F3E9]/85 hover:bg-[#3B2418]/60 hover:text-[#F8F3E9]'
                    }`
                  }
                >
                  <span>{link.name}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C58B55]/60" />
                </NavLink>
              ))}
              <div className="mt-4 pt-3 border-t border-[#F8F3E9]/10">
                <Link
                  to="/services"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C58B55] px-5 py-3 text-sm font-semibold text-[#211812] transition-colors hover:bg-[#d49b66]"
                >
                  <span>Explore Menu</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
