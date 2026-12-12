import { useCallback, useState } from 'react'
import { ArrowLeft, Crown, Library, Menu, ShieldCheck, Ticket } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'
import { useBirthdayStore } from '../store/useBirthdayStore'
import { useMenuSpotlight } from '../store/useMenuSpotlight'
import { MenuUnlockSpotlight } from './MenuUnlockSpotlight'
import { SideDrawer } from './SideDrawer'

const MUSIC_SPOTLIGHT_MESSAGE =
  'Desbloqueaste un nuevo menú: "Biblioteca musical"'
const VIP_SPOTLIGHT_MESSAGE =
  'Tu credencial VIP se guardó en el menú: desde ahí vas a poder abrirla cuando quieras.'
const COUPON_SPOTLIGHT_MESSAGE =
  'Tu cuponera virtual se encuentra en el menú, aquí se guardarán todos los cupones que desbloquees.'
const PASS_SPOTLIGHT_MESSAGE =
  'Tu lista de pases se encuentra en el menú. Aquí puedes guardar tus pases permanentes para tenerlos siempre a mano.'

const titles: Record<string, string> = {
  '/inicio': 'Para Anahí',
  '/calendario': 'Calendario',
  '/cupones': 'Cuponera',
  '/pases': 'Pases',
  '/biblioteca-musical': 'Biblioteca Musical',
}

function getTitle(pathname: string) {
  if (pathname.startsWith('/regalo/')) {
    const id = pathname.split('/')[2] ?? ''
    return id ? `Casilla ${id.padStart(2, '0')}` : 'Regalo'
  }

  return titles[pathname] ?? 'Para Anahí'
}

export function AppHeader() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const isMenuSpotlightOpen = useMenuSpotlight((state) => state.isOpen)
  const menuSpotlightTarget = useMenuSpotlight((state) => state.target)
  const closeMenuSpotlight = useMenuSpotlight((state) => state.closeSpotlight)
  const isMusicLibraryUnlocked = useBirthdayStore(
    (state) => state.isMusicLibraryUnlocked,
  )
  const hasSeenMusicLibrarySpotlight = useBirthdayStore(
    (state) => state.hasSeenMusicLibrarySpotlight,
  )
  const dismissMusicLibrarySpotlight = useBirthdayStore(
    (state) => state.dismissMusicLibrarySpotlight,
  )
  const { pathname } = useLocation()
  const isGift = pathname.startsWith('/regalo/')
  const reduceMotion = useReducedMotion()

  const isMusicSpotlightOpen =
    isMusicLibraryUnlocked && !hasSeenMusicLibrarySpotlight
  const activeSpotlight = isMusicSpotlightOpen
    ? 'music'
    : isMenuSpotlightOpen
      ? menuSpotlightTarget ?? 'coupons'
      : null
  const isSpotlightOpen = activeSpotlight !== null

  const handleDismissSpotlight = useCallback(() => {
    if (isMusicSpotlightOpen) {
      dismissMusicLibrarySpotlight()
    }

    if (isMenuSpotlightOpen) {
      closeMenuSpotlight()
    }
  }, [
    closeMenuSpotlight,
    dismissMusicLibrarySpotlight,
    isMenuSpotlightOpen,
    isMusicSpotlightOpen,
  ])

  const handleSpotlightMenuActivate = useCallback(() => {
    closeMenuSpotlight()
    setIsDrawerOpen(true)
  }, [closeMenuSpotlight])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-blush bg-canvas/90 backdrop-blur-sm">
        <div className="flex h-14 items-center gap-3 px-4">
          <motion.button
            type="button"
            id="menu-trigger"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Abrir menú"
            aria-haspopup="dialog"
            aria-expanded={isDrawerOpen}
            aria-controls="side-drawer"
            animate={
              isSpotlightOpen && !reduceMotion
                ? { scale: [1, 1.14, 1] }
                : { scale: 1 }
            }
            transition={
              isSpotlightOpen && !reduceMotion
                ? { duration: 0.5, repeat: 2, ease: 'easeInOut' }
                : { duration: 0.2 }
            }
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-petal/40 bg-canvas text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <Menu size={21} strokeWidth={1.75} aria-hidden="true" />
          </motion.button>

          <p className="min-w-0 flex-1 truncate text-center font-serif text-lg text-plum">
            {getTitle(pathname)}
          </p>

          {isGift ? (
            <Link
              to="/calendario"
              aria-label="Volver al calendario"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-petal/40 bg-canvas text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
            >
              <ArrowLeft size={19} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          ) : (
            <span aria-hidden="true" className="h-10 w-10 shrink-0" />
          )}
        </div>
      </header>

      <SideDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      <MenuUnlockSpotlight
        open={activeSpotlight === 'music'}
        Icon={Library}
        message={MUSIC_SPOTLIGHT_MESSAGE}
        menuActionLabel="Abrir menú y ver mi Biblioteca Musical"
        onDismiss={handleDismissSpotlight}
        onMenuActivate={handleSpotlightMenuActivate}
      />

      <MenuUnlockSpotlight
        open={activeSpotlight === 'vip'}
        Icon={Crown}
        message={VIP_SPOTLIGHT_MESSAGE}
        menuActionLabel="Abrir menú y ver mi credencial VIP"
        onDismiss={handleDismissSpotlight}
        onMenuActivate={handleSpotlightMenuActivate}
      />

      <MenuUnlockSpotlight
        open={activeSpotlight === 'coupons'}
        Icon={Ticket}
        message={COUPON_SPOTLIGHT_MESSAGE}
        menuActionLabel="Abrir menú y ver mi cuponera virtual"
        onDismiss={handleDismissSpotlight}
        onMenuActivate={handleSpotlightMenuActivate}
      />
      <MenuUnlockSpotlight
        open={activeSpotlight === 'passes'}
        Icon={ShieldCheck}
        message={PASS_SPOTLIGHT_MESSAGE}
        menuActionLabel="Abrir menú y ver mis pases"
        onDismiss={handleDismissSpotlight}
        onMenuActivate={handleSpotlightMenuActivate}
      />
    </>
  )
}
