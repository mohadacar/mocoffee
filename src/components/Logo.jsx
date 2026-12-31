import React from 'react'

/**
 * Minimalist IKRA SHOP brand mark combining a geometric coffee cup & bean emblem
 * with refined Playfair Display typography.
 */
export default function Logo({ variant = 'dark', showTagline = false, className = '' }) {
  const isLight = variant === 'light'
  const textColor = isLight ? 'text-[#F8F3E9]' : 'text-[#211812]'
  const subColor = isLight ? 'text-[#C58B55]' : 'text-[#6F4E37]'
  const cupStroke = isLight ? '#F8F3E9' : '#3B2418'
  const accentColor = '#C58B55'

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#C58B55]/40 bg-[#C58B55]/10">
        <svg
          width="24"
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Rising steam curves */}
          <path
            d="M12 8.5C12 6.8 13.5 6.2 13.5 4.5"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M16.5 8C16.5 6.3 18 5.7 18 4"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Minimalist coffee cup silhouette */}
          <path
            d="M6.5 12H21.5V18.5C21.5 22.6421 18.1421 26 14 26C9.85786 26 6.5 22.6421 6.5 18.5V12Z"
            stroke={cupStroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Cup handle */}
          <path
            d="M21.5 13.8H23.5C25.1569 13.8 26.5 15.1431 26.5 16.8C26.5 18.4569 25.1569 19.8 23.5 19.8H21.5"
            stroke={cupStroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Coffee bean accent inside cup */}
          <ellipse
            cx="14"
            cy="18.6"
            rx="2.3"
            ry="3.1"
            transform="rotate(-22 14 18.6)"
            fill={accentColor}
          />
          <path
            d="M13.1 16.2C14.1 17.6 13.9 19.5 14.9 21"
            stroke={isLight ? '#211812' : '#F8F3E9'}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Saucer line */}
          <path
            d="M5 28.5H23"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl font-semibold tracking-[0.16em] uppercase ${textColor}`}
        >
          IKRA <span className="font-normal text-[#C58B55]">SHOP</span>
        </span>
        {showTagline && (
          <span className={`mt-1 text-[10px] font-medium tracking-[0.22em] uppercase ${subColor}`}>
            Every Cup Tells a Story
          </span>
        )}
      </div>
    </div>
  )
}
