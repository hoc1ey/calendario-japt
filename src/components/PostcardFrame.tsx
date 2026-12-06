import { ImagePlus } from 'lucide-react'

type PostcardFrameProps = {
  imageUrl?: string
  alt?: string
  caption?: string
  className?: string
}

function RoseSticker() {
  return (
    <svg
      viewBox="0 0 56 56"
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-8 h-12 w-12 rotate-6 drop-shadow-sm"
    >
      <circle
        cx="30"
        cy="24"
        r="15"
        fill="#FAF5F6"
        stroke="#EED6D8"
        strokeWidth="2"
      />
      <path
        d="M30 18c3.3 0 6 2.7 6 6 0 4.5-2.7 7-6 9.5-3.3-2.5-6-5-6-9.5 0-3.3 2.7-6 6-6Z"
        fill="#D49A9E"
        stroke="#4A252C"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M30 21c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3Zm0 2c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1Z"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="1"
      />
      <path
        d="M30 34v10M30 40c-4 0-6-2-7-5 3.5 0 6 1.5 7 5Zm1 3c4 0 6-2 7-5-3.5 0-6 1.5-7 5Z"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PostcardFrame({
  imageUrl,
  alt = 'Nuestra postal del primer día',
  caption = 'Capítulo 1: El bus hacia la ecuatoriana',
  className = '',
}: PostcardFrameProps) {
  return (
    <figure className={`relative mx-auto w-full max-w-[280px] ${className}`}>
      <div className="relative -rotate-1 rounded-2xl border border-blush bg-white p-3 pb-7 shadow-md">
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] bg-petal/50"
        />

        <div className="relative aspect-square overflow-hidden rounded-xl bg-canvas">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={alt}
              className="h-full w-full rounded-xl object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-petal bg-canvas px-5 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-blush text-berry">
                <ImagePlus
                  size={22}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <p className="text-[13px] leading-relaxed text-plum/60">
                Espacio reservado para nuestra postal
              </p>
            </div>
          )}
        </div>

        <RoseSticker />

        <figcaption className="absolute inset-x-2 bottom-1.5 text-center font-hand text-sm leading-tight text-plum/75">
          {caption}
        </figcaption>
      </div>
    </figure>
  )
}
