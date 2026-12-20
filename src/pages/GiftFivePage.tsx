import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Heart,
  Search,
  SearchX,
  Shuffle,
  X,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import { DictionaryEntryCard } from '../components/DictionaryEntryCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
import {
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
      <GiftPageHeader
        eyebrow="Regalo #05 • Guía de Traducción"
        title="Diccionario Oficial de Josselyn"
        description="He pasado meses realizando un análisis de tus expresiones más frecuentes cuando hablas con Joselito. Resultado de ello, te presento tu diccionario:"      />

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
        className=" mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-center text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Continuar al calendario
        <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
      </Link>
    </div>
  )
}
