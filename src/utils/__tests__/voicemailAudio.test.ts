import { describe, expect, it } from 'vitest'
import {
  synthesizeVoicemailMelodyWav,
  VOICEMAIL_SAMPLE_RATE,
} from '../voicemailAudio'

function readAscii(buffer: ArrayBuffer, offset: number, length: number) {
  return String.fromCharCode(
    ...new Uint8Array(buffer, offset, length),
  )
}

describe('synthesizeVoicemailMelodyWav', () => {
  it('genera un WAV mono de 16 bits con la duración solicitada', () => {
    const duration = 2
    const wav = synthesizeVoicemailMelodyWav('mabecita', duration)
    const view = new DataView(wav)

    expect(readAscii(wav, 0, 4)).toBe('RIFF')
    expect(readAscii(wav, 8, 4)).toBe('WAVE')
    expect(readAscii(wav, 36, 4)).toBe('data')
    expect(view.getUint32(24, true)).toBe(VOICEMAIL_SAMPLE_RATE)
    expect(view.getUint16(20, true)).toBe(1)
    expect(view.getUint16(22, true)).toBe(1)
    expect(view.getUint16(34, true)).toBe(16)
    expect(view.getUint32(40, true)).toBe(
      duration * VOICEMAIL_SAMPLE_RATE * 2,
    )
    expect(wav.byteLength).toBe(44 + duration * VOICEMAIL_SAMPLE_RATE * 2)
  })

  it('produce melodías distintas por contacto', () => {
    const first = new Uint8Array(synthesizeVoicemailMelodyWav('mabecita', 2))
    const second = new Uint8Array(synthesizeVoicemailMelodyWav('geovis', 2))

    expect(first).not.toEqual(second)
  })
})
