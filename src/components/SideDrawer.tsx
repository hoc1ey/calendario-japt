import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  CalendarHeart,
  Crown,
  Home,
  Library,
  ShieldCheck,
  Ticket,
  X,
  type LucideIcon,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import {
  COUPON_BOXES,
  TOTAL_BOXES,
  useBirthdayStore,
} from '../store/useBirthdayStore'

type SideDrawerProps = {
  open: boolean
  onClose: () => void
}

type DrawerLinkProps = {
  to: string
  Icon: LucideIcon
  label: string
  badge?: string
  onClose: () => void
}

function DrawerLink({ to, Icon, label, badge, onClose }: DrawerLinkProps) {
  return (
    <NavLink
      to={to}
      onClick={onClose}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors ${isActive
          ? 'bg-blush text-plum'
          : 'text-plum/75 hover:bg-blush/60 hover:text-plum'
        }`
      }
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-canvas text-berry">
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">{label}</span>
      {badge && (
        <span className="rounded-full bg-petal/20 px-2 py-0.5 text-[11px] font-bold text-berry">
          {badge}
        </span>
      )}
    </NavLink>
  )
}

export function SideDrawer({ open, onClose }: SideDrawerProps) {
  const openedBoxes = useBirthdayStore((state) => state.openedBoxes)
  const couponsUnlocked = useBirthdayStore((state) => state.couponsUnlocked)
  const unlockedCoupons = useBirthdayStore((state) => state.unlockedCoupons)
  const passes = useBirthdayStore((state) => state.passes)
  const isMusicLibraryUnlocked = useBirthdayStore(
    (state) => state.isMusicLibraryUnlocked,
  )
  const hasVisitedMusicLibrary = useBirthdayStore(
    (state) => state.hasVisitedMusicLibrary,
  )

  const hasVipCard = openedBoxes.includes(1)
  const hasCouponera = couponsUnlocked || unlockedCoupons.length > 0
  const hasPassList = passes.length > 0
  const openedCouponBoxes = openedBoxes.filter((box) =>
    COUPON_BOXES.includes(box),
  ).length
  const couponCount = Math.max(unlockedCoupons.length, openedCouponBoxes)
  const progress = openedBoxes.length

  useEffect(() => {
    if (!open) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="drawer-overlay"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-plum/30 backdrop-blur-[2px]"
        />
      )}

      {open && (
        <motion.aside
          key="drawer-panel"
          id="side-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ type: 'spring', stiffness: 340, damping: 34 }}
          className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[80vw] flex-col overflow-y-auto border-r-2 border-dashed border-petal bg-canvas shadow-[12px_0_40px_-24px_rgba(74,37,44,0.45)]"
        >
          <header className="border-b border-dashed border-petal px-5 pt-4 pb-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-serif text-xl leading-tight text-plum">
                  Feliz Cumpleaños, Joss
                </p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.2em] text-plum/50 uppercase">
                  Edición 24 Años
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar menú"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-petal/40 bg-canvas text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </header>

          <nav
            aria-label="Menú lateral"
            className="flex-1 px-4 py-5"
          >
            <ul className="space-y-1.5">
              <li>
                <DrawerLink
                  to="/inicio"
                  Icon={Home}
                  label="Inicio"
                  onClose={onClose}
                />
              </li>
              <li>
                <DrawerLink
                  to="/calendario"
                  Icon={CalendarHeart}
                  label="Calendario"
                  badge={`${progress}/${TOTAL_BOXES}`}
                  onClose={onClose}
                />
              </li>
            </ul>

            <section className="mt-6 border-t border-dashed border-petal pt-5">
              <h2 className="px-2 text-[10px] font-bold tracking-[0.22em] text-plum/50 uppercase">
                Tus Coleccionables
              </h2>

              <ul className="mt-3 space-y-1.5">
                {hasVipCard && (
                  <li>
                    <DrawerLink
                      to="/regalo/1"
                      Icon={Crown}
                      label="Credencial VIP"
                      onClose={onClose}
                    />
                  </li>
                )}
                {hasCouponera && (
                  <li>
                    <DrawerLink
                      to="/cupones"
                      Icon={Ticket}
                      label="Mis Cupones"
                      badge={String(couponCount)}
                      onClose={onClose}
                    />
                  </li>
                )}
                {hasPassList && (
                  <li>
                    <DrawerLink
                      to="/pases"
                      Icon={ShieldCheck}
                      label="Mis Pases"
                      badge={String(passes.length)}
                      onClose={onClose}
                    />
                  </li>
                )}
                {isMusicLibraryUnlocked && (
                  <li>
                    <DrawerLink
                      to="/biblioteca-musical"
                      Icon={Library}
                      label="Biblioteca Musical"
                      badge={hasVisitedMusicLibrary ? undefined : 'Nuevo'}
                      onClose={onClose}
                    />
                  </li>
                )}
              </ul>

              <p className="mt-4 rounded-2xl border border-dashed border-petal/60 bg-blush/40 px-3 py-2.5 text-xs leading-relaxed text-plum/60">
                Tus coleccionables irán
                creciendo con cada casilla.
              </p>
            </section>
          </nav>

          <footer className="border-t border-dashed border-petal px-5 py-4">
            <p className="font-hand text-lg text-plum/55">
              Hecho con cariño para ti.
            </p>
          </footer>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
