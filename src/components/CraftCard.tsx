import type { ReactNode } from 'react'

type CraftCardProps = {
  children: ReactNode
  className?: string
  ornament?: 'cat' | 'rose' | 'none'
}

function PeekingCat() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="absolute -top-6 right-4 z-20 h-16 w-16 drop-shadow-sm"
    >
      <path
        d="M14 28 10 12l14 8a26 26 0 0 1 16 0l14-8-4 16a19 19 0 0 1 2 8c0 12-9 20-20 20s-20-8-20-20a19 19 0 0 1 2-8Z"
        fill="#FAF5F6"
        stroke="#4A252C"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="m16 17 2 8 7-4M48 17l-2 8-7-4"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M23 33c1.5-1.5 4-1.5 5.5 0M35.5 33c1.5-1.5 4-1.5 5.5 0"
        stroke="#4A252C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 37v3M28 43c1.5 1.5 6.5 1.5 8 0"
        stroke="#C86D7C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M19 38h-6M20 43l-6 2M45 38h6M44 43l6 2"
        stroke="#4A252C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M23 51c0 3 4 3 4 0M37 51c0 3 4 3 4 0"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function Rose() {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="absolute -bottom-5 -left-3 h-16 w-16 opacity-75"
    >
      <path
        d="M33 34c-2 10-1 18 3 27"
        stroke="#C86D7C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M33 48c-7-1-11-5-12-10 6 0 10 3 12 10ZM34 54c7 0 11-4 13-9-6 0-10 3-13 9Z"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 12c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9Z"
        fill="#D49A9E"
        stroke="#4A252C"
        strokeWidth="1.8"
      />
      <path
        d="M32 17c2.5 0 4.5 2 4.5 4.5S34.5 26 32 26s-4.5-2-4.5-4.5S29.5 17 32 17Zm0 3.5c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5.7-1.5 1.5-1.5Z"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="1.2"
      />
    </svg>
  )
}

export function CraftCard({
  children,
  className = '',
  ornament = 'cat',
}: CraftCardProps) {
  return (
    <div
      className={`relative rounded-3xl bg-blush p-5 pt-6 shadow-craft ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-1.5 left-7 z-20 h-4 w-14 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[1.25rem] border-2 border-dashed border-petal/75"
      />
      {ornament === 'cat' && <PeekingCat />}
      {ornament === 'rose' && <Rose />}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
