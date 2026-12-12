import {
  CheckCircle2,
  Infinity as InfinityIcon,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import {
  MASTER_PASS_CLAUSES,
  MASTER_PASS_SMALL_PRINT,
  MASTER_PASS_STATUS,
  MASTER_PASS_SUBTITLE,
  MASTER_PASS_TITLE,
} from '../data/masterPass'

type MasterPassCardProps = {
  className?: string
}

function SinceritySeal() {
  return (
    <div
      aria-hidden="true"
      className="relative grid h-16 w-16 shrink-0 -rotate-6 place-items-center rounded-full border-2 border-dashed border-berry/70 bg-canvas/90 text-berry shadow-inner"
    >
      <ShieldCheck size={25} strokeWidth={1.6} />
      <span className="absolute -bottom-1.5 rounded-full bg-berry px-2 py-0.5 text-[7px] font-bold tracking-[0.14em] text-canvas uppercase">
        Sello
      </span>
    </div>
  )
}

function TicketBarcode() {
  return (
    <svg
      viewBox="0 0 96 18"
      aria-hidden="true"
      className="h-4 w-24 text-berry/55"
    >
      <path
        d="M2 2v14M6 2v14M11 2v14M15 2v10M20 2v14M26 2v8M30 2v14M36 2v14M41 2v10M46 2v14M52 2v8M56 2v14M62 2v14M67 2v10M72 2v14M78 2v8M82 2v14M88 2v14M93 2v10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function MasterPassCard({ className = '' }: MasterPassCardProps) {
  return (
    <article
      aria-labelledby="master-pass-title"
      className={`relative w-full overflow-hidden rounded-[2rem] border-2 border-dashed border-petal bg-gradient-to-br from-canvas via-blush/70 to-blush text-plum shadow-craft ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-1.5 left-7 z-20 h-4 w-16 -rotate-6 rounded-[2px] border border-petal/25 bg-canvas/85"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-dashed border-petal/70"
      />

      <div className="relative z-10 px-5 pt-7 pb-5">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-berry/30 bg-canvas/90 px-3 py-1 text-[9px] font-bold tracking-[0.15em] text-berry uppercase">
            <InfinityIcon size={13} strokeWidth={2} aria-hidden="true" />
            Pase permanente
          </span>
        </div>

        <h2
          id="master-pass-title"
          className="mt-1.5 font-serif text-[1.7rem] leading-[1.08] font-semibold text-plum"
        >
          {MASTER_PASS_TITLE}
        </h2>

        <p className="mt-2.5 rounded-2xl border border-dashed border-berry/30 bg-canvas/60 px-3 py-2 text-[12px] leading-relaxed font-semibold text-berry">
          {MASTER_PASS_SUBTITLE}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-berry px-2.5 py-1 text-[10px] font-bold tracking-wide text-canvas uppercase">
            <InfinityIcon size={12} strokeWidth={2.2} aria-hidden="true" />
            {MASTER_PASS_STATUS}
          </span>
        </div>

        <div className="relative mt-5 border-t-2 border-dashed border-berry/35 pt-4">
          <span
            aria-hidden="true"
            className="absolute -top-3 -left-[26px] h-5 w-5 rounded-full bg-canvas"
          />
          <span
            aria-hidden="true"
            className="absolute -top-3 -right-[26px] h-5 w-5 rounded-full bg-canvas"
          />

          <h3 className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-berry uppercase">
            <Sparkles size={13} strokeWidth={1.9} aria-hidden="true" />
            Cláusulas oficiales
          </h3>

          <ol className="mt-3 space-y-3">
            {MASTER_PASS_CLAUSES.map((clause) => (
              <li
                key={clause.id}
                className="relative rounded-2xl border border-petal/55 bg-canvas/80 px-3.5 py-3.5 shadow-sm"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-berry/30 bg-blush font-serif text-sm font-bold text-berry"
                  >
                    {clause.numeral}
                  </span>
                  <h4 className="font-serif text-[15px] leading-snug font-semibold text-plum">
                    {clause.title}
                  </h4>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-plum/80">
                  {clause.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative mt-4 rounded-2xl border border-dashed border-petal/70 bg-canvas/75 px-4 py-3.5">
          <span
            aria-hidden="true"
            className="absolute -top-3.5 left-3 font-serif text-4xl leading-none text-petal"
          >
            &ldquo;
          </span>
          <p className="font-hand text-[1.35rem] leading-snug text-berry">
            {MASTER_PASS_SMALL_PRINT}
          </p>
          <p className="mt-2 text-right font-hand text-lg leading-none text-plum/60">
            Firmado: José y Anahí, en partes iguales.
          </p>
        </div>
      </div>

      <div className="relative border-t-2 border-dashed border-berry/50 bg-canvas/40 px-5 py-4">
        <span
          aria-hidden="true"
          className="absolute -top-3 -left-3 h-6 w-6 rounded-full bg-canvas"
        />
        <span
          aria-hidden="true"
          className="absolute -top-3 -right-3 h-6 w-6 rounded-full bg-canvas"
        />

        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 text-[10px] leading-tight font-bold tracking-[0.12em] text-plum/75 uppercase">
            PASE SIN-10 <span aria-hidden="true">•</span> SIN CADUCIDAD
          </p>
          <TicketBarcode />
        </div>

        <p className="mt-2 text-[11px] leading-relaxed text-plum/60">
          Invocarlo no lo gasta: solo abre la conversación que hacía falta.
        </p>
      </div>
    </article>
  )
}
