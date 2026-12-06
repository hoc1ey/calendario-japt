import { useEffect, useRef, useState } from 'react'
import type { SyntheticEvent } from 'react'
import {
  readHeardVoicemails,
  saveHeardVoicemails,
  type VoicemailContact,
} from '../data/voicemails'
import { getVoicemailFallbackAudioUrl } from '../utils/voicemailAudio'

export function useVoicemailPlayer(
  contacts: readonly VoicemailContact[],
) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [heardIds, setHeardIds] = useState<string[]>(readHeardVoicemails)
  const [errorId, setErrorId] = useState<string | null>(null)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const activeContactRef = useRef<VoicemailContact | null>(null)
  const isPlayingRef = useRef(false)
  const fallbackAttemptedRef = useRef(false)
  const hasEndedRef = useRef(false)
  const playTokenRef = useRef(0)

  useEffect(() => {
    saveHeardVoicemails(heardIds)
  }, [heardIds])

  useEffect(() => {
    const audio = audioRef.current

    return () => {
      playTokenRef.current += 1

      if (audio && !audio.paused) {
        audio.pause()
      }
    }
  }, [])

  function setPlaybackState(nextValue: boolean) {
    isPlayingRef.current = nextValue
    setIsPlaying(nextValue)
  }

  function markHeard(contactId: string) {
    setHeardIds((previousIds) =>
      previousIds.includes(contactId)
        ? previousIds
        : [...previousIds, contactId],
    )
  }

  function startFallback(contact: VoicemailContact) {
    if (activeContactRef.current?.id !== contact.id) {
      return
    }

    if (fallbackAttemptedRef.current) {
      return
    }

    const audio = audioRef.current

    if (!audio) {
      return
    }

    fallbackAttemptedRef.current = true

    try {
      audio.src = getVoicemailFallbackAudioUrl(contact.id, contact.duration)
    } catch {
      setPlaybackState(false)
      setErrorId(contact.id)
      return
    }

    setDuration(contact.duration)
    setElapsed(0)
    setProgress(0)
    attemptPlayback(contact, true)
  }

  function attemptPlayback(
    contact: VoicemailContact,
    usingFallback: boolean,
  ) {
    const audio = audioRef.current

    if (!audio) {
      return
    }

    const token = playTokenRef.current + 1
    playTokenRef.current = token

    setErrorId(null)
    setPlaybackState(true)

    const handleFailure = () => {
      if (token !== playTokenRef.current) {
        return
      }

      if (usingFallback) {
        setPlaybackState(false)
        setErrorId(contact.id)
        return
      }

      startFallback(contact)
    }

    try {
      const playback = audio.play()

      if (playback && typeof playback.catch === 'function') {
        playback.catch(handleFailure)
      }
    } catch {
      handleFailure()
    }
  }

  function handleAudioError() {
    const contact = activeContactRef.current

    if (!contact) {
      return
    }

    if (!fallbackAttemptedRef.current) {
      startFallback(contact)
      return
    }

    playTokenRef.current += 1
    setPlaybackState(false)
    setErrorId(contact.id)
  }

  function syncProgress(event: SyntheticEvent<HTMLAudioElement>) {
    const contact = activeContactRef.current
    const audio = event.currentTarget

    if (!contact) {
      return
    }

    const totalDuration =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : contact.duration

    if (totalDuration <= 0) {
      return
    }

    const currentTime = Number.isFinite(audio.currentTime)
      ? Math.min(audio.currentTime, totalDuration)
      : 0

    setDuration(totalDuration)
    setElapsed(currentTime)
    setProgress(Math.min(1, Math.max(0, currentTime / totalDuration)))
  }

  function handleEnded(event: SyntheticEvent<HTMLAudioElement>) {
    const contact = activeContactRef.current
    const audio = event.currentTarget
    const totalDuration =
      Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : (contact?.duration ?? 0)

    playTokenRef.current += 1
    hasEndedRef.current = true
    setPlaybackState(false)
    setDuration(totalDuration)
    setElapsed(totalDuration)
    setProgress(1)
  }

  function toggle(contact: VoicemailContact) {
    const audio = audioRef.current

    if (!audio) {
      return
    }

    const currentContact = activeContactRef.current

    if (currentContact?.id === contact.id) {
      if (isPlayingRef.current) {
        playTokenRef.current += 1
        audio.pause()
        setPlaybackState(false)
        return
      }

      if (hasEndedRef.current) {
        hasEndedRef.current = false
        setProgress(0)
        setElapsed(0)

        try {
          audio.currentTime = 0
        } catch {
          // Algunos navegadores no permiten mover currentTime antes de cargar.
        }
      }

      markHeard(contact.id)
      attemptPlayback(contact, fallbackAttemptedRef.current)
      return
    }

    playTokenRef.current += 1
    audio.pause()

    activeContactRef.current = contact
    fallbackAttemptedRef.current = false
    hasEndedRef.current = false

    setActiveId(contact.id)
    setProgress(0)
    setElapsed(0)
    setDuration(contact.duration)
    setErrorId(null)
    markHeard(contact.id)

    audio.src = contact.audioUrl
    attemptPlayback(contact, false)
  }

  return {
    audioRef,
    audioProps: {
      onTimeUpdate: syncProgress,
      onLoadedMetadata: syncProgress,
      onEnded: handleEnded,
      onError: handleAudioError,
    },
    activeId,
    isPlaying,
    progress,
    elapsed,
    duration,
    heardIds,
    errorId,
    toggle,
    contacts,
  }
}
