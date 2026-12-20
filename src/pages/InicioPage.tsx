import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ListOrdered,
  Mail,
  Music,
  Puzzle,
  Save,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { CraftCard } from '../components/CraftCard'
import { InstallAppPrompt } from '../components/InstallAppPrompt'
import { celebrate } from '../utils/confetti'

const highlights = [
  {
    Icon: Mail,
    title: 'Cartas, recuerdos y momentos',
    description:
      'Pedacitos de nuestra historia que guardé para ti, con la cantidad justa de cursilería.',
  },
  {
    Icon: Puzzle,
    title: 'Minijuegos y retos',
    description:
      'Juegos y trivias para que presumas ese cerebro evolucionado (porque no tienes muelas del juicio y yo si).',
  },
  {
    Icon: Music,
    title: 'Música y audios sorpresa',
    description:
      'Canciones que son muy tú, para escuchar con el corazón blandito. Y quizá, solo quizá, uno que otro audio inesperado.',
  }
]

export function InicioPage() {
  const navigate = useNavigate()
  const hasCelebrated = useRef(false)

  useEffect(() => {
    if (hasCelebrated.current) {
      return
    }

    hasCelebrated.current = true
    celebrate({ particleCount: 45, spread: 60, startVelocity: 26 })
  }, [])

  return (
    <div className="px-5 pt-2 pb-10">
      <section>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-hand text-2xl text-berry">
              Edición Especial • 24 Años
            </p>
            <h1 className="mt-1 font-serif text-[2.35rem] leading-[1.05] text-plum sm:text-5xl">
              ¡Feliz Cumpleaños, Anahí!
            </h1>
          </div>
          <motion.button
            type="button"
            aria-label="Lanzar confeti"
            onClick={() =>
              celebrate({ particleCount: 90, spread: 85, scalar: 1 })
            }
            whileTap={{ scale: 0.88 }}
            className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-petal/40 bg-canvas/75 text-berry shadow-sm transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <Sparkles aria-hidden="true" className="h-5 w-5" />
          </motion.button>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-plum/75">
          Veinticuatro casillas, cero regalos aburridos. Prepárate para un
          poquito de ternura, otro poquito de caos y varias sorpresas que llevan
          tu nombre. Espero que te guste :D.
        </p>
      </section>

      <CraftCard className="mt-8">
        <p className="pr-14 font-hand text-lg text-berry">
          Para la niña más querida
        </p>
        <h2 className="mt-1 font-serif text-2xl text-plum">
          Una carta pequeñita (pero con mucho cariño)
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-plum/85">
          <p>
            Joss, hoy cumples 24 vueltas al sol y quería regalarte algo que no se
            gastara, no se rompiera y no necesitara cargador (a menos que olvides cargar tu teléfono). Así nació este
            calendario: una casilla por cada año, llena de recuerdos, juegos y
            pequeñas sorpresas.
          </p>
          <p>
            Celebro que sigas siendo esa mezcla peligrosa de creatividad,
            ternura y carácter. Te conocí siendo la dulce y tranquila Joss, pero ahora que eres "LA LICEN" Joss, oficialmente puedes opinar con autoridad... aunque conserves el
            mismo corazón de siempre. Y sí, puedes seguir tejiendo, consintiendo
            gatitos y mandando audios de cinco minutos: ningún título quita eso.
          </p>
          <p>
            Te quiero mucho, pero eso no es algo que acostumbramos a decir en esta amistad (excepto cuando alguno de los dos se va de vacaciones por una semanita), así que ahora deja de leer y empieza a abrir casillas, pero
            en orden.
          </p>
        </div>
        <p className="mt-4 font-hand text-xl text-berry">
          Con todo mi cariño, para ti.
        </p>
      </CraftCard>

      <CraftCard className="mt-8" ornament="rose">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
            <Mail aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="font-hand text-lg leading-none text-berry">
              24 casillas, una por año
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              ¿Qué vas a encontrar aquí?
            </h2>
          </div>
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-plum/80">
          Un calendario de adviento hecho a mano para provocar de todo: risas,
          nostalgia, retos y algún que otro suspiro. Esto es lo que te espera:
        </p>
        <ul className="mt-4 space-y-3">
          {highlights.map(({ Icon, title, description }) => (
            <li key={title} className="flex gap-3 rounded-2xl bg-canvas/55 p-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blush text-berry">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-plum">{title}</h3>
                <p className="mt-0.5 text-[13px] leading-relaxed text-plum/70">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CraftCard>

      <CraftCard className="mt-8" ornament="none">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
            <ListOrdered aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="font-hand text-lg leading-none text-berry">
              ¿Cómo funciona?
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              Lee antes de hacer trampa
            </h2>
          </div>
        </div>

        <ol className="mt-4 space-y-3">
          <li className="rounded-2xl bg-canvas/55 p-3.5">
            <div className="flex items-center gap-2 text-sm font-bold text-plum">
              <ListOrdered
                aria-hidden="true"
                className="h-4 w-4 text-berry"
                strokeWidth={2.5}
              />
              Regla 1 — Orden estricto
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-plum/70">
              Solo la <strong className="text-berry">Casilla #1</strong> está
              abierta al inicio. Para desbloquear la siguiente, debes abrir y
              completar la anterior. Nada de saltarse directo al final, no seas
              groserota.
            </p>
          </li>
          <li className="rounded-2xl bg-canvas/55 p-3.5">
            <div className="flex items-center gap-2 text-sm font-bold text-plum">
              <Save
                aria-hidden="true"
                className="h-4 w-4 text-berry"
                strokeWidth={2.5}
              />
              Regla 2 — Progreso guardado
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-plum/70">
              Todo lo que abras, los juegos que completes y tus resultados se
              guardan automáticamente en este dispositivo.
            </p>
          </li>
          <li className="rounded-2xl bg-canvas/55 p-3.5">
            <div className="flex items-center gap-2 text-sm font-bold text-plum">
              <Smartphone
                aria-hidden="true"
                className="h-4 w-4 text-berry"
                strokeWidth={2.5}
              />
              Regla 3 — Instálala para mayor comodidad
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-plum/70">
              Te recomiendo instalar la aplicación: se abre como una app, sin
              barra del navegador, y queda en tu pantalla de inicio para que
              entrar sea más cómodo. Toca el botón y el navegador nos dirá si se
              puede.
            </p>
            <InstallAppPrompt />
          </li>
        </ol>
      </CraftCard>

      <section className="mt-6">
        <motion.button
          type="button"
          onClick={() => navigate('/calendario')}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-petal px-6 py-4 text-base font-bold text-canvas shadow-[0_14px_30px_-14px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          Ir a abrir mi primera casilla
        </motion.button>
        <p className="mt-3 text-center font-hand text-lg text-plum/55">
          La casilla 1 ya te está esperando...
        </p>
      </section>

      <footer className="mt-8 text-center">
        <p className="font-hand text-lg text-plum/45">
          Hecho con cariño, lana y un poquito de terquedad.
        </p>
      </footer>
    </div>
  )
}
