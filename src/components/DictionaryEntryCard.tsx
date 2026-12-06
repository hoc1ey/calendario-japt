import { useId, useState } from 'react'
import {
  Eye,
  EyeOff,
  Heart,
  MessageCircleHeart,
  Sparkles,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { DictionaryEntry } from '../data/josselynDictionary'

type DictionaryEntryCardProps = {
  entry: DictionaryEntry
  index: number
  isFavorite: boolean
  onToggleFavorite: (entryId: string) => void
}

function DangerMeter({ level }: { level: DictionaryEntry['danger'] }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.15em] text-plum/55 uppercase">
        Nivel de drama
      </span>
      <span
        role="img"
        aria-label={`Nivel de drama: ${level} de 5`}
        className="flex items-center gap-0.5"
      >
        {Array.from({ length: 5 }, (_, index) => {
          const isActive = index < level

          return (
            <Sparkles
              key={index}
              size={13}
              strokeWidth={isActive ? 2 : 1.5}
              fill={isActive ? 'currentColor' : 'none'}
              aria-hidden="true"
              className={isActive ? 'text-berry' : 'text-petal/35'}
            />
          )
        })}
      </span>
    </div>
  )
}

export function DictionaryEntryCard({
  entry,
  index,
  isFavorite,
  onToggleFavorite,
}: DictionaryEntryCardProps) {
  const [isTranslationVisible, setIsTranslationVisible] = useState(true)
  const headingId = useId()
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      aria-labelledby={headingId}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.3),
        duration: 0.38,
        ease: 'easeOut',
      }}
      className="relative overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/70 p-5 shadow-[0_14px_28px_-24px_rgba(74,37,44,0.55)]"
    >
      <span
        aria-hidden="true"
        className="absolute -top-1.5 left-6 h-4 w-12 -rotate-3 rounded-[2px] border border-petal/25 bg-canvas/85"
      />

      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-petal/30 px-3 py-1 text-xs font-semibold text-berry">
          {entry.category}
        </span>
        <button
          type="button"
          onClick={() => onToggleFavorite(entry.id)}
          aria-label={
            isFavorite
              ? `Quitar ${entry.expression} de favoritos`
              : `Guardar ${entry.expression} en favoritos`
          }
          aria-pressed={isFavorite}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-petal/50 bg-canvas/80 text-berry transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          <Heart
            size={17}
            strokeWidth={1.9}
            fill={isFavorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <h2
        id={headingId}
        className="mt-3 font-serif text-[1.7rem] leading-[1.1] text-plum"
      >
        {entry.expression}
      </h2>
      <p className="mt-1.5 font-sans text-xs font-semibold text-plum/55 italic">
        {entry.phonetic}
      </p>

      <p className="mt-3 text-[13px] leading-relaxed text-plum/70">
        <span className="font-bold text-plum/80">Lo que aparenta: </span>
        {entry.literal}
      </p>

      <div className="mt-3.5 rounded-2xl border-l-4 border-berry bg-canvas p-3.5">
        <div className="flex items-center justify-between gap-3">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
            Significado real
          </p>
          <button
            type="button"
            onClick={() => setIsTranslationVisible((visible) => !visible)}
            aria-label={
              isTranslationVisible
                ? `Ocultar traducción real de ${entry.expression}`
                : `Revelar traducción real de ${entry.expression}`
            }
            aria-pressed={isTranslationVisible}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-berry transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            {isTranslationVisible ? (
              <EyeOff size={15} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Eye size={15} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>

        {isTranslationVisible ? (
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-plum">
            {entry.realMeaning}
          </p>
        ) : (
          <p className="mt-1.5 font-hand text-lg leading-snug text-plum/55">
            Traducción archivada por seguridad emocional. Toca el ojo para
            revelarla cuando estés lista.
          </p>
        )}
      </div>

      <blockquote className="mt-3.5 flex items-start gap-2">
        <MessageCircleHeart
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-berry"
        />
        <p className="font-hand text-lg leading-snug text-plum/80">
          “{entry.example}”
        </p>
      </blockquote>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-petal/70 pt-3">
        <DangerMeter level={entry.danger} />
        <span className="text-[10px] font-bold tracking-[0.12em] text-plum/40 uppercase">
          Archivo confidencial
        </span>
      </div>
    </motion.article>
  )
}
