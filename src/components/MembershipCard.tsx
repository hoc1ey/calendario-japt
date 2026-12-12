import type { Ref } from 'react'
import {
  BellRing,
  Candy,
  Crown,
  Footprints,
  MessageCircleHeart,
  Mic,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

type MembershipCardProps = {
  containerRef?: Ref<HTMLDivElement>
}

type Benefit = {
  Icon: LucideIcon
  title: string
  description: string
}

const dataSheet = [
  {
    label: 'Integrante',
    value: 'Anahí',
    detail: 'a.k.a. Joss / La de la firma bonita',
  },
  {
    label: 'Rango dentro del club',
    value: 'Nivel Color Miel Intimidante',
    detail: 'El escalafón más alto existente; reservado únicamente para ti.',
  },
  {
    label: 'Cupos en este nivel',
    value: '1 de 1',
    detail: 'Ningún otro miembro del grupo tiene acceso a este rango.',
  },
  {
    label: 'Vigencia',
    value: 'Ilimitada',
    detail: 'Renovable automáticamente cada cumpleaños.',
  },
  {
    label: 'Cuota de mantenimiento',
    value: '$0.00',
    detail: 'Se aceptan chocolates de vez en cuando de forma voluntaria (no tan voluntaria).',
  },
]

const benefits: Benefit[] = [
  {
    Icon: Mic,
    title: 'Audios interminables',
    description:
      'Derecho absoluto a enviar y recibir notas de voz eternas contando cualquier historia, anécdota o pensamiento aleatorio, sin restricción de minutos.',
  },
  {
    Icon: Sparkles,
    title: '100% Tú Misma',
    description:
      'Espacio libre de filtros y cero timidez; aquí puedes ser tan tierna, dramática, ocurrente o groserota como quieras.',
  },
  {
    Icon: BellRing,
    title: 'Licencia para molestar',
    description:
      'Autorización ilimitada para molestarme a cualquier hora del día (bajo la cláusula de que yo también conservaré este derecho contigo).',
  },
  {
    Icon: Candy,
    title: 'Suministro de emergencia dulce',
    description:
      'Derecho a exigir un dulce, gomitas o chocolate siempre que te sientas mal, estés estresada o simplemente porque tu cuerpo lo necesite.',
  },
  {
    Icon: MessageCircleHeart,
    title: 'Línea directa 24/7',
    description:
      'Siempre podrás hablar de lo que sea y cuando sea, especialmente en esos días en los que tu mente empieza a darle demasiadas vueltas a todo.',
  },
  {
    Icon: Footprints,
    title: 'Plan de escape y charla',
    description:
      'Pase libre para pedir que nos veamos en cualquier momento, ya sea para conversar horas o simplemente salir a caminar y despejar la mente.',
  },
  {
    Icon: Crown,
    title: 'Consultoría de estilo oficial',
    description:
      'Opiniones sinceras (y con mucho gusto) sobre outfits, diseños de uñas, cambios de look en el cabello o cualquier decisión importante del día.',
  },
]

function SecretBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-petal px-3.5 py-1.5 text-[10px] font-bold tracking-wider text-canvas uppercase">
      <Crown size={13} strokeWidth={1.75} aria-hidden="true" />
      Membresía vitalicia — Rango supremo
    </span>
  )
}

function Bow() {
  return (
    <svg
      viewBox="0 0 96 80"
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 -left-1 h-20 w-24 text-berry"
    >
      <path
        d="M45 32c-5-10-17-14-24-8-7 6-3 16 8 18 6 1 12-1 16-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M51 32c5-10 17-14 24-8 7 6 3 16-8 18-6 1-12-1-16-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 36c-2 6-2 11 1 16 3-5 3-10-1-16Z"
        fill="#FAF5F6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M45 48c-6 5-10 11-10 18M51 48c6 5 10 11 10 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="48"
        cy="33"
        r="3.5"
        fill="#EED6D8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function PeekingCat() {
  return (
    <svg
      viewBox="0 0 96 72"
      aria-hidden="true"
      className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-20 w-24"
    >
      <path
        d="M24 50V26l13 9a25 25 0 0 1 22 0l13-9v24"
        fill="#FAF5F6"
        stroke="#4A252C"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="m27 30 3 10 8-6M69 30l-3 10-8-6"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M38 42c1.7-1.7 4.3-1.7 6 0M52 42c1.7-1.7 4.3-1.7 6 0"
        fill="none"
        stroke="#4A252C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M48 47v3M44 52c2.2 1.8 5.8 1.8 8 0"
        fill="none"
        stroke="#C86D7C"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M33 47h-8M35 52l-8 3M63 47h8M61 52l8 3"
        fill="none"
        stroke="#4A252C"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M31 59c0 4 6 4 6 0M59 59c0 4 6 4 6 0"
        fill="#EED6D8"
        stroke="#4A252C"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function MembershipCard({ containerRef }: MembershipCardProps) {
  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl bg-blush shadow-[0_10px_30px_rgba(212,154,158,0.28)]"
    >
      <div className="relative m-2 rounded-2xl border-2 border-dashed border-petal px-5 pt-7 pb-7">
        <Bow />

        <div className="relative z-10 text-center">
          <SecretBadge />

          <h1 className="mt-3 font-serif text-2xl font-bold leading-tight text-plum">
            Club Exclusivo del "Daily Chat"
          </h1>

          <div className="mt-5 rounded-2xl border border-petal/40 bg-canvas/80 p-4 text-left">
            <dl className="space-y-3">
              {dataSheet.map(({ label, value, detail }) => (
                <div key={label}>
                  <dt className="text-[9px] font-bold tracking-[0.18em] text-berry uppercase">
                    {label}
                  </dt>
                  <dd className="mt-0.5 text-[13px] font-bold leading-snug text-plum">
                    {value}
                  </dd>
                  <dd className="mt-0.5 text-[11px] leading-relaxed text-plum/60">
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-plum">
            Bienvenida oficialmente al grupo exclusivo del Daily Chat. Aunque hay
            un par de personas más dentro de este club, hoy queda certificado que tú
            ocupas el nivel más alto y privilegiado de todos, un rango creado
            única y exclusivamente para ti. Gracias por cada conversación diaria
            que mejora cualquier rutina, por aguantar mis dramas y por ser
            exactamente como eres. Esta credencial acredita que tienes pase libre
            y permanente en mi vida.
          </p>

          <div className="mt-6 text-left">
            <p className="text-[10px] font-bold tracking-[0.2em] text-berry uppercase">
              Privilegios exclusivos
            </p>
            <ul
              aria-label="Privilegios exclusivos"
              className="mt-3 space-y-3"
            >
              {benefits.map(({ Icon, title, description }) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-canvas text-berry">
                    <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className="text-[12px] leading-relaxed text-plum/80">
                    <strong className="font-bold text-plum">{title}:</strong>{' '}
                    {description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 border-t border-dashed border-petal pr-14 pt-3 text-center font-hand text-lg leading-snug text-plum/90">
            Cláusula final: Este nivel es personal e intransferible. Nadie más
            en el grupo puede ascender a este rango, y renunciar a él no es una
            opción (ni aunque amenaces con desaparecer por un mes).
          </p>
        </div>

        <PeekingCat />
      </div>
    </div>
  )
}
