import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CraftCard } from '../components/CraftCard'
import { GiftPageHeader } from '../components/GiftPageHeader'
import { MasterPassCard } from '../components/MasterPassCard'
import {
  buildMasterPassWhatsAppUrl,
  MASTER_PASS_ID,
} from '../data/masterPass'
import { useBirthdayStore, type PassItem } from '../store/useBirthdayStore'

function SavedPass({ pass }: { pass: PassItem }) {
  if (pass.id === MASTER_PASS_ID) {
    return (
      <article aria-label={pass.title}>
        <MasterPassCard />
        <div className="mt-3 grid gap-2">
          <a
            href={buildMasterPassWhatsAppUrl('vibra-rara')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-berry px-6 py-3 text-sm font-bold text-canvas shadow-md shadow-berry/25 transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
            Activar protocolo ahora
          </a>
          <a
            href={buildMasterPassWhatsAppUrl('suero-verdad')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-petal bg-canvas/70 px-6 py-2.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            <ShieldCheck size={16} strokeWidth={1.9} aria-hidden="true" />
            Invocar Suero de la Verdad
          </a>
        </div>
        <p className="mt-2 text-center text-[11px] leading-relaxed text-plum/60">
          Guardado como permanente: no se consume ni pasa a &quot;Canjeado&quot;.
        </p>
      </article>
    )
  }

  return (
    <CraftCard ornament="rose">
      <h2 className="font-serif text-2xl font-bold text-plum">{pass.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-plum/70">
        {pass.description}
      </p>
    </CraftCard>
  )
}

export function PassesPage() {
  const passes = useBirthdayStore((state) => state.passes)

  return (
    <div className="px-5 pt-3 pb-12">
      <GiftPageHeader
        eyebrow="Tus Coleccionables • Pases"
        title="Mi Lista de Pases"
        description="Aquí quedan guardados tus pases permanentes para que siempre estén a mano, sin mezclarse con los cupones de antojos y salidas."
      />

      {passes.length > 0 ? (
        <ul aria-label="Pases guardados" className="mt-6 space-y-5">
          {passes.map((pass) => (
            <li key={pass.id}>
              <SavedPass pass={pass} />
            </li>
          ))}
        </ul>
      ) : (
        <CraftCard className="mt-6 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
            <ShieldCheck size={22} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p className="mt-3 font-hand text-xl text-plum/75">
            Tu lista de pases está esperando el primero.
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-plum/60">
            Abre el Regalo 10 y agrega tu Pase Maestro para encontrarlo aquí.
          </p>
          <Link
            to="/regalo/10"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-petal px-5 py-2.5 text-sm font-bold text-canvas transition-colors hover:bg-berry focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
          >
            Ir al Regalo 10
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </CraftCard>
      )}
    </div>
  )
}
