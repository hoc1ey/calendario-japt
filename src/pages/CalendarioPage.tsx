import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CalendarDays, Check, Lock, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import { useBirthdayStore } from '../store/useBirthdayStore'

const boxes = Array.from({ length: 24 }, (_, index) => index + 1)
const playableBoxes = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18])
const selfManagedBoxes = new Set([3, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18])

export function CalendarioPage() {
  const openedBoxes = useBirthdayStore((state) => state.openedBoxes)
  const unlockedUpTo = useBirthdayStore((state) => state.unlockedUpTo)
  const isCrosswordSolved = useBirthdayStore(
    (state) => state.gamesProgress.crossword.isSolved,
  )
  const openBox = useBirthdayStore((state) => state.openBox)
  const reduceMotion = useReducedMotion()

  const isFirstOpened = openedBoxes.includes(1)
  const isSecondOpened = openedBoxes.includes(2)
  const isThirdOpened = openedBoxes.includes(3)
  const isFourthOpened = openedBoxes.includes(4)
  const isFifthOpened = openedBoxes.includes(5)
  const isSixthOpened = openedBoxes.includes(6)
  const isSeventhOpened = openedBoxes.includes(7)
  const isEighthOpened = openedBoxes.includes(8)
  const isNinthOpened = openedBoxes.includes(9)
  const isTenthOpened = openedBoxes.includes(10)
  const isEleventhOpened = openedBoxes.includes(11)
  const isTwelfthOpened = openedBoxes.includes(12)
  const isThirteenthOpened = openedBoxes.includes(13)
  const isFourteenthOpened = openedBoxes.includes(14)
  const isFifteenthOpened = openedBoxes.includes(15)
  const isSixteenthOpened = openedBoxes.includes(16)
  const isSeventeenthOpened = openedBoxes.includes(17)
  const isEighteenthOpened = openedBoxes.includes(18)
  const isNinthUnlocked = unlockedUpTo >= 9
  const isTenthUnlocked = unlockedUpTo >= 10
  const isEleventhUnlocked = unlockedUpTo >= 11
  const isTwelfthUnlocked = unlockedUpTo >= 12
  const isThirteenthUnlocked = unlockedUpTo >= 13
  const isFourteenthUnlocked = unlockedUpTo >= 14
  const isFifteenthUnlocked = unlockedUpTo >= 15
  const isSixteenthUnlocked = unlockedUpTo >= 16
  const isSeventeenthUnlocked = unlockedUpTo >= 17
  const isEighteenthUnlocked = unlockedUpTo >= 18
  const nextBox = !isFirstOpened
    ? 1
    : !isSecondOpened
      ? 2
      : !isThirdOpened
        ? 3
        : !isFourthOpened
          ? 4
          : !isFifthOpened
            ? 5
            : !isSixthOpened
              ? 6
              : !isSeventhOpened
                ? 7
                : !isEighthOpened
                  ? 8
                  : !isNinthOpened
                    ? 9
                    : isTenthUnlocked && !isTenthOpened
                      ? 10
                      : isEleventhUnlocked && !isEleventhOpened
                        ? 11
                        : isTwelfthUnlocked && !isTwelfthOpened
                          ? 12
                          : isThirteenthUnlocked && !isThirteenthOpened
                            ? 13
                            : isFourteenthUnlocked && !isFourteenthOpened
                              ? 14
                              : isFifteenthUnlocked && !isFifteenthOpened
                                ? 15
                                : isSixteenthUnlocked && !isSixteenthOpened
                                  ? 16
                                  : isSeventeenthUnlocked && !isSeventeenthOpened
                                    ? 17
                                    : isEighteenthUnlocked && !isEighteenthOpened
                                      ? 18
                                      : null

  return (
    <div className="px-5 pt-2 pb-12">
      <p className="font-hand text-2xl text-berry">24 regalitos, en orden</p>
      <h1 className="mt-1 font-serif text-4xl leading-tight text-plum">
        Tu calendario de 24 casillas
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-plum/75">
        Un año, una casilla, una sorpresa. Aquí es donde empieza la parte en la
        que te toca abrir, jugar y dejarte querer.
      </p>

      <CraftCard className="mt-6">
        <div className="flex items-center gap-3 pr-12">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-berry">
            <CalendarDays aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="font-hand text-lg leading-none text-berry">
              Vista previa
            </p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-plum">
              Aquí vivirán tus 24 sorpresas
            </h2>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2.5">
          {boxes.map((box) => {
            const isUnlocked = box <= unlockedUpTo
            const isOpened = openedBoxes.includes(box)
            const isPlayable = isUnlocked && playableBoxes.has(box)
            const isReady = isPlayable && !isOpened
            const Icon = isOpened ? Check : isPlayable ? Sparkles : Lock
            const iconKey = isOpened ? 'opened' : isPlayable ? 'ready' : 'locked'

            const content = (
              <>
                <span className="font-serif text-lg font-semibold">
                  {String(box).padStart(2, '0')}
                </span>
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={iconKey}
                    initial={
                      reduceMotion ? false : { opacity: 0, scale: 0.5 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5 }
                    }
                    transition={{ duration: 0.18 }}
                  >
                    <Icon
                      aria-hidden="true"
                      className={isPlayable ? 'h-3.5 w-3.5' : 'h-3 w-3 opacity-50'}
                    />
                  </motion.span>
                </AnimatePresence>
              </>
            )

            return (
              <motion.div
                key={box}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reduceMotion ? 0 : box * 0.02,
                  duration: 0.26,
                  ease: 'easeOut',
                }}
                className="relative"
              >
                {isPlayable ? (
                  <Link
                    to={`/regalo/${box}`}
                    onClick={
                      selfManagedBoxes.has(box)
                        ? undefined
                        : () => openBox(box)
                    }
                    aria-label={
                      isOpened
                        ? `Volver a abrir casilla ${box}`
                        : `Abrir casilla ${box}`
                    }
                    className={`relative flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border transition hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${isOpened
                      ? 'border-berry/40 bg-blush text-berry'
                      : 'border-berry/50 bg-petal text-canvas shadow-[0_8px_18px_-12px_rgba(200,109,124,0.9)] hover:bg-berry'
                      }`}
                  >
                    {content}

                    {isReady && !reduceMotion && (
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-1 rounded-[1.1rem] border-2 border-berry/50"
                        animate={{
                          opacity: [0.15, 0.9, 0.15],
                          scale: [0.97, 1.04, 1.06],
                        }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    )}
                  </Link>
                ) : (
                  <div className="flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border border-petal/30 bg-canvas/55 text-plum">
                    <span className="sr-only">Casilla {box} bloqueada</span>
                    {content}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        <p className="mt-5 rounded-2xl bg-canvas/60 p-3.5 text-[13px] leading-relaxed text-plum/70">
          {isEighteenthOpened
            ? 'Dieciocho casillas abiertas y otro sonido guardado en tu colección. La Casilla 19 ya está desbloqueada; tu Biblioteca Musical sigue creciendo.'
            : isSeventeenthOpened
            ? isEighteenthUnlocked
              ? 'Diecisiete casillas abiertas y el expediente desclasificado. La Casilla 18 ya está desbloqueada; puedes volver a revisar las evidencias cuando quieras.'
              : 'Diecisiete casillas abiertas y el expediente sellado esperando. Rompe el sello de la carpeta confidencial para desbloquear la Casilla 18.'
            : isSixteenthOpened
            ? 'Dieciséis casillas abiertas y nuestro recuerdo armado pieza por pieza. La Casilla 17 ya está desbloqueada; puedes volver al rompecabezas cuando quieras.'
            : isFifteenthOpened
            ? isSixteenthUnlocked
              ? 'Quince casillas abiertas y tu identidad secreta revelada. La Casilla 16 ya está desbloqueada; puedes volver a hacer el test cuando quieras.'
              : 'Quince casillas abiertas y tu test de superhéroe en marcha. Completa las 5 preguntas para desbloquear la Casilla 16.'
            : isFourteenthOpened
            ? 'Catorce casillas abiertas y otro cupón oficial en tu colección. La Casilla 15 ya está desbloqueada; el vale de cine queda guardado para cuando quieras canjearlo.'
            : isThirteenthOpened
            ? 'Trece casillas abiertas y tu estilo a prueba. La Casilla 14 ya está desbloqueada; un cupón de cine y combo te está esperando.'
            : isTwelfthOpened
            ? 'Doce casillas abiertas y el buzón lleno de voces. La Casilla 13 ya está desbloqueada; la trivia de outfits te está esperando.'
            : isEleventhOpened
            ? isTwelfthUnlocked
              ? 'Once casillas abiertas y el veredicto del chat listo. La Casilla 12 está desbloqueada; el buzón de voz te está esperando.'
              : 'Once casillas abiertas y el laboratorio de chats en marcha. Completa el análisis para desbloquear la Casilla 12.'
            : isTenthOpened
              ? isEleventhUnlocked
                ? 'Diez casillas abiertas y el retrato ya encontró su marco. La Casilla 11 está desbloqueada: el laboratorio de chats te está esperando.'
                : 'Diez casillas abiertas y el retrato en su lugar. La Casilla 11 se está preparando; el Regalo 10 ya quedó guardado.'
              : isNinthOpened
                ? isTenthUnlocked
                  ? 'Nueve casillas abiertas y la galleta ya se rompió. El Regalo 10 está desbloqueado; puedes volver a la fortuna cuando quieras.'
                  : 'Nueve casillas abiertas y la galleta esperando. Toca 7 veces seguidas, sin dejar pasar un segundo, para desbloquear el Regalo 10.'
                : isEighthOpened
                  ? isNinthUnlocked
                    ? 'Ocho casillas abiertas y el oráculo ya habló. El Regalo 9 está desbloqueado; puedes volver a la ruleta cuando quieras.'
                    : 'Ocho casillas abiertas y la ruleta esperando tus tres dudas. Resuelve las 3 tiradas para desbloquear el Regalo 9.'
                  : isSeventhOpened
                    ? isCrosswordSolved
                      ? 'Siete casillas abiertas y el crucigrama completado. El Regalo 8 ya está desbloqueado: la Ruleta de la Sabiduría te está esperando.'
                      : 'Siete casillas abiertas y el crucigrama esperando. Termina las 10 palabras para desbloquear el Regalo 8; el acceso sigue cerrado hasta que cada letra esté en su lugar.'
                    : isSixthOpened
                      ? 'Seis casillas abiertas y una canción sonando de fondo. La Casilla 7 ya está desbloqueada: un crucigrama con nuestras palabras te está esperando.'
                      : isFifthOpened
                        ? 'Cinco casillas abiertas y un diccionario oficial sobre la mesa. La Casilla 6 ya está desbloqueada: una melodía especial te está esperando.'
                        : isFourthOpened
                          ? 'Cuatro casillas abiertas y un cupón de helado sobre la mesa. Tu Cuponera Virtual ya está disponible en el menú, junto con la Casilla 5.'
                          : isThirdOpened
                            ? 'Tres casillas abiertas. La Casilla 4 ya está desbloqueada: un cupón de helado de 2 sabores en Crepes & Waffles te está esperando.'
                            : isSecondOpened
                              ? 'La Casilla 3 ya está desbloqueada: el Test Científico de Personalidad te está esperando. Sí, ya sabemos el resultado, pero igual hay que hacerlo.'
                              : isFirstOpened
                                ? 'La Casilla 2 ya está desbloqueada: la historia de cómo nos conocimos te está esperando.'
                                : 'La Casilla 1 ya está lista. Toca su recuadro para abrir tu credencial VIP. Las demás se desbloquearán cuando les llegue su turno.'}
        </p>
      </CraftCard>

      <div className="mt-6 flex flex-col items-center gap-3">
        {nextBox ? (
          <Link
            to={`/regalo/${nextBox}`}
            onClick={
              selfManagedBoxes.has(nextBox)
                ? undefined
                : () => openBox(nextBox)
            }
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Abrir la Casilla {nextBox}
          </Link>
        ) : isEighteenthOpened ? (
          <Link
            to="/regalo/18"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Volver al rincón musical 18
          </Link>
        ) : isSeventeenthOpened ? (
          <Link
            to="/regalo/17"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            {isEighteenthUnlocked
              ? 'Revisar el expediente confidencial'
              : 'Abrir el expediente confidencial'}
          </Link>
        ) : isSixteenthOpened ? (
          <Link
            to="/regalo/16"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Revisar el rompecabezas
          </Link>
        ) : isFifteenthOpened ? (
          <Link
            to="/regalo/15"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            {isSixteenthUnlocked
              ? 'Revisar tu superhéroe secreto'
              : 'Terminar el test de superhéroe'}
          </Link>
        ) : isFourteenthOpened ? (
          <Link
            to="/regalo/14"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Revisar el cupón de cine
          </Link>
        ) : isThirteenthOpened ? (
          <Link
            to="/regalo/13"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Volver a jugar la trivia de outfits
          </Link>
        ) : isTwelfthOpened ? (
          <Link
            to="/regalo/12"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Volver al buzón de voz
          </Link>
        ) : isEleventhOpened ? (
          <Link
            to="/regalo/11"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Revisar el análisis del chat
          </Link>
        ) : isTenthOpened ? (
          <Link
            to="/regalo/10"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Revisar el retrato de cómo te veo
          </Link>
        ) : isNinthOpened ? (
          <Link
            to="/regalo/9"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            {isTenthUnlocked
              ? 'Revisar la galleta de la fortuna'
              : 'Romper la galleta de la fortuna'}
          </Link>
        ) : isEighthOpened ? (
          <Link
            to="/regalo/8"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            {isNinthUnlocked
              ? 'Revisar la ruleta de la sabiduría'
              : 'Terminar la ruleta de la sabiduría'}
          </Link>
        ) : isSeventhOpened ? (
          <Link
            to="/regalo/7"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            {isCrosswordSolved
              ? 'Revisar el crucigrama completado'
              : 'Terminar el crucigrama'}
          </Link>
        ) : (
          <Link
            to="/regalo/6"
            className="flex w-full items-center justify-center rounded-full bg-petal px-6 py-3.5 text-sm font-bold text-canvas shadow-[0_14px_30px_-16px_rgba(200,109,124,0.9)] transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Volver a escuchar mi canción
          </Link>
        )}

        {isThirdOpened && (
          <Link
            to="/regalo/3"
            className="inline-flex items-center justify-center rounded-full border border-dashed border-petal bg-blush/50 px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Repetir el test científico
          </Link>
        )}

        {isTenthOpened && (
          <Link
            to="/regalo/9"
            className="inline-flex items-center justify-center rounded-full border border-dashed border-petal bg-blush/50 px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Revisar la galleta de la fortuna
          </Link>
        )}

        {isEleventhOpened && (
          <Link
            to="/regalo/10"
            className="inline-flex items-center justify-center rounded-full border border-dashed border-petal bg-blush/50 px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Revisar el retrato de cómo te veo
          </Link>
        )}

        {isTwelfthOpened && (
          <Link
            to="/regalo/11"
            className="inline-flex items-center justify-center rounded-full border border-dashed border-petal bg-blush/50 px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Revisar el análisis del chat
          </Link>
        )}

        <Link
          to="/inicio"
          className="inline-flex items-center justify-center rounded-full border border-petal/50 bg-canvas/70 px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
        >
          Volver a inicio
        </Link>
      </div>
    </div>
  )
}
