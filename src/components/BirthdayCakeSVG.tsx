type BirthdayCakeSVGProps = {
  className?: string
}

/**
 * Torta artesanal ilustrada. La superficie superior queda libre para que la
 * vista coloque encima las 24 velitas en sus posiciones de arrastre.
 */
export function BirthdayCakeSVG({ className = '' }: BirthdayCakeSVGProps) {
  const drips = [
    { cx: 58, r: 7 },
    { cx: 82, r: 9 },
    { cx: 108, r: 8 },
    { cx: 134, r: 11 },
    { cx: 158, r: 9 },
    { cx: 184, r: 11 },
    { cx: 210, r: 8 },
    { cx: 236, r: 10 },
    { cx: 262, r: 8 },
    { cx: 288, r: 9 },
    { cx: 306, r: 6 },
  ].map((drip) => ({
    ...drip,
    // Cada gota cuelga del borde inferior de la superficie elíptica.
    cy:
      218 +
      48 * Math.sqrt(1 - ((drip.cx - 180) / 132) ** 2) +
      2,
  }))

  const pipingDots = [
    66, 84, 102, 120, 138, 156, 174, 192, 210, 228, 246, 264, 282, 300,
  ]

  return (
    <svg
      viewBox="0 0 360 380"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <linearGradient id="gift-23-cake-sponge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E7C3BD" />
          <stop offset="100%" stopColor="#D8A6A3" />
        </linearGradient>
        <linearGradient id="gift-23-cake-frosting" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF9F4" />
          <stop offset="100%" stopColor="#F4DED8" />
        </linearGradient>
        <linearGradient id="gift-23-cake-plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F1DCDE" />
        </linearGradient>
      </defs>

      {/* Sombra y base */}
      <ellipse cx="180" cy="354" rx="152" ry="16" fill="#4A252C" opacity=".09" />
      <ellipse
        cx="180"
        cy="337"
        rx="149"
        ry="22"
        fill="url(#gift-23-cake-plate)"
        stroke="#D49A9E"
        strokeWidth="1.6"
      />
      <ellipse cx="180" cy="332" rx="128" ry="13" fill="#EED6D8" opacity=".55" />
      <path
        d="M152 325h56"
        stroke="#C86D7C"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity=".35"
      />

      {/* Piso de la torta */}
      <rect
        x="45"
        y="225"
        width="270"
        height="102"
        rx="27"
        fill="url(#gift-23-cake-sponge)"
        stroke="#D49A9E"
        strokeWidth="1.6"
      />

      {/* Glaseado del borde con gotas */}
      <rect x="45" y="225" width="270" height="17" fill="#FFF9F4" />

      {/* Superficie superior */}
      <ellipse
        cx="180"
        cy="218"
        rx="132"
        ry="48"
        fill="url(#gift-23-cake-frosting)"
        stroke="#D49A9E"
        strokeWidth="1.5"
      />

      {/* Gotas de glaseado sobre el borde del frente */}
      {drips.map((drip) => (
        <circle
          key={`${drip.cx}-${drip.r}`}
          cx={drip.cx}
          cy={drip.cy}
          r={drip.r}
          fill="#FFF9F4"
        />
      ))}

      <ellipse cx="180" cy="214" rx="118" ry="37" fill="#FBE9E3" opacity=".8" />
      <ellipse
        cx="180"
        cy="211"
        rx="101"
        ry="30"
        fill="none"
        stroke="#EED6D8"
        strokeWidth="1"
        strokeDasharray="3 5"
        opacity=".85"
      />

      {/* Confites sobre la superficie */}
      <g strokeLinecap="round">
        <path d="M88 224h8" stroke="#C86D7C" strokeWidth="2.4" />
        <path d="M111 239h7" stroke="#E6B980" strokeWidth="2.2" />
        <path d="M257 233h8" stroke="#A9C9A4" strokeWidth="2.2" />
        <path d="M281 219h7" stroke="#C86D7C" strokeWidth="2.4" />
        <path d="M68 214h6" stroke="#E6B980" strokeWidth="2.2" />
        <path d="M290 241h6" stroke="#B89BD4" strokeWidth="2.2" />
        <circle cx="102" cy="209" r="1.8" fill="#C86D7C" />
        <circle cx="264" cy="206" r="1.8" fill="#E6B980" />
        <circle cx="147" cy="197" r="1.5" fill="#A9C9A4" />
        <circle cx="218" cy="198" r="1.5" fill="#B89BD4" />
      </g>

      {/* Piping del frente */}
      <g fill="#FFF9F4" opacity=".9">
        {pipingDots.map((cx) => (
          <circle key={cx} cx={cx} cy={290} r="3.2" />
        ))}
      </g>
      <path
        d="M56 279h248"
        stroke="#FAF5F6"
        strokeWidth="1.2"
        strokeDasharray="2 7"
        strokeLinecap="round"
        opacity=".7"
      />

      {/* Número y decoración central */}
      <text
        x="180"
        y="303"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="30"
        fontWeight="600"
        fill="#C86D7C"
        opacity=".82"
      >
        24
      </text>
      <path
        d="M134 269c-4-4-10-2-10 3 0 5 10 10 10 10s10-5 10-10c0-5-6-7-10-3Z"
        fill="#D49A9E"
        opacity=".55"
      />
      <path
        d="M226 269c-4-4-10-2-10 3 0 5 10 10 10 10s10-5 10-10c0-5-6-7-10-3Z"
        fill="#D49A9E"
        opacity=".55"
      />

      {/* Rositas laterales */}
      <g opacity=".8">
        <circle cx="70" cy="264" r="6.5" fill="#EED6D8" stroke="#C86D7C" strokeWidth="1" />
        <circle cx="70" cy="264" r="2.6" fill="#C86D7C" opacity=".65" />
        <path
          d="M76 269c5 1 9 3 12 7"
          stroke="#A9C9A4"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="290" cy="264" r="6.5" fill="#EED6D8" stroke="#C86D7C" strokeWidth="1" />
        <circle cx="290" cy="264" r="2.6" fill="#C86D7C" opacity=".65" />
        <path
          d="M284 269c-5 1-9 3-12 7"
          stroke="#A9C9A4"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  )
}
