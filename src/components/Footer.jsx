import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react'
import Logo from './Logo'
import { businessInfo, additionalServices } from '../data/coffeeData'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Coffee Menu & Services', to: '/services' },
  { label: 'Contact & Visit', to: '/contact' },
]

export default function Footer() {
  const configuredSocials = [
    { name: 'Instagram', href: businessInfo.socials.instagram, icon: Instagram },
    { name: 'Facebook', href: businessInfo.socials.facebook, icon: Facebook },
    { name: 'X / Twitter', href: businessInfo.socials.twitter, icon: Twitter },
  ]

  return (
    <footer className="bg-[#211812] text-[#F8F3E9]">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-12 border-b border-[#F8F3E9]/10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-5">
            <Logo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-[#F8F3E9]/70">
              An international specialty coffee house dedicated to small-batch roasting, precision
              brewing, and warm spaces where every cup tells a story.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {configuredSocials.map(({ name, href, icon: Icon }) =>
                href ? (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`IKRA SHOP on ${name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F3E9]/15 text-[#F8F3E9]/80 transition-all duration-300 hover:border-[#C58B55] hover:bg-[#C58B55] hover:text-[#211812]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    key={name}
                    title={`${name} — configure in src/data/coffeeData.js`}
                    aria-label={`${name} (not yet configured)`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F3E9]/10 text-[#F8F3E9]/40"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F8F3E9]">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 text-[#F8F3E9]/70 transition-colors hover:text-[#C58B55]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#C58B55]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F8F3E9]">Our Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {additionalServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services#additional-services"
                    className="inline-flex items-center gap-2 text-[#F8F3E9]/70 transition-colors hover:text-[#C58B55]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#C58B55]" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F8F3E9]">Contact Info</h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#F8F3E9]/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B55]" />
                <span>{businessInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C58B55]" />
                <span>{businessInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#C58B55]" />
                <span>{businessInfo.email}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B55]" />
                <span>{businessInfo.hoursSummary}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-[#F8F3E9]/55 sm:flex-row">
          <p>© 2026 IKRA SHOP. All Rights Reserved.</p>
          <p className="tracking-wide text-[#C58B55]/80">Every Cup Tells a Story.</p>
        </div>
      </div>
    </footer>
  )
}
