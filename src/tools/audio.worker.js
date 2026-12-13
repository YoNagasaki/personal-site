import { encode } from './encodeMp3'

function wav(channels, rate) {
  const bytes = channels[0].length * channels.length * 2
  const buffer = new ArrayBuffer(44 + bytes)
  const view = new DataView(buffer)
  const u32 = (offset, value) => view.setUint32(offset, value, true)
  const u16 = (offset, value) => view.setUint16(offset, value, true)
  const text = (offset, value) => new Uint8Array(buffer, offset, value.length).set(new TextEncoder().encode(value))
  text(0,'RIFF'); u32(4,36+bytes); text(8,'WAVEfmt '); u32(16,16)
  u16(20,1); u16(22,channels.length); u32(24,rate); u32(28,rate*channels.length*2)
  u16(32,channels.length*2); u16(34,16); text(36,'data'); u32(40,bytes)
  let offset = 44
  for (let i=0; i<channels[0].length; i++) {
    for (const channel of channels) {
      const value = Math.min(1,Math.max(-1,channel[i]))
      view.setInt16(offset, Math.round(value * (value<0 ? 32768 : 32767)), true)
      offset += 2
    }
  }
  return new Blob([buffer], {type:'audio/wav'})
}
self.onmessage = ({data:{channels,rate,format}}) => {
  const blob = format === 'wav' ? wav(channels, rate) : encode(channels,rate,percent=>self.postMessage({percent}))
  self.postMessage({blob})
}
