import { Mp3Encoder } from '@breezystack/lamejs'

export function encode(channels, sampleRate, progress) {
  const encoder = new Mp3Encoder(channels.length, sampleRate, 320)
  const blockSize = 1152
  const pcm = channels.map(() => new Int16Array(blockSize))
  const chunks = []
  const length = channels[0].length
  let lastProgress = 0
  for (let offset = 0; offset < length; offset += blockSize) {
    const count = Math.min(blockSize, length - offset)
    for (let c = 0; c < channels.length; c++) {
      for (let i = 0; i < count; i++) {
        const value = Math.max(-1, Math.min(1, channels[c][offset + i]))
        pcm[c][i] = Math.round(value * (value < 0 ? 32768 : 32767))
      }
    }
    const chunk = encoder.encodeBuffer(pcm[0].subarray(0, count), pcm[1]?.subarray(0, count))
    if (chunk.length) chunks.push(chunk)
    const percent = Math.floor(offset / length * 100)
    if (percent > lastProgress) {
      progress(percent)
      lastProgress = percent
    }
  }
  chunks.push(encoder.flush())
  return new Blob(chunks, { type: 'audio/mpeg' })
}
