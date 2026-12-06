import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Heart,
  Search,
  SearchX,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import { DictionaryEntryCard } from '../components/DictionaryEntryCard'
import {
  DICTIONARY_CATEGORIES,
  josselynDictionary,
  normalizeDictionaryText,
  type DictionaryEntry,
  type DictionaryFilter,
} from '../data/josselynDictionary'
import { useBirthdayStore } from '../store/useBirthdayStore'

const FAVORITES_STORAGE_KEY = 'anahi-josselyn-favorites-v1'

function readFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)

    if (!raw) {
      return []
    }

    const parsed: unknown = JSON.parse(raw)

    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : []
  } catch {
    return []
  }
}

function ReadingCat() {
  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      className="h-16 w-16 shrink-0 drop-shadow-sm"
    >
      <circle cx="48" cy="54" r="34" fill="#FAF5F6" opacity="0.55" />
      <path
        d="M28 36 24 18l15 9a27 27 0 0 1 18 0l15-9-4 18a22 22 0 0 1 3 9c0 13-10 22-23 22S25 58 25 45a22 22 0 0 1 3-9Z"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="m30 24 2 10 8-5M66 24l-2 10-8-5"
        fill="#FAF5F6"
        stroke="#4A252C"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M38 43c1.5-1.5 4-1.5 5.5 0M52.5 43c1.5-1.5 4-1.5 5.5 0"
        stroke="#4A252C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M48 47v3M45 52c1.5 1.2 4.5 1.2 6 0"
        stroke="#C86D7C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M20 53c-2 2-6 2-8 1M21 58c-2 2-5 3-7 3M76 53c2 2 6 2 8 1M75 58c2 2 5 3 7 3"
        stroke="#4A252C"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M20 66c9-4 19-3 28 2v14c-9-5-19-6-28-2V66ZM76 66c-9-4-19-3-28 2v14c9-5 19-6 28-2V66Z"
        fill="#FAF5F6"
        stroke="#4A252C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M48 68v14M58 70l8-2M38 70l-8-2"
        stroke="#C86D7C"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="m76 18 2.2 5.2L84 25.5l-5.8 2.3L76 33l-2.2-5.2L68 25.5l5.8-2.3L76 18Z"
        fill="#D49A9E"
        stroke="#4A252C"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GiftFivePage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] =
    useState<DictionaryFilter>('Todas')
  const [favorites, setFavorites] = useState<string[]>(readFavorites)
  const [randomEntry, setRandomEntry] = useState<DictionaryEntry | null>(null)
  const markGiftVisited = useBirthdayStore((state) => state.markGiftVisited)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    markGiftVisited(5)
  }, [markGiftVisited])

  const favoriteSet = useMemo(() => new Set(favorites), [favorites])
  const normalizedSearch = normalizeDictionaryText(search)

  const filteredEntries = useMemo(() => {
    return josselynDictionary.filter((entry) => {
      const matchesCategory =
        activeCategory === 'Todas' || entry.category === activeCategory

      if (!matchesCategory) {
        return false
      }

      if (!normalizedSearch) {
        return true
      }

      return [
        entry.expression,
        entry.category,
        entry.phonetic,
        entry.literal,
        entry.realMeaning,
        entry.example,
      ].some((value) =>
        normalizeDictionaryText(value).includes(normalizedSearch),
      )
    })
  }, [activeCategory, normalizedSearch])

  const toggleFavorite = (entryId: string) => {
    setFavorites((current) => {
      const next = current.includes(entryId)
        ? current.filter((id) => id !== entryId)
        : [...current, entryId]

      try {
        window.localStorage.setItem(
          FAVORITES_STORAGE_KEY,
          JSON.stringify(next),
        )
      } catch {
        // El diccionario sigue funcionando aunque el navegador bloquee storage.
      }

      return next
    })
  }

  const handleRandomEntry = () => {
    const pool = josselynDictionary.filter(
      (entry) => entry.id !== randomEntry?.id,
    )
    const nextEntry = pool[Math.floor(Math.random() * pool.length)]

    if (nextEntry) {
      setRandomEntry(nextEntry)
    }
  }

  const clearFilters = () => {
    setSearch('')
    setActiveCategory('Todas')
  }

  return (
    <div className="px-5 pt-3 pb-12">
      <Link
        to="/calendario"
        className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-plum/60 transition-colors hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
        Volver al calendario
      </Link>

      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="relative mt-4 overflow-hidden rounded-3xl border border-dashed border-petal bg-blush/75 p-5 pt-7 shadow-craft"
      >
        <span
          aria-hidden="true"
          className="absolute -top-1.5 left-7 h-4 w-16 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-[1.25rem] border border-dashed border-petal/50"
        />

        <div className="relative flex items-start justify-between gap-3">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-berry/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-berry uppercase">
            <BookOpen size={13} strokeWidth={1.9} aria-hidden="true" />
            Edición Especial • Guía de Traducción
          </p>
          <ReadingCat />
        </div>
        <h1 className="relative mt-3 font-serif text-[2.35rem] leading-[1.02] text-plum sm:text-5xl">
          Diccionario Oficial de Josselyn
        </h1>

        <p className="relative mt-3 text-[15px] leading-relaxed text-plum/75 italic">
          Manual de supervivencia y traducción simultánea para entender lo que
          realmente dice cuando habla con Joselito.
        </p>

        <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dashed border-petal/70 pt-3 text-[11px] font-semibold text-plum/60">
          <span className="inline-flex items-center gap-1.5">
            <BookMarked size={14} strokeWidth={1.8} aria-hidden="true" />
            15 entradas oficiales
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles size={14} strokeWidth={1.8} aria-hidden="true" />
            Archivo confidencial
          </span>
        </div>
      </motion.header>

      <section aria-label="Buscar y filtrar expresiones" className="mt-5">
        <div className="relative">
          <Search
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-berry"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Buscar expresión en el diccionario"
            placeholder="Buscar expresión (ej. me caes mal, odioso, yaaamm)..."
            className="w-full rounded-full border border-[#D49A9E] bg-white/85 px-4 py-2.5 pr-10 pl-11 text-sm text-plum shadow-[0_8px_20px_-18px_rgba(74,37,44,0.7)] placeholder:text-plum/45 focus-visible:ring-2 focus-visible:ring-berry/60 focus-visible:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Limpiar búsqueda"
              className="absolute top-1/2 right-3 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-plum/55 transition-colors hover:bg-blush hover:text-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <X size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filtrar por categoría"
          className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {DICTIONARY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
                  isActive
                    ? 'bg-berry text-canvas shadow-[0_8px_18px_-12px_rgba(200,109,124,0.9)]'
                    : 'border border-petal/70 bg-canvas/75 text-plum/75 hover:bg-blush'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 text-[11px] font-semibold text-plum/55">
          <p aria-live="polite">
            {filteredEntries.length} de {josselynDictionary.length}{' '}
            expresiones
          </p>
          <p className="inline-flex items-center gap-1">
            <Heart
              size={13}
              strokeWidth={1.9}
              fill={favorites.length > 0 ? 'currentColor' : 'none'}
              aria-hidden="true"
              className="text-berry"
            />
            {favorites.length}{' '}
            {favorites.length === 1 ? 'favorita' : 'favoritas'}
          </p>
        </div>
      </section>

      {filteredEntries.length === 0 ? (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-3xl border border-dashed border-petal bg-blush/60 px-5 py-8 text-center"
        >
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
            <SearchX size={22} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <h2 className="mt-3 font-serif text-2xl leading-tight text-plum">
            No encontramos esa expresión en el archivo
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-plum/70">
            Puede que Josselyn todavía no la haya inventado, o que la tenga
            escondida en un chat que aún no revisamos.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-berry px-5 py-2.5 text-sm font-bold text-canvas transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Mostrar las 15 expresiones
          </button>
        </motion.div>
      ) : (
        <div className="mt-5 space-y-4">
          {filteredEntries.map((entry, index) => (
            <DictionaryEntryCard
              key={entry.id}
              entry={entry}
              index={index}
              isFavorite={favoriteSet.has(entry.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}

      <CraftCard className="mt-8" ornament="rose">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
            <Shuffle size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <p className="font-hand text-xl leading-none text-berry">
              Traductor rápido
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              Generador de excusas
            </h2>
          </div>
        </div>

        <div
          aria-live="polite"
          className="mt-4 min-h-[9rem] rounded-2xl border border-dashed border-petal/70 bg-canvas/80 p-4"
        >
          {randomEntry ? (
            <motion.div
              key={randomEntry.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <p className="inline-flex items-center rounded-full bg-petal/30 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] text-berry uppercase">
                {randomEntry.category}
              </p>
              <p className="mt-2 font-serif text-xl leading-tight text-plum">
                {randomEntry.expression}
              </p>
              <p className="mt-2 font-hand text-lg leading-snug text-plum/75">
                “{randomEntry.realMeaning}”
              </p>
            </motion.div>
          ) : (
            <p className="font-hand text-xl leading-snug text-plum/60">
              Presiona el botón y el diccionario elegirá una traducción de
              emergencia. Ideal para salir de una discusión sin dar el brazo a
              torcer.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleRandomEntry}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          <Shuffle size={17} strokeWidth={1.9} aria-hidden="true" />
          Sacar frase aleatoria de Josselyn
        </button>
      </CraftCard>

      <Link
        to="/calendario"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Continuar al Regalo 6
        <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
      </Link>
    </div>
  )
}
