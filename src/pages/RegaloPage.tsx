import { Gift } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { GiftEightPage } from './GiftEightPage'
import { GiftEighteenPage } from './GiftEighteenPage'
import { GiftElevenPage } from './GiftElevenPage'
import { GiftFifteenPage } from './GiftFifteenPage'
import { GiftFivePage } from './GiftFivePage'
import { GiftFourPage } from './GiftFourPage'
import { GiftFourteenPage } from './GiftFourteenPage'
import { GiftNinePage } from './GiftNinePage'
import { GiftOnePage } from './GiftOnePage'
import { GiftSevenPage } from './GiftSevenPage'
import { GiftSeventeenPage } from './GiftSeventeenPage'
import { GiftSixPage } from './GiftSixPage'
import { GiftSixteenPage } from './GiftSixteenPage'
import { GiftTenPage } from './GiftTenPage'
import { GiftThirteenPage } from './GiftThirteenPage'
import { GiftThreePage } from './GiftThreePage'
import { GiftTwelvePage } from './GiftTwelvePage'
import { GiftTwoPage } from './GiftTwoPage'

export function RegaloPage() {
  const { id } = useParams()

  if (id === '1') {
    return <GiftOnePage />
  }

  if (id === '2') {
    return <GiftTwoPage />
  }

  if (id === '3') {
    return <GiftThreePage />
  }

  if (id === '4') {
    return <GiftFourPage />
  }

  if (id === '5') {
    return <GiftFivePage />
  }

  if (id === '6') {
    return <GiftSixPage />
  }

  if (id === '7') {
    return <GiftSevenPage />
  }

  if (id === '8') {
    return <GiftEightPage />
  }

  if (id === '9') {
    return <GiftNinePage />
  }

  if (id === '10') {
    return <GiftTenPage />
  }

  if (id === '11') {
    return <GiftElevenPage />
  }

  if (id === '12') {
    return <GiftTwelvePage />
  }

  if (id === '13') {
    return <GiftThirteenPage />
  }

  if (id === '14') {
    return <GiftFourteenPage />
  }

  if (id === '15') {
    return <GiftFifteenPage />
  }

  if (id === '16') {
    return <GiftSixteenPage />
  }

  if (id === '17') {
    return <GiftSeventeenPage />
  }

  if (id === '18') {
    return <GiftEighteenPage />
  }

  return (
    <div className="px-5 pt-2 pb-12">
      <p className="font-hand text-2xl text-berry">Todavía en preparación</p>
      <h1 className="mt-1 font-serif text-3xl leading-tight text-plum">
        La casilla {id ?? ''} aún se está envolviendo
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-plum/75">
        Cada regalo tiene su momento y este todavía está en el taller. Abre las
        casillas en orden para descubrirlo cuando le toque.
      </p>

      <div className="mt-6 rounded-3xl border-2 border-dashed border-petal bg-blush/60 p-6 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-canvas text-berry">
          <Gift size={22} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <p className="mt-3 font-hand text-xl text-plum/70">
          Buen intento por adelantarte, pero la sorpresa se queda guardada.
        </p>
      </div>

      <Link
        to="/calendario"
        className="mt-6 flex w-full items-center justify-center rounded-full border border-petal bg-canvas/70 px-6 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry"
      >
        Volver al calendario
      </Link>
    </div>
  )
}
