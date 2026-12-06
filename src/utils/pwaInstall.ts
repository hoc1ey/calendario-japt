export type BeforeInstallPromptEvent = Event & {
  readonly platforms: string[]
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed'
    platform: string
  }>
  prompt: () => Promise<void>
}

export type InstallOutcome = 'accepted' | 'dismissed' | 'unavailable'

export type PwaInstallSnapshot = {
  canInstall: boolean
  isInstalled: boolean
}

const listeners = new Set<() => void>()

let deferredPrompt: BeforeInstallPromptEvent | null = null
let isInstalled = false
let snapshot: PwaInstallSnapshot = { canInstall: false, isInstalled: false }

export function isStandaloneDisplay() {
  if (typeof window === 'undefined') {
    return false
  }

  const displayModeQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(display-mode: standalone)')
      : null

  const navigatorStandalone = Boolean(
    (navigator as Navigator & { standalone?: boolean }).standalone,
  )

  return Boolean(displayModeQuery?.matches) || navigatorStandalone
}

export function isIosDevice() {
  if (typeof navigator === 'undefined') {
    return false
  }

  const isIpadOs =
    navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1

  return /iphone|ipad|ipod/i.test(navigator.userAgent) || isIpadOs
}

function publishInstallState() {
  snapshot = {
    canInstall: deferredPrompt !== null,
    isInstalled,
  }

  listeners.forEach((listener) => listener())
}

function handleBeforeInstallPrompt(event: Event) {
  event.preventDefault()
  deferredPrompt = event as BeforeInstallPromptEvent
  publishInstallState()
}

function handleAppInstalled() {
  deferredPrompt = null
  isInstalled = true
  publishInstallState()
}

if (typeof window !== 'undefined') {
  isInstalled = isStandaloneDisplay()
  snapshot = { canInstall: false, isInstalled }

  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
  window.addEventListener('appinstalled', handleAppInstalled)
}

export function subscribeToInstallState(listener: () => void) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

export function getInstallSnapshot() {
  return snapshot
}

export async function promptInstall(): Promise<InstallOutcome> {
  const installEvent = deferredPrompt

  if (!installEvent) {
    return 'unavailable'
  }

  try {
    await installEvent.prompt()
    const { outcome } = await installEvent.userChoice

    return outcome
  } catch {
    return 'unavailable'
  } finally {
    deferredPrompt = null
    publishInstallState()
  }
}
