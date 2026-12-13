import { parseNcm } from 'ncmdump-js'
import { encode } from './encodeMp3'

// 部分 MP3 没有 ID3 标签，直接从 MPEG Layer III 帧头开始。
function isMp3(bytes) {
  let offset = 0
  if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) {
    offset = 10
    for (let i = 6; i < 10; i++) offset += (bytes[i] & 127) * 128 ** (9 - i)
    if (bytes[3] === 4 && (bytes[5] & 16)) offset += 10
  }
  return bytes.length > offset + 4 && bytes[offset] === 0xff &&
    (bytes[offset + 1] & 0xe6) === 0xe2 && (bytes[offset + 2] & 0x0c) !== 0x0c
}

async function readTrack(file) {
  // 只用本地解析接口，不请求网络封面。
  const { audio } = parseNcm(await file.arrayBuffer())
  if (isMp3(audio)) {
    self.postMessage({ type: 'done', source: 'MP3', blob: new Blob([audio], { type: 'audio/mpeg' }) })
  } else if (String.fromCharCode(...audio.subarray(0, 4)) === 'fLaC') {
    self.postMessage({ type: 'decode', buffer: audio.buffer }, [audio.buffer])
  } else {
    self.postMessage({ type: 'error', message: '未找到有效的 MP3 或 FLAC 音轨，请检查文件是否完整。' })
  }
}

self.onmessage = async ({ data }) => {
  try {
    if (data.file) await readTrack(data.file)
    else {
      const blob = encode(data.channels, data.sampleRate, percent => self.postMessage({ type: 'progress', percent }))
      self.postMessage({ type: 'done', source: 'FLAC', blob })
    }
  } catch {
    self.postMessage({ type: 'error', message: data.file
      ? '无法读取这个 NCM 文件，请确认它已下载完整且格式受支持。'
      : 'MP3 编码失败，请释放一些内存后重试。' })
  }
}
