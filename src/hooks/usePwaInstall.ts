import { useSyncExternalStore } from 'react'
import {
  getInstallSnapshot,
  subscribeToInstallState,
} from '../utils/pwaInstall'

export function usePwaInstall() {
  return useSyncExternalStore(
    subscribeToInstallState,
    getInstallSnapshot,
    getInstallSnapshot,
  )
}
