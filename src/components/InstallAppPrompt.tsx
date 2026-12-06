import { useState } from 'react'
import { CheckCircle2, Download, Info, Share } from 'lucide-react'
import { usePwaInstall } from '../hooks/usePwaInstall'
import { isIosDevice, promptInstall } from '../utils/pwaInstall'

type InstallFeedback = 'accepted' | 'dismissed' | 'ios' | 'manual' | 'installed'

const feedbackMessages: Record<InstallFeedback, string> = {
  accepted:
    '¡Sí se pudo! La app quedó instalada. Búscala en tu pantalla de inicio como «Anahí 24».',
  dismissed:
    'Le dijiste que no por ahora. El botón sigue aquí por si cambias de opinión.',
  ios: 'Sí se puede: en Safari toca el botón Compartir y elige «Añadir a pantalla de inicio».',
  manual:
    'El navegador no me mostró el aviso automático. Abre su menú y busca «Instalar aplicación» o «Añadir a pantalla de inicio»; si no aparece, prueba desde Chrome, Edge o Safari.',
  installed:
    'Ya la tienes instalada. Ábrela desde tu pantalla de inicio y llévate tus casillas a todas partes.',
}

export function InstallAppPrompt() {
  const { canInstall, isInstalled } = usePwaInstall()
  const [feedback, setFeedback] = useState<InstallFeedback | null>(null)
  const [isAsking, setIsAsking] = useState(false)

  async function handleInstallClick() {
    if (isInstalled) {
      setFeedback('installed')
      return
    }

    setIsAsking(true)

    try {
      const outcome = await promptInstall()

      if (outcome === 'accepted') {
        setFeedback('accepted')
      } else if (outcome === 'dismissed') {
        setFeedback('dismissed')
      } else {
        setFeedback(isIosDevice() ? 'ios' : 'manual')
      }
    } finally {
      setIsAsking(false)
    }
  }

  const buttonLabel = isInstalled
    ? 'Ya está instalada'
    : canInstall
      ? 'Instalar la aplicación'
      : '¿Se puede instalar?'

  const FeedbackIcon =
    feedback === 'ios' ? Share : feedback === 'manual' ? Info : CheckCircle2

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={handleInstallClick}
        disabled={isAsking}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-berry/35 bg-canvas px-4 py-2.5 text-sm font-bold text-berry transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry disabled:cursor-wait disabled:opacity-60"
      >
        {isInstalled ? (
          <CheckCircle2
            aria-hidden="true"
            className="h-4 w-4"
            strokeWidth={2.5}
          />
        ) : (
          <Download aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
        )}
        {isAsking ? 'Preguntando al navegador…' : buttonLabel}
      </button>

      {feedback && (
        <p
          role="status"
          className="mt-2.5 flex items-start gap-2 rounded-xl bg-blush/70 px-3 py-2 text-[12px] leading-relaxed text-plum/80"
        >
          <FeedbackIcon
            aria-hidden="true"
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-berry"
          />
          <span>{feedbackMessages[feedback]}</span>
        </p>
      )}
    </div>
  )
}
