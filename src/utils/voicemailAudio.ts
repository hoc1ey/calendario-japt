export const VOICEMAIL_SAMPLE_RATE = 11_025

const WAV_HEADER_BYTES = 44
const TWO_PI = Math.PI * 2
const FALLBACK_URL_CACHE = new Map<string, string>()

const PENTATONIC_SCALES: readonly (readonly number[])[] = [
  [261.63, 293.66, 329.63, 392.0, 440.0],
  [246.94, 293.66, 349.23, 392.0, 493.88],
  [220.0, 261.63, 329.63, 392.0, 523.25],
]

function hashString(value: string): number {
  let hash = 0

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0
  }

  return hash
}

function writeAscii(view: DataView, offset: number, value: string): void {
  for (let index = 0; index < value.length; index += 1) {
    view.setUint8(offset + index, value.charCodeAt(index))
  }
}

function clampSample(value: number): number {
  return Math.max(-1, Math.min(1, value))
}

/**
 * Crea una melodía suave tipo caja de música en PCM 16-bit. No depende de
 * archivos externos, así que sirve como respaldo cuando el .mp3 real todavía
 * no está en el proyecto.
 */
export function synthesizeVoicemailMelodyWav(
  seedValue: string,
  durationSeconds: number,
): ArrayBuffer {
  const safeDuration = Math.max(2, durationSeconds)
  const totalSamples = Math.floor(safeDuration * VOICEMAIL_SAMPLE_RATE)
  const samples = new Float32Array(totalSamples)
  const seed = hashString(seedValue)
  const scale = PENTATONIC_SCALES[seed % PENTATONIC_SCALES.length]
  const noteStep = 0.68 + (seed % 4) * 0.04
  const noteLength = 1.35
  const attackSeconds = 0.018
  const decay = 3.4
  const noteCount = Math.ceil(safeDuration / noteStep) + 1

  for (let noteIndex = 0; noteIndex < noteCount; noteIndex += 1) {
    const scaleIndex = (seed + noteIndex * 3) % scale.length
    const octave = noteIndex > 0 && noteIndex % 7 === 0 ? 2 : 1
    const frequency = scale[scaleIndex] * octave
    const startSeconds = 0.12 + noteIndex * noteStep
    const startSample = Math.floor(startSeconds * VOICEMAIL_SAMPLE_RATE)
    const endSample = Math.min(
      totalSamples,
      Math.floor((startSeconds + noteLength) * VOICEMAIL_SAMPLE_RATE),
    )

    for (let sampleIndex = startSample; sampleIndex < endSample; sampleIndex += 1) {
      const time = (sampleIndex - startSample) / VOICEMAIL_SAMPLE_RATE
      const attack = Math.min(1, time / attackSeconds)
      const envelope = attack * Math.exp(-decay * time)
      const fundamental = Math.sin(TWO_PI * frequency * time)
      const shimmer = Math.sin(TWO_PI * frequency * 2 * time) * 0.22
      const air = Math.sin(TWO_PI * frequency * 3 * time) * 0.06

      samples[sampleIndex] +=
        (fundamental + shimmer + air) * envelope * 0.105
    }
  }

  const fadeInSamples = Math.floor(0.35 * VOICEMAIL_SAMPLE_RATE)
  const fadeOutSamples = Math.floor(1.1 * VOICEMAIL_SAMPLE_RATE)

  for (let index = 0; index < totalSamples; index += 1) {
    const fadeIn = Math.min(1, index / fadeInSamples)
    const remaining = totalSamples - 1 - index
    const fadeOut = Math.min(1, remaining / fadeOutSamples)

    samples[index] *= fadeIn * fadeOut
  }

  const dataBytes = totalSamples * 2
  const buffer = new ArrayBuffer(WAV_HEADER_BYTES + dataBytes)
  const view = new DataView(buffer)

  writeAscii(view, 0, 'RIFF')
  view.setUint32(4, 36 + dataBytes, true)
  writeAscii(view, 8, 'WAVE')
  writeAscii(view, 12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, VOICEMAIL_SAMPLE_RATE, true)
  view.setUint32(28, VOICEMAIL_SAMPLE_RATE * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeAscii(view, 36, 'data')
  view.setUint32(40, dataBytes, true)

  for (let index = 0; index < totalSamples; index += 1) {
    const sample = clampSample(samples[index])
    const integer = sample < 0 ? sample * 0x8000 : sample * 0x7fff

    view.setInt16(WAV_HEADER_BYTES + index * 2, integer, true)
  }

  return buffer
}

function bytesToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000
  let binary = ''

  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize))
  }

  return btoa(binary)
}

export function getVoicemailFallbackAudioUrl(
  contactId: string,
  durationSeconds: number,
): string {
  const cacheKey = `${contactId}:${durationSeconds}`
  const cachedUrl = FALLBACK_URL_CACHE.get(cacheKey)

  if (cachedUrl) {
    return cachedUrl
  }

  const wavBuffer = synthesizeVoicemailMelodyWav(contactId, durationSeconds)
  let audioUrl: string

  if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    audioUrl = URL.createObjectURL(
      new Blob([wavBuffer], { type: 'audio/wav' }),
    )
  } else {
    audioUrl = `data:audio/wav;base64,${bytesToBase64(new Uint8Array(wavBuffer))}`
  }

  FALLBACK_URL_CACHE.set(cacheKey, audioUrl)

  return audioUrl
}
