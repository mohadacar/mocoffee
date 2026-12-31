import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Instagram,
  Facebook,
  Twitter,
  Loader2,
  ExternalLink,
} from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { businessInfo } from '../data/coffeeData'
import contactBg from '../assets/images/contact-bg.jpg'

const initialFormState = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [searchParams] = useSearchParams()
  const [formData, setFormData] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitState, setSubmitState] = useState(null) // { type: 'sent' | 'integration_required' | 'error', message: string }

  useEffect(() => {
    const presetSubject = searchParams.get('subject')
    if (presetSubject) {
      setFormData((prev) => ({ ...prev, subject: presetSubject }))
    }
  }, [searchParams])

  const validate = () => {
    const nextErrors = {}
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (formData.phone.trim() && !/^[+\d\s().-]{7,20}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a subject for your inquiry.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[name]
        return updated
      })
    }
    if (submitState) setSubmitState(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    setSubmitState(null)

    try {
      if (businessInfo.contactFormEndpoint) {
        const response = await fetch(businessInfo.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        })
        if (!response.ok) {
          throw new Error('The server could not process your message right now.')
        }
        setSubmitState({
          type: 'sent',
          message:
            'Thank you for reaching out to IKRA SHOP. Your message has been delivered and our team will respond shortly.',
        })
        setFormData(initialFormState)
      } else {
        // Honest integration point: never pretend a message was delivered without a backend
        await new Promise((resolve) => setTimeout(resolve, 450))
        setSubmitState({
          type: 'integration_required',
          message:
            'Your form details passed validation. Because no live email or backend endpoint is connected yet, this message was not transmitted automatically. Connect your backend or email service via businessInfo.contactFormEndpoint in src/data/coffeeData.js, or open it in your email app below.',
        })
      }
    } catch (err) {
      setSubmitState({
        type: 'error',
        message: err.message || 'Something went wrong while sending your message. Please try again.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const mailtoHref = `mailto:${businessInfo.email.split(' ')[0]}?subject=${encodeURIComponent(
    formData.subject || 'IKRA SHOP Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\n\n${formData.message}`
  )}`

  const socials = [
    { name: 'Instagram', href: businessInfo.socials.instagram, icon: Instagram },
    { name: 'Facebook', href: businessInfo.socials.facebook, icon: Facebook },
    { name: 'X / Twitter', href: businessInfo.socials.twitter, icon: Twitter },
  ]

  return (
    <div className="bg-[#F8F3E9]">
      {/* Page Hero with Coffee Shop Background Image */}
      <section className="relative overflow-hidden bg-[#211812] pt-36 pb-24 text-[#F8F3E9]">
        <div className="absolute inset-0">
          <img
            src={contactBg}
            alt="Warm dusk atmosphere inside IKRA SHOP specialty coffee bar"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#211812]/80 via-[#211812]/65 to-[#211812]" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] uppercase text-[#C58B55]"
          >
            <span className="h-[1px] w-6 bg-[#C58B55]" />
            Contact IKRA SHOP
            <span className="h-[1px] w-6 bg-[#C58B55]" />
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Let’s Connect Over{' '}
            <span className="italic text-[#C58B55]">Coffee.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#F8F3E9]/80 sm:text-lg"
          >
            Questions about our menu, catering bookings, special orders, or group tasting sessions?
            We would love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Business Details */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="rounded-3xl border border-[#3B2418]/10 bg-white p-8 shadow-sm sm:p-10 lg:col-span-7"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#211812] sm:text-3xl">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-[#6F4E37]">
                Fill out the form below for general inquiries, coffee catering, or bespoke orders.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#3B2418]"
                    >
                      Full Name <span className="text-[#C58B55]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`mt-2 w-full rounded-xl border bg-[#F8F3E9]/50 px-4 py-3 text-sm text-[#211812] placeholder-[#6F4E37]/50 transition-colors focus:bg-white focus:outline-none ${
                        errors.fullName
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#3B2418]/15 focus:border-[#C58B55]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#3B2418]"
                    >
                      Email Address <span className="text-[#C58B55]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-2 w-full rounded-xl border bg-[#F8F3E9]/50 px-4 py-3 text-sm text-[#211812] placeholder-[#6F4E37]/50 transition-colors focus:bg-white focus:outline-none ${
                        errors.email
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#3B2418]/15 focus:border-[#C58B55]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#3B2418]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      aria-invalid={Boolean(errors.phone)}
                      className={`mt-2 w-full rounded-xl border bg-[#F8F3E9]/50 px-4 py-3 text-sm text-[#211812] placeholder-[#6F4E37]/50 transition-colors focus:bg-white focus:outline-none ${
                        errors.phone
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#3B2418]/15 focus:border-[#C58B55]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#3B2418]"
                    >
                      Subject <span className="text-[#C58B55]">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Coffee Catering, Order Inquiry..."
                      aria-invalid={Boolean(errors.subject)}
                      className={`mt-2 w-full rounded-xl border bg-[#F8F3E9]/50 px-4 py-3 text-sm text-[#211812] placeholder-[#6F4E37]/50 transition-colors focus:bg-white focus:outline-none ${
                        errors.subject
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#3B2418]/15 focus:border-[#C58B55]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#3B2418]"
                  >
                    Message <span className="text-[#C58B55]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can make your coffee experience special..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-2 w-full resize-y rounded-xl border bg-[#F8F3E9]/50 px-4 py-3 text-sm text-[#211812] placeholder-[#6F4E37]/50 transition-colors focus:bg-white focus:outline-none ${
                      errors.message
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#3B2418]/15 focus:border-[#C58B55]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                {/* Status Feedback */}
                {submitState && (
                  <div
                    role="status"
                    className={`rounded-2xl border p-4 text-sm ${
                      submitState.type === 'sent'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : submitState.type === 'integration_required'
                        ? 'border-[#C58B55]/40 bg-[#F8F3E9] text-[#3B2418]'
                        : 'border-red-200 bg-red-50 text-red-800'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {submitState.type === 'sent' ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C58B55]" />
                      )}
                      <div className="space-y-2.5">
                        <p className="leading-relaxed">{submitState.message}</p>
                        {submitState.type === 'integration_required' && (
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1.5 font-semibold text-[#3B2418] underline decoration-[#C58B55] underline-offset-4 hover:text-[#6F4E37]"
                          >
                            <span>Open Draft in Email Client</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#3B2418] px-7 py-4 text-sm font-semibold text-[#F8F3E9] shadow-md transition-all duration-300 hover:bg-[#211812] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Validating...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#C58B55]" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Business Contact Details */}
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex flex-col justify-between gap-6 lg:col-span-5"
            >
              <div className="rounded-3xl bg-[#211812] p-8 text-[#F8F3E9] shadow-xl sm:p-10">
                <span className="text-xs font-semibold tracking-[0.24em] uppercase text-[#C58B55]">
                  Visit Our Café
                </span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F8F3E9] sm:text-3xl">
                  Contact Information
                </h2>
                <p className="mt-2 text-xs text-[#F8F3E9]/55">
                  Editable business placeholders — update in src/data/coffeeData.js.
                </p>

                <ul className="mt-8 space-y-6 text-sm">
                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B2418] text-[#C58B55]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#C58B55]">
                        Location
                      </p>
                      <p className="mt-1 text-[#F8F3E9]/85">{businessInfo.address}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B2418] text-[#C58B55]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#C58B55]">
                        Phone
                      </p>
                      <p className="mt-1 text-[#F8F3E9]/85">{businessInfo.phone}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B2418] text-[#C58B55]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#C58B55]">
                        Email
                      </p>
                      <p className="mt-1 text-[#F8F3E9]/85">{businessInfo.email}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B2418] text-[#C58B55]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="w-full">
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#C58B55]">
                        Opening Hours
                      </p>
                      <div className="mt-2 space-y-1.5 text-[#F8F3E9]/80">
                        {businessInfo.openingHours.map((slot) => (
                          <div key={slot.days} className="flex justify-between gap-4 text-xs sm:text-sm">
                            <span>{slot.days}</span>
                            <span className="font-medium text-[#F8F3E9]">{slot.hours}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                </ul>

                {/* Social Links */}
                <div className="mt-8 border-t border-[#F8F3E9]/10 pt-6">
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#C58B55]">
                    Follow IKRA SHOP
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    {socials.map(({ name, href, icon: Icon }) =>
                      href ? (
                        <a
                          key={name}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`IKRA SHOP on ${name}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F3E9]/20 text-[#F8F3E9]/85 transition-all hover:border-[#C58B55] hover:bg-[#C58B55] hover:text-[#211812]"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      ) : null
                    )}
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Google Maps / Location Section */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Find Us"
            title="Visit Our Coffee House"
            subtitle="Replace the map embed URL in src/data/coffeeData.js with your live Google Maps storefront pin."
          />

          <div className="mt-10 overflow-hidden rounded-3xl border border-[#3B2418]/15 bg-white shadow-lg">
            <iframe
              title="IKRA SHOP Location Map"
              src={businessInfo.mapEmbedUrl}
              className="h-[360px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
