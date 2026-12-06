import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deflateSync } from 'node:zlib'

const outputDirectory = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'public',
  'icons',
)

const COLORS = {
  canvas: [250, 245, 246],
  petal: [212, 154, 158],
  blush: [238, 214, 216],
  berry: [200, 109, 124],
  plum: [74, 37, 44],
}

const SAMPLES_PER_AXIS = 4
const HEART_VERTICAL_OFFSET = 0.14
const HEART_STROKE_SCALE = 0.93

const STAR_POINTS = [
  [0, -1],
  [0.22, -0.22],
  [1, 0],
  [0.22, 0.22],
  [0, 1],
  [-0.22, 0.22],
  [-1, 0],
  [-0.22, -0.22],
]

function mixColor(from, to, amount) {
  const clamped = Math.min(1, Math.max(0, amount))

  return from.map((channel, index) =>
    Math.round(channel + (to[index] - channel) * clamped),
  )
}

function isInsideHeart(x, y) {
  const base = x * x + y * y - 1

  return base * base * base - x * x * y * y * y <= 0
}

function isInsideStar(x, y) {
  let inside = false

  for (
    let current = 0, previous = STAR_POINTS.length - 1;
    current < STAR_POINTS.length;
    previous = current, current += 1
  ) {
    const [currentX, currentY] = STAR_POINTS[current]
    const [previousX, previousY] = STAR_POINTS[previous]

    if (
      currentY > y !== previousY > y &&
      x <
        ((previousX - currentX) * (y - currentY)) /
          (previousY - currentY) +
          currentX
    ) {
      inside = !inside
    }
  }

  return inside
}

function createIconConfig(size, { heartRatio, sparkleOffset, sparkleRadius }) {
  return {
    size,
    centerX: size / 2,
    centerY: size / 2,
    heartScale: (size * heartRatio) / 2.26,
    sparkleX: size / 2 + size * sparkleOffset,
    sparkleY: size / 2 - size * sparkleOffset,
    sparkleRadius: size * sparkleRadius,
  }
}

function samplePixel(pixelX, pixelY, config) {
  const { size, centerX, centerY, heartScale, sparkleX, sparkleY, sparkleRadius } =
    config

  const glowX = (pixelX - size * 0.16) / (size * 0.92)
  const glowY = (pixelY - size * 0.1) / (size * 0.92)
  const glow = Math.max(0, 1 - Math.hypot(glowX, glowY)) * 0.55

  let color = mixColor(COLORS.canvas, COLORS.blush, glow)

  const heartX = (pixelX - centerX) / heartScale
  const heartY = (centerY - pixelY) / heartScale + HEART_VERTICAL_OFFSET

  if (isInsideHeart(heartX, heartY)) {
    const isInsideFill = isInsideHeart(
      heartX / HEART_STROKE_SCALE,
      heartY / HEART_STROKE_SCALE,
    )

    color = isInsideFill ? COLORS.petal : COLORS.plum
  }

  const starX = (pixelX - sparkleX) / sparkleRadius
  const starY = (pixelY - sparkleY) / sparkleRadius

  if (isInsideStar(starX, starY)) {
    color = COLORS.berry
  }

  return color
}

function renderIcon(size, options) {
  const config = createIconConfig(size, options)
  const pixels = Buffer.alloc(size * size * 4)
  const sampleCount = SAMPLES_PER_AXIS * SAMPLES_PER_AXIS

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let red = 0
      let green = 0
      let blue = 0

      for (let sampleY = 0; sampleY < SAMPLES_PER_AXIS; sampleY += 1) {
        for (let sampleX = 0; sampleX < SAMPLES_PER_AXIS; sampleX += 1) {
          const pixelX = x + (sampleX + 0.5) / SAMPLES_PER_AXIS
          const pixelY = y + (sampleY + 0.5) / SAMPLES_PER_AXIS
          const [sampleRed, sampleGreen, sampleBlue] = samplePixel(
            pixelX,
            pixelY,
            config,
          )

          red += sampleRed
          green += sampleGreen
          blue += sampleBlue
        }
      }

      const offset = (y * size + x) * 4

      pixels[offset] = Math.round(red / sampleCount)
      pixels[offset + 1] = Math.round(green / sampleCount)
      pixels[offset + 2] = Math.round(blue / sampleCount)
      pixels[offset + 3] = 255
    }
  }

  return pixels
}

function crc32(buffer) {
  let crc = 0xffffffff

  for (const byte of buffer) {
    crc ^= byte

    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
    }
  }

  return (crc ^ 0xffffffff) >>> 0
}

function createPngChunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length, 0)

  const typeBuffer = Buffer.from(type, 'ascii')
  const checksum = Buffer.alloc(4)
  checksum.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0)

  return Buffer.concat([length, typeBuffer, data, checksum])
}

function encodePng(size, pixels) {
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header[8] = 8
  header[9] = 6
  header[10] = 0
  header[11] = 0
  header[12] = 0

  const rowLength = size * 4 + 1
  const raw = Buffer.alloc(rowLength * size)

  for (let y = 0; y < size; y += 1) {
    const rowStart = y * rowLength
    raw[rowStart] = 0
    pixels.copy(raw, rowStart + 1, y * size * 4, (y + 1) * size * 4)
  }

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    createPngChunk('IHDR', header),
    createPngChunk('IDAT', deflateSync(raw, { level: 9 })),
    createPngChunk('IEND', Buffer.alloc(0)),
  ])
}

const icons = [
  {
    fileName: 'icon-192.png',
    size: 192,
    options: { heartRatio: 0.6, sparkleOffset: 0.31, sparkleRadius: 0.085 },
  },
  {
    fileName: 'icon-512.png',
    size: 512,
    options: { heartRatio: 0.6, sparkleOffset: 0.31, sparkleRadius: 0.085 },
  },
  {
    fileName: 'maskable-512.png',
    size: 512,
    options: { heartRatio: 0.43, sparkleOffset: 0.23, sparkleRadius: 0.062 },
  },
  {
    fileName: 'apple-touch-icon.png',
    size: 180,
    options: { heartRatio: 0.6, sparkleOffset: 0.31, sparkleRadius: 0.085 },
  },
]

mkdirSync(outputDirectory, { recursive: true })

for (const { fileName, size, options } of icons) {
  const png = encodePng(size, renderIcon(size, options))
  writeFileSync(join(outputDirectory, fileName), png)
  console.log(`Generated public/icons/${fileName} (${png.length} bytes)`)
}
