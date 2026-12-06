import { motion } from 'motion/react'

type FortuneCookieSVGProps = {
  isBroken: boolean
  /** Pulsaciones acumuladas. A partir de 3 aparecen grietas progresivas. */
  clicks: number
  className?: string
}

const CRACK_STROKE = '#8C583A'

function CookieSparkle({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="#FFF8E7"
      stroke="#D99B52"
      strokeWidth="1.1"
      strokeLinejoin="round"
    >
      <path d="M 0 -9 L 2.4 -2.4 L 9 0 L 2.4 2.4 L 0 9 L -2.4 2.4 L -9 0 L -2.4 -2.4 Z" />
    </g>
  )
}

function BakedSpeckles() {
  return (
    <g fill="#A86B35" opacity="0.34">
      <circle cx="74" cy="120" r="1.9" />
      <circle cx="90" cy="94" r="1.4" />
      <circle cx="100" cy="158" r="1.6" />
      <circle cx="146" cy="152" r="1.8" />
      <circle cx="166" cy="132" r="2.1" />
      <circle cx="158" cy="92" r="1.3" />
      <circle cx="80" cy="146" r="1.2" />
    </g>
  )
}

function WholeCookie({ clicks }: { clicks: number }) {
  return (
    <g filter="url(#fortune-cookie-shadow)">
      <path
        d="M 120 58 C 92 58 66 72 54 96 C 42 120 46 148 68 166 C 84 179 104 186 120 186 C 136 186 156 179 172 166 C 194 148 198 120 186 96 C 174 72 148 58 120 58 Z"
        fill="url(#fortune-cookie-gold)"
        stroke={CRACK_STROKE}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      <path
        d="M 121 60 C 146 60 172 74 184 98 C 196 122 192 148 170 164 C 154 175 138 183 121 185 C 128 156 130 124 126 96 C 124 82 122 68 121 60 Z"
        fill="url(#fortune-cookie-fold)"
        opacity="0.7"
      />

      <path
        d="M 74 160 C 92 172 148 172 166 160 C 156 179 137 186 120 186 C 103 186 84 179 74 160 Z"
        fill="#C98B48"
        opacity="0.34"
      />

      <path
        d="M 121 58 C 118 86 118 118 121 146 C 123 161 124 175 121 186"
        fill="none"
        stroke={CRACK_STROKE}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        d="M 112 70 C 105 96 104 126 110 152 C 112 164 113 174 110 182"
        fill="none"
        stroke="#FBEBC8"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />

      <path
        d="M 64 112 C 70 90 88 74 108 66"
        fill="none"
        stroke="#FFF4D8"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.58"
      />
      <path
        d="M 56 126 C 60 141 70 153 84 161"
        fill="none"
        stroke="#FFF4D8"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.36"
      />
      <path
        d="M 164 84 C 176 94 184 106 186 118"
        fill="none"
        stroke="#F4C887"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.45"
      />

      <BakedSpeckles />

      {clicks >= 3 && (
        <motion.g
          key={clicks >= 5 ? 'cracks-deep' : 'cracks-light'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.16 }}
          fill="none"
          stroke={CRACK_STROKE}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M 116 92 L 123 103 L 114 113 L 122 124" />
          <path d="M 122 124 L 116 134 L 123 146" />

          {clicks >= 5 && (
            <>
              <path d="M 114 113 L 103 107 L 97 96" />
              <path d="M 123 103 L 135 96 L 139 87" />
              <path d="M 116 134 L 128 140 L 134 150" />
              <path d="M 114 145 L 105 153" />
              <path d="M 122 110 L 128 118" />
            </>
          )}
        </motion.g>
      )}

      <CookieSparkle x={202} y={62} scale={1} />
      <CookieSparkle x={214} y={88} scale={0.5} />
      <circle cx="192" cy="86" r="2" fill="#FFF8E7" opacity="0.85" />
    </g>
  )
}

function BrokenCookie() {
  return (
    <g>
      <ellipse
        cx="120"
        cy="210"
        rx="88"
        ry="11"
        fill="#8C583A"
        opacity="0.12"
      />
      <ellipse
        cx="120"
        cy="124"
        rx="100"
        ry="82"
        fill="url(#fortune-cookie-glow)"
      />

      <motion.g
        initial={{ opacity: 0, y: 20, scale: 0.78 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 190, damping: 15, delay: 0.1 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <g transform="rotate(-5 120 120)">
          <rect
            x="92"
            y="66"
            width="56"
            height="112"
            rx="7"
            fill="#FFFDF9"
            stroke="#C86D7C"
            strokeWidth="2.2"
          />
          <path
            d="M 102 90 H 138 M 102 103 H 132 M 102 116 H 136"
            stroke="#E9BEC5"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 120 138 C 117 132 108 132 108 139 C 108 145 120 151 120 151 C 120 151 132 145 132 139 C 132 132 123 132 120 138 Z"
            fill="#C86D7C"
            opacity="0.8"
          />
        </g>
      </motion.g>

      <motion.g
        initial={{ x: 0, rotate: 0 }}
        animate={{ x: -13, rotate: -7 }}
        transition={{ type: 'spring', stiffness: 210, damping: 16 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'right center' }}
        filter="url(#fortune-cookie-shadow)"
      >
        <path
          d="M 121 58 C 94 58 68 72 55 96 C 43 120 47 148 68 166 C 82 177 100 184 117 186 L 113 172 L 121 162 L 111 148 L 120 134 L 110 120 L 119 106 L 109 92 L 117 78 L 112 68 Z"
          fill="url(#fortune-cookie-gold)"
          stroke={CRACK_STROKE}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M 64 112 C 70 90 88 74 108 66"
          fill="none"
          stroke="#FFF4D8"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M 112 68 L 117 78 L 109 92 L 119 106 L 110 120 L 120 134 L 111 148 L 121 162 L 113 172"
          fill="none"
          stroke="#B97A3C"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.5"
        />
        <g fill="#A86B35" opacity="0.32">
          <circle cx="74" cy="120" r="1.8" />
          <circle cx="90" cy="96" r="1.3" />
          <circle cx="98" cy="154" r="1.5" />
          <circle cx="80" cy="146" r="1.2" />
        </g>
      </motion.g>

      <motion.g
        initial={{ x: 0, rotate: 0 }}
        animate={{ x: 13, rotate: 7 }}
        transition={{ type: 'spring', stiffness: 210, damping: 16 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'left center' }}
        filter="url(#fortune-cookie-shadow)"
      >
        <path
          d="M 121 58 L 130 68 L 125 78 L 133 92 L 123 106 L 132 120 L 122 134 L 131 148 L 121 162 L 129 172 L 125 186 C 142 184 158 177 172 166 C 193 148 197 120 185 96 C 174 72 148 58 121 58 Z"
          fill="url(#fortune-cookie-gold)"
          stroke={CRACK_STROKE}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M 184 112 C 178 90 160 74 140 66"
          fill="none"
          stroke="#FFF4D8"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M 130 68 L 125 78 L 133 92 L 123 106 L 132 120 L 122 134 L 131 148 L 121 162 L 129 172"
          fill="none"
          stroke="#B97A3C"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.5"
        />
        <g fill="#A86B35" opacity="0.32">
          <circle cx="148" cy="150" r="1.7" />
          <circle cx="168" cy="130" r="2" />
          <circle cx="158" cy="94" r="1.2" />
        </g>
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, -4, 0] }}
        transition={{
          opacity: { duration: 0.25, delay: 0.18 },
          y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
        }}
        fill="url(#fortune-cookie-gold)"
        stroke={CRACK_STROKE}
        strokeWidth="1.2"
        strokeLinejoin="round"
      >
        <path d="M 38 166 l 8 -3 4 6 -7 4 z" />
        <path d="M 188 158 l 9 -2 3 7 -8 3 z" />
        <path d="M 66 196 l 7 -2 3 5 -6 3 z" />
        <path d="M 168 192 l 8 -3 4 6 -7 4 z" />
      </motion.g>

      <motion.g
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, type: 'spring', stiffness: 200, damping: 14 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <CookieSparkle x={38} y={92} scale={0.85} />
        <CookieSparkle x={206} y={100} scale={0.6} />
        <circle cx="54" cy="76" r="2.2" fill="#E6B980" opacity="0.9" />
        <circle cx="196" cy="70" r="1.7" fill="#FFF8E7" opacity="0.9" />
      </motion.g>
    </g>
  )
}

export function FortuneCookieSVG({
  isBroken,
  clicks,
  className = '',
}: FortuneCookieSVGProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    >
      <defs>
        <linearGradient
          id="fortune-cookie-gold"
          x1="0.1"
          y1="0.05"
          x2="0.85"
          y2="0.95"
        >
          <stop offset="0%" stopColor="#F8DCA8" />
          <stop offset="45%" stopColor="#F0C57E" />
          <stop offset="100%" stopColor="#D99B52" />
        </linearGradient>
        <linearGradient
          id="fortune-cookie-fold"
          x1="0"
          y1="0"
          x2="1"
          y2="0.7"
        >
          <stop offset="0%" stopColor="#E3AE68" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#B97A3C" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="fortune-cookie-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F3D098" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F3D098" stopOpacity="0" />
        </radialGradient>
        <filter
          id="fortune-cookie-shadow"
          x="-35%"
          y="-35%"
          width="170%"
          height="170%"
        >
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="8"
            floodColor="#8C583A"
            floodOpacity="0.22"
          />
        </filter>
      </defs>

      <ellipse
        cx="120"
        cy="212"
        rx="72"
        ry="10"
        fill="#8C583A"
        opacity="0.1"
      />

      {isBroken ? <BrokenCookie /> : <WholeCookie clicks={clicks} />}
    </svg>
  )
}
