# IKRA SHOP — Specialty Coffee Website

> **Every Cup Tells a Story.**

A modern, responsive specialty coffee brand website built with **React**, **Vite**, **Tailwind CSS**, **React Router DOM**, **Framer Motion**, and **Lucide React**.

## Features

- **Brand Identity**: Warm espresso (`#3B2418`), coffee brown (`#6F4E37`), cream (`#F8F3E9`), caramel (`#C58B55`), and dark (`#211812`) palette paired with *Playfair Display* headings and *Inter* body typography, plus a custom minimalist SVG cup-and-bean logo.
- **4 Complete Pages**:
  - **Home** (`/`): Full-bleed editorial hero, Featured Coffee, Why Choose IKRA SHOP, Popular Coffee, Our Experience, Customer Testimonials, and Call to Action.
  - **About** (`/about`): Our Story, Mission, Vision, Passion for Coffee, Commitment to Quality, and editable placeholder statistics.
  - **Services** (`/services`): 12-item coffee menu with interactive category filtering (*All Coffee*, *Hot Coffee*, *Cold Coffee*, *Specialty Drinks*) and 5 additional coffee services (*Takeaway*, *Catering*, *Special Orders*, *Delivery*, *Group Experiences*).
  - **Contact** (`/contact`): Validated contact form with a clear backend/email integration point (`businessInfo.contactFormEndpoint`), editable business details, opening hours, social links, and an embedded map section.
- **Responsive Navigation & Mobile Menu**: Sticky navigation bar with active indicators, smooth scrolling, mobile drawer, and "Explore Menu" CTA.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customizing Content & Integrations

All editable business data lives in `src/data/coffeeData.js`:

- **Menu & Prices**: Update `coffeeMenu` to change item names, descriptions, tasting notes, categories, or USD prices.
- **Contact & Location**: Update `businessInfo` (`address`, `phone`, `email`, `openingHours`, `socials`, and `mapEmbedUrl`).
- **Contact Form Delivery**: Set `businessInfo.contactFormEndpoint` to your backend API or form service URL (e.g., Formspree, Web3Forms, or a custom endpoint) to transmit submissions automatically.
- **About Statistics**: Replace the editable placeholder values in `aboutStats` with your live business numbers.
